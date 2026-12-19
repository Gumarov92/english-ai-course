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

  const { code, level, topic, mode, answer, task } = body;

    const allowedCodes = ((process.env.COURSE_CODES || "") + ",ENG01,ENG02,ENG03")

    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);

  if (allowedCodes.length > 0 && !allowedCodes.includes((code || "").trim())) {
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

  const endpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";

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

