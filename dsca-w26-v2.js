/* DSCA editorial — theme version 1257631870 only */
(function () {
  'use strict';
  if (window.__dscaEditorial26) return;
  window.__dscaEditorial26 = true;
  const base = document.currentScript ? new URL('.', document.currentScript.src).href : 'https://abdelrhmanmansoor.github.io/keit/';
  const img = n => base + 'dsca-w26-' + n + '.jpg';
  const map = Object.assign({
  "7841948": "https://cdn.salla.sa/zozZxE/a18f5927-2432-4f8b-bc43-890e6060711b-500x500-YgTWFOCdU943VFcp9diKLzts0XppWvkrA8llx62y.png",
  "182930321": "https://cdn.salla.sa/zozZxE/7dc4f2f3-56d5-4a4c-8d7a-d8b45b2f1e0f-396.72686230248x500-96Urm98FHFrJVTn4Po8nWkBFpJg1PCJEMDvlm5og.png",
  "204006423": "https://cdn.salla.sa/zozZxE/b45a8b11-f22c-4d97-a0cf-bf5743f6e247-500x497.78761061947-rlD8vPn4Z95xFCBN3MYFh5dHoKQCfhgctKaKzuxl.jpg",
  "917146003": "https://cdn.salla.sa/zozZxE/3c952d10-404a-4e7e-b209-7ef10786e9d5-500x500-JEOBKi5WygmykbYfC533RNtmO4y6QH4uG3IpD6dV.jpg",
  "1348172259": "https://cdn.files.salla.network/other/1645335791/5ffabb3c-273f-46de-8c5c-e41786720eb4-standard.webp",
  "1450369234": "https://cdn.salla.sa/zozZxE/5be17a2d-2fbe-44b4-b4e5-1a3e326b526d-375x500-7CP9m67md1A5yUbczkY88tRE6UbJzfEtjdLlbQjf.jpg",
  "1691118226": "https://cdn.files.salla.network/other/1645335791/84d49ff2-070f-4c10-9e79-61d83624b727-thumbnail.webp"
}, {
    '544776637': img('vest'), '1767042379': img('sports-hoodie'),
    '221169798': img('premium-hoodie'), '822568439': img('couples'),
    '1431246489': img('sportswear'), '1750774949': img('winter')
  });
  const last = ['182930321','917146003'];
  const qs = (s,r=document)=>r.querySelector(s);
  const qa = (s,r=document)=>Array.from(r.querySelectorAll(s));
  const isEn = document.documentElement.lang.startsWith('en');
  const lang = (ar,en) => isEn ? en : ar;
  const catId = a => (a.getAttribute('href') || '').match(/c(\d+)(?:[/?#]|$)/)?.[1];
  function menus() {
    const links = qa('#mobile-menu a[href], .main-menu .sub-menu a[href], .store-header .sub-menu a[href]');
    const groups = new Map();
    for (const a of links) {
      const id = catId(a);
      if (!id || !map[id]) continue;
      if (!a.dataset.dscaThumbnail) {
        let picture = a.querySelector('img');
        const old = picture && picture.getAttribute('src');
        if (!picture) {
          picture = new Image(); picture.alt = ''; picture.loading = 'lazy';
          a.insertBefore(picture,a.firstChild);
        }
        picture.classList.add('dsca-thumb');
        picture.removeAttribute('srcset'); picture.removeAttribute('data-src');
        picture.src = map[id];
        if (old) picture.addEventListener('error',()=>{if(picture.src!==old)picture.src=old;},{once:true});
        a.dataset.dscaThumbnail = id;
      }
      if (last.includes(id)) {
        const li = a.closest('li');
        if (!li || !li.parentElement) continue;
        li.classList.remove('dsca-hide');
        if (!groups.has(li.parentElement)) groups.set(li.parentElement,[]);
        groups.get(li.parentElement).push({li,id});
      }
    }
    for (const [parent,entries] of groups) {
      entries.sort((a,b)=>last.indexOf(a.id)-last.indexOf(b.id));
      const nodes=entries.map(e=>e.li);
      const children=Array.from(parent.children);
      if (!nodes.every((n,i)=>children[children.length-nodes.length+i]===n)) {
        nodes.forEach(n=>parent.appendChild(n));
      }
    }
  }
  function hero() {
    const v = qs('[id^="fullscreen-banner-"] video, .dsca-hero video');
    if (!v || v.dataset.dscaControl) return;
    const wrap=v.closest('.swiper-slide') || v.parentElement;
    v.dataset.dscaControl='1';
    const b=document.createElement('button');
    b.className='dsca-vbtn'; b.type='button';
    const sync=()=>{b.textContent=v.paused?'▶':'❚❚';b.setAttribute('aria-label',v.paused?lang('تشغيل الفيديو','Play video'):lang('إيقاف الفيديو','Pause video'));};
    b.addEventListener('click',()=>{if(v.paused)v.play().catch(sync);else v.pause();sync();});
    v.addEventListener('play',sync);v.addEventListener('pause',sync);
    wrap.appendChild(b);sync();
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)v.pause();
  }
  function campaign() {
    if (!/^\/(ar|en)?\/?$/.test(location.pathname) || qs('.dsca-campaign')) return;
    const cat=qs('.dsca-cats:not(.dsca-secondary)');
    if(!cat) return;
    const host=cat.closest('.s-block')||cat;
    const sec=document.createElement('section');sec.className='dsca-campaign';
    const photo=new Image();photo.src=img('end2026');photo.alt='';photo.loading='lazy';
    const copy=document.createElement('div');copy.className='dsca-copy';
    const h=document.createElement('h2');h.textContent=lang('عروض نهاية 2026','End of 2026 offers');
    const p=document.createElement('p');p.textContent=lang('دفء الموسم. أسلوبك الخاص.','Seasonal warmth. Your own style.');
    const a=document.createElement('a');a.textContent=lang('تسوّق الشتاء','Shop winter');a.href='/' + (isEn?'en':'ar') + '/-/c1750774949';
    copy.append(h,p,a);sec.append(photo,copy);host.after(sec);
    photo.addEventListener('error',()=>sec.remove(),{once:true});
  }
  let raf=0, timer=0;
  function scroll(){if(raf)return;raf=requestAnimationFrame(()=>{document.body?.classList.toggle('dsca-scrolled',window.scrollY>60);raf=0;});}
  function run(){menus();hero();campaign();scroll();}
  function start(){
    run();
    window.addEventListener('scroll',scroll,{passive:true});
    window.addEventListener('load',run,{once:true});
    const observer=new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(run,180);});
    observer.observe(document.body,{subtree:true,childList:true});
    setTimeout(()=>observer.disconnect(),18000);
    document.addEventListener('click',e=>{if(e.target.closest('[data-menu],[aria-controls="mobile-menu"],.mobile-menu-btn'))setTimeout(menus,200);},{passive:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

