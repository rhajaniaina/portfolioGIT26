/* ===== À PERSONNALISER : remplace le contenu ci-dessous par le tien ===== */
const TOOLS=["HTML / CSS","JavaScript","Python","SQL","Git","Notion","C#",".NET"];
const ROLES=["des interfaces soignées","des applications utiles","des outils pour les autres","des projets en équipe"];
const PROJECTS=[
  {t:"KOO2FOURCHETTE",cat:"Web",year:2026,viz:"grid",img:"koo2fourchette.jpg",
   d:"site vitrine permettant de naviguer à travers les différents menu et avis proposé par la restauration",stack:["HTML","CSS"]},
  {t:"Workout Planner",cat:"API",year:2026,viz:"bars",
   d:"Développement d'API centré sur le fitness.",stack:["API","MVC"],
   href:"https://github.com/BTS-SIO2-2026/workout-planner-mvc"},
];
const SKILLS=[
  {g:"Développement",items:[["HTML / CSS",2],["JavaScript",2],["Python",2],["SQL",2],["C#",1]]},
  {g:"Méthodes et outils",items:[["Git / GitHub",3],["Méthode agile",2],["Gestion de projet",2]]}
];
const TIMELINE=[
  {when:"Depuis septembre 2026",t:"BTS SIO 2eme année",o:"Institution Saint Aspais",d:"Algorithmique, bases de données, développement applicatif, gestion de projet."},
  {when:"septembre 2025",t:"BTS SIO 1ere année",o:"Institution Saint Aspais",d:"Algorithmique, bases de données, développement web, gestion de projet."},
  {when:"Septembre 2024",t:"L1 Maths-info",o:"Gustave Eiffel",d:"programation python, maths appliqués."},
];
/* ======================================================================= */

const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));

/* Thème */
(function(){
  const root=document.documentElement,btn=$("#theme");
  const systemDark=()=>window.matchMedia("(prefers-color-scheme: dark)").matches;
  const effective=()=>root.getAttribute("data-theme")||(systemDark()?"dark":"light");
  const paint=()=>btn.setAttribute("data-mode",effective());
  try{const s=localStorage.getItem("pf-theme");if(s==="dark"||s==="light")root.setAttribute("data-theme",s)}catch(e){}
  paint();
  btn.addEventListener("click",()=>{
    const next=effective()==="dark"?"light":"dark";
    root.setAttribute("data-theme",next);
    try{localStorage.setItem("pf-theme",next)}catch(e){}
    paint();
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",paint);
})();

/* Nom animé lettre par lettre */
(function(){
  let i=0;
  $$("#name .line").forEach(line=>{
    const txt=line.textContent;line.textContent="";line.setAttribute("aria-hidden","true");
    Array.from(txt).forEach(c=>{const s=document.createElement("span");s.className="ch";s.style.setProperty("--i",i++);s.textContent=c;line.appendChild(s)});
  });
})();

/* Phrase qui change */
(function(){
  const el=$("#role");if(reduce||!el)return;
  let k=0;
  setInterval(()=>{
    el.classList.add("out");
    setTimeout(()=>{
      k=(k+1)%ROLES.length;el.textContent=ROLES[k];
      el.classList.remove("out");el.classList.add("in");void el.offsetWidth;el.classList.remove("in");
    },260);
  },2800);
})();

/* Bandeau d'outils */
(function(){
  const html=TOOLS.map(t=>"<span>"+t+"</span>").join("");
  $("#track").innerHTML=html+html;
})();

/* Projets */
(function(){
  const viz={
    grid:()=>{let r="";for(let y=0;y<3;y++)for(let x=0;x<6;x++){const a=((y*6+x)%5===1)||((y*6+x)%7===0);r+='<rect class="'+(a?"va":"vl")+'" x="'+(20+x*50)+'" y="'+(20+y*42)+'" width="40" height="32" rx="5"/>'}return r},
    bars:()=>{const h=[50,90,70,112,60,100,80];return h.map((v,i)=>'<rect class="'+(i===3?"va":"vl")+'" x="'+(24+i*42)+'" y="'+(140-v)+'" width="30" height="'+v+'" rx="4"/>').join("")},
    wave:()=>'<path class="vl" d="M0 110 C40 70 70 130 110 90 S180 40 220 80 S290 120 320 60 L320 160 L0 160Z"/><path class="vs" d="M0 110 C40 70 70 130 110 90 S180 40 220 80 S290 120 320 60"/><circle class="va" cx="312" cy="62" r="6"/>',
    rings:()=>'<circle class="vr" cx="160" cy="80" r="62"/><circle class="vs" style="stroke-width:9;stroke-dasharray:190 400" cx="160" cy="80" r="62"/><circle class="vr" cx="160" cy="80" r="38"/><circle class="va" cx="160" cy="80" r="14"/>'
  };
  const grid=$("#grid");
  grid.innerHTML=PROJECTS.map((p,i)=>
    '<li data-r data-cat="'+p.cat+'" style="--d:'+(i%2*100)+'ms"><article class="card">'+
    '<div class="card-viz">'+(p.img?'<img src="'+p.img+'" alt="Aperçu du projet '+p.t+'">':'<svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+viz[p.viz]()+'</svg>')+'</div>'+
    '<div class="card-body"><div class="meta"><span class="tag">'+p.cat+'</span><span>'+p.year+'</span></div>'+
    '<h3>'+p.t+'</h3><p>'+p.d+'</p>'+
    '<ul class="stack">'+p.stack.map(s=>"<li>"+s+"</li>").join("")+'</ul>'+
    (p.href?'<a class="more" href="'+p.href+'" target="_blank" rel="noopener">Voir le projet <span aria-hidden="true">↗</span></a>':'')+'</div></article></li>'
  ).join("");
  $$(".card",grid).forEach(c=>c.addEventListener("pointermove",e=>{
    const r=c.getBoundingClientRect();
    c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px");
  }));
  const chips=$$(".chip");
  chips.forEach(ch=>ch.addEventListener("click",()=>{
    chips.forEach(c=>c.setAttribute("aria-pressed",String(c===ch)));
    const f=ch.getAttribute("data-f");let n=0;
    $$("#grid > li").forEach(li=>{
      const show=f==="all"||li.getAttribute("data-cat")===f;
      li.hidden=!show;
      if(show){li.classList.remove("pre");li.classList.remove("pop");void li.offsetWidth;li.style.setProperty("--pd",(n++*70)+"ms");li.classList.add("pop")}
    });
  }));
})();

/* Compétences */
(function(){
  const names=["","Notions","Intermédiaire","Avancé"];
  $("#skills").innerHTML=SKILLS.map((g,gi)=>
    '<div class="sg" data-r data-bars style="--d:'+(gi*110)+'ms"><h3>'+g.g+'</h3><ul>'+
    g.items.map(it=>'<li class="sk"><span>'+it[0]+'</span><small>'+names[it[1]]+'</small><div class="segs">'+
      [1,2,3].map(n=>'<i class="seg'+(n<=it[1]?" on":"")+'" style="--k:'+(n-1)+'"></i>').join("")+'</div></li>').join("")+
    '</ul></div>'
  ).join("");
})();

/* Parcours */
(function(){
  const tl=$("#tl");
  tl.insertAdjacentHTML("beforeend",TIMELINE.map(e=>
    '<li data-r><span class="when">'+e.when+'</span><h3>'+e.t+'</h3><div class="org">'+e.o+'</div><p>'+e.d+'</p></li>'
  ).join(""));
})();

/* Révélation au scroll et compteurs */
(function(){
  const vh=window.innerHeight;
  const targets=$$("[data-r]");
  const counters=$$("[data-count]");
  if(!("IntersectionObserver" in window))return;
  targets.forEach(el=>{if(el.getBoundingClientRect().top>vh*0.92)el.classList.add("pre")});
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){e.target.classList.remove("pre");io.unobserve(e.target)}
  }),{threshold:0.12});
  targets.forEach(el=>io.observe(el));

  const run=(el)=>{
    const end=parseInt(el.getAttribute("data-count"),10);
    if(reduce){el.textContent=end;return}
    const t0=performance.now(),dur=1200;
    const step=(t)=>{const p=Math.min((t-t0)/dur,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)};
    requestAnimationFrame(step);
  };
  const co=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){run(e.target);co.unobserve(e.target)}
  }),{threshold:0.6});
  counters.forEach(el=>{if(el.getBoundingClientRect().top>vh*0.92)el.textContent="0";co.observe(el)});
})();

/* Navigation active, barre de progression, ligne du parcours */
(function(){
  const links=$$(".nav a");
  const secs=["a-propos","projets","competences","parcours","contact"].map(id=>document.getElementById(id));
  if("IntersectionObserver" in window){
    const so=new IntersectionObserver(es=>es.forEach(e=>{
      if(e.isIntersecting){links.forEach(a=>a.setAttribute("aria-current",String(a.getAttribute("href")==="#"+e.target.id)))}
    }),{rootMargin:"-45% 0px -50% 0px"});
    secs.forEach(s=>s&&so.observe(s));
  }
  const bar=$("#bar"),fill=$("#fill"),tl=$("#tl");
  let ticking=false;
  const update=()=>{
    ticking=false;
    const h=document.documentElement;
    const max=h.scrollHeight-window.innerHeight;
    bar.style.transform="scaleX("+(max>0?Math.min(window.scrollY/max,1):0)+")";
    const r=tl.getBoundingClientRect(),vh=window.innerHeight;
    const p=reduce?1:Math.max(0,Math.min(1,(vh*0.62-r.top)/r.height));
    fill.style.transform="scaleY("+p+")";
    $$("li",tl).forEach(li=>{li.classList.toggle("reached",reduce||li.getBoundingClientRect().top<vh*0.62)});
  };
  const onScroll=()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}};
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",onScroll);
  update();
})();

/* Copier l'adresse e-mail */
(function(){
  const btn=$("#copy"),mail=$("#mail"),st=$("#status");
  let timer;
  const say=(m)=>{st.textContent=m;clearTimeout(timer);timer=setTimeout(()=>{st.textContent=""},3500)};
  const select=()=>{const r=document.createRange();r.selectNodeContents(mail);const s=window.getSelection();s.removeAllRanges();s.addRange(r)};
  btn.addEventListener("click",()=>{
    const txt=mail.textContent.trim();
    const fail=()=>{select();say("Adresse sélectionnée, copiez avec Ctrl ou Cmd + C.")};
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(()=>{btn.textContent="Copié";say("Adresse copiée.");setTimeout(()=>{btn.textContent="Copier"},2000)},fail);
    }else fail();
  });
})();
