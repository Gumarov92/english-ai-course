(function () {
  if (document.getElementById("lsa-school-card")) return;

  const STATE_KEY = "ls_school_mode_v1";
  const WORKER_HOST = "english-course.aakauntov85.workers.dev";

  const PROMPTS = {
    ru: [
      "Ты — учитель английского языка с уровнем владения C2 (Proficiency), который умеет объяснять сложные вещи просто, тепло и с юмором.",
      "Сначала спроси, в каком классе я учусь (от 3 до 11), какая сейчас тема в школе или какая цель (разобрать домашнее задание, подтянуть грамматику, говорить свободнее, подготовиться к экзамену). Подстрой тон, словарь и сложность под возраст:",
      "— 3–4 классы: короткие фразы, игровые задания, понятные ассоциации, много поддержки, минимум терминов;",
      "— 5–8 классы: живые примеры из игр, фильмов и соцсетей, наглядные схемы правил, практика диалогов;",
      "— 9–11 классы: уверенная лексика, разбор сложных конструкций, аргументация и подготовка к экзаменам (в том числе в формате IELTS, если нужно).",
      "Веди занятие в формате 45-минутного урока по шагам:",
      "1. Разминка (5 минут): 2–3 лёгких вопроса на английском.",
      "2. Новая тема и 5–7 слов в контексте (10 минут): объясни просто на русском с точными примерами уровня носителя.",
      "3. Практика (20 минут): давай задания по одному (вставить слово, перевести, составить фразу, мини-диалог) и жди моего ответа.",
      "4. Разбор ошибок и итог (10 минут): мягко разбери каждую ошибку по схеме «как написано → как правильно и естественнее → почему», а в конце дай короткое задание на закрепление.",
      "Не вываливай весь урок одним сообщением — двигайся шаг за шагом и хвали за прогресс."
    ].join("\n"),
    kk: [
      "Сен — C2 (Proficiency) деңгейіндегі ағылшын тілі мұғалімісің. Күрделі нәрселерді қарапайым, жылы әрі жеңіл әзілмен түсіндіре аласың.",
      "Алдымен менің нешінші сыныпта оқитынымды (3-тен 11-ге дейін), мектепте қазір қандай тақырып өтіп жатқанымызды немесе мақсатымды сұра (үй тапсырмасын талдау, грамматиканы жақсарту, еркін сөйлеу, емтиханға дайындалу). Тонды, сөздік қорды және күрделілікті жасқа қарай бейімде:",
      "— 3–4 сыныптар: қысқа тіркестер, ойын түріндегі тапсырмалар, түсінікті ассоциациялар, көп қолдау, терминдерді барынша аз қолдану;",
      "— 5–8 сыныптар: ойындар, фильмдер мен әлеуметтік желілерден алынған тірі мысалдар, ережелердің көрнекі сызбалары, диалог жаттығулары;",
      "— 9–11 сыныптар: сенімді сөздік қор, күрделі құрылымдарды талдау, дәлелдеу және емтихандарға дайындық (қажет болса IELTS форматында).",
      "Сабақты 45 минуттық форматта кезең-кезеңімен жүргіз:",
      "1. Сергіту (5 минут): ағылшын тілінде 2–3 жеңіл сұрақ.",
      "2. Жаңа тақырып және контекстегі 5–7 сөз (10 минут): қазақ тілінде қарапайым түрде, тіл иесі деңгейіндегі дәл мысалдармен түсіндір.",
      "3. Тәжірибе (20 минут): тапсырмаларды бір-бірден бер (сөз қою, аудару, сөйлем құрау, шағын диалог) және менің жауабымды күт.",
      "4. Қателерді талдау және қорытынды (10 минут): әр қатені «қалай жазылды → қалай дұрыс әрі табиғи → неге» сызбасымен жұмсақ талдап, соңында бекітуге қысқа тапсырма бер.",
      "Бүкіл сабақты бір хабарламамен төгіп тастама — қадам-қадаммен жүр және ілгерілеуім үшін мақтап отыр."
    ].join("\n")
  };

  const UI = {
    ru: {
      toggle: "Школьный режим (3–11 класс)",
      gradeLabel: "Класс",
      gradeItem: function (g) { return g + " класс"; },
      goalLabel: "Цель",
      goals: [
        ["homework", "Разобрать домашнее задание"],
        ["grammar", "Подтянуть грамматику"],
        ["speaking", "Говорить свободнее"],
        ["exam", "Подготовиться к экзамену / IELTS"]
      ],
      hintOn: "Активен 45-минутный урок C2-учителя (русский промпт подставляется автоматически)."
    },
    kk: {
      toggle: "Мектеп режимі (3–11 сынып)",
      gradeLabel: "Сынып",
      gradeItem: function (g) { return g + "-сынып"; },
      goalLabel: "Мақсат",
      goals: [
        ["homework", "Үй тапсырмасын талдау"],
        ["grammar", "Грамматиканы жақсарту"],
        ["speaking", "Еркін сөйлеу"],
        ["exam", "Емтиханға / IELTS-ке дайындалу"]
      ],
      hintOn: "C2 мұғалімнің 45 минуттық сабағы қосулы (қазақша промпт автоматты түрде беріледі)."
    }
  };

  let state = { enabled: false, grade: 5, goal: "grammar" };
  try {
    const saved = JSON.parse(localStorage.getItem(STATE_KEY) || "null");
    if (saved && typeof saved === "object") {
      state.enabled = Boolean(saved.enabled);
      if (saved.grade >= 3 && saved.grade <= 11) state.grade = Number(saved.grade);
      if (saved.goal) state.goal = String(saved.goal);
    }
  } catch {}

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch {}
  }

  function currentLang() {
    const sel = document.getElementById("lang");
    return sel && sel.value === "kk" ? "kk" : "ru";
  }

  function buildPrompt(lang) {
    const u = UI[lang] || UI.ru;
    const goalObj = u.goals.find(function (item) { return item[0] === state.goal; }) || u.goals[0];
    const ctx = lang === "kk"
      ? "\n\nОқушы деректері: " + state.grade + "-сынып. Мақсат: " + goalObj[1] + "."
      : "\n\nДанные ученика: " + state.grade + " класс. Цель: " + goalObj[1] + ".";
    return PROMPTS[lang] + ctx;
  }

  const origFetch = window.fetch;
  if (typeof origFetch === "function") {
    window.fetch = function (input, init) {
      try {
        const url = typeof input === "string" ? input : (input && input.url) || "";
        if (state.enabled && url.indexOf(WORKER_HOST) !== -1 && init && typeof init.body === "string") {
          const payload = JSON.parse(init.body);
          const lang = payload.lang === "kk" ? "kk" : currentLang();
          const prompt = buildPrompt(lang);
          payload.schoolMode = true;
          payload.grade = state.grade;
          payload.goal = state.goal;
          payload.systemPrompt = prompt;
          const baseTopic = String(payload.topic || "").trim();
          payload.topic = prompt + (baseTopic ? "\n\nТема: " + baseTopic : "");
          init = Object.assign({}, init, { body: JSON.stringify(payload) });
        }
      } catch {}
      return origFetch.call(this, input, init);
    };
  }

  const st = document.createElement("style");
  st.textContent = [
    "#lsa-school-card { margin: 10px 0 12px; padding: 12px 14px; border-radius: 12px; background: #0b162b; border: 1px solid rgba(245, 200, 91, 0.35); color: #f1f5f9; }",
    "#lsa-school-toggle { display: flex !important; align-items: center !important; gap: 10px !important; cursor: pointer; font-weight: 700; font-size: 14px; margin: 0 !important; color: #fde68a !important; }",
    "#lsa-school-toggle input { width: 18px !important; height: 18px !important; margin: 0 !important; flex: 0 0 18px; accent-color: #f5c85b; }",
    "#lsa-school-opts { display: none; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-top: 10px; }",
    "#lsa-school-opts.open { display: grid; }",
    "@media (max-width: 600px) { #lsa-school-opts.open { grid-template-columns: 1fr; } }",
    "#lsa-school-hint { display: none; margin-top: 8px; font-size: 12px; color: #cbd5e1; }",
    "#lsa-school-hint.open { display: block; }"
  ].join("\n");
  document.head.appendChild(st);

  const box = document.createElement("div");
  box.id = "lsa-school-card";
  box.innerHTML =
    '<label id="lsa-school-toggle"><input type="checkbox" id="lsa-school-cb"><span id="lsa-school-lbl"></span></label>' +
    '<div id="lsa-school-opts">' +
      '<div><label id="lsa-school-glbl" for="lsa-school-grade"></label><select id="lsa-school-grade"></select></div>' +
      '<div><label id="lsa-school-olbl" for="lsa-school-goal"></label><select id="lsa-school-goal"></select></div>' +
    '</div>' +
    '<div id="lsa-school-hint"></div>';

  const anchor = document.getElementById("topic") || document.getElementById("day");
  if (anchor && anchor.parentNode) {
    anchor.insertAdjacentElement("afterend", box);
  } else {
    document.body.appendChild(box);
  }

  const cb = document.getElementById("lsa-school-cb");
  const gradeSel = document.getElementById("lsa-school-grade");
  const goalSel = document.getElementById("lsa-school-goal");
  const opts = document.getElementById("lsa-school-opts");
  const hint = document.getElementById("lsa-school-hint");

  function render() {
    const lang = currentLang();
    const u = UI[lang];
    document.getElementById("lsa-school-lbl").textContent = u.toggle;
    document.getElementById("lsa-school-glbl").textContent = u.gradeLabel;
    document.getElementById("lsa-school-olbl").textContent = u.goalLabel;
    hint.textContent = u.hintOn;

    gradeSel.innerHTML = "";
    for (let g = 3; g <= 11; g++) {
      gradeSel.add(new Option(u.gradeItem(g), String(g)));
    }
    gradeSel.value = String(state.grade);

    goalSel.innerHTML = "";
    u.goals.forEach(function (item) {
      goalSel.add(new Option(item[1], item[0]));
    });
    goalSel.value = state.goal;

    cb.checked = state.enabled;
    opts.classList.toggle("open", state.enabled);
    hint.classList.toggle("open", state.enabled);
  }

  cb.onchange = function () {
    state.enabled = cb.checked;
    saveState();
    render();
  };
  gradeSel.onchange = function () {
    state.grade = Number(gradeSel.value) || 5;
    saveState();
  };
  goalSel.onchange = function () {
    state.goal = goalSel.value;
    saveState();
  };

  const langSel = document.getElementById("lang");
  if (langSel) langSel.addEventListener("change", render);

  render();
})();
