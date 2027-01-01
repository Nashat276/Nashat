"use strict";
var y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
document.querySelectorAll("[data-copy]").forEach(function(b){b.addEventListener("click",async function(){
 var hint=b.parentElement.querySelector("[data-copy-hint]");
 try{await navigator.clipboard.writeText(b.dataset.copy);if(hint)hint.textContent="Copied.";}
 catch(e){if(hint)hint.textContent=b.dataset.copy;}});});
(function(){var btns=document.querySelectorAll(".chipbtn"),cards=document.querySelectorAll(".learn-card");
 btns.forEach(function(b){b.addEventListener("click",function(){var f=b.dataset.filter;
  btns.forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
  cards.forEach(function(c){c.hidden=!(f==="all"||c.dataset.topic===f)});});});})();
(function(){var loaded=false;function load(){if(loaded)return;loaded=true;
 var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=G-C98XM2XQFF";
 document.head.appendChild(s);window.dataLayer=window.dataLayer||[];
 window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config","G-C98XM2XQFF");}
 addEventListener("pointerdown",load,{once:true,passive:true});addEventListener("keydown",load,{once:true});})();

(function(){var f=document.querySelector("[data-hero-calc]");if(!f)return;
 var m=f.querySelector('[name="mass"]'),a=f.querySelector('[name="area"]'),
 out=f.querySelector("[data-hero-result]"),msg=f.querySelector("[data-hero-msg]");
 function calc(){var mv=parseFloat(m.value),av=parseFloat(a.value);
  if(!isFinite(mv)||!isFinite(av)||mv<50||mv>200000||av<1||av>1000){out.textContent="0";msg.textContent="Mass 50–200,000 kg; wing area 1–1,000 m².";return;}
  var ws=mv/av;out.textContent="m/S = "+ws.toFixed(1)+" kg/m² · W/S = "+Math.round(ws*9.81)+" N/m²";
  msg.textContent=ws<110?"Typical light aircraft.":"Higher wing loading — faster, firmer ride.";}
 f.addEventListener("input",calc);calc();})();

// v11: mark current bottom-nav item
(function(){var path=location.pathname,hash=location.hash;
document.querySelectorAll('.bottom-nav a').forEach(function(link){
  var u=new URL(link.href,location.href);
  var samePage=u.pathname===path||(path.endsWith('/')&&u.pathname===path+'index.html');
  if(samePage&&(!u.hash||u.hash===hash))link.setAttribute('aria-current','page');
});})();

// v12: glossary search (EN/AR, client-side, nothing uploaded)
(function(){var input=document.querySelector('[data-glossary-search]');if(!input)return;
var terms=[].slice.call(document.querySelectorAll('.term'));
var count=document.querySelector('[data-glossary-count]');
function norm(s){return s.toLowerCase().replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ً-ٰٟ]/g,'')}function run(){var q=norm(input.value.trim());var shown=0;
terms.forEach(function(el){var hit=!q||norm(el.textContent).indexOf(q)>-1;
el.style.display=hit?'':'none';if(hit)shown++;});
if(count)count.textContent=q?(shown?shown+' / '+terms.length:'No results / لا نتائج'):'';}
input.addEventListener('input',run);run();})();

// v39: mark exactly one current section in top + bottom nav
(function(){function sec(path){path=path.replace(/\/index\.html$/,'/');
 var m=path.match(/\/(learn|calculators|tools|industry|magazine|about|resources|glossary|newsletter)\//);
 if(m)return m[1]==='tools'?'calculators':m[1];
 return /(^|\/)aero\/(ar\/)?$/.test(path)||path==='/'||path==='/ar/'?'home':'';}
var section=sec(location.pathname);
document.querySelectorAll('.nav nav a,.bottom-nav a').forEach(function(link){
 link.removeAttribute('aria-current');
 var u=new URL(link.href,location.href);
 var lang=(document.documentElement.lang==='ar')===(u.pathname.indexOf('/ar/')>-1);
 if(lang&&section&&sec(u.pathname)===section)link.setAttribute('aria-current','page');});})();

// v13: site search over calculators, notes, glossary and hubs (EN/AR)
(function(){var input=document.querySelector('[data-site-search]');if(!input)return;
var box=document.querySelector('[data-site-search-results]');
var count=document.querySelector('[data-site-search-count]');
var ar=document.documentElement.lang==='ar';
var base=ar?'../':'';
var items=[
 ['Wing Loading Calculator','تحميل الجناح','Calculator','tools/wing-loading/index.html','calculator حاسبة wing load mass area stall تحميل جناح حمولة جناح'],
 ['Lift Estimator','تقدير الرفع','Calculator','tools/lift/index.html','lift speed wing cl calculator حاسبة'],
 ['Reynolds Number Calculator','عدد رينولدز','Calculator','tools/reynolds/index.html','reynolds flow laminar turbulent calculator حاسبة'],
 ['Pressure Converter','محول الضغط','Converter','tools/pressure/index.html','pressure psi bar atm kpa calculator حاسبة محول'],
 ['Torque Converter','محول العزم','Converter','tools/torque/index.html','torque nm lbf ft kgf calculator حاسبة محول'],
 ['How does lift reach the fuselage?','كيف يصل الرفع إلى جسم الطائرة؟','Structures','learn/wing-load-path.html','spar rib skin load path هياكل'],
 ['How do you know an FEA result deserves trust?','كيف تعرف إن نتيجة FEA تستحق الثقة؟','FEA','learn/fea-mesh-checks.html','fea mesh convergence ansys شبكة'],
 ['Why does bending the wingtip save fuel?','ليش الوينغلت بيوفّر وقود؟','Aerodynamics','learn/winglets-explained.html','winglet induced drag vortex وينغلت'],
 ['What is modal analysis actually solving?','التحليل النمطي والاهتزاز','Dynamics','learn/modal-analysis-basics.html','modal frequency vibration اهتزاز'],
 ['What does overhaul discipline teach every engineer?','انضباط العمرة والصيانة','MRO','learn/mro-inspection-mindset.html','mro overhaul inspection صيانة عمرة'],
 ['When should a hand calculation overrule FEA?','حساب يدوي ضد FEA','FEA','learn/hand-calc-vs-fea.html','hand calc fea check'],
 ['Engineering glossary EN/AR','مسرد المصطلحات عربي إنجليزي','Glossary','glossary/index.html','glossary terms مصطلحات مسرد'],
 ['Flight Notes weekly','نشرة Flight Notes أسبوعيًا','Newsletter','newsletter/index.html','newsletter weekly نشرة أسبوعية'],
 ['Diagrams you can share','رسوم قابلة للمشاركة','Resources','resources/index.html','diagram svg share رسوم']
];
function norm(s){return s.toLowerCase().replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ً-ٰٟ]/g,'')}
function run(){var q=norm(input.value.trim());box.innerHTML='';
 if(!q){count.textContent='';return}
 var hits=items.filter(function(it){return norm(it.join(' ')).indexOf(q)>-1}).slice(0,6);
 count.textContent=hits.length?(ar?hits.length+' نتيجة':hits.length+' result'+(hits.length>1?'s':'')):(ar?'لا نتائج':'No results');
 hits.forEach(function(it){var link=document.createElement('a');link.className='search-hit';
  var arMap={'learn/wing-load-path.html':'learn/wing-load-path.html','learn/fea-mesh-checks.html':'learn/fea-mesh-checks.html','learn/winglets-explained.html':'learn/winglets-explained.html','glossary/index.html':'glossary/index.html','newsletter/index.html':'newsletter/index.html','resources/index.html':'resources/index.html'};link.href=ar&&arMap[it[3]]?arMap[it[3]]:base+it[3];
  var tag=document.createElement('span');tag.textContent=ar?({Calculator:'حاسبة',Converter:'محول',Structures:'هياكل',FEA:'FEA',Aerodynamics:'ديناميكا هوائية',Dynamics:'اهتزاز',MRO:'صيانة',Glossary:'مسرد',Newsletter:'نشرة',Resources:'مكتبة'}[it[2]]||it[2]):it[2];
  var title=document.createElement('strong');title.textContent=ar?it[1]:it[0];
  link.appendChild(tag);link.appendChild(title);box.appendChild(link);});}
input.addEventListener('input',run);})();

// v15: measurement-ready events on the existing deferred GA only.
// No new provider; nothing loads before first interaction (as before).
(function(){window.dataLayer=window.dataLayer||[];
if(!window.gtag)window.gtag=function(){dataLayer.push(arguments)};
document.addEventListener('click',function(e){
 var el=e.target.closest?e.target.closest('[data-event]'):null;if(!el)return;
 try{gtag('event',el.dataset.event,{page_path:location.pathname});}catch(_){}});})();

// v15 ChatGPT detail: calculator/search use events, no input values recorded.
(function(){var seen={};function send(name,kind){if(seen[name+kind])return;seen[name+kind]=1;
 try{gtag('event',name,{page_path:location.pathname,calculator:kind||''});}catch(_){}}
document.addEventListener('input',function(e){
 var form=e.target.closest?e.target.closest('[data-calc]'):null;
 if(form)send('calculator_use',form.dataset.calc);
 if(e.target.matches&&e.target.matches('[data-site-search]'))send('site_search','');},true);})();

// v16 self-healing: remove any legacy service worker / cache from older
// versions once per session, without reloading (no refresh loop).
(function(){try{
 if(sessionStorage.getItem('sw-cleaned'))return;sessionStorage.setItem('sw-cleaned','1');
 if('serviceWorker' in navigator)navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister()})}).catch(function(){});
 if(window.caches)caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k)})}).catch(function(){});
}catch(_){}})();

// v17: scroll reveal, animated counters, card light tracking (native, light)
(function(){var els=document.querySelectorAll('.section,.flight-visual,.stat');
 if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(function(e){e.classList.add('in')});return}
 els.forEach(function(e){e.classList.add('reveal')});
 var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.12});
 els.forEach(function(e){io.observe(e)});})();
(function(){var nums=document.querySelectorAll('[data-count]');if(!nums.length)return;
 function run(el){var end=parseFloat(el.dataset.count),t0=null;
  function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1200);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)}
  requestAnimationFrame(step)}
 if(!('IntersectionObserver' in window)){nums.forEach(run);return}
 var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){run(en.target);io.unobserve(en.target)}})},{threshold:.4});
 nums.forEach(function(e){io.observe(e)});})();
document.addEventListener('pointermove',function(e){var c=e.target.closest?e.target.closest('.card'):null;if(!c)return;
 var r=c.getBoundingClientRect();c.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
 c.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%')},{passive:true});

// v18 interactive airfoil lab (original, educational thin-airfoil estimate)
(function(){var c=document.querySelector('[data-airfoil-lab]');if(!c)return;
var ctx=c.getContext('2d'),W=c.width,H=c.height;
var aoa=c.closest('.lab').querySelector('[data-aoa]'),spd=c.closest('.lab').querySelector('[data-speed]'),cam=c.closest('.lab').querySelector('[data-camber]');
var outA=c.closest('.lab').querySelector('[data-aoa-out]'),outS=c.closest('.lab').querySelector('[data-speed-out]'),outC=c.closest('.lab').querySelector('[data-camber-out]');
var liftEl=c.closest('.lab').querySelector('[data-lift]'),dragEl=c.closest('.lab').querySelector('[data-drag]'),ldEl=c.closest('.lab').querySelector('[data-ld]');
var liftBar=c.closest('.lab').querySelector('[data-lift-bar]'),dragBar=c.closest('.lab').querySelector('[data-drag-bar]'),status=c.closest('.lab').querySelector('[data-lab-status]');
var ar=document.documentElement.lang==='ar',reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var parts=[];for(var i=0;i<90;i++)parts.push({x:Math.random()*W,y:40+Math.random()*(H-80),s:.6+Math.random()});
function model(){var a=+aoa.value,v=+spd.value,m=+cam.value/100;
 var cl=2*Math.PI*((a*Math.PI/180)+1.8*m),stall=a>12;
 if(stall)cl*=Math.max(.35,1-(a-12)*.09);
 var cd=.012+cl*cl/(Math.PI*7*.82)+(stall?(a-12)*.012:0);
 var q=.5*1.225*v*v,S=16;return{a:a,v:v,m:m,cl:cl,cd:cd,lift:q*S*cl,drag:q*S*cd,stall:stall}}
function airfoilPath(m){ctx.beginPath();var x0=W*.22,x1=W*.80,yc=H*.56,ch=x1-x0;
 for(var i=0;i<=40;i++){var t=i/40,x=x0+ch*t,yt=5*.12*(.2969*Math.sqrt(t)-.126*t-.3516*t*t+.2843*t*t*t-.1015*t*t*t*t)*ch;
  var ycm=m*ch*(t<.4? (t/.16)*(0.8*t-t*t) : ((1-t)/.36)*(0.2+0.8*t-t*t));
  var y=yc-ycm-yt;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}
 for(var j=40;j>=0;j--){var t2=j/40,x2=x0+ch*t2,yt2=5*.12*(.2969*Math.sqrt(t2)-.126*t2-.3516*t2*t2+.2843*t2*t2*t2-.1015*t2*t2*t2*t2)*ch;
  var ycm2=m*ch*(t2<.4? (t2/.16)*(0.8*t2-t2*t2) : ((1-t2)/.36)*(0.2+0.8*t2-t2*t2));
  ctx.lineTo(x2,yc-ycm2+yt2)}ctx.closePath()}
function draw(t){var d=model();ctx.clearRect(0,0,W,H);
 ctx.fillStyle='#07090d';ctx.fillRect(0,0,W,H);
 ctx.strokeStyle='rgba(255,255,255,.06)';ctx.lineWidth=1;
 for(var gx=0;gx<W;gx+=80){ctx.beginPath();ctx.moveTo(gx,0);ctx.lineTo(gx,H);ctx.stroke()}
 for(var gy=0;gy<H;gy+=80){ctx.beginPath();ctx.moveTo(0,gy);ctx.lineTo(W,gy);ctx.stroke()}
 var cx=W*.5,cy=H*.56;
 parts.forEach(function(p){if(!reduce){p.x+=p.s*(1.2+d.v/28);if(p.x>W+10){p.x=-10;p.y=40+Math.random()*(H-80)}}
  var dx=(p.x-cx)/(W*.34),dy=(p.y-cy)/(H*.30),r=dx*dx+dy*dy;
  var bend=r<2.2? Math.exp(-r*1.4)*(d.stall?26:-(14+d.a*2.2))*(p.y<cy?1:-.35):0;
  var wob=d.stall&&p.x>cx?Math.sin(t/90+p.y)*7*Math.exp(-Math.abs(p.x-cx)/260):0;
  ctx.fillStyle=p.y<cy?'rgba(228,200,138,.85)':'rgba(106,158,234,.75)';
  ctx.beginPath();ctx.arc(p.x,p.y+bend+wob,2.1,0,7);ctx.fill()});
 ctx.save();ctx.translate(cx,cy);ctx.rotate(-d.a*Math.PI/180);ctx.translate(-cx,-cy);
 var g=ctx.createLinearGradient(W*.2,0,W*.85,H);g.addColorStop(0,'#e4c88a');g.addColorStop(.55,'#c8a86c');g.addColorStop(1,'#4875c2');
 airfoilPath(d.m);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(255,255,255,.65)';ctx.lineWidth=2;ctx.stroke();ctx.restore();
 ctx.strokeStyle='#e4c88a';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(cx,cy-40);ctx.lineTo(cx,cy-40-Math.max(18,Math.min(150,d.lift/900)));ctx.stroke();
 ctx.fillStyle='#f0ede6';ctx.font='700 24px system-ui';ctx.fillText('FLOW',36,48);
 ctx.font='600 20px system-ui';ctx.fillStyle=d.stall?'#ffb4ab':'#b0bcce';
 ctx.fillText(d.stall?(ar?'انفصال الهواء':'FLOW SEPARATION'):(ar?'هواء ملتصق بالجناح':'ATTACHED FLOW'),36,H-30);
 outA.textContent=d.a+'°';outS.textContent=d.v+' m/s';outC.textContent=cam.value+'%';
 liftEl.textContent=Math.round(d.lift).toLocaleString(ar?'ar-EG':'en-US')+' N';
 dragEl.textContent=Math.round(d.drag).toLocaleString(ar?'ar-EG':'en-US')+' N';
 ldEl.textContent=(d.cl/d.cd).toFixed(1);
 liftBar.style.width=Math.min(100,Math.max(0,d.lift/1600))+'%';
 dragBar.style.width=Math.min(100,Math.max(0,d.drag/160))+'%';
 status.classList.toggle('stall',d.stall);
 status.textContent=d.stall?(ar?'زاوية الهجوم عدّت حد الانهيار التقريبي: الرفع يهبط والمقاومة تقفز. رجّع الزاوية وشوف الفرق.':'Angle of attack passed the approximate stall limit: lift falls and drag jumps. Bring it back and watch the difference.')
 :(ar?'جرّب ترفع زاوية الهجوم فوق 12° لتشوف الانهيار، أو غيّر الانحناء والسرعة. نموذج تعليمي تقريبي.':'Push angle of attack past 12° to see stall, or change camber and speed. Educational approximation.');
 if(!reduce)requestAnimationFrame(draw)}
[aoa,spd,cam].forEach(function(el){el.addEventListener('input',function(){if(reduce)draw(0)})});
draw(0)})();
document.querySelectorAll('.reveal').forEach(el=>new IntersectionObserver((e,o)=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}}),{threshold:.18}).observe(el));

// v29 industry filter
(function(){var btns=document.querySelectorAll('[data-ind-filter]'),cards=document.querySelectorAll('.ind-card');
 btns.forEach(function(b){b.addEventListener('click',function(){var f=b.dataset.indFilter;
  btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
  cards.forEach(function(c){c.hidden=!(f==='all'||c.dataset.cat===f)});});});})();

// v31 live aviation news: multiple RSS sources, auto-refresh, no server needed
(function(){var box=document.querySelector('[data-live-news]');if(!box)return;
var ar=document.documentElement.lang==='ar';
var feeds=[
 {name:'Simple Flying',cat:'airlines',url:'https://simpleflying.com/feed'},
 {name:'FlightGlobal',cat:'industry',url:'https://www.flightglobal.com/feed/'},
 {name:'AeroTime',cat:'airlines',url:'https://www.aerotime.aero/feed'},
 {name:'AirlineReporter',cat:'airports',url:'https://airlinereporter.com/feed/'},
 {name:'AVweb',cat:'industry',url:'https://www.avweb.com/feed/'},
 {name:'DroneDJ',cat:'drones',url:'https://dronedj.com/feed/'},
 {name:'sUAS News',cat:'drones',url:'https://www.suasnews.com/feed/'},
 {name:'Airport Technology',cat:'airports',url:'https://www.airport-technology.com/feed/'},
 {name:'EASA',cat:'safety',url:'https://www.easa.europa.eu/en/newsroom-and-events/news/feed.xml'},
 {name:'FAA',cat:'safety',url:'https://www.faa.gov/newsroom/press_releases/rss'},
 {name:'NASA',cat:'space',url:'https://www.nasa.gov/news-release/feed/'},
 {name:'Aviation Week',cat:'industry',url:'https://aviationweek.com/rss.xml'},
 {name:'The Air Current',cat:'industry',url:'https://theaircurrent.com/feed/'},
 {name:'Airbus',cat:'industry',url:'https://www.airbus.com/en/rss-feeds/newsroom'},
 {name:'Flightradar24',cat:'airlines',url:'https://www.flightradar24.com/blog/feed/'},
 {name:'UAS Vision',cat:'drones',url:'https://www.uasvision.com/feed/'},
 {name:'DroneLife',cat:'drones',url:'https://dronelife.com/feed/'},
 {name:'Aerospace Technology',cat:'industry',url:'https://www.aerospace-technology.com/feed/'},
 {name:'NASA Aeronautics',cat:'space',url:'https://www.nasa.gov/aeronautics/feed/'},
];
var grid=box.querySelector('[data-news-grid]'),status=box.querySelector('[data-news-status]'),filter='all',items=[];
try{items=JSON.parse(localStorage.getItem('nashat-live-news-v40')||'[]').filter(function(x){return x&&typeof x.title==='string'&&safeUrl(x.link)&&Date.now()-x.ts<72*3600000})}catch(e){}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function strip(s){var d=new DOMParser().parseFromString(String(s||''),'text/html');return (d.body.textContent||'').replace(/\s+/g,' ').trim()}
function safeUrl(u){try{var x=new URL(String(u||''));return x.protocol==='https:'?x.href:''}catch(e){return ''}}
function catOf(x){var s=(x.title+' '+x.desc).toLowerCase();
 if(/drone|uav|unmanned|evtol|air taxi/.test(s))return'drones';
 if(/airport|runway|terminal|air traffic|atc/.test(s))return'airports';
 if(/airbus|boeing|rolls-royce|ge aerospace|safran|factory|manufactur|engine|delivery|order/.test(s))return'industry';
 return x.cat||'airlines'}
function ago(ts){var m=Math.max(1,Math.round((Date.now()-ts)/60000));
 if(m<60)return ar?('قبل '+m+' دقيقة'):(m+' min ago');
 var h=Math.round(m/60);if(h<24)return ar?('قبل '+h+' ساعة'):(h+' h ago');
 var d=Math.round(h/24);return ar?('قبل '+d+' يوم'):(d+' d ago')}
function render(){var list=items.filter(function(x){return filter==='all'||x.cat===filter}).slice(0,18);
 if(!list.length){grid.innerHTML='<div class="news-empty">'+(ar?'عم نجيب أحدث الأخبار…':'Loading the latest headlines…')+'</div>';return}
 grid.innerHTML=list.map(function(x){return '<article class="news-card">'+(safeUrl(x.img)?'<img src="'+esc(safeUrl(x.img))+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'')+
 '<div class="news-body"><div class="news-meta"><span>'+esc(x.source)+'</span><span>'+ago(x.ts)+'</span></div>'+
 '<h3><a href="'+esc(safeUrl(x.link)||'#')+'" target="_blank" rel="noopener noreferrer">'+esc(x.title)+'</a></h3><p>'+esc(x.desc)+'</p></div></article>'}).join('')}
box.querySelectorAll('[data-news-filter]').forEach(function(b){b.addEventListener('click',function(){filter=b.dataset.newsFilter;
 box.querySelectorAll('[data-news-filter]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});render()})});
function viaJson(f){return fetch('https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent(f.url),{cache:'no-store'})
 .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){if(d.status!=='ok')throw 0;
  return d.items.map(function(it){var img=(it.thumbnail||(it.enclosure&&it.enclosure.link)||'');
   if(!img){var m=String(it.description||'').match(/<img[^>]+src=["']([^"']+)/i);img=m?m[1]:''}
   return{title:strip(it.title),link:it.link,desc:strip(it.description).slice(0,220),img:img,source:f.name,cat:f.cat,ts:Date.parse(it.pubDate)||Date.now()}})})}
function viaXml(f){return fetch('https://api.allorigins.win/raw?url='+encodeURIComponent(f.url),{cache:'no-store'})
 .then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(txt){
  var doc=new DOMParser().parseFromString(txt,'text/xml');
  return Array.from(doc.querySelectorAll('item,entry')).slice(0,20).map(function(it){
   function tx(s){var e=it.querySelector(s);return e?e.textContent:''}
   var link=tx('link');var le=it.querySelector('link');if(le&&le.getAttribute('href'))link=le.getAttribute('href');
   var desc=tx('description')||tx('summary');var m=desc.match(/<img[^>]+src=["']([^"']+)/i);
   var enc=it.querySelector('enclosure');var img=m?m[1]:(enc?enc.getAttribute('url'):'');
   return{title:strip(tx('title')),link:link,desc:strip(desc).slice(0,220),img:img||'',source:f.name,cat:f.cat,ts:Date.parse(tx('pubDate')||tx('published')||tx('updated'))||Date.now()}})})}
function load(){status.textContent=ar?'عم نحدّث الأخبار الآن…':'Updating headlines now…';
 Promise.allSettled(feeds.map(function(f){return viaJson(f).catch(function(){return viaXml(f)})})).then(function(rs){
  var fresh=[];rs.forEach(function(r){if(r.status==='fulfilled')fresh=fresh.concat(r.value)});
  if(fresh.length){var seen={},merged=[];
   fresh.filter(function(x){return Date.now()-x.ts<72*3600000}).sort(function(a,b){return b.ts-a.ts}).forEach(function(x){x.cat=catOf(x);var k=x.link||x.title;
    if(x.title&&x.link&&!seen[k]){seen[k]=1;merged.push(x)}});
   items=merged.slice(0,80);
   try{localStorage.setItem('nashat-live-news-v40',JSON.stringify(items))}catch(e){}}
  render();
  var now=new Date().toLocaleTimeString(ar?'ar-JO':'en-GB',{hour:'2-digit',minute:'2-digit'});
  status.textContent=fresh.length?((ar?'آخر تحديث ':'Updated ')+now+(ar?' · يتحدّث تلقائيًا كل دقيقة':' · auto-refresh every minute'))
   :(ar?'تعذّر جلب جديد الآن، عم نعرض آخر أخبار محفوظة ونعيد المحاولة تلقائيًا':'Could not fetch new headlines; showing saved ones and retrying automatically');
 })}
render();load();setInterval(function(){if(!document.hidden)load()},60000);document.addEventListener('visibilitychange',function(){if(!document.hidden)load()});
document.addEventListener('visibilitychange',function(){if(!document.hidden)load()});
})();

// v31 monetisation: set client id once after AdSense approval and ads activate site-wide
window.NASHAT_ADSENSE_CLIENT=window.NASHAT_ADSENSE_CLIENT||'';
(function(){var cid=window.NASHAT_ADSENSE_CLIENT;if(!cid)return;
 var s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';
 s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+encodeURIComponent(cid);
 document.head.appendChild(s);
 document.querySelectorAll('[data-ad-slot]').forEach(function(el){
  el.innerHTML='<ins class="adsbygoogle" style="display:block" data-ad-client="'+cid+'" data-ad-slot="'+el.dataset.adSlot+'" data-ad-format="auto" data-full-width-responsive="true"></ins>';
  (window.adsbygoogle=window.adsbygoogle||[]).push({});});})();
