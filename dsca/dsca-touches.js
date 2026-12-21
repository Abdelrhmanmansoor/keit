/* DSCA touches — small additions on top of dsca-w26-v2 (does not replace it).
   1) Chapter banner before the product tabs (idea from malatha.sa):
      full-width photo band with a large title; the products slide up over it
      on a rounded ivory sheet. Light treatment: ivory fade + dark type. */
(function () {
  'use strict';
  if (window.__dscaTouches) return;
  window.__dscaTouches = true;

  var BASE = 'https://abdelrhmanmansoor.github.io/keit/';
  var isEn = (document.documentElement.lang || '').indexOf('en') === 0;
  var t = function (ar, en) { return isEn ? en : ar; };

  var CSS = [
    '.dsca-chapter{position:relative;isolation:isolate;overflow:hidden;margin:clamp(40px,6vw,90px) 0 0;min-height:clamp(260px,34vw,460px);display:flex;align-items:center;background:#e8ded0}',
    '.dsca-chapter img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:75% 16%;z-index:-2}',
    '.dsca-chapter::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(250,248,245,.97) 0%,rgba(250,248,245,.86) 34%,rgba(250,248,245,.25) 58%,rgba(250,248,245,0) 70%)}',
    '[dir=rtl] .dsca-chapter::after{background:linear-gradient(to left,rgba(250,248,245,.97) 0%,rgba(250,248,245,.86) 34%,rgba(250,248,245,.25) 58%,rgba(250,248,245,0) 70%)}',
    '[dir=rtl] .dsca-chapter img{transform:scaleX(-1)}',
    '.dsca-chapter__copy{width:min(1280px,100%);margin:0 auto;padding:0 clamp(20px,5vw,64px) clamp(56px,6vw,80px)}',
    '.dsca-chapter__copy small{display:block;font-size:13px;color:#7a5f4b;margin-bottom:12px}',
    '.dsca-chapter__copy h2{margin:0;max-width:9ch;font-family:"Thmanyah Serif Display","Thmanyah Sans",serif;font-weight:500;font-size:clamp(44px,7.4vw,104px);line-height:1.02;color:#302720}',
    '.dsca-chapter__copy a{display:inline-flex;align-items:center;gap:10px;margin-top:22px;height:46px;padding:0 20px;border-radius:999px;background:#302720;color:#faf8f5!important;font-size:14px;font-weight:600;text-decoration:none!important}',
    '.dsca-chapter__copy a:focus-visible{outline:2px solid #9b794d;outline-offset:3px}',
    '.dsca-sheet{position:relative;z-index:2;margin-top:-52px!important;background:#faf8f5;border-radius:40px 40px 0 0;padding-top:30px}',
    '@media(max-width:767px){.dsca-chapter{min-height:300px;align-items:flex-end}.dsca-chapter img{object-position:70% 20%}',
    '  .dsca-chapter::after,[dir=rtl] .dsca-chapter::after{background:linear-gradient(0deg,rgba(250,248,245,.97) 0%,rgba(250,248,245,.85) 38%,rgba(250,248,245,0) 70%)}',
    '  .dsca-chapter__copy{padding-bottom:58px}.dsca-chapter__copy h2{font-size:44px}.dsca-sheet{margin-top:-30px!important;border-radius:26px 26px 0 0;padding-top:18px}}',
    /* category page */
    '.dsca-cat-hero{display:grid;grid-template-columns:1fr auto;align-items:center;gap:clamp(16px,3vw,40px);margin:8px 0 22px;padding:clamp(20px,3vw,36px);border-radius:30px;background:radial-gradient(80% 140% at 100% 0%,#fffdf9 0%,#f3ece2 55%,#e8ded0 100%);border:1px solid rgba(48,39,32,.08);overflow:hidden}',
    '.dsca-cat-hero small{display:block;font-size:13px;color:#7a5f4b;margin-bottom:8px}',
    '.dsca-cat-hero h1.index-title{display:block!important;margin:0!important;padding:0!important;font-family:"Thmanyah Serif Display","Thmanyah Sans",serif!important;font-weight:500!important;font-size:clamp(32px,4.6vw,60px)!important;line-height:1.1!important;color:#302720!important}',
    '.dsca-cat-hero .en{display:block;margin-top:8px;font-size:14px;letter-spacing:.04em;color:#7a5f4b}',
    '.dsca-cat-hero img{width:clamp(110px,15vw,190px);aspect-ratio:3/4;object-fit:cover;border-radius:22px;box-shadow:0 24px 40px -28px rgba(48,39,32,.6)}',
    '.dsca-cat-hero.noimg{grid-template-columns:1fr}',
    '@media(max-width:767px){.dsca-cat-hero{border-radius:24px;padding:18px}.dsca-cat-hero img{width:96px;border-radius:16px}}',
    'salla-filters-widget .s-filters-widget-container,salla-filters .s-filters-widget-container{background:#fffdf9!important;border:1px solid rgba(48,39,32,.09)!important;border-radius:20px!important;padding:14px 16px!important;margin-bottom:12px!important}',
    '.s-filters-widget-title{font-family:"Thmanyah Serif Display","Thmanyah Sans",serif!important;font-weight:500!important;font-size:17px!important;color:#302720!important}',
    '.s-filters-widget-content{max-height:236px;overflow:auto;scrollbar-width:thin;scrollbar-color:#d8ccbb transparent;padding-inline-end:4px}',
    '.s-filters-widget-content input[type=checkbox]{accent-color:#302720}',
    '.s-filters-widget-content input[type=text],.s-filters-widget-content input[type=search]{border-radius:999px!important;border:1px solid rgba(48,39,32,.14)!important;background:#fff!important}',
    /* hero video: keep faces in frame on wide screens */
    'html body [id^="fullscreen-banner-"] .swiper-slide video,html body [id^="fullscreen-banner-"] video{object-position:50% 18%!important}',
    /* brand accent from the original logo (#A97554), used in small doses only */
    ':root{--dsca-brand:#A97554;--dsca-brand-soft:rgba(169,117,84,.12)}',
    '.product-block .btn--add-to-cart .s-button-element::after{background:var(--dsca-brand)!important;color:#fff!important}',
    '.product-block .btn--add-to-cart .s-button-element:hover{border-color:var(--dsca-brand)!important}',
    '.aali-products-tabs .tab-trigger.is-active{background:var(--dsca-brand)!important;border-color:var(--dsca-brand)!important;color:#fff!important}',
    '#mainnav .s-cart-summary-count{background:var(--dsca-brand)!important;color:#fff!important}',
    '.dsca-chapter__copy small,.dsca-cat-hero small,.h3-eyebrow,.dsca-cat-hero .en{color:var(--dsca-brand)!important}',
    '.h3-eyebrow{border-color:rgba(169,117,84,.4)!important}',
    '.dsca-chapter__copy h2::after,.dsca-cat-hero h1.index-title::after{content:"";display:block;width:44px;height:2px;margin-top:16px;background:var(--dsca-brand);border-radius:2px}',
    '.s-filters-widget-content input[type=checkbox]{accent-color:var(--dsca-brand)!important}',
    '.product-block .price-wrapper .sale-ratio-wrapper,.product-block [class*="discount"]{color:var(--dsca-brand)!important}',
    '#mobile-menu .mobile-menu-item>a:hover :is(h4,span){color:var(--dsca-brand)!important}',
    '.main-menu>li>a::after{background:var(--dsca-brand)!important}',
    ':is(a,button):focus-visible{outline-color:var(--dsca-brand)!important}',
    'custom-salla-product-card .product-block__thumb img.s-product-card-image-primary,custom-salla-product-card .product-block__thumb .thumb-wrapper img{object-fit:cover!important;width:100%!important;height:100%!important;margin:0!important}'
  ].join('\n');

  function chapter() {
    if (!/^\/(ar|en)?\/?$/.test(location.pathname) || document.querySelector('.dsca-chapter')) return;
    var target = document.querySelector('main .aali-tabs-host') ||
      (document.querySelector('main .dsca-tabs') || {}).parentElement;
    if (!target || !target.parentNode) return;
    css();
    var sec = document.createElement('section');
    sec.className = 'dsca-chapter';
    var img = new Image(); img.src = BASE + 'dsca-w26-collection.jpg'; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    var copy = document.createElement('div'); copy.className = 'dsca-chapter__copy';
    var sm = document.createElement('small'); sm.textContent = t('شتاء 2026', 'Winter 2026');
    var h = document.createElement('h2'); h.textContent = t('شتاء على ذوقك', 'Winter, your way');
    var a = document.createElement('a'); a.href = '/' + (isEn ? 'en' : 'ar') + '/-/c1750774949'; a.textContent = t('اكتشف التشكيلة', 'Explore the collection');
    copy.append(sm, h, a); sec.append(img, copy);
    target.parentNode.insertBefore(sec, target);
    target.classList.add('dsca-sheet');
    img.addEventListener('error', function () { sec.remove(); target.classList.remove('dsca-sheet'); }, { once: true });
  }

  var CAT_IMG = { '544776637': 'vest', '1767042379': 'sports-hoodie', '221169798': 'premium-hoodie', '822568439': 'couples', '1431246489': 'sportswear', '1750774949': 'winter' };
  function css() {
    if (!document.getElementById('dsca-touches-css')) {
      var st = document.createElement('style'); st.id = 'dsca-touches-css'; st.textContent = CSS; document.head.appendChild(st);
    }
  }
  function catHero() {
    var m = location.pathname.match(/\/c(\d+)\/?$/); if (!m || document.querySelector('.dsca-cat-hero')) return;
    var h1 = document.getElementById('page-main-title'); var outer = document.querySelector('.index-outer');
    if (!h1 || !outer || !outer.parentNode) return;
    css();
    var full = h1.textContent.trim(); var parts = full.split('|').map(function (x) { return x.trim(); });
    var ar = parts[0] || full, en = parts.slice(1).join(' | ');
    var hero = document.createElement('section'); hero.className = 'dsca-cat-hero';
    var copy = document.createElement('div');
    var sm = document.createElement('small'); sm.textContent = t('تشكيلة دسكا', 'DSCA collection');
    h1.textContent = ar; copy.append(sm, h1);
    if (en) { var e = document.createElement('span'); e.className = 'en'; e.textContent = en; copy.append(e); }
    hero.append(copy);
    if (CAT_IMG[m[1]]) {
      var im = new Image(); im.src = BASE + 'dsca-w26-' + CAT_IMG[m[1]] + '.jpg'; im.alt = ''; im.decoding = 'async';
      im.addEventListener('error', function () { im.remove(); hero.classList.add('noimg'); }, { once: true });
      hero.append(im);
    } else hero.classList.add('noimg');
    outer.parentNode.insertBefore(hero, outer);
  }
  function run() { try { css(); chapter(); catHero(); } catch (e) { /* never break the store */ } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
  window.addEventListener('load', run, { once: true });
  var n = 0, iv = setInterval(function () { run(); if (++n > 16) clearInterval(iv); }, 500);
})();
