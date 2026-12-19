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
  await fetch(`https://${tgHost}/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: text.slice(0, 4000),
    }),
  });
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
    }),
  });
  const data = await res.json();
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
      "Привет! Отправь сообщение в формате:\nКОД | ТЕМА УРОКА\n\nНапример:\n20270118-BE1A1D8E | Present Simple\n\nЧтобы проверить ответ на задания:\nКОД | проверка: ваш ответ"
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

  const code = parts[0].trim();
  const payload = parts.slice(1).join("|").trim();
  const status = await isCodeValid(code);

  if (status === "expired") {
    await sendMessage(token, chatId, "Срок действия кода истёк.");
    return new Response("OK");
  }
  if (status !== "ok") {
    await sendMessage(token, chatId, "Неверный код доступа.");
    return new Response("OK");
  }

  const isCheck = payload.toLowerCase().startsWith("проверка:");
  const prompt = isCheck
    ? `Ты преподаватель английского. Проверь ответ ученика на русском языке, укажи ошибки, дай правильный вариант и короткое объяснение.\nОтвет ученика: ${payload.slice(9).trim()}`
    : `Ты преподаватель английского. Составь короткий урок на русском языке (уровень A1–A2) по теме "${payload}".\nСтруктура:\n1. Простое правило (3–5 строк)\n2. 4 примера с переводом\n3. 3 практических задания без готовых ответов.`;

  const reply = await askGemini(prompt);
  await sendMessage(token, chatId, reply);
  return new Response("OK");
};
