window.CHAPTER_DATA=window.CHAPTER_DATA||{};
window.CHAPTER_DATA["physics-06"]={
"P": {
"P1": "A 12 V battery with negligible internal resistance is connected to a 2 Ω resistor (R₁) in series with a parallel combination of a 6 Ω resistor (R₂) and a 3 Ω resistor (R₃).",
"P2": "A defibrillator charges a 100 μF capacitor to 2,000 V and then discharges it through the patient's chest, which has an effective resistance of about 50 Ω. Engineers are considering inserting a dielectric (κ = 3) between the capacitor plates without changing the plate area or separation."
},
"Q": [
{
"t": "Current",
"s": "Kaplan + Anki deck + Review sheet",
"q": "By convention, in which direction does current flow in a circuit, and what actually moves in a metal wire?",
"c": [
"From + to −; protons carry the current",
"From − to +; that is also the electrons' direction",
"From + to −; electrons move the opposite way",
"From − to +; protons move the same way"
],
"a": 2,
"w": [
"Electrons, not protons, move in metallic conduction.",
"Conventional current is defined as + → −; electrons move − → +.",
"Why it's correct: Conventional current is defined as the flow of POSITIVE charge from high potential (+ terminal) to low potential (− terminal). In metals, electrons (negative) actually drift from low to high potential. I = Q/Δt (1 A = 1 C/s).",
"Protons are fixed in the metal lattice."
],
"h": [
"Conventional = positive-charge flow.",
"Electrons are the real carriers in metals."
]
},
{
"t": "Conduction",
"s": "Review sheet + Ace the MCAT",
"q": "Current in saltwater or in the blood is carried mainly by:",
"c": [
"Protons hopping between water molecules alone",
"Dissolved ions moving in the electric field",
"Photons absorbed by the solution",
"Free electrons in the liquid"
],
"a": 1,
"w": [
"Ions of all kinds carry the charge, not just H⁺.",
"Why it's correct: Electrolytic conduction is the movement of ions (Na⁺, Cl⁻, K⁺) in an electric field. Metallic conduction is the movement of free electrons. Ace: river water with ions is a good conductor, which is why electrical safety around water matters.",
"Photons don't carry electric current.",
"Liquids like saltwater carry current through ions, not free electrons."
],
"h": [
"Electrolytic vs metallic.",
"What's dissolved in saline?"
]
},
{
"t": "Ohm's law",
"s": "Ace the MCAT + Science Simplified circuit videos",
"q": "A 12 V battery is connected across a 4 Ω resistor. What current flows, and how much power is dissipated?",
"c": [
"3 A; 12 W",
"48 A; 576 W",
"0.33 A; 4 W",
"3 A; 36 W"
],
"a": 3,
"w": [
"This uses P = I × R (3 × 4); power is IV.",
"This multiplies V by R instead of dividing.",
"This inverts Ohm's law (R/V).",
"Why it's correct: I = V/R = 12/4 = 3 A. P = IV = 3 × 12 = 36 W (also I²R = 9 × 4 or V²/R = 144/4). These are Ace's worked numbers."
],
"h": [
"I = V/R.",
"P = IV."
]
},
{
"t": "Ohm's law",
"s": "Science Simplified circuit videos (Science Simplified)",
"q": "For a fixed battery voltage, what happens to the current if the resistance in a simple circuit is doubled?",
"c": [
"It is halved",
"It doubles",
"It stays the same",
"It quadruples"
],
"a": 0,
"w": [
"Why it's correct: I = V/R with V fixed → I ∝ 1/R. Science Simplified's key point: the battery sets V. R is set by geometry and material (ρL/A), not by V or I. Changing R changes the current.",
"Current is inversely proportional to resistance.",
"Only V is fixed; I adjusts to V/R.",
"That would be an inverse-square relationship, which Ohm's law is not."
],
"h": [
"I = V/R.",
"V is fixed."
]
},
{
"t": "Resistivity",
"s": "Ace the MCAT + Kaplan + Anki deck",
"q": "A wire is replaced by one of the same material that is twice as long and has twice the diameter. How does the resistance change?",
"c": [
"It stays the same",
"It is halved",
"It doubles",
"It quadruples"
],
"a": 1,
"w": [
"Diameter enters squared, so it outweighs length.",
"Why it's correct: R = ρL/A, and A = π(d/2)² ∝ d². Doubling L gives ×2; doubling d gives A ×4 → R ÷4. Net: 2/4 = 1/2. (Ace: longer wire → more R; thicker wire → less R.)",
"This ignores the larger cross-sectional area.",
"Both changes were multiplied the wrong way."
],
"h": [
"R = ρL/A.",
"A ∝ d²."
]
},
{
"t": "Resistivity",
"s": "Ace the MCAT (Resistance in Circuits)",
"q": "For a typical metal conductor, how does resistance change as temperature increases, and how do semiconductors differ?",
"c": [
"Both: resistance falls",
"Both: resistance stays constant",
"Metals: resistance rises; semiconductors: it usually falls",
"Metals: resistance falls; semiconductors: it rises"
],
"a": 2,
"w": [
"Metals' resistance increases with temperature.",
"Resistivity is temperature-dependent.",
"Why it's correct: In metals, hotter lattices vibrate more, scattering electrons, so ρ and R rise ('hot = more resistance', per Ace). In semiconductors, heat frees more charge carriers, so resistance typically DROPS. Conductance = 1/R.",
"This is reversed for both."
],
"h": [
"Lattice vibrations scatter electrons.",
"Semiconductors gain carriers when hot."
]
},
{
"t": "Series & parallel",
"s": "Science Simplified circuit videos + Kaplan + Anki deck",
"q": "Passage: what is the equivalent resistance of the whole circuit?",
"c": [
"4 Ω",
"9 Ω",
"11 Ω",
"1.5 Ω"
],
"a": 0,
"w": [
"Why it's correct: Parallel: 1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 → R_p = 2 Ω (shortcut: product/sum = 18/9 = 2). Series with R₁: 2 + 2 = 4 Ω. A parallel combination is always smaller than its smallest branch.",
"This adds R₂ and R₃ (which are actually in parallel) and ignores R₁.",
"This adds all three as if they were in series.",
"This puts all three in parallel."
],
"h": [
"Combine the parallel pair first.",
"Product over sum."
],
"p": "P1"
},
{
"t": "Series & parallel",
"s": "Science Simplified circuit videos (Advanced Circuit Analysis)",
"q": "Passage: what is the current through R₁, and what is the voltage across it?",
"c": [
"2 A; 4 V",
"6 A; 12 V",
"1 A; 2 V",
"3 A; 6 V"
],
"a": 3,
"w": [
"This assumes the current through R₁ splits like the parallel branches.",
"R₁ doesn't get the full battery voltage; it shares the voltage with the parallel block.",
"This uses I through the 6 Ω branch, not the total.",
"Why it's correct: I_total = V/R_eq = 12/4 = 3 A. All of it flows through R₁ (in series with the battery). V₁ = IR₁ = 3 × 2 = 6 V. The parallel block gets the remaining 12 − 6 = 6 V (the loop rule)."
],
"h": [
"I_total = V/R_eq.",
"Series elements share current."
],
"p": "P1"
},
{
"t": "Series & parallel",
"s": "Science Simplified circuit videos (Advanced Circuit Analysis)",
"q": "Passage: how does the 3 A total current split between R₂ (6 Ω) and R₃ (3 Ω)?",
"c": [
"1 A through R₂, 2 A through R₃",
"2 A through R₂, 1 A through R₃",
"3 A through each",
"1.5 A through each"
],
"a": 0,
"w": [
"Why it's correct: Both branches have 6 V across them (parallel elements share voltage). I₂ = 6/6 = 1 A and I₃ = 6/3 = 2 A. More current takes the lower-resistance path (Science Simplified: twice the resistance → half the current). Junction rule: 1 + 2 = 3 ✓.",
"Reversed: the SMALLER resistor carries more current.",
"That violates conservation of charge (the junction rule).",
"Equal splitting happens only for equal resistances."
],
"h": [
"Parallel → same voltage.",
"I = V/R for each branch."
],
"p": "P1"
},
{
"t": "Series & parallel",
"s": "Kaplan + Anki deck",
"q": "Passage: which resistor dissipates the most power?",
"c": [
"All dissipate equal power",
"R₁ (2 Ω)",
"R₃ (3 Ω)",
"R₂ (6 Ω)"
],
"a": 1,
"w": [
"Different I and R give different I²R.",
"Why it's correct: P = I²R: R₁ = 3² × 2 = 18 W; R₂ = 1² × 6 = 6 W; R₃ = 2² × 3 = 12 W. Total 36 W = IV = 3 × 12 ✓. The largest resistor is not necessarily the one dissipating the most power; current matters (squared).",
"12 W, less than R₁'s 18 W.",
"Despite the largest R, only 1 A flows through it → 6 W."
],
"h": [
"P = I²R.",
"Use each resistor's own current."
],
"p": "P1"
},
{
"t": "Kirchhoff's laws",
"s": "Review sheet + Kaplan + Anki deck",
"q": "Kirchhoff's junction rule and loop rule are statements of which conservation laws?",
"c": [
"Junction: energy; loop: charge",
"Junction: mass; loop: power",
"Junction: charge; loop: energy",
"Both: momentum"
],
"a": 2,
"w": [
"These are swapped.",
"Charge and energy are the conserved quantities.",
"Why it's correct: Junction rule: the current in equals the current out, because charge doesn't pile up. Loop rule: the sum of voltage rises = the sum of drops around any closed loop, because the energy per charge returns to its start value.",
"Momentum isn't what these rules conserve."
],
"h": [
"What can't pile up at a node?",
"Voltage = energy per charge."
]
},
{
"t": "Power",
"s": "Ace the MCAT + Kaplan + Anki deck",
"q": "A 120 V household circuit runs a 1,200 W hair dryer. What current does it draw?",
"c": [
"0.1 A",
"1 A",
"144,000 A",
"10 A"
],
"a": 3,
"w": [
"This inverts the ratio (V/P).",
"This divides by 1,200 twice or misplaces a factor of 10.",
"This multiplies P by V.",
"Why it's correct: P = IV → I = P/V = 1,200/120 = 10 A. Circuit breakers (often 15–20 A) limit the total current. Watts and kilowatts, amps and milliamps: watch the prefixes (Ace)."
],
"h": [
"I = P/V.",
"1,200 ÷ 120."
]
},
{
"t": "Power",
"s": "Kaplan + Anki deck",
"q": "Two light bulbs are wired in PARALLEL to the same battery. Bulb A has twice the resistance of bulb B. Which is brighter?",
"c": [
"It depends on which is closer to the battery",
"They are equally bright",
"Bulb A (the higher resistance)",
"Bulb B (the lower resistance)"
],
"a": 3,
"w": [
"Position doesn't matter; V and R do.",
"Equal V but different R gives different power.",
"That would be true in series, where current is shared.",
"Why it's correct: In parallel, both get the same V. P = V²/R, so the smaller R gives more power → brighter. (In SERIES, the same I flows through both, and P = I²R makes the LARGER resistor brighter.)"
],
"h": [
"Parallel → same V.",
"P = V²/R."
]
},
{
"t": "Capacitance",
"s": "Science Simplified circuit videos + Ace the MCAT",
"q": "How does a parallel-plate capacitor's capacitance change if its plate area doubles and its plate separation halves?",
"c": [
"It stays the same",
"It doubles",
"It quadruples",
"It halves"
],
"a": 2,
"w": [
"Both changes increase C.",
"This accounts for only one of the two changes.",
"Why it's correct: C = κε₀A/d. Doubling A gives ×2; halving d gives ×2; net ×4. C is fixed by geometry and dielectric, not by the voltage applied (Science Simplified).",
"Halving d INCREASES C (d is in the denominator)."
],
"h": [
"C = κε₀A/d.",
"Multiply the factors."
]
},
{
"t": "Capacitance",
"s": "Science Simplified circuit videos",
"q": "A 10 F capacitor is connected to a 10 V battery. How much charge does each plate store?",
"c": [
"+100 C on both plates",
"+100 C on one plate, −100 C on the other",
"+50 C on one plate, −50 C on the other",
"+1 C on one plate, −1 C on the other"
],
"a": 1,
"w": [
"The plates hold equal and OPPOSITE charges.",
"Why it's correct: Q = CV = 10 × 10 = 100 C. The plates carry equal and opposite charges, so the capacitor as a whole is neutral (Science Simplified's example). Real capacitors are usually μF–pF.",
"There is no factor of ½ in Q = CV (½ appears in U).",
"This divides C by V; Q = CV."
],
"h": [
"Q = CV.",
"Opposite charges on the plates."
]
},
{
"t": "Capacitor energy",
"s": "Review sheet + Kaplan + Anki deck",
"q": "Passage: how much energy is stored in the defibrillator's capacitor?",
"c": [
"200 J",
"0.1 J",
"2 × 10⁸ J",
"400 J"
],
"a": 0,
"w": [
"Why it's correct: U = ½CV² = ½(100 × 10⁻⁶)(2,000)² = ½(10⁻⁴)(4 × 10⁶) = 200 J. Also U = ½QV = Q²/(2C), with Q = CV = 0.2 C.",
"This uses ½CV (no square).",
"This forgets that μF = 10⁻⁶ F.",
"This drops the ½ (CV²)."
],
"h": [
"U = ½CV².",
"μF = 10⁻⁶ F."
],
"p": "P2"
},
{
"t": "Dielectrics",
"s": "Review sheet + Kaplan + Anki deck",
"q": "Passage: if the dielectric (κ = 3) is inserted while the capacitor stays connected to the 2,000 V charger, what happens to its charge and stored energy?",
"c": [
"Both decrease to one-third",
"Neither changes",
"Charge triples; energy stays the same",
"Both triple"
],
"a": 3,
"w": [
"That pattern (for V and U) occurs only for an ISOLATED capacitor.",
"A dielectric increases C by the factor κ.",
"With V fixed, U = ½CV² also scales with C.",
"Why it's correct: C' = κC = 3C. Connected to the source → V stays 2,000 V → Q = C'V triples and U = ½C'V² triples. (If it were isolated, Q would stay fixed, V would drop to V/3 and U would drop to U/3.)"
],
"h": [
"C' = κC.",
"Connected → V constant."
],
"p": "P2"
},
{
"t": "Capacitors in series & parallel",
"s": "Science Simplified circuit videos + Kaplan + Anki deck",
"q": "Two 2 F capacitors are connected in series. What is the equivalent capacitance?",
"c": [
"1 F",
"0.5 F",
"4 F",
"2 F"
],
"a": 0,
"w": [
"Why it's correct: Capacitors in series combine like resistors in PARALLEL: 1/C = 1/2 + 1/2 = 1 → C = 1 F (series C_eq is less than the smallest). In parallel they simply add (2 + 2 = 4 F). Series capacitors share the same Q; parallel capacitors share the same V (Science Simplified).",
"This computes 1/(2 × 2) or uses 1/C = 2 incorrectly.",
"That's the PARALLEL combination.",
"Series combination reduces the capacitance."
],
"h": [
"Series C: reciprocals add.",
"Opposite of resistors."
]
},
{
"t": "Capacitors in series & parallel",
"s": "Science Simplified circuit videos (Advanced Circuit Analysis)",
"q": "A 2 F and a 3 F capacitor in series are connected to a 10 V battery. What is the voltage across each?",
"c": [
"5 V across each",
"6 V across the 2 F; 4 V across the 3 F",
"10 V across each",
"4 V across the 2 F; 6 V across the 3 F"
],
"a": 1,
"w": [
"Equal split happens only for equal capacitances.",
"Why it's correct: C_eq = (2 × 3)/(2 + 3) = 1.2 F → Q = 1.2 × 10 = 12 C on EACH (series capacitors share charge). V₂F = 12/2 = 6 V and V₃F = 12/3 = 4 V. The smaller capacitor takes the larger voltage (Science Simplified's 10 V → 6 V + 4 V example).",
"Series elements share the total voltage.",
"Reversed: V = Q/C, so the smaller C gets more V."
],
"h": [
"Series → same Q.",
"V = Q/C."
]
},
{
"t": "Meters",
"s": "Review sheet + Kaplan + Anki deck",
"q": "How should an ammeter and a voltmeter be connected, and what resistance should each ideally have?",
"c": [
"Ammeter in parallel (high Ω); voltmeter in series (≈0 Ω)",
"Both in parallel with very high Ω",
"Ammeter in series (≈0 Ω); voltmeter in parallel (high Ω)",
"Both in series with ≈0 Ω"
],
"a": 2,
"w": [
"These are swapped; a zero-resistance meter in parallel would short the element.",
"An ammeter in parallel wouldn't carry the branch current.",
"Why it's correct: An ammeter must carry the circuit current, so it goes in series with negligible resistance (so it doesn't change I). A voltmeter measures the potential difference across an element, so it goes in parallel with very high resistance (so it draws almost no current). Ohmmeters are self-powered.",
"A voltmeter in series would block the current."
],
"h": [
"Measure current THROUGH vs voltage ACROSS.",
"Don't disturb the circuit."
]
},
{
"t": "Internal resistance",
"s": "Kaplan + Anki deck",
"q": "A battery has an EMF of 9.0 V and internal resistance of 1.0 Ω. When it supplies 2.0 A, what is its terminal voltage?",
"c": [
"11.0 V",
"7.0 V",
"2.0 V",
"9.0 V"
],
"a": 1,
"w": [
"This adds Ir instead of subtracting it (that only applies while charging).",
"Why it's correct: V_terminal = ε − Ir = 9.0 − 2.0 × 1.0 = 7.0 V. Internal resistance wastes some voltage inside the battery, so terminal voltage drops as current increases. With no current (open circuit), V = ε.",
"2.0 V is the voltage LOST inside the battery (Ir); the terminal voltage is what's left, 9 − 2.",
"That is the EMF; it applies only when no current flows."
],
"h": [
"V = ε − Ir.",
"Internal drop = Ir."
]
},
{
"t": "RC circuits",
"s": "Kaplan + Anki deck",
"q": "In an RC circuit, a larger time constant τ = RC means the capacitor:",
"c": [
"Stores less energy at full charge",
"Has a lower final voltage",
"Charges and discharges more slowly",
"Charges and discharges more quickly"
],
"a": 2,
"w": [
"Stored energy is ½CV²; τ doesn't set it.",
"The final voltage equals the source voltage regardless of τ.",
"Why it's correct: τ = RC is the time to reach ~63% of full charge (or to fall to ~37% when discharging). A larger R limits current; a larger C needs more charge. Both slow the process (e.g., a defibrillator's discharge through the chest's resistance).",
"Larger τ means slower exponential change."
],
"h": [
"τ = RC.",
"Larger τ → slower."
]
},
{
"t": "Series & parallel",
"s": "Kaplan + Anki deck",
"q": "Adding another resistor in PARALLEL to an existing circuit branch will:",
"c": [
"Increase the equivalent resistance and decrease the current",
"Decrease the voltage across the other branches",
"Leave the equivalent resistance exactly unchanged",
"Lower R_eq and raise the total current"
],
"a": 3,
"w": [
"That's what adding in SERIES does.",
"Ideal parallel branches all keep the source voltage.",
"Any added parallel path lowers R_eq.",
"Why it's correct: Each new parallel path gives current another route, so R_eq drops below the smallest branch and I_total = V/R_eq rises. Adding a resistor in SERIES does the opposite (R_eq increases, I drops). Household outlets are wired in parallel."
],
"h": [
"More lanes on a highway.",
"1/R_eq = Σ 1/R."
]
},
{
"t": "Resistivity units",
"s": "Kaplan + Anki deck",
"q": "Resistivity (ρ) in R = ρL/A has which SI units?",
"c": [
"Ω·m",
"Ω/m",
"Ω",
"Ω·m²"
],
"a": 0,
"w": [
"Why it's correct: ρ = RA/L → Ω·m²/m = Ω·m. It's a material property (copper is low; rubber is enormous). Conductivity σ = 1/ρ.",
"Rearrange: ρ = RA/L gives Ω·m.",
"That's resistance, not resistivity.",
"Area is divided by length, leaving a single m."
],
"h": [
"ρ = RA/L.",
"m²/m = m."
]
},
{
"t": "Capacitors",
"s": "Review sheet + Kaplan + Anki deck",
"q": "A parallel-plate capacitor is charged and then disconnected from the battery. The plates are pulled farther apart. What happens to the voltage across it?",
"c": [
"It increases",
"It drops to zero",
"It stays the same",
"It decreases"
],
"a": 0,
"w": [
"Why it's correct: Isolated → Q is constant. C = ε₀A/d decreases as d increases, so V = Q/C increases. (E = σ/ε₀ stays the same, and V = Ed grows with d.) The stored energy also increases, supplied by the work you do pulling the plates apart.",
"The charge remains on the isolated plates.",
"That would be true only if it were still connected to the battery.",
"C drops while Q stays fixed, so V rises."
],
"h": [
"Disconnected → Q constant.",
"V = Q/C."
]
}
]
};
