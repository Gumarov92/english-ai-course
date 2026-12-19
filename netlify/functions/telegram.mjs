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

async function isCodeValid(rawCode) {
  const cleanCode = (rawCode || "").trim().toUpperCase();
  const allowedCodes = (process.env.COURSE_CODES || "")
    .split(",")
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean);

  if (allowedCodes.includes(cleanCode)) return "ok";

  const secret = (process.env.CODE_SECRET || "").trim();
  if (secret && /^\d{8}-[A-F0-9]{8}$/.test(cleanCode)) {
    const [exp, sig] = cleanCode.split("-");
    const expected = await signDate(secret, exp);
    if (sig === expected) {
      const today = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      return exp < today ? "expired" : "ok";
    }
  }
  return "invalid";
}

async function sendMessage(token, chatId, text) {
  const tgHost = ["api", "telegram", "org"].join(".");
  for (let i = 0; i < text.length; i += 3900) {
    await fetch(`https://${tgHost}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: text.slice(i, i + 3900),
      }),
    });
  }
}

async function askGemini(prompt) {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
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
      generationConfig: { maxOutputTokens: 4096 },
    }),
  });
  const data = await res.json().catch(() => ({}));
  return (
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    data?.error?.message ||
    "Не удалось получить ответ от ИИ"
  );
}

export default async (req) => {
  if (req.method !== "POST") return new Response("OK");

  const token = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  if (!token) return new Response("No token", { status: 500 });

  let update;
  try {
    update = await req.json();
  } catch {
    return new Response("OK");
  }

  const msg = update?.message;
  const chatId = msg?.chat?.id;
  const text = (msg?.text || "").trim();
  if (!chatId || !text) return new Response("OK");

  if (text === "/start") {
    await sendMessage(
      token,
      chatId,
      "Привет! Отправь сообщение в формате:\nКОД | ТЕМА УРОКА\n\nНапример:\n20270118-BE1A1D8E | Present Simple\n\nДля казахского языка:\nКОД | kk | Present Simple\n\nЧтобы проверить ответ:\nКОД | проверка: ваш ответ"
    );
    return new Response("OK");
  }

  const parts = text.split("|");
  if (parts.length < 2) {
    await sendMessage(
      token,
      chatId,
      "Напиши через вертикальную черту:\nКОД | ТЕМА УРОКА\n\nНапример:\n20270118-BE1A1D8E | Еда и кафе"
    );
    return new Response("OK");
  }

  const cleanCode = parts[0].trim().toUpperCase();
  let rest = parts.slice(1).join("|").trim();
  let isKk = false;
  if (rest.toLowerCase().startsWith("kk |") || rest.toLowerCase().startsWith("kk|")) {
    isKk = true;
    rest = rest.slice(rest.indexOf("|") + 1).trim();
  }

  const status = await isCodeValid(cleanCode);
  if (status === "expired") {
    await sendMessage(
      token,
      chatId,
      isKk ? "Кодтың жарамдылық мерзімі аяқталды." : "Срок действия кода истёк."
    );
    return new Response("OK");
  }
  if (status !== "ok") {
    await sendMessage(
      token,
      chatId,
      isKk ? "Қолжетімділік коды қате." : "Неверный код доступа."
    );
    return new Response("OK");
  }

  const store = getStore({ name: "code-locks", consistency: "strong" });
  const lock = (await store.get(cleanCode, { type: "json" })) || {};
  const currentTg = String(chatId);
  if (lock.tgChatId && lock.tgChatId !== currentTg) {
    await sendMessage(
      token,
      chatId,
      isKk
        ? "Бұл код басқа Telegram аккаунтына байланған."
        : "Этот код уже привязан к другому аккаунту Telegram."
    );
    return new Response("OK");
  }
  if (!lock.tgChatId) {
    lock.tgChatId = currentTg;
    await store.setJSON(cleanCode, lock);
  }

  const isCheck = rest.toLowerCase().startsWith("проверка:");
  const prompt = isKk
    ? isCheck
      ? `Сен ағылшын тілі мұғалімісің. Оқушы жауабын толық қазақ тілінде тексер: әр тармақты талда, қателерді түсіндір, табиғи нұсқасын бер, 3 бекіту жаттығуын және қорытынды баға қой. Жауап: ${rest.slice(9).trim()}`
      : `Сен ағылшын тілі мұғалімісің. A1–A2 деңгейіне "${rest}" тақырыбы бойынша 45 минуттық толық сабақты қазақ тілінде құрастыр (дайын жауапсыз): 1. Сергіту (5 мин, 5 сұрақ), 2. Сөздік (7 мин, 15 сөз), 3. Грамматика (10 мин, ереже және 4 жиі қате), 4. Мысалдар (5 мин, 12 сөйлем), 5. Мәтін және 8 реплика диалог (6 мин, 3 сұрақ), 6. Практика (9 мин, 15 тапсырма), 7. Сөйлеуге шығу (3 мин, 5–6 сөйлемдік әңгіме).`
    : isCheck
      ? `Ты преподаватель английского языка. Проверь работу ученика подробно на русском языке: разбери каждый пункт, объясни ошибки, дай естественный вариант, 3 добивочных упражнения и итоговый балл. Ответ: ${rest.slice(9).trim()}`
      : `Ты преподаватель английского языка. Составь полноценный урок на 45 минут на русском языке (уровень A1–A2) по теме "${rest}" (без готовых ответов): 1. Разминка (5 мин, 5 вопросов), 2. Словарь (7 мин, 15 слов с произношением кириллицей, переводом и примером), 3. Грамматика (10 мин, правило и 4 частые ошибки), 4. Примеры из жизни (5 мин, 12 предложений), 5. Текст и диалог на 8 реплик (6 мин, 3 вопроса), 6. Большая практика (9 мин, 15 заданий), 7. Выход в речь (3 мин, мини-рассказ на 5–6 предложений).`;

  const reply = await askGemini(prompt);
  await sendMessage(token, chatId, reply);
  return new Response("OK");
};
