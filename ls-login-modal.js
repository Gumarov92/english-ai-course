(function () {
  if (document.getElementById("lsa-login-backdrop")) return;

  const NAME_KEY = "ls_student_name_v1";
  const CODE_KEY = "course_code";
  const META_KEY = "ls_code_meta_v1";

  const TXT = {
    ru: {
      title: "Вход в личный кабинет",
      lastLabel: "Фамилия",
      lastPh: "Например: Серикбаева",
      firstLabel: "Имя",
      firstPh: "Например: Амина",
      codeLabel: "Код доступа",
      codePh: "20270118-BE1A1D8E",
      submit: "Войти",
      errName: "Введите фамилию и имя.",
      errCode: "Введите код доступа, который вы получили.",
      errExpired: "Срок действия этого кода уже истёк.",
      badFormat: "Формат кода: ГГГГММДД-КОД (например, 20270118-BE1A1D8E).",
      status: function (total, left, dateStr) {
        return "Код выдан на " + total + " дн. · Осталось: " + left + " дн. (до " + dateStr + ")";
      },
      expired: function (total, dateStr) {
        return "Код был выдан на " + total + " дн. · Осталось: 0 дн. (истёк " + dateStr + ")";
      }
    },
    kk: {
      title: "Жеке кабинетке кіру",
      lastLabel: "Тегі",
      lastPh: "Мысалы: Серікбаева",
      firstLabel: "Аты",
      firstPh: "Мысалы: Амина",
      codeLabel: "Қолжетімділік коды",
      codePh: "20270118-BE1A1D8E",
      submit: "Кіру",
      errName: "Тегіңіз бен атыңызды енгізіңіз.",
      errCode: "Сізге берілген қолжетімділік кодын енгізіңіз.",
      errExpired: "Бұл кодтың мерзімі аяқталған.",
      badFormat: "Код үлгісі: ЖЖЖЖААКК-КОД (мысалы, 20270118-BE1A1D8E).",
      status: function (total, left, dateStr) {
        return "Код " + total + " күнге берілген · Қалды: " + left + " күн (" + dateStr + " дейін)";
      },
      expired: function (total, dateStr) {
        return "Код " + total + " күнге берілген · Қалды: 0 күн (" + dateStr + " аяқталды)";
      }
    }
  };

  const style = document.createElement("style");
  style.textContent = [
    "#lsa-login-backdrop { position: fixed; inset: 0; z-index: 100001; display: none; align-items: center; justify-content: center; padding: 20px; background: rgba(3, 8, 20, 0.8); backdrop-filter: blur(6px); font-family: system-ui, -apple-system, sans-serif; }",
    "#lsa-login-backdrop.open { display: flex; }",
    ".lsl-card { width: 100%; max-width: 440px; background: #0f1b33; border: 1px solid rgba(148, 163, 184, 0.24); border-radius: 18px; padding: 26px 28px; color: #f1f5f9; box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55); box-sizing: border-box; }",
    ".lsl-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 18px; }",
    ".lsl-head h3 { margin: 0; font-size: 20px; font-weight: 800; color: #ffffff; }",
    ".lsl-close { width: 36px !important; height: 36px !important; min-width: 36px !important; margin: 0 !important; padding: 0 !important; border-radius: 10px !important; border: 1px solid rgba(148, 163, 184, 0.26) !important; background: #071022 !important; color: #e2e8f0 !important; font-size: 18px !important; cursor: pointer; }",
    ".lsl-field { margin-bottom: 14px; }",
    ".lsl-field label { display: block; margin: 0 0 6px; font-size: 13px; font-weight: 700; color: #cbd5e1; }",
    ".lsl-field input { width: 100% !important; margin: 0 !important; padding: 12px 14px !important; border-radius: 10px !important; border: 1px solid rgba(148, 163, 184, 0.3) !important; background: #071022 !important; color: #f8fafc !important; font-size: 15px !important; box-sizing: border-box; }",
    ".lsl-info { min-height: 20px; margin: -4px 0 10px; padding: 9px 12px; border-radius: 10px; background: #071022; border: 1px solid rgba(245, 200, 91, 0.35); font-size: 12.5px; line-height: 1.4; color: #fde68a; display: none; }",
    ".lsl-info.show { display: block; }",
    ".lsl-info.exp { border-color: rgba(248, 113, 113, 0.45); color: #fca5a5; }",
    ".lsl-err { min-height: 18px; margin: 4px 0 10px; font-size: 13px; color: #fca5a5; }",
    ".lsl-submit { width: 100% !important; margin: 0 !important; padding: 13px 20px !important; border-radius: 999px !important; border: 0 !important; background: #f5c85b !important; color: #0b1426 !important; font-size: 15px !important; font-weight: 800 !important; cursor: pointer; }"
  ].join("\n");
  document.head.appendChild(style);

  const backdrop = document.createElement("div");
  backdrop.id = "lsa-login-backdrop";
  backdrop.innerHTML =
    '<form class="lsl-card" id="lsl-form" novalidate>' +
      '<div class="lsl-head">' +
        '<h3 id="lsl-title"></h3>' +
        '<button type="button" class="lsl-close" aria-label="Close">×</button>' +
      '</div>' +
      '<div class="lsl-field"><label id="lsl-l-last" for="lsl-last"></label><input id="lsl-last" type="text" autocomplete="family-name"></div>' +
      '<div class="lsl-field"><label id="lsl-l-first" for="lsl-first"></label><input id="lsl-first" type="text" autocomplete="given-name"></div>' +
      '<div class="lsl-field"><label id="lsl-l-code" for="lsl-code"></label><input id="lsl-code" type="text" autocomplete="off"></div>' +
      '<div class="lsl-info" id="lsl-info"></div>' +
      '<div class="lsl-err" id="lsl-err"></div>' +
      '<button type="submit" class="lsl-submit" id="lsl-submit"></button>' +
    '</form>';
  document.body.appendChild(backdrop);

  function getLang() {
    const active = document.querySelector("#lsa-root .lsa-lang button.active");
    return active && active.getAttribute("data-lang") === "kk" ? "kk" : "ru";
  }

  function todayUtcMs() {
    const n = new Date();
    return Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate());
  }

  function loadMeta() {
    try {
      return JSON.parse(localStorage.getItem(META_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveMeta(meta) {
    try {
      localStorage.setItem(META_KEY, JSON.stringify(meta));
    } catch {}
  }

  function parseCodeInfo(raw, persistStart) {
    const code = String(raw || "").trim().toUpperCase();
    const m = code.match(/^(\d{4})(\d{2})(\d{2})-/);
    if (!m) return null;
    const endMs = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    const nowMs = todayUtcMs();
    const meta = loadMeta();
    let startMs = meta[code];
    if (!startMs) {
      startMs = nowMs;
      if (persistStart) {
        meta[code] = startMs;
        saveMeta(meta);
      }
    }
    const left = Math.round((endMs - nowMs) / 86400000);
    const total = Math.max(1, Math.round((endMs - startMs) / 86400000));
    const dateStr = m[3] + "." + m[2] + "." + m[1];
    return { total: total, left: left, dateStr: dateStr };
  }

  function updateCodeStatus(persistStart) {
    const t = TXT[getLang()];
    const box = document.getElementById("lsl-info");
    const raw = document.getElementById("lsl-code").value.trim();
    if (!raw) {
      box.className = "lsl-info";
      box.textContent = "";
      return null;
    }
    const info = parseCodeInfo(raw, persistStart);
    if (!info) {
      box.className = "lsl-info show";
      box.textContent = t.badFormat;
      return null;
    }
    if (info.left < 0) {
      box.className = "lsl-info show exp";
      box.textContent = t.expired(info.total, info.dateStr);
    } else {
      box.className = "lsl-info show";
      box.textContent = t.status(info.total, info.left, info.dateStr);
    }
    return info;
  }

  function openModal() {
    const t = TXT[getLang()];
    document.getElementById("lsl-title").textContent = t.title;
    document.getElementById("lsl-l-last").textContent = t.lastLabel;
    document.getElementById("lsl-last").placeholder = t.lastPh;
    document.getElementById("lsl-l-first").textContent = t.firstLabel;
    document.getElementById("lsl-first").placeholder = t.firstPh;
    document.getElementById("lsl-l-code").textContent = t.codeLabel;
    document.getElementById("lsl-code").placeholder = t.codePh;
    document.getElementById("lsl-submit").textContent = t.submit;
    document.getElementById("lsl-err").textContent = "";

    try {
      const saved = JSON.parse(localStorage.getItem(NAME_KEY) || "{}");
      if (saved.last) document.getElementById("lsl-last").value = saved.last;
      if (saved.first) document.getElementById("lsl-first").value = saved.first;
      const savedCode = localStorage.getItem(CODE_KEY) || "";
      if (savedCode) document.getElementById("lsl-code").value = savedCode;
    } catch {}

    updateCodeStatus(false);
    backdrop.classList.add("open");
    document.getElementById("lsl-last").focus();
  }

  function closeModal() {
    backdrop.classList.remove("open");
  }

  document.getElementById("lsl-code").addEventListener("input", function () {
    updateCodeStatus(false);
  });
  backdrop.querySelector(".lsl-close").onclick = closeModal;
  backdrop.onclick = function (e) {
    if (e.target === backdrop) closeModal();
  };
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  document.addEventListener("click", function (e) {
    const btn = e.target.closest && e.target.closest("#lsa-root .lsa-login");
    if (!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    openModal();
  }, true);

  document.getElementById("lsl-form").onsubmit = function (e) {
    e.preventDefault();
    const t = TXT[getLang()];
    const last = document.getElementById("lsl-last").value.trim();
    const first = document.getElementById("lsl-first").value.trim();
    const code = document.getElementById("lsl-code").value.trim().toUpperCase();
    const err = document.getElementById("lsl-err");

    if (!last || !first) {
      err.textContent = t.errName;
      return;
    }
    if (!code) {
      err.textContent = t.errCode;
      return;
    }

    const info = updateCodeStatus(true);
    if (info && info.left < 0) {
      err.textContent = t.errExpired;
      return;
    }

    try {
      localStorage.setItem(NAME_KEY, JSON.stringify({ last: last, first: first }));
      localStorage.setItem(CODE_KEY, code);
    } catch {}

    const codeInput = document.getElementById("code");
    if (codeInput) {
      codeInput.value = code;
      codeInput.dispatchEvent(new Event("input", { bubbles: true }));
    }

    closeModal();
    document.body.classList.add("lsa-app-open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
})();
