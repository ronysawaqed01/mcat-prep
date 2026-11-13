window.CHAPTER_DATA=window.CHAPTER_DATA||{};
window.CHAPTER_DATA["general-chemistry-12"]={
"P": {
"P1": "A Daniell cell is built with a zinc strip in 1 M Zn(NO₃)₂ and a copper strip in 1 M Cu(NO₃)₂, joined by a wire and a KNO₃ salt bridge. Standard reduction potentials:\nCu²⁺ + 2e⁻ → Cu   E° = +0.34 V\nZn²⁺ + 2e⁻ → Zn   E° = −0.76 V\nAg⁺ + e⁻ → Ag     E° = +0.80 V\nO₂ + 4H⁺ + 4e⁻ → 2 H₂O   E° = +1.23 V\nIn a second setup, a battery is connected to the same two electrodes to drive the reaction in the opposite direction.",
"P2": "In the mitochondrial electron transport chain (ETC), electrons pass through carriers of increasing reduction potential (approximate E°′):\nNAD⁺/NADH −0.32 V; FAD/FADH₂ (in complex II) ≈ 0.0 V; ubiquinone (Q/QH₂) +0.05 V; cytochrome c +0.25 V; O₂/H₂O +0.82 V.\nComplexes I, III and IV pump protons into the intermembrane space; complex II does not. ATP synthase uses the resulting proton gradient to make ATP."
},
"Q": [
{
"t": "Reduction Potential",
"s": "Lecture + Anki deck",
"q": "What does a standard reduction potential (E°) tell you?",
"c": [
"How fast the redox reaction occurs",
"The number of electrons transferred",
"The mass of the electrode that dissolves",
"How strongly a species wants to gain electrons"
],
"a": 3,
"w": [
"Kinetics, not potentials. Kinetics isn't predicted.",
"That's n. No.",
"No. No.",
"Why it's correct: How strongly a species wants to GAIN electrons (be reduced): the more positive E°, the stronger the tendency to be reduced (a stronger oxidizing agent). The lecture framing: 'How badly does something want to be reduced?' E° values are measured relative to the standard hydrogen electrode (0 V)."
],
"h": [
"Tendency to gain e⁻.",
"More positive → reduced.",
"Strong oxidizer."
],
"_fixed": 1
},
{
"t": "Galvanic Cells",
"s": "Passage + Lecture",
"p": "P1",
"q": "In the spontaneous Daniell cell, which metal is the cathode and what is E°cell?",
"c": [
"Zinc; −1.10 V",
"Copper; +1.10 V",
"Copper; +0.42 V",
"Zinc; +1.10 V"
],
"a": 1,
"w": [
"That's the reversed (electrolytic) setup. Zinc is oxidized (anode).",
"Why it's correct: Copper is the cathode (Cu²⁺ has the higher E°, so it's reduced); E°cell = E°cathode − E°anode = 0.34 − (−0.76) = +1.10 V. 'Let the thing that wants to be reduced get reduced.' Don't flip the sign of E° or multiply it by coefficients; E° is an intensive property. E°cell = 0.34 − (−0.76).",
"You subtracted wrong (0.34 − 0.76 isn't the formula here). Arithmetic error.",
"Zinc is oxidized. Zinc is the anode."
],
"h": [
"Higher E° → reduced → cathode.",
"E°cell = E°cat − E°an.",
"0.34 + 0.76."
],
"_fixed": 1
},
{
"t": "Galvanic Cells",
"s": "Lecture + Anki deck + Review sheet",
"q": "Which statement about electrodes is ALWAYS true, in both galvanic and electrolytic cells?",
"c": [
"The anode is always the negative electrode",
"Reduction occurs at the anode",
"Electrons flow from the cathode to the anode",
"Oxidation at the anode, reduction at the cathode"
],
"a": 3,
"w": [
"Only in galvanic cells; in electrolytic cells the anode is positive. Only in galvanic cells.",
"Opposite. Cathode.",
"Opposite. Anode to cathode.",
"Why it's correct: Oxidation occurs at the ANODE and reduction at the CATHODE ('An Ox, Red Cat'); electrons flow through the wire from anode to cathode (current is defined as flowing the opposite way). The anode attracts anions; the cathode attracts cations."
],
"h": [
"An Ox, Red Cat.",
"Electrons: anode → cathode.",
"Sign of electrode depends on cell type."
],
"_fixed": 1
},
{
"t": "Galvanic Cells",
"s": "Passage + Lecture correction",
"p": "P1",
"q": "What does the salt bridge do?",
"c": [
"It lets ions flow to keep each half-cell neutral",
"It carries electrons between the half-cells",
"It supplies the energy that drives the cell",
"It stops all ion movement"
],
"a": 0,
"w": [
"Why it's correct: Lets ions flow to keep each half-cell electrically neutral: anions (NO₃⁻) migrate toward the anode compartment (where Zn²⁺ is being produced) and cations (K⁺) toward the cathode compartment (where Cu²⁺ is being removed). Without it, current stops. (The lecture mentions only anions moving; cations move too, in the opposite direction.)",
"Electrons travel through the wire only. Electrons go through the wire.",
"The cell stops quickly without it. No.",
"No. No."
],
"h": [
"Wire: electrons.",
"Bridge: ions.",
"Maintain neutrality."
],
"_fixed": 1
},
{
"t": "Galvanic Cells",
"s": "Passage + Lecture",
"p": "P1",
"q": "As the Daniell cell runs, what happens to each electrode?",
"c": [
"Both electrodes gain mass as it runs",
"Neither electrode changes",
"The copper electrode dissolves into solution",
"Zn anode loses mass; Cu cathode gains mass"
],
"a": 3,
"w": [
"Zinc dissolves. Zn dissolves.",
"They change. No.",
"Copper is deposited. Zinc dissolves.",
"Why it's correct: The zinc anode loses mass (Zn → Zn²⁺ dissolves) and the copper cathode gains mass (Cu²⁺ is reduced and plates onto it). [Zn²⁺] rises and [Cu²⁺] falls; as Q grows, the cell voltage gradually drops (Nernst equation)."
],
"h": [
"Anode oxidized → dissolves.",
"Cathode: ions plate out.",
"Zn ↓, Cu ↑."
],
"_fixed": 1
},
{
"t": "Thermodynamics of Cells",
"s": "Lecture + Anki deck + Review sheet",
"q": "What is ΔG° for the Daniell cell (n = 2, F ≈ 96,500 C/mol)?",
"c": [
"About +212 kJ",
"About −212 kJ",
"About −106 kJ",
"About −2.2 kJ"
],
"a": 1,
"w": [
"Sign flipped: a positive E° gives a negative ΔG. Sign.",
"Why it's correct: About −212 kJ. ΔG° = −nFE° = −2 × 96,500 × 1.10 ≈ −212,000 J. E°cell and ΔG° always have opposite signs. (The lecture rounded Faraday's constant to '~95,000'; it's 96,485 C/mol.) ΔG° = −nFE° = −2 × 96,500 × 1.10.",
"Forgot n = 2. Used n = 1.",
"Units off. Unit error."
],
"h": [
"ΔG° = −nFE°.",
"2 × 96,500 × 1.1.",
"Opposite sign to E°."
],
"_fixed": 1
},
{
"t": "Thermodynamics of Cells",
"s": "Review sheet + Anki deck",
"q": "Which row of signs is correct?",
"c": [
"Galvanic: E° −, ΔG° +, K < 1",
"Electrolytic: E° +, ΔG° −, K > 1",
"Galvanic: E° +, ΔG° −, K > 1",
"Concentration cell: E° > 0 at standard state"
],
"a": 2,
"w": [
"Reversed. That's electrolytic.",
"Reversed. That's galvanic.",
"Why it's correct: Galvanic: E°cell +, ΔG° −, K > 1. Electrolytic: E°cell −, ΔG° +, K < 1. Concentration cell (standard state): E° = 0, ΔG° = 0. Galvanic = voltaic (same thing). Galvanic: anode (−), cathode (+). Electrolytic: anode (+), cathode (−).",
"No. E° = 0."
],
"h": [
"Spontaneous → ΔG < 0 → E > 0.",
"Electrolytic is the reverse.",
"Concentration cell: E° = 0."
],
"_fixed": 1
},
{
"t": "Electrolytic Cells",
"s": "Passage + Lecture",
"p": "P1",
"q": "A battery forces the Daniell reaction in reverse (Cu → Cu²⁺; Zn²⁺ → Zn). What is E°cell and what must the battery supply?",
"c": [
"−1.10 V; zinc becomes the cathode",
"+1.10 V; nothing changes",
"+0.42 V; copper is the cathode",
"0 V; no reaction"
],
"a": 0,
"w": [
"Why it's correct: E°cell = −1.10 V (non-spontaneous, ΔG > 0); the battery must supply more than 1.10 V. Now zinc is the cathode (Zn²⁺ is reduced) and copper is the anode. The lecture's framing: 'do the wrong thing with outside help.' The setup is otherwise identical; only spontaneity and the sign of E differ.",
"That's the spontaneous direction. Reversed reaction.",
"No. No.",
"No. No."
],
"h": [
"Reverse → flip the sign.",
"Need outside energy.",
"> 1.10 V."
],
"_fixed": 1
},
{
"t": "Electrolytic Cells",
"s": "Lecture correction",
"q": "To gold-plate a ring by electrolysis, how should it be connected?",
"c": [
"As the cathode in Au³⁺ solution",
"As the anode in Au³⁺ solution",
"As the cathode in a NaCl solution",
"With no power source attached"
],
"a": 0,
"w": [
"Why it's correct: As the CATHODE, in a solution of Au³⁺ ions (often with a gold anode): the external power source drives electrons to the ring, where Au³⁺ is reduced and deposits as gold metal. Reduction happens at the cathode; metal plates out where reduction occurs. (The lecture mixed up which electrode is which before correcting itself.)",
"Oxidation at the anode would remove metal from the ring. The anode is oxidized.",
"It matters. Needs gold ions.",
"No. Electrolysis needs power."
],
"h": [
"Plating = reduction.",
"Reduction at cathode.",
"Ring = cathode."
],
"_fixed": 1
},
{
"t": "Electrolytic Cells",
"s": "Anki deck",
"q": "A current of 2.0 A runs for 965 s through molten NaCl. How many moles of Na metal form at the cathode?",
"c": [
"0.020 mol",
"0.010 mol",
"0.040 mol",
"1930 mol"
],
"a": 0,
"w": [
"Correct. Charge = I × t = 2.0 × 965 = 1930 C; mol e⁻ = 1930 / 96,500 = 0.020 mol; Na⁺ + e⁻ → Na, so 0.020 mol Na.",
"That would be for a 2-electron ion.",
"No.",
"That's coulombs, not moles."
],
"h": [
"q = It.",
"mol e⁻ = q/F.",
"1 e⁻ per Na⁺."
]
},
{
"t": "Galvanic Cells",
"s": "Passage",
"p": "P1",
"q": "Which pairing gives the LARGEST standard cell voltage?",
"c": [
"Cu²⁺/Cu with Ag⁺/Ag (Cu anode)",
"Cu²⁺/Cu with Zn²⁺/Zn",
"Cu anode with a Zn²⁺/Zn cathode",
"Zn anode with O₂ (acidic) cathode"
],
"a": 3,
"w": [
"0.80 − 0.34 = 0.46 V. ~0.46 V.",
"1.10 V. 1.10 V.",
"Non-spontaneous (negative). Negative.",
"Why it's correct: Zn as the anode with O₂ (acidic) as the cathode: 1.23 − (−0.76) ≈ 1.99 V. Biggest gap between the highest and lowest E° values. 1.23 − (−0.76) ≈ 1.99 V."
],
"h": [
"Largest difference.",
"Highest E° as cathode.",
"Lowest E° as anode."
],
"_fixed": 1
},
{
"t": "Galvanic Cells",
"s": "Lecture correction + Passage",
"p": "P1",
"q": "The lecture said oxygen has a 'reduction potential of 4.0.' What's the correct statement?",
"c": [
"O₂'s reduction potential is 4.0 V",
"Oxygen has a negative reduction potential",
"O₂ can't be reduced",
"4.0 is O's electronegativity, not E°"
],
"a": 3,
"w": [
"That's the electronegativity value (and it's actually fluorine's). No.",
"It's strongly positive. Positive.",
"It's reduced to water. It's the final acceptor.",
"Why it's correct: 4.0 is oxygen's ELECTRONEGATIVITY (Pauling scale), not a reduction potential. O₂'s standard reduction potential (to water, acidic) is about +1.23 V, still high, which is why O₂ is a strong oxidizing agent. (Pauling: O = 3.5, F = 4.0.) O₂'s E° ≈ +1.23 V (acid), +0.82 V at pH 7."
],
"h": [
"Different scales.",
"EN vs E°.",
"O₂ ≈ +1.23 V."
],
"_fixed": 1
},
{
"t": "Nernst Equation",
"s": "Anki deck + Review sheet",
"q": "What does the Nernst equation describe?",
"c": [
"Only the standard-state voltage",
"The rate of electron transfer at an electrode",
"Cell voltage under non-standard conditions",
"The mass of metal deposited"
],
"a": 2,
"w": [
"That's E° alone. That's E°.",
"Not kinetics. No.",
"Why it's correct: Cell voltage under NON-standard conditions: E = E° − (RT/nF) ln Q = E° − (0.0592/n) log Q at 25 °C. As the reaction proceeds, Q increases and E falls; at equilibrium E = 0 and Q = K. Equivalent thermodynamic form: ΔG = ΔG° + RT ln Q. A battery 'dies' when it reaches equilibrium.",
"That's Faraday's law. Faraday's law."
],
"h": [
"Non-standard concentrations.",
"Q ↑ → E ↓.",
"E = 0 at equilibrium."
],
"_fixed": 1
},
{
"t": "Nernst Equation",
"s": "Anki deck + Review sheet",
"q": "Why does a concentration cell (two Cu electrodes in 0.01 M and 1.0 M Cu²⁺) produce a voltage even though E° = 0?",
"c": [
"It doesn't produce any voltage",
"Q ≠ 1, so E ≠ 0",
"The two electrodes are different metals",
"E° is large for copper"
],
"a": 1,
"w": [
"It does. It does.",
"Why it's correct: The concentration difference makes Q ≠ 1, so by the Nernst equation E ≠ 0. Electrons flow from the dilute side (anode, Cu → Cu²⁺) to the concentrated side (cathode, Cu²⁺ → Cu) until the concentrations equalize. E = 0 − (0.0592/2) log(0.01/1.0) = +0.059 V. Same principle as a neuron's resting membrane potential (the Nernst equation for ions).",
"Same couple both sides. Same metal.",
"Same temperature. E° = 0."
],
"h": [
"E° = 0 but Q ≠ 1.",
"Dilute side = anode.",
"Runs until equal."
],
"_fixed": 1
},
{
"t": "Nernst Equation",
"s": "Anki deck",
"q": "How does the Nernst equation apply in physiology?",
"c": [
"It doesn't apply to physiology",
"It gives each ion's equilibrium potential",
"It gives the speed of an action potential",
"It gives membrane capacitance"
],
"a": 1,
"w": [
"It's central to neurophysiology. It does.",
"Why it's correct: It gives each ion's EQUILIBRIUM POTENTIAL across a membrane from its inside/outside concentration ratio, e.g., E_K ≈ −90 mV, E_Na ≈ +60 mV; the resting membrane potential (≈ −70 mV) is closest to E_K because the resting membrane is most permeable to K⁺. Bio Ch 1/4 tie-in. (The Goldman equation combines several ions.)",
"Any ion. No.",
"No. No."
],
"h": [
"Concentration gradient → voltage.",
"Per-ion equilibrium potential.",
"Resting ≈ E_K."
],
"_fixed": 1
},
{
"t": "Batteries",
"s": "Review sheet + Anki deck",
"q": "What happens when a rechargeable battery (e.g., lead–acid or Li-ion) is charged and discharged?",
"c": [
"It's always a galvanic cell",
"It's always an electrolytic cell",
"Galvanic when discharging; electrolytic when charging",
"It's neither type of cell"
],
"a": 2,
"w": [
"Only while discharging. No.",
"Only while charging. No.",
"Why it's correct: Discharging: it works as a GALVANIC cell (spontaneous, delivers current). Charging: an outside source drives the reaction backward, so it works as an ELECTROLYTIC cell. The same electrodes switch roles: the anode during discharge becomes the cathode during charging.",
"The same electrodes are reused. No."
],
"h": [
"Discharge = spontaneous.",
"Charge = forced.",
"Galvanic ⇄ electrolytic."
],
"_fixed": 1
},
{
"t": "Electron Transport Chain",
"s": "Passage + Lecture",
"p": "P2",
"q": "Why do electrons flow spontaneously from NADH toward O₂?",
"c": [
"O₂ has the lowest reduction potential",
"Each carrier has a higher reduction potential",
"NADH has the highest reduction potential",
"Electrons flow randomly"
],
"a": 1,
"w": [
"O₂ has the highest, so it's the final acceptor. Highest.",
"Why it's correct: Each carrier has a HIGHER reduction potential than the one before (NAD⁺ −0.32 → … → O₂ +0.82 V). Every transfer has a positive ΔE and negative ΔG, like a series of small galvanic cells. Overall ΔE ≈ 0.82 − (−0.32) = 1.14 V → ΔG° = −nFΔE ≈ −220 kJ per NADH (n = 2).",
"The ETC makes ATP, not the reverse. Lowest.",
"Electrons move toward higher reduction potential. No."
],
"h": [
"Uphill in E°.",
"Downhill in ΔG.",
"O₂ = final acceptor."
],
"_fixed": 1
},
{
"t": "Electron Transport Chain",
"s": "Passage + Lecture",
"p": "P2",
"q": "Why does complex II not pump protons, while complexes I, III and IV do?",
"c": [
"The FADH₂ → Q gap is too small",
"Complex II isn't in the membrane",
"Complex II pumps protons inward",
"FADH₂ carries no electrons"
],
"a": 0,
"w": [
"Why it's correct: The jump from FADH₂ (~0 V) to Q (+0.05 V) is too SMALL: tiny ΔE → too little free energy to pump protons against their gradient. The larger jumps (e.g., NADH → Q, cyt c → O₂) release enough energy to couple to pumping. That's why FADH₂ yields fewer ATP (~1.5) than NADH (~2.5).",
"It's essential (succinate dehydrogenase, also part of the citric acid cycle). It is.",
"It uses FADH₂ from succinate → fumarate. No.",
"It transfers electrons to Q. It does."
],
"h": [
"ΔE small → ΔG small.",
"Not enough to pump.",
"FADH₂ → fewer ATP."
],
"_fixed": 1
},
{
"t": "Electron Transport Chain",
"s": "Passage + Lecture correction",
"p": "P2",
"q": "What happens at complex IV?",
"c": [
"O₂ is reduced by 4 e⁻ and 4 H⁺ to water",
"O₂ is oxidized to ozone by cytochrome c",
"ATP is made directly by the complex",
"NADH donates electrons directly"
],
"a": 0,
"w": [
"Why it's correct: Cytochrome c delivers electrons ONE at a time; complex IV holds them until O₂ can be fully reduced by 4 electrons (and 4 H⁺) to 2 H₂O. Reactive oxygen species are side products of leaks, not the intended product. Complex IV also pumps protons.",
"The lecture wrote 'reactive oxygen species' as the product; the normal product is water. Reduced.",
"That's complex I. ATP synthase.",
"ATP synthase makes ATP. Complex I."
],
"h": [
"Cyt c: 1 e⁻ at a time.",
"O₂ needs 4 e⁻.",
"Product: water."
],
"_fixed": 1
},
{
"t": "Electron Transport Chain",
"s": "Passage + Lecture",
"p": "P2",
"q": "How does ATP synthase connect to this chapter's thermodynamics?",
"c": [
"It makes ATP with no energy input needed",
"It's an electrolytic cell powered by ATP",
"Electron flow drives proton pumping, which drives ATP synthesis",
"It's unrelated to the ETC"
],
"a": 2,
"w": [
"It needs the proton gradient. Driven by the gradient.",
"Reverse logic. No.",
"Why it's correct: Energy coupling: the favorable (ΔG < 0) electron transfers drive the unfavorable proton pumping (ΔG > 0); then protons flowing back down their gradient (ΔG < 0) power the unfavorable ADP + Pi → ATP (ΔG > 0). The lecture's 'chain of coupled ΔGs' (chemiosmosis).",
"It moves protons. Coupled."
],
"h": [
"Electron flow → pump protons.",
"Protons flow back → ATP.",
"Coupled ΔGs."
],
"_fixed": 1
},
{
"t": "Galvanic Cells",
"s": "Anki deck + Review sheet",
"q": "What's the difference between electrolytic and metallic conduction?",
"c": [
"They are identical processes",
"Metals conduct current by moving ions",
"Metals move electrons; electrolytes move ions",
"Electrolytes conduct current by moving electrons"
],
"a": 2,
"w": [
"Different carriers. No.",
"Electrons. Electrons.",
"Why it's correct: Metallic conduction: current carried by moving ELECTRONS (in wires and electrodes). Electrolytic conduction: current carried by moving IONS (in solutions, molten salts and salt bridges). A full cell needs both: electrons in the external circuit, ions inside the solutions.",
"Ions. Ions."
],
"h": [
"Wire: electrons.",
"Solution: ions.",
"Both needed."
],
"_fixed": 1
},
{
"t": "Batteries",
"s": "Khan Academy gap check",
"q": "When a car's lead-acid battery is RECHARGED, how does it function?",
"c": [
"It can't be recharged because PbSO₄ is insoluble",
"As an electrolytic cell",
"As a galvanic cell with ΔG < 0",
"As a concentration cell with identical electrodes"
],
"a": 1,
"w": [
"PbSO₄ stays on the electrodes, which allows recharging.",
"Why it's correct: Discharging: a galvanic cell (spontaneous, ΔG < 0, E° > 0), with Pb oxidized at the anode and PbO₂ reduced at the cathode, both forming PbSO₄. Recharging: an external voltage drives the nonspontaneous reverse reaction, so it acts as an electrolytic cell. Ni-Cd batteries are also rechargeable. In both modes oxidation occurs at the anode.",
"Recharging is nonspontaneous (ΔG > 0).",
"Its electrodes and reactions differ."
],
"h": [
"External power.",
"Reverse of discharge."
]
}
]
};
