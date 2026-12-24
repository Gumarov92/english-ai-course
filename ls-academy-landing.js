(function () {
  if (document.getElementById("lsa-root")) return;

  const WA_URL = "https://" + "wa.me/77471794788";
  const CONTACT_LINE_RU = "+7 747 179 47 88 · Казахстан";
  const CONTACT_LINE_KK = "+7 747 179 47 88 · Қазақстан";

  const DATA = {
    ru: {
      brandSub: "by Lyazzat Serikbayevna",
      nav: [
        { label: "Курсы", href: "#lsa-directions" },
        { label: "Уровни", href: "#lsa-levels" },
        { label: "Как это работает", href: "#lsa-steps" },
        { label: "Вопросы", href: "#lsa-faq" },
        { label: "Контакты", href: "#lsa-cta" }
      ],
      login: "Войти",
      trial: "Пробный урок",
      tabs: {
        en: {
          tab: "Английский 365",
          headline: "Английский язык: 365 дней, шаг за шагом",
          desc: "Разговорная практика, слова и грамматика в одной годовой программе.",
          primary: "Узнать свой уровень →",
          secondary: "Записаться на урок →"
        },
        ielts: {
          tab: "IELTS",
          headline: "Подготовка к IELTS: уверенный балл шаг за шагом",
          desc: "Listening, Reading, Writing и Speaking по формату экзамена с разбором ошибок.",
          primary: "Узнать свой уровень →",
          secondary: "Записаться на урок →"
        }
      },
      teacher: "Вход для преподавателей →",
      dirTitle: "Наши направления",
      dirs: [
        {
          code: "365",
          title: "Английский язык, 365 дней",
          items: [
            ["Speak.", "Разговорная практика: знакомство, кафе, поездки, собеседование."],
            ["Words.", "Словарь и карточки: новые слова с примерами и повторением."],
            ["Grammar.", "Грамматика без зубрёжки: объяснение, пример и сразу упражнение."]
          ]
        },
        {
          code: "IELTS",
          title: "Подготовка к экзамену",
          items: [
            ["Listening.", "Понимание английской речи на слух."],
            ["Reading.", "Работа с текстами и типами вопросов."],
            ["Writing.", "Два письменных задания экзамена."],
            ["Speaking.", "Тренировка беседы с экзаменатором."]
          ]
        }
      ],
      levelsTitle: "Уровни английского",
      levels: [
        ["A1", "Начинаю с нуля и учу простые фразы"],
        ["A2", "Говорю о себе и повседневных делах"],
        ["B1", "Поддерживаю разговор на знакомые темы"],
        ["B2", "Свободно общаюсь и спорю по делу"],
        ["C1", "Уверенно учусь и работаю на английском", true]
      ],
      stepsTitle: "Как это работает",
      steps: [
        ["1. Проходите тест", "Определяем ваш уровень и цель."],
        ["2. Выбираете направление", "Курс английского на 365 дней или подготовка к IELTS."],
        ["3. Занимаетесь", "Ходите на уроки, выполняете задания и видите свой прогресс."]
      ],
      faqTitle: "Частые вопросы",
      faqs: [
        ["Сколько стоит обучение?", "Стоимость зависит от выбранного направления («Английский 365» или IELTS) и формата. Напишите в WhatsApp — отправим актуальные тарифы."],
        ["Сколько длится курс английского?", "Основная программа рассчитана на 365 дней ежедневной практики короткими шагами."],
        ["Занятия онлайн или в центре?", "Платформа и задания доступны онлайн с телефона и компьютера в удобное время."],
        ["Можно начать с нуля?", "Да, обучение начинается с уровня A1: базовые фразы, словарь с примерами и понятная грамматика."]
      ],
      ctaTitle: "Ready to speak?",
      ctaDesc: "Напишите нам, и мы подберём время первого урока.",
      ctaBtn: "Оставить заявку",
      footerLeft: "LS Academy by Lyazzat Serikbayevna",
      footerRight: CONTACT_LINE_RU
    },
    kk: {
      brandSub: "by Lyazzat Serikbayevna",
      nav: [
        { label: "Курстар", href: "#lsa-directions" },
        { label: "Деңгейлер", href: "#lsa-levels" },
        { label: "Қалай өтеді", href: "#lsa-steps" },
        { label: "Сұрақтар", href: "#lsa-faq" },
        { label: "Байланыс", href: "#lsa-cta" }
      ],
      login: "Кіру",
      trial: "Сынақ сабақ",
      tabs: {
        en: {
          tab: "Ағылшын 365",
          headline: "Ағылшын тілі: 365 күн, қадам-қадаммен",
          desc: "Сөйлеу тәжірибесі, сөздік пен грамматика бір жылдық бағдарламада.",
          primary: "Деңгейімді білу →",
          secondary: "Сабаққа жазылу →"
        },
        ielts: {
          tab: "IELTS",
          headline: "IELTS-ке дайындық: жоғары балл қадам-қадаммен",
          desc: "Listening, Reading, Writing және Speaking емтихан форматында, қателерді талдаумен.",
          primary: "Деңгейімді білу →",
          secondary: "Сабаққа жазылу →"
        }
      },
      teacher: "Мұғалімдерге кіру →",
      dirTitle: "Біздің бағыттар",
      dirs: [
        {
          code: "365",
          title: "Ағылшын тілі, 365 күн",
          items: [
            ["Speak.", "Сөйлеу тәжірибесі: танысу, кафе, саяхат, сұхбат."],
            ["Words.", "Сөздік пен карточкалар: жаңа сөздер мысалмен және қайталаумен."],
            ["Grammar.", "Жаттаусыз грамматика: түсіндірме, мысал және бірден жаттығу."]
          ]
        },
        {
          code: "IELTS",
          title: "Емтиханға дайындық",
          items: [
            ["Listening.", "Ағылшын сөзін тыңдап түсіну."],
            ["Reading.", "Мәтіндермен және сұрақ түрлерімен жұмыс."],
            ["Writing.", "Емтиханның екі жазбаша тапсырмасы."],
            ["Speaking.", "Емтихан алушымен сұхбатқа жаттығу."]
          ]
        }
      ],
      levelsTitle: "Ағылшын тілінің деңгейлері",
      levels: [
        ["A1", "Нөлден бастап, қарапайым тіркестерді үйренемін"],
        ["A2", "Өзім және күнделікті істерім туралы айтамын"],
        ["B1", "Таныс тақырыптарда әңгімені қолдаймын"],
        ["B2", "Еркін сөйлесіп, пікірімді дәлелдеймін"],
        ["C1", "Ағылшын тілінде сеніммен оқып, жұмыс істеймін", true]
      ],
      stepsTitle: "Оқу қалай өтеді",
      steps: [
        ["1. Тест тапсырасыз", "Деңгейіңіз бен мақсатыңызды анықтаймыз."],
        ["2. Бағытты таңдайсыз", "365 күндік ағылшын курсы немесе IELTS-ке дайындық."],
        ["3. Оқисыз", "Сабаққа қатысып, тапсырма орындап, прогресіңізді көресіз."]
      ],
      faqTitle: "Жиі қойылатын сұрақтар",
      faqs: [
        ["Оқу қанша тұрады?", "Бағасы таңдалған бағытқа («Ағылшын 365» немесе IELTS) байланысты. WhatsApp-қа жазыңыз — өзекті тарифтерді жібереміз."],
        ["Ағылшын курсы қанша уақытқа созылады?", "Негізгі бағдарлама 365 күн бойы қысқа қадамдармен күнделікті жаттығуға арналған."],
        ["Сабақ онлайн ба, әлде орталықта ма?", "Платформа мен тапсырмалар телефоннан да, компьютерден де онлайн қолжетімді."],
        ["Нөлден бастауға бола ма?", "Иә, оқу A1 деңгейінен басталады: қарапайым тіркестер, мысалды сөздік және түсінікті грамматика."]
      ],
      ctaTitle: "Ready to speak?",
      ctaDesc: "Бізге жазыңыз, алғашқы сабақтың уақытын бірге таңдаймыз.",
      ctaBtn: "Өтінім қалдыру",
      footerLeft: "LS Academy by Lyazzat Serikbayevna",
      footerRight: CONTACT_LINE_KK
    }
  };

  let lang = "ru";
  let track = "en";

  const style = document.createElement("style");
  style.textContent = `
      #lsa-root .lsa-links,
    #lsa-root .lsa-sec {
      display: none !important;
    }
    #lsa-root .lsa-hero {
      min-height: calc(100vh - 96px) !important;
      padding-bottom: 16px !important;
    }

         html, body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      height: 100% !important;
      max-width: none !important;
      background: #071022 !important;
    }
    body:not(.lsa-app-open) #lsa-root {
      position: fixed !important;
      inset: 0 !important;
      width: 100vw !important;
      height: 100vh !important;
      overflow-y: auto !important;
      overflow-x: hidden !important;
      z-index: 99999 !important;
      margin: 0 !important;
      left: 0 !important;
      top: 0 !important;
    }
    body.lsa-app-open #lsa-root {
      display: none !important;
    }
        html, body {
      max-width: none !important;
      width: 100% !important;
      margin: 0 !important;
    }
    body.lsa-app-open {
      background-color: #071022 !important;
      background-image:
        linear-gradient(rgba(148, 163, 184, 0.045) 1px, transparent 1px),
        linear-gradient(90deg, rgba(148, 163, 184, 0.045) 1px, transparent 1px) !important;
      background-size: 36px 36px !important;
      color: #f8fafc !important;
      padding: 24px 32px 64px !important;
      min-height: 100vh !important;
      max-width: none !important;
    }
    body.lsa-app-open > .card,
    body.lsa-app-open > #output,
    body.lsa-app-open > details,
    body.lsa-app-open > #lsa-back-bar {
      width: 100% !important;
      max-width: 1180px !important;
      margin: 0 auto 18px !important;
      border-radius: 16px !important;
      box-sizing: border-box !important;
    }
    body.lsa-app-open > .card,
    body.lsa-app-open > #output,
    body.lsa-app-open > details,
    body.lsa-app-open .card {
      background: #0f1b33 !important;
      color: #f1f5f9 !important;
      border: 1px solid rgba(148, 163, 184, 0.2) !important;
      padding: 24px 28px !important;
      box-shadow: 0 18px 44px rgba(0, 0, 0, 0.35) !important;
    }
    body.lsa-app-open > #lsa-back-bar {
      display: flex !important;
      justify-content: flex-start !important;
      background: transparent !important;
      border: 0 !important;
      padding: 0 !important;
      box-shadow: none !important;
    }
    body.lsa-app-open label,
    body.lsa-app-open summary,
    body.lsa-app-open h1,
    body.lsa-app-open h2,
    body.lsa-app-open h3,
    body.lsa-app-open h4,
    body.lsa-app-open p,
    body.lsa-app-open li,
    body.lsa-app-open div {
      color: #e2e8f0 !important;
    }
    body.lsa-app-open #output h2,
    body.lsa-app-open #output h3,
    body.lsa-app-open #output h4 {
      background: #162544 !important;
      border-left: 4px solid #f5c85b !important;
      color: #fde68a !important;
    }
    body.lsa-app-open #output strong {
      background: rgba(245, 200, 91, 0.2) !important;
      color: #fde68a !important;
    }
    body.lsa-app-open input,
    body.lsa-app-open select,
    body.lsa-app-open textarea {
      width: 100% !important;
      background: #071022 !important;
      color: #f8fafc !important;
      border: 1px solid rgba(148, 163, 184, 0.34) !important;
      border-radius: 10px !important;
      padding: 12px 14px !important;
      margin: 6px 0 12px !important;
    }
    body.lsa-app-open button {
      width: auto !important;
      min-width: 0 !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      padding: 11px 20px !important;
      border-radius: 10px !important;
      background: #f5c85b !important;
      color: #0b1426 !important;
      border: 0 !important;
      font-weight: 800 !important;
    }
    body.lsa-app-open button.sec {
      background: #1d325c !important;
      color: #f8fafc !important;
      border: 1px solid rgba(148, 163, 184, 0.28) !important;
    }
    body.lsa-app-open button.stop {
      background: #7f1d1d !important;
      color: #fecaca !important;
    }
    body.lsa-app-open .row {
      display: flex !important;
      gap: 10px !important;
      flex-wrap: wrap !important;
    }
    body.lsa-app-open .row button,
    body.lsa-app-open .row a {
      flex: 1 1 180px !important;
    }
    #lsa-back-bar {
      display: none;
    }
    #lsa-root .lsa-stage {
      gap: 24px !important;
      flex-wrap: wrap !important;
    }
    #lsa-root .lsa-bubble {
      position: static !important;
    }



    #lsa-root button {
      width: auto !important;
      min-width: 0 !important;
      max-width: none !important;
      margin: 0 !important;
      box-shadow: none !important;
      background-image: none !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
    #lsa-root .lsa-btn-main,
    #lsa-root .lsa-pill-gold {
      background: #f5c85b !important;
      color: #0b1426 !important;
      border: 0 !important;
    }
    #lsa-root .lsa-btn-dark {
      background: #0f1d38 !important;
      color: #f8fafc !important;
      border: 1px solid rgba(148, 163, 184, 0.26) !important;
    }
    #lsa-root .lsa-login,
    #lsa-root .lsa-teacher,
    #lsa-root .lsa-lang button:not(.active),
    #lsa-root .lsa-switch button:not(.active) {
      background: transparent !important;
      border: 0 !important;
      color: #cbd5e1 !important;
    }
    #lsa-root .lsa-lang button.active,
    #lsa-root .lsa-switch button.active {
      background: #2563eb !important;
      color: #ffffff !important;
      border: 0 !important;
    }
    #lsa-root header,
    #lsa-root section,
    #lsa-root footer,
    #lsa-root nav {
      max-width: none !important;
      border: 0 !important;
      box-shadow: none !important;
      background: transparent !important;
    }


    #lsa-root {
      width: 100vw;
      min-height: 100vh;
      margin: 0;
    }
    .lsa-wrap {
      max-width: 1360px !important;
      width: 100%;
      margin: 0 auto;
      padding: 0 24px;
    }
    .lsa-hero {
      min-height: calc(100vh - 82px);
      justify-content: center;
    }

    #lsa-root {
      background-color: #071022;
      background-image:
        linear-gradient(rgba(148, 163, 184, 0.045) 1px, transparent 1px),
        linear-gradient(90deg, rgba(148, 163, 184, 0.045) 1px, transparent 1px);
      background-size: 36px 36px;
      color: #f8fafc;
      font-family: "Inter", "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      padding: 18px 20px 36px;
      box-sizing: border-box;
    }
    #lsa-root * { box-sizing: border-box; }
    .lsa-wrap { max-width: 1040px; margin: 0 auto; }
    .lsa-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      padding-bottom: 24px;
    }
    .lsa-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #f8fafc;
      text-decoration: none;
    }
       .lsa-logo {
      width: 50px;
      height: 50px;
      border-radius: 13px;
      background: #2563eb;
      color: #ffffff;
      font-weight: 900;
      font-size: 20px;
      display: grid;
      place-items: center;
    }
    .lsa-brand-name { font-weight: 800; font-size: 20px; line-height: 1.15; }
    .lsa-brand-sub { font-size: 13px; color: #94a3b8; }

    .lsa-links {
      display: flex;
      gap: 18px;
      flex-wrap: wrap;
      font-size: 12.5px;
      color: #cbd5e1;
    }
    .lsa-links a { color: inherit; text-decoration: none; }
    .lsa-links a:hover { color: #ffffff; }
    .lsa-right {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .lsa-lang {
      display: inline-flex;
      border: 1px solid rgba(148, 163, 184, 0.28);
      border-radius: 9px;
      padding: 2px;
      background: #0d1930;
    }
    .lsa-lang button {
      border: 0;
      border-radius: 7px;
      padding: 4px 10px;
      font-size: 12px;
      font-weight: 700;
      background: transparent;
      color: #94a3b8;
      cursor: pointer;
    }
    .lsa-lang button.active {
      background: #2563eb;
      color: #ffffff;
    }
    .lsa-login {
      border: 0;
      background: transparent;
      color: #f8fafc;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      padding: 6px 8px;
    }
    .lsa-pill-gold {
      border: 0;
      border-radius: 9px;
      padding: 8px 14px;
      background: #f5c85b;
      color: #0b1426;
      font-size: 12.5px;
      font-weight: 800;
      cursor: pointer;
    }
    .lsa-hero {
      position: relative;
      text-align: center;
      padding: 38px 0 84px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
    }
    .lsa-switch {
      display: inline-flex;
      gap: 4px;
      padding: 4px;
      border-radius: 999px;
      background: #0f1d38;
      border: 1px solid rgba(148, 163, 184, 0.2);
      margin-bottom: 10px;
    }
    .lsa-switch button {
      border: 0;
      border-radius: 999px;
      padding: 7px 16px;
      font-size: 12.5px;
      font-weight: 700;
      background: transparent;
      color: #94a3b8;
      cursor: pointer;
    }
    .lsa-switch button.active {
      background: #2563eb;
      color: #ffffff;
    }
    .lsa-stage {
      position: relative;
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .lsa-wordmark {
      margin: 0;
      font-size: clamp(44px, 9.2vw, 94px);
      line-height: 0.95;
      font-weight: 900;
      letter-spacing: 0.02em;
      color: #f5c85b;
    }
    .lsa-bubble {
      position: absolute;
      top: 6px;
      padding: 8px 14px;
      border-radius: 12px;
      background: #0f1d38;
      border: 1px solid rgba(148, 163, 184, 0.22);
      color: #e2e8f0;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
    }
    .lsa-bubble.left { left: 10px; transform: rotate(-6deg); }
    .lsa-bubble.right { right: 10px; transform: rotate(5deg); }
    @media (max-width: 780px) {
      .lsa-bubble { display: none; }
    }
    .lsa-by { font-size: 12.5px; color: #94a3b8; margin-top: -2px; }
    .lsa-h2 {
      margin: 8px 0 0;
      font-size: clamp(24px, 3.6vw, 38px);
      line-height: 1.16;
      font-weight: 800;
      max-width: 680px;
      color: #ffffff;
    }
    .lsa-sub {
      margin: 0;
      font-size: 14.5px;
      line-height: 1.5;
      color: #94a3b8;
      max-width: 560px;
    }
    .lsa-ctas {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      justify-content: center;
      margin-top: 10px;
    }
    .lsa-btn-main, .lsa-btn-dark {
      border-radius: 999px;
      padding: 13px 26px;
      font-size: 13.5px;
      font-weight: 800;
      cursor: pointer;
    }
    .lsa-btn-main {
      border: 0;
      background: #f5c85b;
      color: #0b1426;
    }
    .lsa-btn-dark {
      border: 1px solid rgba(148, 163, 184, 0.26);
      background: #0f1d38;
      color: #f8fafc;
    }
    .lsa-teacher {
      border: 0;
      background: transparent;
      color: #94a3b8;
      font-size: 11.5px;
      cursor: pointer;
      margin-top: 2px;
    }
    .lsa-sec { padding: 48px 0; }
    .lsa-sec-title {
      margin: 0 0 22px;
      font-size: 24px;
      font-weight: 800;
      color: #ffffff;
    }
    .lsa-dir-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
    }
    @media (max-width: 740px) {
      .lsa-dir-grid { grid-template-columns: 1fr; }
    }
    .lsa-card {
      background: #0f1b33;
      border: 1px solid rgba(148, 163, 184, 0.16);
      border-radius: 14px;
      padding: 24px;
    }
    .lsa-code {
      font-size: 24px;
      font-weight: 900;
      color: #f5c85b;
      margin-bottom: 10px;
    }
    .lsa-card-title {
      font-size: 17px;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 14px;
    }
    .lsa-card p {
      margin: 0 0 9px;
      font-size: 13.5px;
      line-height: 1.5;
      color: #cbd5e1;
    }
    .lsa-card p strong { color: #ffffff; }
    .lsa-levels {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 14px;
    }
    @media (max-width: 780px) {
      .lsa-levels { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    .lsa-level-wide { grid-column: 1 / -1; }
    .lsa-steps {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 18px;
    }
    @media (max-width: 740px) {
      .lsa-steps { grid-template-columns: 1fr; }
    }
    .lsa-step {
      border-top: 2px solid #f5c85b;
      padding-top: 14px;
    }
    .lsa-step h4 { margin: 0 0 6px; font-size: 15px; color: #ffffff; }
    .lsa-step p { margin: 0; font-size: 13px; color: #94a3b8; line-height: 1.45; }
    .lsa-faq-wrap { max-width: 680px; margin: 0 auto; }
    .lsa-faq-wrap .lsa-sec-title { text-align: left; }
    .lsa-faq details {
      background: #0f1b33;
      border: 1px solid rgba(148, 163, 184, 0.16);
      border-radius: 10px;
      padding: 13px 16px;
      margin-bottom: 10px;
      font-size: 13.5px;
      color: #f8fafc;
    }
    .lsa-faq summary {
      cursor: pointer;
      font-weight: 700;
      list-style: none;
    }
    .lsa-faq summary::before {
      content: "▸ ";
      color: #cbd5e1;
      font-size: 12px;
    }
    .lsa-faq details[open] summary::before { content: "▾ "; }
    .lsa-faq p {
      margin: 10px 0 0;
      color: #94a3b8;
      line-height: 1.5;
    }
    .lsa-cta-box {
      background: #0f1b33;
      border: 1px solid rgba(148, 163, 184, 0.18);
      border-radius: 16px;
      padding: 40px 24px;
      text-align: center;
      margin-top: 20px;
    }
    .lsa-cta-box h3 {
      margin: 0 0 8px;
      font-size: clamp(28px, 4vw, 38px);
      font-weight: 900;
      color: #ffffff;
    }
    .lsa-cta-box p {
      margin: 0 0 20px;
      font-size: 13.5px;
      color: #94a3b8;
    }
    .lsa-footer {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-top: 28px;
      font-size: 11.5px;
      color: #64748b;
    }
  `;
  document.head.appendChild(style);

  const root = document.createElement("div");
  root.id = "lsa-root";
  document.body.insertBefore(root, document.body.firstChild);

   const backBar = document.createElement("div");
  backBar.id = "lsa-back-bar";
  const backBtn = document.createElement("button");
  backBtn.type = "button";
  backBtn.style.padding = "10px 18px";
  backBtn.style.cursor = "pointer";
  backBtn.onclick = function () {
    document.body.classList.remove("lsa-app-open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  backBar.appendChild(backBtn);
  document.body.insertBefore(backBar, root.nextSibling);

  function goPlatform() {
    backBtn.textContent = lang === "kk" ? "← Басты бетке" : "← На главную";
    document.body.classList.add("lsa-app-open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }


  function openWa(msg) {
    window.open(WA_URL + "?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
  }

  function render() {
    const c = DATA[lang];
    const t = c.tabs[track];
    root.innerHTML =
      '<div class="lsa-wrap">' +
        '<header class="lsa-nav">' +
          '<a class="lsa-brand" href="#lsa-root">' +
            '<div class="lsa-logo">LS</div>' +
            '<div><div class="lsa-brand-name">LS Academy</div><div class="lsa-brand-sub">' + c.brandSub + '</div></div>' +
          '</a>' +
          '<nav class="lsa-links">' +
            c.nav.map(function (n) { return '<a href="' + n.href + '">' + n.label + '</a>'; }).join("") +
          '</nav>' +
          '<div class="lsa-right">' +
            '<div class="lsa-lang">' +
              '<button type="button" data-lang="ru" class="' + (lang === "ru" ? "active" : "") + '">Рус</button>' +
              '<button type="button" data-lang="kk" class="' + (lang === "kk" ? "active" : "") + '">Қаз</button>' +
            '</div>' +
            '<button type="button" class="lsa-login" data-act="platform">' + c.login + '</button>' +
            '<button type="button" class="lsa-pill-gold" data-act="wa">' + c.trial + '</button>' +
          '</div>' +
        '</header>' +
        '<section class="lsa-hero">' +
          '<div class="lsa-switch">' +
            '<button type="button" data-track="en" class="' + (track === "en" ? "active" : "") + '">' + c.tabs.en.tab + '</button>' +
            '<button type="button" data-track="ielts" class="' + (track === "ielts" ? "active" : "") + '">' + c.tabs.ielts.tab + '</button>' +
          '</div>' +
          '<div class="lsa-stage">' +
            '<div class="lsa-bubble left">Hello! How are you?</div>' +
            '<h1 class="lsa-wordmark">LS ACADEMY</h1>' +
            '<div class="lsa-bubble right">I\'m great, thanks!</div>' +
          '</div>' +
          '<div class="lsa-by">' + c.brandSub + '</div>' +
          '<h2 class="lsa-h2">' + t.headline + '</h2>' +
          '<p class="lsa-sub">' + t.desc + '</p>' +
          '<div class="lsa-ctas">' +
            '<button type="button" class="lsa-btn-main" data-act="platform">' + t.primary + '</button>' +
            '<button type="button" class="lsa-btn-dark" data-act="wa">' + t.secondary + '</button>' +
          '</div>' +
          '<button type="button" class="lsa-teacher" data-act="platform">' + c.teacher + '</button>' +
        '</section>' +
        '<section class="lsa-sec" id="lsa-directions">' +
          '<h3 class="lsa-sec-title">' + c.dirTitle + '</h3>' +
          '<div class="lsa-dir-grid">' +
            c.dirs.map(function (d) {
              return '<div class="lsa-card">' +
                '<div class="lsa-code">' + d.code + '</div>' +
                '<div class="lsa-card-title">' + d.title + '</div>' +
                d.items.map(function (pair) { return '<p><strong>' + pair[0] + '</strong> ' + pair[1] + '</p>'; }).join("") +
              '</div>';
            }).join("") +
          '</div>' +
        '</section>' +
        '<section class="lsa-sec" id="lsa-levels">' +
          '<h3 class="lsa-sec-title">' + c.levelsTitle + '</h3>' +
          '<div class="lsa-levels">' +
            c.levels.map(function (lv) {
              return '<div class="lsa-card' + (lv[2] ? ' lsa-level-wide' : '') + '">' +
                '<div class="lsa-code">' + lv[0] + '</div>' +
                '<p>' + lv[1] + '</p>' +
              '</div>';
            }).join("") +
          '</div>' +
        '</section>' +
        '<section class="lsa-sec" id="lsa-steps">' +
          '<h3 class="lsa-sec-title">' + c.stepsTitle + '</h3>' +
          '<div class="lsa-steps">' +
            c.steps.map(function (st) {
              return '<div class="lsa-step"><h4>' + st[0] + '</h4><p>' + st[1] + '</p></div>';
            }).join("") +
          '</div>' +
        '</section>' +
        '<section class="lsa-sec lsa-faq" id="lsa-faq">' +
          '<div class="lsa-faq-wrap">' +
            '<h3 class="lsa-sec-title">' + c.faqTitle + '</h3>' +
            c.faqs.map(function (fq) {
              return '<details><summary>' + fq[0] + '</summary><p>' + fq[1] + '</p></details>';
            }).join("") +
          '</div>' +
        '</section>' +
        '<section class="lsa-sec" id="lsa-cta">' +
          '<div class="lsa-cta-box">' +
            '<h3>' + c.ctaTitle + '</h3>' +
            '<p>' + c.ctaDesc + '</p>' +
            '<button type="button" class="lsa-btn-main" data-act="wa">' + c.ctaBtn + '</button>' +
          '</div>' +
          '<footer class="lsa-footer">' +
            '<span>' + c.footerLeft + '</span>' +
            '<span>' + c.footerRight + '</span>' +
          '</footer>' +
        '</section>' +
      '</div>';

    root.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.onclick = function () {
        lang = btn.getAttribute("data-lang");
        render();
      };
    });
    root.querySelectorAll("[data-track]").forEach(function (btn) {
      btn.onclick = function () {
        track = btn.getAttribute("data-track");
        render();
      };
    });
    root.querySelectorAll("[data-act='platform']").forEach(function (btn) {
      btn.onclick = goPlatform;
    });
    root.querySelectorAll("[data-act='wa']").forEach(function (btn) {
      btn.onclick = function () {
        const msg = lang === "kk"
          ? "Сәлеметсіз бе! LS Academy («" + t.tab + "») алғашқы сабағына жазылғым келеді."
          : "Здравствуйте! Хочу записаться на первый урок в LS Academy («" + t.tab + "»).";
        openWa(msg);
      };
    });
  }

  render();
})();
