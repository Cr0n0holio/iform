// iForm: set, reps och vikt. Allt här är frivilligt att fylla i.
// Ett set sparas som {reps, kg} eller {sec}. kg är null när inget är ifyllt.
// En lista set redigeras på tre ställen, som pekas ut med en nyckel:
//   "ex"   = övningsvyn (utkast i S.dsets tills man sparar)
//   "edit" = ändra en post i Historik (utkast i S.esets)
//   "wo:3" = övning nummer 3 i det pågående passet (sparas direkt i passet)

const KG_EQ=/dumbbells|kettlebell/;                       // bara vikter man kan ange i kg
const usesKg=e=>S.showKg&&e.eq.some(r=>KG_EQ.test(r));
const defUnit=e=>HOLD.has(e.id)||e.type==="mobility"||e.type==="yoga"?"sec":"reps";
const unitOf=(sets,e)=>sets&&sets.length?(sets[0].sec!=null?"sec":"reps"):defUnit(e);
const num=n=>S.lang==="sv"?String(n).replace(".",","):String(n);
const copySets=s=>(s||[]).map(x=>({...x}));
// Tomma set tas bort innan de sparas. Inga set kvar = null.
function cleanSets(sets){
 const c=(sets||[]).filter(s=>(s.sec!=null?s.sec:s.reps)>0).map(s=>s.sec!=null?{sec:s.sec}:{reps:s.reps,kg:s.kg||null});
 return c.length?c:null;
}
// Alla loggade gånger med set för en övning, äldst först.
const sessions=id=>S.log.filter(l=>l.exerciseId===id&&l.sets&&l.sets.length);
const lastSets=id=>{const ss=sessions(id);return ss.length?ss.at(-1).sets:null};

// "3 × 12 · 8 kg", "12, 10, 8 · 8 kg", "12 × 8 kg, 10 × 10 kg" eller "3 × 30 s"
function fmtSets(sets){
 if(!sets||!sets.length) return "";
 const v=s=>s.sec!=null?s.sec:s.reps,u=sets[0].sec!=null?" s":"",kg=s=>S.showKg&&s.kg?s.kg:null,k0=kg(sets[0]);
 if(sets.every(s=>kg(s)===k0)){
  const same=sets.every(s=>v(s)===v(sets[0]));
  return (same?`${sets.length} × ${v(sets[0])}`:sets.map(v).join(", "))+u+(k0?` · ${num(k0)} kg`:"");
 }
 return sets.map(s=>`${v(s)}${u}${kg(s)?` × ${num(kg(s))} kg`:""}`).join(", ");
}

// ---------- Personbästa och förslag ----------
// Bästa insatsen en gång: tyngst vikt (och flest reps på den vikten), annars flest reps eller längst tid.
function best(sets){
 if(sets[0].sec!=null) return {sec:Math.max(...sets.map(s=>s.sec||0))};
 const w=sets.map(s=>S.showKg&&s.kg||0),m=Math.max(...w);
 if(m>0) return {kg:m,reps:Math.max(...sets.filter((s,i)=>w[i]===m).map(s=>s.reps||0))};
 return {reps:Math.max(...sets.map(s=>s.reps||0))};
}
const kind=b=>b.sec!=null?"sec":b.kg!=null?"kg":"reps";
const beats=(a,b)=>kind(a)===kind(b)&&(a.sec!=null?a.sec>b.sec:a.kg!=null?a.kg>b.kg||(a.kg===b.kg&&a.reps>b.reps):a.reps>b.reps);
function topBest(list,k){let top=null;list.forEach(l=>{const b=best(l.sets);if(kind(b)===k&&(!top||beats(b,top)))top=b});return top}
const fmtBest=b=>b.sec!=null?`${b.sec} s`:b.kg!=null?`${num(b.kg)} kg × ${b.reps}`:`${b.reps} reps`;
// Slår de här seten det bästa hittills? Första gången räknas inte.
function isPB(id,sets){const nb=best(sets),prev=topBest(sessions(id),kind(nb));return !!prev&&beats(nb,prev)}
// Samma siffror två gånger i rad: föreslå lite mer nästa gång.
function nextStep(id){
 const ss=sessions(id);if(ss.length<2) return "";
 const key=l=>JSON.stringify(l.sets.map(s=>[s.reps??null,s.sec??null,S.showKg&&s.kg||null]));
 const a=ss.at(-1);if(key(a)!==key(ss.at(-2))) return "";
 const s=a.sets;
 if(s[0].sec!=null) return t("tryMore")(fmtSets(s),`${Math.max(...s.map(x=>x.sec))+5} s`);
 const r=Math.max(...s.map(x=>x.reps)),kg=S.showKg?Math.max(...s.map(x=>x.kg||0)):0;
 return t("tryMore")(fmtSets(s),`${r+1} reps`+(kg?` ${t("or")} ${num(kg+(kg<10?1:2))} kg`:""));
}

// ---------- Kurva över tid ----------
function trendChart(id){
 const ss=sessions(id);if(ss.length<3) return "";
 const kgMode=S.showKg&&ss.some(l=>l.sets.some(s=>s.kg)),secMode=!kgMode&&ss.at(-1).sets[0].sec!=null;
 const field=kgMode?"kg":secMode?"sec":"reps";
 const pts=ss.map(l=>({d:l.date,v:Math.max(...l.sets.map(s=>s[field]||0))})).filter(p=>p.v>0).slice(-10);
 if(pts.length<3) return "";
 const W=300,H=104,px=10,y0=22,y1=H-36,lo=Math.min(...pts.map(p=>p.v)),hi=Math.max(...pts.map(p=>p.v));
 const X=i=>px+i*(W-2*px)/(pts.length-1),Y=v=>hi===lo?(y0+y1)/2:y1-(v-lo)/(hi-lo)*(y1-y0);
 const lbl=v=>num(v)+(kgMode?" kg":secMode?" s":"");
 const day=d=>{const [y,m,dd]=d.split("-").map(Number);return new Date(y,m-1,dd).toLocaleDateString(locale(),{day:"numeric",month:"short"})};
 const first=pts[0],last=pts.at(-1),n=pts.length-1;
 return `<div class="trend"><p class="muted small">${t(kgMode?"chartKg":secMode?"chartSec":"chartReps")}</p>
 <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t(kgMode?"chartKg":secMode?"chartSec":"chartReps")}: ${pts.map(p=>lbl(p.v)).join(", ")}">
  <path d="${pts.map((p,i)=>`${i?"L":"M"}${X(i).toFixed(1)} ${Y(p.v).toFixed(1)}`).join("")}" class="trline"/>
  ${pts.map((p,i)=>`<circle cx="${X(i).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="${i===n?5:4}" class="trdot${i===n?" last":""}"/><circle cx="${X(i).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="14" class="trhit"><title>${day(p.d)}: ${lbl(p.v)}</title></circle>`).join("")}
  <text x="${X(0)}" y="${Y(first.v)+(Y(pts[1].v)<Y(first.v)?17:-10)}" class="trval">${lbl(first.v)}</text>
  <text x="${X(n)}" y="${Y(last.v)+(Y(pts.at(-2).v)<Y(last.v)?18:-11)}" text-anchor="end" class="trval now">${lbl(last.v)}</text>
  <text x="${X(0)}" y="${H-2}" class="trday">${day(first.d)}</text>
  <text x="${X(n)}" y="${H-2}" text-anchor="end" class="trday">${day(last.d)}</text>
 </svg></div>`;
}
// Kortet "Din utveckling" på övningen. Visas när övningen har loggats med set.
function trendCard(id){
 const ss=sessions(id);if(!ss.length) return "";
 const pb=topBest(ss,kind(best(ss.at(-1).sets))),tip=nextStep(id);
 return `<div class="card trendcard"><b>${ic("trend")} ${t("progTitle")}</b>
  <p><span class="muted">${t("pb")}:</span> <b class="pbval">${fmtBest(pb)}</b></p>
  ${tip?`<p class="nextstep">${ic("spark")}<span>${tip}</span></p>`:""}${trendChart(id)}</div>`;
}

// ---------- Redigera set ----------
function setsFor(target){
 if(target==="ex") return {sets:S.dsets,e:exById(S.ex)};
 if(target==="edit"){const l=S.log.find(x=>x.id===S.edit);return {sets:S.esets,e:l&&exById(l.exerciseId)}}
 const it=S.wo&&S.wo.items[+target.slice(3)];
 if(it&&!it.sets) it.sets=[];
 return {sets:it?it.sets:[],e:it&&exById(it.id),it};
}
const setsChanged=target=>{if(target.startsWith("wo:")) saveWo()};
// Raderna med plus/minus. Inga set = inget visas, bara knappen för att lägga till.
function setRows(target){
 const {sets,e}=setsFor(target);if(!sets.length||!e) return "";
 const unit=unitOf(sets,e),f=unit==="sec"?"sec":"reps",kg=unit==="reps"&&usesKg(e);
 const field=(i,k,val)=>`<span class="step"><button data-setstep="${target}|${i}|${k}|-1" aria-label="${t(k)} −1">${ic("minus")}</button><input data-setin="${target}|${i}|${k}" inputmode="${k==="kg"?"decimal":"numeric"}" value="${val}" placeholder="${k==="kg"?"–":"0"}" aria-label="${t(k)}, set ${i+1}"><button data-setstep="${target}|${i}|${k}|1" aria-label="${t(k)} +1">${ic("plus")}</button></span>`;
 return `<div class="sets${kg?"":" nokg"}"><div class="setrow sethead"><span></span><span>${t(f)}</span>${kg?`<span>${t("kg")}</span>`:""}<span></span></div>
  ${sets.map((s,i)=>`<div class="setrow"><span class="setn">${i+1}</span>${field(i,f,s[f]??"")}${kg?field(i,"kg",s.kg!=null?num(s.kg):""):""}<button class="setdel" data-setdel="${target}|${i}" aria-label="${t("setDel")} ${i+1}">${ic("x")}</button></div>`).join("")}
  <button class="linkbtn" data-setunit="${target}">${unit==="sec"?t("toReps"):t("toSec")}</button></div>`;
}
const setAddChip=target=>`<button class="chip" data-setadd="${target}">${ic("plus")} ${t("setAdd")}</button>`;
// Knappar i passet: lägg till set, och "samma som förra" om övningen har loggats med set förut.
function setChips(target,id){
 const {sets}=setsFor(target);
 return setAddChip(target)+(!sets.length&&lastSets(id)?`<button class="chip" data-setlast="${target}">${ic("again")} ${t("sameSets")}</button>`:"");
}

const SET_ACT={
 setadd:v=>{const {sets,e}=setsFor(v),p=sets.at(-1);sets.push(p?{...p}:unitOf(sets,e)==="sec"?{sec:30}:{reps:10,kg:null});setsChanged(v)},
 setdel:v=>{const [tg,i]=v.split("|");setsFor(tg).sets.splice(+i,1);setsChanged(tg)},
 setstep:v=>{const [tg,i,k,d]=v.split("|"),s=setsFor(tg).sets[+i];if(!s) return;
  s[k]=Math.max(0,Math.round(((s[k]||0)+(k==="sec"?5:1)*d)*10)/10);if(k==="kg"&&!s.kg) s.kg=null;setsChanged(tg)},
 setunit:v=>{const {sets}=setsFor(v),toSec=sets.length&&sets[0].sec==null;sets.forEach((s,i)=>{sets[i]=toSec?{sec:30}:{reps:10,kg:null}});setsChanged(v)},
 setlast:v=>{const {sets,it}=setsFor(v),ls=it&&lastSets(it.id);if(ls) sets.splice(0,sets.length,...copySets(ls));setsChanged(v)}
};
// Siffror som skrivs in direkt i fälten (ingen omritning, så tangentbordet stannar kvar).
function setInput(el){
 const [tg,i,k]=el.dataset.setin.split("|"),s=setsFor(tg).sets[+i];if(!s) return;
 const n=parseFloat(el.value.replace(",","."));
 s[k]=isNaN(n)||n<0?null:k==="kg"?Math.round(n*100)/100:Math.round(n);setsChanged(tg);
}
