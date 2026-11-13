window.CHAPTER_DATA=window.CHAPTER_DATA||{};
window.CHAPTER_DATA["biochemistry-07"]={
"P": {
"P1": "The coding strand of a short gene segment reads 5′-ATG GAA GTT TAC TGG-3′. During processing in a eukaryotic cell, its pre-mRNA receives a 5′ cap and a poly-A tail, and two of its four exons can be combined in different ways in different tissues.",
"P2": "Four point mutations are found in a patient's β-globin gene. Mutation A changes a GAG codon to GAA. Mutation B changes GAG to GTG (the classic sickle-cell change, Glu6Val). Mutation C changes a TAC codon to TAG. Mutation D deletes one base in codon 10."
},
"Q": [
{
"t": "Central Dogma",
"s": "Lecture + Anki deck + Review sheet",
"q": "Which statement about the central dogma and RNA types is correct?",
"c": [
"Translation: DNA → RNA; rRNA carries codons",
"Transcription: RNA → protein; rRNA carries amino acids",
"Transcription: DNA → RNA; tRNA carries amino acids",
"Translation: RNA → DNA; tRNA forms ribosomes"
],
"a": 2,
"w": [
"That's transcription. Translation is RNA → protein.",
"That's tRNA. No.",
"Why it's correct: DNA →(replication) DNA; DNA →(TRANSCRIPTION) RNA; RNA →(TRANSLATION) protein. mRNA carries codons; tRNA carries amino acids and recognizes codons with its ANTICODON; rRNA forms the ribosome and catalyzes peptide bonds (a ribozyme). RNA differs from DNA: ribose, uracil, usually single-stranded.",
"That's rRNA. rRNA forms ribosomes."
],
"h": [
"Transcription → RNA.",
"Translation → protein.",
"Three RNA jobs."
],
"_fixed": 1
},
{
"t": "Transcription",
"s": "Passage + Lecture + Anki deck",
"p": "P1",
"q": "What mRNA is produced from the coding strand 5′-ATG GAA GTT TAC TGG-3′?",
"c": [
"3′-UAC CUU CAA AUG ACC-5′",
"5′-TAC CTT CAA ATG ACC-3′",
"5′-AUG GAA GUU UAC UGG-3′",
"5′-UGG UAC GUU GAA AUG-3′"
],
"a": 2,
"w": [
"That's the template strand's complement written in RNA, oriented backward relative to the coding strand. That's complementary to the coding strand.",
"That's DNA (template complement). DNA, not RNA.",
"Why it's correct: 5′-AUG GAA GUU UAC UGG-3′: the mRNA matches the CODING strand (U replacing T) and is complementary to the TEMPLATE strand. RNA polymerase reads the template 3′ → 5′ and builds mRNA 5′ → 3′.",
"Reversed. Reversed order."
],
"h": [
"Coding strand = mRNA sequence.",
"T → U.",
"Same direction."
],
"_fixed": 1
},
{
"t": "Genetic Code",
"s": "Passage + Anki deck",
"p": "P1",
"q": "Using the mRNA AUG GAA GUU UAC UGG, what is the first amino acid, and what does AUG also signal?",
"c": [
"Valine; the signal to stop translation",
"Methionine; the start of translation",
"Leucine; nothing special",
"Glycine; the signal for splicing"
],
"a": 1,
"w": [
"No. No.",
"Why it's correct: METHIONINE: AUG is the START codon (fMet in prokaryotes). The sequence encodes Met-Glu-Val-Tyr-Trp. ",
"No. No.",
"No. No."
],
"h": [
"AUG.",
"Start.",
"Met."
],
"_fixed": 1
},
{
"t": "Genetic Code",
"s": "Lecture + Anki deck + Review sheet",
"q": "Which statement about the genetic code is correct?",
"c": [
"Each amino acid has exactly one codon",
"It's degenerate; wobble at the third base",
"There are only 20 codons",
"Stop codons encode methionine"
],
"a": 1,
"w": [
"Several. Most have several.",
"Why it's correct: The code is DEGENERATE (most amino acids have several codons), and the variation is usually in the THIRD (WOBBLE) position, so many third-base mutations are silent. It is unambiguous (each codon → one amino acid) and nearly universal. 64 codons: 61 sense + 3 stop (UAA, UAG, UGA: 'U Are Away, U Are Gone, U Go Away').",
"64. 64.",
"No amino acid. No amino acid."
],
"h": [
"64 codons.",
"Third position.",
"Degenerate."
],
"_fixed": 1
},
{
"t": "Mutations",
"s": "Passage + Lecture + Anki deck",
"p": "P2",
"q": "Which mutation is SILENT?",
"c": [
"Mutation A",
"Mutation B",
"Mutation C",
"Mutation D"
],
"a": 0,
"w": [
"Why it's correct: MUTATION A (GAG → GAA): both codons encode GLUTAMATE, so the protein is unchanged (third-position/wobble change). ",
"Changes Glu → Val. Missense.",
"Creates a stop. Nonsense.",
"Frameshift. Frameshift."
],
"h": [
"Same amino acid.",
"Third base.",
"GAG and GAA = Glu."
],
"_fixed": 1
},
{
"t": "Mutations",
"s": "Passage + Lecture correction",
"p": "P2",
"q": "Mutation B causes sickle-cell disease. What kind of mutation is it, and how is it written?",
"c": [
"Nonsense; V6E",
"Frameshift; E6fs",
"Silent; E6E",
"Missense; E6V"
],
"a": 3,
"w": [
"The lecture wrote 'V6E'; the convention is original amino acid → position → new amino acid, so sickle cell is E6V. Not a stop codon; notation reversed.",
"One base substituted. Single base change.",
"Changes the protein. Amino acid changes.",
"Why it's correct: MISSENSE: GAG → GTG replaces GLUTAMATE (charged, hydrophilic) with VALINE (nonpolar) at position 6, written E6V (Glu6Val); the hydrophobic patch makes deoxyhemoglobin polymerize. Swapping a charged residue for a nonpolar one is a drastic missense change; Val → Leu would be conservative."
],
"h": [
"Different amino acid.",
"Original-position-new.",
"E6V."
],
"_fixed": 1
},
{
"t": "Mutations",
"s": "Passage + Lecture + Anki deck",
"p": "P2",
"q": "What type is Mutation C (TAC → TAG in the coding strand), and Mutation D?",
"c": [
"Both are silent",
"Both are frameshifts",
"C: missense; D: silent",
"C: nonsense; D: frameshift"
],
"a": 3,
"w": [
"No. No.",
"C is a substitution. C is a point change.",
"C introduces a stop. UAG is a stop.",
"Why it's correct: C is a NONSENSE mutation (UAC → UAG, a STOP codon, giving a TRUNCATED protein). D is a FRAMESHIFT (a deletion not in a multiple of 3 changes every downstream codon), usually devastating. A deletion of exactly 3 bases (one codon), like CFTR ΔF508 (loss of one Phe), keeps the frame; that protein misfolds and is degraded."
],
"h": [
"UAG = stop.",
"Delete 1 base → shift.",
"Truncated vs scrambled."
],
"_fixed": 1
},
{
"t": "Transcription",
"s": "Lecture + Anki deck + Review sheet",
"q": "Which RNA polymerase makes each RNA in eukaryotes, and where does Pol II bind?",
"c": [
"Pol I makes mRNA; binds the TATA box",
"Pol II makes mRNA; binds the TATA box",
"Pol III makes mRNA; binds enhancers",
"Pol II makes mRNA; binds the stop codon"
],
"a": 1,
"w": [
"rRNA. Pol I = rRNA.",
"Why it's correct: Pol I: rRNA (nucleolus); Pol II: mRNA (hnRNA); Pol III: tRNA (and 5S rRNA). Pol II binds the PROMOTER at the TATA BOX (~25 bp upstream), with help from TRANSCRIPTION FACTORS. Unlike DNA polymerase, RNA polymerase needs no primer. Enhancers (distant DNA sites) bind activators to boost transcription.",
"tRNA. Pol III = tRNA.",
"Promoter. Promoter."
],
"h": [
"1-2-3: r, m, t.",
"TATA box.",
"Transcription factors."
],
"_fixed": 1
},
{
"t": "Processing",
"s": "Passage + Lecture + Anki deck",
"p": "P1",
"q": "Which modifications turn eukaryotic pre-mRNA (hnRNA) into mature mRNA?",
"c": [
"5′ cap, 3′ poly-A tail and splicing",
"3′ cap, 5′ poly-A tail and splicing",
"No modifications are needed",
"Exons are removed and introns joined"
],
"a": 0,
"w": [
"Why it's correct: A 5′ CAP (7-methylguanosine), a 3′ POLY-A TAIL (stability, export), and SPLICING by the spliceosome: INTRONS removed, EXONS joined. ALTERNATIVE SPLICING lets one gene make several proteins. Prokaryotes don't splice (and transcribe/translate simultaneously).",
"Reversed ends. Reversed ends.",
"Several. Required.",
"Introns removed. Introns removed."
],
"h": [
"Cap 5′, tail 3′.",
"Introns out.",
"Alternative splicing."
],
"_fixed": 1
},
{
"t": "Translation",
"s": "Lecture + Anki deck + Review sheet",
"q": "How does translation initiation differ in prokaryotes and eukaryotes?",
"c": [
"Initiation is identical in both",
"Prokaryotes use 80S ribosomes; eukaryotes 70S",
"Eukaryotes use Shine–Dalgarno; prokaryotes use caps",
"Shine–Dalgarno in prokaryotes; 5′ cap in eukaryotes"
],
"a": 3,
"w": [
"Different. Different.",
"70S. 70S.",
"5′ cap. Prokaryotes.",
"Why it's correct: PROKARYOTES: the 30S subunit binds the SHINE–DALGARNO sequence and places fMet-tRNA at the start codon (70S ribosome). EUKARYOTES: the 40S subunit binds the 5′ CAP and scans to AUG, placing Met-tRNA in the P site (80S ribosome). The large subunit then joins to form the initiation complex. Some antibiotics target the 70S ribosome selectively."
],
"h": [
"Shine–Dalgarno vs cap.",
"fMet vs Met.",
"70S vs 80S."
],
"_fixed": 1
},
{
"t": "Translation",
"s": "Lecture + Anki deck + Review sheet",
"q": "Which statement about elongation and termination is correct?",
"c": [
"tRNA enters A site; peptide moves from P",
"The peptide stays on the A-site tRNA",
"tRNAs enter at the E site",
"Termination needs a special tRNA"
],
"a": 0,
"w": [
"Why it's correct: A charged tRNA enters the A SITE; the growing chain on the P-site tRNA is transferred to the A-site amino acid (peptide bond, catalyzed by rRNA); the ribosome translocates (A → P, P → E), and the empty tRNA exits from the E SITE. At a STOP codon, a RELEASE FACTOR binds the A site, water hydrolyzes the chain off, and the ribosome dissociates. 'APE': arrive, peptide, exit. The protein is built N → C.",
"It moves. It's transferred, then translocated.",
"Enter at A. Exit.",
"Release factor. Release factors."
],
"h": [
"A-P-E.",
"Transfer to A.",
"Release factor at stop."
],
"_fixed": 1
},
{
"t": "Translation",
"s": "Anki deck + Review sheet",
"q": "Which is a POST-TRANSLATIONAL modification?",
"c": [
"Adding a poly-A tail",
"Phosphorylation",
"Splicing out introns",
"Adding a 5′ cap"
],
"a": 1,
"w": [
"Post-transcriptional. Post-transcriptional.",
"Why it's correct: Phosphorylation, glycosylation, carboxylation, prenylation, cleavage of signal sequences, and folding by CHAPERONES / assembly of quaternary structure. ",
"Post-transcriptional. Post-transcriptional.",
"Post-transcriptional. Post-transcriptional."
],
"h": [
"After translation.",
"Protein changes.",
"Not mRNA processing."
],
"_fixed": 1
},
{
"t": "Gene Regulation",
"s": "Lecture correction + Anki deck + Review sheet",
"q": "Which statement about operons is correct?",
"c": [
"Lac is inducible; trp is repressible",
"Operons are common in eukaryotes",
"Lac is repressible; trp is inducible",
"Both lac and trp are inducible"
],
"a": 0,
"w": [
"Why it's correct: Operons are PROKARYOTIC clusters of genes under one promoter, transcribed as one mRNA (Jacob–Monod model). The lac operon is INDUCIBLE (normally OFF; lactose/allolactose pulls the repressor off); the trp operon is REPRESSIBLE (normally ON; tryptophan acts as a corepressor to shut it off). The lac operon is also boosted by CAP–cAMP when glucose is low (positive control).",
"The lecture grouped operons under eukaryotes; they're a prokaryotic system. Eukaryotes regulate with transcription factors, enhancers and chromatin. Prokaryotic.",
"Inducible. Reversed.",
"Repressible. Trp is repressible."
],
"h": [
"Prokaryotes.",
"Lac: on with inducer.",
"Trp: off with corepressor."
],
"_fixed": 1
},
{
"t": "Gene Regulation",
"s": "Anki deck + Review sheet",
"q": "How do eukaryotes increase transcription of a specific gene?",
"c": [
"By grouping related genes into operons",
"By methylating the promoter",
"Transcription factors at promoters and enhancers",
"By removing the TATA box from the promoter"
],
"a": 2,
"w": [
"Prokaryotic. Prokaryotic.",
"That silences. Silences.",
"Why it's correct: TRANSCRIPTION FACTORS bind PROMOTERS and ENHANCERS (which can be far away, upstream or downstream) and recruit RNA polymerase II; histone acetylation (open chromatin) also boosts expression. Gene amplification (duplication) is another strategy.",
"No. Needed."
],
"h": [
"Transcription factors.",
"Enhancers.",
"Open chromatin."
],
"_fixed": 1
},
{
"t": "RNA interference",
"s": "Khan Academy gap check",
"q": "How do microRNAs (miRNAs) typically regulate gene expression?",
"c": [
"They encode small regulatory proteins",
"They splice introns out of pre-mRNA",
"They silence target mRNAs",
"They bind promoters to start transcription"
],
"a": 2,
"w": [
"miRNAs are noncoding; they act as RNA.",
"Splicing is done by the spliceosome (snRNAs).",
"Why it's correct: miRNAs (~22 nt, from noncoding RNA genes, processed by Dicer) load into RISC and base-pair imperfectly with 3′ UTRs of target mRNAs, repressing translation or destabilizing the mRNA. siRNAs pair perfectly and direct cleavage. Both are post-transcriptional regulation, and many noncoding RNAs regulate gene expression.",
"They act after transcription, on mRNA."
],
"h": [
"Post-transcriptional.",
"RISC."
]
},
{
"t": "Genetic Code",
"s": "Khan Academy F1–5 review",
"q": "Humans incorporate selenocysteine, the '21st amino acid,' into a few proteins. How is it encoded?",
"c": [
"By modifying cysteine after translation",
"By a four-base codon read by a special tRNA",
"By an AUG codon in a special context",
"A recoded UGA codon"
],
"a": 3,
"w": [
"It's built on its own tRNA, from serine, during translation.",
"The code stays triplet; a UGA stop codon is reinterpreted.",
"AUG encodes methionine (start).",
"Why it's correct: A SECIS element in the mRNA plus a dedicated tRNA^Sec lets the ribosome read UGA (normally stop) as selenocysteine, which is built on its tRNA from serine. Pyrrolysine (the 22nd) is used only by some archaea and bacteria. For the MCAT, the standard set is 20 amino acids encoded by 61 sense codons. (Khan's translation video lists 22 standard amino acids with 21 in eukaryotes, which muddles this.)"
],
"h": [
"A stop codon.",
"SECIS element."
]
}
]
};
