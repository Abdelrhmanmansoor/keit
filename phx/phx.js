/* العنقاء — من الرماد */
(function(){
'use strict';
var D=document,H=D.documentElement;if(window.__phx)return;window.__phx=1;
var B='https://abdelrhmanmansoor.github.io/keit/phx/',RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
var $=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var root=(location.pathname.match(/^.*?\/(ar|en)(?=\/|$)/)||[''])[0]||'',EN=/\/en$/.test(root)||(D.documentElement.lang||'').indexOf('en')===0,TR=function(a,e){return EN?e:a};
var cat=function(id){return root+'/category/'+id};
var el=function(h){var t=D.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
var img=function(u,w){return/cdn\.salla\.sa\/(?!cdn-cgi)/.test(u)?u.replace('cdn.salla.sa/','cdn.salla.sa/cdn-cgi/image/fit=scale-down,onerror=redirect,format=auto,width='+w+'/'):u};
var esc=function(s){return String(s||'').replace(/[<>&"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})};
var ready=function(f){D.readyState==='loading'?D.addEventListener('DOMContentLoaded',f):f()};
var salla$=function(){return new Promise(function(ok){var n=0,t=setInterval(function(){if((window.salla&&salla.product&&salla.product.api&&salla.product.api.fetch)||n++>80){clearInterval(t);ok()}},120)})};
var once=function(e,f,m){var o=new IntersectionObserver(function(x){if(x.some(function(i){return i.isIntersecting})){o.disconnect();f()}},{rootMargin:m||'600px'});o.observe(e)};

/* منتجات لايف من سلة */
var P={},pend;
function load(ids){ids=ids.filter(function(i){return!P[i]});if(!ids.length)return Promise.resolve();
 return salla$().then(function(){return salla.product.api.fetch({source:'selected',source_value:ids})}).then(function(r){(r.data||[]).forEach(function(p){P[p.id]=p})}).catch(function(){})}
var pic=function(p,w){var o=p.original_image||(p.image&&p.image.url)||'';if(o&&o.url)o=o.url;return img(o,w)};
var price=function(p){try{var v=salla.money(p.price);if(p.is_on_sale&&p.regular_price>p.price)v+=' <s>'+salla.money(p.regular_price)+'</s>';return v}catch(e){return p.price}};
var card=function(p,w){return'<a class="px-p'+(p.is_out_of_stock?' out':'')+'" href="'+p.url+'"><i><img loading="lazy" alt="'+esc(p.name)+'" src="'+pic(p,w||520)+'"></i><b>'+esc(p.name)+'</b><span>'+(p.is_out_of_stock?TR('نفدت الكمية','Sold out'):price(p))+'</span></a>'};

var CATS=[['YwGZmg',TR('عبايات الشتاء','Winter Abayas'),511491333],['ZGKEgb',TR('ترنش كوت','Trench Coats'),185771626],['eKZaxy',TR('العبايات الملونة','Coloured Abayas'),698470408],['gBDgnz',TR('عبايات البليزر','Blazer Abayas'),812191499],['PynZPD',TR('كولكشن العنقاء','Phoenix Collection'),1439401897],['nWGyqr',TR('عبايات الدوام','Work Abayas'),1968086546],['AXdNKP',TR('الأكثر مبيعًا','Best Sellers'),332668706],['AAmdye',TR('سديري وعباية','Vest & Abaya'),717462784]];
var COL=[[TR('أسود','Black'),'#1c1a1a','#f3ece4',[1767162075,542237138,404458202,319019580,1347162686]],[TR('كحلي','Navy'),'#1d2740','#f1ece6',[1314966078,30372759,1968086546,995970992,468576712]],[TR('عنابي','Burgundy'),'#4d1322','#f8ebe6',[812191499,373336710,253321824,1428091706,851053808]],[TR('زيتي','Olive'),'#40432f','#f4efdf',[1426450722,1067829049,1244538117,583172152,592138380]],[TR('رمادي','Grey'),'#6d6d6b','#ffffff',[1743283761,2019826775,65607160,332668706,1248640689]],[TR('رملي','Sand'),'#cbbba5','#221a16',[1327788048,198320401,1882445912,1693140790,1741831240]],[TR('بني','Brown'),'#4a3329','#f7ece2',[1327117034,1763878210,140552537,1499753645,1868514501]]];
var WEEK=[[TR('الأحد','Sunday'),542237138],[TR('الاثنين','Monday'),1027636577],[TR('الثلاثاء','Tuesday'),592138380],[TR('الأربعاء','Wednesday'),404458202],[TR('الخميس','Thursday'),1347162686]];
var TRIO=[812191499,1968086546,65607160],GIFT=[1327788048,253321824,1426450722,30372759];

/* الهيدر */
function topc(){var h=$('header.store-header');if(!h)return;var v=scrollY<60&&H.classList.contains('px-home');if(h.classList.contains('px-top')!==v)h.classList.toggle('px-top',v)}
function header(){
 var h=$('header.store-header');if(!h)return;var bar=$('.promotion-banner-wrapper');
 var f=function(){var v=h.offsetHeight+'px';if(f.v!==v){f.v=v;H.style.setProperty('--hh',v)}topc()};f();
 addEventListener('scroll',topc,{passive:true});addEventListener('resize',f);setTimeout(f,1200);
}
/* الهيرو */
function hero(){
 var e=el('<section class="px-hero" aria-label="تشكيلة الشتاء"><div class="st"><picture class="bg"><source media="(max-width:767px)" srcset="'+B+'phx-tall.webp"><img src="'+B+'phx-wide.webp" alt="" fetchpriority="high"></picture>'+
 '<div class="wm" aria-hidden="true">العنقاء</div>'+
 '<picture class="fg"><source media="(max-width:767px)" srcset="'+B+'phx-tall-cut.webp"><img src="'+B+'phx-wide-cut.webp" alt="عنقاء من قماش العبايات"></picture></div><canvas aria-hidden="true"></canvas>'+
 '<div class="tx"><div>'+TR('<h1>شتاء العنقاء</h1><p>مخمل، وجوخ كشميري، وكريب.</p>','<h1>Phoenix Winter</h1><p>Velvet, cashmere wool and crepe.</p>')+'</div><div class="ac"><a class="px-btn" href="'+cat('YwGZmg')+'">'+TR('تسوقي الشتاء','Shop winter')+'</a><button type="button" class="code" data-c="NA22"><span>'+TR('خصم 10% بكود','10% off with code')+'</span><b>NA22</b></button></div></div></section>');
 $('.code',e).onclick=function(){var b=this,s=$('span',b),o=s.textContent;(navigator.clipboard?navigator.clipboard.writeText('NA22'):Promise.reject()).then(function(){s.textContent=TR('انسخ الكود','Copied');b.classList.add('ok');setTimeout(function(){s.textContent=o;b.classList.remove('ok')},1800)}).catch(function(){})};
 return e}
function heroRun(e){
 var wm=$('.wm',e),st=$('.st',e);requestAnimationFrame(function(){e.classList.add('in')});if(RM)return;
 var mx=0,cx=0,vis=true;e.addEventListener('pointermove',function(v){if(v.pointerType==='mouse')mx=v.clientX/innerWidth-.5});
 var c=$('canvas',e),x=c.getContext('2d'),W,Hh,dp=1,sk=0,A=[];
 function size(){W=e.offsetWidth;Hh=e.offsetHeight;c.width=W*dp;c.height=Hh*dp;x.setTransform(dp,0,0,dp,0,0)}size();addEventListener('resize',size);
 for(var i=0;i<(innerWidth<768?26:54);i++)A.push({x:Math.random(),y:Math.random(),r:.5+Math.random()*1.7,v:.0004+Math.random()*.0011,p:Math.random()*6.3,h:Math.random()<.32});
 new IntersectionObserver(function(q){vis=q[0].isIntersecting;if(vis)tick()}).observe(e);var on=false;
 function tick(){if(on)return;on=true;(function f(t){if(!vis){on=false;return}
  requestAnimationFrame(f);if((sk=!sk))return;cx+=(mx-cx)*.09;var s=Math.min(1,scrollY/Hh);wm.style.transform='translate3d('+(cx*-34)+'px,'+(s*Hh*.16)+'px,0)';st.style.transform='scale('+(1+s*.07)+')';
  x.clearRect(0,0,W,Hh);A.forEach(function(a){a.y-=a.v*2;if(a.y<-.02){a.y=1.02;a.x=Math.random()}var X=a.x*W+Math.sin(t/1700+a.p)*16,o=Math.min(1,(1-a.y)*3)*Math.min(1,a.y*4);x.fillStyle=a.h?'rgba(232,104,44,'+o*.85+')':'rgba(38,28,24,'+o*.42+')';x.beginPath();x.arc(X,a.y*Hh,a.r,0,6.3);x.fill()})})(0)}}

/* الجناح */
function wing(){
 var e=el('<section class="px-wing"><div class="fan">'+CATS.map(function(c,i){return'<a href="'+cat(c[0])+'" data-i="'+i+'" style="--i:'+i+'" aria-label="'+c[1]+'"><i></i></a>'}).join('')+'</div><div class="cap"><h2>'+TR('كل ريشة قَصّة','Every feather, a cut')+'</h2><a class="now" href="#"></a></div></section>');
 var L=$$('.fan a',e),now=$('.now',e),n=L.length,a=(n-1)/2,cur=3,mob=function(){return innerWidth<768};
 function set(i){cur=i;L.forEach(function(l,k){l.classList.toggle('on',k===i)});now.textContent=CATS[i][1];now.href=cat(CATS[i][0]);if(mob())a=i;lay()}
 function lay(){var m=mob();L.forEach(function(l,k){var d=k-(m?a:(n-1)/2);l.style.setProperty('--d',-d);l.style.zIndex=m?20-Math.round(Math.abs(d)*2):(k===cur?30:10+k)})}
 L.forEach(function(l,k){l.addEventListener('pointerenter',function(v){if(v.pointerType==='mouse'&&!mob())set(k)});l.addEventListener('focus',function(){set(k)});l.draggable=false});
 var f=$('.fan',e),sx=null,s0,mv=0;
 f.addEventListener('pointerdown',function(v){if(!mob())return;sx=v.clientX;s0=a;mv=0;f.classList.add('dr')});
 addEventListener('pointermove',function(v){if(sx===null)return;mv=v.clientX-sx;a=Math.max(-.4,Math.min(n-.6,s0+mv/(innerWidth*.38)));lay()});
 var up=function(){if(sx===null)return;sx=null;f.classList.remove('dr');set(Math.max(0,Math.min(n-1,Math.round(a))))};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 f.addEventListener('click',function(v){var l=v.target.closest('a');if(!l)return;if(Math.abs(mv)>8||(mob()&&+l.dataset.i!==cur)){v.preventDefault();if(Math.abs(mv)<=8)set(+l.dataset.i)}mv=0},true);
 addEventListener('resize',function(){mob()?set(cur):lay()});set(cur);
 load(CATS.map(function(c){return c[2]})).then(function(){L.forEach(function(l,k){var p=P[CATS[k][2]];if(p)$('i',l).style.backgroundImage='url("'+pic(p,560)+'")'})});
 var o=new IntersectionObserver(function(x){if(x[0].isIntersecting){e.classList.add('in');o.disconnect()}},{threshold:.25});o.observe(e);
 return e}

/* عرض الرابعة */
function gift(){
 var e=el('<section class="px-gift" hidden><div class="t"><h2></h2><p>'+TR('اختاري أربع عبايات من أي قسم، والرابعة علينا.','Pick any four abayas and the fourth is on us.')+'</p><a class="px-btn" href="'+cat('AXdNKP')+'">'+TR('ابدئي الاختيار','Start picking')+'</a></div><div class="q"></div></section>');
 salla$().then(function(){return salla.product.api.offers(812191499)}).then(function(r){var d=r.data;d=(Array.isArray(d)?d:[d]).filter(function(o){return o&&o.status==='active'&&o.offer_type==='buy_x_get_y'&&o.buy&&o.buy.quantity===3})[0];if(!d)return;
  $('h2',e).textContent=d.name;return load(GIFT).then(function(){$('.q',e).innerHTML=GIFT.map(function(i,k){var p=P[i];return p?'<a href="'+p.url+'" class="'+(k===3?'free':'')+'"><i style="background-image:url(&quot;'+pic(p,520)+'&quot;)"></i><b>'+(k===3?TR('مجانًا','Free'):TR(['الأولى','الثانية','الثالثة'],['First','Second','Third'])[k])+'</b></a>':''}).join('');e.hidden=false;see(e)})}).catch(function(){});
 return e}

/* البليزر */
function trio(){
 var e=el('<section class="px-trio"><div class="g"></div><div class="t">'+TR('<h2>البليزر</h2><p>قَصّة رسمية، وياقة عريضة، وطول كامل.</p>','<h2>Blazer</h2><p>Formal cut, wide lapel, full length.</p>')+'<a class="px-btn lt" href="'+cat('gBDgnz')+'">'+TR('كل البليزر','All blazers')+'</a></div></section>');
 once(e,function(){load(TRIO).then(function(){$('.g',e).innerHTML=TRIO.map(function(i,k){var p=P[i];return p?'<a href="'+p.url+'" aria-label="'+esc(p.name)+'"><img alt="" src="'+pic(p,900)+'"></a>':''}).join('')})});return e}
/* ليل العنقاء */
function night(){return el('<section class="px-night"><img class="f" src="'+B+'phx-feather.webp" alt="" loading="lazy"><div class="t"><h2>'+TR('كولكشن العنقاء','Phoenix Collection')+'</h2>'+TR('<p>تطريز وقصّات تحمل اسمنا.</p>','<p>Embroidery and cuts that carry our name.</p>')+'<a class="px-btn lt" href="'+cat('PynZPD')+'">'+TR('شوفي الكولكشن','See the collection')+'</a></div></section>')}
/* الألوان */
function colours(){
 var e=el('<section class="px-col"><div class="t"><h2>'+TR('اختاري لونك','Choose your colour')+'</h2><div class="l" role="tablist">'+COL.map(function(c,i){return'<button type="button" role="tab" data-i="'+i+'" style="--c:'+c[1]+'">'+c[0]+'</button>'}).join('')+'</div></div><div class="g"></div></section>');
 var g=$('.g',e),bs=$$('button',e),k=0;
 function show(i){var c=COL[i],me=++k;e.style.setProperty('--bg',c[1]);e.style.setProperty('--fg',c[2]);bs.forEach(function(b,j){b.setAttribute('aria-selected',j===i)});g.classList.add('sw');
  load(c[3]).then(function(){if(me!==k)return;setTimeout(function(){g.innerHTML=c[3].filter(function(x){return P[x]}).map(function(x){return card(P[x])}).join('');g.scrollLeft=0;g.classList.remove('sw')},180)})}
 bs.forEach(function(b){b.onclick=function(){show(+b.dataset.i);b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}});
 e.style.setProperty('--bg',COL[2][1]);e.style.setProperty('--fg',COL[2][2]);once(e,function(){show(2)});return e}
/* أسبوع الدوام */
function week(){
 var e=el('<section class="px-week"><div class="t"><h2>'+TR('من الأحد إلى الخميس','Sunday to Thursday')+'</h2><a class="px-more" href="'+cat('nWGyqr')+'">'+TR('كل عبايات الدوام','All work abayas')+'</a></div><div class="g">'+WEEK.map(function(w,i){return'<a href="'+cat('nWGyqr')+'" class="'+(i?'':'on')+'"><i></i><em>'+w[0]+'</em><b></b></a>'}).join('')+'</div></section>');
 var A=$$('.g a',e);A.forEach(function(a){a.addEventListener('pointerenter',function(v){if(v.pointerType==='mouse')A.forEach(function(b){b.classList.toggle('on',b===a)})})});
 once(e,function(){load(WEEK.map(function(w){return w[1]})).then(function(){A.forEach(function(a,i){var p=P[WEEK[i][1]];if(!p)return;a.href=p.url;$('i',a).style.backgroundImage='url("'+pic(p,800)+'")';$('b',a).innerHTML=esc(p.name)+'<span>'+price(p)+'</span>'})})});return e}
function ship(){return el('<section class="px-ship"><h2>'+TR('شحن سريع وتوصيل آمن','Fast shipping, safe delivery')+'</h2><a class="px-more" href="'+root+'/p/pKRjr">'+TR('تفاصيل التوصيل والشحن','Shipping details')+'</a></section>')}

var IO=new IntersectionObserver(function(x){x.forEach(function(i){if(i.isIntersecting){i.target.classList.add('px-in');IO.unobserve(i.target)}})},{rootMargin:'0px 0px 30% 0px'});
function see(e){if(e){e.classList.add('px-rv');IO.observe(e)}}

var N={},mk=function(k,f){if(!N[k]){N[k]=f();if(k==='hero')heroRun(N[k]);else see(N[k])}return N[k]};
 var is=function(e,c){return e.className.indexOf(c)>-1};
 var put=function(n,ref){if(n.nextElementSibling!==ref||n.parentNode!==ref.parentNode)ref.parentNode.insertBefore(n,ref)};
 var mark=function(e,c){if(!e.classList.contains(c)){e.classList.add(c);return true}};
 function homeSync(){
  var m=$('main');if(!m)return;
  var S=$$('section',m).filter(function(s){return!/(^|\s)px-(hero|wing|gift|trio|night|col|week|ship)(\s|$)/.test(s.className)&&!s.parentElement.closest('section')});
  if(!S.length)return;
  var adv=S.filter(function(s){return is(s,'advanced-slider')})[0],top=S[0];if(adv){mark(adv,'px-off');top=adv}
  var w=mk('wing',wing),h=mk('hero',hero);put(w,top);put(h,w);
  var F=S.filter(function(s){return is(s,'fixed-banner')}),R=S.filter(function(s){return is(s,'best-offers')||is(s,'custom-products')}),ph=S.filter(function(s){return is(s,'photos-slider')})[0];
  if(ph){mark(ph,'px-off');put(mk('gift',gift),ph)}
  [trio,night,colours,week,ship].forEach(function(f,i){if(F[i]){mark(F[i],'px-off');put(mk('b'+i,f),F[i])}});
  R.forEach(function(r,i){if(mark(r,'px-rail')&&i!==3)see(r);if(!i)mark(r,'px-first');if(i===3)mark(r,'px-dark');trim(r)});
  S.forEach(function(s){if(is(s,'custom-reviews')){mark(s,'px-rev');trim(s)}if(is(s,'faq'))mark(s,'px-faq');if(is(s,'--stats'))mark(s,'px-stats')});
 }
/* 12 منتج في كل شريحة بدل 32: الباقي في عرض الكل */
/* حركة هادية: كل شريحة تتحرك وهي ظاهرة بس، وتقف تحت الماوس */
function calm(r,s){s.params.speed=700;var a=s.autoplay;if(!a||!s.params.autoplay)return;s.params.autoplay.delay=5000;s.params.autoplay.disableOnInteraction=false;var v=0,h=0,go=function(){v&&!h?a.start():a.stop()};a.stop();
 new IntersectionObserver(function(x){v=x[x.length-1].isIntersecting;go()},{threshold:.35}).observe(s.el);
 s.el.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){h=1;go()}});s.el.addEventListener('pointerleave',function(){h=0;go()})}
function trim(r){var b=$('.btn--outline-primary',r);if(b&&b.parentElement&&!b.parentElement.classList.contains('px-all'))b.parentElement.classList.add('px-all');if(r._t)return;r._t=1;var n=0,t=setInterval(function(){var w=$('.swiper-initialized',r),s=w&&w.swiper;if(s){clearInterval(t);s.update();calm(r,s)}else if(n++>60)clearInterval(t)},250)}
var CH=null,NUM={620038074:'YwGZmg',1041683914:'ZGKEgb',2139652354:'eKZaxy',419895770:'gBDgnz',1993483963:'PynZPD',141149956:'nWGyqr',1260976313:'AXdNKP',2101491005:'AAmdye',1937674240:'GvOnqj'};
function category(){
 var m=$('main');if(!m)return;var id=location.pathname.split('/').pop(),i=-1,nm='';
 try{var bc=salla.config.get('page.breadcrumbs')||[],l=bc[bc.length-1];if(l){var bu=String(l.url||'').split('/').pop();if(bu)id=bu;nm=l.name||''}}catch(e){}
 id=NUM[String(id).replace(/^c(?=\d+$)/,'')]||id;var key=location.pathname+'|'+id+'|'+nm;$$('h1',m).forEach(function(t){if(!t.closest('.px-chead')&&!t.classList.contains('px-off')){if(!nm)nm=t.textContent.trim();t.classList.add('px-off')}});
 if(CH&&CH.key===key){if(CH.e.parentNode!==m||m.firstElementChild!==CH.e)m.prepend(CH.e);return}
 if(CH)CH.e.remove();
 CATS.forEach(function(c,k){if(c[0]===id)i=k});var NV=CATS.concat([['GvOnqj',TR('هوديات وأطقم','Hoodies & Sets')]]);
 var e=el('<div class="px-chead"><div class="w"><h1></h1><nav>'+NV.map(function(c){return'<a href="'+cat(c[0])+'"'+(c[0]===id?' aria-current="page"':'')+'>'+c[1]+'</a>'}).join('')+'</nav></div><i></i></div>');
 $('h1',e).textContent=i>-1?CATS[i][1]:(nm.replace(/\s+/g,' ')||D.title.split('|')[0]);
 CH={key:key,e:e};m.prepend(e);var on=$('[aria-current]',e);if(on){var nv=on.parentNode;nv.scrollLeft+=on.getBoundingClientRect().left-nv.getBoundingClientRect().left-(nv.offsetWidth-on.offsetWidth)/2}
 if(i>-1)load([CATS[i][2]]).then(function(){var p=P[CATS[i][2]];if(p){$('i',e).style.backgroundImage='url("'+pic(p,900)+'")';e.classList.add('has')}})}
function footer(){var f=$('footer.store-footer');if(!f||$('.px-end',f))return;f.prepend(el('<div class="px-end" style="background-image:url('+B+'phx-night.webp)"><p>'+TR('من كل رماد، جناح','From every ash, a wing')+'</p><div aria-hidden="true">العنقاء</div></div>'))}

function page(){var s='';try{s=salla.config.get('page.slug')||''}catch(e){}if(s)return s;var c=D.body.className;return/(^|\s)index(\s|$)/.test(c)?'index':/product-single/.test(c)?'product.single':(/\/category\//.test(location.pathname)||/product-index/.test(c))?'product.index':/(^|\s)cart/.test(c)?'cart':''}
function sync(){
 var s=page(),is=function(c,v){if(H.classList.contains(c)!==v)H.classList.toggle(c,v)},home=s==='index',ct=/^product\.index/.test(s),pd=s==='product.single';
 is('px-home',home);is('px-cat',ct);is('px-pdp',pd);is('px-cart',/^cart/.test(s));topc();
 if(home)homeSync();else for(var k in N)if(N[k].isConnected)N[k].remove();
 if(ct)category();else if(CH){CH.e.remove();CH=null}
 if(pd)$$('.s-product-options-option-label small').forEach(function(x){if(/^[\s.]+$/.test(x.textContent))x.remove()});
 footer();var c=D.body.classList;if(c.contains('color-mode-dark')){c.remove('color-mode-dark');c.add('color-mode-light')}
}
/* نستنى الثيم يخلص تحميله الأول، عشان مايعيدش رسم الصفحة من أول وجديد */
function live(e){return e&&Object.keys(e).some(function(k){return k.indexOf('__reactFiber')===0})}
function boot(f){var n=0,go=function(){if((live($('main'))&&live($('footer')))||n++>60)setTimeout(f,40);else setTimeout(go,20)};go()}
ready(function(){boot(start)});
function start(){H.classList.add('phx');header();sync();var t=0,go=function(){if(!t)t=setTimeout(function(){t=0;sync()},60)};new MutationObserver(go).observe(D.body,{childList:true,subtree:true});new MutationObserver(go).observe($('title')||D.head,{childList:true,subtree:true,characterData:true});addEventListener('popstate',go);salla$().then(function(){sync();setTimeout(sync,1200)})}
})();
