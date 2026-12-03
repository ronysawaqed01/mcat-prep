/* ---------- Study Plan (retake, 525 goal) ----------
   Phase 1: content review, N chapters a day of ONE subject → Anki those chapters → this site's chapter exams.
   Phase 2: UWorld QBank + Blueprint full-lengths.   Phase 3: AAMC question banks + AAMC full-lengths.
   Every day: Jack Westin CARS morning + night, amino acid drill before bed, one rotating memorization drill.
   Off days push every later task back. Checks are stored per task-day, so they survive a push-back. */
(function(){
const PKEY="mcat-plan2", DKEY="mcat-plan2-done";
const WD=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const MON=["January","February","March","April","May","June","July","August","September","October","November","December"];
const SUBJ=["biology","biochemistry","general-chemistry","organic-chemistry","physics","psych-soc"];
const SHORT={"biology":"Bio","biochemistry":"Biochem","general-chemistry":"Gen Chem","organic-chemistry":"Orgo","physics":"Physics","psych-soc":"Psych/Soc"};
const PH={p1:{label:"Phase 1 · Content review",color:"var(--accent)"},p2:{label:"Phase 2 · UWorld + Blueprint",color:"var(--master)"},p3:{label:"Phase 3 · AAMC",color:"#7c4dff"},
  fl:{label:"Full-length exam",color:"var(--learn)"},rv:{label:"Exam review",color:"var(--review)"},rest:{label:"Rest / off day",color:"var(--new)"},
  taper:{label:"Taper",color:"#0e8a8a"},eve:{label:"Day before test",color:"#0e8a8a"},test:{label:"MCAT",color:"#111"}};
const DRILL_ROT=[["ir","IR values drill"],["reagents","Orgo reagents drill"],["eq","Equation sheet"],["path","Metabolic pathways drill"],["acids","Acids, pKa & must-know values drill"]];
const SHEETS_ROT=[["physics-equations","Physics equation sheet"],["general-chemistry-equations","Gen Chem equation sheet"],["biochemistry-equations","Biochem equation sheet"],["biology-equations","Biology equation sheet"],["organic-chemistry-equations","Orgo equation sheet"],["psych-soc-terms","Psych/Soc terms sheet"]];
const AAMC_FL=["AAMC Unscored Sample Test","AAMC Practice Exam 1","AAMC Practice Exam 2","AAMC Practice Exam 3","AAMC Practice Exam 4","AAMC Practice Exam 5","AAMC Practice Exam 6"];

const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const parse=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d);};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
const nice=d=>`${WD[d.getDay()].slice(0,3)}, ${MON[d.getMonth()].slice(0,3)} ${d.getDate()}`;
const hm=m=>{const h=Math.floor(m/60)%24,mm=m%60,h12=((h+11)%12)+1;return `${h12}:${String(mm).padStart(2,"0")}${h>=12?"pm":"am"}`;};
const toMin=s=>{const [h,m]=(s||"08:00").split(":").map(Number);return h*60+(m||0);};
const todayIso=()=>iso(new Date());

function defaults(){const t=new Date();t.setHours(0,0,0,0);return {start:iso(t),end:iso(addDays(t,95)),mcat:iso(addDays(t,99)),dayStart:"08:00",night:"20:30",cpd:3,order:"block",rest:"0",flDay:"6",bp:5,sample:true,uw:60,off:[]};}
function getS(){try{const s=JSON.parse(localStorage.getItem(PKEY));if(s&&s.start)return Object.assign(defaults(),s);}catch(e){}return null;}
function putS(s){try{localStorage.setItem(PKEY,JSON.stringify(s));}catch(e){}}
function getDone(){try{return JSON.parse(localStorage.getItem(DKEY))||{};}catch(e){return {};}}
function putDone(d){try{localStorage.setItem(DKEY,JSON.stringify(d));}catch(e){}}

/* ---------- Phase 1 chapter groups ---------- */
function chapterGroups(S){
  const by={};SUBJECTS.forEach(s=>by[s.id]=s);const cpd=Math.max(1,Number(S.cpd)||3);
  const blocks=SUBJ.map(sid=>{const s=by[sid],g=[];for(let i=0;i<12;i+=cpd){g.push(s.chapters.slice(i,i+cpd).map((t,k)=>({sid,i:i+k,id:chapId(s,i+k),title:t})));}return g;});
  if(S.order==="rotate"){const out=[];for(let r=0;r<blocks[0].length;r++)blocks.forEach(b=>{if(b[r])out.push(b[r]);});return out;}
  return blocks.flat();
}
/* ---------- AAMC Phase 3 sets (~25–30 Q each), interleaved by section ---------- */
function aamcSets(){
  const L=[["Section Bank Vol 1 — Bio/Biochem",100,25],["Section Bank Vol 1 — Chem/Phys",100,25],["Section Bank Vol 1 — Psych/Soc",100,25],
    ["Biology Question Pack Vol 1",120,30],["Chemistry Question Pack",120,30],["Physics Question Pack",120,30],["Biology Question Pack Vol 2",120,30],
    ["Section Bank Vol 2 — Bio/Biochem",100,25],["Section Bank Vol 2 — Chem/Phys",100,25],["Section Bank Vol 2 — Psych/Soc",100,25],["Independent Question Bank",150,30]];
  const g=L.map(([n,t,z])=>{const a=[];for(let q=1;q<=t;q+=z)a.push(`AAMC ${n}, Q${q}–${Math.min(q+z-1,t)}`);return a;});
  const res=[];let more=true,r=0;while(more){more=false;g.forEach(a=>{if(a[r]){res.push(a[r]);more=true;}});r++;}
  return res;
}

/* ---------- build: task-days (units) placed onto available dates ---------- */
function build(S){
  const start=parse(S.start),end=parse(S.end),mcat=parse(S.mcat);
  const warn=[];
  if(end<start)return {err:"Your last study day must be on or after your start date."};
  if(mcat<=end)return {err:"Your MCAT date must be after your last study day."};
  const off=new Set(S.off||[]);
  const dates=[];for(let d=new Date(start);d<=end;d=addDays(d,1))dates.push(new Date(d));
  const isRest=d=>String(S.rest)!=="-1"&&d.getDay()===Number(S.rest);
  const avail=dates.filter(d=>!isRest(d)&&!off.has(iso(d)));
  const groups=chapterGroups(S);
  const units=groups.map((g,k)=>({id:"C"+(k+1),ph:"p1",type:"study",chaps:g}));
  const C=units.length,R=avail.length-C;
  const nB=Math.max(0,Number(S.bp)||0),aList=S.sample?AAMC_FL:AAMC_FL.slice(1),nA=aList.length;
  if(R<0)warn.push(`Content review needs ${C} study days but you only have ${avail.length}. Raise chapters per day or move your dates.`);
  else if(R<2*(nB+nA)+6)warn.push(`Only ${R} study days are left after content review — not enough for ${nB} Blueprint + ${nA} AAMC full-lengths with a review day after each. Move your MCAT later, add study days, or lower the number of Blueprint exams.`);
  const RR=Math.max(0,R),R2=Math.round(RR*0.42),R3=RR-R2;
  const phaseUnits=(len,n,prefix,flNames,ph,ds)=>{
    const u=new Array(len).fill(null);
    const nn=Math.min(n,Math.floor(Math.max(0,len-2)/2));
    const usable=Math.max(0,len-(ph==="p3"?3:1));
    for(let j=0;j<nn;j++){
      let t=Math.max(0,Math.min(usable-2,Math.floor((j+0.6)*usable/nn)));
      let best=-1;
      for(let dl=0;dl<=3&&best<0;dl++)for(const c of [t+dl,t-dl]){if(c>=0&&c<len-1&&!u[c]&&!u[c+1]&&ds[c]&&ds[c].getDay()===Number(S.flDay)){best=c;break;}}
      if(best<0){best=t;while(best<len-1&&(u[best]||u[best+1]))best++;}
      if(best<0||best>=len-1)continue;
      u[best]={id:`${prefix}FL${j+1}`,ph,type:"fl",fl:flNames[j]};u[best+1]={id:`${prefix}RV${j+1}`,ph,type:"rv",of:flNames[j]};
    }
    let q=0;for(let k=0;k<len;k++)if(!u[k]){q++;u[k]={id:`${prefix}Q${q}`,ph,type:"q",qn:q};}
    const placed=u.filter(x=>x.type==="fl").length;
    if(placed<n)warn.push(`Only ${placed} of ${n} ${prefix==="B"?"Blueprint":"AAMC"} full-lengths fit in this phase.`);
    return u;
  };
  const bNames=Array.from({length:nB},(_,j)=>`Blueprint Full-Length ${j+1}`);
  const p2=phaseUnits(R2,nB,"B",bNames,"p2",avail.slice(C,C+R2));
  const p3=phaseUnits(R3,nA,"A",aList,"p3",avail.slice(C+R2));
  const all=[...units,...p2,...p3];
  const sets=aamcSets(),qd=p3.filter(u=>u.type==="q"),per=qd.length?Math.ceil(sets.length/qd.length):0;
  qd.forEach((u,k)=>u.sets=sets.slice(k*per,k*per+per));
  const days=[],byKey={};let ui=0,rot=0,uwRot=0;
  dates.forEach(d=>{const k=iso(d);let x;
    if(off.has(k))x={key:k,date:d,type:"off",id:"OFF"+k};
    else if(isRest(d))x={key:k,date:d,type:"rest",id:"REST"+k};
    else{const u=all[ui++];x=u?Object.assign({key:k,date:d},u):{key:k,date:d,type:"extra",id:"X"+k,ph:"p3"};}
    if(x.type!=="off"&&x.type!=="rest"){x.rot=DRILL_ROT[rot%DRILL_ROT.length];x.sheet=SHEETS_ROT[Math.floor(rot/DRILL_ROT.length)%SHEETS_ROT.length];rot++;if(x.type==="q"&&x.ph==="p2")x.uw=uwRot++;}
    days.push(x);byKey[k]=x;});
  if(ui<all.length)warn.push(`${all.length-ui} task-days no longer fit before your last study day (because of off days), so the final ones were dropped. Move your last study day later if you can.`);
  for(let d=addDays(end,1);d<mcat;d=addDays(d,1)){const k=iso(d),eve=iso(addDays(mcat,-1))===k;const x={key:k,date:d,type:eve?"eve":"taper",id:eve?"EVE":"T"+k,ph:eve?"eve":"taper"};days.push(x);byKey[k]=x;}
  days.forEach(x=>fill(x,S));
  return {days,byKey,warn,start,end,mcat,C};
}

/* ---------- ordered checklists ---------- */
function it(t,min,o){return Object.assign({t,min},o||{});}
function fill(x,S){
  const L=[];
  const night=[it("Night CARS: 1 Jack Westin passage, timed, then review every answer choice",25,{night:true}),it("Before bed: Amino acid drill (20 Q, aim for 95%+)",10,{link:"#drills/aa",drill:"aa",night:true})];
  const rotItem=()=>x.rot[0]==="eq"?it(`Memorize: ${x.sheet[1]} (cover the formulas and recite them)`,25,{link:"#"+x.sheet[0]}):it(`Memorize: ${x.rot[1]} (20 Q)`,20,{link:"#drills/"+x.rot[0],drill:x.rot[0]});
  if(x.type==="rest"){x.title="Rest day";x.items=[it("Off. Sleep, exercise, see people.",0,{info:true}),it("Optional: amino acid drill before bed",0,{link:"#drills/aa",drill:"aa"})];return;}
  if(x.type==="off"){x.title="Off day (pushed back)";x.items=[it("Day off. Everything after this moved back one day.",0,{info:true})];return;}
  if(x.ph==="p1"){
    const ch=x.chaps,s=SHORT[ch[0].sid],rng=`${s} Ch ${ch[0].i+1}${ch.length>1?"–"+(ch[ch.length-1].i+1):""}`;
    x.title=`Phase 1 · ${rng}`;
    L.push(it("Morning CARS: 1 Jack Westin passage, timed, then review every answer choice",25));
    if(x.id!=="C1")L.push(it("Anki: all due reviews from earlier chapters",45));
    ch.forEach(c=>L.push(it(`Review ${SHORT[c.sid]} Ch ${c.i+1}: ${c.title} (Kaplan + your notes; write down what you didn't know)`,Number(S.cpd)>3?50:65)));
    L.push(it(`Anki: unsuspend and learn the new cards for ${rng}`,35));
    ch.forEach(c=>L.push(it(`Chapter exam on this site: ${SHORT[c.sid]} Ch ${c.i+1}, then read the walkthrough for every miss`,25,{link:"#"+c.id})));
    L.push(rotItem());
  }
  else if(x.type==="fl"){
    x.title=x.fl;
    const ex=x.ph==="p2"?"Blueprint":"AAMC";
    x.items=[it("Wake up, breakfast, same routine as test day",60,{brk:true}),it(`${x.fl}: Chem/Phys (59 Q, 95 min)`,95),it("Break",10,{brk:true}),it("CARS (53 Q, 90 min)",90),it("Mid-exam break: eat the lunch you'll eat on test day",30,{brk:true}),
      it("Bio/Biochem (59 Q, 95 min)",95),it("Break",10,{brk:true}),it("Psych/Soc (59 Q, 95 min)",95),it("Write down your 4 section scores. No review tonight.",10),
      it("Before bed: Amino acid drill",10,{link:"#drills/aa",drill:"aa",night:true})];
    x.tip=`Take the ${ex} exam exactly like the real one: same start time, no pausing, only the official breaks.`;
    return finalize(x,S,true);
  }
  else if(x.type==="rv"){
    x.title=`Review ${x.of}`;
    L.push(it("Anki: all due reviews",45));
    L.push(it("Review Chem/Phys: every missed AND guessed question → Missed Question Log (topic · why you missed it · the fix)",120));
    L.push(it("Review CARS: for each miss, find the line in the passage that proves the right answer",75));
    L.push(it("Review Bio/Biochem the same way",120));
    L.push(it("Review Psych/Soc the same way",90));
    L.push(it("Turn every content gap into Anki cards; for reasoning errors, write down the wrong assumption",30));
    L.push(night[1]);x.items=L;
    x.tip="Review day = no new questions. Your score only moves when you fix why you missed things.";
    return finalize(x,S);
  }
  else if(x.ph==="p2"){
    x.title=`Phase 2 · UWorld day ${x.qn}`;
    const secs=["Chem/Phys","Bio/Biochem","Psych/Soc"],n=Math.max(1,Math.round((Number(S.uw)||60)/30));
    L.push(it("Anki: all due reviews (first thing)",60));
    L.push(it("Morning CARS: 1 Jack Westin passage, timed, then review",25));
    for(let b=0;b<n;b++){const sec=secs[((x.uw||0)*n+b)%3];
      L.push(it(`UWorld block ${b+1}: 30 ${sec} questions, timed, tutor mode off`,50));
      L.push(it(`Review UWorld block ${b+1}: every answer choice; misses → Missed Question Log + Anki`,70));}
    L.push(rotItem());
    L.push(it("Redo 10 'Learning' questions on this site from your weakest chapters",20,{link:"#"}));
  }
  else if(x.ph==="p3"){
    x.title=x.type==="extra"?"Extra day: redo AAMC misses + weak spots":`Phase 3 · AAMC day ${x.qn}`;
    L.push(it("Anki: all due reviews (first thing)",60));
    L.push(it("Morning CARS: 3 AAMC CARS Question Bank passages, timed, then review (no repeats)",60));
    (x.sets&&x.sets.length?x.sets:["Redo every AAMC question you missed or guessed"]).forEach(s=>{L.push(it(`${s}: timed`,40));L.push(it(`Review it: every answer choice; misses → log + Anki`,50));});
    L.push(it(`Memorize: ${x.sheet[1]} (cover and recite)`,25,{link:"#"+x.sheet[0]}));
    L.push(x.rot[0]==="eq"||x.rot[0]==="acids"?it("Memorize: Acids, pKa & must-know values drill (20 Q)",20,{link:"#drills/acids",drill:"acids"}):rotItem());
    L.push(it("Re-read your Missed Question Log (last 7 days)",20));
  }
  else if(x.type==="taper"){
    x.title="Taper: light review only";
    L.push(it("Anki: due reviews only",45),it("Re-read your Missed Question Log: top recurring errors",45),it("Skim the equation sheets",30,{link:"#physics-equations"}),
      it("Acids, pKa & must-know values drill",15,{link:"#drills/acids",drill:"acids"}),it("1 CARS passage, untimed, to stay warm",20),night[1]);
    x.items=L;x.tip="No full-lengths and no new material. Sleep at the time you'll sleep the night before the test.";return finalize(x,S);
  }
  else if(x.type==="eve"){
    x.title="Day before the MCAT: no studying";
    x.items=[it("Confirm the test center address, travel time and parking; plan to arrive 30 min early",0),it("Pack: ID that exactly matches your AAMC name, snacks, water, lunch, layers",0),it("Light walk or workout. No studying.",0),it("Lay out clothes, set two alarms, normal bedtime",0)];return;
  }
  L.push(...night);x.items=L;finalize(x,S);
}
function finalize(x,S,fl){
  let m=toMin(S.dayStart)-(fl?60:0),worked=0,lunch=!!fl;const nt=toMin(S.night),out=[];
  x.items.forEach(r=>{
    if(r.night&&m<nt&&!fl){out.push({t:"Free time / dinner",s:m,e:nt,min:nt-m,brk:true});m=nt;}
    if(!lunch&&worked>=240&&!r.night){out.push({t:"Lunch",s:m,e:m+45,min:45,brk:true});m+=45;lunch=true;}
    out.push(Object.assign({},r,{s:m,e:m+r.min}));m+=r.min;if(!r.brk)worked+=r.min;
  });
  x.items=out;
}

/* ---------- rendering ---------- */
let vm=null,sel=null;
function css(){if(document.getElementById("p2css"))return;const st=document.createElement("style");st.id="p2css";st.textContent=`
.pf{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:12px}.pf label{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:600;color:var(--muted)}
.pf input,.pf select{font:inherit;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:8px 10px}.pf .ck{flex-direction:row;align-items:center;gap:8px;color:var(--ink);font-weight:500}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.dow{font-size:11px;font-weight:600;color:var(--muted);text-align:center}
.cd{min-height:66px;border:1px solid var(--line);border-top:4px solid var(--c,var(--line));border-radius:8px;padding:4px 6px;text-align:left;background:var(--surface);display:flex;flex-direction:column;gap:2px;font-size:11px;line-height:1.25;position:relative;color:inherit}
.cd.e{visibility:hidden}.cd.n{opacity:.35;border-top-color:var(--line)}.cd b{font-family:var(--mono);font-size:12px}.cd .tt{color:var(--muted);overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}
.cd.today{outline:2px solid var(--ink);outline-offset:1px}.cd.sel{background:var(--accent-soft)}.cd .pr{position:absolute;top:4px;right:6px;font-family:var(--mono);font-size:10px;color:var(--master)}
.cd.full{background:var(--master-soft)}
@media(max-width:560px){.cd{min-height:46px;padding:3px}.cd .tt{display:none}}
.cl{display:flex;flex-direction:column}.ci{display:grid;grid-template-columns:118px 26px 1fr;gap:8px;align-items:start;padding:10px 0;border-top:1px solid var(--line)}
.ci:first-child{border-top:0}.ci .tm{font-family:var(--mono);font-size:12.5px;color:var(--muted);padding-top:2px}.ci input{width:20px;height:20px;accent-color:var(--master);margin-top:1px}
.ci.dn .tx{text-decoration:line-through;color:var(--muted)}.ci.br{color:var(--muted);font-size:13.5px;padding:6px 0}.ci a{color:var(--accent);font-weight:600}
.ci .num{font-family:var(--mono);color:var(--muted);margin-right:6px}
@media(max-width:560px){.ci{grid-template-columns:72px 24px 1fr}}
.bdg{display:inline-block;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:600;color:#fff;background:var(--c)}
.lg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px}.lg span{display:inline-flex;gap:6px;align-items:center}.lg i{width:12px;height:12px;border-radius:3px;display:inline-block}
.ph{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}.ph div{border:1px solid var(--line);border-left:5px solid var(--c);border-radius:8px;padding:10px 12px;font-size:14px}
a.btn{text-decoration:none;display:inline-block}
@media print{.np{display:none!important}}`;document.head.appendChild(st);}

window.openPlan=function(sub){
  css();document.title="MCAT Study Plan";
  const S=getS();
  if(!S||sub==="settings")return setup(S||defaults(),!!S);
  const P=build(S);if(P.err)return setup(S,true,P.err);
  const t=todayIso();
  if(sub&&/^\d{4}-\d{2}-\d{2}$/.test(sub))sel=sub;
  if(!sel||!P.byKey[sel])sel=P.byKey[t]?t:P.days[0].key;
  const sd=parse(sel);if(!vm||sub)vm=[sd.getFullYear(),sd.getMonth()];
  render(S,P,t);
};
function setup(S,existing,err){
  app.innerHTML=`<nav class="np"><a class="back" href="#">← All chapters</a></nav>
  <header><div class="label">MCAT retake · goal 525</div><h1>${existing?"Edit your plan":"Build your study plan"}</h1>
  <p class="sub">Phase 1: chapters of one subject a day → Anki those chapters → this site's chapter exams. Phase 2: UWorld + Blueprint full-lengths. Phase 3: AAMC banks + AAMC full-lengths. Every day: Jack Westin CARS morning and night, the amino acid drill before bed, and one rotating memorization drill (IR values, orgo reagents, equation sheets, pathways, acids and values). Saved in this browser.</p></header>
  ${err?`<div class="card" style="border-color:var(--learn);color:var(--learn)">${esc(err)}</div>`:""}
  <section class="card"><form id="pf" class="pf">
   <label>Study start date<input type="date" name="start" value="${S.start}"></label>
   <label>Last study day<input type="date" name="end" value="${S.end}"></label>
   <label>MCAT date<input type="date" name="mcat" value="${S.mcat}"></label>
   <label>Day starts at<input type="time" name="dayStart" value="${S.dayStart}"></label>
   <label>Night CARS at<input type="time" name="night" value="${S.night}"></label>
   <label>Chapters per day (Phase 1)<select name="cpd">${[2,3,4,6].map(n=>`<option ${Number(S.cpd)===n?"selected":""}>${n}</option>`).join("")}</select></label>
   <label>Phase 1 order<select name="order"><option value="block" ${S.order!=="rotate"?"selected":""}>Finish one subject, then the next</option><option value="rotate" ${S.order==="rotate"?"selected":""}>Switch subject every day</option></select></label>
   <label>Weekly rest day<select name="rest"><option value="-1" ${String(S.rest)==="-1"?"selected":""}>No weekly rest day</option>${WD.map((w,i)=>`<option value="${i}" ${String(S.rest)===String(i)?"selected":""}>${w}</option>`).join("")}</select></label>
   <label>Full-length day<select name="flDay">${WD.map((w,i)=>`<option value="${i}" ${String(S.flDay)===String(i)?"selected":""}>${w}</option>`).join("")}</select></label>
   <label>Blueprint full-lengths<select name="bp">${[2,3,4,5].map(n=>`<option ${Number(S.bp)===n?"selected":""}>${n}</option>`).join("")}</select></label>
   <label>UWorld questions / day<select name="uw">${[30,60,90].map(n=>`<option ${Number(S.uw)===n?"selected":""}>${n}</option>`).join("")}</select></label>
   <label class="ck"><input type="checkbox" name="sample" ${S.sample?"checked":""}> Include the AAMC Unscored Sample Test (7 AAMC exams)</label>
  </form><div class="row" style="margin-top:14px"><button class="btn primary" id="psave">${existing?"Save":"Build my plan"}</button>${existing?`<a class="btn ghost" href="#plan">Cancel</a>`:""}</div>
  <p class="src" style="margin-top:10px">Phase 1 order: Biology → Biochem → Gen Chem → Orgo → Physics → Psych/Soc (72 chapters; the CARS book isn't included). The days after your last study day become light taper days, and the day before the MCAT is off. Saving keeps your checked boxes and off days.</p></section>`;
  document.getElementById("psave").onclick=()=>{
    const f=document.getElementById("pf"),o={};new FormData(f).forEach((v,k)=>o[k]=v);o.sample=f.elements.sample.checked;
    o.cpd=Number(o.cpd);o.bp=Number(o.bp);o.uw=Number(o.uw);
    const n=Object.assign(defaults(),S,o);const P=build(n);if(P.err)return setup(n,existing,P.err);
    putS(n);sel=null;vm=null;if(location.hash==="#plan")openPlan();else location.hash="plan";
  };
}
function prog(x,done){const n=(x.items||[]).filter(r=>!r.brk&&!r.info).length;return [Math.min((done[x.id]||[]).length,n),n];}
const typeColor=x=>(x.type==="fl"?PH.fl:x.type==="rv"?PH.rv:(x.type==="rest"||x.type==="off")?PH.rest:PH[x.ph]||PH.p3);
function render(S,P,t){
  const done=getDone(),D=P.days;
  const [y,mo]=vm,first=new Date(y,mo,1),dim=new Date(y,mo+1,0).getDate();
  const cells=[];for(let i=0;i<first.getDay();i++)cells.push(null);for(let i=1;i<=dim;i++)cells.push(new Date(y,mo,i));
  const short=x=>x.type==="rest"?"Rest":x.type==="off"?"Off (pushed)":x.type==="fl"?x.fl.replace("Blueprint Full-Length","BP FL").replace("AAMC Practice Exam","AAMC PE").replace("AAMC Unscored Sample Test","AAMC Sample"):x.type==="rv"?"Review":x.ph==="p1"?x.title.replace("Phase 1 · ",""):x.ph==="p2"?"UWorld":x.type==="taper"?"Taper":x.type==="eve"?"No studying":"AAMC banks";
  const ranges=["p1","p2","p3"].map(p=>{const ds=D.filter(x=>x.ph===p);return ds.length?[p,ds[0].date,ds[ds.length-1].date,ds.filter(x=>x.type==="q"||x.ph==="p1"||x.type==="extra").length,ds.filter(x=>x.type==="fl").length]:null;}).filter(Boolean);
  const canPrev=first>new Date(P.start.getFullYear(),P.start.getMonth(),1),canNext=first<new Date(P.mcat.getFullYear(),P.mcat.getMonth(),1);
  const td=D.reduce((a,x)=>a+prog(x,done)[0],0),tt=D.reduce((a,x)=>a+prog(x,done)[1],0);
  app.innerHTML=`<nav class="np row between"><a class="back" href="#">← All chapters</a><span class="row"><a class="btn ghost" href="#drills">Rapid Drills</a><a class="btn ghost" href="#plan/settings">Edit dates</a><button class="btn ghost" id="pics">Add to calendar</button><button class="btn ghost" id="pprint">Print</button></span></nav>
  <header><div class="label">MCAT retake · goal 525 · ${Math.max(0,Math.round((P.mcat-parse(t))/864e5))} days to test day</div><h1>${nice(P.start)} → MCAT ${nice(P.mcat)}</h1>
  <p class="sub mono" id="ptot">${td} of ${tt} tasks done (${tt?Math.round(td/tt*100):0}%)</p></header>
  ${P.warn.length?`<div class="card" style="border-color:var(--learn)">${P.warn.map(w=>`<p class="sub" style="color:var(--learn);margin:2px 0">${esc(w)}</p>`).join("")}</div>`:""}
  <section class="card" id="pday" style="display:flex;flex-direction:column;gap:12px"></section>
  <section class="card" style="display:flex;flex-direction:column;gap:10px">
   <div class="row between"><button class="btn ghost np" id="pprev" ${canPrev?"":"disabled"}>←</button><h2>${MON[mo]} ${y}</h2><button class="btn ghost np" id="pnext" ${canNext?"":"disabled"}>→</button></div>
   <div class="cal">${"SMTWTFS".split("").map(w=>`<div class="dow">${w}</div>`).join("")}${cells.map(c=>{if(!c)return `<div class="cd e"></div>`;const k=iso(c);
     if(k===S.mcat)return `<button class="cd ${k===t?"today":""}" style="--c:#111" data-k="${k}"><b>${c.getDate()}</b><span class="tt"><strong>MCAT</strong></span></button>`;
     const x=P.byKey[k];if(!x)return `<div class="cd n"><b>${c.getDate()}</b></div>`;const [a,b]=prog(x,done);
     return `<button class="cd ${k===t?"today":""} ${k===sel?"sel":""} ${b&&a===b?"full":""}" style="--c:${typeColor(x).color}" data-k="${k}"><b>${c.getDate()}</b>${b&&a?`<span class="pr">${a===b?"✓":a+"/"+b}</span>`:""}<span class="tt">${esc(short(x))}</span></button>`;}).join("")}</div>
   <div class="lg">${["p1","p2","p3","fl","rv","rest","taper"].map(k=>`<span><i style="background:${PH[k].color}"></i>${PH[k].label}</span>`).join("")}</div>
  </section>
  <section class="card" style="display:flex;flex-direction:column;gap:10px"><h2>Your phases</h2><div class="ph">${ranges.map(([p,a,b,n,f])=>`<div style="--c:${PH[p].color}"><b>${PH[p].label}</b><br>${nice(a)} → ${nice(b)}<br><span class="src">${p==="p1"?`${n} days · ${S.cpd} chapters a day`:`${n} question days · ${f} full-lengths`}</span></div>`).join("")}
   ${Math.round((P.mcat-P.end)/864e5)>=3?`<div style="--c:#0e8a8a"><b>Taper</b><br>${nice(addDays(P.end,1))} → ${nice(addDays(P.mcat,-2))}<br><span class="src">Light review; ${nice(addDays(P.mcat,-1))} is off</span></div>`:`<div style="--c:#0e8a8a"><b>Day before the MCAT</b><br>${nice(addDays(P.mcat,-1))}<br><span class="src">No studying</span></div>`}</div>
   <p class="src">Full-lengths: ${D.filter(x=>x.type==="fl").map(x=>`<a href="#plan/${x.key}" style="color:var(--accent)">${esc(x.fl)}</a> (${nice(x.date)})`).join(" · ")||"none"}</p>
   <p class="src">Memorization rotates daily: IR values → Orgo reagents → Equation sheet → Pathways → Acids &amp; values. The amino acid drill is every night before bed.</p></section>`;
  showDay(S,P,t);
  app.querySelectorAll(".cd[data-k]").forEach(b=>b.onclick=()=>{if(b.dataset.k===S.mcat){showTest(S);return;}sel=b.dataset.k;app.querySelectorAll(".cd.sel").forEach(e=>e.classList.remove("sel"));b.classList.add("sel");showDay(S,P,t);document.getElementById("pday").scrollIntoView({behavior:"smooth"});});
  const mv=d=>{let [yy,mm]=vm;mm+=d;if(mm<0){mm=11;yy--;}if(mm>11){mm=0;yy++;}vm=[yy,mm];render(S,P,t);};
  document.getElementById("pprev").onclick=()=>mv(-1);document.getElementById("pnext").onclick=()=>mv(1);
  document.getElementById("pprint").onclick=()=>window.print();document.getElementById("pics").onclick=()=>ics(S,P);
}
function showTest(S){const el=document.getElementById("pday");let m=8*60-30;const rows=[["Arrive for check-in (30 min early)",30],["Chem/Phys (59 Q)",95],["Break",10],["CARS (53 Q)",90],["Mid-exam break",30],["Bio/Biochem (59 Q)",95],["Break",10],["Psych/Soc (59 Q)",95]];
  el.innerHTML=`<div><span class="bdg" style="--c:#111">MCAT</span><h2 style="margin-top:6px">${nice(parse(S.mcat))}</h2><p class="sub">Assumes an 8:00am start; use the time on your AAMC confirmation.</p></div><div class="cl">${rows.map(([a,b])=>{const s=m;m+=b;return `<div class="ci"><span class="tm">${hm(s)}</span><span></span><span class="tx">${esc(a)}</span></div>`;}).join("")}</div>`;
  el.scrollIntoView({behavior:"smooth"});}
function showDay(S,P,t){
  const el=document.getElementById("pday"),x=P.byKey[sel];if(!x){el.innerHTML="";return;}
  const dd=new Set(getDone()[x.id]||[]);
  const ix=P.days.indexOf(x),prev=P.days[ix-1],next=P.days[ix+1];
  const c=typeColor(x),canPush=["study","q","fl","rv","extra"].includes(x.type);
  let n=0,i=-1;
  el.innerHTML=`<div class="row between np"><button class="btn ghost" id="dprev" ${prev?"":"disabled"}>← ${prev?nice(prev.date):""}</button>${sel!==t&&P.byKey[t]?`<button class="btn ghost" id="dtoday">Today</button>`:""}<button class="btn ghost" id="dnext" ${next?"":"disabled"}>${next?nice(next.date):""} →</button></div>
  <div><span class="bdg" style="--c:${c.color}">${c.label}</span> ${sel===t?`<span class="bdg" style="--c:var(--ink)">Today</span>`:""}<h2 style="margin-top:6px">${nice(x.date)}</h2><p class="sub">${esc(x.title||"")}</p></div>
  <div class="cl">${(x.items||[]).map(r=>{
    const tm=r.s!=null&&r.min?`${hm(r.s)}–${hm(r.e)}`:"";
    if(r.brk||r.info)return `<div class="ci br"><span class="tm">${tm}</span><span></span><span class="tx">${esc(r.t)}</span></div>`;
    i++;n++;const on=dd.has(i);
    return `<label class="ci ${on?"dn":""}"><span class="tm">${tm}</span><input type="checkbox" data-i="${i}" ${on?"checked":""}><span class="tx"><span class="num">${n}.</span>${esc(r.t)}${r.link&&r.link!=="#"?` · <a href="${r.link}">open</a>`:""}</span></label>`;}).join("")}</div>
  ${x.tip?`<p class="src">${esc(x.tip)}</p>`:""}
  <div class="row np">${canPush?`<button class="btn" id="dpush">Take this day off → push everything back a day</button>`:""}${x.type==="off"?`<button class="btn" id="dunpush">Undo: I'll study this day after all</button>`:""}</div>`;
  el.querySelectorAll("input[data-i]").forEach(cb=>cb.onchange=()=>{const all=getDone(),s=new Set(all[x.id]||[]),k=Number(cb.dataset.i);cb.checked?s.add(k):s.delete(k);all[x.id]=[...s];putDone(all);cb.closest(".ci").classList.toggle("dn",cb.checked);refresh(P,x,all);});
  const go=k=>{sel=k;const d=parse(k);if(d.getMonth()!==vm[1]||d.getFullYear()!==vm[0]){vm=[d.getFullYear(),d.getMonth()];render(S,P,t);}else{app.querySelectorAll(".cd.sel").forEach(e=>e.classList.remove("sel"));const b=app.querySelector(`.cd[data-k="${k}"]`);if(b)b.classList.add("sel");showDay(S,P,t);}};
  if(prev)document.getElementById("dprev").onclick=()=>go(prev.key);if(next)document.getElementById("dnext").onclick=()=>go(next.key);
  const tb=document.getElementById("dtoday");if(tb)tb.onclick=()=>go(t);
  const pu=document.getElementById("dpush");if(pu)pu.onclick=()=>confirmBox(`<h3>Take ${nice(x.date)} off?</h3><p class="sub">“${esc(x.title)}” moves to your next study day, and everything after it shifts back one day. Checked boxes stay with their tasks.</p>`,"Push back",()=>{S.off=[...new Set([...(S.off||[]),x.key])];putS(S);openPlan(x.key);});
  const un=document.getElementById("dunpush");if(un)un.onclick=()=>{S.off=(S.off||[]).filter(k=>k!==x.key);putS(S);openPlan(x.key);};
}
function refresh(P,x,all){
  const b=app.querySelector(`.cd[data-k="${x.key}"]`);if(b){const [a,n]=prog(x,all);let pr=b.querySelector(".pr");if(!pr){pr=document.createElement("span");pr.className="pr";b.insertBefore(pr,b.children[1]);}pr.textContent=a?(a===n?"✓":a+"/"+n):"";b.classList.toggle("full",!!n&&a===n);}
  const h=document.getElementById("ptot");if(h){const td=P.days.reduce((s,y)=>s+prog(y,all)[0],0),tt=P.days.reduce((s,y)=>s+prog(y,all)[1],0);h.textContent=`${td} of ${tt} tasks done (${tt?Math.round(td/tt*100):0}%)`;}
}
/* a finished drill checks itself off on today's list */
window.__planMarkDrill=function(deck){const S=getS();if(!S)return;const P=build(S);if(P.err)return;const x=P.byKey[todayIso()];if(!x||!x.items)return;
  let i=-1;const all=getDone(),s=new Set(all[x.id]||[]);x.items.forEach(r=>{if(r.brk||r.info)return;i++;if(r.drill===deck)s.add(i);});all[x.id]=[...s];putDone(all);};
function ics(S,P){
  const p2=n=>String(n).padStart(2,"0"),dt=(d,m)=>`${d.getFullYear()}${p2(d.getMonth()+1)}${p2(d.getDate())}T${p2(Math.floor(m/60)%24)}${p2(m%60)}00`;
  const e=s=>String(s).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n");
  const L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//MCAT//Plan//EN"],st=dt(new Date(),0);
  P.days.forEach(x=>{const its=(x.items||[]).filter(r=>!r.brk&&!r.info);const desc=its.map((r,k)=>`${k+1}. ${r.t}`).join("\n");const tm=(x.items||[]).filter(r=>r.min&&r.s!=null);
    L.push("BEGIN:VEVENT",`UID:mcat2-${x.key}@plan`,`DTSTAMP:${st}`);
    if(tm.length)L.push(`DTSTART:${dt(x.date,tm[0].s)}`,`DTEND:${dt(x.date,tm[tm.length-1].e)}`);else L.push(`DTSTART;VALUE=DATE:${x.key.replace(/-/g,"")}`,`DTEND;VALUE=DATE:${iso(addDays(x.date,1)).replace(/-/g,"")}`);
    L.push(`SUMMARY:${e("MCAT · "+(x.title||""))}`,`DESCRIPTION:${e(desc)}`,"END:VEVENT");});
  L.push("BEGIN:VEVENT","UID:mcat2-test@plan",`DTSTAMP:${st}`,`DTSTART;VALUE=DATE:${S.mcat.replace(/-/g,"")}`,`DTEND;VALUE=DATE:${iso(addDays(parse(S.mcat),1)).replace(/-/g,"")}`,"SUMMARY:MCAT","END:VEVENT","END:VCALENDAR");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([L.join("\r\n")],{type:"text/calendar"}));a.download="mcat-plan.ics";document.body.appendChild(a);a.click();a.remove();
}
window.__planBuild=build;
})();
