window.SHEET_DATA=window.SHEET_DATA||{};
window.SHEET_DATA["biochemistry-equations"]={
 "title": "Biochemistry Equation Sheet",
 "subject": "Biochemistry",
 "intro": "Every equation, value and rule from the Biochemistry chapters, added chapter by chapter, followed by the review sheet's pathway diagrams at the bottom for quick reference.",
 "groups": [
  {
   "label": "Ch 1 · Amino Acids, Peptides & Proteins",
   "items": [
    {
     "n": "Isoelectric point (pI)",
     "eq": "pI = average of the two pKa values flanking the neutral (zwitterion) form",
     "v": "neutral R: (pKa₁ + pKa₂)/2 · acidic R: (pKa₁ + pKa_R)/2 · basic R: (pKa₂ + pKa_R)/2",
     "note": "pH < pI → net +; pH > pI → net −.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Henderson–Hasselbalch",
     "eq": "pH = pKa + log([A⁻]/[HA])",
     "note": "pH = pKa at half-equivalence ([HA] = [A⁻]); buffer range ≈ pKa ± 1.",
     "src": "Review sheet"
    },
    {
     "n": "Typical amino acid pKa values",
     "eq": "α-COOH ≈ 2 · α-NH₃⁺ ≈ 9–10 · Asp/Glu ≈ 4 · His ≈ 6 · Cys ≈ 8 · Tyr ≈ 10 · Lys ≈ 10.5 · Arg ≈ 12.5",
     "src": "Added"
    },
    {
     "n": "Peptide bonds",
     "eq": "n residues → n − 1 peptide bonds (and n − 1 H₂O released)",
     "note": "Condensation forms; hydrolysis breaks. Planar, rigid C–N (resonance). Written N → C.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Stereochemistry",
     "eq": "all L · all chiral except Gly · all (S) except Cys (R)",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Protein structure levels",
     "eq": "1° peptide bonds · 2° backbone H-bonds (α-helix, β-sheet) · 3° R-group interactions + disulfides · 4° subunit interactions",
     "note": "Hydrophobic effect: burying nonpolar R groups raises water's entropy → ΔG < 0. Proline kinks helices.",
     "src": "Lecture + Anki deck"
    }
   ]
  },
  {
   "label": "Ch 2 · Enzymes",
   "items": [
    {
     "n": "Michaelis–Menten",
     "eq": "V = Vmax[S] / (Km + [S])",
     "v": "[S] = Km → V = ½Vmax · [S] = 3Km → ¾Vmax · [S] ≫ Km → V ≈ Vmax",
     "note": "Initial rates. Hyperbolic curve.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Vmax and kcat",
     "eq": "Vmax = kcat[E]T",
     "note": "kcat = turnover number (substrate → product per enzyme per second). Only more enzyme raises Vmax.",
     "src": "Lecture"
    },
    {
     "n": "Km",
     "eq": "Km = (k₋₁ + kcat) / k₁",
     "note": "[S] at ½Vmax. Low Km = high affinity.",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Catalytic efficiency",
     "eq": "kcat / Km",
     "note": "Highest = best enzyme. When [S] ≪ Km: V ≈ (kcat/Km)[E][S].",
     "src": "Lecture"
    },
    {
     "n": "Lineweaver–Burk",
     "eq": "1/V = (Km/Vmax)(1/[S]) + 1/Vmax",
     "v": "x-int = −1/Km · y-int = 1/Vmax · slope = Km/Vmax",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Inhibitor effects",
     "eq": "competitive: Km ↑, Vmax = · noncompetitive: Km =, Vmax ↓ · uncompetitive: Km ↓, Vmax ↓ (parallel) · mixed: Vmax ↓, Km ↑ or ↓",
     "note": "LB plots: competitive cross on y-axis; noncompetitive on x-axis; mixed off-axis.",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "Hill coefficient",
     "eq": "n > 1 positive · n = 1 none · n < 1 negative cooperativity",
     "src": "Lecture"
    },
    {
     "n": "Enzyme classes",
     "eq": "oxidoreductase · transferase (kinase) · hydrolase (phosphatase, protease, lipase) · lyase · isomerase · ligase",
     "src": "Lecture + Review sheet (corrected)"
    },
    {
     "n": "Vitamin → coenzyme",
     "eq": "B1 TPP · B2 FAD · B3 NAD⁺ · B5 CoA · B6 PLP · B7 biotin (carboxylation) · B9 folate · B12 cobalamin",
     "src": "Lecture + Added"
    }
   ]
  },
  {
   "label": "Ch 3 · Nonenzymatic Protein Function & Analysis",
   "items": [
    {
     "n": "Beer–Lambert law",
     "eq": "A = εcl",
     "v": "c = A/(εl)",
     "note": "Protein concentration by UV (280 nm) or Bradford assay.",
     "src": "Review sheet"
    },
    {
     "n": "Protein separation",
     "eq": "SDS-PAGE: size only (denatured) · native PAGE: size + charge + shape · IEF: stops at pH = pI · size-exclusion: large elute first · ion exchange: by charge · affinity: specific ligand",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Protein analysis",
     "eq": "sequence: Edman degradation · structure: X-ray crystallography (NMR) · concentration: Bradford / BCA / UV",
     "src": "Review sheet"
    },
    {
     "n": "GPCR (Gs) cascade",
     "eq": "ligand → Gα GDP→GTP → adenylyl cyclase → cAMP → PKA",
     "note": "Gi inhibits adenylyl cyclase; Gq → PLC → IP₃ (Ca²⁺) + DAG (PKC). Signal ends by GTP hydrolysis.",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Motor proteins",
     "eq": "myosin–actin · kinesin → + end (periphery) · dynein → − end (center)",
     "src": "Lecture + Anki deck"
    }
   ]
  },
  {
   "label": "Ch 4 · Carbohydrate Structure & Function",
   "items": [
    {
     "n": "Carbohydrate formula",
     "eq": "Cₙ(H₂O)ₙ",
     "v": "glucose C₆H₁₂O₆",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Number of stereoisomers",
     "eq": "2ⁿ (n = chiral carbons)",
     "v": "aldohexose: 4 chiral C → 16",
     "src": "Anki deck"
    },
    {
     "n": "D vs L",
     "eq": "–OH on highest-numbered chiral carbon: right = D, left = L",
     "src": "Review sheet"
    },
    {
     "n": "Epimers of D-glucose",
     "eq": "mannose = C2 epimer · galactose = C4 epimer",
     "note": "Anomers = epimers at the anomeric carbon.",
     "src": "Lecture"
    },
    {
     "n": "Anomers (Haworth)",
     "eq": "α: C1 –OH trans to CH₂OH (down) · β: cis (up)",
     "note": "β-D-glucose ≈ 64% (all equatorial). Mutarotation via open chain.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Reducing sugar",
     "eq": "free anomeric –OH (hemiacetal/hemiketal) → reducing",
     "note": "All monosaccharides (incl. fructose), maltose, lactose = reducing; sucrose = non-reducing.",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Disaccharides",
     "eq": "maltose Glc α1-4 Glc · lactose Gal β1-4 Glc · sucrose Glc α1-β2 Fru",
     "src": "Review sheet (corrected)"
    },
    {
     "n": "Polysaccharides",
     "eq": "amylose α1-4 · amylopectin α1-4 + α1-6 · glycogen (more branched) · cellulose β1-4",
     "src": "Anki deck + Review sheet"
    }
   ]
  },
  {
   "label": "Ch 5 · Lipid Structure & Function",
   "items": [
    {
     "n": "Fatty acid notation",
     "eq": "C:D cis-Δⁿ (carbons : double bonds, position from carboxyl C)",
     "v": "palmitate 16:0 · stearate 18:0 · oleate 18:1 Δ9 · linoleate 18:2 Δ9,12 · arachidonate 20:4",
     "src": "Added"
    },
    {
     "n": "Melting point / fluidity",
     "eq": "longer + saturated → higher MP, less fluid · cis C=C → kinks → lower MP, more fluid",
     "note": "Cholesterol buffers fluidity (↓ at high T, ↑ at low T).",
     "src": "Review sheet + Added"
    },
    {
     "n": "Energy density",
     "eq": "fat ≈ 9 kcal/g · carbohydrate ≈ protein ≈ 4 kcal/g",
     "src": "Added"
    },
    {
     "n": "Isoprene / terpenes",
     "eq": "isoprene C₅H₈ · monoterpene = 2 isoprene (C₁₀)",
     "note": "Precursors of steroids (cholesterol) and vitamin A.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Steroid skeleton",
     "eq": "3 cyclohexane + 1 cyclopentane fused rings",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Lipid classes",
     "eq": "TAG = glycerol + 3 FA (ester) · glycerophospholipid = glycerol + 2 FA + phosphate head · sphingolipid = sphingosine backbone · wax = long FA + long alcohol",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Fat-soluble vitamins",
     "eq": "A vision · D Ca²⁺/bone · E antioxidant · K clotting factors",
     "src": "Lecture + Review sheet"
    }
   ]
  },
  {
   "label": "Ch 6 · DNA & Biotechnology",
   "items": [
    {
     "n": "Chargaff's rules",
     "eq": "A = T · G = C · purines = pyrimidines · %A + %T + %G + %C = 100",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Base pairing",
     "eq": "A–T: 2 H-bonds · G–C: 3 H-bonds",
     "note": "More GC → higher melting temperature.",
     "src": "Lecture"
    },
    {
     "n": "Purines vs pyrimidines",
     "eq": "purines (2 rings): A, G · pyrimidines (1 ring): C, T, U",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Replication",
     "eq": "helicase → topoisomerase → primase (RNA primer) → DNA polymerase (5′→3′) → ligase",
     "note": "Leading continuous; lagging in Okazaki fragments. Semiconservative.",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "PCR",
     "eq": "copies ≈ 2ⁿ (n cycles) · denature ~95 °C → anneal ~55 °C → extend ~72 °C (Taq)",
     "src": "Added"
    },
    {
     "n": "Cancer genes",
     "eq": "oncogene = gas pedal (gain of function) · tumor suppressor (p53, Rb) = brakes (loss of function)",
     "src": "Review sheet"
    }
   ]
  },
  {
   "label": "Ch 7 · RNA & the Genetic Code",
   "items": [
    {
     "n": "Codons",
     "eq": "64 codons = 61 sense + 3 stop · start AUG (Met) · stop UAA, UAG, UGA",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Strand rule",
     "eq": "mRNA = coding strand (T→U) = complement of template",
     "src": "Lecture"
    },
    {
     "n": "Mutation notation",
     "eq": "original aa · position · new aa (sickle cell = E6V)",
     "src": "Lecture (corrected)"
    },
    {
     "n": "RNA polymerases",
     "eq": "I: rRNA · II: mRNA (TATA box ~25 bp upstream) · III: tRNA, 5S rRNA",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "mRNA processing",
     "eq": "5′ 7-methylguanosine cap · 3′ poly-A tail · splicing (introns out, exons joined)",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Ribosomes",
     "eq": "prokaryotes 70S (30S + 50S) · eukaryotes 80S (40S + 60S) · sites A → P → E",
     "src": "Review sheet"
    },
    {
     "n": "Operons",
     "eq": "lac: inducible (normally off) · trp: repressible (normally on)",
     "src": "Lecture + Review sheet"
    }
   ]
  },
  {
   "label": "Ch 8 · Biological Membranes",
   "items": [
    {
     "n": "Nernst equation",
     "eq": "E = (RT/zF) ln([out]/[in]) = (61.5/z) log([out]/[in]) mV at 37 °C",
     "v": "E_K ≈ −89 mV · E_Na ≈ +66 mV · E_Cl ≈ −64 mV (typical values)",
     "src": "Review sheet"
    },
    {
     "n": "Goldman–Hodgkin–Katz",
     "eq": "Vm = 61.5 log[(P_K[K]o + P_Na[Na]o + P_Cl[Cl]i)/(P_K[K]i + P_Na[Na]i + P_Cl[Cl]o)]",
     "note": "Resting ≈ −70 mV, near E_K.",
     "src": "Review sheet"
    },
    {
     "n": "Osmotic pressure",
     "eq": "Π = iMRT",
     "src": "Review sheet"
    },
    {
     "n": "Na⁺/K⁺-ATPase",
     "eq": "3 Na⁺ out · 2 K⁺ in · 1 ATP",
     "src": "Added"
    },
    {
     "n": "Transport types",
     "eq": "simple diffusion · facilitated (channel/carrier) · primary active (ATP) · secondary active (symport/antiport, uses an ion gradient)",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Endocytosis",
     "eq": "pinocytosis (fluid) · phagocytosis (solid) · receptor-mediated (clathrin)",
     "src": "Review sheet"
    }
   ]
  },
  {
   "label": "Ch 9 · Carbohydrate Metabolism I",
   "items": [
    {
     "n": "Glycolysis (net)",
     "eq": "glucose + 2 NAD⁺ + 2 ADP + 2 Pᵢ → 2 pyruvate + 2 NADH + 2 ATP + 2 H₂O",
     "note": "Cytoplasm. Irreversible: hexokinase/glucokinase, PFK-1 (rate-limiting), pyruvate kinase.",
     "src": "Review sheet"
    },
    {
     "n": "PFK-1 regulation",
     "eq": "+ F-2,6-BP, AMP · − ATP, citrate",
     "note": "Insulin → PFK-2 (kinase) ↑ F-2,6-BP; glucagon → phosphatase domain ↓ F-2,6-BP (liver).",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Transporters / kinases",
     "eq": "GLUT2 high Km, insulin-independent (liver, β-cell) · GLUT4 insulin-dependent (muscle, fat) · hexokinase low Km (G6P-inhibited) · glucokinase high Km",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Fermentation",
     "eq": "pyruvate + NADH → lactate + NAD⁺ (LDH)",
     "note": "Regenerates NAD⁺ for GAPDH. Cori cycle returns lactate to liver.",
     "src": "Lecture"
    },
    {
     "n": "Pyruvate dehydrogenase",
     "eq": "pyruvate + CoA + NAD⁺ → acetyl-CoA + CO₂ + NADH",
     "note": "Irreversible; TPP, lipoate, CoA, FAD, NAD⁺. − acetyl-CoA, NADH, ATP.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Glycogen",
     "eq": "synthesis: glycogen synthase (α-1,4) + branching enzyme (α-1,6) from UDP-glucose · breakdown: glycogen phosphorylase (→ G1P) + debranching enzyme",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Gluconeogenesis bypasses",
     "eq": "pyruvate carboxylase + PEPCK · fructose-1,6-bisphosphatase (rate-limiting) · glucose-6-phosphatase (liver, kidney)",
     "note": "Cost per glucose ≈ 4 ATP + 2 GTP + 2 NADH. Not from even-chain fatty acids.",
     "src": "Lecture + Review sheet (corrected)"
    },
    {
     "n": "Pentose phosphate pathway",
     "eq": "G6P →(G6PD) → NADPH + ribose 5-P + CO₂",
     "src": "Lecture + Review sheet"
    }
   ]
  },
  {
   "label": "Ch 10 · Carbohydrate Metabolism II (Aerobic Respiration)",
   "items": [
    {
     "n": "Citric acid cycle (per acetyl-CoA)",
     "eq": "acetyl-CoA + 3 NAD⁺ + FAD + GDP + Pᵢ + 2 H₂O → 2 CO₂ + 3 NADH + FADH₂ + GTP + CoA",
     "note": "Rate-limiting: isocitrate dehydrogenase (− ATP, NADH; + ADP, NAD⁺, Ca²⁺).",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Order",
     "eq": "citrate → isocitrate → α-KG → succinyl-CoA → succinate → fumarate → malate → OAA",
     "src": "Lecture"
    },
    {
     "n": "Reduction potentials (E°′, V)",
     "eq": "NAD⁺ −0.32 · FAD −0.22 · Q +0.04 · cyt c +0.25 · O₂ +0.82",
     "src": "Lecture"
    },
    {
     "n": "Free energy from ΔE",
     "eq": "ΔG°′ = −nFΔE°′ · ΔE°′ = E(acceptor) − E(donor)",
     "v": "F = 96,485 C/mol e⁻",
     "src": "Lecture + Gen Chem Ch 12"
    },
    {
     "n": "ETC complexes",
     "eq": "I NADH→Q (4 H⁺) · II succinate→Q (0 H⁺) · III QH₂→cyt c (4 H⁺) · IV cyt c→O₂ (2 H⁺)",
     "src": "Review sheet"
    },
    {
     "n": "ATP yield",
     "eq": "NADH ≈ 2.5 ATP · FADH₂ ≈ 1.5 ATP · glucose ≈ 30–32 ATP",
     "note": "Glycerol 3-P shuttle → FADH₂; malate–aspartate shuttle → NADH.",
     "src": "Review sheet + Added"
    },
    {
     "n": "Inhibitors / uncouplers",
     "eq": "cyanide, CO → Complex IV · oligomycin → ATP synthase F₀ · DNP, thermogenin → uncouple (heat)",
     "src": "Added"
    },
    {
     "n": "Overall respiration",
     "eq": "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O",
     "note": "CO₂: 2 PDH + 4 TCA; H₂O from O₂ at Complex IV.",
     "src": "Lecture"
    }
   ]
  },
  {
   "label": "Ch 11 · Lipid & Amino Acid Metabolism",
   "items": [
    {
     "n": "Fatty acid synthesis",
     "eq": "acetyl-CoA + CO₂ + ATP →(ACC, biotin) malonyl-CoA → fatty acid synthase (NADPH) → palmitate 16:0",
     "note": "Cytoplasm. ACC: + insulin, citrate. Acetyl-CoA exported as citrate.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "β-oxidation round",
     "eq": "oxidation (FAD) → hydration → oxidation (NAD⁺) → thiolysis (CoA) → acetyl-CoA + acyl-CoA (n − 2)",
     "note": "Matrix. Entry via carnitine shuttle; CPT-I rate-limiting, inhibited by malonyl-CoA.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "β-oxidation yield (even Cₙ)",
     "eq": "rounds = n/2 − 1 · acetyl-CoA = n/2 · NADH = FADH₂ = n/2 − 1",
     "v": "palmitate: 7 rounds, 8 acetyl-CoA, ≈ 106 ATP net",
     "src": "Added"
    },
    {
     "n": "Omega numbering",
     "eq": "ω-n = first double bond n carbons from the methyl (ω) end",
     "note": "ω-3, ω-6 essential.",
     "src": "Lecture (clarified)"
    },
    {
     "n": "Cholesterol synthesis",
     "eq": "HMG-CoA →(HMG-CoA reductase, rate-limiting; statins) mevalonate",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Lipoproteins",
     "eq": "chylomicron (diet TAG) · VLDL (liver TAG) → IDL → LDL (cholesterol → tissues) · HDL (cholesterol → liver)",
     "src": "Review sheet (corrected)"
    },
    {
     "n": "Ketone bodies",
     "eq": "acetyl-CoA → acetoacetate ⇌ β-hydroxybutyrate (→ acetone)",
     "note": "Liver makes (can't use); brain uses in starvation; excess → DKA.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Amino acid catabolism",
     "eq": "N → urea · purely ketogenic: Leu, Lys",
     "src": "Review sheet"
    }
   ]
  },
  {
   "label": "Ch 12 · Bioenergetics & Regulation of Metabolism",
   "items": [
    {
     "n": "Free energy",
     "eq": "ΔG = ΔG°′ + RT ln Q · ΔG = ΔH − TΔS",
     "note": "ΔG°′: 1 M, 1 atm, 25 °C, pH 7.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Coupled reactions",
     "eq": "ΔG°′(total) = sum of ΔG°′ of coupled steps",
     "v": "PEP + ADP → pyruvate + ATP: −61.9 + 30.5 = −31.4 kJ/mol",
     "src": "Added"
    },
    {
     "n": "Phosphate group transfer potentials (ΔG°′ hydrolysis, kJ/mol)",
     "eq": "PEP −61.9 · cAMP −50.4 · 1,3-BPG −49.4 · creatine-P −43.1 · ATP −30.5 · G6P −13.8 · AMP −9.2",
     "src": "Lecture (corrected) + Review sheet"
    },
    {
     "n": "Respiratory quotient",
     "eq": "RQ = CO₂ produced / O₂ consumed",
     "v": "carbohydrate 1.0 · protein ~0.8 · fat 0.7",
     "src": "Added"
    },
    {
     "n": "Metabolic states",
     "eq": "fed: ↑ insulin (anabolic) · postabsorptive: ↑ glucagon (glycogenolysis → gluconeogenesis, fat oxidation) · starvation: ketones (brain ~2/3), protein breakdown last",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Hormones",
     "eq": "insulin ↓ glucose · glucagon, cortisol, epinephrine, GH ↑ glucose · T₃/T₄ ↑ BMR · ghrelin ↑ appetite · leptin ↓ appetite",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Tissue fuels",
     "eq": "brain: glucose (ketones in starvation) · heart: fatty acids · RBC: glucose only · liver: can't use ketones · muscle burst: creatine phosphate",
     "src": "Lecture + Review sheet"
    }
   ]
  },
  {
   "label": "Pathway · DNA Replication",
   "pathway": true,
   "fig": "<a href=\"img/bc-p82.jpg\" target=\"_blank\" rel=\"noopener\"><img src=\"img/bc-p82.jpg\" alt=\"DNA replication diagram\" loading=\"lazy\" style=\"width:100%;max-width:860px;display:block;margin:0 auto;border:1px solid var(--line,#e5e5e5);border-radius:8px;background:#fff\"></a><div class=\"src\" style=\"text-align:center;margin-top:4px\">Tap the diagram to open it full size</div>",
   "items": [
    {
     "n": "Direction of synthesis",
     "eq": "DNA polymerase adds nucleotides 5′ → 3′ (reads template 3′ → 5′)",
     "note": "Leading strand continuous; lagging strand in Okazaki fragments joined by ligase. Helicase unwinds, primase lays RNA primers, topoisomerase relieves supercoiling.",
     "src": "Review sheet appendix"
    }
   ]
  },
  {
   "label": "Pathway · Central Dogma",
   "pathway": true,
   "fig": "<a href=\"img/bc-p83.jpg\" target=\"_blank\" rel=\"noopener\"><img src=\"img/bc-p83.jpg\" alt=\"Transcription and translation diagram\" loading=\"lazy\" style=\"width:100%;max-width:860px;display:block;margin:0 auto;border:1px solid var(--line,#e5e5e5);border-radius:8px;background:#fff\"></a><div class=\"src\" style=\"text-align:center;margin-top:4px\">Tap the diagram to open it full size</div>",
   "items": [
    {
     "n": "Information flow",
     "eq": "DNA →(transcription, nucleus) mRNA →(translation, ribosome) protein",
     "note": "Start codon AUG; stop codons UAA, UAG, UGA. mRNA is read 5′ → 3′.",
     "src": "Review sheet appendix"
    }
   ]
  },
  {
   "label": "Pathway · Metabolism Overview",
   "pathway": true,
   "fig": "<a href=\"img/bc-p86.jpg\" target=\"_blank\" rel=\"noopener\"><img src=\"img/bc-p86.jpg\" alt=\"Metabolism overview diagram\" loading=\"lazy\" style=\"width:100%;max-width:860px;display:block;margin:0 auto;border:1px solid var(--line,#e5e5e5);border-radius:8px;background:#fff\"></a><div class=\"src\" style=\"text-align:center;margin-top:4px\">Tap the diagram to open it full size</div>",
   "items": [
    {
     "n": "Hub molecules",
     "eq": "glucose 6-phosphate · pyruvate · acetyl-CoA",
     "note": "Acetyl-CoA can't be turned back into glucose (PDC is irreversible), which is why even-chain fatty acids aren't gluconeogenic.",
     "src": "Review sheet appendix"
    }
   ]
  },
  {
   "label": "Pathway · Glycolysis",
   "pathway": true,
   "fig": "<a href=\"img/bc-p87.jpg\" target=\"_blank\" rel=\"noopener\"><img src=\"img/bc-p87.jpg\" alt=\"Glycolysis diagram\" loading=\"lazy\" style=\"width:100%;max-width:860px;display:block;margin:0 auto;border:1px solid var(--line,#e5e5e5);border-radius:8px;background:#fff\"></a><div class=\"src\" style=\"text-align:center;margin-top:4px\">Tap the diagram to open it full size</div>",
   "items": [
    {
     "n": "Net glycolysis",
     "eq": "glucose + 2 NAD⁺ + 2 ADP + 2 Pᵢ → 2 pyruvate + 2 NADH + 2 ATP (net) + 2 H₂O",
     "src": "Review sheet appendix"
    },
    {
     "n": "Irreversible, regulated steps",
     "eq": "hexokinase (1) · PFK-1 (3, committed/rate-limiting) · pyruvate kinase (10)",
     "note": "Added: PFK-1's strongest activator is fructose 2,6-bisphosphate (and AMP); ATP and citrate inhibit. Substrate-level ATP at steps 7 and 10.",
     "src": "Review sheet appendix + Added"
    }
   ]
  },
  {
   "label": "Pathway · Gluconeogenesis",
   "pathway": true,
   "fig": "<a href=\"img/bc-p88.jpg\" target=\"_blank\" rel=\"noopener\"><img src=\"img/bc-p88.jpg\" alt=\"Gluconeogenesis diagram\" loading=\"lazy\" style=\"width:100%;max-width:860px;display:block;margin:0 auto;border:1px solid var(--line,#e5e5e5);border-radius:8px;background:#fff\"></a><div class=\"src\" style=\"text-align:center;margin-top:4px\">Tap the diagram to open it full size</div>",
   "items": [
    {
     "n": "Bypass enzymes",
     "eq": "pyruvate carboxylase + PEPCK (bypass PK) · fructose 1,6-bisphosphatase (bypass PFK-1) · glucose 6-phosphatase (bypass hexokinase)",
     "note": "Correction: glucose 6-phosphatase is in liver AND kidney (ER), not only liver; muscle lacks it. F-1,6-BPase is inhibited by AMP and fructose 2,6-BP (citrate activates).",
     "src": "Review sheet appendix (corrected)"
    }
   ]
  },
  {
   "label": "Pathway · Citric Acid Cycle",
   "pathway": true,
   "fig": "<a href=\"img/bc-p89.jpg\" target=\"_blank\" rel=\"noopener\"><img src=\"img/bc-p89.jpg\" alt=\"Citric acid cycle diagram\" loading=\"lazy\" style=\"width:100%;max-width:860px;display:block;margin:0 auto;border:1px solid var(--line,#e5e5e5);border-radius:8px;background:#fff\"></a><div class=\"src\" style=\"text-align:center;margin-top:4px\">Tap the diagram to open it full size</div>",
   "items": [
    {
     "n": "Per acetyl-CoA",
     "eq": "acetyl-CoA + 3 NAD⁺ + FAD + GDP/ADP + Pᵢ → 2 CO₂ + 3 NADH + FADH₂ + GTP/ATP",
     "note": "Succinyl-CoA synthetase makes GTP in many tissues (ATP in others); the sheet's ox-phos page counts it as GTP. Rate-limiting: isocitrate dehydrogenase.",
     "src": "Review sheet appendix"
    },
    {
     "n": "Mnemonic order",
     "eq": "citrate → isocitrate → α-ketoglutarate → succinyl-CoA → succinate → fumarate → malate → oxaloacetate",
     "src": "Review sheet appendix"
    }
   ]
  },
  {
   "label": "Pathway · Oxidative Phosphorylation",
   "pathway": true,
   "fig": "<a href=\"img/bc-p90.jpg\" target=\"_blank\" rel=\"noopener\"><img src=\"img/bc-p90.jpg\" alt=\"Electron transport chain diagram\" loading=\"lazy\" style=\"width:100%;max-width:860px;display:block;margin:0 auto;border:1px solid var(--line,#e5e5e5);border-radius:8px;background:#fff\"></a><div class=\"src\" style=\"text-align:center;margin-top:4px\">Tap the diagram to open it full size</div>",
   "items": [
    {
     "n": "ATP yield per carrier",
     "eq": "NADH ≈ 2.5 ATP · FADH₂ ≈ 1.5 ATP",
     "src": "Review sheet appendix"
    },
    {
     "n": "ATP per glucose",
     "eq": "≈ 30–32 ATP",
     "note": "Added: the sheet's 32 assumes the malate–aspartate shuttle; with the glycerol-3-phosphate shuttle, cytosolic NADH yields 1.5 ATP each → ~30. O₂ is the final electron acceptor (complex IV → H₂O).",
     "src": "Review sheet appendix + Added"
    }
   ]
  },
  {
   "label": "Pathway · More Metabolic Pathways",
   "pathway": true,
   "fig": "<a href=\"img/bc-p91.jpg\" target=\"_blank\" rel=\"noopener\"><img src=\"img/bc-p91.jpg\" alt=\"Fatty acid synthesis, beta-oxidation, urea cycle and pentose phosphate pathway diagrams\" loading=\"lazy\" style=\"width:100%;max-width:860px;display:block;margin:0 auto;border:1px solid var(--line,#e5e5e5);border-radius:8px;background:#fff\"></a><div class=\"src\" style=\"text-align:center;margin-top:4px\">Tap the diagram to open it full size</div>",
   "items": [
    {
     "n": "β-oxidation of an even C_n fatty acid",
     "eq": "rounds = n/2 − 1 · acetyl-CoA = n/2 · NADH = FADH₂ = n/2 − 1",
     "v": "C16 palmitate: 7 rounds, 8 acetyl-CoA, 7 NADH, 7 FADH₂",
     "src": "Review sheet appendix"
    },
    {
     "n": "Fatty acid synthesis",
     "eq": "acetyl-CoA →(acetyl-CoA carboxylase, rate-limiting) malonyl-CoA; repeat: attach, condense, reduce, dehydrate, reduce (NADPH)",
     "note": "Cytosol. Malonyl-CoA inhibits carnitine acyltransferase I, so synthesis and β-oxidation don't run together.",
     "src": "Review sheet appendix"
    },
    {
     "n": "Urea cycle",
     "eq": "carbamoyl phosphate + ornithine → citrulline (matrix) → argininosuccinate → arginine → urea + ornithine (cytosol)",
     "note": "Liver. Fumarate links to the citric acid cycle.",
     "src": "Review sheet appendix"
    },
    {
     "n": "Pentose phosphate pathway",
     "eq": "glucose 6-P →(G6PD, rate-limiting) → 2 NADPH + CO₂ + ribose 5-P",
     "note": "NADPH for fatty acid synthesis and glutathione reduction; ribose 5-P for nucleotides.",
     "src": "Review sheet appendix"
    }
   ]
  },
  {
   "label": "Khan Academy corrections (what the videos got wrong)",
   "items": [
    {
     "n": "ATP per glucose",
     "eq": "~30–32 (2.5 per NADH, 1.5 per FADH₂)",
     "note": "Khan's cellular respiration, Krebs and ETC videos use 38 (3 and 2); Khan's own later video gives 30–32.",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "TCA carbon fate",
     "eq": "First-turn CO₂ come from oxaloacetate carbons; acetyl carbons are lost in later turns",
     "note": "Khan's citric acid cycle article says they're 'the same carbons that came from' pyruvate.",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "Pentose phosphate (non-oxidative)",
     "eq": "Transketolase: X5P + R5P → S7P (7C) + G3P (3C); transaldolase: S7P + G3P → F6P + E4P",
     "note": "Khan's article describes two R5P making a 10-carbon molecule.",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "Palmitate oxidation",
     "eq": "8 × 10 + 7 × 2.5 + 7 × 1.5 = 108 gross − 2 = 106 net ATP",
     "note": "Khan's video totals 107; old values give 129.",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "5′ cap",
     "eq": "7-methylguanosine joined 5′→5′ by a triphosphate (no free 5′ end)",
     "note": "Khan: capping 'converts this end to a 3′ end'.",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "Standard amino acids",
     "eq": "20 (MCAT); selenocysteine (UGA recoding) is the 21st; pyrrolysine only in some archaea/bacteria",
     "note": "Khan's translation video says 22 standard, 21 in eukaryotes.",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "Phosphoryl donor",
     "eq": "ATP transfers a phosphate to drive coupled reactions",
     "note": "Khan's ATP-transfer video says 'ADP' donates the phosphate.",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "Aldolase",
     "eq": "Mammalian class I: lysine Schiff base; Zn²⁺ is class II (bacteria/fungi)",
     "note": "Khan's aldol-in-metabolism article shows the Zn²⁺ mechanism.",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "D-amino acids",
     "eq": "Proteins use L; free D-serine and D-aspartate act in the brain",
     "note": "Khan: the L form is 'the only form' in the body.",
     "src": "Khan Academy F1–5 review"
    }
   ]
  }
 ]
};
