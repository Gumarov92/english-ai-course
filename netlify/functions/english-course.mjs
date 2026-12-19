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
      ? `Ты преподаватель английского языка. Уровень ученика: ${level}.
Задание: ${task}
Ответ ученика: ${answer}
Проверь работу как после полноценного 45-минутного занятия на русском языке:
1. Разбери каждый пункт по порядку: верно или ошибка, исправленный вариант и естественный разговорный вариант.
2. Объясни правило простыми словами там, где были ошибки.
3. Отдельно оцени мини-сочинение / свободный ответ (грамматика, выбор слов, порядок слов) и перепиши его более естественно.
4. Дай 3 коротких добивочных упражнения именно на те места, где ученик ошибся.
5. Поставь итоговый балл и напиши, что повторить перед следующим уроком.`
      : `Ты преподаватель английского языка. Составь полноценный урок на 45 минут самостоятельной работы на русском языке для уровня ${level} по теме "${topic}".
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
