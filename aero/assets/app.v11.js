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
