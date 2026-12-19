// iForm: vad ska jag träna idag? Senast tränat på kroppskartan, dagens förslag på Hem,
// statistik i Historik och veckomål. Allt räknas fram ur historiken (S.log).

const dayNum=d=>{const [y,m,dd]=d.split("-").map(Number);return Math.round(new Date(y,m-1,dd).getTime()/864e5)};
const daysAgo=d=>dayNum(today())-dayNum(d);

// Senaste dag som varje muskel tränades. En övning räknas för sina två största muskler.
function lastTrained(){
 const out={};
 for(const l of S.log){const e=exById(l.exerciseId);if(!e)continue;
  for(const m of e.m.slice(0,2)) if(!out[m]||l.date>out[m]) out[m]=l.date}
 return out;
}
// 0 = vila (idag eller igår), 1 = redo (2–3 dagar), 2 = dags igen (4 dagar eller mer, eller aldrig)
const restLevel=d=>{if(!d)return 2;const n=daysAgo(d);return n<=1?0:n<=3?1:2};
function restLevels(){const LT=lastTrained(),o={};Object.keys(MUSCLES).forEach(m=>o[m]=restLevel(LT[m]));return o}

function restLegend(){
 return `<div class="legend">${[0,1,2].map(i=>`<span><i class="r${i}"></i>${t("restR"+i)}</span>`).join("")}</div>
 <p class="hint">${S.log.length?t("restHint"):t("restEmpty")}</p>`;
}

// ---------- Dagens förslag ----------
// Slumptal med frö, så att förslaget står still under dagen tills man ber om ett annat.
function rng(seed){let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619);
 return ()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return (h>>>0)/4294967296}}

// Muskelgrupperna sorterade efter hur länge de har vilat (längst först).
function groupRest(){
 const LT=lastTrained();
 return GROUPS.map((g,i)=>{const last=g.m.map(m=>LT[m]).filter(Boolean).sort().pop()||null;
  return {g,i,days:last?daysAgo(last):Infinity}}).sort((a,b)=>b.days-a.days||a.i-b.i);
}

// Väljer n styrkeövningar för en grupp: helst olika muskler, gärna favoriter, inte det du gjort de senaste dagarna.
function pickFor(g,n,r,used){
 const recent=new Set(S.log.filter(l=>daysAgo(l.date)<=2).map(l=>l.exerciseId));
 const score=e=>(S.favs.includes(e.id)?2:0)-(recent.has(e.id)?3:0)+(g.m.length-g.m.indexOf(e.m[0]))*.25+r()*1.5;
 const pool=EX.filter(e=>has(e)&&e.type==="strength"&&g.m.includes(e.m[0])&&!used.has(e.id))
  .map(e=>[e,score(e)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
 const out=[],seen=new Set();
 for(const e of pool) if(out.length<n&&!seen.has(e.m[0])){out.push(e);seen.add(e.m[0])}
 for(const e of pool) if(out.length<n&&!out.includes(e)) out.push(e);
 out.forEach(e=>used.add(e.id));return out.map(e=>e.id);
}
function calmPick(r){
 const pool=EX.filter(e=>has(e)&&(e.type==="mobility"||e.type==="yoga")).map(e=>[e,(S.favs.includes(e.id)?1:0)+r()]).sort((a,b)=>b[1]-a[1]);
 const out=[],seen=new Set();
 for(const [e] of pool) if(out.length<5&&!seen.has(e.m[0])){out.push(e.id);seen.add(e.m[0])}
 return out;
}

// Alla förslag i ordning: ditt programs nästa pass, sedan par av muskelgrupper som vilat minst två dagar, sist en lugn dag.
function todayOptions(){
 const o=[];
 if(S.focus&&PROGS[S.focus]) o.push({kind:"prog",pk:S.focus});
 const gr=groupRest().filter(x=>x.days>=2);
 if(gr.length===1) o.push({kind:"groups",gs:[gr[0]]});
 const pairs=[];for(let i=0;i<gr.length;i++)for(let j=i+1;j<gr.length;j++)pairs.push([i,j]);
 pairs.sort((a,b)=>a[0]+a[1]-b[0]-b[1]||a[0]-b[0]).forEach(([i,j])=>o.push({kind:"groups",gs:[gr[i],gr[j]]}));
 o.push({kind:"calm"});
 return o;
}
function todaySuggestion(){
 const opts=todayOptions(),n=(S.todayN||0)%opts.length,o=opts[n],r=rng(today()+":"+n);
 if(o.kind==="prog"){const st=progStat(o.pk),d=st.next,ids=progIds(d);
  return {...o,key:o.pk+":"+d.k,ids,title:nm(PROGS[o.pk]),sub:`${t("pass")} ${d.k} · ${nm(d)} · ${t("woNEx")(ids.length)}`,lbl:t("todayProg")}}
 if(o.kind==="calm"){const ids=calmPick(r);return {...o,ids,title:t("todayCalm"),sub:`${t("todayCalmSub")} · ${t("woNEx")(ids.length)}`}}
 const used=new Set(),per=o.gs.length===1?5:3,ids=o.gs.flatMap(x=>pickFor(x.g,per,r,used));
 const name=o.gs.map(x=>nm(x.g)).join(" + ");
 return {...o,ids,title:name,sub:`${S.log.length?t("todayRest")(o.gs[0].days):t("todayFirst")} · ${t("woNEx")(ids.length)}`};
}
function todayCard(){
 const s=S._today=todaySuggestion();if(!s.ids.length)return "";
 const P=s.kind==="prog"&&PROGS[s.pk],k=s.key&&s.key.split(":")[1];
 return `<div class="card today${P?" prog":""}"${P?` style="${progVars(P)};${dayVars(P,k)}"`:""}>
  <div class="tdhead"><span class="tdlbl">${ic("spark")} ${s.lbl||t("todayLbl")}</span><button class="linkbtn" data-todaynext>${ic("again")} ${t("todayOther")}</button></div>
  <b class="tdtitle">${esc(s.title)}</b><span class="muted small">${esc(s.sub)}</span>
  ${thumbs(s.ids)}<button class="btn" data-todaystart>${ic("play")} ${t("todayStart")}</button></div>`;
}

// ---------- Statistik i Historik ----------
const mondayOf=d=>{const [y,m,dd]=d.split("-").map(Number);const x=new Date(y,m-1,dd);return dkey(new Date(y,m-1,dd-(x.getDay()+6)%7))};
function streakWeeks(){
 const weeks=new Set(S.log.map(l=>mondayOf(l.date)));
 const now=new Date();let mon=new Date(now.getFullYear(),now.getMonth(),now.getDate()-(now.getDay()+6)%7),n=0;
 if(!weeks.has(dkey(mon))) mon.setDate(mon.getDate()-7);   // veckan som pågår räknas först när du har tränat
 while(weeks.has(dkey(mon))){n++;mon.setDate(mon.getDate()-7)}
 return n;
}
function statsCard(){
 if(!S.log.length)return "";
 const ym=today().slice(0,7),ses=new Set(S.log.filter(l=>l.date.startsWith(ym)).map(l=>l.workoutId||l.date)).size;
 const month=new Date().toLocaleDateString(locale(),{month:"long"}),wk=streakWeeks();
 const cnt={};S.log.filter(l=>daysAgo(l.date)<28).forEach(l=>{const e=exById(l.exerciseId);const g=e&&GROUPS.find(g=>g.m.includes(e.m[0]));if(g)cnt[g.id]=(cnt[g.id]||0)+1});
 const top=GROUPS.filter(g=>cnt[g.id]).sort((a,b)=>cnt[b.id]-cnt[a.id]).slice(0,3),max=top.length?cnt[top[0].id]:1;
 return `<div class="card stats"><div class="stnum"><span><b>${wk}</b>${t("streakLbl")(wk)}</span><span><b>${ses}</b>${t("monthLbl")(month)}</span></div>
  ${top.length?`<p class="sthead">${t("topAreas")}</p>${top.map(g=>`<div class="stbar"><span>${nm(g)}</span><i><em style="width:${Math.max(6,Math.round(cnt[g.id]/max*100))}%"></em></i><small>${t("nLogged")(cnt[g.id])}</small></div>`).join("")}`:""}</div>`;
}

// ---------- Veckomål ----------
function goalHtml(active){
 const g=S.goal,chips=S.goalEdit?`<div class="row goalchips">${[0,2,3,4,5].map(n=>`<button class="chip${(g||0)===n?" on":""}" data-goal="${n}">${n?t("goalDays")(n):t("goalOff")}</button>`).join("")}</div>`:"";
 if(!g) return `<button class="linkbtn goalbtn" data-goaledit>${ic("check")} ${t("goalSet")}</button>${chips}`;
 const done=active>=g;
 return `<div class="goal${done?" done":""}"><div class="gbar"><i style="width:${Math.min(100,Math.round(active/g*100))}%"></i></div>
  <span>${done?ic("check")+" "+t("goalDone"):t("goalProg")(active,g)}</span><button class="linkbtn" data-goaledit>${t("goalN")(g)}</button></div>${chips}`;
}
// Visar en hälsning när veckans mål nås. before = antal träningsdagar före loggningen.
function goalReached(before){return !!S.goal&&before<S.goal&&weekInfo().active.size>=S.goal}

const TODAY_ACT={
 todaynext:()=>{S.todayN=(S.todayN||0)+1},
 todaystart:()=>{const s=S._today;if(!s)return;if(s.kind==="prog")startProg(s.key);else startWo(s.title,s.ids)},
 bmode:()=>{S.bmode=S.bmode==="rest"?"pick":"rest";store.set("bmode",S.bmode)},
 goaledit:()=>{S.goalEdit=!S.goalEdit},
 goal:v=>{S.goal=+v||null;store.set("goal",S.goal);S.goalEdit=false}
};
