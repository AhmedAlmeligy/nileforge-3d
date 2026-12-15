/* NileForge 3D — public static page */
(function () {
  "use strict";

  var WHATSAPP = "201208254281";
  var EMAIL = "nileforged@gmail.com";
  var STORAGE_KEY = "nileforge-lang";

  var MATERIAL_COPY = {
    "pla": { en: "The everyday workhorse. Easy to print, crisp detail for models, prototypes and decor.", ar: "الخيار اليومي الأكثر استخداماً. سهل الطباعة وتفاصيله دقيقة للنماذج والمنتجات الأولية والديكور." },
    "pla-plus": { en: "Tougher than standard PLA with better layer adhesion. Great for functional parts.", ar: "أقوى من PLA العادي والتصاق الطبقات أفضل. ممتاز للقطع الوظيفية." },
    "matte-pla": { en: "Smooth, glare-free finish for premium display pieces and product mockups.", ar: "سطح ناعم بدون لمعان للقطع العرضية الفاخرة ونماذج المنتجات." },
    "silk-pla": { en: "Glossy metallic sheen for awards, cosplay and decorative objects.", ar: "لمعة معدنية لامعة للجوائز والأزياء التنكرية والقطع الزخرفية." },
    "petg": { en: "Strong, slightly flexible and water resistant. Ideal for brackets and daily-use parts.", ar: "قوي ومرن قليلاً ومقاوم للماء. مثالي للحوامل والقطع المستخدمة يومياً." },
    "abs": { en: "Engineering plastic with good heat resistance for automotive and industrial parts.", ar: "بلاستيك هندسي بمقاومة جيدة للحرارة لقطع السيارات والصناعة." },
    "asa": { en: "UV and weather resistant. Built for outdoor sign parts, enclosures and fixtures.", ar: "مقاوم لأشعة الشمس والطقس. مناسب للوحات الخارجية والعلب والتجهيزات." },
    "pla-cf": { en: "Carbon-fibre reinforced. Stiff, light and dimensionally stable for engineering work.", ar: "مدعّم بألياف الكربون. صلب وخفيف وثابت الأبعاد للأعمال الهندسية." },
    "tpu": { en: "Flexible rubber-like filament for grips, seals, phone cases and soft parts.", ar: "خيط مرن يشبه المطاط للمقابض والحشوات وأغطية الهواتف والقطع اللينة." }
  };

  var COLORS = [
    { en: "Black", ar: "أسود", hex: "#15181D" },
    { en: "White", ar: "أبيض", hex: "#F2F4F7" },
    { en: "Grey", ar: "رمادي", hex: "#7A828E" },
    { en: "Red", ar: "أحمر", hex: "#D92D20" },
    { en: "Blue", ar: "أزرق", hex: "#2F6BFF" },
    { en: "Green", ar: "أخضر", hex: "#16A34A" },
    { en: "Orange", ar: "برتقالي", hex: "#F97316" },
    { en: "Yellow", ar: "أصفر", hex: "#FACC15" },
    { en: "Silver", ar: "فضي", hex: "#B7C0CC" }
  ];

  var MATERIALS = [
    { slug: "pla", nameEn: "PLA", nameAr: "PLA", price: 3.25, colors: COLORS },
    { slug: "pla-plus", nameEn: "PLA+", nameAr: "PLA+", price: 3.5, colors: COLORS.filter(function (c) { return ["Black", "White", "Grey", "Red", "Orange", "Yellow", "Silver"].indexOf(c.en) >= 0; }) },
    { slug: "matte-pla", nameEn: "Matte PLA", nameAr: "Matte PLA", price: 3.75, colors: COLORS },
    { slug: "silk-pla", nameEn: "Silk PLA", nameAr: "Silk PLA", price: 4, colors: COLORS },
    { slug: "petg", nameEn: "PETG", nameAr: "PETG", price: 4, colors: COLORS },
    { slug: "abs", nameEn: "ABS", nameAr: "ABS", price: 4.75, colors: COLORS },
    { slug: "asa", nameEn: "ASA", nameAr: "ASA", price: 5, colors: COLORS },
    { slug: "pla-cf", nameEn: "PLA-CF", nameAr: "PLA-CF", price: 6, colors: COLORS },
    { slug: "tpu", nameEn: "TPU", nameAr: "TPU", price: 6, colors: COLORS.filter(function (c) { return ["Black", "White", "Grey", "Red"].indexOf(c.en) >= 0; }) }
  ];

  var SERVICES = [
    { code: "support_removal", nameEn: "Basic support removal", nameAr: "إزالة الدعامات الأساسية", price: 25, category: "finishing", descEn: "Remove supports and clean contact marks.", descAr: "إزالة الدعامات وتنظيف آثار نقاط التلامس." },
    { code: "basic_sanding", nameEn: "Basic sanding", nameAr: "صنفرة أساسية", price: 35, category: "finishing", descEn: "Hand sanding of visible layer lines.", descAr: "صنفرة يدوية لخطوط الطبقات الظاهرة." },
    { code: "fine_sanding", nameEn: "Fine sanding", nameAr: "صنفرة ناعمة", price: 70, category: "finishing", descEn: "Progressive grit sanding for a smooth surface.", descAr: "صنفرة متدرجة للحصول على سطح ناعم." },
    { code: "primer", nameEn: "Primer", nameAr: "طبقة أساس (برايمر)", price: 60, category: "finishing", descEn: "Filler primer coat ready for paint.", descAr: "طبقة برايمر مالئة جاهزة للدهان." },
    { code: "basic_painting", nameEn: "Basic painting", nameAr: "دهان أساسي", price: 90, category: "finishing", descEn: "One or two solid colours, hand finished.", descAr: "لون أو لونان بسطح يدوي." },
    { code: "detailed_painting", nameEn: "Detailed painting", nameAr: "دهان تفصيلي", price: 180, category: "finishing", descEn: "Multi-tone detailing, shading and clear coat.", descAr: "تفاصيل متعددة الألوان وتظليل وطبقة حماية." },
    { code: "assembly", nameEn: "Assembly", nameAr: "تجميع", price: 75, category: "finishing", descEn: "Clean and assemble multi-part models.", descAr: "تنظيف وتجميع النماذج متعددة الأجزاء." },
    { code: "custom_design", nameEn: "Custom 3D design", nameAr: "تصميم ثلاثي الأبعاد مخصص", price: 250, category: "design", descEn: "We create or adapt your model from a sketch or reference.", descAr: "نصمم نموذجك أو نعدله من رسم أو مرجع." },
    { code: "stl_repair", nameEn: "STL repair & modification", nameAr: "إصلاح وتعديل ملفات STL", price: 120, category: "prep", descEn: "Repair mesh errors, scale or edit your file before printing.", descAr: "إصلاح أخطاء المجسم وتغيير المقاس أو تعديل الملف قبل الطباعة." }
  ];

  var PRINTERS = [
    { nameEn: "Bambu Lab P1S", nameAr: "Bambu Lab P1S", model: "P1S + AMS 2 Pro", build: "256 × 256 × 256 mm", multicolour: true, maxColours: 4, noteEn: "Enclosed core-XY printer. Good for everyday jobs and multicolour parts. TPU prints in one colour.", noteAr: "طابعة مغلقة بنظام core-XY. مناسبة للمهام اليومية والقطع متعددة الألوان. تُطبع TPU بلون واحد." },
    { nameEn: "Bambu Lab X1 Carbon", nameAr: "Bambu Lab X1 Carbon", model: "X1C + AMS 2 Pro", build: "256 × 256 × 256 mm", multicolour: true, maxColours: 4, noteEn: "Flagship printer for engineering materials and 4-colour work. TPU prints in one colour.", noteAr: "الطابعة الأساسية للخامات الهندسية والأعمال بأربعة ألوان. تُطبع TPU بلون واحد." },
    { nameEn: "Creality Ender-3 V3 KE", nameAr: "Creality Ender-3 V3 KE", model: "Ender-3 V3 KE", build: "220 × 220 × 250 mm", multicolour: false, maxColours: 1, noteEn: "Single-colour printer for everyday PLA, PLA+, Matte PLA, Silk PLA, PETG and TPU jobs.", noteAr: "طابعة بلون واحد لأعمال PLA و PLA+ و Matte PLA و Silk PLA و PETG و TPU اليومية." }
  ];

  var CATEGORY = {
    finishing: { en: "Finishing", ar: "تشطيب", cls: "badge-green" },
    design: { en: "Design", ar: "تصميم", cls: "badge-violet" },
    prep: { en: "File prep", ar: "تجهيز الملف", cls: "badge-amber" }
  };

  var CITIES = {
    "cairo-giza": { en: "Cairo or Giza", ar: "القاهرة أو الجيزة" },
    "other": { en: "Another governorate", ar: "محافظة أخرى" },
    "pickup": { en: "Pickup from the workshop", ar: "استلام من الورشة" }
  };

  var lang = "en";
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") lang = saved;
  } catch (e) { /* ignore */ }

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function money(n, isAr) {
    var num = Number(n);
    var text = Number.isInteger(num) ? String(num) : num.toFixed(2).replace(/0$/, "");
    return text + " " + (isAr ? "ج.م" : "EGP");
  }

  function applyStaticLang(nextLang) {
    lang = nextLang;
    var isAr = lang === "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.title = isAr ? "نايل فورج 3D | طباعة ثلاثية الأبعاد في مصر" : "NileForge 3D | 3D Printing Service in Egypt";

    document.querySelectorAll("[data-en][data-ar]").forEach(function (el) {
      if (el.closest("#materialsGrid, #servicesGrid, #printersGrid")) return;
      var val = el.getAttribute(isAr ? "data-ar" : "data-en");
      if (val !== null) el.textContent = val;
    });
    document.querySelectorAll("[data-placeholder-en][data-placeholder-ar]").forEach(function (el) {
      el.setAttribute("placeholder", el.getAttribute(isAr ? "data-placeholder-ar" : "data-placeholder-en"));
    });

    var toggle = $("langToggle");
    var label = $("langToggleLabel");
    if (toggle && label) {
      label.textContent = isAr ? "English" : "العربية";
      toggle.setAttribute("aria-label", isAr ? "Switch to English" : "Switch to Arabic");
    }

    updateStaticWaLinks();
    renderMaterials();
    renderServices();
    renderPrinters();
    syncQuoteForm();
  }

  function updateStaticWaLinks() {
    var isAr = lang === "ar";
    document.querySelectorAll(".js-wa-link").forEach(function (a) {
      var msg = a.getAttribute(isAr ? "data-wa-ar" : "data-wa-en") || "";
      a.href = "https://wa.me/" + WHATSAPP + (msg ? "?text=" + encodeURIComponent(msg) : "");
    });
  }

  function renderMaterials() {
    var grid = $("materialsGrid");
    if (!grid) return;
    var isAr = lang === "ar";
    grid.innerHTML = MATERIALS.map(function (m) {
      var copy = MATERIAL_COPY[m.slug] || { en: "", ar: "" };
      var dots = m.colors.slice(0, 5).map(function (c) {
        return '<span class="swatch-dot" style="background:' + c.hex + '" title="' + esc(isAr ? c.ar : c.en) + '"></span>';
      }).join("");
      var extra = m.colors.length > 5 ? '<span class="swatch-more">+' + (m.colors.length - 5) + '</span>' : "";
      return '<article class="mat-card">' +
        '<div class="mat-card-top"><div class="mat-name">' + esc(isAr ? m.nameAr : m.nameEn) + '</div>' +
        '<span class="badge badge-green"><span class="dot"></span>' + (isAr ? "متوفر" : "In stock") + '</span></div>' +
        '<p class="mat-desc">' + esc(isAr ? copy.ar : copy.en) + '</p>' +
        '<div class="mat-colors" aria-label="' + (isAr ? "الألوان المتاحة" : "Available colours") + '">' + dots + extra + '</div>' +
        '<div class="mat-price-row"><div class="mat-price">' + money(m.price, isAr) + ' <small>/ ' + (isAr ? "جرام" : "g") + '</small></div>' +
        '<span class="mat-colors-label">' + m.colors.length + " " + (isAr ? "لون" : "colours") + '</span></div>' +
      '</article>';
    }).join("");
  }

  function renderServices() {
    var grid = $("servicesGrid");
    if (!grid) return;
    var isAr = lang === "ar";
    grid.innerHTML = SERVICES.map(function (s) {
      var cat = CATEGORY[s.category] || CATEGORY.finishing;
      return '<article class="service-card">' +
        '<div class="service-top"><h3>' + esc(isAr ? s.nameAr : s.nameEn) + '</h3>' +
        '<span class="badge ' + cat.cls + '">' + esc(isAr ? cat.ar : cat.en) + '</span></div>' +
        '<p>' + esc(isAr ? s.descAr : s.descEn) + '</p>' +
        '<div class="svc-price">' + money(s.price, isAr) + ' <small>' + (isAr ? "يبدأ من" : "from") + '</small></div>' +
      '</article>';
    }).join("");
  }

  function renderPrinters() {
    var grid = $("printersGrid");
    if (!grid) return;
    var isAr = lang === "ar";
    var icons = [
      '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8V5h10v3M7 17v2h10v-2M5 8h14v9H5z"/><path d="M9 12h6"/></svg>',
      '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4.5 7.2v9.6L12 21l7.5-4.2V7.2L12 3Z"/><path d="m4.8 7.4 7.2 4 7.2-4M12 11.4V21"/></svg>',
      '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6h12v12H6z"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/></svg>'
    ];
    grid.innerHTML = PRINTERS.map(function (p, i) {
      var tags = '<span class="mini-tag">' + esc(isAr ? "حجم البناء" : "Build volume") + ': ' + p.build + '</span>' +
        (p.multicolour
          ? '<span class="mini-tag ok">' + (isAr ? "حتى " + p.maxColours + " ألوان" : "Up to " + p.maxColours + " colours") + '</span>'
          : '<span class="mini-tag">' + (isAr ? "لون واحد" : "Single colour") + '</span>');
      return '<article class="printer-card">' +
        '<div class="printer-head"><span class="printer-icon" aria-hidden="true">' + icons[i % icons.length] + '</span>' +
        '<div><strong>' + esc(isAr ? p.nameAr : p.nameEn) + '</strong><span class="p-model">' + esc(p.model) + '</span></div></div>' +
        '<div class="printer-specs">' + tags + '</div>' +
        '<p class="printer-note">' + esc(isAr ? p.noteAr : p.noteEn) + '</p>' +
      '</article>';
    }).join("");
  }

  function populateMaterials() {
    var sel = $("quoteMaterial");
    if (!sel) return;
    var current = sel.value;
    var isAr = lang === "ar";
    sel.innerHTML = MATERIALS.map(function (m) {
      return '<option value="' + m.slug + '">' + esc(isAr ? m.nameAr : m.nameEn) + " — " + money(m.price, isAr) + " / " + (isAr ? "جرام" : "g") + '</option>';
    }).join("");
    if (MATERIALS.some(function (m) { return m.slug === current; })) sel.value = current;
  }

  function populateColors() {
    var matSel = $("quoteMaterial");
    var colorSel = $("quoteColor");
    if (!matSel || !colorSel) return;
    var mat = MATERIALS.filter(function (m) { return m.slug === matSel.value; })[0] || MATERIALS[0];
    var current = colorSel.value;
    var isAr = lang === "ar";
    colorSel.innerHTML = '<option value="">' + (isAr ? "اختر اللون" : "Choose a colour") + '</option>' + mat.colors.map(function (c) {
      return '<option value="' + esc(c.en) + '">' + esc(isAr ? c.ar : c.en) + '</option>';
    }).join("");
    if (mat.colors.some(function (c) { return c.en === current; })) colorSel.value = current;
  }

  function syncQuoteForm() {
    populateMaterials();
    populateColors();
    updateQuoteLinks();
  }

  function buildQuoteMessage() {
    var isAr = lang === "ar";
    var matSel = $("quoteMaterial");
    var colorSel = $("quoteColor");
    var qtyEl = $("quoteQty");
    var citySel = $("quoteCity");
    var notesEl = $("quoteNotes");
    var mat = MATERIALS.filter(function (m) { return m.slug === (matSel ? matSel.value : ""); })[0] || MATERIALS[0];
    var color = mat.colors.filter(function (c) { return c.en === (colorSel ? colorSel.value : ""); })[0];
    var qty = Math.max(1, parseInt((qtyEl && qtyEl.value) || "1", 10) || 1);
    var cityKey = citySel ? citySel.value : "cairo-giza";
    var city = CITIES[cityKey] || CITIES["cairo-giza"];
    var notes = (notesEl && notesEl.value ? notesEl.value : "").trim();

    if (isAr) {
      var linesAr = [
        "مرحباً نايل فورج 3D، أريد عرض سعر لطباعة نموذج ثلاثي الأبعاد.",
        "",
        "الخامة: " + mat.nameAr + (color ? " — " + color.ar : ""),
        "الكمية: " + qty,
        "التوصيل: " + city.ar,
        "ملاحظات: " + (notes || "—"),
        "",
        "سأرسل الملف هنا."
      ];
      return linesAr.join("\n");
    }
    var linesEn = [
      "Hello NileForge 3D, I would like a quote for 3D printing.",
      "",
      "Material: " + mat.nameEn + (color ? " — " + color.en : ""),
      "Quantity: " + qty,
      "Delivery: " + city.en,
      "Notes: " + (notes || "—"),
      "",
      "I will send the file here."
    ];
    return linesEn.join("\n");
  }

  function updateQuoteLinks() {
    var wa = $("waQuoteBtn");
    var mail = $("emailQuoteBtn");
    if (!wa && !mail) return;
    var msg = buildQuoteMessage();
    var isAr = lang === "ar";
    if (wa) wa.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
    if (mail) mail.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(isAr ? "طلب عرض سعر طباعة ثلاثية الأبعاد" : "3D printing quote request") + "&body=" + encodeURIComponent(msg);
  }

  function init() {
    var year = $("year");
    if (year) year.textContent = String(new Date().getFullYear());

    var langToggle = $("langToggle");
    if (langToggle) {
      langToggle.addEventListener("click", function () {
        var next = lang === "en" ? "ar" : "en";
        try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* ignore */ }
        applyStaticLang(next);
      });
    }

    var menuToggle = $("menuToggle");
    var navLinks = $("navLinks");
    if (menuToggle && navLinks) {
      menuToggle.addEventListener("click", function () {
        var open = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      navLinks.addEventListener("click", function (e) {
        if (e.target && e.target.closest("a")) {
          navLinks.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    var matSel = $("quoteMaterial");
    if (matSel) matSel.addEventListener("change", function () { populateColors(); updateQuoteLinks(); });
    ["quoteColor", "quoteQty", "quoteCity", "quoteNotes"].forEach(function (id) {
      var el = $(id);
      if (el) {
        el.addEventListener("input", updateQuoteLinks);
        el.addEventListener("change", updateQuoteLinks);
      }
    });
    var form = $("quoteForm");
    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); updateQuoteLinks(); });

    applyStaticLang(lang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
