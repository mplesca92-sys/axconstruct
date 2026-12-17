(function () {
  var LANG_KEY = "axacces-lang";
  var CART_KEY = "axacces-oferta";
  var PRODUCTS = window.AX_PRODUCTS || [];
  var CATS = window.AX_CATS || [];

  var DICT = {
    ro: {
      lang: "Limbă",
      util: "Chișinău · Livrare în Republica Moldova",
      nav_home: "Acasă",
      nav_products: "Produse",
      nav_about: "Despre noi",
      nav_projects: "Proiecte",
      nav_resources: "Resurse",
      nav_contact: "Contact",
      privacy: "Confidențialitate",
      terms: "Termeni",
      quote: "Ofertă",
      open_menu: "Deschide meniul",
      close_menu: "Închide meniul",
      products_all: "Tot catalogul",
      footer_note: "Catalog cu solicitare de ofertă.",
      col_catalog: "Catalog",
      col_company: "Companie",
      col_contact: "Contact",
      rights: "Toate drepturile rezervate.",
      add: "Adaugă în ofertă",
      added: "Adăugat în ofertă",
      see_quote: "Vezi oferta",
      on_request: "Preț la ofertă",
      custom: "Pe proiect",
      search: "Caută",
      search_ph: "Nume, cod sau utilizare",
      filters: "Filtre",
      show_filters: "Arată filtrele",
      hide_filters: "Ascunde filtrele",
      category: "Categorie",
      material: "Material",
      use: "Utilizare",
      all: "Toate",
      clear: "Resetează filtrele",
    sort: "Sortează",
    sort_name: "Nume",
    sort_code: "Cod",
      empty: "Niciun produs nu corespunde filtrelor.",
      color: "Culoare",
      color_open: "De stabilit",
      quantity: "Cantitate",
      decrease: "Scade cantitatea",
      increase: "Crește cantitatea",
      specs: "Specificații",
      related: "Din aceeași familie",
      sheet: "Fișă tehnică",
      no_product: "Acest cod nu este în catalog.",
      back_catalog: "Înapoi la catalog",
      compliance: "Potrivirea cu proiectul și cu NCM C.01.16:2025 se confirmă la ofertă, după cote și suport.",
      tactile_warn: "Suprafață de avertizare, cu butoni. Nu este placă de ghidaj.",
      tactile_guide: "Suprafață de ghidaj, cu nervuri longitudinale. Nu este placă de avertizare.",
      remove: "Elimină",
      note_ph: "Observație pentru această poziție",
      positions: "Poziții în ofertă",
      no_pay: "Valoarea se calculează în ofertă.",
      empty_quote: "Oferta nu are încă produse.",
      browse: "Deschide catalogul",
      send: "Trimite solicitarea",
      copy: "Copiază textul",
      copied: "Textul a fost copiat.",
      mail_opened: "S-a deschis e-mailul cu solicitarea completată. Apasă Trimite în aplicația de e-mail.",
      sent: "Solicitarea a fost trimisă. Revenim cu oferta.",
      files: "Atașamente",
      files_hint: "PDF, Excel, DWG sau imagine. Cel mult 4 fișiere, 8 MB fiecare.",
      err_files: "Atașează cel mult 4 fișiere PDF, Excel, DWG sau imagine, de maximum 8 MB fiecare.",
      files_pending: "Textul s-a deschis în e-mail. Atașează acolo fișierele alese: programul de e-mail nu le primește singur.",
      send_fail: "Nu am putut trimite automat. Copiază textul sau scrie-ne pe e-mail.",
      too_long: "Textul este lung pentru e-mailul automat. Copiază-l și trimite-l la adresa din pagină.",
      need_items: "Adaugă cel puțin un produs în ofertă.",
      need_consent: "Bifează acordul de contact.",
      err_name: "Scrie numele.",
      err_company: "Scrie compania.",
      err_phone: "Scrie un telefon la care te putem suna.",
      err_email: "Scrie un e-mail valid.",
      err_project: "Alege tipul proiectului.",
      phone: "Telefon",
      email: "E-mail",
      hours: "Program",
      wa: "WhatsApp",
      print_brand: "AX ACCES · solicitare de ofertă",
      materials: {
        poliuretan: "Poliuretan", pvc: "PVC", inox: "Inox", aluminiu: "Aluminiu",
        acril: "Acril", cauciuc: "Cauciuc", compozit: "Compozit"
      },
      uses: { interior: "Interior", exterior: "Exterior" },
      colors: {
        galben: "Galben", gri: "Gri", negru: "Negru", inox: "Inox",
        albastru: "Albastru", alb: "Alb", aluminiu: "Aluminiu"
      },
      units: { buc: "buc", ml: "ml", set: "set" },
      one: "1 produs",
      many: "produse",
      nav_main: "Principal",
      nav_mobile: "Mobil",
      projects: { public: "Instituție publică", commercial: "Comercial", residential: "Rezidențial", medical: "Medical", education: "Educație", other: "Altul" },
      mail_title: "Solicitare de ofertă",
      mail_name: "Nume",
      mail_company: "Companie",
      mail_role: "Funcție",
      mail_town: "Localitate",
      mail_project: "Proiect",
      mail_message: "Mesaj",
      hint_before: "Solicitarea include ",
      hint_one: "poziție din ofertă.",
      hint_few: "poziții din ofertă.",
      hint_many: "poziții din ofertă."
    },
    en: {
      lang: "Language",
      util: "Chișinău · Delivery across the Republic of Moldova",
      nav_home: "Home",
      nav_products: "Products",
      nav_about: "About",
      nav_projects: "Projects",
      nav_resources: "Resources",
      nav_contact: "Contact",
      privacy: "Privacy",
      terms: "Terms",
      quote: "Quote",
      open_menu: "Open menu",
      close_menu: "Close menu",
      products_all: "Full catalogue",
      footer_note: "Catalogue with a quote request.",
      col_catalog: "Catalogue",
      col_company: "Company",
      col_contact: "Contact",
      rights: "All rights reserved.",
      add: "Add to quote",
      added: "Added to the quote",
      see_quote: "View quote",
      on_request: "Price on quote",
      custom: "Made to order",
      search: "Search",
      search_ph: "Name, code or use",
      filters: "Filters",
      show_filters: "Show filters",
      hide_filters: "Hide filters",
      category: "Category",
      material: "Material",
      use: "Use",
      all: "All",
      clear: "Reset filters",
    sort: "Sort",
    sort_name: "Name",
    sort_code: "Code",
      empty: "No product matches these filters.",
      color: "Colour",
      color_open: "To be confirmed",
      quantity: "Quantity",
      decrease: "Decrease quantity",
      increase: "Increase quantity",
      specs: "Specifications",
      related: "From the same range",
      sheet: "Data sheet",
      no_product: "This code is not in the catalogue.",
      back_catalog: "Back to the catalogue",
      compliance: "Fit with the project and with NCM C.01.16:2025 is confirmed in the quote, from levels and substrate.",
      tactile_warn: "Warning surface, with raised studs. This is not a guidance tile.",
      tactile_guide: "Guidance surface, with raised longitudinal bars. This is not a warning tile.",
      remove: "Remove",
      note_ph: "Note for this line",
      positions: "Lines in the quote",
      no_pay: "The price is calculated in the quote.",
      empty_quote: "The quote has no products yet.",
      browse: "Open the catalogue",
      send: "Send the request",
      copy: "Copy the text",
      copied: "The text was copied.",
      mail_opened: "Your email app opened with the request filled in. Press Send there.",
      sent: "The request was sent. We will reply with a quote.",
      files: "Attachments",
      files_hint: "PDF, Excel, DWG or an image. Up to 4 files, 8 MB each.",
      err_files: "Attach up to 4 PDF, Excel, DWG or image files, 8 MB each.",
      files_pending: "The text opened in your mail app. Attach the chosen files there: the mail app does not receive them on its own.",
      send_fail: "The request could not be sent automatically. Copy the text or email us.",
      too_long: "The text is too long for an automatic email. Copy it and send it to the address on the page.",
      need_items: "Add at least one product to the quote.",
      need_consent: "Tick the consent box.",
      err_name: "Enter your name.",
      err_company: "Enter the company.",
      err_phone: "Enter a phone number we can call.",
      err_email: "Enter a valid email.",
      err_project: "Choose the project type.",
      phone: "Phone",
      email: "Email",
      hours: "Hours",
      wa: "WhatsApp",
      print_brand: "AX ACCES · quote request",
      materials: {
        poliuretan: "Polyurethane", pvc: "PVC", inox: "Stainless steel", aluminiu: "Aluminium",
        acril: "Acrylic", cauciuc: "Rubber", compozit: "Composite"
      },
      uses: { interior: "Indoor", exterior: "Outdoor" },
      colors: {
        galben: "Yellow", gri: "Grey", negru: "Black", inox: "Stainless",
        albastru: "Blue", alb: "White", aluminiu: "Aluminium"
      },
      units: { buc: "pcs", ml: "m", set: "set" },
      one: "1 product",
      many: "products",
      nav_main: "Main",
      nav_mobile: "Mobile",
      projects: { public: "Public institution", commercial: "Commercial", residential: "Residential", medical: "Medical", education: "Education", other: "Other" },
      mail_title: "Quote request",
      mail_name: "Name",
      mail_company: "Company",
      mail_role: "Role",
      mail_town: "Town",
      mail_project: "Project",
      mail_message: "Message",
      hint_before: "The request will include ",
      hint_one: "quote line.",
      hint_few: "quote lines.",
      hint_many: "quote lines."
    },
    ru: {
      lang: "Язык",
      util: "Кишинёв · Доставка по Республике Молдова",
      nav_home: "Главная",
      nav_products: "Продукция",
      nav_about: "О нас",
      nav_projects: "Проекты",
      nav_resources: "Ресурсы",
      nav_contact: "Контакты",
      privacy: "Конфиденциальность",
      terms: "Условия",
      quote: "Заявка",
      open_menu: "Открыть меню",
      close_menu: "Закрыть меню",
      products_all: "Весь каталог",
      footer_note: "Каталог с запросом предложения.",
      col_catalog: "Каталог",
      col_company: "Компания",
      col_contact: "Контакты",
      rights: "Все права защищены.",
      add: "В заявку",
      added: "Добавлено в заявку",
      see_quote: "Открыть заявку",
      on_request: "Цена по запросу",
      custom: "По проекту",
      search: "Поиск",
      search_ph: "Название, код или применение",
      filters: "Фильтры",
      show_filters: "Показать фильтры",
      hide_filters: "Скрыть фильтры",
      category: "Категория",
      material: "Материал",
      use: "Применение",
      all: "Все",
      clear: "Сбросить фильтры",
    sort: "Сортировка",
    sort_name: "Название",
    sort_code: "Код",
      empty: "Ни одно изделие не подходит под фильтры.",
      color: "Цвет",
      color_open: "Уточняется",
      quantity: "Количество",
      decrease: "Уменьшить количество",
      increase: "Увеличить количество",
      specs: "Характеристики",
      related: "Из той же группы",
      sheet: "Технический лист",
      no_product: "Этого кода нет в каталоге.",
      back_catalog: "Назад в каталог",
      compliance: "Соответствие проекту и NCM C.01.16:2025 подтверждаем в предложении, по отметкам и основанию.",
      tactile_warn: "Предупреждающая поверхность, с конусами. Это не направляющая плитка.",
      tactile_guide: "Направляющая поверхность, с продольными рифами. Это не предупреждающая плитка.",
      remove: "Удалить",
      note_ph: "Примечание к этой позиции",
      positions: "Позиции в заявке",
      no_pay: "Стоимость считается в предложении.",
      empty_quote: "В заявке пока нет изделий.",
      browse: "Открыть каталог",
      send: "Отправить заявку",
      copy: "Скопировать текст",
      copied: "Текст скопирован.",
      mail_opened: "Открылась почта с заполненной заявкой. Нажмите «Отправить» в почтовой программе.",
      sent: "Заявка отправлена. Вернёмся с предложением.",
      files: "Вложения",
      files_hint: "PDF, Excel, DWG или изображение. Не больше 4 файлов, по 8 МБ.",
      err_files: "Приложите не больше 4 файлов PDF, Excel, DWG или изображений, до 8 МБ каждый.",
      files_pending: "Текст открылся в почте. Приложите выбранные файлы там: почтовая программа не получает их сама.",
      send_fail: "Автоматически отправить не удалось. Скопируйте текст или напишите нам на почту.",
      too_long: "Текст слишком длинный для автоматического письма. Скопируйте его и отправьте на адрес со страницы.",
      need_items: "Добавьте в заявку хотя бы одно изделие.",
      need_consent: "Отметьте согласие на контакт.",
      err_name: "Укажите имя.",
      err_company: "Укажите компанию.",
      err_phone: "Укажите телефон, по которому можно позвонить.",
      err_email: "Укажите корректную почту.",
      err_project: "Выберите тип проекта.",
      phone: "Телефон",
      email: "Эл. почта",
      hours: "График",
      wa: "WhatsApp",
      print_brand: "AX ACCES · запрос предложения",
      materials: {
        poliuretan: "Полиуретан", pvc: "ПВХ", inox: "Нержавеющая сталь", aluminiu: "Алюминий",
        acril: "Акрил", cauciuc: "Резина", compozit: "Композит"
      },
      uses: { interior: "Внутри", exterior: "Снаружи" },
      colors: {
        galben: "Жёлтый", gri: "Серый", negru: "Чёрный", inox: "Нержавеющая сталь",
        albastru: "Синий", alb: "Белый", aluminiu: "Алюминий"
      },
      units: { buc: "шт", ml: "м.п.", set: "компл." },
      one: "1 изделие",
      many: "изделий",
      nav_main: "Основное",
      nav_mobile: "Мобильное",
      projects: { public: "Государственное учреждение", commercial: "Коммерческий", residential: "Жилой", medical: "Медицинский", education: "Образование", other: "Другое" },
      mail_title: "Запрос предложения",
      mail_name: "Имя",
      mail_company: "Компания",
      mail_role: "Должность",
      mail_town: "Населённый пункт",
      mail_project: "Проект",
      mail_message: "Сообщение",
      hint_before: "В запрос войдёт ",
      hint_one: "позиция.",
      hint_few: "позиции.",
      hint_many: "позиций."
    }
  };

  function cfg() { return window.AX_MAG || {}; }
  function getLang() {
    try {
      var value = localStorage.getItem(LANG_KEY);
      if (value === "en" || value === "ru") return value;
    } catch (e) {}
    return "ro";
  }
  function hoursText() {
    var c = cfg();
    var lang = getLang();
    if (lang === "en" && c.hoursEn) return c.hoursEn;
    if (lang === "ru" && c.hoursRu) return c.hoursRu;
    return c.hours || "";
  }
  function cityText() {
    var c = cfg();
    var lang = getLang();
    if (lang === "en" && c.cityEn) return c.cityEn;
    if (lang === "ru" && c.cityRu) return c.cityRu;
    return c.city || "";
  }
  function countWord(n, one, few, many) {
    if (getLang() !== "ru") return n === 1 ? one : many;
    var n10 = n % 10;
    var n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return one;
    if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
    return many;
  }
  function dict() { return DICT[getLang()] || DICT.ro; }
  function fromEvent(event, selector) {
    var node = event.target;
    if (!node) return null;
    if (node.nodeType !== 1) node = node.parentElement;
    return node ? node.closest(selector) : null;
  }
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function loc(product) {
    var lang = getLang();
    return product[lang] || product.ro;
  }
  function catById(id) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i];
    return null;
  }
  function productById(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }
  function catName(id) {
    var cat = catById(id);
    if (!cat) return "";
    return cat[getLang()] || cat.ro;
  }
  function matLabel(id) { return (dict().materials || {})[id] || id; }
  function useText(product) {
    return product.uses.map(function (id) { return dict().uses[id] || id; }).join(" / ");
  }
  function colorLabel(id) {
    if (!id) return dict().color_open;
    return (dict().colors || {})[id] || id;
  }
  function unitLabel(id) { return (dict().units || {})[id] || id; }

  function getCart() {
    try {
      var raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }
  function setCart(cart) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
    updateBadge();
  }
  function lineKey(id, color) { return id + "::" + (color || ""); }
  function clampQty(value) {
    var n = parseInt(value, 10);
    if (!n || n < 1) return 1;
    if (n > 999) return 999;
    return n;
  }
  function addToQuote(id, qty, color) {
    if (!productById(id)) return;
    var cart = getCart();
    var key = lineKey(id, color || "");
    var found = null;
    for (var i = 0; i < cart.length; i++) if (cart[i].key === key) found = cart[i];
    if (found) found.qty = clampQty(found.qty + clampQty(qty || 1));
    else cart.push({ key: key, id: id, qty: clampQty(qty || 1), color: color || "", note: "" });
    setCart(cart);
    toast(dict().added);
  }
  function updateBadge() {
    var n = getCart().reduce(function (sum, line) { return sum + clampQty(line.qty); }, 0);
    document.querySelectorAll("[data-cart-count]").forEach(function (el) { el.textContent = String(n); });
  }

  function toast(message) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.innerHTML = "<span>" + esc(message) + "</span> <a href=\"oferta.html\">" + esc(dict().see_quote) + "</a>";
    el.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { el.classList.remove("show"); }, 3200);
  }

  function markSVG(onDark) {
    var gold = "#C4A46A";
    var disc = onDark ? "none" : "#0E1C2F";
    var edge = onDark ? "2.2" : "0";
    var cells = [[20, 20], [32, 20], [44, 20], [20, 32], [32, 32], [44, 32], [32, 44]];
    var dots = cells.map(function (p) {
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.8" fill="' + gold + '"/>';
    }).join("");
    return '<svg class="mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
      '<circle cx="32" cy="32" r="30" fill="' + disc + '" stroke="' + gold + '" stroke-width="' + edge + '"/>' +
      (onDark ? "" : '<circle cx="32" cy="32" r="26" fill="none" stroke="' + gold + '" stroke-width="1.6"/>') +
      dots +
      "</svg>";
  }

  function dots(x0, y0, cols, rows, gap, r, fill) {
    var s = "";
    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        s += '<circle cx="' + (x0 + x * gap) + '" cy="' + (y0 + y * gap) + '" r="' + r + '" fill="' + fill + '"/>';
      }
    }
    return s;
  }

  function visualInner(type) {
    switch (type) {
      case "dots":
        return '<rect width="160" height="160" rx="18" fill="#FFC107"/>' + dots(30, 30, 5, 5, 25, 7.5, "#083091");
      case "bars":
        return '<rect width="160" height="160" rx="18" fill="#F0B400"/>' +
          [0, 1, 2, 3].map(function (i) {
            return '<rect x="24" y="' + (26 + i * 30) + '" width="112" height="14" rx="7" fill="#083091"/>';
          }).join("");
      case "studs":
        return '<rect width="160" height="160" rx="18" fill="#E4E8EE"/>' + dots(32, 32, 4, 4, 32, 8, "#8A929C") +
          dots(32, 32, 4, 4, 32, 3, "#F7F8FA");
      case "strip":
        return '<rect width="160" height="160" rx="18" fill="#ECEFF3"/>' +
          '<rect x="18" y="58" width="124" height="44" rx="10" fill="#FFC107"/>' + dots(32, 70, 6, 1, 18, 6, "#083091");
      case "band":
        return '<rect width="160" height="160" rx="18" fill="#ECEFF3"/>' +
          '<rect x="28" y="28" width="28" height="104" rx="8" fill="#FFC107"/>' +
          '<rect x="66" y="28" width="28" height="104" rx="8" fill="#083091"/>' +
          '<rect x="104" y="28" width="28" height="104" rx="8" fill="#4A5560"/>';
      case "braille":
        return '<rect width="160" height="160" rx="18" fill="#083091"/>' +
          '<rect x="28" y="36" width="104" height="88" rx="8" fill="#F4F6F8"/>' +
          '<rect x="40" y="50" width="62" height="8" rx="4" fill="#083091"/>' +
          dots(46, 74, 2, 3, 14, 3.2, "#083091");
      case "floor":
        return '<rect width="160" height="160" rx="18" fill="#083091"/>' +
          '<rect x="36" y="28" width="88" height="104" rx="8" fill="#F4F6F8"/>' +
          '<text x="80" y="92" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="48" font-weight="700" fill="#083091">2</text>';
      case "room":
        return '<rect width="160" height="160" rx="18" fill="#083091"/>' +
          '<rect x="22" y="48" width="116" height="64" rx="8" fill="#F4F6F8"/>' +
          '<rect x="36" y="68" width="78" height="8" rx="4" fill="#083091"/>' +
          '<rect x="36" y="84" width="46" height="6" rx="3" fill="#8AA0C8"/>';
      case "wc":
        return '<rect width="160" height="160" rx="18" fill="#083091"/>' +
          '<circle cx="80" cy="78" r="36" fill="#F4F6F8"/>' +
          '<circle cx="80" cy="62" r="8" fill="#083091"/>' +
          '<path d="M68 78h24l-6 28h-12z" fill="#083091"/>';
      case "map":
        return '<rect width="160" height="160" rx="18" fill="#E8EEF8"/>' +
          '<rect x="24" y="24" width="112" height="112" rx="8" fill="#fff" stroke="#083091" stroke-width="3"/>' +
          '<path d="M40 108 V48 H96 V78 H70 V108 Z" fill="none" stroke="#083091" stroke-width="6"/>' +
          '<circle cx="108" cy="52" r="8" fill="#FFC107" stroke="#083091" stroke-width="3"/>';
      case "grab":
        return '<rect width="160" height="160" rx="18" fill="#E4E8EE"/>' +
          '<path d="M40 46 H108 a20 20 0 0 1 20 20 V118" fill="none" stroke="#9AA3AD" stroke-width="14" stroke-linecap="round"/>' +
          '<path d="M40 46 H108 a20 20 0 0 1 20 20 V118" fill="none" stroke="#F7F8FA" stroke-width="4" stroke-linecap="round"/>';
      case "handle":
        return '<rect width="160" height="160" rx="18" fill="#E4E8EE"/>' +
          '<path d="M36 80 H124" stroke="#9AA3AD" stroke-width="16" stroke-linecap="round"/>' +
          '<circle cx="36" cy="80" r="8" fill="#083091"/><circle cx="124" cy="80" r="8" fill="#083091"/>';
      case "seat":
        return '<rect width="160" height="160" rx="18" fill="#E4E8EE"/>' +
          '<rect x="28" y="34" width="16" height="96" rx="6" fill="#9AA3AD"/>' +
          '<rect x="36" y="70" width="86" height="18" rx="6" fill="#083091"/>' +
          '<rect x="108" y="70" width="14" height="48" rx="6" fill="#9AA3AD"/>';
      case "bath":
        return '<rect width="160" height="160" rx="18" fill="#E4E8EE"/>' +
          '<rect x="34" y="40" width="92" height="18" rx="6" fill="#9AA3AD"/>' +
          '<circle cx="52" cy="96" r="16" fill="none" stroke="#083091" stroke-width="8"/>' +
          '<rect x="86" y="78" width="36" height="36" rx="8" fill="#083091"/>';
      case "alarm":
        return '<rect width="160" height="160" rx="18" fill="#083091"/>' +
          '<rect x="58" y="28" width="44" height="28" rx="8" fill="#FFC107"/>' +
          '<path d="M80 56 v62" stroke="#F4F6F8" stroke-width="4"/>' +
          '<circle cx="80" cy="126" r="8" fill="#FFC107"/>';
      case "ramp":
        return '<rect width="160" height="160" rx="18" fill="#E4E8EE"/>' +
          '<path d="M28 120 L132 48 V120 Z" fill="#083091"/>' +
          '<path d="M40 112 l78-54" stroke="#FFC107" stroke-width="6"/>';
      case "alu":
        return '<rect width="160" height="160" rx="18" fill="#E4E8EE"/>' +
          '<path d="M24 118 H136 L136 86 L24 118 Z" fill="#9AA3AD"/>' +
          '<path d="M36 112 l88-22 M36 104 l88-22" stroke="#F4F6F8" stroke-width="3"/>';
      case "threshold":
        return '<rect width="160" height="160" rx="18" fill="#E4E8EE"/>' +
          '<rect x="24" y="78" width="112" height="36" fill="#083091"/>' +
          '<path d="M24 114 h112 l-18 16 H42 Z" fill="#FFC107"/>';
      case "platform":
        return '<rect width="160" height="160" rx="18" fill="#E4E8EE"/>' +
          '<rect x="28" y="78" width="104" height="16" rx="3" fill="#083091"/>' +
          '<path d="M36 78 V46 H124 V78" fill="none" stroke="#9AA3AD" stroke-width="6"/>' +
          '<path d="M40 94 v24 M80 94 v24 M120 94 v24" stroke="#9AA3AD" stroke-width="6"/>';
      case "level":
        return '<rect width="160" height="160" rx="18" fill="#E4E8EE"/>' +
          '<path d="M24 124 h40 v-28 h36 v-28 h36 v56 Z" fill="#083091"/>' +
          '<path d="M28 120 L132 52" stroke="#FFC107" stroke-width="8" stroke-linecap="round"/>';
      case "parking":
        return '<rect width="160" height="160" rx="18" fill="#083091"/>' +
          '<rect x="34" y="28" width="92" height="104" rx="8" fill="#0B4CC0"/>' +
          '<text x="80" y="100" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="64" font-weight="700" fill="#fff">P</text>';
      case "direction":
        return '<rect width="160" height="160" rx="18" fill="#083091"/>' +
          '<rect x="22" y="58" width="116" height="44" rx="22" fill="#F4F6F8"/>' +
          '<path d="M42 80 H104" stroke="#083091" stroke-width="6" stroke-linecap="round"/>' +
          '<path d="M96 66 l22 14 -22 14" fill="#FFC107"/>';
      case "nosing":
        return '<rect width="160" height="160" rx="18" fill="#E4E8EE"/>' +
          '<path d="M30 48 H130 V78 H58 V120 H30 Z" fill="#083091"/>' +
          '<path d="M30 48 H130" stroke="#FFC107" stroke-width="10" stroke-linecap="round"/>';
      case "signal":
        return '<rect width="160" height="160" rx="18" fill="#083091"/>' +
          '<circle cx="62" cy="80" r="22" fill="#FFC107"/>' +
          '<circle cx="108" cy="80" r="22" fill="#F4F6F8"/>' +
          '<path d="M100 80 h16 M108 72 v16" stroke="#083091" stroke-width="4"/>';
      case "loop":
        return '<rect width="160" height="160" rx="18" fill="#083091"/>' +
          '<circle cx="80" cy="80" r="36" fill="none" stroke="#FFC107" stroke-width="8"/>' +
          '<circle cx="80" cy="80" r="16" fill="none" stroke="#F4F6F8" stroke-width="6"/>' +
          '<path d="M80 28 v16 M80 116 v16 M28 80 h16 M116 80 h16" stroke="#FFC107" stroke-width="6"/>';
      default:
        return '<rect width="160" height="160" rx="18" fill="#E4E8EE"/>';
    }
  }

  function photoHTML(product, alt) {
    return '<img class="photo" src="assets/products/' + product.id + '.jpg" alt="' + esc(alt || "") + '" width="1200" height="1200"' + (alt ? ' fetchpriority="high"' : ' loading="lazy"') + ">";
  }

  var photoData = {};
  var photoTint = {
    galben: [[168, 112, 0], [255, 204, 24]],
    gri: [[68, 70, 72], [154, 156, 158]],
    negru: [[8, 8, 10], [42, 44, 46]],
    alb: [[206, 204, 198], [250, 249, 246]],
    albastru: [[12, 42, 92], [58, 112, 176]],
    inox: [[112, 116, 122], [210, 214, 218]],
    aluminiu: [[128, 128, 122], [214, 212, 204]]
  };
  var swatchHex = {
    galben: "#E2B100",
    gri: "#8B8E92",
    negru: "#1A1C1F",
    alb: "#F3F1EC",
    albastru: "#1A4478",
    inox: "#C0C4C8",
    aluminiu: "#C4C2B8"
  };

  function swatchHTML(color) {
    return '<i class="swatch" style="background:' + (swatchHex[color] || "#C8C8C8") + '" aria-hidden="true"></i>';
  }

  function sampleBg(imageData) {
    var w = imageData.width;
    var h = imageData.height;
    var s = imageData.data;
    var r = 0;
    var g = 0;
    var b = 0;
    var n = 0;
    var span = Math.min(32, (w / 8) | 0);
    var y;
    var x;
    for (y = 2; y < span; y += 4) {
      for (x = 2; x < span; x += 4) {
        var corners = [y * w + x, y * w + (w - 1 - x), (h - 1 - y) * w + x, (h - 1 - y) * w + (w - 1 - x)];
        var k;
        for (k = 0; k < corners.length; k++) {
          var i = corners[k] * 4;
          r += s[i];
          g += s[i + 1];
          b += s[i + 2];
          n++;
        }
      }
    }
    return [r / n, g / n, b / n];
  }

  function backdropMask(imageData) {
    var w = imageData.width;
    var h = imageData.height;
    var s = imageData.data;
    var bg = sampleBg(imageData);
    var mask = new Uint8Array(w * h);
    var stack = new Int32Array(w * h);
    var sp = 0;
    function consider(x, y) {
      var p = y * w + x;
      if (mask[p]) return;
      var i = p * 4;
      var r = s[i];
      var g = s[i + 1];
      var b = s[i + 2];
      var max = r > g ? (r > b ? r : b) : (g > b ? g : b);
      var min = r < g ? (r < b ? r : b) : (g < b ? g : b);
      var sat = max === 0 ? 0 : (max - min) / max;
      if (sat > 0.16) return;
      var dr = r - bg[0];
      var dg = g - bg[1];
      var db = b - bg[2];
      if (Math.sqrt(dr * dr + dg * dg + db * db) > 30) return;
      mask[p] = 1;
      stack[sp++] = p;
    }
    var x;
    var y;
    for (x = 0; x < w; x++) { consider(x, 0); consider(x, h - 1); }
    for (y = 0; y < h; y++) { consider(0, y); consider(w - 1, y); }
    while (sp) {
      var p = stack[--sp];
      var px = p % w;
      var py = (p / w) | 0;
      if (px > 0) consider(px - 1, py);
      if (px + 1 < w) consider(px + 1, py);
      if (py > 0) consider(px, py - 1);
      if (py + 1 < h) consider(px, py + 1);
    }
    return mask;
  }

  function photoFamily(imageData, mask) {
    var s = imageData.data;
    var n = 0;
    var satSum = 0;
    var lumSum = 0;
    var hx = 0;
    var hy = 0;
    var p;
    for (p = 0; p < mask.length; p++) {
      if (mask[p]) continue;
      var i = p * 4;
      var r = s[i];
      var g = s[i + 1];
      var b = s[i + 2];
      var max = r > g ? (r > b ? r : b) : (g > b ? g : b);
      var min = r < g ? (r < b ? r : b) : (g < b ? g : b);
      var sat = max === 0 ? 0 : (max - min) / max;
      var lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      satSum += sat;
      lumSum += lum;
      n++;
      if (sat > 0.15 && max !== min) {
        var hue = 0;
        var d = max - min;
        if (max === r) hue = ((g - b) / d) % 6;
        else if (max === g) hue = (b - r) / d + 2;
        else hue = (r - g) / d + 4;
        hue *= 60;
        if (hue < 0) hue += 360;
        var rad = hue * Math.PI / 180;
        hx += Math.cos(rad) * sat;
        hy += Math.sin(rad) * sat;
      }
    }
    if (!n) return "";
    var satAvg = satSum / n;
    var lumAvg = lumSum / n;
    var hueAvg = (Math.atan2(hy, hx) * 180 / Math.PI + 360) % 360;
    if (satAvg > 0.22) {
      if (hueAvg >= 28 && hueAvg <= 80) return "galben";
      if (hueAvg >= 185 && hueAvg <= 265) return "albastru";
      return "";
    }
    if (lumAvg > 0.8) return "alb";
    if (lumAvg < 0.22) return "negru";
    return "metal";
  }

  function keepsPhoto(color, family) {
    if (!color) return true;
    if (color === family) return true;
    return family === "metal" && (color === "inox" || color === "aluminiu");
  }

  function loadPhoto(src, done) {
    if (photoData[src]) { done(photoData[src]); return; }
    var img = new Image();
    img.onload = function () {
      var scratch = document.createElement("canvas");
      scratch.width = img.naturalWidth;
      scratch.height = img.naturalHeight;
      var ctx = scratch.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(img, 0, 0);
      var pixels = ctx.getImageData(0, 0, scratch.width, scratch.height);
      var mask = backdropMask(pixels);
      photoData[src] = { pixels: pixels, mask: mask, family: photoFamily(pixels, mask), bg: sampleBg(pixels) };
      done(photoData[src]);
    };
    img.src = src;
  }

  function paintTint(canvas, photo, color) {
    var ctx = canvas.getContext("2d");
    var imageData = photo.pixels;
    var tint = photoTint[color];
    canvas.width = imageData.width;
    canvas.height = imageData.height;
    if (!tint || keepsPhoto(color, photo.family)) {
      ctx.putImageData(imageData, 0, 0);
      return;
    }
    var src = imageData.data;
    var bg = photo.bg;
    var out = ctx.createImageData(imageData.width, imageData.height);
    var px = out.data;
    var sh = tint[0];
    var hi = tint[1];
    var i;
    for (i = 0; i < src.length; i += 4) {
      var r = src[i];
      var g = src[i + 1];
      var b = src[i + 2];
      var max = r > g ? (r > b ? r : b) : (g > b ? g : b);
      var min = r < g ? (r < b ? r : b) : (g < b ? g : b);
      var sat = max === 0 ? 0 : (max - min) / max;
      var dr = r - bg[0];
      var dg = g - bg[1];
      var db = b - bg[2];
      var dist = Math.sqrt(dr * dr + dg * dg + db * db);
      var lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      if (sat < 0.22 && dist < 52) {
        px[i] = r;
        px[i + 1] = g;
        px[i + 2] = b;
      } else {
        var shade = (lum - 0.15) / 0.75;
        if (shade < 0) shade = 0;
        if (shade > 1) shade = 1;
        px[i] = sh[0] + (hi[0] - sh[0]) * shade;
        px[i + 1] = sh[1] + (hi[1] - sh[1]) * shade;
        px[i + 2] = sh[2] + (hi[2] - sh[2]) * shade;
      }
      px[i + 3] = src[i + 3];
    }
    ctx.putImageData(out, 0, 0);
  }

  function photoCanTint(product) {
    if (!product || product.cat !== "marcaje" || !product.colors) return false;
    return product.colors.indexOf("galben") !== -1 && product.colors.indexOf("gri") !== -1 && product.colors.indexOf("negru") !== -1;
  }

  function tintedPhotoHTML(product, color) {
    var base = (product.colors && product.colors[0]) || "";
    return '<canvas class="photo" role="img" data-tint="' + esc(product.id) + '" data-color="' + esc(color || base) + '" data-base="' + esc(base) + '"></canvas>';
  }

  function shotHTML(product, color, alt) {
    if (!photoCanTint(product)) return photoHTML(product, alt || "");
    return tintedPhotoHTML(product, color || (product.colors && product.colors[0]));
  }

  function paintTints(scope) {
    (scope || document).querySelectorAll("canvas[data-tint]").forEach(function (canvas) {
      var id = canvas.getAttribute("data-tint");
      var color = canvas.getAttribute("data-color") || "";
      var base = canvas.getAttribute("data-base") || "";
      loadPhoto("assets/products/" + id + ".jpg", function (photo) {
        if (!canvas.isConnected) return;
        paintTint(canvas, photo, color || base);
      });
    });
  }

  function cardHTML(product) {
    var d = loc(product);
    var href = "produs.html?p=" + encodeURIComponent(product.id);
    var chips = product.materials.slice(0, 2).map(function (id) {
      return "<li>" + esc(matLabel(id)) + "</li>";
    }).join("");
    chips += "<li>" + esc(useText(product)) + "</li>";
    if (product.custom) chips += "<li>" + esc(dict().custom) + "</li>";
    var dots = photoCanTint(product) ? product.colors.map(function (color, index) {
      var on = index === 0;
      return '<button type="button" class="swatch-btn' + (on ? " is-on" : "") + '" data-card-color="' + esc(color) + '" aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + esc(colorLabel(color)) + '">' + swatchHTML(color) + "</button>";
    }).join("") : "";
    return '<article class="pcard">' +
      '<div class="pcard-viz">' + shotHTML(product, product.colors[0], "") + "</div>" +
      '<p class="code">' + esc(product.code) + "</p>" +
      (dots ? '<div class="swatches">' + dots + "</div>" : "") +
      '<h2><a href="' + href + '">' + esc(d.name) + "</a></h2>" +
      '<p class="sum">' + esc(d.summary) + "</p>" +
      '<ul class="chips">' + chips + "</ul>" +
      '<div class="pcard-foot"><span class="onreq">' + esc(dict().on_request) + "</span>" +
      '<button type="button" class="btn btn-amber" data-add="' + esc(product.id) + '">' + esc(dict().add) + "</button></div></article>";
  }

  function page() { return document.body.getAttribute("data-page") || ""; }

  function navLink(href, key, id) {
    var current = page() === id ? ' aria-current="page"' : "";
    return '<a href="' + href + '"' + current + ">" + esc(dict()[key]) + "</a>";
  }

  window.mountHeader = function () {
    var slot = document.getElementById("site-header");
    if (!slot) return;
    var d = dict();
    var c = cfg();
    var cats = CATS.map(function (cat) {
      var name = catName(cat.id);
      return '<a href="catalog.html?cat=' + cat.id + '">' + esc(name) + "</a>";
    }).join("");
    var subs = CATS.map(function (cat) {
      var name = catName(cat.id);
      return '<a class="sub" href="catalog.html?cat=' + cat.id + '">' + esc(name) + "</a>";
    }).join("");
    var phone = c.phoneTel && c.phonePretty
      ? '<a class="phone-link" href="tel:' + esc(c.phoneTel) + '">' + esc(c.phonePretty) + "</a>"
      : "";
    var lang = getLang();
    slot.innerHTML =
      '<div class="sticky-head">' +
      '<p class="print-brand">' + esc(d.print_brand) + "</p>" +
      '<div class="util"><div class="util-in"><p>' + esc(d.util) + "</p>" +
      '<div class="lang" role="group" aria-label="' + esc(d.lang) + '">' +
      '<button type="button" data-set-lang="ro" aria-pressed="' + (lang === "ro") + '">RO</button>' +
      '<button type="button" data-set-lang="ru" aria-pressed="' + (lang === "ru") + '">RU</button>' +
      '<button type="button" data-set-lang="en" aria-pressed="' + (lang === "en") + '">EN</button>' +
      "</div></div></div>" +
      '<div class="head"><div class="head-in">' +
      '<a class="logo" href="index.html">' + markSVG(false) +
      "<span><strong>" + esc(c.brand || "AX ACCES") + "</strong><small>" + esc(cityText()) + "</small></span></a>" +
      '<nav class="desk-nav" aria-label="' + esc(d.nav_main) + '">' +
      navLink("index.html", "nav_home", "home") +
      '<div class="drop"><a href="catalog.html"' + (page() === "catalog" || page() === "product" ? ' aria-current="page"' : "") + ">" + esc(d.nav_products) + "</a>" +
      '<div class="drop-panel"><div class="drop-inner"><a href="catalog.html">' + esc(d.products_all) + "</a>" + cats + "</div></div></div>" +
      navLink("despre.html", "nav_about", "about") +
      navLink("proiecte.html", "nav_projects", "projects") +
      navLink("resurse.html", "nav_resources", "resources") +
      navLink("contact.html", "nav_contact", "contact") +
      "</nav>" +
      '<div class="head-tools">' + phone +
      '<a class="quote-link" href="oferta.html">' + esc(d.quote) + ' <span class="badge" data-cart-count>0</span></a>' +
      '<button class="burger" type="button" aria-expanded="false" aria-controls="menu-mobil" aria-label="' + esc(d.open_menu) + '"><span></span><span></span></button>' +
      "</div></div></div>" +
      '<div class="nav-panel" id="menu-mobil" hidden><nav aria-label="' + esc(d.nav_mobile) + '">' +
      navLink("index.html", "nav_home", "home") +
      navLink("catalog.html", "nav_products", "catalog") + subs +
      navLink("despre.html", "nav_about", "about") +
      navLink("proiecte.html", "nav_projects", "projects") +
      navLink("resurse.html", "nav_resources", "resources") +
      navLink("oferta.html", "quote", "quote") +
      navLink("contact.html", "nav_contact", "contact") +
      "</nav></div></div>";
    updateBadge();
  };

  window.mountFooter = function () {
    var slot = document.getElementById("site-footer");
    if (!slot) return;
    var d = dict();
    var c = cfg();
    var cats = CATS.map(function (cat) {
      var name = catName(cat.id);
      return '<li><a href="catalog.html?cat=' + cat.id + '">' + esc(name) + "</a></li>";
    }).join("");
    var phone = c.phoneTel && c.phonePretty
      ? "<li>" + esc(d.phone) + ': <a href="tel:' + esc(c.phoneTel) + '">' + esc(c.phonePretty) + "</a></li>"
      : "";
    var wa = c.whatsapp
      ? '<li><a href="https://wa.me/' + esc(c.whatsapp) + '" rel="noopener noreferrer">' + esc(d.wa) + "</a></li>"
      : "";
    slot.innerHTML =
      '<footer class="site-footer"><div class="wrap foot-grid">' +
      '<div><div class="foot-brand">' + markSVG(true) + "<strong>" + esc(c.brand || "AX ACCES") + "</strong></div>" +
      "<p>" + esc(d.footer_note) + "</p><p>" + esc(c.legal || "") + (c.legal ? " · " : "") + esc(cityText()) + "</p></div>" +
      "<div><h2>" + esc(d.col_catalog) + "</h2><ul>" + cats + "</ul></div>" +
      "<div><h2>" + esc(d.col_company) + "</h2><ul>" +
      '<li><a href="despre.html">' + esc(d.nav_about) + "</a></li>" +
      '<li><a href="proiecte.html">' + esc(d.nav_projects) + "</a></li>" +
      '<li><a href="resurse.html">' + esc(d.nav_resources) + "</a></li>" +
      '<li><a href="oferta.html">' + esc(d.quote) + "</a></li>" +
      '<li><a href="contact.html">' + esc(d.nav_contact) + "</a></li>" +
      '<li><a href="confidentialitate.html">' + esc(d.privacy) + "</a></li>" +
      '<li><a href="termeni.html">' + esc(d.terms) + "</a></li></ul></div>" +
      "<div><h2>" + esc(d.col_contact) + "</h2><ul>" +
      "<li>" + esc(d.email) + ': <a href="mailto:' + esc(c.email || "") + '">' + esc(c.email || "") + "</a></li>" +
      phone + wa +
      "<li>" + esc(d.hours) + ": " + esc(hoursText()) + "</li></ul></div></div>" +
      '<div class="wrap legal">' + new Date().getFullYear() + " · " + esc(c.brand || "AX ACCES") + " · " + esc(d.rights) +
      ' · <a href="confidentialitate.html">' + esc(d.privacy) + "</a> · <a href=\"termeni.html\">" + esc(d.terms) + "</a></div></footer>" +
      '<div id="toast" class="toast" role="status"></div>';
  };

  function applyI18n() {
    var lang = getLang();
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-ro]").forEach(function (el) {
      var val = el.getAttribute("data-" + lang);
      if (val == null) val = el.getAttribute("data-ro");
      if (val == null) return;
      el.textContent = val;
    });
    document.querySelectorAll("[data-ro-placeholder]").forEach(function (el) {
      el.placeholder = el.getAttribute("data-" + lang + "-placeholder") || el.getAttribute("data-ro-placeholder") || "";
    });
    var title = document.body.getAttribute("data-title-" + lang) || document.body.getAttribute("data-title-ro");
    if (title) document.title = title;
    document.querySelectorAll("[data-alt-ro]").forEach(function (el) {
      el.alt = el.getAttribute("data-alt-" + lang) || el.getAttribute("data-alt-ro") || "";
    });
  }

  function resultLabel(n) {
    var d = dict();
    if (getLang() === "ru") return n + " " + countWord(n, "изделие", "изделия", "изделий");
    if (n === 1) return d.one;
    return n + " " + d.many;
  }

  function initFeatured() {
    var root = document.getElementById("featured");
    if (!root) return;
    root.innerHTML = PRODUCTS.filter(function (p) { return p.featured; }).map(cardHTML).join("");
    paintTints(root);
  }

  function readCatalogForm() {
    var form = document.getElementById("filters");
    var data = new FormData(form);
    return {
      q: String(data.get("q") || ""),
      cat: String(data.get("cat") || ""),
      mat: data.getAll("mat"),
      use: data.getAll("use"),
      sort: (document.getElementById("sort") || {}).value || "name"
    };
  }

  function writeCatalogUrl(state) {
    var params = new URLSearchParams();
    if (state.q.trim()) params.set("q", state.q.trim());
    if (state.cat) params.set("cat", state.cat);
    state.mat.forEach(function (id) { params.append("mat", id); });
    state.use.forEach(function (id) { params.append("use", id); });
    if (state.sort && state.sort !== "name") params.set("sort", state.sort);
    var qs = params.toString();
    history.replaceState(null, "", qs ? "catalog.html?" + qs : "catalog.html");
  }

  function matchProduct(product, state) {
    if (state.cat && product.cat !== state.cat) return false;
    if (state.mat.length && !state.mat.some(function (id) { return product.materials.indexOf(id) !== -1; })) return false;
    if (state.use.length && !state.use.some(function (id) { return product.uses.indexOf(id) !== -1; })) return false;
    var q = state.q.trim().toLowerCase();
    if (!q) return true;
    var ruCopy = product.ru || { name: "", summary: "" };
    var blob = [product.code, product.ro.name, product.ro.summary, product.en.name, product.en.summary, ruCopy.name, ruCopy.summary, product.materials.join(" "), product.uses.join(" ")].join(" ").toLowerCase();
    return blob.indexOf(q) !== -1;
  }

  function renderGrid() {
    var grid = document.getElementById("grid");
    var count = document.getElementById("result-count");
    if (!grid) return;
    var state = readCatalogForm();
    var lang = getLang();
    var list = PRODUCTS.filter(function (p) { return matchProduct(p, state); });
    list.sort(function (a, b) {
      if (state.sort === "code") return a.code.localeCompare(b.code);
      return loc(a).name.localeCompare(loc(b).name, lang);
    });
    if (count) count.textContent = resultLabel(list.length);
    if (!list.length) {
      grid.innerHTML = '<div class="empty"><p>' + esc(dict().empty) + '</p><button type="button" class="btn btn-line" data-clear>' + esc(dict().clear) + "</button></div>";
      return;
    }
    grid.innerHTML = list.map(cardHTML).join("");
    paintTints(grid);
  }

  function initCatalog() {
    var root = document.getElementById("catalog");
    if (!root) return;
    var d = dict();
    var params = new URLSearchParams(location.search);
    var mats = Object.keys(d.materials).map(function (id) {
      var checked = params.getAll("mat").indexOf(id) !== -1 ? " checked" : "";
      return '<label><input type="checkbox" name="mat" value="' + id + '"' + checked + "> " + esc(d.materials[id]) + "</label>";
    }).join("");
    var uses = Object.keys(d.uses).map(function (id) {
      var checked = params.getAll("use").indexOf(id) !== -1 ? " checked" : "";
      return '<label><input type="checkbox" name="use" value="' + id + '"' + checked + "> " + esc(d.uses[id]) + "</label>";
    }).join("");
    var selectedCat = params.get("cat") || "";
    var cats = '<label><input type="radio" name="cat" value=""' + (selectedCat ? "" : " checked") + "> " + esc(d.all) + "</label>" +
      CATS.map(function (cat) {
        var name = catName(cat.id);
        var n = PRODUCTS.filter(function (p) { return p.cat === cat.id; }).length;
        return '<label><input type="radio" name="cat" value="' + cat.id + '"' + (selectedCat === cat.id ? " checked" : "") + "> " + esc(name) + " (" + n + ")</label>";
      }).join("");
    root.innerHTML =
      '<form id="filters" class="filters">' +
      '<h2>' + esc(d.filters) + "</h2>" +
      '<label class="field"><span>' + esc(d.search) + '</span><input type="search" name="q" value="' + esc(params.get("q") || "") + '" placeholder="' + esc(d.search_ph) + '"></label>' +
      "<fieldset><legend>" + esc(d.category) + "</legend>" + cats + "</fieldset>" +
      "<fieldset><legend>" + esc(d.material) + "</legend>" + mats + "</fieldset>" +
      "<fieldset><legend>" + esc(d.use) + "</legend>" + uses + "</fieldset>" +
      '<button type="button" class="btn btn-line btn-small" data-clear>' + esc(d.clear) + "</button></form>" +
      '<div><div class="catalog-bar"><p id="result-count"></p>' +
      '<label class="sort"><span>' + esc(d.sort) + '</span><select id="sort">' +
      '<option value="name"' + ((params.get("sort") || "name") === "name" ? " selected" : "") + ">" + esc(d.sort_name) + "</option>" +
      '<option value="code"' + (params.get("sort") === "code" ? " selected" : "") + ">" + esc(d.sort_code) + "</option></select></label>" +
      '<button type="button" class="btn btn-line btn-small filter-toggle" aria-expanded="false">' + esc(d.show_filters) + "</button></div>" +
      '<div id="grid" class="grid"></div></div>';
    root.className = "catalog-layout";
    var form = document.getElementById("filters");
    form.addEventListener("input", function () { writeCatalogUrl(readCatalogForm()); renderGrid(); });
    form.addEventListener("change", function () { writeCatalogUrl(readCatalogForm()); renderGrid(); });
    document.getElementById("sort").addEventListener("change", function () { writeCatalogUrl(readCatalogForm()); renderGrid(); });
    renderGrid();
  }

  function initProduct() {
    var root = document.getElementById("product");
    if (!root) return;
    var d = dict();
    var id = new URLSearchParams(location.search).get("p");
    var product = productById(id);
    if (!product) {
      root.innerHTML = '<div class="empty"><h1>' + esc(d.no_product) + '</h1><p><a href="catalog.html">' + esc(d.back_catalog) + "</a></p></div>";
      return;
    }
    var copy = loc(product);
    var cat = catName(product.cat);
    document.title = copy.name + " · " + (cfg().brand || "AX ACCES");
    var rows = copy.specs.map(function (row) {
      return "<tr><th scope=\"row\">" + esc(row[0]) + "</th><td>" + esc(row[1]) + "</td></tr>";
    }).join("");
    var colors = photoCanTint(product) ? product.colors.map(function (color, index) {
      return '<label class="choice"><input type="radio" name="color" value="' + esc(color) + '"' + (index === 0 ? " checked" : "") + ">" + swatchHTML(color) + "<span>" + esc(colorLabel(color)) + "</span></label>";
    }).join("") : "";
    var related = PRODUCTS.filter(function (item) { return item.cat === product.cat && item.id !== product.id; }).slice(0, 3);
    var tactile = product.visual === "dots" ? d.tactile_warn : (product.visual === "bars" ? d.tactile_guide : "");
    document.querySelectorAll('meta[property="og:title"]').forEach(function (el) { el.setAttribute("content", copy.name + " · " + (cfg().brand || "AX ACCES")); });
    document.querySelectorAll('meta[name="description"], meta[property="og:description"]').forEach(function (el) { el.setAttribute("content", copy.summary); });
    root.innerHTML =
      '<p class="crumb"><a href="index.html">' + esc(d.nav_home) + '</a> / <a href="catalog.html">' + esc(d.nav_products) + '</a> / <a href="catalog.html?cat=' + product.cat + '">' + esc(cat) + "</a> / <span>" + esc(copy.name) + "</span></p>" +
      '<div class="product-layout"><div class="product-viz">' + shotHTML(product, product.colors[0], copy.name) + "</div><div>" +
      '<p class="code">' + esc(product.code) + "</p><h1>" + esc(copy.name) + "</h1><p class=\"lede\">" + esc(copy.summary) + "</p>" +
      (tactile ? '<p class="note-line">' + esc(tactile) + "</p>" : "") +
      '<ul class="chips"><li>' + esc(useText(product)) + "</li>" + (product.custom ? "<li>" + esc(d.custom) + "</li>" : "") + "<li>" + esc(unitLabel(product.unit)) + "</li></ul>" +
      "<h2>" + esc(d.specs) + '</h2><table class="spec">' + rows + "</table>" +
      '<p class="note-line">' + esc(d.compliance) + "</p>" +
      '<form class="buy no-print" id="buy-form">' + (colors ? '<div class="field"><span>' + esc(d.color) + '</span><div class="choices">' + colors + "</div></div>" : "") +
      '<div class="field"><span>' + esc(d.quantity) + ' (' + esc(unitLabel(product.unit)) + ')</span><div class="stepper">' +
      '<button type="button" data-qty-step="-1" aria-label="' + esc(d.decrease) + '">−</button>' +
      '<input id="buy-qty" inputmode="numeric" value="1" aria-label="' + esc(d.quantity) + '">' +
      '<button type="button" data-qty-step="1" aria-label="' + esc(d.increase) + '">+</button></div></div>' +
      '<button type="submit" class="btn btn-amber">' + esc(d.add) + "</button>" +
      '<button type="button" class="btn btn-line" data-print>' + esc(d.sheet) + "</button>" +
      '<p class="note-line">' + esc(d.no_pay) + "</p></form></div></div>" +
      "<section class=\"section no-print\"><h2>" + esc(d.related) + '</h2><div class="grid">' + related.map(cardHTML).join("") + "</div></section>";
    var form = document.getElementById("buy-form");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var color = new FormData(form).get("color") || "";
      addToQuote(product.id, document.getElementById("buy-qty").value, String(color));
    });
    form.addEventListener("click", function (event) {
      var step = fromEvent(event, "[data-qty-step]");
      if (!step) return;
      var input = document.getElementById("buy-qty");
      input.value = String(clampQty(parseInt(input.value, 10) + parseInt(step.getAttribute("data-qty-step"), 10)));
    });
    function showColor(color) {
      var canvas = root.querySelector(".product-viz canvas[data-tint]");
      if (!canvas || !color) return;
      canvas.setAttribute("data-color", color);
      paintTints(root);
    }
    form.addEventListener("click", function (event) {
      var choice = fromEvent(event, ".choice");
      if (!choice) return;
      var input = choice.querySelector('input[name="color"]');
      if (!input) return;
      input.checked = true;
      showColor(input.value);
    });
    form.addEventListener("change", function (event) {
      if (!event.target || event.target.name !== "color") return;
      showColor(event.target.value);
    });
    paintTints(root);
  }

  function renderQuote() {
    var box = document.getElementById("quote-lines");
    if (!box) return;
    var d = dict();
    var cart = getCart();
    var count = document.getElementById("quote-count");
    var submit = document.querySelector("#quote-form button[type=submit]");
    if (count) count.textContent = cart.length + " · " + d.positions;
    if (submit) submit.disabled = cart.length === 0;
    if (!cart.length) {
      box.innerHTML = '<div class="empty"><p>' + esc(d.empty_quote) + '</p><a class="btn btn-navy" href="catalog.html">' + esc(d.browse) + "</a></div>";
      return;
    }
    box.innerHTML = cart.map(function (line) {
      var product = productById(line.id);
      if (!product) return "";
      var copy = loc(product);
      var options = '<option value="">' + esc(d.color_open) + "</option>" + product.colors.map(function (color) {
        return '<option value="' + esc(color) + '"' + (line.color === color ? " selected" : "") + ">" + esc(colorLabel(color)) + "</option>";
      }).join("");
      var colorField = photoCanTint(product)
        ? '<label class="field"><span>' + esc(d.color) + '</span><select data-color-key="' + esc(line.key) + '">' + options + "</select></label>"
        : "";
      return '<article class="qline"><div>' + shotHTML(product, line.color, "") + "</div><div>" +
        '<p class="code">' + esc(product.code) + "</p><h2><a href=\"produs.html?p=" + encodeURIComponent(product.id) + '">' + esc(copy.name) + "</a></h2>" +
        colorField +
        '<label class="field"><span>' + esc(d.note_ph) + '</span><input data-note="' + esc(line.key) + '" maxlength="240" value="' + esc(line.note || "") + '"></label></div>' +
        '<div class="qtools"><div class="stepper">' +
        '<button type="button" data-line-step="-1" data-key="' + esc(line.key) + '" aria-label="' + esc(d.decrease) + '">−</button>' +
        '<input data-line-qty="' + esc(line.key) + '" inputmode="numeric" value="' + clampQty(line.qty) + '" aria-label="' + esc(d.quantity) + '">' +
        '<button type="button" data-line-step="1" data-key="' + esc(line.key) + '" aria-label="' + esc(d.increase) + '">+</button></div>' +
        "<span>" + esc(unitLabel(product.unit)) + "</span>" +
        '<button type="button" class="linkish" data-remove="' + esc(line.key) + '">' + esc(d.remove) + "</button></div></article>";
    }).join("") + '<p class="note-line">' + esc(d.no_pay) + "</p>";
    paintTints(box);
  }

  function mutateCart(key, change) {
    var cart = getCart();
    var index = -1;
    for (var i = 0; i < cart.length; i++) if (cart[i].key === key) index = i;
    if (index < 0) return;
    if (change.remove) cart.splice(index, 1);
    else if (change.qty != null) cart[index].qty = clampQty(change.qty);
    else if (change.color != null) {
      var line = cart[index];
      var next = lineKey(line.id, change.color);
      var other = -1;
      for (var j = 0; j < cart.length; j++) if (cart[j].key === next) other = j;
      if (other >= 0 && other !== index) {
        cart[other].qty = clampQty(cart[other].qty + line.qty);
        if (line.note && !cart[other].note) cart[other].note = line.note;
        cart.splice(index, 1);
      } else {
        line.color = change.color;
        line.key = next;
      }
    }
    setCart(cart);
    renderQuote();
  }

  function chosenFiles(form) {
    var input = form.querySelector('input[type="file"][name="files"]');
    if (!input || !input.files) return [];
    return Array.prototype.slice.call(input.files);
  }

  function filesOk(files) {
    var ok = /\.(pdf|xls|xlsx|dwg|jpe?g|png|webp)$/i;
    if (files.length > 4) return false;
    for (var i = 0; i < files.length; i++) {
      if (files[i].size > 8 * 1024 * 1024 || !ok.test(files[i].name)) return false;
    }
    return true;
  }

  function quotePlain(data, files) {
    var d = dict();
    var lines = getCart().map(function (line, index) {
      var product = productById(line.id);
      if (!product) return "";
      var copy = loc(product);
      var note = line.note ? " · " + line.note : "";
      var tint = photoCanTint(product) ? " · " + colorLabel(line.color) : "";
      return (index + 1) + ". " + product.code + " · " + copy.name + tint + " · " + clampQty(line.qty) + " " + unitLabel(product.unit) + note;
    }).filter(Boolean);
    var names = d.projects || {};
    return [
      (cfg().brand || "AX ACCES") + " · " + d.mail_title,
      "",
      d.mail_name + ": " + data.name,
      d.mail_company + ": " + (data.company || "-"),
      d.mail_role + ": " + (data.role || "-"),
      d.phone + ": " + data.phone,
      "Email: " + data.email,
      d.mail_town + ": " + (data.city || "-"),
      d.mail_project + ": " + (names[data.project] || "-"),
      d.mail_message + ": " + (data.message || "-"),
      "",
      d.positions + ":",
      lines.join("\n") || "-",
      "",
      d.files + ": " + ((files && files.length) ? files.map(function (file) { return file.name; }).join(", ") : "-")
    ].join("\n");
  }

  function clearErrors(form) {
    form.querySelectorAll(".field").forEach(function (field) { field.classList.remove("invalid"); });
    form.querySelectorAll("[data-err]").forEach(function (slot) { slot.textContent = ""; });
    form.querySelectorAll("[aria-invalid]").forEach(function (input) { input.removeAttribute("aria-invalid"); });
  }

  function showErrors(form, errors) {
    var first = null;
    Object.keys(errors).forEach(function (key) {
      var field = form.querySelector('[data-field="' + key + '"]');
      if (!field) return;
      field.classList.add("invalid");
      var slot = field.querySelector("[data-err]");
      if (slot) slot.textContent = errors[key];
      var input = field.querySelector("input, select, textarea");
      if (input) {
        input.setAttribute("aria-invalid", "true");
        if (!first) first = input;
      }
    });
    if (first) first.focus();
  }

  function readForm(form) {
    var data = new FormData(form);
    return {
      name: String(data.get("name") || "").trim(),
      company: String(data.get("company") || "").trim(),
      role: String(data.get("role") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      email: String(data.get("email") || "").trim(),
      city: String(data.get("city") || "").trim(),
      project: String(data.get("project") || "").trim(),
      message: String(data.get("message") || "").trim(),
      website: String(data.get("website") || "").trim()
    };
  }

  function validate(form, mode) {
    var d = dict();
    var data = readForm(form);
    var errors = {};
    if (data.website) return { errors: { bot: "1" }, data: data };
    if (data.name.length < 2) errors.name = d.err_name;
    if (mode === "quote" && data.company.length < 2) errors.company = d.err_company;
    if (data.phone.length < 6) errors.phone = d.err_phone;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = d.err_email;
    if (mode === "quote" && !data.project) errors.project = d.err_project;
    if (!form.querySelector('input[name="consent"]').checked) errors.consent = d.need_consent;
    if (mode === "quote" && !getCart().length) errors.cart = d.need_items;
    var files = chosenFiles(form);
    if (files.length && !filesOk(files)) errors.files = d.err_files;
    return { errors: errors, data: data, files: files };
  }

  function setStatus(id, kind, message) {
    var el = document.getElementById(id);
    if (!el) return;
    el.className = "form-status " + (kind || "");
    el.textContent = message || "";
  }

  async function deliver(text, data, files) {
    var endpoint = String(cfg().formEndpoint || "").trim();
    var subject = (cfg().brand || "AX ACCES") + " · " + dict().mail_title;
    files = files || [];
    if (endpoint) {
      var body = new FormData();
      body.append("name", data.name);
      body.append("email", data.email);
      body.append("phone", data.phone);
      body.append("company", data.company || "");
      body.append("message", text);
      body.append("_subject", subject);
      files.forEach(function (file) { body.append("attachment", file, file.name); });
      var response = await fetch(endpoint, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: body
      });
      if (!response.ok) throw new Error("endpoint");
      return "endpoint";
    }
    if (text.length > 1800) return "toolong";
    window.location.href = "mailto:" + (cfg().email || "") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
    return files.length ? "mailto-files" : "mailto";
  }

  function initForms() {
    document.querySelectorAll("form[data-form]").forEach(function (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var mode = form.getAttribute("data-form");
        var statusId = form.getAttribute("data-status");
        clearErrors(form);
        var result = validate(form, mode);
        if (result.errors.bot) return;
        if (Object.keys(result.errors).length) {
          showErrors(form, result.errors);
          var extra = [result.errors.cart, result.errors.consent, result.errors.files].filter(Boolean).join(" ");
          if (extra) setStatus(statusId, "bad", extra);
          return;
        }
        var text = quotePlain(result.data, result.files);
        var button = form.querySelector("button[type=submit]");
        button.disabled = true;
        deliver(text, result.data, result.files).then(function (how) {
          var d = dict();
          if (how === "endpoint") setStatus(statusId, "ok", d.sent);
          else if (how === "mailto-files") setStatus(statusId, "ok", d.files_pending);
          else if (how === "mailto") setStatus(statusId, "ok", d.mail_opened);
          else setStatus(statusId, "bad", d.too_long);
        }).catch(function () {
          setStatus(statusId, "bad", dict().send_fail);
        }).then(function () {
          if (mode !== "quote" || getCart().length) button.disabled = false;
        });
        form._lastText = text;
      });
      var copy = form.querySelector("[data-copy]");
      if (copy) {
        copy.addEventListener("click", function () {
          var result = validate(form, form.getAttribute("data-form"));
          var text = form._lastText || quotePlain(result.data, result.files);
          navigator.clipboard.writeText(text).then(function () {
            setStatus(form.getAttribute("data-status"), "ok", dict().copied);
          }).catch(function () {
            setStatus(form.getAttribute("data-status"), "bad", dict().send_fail);
          });
        });
      }
    });
  }

  function initSheets() {
    var root = document.getElementById("sheet-list");
    if (!root) return;
    root.innerHTML = CATS.map(function (cat) {
      var name = catName(cat.id);
      var items = PRODUCTS.filter(function (p) { return p.cat === cat.id; }).map(function (p) {
        return '<a href="produs.html?p=' + encodeURIComponent(p.id) + '">' + esc(loc(p).name) + "<span>" + esc(p.code) + "</span></a>";
      }).join("");
      return '<section class="sheet-group"><h3>' + esc(name) + "</h3>" + items + "</section>";
    }).join("");
  }

  function closeMenu() {
    var burger = document.querySelector(".burger");
    var panel = document.getElementById("menu-mobil");
    if (!burger || !panel) return;
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", dict().open_menu);
    panel.hidden = true;
  }

  document.addEventListener("click", function (event) {
    var origin = event.target && event.target.closest ? event.target : (event.target.parentElement || null);
    if (!origin) return;
    var langBtn = origin.closest("[data-set-lang]");
    if (langBtn) {
      var next = langBtn.getAttribute("data-set-lang");
      if (next !== "en" && next !== "ru") next = "ro";
      try { localStorage.setItem(LANG_KEY, next); } catch (e) {}
      location.reload();
      return;
    }
    var add = fromEvent(event, "[data-add]");
    if (add) {
      event.preventDefault();
      var card = add.closest(".pcard");
      var picked = card && card.querySelector("[data-card-color][aria-pressed=true]");
      addToQuote(add.getAttribute("data-add"), 1, picked ? picked.getAttribute("data-card-color") : "");
      return;
    }
    var clear = fromEvent(event, "[data-clear]");
    if (clear) {
      var form = document.getElementById("filters");
      if (form) {
        var search = form.querySelector('input[name="q"]');
        if (search) search.value = "";
        form.querySelectorAll('input[type="checkbox"]').forEach(function (box) { box.checked = false; });
        var all = form.querySelector('input[name="cat"][value=""]');
        if (all) all.checked = true;
        writeCatalogUrl(readCatalogForm());
        renderGrid();
      }
      return;
    }
    var burger = fromEvent(event, ".burger");
    var panel = document.getElementById("menu-mobil");
    if (burger && panel) {
      var open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      burger.setAttribute("aria-label", !open ? dict().close_menu : dict().open_menu);
      panel.hidden = open;
      return;
    }
    var toggle = fromEvent(event, ".filter-toggle");
    if (toggle) {
      var filters = document.getElementById("filters");
      var shown = filters.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(shown));
      toggle.textContent = shown ? dict().hide_filters : dict().show_filters;
      return;
    }
    var dot = fromEvent(event, "[data-card-color]");
    if (dot) {
      event.preventDefault();
      var card = dot.closest(".pcard");
      var shot = card && card.querySelector("canvas[data-tint]");
      if (shot) {
        shot.setAttribute("data-color", dot.getAttribute("data-card-color"));
        card.querySelectorAll("[data-card-color]").forEach(function (btn) {
          var on = btn === dot;
          btn.classList.toggle("is-on", on);
          btn.setAttribute("aria-pressed", on ? "true" : "false");
        });
        paintTints(card);
      }
      return;
    }
    var printBtn = fromEvent(event, "[data-print]");
    if (printBtn) { window.print(); return; }
    var remove = fromEvent(event, "[data-remove]");
    if (remove) { mutateCart(remove.getAttribute("data-remove"), { remove: true }); return; }
    var step = fromEvent(event, "[data-line-step]");
    if (step) {
      var cart = getCart();
      var key = step.getAttribute("data-key");
      var line = null;
      for (var i = 0; i < cart.length; i++) if (cart[i].key === key) line = cart[i];
      if (line) mutateCart(key, { qty: clampQty(line.qty + parseInt(step.getAttribute("data-line-step"), 10)) });
      return;
    }
    if (panel && !panel.hidden && !panel.contains(event.target)) closeMenu();
  });

  document.addEventListener("change", function (event) {
    var color = fromEvent(event, "[data-color-key]");
    if (color) { mutateCart(color.getAttribute("data-color-key"), { color: color.value }); return; }
    var qty = fromEvent(event, "[data-line-qty]");
    if (qty) mutateCart(qty.getAttribute("data-line-qty"), { qty: qty.value });
  });

  document.addEventListener("input", function (event) {
    var note = fromEvent(event, "[data-note]");
    if (!note) return;
    var cart = getCart();
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].key === note.getAttribute("data-note")) cart[i].note = note.value.slice(0, 240);
    }
    setCart(cart);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  window.boot = function () {
    applyI18n();
    updateBadge();
    initFeatured();
    initCatalog();
    initProduct();
    renderQuote();
    initSheets();
    initForms();
    var channels = document.getElementById("contact-channels");
    if (channels) {
      var c = cfg();
      var html = "";
      if (c.phoneTel && c.phonePretty) html += '<a href="tel:' + esc(c.phoneTel) + '">' + esc(c.phonePretty) + "</a><br>";
      if (c.whatsapp) html += '<a href="https://wa.me/' + esc(String(c.whatsapp).replace(/\D/g, "")) + '" rel="noopener noreferrer">WhatsApp</a>';
      channels.innerHTML = html;
    }
    var cartNote = document.getElementById("cart-hint");
    if (cartNote) {
      var n = getCart().length;
      if (!n) cartNote.hidden = true;
      else {
        cartNote.hidden = false;
        var hint = dict();
        cartNote.textContent = hint.hint_before + n + " " + countWord(n, hint.hint_one, hint.hint_few, hint.hint_many);
      }
    }
  };
})();
