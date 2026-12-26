/* العنقاء — من الرماد */
(function(){
'use strict';
var D=document,H=D.documentElement;if(H.classList.contains('phx'))return;H.classList.add('phx');
var B='https://abdelrhmanmansoor.github.io/keit/phx/',RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
var $=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var root=(location.pathname.match(/^\/(ar|en)(?=\/|$)/)||[''])[0]||'';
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
var card=function(p,w){return'<a class="px-p'+(p.is_out_of_stock?' out':'')+'" href="'+p.url+'"><i><img loading="lazy" alt="'+esc(p.name)+'" src="'+pic(p,w||520)+'"></i><b>'+esc(p.name)+'</b><span>'+(p.is_out_of_stock?'نفدت الكمية':price(p))+'</span></a>'};

var CATS=[['YwGZmg','عبايات الشتاء',511491333],['ZGKEgb','ترنش كوت',185771626],['eKZaxy','العبايات الملونة',698470408],['gBDgnz','عبايات البليزر',812191499],['PynZPD','كولكشن العنقاء',1439401897],['nWGyqr','عبايات الدوام',1968086546],['AXdNKP','الأكثر مبيعًا',332668706],['AAmdye','سديري وعباية',717462784]];
var COL=[['أسود','#1c1a1a','#f3ece4',[1767162075,542237138,404458202,319019580,1347162686]],['كحلي','#1d2740','#f1ece6',[1314966078,30372759,1968086546,995970992,468576712]],['عنابي','#4d1322','#f8ebe6',[812191499,373336710,253321824,1428091706,851053808]],['زيتي','#40432f','#f4efdf',[1426450722,1067829049,1244538117,583172152,592138380]],['رمادي','#6d6d6b','#ffffff',[1743283761,2019826775,65607160,332668706,1248640689]],['رملي','#cbbba5','#221a16',[1327788048,198320401,1882445912,1693140790,1741831240]],['بني','#4a3329','#f7ece2',[1327117034,1763878210,140552537,1499753645,1868514501]]];
var WEEK=[['الأحد',542237138],['الاثنين',1027636577],['الثلاثاء',592138380],['الأربعاء',404458202],['الخميس',1347162686]];
var TRIO=[812191499,1968086546,65607160],GIFT=[1327788048,253321824,1426450722,30372759];

/* الهيدر */
function header(){
 D.body.append(el('<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="pxlight" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .965 0 0 0 0 .933 0 0 0 0 .902 -.62 -.62 -.62 0 1.6"/></filter><filter id="pxdark" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .1 0 0 0 0 .078 0 0 0 0 .075 -.62 -.62 -.62 0 1.6"/></filter></svg>'));
 var h=$('header.store-header');if(!h)return;var bar=$('.promotion-banner-wrapper');
 var f=function(){H.style.setProperty('--hh',h.offsetHeight+'px');H.classList.toggle('px-top',scrollY<60)};f();
 addEventListener('scroll',function(){H.classList.toggle('px-top',scrollY<60)},{passive:true});addEventListener('resize',f);setTimeout(f,1200);
}
/* الهيرو */
function hero(){
 var e=el('<section class="px-hero" aria-label="تشكيلة الشتاء"><div class="st"><picture class="bg"><source media="(max-width:767px)" srcset="'+B+'phx-tall.webp"><img src="'+B+'phx-wide.webp" alt="" fetchpriority="high"></picture>'+
 '<div class="wm" aria-hidden="true">العنقاء</div>'+
 '<picture class="fg"><source media="(max-width:767px)" srcset="'+B+'phx-tall-cut.webp"><img src="'+B+'phx-wide-cut.webp" alt="عنقاء من قماش العبايات"></picture></div><canvas aria-hidden="true"></canvas>'+
 '<div class="tx"><div><h1>شتاء العنقاء</h1><p>مخمل، وجوخ كشميري، وكريب.</p></div><div class="ac"><a class="px-btn" href="'+cat('YwGZmg')+'">تسوقي الشتاء</a><button type="button" class="code" data-c="NA22"><span>خصم 10% بكود</span><b>NA22</b></button></div></div></section>');
 $('.code',e).onclick=function(){var b=this,s=$('span',b),o=s.textContent;(navigator.clipboard?navigator.clipboard.writeText('NA22'):Promise.reject()).then(function(){s.textContent='انسخ الكود';b.classList.add('ok');setTimeout(function(){s.textContent=o;b.classList.remove('ok')},1800)}).catch(function(){})};
 return e}
function heroRun(e){
 var wm=$('.wm',e),st=$('.st',e);requestAnimationFrame(function(){e.classList.add('in')});if(RM)return;
 var mx=0,cx=0,vis=true;e.addEventListener('pointermove',function(v){if(v.pointerType==='mouse')mx=v.clientX/innerWidth-.5});
 var c=$('canvas',e),x=c.getContext('2d'),W,Hh,dp=Math.min(devicePixelRatio||1,2),A=[];
 function size(){W=e.offsetWidth;Hh=e.offsetHeight;c.width=W*dp;c.height=Hh*dp;x.setTransform(dp,0,0,dp,0,0)}size();addEventListener('resize',size);
 for(var i=0;i<(innerWidth<768?26:54);i++)A.push({x:Math.random(),y:Math.random(),r:.5+Math.random()*1.7,v:.0004+Math.random()*.0011,p:Math.random()*6.3,h:Math.random()<.32});
 new IntersectionObserver(function(q){vis=q[0].isIntersecting;if(vis)tick()}).observe(e);var on=false;
 function tick(){if(on)return;on=true;(function f(t){if(!vis){on=false;return}
  cx+=(mx-cx)*.05;var s=Math.min(1,scrollY/Hh);wm.style.transform='translate3d('+(cx*-34)+'px,'+(s*Hh*.16)+'px,0)';st.style.transform='scale('+(1+s*.07)+')';
  x.clearRect(0,0,W,Hh);A.forEach(function(a){a.y-=a.v;if(a.y<-.02){a.y=1.02;a.x=Math.random()}var X=a.x*W+Math.sin(t/1700+a.p)*16,o=Math.min(1,(1-a.y)*3)*Math.min(1,a.y*4);x.fillStyle=a.h?'rgba(232,104,44,'+o*.85+')':'rgba(38,28,24,'+o*.42+')';x.beginPath();x.arc(X,a.y*Hh,a.r,0,6.3);x.fill()});requestAnimationFrame(f)})(0)}}

/* الجناح */
function wing(){
 var e=el('<section class="px-wing"><div class="fan">'+CATS.map(function(c,i){return'<a href="'+cat(c[0])+'" data-i="'+i+'" style="--i:'+i+'" aria-label="'+c[1]+'"><i></i></a>'}).join('')+'</div><div class="cap"><h2>كل ريشة قَصّة</h2><a class="now" href="#"></a></div></section>');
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
 var e=el('<section class="px-gift" hidden><div class="t"><h2></h2><p>اختاري أربع عبايات من أي قسم، والرابعة علينا.</p><a class="px-btn" href="'+cat('AXdNKP')+'">ابدئي الاختيار</a></div><div class="q"></div></section>');
 salla$().then(function(){return salla.product.api.offers(812191499)}).then(function(r){var d=r.data;d=(Array.isArray(d)?d:[d]).filter(function(o){return o&&o.status==='active'&&o.offer_type==='buy_x_get_y'&&o.buy&&o.buy.quantity===3})[0];if(!d)return;
  $('h2',e).textContent=d.name;return load(GIFT).then(function(){$('.q',e).innerHTML=GIFT.map(function(i,k){var p=P[i];return p?'<a href="'+p.url+'" class="'+(k===3?'free':'')+'"><i style="background-image:url(&quot;'+pic(p,520)+'&quot;)"></i><b>'+(k===3?'مجانًا':['الأولى','الثانية','الثالثة'][k])+'</b></a>':''}).join('');e.hidden=false;see(e)})}).catch(function(){});
 return e}

/* البليزر */
function trio(){
 var e=el('<section class="px-trio"><div class="g"></div><div class="t"><h2>البليزر</h2><p>قَصّة رسمية، وياقة عريضة، وطول كامل.</p><a class="px-btn lt" href="'+cat('gBDgnz')+'">كل البليزر</a></div></section>');
 once(e,function(){load(TRIO).then(function(){$('.g',e).innerHTML=TRIO.map(function(i,k){var p=P[i];return p?'<a href="'+p.url+'" aria-label="'+esc(p.name)+'"><img alt="" src="'+pic(p,900)+'"></a>':''}).join('')})});return e}
/* ليل العنقاء */
function night(){return el('<section class="px-night"><img class="f" src="'+B+'phx-feather.webp" alt="" loading="lazy"><div class="t"><h2>كولكشن العنقاء</h2><p>تطريز وقصّات تحمل اسمنا.</p><a class="px-btn lt" href="'+cat('PynZPD')+'">شوفي الكولكشن</a></div></section>')}
/* الألوان */
function colours(){
 var e=el('<section class="px-col"><div class="t"><h2>اختاري لونك</h2><div class="l" role="tablist">'+COL.map(function(c,i){return'<button type="button" role="tab" data-i="'+i+'" style="--c:'+c[1]+'">'+c[0]+'</button>'}).join('')+'</div></div><div class="g"></div></section>');
 var g=$('.g',e),bs=$$('button',e),k=0;
 function show(i){var c=COL[i],me=++k;e.style.setProperty('--bg',c[1]);e.style.setProperty('--fg',c[2]);bs.forEach(function(b,j){b.setAttribute('aria-selected',j===i)});g.classList.add('sw');
  load(c[3]).then(function(){if(me!==k)return;setTimeout(function(){g.innerHTML=c[3].filter(function(x){return P[x]}).map(function(x){return card(P[x])}).join('');g.scrollLeft=0;g.classList.remove('sw')},180)})}
 bs.forEach(function(b){b.onclick=function(){show(+b.dataset.i);b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}});
 e.style.setProperty('--bg',COL[2][1]);e.style.setProperty('--fg',COL[2][2]);once(e,function(){show(2)});return e}
/* أسبوع الدوام */
function week(){
 var e=el('<section class="px-week"><div class="t"><h2>من الأحد إلى الخميس</h2><a class="px-more" href="'+cat('nWGyqr')+'">كل عبايات الدوام</a></div><div class="g">'+WEEK.map(function(w,i){return'<a href="'+cat('nWGyqr')+'" class="'+(i?'':'on')+'"><i></i><em>'+w[0]+'</em><b></b></a>'}).join('')+'</div></section>');
 var A=$$('.g a',e);A.forEach(function(a){a.addEventListener('pointerenter',function(v){if(v.pointerType==='mouse')A.forEach(function(b){b.classList.toggle('on',b===a)})})});
 once(e,function(){load(WEEK.map(function(w){return w[1]})).then(function(){A.forEach(function(a,i){var p=P[WEEK[i][1]];if(!p)return;a.href=p.url;$('i',a).style.backgroundImage='url("'+pic(p,800)+'")';$('b',a).innerHTML=esc(p.name)+'<span>'+price(p)+'</span>'})})});return e}
function ship(){return el('<section class="px-ship"><h2>شحن سريع وتوصيل آمن</h2><a class="px-more" href="'+root+'/p/pKRjr">تفاصيل التوصيل والشحن</a></section>')}

var IO=new IntersectionObserver(function(x){x.forEach(function(i){if(i.isIntersecting){i.target.classList.add('px-in');IO.unobserve(i.target)}})},{rootMargin:'0px 0px -12% 0px'});
function see(e){if(e){e.classList.add('px-rv');IO.observe(e)}}

function home(){
 var m=$('main');if(!m)return;H.classList.add('px-home');
 var S=$$(':scope>section',m);if(!S.length)S=$$('main section');
 var is=function(e,c){return e&&e.className.indexOf(c)>-1};
 var put=function(ref,n){ref.parentNode.insertBefore(n,ref);see(n);return n};
 var hr=hero();if(is(S[0],'advanced-slider')){S[0].classList.add('px-off');S[0].parentNode.insertBefore(hr,S[0])}else m.prepend(hr);heroRun(hr);
 put(hr.nextSibling||S[1],wing());
 var B1=S.filter(function(s){return is(s,'fixed-banner')}),R=S.filter(function(s){return is(s,'best-offers')||is(s,'custom-products')}),ph=S.filter(function(s){return is(s,'photos-slider')})[0];
 if(ph){ph.classList.add('px-off');put(ph,gift())}
 [trio,night,colours,week,ship].forEach(function(f,i){if(B1[i]){B1[i].classList.add('px-off');put(B1[i],f())}});
 R.forEach(function(r,i){r.classList.add('px-rail');see(r)});if(R[3])R[3].classList.add('px-dark');if(R[0])R[0].classList.add('px-first');
 S.forEach(function(s){if(is(s,'custom-reviews'))s.classList.add('px-rev');if(is(s,'faq'))s.classList.add('px-faq');if(is(s,'--stats'))s.classList.add('px-stats')});
}
function category(){
 H.classList.add('px-cat');var id=location.pathname.split('/').pop(),i=-1;CATS.forEach(function(c,k){if(c[0]===id)i=k});
 var m=$('main .products-index,main .container')||$('main');if(!m)return;var t=$('main h1');
 var e=el('<div class="px-chead"><div class="w"><h1></h1><nav>'+CATS.map(function(c,k){return'<a href="'+cat(c[0])+'"'+(k===i?' aria-current="page"':'')+'>'+c[1]+'</a>'}).join('')+'</nav></div><i></i></div>');
 $('h1',e).textContent=i>-1?CATS[i][1]:(t?t.textContent.trim():D.title.split('|')[0]);if(t)t.classList.add('px-off');
 $('main').prepend(e);var on=$('[aria-current]',e);if(on){var nv=on.parentNode;nv.scrollLeft+=on.getBoundingClientRect().left-nv.getBoundingClientRect().left-(nv.offsetWidth-on.offsetWidth)/2}
 if(i>-1)load([CATS[i][2]]).then(function(){var p=P[CATS[i][2]];if(p){$('i',e).style.backgroundImage='url("'+pic(p,900)+'")';e.classList.add('has')}})}
function footer(){var f=$('footer.store-footer');if(!f)return;f.prepend(el('<div class="px-end" style="background-image:url('+B+'phx-night.webp)"><p>من كل رماد، جناح</p><div aria-hidden="true">العنقاء</div></div>'))}

ready(function(){var c=D.body.className;header();
 if(/(^|\s)index(\s|$)/.test(c))home();else if(/product-single/.test(c)){H.classList.add('px-pdp');salla$().then(function(){setTimeout(function(){$$('.s-product-options-option-label small').forEach(function(x){if(/^[\s.]*$/.test(x.textContent))x.remove()})},1500)})}else if(/\/category\//.test(location.pathname)||/product-index/.test(c))category();else if(/(^|\s)cart/.test(c))H.classList.add('px-cart');
 footer();if(/color-mode-dark/.test(c)){D.body.classList.remove('color-mode-dark');D.body.classList.add('color-mode-light')}});
})();
