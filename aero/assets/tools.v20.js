"use strict";
var form=document.querySelector("[data-calc]");
if(form){
 var kind=form.dataset.calc,out=form.querySelector("[data-result]"),interp=form.querySelector("[data-interp]"),
 msg=form.querySelector("[data-msg]"),inputs=[].slice.call(form.querySelectorAll("input"));
 var defaults={};inputs.forEach(function(i){defaults[i.name]=i.value});
 // restore share-link params, ignoring anything broken or out of range
 try{var q=new URLSearchParams(location.search);
  inputs.forEach(function(i){var v=parseFloat(q.get(i.name));
   if(isFinite(v)&&v>=parseFloat(i.min)&&v<=parseFloat(i.max))i.value=v;});}catch(e){}
 function val(n){var e=form.querySelector('[name="'+n+'"]');return e?parseFloat(e.value):NaN}
 function fmt(n,d){return n.toLocaleString("en-US",{maximumFractionDigits:d,minimumFractionDigits:d})}
 function valid(){for(var k=0;k<inputs.length;k++){var i=inputs[k],v=parseFloat(i.value);
   if(!isFinite(v)||v<parseFloat(i.min)||v>parseFloat(i.max)){
    msg.textContent="Check "+i.name+": enter a number between "+i.min+" and "+i.max+".";
    out.textContent="0";interp.textContent="";return false;}}
  msg.textContent="";return true;}
 function calc(){if(!valid())return "";
  var r="",t="";
  if(kind==="wing-loading"){var ws=val("mass")/val("area");r="m/S = "+fmt(ws,1)+" kg/m² · W/S = "+fmt(ws*9.81,0)+" N/m²";
   t=ws<50?"Very light / glider-like.":ws<110?"Typical light aircraft.":ws<250?"Fast general aviation / small transport.":"Airliner territory.";}
  else if(kind==="lift"){var L=0.5*1.225*Math.pow(val("speed"),2)*val("area")*val("cl");
   r="Lift ≈ "+fmt(Math.round(L),0)+" N ("+fmt(Math.round(L/9.81),0)+" kgf)";
   t="Compare with weight: lift must equal weight in steady level flight.";}
  else if(kind==="reynolds"){var R=val("speed")*val("chord")/1.46e-5;
   r="Re ≈ "+(R/1e6).toFixed(2)+" ×10⁶";
   t=R<5e5?"Laminar-leaning at this scale.":R<3e6?"Transitional — surface finish matters.":"Turbulent-leaning for most wing surfaces.";}
  else if(kind==="pressure"){var p=val("kpa");
   r=fmt(p*0.145038,2)+" psi · "+fmt(p/100,3)+" bar · "+fmt(p/101.325,3)+" atm";
   t="Check whether your source figure is gauge or absolute before using it.";}
  else if(kind==="torque"){var qq=val("nm");
   r=fmt(qq*0.7376,1)+" lbf·ft · "+fmt(qq*10.197,0)+" kgf·cm";
   t="Converted torque is not clamp load — thread friction decides preload.";}
  out.textContent=r;interp.textContent=t;
  try{var u=new URL(location.href);inputs.forEach(function(i){u.searchParams.set(i.name,i.value)});
   history.replaceState(null,"",u);}catch(e){}
  return r;}
 form.addEventListener("input",calc);calc();
 form.querySelector("[data-reset]").addEventListener("click",function(){
  inputs.forEach(function(i){i.value=defaults[i.name]});calc();});
 form.querySelector("[data-example]").addEventListener("click",function(){
  inputs.forEach(function(i){i.value=i.dataset.example});calc();});
 form.querySelectorAll("[data-preset]").forEach(function(b){
  b.addEventListener("click",function(){try{var d=JSON.parse(b.dataset.preset);
   inputs.forEach(function(i){if(d[i.name]!==undefined)i.value=d[i.name]});calc();}catch(e){}});});
 form.querySelector("[data-copy-result]").addEventListener("click",async function(){
  var hint=form.querySelector("[data-copy-hint]"),r=calc();if(!r)return;
  try{await navigator.clipboard.writeText(document.title+" — "+r+" — "+location.href);
   if(hint)hint.textContent="Result copied.";}
  catch(e){if(hint)hint.textContent=r;}});
 var sh=form.querySelector("[data-share]");
 if(sh)sh.addEventListener("click",async function(){calc();
  if(navigator.share){try{await navigator.share({title:document.title,url:location.href})}catch(e){}}
  else{try{await navigator.clipboard.writeText(location.href);
   var h=form.querySelector("[data-copy-hint]");if(h)h.textContent="Share link copied.";}catch(e){}}});
}
