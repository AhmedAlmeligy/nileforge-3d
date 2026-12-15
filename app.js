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
    { slug: "pla", nameEn: "PLA", nameAr: "PLA", price: 3.25, density: 1.24, colors: COLORS },
    { slug: "pla-plus", nameEn: "PLA+", nameAr: "PLA+", price: 3.5, density: 1.24, colors: COLORS.filter(function (c) { return ["Black", "White", "Grey", "Red", "Orange", "Yellow", "Silver"].indexOf(c.en) >= 0; }) },
    { slug: "matte-pla", nameEn: "Matte PLA", nameAr: "Matte PLA", price: 3.75, density: 1.25, colors: COLORS },
    { slug: "silk-pla", nameEn: "Silk PLA", nameAr: "Silk PLA", price: 4, density: 1.24, colors: COLORS },
    { slug: "petg", nameEn: "PETG", nameAr: "PETG", price: 4, density: 1.27, colors: COLORS },
    { slug: "abs", nameEn: "ABS", nameAr: "ABS", price: 4.75, density: 1.04, colors: COLORS },
    { slug: "asa", nameEn: "ASA", nameAr: "ASA", price: 5, density: 1.07, colors: COLORS },
    { slug: "pla-cf", nameEn: "PLA-CF", nameAr: "PLA-CF", price: 6, density: 1.3, colors: COLORS },
    { slug: "tpu", nameEn: "TPU", nameAr: "TPU", price: 6, density: 1.21, colors: COLORS.filter(function (c) { return ["Black", "White", "Grey", "Red"].indexOf(c.en) >= 0; }) }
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

  var MAX_STL_BYTES = 30 * 1024 * 1024;
  var BUILD_LIMIT_MM = 256;
  var INFILL_FACTOR = 0.24 + 0.2 * 0.76; // 20% infill, standard settings (rough model)
  var uploadState = null;
  var uploadError = "";

  function formatBytes(bytes) {
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2).replace(/\.?0+$/, "") + " MB";
    if (bytes >= 1024) return Math.round(bytes / 1024) + " KB";
    return bytes + " B";
  }
  function formatDim(n) { return String(Math.round(n * 10) / 10); }
  function formatGrams(g) { return g < 10 ? g.toFixed(1) : String(Math.round(g)); }
  function formatCount(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }

  function finishMesh(triangles, minX, minY, minZ, maxX, maxY, maxZ, sixVol) {
    if (!isFinite(minX) || !isFinite(maxX)) return null;
    if (maxX - minX <= 0 && maxY - minY <= 0 && maxZ - minZ <= 0) return null;
    return {
      triangles: triangles,
      dims: { x: maxX - minX, y: maxY - minY, z: maxZ - minZ },
      volumeCm3: Math.abs(sixVol) / 6 / 1000
    };
  }

  function parseBinaryStl(buffer, n) {
    var dv = new DataView(buffer);
    var minX = Infinity, minY = Infinity, minZ = Infinity, maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    var sum = 0;
    for (var i = 0; i < n; i++) {
      var o = 84 + i * 50 + 12;
      var x1 = dv.getFloat32(o, true), y1 = dv.getFloat32(o + 4, true), z1 = dv.getFloat32(o + 8, true);
      var x2 = dv.getFloat32(o + 12, true), y2 = dv.getFloat32(o + 16, true), z2 = dv.getFloat32(o + 20, true);
      var x3 = dv.getFloat32(o + 24, true), y3 = dv.getFloat32(o + 28, true), z3 = dv.getFloat32(o + 32, true);
      if (!(isFinite(x1) && isFinite(y1) && isFinite(z1) && isFinite(x2) && isFinite(y2) && isFinite(z2) && isFinite(x3) && isFinite(y3) && isFinite(z3))) continue;
      if (x1 < minX) minX = x1; if (x1 > maxX) maxX = x1;
      if (y1 < minY) minY = y1; if (y1 > maxY) maxY = y1;
      if (z1 < minZ) minZ = z1; if (z1 > maxZ) maxZ = z1;
      if (x2 < minX) minX = x2; if (x2 > maxX) maxX = x2;
      if (y2 < minY) minY = y2; if (y2 > maxY) maxY = y2;
      if (z2 < minZ) minZ = z2; if (z2 > maxZ) maxZ = z2;
      if (x3 < minX) minX = x3; if (x3 > maxX) maxX = x3;
      if (y3 < minY) minY = y3; if (y3 > maxY) maxY = y3;
      if (z3 < minZ) minZ = z3; if (z3 > maxZ) maxZ = z3;
      sum += x1 * (y2 * z3 - z2 * y3) - y1 * (x2 * z3 - z2 * x3) + z1 * (x2 * y3 - y2 * x3);
    }
    return finishMesh(n, minX, minY, minZ, maxX, maxY, maxZ, sum);
  }

  function parseAsciiStl(text) {
    var re = /vertex\s+([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)\s+([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)\s+([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)/g;
    var m;
    var minX = Infinity, minY = Infinity, minZ = Infinity, maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    var sum = 0, tris = 0, k = 0;
    var v = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    while ((m = re.exec(text))) {
      var x = parseFloat(m[1]), y = parseFloat(m[2]), z = parseFloat(m[3]);
      if (!isFinite(x) || !isFinite(y) || !isFinite(z)) continue;
      v[k++] = x; v[k++] = y; v[k++] = z;
      if (k === 9) {
        for (var j = 0; j < 9; j += 3) {
          var vx = v[j], vy = v[j + 1], vz = v[j + 2];
          if (vx < minX) minX = vx; if (vx > maxX) maxX = vx;
          if (vy < minY) minY = vy; if (vy > maxY) maxY = vy;
          if (vz < minZ) minZ = vz; if (vz > maxZ) maxZ = vz;
        }
        sum += v[0] * (v[4] * v[8] - v[5] * v[7]) - v[1] * (v[3] * v[8] - v[5] * v[6]) + v[2] * (v[3] * v[7] - v[4] * v[6]);
        tris++;
        k = 0;
      }
    }
    return finishMesh(tris, minX, minY, minZ, maxX, maxY, maxZ, sum);
  }

  function parseStl(buffer) {
    var dv = new DataView(buffer);
    if (buffer.byteLength >= 84) {
      var n = dv.getUint32(80, true);
      if (n > 0 && 84 + n * 50 === buffer.byteLength) return parseBinaryStl(buffer, n);
    }
    var text = new TextDecoder("utf-8").decode(new Uint8Array(buffer));
    if (/^\s*solid/i.test(text) || /facet\s+normal/i.test(text) || /vertex\s/i.test(text)) return parseAsciiStl(text);
    if (buffer.byteLength >= 84) {
      var n2 = dv.getUint32(80, true);
      if (n2 > 0 && 84 + n2 * 50 <= buffer.byteLength) return parseBinaryStl(buffer, n2);
    }
    return null;
  }

  function currentMaterial() {
    var matSel = $("quoteMaterial");
    return MATERIALS.filter(function (m) { return m.slug === (matSel ? matSel.value : ""); })[0] || MATERIALS[0];
  }

  function currentQty() {
    var qtyEl = $("quoteQty");
    return Math.max(1, parseInt((qtyEl && qtyEl.value) || "1", 10) || 1);
  }

  function estimateFor(mat) {
    if (!uploadState || uploadState.loading) return null;
    if (!(uploadState.volumeCm3 > 0.001)) return null;
    var grams = uploadState.volumeCm3 * INFILL_FACTOR * (mat.density || 1.24);
    return { grams: grams, cost: grams * mat.price };
  }

  function handleStlFile(file) {
    if (!file) return;
    var name = file.name || "model.stl";
    uploadError = "";
    uploadState = null;
    if (!/\.stl$/i.test(name)) { setUploadError("type"); return; }
    if (file.size > MAX_STL_BYTES) { setUploadError("size"); return; }
    if (file.size < 15) { setUploadError("empty"); return; }
    uploadState = { loading: true, name: name, size: file.size };
    updateQuoteLinks();
    var reader = new FileReader();
    reader.onload = function () {
      var parsed = null;
      try { parsed = parseStl(reader.result); } catch (e) { parsed = null; }
      if (!parsed || !parsed.triangles) { setUploadError("read"); return; }
      uploadState = { loading: false, name: name, size: file.size, triangles: parsed.triangles, dims: parsed.dims, volumeCm3: parsed.volumeCm3 };
      updateQuoteLinks();
    };
    reader.onerror = function () { setUploadError("read"); };
    reader.readAsArrayBuffer(file);
  }

  function setUploadError(key) {
    var input = $("stlFile");
    if (input) input.value = "";
    uploadState = null;
    uploadError = key || "";
    updateQuoteLinks();
  }

  function removeStl() {
    var input = $("stlFile");
    if (input) input.value = "";
    uploadState = null;
    uploadError = "";
    updateQuoteLinks();
  }

  function stlStat(label, value) {
    return '<div class="stl-stat"><span>' + esc(label) + '</span><strong>' + esc(value) + '</strong></div>';
  }

  function renderStlResult() {
    var box = $("stlResult");
    if (!box) return;
    var isAr = lang === "ar";
    if (!uploadState && !uploadError) { box.hidden = true; box.innerHTML = ""; return; }
    box.hidden = false;
    if (uploadError) {
      var msgs = {
        type: isAr ? "اختر ملف STL فقط. لملفات OBJ أو 3MF أرسلها على واتساب أو البريد." : "Choose an STL file only. For OBJ or 3MF, send the file on WhatsApp or email.",
        size: isAr ? "الملف أكبر من 30 ميجابايت. أرسله على واتساب أو البريد." : "The file is bigger than 30 MB. Send it on WhatsApp or email.",
        read: isAr ? "تعذر قراءة هذا الملف. تأكد أنه ملف STL صالح، أو أرسله على واتساب أو البريد." : "We could not read this file. Check that it is a valid STL, or send it on WhatsApp or email.",
        empty: isAr ? "هذا الملف فارغ أو تالف." : "This file is empty or damaged."
      };
      box.innerHTML = '<p class="stl-error">' + esc(msgs[uploadError] || msgs.read) + '</p>';
      return;
    }
    if (uploadState.loading) {
      box.innerHTML = '<div class="stl-file"><span>' + esc(uploadState.name) + ' <small>· ' + formatBytes(uploadState.size) + '</small></span></div>' +
        '<p class="stl-note">' + (isAr ? "جارٍ قراءة الملف..." : "Reading the file...") + '</p>';
      return;
    }
    var mat = currentMaterial();
    var est = estimateFor(mat);
    var d = uploadState.dims;
    var maxDim = Math.max(d.x, d.y, d.z);
    var qty = currentQty();
    var dimsText = formatDim(d.x) + " × " + formatDim(d.y) + " × " + formatDim(d.z) + " " + (isAr ? "مم" : "mm");
    var gramsText = est ? "~" + formatGrams(est.grams) + (isAr ? " جم" : " g") : "—";
    var costText = est ? "~" + money(Math.round(est.cost), isAr) : "—";
    var alerts = "";
    if (maxDim > BUILD_LIMIT_MM) {
      alerts += '<p class="stl-alert">' + (isAr
        ? "أكبر من حجم البناء 256 × 256 × 256 مم. قد يحتاج النموذج إلى تصغير أو تقسيم."
        : "Bigger than our 256 × 256 × 256 mm build volume. It may need scaling or splitting into parts.") + '</p>';
    }
    if (!est) {
      alerts += '<p class="stl-alert">' + (isAr
        ? "لم نتمكن من قراءة حجم مغلق من الملف. سنفحصه يدوياً."
        : "We could not read a closed volume from this file. We will check it by hand.") + '</p>';
    }
    var qtyNote = "";
    if (est && qty > 1) {
      qtyNote = '<p class="stl-note">' + esc(isAr
        ? "لـ " + qty + " قطع: ~" + formatGrams(est.grams * qty) + " جم وتكلفة خامة ~" + money(Math.round(est.cost * qty), isAr)
        : "For " + qty + " pieces: ~" + formatGrams(est.grams * qty) + " g and ~" + money(Math.round(est.cost * qty), isAr) + " material cost") + '</p>';
    }
    var note = isAr
      ? "تقدير تقريبي لخامة " + mat.nameAr + " بحشو 20% وإعدادات عادية. ليس عرض سعر نهائياً. أرفق ملف STL في واتساب أو البريد."
      : "Rough estimate for " + mat.nameEn + " at 20% infill and standard settings. Not a final quote. Attach the STL in WhatsApp or email.";
    box.innerHTML =
      '<div class="stl-file"><span>' + esc(uploadState.name) + ' <small>· ' + formatBytes(uploadState.size) + '</small></span>' +
      '<button type="button" class="stl-remove" data-stl-remove>' + (isAr ? "إزالة" : "Remove") + '</button></div>' +
      '<div class="stl-stats">' +
        stlStat(isAr ? "الأبعاد" : "Dimensions", dimsText) +
        stlStat(isAr ? "المثلثات" : "Triangles", formatCount(uploadState.triangles)) +
        stlStat(isAr ? "الحجم الصلب" : "Solid volume", uploadState.volumeCm3.toFixed(2) + (isAr ? " سم³" : " cm³")) +
        stlStat(isAr ? "الوزن التقديري" : "Est. weight", gramsText) +
        stlStat(isAr ? "تكلفة الخامة التقديرية" : "Est. material cost", costText) +
      '</div>' + alerts + qtyNote + '<p class="stl-note">' + esc(note) + '</p>';
  }

  function stlMessageLines(isAr, mat, qty) {
    if (!uploadState || uploadState.loading) return [];
    var d = uploadState.dims;
    var dimsText = formatDim(d.x) + " × " + formatDim(d.y) + " × " + formatDim(d.z) + " " + (isAr ? "مم" : "mm");
    var est = estimateFor(mat);
    var lines = isAr
      ? ["الملف: " + uploadState.name + " (" + formatBytes(uploadState.size) + ")", "الأبعاد: " + dimsText]
      : ["File: " + uploadState.name + " (" + formatBytes(uploadState.size) + ")", "Dimensions: " + dimsText];
    if (est) {
      lines.push(isAr
        ? "الوزن التقديري: ~" + formatGrams(est.grams) + " جم للقطعة"
        : "Est. weight: ~" + formatGrams(est.grams) + " g per piece");
      lines.push(isAr
        ? "تكلفة الخامة التقديرية: ~" + money(Math.round(est.cost), isAr) + " للقطعة"
        : "Rough material cost: ~" + money(Math.round(est.cost), isAr) + " per piece");
    }
    return lines;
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
        "التوصيل: " + city.ar
      ].concat(stlMessageLines(true, mat, qty), [
        "ملاحظات: " + (notes || "—"),
        "",
        "سأرسل الملف هنا."
      ]);
      return linesAr.join("\n");
    }
    var linesEn = [
      "Hello NileForge 3D, I would like a quote for 3D printing.",
      "",
      "Material: " + mat.nameEn + (color ? " — " + color.en : ""),
      "Quantity: " + qty,
      "Delivery: " + city.en
    ].concat(stlMessageLines(false, mat, qty), [
      "Notes: " + (notes || "—"),
      "",
      "I will send the file here."
    ]);
    return linesEn.join("\n");
  }

  function updateQuoteLinks() {
    renderStlResult();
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

    var stlInput = $("stlFile");
    if (stlInput) stlInput.addEventListener("change", function () {
      if (!stlInput.value) return;
      var file = stlInput.files && stlInput.files[0];
      if (file) handleStlFile(file);
    });
    var stlDrop = $("stlDrop");
    if (stlDrop) {
      ["dragenter", "dragover"].forEach(function (ev) {
        stlDrop.addEventListener(ev, function (e) { e.preventDefault(); stlDrop.classList.add("dragover"); });
      });
      ["dragleave", "dragend", "drop"].forEach(function (ev) {
        stlDrop.addEventListener(ev, function (e) { e.preventDefault(); stlDrop.classList.remove("dragover"); });
      });
      stlDrop.addEventListener("drop", function (e) {
        var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (file) handleStlFile(file);
      });
    }
    var stlResult = $("stlResult");
    if (stlResult) stlResult.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-stl-remove]")) removeStl();
    });

    applyStaticLang(lang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
