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
    "How fast a reaction occurs",
    "The number of electrons transferred",
    "The mass of the electrode",
    "How strongly a species wants to GAIN electrons (be reduced): the more positive E°, the stronger the tendency to be reduced (a stronger oxidizing agent)"
   ],
   "a": 3,
   "w": [
    "Kinetics, not potentials.",
    "That's n.",
    "No.",
    "Correct. The lecture framing: 'How badly does something want to be reduced?' E° values are measured relative to the standard hydrogen electrode (0 V)."
   ],
   "h": [
    "Tendency to gain e⁻.",
    "More positive → reduced.",
    "Strong oxidizer."
   ]
  },
  {
   "t": "Galvanic Cells",
   "s": "Passage + Lecture",
   "p": "P1",
   "q": "In the spontaneous Daniell cell, which metal is the cathode and what is E°cell?",
   "c": [
    "Zinc is the cathode; E°cell = −1.10 V",
    "Copper is the cathode (Cu²⁺ has the higher E°, so it's reduced); E°cell = E°cathode − E°anode = 0.34 − (−0.76) = +1.10 V",
    "Copper is the cathode; E°cell = −0.42 V",
    "Zinc is the cathode; E°cell = +0.42 V"
   ],
   "a": 1,
   "w": [
    "That's the reversed (electrolytic) setup.",
    "Correct. 'Let the thing that wants to be reduced get reduced.' Don't flip the sign of E° or multiply it by coefficients; E° is an intensive property.",
    "You subtracted wrong (0.34 − 0.76 isn't the formula here).",
    "Zinc is oxidized."
   ],
   "h": [
    "Higher E° → reduced → cathode.",
    "E°cell = E°cat − E°an.",
    "0.34 + 0.76."
   ]
  },
  {
   "t": "Galvanic Cells",
   "s": "Lecture + Anki deck + Review sheet",
   "q": "Which statement about electrodes is ALWAYS true, in both galvanic and electrolytic cells?",
   "c": [
    "The anode is always negative.",
    "Reduction occurs at the anode.",
    "Electrons flow from cathode to anode.",
    "Oxidation occurs at the ANODE and reduction at the CATHODE ('An Ox, Red Cat'); electrons flow through the wire from anode to cathode (current is defined as flowing the opposite way)"
   ],
   "a": 3,
   "w": [
    "Only in galvanic cells; in electrolytic cells the anode is positive.",
    "Opposite.",
    "Opposite.",
    "Correct. The anode attracts anions; the cathode attracts cations."
   ],
   "h": [
    "An Ox, Red Cat.",
    "Electrons: anode → cathode.",
    "Sign of electrode depends on cell type."
   ]
  },
  {
   "t": "Galvanic Cells",
   "s": "Passage + Lecture correction",
   "p": "P1",
   "q": "What does the salt bridge do?",
   "c": [
    "Lets ions flow to keep each half-cell electrically neutral: anions (NO₃⁻) migrate toward the anode compartment (where Zn²⁺ is being produced) and cations (K⁺) toward the cathode compartment (where Cu²⁺ is being removed). Without it, current stops",
    "Carries electrons between the half-cells",
    "Nothing; it's optional",
    "Supplies extra copper"
   ],
   "a": 0,
   "w": [
    "Correct. (The lecture mentions only anions moving; cations move too, in the opposite direction.)",
    "Electrons travel through the wire only.",
    "The cell stops quickly without it.",
    "No."
   ],
   "h": [
    "Wire: electrons.",
    "Bridge: ions.",
    "Maintain neutrality."
   ]
  },
  {
   "t": "Galvanic Cells",
   "s": "Passage + Lecture",
   "p": "P1",
   "q": "As the Daniell cell runs, what happens to each electrode?",
   "c": [
    "Both electrodes grow.",
    "Neither changes.",
    "The copper electrode dissolves.",
    "The zinc anode loses mass (Zn → Zn²⁺ dissolves) and the copper cathode gains mass (Cu²⁺ is reduced and plates onto it)"
   ],
   "a": 3,
   "w": [
    "Zinc dissolves.",
    "They change.",
    "Copper is deposited.",
    "Correct. [Zn²⁺] rises and [Cu²⁺] falls; as Q grows, the cell voltage gradually drops (Nernst equation)."
   ],
   "h": [
    "Anode oxidized → dissolves.",
    "Cathode: ions plate out.",
    "Zn ↓, Cu ↑."
   ]
  },
  {
   "t": "Thermodynamics of Cells",
   "s": "Lecture + Anki deck + Review sheet",
   "q": "What is ΔG° for the Daniell cell (n = 2, F ≈ 96,500 C/mol)?",
   "c": [
    "+212 kJ",
    "About −212 kJ",
    "−106 kJ",
    "−2.2 kJ"
   ],
   "a": 1,
   "w": [
    "Sign flipped: a positive E° gives a negative ΔG.",
    "Correct. ΔG° = −nFE° = −2 × 96,500 × 1.10 ≈ −212,000 J. E°cell and ΔG° always have opposite signs. (The lecture rounded Faraday's constant to '~95,000'; it's 96,485 C/mol.)",
    "Forgot n = 2.",
    "Units off."
   ],
   "h": [
    "ΔG° = −nFE°.",
    "2 × 96,500 × 1.1.",
    "Opposite sign to E°."
   ]
  },
  {
   "t": "Thermodynamics of Cells",
   "s": "Review sheet + Anki deck",
   "q": "Which row of signs is correct?",
   "c": [
    "Galvanic: E° −, ΔG° +",
    "Electrolytic: E° +, ΔG° −",
    "Galvanic: E°cell +, ΔG° −, K > 1. Electrolytic: E°cell −, ΔG° +, K < 1. Concentration cell (standard state): E° = 0, ΔG° = 0",
    "All cells have E° > 0."
   ],
   "a": 2,
   "w": [
    "Reversed.",
    "Reversed.",
    "Correct. Galvanic = voltaic (same thing). Galvanic: anode (−), cathode (+). Electrolytic: anode (+), cathode (−).",
    "No."
   ],
   "h": [
    "Spontaneous → ΔG < 0 → E > 0.",
    "Electrolytic is the reverse.",
    "Concentration cell: E° = 0."
   ]
  },
  {
   "t": "Electrolytic Cells",
   "s": "Passage + Lecture",
   "p": "P1",
   "q": "A battery forces the Daniell reaction in reverse (Cu → Cu²⁺; Zn²⁺ → Zn). What is E°cell and what must the battery supply?",
   "c": [
    "E°cell = −1.10 V (non-spontaneous, ΔG > 0); the battery must supply more than 1.10 V. Now zinc is the cathode (Zn²⁺ is reduced) and copper is the anode",
    "+1.10 V; nothing",
    "+0.42 V",
    "0 V"
   ],
   "a": 0,
   "w": [
    "Correct. The lecture's framing: 'do the wrong thing with outside help.' The setup is otherwise identical; only spontaneity and the sign of E differ.",
    "That's the spontaneous direction.",
    "No.",
    "No."
   ],
   "h": [
    "Reverse → flip the sign.",
    "Need outside energy.",
    "> 1.10 V."
   ]
  },
  {
   "t": "Electrolytic Cells",
   "s": "Lecture correction",
   "q": "To gold-plate a ring by electrolysis, how should it be connected?",
   "c": [
    "As the CATHODE, in a solution of Au³⁺ ions (often with a gold anode): the external power source drives electrons to the ring, where Au³⁺ is reduced and deposits as gold metal",
    "As the anode, so gold leaves it",
    "It doesn't matter.",
    "As the salt bridge"
   ],
   "a": 0,
   "w": [
    "Correct. Reduction happens at the cathode; metal plates out where reduction occurs. (The lecture mixed up which electrode is which before correcting itself.)",
    "Oxidation at the anode would remove metal from the ring.",
    "It matters.",
    "No."
   ],
   "h": [
    "Plating = reduction.",
    "Reduction at cathode.",
    "Ring = cathode."
   ]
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
    "Cu²⁺/Cu with Ag⁺/Ag",
    "Cu²⁺/Cu with Zn²⁺/Zn",
    "Cu as the anode with Zn²⁺ as the cathode",
    "Zn as the anode with O₂ (acidic) as the cathode: 1.23 − (−0.76) ≈ 1.99 V"
   ],
   "a": 3,
   "w": [
    "0.80 − 0.34 = 0.46 V.",
    "1.10 V.",
    "Non-spontaneous (negative).",
    "Correct. Biggest gap between the highest and lowest E° values."
   ],
   "h": [
    "Largest difference.",
    "Highest E° as cathode.",
    "Lowest E° as anode."
   ]
  },
  {
   "t": "Galvanic Cells",
   "s": "Lecture correction + Passage",
   "p": "P1",
   "q": "The lecture said oxygen has a 'reduction potential of 4.0.' What's the correct statement?",
   "c": [
    "O₂'s reduction potential is 4.0 V.",
    "Oxygen has a negative reduction potential.",
    "O₂ can't be reduced.",
    "4.0 is oxygen's ELECTRONEGATIVITY (Pauling scale), not a reduction potential. O₂'s standard reduction potential (to water, acidic) is about +1.23 V, still high, which is why O₂ is a strong oxidizing agent"
   ],
   "a": 3,
   "w": [
    "That's the electronegativity value (and it's actually fluorine's).",
    "It's strongly positive.",
    "It's reduced to water.",
    "Correct. (Pauling: O = 3.5, F = 4.0.)"
   ],
   "h": [
    "Different scales.",
    "EN vs E°.",
    "O₂ ≈ +1.23 V."
   ]
  },
  {
   "t": "Nernst Equation",
   "s": "Anki deck + Review sheet",
   "q": "What does the Nernst equation describe?",
   "c": [
    "Only standard-state voltage",
    "The rate of electron transfer",
    "Cell voltage under NON-standard conditions: E = E° − (RT/nF) ln Q = E° − (0.0592/n) log Q at 25 °C. As the reaction proceeds, Q increases and E falls; at equilibrium E = 0 and Q = K",
    "The mass of plated metal"
   ],
   "a": 2,
   "w": [
    "That's E° alone.",
    "Not kinetics.",
    "Correct. Equivalent thermodynamic form: ΔG = ΔG° + RT ln Q. A battery 'dies' when it reaches equilibrium.",
    "That's Faraday's law."
   ],
   "h": [
    "Non-standard concentrations.",
    "Q ↑ → E ↓.",
    "E = 0 at equilibrium."
   ]
  },
  {
   "t": "Nernst Equation",
   "s": "Anki deck + Review sheet",
   "q": "Why does a concentration cell (two Cu electrodes in 0.01 M and 1.0 M Cu²⁺) produce a voltage even though E° = 0?",
   "c": [
    "It doesn't.",
    "The concentration difference makes Q ≠ 1, so by the Nernst equation E ≠ 0. Electrons flow from the dilute side (anode, Cu → Cu²⁺) to the concentrated side (cathode, Cu²⁺ → Cu) until the concentrations equalize",
    "Copper has two reduction potentials.",
    "Temperature differences cause it."
   ],
   "a": 1,
   "w": [
    "It does.",
    "Correct. E = 0 − (0.0592/2) log(0.01/1.0) = +0.059 V. Same principle as a neuron's resting membrane potential (the Nernst equation for ions).",
    "Same couple both sides.",
    "Same temperature."
   ],
   "h": [
    "E° = 0 but Q ≠ 1.",
    "Dilute side = anode.",
    "Runs until equal."
   ]
  },
  {
   "t": "Nernst Equation",
   "s": "Anki deck",
   "q": "How does the Nernst equation apply in physiology?",
   "c": [
    "It doesn't.",
    "It gives each ion's EQUILIBRIUM POTENTIAL across a membrane from its inside/outside concentration ratio, e.g., E_K ≈ −90 mV, E_Na ≈ +60 mV; the resting membrane potential (≈ −70 mV) is closest to E_K because the resting membrane is most permeable to K⁺",
    "Only for calcium",
    "It predicts heart rate."
   ],
   "a": 1,
   "w": [
    "It's central to neurophysiology.",
    "Correct. Bio Ch 1/4 tie-in. (The Goldman equation combines several ions.)",
    "Any ion.",
    "No."
   ],
   "h": [
    "Concentration gradient → voltage.",
    "Per-ion equilibrium potential.",
    "Resting ≈ E_K."
   ]
  },
  {
   "t": "Batteries",
   "s": "Review sheet + Anki deck",
   "q": "What happens when a rechargeable battery (e.g., lead–acid or Li-ion) is charged and discharged?",
   "c": [
    "It's always galvanic.",
    "It's always electrolytic.",
    "Discharging: it works as a GALVANIC cell (spontaneous, delivers current). Charging: an outside source drives the reaction backward, so it works as an ELECTROLYTIC cell",
    "Charging creates new electrodes."
   ],
   "a": 2,
   "w": [
    "Only while discharging.",
    "Only while charging.",
    "Correct. The same electrodes switch roles: the anode during discharge becomes the cathode during charging.",
    "The same electrodes are reused."
   ],
   "h": [
    "Discharge = spontaneous.",
    "Charge = forced.",
    "Galvanic ⇄ electrolytic."
   ]
  },
  {
   "t": "Electron Transport Chain",
   "s": "Passage + Lecture",
   "p": "P2",
   "q": "Why do electrons flow spontaneously from NADH toward O₂?",
   "c": [
    "O₂ has the lowest reduction potential.",
    "Each carrier has a HIGHER reduction potential than the one before (NAD⁺ −0.32 → … → O₂ +0.82 V). Every transfer has a positive ΔE and negative ΔG, like a series of small galvanic cells",
    "They're forced by ATP.",
    "Electrons move from high to low reduction potential."
   ],
   "a": 1,
   "w": [
    "O₂ has the highest, so it's the final acceptor.",
    "Correct. Overall ΔE ≈ 0.82 − (−0.32) = 1.14 V → ΔG° = −nFΔE ≈ −220 kJ per NADH (n = 2).",
    "The ETC makes ATP, not the reverse.",
    "Electrons move toward higher reduction potential."
   ],
   "h": [
    "Uphill in E°.",
    "Downhill in ΔG.",
    "O₂ = final acceptor."
   ]
  },
  {
   "t": "Electron Transport Chain",
   "s": "Passage + Lecture",
   "p": "P2",
   "q": "Why does complex II not pump protons, while complexes I, III and IV do?",
   "c": [
    "The jump from FADH₂ (~0 V) to Q (+0.05 V) is too SMALL: tiny ΔE → too little free energy to pump protons against their gradient. The larger jumps (e.g., NADH → Q, cyt c → O₂) release enough energy to couple to pumping",
    "Complex II is broken.",
    "Complex II uses NADH.",
    "Complex II has no electrons."
   ],
   "a": 0,
   "w": [
    "Correct. That's why FADH₂ yields fewer ATP (~1.5) than NADH (~2.5).",
    "It's essential (succinate dehydrogenase, also part of the citric acid cycle).",
    "It uses FADH₂ from succinate → fumarate.",
    "It transfers electrons to Q."
   ],
   "h": [
    "ΔE small → ΔG small.",
    "Not enough to pump.",
    "FADH₂ → fewer ATP."
   ]
  },
  {
   "t": "Electron Transport Chain",
   "s": "Passage + Lecture correction",
   "p": "P2",
   "q": "What happens at complex IV?",
   "c": [
    "Cytochrome c delivers electrons ONE at a time; complex IV holds them until O₂ can be fully reduced by 4 electrons (and 4 H⁺) to 2 H₂O. Reactive oxygen species are side products of leaks, not the intended product",
    "O₂ accepts electrons one at a time and becomes reactive oxygen species as the normal product.",
    "NADH is oxidized there.",
    "Complex IV makes ATP."
   ],
   "a": 0,
   "w": [
    "Correct. Complex IV also pumps protons.",
    "The lecture wrote 'reactive oxygen species' as the product; the normal product is water.",
    "That's complex I.",
    "ATP synthase makes ATP."
   ],
   "h": [
    "Cyt c: 1 e⁻ at a time.",
    "O₂ needs 4 e⁻.",
    "Product: water."
   ]
  },
  {
   "t": "Electron Transport Chain",
   "s": "Passage + Lecture",
   "p": "P2",
   "q": "How does ATP synthase connect to this chapter's thermodynamics?",
   "c": [
    "It makes ATP spontaneously without energy input.",
    "It's an electrolytic cell powered by ATP.",
    "Energy coupling: the favorable (ΔG < 0) electron transfers drive the unfavorable proton pumping (ΔG > 0); then protons flowing back down their gradient (ΔG < 0) power the unfavorable ADP + Pi → ATP (ΔG > 0)",
    "ATP synthase pumps electrons."
   ],
   "a": 2,
   "w": [
    "It needs the proton gradient.",
    "Reverse logic.",
    "Correct. The lecture's 'chain of coupled ΔGs' (chemiosmosis).",
    "It moves protons."
   ],
   "h": [
    "Electron flow → pump protons.",
    "Protons flow back → ATP.",
    "Coupled ΔGs."
   ]
  },
  {
   "t": "Galvanic Cells",
   "s": "Anki deck + Review sheet",
   "q": "What's the difference between electrolytic and metallic conduction?",
   "c": [
    "They're identical.",
    "Metals conduct with ions.",
    "Metallic conduction: current carried by moving ELECTRONS (in wires and electrodes). Electrolytic conduction: current carried by moving IONS (in solutions, molten salts and salt bridges)",
    "Solutions conduct with free electrons."
   ],
   "a": 2,
   "w": [
    "Different carriers.",
    "Electrons.",
    "Correct. A full cell needs both: electrons in the external circuit, ions inside the solutions.",
    "Ions."
   ],
   "h": [
    "Wire: electrons.",
    "Solution: ions.",
    "Both needed."
   ]
  }
 ]
};
