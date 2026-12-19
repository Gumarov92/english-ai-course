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
    return Response.json({ error: "Некорректный JSON в запросе" }, { status: 400 });
  }

  const { code, level, topic, mode, answer, task, adminSecret, days } = body;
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
          { error: "Срок действия кода истёк" },
          { status: 401 }
        );
      }
      codeValid = true;
    }
  }

  if (!codeValid) {
    return Response.json({ error: "Неверный код доступа" }, { status: 401 });
  }

  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) {
    return Response.json({ error: "Не задан GEMINI_API_KEY в Netlify" }, { status: 500 });
  }

  const prompt =
    mode === "check"
      ? `Ты преподаватель английского. Уровень ученика: ${level}.
Задание: ${task}
Ответ ученика: ${answer}
Проверь ответ на русском языке: укажи ошибки, дай правильный вариант и короткое объяснение.`
      : `Ты преподаватель английского. Составь короткий урок на русском языке для уровня ${level} по теме "${topic}".
Структура:
1. Простое правило (3–5 строк)
2. 4 примера с переводом
3. 3 практических задания (перевод или вставка слова) без готовых ответов.`;

  const host = ["generativelanguage", "googleapis", "com"].join(".");
  const endpoint = `https://${host}/v1beta/models/gemini-3.5-flash-lite:generateContent`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  const raw = await res.text();
  let data = {};
  try {
    data = JSON.parse(raw);
  } catch {
    return Response.json(
      { error: `Ответ не JSON (HTTP ${res.status}): ${raw.slice(0, 200)}` },
      { status: 500 }
    );
  }

  if (!res.ok) {
    return Response.json(
      { error: data?.error?.message || `Ошибка запроса к ИИ (HTTP ${res.status})` },
      { status: 500 }
    );
  }

  const text =
    data?.candidates?.[0]?.content?.parts?.[0]?.text || "Не удалось получить ответ";
  return Response.json({ text });
};
