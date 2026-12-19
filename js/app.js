// iForm: logik och vyer. Texter och data finns i content.js, ikoner i icons.js,
// kroppskartan i bodymap.js och set, reps och vikt i sets.js.
const EX=(window.EXERCISES||[]);
const TORD={strength:0,mobility:1,balance:2,cardio:3,yoga:4};

// ---------- Lagring (lokalt på enheten) ----------
const store={
 get:(k,d)=>{try{return JSON.parse(localStorage.getItem("iform."+k))??d}catch{return d}},
 set:(k,v)=>localStorage.setItem("iform."+k,JSON.stringify(v))
};
let S={lang:store.get("lang","sv"),equip:store.get("equip",["dumbbells"]),favs:store.get("favs",[]),log:store.get("log",[]),
 wo:store.get("wo",null),tpls:store.get("tpls",[]),focus:store.get("focus",null),showKg:store.get("showKg",true),prog:"fem",arm:null,
 bmode:store.get("bmode","pick"),goal:store.get("goal",null),goalEdit:false,todayN:0,
 dsets:[],dnote:"",esets:[],enote:"",
 edit:null,tab:"home",side:"front",muscle:null,type:"all",lvl:"all",showAll:false,q:"",ex:null};

const t=k=>T[S.lang][k];
const nm=o=>o[S.lang];
const exById=id=>EX.find(x=>x.id===id);
// Utrustningskrav: "dumbbells|kettlebell" betyder att något av dem räcker.
const hasReq=r=>r.split("|").some(a=>S.equip.includes(a));
const has=e=>e.eq.every(hasReq);
const eqName=r=>r.split("|").map(a=>nm(EQUIP[a])).join(" / ");
const eqIcon=a=>ic(EQUIP[a].icon);
const eqTags=e=>e.eq.length?e.eq.map(r=>`<span class="tag">${r.split("|").map(a=>eqIcon(a)+" "+nm(EQUIP[a])).join(" / ")}</span>`).join(""):`<span class="tag">${t("bodyweight")}</span>`;
const thumb=e=>e.img&&e.img[0]?`<img class="thumb" src="${e.img[0]}" alt="" loading="lazy">`:`<div class="thumb">${ICON[e.type]}</div>`;
const $=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Datum sparas som "ÅÅÅÅ-MM-DD" i lokal tid. dkey tar ett Date-objekt eller millisekunder.
const dkey=v=>{const d=new Date(v);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const today=()=>dkey(new Date());
const locale=()=>S.lang==="sv"?"sv-SE":"en-GB";
const fmtDay=d=>{const [y,m,dd]=d.split("-").map(Number);return new Date(y,m-1,dd).toLocaleDateString(locale(),{weekday:"long",day:"numeric",month:"long"})};
const fmtTime=ms=>ms?new Date(ms).toLocaleTimeString(locale(),{hour:"2-digit",minute:"2-digit"}):"";
const lastLog=id=>{for(let i=S.log.length-1;i>=0;i--) if(S.log[i].exerciseId===id) return S.log[i]; return null};
function toast(m,ms){const el=$("toast");el.textContent=m;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),ms||1400)}
// ---------- Säkerhetskopia ----------
function backupData(){const d={};["lang","equip","favs","log","tpls","wo","focus","showKg","goal"].forEach(k=>{const v=store.get(k,null);if(v!==null)d[k]=v});return {app:"iform",version:2,exportedAt:new Date().toISOString(),data:d}}
function saveBackup(){
 const name=`iform-backup-${today()}.json`,txt=JSON.stringify(backupData());
 const done=()=>{store.set("lastBackup",Date.now());toast(t("bkSaved"));render()};
 const download=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"application/json"}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);done()};
 let f=null;try{f=new File([txt],name,{type:"application/json"})}catch(e){}
 if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:name}).then(done).catch(e=>{if(!e||e.name!=="AbortError")download()});return}
 download();
}
function loadBackup(txt){
 let b=null;try{b=JSON.parse(txt)}catch(e){}
 if(!b||b.app!=="iform"||!b.data||typeof b.data!=="object"){toast(t("bkBad"),2500);return}
 const d=b.data,fresh=!S.log.length,ids=new Set(S.log.map(l=>l.id));
 const nl=(Array.isArray(d.log)?d.log:[]).filter(l=>l&&l.id&&l.exerciseId&&l.date&&!ids.has(l.id));
 if(nl.length){S.log=S.log.concat(nl).sort((a,c)=>(a.at||0)-(c.at||0));store.set("log",S.log)}
 const tids=new Set(S.tpls.map(x=>x.id)),nt=(Array.isArray(d.tpls)?d.tpls:[]).filter(x=>x&&x.id&&Array.isArray(x.items)&&!tids.has(x.id));
 if(nt.length){S.tpls=S.tpls.concat(nt);store.set("tpls",S.tpls)}
 if(Array.isArray(d.favs)){S.favs=[...new Set(S.favs.concat(d.favs))];store.set("favs",S.favs)}
 if(fresh){if(Array.isArray(d.equip)){S.equip=d.equip;store.set("equip",S.equip)}if(d.lang==="sv"||d.lang==="en"){S.lang=d.lang;store.set("lang",S.lang)}if(d.focus!==undefined){S.focus=d.focus;store.set("focus",S.focus)}if(typeof d.showKg==="boolean"){S.showKg=d.showKg;store.set("showKg",S.showKg)}if(typeof d.goal==="number"){S.goal=d.goal;store.set("goal",S.goal)}}
 S.tab="hist";S.ex=null;render();window.scrollTo(0,0);
 toast(nl.length||nt.length?t("bkLoaded")(nl.length,nt.length):t("bkNothing"),3000);
}
function backupCard(head=true){const lb=store.get("lastBackup",null),old=!lb||Date.now()-lb>14*864e5;
 return `<div class="card bkcard">${head?`<b>${ic("save")} ${t("bkTitle")}</b>`:""}<p class="muted small">${t("bkIntro")}</p>
 <p class="small bklast${old?" warn":""}">${lb?t("bkLast")(fmtDay(dkey(lb))):t("bkNever")}</p>
 <div class="row"><button class="chip on" data-bksave>${ic("save")} ${t("bkSave")}</button><button class="chip" data-bkload>${ic("load")} ${t("bkLoad")}</button></div></div>`}


function progIds(day){const out=[];day.items.forEach(alts=>{const id=alts.find(i=>{const e=exById(i);return e&&has(e)&&!out.includes(i)});if(id)out.push(id)});return out}
function progStat(pk){
 const P=PROGS[pk],ent=S.log.filter(l=>l.workoutProg&&l.workoutProg.split(":")[0]===pk),last=ent[ent.length-1];
 const li=last?P.days.findIndex(d=>d.k===last.workoutProg.split(":")[1]):-1;
 const wk=weekInfo().days;
 return {P,next:P.days[(li+1)%P.days.length],week:new Set(ent.filter(l=>wk.includes(l.date)).map(l=>l.workoutId)).size,total:new Set(ent.map(l=>l.workoutId)).size};
}
const progName=(pk,d)=>`${nm(PROGS[pk])} ${d.k}: ${nm(d)}`;
function startProg(key){const [pk,k]=key.split(":");const d=PROGS[pk].days.find(x=>x.k===k);if(d)startWo(progName(pk,d),progIds(d),null,key)}
const pdots=n=>[0,1,2].map(i=>`<i class="${i<n?"on":""}">${i<n?ic("check"):""}</i>`).join("")+(n>3?`<b>+${n-3}</b>`:"");
const progBadge=(mine,used)=>mine?`${ic("heart")} ${t("progMine")}`:`${ic("spark")} ${used?t("progLbl"):t("progNew")}`;
// Programmets färger som CSS-variabler (se theme i content.js).
const rgba=(h,a)=>`rgba(${[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(",")},${a})`;
function progVars(P){const T=P.theme,c=T.c;
 return `--pgrad:linear-gradient(125deg,${c[0]},${c[1]} 35%,${c[2]} 68%,${c[3]});--pline:linear-gradient(90deg,${c[0]},${c[1]},${c[2]});--pc:${T.pc};--pcl:${T.pcl};--pdk:${T.dk};--psh:${rgba(T.pc,.6)};--pb1:${T.blob[0]};--pb2:${T.blob[1]}`}
const dayVars=(P,k)=>{const d=P.theme.days[k];return `--pg:linear-gradient(135deg,${d[0]},${d[1]})`};
const progColors=pk=>{const T=PROGS[pk].theme;return [...T.c,"#ffffff",...T.blob]};
// Programmet som visas på Hem: ditt valda, annars det du senast körde, annars det första.
function homeProg(){if(S.focus&&PROGS[S.focus])return S.focus;
 const l=[...S.log].reverse().find(x=>x.workoutProg&&PROGS[x.workoutProg.split(":")[0]]);return l?l.workoutProg.split(":")[0]:Object.keys(PROGS)[0]}
const SPARKS=[[4,90,0,16],[84,10,.7,14],[70,52,1.4,22],[18,70,.4,12],[92,78,1.9,16],[46,8,1.1,12],[58,88,2.3,14]];
const sparks=()=>SPARKS.map(([x,y,dl,sz])=>`<span class="spark" style="left:${x}%;top:${y}%;animation-delay:${dl}s;font-size:${sz}px" aria-hidden="true">✦</span>`).join("");
function progCard(pk){
 const st=progStat(pk),mine=S.focus===pk;
 return `<button class="pcard" data-prog="${pk}" style="${progVars(st.P)}">${sparks()}<span class="pcbadge">${progBadge(mine,st.total)}</span><b class="pctitle">${nm(st.P)}</b>
  <span class="pcsub">${mine||st.total?t("progNextLbl")(st.next.k,nm(st.next)):nm(st.P.tag)}</span>${mine||st.total?`<span class="pweek">${pdots(st.week)}</span>`:""}<span class="pcarr" aria-hidden="true">${ic("chev")}</span></button>`;
}
function viewProg(){
 const pk=S.prog,st=progStat(pk),P=st.P,mine=S.focus===pk;
 let h=`<button class="back" data-tab="pass">${ic("back")} ${t("pass")}</button><div class="pview" style="${progVars(P)}">
 <section class="phero"><span class="blob b1"></span><span class="blob b2"></span>${sparks()}
  <span class="pbadge">${progBadge(mine,st.total)}</span>
  <h1 class="ptitle"><span class="shine">${nm(P)}</span></h1><p class="ptag">${nm(P.tag)}</p>
  <div class="pweek">${pdots(st.week)}<span>${t("progWeek")(st.week)}</span></div>
  <button class="pcta" data-progstart="${pk}:${st.next.k}">${ic("play")} ${t("progStartNext")(st.next.k,nm(st.next))}</button></section>
 <p class="pintro">${nm(P.intro)}</p>`;
 h+=P.days.map(d=>{const ids=progIds(d),nx=d===st.next;return `<div class="card pday${nx?" next":""}" style="${dayVars(P,d.k)}">
  <div class="pdhead"><span class="pletter">${d.k}</span><span><b>${nm(d)}</b><br><span class="muted small">${t("woNEx")(ids.length)}</span></span>${nx?`<span class="pnext">${t("progNext")}</span>`:""}</div>
  ${thumbs(ids)}<div class="pnames">${ids.map(i=>`<button class="pname" data-ex="${i}">${esc(nm(exById(i)))} ${ic("chev")}</button>`).join("")}</div>
  <button class="pgo" data-progstart="${pk}:${d.k}">${ic("play")} ${t("progStartK")(d.k)}</button></div>`}).join("");
 h+=`<div class="card ptips"><h3>${ic("spark")} ${t("progHow")}</h3><ul>${P.tips[S.lang].map(x=>`<li>${x}</li>`).join("")}</ul>${st.total?`<p class="muted small">${t("progTotal")(st.total)}</p>`:""}</div>
  <button class="btn pfocus${mine?" on":""}" data-progfocus="${pk}">${ic("heart")} ${mine?t("progPicked"):t("progPick")}</button></div>`;
 return h;
}
function confetti(n,colors){
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const box=document.createElement("div");box.className="confetti";box.setAttribute("aria-hidden","true");
 const C=colors||["#38bdf8","#f9a8d4","#ffffff","#a855f7","#ec4899","#fde047","#7dd3fc"];
 for(let i=0;i<(n||90);i++){const p=document.createElement("i");p.style.left=Math.random()*100+"vw";p.style.background=C[i%C.length];
  p.style.animationDelay=Math.random()*.5+"s";p.style.animationDuration=(1.8+Math.random()*1.5)+"s";
  p.style.setProperty("--dx",(Math.random()*180-90)+"px");p.style.setProperty("--r",(Math.random()*900-450)+"deg");
  if(i%3===0){p.style.borderRadius="50%";p.style.height="9px"}box.appendChild(p)}
 document.body.appendChild(box);setTimeout(()=>box.remove(),3800);
}
const saveWo=()=>store.set("wo",S.wo);
const newWo=(name,items,tplId,prog)=>({id:"w"+Date.now().toString(36),name:name||t("woDefName")(shortDay()),startedAt:Date.now(),tplId:tplId||null,prog:prog||null,items});
// En loggpost. "sets" är en lista set (se sets.js) eller null om inget fylldes i.
// Äldre poster har också de tomma fälten reps, weightKg och durationSec.
const logEntry=(id,exerciseId,at,note,extra)=>({id,exerciseId,date:today(),at,note,sets:null,...extra});
const shortDay=()=>new Date().toLocaleDateString(locale(),{day:"numeric",month:"short"});
function startWo(name,ids,tplId,prog){
 if(S.wo&&S.wo.items.length){toast(t("woBusy"));S.tab="pass";S.ex=null;return false}
 S.wo=newWo(name,ids.filter(id=>{const e=exById(id);return e&&has(e)}).map(id=>({id,done:false,note:""})),tplId,prog);
 saveWo();S.tab="pass";S.ex=null;window.scrollTo(0,0);return true;
}
function addToWo(id){
 if(!S.wo) S.wo=newWo("",[]);
 if(S.wo.items.some(i=>i.id===id)){toast(t("woAlready"));return}
 S.wo.items.push({id,done:false,note:""});saveWo();toast(t("woAdded")(S.wo.items.length));
}
function finishWo(){
 const done=S.wo.items.filter(i=>i.done);
 if(!done.length){toast(t("woNeedDone"));return false}
 const now=Date.now(),pbs=done.filter(i=>{const c=cleanSets(i.sets);return c&&isPB(i.id,c)}).length,before=weekInfo().active.size;
 done.forEach((i,k)=>S.log.push(logEntry((now+k).toString(36),i.id,now,i.note.trim(),{sets:cleanSets(i.sets),workoutId:S.wo.id,workoutName:S.wo.name,...(S.wo.prog?{workoutProg:S.wo.prog}:{})})));
 const pr=S.wo.prog;store.set("log",S.log);S.wo=null;saveWo();window.scrollTo(0,0);
 const msg=(pr?t("progDone"):t("woFinished"))+(pbs?" "+t("pbNewN")(pbs):"")+(goalReached(before)?" "+t("goalDone"):"");
 if(pr){S.prog=pr.split(":")[0];S.tab="prog"}else S.tab="hist";
 toast(msg,pbs?3000:1400);if(pr||pbs)setTimeout(()=>confetti(pr?90:60,pr&&PROGS[S.prog]?progColors(S.prog):null),60);
 return true;
}
function saveTpl(){
 const ids=S.wo.items.map(i=>i.id);
 let tp=S.wo.tplId&&S.tpls.find(x=>x.id===S.wo.tplId);
 if(tp){tp.name=S.wo.name;tp.items=ids}else{tp={id:"t"+Date.now().toString(36),name:S.wo.name,items:ids};S.tpls.push(tp);S.wo.tplId=tp.id;saveWo()}
 store.set("tpls",S.tpls);toast(t("woTplSaved"));
}
function pastWorkouts(){
 const seen=new Map();
 for(let i=S.log.length-1;i>=0;i--){const l=S.log[i];if(!l.workoutId)continue;
  if(!seen.has(l.workoutId)) seen.set(l.workoutId,{id:l.workoutId,name:l.workoutName,date:l.date,prog:l.workoutProg||null,items:[]});
  seen.get(l.workoutId).items.unshift(l.exerciseId)}
 return [...seen.values()];
}
const thumbs=ids=>`<div class="thumbs">${ids.slice(0,5).map(id=>{const e=exById(id);return e?thumb(e):""}).join("")}</div>`;
function tplCard(name,ids,startAttr,extra){
 const ok=ids.filter(id=>{const e=exById(id);return e&&has(e)}).length;
 return `<div class="card tpl"><div class="tplhead"><span><b>${esc(name)}</b><br><span class="muted small">${t("woNEx")(ok)}</span></span>
  <span class="row">${extra||""}<button class="chip on" ${startAttr}>${ic("play")} ${t("woStart")}</button></span></div>${thumbs(ids)}</div>`;
}
function viewPass(){
 if(!S.wo){
  let h=`<h2>${ic("pass")} ${t("pass")}</h2><p class="muted">${t("woIntro")}</p><button class="btn" data-wonew>${ic("plus")} ${t("woStartEmpty")}</button>`;
  h+=`<h2 class="sec">${ic("spark")} ${t("progLbl")}</h2>`+Object.keys(PROGS).sort((a,b)=>(b===S.focus)-(a===S.focus)).map(progCard).join("");
  if(S.tpls.length) h+=`<h2 class="sec">${t("woMine")}</h2>`+S.tpls.map(tp=>tplCard(tp.name,tp.items,`data-tplstart="${tp.id}"`,`<button class="chip${S.arm==="tpl"+tp.id?" danger":""}" data-tpldel="${tp.id}">${S.arm==="tpl"+tp.id?t("woDelSure"):t("del")}</button>`)).join("");
  const past=pastWorkouts().slice(0,3);
  if(past.length) h+=`<h2 class="sec">${t("woAgain")}</h2>`+past.map(w=>tplCard(`${w.name} · ${fmtDay(w.date)}`,w.items,`data-rerun="${w.id}"`)).join("");
  h+=`<h2 class="sec">${t("woSuggest")}</h2>`+BUILTIN.map(b=>tplCard(nm(b),b.items,`data-bstart="${b.id}"`)).join("");
  return h;
 }
 const W=S.wo,nd=W.items.filter(i=>i.done).length,mins=Math.max(0,Math.floor((Date.now()-W.startedAt)/60000));
 const wp=W.prog&&W.prog.split(":");
 let h=`<div class="card wohead${wp?" prog":""}"${wp&&PROGS[wp[0]]?` style="${progVars(PROGS[wp[0]])};${dayVars(PROGS[wp[0]],wp[1])}"`:""}>${wp?`<button class="wolabel" data-prog="${wp[0]}">${ic("spark")} ${esc(nm(PROGS[wp[0]]))} · ${wp[1]}</button>`:""}<input id="woname" class="woname" value="${esc(W.name)}" aria-label="${t("woName")}">
  <div class="muted small"><span id="woel">${t("woElapsed")(mins)}</span> · ${t("woProgress")(nd,W.items.length)}</div>
  <div class="bar"><i style="width:${W.items.length?Math.round(nd/W.items.length*100):0}%"></i></div>
  <div class="row" style="margin-top:10px"><button class="chip" data-rest>${ic("rest")} ${t("restN")(60)}</button></div></div>`;
 if(!W.items.length) h+=`<div class="empty">${t("woEmpty")}</div>`;
 h+=W.items.map((it,k)=>{const e=exById(it.id);if(!e)return "";return `<div class="card woitem${it.done?" isdone":""}">
  <div class="worow"><button class="check" data-wodone="${k}" aria-label="${t("done")}">${it.done?ic("check"):""}</button>
   <span class="woex" data-ex="${e.id}">${thumb(e)}<span><b>${esc(nm(e))}</b><br><span class="howlink">${t("howTo")} ${ic("chev")}</span></span></span></div>
  <textarea rows="1" class="wonote" data-wonote="${k}" placeholder="${t("woNotePh")}">${esc(it.note)}</textarea>
  ${setRows("wo:"+k)}<div class="row setctl">${setChips("wo:"+k,e.id)}</div><div class="row woctl">${TIMERBTN(e)}<button class="chip" data-woup="${k}" ${k===0?"disabled":""} aria-label="${t("moveUp")}">${ic("up")}</button><button class="chip" data-wodown="${k}" ${k===W.items.length-1?"disabled":""} aria-label="${t("moveDown")}">${ic("down")}</button><button class="chip" data-worm="${k}">${t("remove")}</button></div></div>`}).join("");
 h+=`<button class="btn ghost" data-tab="body">${ic("plus")} ${t("woAdd")}</button>
  ${W.items.length?`<button class="btn ghost" data-wosavetpl>${ic("star")} ${t("woSaveTpl")}</button>`:""}
  <button class="btn" data-wofinish>${ic("check")} ${t("woFinish")}</button>
  <button class="btn ghost danger" data-wocancel>${S.arm==="wocancel"?t("woCancelSure"):t("woCancel")}</button>`;
 return h;
}
// ---------- Timer ----------
const defSec=e=>HOLD.has(e.id)?30:e.type==="strength"?40:30;
const TIMERBTN=e=>`<button class="chip" data-timer="${e.id}">${ic("timer")} ${defSec(e)} s</button>`;
const TM={open:false,running:false,dur:30,left:30,endAt:0,label:"",rest:false,fin:false,lastBeep:null};
let actx=null,wlock=null;
function unlockAudio(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==="suspended")actx.resume()}catch(e){}}
function tone(freq,len,at){if(!actx)return;try{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=freq;o.connect(g);g.connect(actx.destination);const t0=actx.currentTime+(at||0);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.4,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+len);o.start(t0);o.stop(t0+len+.05)}catch(e){}}
async function keepAwake(on){try{if(on&&"wakeLock" in navigator&&!wlock){wlock=await navigator.wakeLock.request("screen");wlock.addEventListener("release",()=>{wlock=null})}else if(!on&&wlock){await wlock.release();wlock=null}}catch(e){}}
const fmtMS=sec=>Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");
function tmRemaining(){return TM.running?Math.max(0,Math.ceil((TM.endAt-Date.now())/1000)):TM.left}
function openTimer(sec,label,rest){Object.assign(TM,{open:true,dur:sec,left:sec,label,rest:!!rest,fin:false});tmStart()}
function tmStart(){unlockAudio();if(TM.fin||TM.left<=0){TM.left=TM.dur;TM.fin=false}TM.endAt=Date.now()+TM.left*1000;TM.running=true;TM.lastBeep=null;keepAwake(true)}
function tmPause(){TM.left=tmRemaining();TM.running=false;keepAwake(false)}
function tmTick(){
 if(!TM.open||!TM.running)return;
 const r=tmRemaining();const el=$("tmdig");if(el)el.textContent=fmtMS(r);
 if(r<=3&&r>0&&TM.lastBeep!==r){TM.lastBeep=r;tone(660,.12)}
 if(r<=0){TM.running=false;TM.left=0;TM.fin=true;keepAwake(false);tone(880,.18);tone(880,.18,.25);tone(1175,.35,.5);try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}renderDock()}
}
setInterval(tmTick,250);
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&TM.running){if(!wlock)keepAwake(true);tmTick()}});

// ---------- Vyer ----------
function exList(list){
 if(!list.length) return `<div class="empty">${t("noEx")}</div>`;
 return list.map(e=>{const inWo=S.wo&&S.wo.items.some(i=>i.id===e.id);return `<div class="card ex${has(e)?"":" noeq"}" data-ex="${e.id}">${thumb(e)}<div class="exbody">
  <h3>${nm(e)}</h3><div class="meta"><b class="ty ty-${e.type}">${t("type")[e.type]}</b> · ${e.m.slice(0,2).map(x=>nm(MUSCLES[x])).join(", ")}<br>${e.eq.length?e.eq.map(eqName).join(" + "):t("bodyweight")}${has(e)?"":`<span class="missing">${t("missing")}: ${e.eq.filter(r=>!hasReq(r)).map(eqName).join(", ")}</span>`}</div></div>
  <button class="addbtn${inWo?" in":""}" data-add="${e.id}" aria-label="${t("addToWo")}">${inWo?ic("check"):ic("plus")}</button></div>`}).join("");
}
function typeSeg(){
 return `<div class="seg">${["all","strength","mobility","balance","cardio","yoga"].map(k=>`<button class="${S.type===k?"on":""}" data-type="${k}">${k==="all"?t("all"):ICON[k]+" "+t("type")[k]}</button>`).join("")}</div>`;
}
function filtered(extra){return EX.filter(e=>has(e)&&(S.type==="all"||e.type===S.type)&&extra(e))}

const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent);
const standalone=window.navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;
function weekInfo(){
 const now=new Date();const dow=(now.getDay()+6)%7;const mon=new Date(now.getFullYear(),now.getMonth(),now.getDate()-dow);
 const days=[...Array(7)].map((_,i)=>dkey(new Date(mon.getFullYear(),mon.getMonth(),mon.getDate()+i)));
 const inWeek=S.log.filter(l=>days.includes(l.date));
 return {days,dow,n:inWeek.length,active:new Set(inWeek.map(l=>l.date))};
}
function viewHome(){
 const hr=new Date().getHours();const g=t("greet")[hr<5?0:hr<10?1:hr<18?2:3];
 let dateTxt=new Date().toLocaleDateString(locale(),{weekday:"long",day:"numeric",month:"long"});dateTxt=dateTxt.charAt(0).toUpperCase()+dateTxt.slice(1);
 let h=(isIOS&&!standalone&&location.protocol==="https:"&&!store.get("tipDone",false))?`<div class="card tip"><span>${ic("share")} ${t("installTip")}</span><button class="chip" data-tipdone>${t("ok")}</button></div>`:"";
 if(S.wo&&S.wo.items.length){const nd=S.wo.items.filter(i=>i.done).length;h+=`<button class="card wobanner" data-tab="pass"><span>${ic("pass")} <b>${t("woOngoing")}</b><br><span class="muted small">${esc(S.wo.name)} · ${t("woProgress")(nd,S.wo.items.length)}</span></span><span class="chip on">${t("woContinue")} ${ic("chev")}</span></button>`}
 h+=`<section class="hero"><p class="hdate">${dateTxt}</p><h1>${g}!</h1><p class="hq">${t("todayQ")}</p>
  <button class="herobtn" data-tab="body"><span class="hico">${bodyMini()}</span><span><b>${t("pickBody")}</b><small>${t("pickBodySub")}</small></span><span class="arr">${ic("chev")}</span></button>
  <div class="herorow"><button class="herosearch" data-tab="search">${ic("search")} ${t("searchEx")}</button><button class="herosearch" data-tab="pass">${ic("pass")} ${t("pass")}</button></div></section>`;
 if(!(S.wo&&S.wo.items.length)) h+=todayCard();
 {const n=Object.keys(PROGS).length;h+=progCard(homeProg())+(n>1?`<button class="linkbtn morep" data-tab="pass">${t("allProgs")(n)} ${ic("chev")}</button>`:"")}
 {const lb=store.get("lastBackup",0);if(S.log.length>=5&&Date.now()-lb>14*864e5)h+=`<div class="card bkremind"><span class="eico">${ic("save")}</span><span class="bkr"><b>${t("bkRemind")}</b><br><span class="muted small">${t("bkRemindSub")(S.log.length)}</span></span><button class="chip on" data-bksave>${t("bkSaveShort")}</button></div>`}
 h+=`<h2 class="sec">${t("areas")}</h2><div class="areas">${AREAS.map(([m,side,lbl])=>`<button class="area" data-area="${m}" data-areaside="${side}">${lbl?t(lbl):nm(MUSCLES[m])}</button>`).join("")}</div>`;
 h+=`<h2 class="sec">${t("byType")}</h2><div class="types">${["strength","mobility","balance","cardio","yoga"].map(k=>`<button class="ttile tt-${k}" data-gotype="${k}"><span>${ICON[k]}</span>${t("type")[k]}<small>${EX.filter(e=>e.type===k&&has(e)).length}</small></button>`).join("")}</div>`;
 const L=S.log[S.log.length-1];const le=L&&exById(L.exerciseId);
 if(le) h+=`<h2 class="sec">${t("cont")}</h2><div class="card ex" data-ex="${le.id}">${thumb(le)}<div><h3>${esc(nm(le))}</h3><div class="muted small">${fmtDay(L.date)}${L.note?": "+esc(L.note):""}</div></div><span class="arr">${ic("chev")}</span></div>`;
 const w=weekInfo();
 h+=`<h2 class="sec">${t("week")}</h2><div class="card"><div class="wk">${w.days.map((d,i)=>`<span class="wd${w.active.has(d)?" on":""}${i===w.dow?" today":""}"><i></i>${t("days")[i]}</span>`).join("")}</div><p class="muted small" style="margin:10px 0 0">${t("weekTxt")(w.n,w.active.size)}</p>${goalHtml(w.active.size)}</div>`;
 const favs=EX.filter(e=>S.favs.includes(e.id)).slice(0,3);
 if(favs.length) h+=`<h2 class="sec">${ic("star")} ${t("favs")}</h2>${exList(favs)}`;
 const eqNames=S.equip.filter(k=>EQUIP[k]).map(k=>`<span class="eqn">${eqIcon(k)} ${nm(EQUIP[k])}</span>`).join(" ")||t("onlyBody");
 h+=`<div class="card eqline"><span><span class="muted small">${t("yourEq")}</span><br>${eqNames}</span><button class="chip" data-tab="equip">${t("change")}</button></div>`;
 return h;
}
function viewBody(){
 const rest=S.bmode==="rest";
 let h=`<div class="seg"><button class="${S.side==="front"?"on":""}" data-side="front">${t("front")}</button><button class="${S.side==="back"?"on":""}" data-side="back">${t("back")}</button>
  <button class="restbtn${rest?" on":""}" data-bmode aria-pressed="${rest}">${ic("timer")} ${t("restMode")}</button></div>
 <div class="card"><div class="bodywrap">${bodySvg(S.side,rest?restLevels():null)}</div>${rest?restLegend():`<p class="hint">${t("tap")}</p>`}</div>`;
 if(S.muscle){h+=`<h2 id="exlist">${t("exFor")} ${nm(MUSCLES[S.muscle]).toLowerCase()}</h2>${typeSeg()}${exList(filtered(e=>e.m.includes(S.muscle)).sort((a,b)=>(b.m[0]===S.muscle)-(a.m[0]===S.muscle)||TORD[a.type]-TORD[b.type]))}`}
 return h;
}
// ---------- Sök ----------
function searchText(e){
 const L=S.lang;e._st=e._st||{};if(e._st[L]) return e._st[L];
 const eqs=e.eq.flatMap(r=>r.split("|"));
 return e._st[L]=[e[L],...e.m.flatMap(x=>[MUSCLES[x][L],MSYN[L][x]||""]),...eqs.flatMap(a=>[EQUIP[a][L],EQSYN[L][a]||""]),
  eqs.length?"":(L==="sv"?"kroppsvikt utan utrustning":"bodyweight no equipment"),TYSYN[L][e.type],T[L].lvl[e.lvl]||""].join(" ").toLowerCase();
}
function viewSearch(){
 const q=S.q.trim().toLowerCase(),words=q.split(/\s+/).filter(Boolean);
 const hit=e=>(S.type==="all"||e.type===S.type)&&(S.lvl==="all"||e.lvl===S.lvl)&&words.every(w=>searchText(e).includes(w));
 const score=e=>{const n=nm(e).toLowerCase();return (q&&n.includes(q)?2:0)+(words.some(w=>n.includes(w))?1:0)};
 const all=EX.filter(hit),mine=all.filter(has),other=all.filter(e=>!has(e));
 const sort=l=>q?l.map((e,i)=>[e,score(e),i]).sort((a,b)=>b[1]-a[1]||TORD[a[0].type]-TORD[b[0].type]||a[2]-b[2]).map(x=>x[0]):l;
 const list=S.showAll?sort(mine).concat(sort(other)):sort(mine);
 let h=`<input type="search" id="q" placeholder="${t("searchPh")}" value="${S.q.replace(/"/g,"&quot;")}"><div style="height:12px"></div>${typeSeg()}
 <div class="seg lvlseg">${[["all",t("lvlAll")],["beginner",t("lvl").beginner],["intermediate",t("lvl").intermediate]].map(([k,l])=>`<button class="${S.lvl===k?"on":""}" data-lvl="${k}">${l}</button>`).join("")}</div>`;
 if(!q) h+=`<div class="sugg"><span class="muted small">${t("tryQ")}</span>${t("sugg").map(w=>`<button class="chip" data-sq="${w}">${w}</button>`).join("")}</div>`;
 h+=`<div class="rescount"><span>${t("nEx")(list.length)}</span>${other.length?`<button class="linkbtn" data-showall>${S.showAll?t("hideThem"):`${t("moreEq")(other.length)} · ${t("showThem")}`}</button>`:""}</div>`;
 h+=list.length?exList(list):`<div class="empty">${q?t("noHit"):t("noEx")}</div>`;
 return h;
}
function viewEquip(){
 return `<h2>${t("equipment")}</h2><p class="muted">${t("equipIntro")}</p><div class="card">
 ${Object.entries(EQUIP).map(([k,v])=>`<label class="eq"><span>${ic(v.icon)} ${nm(v)}</span><input type="checkbox" data-eq="${k}" ${S.equip.includes(k)?"checked":""}></label>`).join("")}</div>
 <h2 class="sec">${t("logSettings")}</h2><div class="card"><label class="eq"><span>${ic("strength")} ${t("showKg")}</span><input type="checkbox" data-showkg ${S.showKg?"checked":""}></label>
 <p class="muted small" style="margin:8px 0 0">${t("showKgSub")}</p></div>`;
}
function viewHist(){
 let h=S.log.length?`<h2>${ic("trend")} ${t("statTitle")}</h2>${statsCard()}`:"";
 const favs=EX.filter(e=>S.favs.includes(e.id));
 if(favs.length) h+=`<h2>${ic("star")} ${t("favs")}</h2>${exList(favs)}`;
 h+=`<h2>${t("recent")}</h2>`;
 if(!S.log.length) return h+`<div class="empty">${t("histEmpty")}</div>`+backupCard();
 const byDay={};S.log.slice().reverse().forEach(l=>{(byDay[l.date]=byDay[l.date]||[]).push(l)});
 for(const [d,ls] of Object.entries(byDay)){
  h+=`<div class="card"><b>${fmtDay(d)}</b>
  ${ls.map((l,k)=>{const e=exById(l.exerciseId);if(!e)return "";
   const head=(l.workoutId&&(k===0||ls[k-1].workoutId!==l.workoutId))?`<div class="wohist"><span>${ic("pass")} <b>${esc(l.workoutName||t("pass"))}</b></span><button class="chip" data-rerun="${l.workoutId}">${ic("again")} ${t("woRerun")}</button></div>`:"";
   if(S.edit===l.id) return head+`<div class="entry"><div class="ename"><span class="eico">${ICON[e.type]}</span>${esc(nm(e))}</div>
    <textarea id="editnote" rows="3" placeholder="${t("notePh")}">${esc(S.enote)}</textarea>
    ${setRows("edit")}<div class="row setctl">${setAddChip("edit")}</div>
    <div class="row"><button class="chip on" data-savenote="${l.id}">${t("save")}</button><button class="chip" data-canceledit>${t("cancel")}</button><button class="chip danger" data-dellog="${l.id}">${t("del")}</button></div></div>`;
   return head+`<div class="entry${l.workoutId?" inwo":""}"><div class="erow"><span class="ename"><span class="eico">${ICON[e.type]}</span><span>${esc(nm(e))} <small class="muted">${fmtTime(l.at)}</small></span></span>
    <span class="row"><button class="chip" data-editlog="${l.id}">${t("edit")}</button><button class="chip" data-again="${e.id}">${t("again")}</button></span></div>
    ${l.sets&&l.sets.length?`<div class="setline">${fmtSets(l.sets)}</div>`:""}${l.note||!(l.sets&&l.sets.length)?`<div class="note${l.note?"":" muted"}">${l.note?esc(l.note):t("noNote")}</div>`:""}</div>`}).join("")}</div>`;
 }
 h+=`<h2 class="sec">${ic("save")} ${t("bkTitle")}</h2>`+backupCard(false);
 return h;
}
function viewEx(){
 const e=exById(S.ex);const fav=S.favs.includes(e.id);
 return `<button class="back" data-backbtn>${ic("back")} ${t("backBtn")}</button>
 ${e.img&&e.img.length?`<div class="frames">${e.img.map(u=>`<img src="${u}" alt="${nm(e)}">`).join("")}</div><p class="hint">${t("frames")}</p>`:`<div class="big">${ICON[e.type]}<small>${t("noImg")}</small></div>`}
 <h2 class="extitle">${nm(e)}</h2><div class="tags"><span class="tag t">${t("type")[e.type]}</span><span class="tag">${t("lvl")[e.lvl]||""}</span>${e.m.map(x=>`<span class="tag">${nm(MUSCLES[x])}</span>`).join("")}${eqTags(e)}</div>
 <div class="card" style="margin-top:14px"><b>${t("steps")}</b><ol class="steps">${e.st[S.lang].map(s=>`<li>${s}</li>`).join("")}</ol></div>
 <div class="card tmcard"><b>${ic("timer")} ${t("timer")}</b><p class="muted small" style="margin:4px 0 10px">${t("timerHint")}</p>
  <div class="row"><button class="chip on" data-timer="${e.id}">${ic("play")} ${t("startN")(defSec(e))}</button><button class="chip" data-rest>${ic("rest")} ${t("restN")(60)}</button></div></div>
 ${trendCard(e.id)}
 ${(()=>{const L=lastLog(e.id),Ls=L&&L.sets&&L.sets.length?fmtSets(L.sets):"";return `<div class="card logcard"><b>${t("logTitle")}</b>
  ${L?`<p class="last"><span class="muted">${t("last")} ${fmtDay(L.date)}:</span> ${Ls?`<b>${Ls}</b>${L.note?" · ":""}`:""}${L.note?esc(L.note):Ls?"":`<span class="muted">${t("noNote")}</span>`}</p>`:""}
  <textarea id="note" rows="3" placeholder="${t("notePh")}">${esc(S.dnote)}</textarea>
  ${setRows("ex")}<div class="row setctl">${setAddChip("ex")}${(L&&L.note)||lastSets(e.id)?`<button class="chip" data-uselast="${e.id}">${ic("again")} ${t("useLast")}</button>`:""}</div>
  <button class="btn" data-log="${e.id}">${ic("check")} ${t("saveLog")}</button></div>`})()}
 <button class="btn ghost" data-add="${e.id}">${S.wo&&S.wo.items.some(i=>i.id===e.id)?ic("check")+" "+t("woIn"):ic("plus")+" "+t("addToWo")}</button>
 <button class="btn ghost" data-fav="${e.id}">${fav?ic("starOn")+" "+t("unfav"):ic("star")+" "+t("fav")}</button>
 ${e.img&&e.img.some(u=>u.endsWith(".jpg"))?`<p class="credit">${t("credit")}</p>`:""}`;
}

function render(){
 document.documentElement.lang=S.lang;$("lang").textContent=S.lang==="sv"?"EN":"SV";
 const v=S.ex?viewEx():{prog:viewProg,pass:viewPass,home:viewHome,body:viewBody,search:viewSearch,equip:viewEquip,hist:viewHist}[S.tab]();
 $("app").innerHTML=v;
 $("nav").innerHTML=[["home",ic("home")],["body",ic("body")],["search",ic("search")],["pass",ic("pass")],["hist",ic("hist")]].map(([k,i])=>`<button class="${(S.tab===k||(k==="pass"&&S.tab==="prog"))&&!S.ex?"on":""}" data-tab="${k}"><span>${i}${k==="pass"&&S.wo&&S.wo.items.length?`<em class="badge">${S.wo.items.length}</em>`:""}</span>${t(k)}</button>`).join("");
 const q=$("q");if(q){q.oninput=()=>{S.q=q.value;const pos=q.selectionStart;render();const n=$("q");n.focus();n.setSelectionRange(pos,pos)}}
 renderDock();
}
let listVisible=false,listObs=null;
function renderDock(){
 const showSel=S.tab==="body"&&S.muscle&&!S.ex&&!listVisible;
 const had=c=>!!document.querySelector("#dock ."+c);const anS=had("selbar")?"":" in",anT=had("timer")?"":" in";
 let h="";
 if(showSel){const n=filtered(e=>e.m.includes(S.muscle)).length,lt=S.bmode==="rest"?lastTrained()[S.muscle]:undefined;
  h+=`<div class="selbar${anS}"><span><b>${nm(MUSCLES[S.muscle])}</b><br><span class="sbn">${S.bmode==="rest"?t("ago")(lt?daysAgo(lt):null)+" · ":""}${t("nEx")(n)}</span></span><button class="sbgo" data-showlist>${t("showList")} ${ic("down")}</button><button class="sbx" data-m="${S.muscle}" aria-label="${t("close")}">${ic("x")}</button></div>`}
 h+=timerHtml().replace('class="timer','class="timer'+anT);
 $("dock").innerHTML=h;
 document.body.style.paddingBottom=(106+$("dock").offsetHeight)+"px";
 if(listObs){listObs.disconnect();listObs=null}
 const el=$("exlist");
 if(el&&"IntersectionObserver" in window){listObs=new IntersectionObserver(es=>{const v=es[0].isIntersecting||es[0].boundingClientRect.top<0;if(v!==listVisible){listVisible=v;renderDock()}});listObs.observe(el)}
}
function timerHtml(){
 if(!TM.open)return "";const r=tmRemaining();
 return `<div class="timer${TM.fin?" fin":""}"><div class="tmtop"><span class="tmlbl">${TM.rest?ic("rest")+" "+t("rest"):ic("timer")+" "+esc(TM.label)}</span><button class="sbx" data-tmclose aria-label="${t("close")}">${ic("x")}</button></div>
  <div class="tmmain"><span id="tmdig" class="tmdig">${TM.fin?t("tmDone"):fmtMS(r)}</span>
  <span class="row"><button class="tmbtn" data-tmtoggle aria-label="${TM.running?t("pause"):t("play")}">${TM.running?ic("pause"):ic("play")}</button><button class="tmbtn sec" data-tmreset aria-label="${t("reset")}">${ic("again")}</button><button class="tmbtn sec" data-tmplus>+15</button></span></div>
  <div class="tmpre">${[20,30,45,60,90].map(n=>`<button class="tmchip${TM.dur===n?" on":""}" data-tmset="${n}">${n} s</button>`).join("")}</div></div>`;
}

// ---------- Klick ----------
// Varje knapp säger med ett data-attribut vad den gör, t.ex. data-add="Plank". Den första
// nyckeln i tabellen som finns på knappen bestämmer. Svarar en åtgärd "stay" ritas sidan inte om.
const goTab=tab=>{S.tab=tab;S.ex=null;window.scrollTo(0,0)};
const openEx=id=>{if(S.ex!==id){S.dsets=[];S.dnote=""}S.ex=id;window.scrollTo(0,0)};
function moveWo(k,dir){const j=k+dir,it=S.wo.items;if(j<0||j>=it.length)return;[it[j],it[k]]=[it[k],it[j]];saveWo()}
const TIMER_ACT={
 timer:v=>{const e=exById(v);openTimer(defSec(e),nm(e),false)},
 rest:()=>openTimer(60,t("rest"),true),
 tmclose:()=>{TM.open=false;TM.running=false;keepAwake(false)},
 tmtoggle:()=>{TM.running?tmPause():tmStart()},
 tmreset:()=>{TM.left=TM.dur;TM.fin=false;if(TM.running)tmStart()},
 tmplus:()=>{if(TM.running)TM.endAt+=15000;else{TM.left=(TM.fin?0:TM.left)+15;TM.fin=false}},
 tmset:v=>{TM.dur=+v;TM.left=TM.dur;TM.fin=false;if(TM.running)tmStart()}
};
const ACT={
 lang:()=>{S.lang=S.lang==="sv"?"en":"sv";store.set("lang",S.lang)},
 m:v=>{S.muscle=S.muscle===v?null:v;listVisible=false},
 add:v=>addToWo(v),
 wonew:()=>{startWo("",[])},
 tplstart:v=>{const tp=S.tpls.find(x=>x.id===v);if(tp)startWo(tp.name,tp.items,tp.id)},
 tpldel:(v,el,armed)=>{if(armed==="tpl"+v){S.tpls=S.tpls.filter(x=>x.id!==v);store.set("tpls",S.tpls);toast(t("deleted"))}else S.arm="tpl"+v},
 progstart:v=>startProg(v),
 progfocus:v=>{const on=S.focus!==v;S.focus=on?v:null;store.set("focus",S.focus);toast(on?t("progPickedT"):t("progUnpickedT"));if(on)setTimeout(()=>confetti(50,progColors(v)),60)},
 prog:v=>{S.prog=v;goTab("prog")},
 bstart:v=>{const b=BUILTIN.find(x=>x.id===v);if(b)startWo(nm(b),b.items)},
 rerun:v=>{const w=pastWorkouts().find(x=>x.id===v);if(w)startWo(w.name,w.items,null,w.prog)},
 wodone:v=>{const it=S.wo.items[+v];it.done=!it.done;saveWo()},
 woup:v=>moveWo(+v,-1),
 wodown:v=>moveWo(+v,1),
 worm:v=>{S.wo.items.splice(+v,1);saveWo()},
 wosavetpl:()=>saveTpl(),
 wofinish:()=>{finishWo()},
 wocancel:(v,el,armed)=>{if(armed==="wocancel"){S.wo=null;saveWo();toast(t("woCancelled"))}else S.arm="wocancel"},
 showlist:()=>{$("exlist")?.scrollIntoView({behavior:"smooth",block:"start"});return "stay"},
 side:v=>{S.side=v},
 tab:v=>goTab(v),
 type:v=>{S.type=v},
 sq:v=>{S.q=v;S.showAll=false},
 lvl:v=>{S.lvl=v},
 showall:()=>{S.showAll=!S.showAll},
 ex:v=>openEx(v),
 again:v=>openEx(v),
 backbtn:()=>{S.ex=null},
 uselast:v=>{const L=lastLog(v),ls=lastSets(v);if(L&&L.note)S.dnote=L.note;if(ls)S.dsets=copySets(ls)},
 log:v=>{const now=Date.now(),sets=cleanSets(S.dsets),pb=sets&&isPB(v,sets),before=weekInfo().active.size;
  S.log.push(logEntry(now.toString(36),v,now,($("note")?.value||"").trim(),{sets}));store.set("log",S.log);S.dsets=[];S.dnote="";
  const gl=goalReached(before);
  toast(gl?t("goalDone"):pb?t("pbNew"):t("logged"),pb||gl?2500:1400);if(pb||gl)setTimeout(()=>confetti(60),60)},
 tipdone:()=>store.set("tipDone",true),
 area:(v,el)=>{listVisible=false;S.muscle=v;S.side=el.dataset.areaside;S.type="all";goTab("body")},
 gotype:v=>{S.type=v;S.q="";goTab("search")},
 editlog:v=>{const l=S.log.find(x=>x.id===v);S.edit=v;S.esets=copySets(l&&l.sets);S.enote=l?l.note:""},
 canceledit:()=>{S.edit=null},
 savenote:v=>{const l=S.log.find(x=>x.id===v);if(l){l.note=($("editnote")?.value||"").trim();l.sets=cleanSets(S.esets);store.set("log",S.log);toast(t("saved"))}S.edit=null},
 dellog:v=>{S.log=S.log.filter(x=>x.id!==v);store.set("log",S.log);S.edit=null;toast(t("deleted"))},
 fav:v=>{const i=S.favs.indexOf(v);i<0?(S.favs.push(v),toast(t("favd"))):S.favs.splice(i,1);store.set("favs",S.favs)},
 ...SET_ACT,
 ...TODAY_ACT
};
const ACT_KEYS=[...Object.keys(TIMER_ACT),"bksave","bkload",...Object.keys(ACT)];
const ACT_SEL=ACT_KEYS.map(k=>`[data-${k}]`).join(",");
document.addEventListener("click",ev=>{
 const el=ev.target.closest(ACT_SEL);if(!el)return;
 const k=ACT_KEYS.find(k=>k in el.dataset),v=el.dataset[k];
 if(TIMER_ACT[k]){TIMER_ACT[k](v);renderDock();return}
 if(k==="bksave"){saveBackup();return}
 if(k==="bkload"){$("bkfile").click();return}
 const armed=S.arm;S.arm=null;   // "Är du säker?"-läget gäller bara nästa klick
 if(ACT[k](v,el,armed)!=="stay")render();
});
document.addEventListener("input",ev=>{
 const el=ev.target;
 if(el.dataset.wonote!==undefined&&S.wo){S.wo.items[+el.dataset.wonote].note=el.value;saveWo();el.style.height="auto";el.style.height=el.scrollHeight+"px"}
 else if(el.id==="woname"&&S.wo){S.wo.name=el.value;saveWo()}
 else if(el.dataset.setin!==undefined) setInput(el);
 else if(el.id==="note") S.dnote=el.value;
 else if(el.id==="editnote") S.enote=el.value;
});
setInterval(()=>{const el=$("woel");if(el&&S.wo)el.textContent=t("woElapsed")(Math.max(0,Math.floor((Date.now()-S.wo.startedAt)/60000)))},15000);
document.addEventListener("change",ev=>{
 if(ev.target.dataset.showkg!==undefined){S.showKg=ev.target.checked;store.set("showKg",S.showKg);return}
 const k=ev.target.dataset.eq;if(!k)return;
 S.equip=ev.target.checked?[...S.equip,k]:S.equip.filter(x=>x!==k);store.set("equip",S.equip);
});
$("bkfile").addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];if(f)f.text().then(loadBackup).catch(()=>toast(t("bkBad"),2500));e.target.value=""});
render();
// Offline-stöd och installerbar app (fungerar bara på https eller localhost).
try{
 if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&!/claude/.test(location.hostname)){
  const hadSW=!!navigator.serviceWorker.controller;let reloaded=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(hadSW&&!reloaded){reloaded=true;location.reload()}});
  navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>r.update()).catch(()=>{});
  if(navigator.storage&&navigator.storage.persist) navigator.storage.persist().catch(()=>{});
 }
}catch(e){}
