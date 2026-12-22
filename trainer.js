(function () {
  const out = document.getElementById("output");
  const langSel = document.getElementById("lang");
  if (!out) return;

  const items = [
    { c: "base", en: "Welcome.", ru: ["Добро", "пожаловать"], ruX: ["ещё", "сюда"], kk: ["Қош", "келдіңіз"], kkX: ["тағы", "мұнда"] },
    { c: "base", en: "Good morning.", ru: ["Доброе", "утро"], ruX: ["вечер", "день"], kk: ["Қайырлы", "таң"], kkX: ["кеш", "түн"] },
    { c: "base", en: "Good evening.", ru: ["Добрый", "вечер"], ruX: ["утро", "ночь"], kk: ["Қайырлы", "кеш"], kkX: ["таң", "күн"] },
    { c: "base", en: "Thank you very much.", ru: ["Большое", "спасибо"], ruX: ["пожалуйста", "хорошо"], kk: ["Көп", "рахмет"], kkX: ["жақсы", "оқасы"] },
    { c: "base", en: "You are welcome.", ru: ["Пожалуйста", "обращайтесь"], ruX: ["спасибо", "извините"], kk: ["Оқасы", "жоқ"], kkX: ["рахмет", "бар"] },
    { c: "base", en: "See you tomorrow.", ru: ["До", "завтра"], ruX: ["вчера", "позже"], kk: ["Ертең", "көріскенше"], kkX: ["бүгін", "кеше"] },
    { c: "base", en: "I am ready to learn.", ru: ["Я", "готов", "учиться"], ruX: ["спать", "идти"], kk: ["Мен", "оқуға", "дайынмын"], kkX: ["кеше", "үйде"] },
    { c: "base", en: "How are you today?", ru: ["Как", "вы", "сегодня?"], ruX: ["где", "почему"], kk: ["Бүгін", "қалыңыз", "қалай?"], kkX: ["неге", "қайда"] },
    { c: "base", en: "Nice to meet you.", ru: ["Приятно", "познакомиться"], ruX: ["увидеть", "слышать"], kk: ["Танысқаныма", "қуаныштымын"], kkX: ["көргеніме", "ренжідім"] },
    { c: "base", en: "Excuse me please.", ru: ["Извините", "пожалуйста"], ruX: ["спасибо", "конечно"], kk: ["Кешіріңіз", "өтінемін"], kkX: ["рахмет", "әрине"] },
    { c: "base", en: "I understand clearly.", ru: ["Я", "всё", "ясно", "понимаю"], ruX: ["слышу", "забыл"], kk: ["Мен", "бәрін", "анық", "түсінемін"], kkX: ["естимін", "ұмыттым"] },
    { c: "base", en: "Could you repeat that?", ru: ["Не", "могли", "бы", "повторить?"], ruX: ["забыть", "уйти"], kk: ["Қайталап", "жібере", "аласыз", "ба?"], kkX: ["жазу", "кету"] },
    { c: "base", en: "Please speak more slowly.", ru: ["Говорите", "пожалуйста", "медленнее"], ruX: ["быстрее", "громче"], kk: ["Өтінемін", "баяуырақ", "сөйлеңіз"], kkX: ["қаттырақ", "тезірек"] },
    { c: "base", en: "Do you need any help?", ru: ["Вам", "нужна", "помощь?"], ruX: ["время", "вода"], kk: ["Сізге", "көмек", "керек", "пе?"], kkX: ["кітап", "уақыт"] },
    { c: "base", en: "Everything is fine now.", ru: ["Сейчас", "всё", "хорошо"], ruX: ["поздно", "плохо"], kk: ["Қазір", "бәрі", "жақсы"], kkX: ["кеш", "қиын"] },
    { c: "life", en: "I live in Kazakhstan.", ru: ["Я", "живу", "в", "Казахстане"], ruX: ["работаю", "учусь"], kk: ["Мен", "Қазақстанда", "тұрамын"], kkX: ["барамын", "оқимын"] },
    { c: "life", en: "She speaks English well.", ru: ["Она", "хорошо", "говорит", "по-английски"], ruX: ["пишет", "читает"], kk: ["Ол", "ағылшынша", "жақсы", "сөйлейді"], kkX: ["оқиды", "жазады"] },
    { c: "life", en: "I drink tea every morning.", ru: ["Я", "пью", "чай", "каждое", "утро"], ruX: ["кофе", "вечер"], kk: ["Мен", "күн", "сайын", "таңертең", "шай", "ішемін"], kkX: ["сүт", "кешке"] },
    { c: "life", en: "This book is very useful.", ru: ["Эта", "книга", "очень", "полезна"], ruX: ["скучная", "дорогая"], kk: ["Бұл", "кітап", "өте", "пайдалы"], kkX: ["қымбат", "ескі"] },
    { c: "life", en: "They study together online.", ru: ["Они", "учатся", "вместе", "онлайн"], ruX: ["дома", "отдельно"], kk: ["Олар", "онлайн", "бірге", "оқиды"], kkX: ["жұмыс", "бөлек"] },
    { c: "life", en: "Where is the nearest station?", ru: ["Где", "ближайшая", "станция?"], ruX: ["улица", "школа"], kk: ["Ең", "жақын", "станция", "қайда?"], kkX: ["мектеп", "көше"] },
    { c: "life", en: "I usually wake up early.", ru: ["Я", "обычно", "просыпаюсь", "рано"], ruX: ["поздно", "редко"], kk: ["Мен", "әдетте", "ерте", "оянамын"], kkX: ["кеш", "сирек"] },
    { c: "life", en: "We ordered dinner at home.", ru: ["Мы", "заказали", "ужин", "домой"], ruX: ["завтрак", "утром"], kk: ["Біз", "үйге", "кешкі", "ас", "алдырттық"], kkX: ["таңғы", "күндіз"] },
    { c: "life", en: "The weather is warm today.", ru: ["Сегодня", "тёплая", "погода"], ruX: ["холодная", "дождь"], kk: ["Бүгін", "ауа", "райы", "жылы"], kkX: ["суық", "жел"] },
    { c: "life", en: "Can I pay by card?", ru: ["Можно", "оплатить", "картой?"], ruX: ["наличными", "завтра"], kk: ["Картамен", "төлеуге", "бола", "ма?"], kkX: ["қолма-қол", "ертең"] },
    { c: "life", en: "He goes to the gym.", ru: ["Он", "ходит", "в", "спортзал"], ruX: ["парк", "офис"], kk: ["Ол", "спортзалға", "барады"], kkX: ["саябаққа", "келеді"] },
    { c: "life", en: "I forgot my umbrella yesterday.", ru: ["Вчера", "я", "забыл", "зонт"], ruX: ["ключ", "сегодня"], kk: ["Кеше", "мен", "қолшатырымды", "ұмытып", "кеттім"], kkX: ["кілтімді", "бүгін"] },
    { c: "life", en: "Turn left at the corner.", ru: ["Поверните", "налево", "на", "углу"], ruX: ["направо", "прямо"], kk: ["Бұрышта", "солға", "бұрылыңыз"], kkX: ["оңға", "түзу"] },
    { c: "life", en: "My flight leaves at noon.", ru: ["Мой", "рейс", "вылетает", "в", "полдень"], ruX: ["поезд", "ночью"], kk: ["Менің", "рейсім", "түсте", "ұшады"], kkX: ["пойызым", "түнде"] },
    { c: "life", en: "We enjoy walking after work.", ru: ["Мы", "любим", "гулять", "после", "работы"], ruX: ["спать", "до"], kk: ["Біз", "жұмыстан", "кейін", "серуендегенді", "ұнатамыз"], kkX: ["ұйықтауды", "дейін"] },
    { c: "ielts", en: "We have a meeting now.", ru: ["У", "нас", "сейчас", "встреча"], ruX: ["урок", "отпуск"], kk: ["Қазір", "бізде", "кездесу", "бар"], kkX: ["демалыс", "жоқ"] },
    { c: "ielts", en: "Practice makes progress.", ru: ["Практика", "даёт", "прогресс"], ruX: ["ошибки", "пауза"], kk: ["Тәжірибе", "нәтиже", "береді"], kkX: ["демалыс", "қате"] },
    { c: "ielts", en: "My goal is band seven.", ru: ["Моя", "цель", "семь", "баллов"], ruX: ["пять", "девять"], kk: ["Менің", "мақсатым", "жеті", "балл"], kkX: ["үш", "бес"] },
    { c: "ielts", en: "Let us check the answers.", ru: ["Давайте", "проверим", "ответы"], ruX: ["вопросы", "правила"], kk: ["Жауаптарды", "тексеріп", "көрейік"], kkX: ["мәтінді", "сұрақты"] },
    { c: "ielts", en: "Reading expands vocabulary.", ru: ["Чтение", "расширяет", "словарный", "запас"], ruX: ["письмо", "время"], kk: ["Оқу", "сөздік", "қорды", "кеңейтеді"], kkX: ["тыңдау", "азайтады"] },
    { c: "ielts", en: "Never give up learning.", ru: ["Никогда", "не", "бросайте", "учёбу"], ruX: ["работу", "всегда"], kk: ["Оқуды", "ешқашан", "тастамаңыз"], kkX: ["ұйқыны", "әрқашан"] },
    { c: "ielts", en: "Education shapes our future.", ru: ["Образование", "формирует", "наше", "будущее"], ruX: ["прошлое", "меняет"], kk: ["Білім", "болашағымызды", "қалыптастырады"], kkX: ["өткенді", "бұзады"] },
    { c: "ielts", en: "Technology saves valuable time.", ru: ["Технологии", "экономят", "ценное", "время"], ruX: ["тратят", "деньги"], kk: ["Технология", "құнды", "уақытты", "үнемдейді"], kkX: ["ақшаны", "жоғалтады"] },
    { c: "ielts", en: "Public transport reduces traffic.", ru: ["Общественный", "транспорт", "снижает", "пробки"], ruX: ["личный", "увеличивает"], kk: ["Қоғамдық", "көлік", "кептелісті", "азайтады"], kkX: ["жеке", "көбейтеді"] },
    { c: "ielts", en: "Healthy habits improve focus.", ru: ["Полезные", "привычки", "улучшают", "внимание"], ruX: ["вредные", "сон"], kk: ["Пайдалы", "әдеттер", "зейінді", "жақсартады"], kkX: ["зиянды", "әлсіретеді"] },
    { c: "ielts", en: "Clear examples support arguments.", ru: ["Чёткие", "примеры", "подкрепляют", "аргументы"], ruX: ["слабые", "мешают"], kk: ["Нақты", "мысалдар", "дәлелдерді", "күшейтеді"], kkX: ["әлсіз", "жояды"] },
    { c: "ielts", en: "Remote work offers flexibility.", ru: ["Удалённая", "работа", "даёт", "гибкость"], ruX: ["офисная", "стресс"], kk: ["Қашықтан", "жұмыс", "икемділік", "береді"], kkX: ["кеңселік", "қиындық"] },
    { c: "ielts", en: "Cities need more green parks.", ru: ["Городам", "нужно", "больше", "зелёных", "парков"], ruX: ["дорог", "меньше"], kk: ["Қалаларға", "көбірек", "жасыл", "саябақ", "керек"], kkX: ["жол", "азырақ"] },
    { c: "ielts", en: "Daily listening builds confidence.", ru: ["Ежедневное", "аудирование", "развивает", "уверенность"], ruX: ["редкое", "сомнение"], kk: ["Күнделікті", "тыңдалым", "сенімділікті", "арттырады"], kkX: ["сирек", "күмәнді"] },
    { c: "ielts", en: "Time management prevents stress.", ru: ["Управление", "временем", "снижает", "стресс"], ruX: ["повышает", "усталость"], kk: ["Уақытты", "басқару", "күйзелісті", "азайтады"], kkX: ["көбейтеді", "шаршауды"] }
  ];

  const box = document.createElement("details");
  box.className = "card";
  box.style.background = "#131f24";
  box.style.color = "#f1f5f9";
  box.style.border = "2px solid #2b3f4a";
  box.style.borderRadius = "16px";

  const sum = document.createElement("summary");
  sum.style.fontWeight = "800";
  sum.style.fontSize = "15px";
  sum.style.color = "#f8fafc";
  sum.style.cursor = "pointer";
  sum.style.listStyle = "none";

  const wrap = document.createElement("div");
  wrap.style.marginTop = "12px";
  box.append(sum, wrap);
  out.insertAdjacentElement("afterend", box);

  let cat = "all";
  let idx = 0;
  let pool = [];
  let picked = [];
  let status = "";

  const isKk = () => Boolean(langSel && langSel.value === "kk");
  const listNow = () => (cat === "all" ? items : items.filter((x) => x.c === cat));

  const shuffle = (arr) => {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const speak = (text) => {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.92;
    speechSynthesis.speak(u);
  };

  const load = () => {
    const cur = listNow();
    const it = cur[idx % cur.length];
    const target = isKk() ? it.kk : it.ru;
    const extra = isKk() ? it.kkX : it.ruX;
    pool = shuffle(target.concat(extra).map((w, i) => ({ w, i })));
    picked = new Array();
    status = "";
    draw();
  };

  const draw = () => {
    const kk = isKk();
    const cur = listNow();
    const it = cur[idx % cur.length];
    const target = kk ? it.kk : it.ru;
    sum.textContent = (kk ? "▸ Аударма тренажері" : "▸ Тренажёр перевода") + " (" + ((idx % cur.length) + 1) + "/" + cur.length + ")";
    wrap.innerHTML = "";

    const tabs = document.createElement("div");
    tabs.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px";
    const defs = [
      ["all", kk ? "Барлығы" : "Все", items.length],
      ["base", kk ? "Негіз" : "База", 15],
      ["life", kk ? "Күнделікті" : "Быт", 15],
      ["ielts", "IELTS", 15]
    ];
    defs.forEach(([k, name, cnt]) => {
      const tb = document.createElement("button");
      tb.type = "button";
      tb.textContent = name + " (" + cnt + ")";
      const on = cat === k;
      tb.style.cssText = "width:auto;margin:0;padding:5px 10px;border-radius:10px;font-size:12px;font-weight:700;cursor:pointer;background:" + (on ? "#38bdf8" : "#1f333d") + ";color:" + (on ? "#082f49" : "#e2e8f0") + ";border:1px solid " + (on ? "#7dd3fc" : "#37464f");
      tb.onclick = () => {
        cat = k;
        idx = 0;
        load();
      };
      tabs.appendChild(tb);
    });

    const heading = document.createElement("div");
    heading.style.cssText = "font-size:18px;font-weight:800;color:#ffffff;margin-bottom:12px";
    heading.textContent = kk ? "Қазақша жазыңыз" : "Напишите на русском";

    const top = document.createElement("div");
    top.style.cssText = "display:flex;align-items:center;gap:12px;margin-bottom:14px";

    const av = document.createElement("div");
    av.style.cssText = "width:52px;height:52px;border-radius:16px;background:#0f2347;border:2px solid #fde68a;overflow:hidden;display:flex;align-items:center;justify-content:center;color:#fde68a;font-weight:900;font-size:18px;flex-shrink:0";
    const im = document.createElement("img");
    im.src = "icon-192.png";
    im.alt = "LS ACADEMY";
    im.style.cssText = "width:100%;height:100%;object-fit:cover;display:block";
    im.onerror = () => {
      im.remove();
      av.textContent = "LS";
    };
    av.appendChild(im);

    const bub = document.createElement("button");
    bub.type = "button";
    bub.style.cssText = "width:auto;margin:0;padding:10px 14px;background:#131f24;color:#f8fafc;border:2px solid #37464f;border-bottom:4px solid #37464f;border-radius:14px;font-size:16px;font-weight:700;cursor:pointer";
    bub.textContent = "🔊 " + it.en;
    bub.onclick = () => speak(it.en);
    top.append(av, bub);

    const lines = document.createElement("div");
    lines.style.cssText = "min-height:56px;padding:10px 4px;border-top:2px solid #37464f;border-bottom:2px solid #37464f;display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px";

    const bank = document.createElement("div");
    bank.style.cssText = "min-height:52px;display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:14px";

    const makeChip = (item, from, pos) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = item.w;
      b.style.cssText = "width:auto;margin:0;padding:9px 14px;background:#131f24;color:#f8fafc;border:2px solid #37464f;border-bottom:4px solid #37464f;border-radius:12px;font-size:15px;font-weight:700;cursor:pointer";
      b.onclick = () => {
        status = "";
        if (from === "bank") {
          pool.splice(pos, 1);
          picked.push(item);
        } else {
          picked.splice(pos, 1);
          pool.push(item);
        }
        draw();
      };
      return b;
    };

    picked.forEach((x, i) => lines.appendChild(makeChip(x, "picked", i)));
    pool.forEach((x, i) => bank.appendChild(makeChip(x, "bank", i)));

    const msg = document.createElement("div");
    msg.style.cssText = "min-height:20px;font-size:14px;font-weight:700;margin-bottom:10px;text-align:center;color:" + (status === "ok" ? "#4ade80" : "#f87171");
    if (status === "ok") msg.textContent = kk ? "Дұрыс!" : "Верно!";
    else if (status === "no") msg.textContent = (kk ? "Дұрыс жауап: " : "Правильно: ") + target.join(" ");

    const acts = document.createElement("div");
    acts.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap";

        const chk = document.createElement("button");
    chk.type = "button";
    chk.textContent = kk ? "Аударманы тексеру" : "Проверить перевод";
    chk.style.cssText = "width:auto;margin:0;padding:9px 18px;background:#22c55e;color:#052e16;border:0;border-bottom:4px solid #16a34a;border-radius:12px;font-size:14px;font-weight:800;cursor:pointer";
    chk.onclick = () => {
      const phrase = picked.map((x) => x.w).join(" ");
      status = phrase === target.join(" ") ? "ok" : "no";
      const boxAns = document.getElementById("answer");
      if (boxAns && phrase) {
        boxAns.value = phrase;
        boxAns.dispatchEvent(new Event("input", { bubbles: true }));
      }
      draw();
    };

    const ansBtn = document.createElement("button");
    ansBtn.type = "button";
    ansBtn.textContent = kk ? "Жауабы" : "Ответ";
    ansBtn.style.cssText = "width:auto;margin:0;padding:9px 14px;background:#1f333d;color:#fde68a;border:2px solid #37464f;border-bottom:4px solid #37464f;border-radius:12px;font-size:14px;font-weight:700;cursor:pointer";
    ansBtn.onclick = () => {
      picked = target.map((w, i) => ({ w, i }));
      pool = (kk ? it.kkX : it.ruX).map((w, i) => ({ w, i: i + 100 }));
      status = "no";
      draw();
    };

    const rnd = document.createElement("button");
    rnd.type = "button";
    rnd.textContent = "🔀";
    rnd.style.cssText = "width:auto;margin:0;padding:9px 14px;background:#1f333d;color:#f8fafc;border:2px solid #37464f;border-bottom:4px solid #37464f;border-radius:12px;font-size:14px;font-weight:700;cursor:pointer";
    rnd.onclick = () => {
      idx = Math.floor(Math.random() * cur.length);
      load();
    };

    const nxt = document.createElement("button");
    nxt.type = "button";
    nxt.textContent = kk ? "Келесі" : "Дальше";
    nxt.style.cssText = "width:auto;margin:0;padding:9px 18px;background:#1f333d;color:#f8fafc;border:2px solid #37464f;border-bottom:4px solid #37464f;border-radius:12px;font-size:14px;font-weight:700;cursor:pointer";
    nxt.onclick = () => {
      idx = (idx + 1) % cur.length;
      load();
    };

    acts.append(chk, ansBtn, rnd, nxt);

    wrap.append(tabs, heading, top, lines, bank, msg, acts);
  };

  if (langSel) langSel.addEventListener("change", load);
  load();
})();
