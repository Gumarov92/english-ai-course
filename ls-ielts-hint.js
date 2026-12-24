(function () {
  if (document.getElementById("lsa-ielts-pro-style")) return;

  const GOAL_KEY = "ls_ielts_goal_v1";

  const GOALS = {
    "6.5": {
      cefr: "B2",
      levelSelect: "B1",
      ruTopic: "IELTS Speaking Part 1: базовые вопросы и связность (цель 6.5)",
      kkTopic: "IELTS Speaking Part 1: негізгі сұрақтар мен байланыс (мақсат 6.5)",
      ruNeed: "Старт от B1 · словарь от 2 000 слов · базовые времена и структура ответов",
      kkNeed: "Бастау B1-ден · 2 000+ сөздік қор · негізгі шақтар және жауап құрылымы"
    },
    "7.5": {
      cefr: "C1",
      levelSelect: "B2",
      ruTopic: "IELTS Writing Task 2: аргументация и связки (цель 7.5)",
      kkTopic: "IELTS Writing Task 2: дәлелдеу және байланыстырғыштар (мақсат 7.5)",
      ruNeed: "База B2 · академическая лексика · сложные предложения и тайминг 4 модулей",
      kkNeed: "Негіз B2 · академиялық лексика · күрделі сөйлемдер және 4 модуль таймингі"
    },
    "9.0": {
      cefr: "C2 · максимум",
      levelSelect: "B2",
      ruTopic: "IELTS Expert C2: точность стиля, идиомы и беглая аргументация (9.0)",
      kkTopic: "IELTS Expert C2: стиль дәлдігі, идиомалар және еркін дәлелдеу (9.0)",
      ruNeed: "Максимум шкалы IELTS — 9.0 (C2) · свободная речь и точность без шаблонных пауз",
      kkNeed: "IELTS шкаласының максимумы — 9.0 (C2) · еркін сөйлеу және мінсіз дәлдік"
    }
  };

  const COPY = {
    ru: {
      badge: "ШКАЛА IELTS: 0.0 – 9.0 (МАКСИМУМ C2)",
      goalLabel: "Выберите целевой балл:",
      formula: "Итог = среднее по Listening, Reading, Writing и Speaking с округлением до 0.5"
    },
    kk: {
      badge: "IELTS ШКАЛАСЫ: 0.0 – 9.0 (МАКСИМУМ C2)",
      goalLabel: "Мақсатты балды таңдаңыз:",
      formula: "Қорытынды = Listening, Reading, Writing және Speaking орташа балы (0.5 қадаммен)"
    }
  };

  const st = document.createElement("style");
  st.id = "lsa-ielts-pro-style";
  st.textContent = [
    "#lsa-ielts-note { width: 100%; max-width: 680px; margin: 4px auto 0; padding: 14px 18px; border-radius: 14px; background: rgba(15, 29, 56, 0.94); border: 1px solid rgba(245, 200, 91, 0.42); color: #f1f5f9; text-align: center; box-sizing: border-box; }",
    ".lih-top { display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }",
    ".lih-badge { font-size: 11px; font-weight: 800; letter-spacing: 0.06em; color: #f5c85b; }",
    ".lih-goals { display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex-wrap: wrap; margin-bottom: 8px; }",
    ".lih-label { font-size: 12px; color: #94a3b8; margin-right: 4px; }",
    "#lsa-root .lih-btn { padding: 5px 12px !important; border-radius: 999px !important; border: 1px solid rgba(148, 163, 184, 0.3) !important; background: #071022 !important; color: #e2e8f0 !important; font-size: 12px !important; font-weight: 800 !important; cursor: pointer !important; }",
    "#lsa-root .lih-btn.active { background: #f5c85b !important; color: #0b1426 !important; border-color: #f5c85b !important; }",
    ".lih-need { font-size: 13px; font-weight: 600; color: #e2e8f0; line-height: 1.45; margin-bottom: 4px; }",
    ".lih-formula { font-size: 11.5px; color: #94a3b8; line-height: 1.4; }"
  ].join("\n");
  document.head.appendChild(st);

  let selectedGoal = localStorage.getItem(GOAL_KEY) || "6.5";
  if (!GOALS[selectedGoal]) selectedGoal = "6.5";

  function getLang() {
    const active = document.querySelector("#lsa-root .lsa-lang button.active");
    return active && active.getAttribute("data-lang") === "kk" ? "kk" : "ru";
  }

  function isIelts() {
    const active = document.querySelector("#lsa-root .lsa-switch button.active");
    return Boolean(active && active.getAttribute("data-track") === "ielts");
  }

  function applyToTrainer() {
    const g = GOALS[selectedGoal];
    const kk = getLang() === "kk";
    const lvl = document.getElementById("level");
    if (lvl && lvl.value !== g.levelSelect) {
      lvl.value = g.levelSelect;
      lvl.dispatchEvent(new Event("change", { bubbles: true }));
    }
    const topic = document.getElementById("topic");
    if (topic) {
      topic.value = kk ? g.kkTopic : g.ruTopic;
    }
  }

  function render() {
    const sw = document.querySelector("#lsa-root .lsa-switch");
    if (!sw) return;
    let box = document.getElementById("lsa-ielts-note");
    if (!isIelts()) {
      if (box) box.remove();
      return;
    }
    const lang = getLang();
    const c = COPY[lang];
    const g = GOALS[selectedGoal];
    if (!box) {
      box = document.createElement("div");
      box.id = "lsa-ielts-note";
      sw.insertAdjacentElement("afterend", box);
    }
    box.innerHTML =
      '<div class="lih-top"><span class="lih-badge">' + c.badge + '</span></div>' +
      '<div class="lih-goals">' +
        '<span class="lih-label">' + c.goalLabel + '</span>' +
        Object.keys(GOALS).map(function (band) {
          const item = GOALS[band];
          return '<button type="button" class="lih-btn' + (band === selectedGoal ? ' active' : '') + '" data-band="' + band + '">' + band + ' (' + item.cefr + ')</button>';
        }).join("") +
      '</div>' +
      '<div class="lih-need">' + (lang === "kk" ? g.kkNeed : g.ruNeed) + '</div>' +
      '<div class="lih-formula">' + c.formula + '</div>';

    box.querySelectorAll("[data-band]").forEach(function (btn) {
      btn.onclick = function () {
        selectedGoal = btn.getAttribute("data-band");
        try {
          localStorage.setItem(GOAL_KEY, selectedGoal);
        } catch {}
        render();
        applyToTrainer();
      };
    });
  }

  document.addEventListener("click", function (e) {
    if (!e.target.closest) return;
    if (e.target.closest("#lsa-root [data-act='platform']") && isIelts()) {
      setTimeout(applyToTrainer, 40);
    }
    if (e.target.closest("#lsa-root .lsa-switch button, #lsa-root .lsa-lang button")) {
      setTimeout(render, 20);
    }
  });

  render();
})();
