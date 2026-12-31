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
 addEventListener("pointerdown",load,{once:true,passive:true});})();

(function(){var f=document.querySelector("[data-hero-calc]");if(!f)return;
 var m=f.querySelector('[name="mass"]'),a=f.querySelector('[name="area"]'),
 out=f.querySelector("[data-hero-result]"),msg=f.querySelector("[data-hero-msg]");
 function calc(){var mv=parseFloat(m.value),av=parseFloat(a.value);
  if(!isFinite(mv)||!isFinite(av)||mv<=0||av<=0){out.textContent="—";msg.textContent="Enter a mass and wing area above zero.";return;}
  var ws=mv/av;out.textContent=ws.toFixed(1)+" kg/m²";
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

// v12: mark current section in top + bottom nav
(function(){var path=location.pathname;
var section=path.indexOf('/tools/')>-1||path.indexOf('/calculators/')>-1?'calculators':
 path.indexOf('/learn/')>-1?'learn':
 (path.indexOf('/resources/')>-1||path.indexOf('/glossary/')>-1)?'resources':
 (path.indexOf('/about/')>-1||path.indexOf('/newsletter/')>-1)?'about':
 (path==='/'||path==='/ar/'||path==='/index.html'||path==='/ar/index.html')?'home':'';
document.querySelectorAll('.nav nav a,.bottom-nav a').forEach(function(link){
 var u=new URL(link.href,location.href);var p=u.pathname;
 var s=p.indexOf('/calculators/')>-1?'calculators':p.indexOf('/learn/')>-1?'learn':
  p.indexOf('/resources/')>-1?'resources':p.indexOf('/about/')>-1?'about':
  (p==='/'||p==='/ar/'||p.endsWith('/index.html'))?'home':'';
 if(s&&s===section)link.setAttribute('aria-current','page');});})();
