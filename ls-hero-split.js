(function () {
  if (document.getElementById("lshs-style")) return;

  const TEACHER_PHOTO = "teacher.jpg";

  const COPY = {
    ru: {
      badge: "Онлайн-обучение",
      titleTop: "Английский онлайн",
      titleAccent: "в LS Academy",
      desc: "Английский язык 365 дней и подготовка к IELTS с ИИ-тренажёром и поддержкой преподавателя.",
      stats: [
        ["365", "дней программы"],
        ["1 на 1", "практика с ИИ"],
        ["A1–C2", "уровни и IELTS"]
      ],
      teacherName: "Lyazzat Serikbayevna",
      teacherRole: "Основатель LS Academy",
      miniCaption: "Занятия в LS Academy"
    },
    kk: {
      badge: "Онлайн оқыту",
      titleTop: "Ағылшын тілі онлайн",
      titleAccent: "LS Academy-де",
      desc: "ЖИ-тренажер және мұғалім қолдауымен 365 күндік ағылшын курсы мен IELTS дайындығы.",
      stats: [
        ["365", "күн бағдарлама"],
        ["1-ге 1", "ЖИ-мен тәжірибе"],
        ["A1–C2", "деңгейлер мен IELTS"]
      ],
      teacherName: "Lyazzat Serikbayevna",
      teacherRole: "LS Academy негізін қалаушы",
      miniCaption: "LS Academy сабақтары"
    }
  };

  const st = document.createElement("style");
  st.id = "lshs-style";
  st.textContent = [
    "#lsa-root .lsa-hero { display: grid !important; grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr) !important; align-items: center !important; text-align: left !important; gap: 36px !important; padding: 18px 0 32px !important; min-height: calc(100vh - 108px) !important; }",
    "#lsa-root .lshs-left { display: flex !important; flex-direction: column !important; align-items: flex-start !important; gap: 14px !important; }",
    "#lsa-root .lshs-badge { display: inline-flex !important; align-items: center !important; gap: 8px !important; padding: 6px 14px !important; border-radius: 999px !important; background: #2563eb !important; color: #ffffff !important; font-size: 12.5px !important; font-weight: 700 !important; }",
    "#lsa-root .lshs-title { margin: 0 !important; font-size: clamp(32px, 4.4vw, 54px) !important; line-height: 1.08 !important; font-weight: 900 !important; color: #ffffff !important; }",
    "#lsa-root .lshs-title span { display: block !important; color: #f5c85b !important; }",
    "#lsa-root .lshs-desc { margin: 0 !important; font-size: 15px !important; line-height: 1.55 !important; color: #cbd5e1 !important; max-width: 520px !important; }",
    "#lsa-root .lshs-stats { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 16px !important; width: 100% !important; max-width: 490px !important; margin: 6px 0 !important; }",
    "#lsa-root .lshs-stat { background: #0f1b33 !important; border: 1px solid rgba(148,163,184,0.2) !important; border-radius: 12px !important; padding: 12px 14px !important; }",
    "#lsa-root .lshs-stat b { display: block !important; font-size: 20px !important; font-weight: 900 !important; color: #f5c85b !important; line-height: 1.15 !important; }",
    "#lsa-root .lshs-stat span { font-size: 12px !important; color: #94a3b8 !important; }",
    "#lsa-root .lsa-ctas { justify-content: flex-start !important; margin-top: 4px !important; }",
    "#lsa-root .lsa-teacher { padding-left: 0 !important; }",
    "#lsa-root .lshs-right { position: relative !important; min-height: 410px !important; display: flex !important; align-items: flex-end !important; justify-content: flex-end !important; }",
    "#lsa-root .lshs-photo-frame { width: 88% !important; height: 410px !important; border-radius: 22px !important; overflow: hidden !important; background: #0f1b33 !important; border: 1px solid rgba(148,163,184,0.24) !important; box-shadow: 0 24px 60px rgba(0,0,0,0.42) !important; display: flex !important; align-items: center !important; justify-content: center !important; }",
    "#lsa-root .lshs-photo-frame img { width: 100% !important; height: 100% !important; object-fit: cover !important; object-position: center top !important; display: block !important; }",
    "#lsa-root .lshs-photo-fallback { display: flex !important; flex-direction: column !important; align-items: center !important; justify-content: center !important; gap: 10px !important; padding: 24px !important; text-align: center !important; color: #94a3b8 !important; font-size: 13px !important; }",
    "#lsa-root .lshs-photo-fallback .lshs-ls { width: 68px !important; height: 68px !important; border-radius: 18px !important; background: #2563eb !important; color: #ffffff !important; font-size: 28px !important; font-weight: 900 !important; display: grid !important; place-items: center !important; }",
    "#lsa-root .lshs-mini { position: absolute !important; left: 0 !important; bottom: 26px !important; width: 220px !important; padding: 12px 14px !important; border-radius: 14px !important; background: #0f1b33 !important; border: 1px solid rgba(245,200,91,0.38) !important; box-shadow: 0 16px 36px rgba(0,0,0,0.45) !important; transform: rotate(-3deg) !important; }",
    "#lsa-root .lshs-mini-top { display: flex !important; align-items: center !important; gap: 8px !important; margin-bottom: 6px !important; }",
    "#lsa-root .lshs-mini-badge { width: 26px !important; height: 26px !important; border-radius: 7px !important; background: #2563eb !important; color: #ffffff !important; font-size: 11px !important; font-weight: 900 !important; display: grid !important; place-items: center !important; }",
    "#lsa-root .lshs-mini-cap { font-size: 12.5px !important; font-weight: 700 !important; color: #f8fafc !important; }",
    "#lsa-root .lshs-namecard { position: absolute !important; right: 18px !important; bottom: 18px !important; padding: 10px 14px !important; border-radius: 12px !important; background: rgba(7,16,34,0.92) !important; border: 1px solid rgba(148,163,184,0.28) !important; }",
    "#lsa-root .lshs-namecard b { display: block !important; font-size: 13.5px !important; color: #f5c85b !important; }",
    "#lsa-root .lshs-namecard span { font-size: 11.5px !important; color: #cbd5e1 !important; }",
    "@media (max-width: 900px) { #lsa-root .lsa-hero { grid-template-columns: 1fr !important; } #lsa-root .lshs-right { min-height: 320px !important; justify-content: center !important; } #lsa-root .lshs-photo-frame { width: 100% !important; height: 320px !important; } #lsa-root .lshs-mini { display: none !important; } }"
  ].join("\n");
  document.head.appendChild(st);

  function getLang() {
    const active = document.querySelector("#lsa-root .lsa-lang button.active");
    return active && active.getAttribute("data-lang") === "kk" ? "kk" : "ru";
  }

  function applySplitHero() {
    const hero = document.querySelector("#lsa-root .lsa-hero");
    if (!hero || hero.querySelector(".lshs-left")) return;

    const c = COPY[getLang()];
    const sw = hero.querySelector(".lsa-switch");
    const ctas = hero.querySelector(".lsa-ctas");
    const teacherLink = hero.querySelector(".lsa-teacher");
    const note = document.getElementById("lsa-ielts-note");

    const left = document.createElement("div");
    left.className = "lshs-left";

    if (sw) left.appendChild(sw);
    if (note) left.appendChild(note);

    const badge = document.createElement("div");
    badge.className = "lshs-badge";
    badge.textContent = c.badge;
    left.appendChild(badge);

    const h1 = document.createElement("h1");
    h1.className = "lshs-title";
    h1.innerHTML = c.titleTop + " <span>" + c.titleAccent + "</span>";
    left.appendChild(h1);

    const desc = document.createElement("p");
    desc.className = "lshs-desc";
    desc.textContent = c.desc;
    left.appendChild(desc);

    const stats = document.createElement("div");
    stats.className = "lshs-stats";
    stats.innerHTML = c.stats.map(function (item) {
      return '<div class="lshs-stat"><b>' + item[0] + '</b><span>' + item[1] + '</span></div>';
    }).join("");
    left.appendChild(stats);

    if (ctas) left.appendChild(ctas);
    if (teacherLink) left.appendChild(teacherLink);

    const right = document.createElement("div");
    right.className = "lshs-right";

    const frame = document.createElement("div");
    frame.className = "lshs-photo-frame";

    const img = document.createElement("img");
    img.src = TEACHER_PHOTO;
    img.alt = c.teacherName;
    img.onerror = function () {
      frame.innerHTML =
        '<div class="lshs-photo-fallback">' +
          '<div class="lshs-ls">LS</div>' +
          '<b>LS Academy</b>' +
          '<span>teacher.jpg</span>' +
        '</div>';
    };
    frame.appendChild(img);
    right.appendChild(frame);

    const mini = document.createElement("div");
    mini.className = "lshs-mini";
    mini.innerHTML =
      '<div class="lshs-mini-top"><div class="lshs-mini-badge">LS</div><span style="font-size:11px;color:#f5c85b;font-weight:800;">LS ACADEMY</span></div>' +
      '<div class="lshs-mini-cap">' + c.miniCaption + '</div>';
    right.appendChild(mini);

    const namecard = document.createElement("div");
    namecard.className = "lshs-namecard";
    namecard.innerHTML = "<b>" + c.teacherName + "</b><span>" + c.teacherRole + "</span>";
    right.appendChild(namecard);

    hero.innerHTML = "";
    hero.appendChild(left);
    hero.appendChild(right);
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("#lsa-root .lsa-lang button, #lsa-root .lsa-switch button")) {
      setTimeout(applySplitHero, 30);
    }
  });

  applySplitHero();
})();
