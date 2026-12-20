// ڤِن VEN — تطوير واجهة متجر ven-sa.com (ثيم ملاك) — الإصدار 1
// الاستخدام: تصميم المتجر ← خيارات الثيم ← JS مخصص — انسخ الملف كاملًا
// كل ما يمكن تعديله موجود في CONFIG بالأسفل (النصوص، الروابط، الرقم، المزايا)
// الخط: «ثمانية» مضمّن داخل هذا الملف وفق رخصته (لا يُستضاف كملف خط مستقل)
;(function () {
  'use strict';
  if (window.__VEN_LOADED__) return;
  window.__VEN_LOADED__ = true;

  // ================== الإعدادات (عدّل هنا) ==================
  var CONFIG = {
    cssVersion: '1',
    cssFallback: '__CSS_URL__',
    whatsapp: '966509477566',
    sizeGuide: '/page-1608522083',
    // الشريط العلوي المتحرك — اتركه [] لإخفائه
    announce: [
      'شحن سريع لجميع مناطق المملكة',
      'استبدال سهل خلال 7 أيام',
      'قسّمها على 4 دفعات مع تابي وتمارا',
      'خامات فاخرة وتفصيل يليق بك',
      'طرحة هدية مع عبايات مختارة'
    ],
    // شريط المزايا تحت البنر الأول — اتركه [] لإخفائه
    usp: [
      { icon: 'truck', t: 'شحن سريع', s: 'لكل مدن المملكة' },
      { icon: 'swap', t: 'استبدال سهل', s: 'خلال 7 أيام' },
      { icon: 'shield', t: 'دفع آمن', s: 'مدى، أبل باي، تابي، تمارا' },
      { icon: 'spark', t: 'خامات فاخرة', s: 'تفصيل بعناية' }
    ],
    // روابط الأقسام: تُقرأ تلقائيًا من قائمة المتجر، وهذه احتياطية فقط
    nav: [
      { t: 'تخفيضات', u: '/c556337608', sale: true },
      { t: 'الأكثر مبيعاً', u: '/c195413582' },
      { t: 'بكجات', u: '/c1914556522' },
      { t: 'عبايات صيفي', u: '/c1022925983' },
      { t: 'بليزر', u: '/c1198014364' },
      { t: 'عبايات شتوي', u: '/c288710301' }
    ],
    saleWords: ['تخفيض', 'تخفيضات', 'عروض', 'خصم', 'sale'],
    // عناوين صغيرة فوق أسماء الأقسام (اختياري): اسم القسم ← النص
    eyebrows: {
      'الأكثر مبيعاً': 'اختيارات عميلاتنا',
      'جميع العبايات': 'المجموعة الكاملة',
      'تخفيضات': 'لفترة محدودة',
      'بليزر': 'أناقة عصرية',
      'عبايات صيفي': 'خفيفة ومريحة'
    },
    dock: true,       // شريط الجوال السفلي
    floatingWa: true, // زر واتساب العائم
    productHelp: true // مزايا + دليل المقاسات في صفحة المنتج
  };
  // ===========================================================

  var FONT400 = '';
  var FONT700 = '';

  var d = document;
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function txt(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function num(s) { var m = String(s || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }).replace(/,/g, '').match(/[\d.]+/); return m ? parseFloat(m[0]) : 0; }
  function body(c) { return d.body && d.body.classList.contains(c); }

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
    ruler: '<path d="M3 15L15 3l6 6L9 21z"/><path d="M7 11l2 2M10 8l2 2M13 5l2 2"/>',
    arrow: '<path d="M15 6l-6 6 6 6"/>',
    wa: '<path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4.1A8 8 0 1 1 20 12z"/><path d="M9 9.5c.3 2.3 2.2 4.3 4.5 4.8l1.2-1.2 1.8.8c-.2 1-1 1.8-2 1.8A6.5 6.5 0 0 1 8 9.2c0-1 .8-1.8 1.8-2l.8 1.8z"/>'
  };
  function svg(n, sz) { return '<svg width="' + (sz || 22) + '" height="' + (sz || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || '') + '</svg>'; }

  // ---------- الخط ----------
  function font() {
    if (d.getElementById('ven-font')) return;
    var s = el('style'); s.id = 'ven-font';
    s.textContent =
      "@font-face{font-family:'Thmanyah Sans';src:url(data:font/woff2;base64," + FONT400 + ") format('woff2');font-weight:300 500;font-style:normal;font-display:swap}" +
      "@font-face{font-family:'Thmanyah Sans';src:url(data:font/woff2;base64," + FONT700 + ") format('woff2');font-weight:600 900;font-style:normal;font-display:swap}";
    (d.head || d.documentElement).appendChild(s);
  }

  // ---------- التأكد من تحديث ملف CSS ----------
  function ensureCSS() {
    if (d.getElementById('ven-css-fallback') || !d.body) return;
    var v = getComputedStyle(d.documentElement).getPropertyValue('--ven-css').trim();
    if (v === CONFIG.cssVersion) return;
    if (!/^https?:/.test(CONFIG.cssFallback)) return;
    var l = el('link'); l.id = 'ven-css-fallback'; l.rel = 'stylesheet'; l.href = CONFIG.cssFallback;
    d.head.appendChild(l);
  }

  // ---------- روابط الأقسام ----------
  var navCache = null;
  function navLinks() {
    if (navCache) return navCache;
    var out = [], seen = {};
    $$('#mobile-menu a[href*="/c"]').forEach(function (a) {
      var h = a.getAttribute('href') || '', t = txt(a);
      if (!t || !/\/c\d+/.test(h) || seen[t]) return;
      seen[t] = 1; out.push({ t: t, u: h });
    });
    if (!out.length) out = CONFIG.nav.slice();
    out.forEach(function (l) {
      l.sale = l.sale || CONFIG.saleWords.some(function (w) { return l.t.toLowerCase().indexOf(w) > -1; });
    });
    if (out.length && $$('#mobile-menu a').length) navCache = out;
    return out;
  }
  function linksHTML(cls) {
    var here = location.pathname;
    return navLinks().map(function (l) {
      var p = ''; try { p = new URL(l.u, location.href).pathname; } catch (e) {}
      var c = (l.sale ? 'is-sale ' : '') + (p && decodeURI(here).indexOf(decodeURI(p)) === 0 && p !== '/' ? 'is-active' : '');
      return '<a href="' + esc(l.u) + '" class="' + c + '">' + esc(l.t) + '</a>';
    }).join('');
  }

  // ---------- الشريط الإعلاني ----------
  function announce() {
    var h = $('header.store-header');
    if (!h || !CONFIG.announce.length || d.getElementById('ven-announce')) return;
    var items = CONFIG.announce.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
    var bar = el('div', 'ven-announce', '<div class="ven-announce__track">' + items + items + items + items + '</div>');
    bar.id = 'ven-announce'; bar.setAttribute('role', 'note');
    h.parentNode.insertBefore(bar, h);
  }

  // ---------- الهيدر ----------
  function header() {
    var inner = $('header.store-header .header-inner');
    if (!inner || $('.ven-nav', inner)) return;
    var n = el('nav', 'ven-nav container', linksHTML());
    n.setAttribute('aria-label', 'الأقسام');
    inner.appendChild(n);
  }

  // ---------- قصّ الفراغ حول الشعار تلقائيًا (أي شعار ترفعيه) ----------
  var trimBusy = {};
  function trimLogo() {
    $$('header .navbar-brand img, footer .logo-footer img, footer .footer-profile img').forEach(function (img) {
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
        if ((x1 - x0) / w > 0.9 && (y1 - y0) / h > 0.9) return; // لا يوجد فراغ يستحق القص
        var b = { x: x0 / sc, y: y0 / sc, w: (x1 - x0 + 1) / sc, h: (y1 - y0 + 1) / sc, N: H };
        try { localStorage.setItem(key, JSON.stringify(b)); } catch (e) {}
        apply(b);
        schedule();
      }).catch(function () {});
    });
  }

  // ---------- شرائح الأقسام (جوال) ----------
  function chips() {
    if (!body('index') || d.getElementById('ven-chips')) return;
    var first = $('.app-inner > section.s-block');
    if (!first) return;
    var c = el('nav', 'ven-chips', linksHTML()); c.id = 'ven-chips';
    c.setAttribute('aria-label', 'الأقسام');
    first.parentNode.insertBefore(c, first);
  }

  // ---------- شريط المزايا ----------
  function usp() {
    if (!body('index') || !CONFIG.usp.length || d.getElementById('ven-usp')) return;
    var first = $('.app-inner > section.s-block--fixed-banner') || $('.app-inner > section.s-block');
    if (!first) return;
    var wrap = el('section', 's-block ven-usp-block');
    wrap.id = 'ven-usp';
    wrap.innerHTML = '<div class="container"><div class="ven-usp">' + CONFIG.usp.map(function (u) {
      return '<div class="ven-usp__item"><span class="ven-usp__icon">' + svg(u.icon) + '</span><div><b>' + esc(u.t) + '</b><small>' + esc(u.s) + '</small></div></div>';
    }).join('') + '</div></div>';
    first.parentNode.insertBefore(wrap, first.nextSibling);
  }

  // ---------- عناوين الأقسام ----------
  function heads() {
    $$('salla-products-slider').forEach(function (sl) {
      var blk = sl.closest('section') || sl.parentNode;
      if (!blk || blk.querySelector(':scope .ven-head')) return;
      var t = sl.getAttribute('block-title') || txt($('.s-slider-block__title h2', sl));
      if (!t) return;
      var url = sl.getAttribute('display-all-url') || '';
      if (!url) {
        var src = sl.getAttribute('source'), val = sl.getAttribute('source-value');
        if (src === 'categories' && val && /^\d+$/.test(val)) url = '/c' + val;
        if (!url) { var nl = navLinks().filter(function (l) { return l.t === t; })[0]; if (nl) url = nl.u; }
      }
      var eb = CONFIG.eyebrows[t] || '';
      var h = el('div', 'ven-head',
        '<div class="ven-head__t">' + (eb ? '<span class="ven-head__eyebrow">' + esc(eb) + '</span>' : '') + '<h2>' + esc(t) + '</h2></div>' +
        (url ? '<a class="ven-more" href="' + esc(url) + '">عرض الكل ' + svg('arrow', 16) + '</a>' : ''));
      sl.parentNode.insertBefore(h, sl);
    });
  }

  // ---------- بطاقات المنتجات ----------
  function cards() {
    $$('custom-salla-product-card, salla-product-card').forEach(function (c) {
      if (c.style.borderColor) c.style.borderColor = '';
      var box = $('.s-product-card-image', c);
      if (!box) return;
      var img = $('img', box);
      if (img && img.style.aspectRatio) img.style.aspectRatio = '';
      var now = num(txt($('.s-product-card-sale-price .s-product-card-price', c)) || txt($('.s-product-card-price', c)));
      var was = num(txt($('.s-product-card-price-before', c)));
      var b = $('.ven-off', box);
      if (was > now && now > 0) {
        var p = Math.round((1 - now / was) * 100), label = 'خصم ' + p + '%';
        if (p < 1) return;
        if (!b) { b = el('span', 'ven-off'); box.appendChild(b); }
        if (b.textContent !== label) b.textContent = label;
      } else if (b) b.remove();
    });
  }

  // ---------- صفحة المنتج ----------
  function product() {
    if (!body('product-single') || !CONFIG.productHelp || d.getElementById('ven-pp')) return;
    var anchor = $('.s-product-tabs') || $('form.product-form');
    if (!anchor) return;
    var name = txt($('.main-content h1')) || d.title;
    var wa = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent('مرحبًا، أحتاج مساعدة في اختيار المقاس لـ: ' + name + '\n' + location.href);
    var box = el('div', 'ven-pp');
    box.id = 'ven-pp';
    box.innerHTML =
      '<div class="ven-pp__trust">' +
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

  // ---------- شريط الجوال السفلي ----------
  function cartCount() {
    var c = $('header .s-cart-summary-count');
    return c ? num(txt(c)) : 0;
  }
  function dock() {
    var hc = $('header .s-cart-summary-count');
    if (hc) { var z = cartCount() === 0; if (hc.classList.contains('ven-zero') !== z) hc.classList.toggle('ven-zero', z); }
    if (!CONFIG.dock || !d.body) return;
    var k = d.getElementById('ven-dock');
    if (!k) {
      var p = location.pathname, home = p === '/' || p === '' || body('index');
      k = el('nav', 'ven-dock');
      k.id = 'ven-dock'; k.setAttribute('aria-label', 'التنقل السريع');
      k.innerHTML =
        '<a href="/" class="' + (home ? 'is-active' : '') + '">' + svg('home') + '<span>الرئيسية</span></a>' +
        '<button type="button" data-ven="menu" class="' + (body('product-index') ? 'is-active' : '') + '">' + svg('grid') + '<span>الأقسام</span></button>' +
        '<button type="button" data-ven="search">' + svg('search') + '<span>بحث</span></button>' +
        '<a href="/cart">' + svg('bag') + '<span>السلة</span><i class="ven-dock__count"></i></a>' +
        '<button type="button" data-ven="user">' + svg('user') + '<span>حسابي</span></button>';
      k.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ven]');
        if (!b) return;
        var a = b.getAttribute('data-ven');
        if (a === 'menu') { var m = $('header a.mburger'); if (m) m.click(); }
        if (a === 'search') { var s = $('header .search-btn'); if (s) s.click(); }
        if (a === 'user') {
          var u = $('salla-user-menu .s-user-menu-trigger, salla-user-menu button, header .s-user-menu-login-btn');
          if (u) u.click(); else location.href = '/profile';
        }
      });
      d.body.appendChild(k);
      d.body.classList.add('ven-has-dock');
    }
    var n = String(cartCount()), i = $('.ven-dock__count', k);
    if (i.getAttribute('data-n') !== n) { i.setAttribute('data-n', n); i.textContent = n === '0' ? '' : n; }
  }

  // ---------- واتساب ----------
  function waBtn() {
    if (!CONFIG.floatingWa || !CONFIG.whatsapp || d.getElementById('ven-wa') || !d.body) return;
    var a = el('a', 'ven-wa', svg('wa', 26));
    a.id = 'ven-wa'; a.href = 'https://wa.me/' + CONFIG.whatsapp; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'تواصلي معنا عبر واتساب');
    d.body.appendChild(a);
  }

  // ---------- ظهور ناعم للأقسام ----------
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function reveal() {
    if (!io) return;
    $$('.app-inner > section.s-block:not([data-ven-r])').forEach(function (s) {
      s.setAttribute('data-ven-r', '1');
      var r = s.getBoundingClientRect();
      if (r.top < innerHeight) return; // الظاهر من البداية لا يتحرك
      s.classList.add('ven-reveal'); io.observe(s);
    });
  }

  // ---------- التشغيل ----------
  function safe(f) { try { f(); } catch (e) { if (window.console) console.warn('[VEN]', f.name, e); } }
  function ensureAll() {
    [ensureCSS, announce, header, trimLogo, chips, usp, heads, cards, product, dock, waBtn, reveal].forEach(safe);
  }
  var t = 0;
  function schedule() { clearTimeout(t); t = setTimeout(ensureAll, 200); }
  function init() {
    ensureAll();
    new MutationObserver(schedule).observe(d.body, { childList: true, subtree: true });
    window.addEventListener('load', schedule);
    try { if (window.salla && salla.event && salla.event.on) salla.event.on('cart::updated', schedule); } catch (e) {}
  }
  safe(font);
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
