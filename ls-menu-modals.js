(function () {
  if (document.getElementById("lsa-modal-backdrop")) return;

  const WA = "https://" + "wa.me/77471794788";
    const IG = "https://instagram.com";


  const CONTENT = {
    ru: {
      "#lsa-directions": {
        title: "Курсы и направления",
        html:
          '<div class="lsm-grid">' +
            '<div class="lsm-box"><div class="lsm-tag">365 ДНЕЙ</div><h4>Английский язык шаг за шагом</h4>' +
              '<p><b>12 тематических модулей:</b> база, быт, путешествия, здоровье, семья, учёба, работа, деньги, технологии, грамматика B1–B2, фразовые глаголы и свободная речь.</p>' +
              '<p><b>В каждом уроке:</b> словарь, грамматика без зубрёжки, живой диалог, разбор ошибок, озвучка 0.75x / 0.92x / 1.1x и проверка ответов с ИИ.</p></div>' +
            '<div class="lsm-box"><div class="lsm-tag">IELTS ACADEMIC</div><h4>Подготовка ко всем 4 модулям</h4>' +
              '<p><b>Listening & Reading:</b> разбор типов вопросов, ловушек и работа с таймером.</p>' +
              '<p><b>Writing & Speaking:</b> структура Task 1 и Task 2, шаблоны ответов и критерии оценивания экзаменатора.</p></div>' +
          '</div>',
        cta: "Начать обучение →",
        act: "platform"
      },
      "#lsa-levels": {
        title: "Уровни английского (CEFR)",
        html:
          '<div class="lsm-list">' +
            '<div class="lsm-row"><b>A1 · Beginner</b><span>Знакомство, to be, Present Simple, артикли, предлоги и базовые фразы на каждый день.</span></div>' +
            '<div class="lsm-row"><b>A2 · Elementary</b><span>Повседневные ситуации, магазин, кафе, поездки, Past Simple, планы на будущее и сравнение.</span></div>' +
            '<div class="lsm-row"><b>B1 · Intermediate</b><span>Present Perfect, модальные глаголы, рабочие созвоны, письма и связное выражение мнения.</span></div>' +
            '<div class="lsm-row"><b>B2 · Upper-Intermediate</b><span>Passive Voice, Reported Speech, Conditionals 2–3, фразовые глаголы, аргументация и переговоры.</span></div>' +
          '</div>',
        cta: "Открыть тренажёр →",
        act: "platform"
      },
      "#lsa-steps": {
        title: "Как проходит обучение",
        html:
          '<div class="lsm-list">' +
            '<div class="lsm-row"><b>Шаг 1 · Выбор уровня и дня</b><span>Выбираете язык объяснений (Русский или Қазақша), уровень A1–B2, месяц (1–12) и день (1–365).</span></div>' +
            '<div class="lsm-row"><b>Шаг 2 · Урок и озвучка</b><span>ИИ собирает урок по теме дня. Английские фразы можно слушать в темпе 0.75x, 0.92x и 1.1x.</span></div>' +
            '<div class="lsm-row"><b>Шаг 3 · Проверка и прогресс</b><span>Пишете ответ своими словами, получаете разбор ошибок (+15 XP) и отмечаете день пройденным (+25 XP).</span></div>' +
          '</div>',
        cta: "Перейти к уроку →",
        act: "platform"
      },
      "#lsa-faq": {
        title: "Частые вопросы",
        html:
          '<div class="lsm-list">' +
            '<div class="lsm-row"><b>Можно ли начать с полного нуля?</b><span>Да. Первый месяц начинается с алфавитных конструкций, знакомства, глагола to be и простых диалогов с переводом.</span></div>' +
            '<div class="lsm-row"><b>На каком языке даются объяснения?</b><span>В любой момент переключается между русским и казахским, а примеры и озвучка остаются на английском.</span></div>' +
            '<div class="lsm-row"><b>Как работает код доступа?</b><span>Код открывает платформу на срок тарифа и закрепляется за вашим браузером; при смене устройства его можно сбросить через поддержку.</span></div>' +
            '<div class="lsm-row"><b>Подходит ли курс для телефона?</b><span>Да, платформа работает в браузере телефона и компьютера и устанавливается как приложение на экран.</span></div>' +
          '</div>',
        cta: "Задать свой вопрос в WhatsApp",
        act: "wa"
      },
      "#lsa-cta": {
        title: "Контакты и запись",
        html:
          '<div class="lsm-list">' +
            '<div class="lsm-row"><b>Академия</b><span>LS Academy by Lyazzat Serikbayevna · Казахстан</span></div>' +
            '<div class="lsm-row"><b>WhatsApp</b><span>+7 747 179 47 88 — подбор тарифа, код доступа и сброс устройства</span></div>' +
            '<div class="lsm-row"><b>Instagram</b><span>@lyazzat_serikbayevna — разборы, анонсы и отзывы учеников</span></div>' +
          '</div>' +
          '<div class="lsm-links"><a href="' + WA + '" target="_blank" rel="noopener noreferrer">Написать в WhatsApp</a><a href="' + IG + '" target="_blank" rel="noopener noreferrer">Открыть Instagram</a></div>',
        cta: "Войти по коду →",
        act: "platform"
      }
    },
    kk: {
      "#lsa-directions": {
        title: "Курстар мен бағыттар",
        html:
          '<div class="lsm-grid">' +
            '<div class="lsm-box"><div class="lsm-tag">365 КҮН</div><h4>Ағылшын тілі қадам-қадаммен</h4>' +
              '<p><b>12 тақырыптық модуль:</b> негіз, тұрмыс, саяхат, денсаулық, отбасы, оқу, жұмыс, қаржы, технология, B1–B2 грамматикасы, фразалық етістіктер және еркін сөйлеу.</p>' +
              '<p><b>Әр сабақта:</b> сөздік, жаттаусыз грамматика, диалог, қателерді талдау, 0.75x / 0.92x / 1.1x дыбыстау және ЖИ арқылы тексеру.</p></div>' +
            '<div class="lsm-box"><div class="lsm-tag">IELTS ACADEMIC</div><h4>Барлық 4 модульге дайындық</h4>' +
              '<p><b>Listening & Reading:</b> сұрақ түрлерін талдау және таймермен жұмыс.</p>' +
              '<p><b>Writing & Speaking:</b> Task 1 мен Task 2 құрылымы, жауап үлгілері және емтихан критерийлері.</p></div>' +
          '</div>',
        cta: "Оқуды бастау →",
        act: "platform"
      },
      "#lsa-levels": {
        title: "Ағылшын тілінің деңгейлері (CEFR)",
        html:
          '<div class="lsm-list">' +
            '<div class="lsm-row"><b>A1 · Beginner</b><span>Танысу, to be, Present Simple, артикльдер, предлогтар және күнделікті қарапайым тіркестер.</span></div>' +
            '<div class="lsm-row"><b>A2 · Elementary</b><span>Тұрмыстық жағдайлар, дүкен, кафе, саяхат, Past Simple, келер шақ жоспарлары және салыстыру.</span></div>' +
            '<div class="lsm-row"><b>B1 · Intermediate</b><span>Present Perfect, модальды етістіктер, жұмыс қоңыраулары, хат жазу және өз ойын жүйелі жеткізу.</span></div>' +
            '<div class="lsm-row"><b>B2 · Upper-Intermediate</b><span>Passive Voice, Reported Speech, Conditionals 2–3, фразалық етістіктер, дәлелдеу және келіссөздер.</span></div>' +
          '</div>',
        cta: "Тренажерді ашу →",
        act: "platform"
      },
      "#lsa-steps": {
        title: "Оқу қалай өтеді",
        html:
          '<div class="lsm-list">' +
            '<div class="lsm-row"><b>1-қадам · Деңгей мен күнді таңдау</b><span>Түсіндіру тілін (Қазақша не Русский), A1–B2 деңгейін, айды (1–12) және күнді (1–365) таңдайсыз.</span></div>' +
            '<div class="lsm-row"><b>2-қадам · Сабақ және дыбыстау</b><span>ЖИ күн тақырыбына сабақ құрастырады. Ағылшын сөйлемдерін 0.75x, 0.92x, 1.1x жылдамдықпен тыңдайсыз.</span></div>' +
            '<div class="lsm-row"><b>3-қадам · Тексеру және прогресс</b><span>Жауабыңызды өз сөзіңізбен жазып, талдау аласыз (+15 XP) және күнді аяқталды деп белгілейсіз (+25 XP).</span></div>' +
          '</div>',
        cta: "Сабаққа өту →",
        act: "platform"
      },
      "#lsa-faq": {
        title: "Жиі қойылатын сұрақтар",
        html:
          '<div class="lsm-list">' +
            '<div class="lsm-row"><b>Нөлден бастауға бола ма?</b><span>Иә. Алғашқы ай танысу, to be етістігі және аудармасы бар қарапайым диалогтардан басталады.</span></div>' +
            '<div class="lsm-row"><b>Түсіндіру қай тілде беріледі?</b><span>Қазақша мен орысша арасында кез келген сәтте ауысуға болады, ал мысалдар мен дыбыстау ағылшын тілінде.</span></div>' +
            '<div class="lsm-row"><b>Қолжетімділік коды қалай жұмыс істейді?</b><span>Код тариф мерзіміне платформаны ашады және браузеріңізге бекітіледі; құрылғы ауысқанда қолдау арқылы жаңартуға болады.</span></div>' +
            '<div class="lsm-row"><b>Телефоннан оқуға ыңғайлы ма?</b><span>Иә, телефон мен компьютер браузерінде ашылады және экранға қосымша ретінде орнатылады.</span></div>' +
          '</div>',
        cta: "WhatsApp-қа сұрақ қою",
        act: "wa"
      },
      "#lsa-cta": {
        title: "Байланыс және жазылу",
        html:
          '<div class="lsm-list">' +
            '<div class="lsm-row"><b>Академия</b><span>LS Academy by Lyazzat Serikbayevna · Қазақстан</span></div>' +
            '<div class="lsm-row"><b>WhatsApp</b><span>+7 747 179 47 88 — тариф таңдау, код алу және құрылғыны жаңарту</span></div>' +
            '<div class="lsm-row"><b>Instagram</b><span>@lyazzat_serikbayevna — талдаулар, жаңалықтар және пікірлер</span></div>' +
          '</div>' +
          '<div class="lsm-links"><a href="' + WA + '" target="_blank" rel="noopener noreferrer">WhatsApp-қа жазу</a><a href="' + IG + '" target="_blank" rel="noopener noreferrer">Instagram парақшасы</a></div>',
        cta: "Кодпен кіру →",
        act: "platform"
      }
    }
  };

  const style = document.createElement("style");
  style.textContent = [
    "#lsa-modal-backdrop { position: fixed; inset: 0; z-index: 100000; display: none; align-items: center; justify-content: center; padding: 20px; background: rgba(3, 8, 20, 0.78); backdrop-filter: blur(6px); font-family: system-ui, -apple-system, sans-serif; }",
    "#lsa-modal-backdrop.open { display: flex; }",
    ".lsm-card { width: 100%; max-width: 760px; max-height: 86vh; overflow-y: auto; background: #0f1b33; border: 1px solid rgba(148, 163, 184, 0.24); border-radius: 18px; padding: 26px 28px; color: #f1f5f9; box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55); box-sizing: border-box; }",
    ".lsm-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 18px; }",
    ".lsm-head h3 { margin: 0; font-size: 22px; font-weight: 800; color: #ffffff; }",
    ".lsm-close { width: 36px !important; height: 36px !important; min-width: 36px !important; margin: 0 !important; padding: 0 !important; border-radius: 10px !important; border: 1px solid rgba(148, 163, 184, 0.26) !important; background: #071022 !important; color: #e2e8f0 !important; font-size: 18px !important; cursor: pointer; }",
    ".lsm-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }",
    "@media (max-width: 640px) { .lsm-grid { grid-template-columns: 1fr; } }",
    ".lsm-box, .lsm-row { background: #071022; border: 1px solid rgba(148, 163, 184, 0.18); border-radius: 12px; padding: 15px 16px; }",
    ".lsm-tag { font-size: 11px; font-weight: 800; letter-spacing: 0.08em; color: #f5c85b; margin-bottom: 6px; }",
    ".lsm-box h4 { margin: 0 0 8px; font-size: 16px; color: #ffffff; }",
    ".lsm-box p { margin: 0 0 8px; font-size: 13.5px; line-height: 1.5; color: #cbd5e1; }",
    ".lsm-list { display: flex; flex-direction: column; gap: 10px; }",
    ".lsm-row { display: flex; flex-direction: column; gap: 4px; font-size: 13.5px; line-height: 1.5; color: #cbd5e1; }",
    ".lsm-row b { color: #f5c85b; font-size: 14px; }",
    ".lsm-links { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 12px; }",
    ".lsm-links a { flex: 1 1 180px; text-align: center; padding: 11px 14px; border-radius: 10px; background: #162544; border: 1px solid rgba(148, 163, 184, 0.25); color: #f8fafc; font-size: 13.5px; font-weight: 700; text-decoration: none; }",
    ".lsm-foot { display: flex; justify-content: flex-end; margin-top: 20px; }",
    ".lsm-cta { width: auto !important; margin: 0 !important; padding: 11px 22px !important; border-radius: 999px !important; border: 0 !important; background: #f5c85b !important; color: #0b1426 !important; font-size: 13.5px !important; font-weight: 800 !important; cursor: pointer; }"
  ].join("\n");
  document.head.appendChild(style);

  const backdrop = document.createElement("div");
  backdrop.id = "lsa-modal-backdrop";
  backdrop.innerHTML =
    '<div class="lsm-card" role="dialog" aria-modal="true">' +
      '<div class="lsm-head">' +
        '<h3 id="lsm-title"></h3>' +
        '<button type="button" class="lsm-close" aria-label="Close">×</button>' +
      '</div>' +
      '<div id="lsm-body"></div>' +
      '<div class="lsm-foot">' +
        '<button type="button" id="lsm-cta" class="lsm-cta"></button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(backdrop);

  function getLang() {
    const active = document.querySelector("#lsa-root .lsa-lang button.active");
    return active && active.getAttribute("data-lang") === "kk" ? "kk" : "ru";
  }

  function closeModal() {
    backdrop.classList.remove("open");
  }

  let currentAct = "platform";
  backdrop.querySelector(".lsm-close").onclick = closeModal;
  backdrop.onclick = function (e) {
    if (e.target === backdrop) closeModal();
  };
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });
  document.getElementById("lsm-cta").onclick = function () {
    closeModal();
    if (currentAct === "wa") {
      window.open(WA, "_blank", "noopener,noreferrer");
      return;
    }
    const enter = document.querySelector("#lsa-root [data-act='platform']");
    if (enter) enter.click();
  };

  document.addEventListener("click", function (e) {
    const link = e.target.closest && e.target.closest("#lsa-root .lsa-links a");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    const pack = CONTENT[getLang()][href];
    if (!pack) return;
    e.preventDefault();
    document.getElementById("lsm-title").textContent = pack.title;
    document.getElementById("lsm-body").innerHTML = pack.html;
    document.getElementById("lsm-cta").textContent = pack.cta;
    currentAct = pack.act;
    backdrop.classList.add("open");
  });
})();
