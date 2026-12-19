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
      generationConfig: {
        maxOutputTokens: 4096,
      },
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
    ? `Ты преподаватель английского языка. Проверь работу ученика как после полноценного 45-минутного занятия на русском языке:
1. Разбери каждый пункт по порядку: верно или ошибка, исправленный вариант и естественный разговорный вариант.
2. Объясни правило простыми словами там, где были ошибки.
3. Отдельно оцени свободный ответ (грамматика, выбор слов, порядок слов) и перепиши его более естественно.
4. Дай 3 коротких добивочных упражнения именно на те места, где ученик ошибся.
5. Поставь итоговый балл и напиши, что повторить перед следующим уроком.
Ответ ученика: ${payload.slice(9).trim()}`
    : `Ты преподаватель английского языка. Составь полноценный урок на 45 минут самостоятельной работы на русском языке (уровень A1–A2) по теме "${payload}".
Не сокращай разделы и не пиши готовые ответы к заданиям. Используй заголовки ### и укажи время на каждый этап:

### 1. Разминка (5 минут)
5 простых вопросов по теме на русском и английском, чтобы включиться в занятие, и короткая подсказка, как отвечать.

### 2. Словарь урока (7 минут)
15 полезных слов и устойчивых фраз по теме: слово — примерное произношение кириллицей — перевод — живое предложение с переводом.

### 3. Подробный разбор грамматики и логики (10 минут)
Объясни тему простыми словами: утверждение, отрицание, общий и специальный вопросы, слова-маркеры, исключения и 4 частые ошибки русскоязычных учеников (неправильно -> правильно и почему).

### 4. Примеры из жизни (5 минут)
12 предложений разного типа (утверждения, отрицания, вопросы, разговорные фразы) с переводом.

### 5. Текст для чтения и диалог (6 минут)
Короткий связный текст (8–10 предложений) и диалог на 8 реплик по теме с переводом и 3 вопросами на понимание смысла (без готовых ответов).

### 6. Большая практика (9 минут, без готовых ответов)
Дай 15 пронумерованных заданий:
- 1–5: раскрой скобки или вставь нужное слово
- 6–10: переведи с русского на английский
- 11–13: найди и исправь ошибку в предложении
- 14–15: составь вопрос к выделенному слову.

### 7. Выход в речь (3 минуты)
Дай 1 задание на мини-рассказ (5–6 предложений о себе по теме урока) с опорой из 4 стартовых фраз, чтобы ученик отправил все ответы вместе на проверку.`;

  const reply = await askGemini(prompt);
  await sendMessage(token, chatId, reply);
  return new Response("OK");
};
