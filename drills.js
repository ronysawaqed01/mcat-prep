/* ---------- Rapid Drills: amino acids, IR values, orgo reagents, acids & must-know values, metabolic pathways ---------- */
(function(){
const LOG="mcat-drill-log";
/* Amino acids (Kaplan classes). pKa = side chain. */
const AA=[
 ["Glycine","Gly","G","Nonpolar, nonaromatic",null,false,"–H","The only achiral amino acid; small and flexible"],
 ["Alanine","Ala","A","Nonpolar, nonaromatic",null,false,"–CH₃","Made from pyruvate by transamination (glucose–alanine cycle)"],
 ["Valine","Val","V","Nonpolar, nonaromatic",null,true,"–CH(CH₃)₂ (isopropyl)","Branched-chain; replaces Glu at β6 in sickle cell hemoglobin"],
 ["Leucine","Leu","L","Nonpolar, nonaromatic",null,true,"–CH₂CH(CH₃)₂ (isobutyl)","Branched-chain; purely ketogenic (with lysine)"],
 ["Isoleucine","Ile","I","Nonpolar, nonaromatic",null,true,"–CH(CH₃)CH₂CH₃ (sec-butyl)","Branched-chain; has a second chiral center"],
 ["Methionine","Met","M","Nonpolar, nonaromatic",null,true,"–CH₂CH₂–S–CH₃ (thioether)","Coded by AUG, the start codon; methyl donor via SAM"],
 ["Proline","Pro","P","Nonpolar, nonaromatic",null,false,"Side chain loops back to bond the α-amino N (cyclic)","Rigid ring: breaks α-helices, common in turns and collagen"],
 ["Phenylalanine","Phe","F","Aromatic",null,true,"–CH₂–C₆H₅ (benzyl)","Converted to tyrosine; can't be converted in phenylketonuria (PKU)"],
 ["Tryptophan","Trp","W","Aromatic",null,true,"–CH₂–indole (two rings)","Largest side chain; precursor of serotonin, melatonin and niacin; absorbs UV at 280 nm"],
 ["Tyrosine","Tyr","Y","Aromatic",10.1,false,"–CH₂–C₆H₄–OH (phenol)","Made from Phe; precursor of catecholamines and thyroid hormones; can be phosphorylated"],
 ["Serine","Ser","S","Polar",null,false,"–CH₂OH","Phosphorylation and O-linked glycosylation site; nucleophile in serine proteases"],
 ["Threonine","Thr","T","Polar",null,true,"–CH(OH)CH₃","Second chiral center; phosphorylation and O-linked glycosylation site"],
 ["Cysteine","Cys","C","Polar",8.3,false,"–CH₂–SH (thiol)","Forms disulfide bonds (cystine); the only L-amino acid with (R) configuration"],
 ["Asparagine","Asn","N","Polar",null,false,"–CH₂–CONH₂ (amide)","N-linked glycosylation site"],
 ["Glutamine","Gln","Q","Polar",null,false,"–CH₂CH₂–CONH₂ (amide)","Main nitrogen carrier in the blood"],
 ["Aspartic acid","Asp","D","Negatively charged (acidic)",3.9,false,"–CH₂–COOH","Carries −1 at pH 7.4; donates N in the urea cycle"],
 ["Glutamic acid","Glu","E","Negatively charged (acidic)",4.1,false,"–CH₂CH₂–COOH","Carries −1 at pH 7.4; main excitatory neurotransmitter (glutamate); GABA precursor"],
 ["Lysine","Lys","K","Positively charged (basic)",10.5,true,"–(CH₂)₄–NH₂ (ε-amino)","Carries +1 at pH 7.4; histone acetylation site; purely ketogenic"],
 ["Arginine","Arg","R","Positively charged (basic)",12.5,false,"–(CH₂)₃–NH–C(=NH)NH₂ (guanidino)","Most basic; +1 at pH 7.4; urea cycle intermediate; NO precursor; conditionally essential"],
 ["Histidine","His","H","Positively charged (basic)",6.0,true,"–CH₂–imidazole","pKa ≈ 6, so mostly neutral at 7.4 but can gain or lose H⁺ near physiological pH; catalytic triads, Hb buffering"]
];
const charge=a=>a[3].startsWith("Negatively")?"−1":(a[0]==="Lysine"||a[0]==="Arginine")?"+1":"0 (mostly; ~10% protonated)";
function aaEntries(){
  const E=[];
  AA.forEach(a=>{
    E.push({q:`One-letter code for ${a[0]}?`,a:a[2],kind:"1"});
    E.push({q:`Which amino acid is "${a[2]}"?`,a:a[0],kind:"name"});
    E.push({q:`Three-letter code for ${a[0]}?`,a:a[1],kind:"3"});
    E.push({q:`${a[0]} (${a[1]}, ${a[2]}) belongs to which class?`,a:a[3],kind:"class"});
    E.push({q:`Side chain ${a[6]} belongs to:`,a:a[0],kind:"name"});
    E.push({q:`${a[7]}. Which amino acid?`,a:a[0],kind:"name"});
    E.push({q:`Net side-chain charge of ${a[0]} at pH 7.4?`,a:a[0]==="Histidine"?"0 (mostly; pKa ≈ 6)":a[3].startsWith("Negatively")?"−1":(a[0]==="Lysine"||a[0]==="Arginine")?"+1":"0",kind:"chg",why:a[4]?`Side-chain pKa ≈ ${a[4]}.`:"No ionizable side chain."});
    if(a[4])E.push({q:`Which amino acid has a side-chain pKa of about ${a[4]}?`,a:a[0],kind:"pka"});
  });
  AA.filter(a=>a[5]).forEach(a=>E.push({q:`Which of these is ESSENTIAL (must come from diet)?`,a:a[0],kind:"ess",pool:AA.filter(x=>!x[5]).map(x=>x[0]),why:"Essential: PVT TIM HALL (Phe, Val, Thr, Trp, Ile, Met, His, Arg*, Leu, Lys). *Arg is conditionally essential."}));
  E.push({q:"pI of glycine (pKa 2.34 and 9.60)?",a:"≈ 5.97",kind:"pi",opts:["≈ 5.97","≈ 2.34","≈ 9.60","≈ 7.00"],why:"Neutral side chain: average the two α pKas."});
  E.push({q:"pI of aspartic acid (pKas 1.9, 3.9, 9.8)?",a:"≈ 2.9",kind:"pi",opts:["≈ 2.9","≈ 5.2","≈ 6.9","≈ 9.8"],why:"Acidic: average the two lowest pKas (1.9 + 3.9)/2."});
  E.push({q:"pI of lysine (pKas 2.2, 9.0, 10.5)?",a:"≈ 9.75",kind:"pi",opts:["≈ 9.75","≈ 6.1","≈ 5.6","≈ 2.2"],why:"Basic: average the two highest pKas (9.0 + 10.5)/2."});
  E.push({q:"Which two amino acids absorb UV light at 280 nm (used to measure protein concentration)?",a:"Trp and Tyr",kind:"misc",opts:["Trp and Tyr","Cys and Met","Lys and Arg","Gly and Pro"]});
  E.push({q:"Which amino acids contain sulfur?",a:"Cys and Met",kind:"misc",opts:["Cys and Met","Ser and Thr","Asn and Gln","Trp and Tyr"]});
  E.push({q:"Which amino acids have side-chain OH groups that kinases phosphorylate?",a:"Ser, Thr, Tyr",kind:"misc",opts:["Ser, Thr, Tyr","Asp, Glu, Lys","Cys, Met, His","Gly, Ala, Pro"]});
  return E;
}
/* IR (cm⁻¹) */
const IR=[
 ["Alcohol O–H","3200–3600, broad (H-bonding)"],["Carboxylic acid O–H","2500–3300, very broad (overlaps C–H)"],
 ["Amine/amide N–H","3300–3500 (1° = two peaks, 2° = one)"],["sp C–H (terminal alkyne)","~3300, sharp"],
 ["sp² C–H (alkene/aromatic)","3000–3100"],["sp³ C–H (alkane)","2850–3000"],["Aldehyde C–H","~2720 and ~2820 (two weak peaks)"],
 ["C≡N (nitrile)","~2250"],["C≡C (alkyne)","2100–2260 (weak)"],["Ketone C=O","~1715"],["Aldehyde C=O","~1725"],
 ["Ester C=O","~1735–1750"],["Carboxylic acid C=O","~1700–1725 (with broad O–H)"],["Amide C=O","~1650–1690 (lowest carbonyl)"],
 ["Acid chloride C=O","~1800 (highest single carbonyl)"],["Anhydride C=O","Two peaks, ~1760 and ~1820"],
 ["Conjugated C=O (enone, aryl ketone)","Lowered ~20–40 cm⁻¹, ~1680–1690"],["Alkene C=C","~1620–1680"],["Aromatic C=C","~1450–1600 (several)"],
 ["C–O (alcohol, ether, ester)","1000–1300"],["Fingerprint region","Below ~1500 (unique to each molecule)"]
];
function irEntries(){const E=[];IR.forEach(([g,v])=>{E.push({q:`IR: where does ${g} absorb (cm⁻¹)?`,a:v,kind:"v"});E.push({q:`IR peak at ${v}. Which group?`,a:g,kind:"g"});});
  E.push({q:"A broad peak at 3200–3600 and NO peak near 1700 means:",a:"An alcohol",kind:"x",opts:["An alcohol","A carboxylic acid","A ketone","An ester"]});
  E.push({q:"Very broad 2500–3300 plus a strong peak near 1710 means:",a:"A carboxylic acid",kind:"x",opts:["A carboxylic acid","An alcohol","An aldehyde","An amine"]});
  E.push({q:"Why does conjugation LOWER the C=O stretching frequency?",a:"Resonance gives the C=O bond more single-bond character (weaker bond)",kind:"x",opts:["Resonance gives the C=O bond more single-bond character (weaker bond)","It increases the reduced mass","It strengthens the C=O bond","It adds hydrogen bonding"]});
  E.push({q:"Which bond stretches at higher wavenumber: C≡C or C=C?",a:"C≡C (stronger bond → higher frequency)",kind:"x",opts:["C≡C (stronger bond → higher frequency)","C=C (more electrons)","They are identical","C=C (lower mass)"]});
  return E;}
/* Orgo reagents */
const RG=[
 ["PCC","Oxidizes 1° alcohols to ALDEHYDES (stops there) and 2° to ketones; mild, anhydrous"],
 ["Jones reagent (CrO₃/H₂SO₄) or Na₂Cr₂O₇/H₂SO₄","Strong oxidant: 1° alcohol → carboxylic acid; 2° → ketone (orange Cr⁶⁺ → green Cr³⁺)"],
 ["KMnO₄ (hot, concentrated)","Strong oxidant: 1° alcohol/aldehyde → carboxylic acid; cleaves C=C"],
 ["LiAlH₄","Strong reducer: aldehydes, ketones, esters, carboxylic acids → alcohols; amides → amines"],
 ["NaBH₄","Mild reducer: only aldehydes and ketones → alcohols"],
 ["DIBAL-H (−78 °C)","Reduces esters to ALDEHYDES (stops partway)"],
 ["H₂ + Pd/Pt/Ni","Catalytic hydrogenation: alkenes/alkynes → alkanes (syn addition)"],
 ["Lindlar catalyst + H₂","Alkyne → cis alkene"],
 ["SOCl₂","Carboxylic acid → acyl chloride; alcohol → alkyl chloride"],
 ["PBr₃","Alcohol → alkyl bromide (SN2, inversion)"],
 ["TsCl or MsCl (+ pyridine)","Turns an alcohol's OH into a good leaving group (tosylate/mesylate), configuration kept"],
 ["LDA","Bulky, strong, non-nucleophilic base; forms the KINETIC (less substituted) enolate at −78 °C"],
 ["NaOEt / NaOH (heat)","Forms the THERMODYNAMIC enolate; aldol and Claisen condensations"],
 ["Grignard (RMgX)","Carbon nucleophile: adds to C=O → new C–C bond, alcohol after workup; destroyed by water/protic groups"],
 ["mCPBA","Alkene → epoxide"],
 ["OsO₄ (or cold dilute KMnO₄)","Alkene → syn diol"],
 ["O₃, then Zn or (CH₃)₂S","Ozonolysis: cleaves C=C into aldehydes/ketones"],
 ["HCN / NaCN + acid","Adds to aldehydes/ketones → cyanohydrin"],
 ["NH₂OH","Aldehyde/ketone → oxime"],
 ["NH₂NH₂, then KOH + heat","Wolff–Kishner: C=O → CH₂ (basic conditions)"],
 ["Zn(Hg), HCl","Clemmensen: C=O → CH₂ (acidic conditions)"],
 ["Ethylene glycol + H⁺","Protects a ketone/aldehyde as a cyclic acetal (stable to base, LiAlH₄, Grignard)"],
 ["TBDMS-Cl","Protects an alcohol as a silyl ether; removed with F⁻ (TBAF)"],
 ["Tollens' reagent (Ag(NH₃)₂⁺)","Oxidizes ALDEHYDES → silver mirror (test for aldehydes/reducing sugars)"],
 ["2,4-DNP","Forms colored hydrazones with aldehydes/ketones (carbonyl test)"],
 ["DCC","Couples a carboxylic acid with an amine → amide/peptide bond"],
 ["Potassium phthalimide, then hydrolysis","Gabriel synthesis: primary amines / amino acids (no over-alkylation)"],
 ["NH₄Cl + KCN, then H₃O⁺","Strecker synthesis: aldehyde → racemic α-amino acid"],
 ["Br₂ + PBr₃","Hell–Volhard–Zelinsky: α-bromination of a carboxylic acid"],
 ["I₂ + NaOH","Iodoform test: methyl ketones → yellow CHI₃ + carboxylate"],
 ["ROH + RCOOH, H⁺ catalyst","Fischer esterification (reversible; drive with excess alcohol or remove water)"],
 ["NaOH + ester (triglyceride)","Saponification → carboxylate salt (soap) + alcohol (glycerol)"]
];
function rgEntries(){const E=[];RG.forEach(([r,d])=>{E.push({q:`What does ${r} do?`,a:d,kind:"d"});E.push({q:`Which reagent: ${d}?`,a:r,kind:"r"});});return E;}
/* Acids, pKa and must-know values */
const AV=[
 ["pKa of HCl","≈ −7 (strong acid)","pka"],["pKa of H₃O⁺","≈ −1.7","pka"],["pKa of a carboxylic acid (acetic acid)","≈ 4–5 (acetic 4.76)","pka"],
 ["pKa of H₂CO₃ (first)","≈ 6.4","pka"],["pKa of NH₄⁺","≈ 9.25","pka"],["pKa of phenol","≈ 10","pka"],["pKa of HCO₃⁻","≈ 10.3","pka"],
 ["pKa of water","≈ 15.7 (≈14 in some conventions)","pka"],["pKa of an alcohol","≈ 16–18","pka"],["pKa of a ketone α-H","≈ 19–20","pka"],
 ["pKa of a terminal alkyne","≈ 25","pka"],["pKa of an amine N–H (e.g., LDA's conjugate acid)","≈ 35–38","pka"],["pKa of an alkane","≈ 50","pka"],
 ["pKa of an amino acid α-COOH","≈ 2","pka"],["pKa of an amino acid α-NH₃⁺","≈ 9–10","pka"],
 ["Common strong acids","HCl, HBr, HI, HNO₃, H₂SO₄, HClO₄","const"],["Strong bases","Group 1 hydroxides, Ca(OH)₂, Sr(OH)₂, Ba(OH)₂","const"],
 ["Kw at 25 °C","1.0 × 10⁻¹⁴","const"],["Normal arterial blood pH","7.35–7.45","phys"],["Gas constant R","8.314 J/(mol·K) = 0.0821 L·atm/(mol·K)","const"],
 ["Faraday constant","96,485 C/mol e⁻","const"],["Avogadro's number","6.022 × 10²³ /mol","const"],["Molar volume at STP","22.4 L/mol (0 °C, 1 atm)","const"],
 ["1 atm","101.3 kPa = 760 mmHg = 760 torr","const"],["Planck's constant","6.626 × 10⁻³⁴ J·s","const"],["Elementary charge","1.6 × 10⁻¹⁹ C (1 eV = 1.6 × 10⁻¹⁹ J)","const"],
 ["Speed of light","3.0 × 10⁸ m/s","const"],["Speed of sound in air (20 °C)","≈ 343 m/s","const"],["Specific heat of water","4.184 J/(g·K) = 1 cal/(g·°C)","const"],
 ["Density of water","1 g/cm³ = 1000 kg/m³","const"],["Visible light","≈ 400 nm (violet) to 700 nm (red)","const"],["g","9.8 m/s² (≈10 on the MCAT)","const"],
 ["Neuron resting potential","≈ −70 mV (threshold ≈ −55 mV)","phys"],["Cardiac output at rest","≈ 5 L/min","phys"],["Normal GFR","≈ 125 mL/min (180 L/day)","phys"],
 ["Fasting blood glucose","≈ 70–100 mg/dL","phys"],["Tidal volume","≈ 500 mL","phys"],["Hematocrit","≈ 40–45%","phys"],
 ["log 2 / log 3 / log 5","0.30 / 0.48 / 0.70","const"],["ln 2 (half-life constant)","0.693","const"]
];
function avEntries(){const E=[];AV.forEach(([k,v,t])=>{E.push({q:`${k}?`,a:v,kind:t});E.push({q:`Which value is ${v}?`,a:k,kind:t+"k"});});
  E.push({q:"Rank acidity: carboxylic acid, phenol, alcohol, water",a:"carboxylic acid > phenol > water > alcohol",kind:"x",opts:["carboxylic acid > phenol > water > alcohol","phenol > carboxylic acid > alcohol > water","alcohol > water > phenol > carboxylic acid","water > alcohol > phenol > carboxylic acid"],why:"pKa ≈ 4.8, 10, 15.7, 16–18."});
  E.push({q:"Henderson–Hasselbalch: when pH = pKa, [A⁻]/[HA] =",a:"1",kind:"x",opts:["1","10","0.1","0"]});
  E.push({q:"Buffer works best within:",a:"pKa ± 1",kind:"x",opts:["pKa ± 1","pKa ± 3","pH 7 only","Kw ± 1"]});
  return E;}
/* Metabolic pathways */
const PW=[
 ["Glycolysis","Cytosol","PFK-1","+ AMP, F-2,6-BP; − ATP, citrate","Net 2 ATP + 2 NADH + 2 pyruvate per glucose; irreversible: hexokinase, PFK-1, pyruvate kinase"],
 ["Gluconeogenesis","Mostly liver cytosol (pyruvate carboxylase in mitochondria; G6Pase in ER)","Fructose-1,6-bisphosphatase","+ acetyl-CoA (pyruvate carboxylase), glucagon; − AMP, F-2,6-BP","Bypass enzymes: pyruvate carboxylase, PEPCK, F-1,6-BPase, glucose-6-phosphatase (not in muscle)"],
 ["Glycogenesis","Cytosol (liver, muscle)","Glycogen synthase","+ insulin, G6P; − glucagon, epinephrine","Branching enzyme makes α-1,6 branches"],
 ["Glycogenolysis","Cytosol (liver, muscle)","Glycogen phosphorylase","+ glucagon, epinephrine, AMP (muscle); − insulin, ATP","Uses PLP (vitamin B6); debranching enzyme handles α-1,6 bonds"],
 ["Pentose phosphate pathway","Cytosol","Glucose-6-phosphate dehydrogenase","+ NADP⁺; − NADPH","Makes NADPH and ribose-5-phosphate; G6PD deficiency → hemolysis"],
 ["Pyruvate dehydrogenase complex","Mitochondrial matrix","PDH complex","− acetyl-CoA, NADH, ATP; + insulin (liver), ADP","Irreversible; needs TPP (B1), lipoic acid, CoA (B5), FAD (B2), NAD⁺ (B3)"],
 ["Citric acid cycle","Mitochondrial matrix","Isocitrate dehydrogenase","+ ADP, Ca²⁺; − ATP, NADH","Per acetyl-CoA: 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂"],
 ["Electron transport chain","Inner mitochondrial membrane","Cytochrome c oxidase (Complex IV)","Driven by O₂ availability and ADP (respiratory control)","Final acceptor O₂; ≈2.5 ATP/NADH and 1.5 ATP/FADH₂; ≈30–32 ATP/glucose"],
 ["Fatty acid synthesis","Cytosol (liver, adipose)","Acetyl-CoA carboxylase","+ insulin, citrate; − glucagon, palmitoyl-CoA","Needs biotin and NADPH; product palmitate (16:0)"],
 ["β-Oxidation","Mitochondrial matrix","Carnitine acyltransferase I (CPT-I)","− malonyl-CoA","Each round: 1 FADH₂, 1 NADH, 1 acetyl-CoA"],
 ["Ketogenesis","Liver mitochondria","HMG-CoA synthase","+ glucagon, low insulin, high acetyl-CoA","Liver makes ketones but can't use them (lacks thiophorase)"],
 ["Cholesterol synthesis","Cytosol / smooth ER","HMG-CoA reductase","+ insulin; − cholesterol, glucagon; statins inhibit","Precursor of steroid hormones, bile acids, vitamin D"],
 ["Urea cycle","Liver: mitochondria + cytosol","Carbamoyl phosphate synthetase I","+ N-acetylglutamate","Gets rid of nitrogen as urea; ornithine, citrulline, argininosuccinate, arginine"]
];
function pwEntries(){const E=[];PW.forEach(([p,loc,rle,reg,key])=>{
  E.push({q:`Rate-limiting enzyme of ${p}?`,a:rle,kind:"rle"});E.push({q:`Where does ${p} happen?`,a:loc,kind:"loc"});
  E.push({q:`Regulation of ${p}'s key enzyme?`,a:reg,kind:"reg"});E.push({q:`Which pathway? ${key}`,a:p,kind:"pw"});E.push({q:`${rle} is the rate-limiting enzyme of:`,a:p,kind:"pw"});});
  E.push({q:"Which hormone state activates glycogen phosphorylase and inhibits glycogen synthase?",a:"Glucagon/epinephrine (phosphorylation via PKA)",kind:"x",opts:["Glucagon/epinephrine (phosphorylation via PKA)","Insulin (dephosphorylation)","Thyroid hormone","Aldosterone"]});
  E.push({q:"GLUT4 is found in ___ and is regulated by ___",a:"Muscle and adipose; insulin",kind:"x",opts:["Muscle and adipose; insulin","Liver and pancreas; glucose","Brain; glucagon","RBCs; nothing"]});
  E.push({q:"Cori cycle:",a:"Muscle lactate → liver → glucose → muscle",kind:"x",opts:["Muscle lactate → liver → glucose → muscle","Liver urea → kidney","Adipose glycerol → muscle","Brain ketones → liver"]});
  return E;}
const DECKS={
  aa:{name:"Amino acids",sub:"Codes, classes, side chains, pKa, charge, essential, pI",gen:aaEntries},
  ir:{name:"IR values",sub:"Every peak you need, both directions",gen:irEntries},
  reagents:{name:"Orgo reagents",sub:"What each reagent does, and which reagent does it",gen:rgEntries},
  acids:{name:"Acids, pKa & must-know values",sub:"pKa ladder, strong acids/bases, constants, physiology numbers",gen:avEntries},
  path:{name:"Metabolic pathways",sub:"Location, rate-limiting enzyme, regulation, key facts",gen:pwEntries}
};
window.DRILL_DECKS=DECKS;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function options(e,all){
  if(e.opts)return shuffle(e.opts);
  const pool=e.pool?e.pool:[...new Set(all.filter(x=>x.kind===e.kind&&x.a!==e.a).map(x=>x.a))];
  return shuffle([e.a,...shuffle(pool.filter(x=>x!==e.a)).slice(0,3)]);
}
const todayKey=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;};
function logGet(){try{return JSON.parse(localStorage.getItem(LOG))||{};}catch(e){return {};}}
function logPut(deck,score){const L=logGet(),k=todayKey();L[k]=L[k]||{};L[k][deck]=Math.max(L[k][deck]||0,score);try{localStorage.setItem(LOG,JSON.stringify(L));}catch(e){}if(window.__planMarkDrill)window.__planMarkDrill(deck);}
window.__drillDoneToday=deck=>!!(logGet()[todayKey()]||{})[deck];

window.openDrills=function(sub){
  document.title="Rapid Drills";
  if(sub&&DECKS[sub])return runDeck(sub);
  const L=logGet()[todayKey()]||{};
  app.innerHTML=`<nav><a class="back" href="#">← All chapters</a> · <a class="back" href="#plan">Study plan</a></nav>
  <header><div class="label">Memorize cold</div><h1>Rapid Drills</h1><p class="sub">20 random questions per round, multiple choice, instant answers. Do the amino acid drill every night before bed. Finishing a drill checks it off on today's study plan.</p></header>
  <section class="card"><div class="chaplist">${Object.entries(DECKS).map(([k,d])=>`<a class="chap" href="#drills/${k}"><span class="mono num">${k==="aa"?"AA":"⚡"}</span><span class="ct">${d.name}<span class="src" style="display:block">${d.sub} · ${d.gen().length} cards</span></span><span class="soon" style="color:${L[k]!=null?"var(--master)":"var(--accent)"}">${L[k]!=null?"Done today · "+L[k]+"%":"Start"}</span></a>`).join("")}
  <a class="chap" href="#physics-equations"><span class="mono num">Σ</span><span class="ct">Equation sheets<span class="src" style="display:block">Physics · Gen Chem · Biochem · Biology · Orgo · Psych/Soc terms</span></span><span class="soon" style="color:var(--accent)">Open</span></a></div></section>`;
};
function runDeck(k){
  const D=DECKS[k],all=D.gen();
  let qs=shuffle(all).slice(0,20),i=0,right=0,miss=[],answered=false;
  const draw=()=>{
    if(i>=qs.length){const pct=Math.round(right/qs.length*100);logPut(k,pct);
      app.innerHTML=`<nav><a class="back" href="#drills">← Rapid Drills</a> · <a class="back" href="#plan">Study plan</a></nav><section class="card" style="display:flex;flex-direction:column;gap:12px"><div class="label">${esc(D.name)}</div><div class="big">${pct}%</div><p class="sub">${right} of ${qs.length} right.${pct>=95?" Locked in.":" Aim for 95%+ before moving on."}</p>
      ${miss.length?`<h3>Missed</h3><div class="other" style="color:var(--ink)">${miss.map(m=>`<div><b>${esc(m.q)}</b><br>→ ${esc(m.a)}${m.why?` <span class="src">(${esc(m.why)})</span>`:""}</div>`).join("")}</div>`:""}
      <div class="row">${miss.length?`<button class="btn primary" id="dr-miss">Redo the ${miss.length} I missed</button>`:""}<button class="btn" id="dr-new">New round</button></div></section>`;
      const r=document.getElementById("dr-miss");if(r)r.onclick=()=>{qs=shuffle(miss);i=0;right=0;miss=[];draw();};
      document.getElementById("dr-new").onclick=()=>runDeck(k);return;}
    const e=qs[i],opts=options(e,all);answered=false;
    app.innerHTML=`<nav class="row between"><a class="back" href="#drills">← Rapid Drills</a><span class="mono src">${i+1} / ${qs.length} · ${right} right</span></nav>
    <section class="card" style="display:flex;flex-direction:column;gap:14px"><div class="label">${esc(D.name)}</div><div class="stem">${esc(e.q)}</div>
    <div class="choices">${opts.map((o,j)=>`<button class="choice" data-o="${esc(o)}"><span class="ltr">${"ABCD"[j]}</span><span>${esc(o)}</span></button>`).join("")}</div>
    <div id="dr-fb"></div><div class="row"><button class="btn primary hidden" id="dr-next">Next</button></div></section>`;
    app.querySelectorAll(".choice").forEach(b=>b.onclick=()=>{if(answered)return;answered=true;
      const ok=b.dataset.o===e.a;if(ok)right++;else miss.push(e);
      app.querySelectorAll(".choice").forEach(c=>{if(c.dataset.o===e.a){c.style.borderColor="var(--master)";c.style.background="var(--master-soft)";}else if(c===b){c.style.borderColor="var(--learn)";c.style.background="var(--learn-soft)";}});
      document.getElementById("dr-fb").innerHTML=`<div class="ans ${ok?"good":"bad"}"><span class="h">${ok?"Correct":"Answer: "+esc(e.a)}</span>${e.why?`<span>${esc(e.why)}</span>`:""}</div>`;
      const n=document.getElementById("dr-next");n.classList.remove("hidden");n.focus();n.onclick=()=>{i++;draw();};});
  };
  draw();
}
})();
