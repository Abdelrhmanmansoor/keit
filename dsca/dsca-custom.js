/* =====================================================================
   DSCA — Winter 2026 behaviour layer for Salla
   Paste into: Salla dashboard > Store design > Theme settings > Custom JS
   ===================================================================== */
(function () {
  'use strict';
  if (window.__dscaInit) return; window.__dscaInit = true;

  var HIDE_IDS = ['c182930321', 'c917146003'];            // مواليد، أكواب
  var OFFER_END = new Date('2026-12-31T23:59:59+03:00');  // نهاية عروض 2026 بتوقيت الرياض
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* 1) إخفاء تصنيفات مواليد وأكواب من كل مكان (قوائم، شبكات، فوتر) */
  function hideCategories() {
    HIDE_IDS.forEach(function (id) {
      $$('a[href*="' + id + '"]').forEach(function (a) {
        var host = a.closest('li, .swiper-slide, .s-block--fixed-banner .container > *') || a;
        if (!host.classList.contains('dsca-hide')) host.classList.add('dsca-hide');
      });
    });
    $$('.home-sec-10 .swiper').forEach(function (s) { if (s.swiper) s.swiper.update(); });
  }

  /* 2) حالة الهيدر عند التمرير */
  function onScroll() { document.body.classList.toggle('dsca-scrolled', window.scrollY > 60); }

  /* 3) عداد عروض نهاية 2026 داخل الهيرو */
  function mountCountdown() {
    var host = $('[id^="fullscreen-banner-"] .floating_text');
    if (!host || $('.dsca-count', host)) return;
    if (Date.now() > OFFER_END) return;
    var box = document.createElement('div'); box.className = 'dsca-count'; host.appendChild(box);
    (function tick() {
      var d = Math.max(0, OFFER_END - Date.now());
      var v = [Math.floor(d / 864e5), Math.floor(d / 36e5) % 24, Math.floor(d / 6e4) % 60, Math.floor(d / 1e3) % 60];
      var l = ['يوم', 'ساعة', 'دقيقة', 'ثانية'];
      box.innerHTML = v.map(function (n, i) { return '<div><b>' + String(n).padStart(2, '0') + '</b><i>' + l[i] + '</i></div>'; }).join('');
      if (d > 0) setTimeout(tick, 1000); else box.remove();
    })();
  }

  /* 4) زر إيقاف/تشغيل فيديو الهيرو + احترام تقليل الحركة */
  function mountVideoControl() {
    var v = $('[id^="fullscreen-banner-"] video'); if (!v || $('.dsca-vbtn')) return;
    var wrap = v.closest('.swiper-slide') || v.parentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.pause(); }
    var b = document.createElement('button'); b.className = 'dsca-vbtn'; b.type = 'button';
    b.setAttribute('aria-label', 'إيقاف أو تشغيل الفيديو');
    var sync = function () { b.textContent = v.paused ? '▶' : '❚❚'; };
    b.addEventListener('click', function () { v.paused ? v.play() : v.pause(); sync(); });
    wrap.appendChild(b); sync();
  }

  /* 5) صور مصغرة للتصنيفات داخل القوائم (من صور تصنيفات الشتاء في الرئيسية) */
  var KEY = 'dsca_cat_thumbs';
  function catId(h) { var m = /c(\d+)(?:[/?#]|$)/.exec(h || ''); return m && m[1]; }
  function collectThumbs() {
    var map = {}; try { map = JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch (e) {}
    $$('.home-sec-2 a, .home-sec-10 a').forEach(function (a) {
      var img = a.querySelector('img'); var id = catId(a.getAttribute('href'));
      var src = img && (img.currentSrc || img.src); if (id && src && !/^data:/.test(src)) map[id] = src;
    });
    try { sessionStorage.setItem(KEY, JSON.stringify(map)); } catch (e) {}
    return map;
  }
  function decorateMenus() {
    var map = collectThumbs();
    $$('#mobile-menu a[href], .main-menu .sub-menu a[href], .store-header .sub-menu a[href]').forEach(function (a) {
      if (a.querySelector('.dsca-thumb')) return;
      var src = map[catId(a.getAttribute('href'))]; if (!src) return;
      var i = new Image(); i.className = 'dsca-thumb'; i.alt = ''; i.loading = 'lazy'; i.src = src;
      a.insertBefore(i, a.firstChild);
    });
  }

  /* 6) ظهور الأقسام تدريجيا عند التمرير */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('dsca-in'); io.unobserve(e.target); } });
  }, { threshold: .08 }) : null;
  function reveal() {
    if (!io) return;
    $$('main .s-block, #dsca-products').forEach(function (s) {
      if (s.classList.contains('dsca-rv') || /^fullscreen-banner-/.test(s.id)) return;
      s.classList.add('dsca-rv'); io.observe(s);
    });
  }

  function run() { hideCategories(); mountCountdown(); mountVideoControl(); decorateMenus(); reveal(); }

  document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', function () { run(); setTimeout(run, 1200); setTimeout(run, 3000); });
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  // سلة تبني المكونات متأخرا: نراقب التغييرات ونعيد التطبيق بخفة
  var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(run, 250); })
    .observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState !== 'loading') run();
})();

/* =====================================================================
   VIBE LAYER v2 — glass hero cards, community curve strip, footer stickers
   ===================================================================== */
(function () {
  'use strict';
  if (window.__dscaVibe) return; window.__dscaVibe = true;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var isHome = /^\/(ar|en)?\/?$/.test(location.pathname);

  /* بطاقتان زجاجيتان داخل الهيرو: عرض + منتج مختار */
  function glassCards() {
    var slide = $('[id^="fullscreen-banner-"] .swiper-slide'); if (!slide || $('.dsca-glass', slide)) return;
    var card = $('custom-salla-product-card .product-block__thumb img'); var root = card && card.closest('custom-salla-product-card');
    var a = document.createElement('div'); a.className = 'dsca-glass a';
    a.innerHTML = '<small>عروض نهاية 2026</small><b>حتى 40%</b><small>على أزياء الشتاء</small>';
    slide.appendChild(a);
    if (!root) return;
    var link = $('a.product-title', root) || $('a', root);
    var title = ($('.title', root) || {}).textContent || '';
    var price = ($('.price-wrapper .text-lg', root) || {}).textContent || '';
    var b = document.createElement('a'); b.className = 'dsca-glass b'; b.href = link ? link.href : '#';
    var img = new Image(); img.src = card.currentSrc || card.src; img.alt = '';
    var t = document.createElement('div'); var s = document.createElement('strong'); s.textContent = title.trim().slice(0, 60);
    var e = document.createElement('em'); e.textContent = price.trim();
    t.appendChild(s); t.appendChild(e); b.appendChild(img); b.appendChild(t); slide.appendChild(b);
  }

  /* شريط المجتمع المقوّس: صور من منتجات المتجر نفسها */
  function community() {
    if (!isHome || $('.dsca-community')) return;
    var footer = $('footer.store-footer'); if (!footer) return;
    var imgs = []; $$('.product-block__thumb img').forEach(function (i) {
      var s = i.currentSrc || i.src; if (s && !/^data:/.test(s) && imgs.indexOf(s) < 0) imgs.push(s);
    });
    if (imgs.length < 5) return;
    imgs = imgs.slice(0, 7); var mid = (imgs.length - 1) / 2;
    var sec = document.createElement('section'); sec.className = 'dsca-community s-block';
    sec.innerHTML = '<div class="kicker">JOIN THE COMMUNITY</div><h2>كن جزءًا من عائلة دسكا</h2><div class="dsca-curve"></div>' +
      '<div class="cta"><a class="dark" href="https://www.instagram.com/dsca.sa" target="_blank" rel="noopener">تابعنا على إنستغرام ↗</a>' +
      '<a class="light" href="#main-content" onclick="window.scrollTo({top:0,behavior:\'smooth\'});return false">تسوّق التشكيلة</a></div>';
    var row = $('.dsca-curve', sec);
    imgs.forEach(function (src, k) {
      var tile = document.createElement('div'); tile.className = 'tile';
      tile.style.setProperty('--i', (k - mid).toFixed(1)); tile.style.setProperty('--d', Math.abs(k - mid).toFixed(1));
      var im = new Image(); im.src = src; im.alt = ''; im.loading = 'lazy'; tile.appendChild(im); row.appendChild(tile);
    });
    footer.parentNode.insertBefore(sec, footer);
  }

  /* ملصقات الفوتر */
  function stickers() {
    var f = $('footer.store-footer'); if (!f || $('.dsca-stk', f)) return;
    [['s1', '☺'], ['s2', 'شتاء ٢٠٢٦'], ['s3', '♥'], ['s4', 'DSCA ✦'], ['s5', '❄']].forEach(function (x) {
      var s = document.createElement('span'); s.className = 'dsca-stk ' + x[0]; s.textContent = x[1]; s.setAttribute('aria-hidden', 'true'); f.appendChild(s);
    });
  }

  function run() { community(); } /* hero glass cards removed: keep the hero clean */
  window.addEventListener('load', function () { run(); setTimeout(run, 1500); setTimeout(run, 3500); });
  if (document.readyState === 'complete') { run(); setTimeout(run, 1500); setTimeout(run, 3500); }
})();

/* =====================================================================
   PRODUCT PAGE — savings pill + trust row (read from the page, nothing invented)
   ===================================================================== */
(function () {
  'use strict';
  if (window.__dscaPdp) return; window.__dscaPdp = true;
  function num(t) { var m = String(t || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/,/g, '').match(/\d+(\.\d+)?/); return m ? parseFloat(m[0]) : NaN; }
  function pdp() {
    try {
      if (!document.body.classList.contains('product-single')) return;
      var outer = document.querySelector('.p-price-outer'); if (!outer) return;
      if (!outer.querySelector('.dsca-save')) {
        var now = num((outer.querySelector('.p-price') || {}).textContent), was = num((outer.querySelector('.line-through') || {}).textContent);
        if (now > 0 && was > now) {
          var s = document.createElement('span'); s.className = 'dsca-save'; s.textContent = 'وفّر ' + Math.round((1 - now / was) * 100) + '%'; outer.appendChild(s);
        }
      }
      if (!document.querySelector('.dsca-trust')) {
        var t = document.createElement('div'); t.className = 'dsca-trust';
        t.innerHTML = '<div><b>✦</b>جودة مختارة بعناية</div><div><b>➜</b>توصيل سريع وآمن</div><div><b>☺</b>تجربة شراء سهلة</div>';
        outer.parentNode.insertBefore(t, outer.nextSibling);
      }
    } catch (e) { /* never break the store */ }
  }
  window.addEventListener('load', function () { pdp(); setTimeout(pdp, 1500); setTimeout(pdp, 3500); });
  if (document.readyState === 'complete') { pdp(); setTimeout(pdp, 1500); setTimeout(pdp, 3500); }
})();
/* =====================================================================
   DSCA HOME v3 — extra home sections (built from the store's own data)
   trust strip · category bento · winter editorial · offer band · steps · FAQ
   ===================================================================== */
(function () {
  'use strict';
  if (window.__dscaHome3) return; window.__dscaHome3 = true;
  var WINTER = '/ar/-/c1750774949';
  var END = new Date('2026-12-31T23:59:59+03:00');
  var CSS = [
    ':root{--h3-ivory:var(--dsca-ivory,#F6F1E9);--h3-paper:var(--dsca-paper,#FBF8F3);--h3-sand:var(--dsca-sand,#E8DFD0);--h3-cocoa:var(--dsca-cocoa,#3B2F28);--h3-ink:var(--dsca-ink,#1E1814);--h3-line:var(--dsca-line,rgba(59,47,40,.12));--h3-card:var(--dsca-card,#fff);--h3-pill:var(--dsca-pill,#EFEAE3);--h3-serif:var(--dsca-serif,"Thmanyah Serif Display","Thmanyah Sans",serif);--h3-ease:cubic-bezier(.22,.8,.2,1)}',
    '.h3-wrap{max-width:1280px;margin:0 auto;padding:0 16px}',
    '.h3-sec{margin:clamp(40px,7vw,96px) 0}',
    '.h3-head{display:flex;align-items:end;justify-content:space-between;gap:16px;margin-bottom:22px}',
    '.h3-eyebrow{display:inline-block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--h3-cocoa);opacity:.6;margin-bottom:8px}',
    '.h3-title{font-family:var(--h3-serif);font-weight:500;font-size:clamp(28px,4.2vw,54px);line-height:1.12;color:var(--h3-ink);margin:0}',
    '.h3-link{flex:none;display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 8px 0 20px;border-radius:99px;background:var(--h3-ink);color:var(--h3-paper)!important;font-weight:700;font-size:14px;text-decoration:none!important;transition:transform .4s var(--h3-ease)}',
    '[dir=rtl] .h3-link{padding:0 20px 0 8px}',
    '.h3-link i{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--h3-paper);color:var(--h3-ink);font-style:normal}',
    '.h3-link:hover{transform:translateY(-2px)}',
    '.h3-link.ghost{background:transparent;color:var(--h3-ink)!important;border:1px solid var(--h3-line)}',
    '.h3-link.ghost i{background:var(--h3-ink);color:var(--h3-paper)}',
    /* trust strip */
    '.h3-usp{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:18px}',
    '.h3-usp div{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:22px;background:var(--h3-card);border:1px solid var(--h3-line)}',
    '.h3-usp b{display:grid;place-items:center;flex:none;width:42px;height:42px;border-radius:14px;background:var(--h3-pill);color:var(--h3-cocoa);font-size:18px}',
    '.h3-usp strong{display:block;font-size:14px;color:var(--h3-ink)}.h3-usp span{font-size:12px;color:var(--h3-cocoa);opacity:.7}',
    '@media(max-width:860px){.h3-usp{grid-template-columns:repeat(2,1fr);gap:8px}.h3-usp div{padding:12px;gap:8px}.h3-usp b{display:none}.h3-usp strong{font-size:13px}.h3-usp span{font-size:11px}.h3-head{flex-direction:column;align-items:flex-start}}',
    /* bento */
    '.h3-bento{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(2,clamp(190px,22vw,300px));gap:12px}',
    '.h3-tile{position:relative;overflow:hidden;border-radius:30px;background:var(--h3-sand) center/cover no-repeat;text-decoration:none!important;isolation:isolate}',
    '.h3-tile::before{content:"";position:absolute;inset:0;background:inherit;background-size:cover;background-position:center;transition:transform 1.2s var(--h3-ease);z-index:-1}',
    '.h3-tile:hover::before{transform:scale(1.06)}',
    '.h3-tile::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(20,14,10,.62));z-index:0}',
    '.h3-tile .lbl{position:absolute;inset-inline:14px;bottom:14px;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:10px;color:#fff}',
    '.h3-tile .lbl b{font-family:var(--h3-serif);font-weight:500;font-size:clamp(18px,2vw,28px)}',
    '.h3-tile .lbl i{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.22);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font-style:normal;transition:background .3s}',
    '.h3-tile:hover .lbl i{background:#fff;color:#111}',
    '.h3-tile:nth-child(1){grid-column:span 2;grid-row:span 2}',
    '@media(max-width:767px){.h3-bento{grid-template-columns:1fr 1fr;grid-template-rows:none;grid-auto-rows:170px}.h3-tile:nth-child(1){grid-column:span 2;grid-row:span 2}.h3-tile{border-radius:24px}}',
    /* editorial */
    '.h3-edit{display:grid;grid-template-columns:1.1fr 1fr;gap:clamp(18px,3vw,40px);align-items:center;padding:clamp(18px,3vw,36px);border-radius:40px;background:var(--h3-card);border:1px solid var(--h3-line)}',
    '.h3-collage{display:grid;grid-template-columns:1.3fr 1fr;grid-template-rows:1fr 1fr;gap:10px;height:clamp(320px,38vw,520px)}',
    '.h3-collage div{border-radius:26px;background:var(--h3-pill) center/cover no-repeat}',
    '.h3-collage div:first-child{grid-row:span 2}',
    '.h3-edit p{font-size:16px;line-height:1.9;color:var(--h3-cocoa);opacity:.85;margin:16px 0 22px}',
    '.h3-edit .acts{display:flex;flex-wrap:wrap;gap:10px}',
    '.h3-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px}',
    '.h3-chips a{padding:8px 14px;border-radius:99px;background:var(--h3-pill);color:var(--h3-cocoa)!important;font-size:13px;text-decoration:none!important;transition:background .3s}',
    '.h3-chips a:hover{background:var(--h3-sand)}',
    '@media(max-width:860px){.h3-edit{grid-template-columns:1fr;border-radius:30px}.h3-collage{height:340px}}',
    /* offer band */
    '.h3-offer{position:relative;overflow:hidden;border-radius:40px;padding:clamp(28px,5vw,64px);background:radial-gradient(90% 120% at 90% 0%,var(--h3-card) 0%,var(--h3-paper) 45%,var(--h3-sand) 100%);border:1px solid var(--h3-line);color:var(--h3-ink);display:grid;grid-template-columns:1.2fr 1fr;gap:28px;align-items:center}',
    '.h3-offer::after{content:"2026";position:absolute;inset-inline-start:-6px;bottom:-.26em;font-family:var(--h3-serif);font-size:clamp(120px,20vw,280px);line-height:1;color:transparent;-webkit-text-stroke:1px rgba(154,122,87,.28);pointer-events:none}',
    '.h3-offer .h3-title{color:var(--h3-ink)}.h3-offer .h3-eyebrow{color:#9A7A57;opacity:1}',
    '.h3-offer p{color:var(--h3-cocoa);opacity:.8;margin:12px 0 22px;line-height:1.8}',
    '.h3-clock{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;position:relative;z-index:1}',
    '.h3-clock div{padding:18px 6px;border-radius:24px;text-align:center;background:var(--h3-card);border:1px solid var(--h3-line);box-shadow:0 18px 40px -30px rgba(59,47,40,.45)}',
    '.h3-clock b{display:block;font-family:var(--h3-serif);font-weight:500;font-size:clamp(30px,4vw,52px);line-height:1;font-variant-numeric:tabular-nums}',
    '.h3-clock span{font-size:12px;color:var(--h3-cocoa);opacity:.7}',
    '@media(max-width:860px){.h3-offer{grid-template-columns:1fr;border-radius:30px}}',
    /* steps */
    '.h3-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;counter-reset:st}',
    '.h3-steps div{position:relative;padding:26px 22px;border-radius:30px;background:var(--h3-pill);counter-increment:st;overflow:hidden}',
    '.h3-steps div::before{content:"0" counter(st);display:block;font-family:var(--h3-serif);font-size:44px;line-height:1;color:var(--h3-cocoa);opacity:.35;margin-bottom:18px}',
    '.h3-steps strong{display:block;font-size:18px;color:var(--h3-ink);margin-bottom:6px}.h3-steps span{font-size:14px;line-height:1.8;color:var(--h3-cocoa);opacity:.8}',
    '@media(max-width:767px){.h3-steps{grid-template-columns:1fr}}',
    /* faq */
    '.h3-faq{display:grid;grid-template-columns:1fr 1.4fr;gap:clamp(18px,4vw,60px);align-items:start}',
    '.h3-faq details{border-bottom:1px solid var(--h3-line);padding:18px 0}',
    '.h3-faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:17px;font-weight:700;color:var(--h3-ink)}',
    '.h3-faq summary::-webkit-details-marker{display:none}',
    '.h3-faq summary::after{content:"+";flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--h3-pill);color:var(--h3-cocoa);font-size:20px;transition:transform .35s var(--h3-ease)}',
    '.h3-faq details[open] summary::after{transform:rotate(45deg)}',
    '.h3-faq details p{margin:12px 0 0;line-height:1.9;color:var(--h3-cocoa);opacity:.85}',
    '@media(max-width:860px){.h3-faq{grid-template-columns:1fr}}',
    /* reveal */
    '.h3-chapter{position:relative;margin:clamp(48px,8vw,110px) 0 0;height:clamp(200px,26vw,340px);display:grid;place-items:center;overflow:hidden;text-align:center;background:radial-gradient(60% 120% at 85% -10%,rgba(255,255,255,.6),transparent 60%),radial-gradient(50% 90% at 10% 110%,rgba(154,122,87,.35),transparent 70%),linear-gradient(135deg,#E3D5C1 0%,#D2BEA2 55%,#C4AB89 100%)}',
    '.h3-chapter::before{content:"DSCA";position:absolute;inset-inline-end:-2%;bottom:-.3em;font-family:var(--h3-serif);font-size:clamp(140px,22vw,340px);line-height:1;color:transparent;-webkit-text-stroke:1px rgba(59,47,40,.14);direction:ltr;pointer-events:none}',
    '.h3-chapter__in{position:relative;transform:translateY(-22px)}',
    '.h3-chapter span{display:inline-block;font-size:13px;letter-spacing:.06em;color:#6a4b36;margin-bottom:10px}',
    '.h3-chapter h2{margin:0;font-family:var(--h3-serif);font-weight:500;font-size:clamp(46px,8.5vw,120px);line-height:1;color:#1E1814}',
    '.h3-sheet{position:relative;z-index:2;margin-top:-56px!important;background:var(--h3-ivory);border-radius:44px 44px 0 0;padding-top:30px}',
    '@media(max-width:767px){.h3-chapter{height:210px}.h3-chapter__in{transform:translateY(-16px)}.h3-sheet{margin-top:-36px!important;border-radius:28px 28px 0 0;padding-top:20px}}',
    '.h3-in{opacity:0;transform:translateY(26px);transition:opacity .9s var(--h3-ease),transform .9s var(--h3-ease)}.h3-in.on{opacity:1;transform:none}',
    '@media(prefers-reduced-motion:reduce){.h3-in{opacity:1;transform:none;transition:none}.h3-tile::before{transition:none}}'
  ].join('\n');

  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function bg(node) { var m = (node && node.style.backgroundImage || '').match(/url\(["']?(.*?)["']?\)/); return m ? m[1] : ''; }
  function sec(cls, inner) { return el('<section class="h3-sec h3-in ' + cls + '"><div class="h3-wrap">' + inner + '</div></section>'); }
  function after(ref, node) { ref.parentNode.insertBefore(node, ref.nextSibling); return node; }
  function link(href, txt, ghost) { return '<a class="h3-link' + (ghost ? ' ghost' : '') + '" href="' + href + '">' + txt + '<i>↖</i></a>'; }

  function build() {
    var main = document.querySelector('main'); if (!main || !document.querySelector('[id^="fullscreen-banner-"]')) return false; // home only
    if (document.querySelector('.h3-usp')) return true;
    if (!document.getElementById('dsca-h3-css')) { var st = document.createElement('style'); st.id = 'dsca-h3-css'; st.textContent = CSS; document.head.appendChild(st); }
    var heroEl = document.querySelector('[id^="fullscreen-banner-"]'); var heroTop = heroEl; while (heroTop && heroTop.parentElement && heroTop.parentElement !== main) heroTop = heroTop.parentElement;
    var marquee = main.querySelector('.s-block--animated-ads') || heroTop;

    // 1. trust strip — only features the store really shows (mada / Apple Pay, Tamara & Tabby, cashback, WhatsApp)
    var usp = el('<div class="h3-wrap h3-in"><div class="h3-usp">' +
      '<div><b>◈</b><p><strong>دفع آمن</strong><span>مدى وApple Pay والبطاقات</span></p></div>' +
      '<div><b>◔</b><p><strong>قسّمها على دفعات</strong><span>تمارا وتابي</span></p></div>' +
      '<div><b>↺</b><p><strong>كاش باك</strong><span>على مشترياتك المؤهلة</span></p></div>' +
      '<div><b>✆</b><p><strong>نسمعك على واتساب</strong><span>للمقاسات والطلبات الخاصة</span></p></div>' +
      '</div></div>');
    after(marquee, usp);

    // 1b. about statement — the store's own tagline (as written in its footer)
    (function(){
      var ab = sec('h3-about', '<div><span class="h3-eyebrow">عن دسكا</span></div><div><blockquote>هوية سعودية. <span>أسلوب يتجاوز المألوف.</span></blockquote></div>');
      after(usp, ab);
    })();

    // 2. category bento from the "shop by look" block
    var s2 = main.querySelector('.home-sec-2');
    if (s2) {
      var seen = {}, tiles = [];
      s2.querySelectorAll('a[href*="/c"]').forEach(function (a) {
        var h = a.getAttribute('href'); if (seen[h]) return; seen[h] = 1;
        var img = bg(a.querySelector('[style*="background"]')) || ((a.querySelector('img') || {}).src || '');
        var t = (a.textContent || '').trim(); if (t) tiles.push({ h: h, t: t, img: img });
      });
      if (tiles.length >= 4) {
        var html = tiles.slice(0, 5).map(function (x) {
          return '<a class="h3-tile" href="' + x.h + '" style="background-image:url(\'' + x.img + '\')"><span class="lbl"><b>' + x.t + '</b><i>↖</i></span></a>';
        }).join('');
        var bento = sec('h3-cats', '<div class="h3-head"><div><span class="h3-eyebrow">شتاء 2026</span><h2 class="h3-title">تسوّق حسب الإطلالة</h2></div>' + link(WINTER, 'كل الشتاء') + '</div><div class="h3-bento">' + html + '</div>');
        s2.parentNode.insertBefore(bento, s2); s2.style.setProperty('display', 'none', 'important');
      }
    }

    // 3. editorial with real product photos
    var pics = []; document.querySelectorAll('custom-salla-product-card .product-block__thumb img').forEach(function (i) {
      var s = i.currentSrc || i.src; if (s && pics.indexOf(s) < 0 && !/form-builder|placeholder/.test(s)) pics.push(s);
    });
    var firstOffer = main.querySelector('[id^="best-offers"], .s-block--best-offers, .s-block--enhanced-slider, .aali-tabs-host, salla-products-slider');
    if (pics.length >= 3 && firstOffer) {
      var chips = (s2 ? [].slice.call(s2.querySelectorAll('a[href*="/c"]')) : []).filter(function (a, i, arr) { return arr.findIndex(function (b) { return b.getAttribute('href') === a.getAttribute('href'); }) === i; })
        .map(function (a) { return '<a href="' + a.getAttribute('href') + '">' + a.textContent.trim() + '</a>'; }).join('');
      var ed = sec('h3-editorial', '<div class="h3-edit"><div class="h3-collage">' + pics.slice(0, 3).map(function (p) { return '<div style="background-image:url(\'' + p + '\')"></div>'; }).join('') +
        '</div><div><span class="h3-eyebrow">مختارات الشتاء</span><h2 class="h3-title">دفء يومي،<br>بتفاصيل هادئة</h2>' +
        '<p>هوديات وسديريات وأطقم رياضية مختارة لموسم الشتاء — قصّات مريحة وخامات دافئة وألوان تتنسّق مع بعضها، لك وللي تحب.</p>' +
        '<div class="acts">' + link(WINTER, 'تسوّق المجموعة') + link('/ar/-/c822568439', 'إطلالات الكابلز', true) + '</div>' +
        '<div class="h3-chips">' + chips + '</div></div></div>');
      firstOffer.parentNode.insertBefore(ed, firstOffer);
    }

    // 4. offer band with countdown, after the 2nd product slider
    var offers = main.querySelectorAll('[id^="best-offers"], .s-block--best-offers, .s-block--enhanced-slider, .aali-tabs-host');
    var ref = offers[1] || offers[0];
    if (ref && Date.now() < END) {
      var band = sec('h3-offerwrap', '<div class="h3-offer"><div style="position:relative;z-index:1"><span class="h3-eyebrow">عروض نهاية 2026</span>' +
        '<h2 class="h3-title">عروض الشتاء<br>قبل نهاية السنة</h2><p>الأسعار المخفّضة على تشكيلة الشتاء متاحة حتى 31 ديسمبر 2026.</p>' + link(WINTER, 'تسوّق العروض') + '</div>' +
        '<div class="h3-clock"><div><b data-u="d">00</b><span>يوم</span></div><div><b data-u="h">00</b><span>ساعة</span></div><div><b data-u="m">00</b><span>دقيقة</span></div><div><b data-u="s">00</b><span>ثانية</span></div></div></div>');
      after(ref, band);
      var tick = function () {
        var t = Math.max(0, END - Date.now()), v = { d: Math.floor(t / 864e5), h: Math.floor(t / 36e5) % 24, m: Math.floor(t / 6e4) % 60, s: Math.floor(t / 1e3) % 60 };
        band.querySelectorAll('[data-u]').forEach(function (b) { b.textContent = String(v[b.getAttribute('data-u')]).padStart(2, '0'); });
      };
      tick(); setInterval(tick, 1000);
    }

    // 4b. chapter banner (idea from malatha.sa): big title band, products slide up over it on a rounded sheet
    (function(){
      var target = main.querySelector('.aali-tabs-host') || main.querySelector('[id^="best-offers"], .s-block--best-offers');
      if (!target || main.querySelector('.h3-chapter')) return;
      var ch = el('<section class="h3-chapter" aria-hidden="false"><div class="h3-chapter__in"><span>شتاء 2026</span><h2>تشكيلة الشتاء</h2></div></section>');
      target.parentNode.insertBefore(ch, target);
      target.classList.add('h3-sheet');
    })();

    // 5. steps + 6. FAQ, before the features block (or at the end of main)
    var anchor = main.querySelector('.s-block--features') || main.lastElementChild;
    var steps = sec('h3-how', '<div class="h3-head"><div><span class="h3-eyebrow">طريقة الطلب</span><h2 class="h3-title">طلبك في ثلاث خطوات</h2></div></div><div class="h3-steps">' +
      '<div><strong>اختر إطلالتك</strong><span>تصفّح الشتاء حسب الفئة: هوديات، سديريات، أطقم رياضية أو كابلز.</span></div>' +
      '<div><strong>حدّد اللون والمقاس</strong><span>كل منتج فيه ألوانه ودليل المقاسات، ولو احترت راسلنا على واتساب.</span></div>' +
      '<div><strong>ادفع كما يناسبك</strong><span>مدى أو Apple Pay أو البطاقة، أو قسّم المبلغ مع تمارا وتابي.</span></div></div>');
    var faq = sec('h3-faqwrap', '<div class="h3-faq"><div><span class="h3-eyebrow">أسئلة شائعة</span><h2 class="h3-title">أسئلة تهمّك</h2><div style="margin-top:22px">' + link(WINTER, 'ابدأ التسوّق') + '</div></div><div>' +
      '<details open><summary>كيف أعرف المقاس المناسب؟</summary><p>في صفحة كل منتج دليل للمقاسات. لو كنت بين مقاسين أو تبغى رأي، تواصل معنا على واتساب ونساعدك تختار.</p></details>' +
      '<details><summary>هل أقدر أقسّط المبلغ؟</summary><p>نعم، يتوفر الدفع بالتقسيط عبر تمارا وتابي، وتظهر تفاصيل الأقساط في صفحة المنتج وعند الدفع.</p></details>' +
      '<details><summary>متى تنتهي عروض الشتاء؟</summary><p>عروض نهاية 2026 مستمرة حتى 31 ديسمبر 2026.</p></details>' +
      '<details><summary>هل يوجد تصميم أو طباعة حسب الطلب؟</summary><p>نعم، قسم «طباعة حسب الطلب» يتيح لك منتجات بتصميمك أو شعار ناديك.</p></details>' +
      '</div></div>');
    anchor.parentNode.insertBefore(steps, anchor); anchor.parentNode.insertBefore(faq, anchor);

    // reveal
    var els = document.querySelectorAll('.h3-in');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
      els.forEach(function (n) { io.observe(n); });
    } else els.forEach(function (n) { n.classList.add('on'); });
    return true;
  }

  function run() { try { build(); } catch (e) { /* never break the store */ } }
  // wait for Salla web components + lazy product cards
  var tries = 0, iv = setInterval(function () {
    tries++;
    var ready = document.querySelector('.home-sec-2 [style*="background"]') && document.querySelector('custom-salla-product-card .product-block__thumb img');
    if (ready || tries > 20) { clearInterval(iv); run(); }
  }, 500);
})();
