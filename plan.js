/* ---------- Study Plan: calendar + hour-by-hour daily checklist ----------
   Built from: SDN 3-Month MCAT Study Schedule (2026–27 cycle), r/Mcat 520+ scorer guides,
   and AAMC MCAT Official Prep product list and test-day timing. Everything is stored in this browser. */
(function(){
const PKEY="mcat-plan-settings", DKEY="mcat-plan-done";
const DAYMS=86400000;
const WD=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const MON=["January","February","March","April","May","June","July","August","September","October","November","December"];
const SUBJ_ORDER=["biology","general-chemistry","biochemistry","physics","organic-chemistry","psych-soc"];
const KAPLAN={"biology":"Kaplan Biology","general-chemistry":"Kaplan General Chemistry","organic-chemistry":"Kaplan Organic Chemistry","biochemistry":"Kaplan Biochemistry","physics":"Kaplan Physics & Math","psych-soc":"Kaplan Behavioral Sciences"};
const UW={"biology":"Bio/Biochem","biochemistry":"Bio/Biochem","general-chemistry":"Chem/Phys","organic-chemistry":"Chem/Phys","physics":"Chem/Phys","psych-soc":"Psych/Soc"};
const TYPES={
  diag:{label:"Diagnostic",color:"#7c4dff"},
  content:{label:"Content review",color:"var(--accent)"},
  practice:{label:"Practice",color:"var(--master)"},
  fl:{label:"Full-length exam",color:"var(--learn)"},
  review:{label:"Exam review",color:"var(--review)"},
  rest:{label:"Rest",color:"var(--new)"},
  taper:{label:"Taper",color:"#0e8a8a"},
  check:{label:"Checkpoint",color:"var(--review)"},
  test:{label:"MCAT test day",color:"#111"}
};

/* ---------- dates ---------- */
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const parse=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d);};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
const nice=d=>`${WD[d.getDay()].slice(0,3)}, ${MON[d.getMonth()].slice(0,3)} ${d.getDate()}`;
const hm=m=>{const h=Math.floor(m/60)%24,mm=m%60,ap=h>=12?"PM":"AM",h12=((h+11)%12)+1;return `${h12}:${String(mm).padStart(2,"0")} ${ap}`;};
const toMin=s=>{const [h,m]=s.split(":").map(Number);return h*60+(m||0);};

function defaults(){
  const t=new Date();t.setHours(0,0,0,0);
  return {start:iso(t),test:iso(addDays(t,101)),dayStart:"08:00",hWeek:7,hWknd:7,rest:0,flDay:6,uworld:true,aamc:true,anki:true,target:"520-525"};
}
function loadSettings(){try{const s=JSON.parse(localStorage.getItem(PKEY));if(s&&s.start&&s.test)return Object.assign(defaults(),s);}catch(e){}return null;}
function saveSettings(s){try{localStorage.setItem(PKEY,JSON.stringify(s));}catch(e){}}
function loadDone(){try{return JSON.parse(localStorage.getItem(DKEY))||{};}catch(e){return {};}}
function saveDone(d){try{localStorage.setItem(DKEY,JSON.stringify(d));}catch(e){}}

/* ---------- chapter queue for content days (interleaved like SDN's daily subject rotation) ---------- */
function chapterQueue(){
  const bySid={};SUBJECTS.forEach(s=>bySid[s.id]=s);
  const q=[];
  for(let i=0;i<12;i++)for(const sid of SUBJ_ORDER){const s=bySid[sid];q.push({sid,name:s.name,i,id:chapId(s,i),title:s.chapters[i]});}
  return q;
}

/* ---------- AAMC practice-phase material, cut into ~25-question chunks ---------- */
function aamcChunks(){
  const out=[];
  const add=(name,sect,total,size)=>{for(let a=1;a<=total;a+=size){out.push(`${name}${sect?" — "+sect:""}, Q${a}–${Math.min(a+size-1,total)}`);}};
  ["Bio/Biochem","Chem/Phys","Psych/Soc"].forEach(s=>add("AAMC Section Bank Vol 1",s,100,25));
  add("AAMC Biology Question Pack Vol 1","",120,30);
  add("AAMC Chemistry Question Pack","",120,30);
  ["Bio/Biochem","Chem/Phys","Psych/Soc"].forEach(s=>add("AAMC Section Bank Vol 2",s,100,25));
  add("AAMC Physics Question Pack","",120,30);
  add("AAMC Biology Question Pack Vol 2","",120,30);
  add("AAMC Independent Question Bank","",150,30);
  // interleave so one subject isn't stuck for days
  const groups={};out.forEach(x=>{const k=x.split(",")[0];(groups[k]=groups[k]||[]).push(x);});
  const keys=Object.keys(groups),res=[];let more=true,r=0;
  while(more){more=false;for(const k of keys){if(groups[k][r]){res.push(groups[k][r]);more=true;}}r++;}
  return res;
}
const FL_AAMC=["AAMC Practice Exam 1 (scored, free)","AAMC Practice Exam 2","AAMC Practice Exam 3","AAMC Practice Exam 4","AAMC Practice Exam 5","AAMC Practice Exam 6"];

/* ---------- build the whole calendar ---------- */
function buildPlan(S){
  const start=parse(S.start),test=parse(S.test);
  const total=Math.round((test-start)/DAYMS);
  const days=[];
  if(total<1)return {days,total,err:"Your test date must be after your start date."};
  for(let k=0;k<total;k++){const d=addDays(start,k);days.push({date:d,key:iso(d),type:null,title:"",items:[]});}
  const n=days.length;
  // fixed days: final 3 days taper, day before = rest/logistics
  const taperN=n>=21?3:(n>=8?2:1);
  for(let k=n-taperN;k<n;k++)days[k].type="taper";
  days[n-1].type="eve";
  // weekly rest day
  days.forEach(x=>{if(!x.type&&x.date.getDay()===Number(S.rest))x.type="rest";});
  // diagnostic on day 1 and its review on day 2 (if not rest)
  let firstFree=days.findIndex(x=>!x.type);
  if(firstFree>=0&&n>=14){days[firstFree].type="diag";const nx=days.findIndex((x,k)=>k>firstFree&&!x.type);if(nx>=0){days[nx].type="review";days[nx].reviewOf="the AAMC Unscored Sample Test";}}
  // split remaining study days into content (~46%) and practice (~54%)  (SDN: days 1–46 vs 47–96)
  const freeIdx=days.map((x,k)=>x.type?null:k).filter(k=>k!==null);
  const lastFree=freeIdx[freeIdx.length-1];
  let contentShare=n>=70?0.46:(n>=42?0.4:0.3);
  const splitAt=freeIdx[Math.max(0,Math.round(freeIdx.length*contentShare)-1)];
  // ---- full-length exams in the practice phase on the chosen weekday ----
  const flCand=[];
  for(let k=splitAt+1;k<n;k++){if(!days[k].type&&days[k].date.getDay()===Number(S.flDay)&&k<=n-1-taperN-3)flCand.push(k);} // last FL ≥ ~1 week out
  let flIdx=flCand.slice(-6);
  if(flIdx.length<6){ // not enough weeks: add mid-week FLs (every ~4 days) working backward from the earliest
    const extra=[];let k=(flIdx[0]||n-taperN-5)-4;
    while(flIdx.length+extra.length<6&&k>splitAt){if(!days[k].type&&!flIdx.includes(k)&&!days[k+1]?.type)extra.push(k);k-=4;}
    flIdx=[...extra.reverse(),...flIdx].sort((a,b)=>a-b);
  }
  // spare weekly slots → at most 2–3 third-party FLs, spread out (SDN total ≈ 8 exams)
  const spare=flCand.filter(k=>!flIdx.includes(k)),want=Math.min(spare.length,n>=150?3:2);
  const thirdParty=[];for(let j=0;j<want;j++)thirdParty.push(spare[Math.floor((j+0.5)*spare.length/want)]);
  const aamcList=S.aamc?FL_AAMC:FL_AAMC.slice(0,1);
  flIdx.forEach((k,j)=>{
    const name=aamcList[j]||`Third-party full-length (Blueprint / UWorld) #${j-aamcList.length+1}`;
    days[k].type="fl";days[k].fl=name;
    const r=days.findIndex((x,m)=>m>k&&(!x.type));if(r>=0&&r<n-taperN){days[r].type="review";days[r].reviewOf=name;}
  });
  thirdParty.forEach(k=>{if(!days[k].type){days[k].type="fl";days[k].fl="Third-party full-length (Blueprint / UWorld)";const r=days.findIndex((x,m)=>m>k&&!x.type);if(r>=0&&r<n-taperN){days[r].type="review";days[r].reviewOf=days[k].fl;}}});
  // one third-party FL midway through content (SDN day 22)
  const midC=freeIdx.filter(k=>k<=splitAt&&!days[k].type);
  if(midC.length>20){
    const target=midC[Math.floor(midC.length*0.5)];
    let k=midC.find(m=>m>=target&&days[m].date.getDay()===Number(S.flDay))??target;
    days[k].type="fl";days[k].fl="Third-party full-length (Blueprint free FL or Kaplan) — progress check";
    const r=days.findIndex((x,m)=>m>k&&!x.type);if(r>=0){days[r].type="review";days[r].reviewOf=days[k].fl;}
  }
  // checkpoint: ~12 days before test (SDN day 83 decision)
  const cp=days.findIndex((x,k)=>k>=n-14&&x.type==="review");
  if(cp>=0)days[cp].checkpoint=true;
  // remaining → content or practice
  days.forEach((x,k)=>{if(!x.type)x.type=k<=splitAt?"content":"practice";});
  // ---- fill content days with chapters ----
  const cDays=days.filter(x=>x.type==="content");
  const Q=chapterQueue();
  const per=cDays.length?Math.max(1,Math.ceil(Q.length/cDays.length)):0;
  let qi=0;
  cDays.forEach(x=>{x.chaps=Q.slice(qi,qi+per);qi+=per;});
  if(qi<Q.length&&cDays.length){cDays[cDays.length-1].chaps.push(...Q.slice(qi));} // never drop chapters
  cDays.forEach(x=>{if(!x.chaps.length)x.weak=true;});
  // ---- fill practice days with AAMC chunks ----
  const pDays=days.filter(x=>x.type==="practice");
  const A=S.aamc?aamcChunks():[];
  const perP=pDays.length?Math.max(1,Math.ceil(A.length/pDays.length)):0;
  let ai=0;pDays.forEach(x=>{x.aamc=A.slice(ai,ai+perP);ai+=perP;});
  // CARS: 2 passages/day until ~80% of the way, then 3 (SDN)
  days.forEach((x,k)=>{x.cars=k<n*0.77?2:3;x.carsSrc=k<=splitAt?"Jack Westin daily passages (free) or Kaplan CARS":"AAMC CARS Question Bank (no repeats)";});
  days.forEach((x,k)=>{x.idx=k;x.hours=x.date.getDay()===0||x.date.getDay()===6?Number(S.hWknd):Number(S.hWeek);fillDay(x,S,n);});
  return {days,total:n,test,start,splitAt,per};
}

/* ---------- daily timeline ---------- */
function block(t,min,o={}){return Object.assign({t,min},o);}
function fillDay(x,S,n){
  const H=Math.max(1,x.hours)*60,ds=toMin(S.dayStart);
  const anki=S.anki?"Anki: all due reviews (AnKing or MileDown deck), then new cards for today's topics":"Flashcards / review notes: yesterday's material";
  let items=[];
  if(x.type==="fl"){
    x.title=x.fl;
    const t=[["Wake up, breakfast, no studying — treat it like test day",60,"prep"],
      ["Chem/Phys section — 59 Q, timed, no pausing",95],["Break (optional) — snack, stand up",10,"break"],
      ["CARS section — 53 Q, timed",90],["Mid-exam break (30 min) — eat the lunch you'll eat on test day",30,"break"],
      ["Bio/Biochem section — 59 Q, timed",95],["Break (optional)",10,"break"],
      ["Psych/Soc section — 59 Q, timed",95],
      ["Log your section scores on this page; NO review tonight — rest",15]];
    let m=ds-60;x.timeline=t.map(([a,b,c])=>{const r={t:a,s:m,e:m+b,brk:c==="break"};m+=b;return r;});
    x.tip="Same start time, same breaks, same food as the real day. No phone, no pausing. A score from a paused test isn't a real score.";
    return;
  }
  if(x.type==="rest"){x.title="Rest day";x.timeline=[{t:"Full day off: sleep in, exercise, see people. Rest is part of the plan (SDN keeps one per week).",s:null}];return;}
  if(x.type==="eve"){x.title="Day before the test — no studying";x.timeline=[
    {t:"Confirm test center address, travel time, parking, and check-in time (arrive 30 min early)",s:null},
    {t:"Pack: government photo ID that exactly matches your AAMC name, snacks, water, layers, lunch",s:null},
    {t:"Light walk or exercise; no new material",s:null},{t:"Lay out clothes, set two alarms, go to bed at your normal test-week time",s:null}];return;}
  if(x.type==="taper"){
    x.title="Taper — light review only";
    items=[block(anki,60),block("Re-read your Missed Question Log: top 20 recurring errors",60),block("Skim this site's equation sheets & Psych/Soc terms sheet (no new content)",45),block("2 CARS passages to stay warm, untimed",30)];
    x.tip="No full-lengths, no new topics. Keep your sleep schedule on test-day time.";
    const cap=Math.min(H,180);return layout(x,scale(items,cap),ds);
  }
  if(x.type==="diag"){
    x.title="Diagnostic: AAMC Unscored Sample Test (free)";
    x.timeline=[{t:"AAMC Unscored Sample Test, full length, timed (use the test-day order and breaks)",s:ds,e:ds+415},{t:"Write down each section's % correct; don't study tonight",s:ds+415,e:ds+430}];
    x.tip="This is your baseline. A low number here is normal and says nothing about your final score.";return;
  }
  if(x.type==="review"){
    x.title=(x.checkpoint?"Checkpoint + ":"")+`Review ${x.reviewOf}`;
    items=[block(`Review Chem/Phys + CARS: every missed AND guessed question. Log each in your Missed Question Log (topic · why you missed it · the fix)`,0.42),
      block(`Review Bio/Biochem + Psych/Soc the same way`,0.42),
      block("Turn content gaps into Anki cards; for reasoning errors write the faulty assumption",0.16)];
    if(x.checkpoint)items.push(block("Checkpoint: average your last 3 AAMC exams. If you're more than ~3 points under your goal, look at the AAMC reschedule deadlines now (SDN advice)",20,{fixed:true}));
    x.tip="SDN: no extra question or flashcard quota on review days. Expect to spend as long reviewing as you spent taking it.";
    return layout(x,scaleFrac(items,H),ds);
  }
  if(x.type==="content"){
    const ch=x.chaps||[];
    x.title=x.weak?"Weak-topic review":`Content: ${ch.map(c=>`${shortS(c.sid)} ${c.i+1}`).join(", ")}`;
    items.push(block(anki,0.16));
    items.push(block(`CARS: ${x.cars} timed passages + review (${x.carsSrc})`,0.13));
    if(x.weak){items.push(block("Re-take this site's chapter exams you scored lowest on; focus on Learning questions",0.4,{links:[]}));}
    ch.forEach(c=>items.push(block(`Read ${KAPLAN[c.sid]} Ch ${c.i+1}: ${c.title} (+ Khan Academy videos on anything unclear)`,0.38/ch.length)));
    ch.forEach(c=>items.push(block(`Chapter exam on this site: ${c.name} Ch ${c.i+1} — then read every walkthrough you missed`,0.15/ch.length,{link:"#"+c.id})));
    if(S.uworld&&ch.length)items.push(block(`UWorld: timed block of ${UW[ch[0].sid]} questions on today's topics + review`,0.18));
    x.tip="Interleave subjects (SDN rotates subjects daily). Finish the chapter exam before bed so tomorrow's Anki has today's cards.";
    return layout(x,scaleFrac(items,H),ds);
  }
  if(x.type==="practice"){
    x.title="Practice: "+((x.aamc&&x.aamc[0])?x.aamc[0].split(",")[0].replace("AAMC ",""):"timed blocks");
    items.push(block(anki,0.14));
    items.push(block(`CARS: ${x.cars} timed passages + review (${x.carsSrc})`,0.17));
    (x.aamc||[]).forEach(a=>items.push(block(`${a}: timed, then review every answer choice`,0.3/(x.aamc.length||1))));
    if(S.uworld)items.push(block("UWorld: timed mixed block from your weakest section + review",0.22));
    items.push(block("Missed Question Log: re-do Learning questions on this site for your weakest chapters",0.17));
    x.tip="Review > volume. For every missed or guessed question: why the right answer is right AND why yours was wrong.";
    return layout(x,scaleFrac(items,H),ds);
  }
}
const shortS=sid=>({"biology":"Bio","general-chemistry":"GC","organic-chemistry":"OC","biochemistry":"BC","physics":"Phys","psych-soc":"P/S"})[sid];
function scale(items,cap){const tot=items.reduce((a,b)=>a+b.min,0);const f=Math.min(1,cap/tot);return items.map(b=>Object.assign({},b,{min:Math.max(15,Math.round(b.min*f/5)*5)}));}
function scaleFrac(items,H){
  const fixed=items.filter(b=>b.fixed).reduce((a,b)=>a+b.min,0);
  const fr=items.filter(b=>!b.fixed).reduce((a,b)=>a+b.min,0)||1;
  const work=H-fixed;
  return items.map(b=>Object.assign({},b,{min:b.fixed?b.min:Math.max(15,Math.round(b.min/fr*work/5)*5)}));
}
function layout(x,items,ds){
  const tl=[];let m=ds,worked=0,lunch=false,since=0;
  const brk=()=>{tl.push({t:"Break — stand up, water, no phone",s:m,e:m+10,brk:true});m+=10;since=0;};
  items.forEach((b,j)=>{
    let left=b.min,part=0;
    while(left>0){
      if(!lunch&&worked>=200){tl.push({t:"Lunch — away from your desk",s:m,e:m+60,brk:true});m+=60;lunch=true;since=0;}
      else if(since>=60&&since+Math.min(left,90)>100)brk();
      const chunk=Math.min(left,90);
      tl.push({t:b.t+(part?" (continued)":""),s:m,e:m+chunk,link:b.link});
      m+=chunk;worked+=chunk;left-=chunk;since+=chunk;part++;
    }
  });
  x.timeline=tl;
}
/* ---------- rendering ---------- */
let viewMonth=null,openKey=null;
function css(){
  if(document.getElementById("plan-css"))return;
  const st=document.createElement("style");st.id="plan-css";st.textContent=`
  .pl-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}
  .pl-form label{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:600;color:var(--muted)}
  .pl-form input,.pl-form select{font:inherit;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:8px 10px}
  .pl-form .ck{flex-direction:row;align-items:center;gap:8px;font-weight:500;color:var(--ink)}
  .pl-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}
  .pl-stat{border:1px solid var(--line);border-radius:10px;padding:10px 12px}
  .pl-stat .n{font-family:var(--mono);font-size:24px;font-weight:600}
  .pl-stat .t{font-size:12px;color:var(--muted)}
  .pl-legend{display:flex;flex-wrap:wrap;gap:8px 14px;font-size:13px}
  .pl-legend span{display:inline-flex;gap:6px;align-items:center}
  .pl-sw{width:12px;height:12px;border-radius:3px;display:inline-block}
  .pl-cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}
  .pl-dow{font-size:11px;font-weight:600;color:var(--muted);text-align:center;padding:2px 0}
  .pl-day{min-height:78px;border:1px solid var(--line);border-radius:8px;padding:5px 6px;text-align:left;background:var(--surface);display:flex;flex-direction:column;gap:3px;font-size:11px;line-height:1.25;border-top:4px solid var(--c,var(--line));position:relative}
  .pl-day.empty{visibility:hidden}
  .pl-day.off{opacity:.35;border-top-color:var(--line)}
  .pl-day .dn{font-family:var(--mono);font-weight:600;font-size:12px}
  .pl-day .dt{color:var(--muted);overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}
  .pl-day.today{outline:2px solid var(--ink);outline-offset:1px}
  .pl-day.sel{background:var(--accent-soft)}
  .pl-day .pr{position:absolute;top:5px;right:6px;font-family:var(--mono);font-size:10px;color:var(--master)}
  @media (max-width:560px){.pl-day{min-height:54px;padding:3px}.pl-day .dt{display:none}}
  .pl-tl{display:flex;flex-direction:column}
  .pl-row{display:grid;grid-template-columns:130px 28px 1fr;gap:8px;align-items:start;padding:9px 0;border-top:1px solid var(--line)}
  .pl-row:first-child{border-top:0}
  .pl-row.brk{color:var(--muted);font-size:14px}
  .pl-row .tm{font-family:var(--mono);font-size:13px;color:var(--muted);padding-top:2px}
  .pl-row input{width:18px;height:18px;margin-top:3px;accent-color:var(--master)}
  .pl-row.done .tx{text-decoration:line-through;color:var(--muted)}
  .pl-row a{color:var(--accent)}
  @media (max-width:560px){.pl-row{grid-template-columns:86px 24px 1fr}}
  a.btn{text-decoration:none;display:inline-block}
  .pl-badge{display:inline-block;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:600;color:#fff;background:var(--c)}
  .pl-phase{display:flex;height:14px;border-radius:999px;overflow:hidden;border:1px solid var(--line)}
  .pl-phase div{height:100%}
  .pl-list{display:flex;flex-direction:column;gap:6px;margin:0;padding-left:20px}
  @media print{.pl-noprint{display:none!important}.pl-day{min-height:60px}}`;
  document.head.appendChild(st);
}

window.openPlan=function(sub){
  css();document.title="MCAT Study Plan";
  const S=loadSettings();
  if(!S||sub==="settings"){return renderSetup(S||defaults(),!!S);}
  const P=buildPlan(S);
  if(P.err){return renderSetup(S,true,P.err);}
  const today=iso(new Date());
  if(sub&&/^\d{4}-\d{2}-\d{2}$/.test(sub)){openKey=sub;const d=parse(sub);viewMonth=[d.getFullYear(),d.getMonth()];}
  if(!openKey||!P.days.find(d=>d.key===openKey))openKey=(P.days.find(d=>d.key===today)||P.days[0]).key;
  if(!viewMonth){const d=parse(openKey);viewMonth=[d.getFullYear(),d.getMonth()];}
  renderPlan(S,P,today);
};

function renderSetup(S,existing,err){
  app.innerHTML=`<nav class="pl-noprint"><a class="back" href="#">← All chapters</a></nav>
  <header><div class="label">MCAT study plan</div><h1>${existing?"Edit your plan":"Build your study plan"}</h1>
  <p class="sub">Enter your dates and how many hours you can study. You'll get a calendar and an hour-by-hour checklist for every day, built from the Student Doctor Network 2026–27 schedule, r/Mcat 520+ scorer plans and the AAMC's official materials. Everything saves in this browser only.</p></header>
  ${err?`<div class="card" style="border-color:var(--learn);color:var(--learn)">${esc(err)}</div>`:""}
  <section class="card"><form id="plf" class="pl-form">
    <label>Start date<input type="date" name="start" value="${S.start}" required></label>
    <label>MCAT test date<input type="date" name="test" value="${S.test}" required></label>
    <label>Start studying at<input type="time" name="dayStart" value="${S.dayStart}" step="900"></label>
    <label>Hours on weekdays<input type="number" name="hWeek" min="1" max="10" step="0.5" value="${S.hWeek}"></label>
    <label>Hours on weekends<input type="number" name="hWknd" min="1" max="10" step="0.5" value="${S.hWknd}"></label>
    <label>Weekly rest day<select name="rest">${WD.map((w,i)=>`<option value="${i}" ${Number(S.rest)===i?"selected":""}>${w}</option>`).join("")}</select></label>
    <label>Full-length exam day<select name="flDay">${WD.map((w,i)=>`<option value="${i}" ${Number(S.flDay)===i?"selected":""}>${w}</option>`).join("")}</select></label>
    <label>Goal score<select name="target">${["510-514","515-519","520-525","526+"].map(t=>`<option ${S.target===t?"selected":""}>${t}</option>`).join("")}</select></label>
    <label class="ck"><input type="checkbox" name="aamc" ${S.aamc?"checked":""}> I have (or will buy) the AAMC Official Prep bundle</label>
    <label class="ck"><input type="checkbox" name="uworld" ${S.uworld?"checked":""}> I have UWorld MCAT QBank</label>
    <label class="ck"><input type="checkbox" name="anki" ${S.anki?"checked":""}> I use an Anki deck (AnKing / MileDown)</label>
  </form>
  <div class="row" style="margin-top:14px"><button class="btn primary" id="plsave">${existing?"Save and rebuild plan":"Build my plan"}</button>${existing?`<a class="btn ghost" href="#plan">Cancel</a>`:""}</div>
  <p class="src" style="margin-top:10px">Full-time (6–8 h) is what SDN's 100-day plan assumes. With 2–4 h a day, give yourself 5–6 months instead of 3. Rebuilding keeps the boxes you've already checked.</p></section>`;
  document.getElementById("plsave").onclick=()=>{
    const f=document.getElementById("plf"),fd=new FormData(f),o={};
    for(const [k,v] of fd.entries())o[k]=v;
    ["aamc","uworld","anki"].forEach(k=>o[k]=!!f.elements[k].checked);
    o.hWeek=Number(o.hWeek)||6;o.hWknd=Number(o.hWknd)||6;
    if(!o.start||!o.test||parse(o.test)<=parse(o.start)){renderSetup(Object.assign(S,o),existing,"Pick a test date after your start date.");return;}
    saveSettings(Object.assign(defaults(),o));viewMonth=null;openKey=null;
    if(location.hash==="#plan")openPlan();else location.hash="plan";
  };
}

function renderPlan(S,P,today){
  const done=loadDone();
  const D=P.days, byKey={};D.forEach(d=>byKey[d.key]=d);
  const cnt=t=>D.filter(d=>d.type===t).length;
  const studyMin=D.reduce((a,d)=>a+(d.timeline||[]).filter(r=>r.s!=null&&!r.brk).reduce((b,r)=>b+(r.e-r.s),0),0);
  const fls=D.filter(d=>d.type==="fl");
  const prog=d=>{const items=(d.timeline||[]).filter(r=>!r.brk);const dd=done[d.key]||[];return [dd.length,items.length];};
  const [y,mo]=viewMonth;
  const first=new Date(y,mo,1),dim=new Date(y,mo+1,0).getDate();
  const cells=[];for(let i=0;i<first.getDay();i++)cells.push(null);for(let i=1;i<=dim;i++)cells.push(new Date(y,mo,i));
  const pStart=D[0].date,pEnd=P.test;
  const canPrev=new Date(y,mo,1)>new Date(pStart.getFullYear(),pStart.getMonth(),1),canNext=new Date(y,mo,1)<new Date(pEnd.getFullYear(),pEnd.getMonth(),1);
  const sel=byKey[openKey];
  const phaseBar=["diag","content","fl","review","practice","rest","taper"].map(t=>{const c=D.filter(d=>d.type===t||(t==="taper"&&d.type==="eve")).length;return c?`<div style="width:${c/D.length*100}%;background:${TYPES[t].color}" title="${TYPES[t].label}: ${c} days"></div>`:"";}).join("");
  app.innerHTML=`<nav class="pl-noprint row between"><a class="back" href="#">← All chapters</a><span class="row"><a class="btn ghost" href="#plan/settings">Edit plan</a><button class="btn ghost" id="plics">Add to my calendar (.ics)</button><button class="btn ghost" id="plprint">Print</button></span></nav>
  <header><div class="label">MCAT study plan · goal ${esc(S.target)}</div><h1>${P.total} days to ${nice(P.test)}</h1>
  <p class="sub">${nice(D[0].date)} → MCAT on ${nice(P.test)}. Click any day for its hour-by-hour checklist. Checks save in this browser.</p></header>
  <section class="card" style="display:flex;flex-direction:column;gap:12px">
    <div class="pl-stats">
      <div class="pl-stat"><div class="n">${Math.round(studyMin/60)}</div><div class="t">planned study hours (SDN/AMA: ~300+)</div></div>
      <div class="pl-stat"><div class="n">${cnt("content")}</div><div class="t">content days · ${P.per||0} chapter${P.per>1?"s":""}/day</div></div>
      <div class="pl-stat"><div class="n">${cnt("practice")}</div><div class="t">practice days</div></div>
      <div class="pl-stat"><div class="n">${fls.length+1}</div><div class="t">full-lengths incl. diagnostic</div></div>
      <div class="pl-stat"><div class="n">${cnt("rest")}</div><div class="t">rest days</div></div>
    </div>
    <div class="pl-phase" aria-label="Plan phases">${phaseBar}</div>
    <div class="pl-legend">${Object.entries(TYPES).filter(([k])=>k!=="check").map(([k,v])=>`<span><i class="pl-sw" style="background:${v.color}"></i>${v.label}</span>`).join("")}</div>
    ${P.per>=3?`<p class="src" style="color:var(--learn)">That's ${P.per} chapters a day in the content phase, which is too fast to learn new material. Skim subjects you already know well, put your time into weak ones, or move your test date later.</p>`:""}
    ${Math.round(studyMin/60)<250?`<p class="src" style="color:var(--learn)">That's under ~250 hours. Most 520+ plans use 300+ hours; add hours per day or move your test date later.</p>`:""}
  </section>
  <section class="card" style="display:flex;flex-direction:column;gap:10px">
    <div class="row between"><button class="btn ghost pl-noprint" id="plprev" ${canPrev?"":"disabled"}>←</button><h2>${MON[mo]} ${y}</h2><button class="btn ghost pl-noprint" id="plnext" ${canNext?"":"disabled"}>→</button></div>
    <div class="pl-cal">${["S","M","T","W","T","F","S"].map(w=>`<div class="pl-dow">${w}</div>`).join("")}
    ${cells.map(c=>{if(!c)return `<div class="pl-day empty"></div>`;const k=iso(c),d=byKey[k];
      if(k===S.test)return `<button class="pl-day ${k===today?"today":""}" style="--c:#111" data-k="test"><span class="dn">${c.getDate()}</span><span class="dt"><b>MCAT</b></span></button>`;
      if(!d)return `<div class="pl-day off"><span class="dn">${c.getDate()}</span></div>`;
      const t=d.type==="eve"?"taper":d.type,[a,b]=prog(d);
      return `<button class="pl-day ${k===today?"today":""} ${k===openKey?"sel":""}" style="--c:${TYPES[t].color}" data-k="${k}"><span class="dn">${c.getDate()}</span>${b&&a?`<span class="pr">${a===b?"✓":a+"/"+b}</span>`:""}<span class="dt">${esc(shortTitle(d))}</span></button>`;}).join("")}</div>
  </section>
  <section class="card" id="plday" style="display:flex;flex-direction:column;gap:12px"></section>
  <section class="card" style="display:flex;flex-direction:column;gap:8px"><h2>Full-length schedule</h2>
    <ol class="pl-list">${D.filter(d=>d.type==="diag"||d.type==="fl").map(d=>`<li><a href="#plan/${d.key}" style="color:var(--accent)">${nice(d.date)}</a>: ${esc(d.type==="diag"?"AAMC Unscored Sample Test (diagnostic)":d.fl)}</li>`).join("")}<li><b>${nice(P.test)}: MCAT</b></li></ol>
  </section>
  ${howCard()}`;
  renderDay(sel,S,done);
  app.querySelectorAll(".pl-day[data-k]").forEach(b=>b.onclick=()=>{if(b.dataset.k==="test"){openKey=null;renderTest(S);return;}openKey=b.dataset.k;app.querySelectorAll(".pl-day.sel").forEach(e=>e.classList.remove("sel"));b.classList.add("sel");renderDay(byKey[openKey],S,loadDone());document.getElementById("plday").scrollIntoView({behavior:"smooth",block:"start"});});
  const mv=dlt=>{let [yy,mm]=viewMonth;mm+=dlt;if(mm<0){mm=11;yy--;}if(mm>11){mm=0;yy++;}viewMonth=[yy,mm];renderPlan(S,P,today);};
  document.getElementById("plprev").onclick=()=>mv(-1);document.getElementById("plnext").onclick=()=>mv(1);
  document.getElementById("plprint").onclick=()=>window.print();
  document.getElementById("plics").onclick=()=>downloadICS(S,P);
}
function shortTitle(d){
  if(d.type==="content")return d.weak?"Weak topics":(d.chaps||[]).map(c=>`${shortS(c.sid)} ${c.i+1}`).join(" · ");
  if(d.type==="fl")return d.fl.replace("AAMC Practice Exam ","AAMC PE ").replace(" (scored, free)","").replace("Third-party full-length (Blueprint / UWorld)","3rd-party FL").replace(/Third-party full-length.*/,"3rd-party FL");
  if(d.type==="review")return (d.checkpoint?"Checkpoint · ":"")+"Review";
  if(d.type==="practice")return "AAMC + UWorld";
  if(d.type==="diag")return "Diagnostic";
  if(d.type==="eve")return "Rest · logistics";
  return TYPES[d.type].label;
}
function renderTest(S){
  const el=document.getElementById("plday");const m=toMin("08:00");
  const rows=[["Arrive at the test center for check-in (30 min early)",-30],["Chem/Phys — 59 Q",95],["Break (optional)",10],["CARS — 53 Q",90],["Mid-exam break",30],["Bio/Biochem — 59 Q",95],["Break (optional)",10],["Psych/Soc — 59 Q",95]];
  let t=m-30;el.innerHTML=`<h2>MCAT test day · ${nice(parse(S.test))}</h2><p class="sub">Times assume an 8:00 AM start; use the time on your AAMC confirmation. About 7.5 hours seated (AAMC).</p><div class="pl-tl">${rows.map(([a,b])=>{const s=t;t+=Math.abs(b);return `<div class="pl-row"><span class="tm">${hm(s)}</span><span></span><span class="tx">${esc(a)}</span></div>`;}).join("")}</div>`;
}
function renderDay(d,S,done){
  const el=document.getElementById("plday");if(!d){el.innerHTML="";return;}
  const t=d.type==="eve"?"taper":d.type,ty=TYPES[t];
  const dd=new Set(done[d.key]||[]);
  let i=-1;
  el.innerHTML=`<div class="row between"><div><span class="pl-badge" style="--c:${ty.color}">${ty.label}${d.checkpoint?" · Checkpoint":""}</span><h2 style="margin-top:6px">${nice(d.date)}</h2><p class="sub">${esc(d.title)}</p></div>
    <span class="mono src">Day ${d.idx+1} of ${loadSettings()?Math.round((parse(S.test)-parse(S.start))/DAYMS):""}</span></div>
    <div class="pl-tl">${(d.timeline||[]).map(r=>{
      if(r.brk)return `<div class="pl-row brk"><span class="tm">${r.s!=null?hm(r.s)+"–"+hm(r.e):""}</span><span></span><span class="tx">${esc(r.t)}</span></div>`;
      i++;const on=dd.has(i);
      return `<label class="pl-row ${on?"done":""}"><span class="tm">${r.s!=null?hm(r.s)+"–"+hm(r.e):""}</span><input type="checkbox" data-i="${i}" ${on?"checked":""}><span class="tx">${esc(r.t)}${r.link?` · <a href="${r.link}">open chapter exam</a>`:""}</span></label>`;}).join("")}</div>
    ${d.tip?`<p class="src">Tip: ${esc(d.tip)}</p>`:""}`;
  el.querySelectorAll("input[data-i]").forEach(c=>c.onchange=()=>{
    const all=loadDone(),s=new Set(all[d.key]||[]);const n=Number(c.dataset.i);
    c.checked?s.add(n):s.delete(n);all[d.key]=[...s];saveDone(all);c.closest(".pl-row").classList.toggle("done",c.checked);
    const btn=app.querySelector(`.pl-day[data-k="${d.key}"]`);
    if(btn){const tot=(d.timeline||[]).filter(r=>!r.brk).length,a=all[d.key].length;let pr=btn.querySelector(".pr");if(!pr){pr=document.createElement("span");pr.className="pr";btn.insertBefore(pr,btn.children[1]);}pr.textContent=a?(a===tot?"✓":a+"/"+tot):"";}
  });
}
function howCard(){return `<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2>How this plan is built</h2>
  <ul class="pl-list">
  <li><b>Diagnostic first.</b> Day 1 is the free AAMC Unscored Sample Test; day 2 is reviewing it (SDN).</li>
  <li><b>Content phase (~46% of study days).</b> All 72 chapters, interleaved so you rotate subjects every day, with Anki, daily CARS, UWorld on the same topics, and this site's chapter exam to close each chapter. One third-party full-length in the middle as a progress check.</li>
  <li><b>Practice phase.</b> Six scored AAMC full-lengths, one a week on your exam day, each followed by a full review day. Between them: AAMC Section Banks, Question Packs and the CARS Question Bank (no repeats), plus UWorld timed blocks. CARS goes from 2 to 3 passages a day late in the plan (SDN).</li>
  <li><b>Last FL about a week out, then taper.</b> Light review, keep test-day sleep, no studying the day before.</li>
  <li><b>Mistake log.</b> For every missed or guessed question: topic, why you missed it, the fix. Review it, not just your score.</li>
  <li><b>Reality check for 520–525.</b> That's roughly the top 1–3% of test takers. Aim to have your last 3 AAMC scores near your goal before test day; if they're far off at the checkpoint, rescheduling is a normal, smart move.</li>
  </ul>
  <p class="src">Sources: <a href="https://www.studentdoctor.net/3-month-mcat-study-schedule/" target="_blank" rel="noopener">Student Doctor Network 3-Month MCAT Study Schedule (2026–27)</a> · <a href="https://students-residents.aamc.org/prepare-mcat-exam/practice-mcat-exam-official-low-cost-products" target="_blank" rel="noopener">AAMC MCAT Official Prep products</a> · <a href="https://students-residents.aamc.org/whats-mcat-exam/publication-chapters/whats-mcat-exam" target="_blank" rel="noopener">AAMC test-day timing</a> · r/Mcat 520+ scorer study guides.</p></section>`;}

/* ---------- calendar export ---------- */
function downloadICS(S,P){
  const pad2=n=>String(n).padStart(2,"0");
  const dt=(d,min)=>`${d.getFullYear()}${pad2(d.getMonth()+1)}${pad2(d.getDate())}T${pad2(Math.floor(min/60)%24)}${pad2(min%60)}00`;
  const escI=s=>String(s).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n");
  const L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//MCAT Chapter Exams//Study Plan//EN","CALSCALE:GREGORIAN"];
  const stamp=dt(new Date(),0);
  P.days.forEach(d=>{
    const rows=(d.timeline||[]).filter(r=>!r.brk);
    const timed=(d.timeline||[]).filter(r=>r.s!=null);
    const desc=rows.map(r=>`${r.s!=null?hm(r.s)+" ":""}☐ ${r.t}`).join("\n");
    L.push("BEGIN:VEVENT",`UID:mcat-${d.key}@mcat-plan`,`DTSTAMP:${stamp}`);
    if(timed.length){L.push(`DTSTART:${dt(d.date,timed[0].s)}`,`DTEND:${dt(d.date,timed[timed.length-1].e)}`);}
    else{const n2=addDays(d.date,1);L.push(`DTSTART;VALUE=DATE:${iso(d.date).replace(/-/g,"")}`,`DTEND;VALUE=DATE:${iso(n2).replace(/-/g,"")}`);}
    L.push(`SUMMARY:${escI("MCAT · "+d.title)}`,`DESCRIPTION:${escI(desc)}`,"END:VEVENT");
  });
  const t=parse(S.test);L.push("BEGIN:VEVENT",`UID:mcat-test@mcat-plan`,`DTSTAMP:${stamp}`,`DTSTART;VALUE=DATE:${S.test.replace(/-/g,"")}`,`DTEND;VALUE=DATE:${iso(addDays(t,1)).replace(/-/g,"")}`,"SUMMARY:MCAT test day","END:VEVENT","END:VCALENDAR");
  const blob=new Blob([L.join("\r\n")],{type:"text/calendar"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="mcat-study-plan.ics";document.body.appendChild(a);a.click();a.remove();
}
window.__planBuild=buildPlan; // for testing
})();
