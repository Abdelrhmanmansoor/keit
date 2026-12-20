// ڤِن VEN — واجهة بأسلوب Wokiee لمتجر ven-sa.com (ثيم ملاك) — الإصدار 3
// الاستخدام: تصميم المتجر ← خيارات الثيم ← JS مخصص — احذف القديم والصق هذا الملف كاملًا
// كل ما يمكن تعديله موجود في CONFIG بالأسفل (النصوص، الروابط، الأقسام، تشغيل وإيقاف أي قسم)
// الخط: «ثمانية» مضمّن داخل هذا الملف وفق رخصته (لا يُستضاف كملف خط مستقل)
;(function () {
  'use strict';
  if (window.__VEN2__) return;
  window.__VEN2__ = true;

  // ======================= الإعدادات (عدّل هنا) =======================
  var CONFIG = {
    cssVersion: '3',
    cssFallback: '__CSS_URL__',
    whatsapp: '966509477566',
    sizeGuide: '/page-1608522083',

    // الشريط العلوي (كمبيوتر): روابط + جملة قصيرة + أيقونات التواصل (تُقرأ من الفوتر)
    topLinks: [
      { t: 'من نحن', u: '/page-1630820042' },
      { t: 'الاستبدال والاسترجاع', u: '/page-218076372' },
      { t: 'جدول المقاسات', u: '/page-1608522083' },
      { t: 'العناية بالعباية', u: '/page-681693910' },
      { t: 'تواصلي معنا', u: 'https://wa.me/966509477566' }
    ],
    topMessage: 'شحن سريع لكل مدن المملكة',

    // روابط القائمة الرئيسية: تُقرأ تلقائيًا من قائمة المتجر، وهذه احتياطية فقط
    nav: [
      { t: 'تخفيضات', u: '/c556337608' },
      { t: 'الأكثر مبيعاً', u: '/c195413582' },
      { t: 'بكجات', u: '/c1914556522' },
      { t: 'عبايات صيفي', u: '/c1022925983' },
      { t: 'بليزر', u: '/c1198014364' },
      { t: 'عبايات شتوي', u: '/c288710301' }
    ],
    saleWords: ['تخفيض', 'عروض', 'خصم', 'sale'],

    // شبكة الأقسام بالصور (تأخذ صورة منتج من كل قسم تلقائيًا)
    bento: { on: true, eyebrow: 'تسوقي حسب القسم', title: 'مجموعات ڤِن', text: 'اختاري ما يناسب ذوقك ومناسبتك', hideThemeTiles: true },

    // عناوين أقسام المنتجات: اسم القسم كما في سلة ← { سطر صغير، وصف }
    sections: {
      'الأكثر مبيعاً': { eyebrow: 'الأكثر طلبًا', text: 'القطع التي اختارتها عميلاتنا أكثر من غيرها' },
      'بليزر': { eyebrow: 'أناقة عصرية', text: 'بليزرات بقصّات مدروسة لإطلالة عملية وراقية' },
      'جميع العبايات': { eyebrow: 'المجموعة الكاملة', text: 'كل تصاميم ڤِن في مكان واحد' },
      'عبايات صيفي': { eyebrow: 'خفيفة ومريحة', text: 'خامات تتنفس وألوان هادئة لأيام الصيف' },
      'تخفيضات': { eyebrow: 'لفترة محدودة', text: 'أسعار مميزة على مختارات من ڤِن' }
    },
    sectionDefault: { eyebrow: 'من ڤِن', text: '' },
    shopAllText: 'تسوقي الكل',

    // الشريط المائل المتحرك (بعد ثاني قسم منتجات) — اتركه [] لإخفائه
    ribbon: ['شحن سريع', 'استبدال سهل خلال 7 أيام', 'قسّميها مع تابي وتمارا', 'خامات فاخرة', 'طرحة هدية مع مختارات'],
    ribbonAfter: 2,

    // معرض الإطلالات + زر انستقرام
    gallery: { on: true, eyebrow: 'تابعينا على انستقرام', title: 'إطلالات ڤِن', text: 'تصاميم تُلبس في كل مناسبة', button: 'تابعينا على انستقرام' },

    // المزايا أعلى الفوتر — اتركها [] لإخفائها
    services: [
      { icon: 'truck', t: 'شحن سريع', s: 'نوصل طلبك لكل مدن المملكة بأسرع وقت وبتغليف أنيق.', link: 'سياسة الشحن والاستبدال', u: '/page-218076372' },
      { icon: 'swap', t: 'استبدال سهل خلال 7 أيام', s: 'المقاس ما ضبط؟ استبدليه بسهولة حسب سياسة المتجر.', link: 'سياسة الاستبدال', u: '/page-218076372' },
      { icon: 'shield', t: 'دفع آمن ومقسّط', s: 'مدى، أبل باي، والتقسيط مع تابي وتمارا بكل أمان.', link: 'تواصلي معنا', u: 'https://wa.me/966509477566' }
    ],

    // الفوتر
    newsletterEyebrow: 'النشرة البريدية',
    footerPromos: [
      { small: 'وصل حديثًا', big: 'عبايات صيفي', cat: 3 },
      { small: 'عروض لفترة محدودة', big: 'تخفيضات', cat: 0 }
    ],

    dock: false,      // شريط سفلي للجوال (true لتشغيله)
    floatingWa: true, // زر واتساب العائم
    productHelp: true // صندوق المزايا + جدول المقاسات في صفحة المنتج
  };
  // ====================================================================

  var FONT400 = '';
  var FONT500 = '';
  var FONT700 = '';

  var d = document;
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function txt(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function num(s) { var m = String(s || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }).replace(/,/g, '').match(/[\d.]+/); return m ? parseFloat(m[0]) : 0; }
  function is(c) { return d.body && d.body.classList.contains(c); }
  function isHome() { return is('index'); }
  function catId(u) { var m = String(u || '').match(/c(\d{4,})/); return m ? m[1] : ''; }
  function ext(u) { return /^https?:/.test(u) && u.indexOf(location.host) < 0 ? ' target="_blank" rel="noopener"' : ''; }

  var IC = {
    truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    swap: '<path d="M7 7h11l-3-3M17 17H6l3 3"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
    home: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    ruler: '<path d="M3 15L15 3l6 6L9 21z"/><path d="M7 11l2 2M10 8l2 2M13 5l2 2"/>',
    insta: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".8" fill="currentColor"/>',
    snap: '<path d="M12 4c2.8 0 4.5 2 4.5 4.6v2.2l1.6-.5c.5 0 .8.6.3.9l-1.8 1c.5 1.6 1.8 2.8 3.4 3.3-.4.8-1.8 1-2.6 1.1l-.4 1.2-1.7-.2c-1 .2-1.7 1.4-3.3 1.4s-2.3-1.2-3.3-1.4l-1.7.2-.4-1.2c-.8-.1-2.2-.3-2.6-1.1 1.6-.5 2.9-1.7 3.4-3.3l-1.8-1c-.5-.3-.2-.9.3-.9l1.6.5V8.6C7.5 6 9.2 4 12 4z"/>',
    tiktok: '<path d="M14 4v10.5a3.5 3.5 0 1 1-3-3.46"/><path d="M14 4c.4 2.4 2 4 4.5 4.3"/>',
    wa: '<path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4.1A8 8 0 1 1 20 12z"/><path d="M9 9.5c.3 2.3 2.2 4.3 4.5 4.8l1.2-1.2 1.8.8c-.2 1-1 1.8-2 1.8A6.5 6.5 0 0 1 8 9.2c0-1 .8-1.8 1.8-2l.8 1.8z"/>'
  };
  function svg(n, sz) { return '<svg width="' + (sz || 22) + '" height="' + (sz || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || '') + '</svg>'; }

  // ---------- الخط ----------
  function font() {
    if (d.getElementById('ven-font2')) return;
    var s = el('style'); s.id = 'ven-font2';
    function ff(b, w) { return b.length > 100 ? "@font-face{font-family:'Thmanyah Sans';src:url(data:font/woff2;base64," + b + ") format('woff2');font-weight:" + w + ";font-style:normal;font-display:swap}" : ''; }
    s.textContent = ff(FONT400, '100 449') + ff(FONT500, '450 599') + ff(FONT700, '600 900');
    (d.head || d.documentElement).appendChild(s);
  }

  // ---------- التأكد من تحديث ملف CSS ----------
  function ensureCSS() {
    if (d.getElementById('ven-css-fallback') || !d.body) return;
    var v = getComputedStyle(d.documentElement).getPropertyValue('--ven-css').trim();
    if (v === CONFIG.cssVersion || !/^https?:/.test(CONFIG.cssFallback)) return;
    var l = el('link'); l.id = 'ven-css-fallback'; l.rel = 'stylesheet'; l.href = CONFIG.cssFallback;
    d.head.appendChild(l);
  }

  // ---------- الأقسام من قائمة المتجر ----------
  var navCache = null;
  function navLinks() {
    if (navCache) return navCache;
    var out = [], seen = {};
    $$('#mobile-menu a[href]').forEach(function (a) {
      var h = a.getAttribute('href') || '', t = txt(a);
      if (!t || !catId(h) || /page-/.test(h) || seen[t]) return;
      seen[t] = 1; out.push({ t: t, u: h });
    });
    var fromMenu = out.length > 0;
    if (!fromMenu) out = CONFIG.nav.map(function (l) { return { t: l.t, u: l.u }; });
    out.forEach(function (l) {
      l.id = catId(l.u);
      l.sale = CONFIG.saleWords.some(function (w) { return l.t.toLowerCase().indexOf(w) > -1; });
    });
    if (fromMenu) navCache = out;
    return out;
  }

  // ---------- منتجات كل قسم (من سلة، مع حفظ مؤقت 30 دقيقة) ----------
  var catData = {}, catBusy = {};
  function catProducts(id) {
    if (catData[id] || catBusy[id]) return;
    var key = 'ven2:cat:' + id;
    try {
      var c = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (c && Date.now() - c.t < 30 * 60 * 1000) { catData[id] = c.p; return; }
    } catch (e) {}
    if (!window.salla || !salla.api || !salla.api.product || !salla.api.product.fetch) return;
    catBusy[id] = 1;
    salla.api.product.fetch({ source: 'categories', source_value: [Number(id)] }).then(function (r) {
      var p = ((r && r.data) || []).filter(function (x) { return x && x.image && x.image.url; }).slice(0, 12).map(function (x) {
        return { n: x.name, u: x.url, i: x.image.url };
      });
      catData[id] = p;
      try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), p: p })); } catch (e) {}
      schedule();
    }).catch(function () { catData[id] = []; schedule(); });
  }
  function allCats(cb) {
    var L = navLinks().filter(function (l) { return l.id; }), ready = L.length > 0;
    L.forEach(function (l) { if (!catData[l.id]) { ready = false; catProducts(l.id); } });
    if (ready) cb(L);
  }

  // ---------- الشريط العلوي ----------
  function socials() {
    var out = [];
    $$('footer a[href]').forEach(function (a) {
      var h = a.href || '', k = /instagram\.com/.test(h) ? 'insta' : /snapchat\.com/.test(h) ? 'snap' : /tiktok\.com/.test(h) ? 'tiktok' : '';
      if (k && !out.some(function (o) { return o.k === k; })) out.push({ k: k, u: h });
    });
    return out;
  }
  function topbar() {
    var h = $('header.store-header');
    if (!h) return;
    var b = d.getElementById('ven-topbar');
    if (!b) {
      b = el('div', 'ven-topbar');
      b.id = 'ven-topbar';
      b.innerHTML = '<div class="container"><nav class="ven-topbar__links">' + CONFIG.topLinks.map(function (l) {
        return '<a href="' + esc(l.u) + '"' + ext(l.u) + '>' + esc(l.t) + '</a>';
      }).join('') + '</nav><div class="ven-topbar__end"><span class="ven-topbar__msg">' + esc(CONFIG.topMessage) + '</span><span class="ven-topbar__social"></span></div></div>';
      h.parentNode.insertBefore(b, h);
    }
    var so = $('.ven-topbar__social', b);
    if (so && !so.children.length) {
      var s = socials();
      if (s.length) so.innerHTML = s.map(function (o) { return '<a href="' + esc(o.u) + '" target="_blank" rel="noopener" aria-label="' + o.k + '">' + svg(o.k, 14) + '</a>'; }).join('');
    }
  }

  // ---------- الهيدر ----------
  function header() {
    var row = $('header.store-header .header-container > div');
    if (!row || $('.ven-nav', row)) return;
    var here = ''; try { here = decodeURI(location.pathname); } catch (e) { here = location.pathname; }
    var nav = el('nav', 'ven-nav', navLinks().map(function (l) {
      var p = ''; try { p = decodeURI(new URL(l.u, location.href).pathname); } catch (e) {}
      var act = p && p !== '/' && here.indexOf(p) === 0;
      return '<a href="' + esc(l.u) + '" class="' + (l.sale ? 'is-sale ' : '') + (act ? 'is-active' : '') + '">' + esc(l.t) + '</a>';
    }).join(''));
    nav.setAttribute('aria-label', 'الأقسام');
    var sb = el('button', 'ven-search', '<span>ابحثي عن عباية…</span>' + svg('search', 20));
    sb.type = 'button';
    sb.addEventListener('click', function () { var s = $('header .search-btn'); if (s) s.click(); });
    var wish = el('a', 'ven-hicon ven-wish', svg('heart'));
    wish.href = '/wishlist'; wish.setAttribute('aria-label', 'المفضلة');
    row.appendChild(nav); row.appendChild(sb); row.appendChild(wish);
  }

  // ---------- قصّ الفراغ حول الشعار تلقائيًا ----------
  var trimBusy = {};
  function trimLogo() {
    $$('header .navbar-brand img, footer .logo-footer img').forEach(function (img) {
      var a = img.parentNode, src = img.currentSrc || img.src;
      if (!src || !a || a.getAttribute('data-ven-trim') === src) return;
      var key = 'venTrim:' + src, box = null;
      try { box = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
      function apply(b) {
        if (!b || b.w < 10) return;
        a.classList.add('ven-trim');
        a.style.setProperty('--ar', (b.w / b.h).toFixed(4));
        a.style.setProperty('--sh', (b.N / b.h).toFixed(4));
        a.style.setProperty('--sx', (b.x / b.h).toFixed(4));
        a.style.setProperty('--sy', (b.y / b.h).toFixed(4));
        a.setAttribute('data-ven-trim', src);
      }
      if (box) return apply(box);
      if (trimBusy[src] || !window.fetch || !window.createImageBitmap) return;
      trimBusy[src] = 1;
      fetch(src, { mode: 'cors' }).then(function (r) { return r.blob(); }).then(createImageBitmap).then(function (bm) {
        var W = bm.width, H = bm.height, sc = Math.min(1, 300 / Math.max(W, H));
        var w = Math.round(W * sc), h = Math.round(H * sc), c = d.createElement('canvas');
        c.width = w; c.height = h;
        var x = c.getContext('2d'); x.drawImage(bm, 0, 0, w, h);
        var px = x.getImageData(0, 0, w, h).data, x0 = w, y0 = h, x1 = -1, y1 = -1;
        for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) {
          var k = (yy * w + xx) * 4;
          if (px[k + 3] > 24 && !(px[k] > 238 && px[k + 1] > 238 && px[k + 2] > 238)) {
            if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy;
          }
        }
        if (x1 < 0) return;
        var pad = Math.round(Math.max(w, h) * 0.02);
        x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(w - 1, x1 + pad); y1 = Math.min(h - 1, y1 + pad);
        if ((x1 - x0) / w > 0.9 && (y1 - y0) / h > 0.9) return;
        var b = { x: x0 / sc, y: y0 / sc, w: (x1 - x0 + 1) / sc, h: (y1 - y0 + 1) / sc, N: H };
        try { localStorage.setItem(key, JSON.stringify(b)); } catch (e) {}
        apply(b); schedule();
      }).catch(function () {});
    });
  }

  // ---------- أدوات الأقسام ----------
  function headHTML(eyebrow, title, text) {
    return '<div class="ven-head">' + (eyebrow ? '<span class="ven-head__eyebrow">' + esc(eyebrow) + '</span>' : '') + '<h2>' + esc(title) + '</h2>' + (text ? '<p>' + esc(text) + '</p>' : '') + '</div>';
  }
  function block(id, cls, inner) {
    var s = el('section', 's-block ' + (cls || ''));
    s.id = id;
    s.innerHTML = '<div class="container">' + inner + '</div>';
    return s;
  }
  function firstBlock() {
    var f = $('.app-inner > section.s-block');
    if (f && !f.classList.contains('ven-first-block')) f.classList.add('ven-first-block');
  }

  // ---------- شبكة الأقسام (Bento) ----------
  function bento() {
    if (!isHome() || !CONFIG.bento.on || d.getElementById('ven-bento')) return;
    var hero = $('.app-inner > section.s-block');
    if (!hero) return;
    allCats(function (L) {
      if (d.getElementById('ven-bento')) return;
      var used = {}, tiles = [];
      L.slice(0, 6).forEach(function (l) {
        var p = (catData[l.id] || []).filter(function (x) { return !used[x.i]; })[0];
        if (!p) L.forEach(function (o) { (catData[o.id] || []).forEach(function (x) { if (!p && !used[x.i]) p = x; }); });
        if (!p) return;
        used[p.i] = 1; tiles.push({ l: l, p: p });
      });
      if (tiles.length < 4) return;
      var html = headHTML(CONFIG.bento.eyebrow, CONFIG.bento.title, CONFIG.bento.text) + '<div class="ven-bento">' +
        tiles.map(function (t, i) {
          var tall = tiles.length === 6 && (i === 0 || i === 3);
          return '<a href="' + esc(t.l.u) + '" class="' + (tall ? 'is-tall ' : '') + (t.l.sale ? 'is-sale' : '') + '"><img src="' + esc(t.p.i) + '" alt="' + esc(t.l.t) + '" loading="lazy" decoding="async"><span>' + esc(t.l.t) + '</span></a>';
        }).join('') + '</div>';
      hero.parentNode.insertBefore(block('ven-bento', 'ven-bento-block', html), hero.nextSibling);
      if (CONFIG.bento.hideThemeTiles) $$('.app-inner > section.s-block--banners').forEach(function (b) { if ($('salla-slider[id^="squares"]', b)) b.classList.add('ven-hidden'); });
    });
  }

  // ---------- أقسام المنتجات: عنوان في المنتصف + شبكة + زر تسوقي الكل ----------
  function productSections() {
    $$('salla-products-slider').forEach(function (sl) {
      var sec = sl.closest('section.s-block');
      if (!sec || !sec.classList.contains('s-block--best-offers')) return;
      if (!sec.classList.contains('ven-grid')) sec.classList.add('ven-grid');
      if ($('.ven-head', sec)) return;
      var t = sl.getAttribute('block-title') || txt($('.s-slider-block__title h2', sl));
      if (!t) return;
      var info = CONFIG.sections[t] || CONFIG.sectionDefault;
      var url = sl.getAttribute('display-all-url') || '';
      if (!url) {
        var id = (String(sl.getAttribute('source-value') || '').match(/\d{4,}/) || [''])[0];
        var nl = navLinks().filter(function (l) { return (id && l.id === id) || l.t === t; })[0];
        url = nl ? nl.u : (id ? '/c' + id : '');
      }
      var h = el('div', '', headHTML(info.eyebrow, t, info.text)).firstChild;
      sl.parentNode.insertBefore(h, sl);
      if (url) sl.parentNode.insertBefore(el('div', 'ven-all', '<a class="ven-btn" href="' + esc(url) + '">' + esc(CONFIG.shopAllText) + '</a>'), sl.nextSibling);
    });
  }

  // ---------- بطاقات المنتجات: شارة الخصم / نفدت الكمية ----------
  function cards() {
    $$('custom-salla-product-card, salla-product-card').forEach(function (c) {
      if (c.style.borderColor) c.style.borderColor = '';
      var box = $('.s-product-card-image', c);
      if (!box) return;
      var img = $('img', box);
      if (img && img.style.aspectRatio) img.style.aspectRatio = '';
      var now = num(txt($('.s-product-card-sale-price .s-product-card-price', c)) || txt($('.s-product-card-price', c)));
      var was = num(txt($('.s-product-card-price-before', c)));
      var btn = $('salla-add-product-button', c), st = btn ? (btn.getAttribute('product-status') || '') : '';
      var labels = [];
      if (/out/.test(st)) labels.push(['is-out', 'نفدت الكمية']);
      if (was > now && now > 0) { var p = Math.round((1 - now / was) * 100); if (p >= 1) labels.push(['ven-off', 'خصم ' + p + '%']); }
      var key = labels.map(function (l) { return l[1]; }).join('|');
      var b = $('.ven-badges', box);
      if (!labels.length) { if (b) b.remove(); return; }
      if (b && b.getAttribute('data-k') === key) return;
      if (!b) { b = el('div', 'ven-badges'); box.appendChild(b); }
      b.setAttribute('data-k', key);
      b.innerHTML = labels.map(function (l) { return '<span class="' + l[0] + '">' + esc(l[1]) + '</span>'; }).join('');
    });
  }

  // ---------- الشريط المائل ----------
  function ribbon() {
    if (!isHome() || !CONFIG.ribbon.length || d.getElementById('ven-ribbon')) return;
    var secs = $$('.app-inner > section.s-block--best-offers');
    if (!secs.length) return;
    var after = secs[Math.min(CONFIG.ribbonAfter, secs.length) - 1];
    var items = CONFIG.ribbon.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
    var tr = items + items + items + items;
    var r = el('section', 'ven-ribbon', '<div class="ven-ribbon__band is-b" aria-hidden="true"><div class="ven-ribbon__track">' + tr + '</div></div><div class="ven-ribbon__band is-a"><div class="ven-ribbon__track">' + tr + '</div></div>');
    r.id = 'ven-ribbon';
    after.parentNode.insertBefore(r, after.nextSibling);
  }

  // ---------- معرض الإطلالات ----------
  function gallery() {
    if (!isHome() || !CONFIG.gallery.on || d.getElementById('ven-gallery')) return;
    if (!$('.app-inner > section.s-block')) return;
    allCats(function (L) {
      if (d.getElementById('ven-gallery')) return;
      var seen = {}, pics = [], i = 0, more = true;
      while (pics.length < 8 && more) {
        more = false;
        L.forEach(function (l) { var p = (catData[l.id] || [])[i]; if (p) { more = true; if (!seen[p.i] && pics.length < 8) { seen[p.i] = 1; pics.push(p); } } });
        i++;
      }
      if (pics.length < 4) return;
      pics = pics.slice(0, pics.length >= 8 ? 8 : 4);
      var ig = socials().filter(function (s) { return s.k === 'insta'; })[0];
      var g = CONFIG.gallery;
      var html = headHTML(g.eyebrow, g.title, g.text) + '<div class="ven-gallery__grid">' +
        pics.map(function (p) { return '<a href="' + esc(p.u) + '"><img src="' + esc(p.i) + '" alt="' + esc(p.n) + '" loading="lazy" decoding="async"></a>'; }).join('') + '</div>' +
        (ig ? '<div class="ven-all"><a class="ven-btn" href="' + esc(ig.u) + '" target="_blank" rel="noopener">' + svg('insta', 18) + esc(g.button) + '</a></div>' : '');
      var all = $$('.app-inner > section.s-block'), anchor = all[all.length - 1];
      anchor.parentNode.insertBefore(block('ven-gallery', 'ven-gallery', html), anchor.nextSibling);
    });
  }

  // ---------- المزايا أعلى الفوتر ----------
  function services() {
    var f = $('footer.store-footer');
    if (!f || !CONFIG.services.length || d.getElementById('ven-services')) return;
    var s = el('section', 'ven-services', '<div class="container">' + CONFIG.services.map(function (x) {
      return '<div class="ven-services__item"><span class="ven-services__icon">' + svg(x.icon, 24) + '</span><div><h3>' + esc(x.t) + '</h3><p>' + esc(x.s) + '</p>' +
        (x.u ? '<a href="' + esc(x.u) + '"' + ext(x.u) + '>' + esc(x.link) + ' ‹</a>' : '') + '</div></div>';
    }).join('') + '</div>');
    s.id = 'ven-services';
    f.parentNode.insertBefore(s, f);
  }

  // ---------- الفوتر ----------
  function footer() {
    var tm = $('footer.store-footer .title-mail');
    if (tm && CONFIG.newsletterEyebrow && !$('.ven-nl-eyebrow', tm)) tm.insertBefore(el('span', 'ven-nl-eyebrow', esc(CONFIG.newsletterEyebrow)), tm.firstChild);
    var mid = $('footer.store-footer .footer-middle');
    if (!mid || !CONFIG.footerPromos.length || $('.ven-fpromo', mid) || window.innerWidth < 1024) return;
    allCats(function (L) {
      if ($('.ven-fpromo', mid)) return;
      var used = {};
      var html = CONFIG.footerPromos.map(function (p) {
        var l = L[p.cat] || L[0]; if (!l) return '';
        var list = catData[l.id] || [];
        var pr = list.filter(function (x) { return !used[x.i]; })[1] || list[0];
        if (!pr) return '';
        used[pr.i] = 1;
        return '<a href="' + esc(l.u) + '"><img src="' + esc(pr.i) + '" alt="" loading="lazy"><small>' + esc(p.small) + '</small><b>' + esc(p.big) + '</b></a>';
      }).join('');
      if (html) mid.appendChild(el('div', 'ven-fpromo', html));
    });
  }

  // ---------- صفحة المنتج ----------
  function product() {
    if (!is('product-single')) return;
    var pr = $('.main-content .price');
    if (pr && !$('.ven-pbadge', pr)) {
      var now = num(txt($('.total-price', pr))), was = num(txt($('.before-price', pr)));
      if (was > now && now > 0) { var p = Math.round((1 - now / was) * 100); if (p >= 1) pr.appendChild(el('span', 'ven-pbadge', 'خصم ' + p + '%')); }
    }
    if (!CONFIG.productHelp || d.getElementById('ven-pp')) return;
    var anchor = $('.s-product-tabs') || $('form.product-form');
    if (!anchor) return;
    var name = txt($('.main-content h1')) || d.title;
    var wa = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent('مرحبًا، أحتاج مساعدة في اختيار المقاس لـ: ' + name + '\n' + location.href);
    var box = el('div', 'ven-pp');
    box.id = 'ven-pp';
    box.innerHTML =
      '<div class="ven-pp__box">' +
      '<div>' + svg('truck', 20) + 'شحن سريع لكل المملكة</div>' +
      '<div>' + svg('swap', 20) + 'استبدال سهل خلال 7 أيام</div>' +
      '<div>' + svg('shield', 20) + 'دفع آمن ومقسّط</div>' +
      '<div>' + svg('spark', 20) + 'خامات فاخرة</div>' +
      '</div><div class="ven-pp__help">' +
      (CONFIG.sizeGuide ? '<a href="' + esc(CONFIG.sizeGuide) + '">' + svg('ruler', 18) + 'جدول المقاسات</a>' : '') +
      (CONFIG.whatsapp ? '<a class="is-wa" target="_blank" rel="noopener" href="' + esc(wa) + '">' + svg('wa', 18) + 'ساعديني في اختيار المقاس</a>' : '') +
      '</div>';
    anchor.parentNode.insertBefore(box, anchor);
  }


  // ---------- القائمة الجانبية (جوال) ----------
  function mobileMenu() {
    var m = d.getElementById('mobile-menu');
    if (!m) return;
    var ul = $('ul.main-menu', m);
    if (!ul) return;
    // إخفاء شريط الصور الفارغ أعلى القائمة
    $$('li.mobile-menu-slider', ul).forEach(function (li) {
      var empty = !$$('.menu-silde', li).some(function (x) { return (x.getAttribute('data-bg') || '') !== '' || /url\(/.test(x.style.backgroundImage || ''); });
      if (empty && !li.classList.contains('ven-hidden')) li.classList.add('ven-hidden');
    });
    if (!$('.ven-mm-top', ul)) {
      var top = el('li', 'ven-mm-top');
      var sb = el('button', 'ven-mm-search', '<span>ابحثي عن عباية…</span>' + svg('search', 20));
      sb.type = 'button';
      sb.addEventListener('click', function () {
        var c = $('.close-mobile-menu', m); if (c) c.click();
        setTimeout(function () { var s = $('header .search-btn'); if (s) s.click(); }, 250);
      });
      top.appendChild(sb);
      var first = $('li:not(.mobile-menu-slider)', ul);
      ul.insertBefore(top, first || ul.firstChild);
    }
    if (!$('.ven-mm-foot', ul)) {
      var so = socials();
      var foot = el('li', 'ven-mm-foot',
        '<div class="ven-mm-foot__btns">' +
        '<button type="button" data-ven="login">' + svg('user', 18) + 'حسابي</button>' +
        '<a href="/wishlist">' + svg('heart', 18) + 'المفضلة</a>' +
        (CONFIG.whatsapp ? '<a class="is-wa" href="https://wa.me/' + esc(CONFIG.whatsapp) + '" target="_blank" rel="noopener">' + svg('wa', 18) + 'تواصلي معنا على واتساب</a>' : '') +
        '</div>' +
        (so.length ? '<div class="ven-mm-foot__social">' + so.map(function (o) { return '<a href="' + esc(o.u) + '" target="_blank" rel="noopener" aria-label="' + o.k + '">' + svg(o.k, 18) + '</a>'; }).join('') + '</div>' : ''));
      foot.addEventListener('click', function (e) {
        if (!e.target.closest('[data-ven="login"]')) return;
        var b = $('salla-user-menu .s-user-menu-login-btn, salla-user-menu button, salla-user-menu a');
        var c = $('.close-mobile-menu', m); if (c) c.click();
        setTimeout(function () { if (b) b.click(); else location.href = '/profile'; }, 250);
      });
      ul.appendChild(foot);
    }
    // صور مصغّرة + تمييز التخفيضات
    var links = $$('.sidemenu-link', ul);
    links.forEach(function (a) {
      var l = navLinks().filter(function (x) { return x.id && x.id === catId(a.getAttribute('href')); })[0];
      if (l && l.sale && !a.classList.contains('is-sale')) a.classList.add('is-sale');
    });
    if (m.classList.contains('ven-thumbs') || !$('.mm-ocd--open')) return;
    allCats(function () {
      if (m.classList.contains('ven-thumbs')) return;
      m.classList.add('ven-thumbs');
      var used = {};
      links.forEach(function (a) {
        var id = catId(a.getAttribute('href')), list = catData[id] || [];
        var p = list.filter(function (x) { return !used[x.i]; })[0];
        if (!p) Object.keys(catData).forEach(function (k) { (catData[k] || []).forEach(function (x) { if (!p && !used[x.i]) p = x; }); });
        if (!p || $('.ven-mm-thumb', a)) return;
        used[p.i] = 1;
        var im = el('img', 'ven-mm-thumb'); im.src = p.i; im.alt = ''; im.loading = 'lazy';
        a.insertBefore(im, a.firstChild);
      });
    });
  }

  // ---------- عدّاد السلة + الشريط السفلي (اختياري) ----------
  function cartCount() { var c = $('header .s-cart-summary-count'); return c ? num(txt(c)) : 0; }
  function dock() {
    var hc = $('header .s-cart-summary-count');
    if (hc) { var z = cartCount() === 0; if (hc.classList.contains('ven-zero') !== z) hc.classList.toggle('ven-zero', z); }
    if (!CONFIG.dock || !d.body) return;
    var k = d.getElementById('ven-dock2');
    if (!k) {
      k = el('nav', 'ven-dock');
      k.id = 'ven-dock2'; k.setAttribute('aria-label', 'التنقل السريع');
      k.innerHTML =
        '<a href="/" class="' + (isHome() ? 'is-active' : '') + '">' + svg('home') + '<span>الرئيسية</span></a>' +
        '<button type="button" data-ven="menu">' + svg('grid') + '<span>الأقسام</span></button>' +
        '<button type="button" data-ven="search">' + svg('search') + '<span>بحث</span></button>' +
        '<a href="/wishlist">' + svg('heart') + '<span>المفضلة</span></a>' +
        '<a href="/cart">' + svg('bag') + '<span>السلة</span><i class="ven-dock__count"></i></a>';
      k.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ven]'); if (!b) return;
        var a = b.getAttribute('data-ven');
        if (a === 'menu') { var m = $('header a.mburger'); if (m) m.click(); }
        if (a === 'search') { var s = $('header .search-btn'); if (s) s.click(); }
      });
      d.body.appendChild(k); d.body.classList.add('ven-has-dock');
    }
    var n = cartCount(), i = $('.ven-dock__count', k), v = n ? String(n) : '';
    if (i && i.textContent !== v) i.textContent = v;
  }

  // ---------- واتساب ----------
  function waBtn() {
    if (!CONFIG.floatingWa || !CONFIG.whatsapp || d.getElementById('ven-wa') || !d.body) return;
    var a = el('a', 'ven-wa', svg('wa', 26));
    a.id = 'ven-wa'; a.href = 'https://wa.me/' + CONFIG.whatsapp; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'تواصلي معنا عبر واتساب');
    d.body.appendChild(a);
  }

  // ---------- ظهور ناعم ----------
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px' }) : null;
  function reveal() {
    if (!io) return;
    $$('.app-inner > section.s-block:not([data-ven-r]), .ven-ribbon:not([data-ven-r]), .ven-services:not([data-ven-r])').forEach(function (s) {
      s.setAttribute('data-ven-r', '1');
      if (s.getBoundingClientRect().top < innerHeight) return;
      s.classList.add('ven-reveal'); io.observe(s);
    });
  }

  // ---------- التشغيل ----------
  function safe(f) { try { f(); } catch (e) { if (window.console) console.warn('[VEN]', e); } }
  function ensureAll() {
    [ensureCSS, topbar, header, trimLogo, firstBlock, bento, productSections, cards, ribbon, gallery, services, footer, product, mobileMenu, dock, waBtn, reveal].forEach(safe);
  }
  var t = 0;
  function schedule() { clearTimeout(t); t = setTimeout(ensureAll, 180); }
  function init() {
    ensureAll();
    new MutationObserver(schedule).observe(d.body, { childList: true, subtree: true });
    d.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a.mburger, [data-ven="menu"]')) setTimeout(schedule, 350); }, true);
    window.addEventListener('load', schedule);
    try { if (window.salla && salla.event && salla.event.on) salla.event.on('cart::updated', schedule); } catch (e) {}
  }
  safe(font);
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
