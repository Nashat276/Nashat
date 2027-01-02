/* Nashat.aero events v44 — shared EN/AR, no duplication */
(function(){
"use strict";
var L=document.documentElement.lang==="ar";
var T=L?{score:"النقاط",best:"الأفضل",level:"المستوى",again:"العب مرة ثانية",start:"ابدأ الطيران",pause:"إيقاف مؤقت",resume:"كمّل",hold:"اضغط مطولًا للصعود واترك للنزول — مرّ بين البوابات الذهبية. كل 5 بوابات مستوى أسرع.",crash:"اصطدمت عند",gates:"بوابة",paused:"موقوف مؤقتًا — اضغط كمّل.",km:"كم",hrs:"ساعة تقريبًا",fuel:"وقود تقديري",co2:"انبعاثات تقديرية",note:"تقدير تعليمي تقريبي، مو خطة طيران تشغيلية.",same:"اختر مدينتين مختلفتين.",scenario:"سيناريو",of:"من",correct:"صح",done:"خلصت السيناريوهات الأربعة",restart:"ابدأ من جديد",swap:"بدّل الاتجاه"}
:{score:"Score",best:"Best",level:"Level",again:"Fly again",start:"Start flying",pause:"Pause",resume:"Resume",hold:"Hold to climb, release to descend — pass through the gold gates. Every 5 gates, a faster level.",crash:"You clipped a gate at",gates:"gates",paused:"Paused — press Resume.",km:"km",hrs:"hours approx.",fuel:"estimated fuel",co2:"estimated CO₂",note:"Rough educational estimate, not an operational flight plan.",same:"Pick two different cities.",scenario:"Scenario",of:"of",correct:"correct",done:"You finished all four scenarios",restart:"Start again",swap:"Swap direction"};

/* --- filter tabs --- */
var tabs=document.querySelectorAll("[data-ev-filter]");
tabs.forEach(function(b){b.addEventListener("click",function(){
  tabs.forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
  var f=b.getAttribute("data-ev-filter");
  document.querySelectorAll("[data-ev-cat]").forEach(function(c){
    c.hidden=!(f==="all"||c.getAttribute("data-ev-cat")===f);
  });
})});

/* --- golden gates game --- */
var cv=document.querySelector("[data-e43-game]");
if(cv){
var ctx=cv.getContext("2d"),btn=document.querySelector("[data-e43-start]"),
    pbtn=document.querySelector("[data-ev-pause]"),
    out=document.querySelector("[data-e43-score]"),msg=document.querySelector("[data-e43-msg]");
var y=130,v=0,gates=[],score=0,run=false,paused=false,hold=false,frame=0,
    best=+localStorage.getItem("aero-flight-best")||0,raf=0;
function level(){return 1+Math.floor(score/5)}
function speed(){return 3.1+(level()-1)*0.45}
function gapH(){return Math.max(76,96-(level()-1)*5)}
function draw(){
  ctx.clearRect(0,0,640,260);
  ctx.fillStyle="#c9a227";
  for(var i=0;i<40;i++){ctx.globalAlpha=.35;ctx.fillRect(((i*83-frame)%640+640)%640,(i*47)%240,2,2)}
  ctx.globalAlpha=1;
  gates.forEach(function(g){
    ctx.fillStyle="#c9a227";ctx.fillRect(g.x,0,16,g.gap);ctx.fillRect(g.x,g.gap+gapH(),16,260-g.gap-gapH());
    ctx.fillStyle="#07172b";ctx.fillRect(g.x,Math.max(0,g.gap-6),16,6);ctx.fillRect(g.x,g.gap+gapH(),16,6);
  });
  ctx.save();ctx.translate(90,y);ctx.rotate(Math.max(-.35,Math.min(.35,v*.04)));
  ctx.fillStyle="#f5efe0";ctx.beginPath();ctx.moveTo(24,0);ctx.lineTo(-18,-8);ctx.lineTo(-8,0);ctx.lineTo(-18,10);ctx.closePath();ctx.fill();
  ctx.fillStyle="#c9a227";ctx.fillRect(-4,-16,10,32);ctx.restore();
  out.textContent=T.score+": "+score+" · "+T.best+": "+best+" · "+T.level+": "+level();
}
function step(){
  if(!run||paused)return;
  frame++;v+=hold?-.32:.24;v=Math.max(-6,Math.min(6,v));y+=v;
  var every=Math.max(72,105-(level()-1)*8);
  if(frame%every===0)gates.push({x:650,gap:30+Math.random()*125,passed:false});
  var dead=false;
  gates.forEach(function(g){
    g.x-=speed();
    if(!g.passed&&g.x<74){g.passed=true;score++}
    if(g.x<106&&g.x+16>66&&(y<g.gap+8||y>g.gap+gapH()-8))dead=true;
  });
  gates=gates.filter(function(g){return g.x>-30});
  if(y<8||y>252)dead=true;
  draw();
  if(dead){end();return}
  raf=requestAnimationFrame(step);
}
function end(){
  if(!run)return;run=false;paused=false;cancelAnimationFrame(raf);
  best=Math.max(best,score);localStorage.setItem("aero-flight-best",best);
  msg.textContent=T.crash+" "+score+" "+T.gates+".";
  btn.textContent=T.again;if(pbtn){pbtn.disabled=true;pbtn.textContent=T.pause}
  draw();
}
function start(){
  y=130;v=0;gates=[];score=0;frame=0;run=true;paused=false;
  msg.textContent=T.hold;btn.textContent=T.again;
  if(pbtn){pbtn.disabled=false;pbtn.textContent=T.pause}
  cancelAnimationFrame(raf);raf=requestAnimationFrame(step);
}
btn.addEventListener("click",start);
if(pbtn)pbtn.addEventListener("click",function(){
  if(!run)return;paused=!paused;
  pbtn.textContent=paused?T.resume:T.pause;
  if(paused){msg.textContent=T.paused;cancelAnimationFrame(raf)}
  else{msg.textContent=T.hold;raf=requestAnimationFrame(step)}
});
document.addEventListener("visibilitychange",function(){
  if(document.hidden&&run&&!paused&&pbtn)pbtn.click();
});
cv.addEventListener("pointerdown",function(e){e.preventDefault();hold=true});
["pointerup","pointerleave","pointercancel"].forEach(function(e){cv.addEventListener(e,function(){hold=false})});
document.addEventListener("keydown",function(e){if(e.code==="Space"&&run){e.preventDefault();hold=true}});
document.addEventListener("keyup",function(e){if(e.code==="Space")hold=false});
draw();
}

/* --- engineer decision --- */
var S=L?[
["الرياح الجانبية أقوى من حد الطائرة والمدرج قصير. شو القرار؟",["نحاول نهبط بسرعة","نحوّل لمطار بديل","نزيد الوزن"],1,"الحدود التشغيلية مو اقتراحات. التحويل هو القرار الآمن."],
["نتيجة FEA تغيّرت 18% بعد تنعيم الشبكة. تعتمدها؟",["نعم، الرقم جاهز","لا، أكمل دراسة التقارب","ألوّن النموذج أكثر"],1,"إذا الرقم لسا يتحرك، النموذج ما استقر."],
["الوقود يكفي للوجهة بس بلا احتياطي كافٍ. شو تعمل؟",["أقلع وأوفّر","أضيف وقود أو أخفف حمولة","أطير أسرع"],1,"الاحتياطي خط أمان، مو وزن زائد."],
["شق صغير ظهر عند ثقب برشام بالجناح. الخطوة؟",["دهان فوقه","فحص وتوثيق حسب الدليل","تجاهله لآخر الشهر"],1,"الشقوق عند الثقوب تُفحص وتُوثق، ما بتتغطى."]
]:[
["Crosswind is above the aircraft limit and the runway is short. Your call?",["Land fast anyway","Divert to an alternate","Add weight"],1,"Operating limits are not suggestions. Divert."],
["FEA stress moved 18% after mesh refinement. Trust it?",["Yes, ship it","No — continue convergence","Add more colours"],1,"If the number still moves, the model has not settled."],
["Fuel reaches destination but leaves weak reserves. What now?",["Depart and save money","Add fuel or reduce payload","Fly faster"],1,"Reserves are a safety line, not spare weight."],
["A small crack appears at a wing rivet hole. Next step?",["Paint over it","Inspect and document per manual","Ignore it this month"],1,"Cracks at holes get inspected and documented, never covered."]
];
var dq=document.querySelector("[data-e43-dq]");
if(dq){
var dopts=document.querySelector("[data-e43-dopts]"),dans=document.querySelector("[data-e43-dans]"),
    dprog=document.querySelector("[data-ev-dprog]"),dnext=document.querySelector("[data-e43-next]");
var si=0,answered=0,right=0,locked=false;
function showS(){
  var s=S[si%S.length];locked=false;
  dq.textContent=s[0];dans.textContent="";dopts.innerHTML="";
  if(dprog)dprog.textContent=T.scenario+" "+(answered+1)+" "+T.of+" "+S.length+" · "+right+" "+T.correct;
  s[1].forEach(function(o,j){
    var b=document.createElement("button");b.type="button";b.textContent=o;
    b.addEventListener("click",function(){
      if(locked)return;locked=true;answered++;
      var ok=j===s[2];if(ok)right++;
      dopts.querySelectorAll("button").forEach(function(x,k){
        x.disabled=true;
        if(k===s[2])x.classList.add("ev-right");
        else if(k===j)x.classList.add("ev-wrong");
      });
      dans.textContent=(ok?"✓ ":"✗ ")+s[3];
      if(dprog)dprog.textContent=T.scenario+" "+Math.min(answered,S.length)+" "+T.of+" "+S.length+" · "+right+" "+T.correct;
      if(answered>=S.length)dnext.textContent=T.restart;
    });
    dopts.appendChild(b);
  });
}
dnext.addEventListener("click",function(){
  if(answered>=S.length){si=0;answered=0;right=0;dnext.textContent=L?"سيناريو ثاني":"Next scenario"}
  else si++;
  showS();
});
showS();
}

/* --- route planner --- */
var C=L?[["عمّان",31.72,35.99],["العقبة",29.61,35.02],["دبي",25.25,55.36],["أبوظبي",24.43,54.65],["الدوحة",25.27,51.61],["الرياض",24.96,46.70],["جدة",21.68,39.16],["الكويت",29.23,47.97],["القاهرة",30.12,31.41],["بيروت",33.82,35.49],["إسطنبول",41.26,28.74],["لندن",51.47,-0.45],["فرانكفورت",50.03,8.56],["باريس",49.01,2.55],["نيويورك",40.64,-73.78]]
:[["Amman",31.72,35.99],["Aqaba",29.61,35.02],["Dubai",25.25,55.36],["Abu Dhabi",24.43,54.65],["Doha",25.27,51.61],["Riyadh",24.96,46.70],["Jeddah",21.68,39.16],["Kuwait",29.23,47.97],["Cairo",30.12,31.41],["Beirut",33.82,35.49],["Istanbul",41.26,28.74],["London",51.47,-0.45],["Frankfurt",50.03,8.56],["Paris",49.01,2.55],["New York",40.64,-73.78]];
var f=document.querySelector("[data-e43-from]");
if(f){
var t=document.querySelector("[data-e43-to]"),r=document.querySelector("[data-e43-route]"),
    arc=document.querySelector("[data-e43-arc]"),swap=document.querySelector("[data-ev-swap]");
C.forEach(function(c,i){f.add(new Option(c[0],i));t.add(new Option(c[0],i))});
t.value=2;
function xy(c){return [((c[2]+82)/150*560+40),((60-c[1])/46*170+20)]}
function route(){
  var a=C[f.value],b=C[t.value];
  if(a===b){r.textContent=T.same;arc.setAttribute("d","");return}
  var R=6371,dLa=(b[1]-a[1])*Math.PI/180,dLo=(b[2]-a[2])*Math.PI/180,
      h=Math.pow(Math.sin(dLa/2),2)+Math.cos(a[1]*Math.PI/180)*Math.cos(b[1]*Math.PI/180)*Math.pow(Math.sin(dLo/2),2),
      km=2*R*Math.asin(Math.sqrt(h)),hrs=km/800+.5,fuel=Math.round(km*2.8/100)*100,
      co2=Math.round(fuel*3.16/100)*100,p=xy(a),q=xy(b),
      mx=(p[0]+q[0])/2,my=Math.min(p[1],q[1])-55;
  arc.setAttribute("d","M"+p[0]+" "+p[1]+" Q"+mx+" "+my+" "+q[0]+" "+q[1]);
  var p1=document.querySelector("[data-e43-p1]"),p2=document.querySelector("[data-e43-p2]");
  p1.setAttribute("cx",p[0]);p1.setAttribute("cy",p[1]);
  p2.setAttribute("cx",q[0]);p2.setAttribute("cy",q[1]);
  r.innerHTML="<b>"+a[0]+" → "+b[0]+"</b><br>"+Math.round(km).toLocaleString()+" "+T.km+" · "+hrs.toFixed(1)+" "+T.hrs+
    "<br>"+T.fuel+": ≈ "+fuel.toLocaleString()+" kg · "+T.co2+": ≈ "+co2.toLocaleString()+" kg"+
    "<br><small>"+T.note+"</small>";
}
document.querySelector("[data-e43-calc]").addEventListener("click",route);
f.addEventListener("change",route);t.addEventListener("change",route);
if(swap)swap.addEventListener("click",function(){var x=f.value;f.value=t.value;t.value=x;route()});
route();
}
})();
