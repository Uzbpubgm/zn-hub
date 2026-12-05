/* =====================================
   ZN HUB — APPLICATION CORE  v1.1
   Tuzilma:
   1. Config & i18n    4. Router / pages
   2. Core (store, ui) 5. Tools (har biri alohida)
   3. Module registry  6. Init
===================================== */

"use strict";

(() => {
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  const els = {
    app: $("#appContent"),
    crumb: $("#breadcrumbCurrent"),
    themeBtn: $("#themeToggle"),
    langBtn: $("#langToggle"),
    menuBtn: $("#menuToggle"),
    sidebar: $("#sidebar"),
    overlay: $("#mobileOverlay"),
    toast: $("#toast"),
    themeMeta: $('meta[name="theme-color"]')
  };

  if (!els.app || !els.crumb || !els.themeBtn) {
    console.error("ZN HUB: kerakli HTML elementlar topilmadi.");
    return;
  }

  /* =====================================================
     1. CONFIG & I18N
  ===================================================== */

  const LANGS = ["uz", "en", "ru"];
  const THEME_COLORS = { dark: "#080b12", light: "#f3f6fb" };

  const I18N = {
    uz: {
      menu_label: "MENYU", nav_home: "Bosh sahifa", nav_modules: "Barcha modullar",
      nav_library: "Kutubxona", nav_settings: "Sozlamalar", system_online: "Tizim ishlayapti",
      open_menu: "Menyuni ochish", theme: "Mavzuni almashtirish", language: "Til",
      hero_tag: "ZN HUB GA XUSH KELIBSIZ",
      hero_text: "Barcha raqamli imkoniyatlar bir platformada. ZN HUB — yagona ekotizim sari qadam.",
      explore: "Modullarni ko‘rish",
      search_ph: "Modul yoki vosita qidirish...",
      search_all: "Barcha modullar ko‘rsatilmoqda.",
      search_found: "{n} ta modul topildi.", search_none: "Hech narsa topilmadi.",
      recent: "So‘nggi:", clear: "Tozalash",
      explore_title: "Modullar", explore_sub: "ZN HUB ekotizimining asosiy bo‘limlari.",
      status_active: "Mavjud", status_soon: "Ishlanmoqda",
      open_module: "Ochish", save: "Saqlash", saved: "Saqlangan",
      all_modules: "Barcha modullar", modules_desc: "ZN HUB platformasidagi barcha modullar.",
      library_title: "Kutubxonangiz", library_desc: "Saqlangan modullaringiz shu yerda.",
      library_empty: "Hozircha saqlangan modul yo‘q.",
      settings_title: "Sozlamalar", settings_desc: "ZN HUB sozlamalarini boshqaring.",
      appearance: "Ko‘rinish", appearance_desc: "Qorong‘i yoki yorug‘ mavzu.", change: "Almashtirish",
      language_desc: "Interfeys tili.",
      data: "Ma’lumotlar", data_desc: "Saqlangan modullar va qidiruv tarixini o‘chirish.", clear_data: "O‘chirish",
      clear_confirm: "Saqlangan modullar va qidiruv tarixi o‘chiriladi. Davom etasizmi?",
      version_label: "Versiya",
      toast_saved: "Kutubxonaga saqlandi.", toast_removed: "Kutubxonadan olib tashlandi.",
      toast_copied: "Nusxalandi.", toast_copy_fail: "Nusxalab bo‘lmadi.",
      toast_cleared: "Ma’lumotlar o‘chirildi.", toast_storage_fail: "Ma’lumotni saqlab bo‘lmadi.",
      nf_title: "Sahifa topilmadi", nf_text: "Bu sahifa mavjud emas.", back_home: "Bosh sahifaga",
      soon_title: "Ishlab chiqilmoqda",
      soon_text: "Bu modul hozir rejada. Funksiyalar tayyor bo‘lmaguncha mavjud deb ko‘rsatilmaydi.",
      save_to_library: "Kutubxonaga saqlash",
      mod_ai_desc: "AI vositalari katalogi.",
      mod_edu_desc: "Ta’lim, bilim va o‘rganish vositalari.",
      mod_translate_desc: "Til va tarjima manbalari.",
      mod_docs_desc: "So‘z va belgilarni sanash.",
      mod_create_desc: "Matnni formatlash va tozalash.",
      mod_dev_desc: "JSON, Base64 va URL vositalari.",
      mod_life_desc: "Kundalik hisob-kitob kalkulyatori.",
      mod_voice_desc: "Ovoz bilan ishlash vositalari.",
      mod_name_desc: "Username generatori.",
      mod_apps_desc: "Foydali ilovalar katalogi.",
      calc_title: "Kalkulyator", calc_ph: "Masalan: (25 + 5) × 2",
      calc_hint: "+  −  ×  ÷  ( )  qo‘llab-quvvatlanadi. % foizni bildiradi: 200 × 10% = 20.",
      err_chars: "Faqat raqam va matematik belgilarni kiriting.", err_div0: "Nolga bo‘lish mumkin emas.",
      err_paren: "Qavslar noto‘g‘ri.", err_expr: "Ifoda noto‘g‘ri yoki to‘liq emas.",
      wc_title: "So‘z hisoblagich", wc_ph: "Matningizni shu yerga yozing...",
      wc_words: "so‘z", wc_chars: "belgi", wc_nospace: "belgi (bo‘shliqsiz)",
      wc_sentences: "gap", wc_paragraphs: "abzats", wc_read: "daqiqa o‘qish",
      fmt_title: "Matn formatlagich", fmt_ph: "Format qilinadigan matn...",
      fmt_upper: "KATTA HARF", fmt_lower: "kichik harf", fmt_sentence: "Gap boshi",
      fmt_titlecase: "Har So‘z", fmt_spaces: "Bo‘shliqlarni tozalash", fmt_lines: "Qatorlarni birlashtirish",
      fmt_copy: "Natijani nusxalash", fmt_empty: "Avval matn kiriting.", fmt_nocopy: "Avval matnni formatlang.",
      un_title: "Username generatori", un_ph: "Ism yoki so‘z kiriting", un_generate: "Yaratish",
      un_copy_all: "Hammasini nusxalash", un_empty: "Avval ism yoki so‘z kiriting.",
      un_hint: "Faqat lotin harflari, raqamlar va _ . belgilari ishlatiladi. Kirill va o‘zbekcha harflar avtomatik o‘giriladi.",
      copy: "Nusxa",
      dir_search: "Qidirish...", dir_none: "Hech narsa topilmadi.", filter_all: "Hammasi",
      lr_title: "Til manbalari",
      lr_note: "Tashqi saytlar. Havolalar va shartlar vaqt o‘tishi bilan o‘zgarishi mumkin.",
      ai_title: "AI katalogi",
      ai_note: "Tashqi xizmatlar. Bepul reja va limitlar o‘zgarishi mumkin, saytda tekshiring.",
      cat_chat: "Suhbat", cat_image: "Rasm", cat_audio: "Ovoz", cat_study: "O‘qish", cat_dev: "Dasturlash",
      tag_free: "Bepul reja bor",
      dev_title: "Dasturchi vositalari", dev_ph: "Matn yoki JSON kiriting...",
      dev_format: "Formatlash", dev_minify: "Siqish", dev_encode: "Kodlash", dev_decode: "Dekodlash",
      dev_invalid: "Kiritilgan ma’lumot noto‘g‘ri."
    },

    en: {
      menu_label: "MENU", nav_home: "Home", nav_modules: "All Modules",
      nav_library: "Library", nav_settings: "Settings", system_online: "System online",
      open_menu: "Open menu", theme: "Change theme", language: "Language",
      hero_tag: "WELCOME TO ZN HUB",
      hero_text: "All digital possibilities in one platform. ZN HUB is a step toward a single ecosystem.",
      explore: "Explore modules",
      search_ph: "Search modules or tools...",
      search_all: "Showing all modules.",
      search_found: "{n} modules found.", search_none: "Nothing found.",
      recent: "Recent:", clear: "Clear",
      explore_title: "Modules", explore_sub: "The main sections of the ZN HUB ecosystem.",
      status_active: "Available", status_soon: "In development",
      open_module: "Open", save: "Save", saved: "Saved",
      all_modules: "All Modules", modules_desc: "Every module on the ZN HUB platform.",
      library_title: "Your Library", library_desc: "Your saved modules appear here.",
      library_empty: "No saved modules yet.",
      settings_title: "Settings", settings_desc: "Manage your ZN HUB preferences.",
      appearance: "Appearance", appearance_desc: "Dark or light theme.", change: "Change",
      language_desc: "Interface language.",
      data: "Data", data_desc: "Delete saved modules and search history.", clear_data: "Delete",
      clear_confirm: "Saved modules and search history will be deleted. Continue?",
      version_label: "Version",
      toast_saved: "Saved to Library.", toast_removed: "Removed from Library.",
      toast_copied: "Copied.", toast_copy_fail: "Could not copy.",
      toast_cleared: "Data deleted.", toast_storage_fail: "Could not save data.",
      nf_title: "Page not found", nf_text: "This page does not exist.", back_home: "Back to Home",
      soon_title: "In development",
      soon_text: "This module is planned. It will not be shown as available until its features are ready.",
      save_to_library: "Save to Library",
      mod_ai_desc: "Directory of AI tools.",
      mod_edu_desc: "Education, knowledge and learning tools.",
      mod_translate_desc: "Language and translation resources.",
      mod_docs_desc: "Count words and characters.",
      mod_create_desc: "Format and clean up text.",
      mod_dev_desc: "JSON, Base64 and URL tools.",
      mod_life_desc: "Calculator for everyday math.",
      mod_voice_desc: "Voice and audio tools.",
      mod_name_desc: "Username generator.",
      mod_apps_desc: "Catalog of useful apps.",
      calc_title: "Calculator", calc_ph: "Example: (25 + 5) × 2",
      calc_hint: "+  −  ×  ÷  ( ) are supported. % means percent: 200 × 10% = 20.",
      err_chars: "Use only numbers and math symbols.", err_div0: "Cannot divide by zero.",
      err_paren: "Parentheses do not match.", err_expr: "The expression is invalid or incomplete.",
      wc_title: "Word Counter", wc_ph: "Type or paste your text here...",
      wc_words: "words", wc_chars: "characters", wc_nospace: "characters (no spaces)",
      wc_sentences: "sentences", wc_paragraphs: "paragraphs", wc_read: "min read",
      fmt_title: "Text Formatter", fmt_ph: "Text to format...",
      fmt_upper: "UPPERCASE", fmt_lower: "lowercase", fmt_sentence: "Sentence case",
      fmt_titlecase: "Title Case", fmt_spaces: "Clean spaces", fmt_lines: "Join lines",
      fmt_copy: "Copy result", fmt_empty: "Enter some text first.", fmt_nocopy: "Format the text first.",
      un_title: "Username Generator", un_ph: "Enter a name or word", un_generate: "Generate",
      un_copy_all: "Copy all", un_empty: "Enter a name or word first.",
      un_hint: "Only Latin letters, digits and _ . are used. Cyrillic and Uzbek letters are converted automatically.",
      copy: "Copy",
      dir_search: "Search...", dir_none: "Nothing found.", filter_all: "All",
      lr_title: "Language Resources",
      lr_note: "External sites. Links and terms may change over time.",
      ai_title: "AI Directory",
      ai_note: "External services. Free plans and limits may change, check on the site.",
      cat_chat: "Chat", cat_image: "Image", cat_audio: "Audio", cat_study: "Study", cat_dev: "Dev",
      tag_free: "Free plan",
      dev_title: "Developer Tools", dev_ph: "Enter text or JSON...",
      dev_format: "Format", dev_minify: "Minify", dev_encode: "Encode", dev_decode: "Decode",
      dev_invalid: "The input is invalid."
    },

    ru: {
      menu_label: "МЕНЮ", nav_home: "Главная", nav_modules: "Все модули",
      nav_library: "Библиотека", nav_settings: "Настройки", system_online: "Система работает",
      open_menu: "Открыть меню", theme: "Сменить тему", language: "Язык",
      hero_tag: "ДОБРО ПОЖАЛОВАТЬ В ZN HUB",
      hero_text: "Все цифровые возможности на одной платформе. ZN HUB — шаг к единой экосистеме.",
      explore: "Смотреть модули",
      search_ph: "Поиск модулей и инструментов...",
      search_all: "Показаны все модули.",
      search_found: "Найдено модулей: {n}.", search_none: "Ничего не найдено.",
      recent: "Недавние:", clear: "Очистить",
      explore_title: "Модули", explore_sub: "Основные разделы экосистемы ZN HUB.",
      status_active: "Доступно", status_soon: "В разработке",
      open_module: "Открыть", save: "Сохранить", saved: "Сохранено",
      all_modules: "Все модули", modules_desc: "Все модули платформы ZN HUB.",
      library_title: "Ваша библиотека", library_desc: "Здесь отображаются сохранённые модули.",
      library_empty: "Пока нет сохранённых модулей.",
      settings_title: "Настройки", settings_desc: "Управление настройками ZN HUB.",
      appearance: "Оформление", appearance_desc: "Тёмная или светлая тема.", change: "Сменить",
      language_desc: "Язык интерфейса.",
      data: "Данные", data_desc: "Удалить сохранённые модули и историю поиска.", clear_data: "Удалить",
      clear_confirm: "Сохранённые модули и история поиска будут удалены. Продолжить?",
      version_label: "Версия",
      toast_saved: "Сохранено в библиотеку.", toast_removed: "Удалено из библиотеки.",
      toast_copied: "Скопировано.", toast_copy_fail: "Не удалось скопировать.",
      toast_cleared: "Данные удалены.", toast_storage_fail: "Не удалось сохранить данные.",
      nf_title: "Страница не найдена", nf_text: "Такой страницы нет.", back_home: "На главную",
      soon_title: "В разработке",
      soon_text: "Этот модуль в планах. Он не будет отображаться как доступный, пока функции не готовы.",
      save_to_library: "Сохранить в библиотеку",
      mod_ai_desc: "Каталог ИИ-инструментов.",
      mod_edu_desc: "Инструменты для обучения и знаний.",
      mod_translate_desc: "Языковые и переводческие ресурсы.",
      mod_docs_desc: "Подсчёт слов и символов.",
      mod_create_desc: "Форматирование и очистка текста.",
      mod_dev_desc: "Инструменты JSON, Base64 и URL.",
      mod_life_desc: "Калькулятор для повседневных расчётов.",
      mod_voice_desc: "Инструменты для работы со звуком.",
      mod_name_desc: "Генератор имён пользователя.",
      mod_apps_desc: "Каталог полезных приложений.",
      calc_title: "Калькулятор", calc_ph: "Например: (25 + 5) × 2",
      calc_hint: "Поддерживаются +  −  ×  ÷  ( ). % означает процент: 200 × 10% = 20.",
      err_chars: "Используйте только цифры и математические знаки.", err_div0: "На ноль делить нельзя.",
      err_paren: "Скобки расставлены неверно.", err_expr: "Выражение неверно или не закончено.",
      wc_title: "Счётчик слов", wc_ph: "Введите или вставьте текст...",
      wc_words: "слов", wc_chars: "символов", wc_nospace: "символов (без пробелов)",
      wc_sentences: "предложений", wc_paragraphs: "абзацев", wc_read: "мин чтения",
      fmt_title: "Форматирование текста", fmt_ph: "Текст для форматирования...",
      fmt_upper: "ЗАГЛАВНЫЕ", fmt_lower: "строчные", fmt_sentence: "Как в предложении",
      fmt_titlecase: "Каждое Слово", fmt_spaces: "Убрать лишние пробелы", fmt_lines: "Объединить строки",
      fmt_copy: "Копировать результат", fmt_empty: "Сначала введите текст.", fmt_nocopy: "Сначала отформатируйте текст.",
      un_title: "Генератор имён пользователя", un_ph: "Введите имя или слово", un_generate: "Создать",
      un_copy_all: "Копировать все", un_empty: "Сначала введите имя или слово.",
      un_hint: "Используются только латинские буквы, цифры и _ . Кириллица и узбекские буквы преобразуются автоматически.",
      copy: "Копия",
      dir_search: "Поиск...", dir_none: "Ничего не найдено.", filter_all: "Все",
      lr_title: "Языковые ресурсы",
      lr_note: "Внешние сайты. Ссылки и условия могут меняться.",
      ai_title: "Каталог ИИ",
      ai_note: "Внешние сервисы. Бесплатные планы и лимиты могут меняться, проверяйте на сайте.",
      cat_chat: "Чат", cat_image: "Фото", cat_audio: "Звук", cat_study: "Учёба", cat_dev: "Разработка",
      tag_free: "Есть бесплатный план",
      dev_title: "Инструменты разработчика", dev_ph: "Введите текст или JSON...",
      dev_format: "Форматировать", dev_minify: "Сжать", dev_encode: "Кодировать", dev_decode: "Декодировать",
      dev_invalid: "Введённые данные неверны."
    }
  };

  /* =====================================================
     2. CORE
  ===================================================== */

  let lang = "uz";
  let toastTimer = null;

  function t(key, vars) {
    let text = (I18N[lang] && I18N[lang][key]) ?? I18N.uz[key] ?? key;
    if (vars) text = text.replace(/\{(\w+)\}/g, (m, name) => vars[name] ?? m);
    return text;
  }

  function loc(obj) {
    return obj[lang] || obj.en || obj.uz || "";
  }

  function esc(value) {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(value).replace(/[&<>"']/g, ch => map[ch]);
  }

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem("zn:" + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (error) {
        console.warn("Storage read error:", error);
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem("zn:" + key, JSON.stringify(value));
        return true;
      } catch (error) {
        console.warn("Storage write error:", error);
        toast(t("toast_storage_fail"), "error");
        return false;
      }
    },
    remove(keys) {
      try {
        keys.forEach(key => localStorage.removeItem("zn:" + key));
      } catch (error) {
        console.warn("Storage remove error:", error);
      }
    }
  };

  /* Eski versiya ("zn-theme", "zn-library") ma'lumotlarini yangi kalitlarga ko'chiradi */
  function migrateLegacy() {
    try {
      const oldTheme = localStorage.getItem("zn-theme");
      const oldLibrary = localStorage.getItem("zn-library");

      if (oldTheme !== null && localStorage.getItem("zn:theme") === null) {
        localStorage.setItem("zn:theme", oldTheme);
      }
      if (oldLibrary !== null && localStorage.getItem("zn:favorites") === null) {
        localStorage.setItem("zn:favorites", oldLibrary);
      }
    } catch (error) {
      console.warn("Migration skipped:", error);
    }
  }

  function toast(message, type = "info") {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.className = `toast ${type} show`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2600);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.cssText = "position:fixed;opacity:0;top:0;left:0";
        document.body.appendChild(temp);
        temp.select();
        const ok = document.execCommand("copy");
        temp.remove();
        if (!ok) throw new Error("copy failed");
      }
      toast(t("toast_copied"), "success");
    } catch (error) {
      toast(t("toast_copy_fail"), "error");
    }
  }

  /* ---------- theme ---------- */

  function applyTheme(theme, persist = true) {
    const selected = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = selected;

    els.themeBtn.textContent = selected === "dark" ? "☼" : "☾";
    els.themeBtn.setAttribute("aria-label", t("theme"));
    if (els.themeMeta) els.themeMeta.setAttribute("content", THEME_COLORS[selected]);

    if (persist) store.set("theme", selected);
  }

  function toggleTheme() {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    if (parseRoute().name === "settings") renderSettings();
  }

  /* ---------- language ---------- */

  function applyStaticI18n() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    els.langBtn.textContent = lang.toUpperCase();
    els.langBtn.setAttribute("aria-label", t("language"));
    els.menuBtn.setAttribute("aria-label", t("open_menu"));
    els.themeBtn.setAttribute("aria-label", t("theme"));
  }

  function setLang(next) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    store.set("lang", lang);
    applyStaticI18n();
    route();
  }

  /* ---------- mobile menu ---------- */

  function openMenu() {
    els.sidebar.classList.add("open");
    els.overlay.classList.add("show");
    els.menuBtn.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    els.sidebar.classList.remove("open");
    els.overlay.classList.remove("show");
    els.menuBtn.setAttribute("aria-expanded", "false");
  }

  /* ---------- favorites & search history ---------- */

  function getFavorites() {
    const saved = store.get("favorites", []);
    return Array.isArray(saved) ? saved.filter(id => getModule(id)) : [];
  }

  function isFavorite(id) {
    return getFavorites().includes(id);
  }

  function syncFavoriteButtons() {
    $$("[data-fav]").forEach(button => {
      const on = isFavorite(button.dataset.fav);
      button.setAttribute("aria-pressed", String(on));
      button.textContent = (on ? "★ " : "☆ ") + t(on ? "saved" : "save");
    });
  }

  function toggleFavorite(id) {
    if (!getModule(id)) return;

    const list = getFavorites();
    const exists = list.includes(id);
    const next = exists ? list.filter(item => item !== id) : [...list, id];

    if (!store.set("favorites", next)) return;

    toast(t(exists ? "toast_removed" : "toast_saved"), exists ? "info" : "success");

    if (parseRoute().name === "library") renderLibrary();
    else syncFavoriteButtons();
  }

  function getHistory() {
    const saved = store.get("history", []);
    return Array.isArray(saved) ? saved : [];
  }

  function addHistory(query) {
    const value = query.trim();
    if (value.length < 2) return;
    const list = [value, ...getHistory().filter(item => item.toLowerCase() !== value.toLowerCase())];
    store.set("history", list.slice(0, 6));
  }

  /* =====================================================
     3. MODULE REGISTRY
     Yangi modul qo'shish: shu ro'yxatga qator + tool funksiyasi.
  ===================================================== */

  const MODULES = [
    { id: "ai", name: "ZN AI", icon: "✦", status: "active", tool: renderAiTool,
      keywords: "ai chatgpt claude gemini perplexity copilot directory katalog нейросеть ии" },
    { id: "edu", name: "ZN EDU", icon: "◈", status: "planned",
      keywords: "education learning ta'lim o'qish обучение" },
    { id: "translate", name: "ZN TRANSLATE", icon: "文", status: "active", tool: renderLanguageTool,
      keywords: "language resources dictionary tarjima til lug'at словарь перевод язык" },
    { id: "docs", name: "ZN DOCS", icon: "▤", status: "active", tool: renderWordCounterTool,
      keywords: "word counter so'z hisoblagich счётчик слов count" },
    { id: "create", name: "ZN CREATE", icon: "✎", status: "active", tool: renderFormatterTool,
      keywords: "text formatter uppercase lowercase matn форматирование" },
    { id: "dev", name: "ZN DEV", icon: "⌘", status: "active", tool: renderDevTool,
      keywords: "developer code json base64 url encode decode dasturlash разработка" },
    { id: "life", name: "ZN LIFE", icon: "◎", status: "active", tool: renderCalculatorTool,
      keywords: "calculator kalkulyator калькулятор math" },
    { id: "voice", name: "ZN VOICE", icon: "♫", status: "planned",
      keywords: "voice audio ovoz звук" },
    { id: "name", name: "ZN NAME", icon: "✧", status: "active", tool: renderUsernameTool,
      keywords: "username generator nick ism имя пользователя" },
    { id: "apps", name: "ZN APPS", icon: "▦", status: "planned",
      keywords: "apps ilovalar приложения" }
  ];

  function getModule(id) {
    return MODULES.find(module => module.id === id);
  }

  function moduleMatches(module, query) {
    const haystack = [module.name, t("mod_" + module.id + "_desc"), module.keywords]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  }

  function cardHTML(module) {
    const active = module.status === "active";
    const fav = isFavorite(module.id);

    return `
      <article class="module-card">
        <div class="module-card-top">
          <div class="module-icon" aria-hidden="true">${module.icon}</div>
          <span class="module-status ${active ? "" : "planned"}">${t(active ? "status_active" : "status_soon")}</span>
        </div>
        <h3>${esc(module.name)}</h3>
        <p>${esc(t("mod_" + module.id + "_desc"))}</p>
        <div class="module-card-bottom">
          <a class="module-open" href="#/module/${module.id}">${t("open_module")} →</a>
          <button type="button" class="save-button" data-fav="${module.id}" aria-pressed="${fav}">
            ${fav ? "★ " + t("saved") : "☆ " + t("save")}
          </button>
        </div>
      </article>`;
  }

  /* =====================================================
     4. ROUTER & PAGES
     Hash marshrutlar: #/home  #/modules  #/library  #/settings  #/module/<id>
  ===================================================== */

  function parseRoute() {
    const hash = location.hash.replace(/^#\/?/, "");
    const [name, id] = hash.split("/");
    return { name: name || "home", id: id || "" };
  }

  function setCrumb(text) {
    els.crumb.textContent = text;
  }

  function setActiveNav(name) {
    $$(".nav-link").forEach(link => {
      const active = link.dataset.route === name;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function route() {
    const { name, id } = parseRoute();
    closeMenu();

    switch (name) {
      case "home":
        setActiveNav("home");
        renderHome();
        break;
      case "modules":
        setActiveNav("modules");
        renderModules();
        break;
      case "library":
        setActiveNav("library");
        renderLibrary();
        break;
      case "settings":
        setActiveNav("settings");
        renderSettings();
        break;
      case "module":
        setActiveNav("modules");
        renderModule(id);
        break;
      default:
        setActiveNav("");
        renderNotFound();
    }

    window.scrollTo(0, 0);
  }

  /* ---------- search (Home + All Modules) ---------- */

  function searchBlockHTML() {
    return `
      <section class="search-wrap">
        <input class="search-input" id="moduleSearch" type="search"
               placeholder="${esc(t("search_ph"))}" aria-label="${esc(t("search_ph"))}"
               autocomplete="off" enterkeyhint="search">
        <div class="chip-row" id="recentSearches"></div>
        <p class="search-message" id="searchMessage" aria-live="polite"></p>
      </section>`;
  }

  function setupSearch() {
    const input = $("#moduleSearch");
    const grid = $("#moduleGrid");
    const message = $("#searchMessage");
    const recent = $("#recentSearches");
    if (!input || !grid || !message || !recent) return;

    function apply() {
      const query = input.value.trim().toLowerCase();
      const list = query ? MODULES.filter(m => moduleMatches(m, query)) : MODULES;

      grid.innerHTML = list.length
        ? list.map(cardHTML).join("")
        : `<div class="empty-state">${t("search_none")}</div>`;

      message.textContent = !query
        ? t("search_all")
        : list.length ? t("search_found", { n: list.length }) : t("search_none");
    }

    function drawRecent() {
      const history = getHistory();
      recent.innerHTML = history.length
        ? `<span class="chip-label">${t("recent")}</span>` +
          history.map(item => `<button type="button" class="chip" data-recent="${esc(item)}">${esc(item)}</button>`).join("") +
          `<button type="button" class="chip chip-clear" data-clear-history>${t("clear")}</button>`
        : "";
    }

    input.addEventListener("input", apply);

    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        addHistory(input.value);
        drawRecent();
        input.blur();
      }
    });

    recent.addEventListener("click", event => {
      const chip = event.target.closest("[data-recent]");
      if (chip) {
        input.value = chip.dataset.recent;
        apply();
        return;
      }
      if (event.target.closest("[data-clear-history]")) {
        store.remove(["history"]);
        drawRecent();
      }
    });

    apply();
    drawRecent();
  }

  /* ---------- pages ---------- */

  function renderHome() {
    setCrumb(t("nav_home"));

    els.app.innerHTML = `
      <section class="hero">
        <span class="hero-tag">${t("hero_tag")}</span>
        <h1>One Platform.<br><span>Endless Possibilities.</span></h1>
        <p>${t("hero_text")}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#/modules">${t("explore")} →</a>
          <a class="btn" href="#/settings">${t("nav_settings")}</a>
        </div>
      </section>

      ${searchBlockHTML()}

      <section class="section">
        <div class="section-heading">
          <h2>${t("explore_title")}</h2>
          <p>${t("explore_sub")}</p>
        </div>
        <div class="module-grid" id="moduleGrid"></div>
      </section>

      <footer class="footer">
        © ${new Date().getFullYear()} ZN HUB. One Platform. Endless Possibilities.
      </footer>`;

    setupSearch();
  }

  function renderModules() {
    setCrumb(t("nav_modules"));

    els.app.innerHTML = `
      <div class="page-intro">
        <h1 class="page-title">${t("nav_modules")}</h1>
        <p class="page-description">${t("modules_desc")}</p>
      </div>
      ${searchBlockHTML()}
      <section class="section">
        <div class="module-grid" id="moduleGrid"></div>
      </section>`;

    setupSearch();
  }

  function renderModule(id) {
    const module = getModule(id);
    if (!module) {
      renderNotFound();
      return;
    }

    setCrumb(module.name);

    const back = `<a class="btn" href="#/modules">← ${t("all_modules")}</a>`;
    const header = `
      <div class="page-head">
        <div class="module-icon" aria-hidden="true">${module.icon}</div>
        <div>
          <h1 class="page-title">${esc(module.name)}</h1>
          <p class="page-description">${esc(t("mod_" + module.id + "_desc"))}</p>
        </div>
      </div>`;

    if (module.status !== "active" || typeof module.tool !== "function") {
      els.app.innerHTML = `
        ${back}
        <section class="section">
          ${header}
          <div class="tool-panel">
            <h3>${t("soon_title")}</h3>
            <p class="tool-hint">${t("soon_text")}</p>
            <div class="tool-actions">
              <button type="button" class="btn" data-fav="${module.id}" aria-pressed="false">☆ ${t("save_to_library")}</button>
            </div>
          </div>
        </section>`;
      syncFavoriteButtons();
      return;
    }

    els.app.innerHTML = `
      ${back}
      <section class="section">
        ${header}
        <div id="moduleTool"></div>
      </section>`;

    module.tool($("#moduleTool"));
  }

  function renderLibrary() {
    setCrumb(t("nav_library"));

    const items = getFavorites().map(getModule).filter(Boolean);

    els.app.innerHTML = `
      <div class="page-intro">
        <h1 class="page-title">${t("library_title")}</h1>
        <p class="page-description">${t("library_desc")}</p>
      </div>
      <div class="module-grid">
        ${items.length
          ? items.map(cardHTML).join("")
          : `<div class="empty-state">
               <p>${t("library_empty")}</p>
               <a class="btn btn-primary" href="#/modules">${t("nav_modules")}</a>
             </div>`}
      </div>`;
  }

  function renderSettings() {
    setCrumb(t("nav_settings"));

    const theme = document.documentElement.dataset.theme;

    els.app.innerHTML = `
      <div class="page-intro">
        <h1 class="page-title">${t("settings_title")}</h1>
        <p class="page-description">${t("settings_desc")}</p>
      </div>

      <div class="settings-list">
        <div class="settings-item">
          <div><strong>${t("appearance")}</strong><p>${t("appearance_desc")}</p></div>
          <button type="button" class="btn" id="settingsTheme">${theme === "dark" ? "☼" : "☾"} ${t("change")}</button>
        </div>

        <div class="settings-item">
          <div><strong>${t("language")}</strong><p>${t("language_desc")}</p></div>
          <div class="seg" role="group" aria-label="${esc(t("language"))}">
            ${LANGS.map(code => `<button type="button" data-lang="${code}" aria-pressed="${code === lang}">${code.toUpperCase()}</button>`).join("")}
          </div>
        </div>

        <div class="settings-item">
          <div><strong>${t("data")}</strong><p>${t("data_desc")}</p></div>
          <button type="button" class="btn" id="settingsClear">${t("clear_data")}</button>
        </div>

        <div class="settings-item">
          <div><strong>${t("version_label")}</strong><p>ZN HUB 1.1</p></div>
          <span class="module-status">${t("status_active")}</span>
        </div>
      </div>`;

    $("#settingsTheme").addEventListener("click", toggleTheme);

    $$("[data-lang]").forEach(button => {
      button.addEventListener("click", () => setLang(button.dataset.lang));
    });

    $("#settingsClear").addEventListener("click", () => {
      if (window.confirm(t("clear_confirm"))) {
        store.remove(["favorites", "history"]);
        toast(t("toast_cleared"), "success");
      }
    });
  }

  function renderNotFound() {
    setCrumb("404");

    els.app.innerHTML = `
      <div class="module-grid">
        <div class="empty-state">
          <h2>${t("nf_title")}</h2>
          <p>${t("nf_text")}</p>
          <a class="btn btn-primary" href="#/home">${t("back_home")}</a>
        </div>
      </div>`;
  }

  /* =====================================================
     5. TOOLS
     Har bir vosita: render(container) — o'z HTML'ini chizadi
     va o'z hodisalarini o'zi ulaydi.
  ===================================================== */

  /* ---------- ZN LIFE — Calculator ---------- */

  function calculate(expression) {
    const source = expression
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/[−–—]/g, "-")
      .replace(/,/g, ".")
      .replace(/\s+/g, "");

    if (!source || !/^[0-9+\-*/().%]+$/.test(source)) throw new Error("err_chars");

    let pos = 0;

    function parseExpression() {
      let value = parseTerm();
      while (source[pos] === "+" || source[pos] === "-") {
        const op = source[pos++];
        const right = parseTerm();
        value = op === "+" ? value + right : value - right;
      }
      return value;
    }

    function parseTerm() {
      let value = parseUnary();
      while (source[pos] === "*" || source[pos] === "/") {
        const op = source[pos++];
        const right = parseUnary();
        if (op === "/" && right === 0) throw new Error("err_div0");
        value = op === "*" ? value * right : value / right;
      }
      return value;
    }

    function parseUnary() {
      if (source[pos] === "+") { pos++; return parseUnary(); }
      if (source[pos] === "-") { pos++; return -parseUnary(); }
      return parsePostfix();
    }

    function parsePostfix() {
      let value = parsePrimary();
      while (source[pos] === "%") { pos++; value /= 100; }
      return value;
    }

    function parsePrimary() {
      if (source[pos] === "(") {
        pos++;
        const value = parseExpression();
        if (source[pos] !== ")") throw new Error("err_paren");
        pos++;
        return value;
      }

      const start = pos;
      while (pos < source.length && /[0-9.]/.test(source[pos])) pos++;
      const text = source.slice(start, pos);

      if (!/^(?:\d+\.?\d*|\.\d+)$/.test(text)) throw new Error("err_expr");
      return Number(text);
    }

    const result = parseExpression();

    if (pos !== source.length) {
      throw new Error(source[pos] === ")" ? "err_paren" : "err_expr");
    }
    if (!Number.isFinite(result)) throw new Error("err_expr");

    return Number(result.toPrecision(12));
  }

  function renderCalculatorTool(box) {
    const keys = [
      ["C", "op"], ["⌫", "op"], ["%", "op"], ["÷", "op"],
      ["7"], ["8"], ["9"], ["×", "op"],
      ["4"], ["5"], ["6"], ["−", "op"],
      ["1"], ["2"], ["3"], ["+", "op"],
      ["("], [")"], ["0"], ["."],
      ["=", "eq"]
    ];

    box.innerHTML = `
      <div class="tool-panel">
        <h3>${t("calc_title")}</h3>
        <input class="tool-input calc-display" id="calcInput" type="text"
               inputmode="none" autocomplete="off" placeholder="${esc(t("calc_ph"))}"
               aria-label="${esc(t("calc_title"))}">
        <div class="tool-result with-action" id="calcResult"></div>
        <div class="keypad">
          ${keys.map(([key, kind = ""]) =>
            `<button type="button" class="key ${kind}" data-key="${key}">${key}</button>`).join("")}
        </div>
        <p class="tool-hint">${t("calc_hint")}</p>
      </div>`;

    const input = $("#calcInput", box);
    const result = $("#calcResult", box);

    function run() {
      if (!input.value.trim()) return;
      result.classList.remove("error");
      try {
        const answer = String(calculate(input.value));
        result.innerHTML = `<strong>= ${esc(answer)}</strong>
          <button type="button" class="btn btn-small" data-copy="${esc(answer)}">${t("copy")}</button>`;
      } catch (error) {
        result.classList.add("error");
        result.textContent = t(error.message);
      }
    }

    box.addEventListener("click", event => {
      const button = event.target.closest("[data-key]");
      if (!button) return;

      const key = button.dataset.key;

      if (key === "C") {
        input.value = "";
        result.textContent = "";
        result.classList.remove("error");
      } else if (key === "⌫") {
        input.value = input.value.slice(0, -1);
      } else if (key === "=") {
        run();
      } else {
        input.value += key;
      }
    });

    input.addEventListener("keydown", event => {
      if (event.key === "Enter") run();
    });
  }

  /* ---------- ZN DOCS — Word Counter ---------- */

  function countText(text) {
    const trimmed = text.trim();
    const chars = [...text].length;
    const words = trimmed ? trimmed.split(/\s+/u).length : 0;

    return {
      words,
      chars,
      noSpaces: [...text.replace(/\s/g, "")].length,
      sentences: trimmed ? (trimmed.match(/[^.!?…]+(?:[.!?…]+|$)/g) || []).filter(s => s.trim()).length : 0,
      paragraphs: trimmed ? trimmed.split(/\n\s*\n/).filter(p => p.trim()).length : 0,
      minutes: words ? Math.max(1, Math.ceil(words / 200)) : 0
    };
  }

  function renderWordCounterTool(box) {
    const stats = [
      ["words", "wc_words"], ["chars", "wc_chars"], ["noSpaces", "wc_nospace"],
      ["sentences", "wc_sentences"], ["paragraphs", "wc_paragraphs"], ["minutes", "wc_read"]
    ];

    box.innerHTML = `
      <div class="tool-panel">
        <h3>${t("wc_title")}</h3>
        <textarea class="tool-textarea" id="wcInput" placeholder="${esc(t("wc_ph"))}"
                  aria-label="${esc(t("wc_title"))}"></textarea>
        <div class="stat-grid">
          ${stats.map(([key, label]) =>
            `<div class="stat"><strong id="wc-${key}">0</strong><span>${t(label)}</span></div>`).join("")}
        </div>
      </div>`;

    const input = $("#wcInput", box);

    input.addEventListener("input", () => {
      const counts = countText(input.value);
      stats.forEach(([key]) => { $("#wc-" + key, box).textContent = counts[key]; });
    });
  }

  /* ---------- ZN CREATE — Text Formatter ---------- */

  const FORMAT_OPS = {
    upper: text => text.toUpperCase(),
    lower: text => text.toLowerCase(),
    sentence: text => text.toLowerCase()
      .replace(/(^|[.!?]\s+|\n\s*)(\p{L})/gu, (m, prefix, letter) => prefix + letter.toUpperCase()),
    titlecase: text => text.toLowerCase()
      .replace(/(^|[\s\-(])(\p{L})/gu, (m, prefix, letter) => prefix + letter.toUpperCase()),
    spaces: text => text
      .replace(/[ \t]+/g, " ")
      .replace(/ *\n */g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim(),
    lines: text => text.replace(/\s*\n+\s*/g, " ").trim()
  };

  function renderFormatterTool(box) {
    const buttons = [
      ["upper", "fmt_upper", "btn-primary"], ["lower", "fmt_lower", ""],
      ["sentence", "fmt_sentence", ""], ["titlecase", "fmt_titlecase", ""],
      ["spaces", "fmt_spaces", ""], ["lines", "fmt_lines", ""]
    ];

    box.innerHTML = `
      <div class="tool-panel">
        <h3>${t("fmt_title")}</h3>
        <textarea class="tool-textarea" id="fmtInput" placeholder="${esc(t("fmt_ph"))}"
                  aria-label="${esc(t("fmt_title"))}"></textarea>
        <div class="tool-actions">
          ${buttons.map(([op, label, cls]) =>
            `<button type="button" class="btn ${cls}" data-op="${op}">${t(label)}</button>`).join("")}
        </div>
        <div class="tool-result" id="fmtResult"></div>
        <div class="tool-actions">
          <button type="button" class="btn" id="fmtCopy">${t("fmt_copy")}</button>
        </div>
      </div>`;

    const input = $("#fmtInput", box);
    const result = $("#fmtResult", box);
    let output = "";

    box.addEventListener("click", event => {
      const button = event.target.closest("[data-op]");
      if (!button) return;

      if (!input.value.trim()) {
        toast(t("fmt_empty"), "error");
        return;
      }

      output = FORMAT_OPS[button.dataset.op](input.value);
      result.textContent = output;
    });

    $("#fmtCopy", box).addEventListener("click", () => {
      if (!output) {
        toast(t("fmt_nocopy"), "error");
        return;
      }
      copyText(output);
    });
  }

  /* ---------- ZN NAME — Username Generator ---------- */

  const TRANSLIT = {
    "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "е": "e", "ё": "yo", "ж": "j", "з": "z",
    "и": "i", "й": "y", "к": "k", "л": "l", "м": "m", "н": "n", "о": "o", "п": "p", "р": "r",
    "с": "s", "т": "t", "у": "u", "ф": "f", "х": "x", "ц": "s", "ч": "ch", "ш": "sh", "щ": "sh",
    "ъ": "", "ы": "i", "ь": "", "э": "e", "ю": "yu", "я": "ya", "ў": "o", "қ": "q", "ғ": "g", "ҳ": "h"
  };

  function toUsernameBase(raw) {
    const cleaned = raw.toLowerCase().replace(/[ʻʼ’‘`']/g, "");
    const latin = [...cleaned].map(ch => TRANSLIT[ch] ?? ch).join("");
    return latin.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
  }

  function generateUsernames(base, count = 8) {
    const rnd = n => Math.floor(Math.random() * n);
    const pick = list => list[rnd(list.length)];
    const year = new Date().getFullYear();
    const suffixes = ["hub", "pro", "dev", "uz", "zone", "lab", "official"];
    const prefixes = ["the", "its", "real", "mr", "just", "i_am"];

    const patterns = [
      () => `${base}_${100 + rnd(900)}`,
      () => `${base}${10 + rnd(90)}`,
      () => `${base}${year}`,
      () => `${base}_${pick(suffixes)}`,
      () => `${base}.${pick(suffixes)}`,
      () => `${pick(prefixes)}_${base}`,
      () => `${pick(prefixes)}.${base}`,
      () => `x${base}x`,
      () => `${base}_${rnd(9) + 1}${rnd(9) + 1}`
    ];

    const names = new Set();
    for (let attempt = 0; attempt < 80 && names.size < count; attempt++) {
      const name = pick(patterns)();
      if (name.length <= 30) names.add(name);
    }
    return [...names];
  }

  function renderUsernameTool(box) {
    box.innerHTML = `
      <div class="tool-panel">
        <h3>${t("un_title")}</h3>
        <input class="tool-input" id="nameInput" type="text" maxlength="20"
               autocomplete="off" placeholder="${esc(t("un_ph"))}" aria-label="${esc(t("un_title"))}">
        <div class="tool-actions">
          <button type="button" class="btn btn-primary" id="nameGo">${t("un_generate")}</button>
          <button type="button" class="btn" id="nameAll" hidden>${t("un_copy_all")}</button>
        </div>
        <ul class="name-list" id="nameList"></ul>
        <p class="tool-hint">${t("un_hint")}</p>
      </div>`;

    const input = $("#nameInput", box);
    const list = $("#nameList", box);
    const copyAll = $("#nameAll", box);
    let current = [];

    function run() {
      const base = toUsernameBase(input.value);

      if (!base) {
        toast(t("un_empty"), "error");
        return;
      }

      current = generateUsernames(base);
      list.innerHTML = current.map(name => `
        <li class="name-row">
          <code>${esc(name)}</code>
          <button type="button" class="btn btn-small" data-copy="${esc(name)}">${t("copy")}</button>
        </li>`).join("");
      copyAll.hidden = false;
    }

    $("#nameGo", box).addEventListener("click", run);
    input.addEventListener("keydown", event => { if (event.key === "Enter") run(); });
    copyAll.addEventListener("click", () => copyText(current.join("\n")));
  }

  /* ---------- ZN DEV — Developer Tools ---------- */

  function toBase64(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = "";
    bytes.forEach(byte => { binary += String.fromCharCode(byte); });
    return btoa(binary);
  }

  function fromBase64(text) {
    const binary = atob(text.replace(/\s+/g, ""));
    const bytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  }

  const DEV_MODES = {
    json: {
      label: "JSON",
      ops: [["format", "dev_format"], ["minify", "dev_minify"]],
      run: (op, text) => op === "format"
        ? JSON.stringify(JSON.parse(text), null, 2)
        : JSON.stringify(JSON.parse(text))
    },
    base64: {
      label: "Base64",
      ops: [["encode", "dev_encode"], ["decode", "dev_decode"]],
      run: (op, text) => (op === "encode" ? toBase64(text) : fromBase64(text))
    },
    url: {
      label: "URL",
      ops: [["encode", "dev_encode"], ["decode", "dev_decode"]],
      run: (op, text) => (op === "encode" ? encodeURIComponent(text) : decodeURIComponent(text))
    }
  };

  function renderDevTool(box) {
    let mode = "json";
    let output = "";

    box.innerHTML = `
      <div class="tool-panel">
        <h3>${t("dev_title")}</h3>
        <div class="chip-row" role="group">
          ${Object.entries(DEV_MODES).map(([key, item]) =>
            `<button type="button" class="chip ${key === mode ? "active" : ""}" data-mode="${key}">${item.label}</button>`).join("")}
        </div>
        <div style="margin-top:12px">
          <textarea class="tool-textarea" id="devInput" placeholder="${esc(t("dev_ph"))}"
                    aria-label="${esc(t("dev_title"))}"></textarea>
        </div>
        <div class="tool-actions" id="devActions"></div>
        <div class="tool-result" id="devResult"></div>
        <div class="tool-actions">
          <button type="button" class="btn" id="devCopy">${t("fmt_copy")}</button>
        </div>
      </div>`;

    const input = $("#devInput", box);
    const actions = $("#devActions", box);
    const result = $("#devResult", box);

    function drawActions() {
      actions.innerHTML = DEV_MODES[mode].ops.map(([op, label], index) =>
        `<button type="button" class="btn ${index === 0 ? "btn-primary" : ""}" data-op="${op}">${t(label)}</button>`).join("");
    }

    function clearResult() {
      output = "";
      result.textContent = "";
      result.classList.remove("error");
    }

    box.addEventListener("click", event => {
      const modeButton = event.target.closest("[data-mode]");
      if (modeButton) {
        mode = modeButton.dataset.mode;
        $$("[data-mode]", box).forEach(el => el.classList.toggle("active", el === modeButton));
        drawActions();
        clearResult();
        return;
      }

      const opButton = event.target.closest("[data-op]");
      if (!opButton) return;

      if (!input.value.trim()) {
        toast(t("fmt_empty"), "error");
        return;
      }

      clearResult();

      try {
        output = DEV_MODES[mode].run(opButton.dataset.op, input.value);
        result.textContent = output;
      } catch (error) {
        output = "";
        result.classList.add("error");
        result.textContent = mode === "json"
          ? `${t("dev_invalid")} (${error.message})`
          : t("dev_invalid");
      }
    });

    $("#devCopy", box).addEventListener("click", () => {
      if (!output) {
        toast(t("fmt_nocopy"), "error");
        return;
      }
      copyText(output);
    });

    drawActions();
  }

  /* ---------- Directory (Language Resources + AI Directory uchun umumiy) ---------- */

  function d(uz, en, ru) {
    return { uz, en, ru };
  }

  function hostOf(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (error) {
      return url;
    }
  }

  function mountDirectory(box, config) {
    const { title, note, items, categories, categoryLabel } = config;
    let filter = "all";

    box.innerHTML = `
      <div class="tool-panel wide">
        <h3>${esc(title)}</h3>
        <input class="tool-input" id="dirSearch" type="search" autocomplete="off"
               placeholder="${esc(t("dir_search"))}" aria-label="${esc(t("dir_search"))}">
        <div class="chip-row" role="group">
          ${categories.map(cat =>
            `<button type="button" class="chip ${cat === "all" ? "active" : ""}" data-cat="${cat}">${esc(categoryLabel(cat))}</button>`).join("")}
        </div>
        <div class="dir-grid" id="dirGrid"></div>
        <p class="tool-hint">${esc(note)}</p>
      </div>`;

    const search = $("#dirSearch", box);
    const grid = $("#dirGrid", box);

    function draw() {
      const query = search.value.trim().toLowerCase();

      const visible = items.filter(item => {
        if (filter !== "all" && !item.cats.includes(filter)) return false;
        if (!query) return true;
        return (item.name + " " + loc(item.desc)).toLowerCase().includes(query);
      });

      grid.innerHTML = visible.length
        ? visible.map(item => `
            <a class="dir-card" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
              <div class="dir-top">
                <strong>${esc(item.name)}</strong>
                ${item.free ? `<span class="tag">${t("tag_free")}</span>` : ""}
              </div>
              <p>${esc(loc(item.desc))}</p>
              <span class="dir-host">${esc(hostOf(item.url))} ↗</span>
            </a>`).join("")
        : `<div class="empty-state">${t("dir_none")}</div>`;
    }

    box.addEventListener("click", event => {
      const chip = event.target.closest("[data-cat]");
      if (!chip) return;
      filter = chip.dataset.cat;
      $$("[data-cat]", box).forEach(el => el.classList.toggle("active", el === chip));
      draw();
    });

    search.addEventListener("input", draw);
    draw();
  }

  /* ---------- ZN TRANSLATE — Language Resources ---------- */

  const LANGUAGE_RESOURCES = [
    { name: "Google Translate", url: "https://translate.google.com", cats: ["uz", "en", "ru"],
      desc: d("Matn va sahifalarni tarjima qilish.", "Translate text and web pages.", "Перевод текста и веб-страниц.") },
    { name: "Yandex Translate", url: "https://translate.yandex.com", cats: ["uz", "en", "ru"],
      desc: d("Tarjimon, ayniqsa rus tili uchun qulay.", "Translator, handy especially for Russian.", "Переводчик, особенно удобен для русского.") },
    { name: "DeepL", url: "https://www.deepl.com/translator", cats: ["en", "ru"],
      desc: d("Tabiiy tarjima, inglizcha va ruscha uchun.", "Natural-sounding translation for English and Russian.", "Естественный перевод для английского и русского.") },
    { name: "Wiktionary", url: "https://www.wiktionary.org", cats: ["uz", "en", "ru"],
      desc: d("Erkin ko‘p tilli lug‘at.", "Free multilingual dictionary.", "Свободный многоязычный словарь.") },
    { name: "Tatoeba", url: "https://tatoeba.org", cats: ["uz", "en", "ru"],
      desc: d("Tarjimali jumla misollari bazasi.", "Database of example sentences with translations.", "База примеров предложений с переводами.") },
    { name: "Forvo", url: "https://forvo.com", cats: ["uz", "en", "ru"],
      desc: d("So‘zlarning ona tilida talaffuzi.", "Native-speaker word pronunciations.", "Произношение слов носителями языка.") },
    { name: "Cambridge Dictionary", url: "https://dictionary.cambridge.org", cats: ["en"],
      desc: d("Ingliz tili lug‘ati va misollar.", "English dictionary with examples.", "Словарь английского языка с примерами.") },
    { name: "Gramota.ru", url: "https://gramota.ru", cats: ["ru"],
      desc: d("Rus tili imlosi va grammatikasi.", "Russian spelling and grammar reference.", "Справочник по русскому правописанию.") },
    { name: "Duolingo", url: "https://www.duolingo.com", cats: ["en", "ru"],
      desc: d("O‘yin shaklida til o‘rganish.", "Learn languages through short games.", "Изучение языков в игровой форме.") },
    { name: "Wikipedia (UZ)", url: "https://uz.wikipedia.org", cats: ["uz"],
      desc: d("O‘zbek tilidagi ensiklopediya.", "Encyclopedia in Uzbek.", "Энциклопедия на узбекском языке.") }
  ];

  function renderLanguageTool(box) {
    mountDirectory(box, {
      title: t("lr_title"),
      note: t("lr_note"),
      items: LANGUAGE_RESOURCES,
      categories: ["all", "uz", "en", "ru"],
      categoryLabel: cat => (cat === "all" ? t("filter_all") : cat.toUpperCase())
    });
  }

  /* ---------- ZN AI — AI Directory ---------- */

  const AI_TOOLS = [
    { name: "ChatGPT", url: "https://chatgpt.com", cats: ["chat"], free: true,
      desc: d("Umumiy AI suhbatdosh va yordamchi.", "General-purpose AI assistant.", "Универсальный ИИ-ассистент.") },
    { name: "Claude", url: "https://claude.ai", cats: ["chat", "dev"], free: true,
      desc: d("Matn, tahlil va kod bilan ishlash.", "Writing, analysis and coding help.", "Тексты, анализ и помощь с кодом.") },
    { name: "Gemini", url: "https://gemini.google.com", cats: ["chat", "study"], free: true,
      desc: d("Google akkaunti bilan ishlaydigan AI.", "Google’s AI assistant.", "ИИ-ассистент от Google.") },
    { name: "Perplexity", url: "https://www.perplexity.ai", cats: ["chat", "study"], free: true,
      desc: d("Manbalar bilan javob beruvchi qidiruv.", "Search that answers with sources.", "Поиск с ответами и источниками.") },
    { name: "Microsoft Copilot", url: "https://copilot.microsoft.com", cats: ["chat", "image"], free: true,
      desc: d("Microsoft’ning AI yordamchisi.", "Microsoft’s AI assistant.", "ИИ-помощник от Microsoft.") },
    { name: "DeepSeek", url: "https://chat.deepseek.com", cats: ["chat", "dev"], free: true,
      desc: d("Suhbat va kod uchun AI.", "AI for chat and coding.", "ИИ для общения и кода.") },
    { name: "NotebookLM", url: "https://notebooklm.google.com", cats: ["study"], free: true,
      desc: d("Hujjatlaringiz asosida o‘rganish va xulosa.", "Study and summarize from your own documents.", "Учёба и конспекты по вашим документам.") },
    { name: "Hugging Face", url: "https://huggingface.co", cats: ["dev"], free: true,
      desc: d("Ochiq AI modellar va demolar.", "Open AI models and demos.", "Открытые ИИ-модели и демо.") },
    { name: "Canva", url: "https://www.canva.com", cats: ["image"], free: true,
      desc: d("Dizayn va AI rasm vositalari.", "Design with built-in AI image tools.", "Дизайн со встроенными ИИ-инструментами.") },
    { name: "Leonardo AI", url: "https://leonardo.ai", cats: ["image"], free: true,
      desc: d("Matndan rasm yaratish.", "Generate images from text.", "Создание изображений по тексту.") },
    { name: "ElevenLabs", url: "https://elevenlabs.io", cats: ["audio"], free: true,
      desc: d("Matnni tabiiy ovozga aylantirish.", "Turn text into natural speech.", "Преобразование текста в естественную речь.") },
    { name: "Suno", url: "https://suno.com", cats: ["audio"], free: true,
      desc: d("Matndan qo‘shiq yaratish.", "Create songs from text prompts.", "Создание песен по описанию.") }
  ];

  function renderAiTool(box) {
    mountDirectory(box, {
      title: t("ai_title"),
      note: t("ai_note"),
      items: AI_TOOLS,
      categories: ["all", "chat", "image", "audio", "study", "dev"],
      categoryLabel: cat => (cat === "all" ? t("filter_all") : t("cat_" + cat))
    });
  }

  /* =====================================================
     6. INIT
  ===================================================== */

  function init() {
    migrateLegacy();

    const savedLang = store.get("lang", "uz");
    lang = LANGS.includes(savedLang) ? savedLang : "uz";

    applyTheme(store.get("theme", "dark"), false);
    applyStaticI18n();

    els.themeBtn.addEventListener("click", toggleTheme);

    els.langBtn.addEventListener("click", () => {
      setLang(LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length]);
    });

    els.menuBtn.addEventListener("click", () => {
      if (els.sidebar.classList.contains("open")) closeMenu();
      else openMenu();
    });

    els.overlay.addEventListener("click", closeMenu);

    els.sidebar.addEventListener("click", event => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 800) closeMenu();
    });

    document.addEventListener("click", event => {
      const fav = event.target.closest("[data-fav]");
      if (fav) {
        toggleFavorite(fav.dataset.fav);
        return;
      }

      const copy = event.target.closest("[data-copy]");
      if (copy) copyText(copy.dataset.copy);
    });

    window.addEventListener("hashchange", route);
    route();

    console.log("ZN HUB v1.1 initialized.");
  }

  init();
})();
