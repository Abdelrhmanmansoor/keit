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
    '.dsca-chapter img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:75% 30%;z-index:-2}',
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
    '  .dsca-chapter__copy{padding-bottom:58px}.dsca-chapter__copy h2{font-size:44px}.dsca-sheet{margin-top:-30px!important;border-radius:26px 26px 0 0;padding-top:18px}}'
  ].join('\n');

  function chapter() {
    if (!/^\/(ar|en)?\/?$/.test(location.pathname) || document.querySelector('.dsca-chapter')) return;
    var target = document.querySelector('main .aali-tabs-host') ||
      (document.querySelector('main .dsca-tabs') || {}).parentElement;
    if (!target || !target.parentNode) return;
    if (!document.getElementById('dsca-touches-css')) {
      var st = document.createElement('style'); st.id = 'dsca-touches-css'; st.textContent = CSS; document.head.appendChild(st);
    }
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

  function run() { try { chapter(); } catch (e) { /* never break the store */ } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
  window.addEventListener('load', run, { once: true });
  var n = 0, iv = setInterval(function () { run(); if (++n > 16 || document.querySelector('.dsca-chapter')) clearInterval(iv); }, 500);
})();
