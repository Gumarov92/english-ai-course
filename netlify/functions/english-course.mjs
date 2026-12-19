import { getStore } from "@netlify/blobs";

async function signDate(secret, exp) {
  const enc = new TextEncoder();
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const mac = await crypto.subtle.sign("HMAC", cryptoKey, enc.encode(exp));
  return Array.from(new Uint8Array(mac))
    .slice(0, 4)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Bad JSON" }, { status: 400 });
  }

  const { code, level, topic, mode, answer, task, adminSecret, days, lang, deviceId } = body;
  const isKk = lang === "kk";
  const secret = (process.env.CODE_SECRET || "").trim();

  if (mode === "issue") {
    if (!secret || (adminSecret || "").trim() !== secret) {
      return Response.json({ error: "Неверный секретный пароль" }, { status: 401 });
    }
    const addDays = Math.min(Math.max(parseInt(days, 10) || 30, 1), 3650);
    const target = new Date();
    target.setUTCDate(target.getUTCDate() + addDays);
    const exp = target.toISOString().slice(0, 10).replace(/-/g, "");
    const sig = await signDate(secret, exp);
    return Response.json({
      code: `${exp}-${sig}`,
      expires: `${exp.slice(6, 8)}.${exp.slice(4, 6)}.${exp.slice(0, 4)}`,
    });
  }

  if (mode === "reset") {
    if (!secret || (adminSecret || "").trim() !== secret) {
      return Response.json({ error: "Неверный секретный пароль" }, { status: 401 });
    }
    const targetCode = (code || "").trim().toUpperCase();
    if (!targetCode) {
      return Response.json({ error: "Введите код для сброса" }, { status: 400 });
    }
    const store = getStore({ name: "code-locks", consistency: "strong" });
    await store.delete(`${targetCode}__web`);
    await store.delete(`${targetCode}__tg`);
    return Response.json({ ok: true });
  }

  if (mode === "debug") {
    const store = getStore({ name: "code-locks", consistency: "strong" });
    const k = `${(code || "").trim().toUpperCase()}__web`;
    const before = await store.get(k);
    await store.set(k, "probe-123");
    const after = await store.get(k);
    return Response.json({ k, before, after, typeofAfter: typeof after });
  }

  const cleanCode = (code || "").trim().toUpperCase();
  const allowedCodes = (process.env.COURSE_CODES || "")
    .split(",")
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean);

  let codeValid = allowedCodes.includes(cleanCode);

  if (!codeValid && secret && /^\d{8}-[A-F0-9]{8}$/.test(cleanCode)) {
    const [exp, sig] = cleanCode.split("-");
    const expected = await signDate(secret, exp);
    if (sig === expected) {
      const today = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      if (exp < today) {
        return Response.json(
          { error: isKk ? "Кодтың жарамдылық мерзімі аяқталды" : "Срок действия кода истёк" },
          { status: 401 }
        );
      }
      codeValid = true;
    }
  }

  if (!codeValid) {
    return Response.json(
      { error: isKk ? "Қолжетімділік коды қате" : "Неверный код доступа" },
      { status: 401 }
    );
  }

  const cleanDevice = String(deviceId || "").trim().slice(0, 80);
  if (!cleanDevice) {
    return Response.json(
      { error: isKk ? "Бетті жаңартып, қайта көріңіз" : "Обновите страницу (Ctrl+F5) и попробуйте снова" },
      { status: 400 }
    );
  }

  const store = getStore({ name: "code-locks", consistency: "strong" });
  const lockKey = `${cleanCode}__web`;
  const savedDevice = await store.get(lockKey);
  if (savedDevice && savedDevice !== cleanDevice) {
    return Response.json(
      {
        error: isKk
          ? "Бұл код басқа құрылғыға байланған"
          : "Этот код уже привязан к другому устройству",
      },
      { status: 403 }
    );
  }
  if (!savedDevice) {
    await store.set(lockKey, cleanDevice);
  }

  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) {
    return Response.json({ error: "Не задан GEMINI_API_KEY" }, { status: 500 });
  }

  const prompt = isKk
    ? mode === "check"
      ? `Сен ағылшын тілі мұғалімісің. Деңгей: ${level}. Тапсырма: ${task}. Оқушы жауабы: ${answer}. Жұмысты толық қазақ тілінде тексер: әр тармақты талда, қателерді түсіндір, табиғи нұсқасын бер, 3 бекіту жаттығуын және қорытынды баға қой.`
      : `Сен ағылшын тілі мұғалімісің. ${level} деңгейіне "${topic}" тақырыбы бойынша 45 минуттық толық сабақты қазақ тілінде құрастыр (дайын жауапсыз): 1. Сергіту (5 мин, 5 сұрақ), 2. Сөздік (7 мин, 15 сөз: оқылуы, аудармасы, мысал), 3. Грамматика (10 мин, ереже және 4 жиі қате), 4. Мысалдар (5 мин, 12 сөйлем), 5. Мәтін және 8 реплика диалог (6 мин, 3 сұрақ), 6. Практика (9 мин, 15 тапсырма), 7. Сөйлеуге шығу (3 мин, 5-6 сөйлемдік әңгіме).`
    : mode === "check"
      ? `Ты преподаватель английского языка. Уровень: ${level}. Задание: ${task}. Ответ ученика: ${answer}. Проверь работу подробно на русском языке: разбери каждый пункт, объясни ошибки, дай естественный вариант, 3 добивочных упражнения и итоговый балл.`
      : `Ты преподаватель английского языка. Составь полноценный урок на 45 минут на русском языке для уровня ${level} по теме "${topic}" (без готовых ответов): 1. Разминка (5 мин, 5 вопросов), 2. Словарь (7 мин, 15 слов с произношением кириллицей, переводом и примером), 3. Грамматика (10 мин, правило и 4 частые ошибки), 4. Примеры из жизни (5 мин, 12 предложений), 5. Текст и диалог на 8 реплик (6 мин, 3 вопроса), 6. Большая практика (9 мин, 15 заданий), 7. Выход в речь (3 мин, мини-рассказ на 5-6 предложений).`;

  const host = ["generativelanguage", "googleapis", "com"].join(".");
  const endpoint = `https://${host}/v1beta/models/gemini-3.5-flash-lite:generateContent`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { maxOutputTokens: 4096 },
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return Response.json({ error: data?.error?.message || `HTTP ${res.status}` }, { status: 500 });
  }

  const candidate = (data.candidates || [])[0];
  const part = ((candidate && candidate.content && candidate.content.parts) || [])[0];
  return Response.json({ text: (part && part.text) || "Не удалось получить ответ" });
};
