window.CHAPTER_DATA=window.CHAPTER_DATA||{};
window.CHAPTER_DATA["physics-09"]={
"P": {
"P1": "Fluorine-18 (half-life ≈ 110 min) is used in PET scans. It decays by positron emission to oxygen-18. A hospital receives a dose with an activity of 800 MBq at 8:00 a.m. The emitted positron annihilates with an electron, producing two 511 keV gamma photons that travel in opposite directions.",
"P2": "In a photoelectric experiment, light shines on a metal with a work function of 2.0 eV. Trials use red light (1.8 eV photons), green light (2.4 eV photons) and violet light (3.1 eV photons) at various intensities. 1 eV = 1.6 × 10⁻¹⁹ J."
},
"Q": [
{
"t": "Photoelectric effect",
"s": "Review sheet + Kaplan + Anki deck",
"q": "Passage: which light ejects electrons from the metal?",
"c": [
"Red only, because it has the longest wavelength",
"Green and violet only",
"Violet only",
"All three colors, if intense enough"
],
"a": 1,
"w": [
"A longer λ means LESS energy per photon.",
"Why it's correct: Electrons are ejected only if the photon energy hf ≥ the work function W (2.0 eV). Red photons (1.8 eV) fall below the threshold no matter how intense the light is. Green (2.4 eV) and violet (3.1 eV) exceed it.",
"Green's 2.4 eV also exceeds 2.0 eV.",
"Intensity adds photons, not energy per photon; red never reaches the threshold."
],
"h": [
"Compare hf with W.",
"One photon, one electron."
],
"p": "P2"
},
{
"t": "Photoelectric effect",
"s": "Review sheet + Kaplan + Anki deck",
"q": "Passage: what is the maximum kinetic energy of electrons ejected by violet light?",
"c": [
"1.1 eV",
"3.1 eV",
"5.1 eV",
"0.4 eV"
],
"a": 0,
"w": [
"Why it's correct: K_max = hf − W = 3.1 − 2.0 = 1.1 eV (≈1.8 × 10⁻¹⁹ J). Any extra photon energy beyond the work function becomes the electron's KE. Electrons from deeper levels leave with less.",
"That is the photon energy; the work function must be subtracted.",
"This adds W instead of subtracting it.",
"That is green light's K_max (2.4 − 2.0)."
],
"h": [
"K_max = hf − W.",
"3.1 − 2.0."
],
"p": "P2"
},
{
"t": "Photoelectric effect",
"s": "Kaplan + Anki deck",
"q": "Passage: if the intensity of the green light is doubled, what changes?",
"c": [
"Both K_max and the number of electrons double",
"K_max doubles; the number of electrons stays the same",
"The number of ejected electrons doubles; K_max stays the same",
"Nothing changes, because the threshold is already exceeded"
],
"a": 2,
"w": [
"Only the number changes.",
"K_max depends on frequency, not intensity.",
"Why it's correct: Intensity = the number of photons per second. More photons → more electrons (a larger photocurrent), but each photon still has 2.4 eV, so K_max = 0.4 eV is unchanged. This particle behavior is what Einstein explained (the photoelectric effect).",
"More photons do eject more electrons."
],
"h": [
"Intensity = photon count.",
"Energy per photon = hf."
],
"p": "P2"
},
{
"t": "Work function",
"s": "Review sheet",
"q": "A metal's threshold frequency is 6 × 10¹⁴ Hz. What is its work function? (h = 6.6 × 10⁻³⁴ J·s)",
"c": [
"≈4.0 × 10⁻²⁰ J",
"≈1.1 × 10⁻⁴⁸ J",
"≈9.1 × 10⁴⁷ J",
"≈4.0 × 10⁻¹⁹ J"
],
"a": 3,
"w": [
"This slips an exponent: 39.6 × 10⁻²⁰ = 3.96 × 10⁻¹⁹.",
"This divides h by f₀.",
"This divides f₀ by h.",
"Why it's correct: W = hf₀ = (6.6 × 10⁻³⁴)(6 × 10¹⁴) ≈ 3.96 × 10⁻¹⁹ J ≈ 2.5 eV. The threshold frequency is the minimum light frequency that can eject an electron."
],
"h": [
"W = hf₀.",
"Multiply and add the exponents."
]
},
{
"t": "Bohr model",
"s": "Review sheet + Kaplan + Anki deck",
"q": "In the Bohr model, an electron in hydrogen falls from n = 3 to n = 2. What happens?",
"c": [
"A photon is emitted with energy equal to E₃ − E₂",
"The electron leaves the atom (ionization)",
"A photon of any energy is emitted",
"A photon is absorbed with energy E₃ − E₂"
],
"a": 0,
"w": [
"Why it's correct: Electrons occupy discrete energy levels. Dropping to a lower level EMITS a photon with E = hf = ΔE. For hydrogen, Eₙ = −13.6 eV/n², so E₃ − E₂ = −1.51 − (−3.40) = 1.89 eV (656 nm, red, Balmer series). Absorption of the same ΔE drives the reverse jump.",
"Ionization requires going to n = ∞.",
"The photon energy exactly matches the level gap.",
"Absorption raises the electron to a HIGHER level."
],
"h": [
"Down = emission.",
"E_photon = ΔE."
]
},
{
"t": "Spectral series",
"s": "Review sheet",
"q": "Which hydrogen spectral series falls mostly in the visible range, and to which level does the electron fall?",
"c": [
"Balmer; n = 1",
"Paschen; n = 3",
"Lyman; n = 1",
"Balmer; n = 2"
],
"a": 3,
"w": [
"Balmer ends at n = 2.",
"Paschen transitions are smaller → infrared.",
"Lyman transitions are larger energy gaps → ultraviolet.",
"Why it's correct: Lyman (to n = 1) → UV; Balmer (to n = 2) → visible; Paschen (to n = 3) → infrared. Review-sheet acrostic 'Loves Beer Pong' = Lyman, Balmer, Paschen → n = 1, 2, 3."
],
"h": [
"L-B-P → n = 1, 2, 3.",
"UV, visible, IR."
]
},
{
"t": "Fluorescence",
"s": "Review sheet + Kaplan + Anki deck",
"q": "A fluorescent dye absorbs ultraviolet light and emits visible light. Why is the emitted light lower in energy?",
"c": [
"The emitted photon gains energy from the solvent",
"The molecule loses some energy in steps before emitting",
"Visible light has more energy than UV",
"Fluorescence converts mass into light"
],
"a": 1,
"w": [
"Emitted photons have LESS energy than the absorbed ones.",
"Why it's correct: Fluorescence: absorbing a high-energy photon excites the molecule; it relaxes partly through non-radiative steps (vibrational relaxation, heat), then emits a photon of LOWER energy (longer λ). Hence UV in → visible out.",
"UV photons have MORE energy than visible ones.",
"No mass conversion occurs; it's electronic relaxation."
],
"h": [
"Stokes shift.",
"Some energy is lost as heat."
]
},
{
"t": "Nuclear forces",
"s": "Review sheet + Kaplan + Anki deck",
"q": "What holds protons together in the nucleus despite their electrostatic repulsion?",
"c": [
"Electrostatic attraction between protons",
"Gravitational attraction between nucleons",
"The strong nuclear force",
"The weak nuclear force"
],
"a": 2,
"w": [
"Protons REPEL each other electrostatically.",
"Gravity is far too weak at these masses.",
"Why it's correct: The strong force acts between nucleons (protons and neutrons) at very short range (~1 fm) and overpowers proton–proton repulsion. The four fundamental forces are strong, weak, electromagnetic and gravitational. The weak force governs β decay.",
"The weak force mediates β decay but doesn't bind nuclei."
],
"h": [
"Short-range, very strong.",
"Four fundamental forces."
]
},
{
"t": "Mass defect",
"s": "Review sheet + Kaplan + Anki deck",
"q": "A helium-4 nucleus has less mass than the sum of its separated 2 protons and 2 neutrons. What does this 'mass defect' represent?",
"c": [
"Electrons that were lost from the atom",
"The nuclear binding energy, via E = mc²",
"Measurement error from nuclear instability",
"Mass converted into extra neutrons"
],
"a": 1,
"w": [
"The comparison is of nuclear masses, not electrons.",
"Why it's correct: When nucleons bind, energy is released, and the bound nucleus has less mass: Δm × c² = binding energy. A larger binding energy per nucleon means a more stable nucleus (it peaks near iron-56).",
"The mass defect is real and well-measured.",
"No extra particles form; the mass becomes binding energy."
],
"h": [
"E = mc².",
"Bound = lower energy = lower mass."
]
},
{
"t": "Fission & fusion",
"s": "Review sheet + Kaplan + Anki deck",
"q": "Why do both fission of uranium and fusion of hydrogen release energy?",
"c": [
"Both require the absorption of gamma rays",
"Both increase the total mass of the products",
"Both of them create new mass out of energy",
"Products have more binding energy per nucleon"
],
"a": 3,
"w": [
"Fission is triggered by neutrons; fusion by high temperature and pressure.",
"The products have LESS total mass (mass defect).",
"Both convert some mass INTO energy.",
"Why it's correct: Binding energy per nucleon peaks near Fe-56. Heavy nuclei SPLITTING (fission) or light nuclei COMBINING (fusion) both move toward that peak, making more stable products and releasing the difference as energy."
],
"h": [
"Binding energy curve.",
"Peak at iron."
]
},
{
"t": "Alpha decay",
"s": "Review sheet + Kaplan + Anki deck",
"q": "Uranium-238 (Z = 92) undergoes alpha decay. What is the daughter nucleus?",
"c": [
"Radium-234 (Z = 88)",
"Uranium-234 (Z = 92)",
"Thorium-234 (Z = 90)",
"Protactinium-238 (Z = 91)"
],
"a": 2,
"w": [
"This drops Z by 4; alpha removes only 2 protons.",
"Z must drop by 2; a different element forms.",
"Why it's correct: Alpha = a ⁴₂He nucleus: A decreases by 4 and Z by 2 → ²³⁴₉₀Th. Alpha particles are heavy, +2 charged, and the least penetrating (stopped by paper or skin) but highly damaging if ingested.",
"That would be β⁻ decay (Z + 1, A unchanged)."
],
"h": [
"α = ⁴₂He.",
"A − 4, Z − 2."
]
},
{
"t": "Beta decay",
"s": "Review sheet + Kaplan + Anki deck",
"q": "Carbon-14 (Z = 6) undergoes β⁻ decay. What happens in the nucleus, and what is the product?",
"c": [
"A neutron becomes a proton; nitrogen-14 forms",
"An alpha particle leaves; beryllium-10 forms",
"A neutron becomes a proton; carbon-13 forms",
"A proton becomes a neutron; boron-14 forms"
],
"a": 0,
"w": [
"Why it's correct: β⁻: n → p + e⁻ + antineutrino. Z increases by 1 and A is unchanged: ¹⁴₆C → ¹⁴₇N. Review sheet: if a question just says 'beta', assume β⁻. Too many neutrons relative to protons favors β⁻ (Science Simplified's N/Z stability ratio).",
"That would be alpha decay.",
"The mass number doesn't change in β decay.",
"That is β⁺ (positron) decay or electron capture."
],
"h": [
"β⁻: n → p.",
"Z + 1, A same."
]
},
{
"t": "Positron emission",
"s": "Kaplan + Anki deck",
"q": "Passage: F-18 (Z = 9) decays by positron emission. Which daughter forms?",
"c": [
"Neon-18 (Z = 10)",
"Nitrogen-14 (Z = 7)",
"Fluorine-17 (Z = 9)",
"Oxygen-18 (Z = 8)"
],
"a": 3,
"w": [
"That would be β⁻ (Z + 1).",
"That would require alpha emission.",
"β⁺ changes Z, not A.",
"Why it's correct: β⁺: p → n + e⁺ + neutrino. Z decreases by 1 and A is unchanged → ¹⁸₈O. Electron capture produces the same change (p + e⁻ → n). Proton-rich nuclei favor β⁺ or EC."
],
"h": [
"β⁺: p → n.",
"Z − 1, A same."
],
"p": "P1"
},
{
"t": "Half-life",
"s": "Review sheet + Kaplan + Anki deck",
"q": "Passage: what is the F-18 activity at about 1:30 p.m. (5.5 hours after 8:00 a.m.)?",
"c": [
"≈270 MBq",
"≈100 MBq",
"≈50 MBq",
"≈200 MBq"
],
"a": 1,
"w": [
"This subtracts a third each time (linear thinking); decay halves each half-life.",
"Why it's correct: 5.5 h = 330 min = 3 half-lives (3 × 110). 800 → 400 → 200 → 100 MBq, i.e., ⅛ remains. Exponential decay: n = n₀(½)^(t/t½) = n₀e^(−λt), with λ = ln 2/t½.",
"That is after 4 half-lives (440 min).",
"That is after 2 half-lives (220 min)."
],
"h": [
"330/110 = ?",
"Halve that many times."
],
"p": "P1"
},
{
"t": "Half-life",
"s": "Review sheet",
"q": "Which statement about radioactive decay rate is correct?",
"c": [
"It stays constant over the whole decay",
"It depends strongly on temperature",
"It is proportional to the nuclei remaining",
"It speeds up steadily as the sample ages"
],
"a": 2,
"w": [
"That would be linear (zero-order) decay; radioactive decay is first-order.",
"Nuclear decay rates are essentially independent of temperature.",
"Why it's correct: dN/dt = −λN gives exponential decay, so the activity (decays/s) falls as N falls. The half-life is constant and independent of how much sample remains, of temperature and of chemical form.",
"Fewer nuclei → fewer decays per second."
],
"h": [
"First-order kinetics.",
"Activity ∝ N."
]
},
{
"t": "Gamma decay",
"s": "Review sheet + Science Simplified (Nuclear vs EM radiation)",
"q": "In gamma decay, what happens to the nucleus?",
"c": [
"It relaxes to a lower state; A and Z unchanged",
"Z decreases by 2 and A decreases by 4",
"It captures one of its inner-shell electrons",
"A neutron converts into a proton"
],
"a": 0,
"w": [
"Why it's correct: γ decay emits a high-energy photon from an excited nucleus (X* → X + γ), changing neither the mass number nor the atomic number. Gamma rays are the most penetrating (they need lead or concrete) and ionizing. Science Simplified contrasted nuclear radiation with EM radiation: gamma is BOTH.",
"That is alpha decay.",
"That is electron capture.",
"That is β⁻ decay."
],
"h": [
"γ = photon.",
"No change in A or Z."
]
},
{
"t": "Annihilation",
"s": "Kaplan + Anki deck",
"q": "Passage: why are two 511 keV photons emitted in opposite directions?",
"c": [
"To conserve charge; each photon has a charge of +e",
"Because the nucleus recoils between them",
"To conserve momentum; each carries one electron's rest energy",
"Because gamma rays always travel in pairs"
],
"a": 2,
"w": [
"Photons are neutral; charge is conserved because e⁺ + e⁻ = 0.",
"Annihilation happens away from the nucleus.",
"Why it's correct: e⁺ + e⁻ → 2γ. The pair is nearly at rest (≈zero momentum), so the photons must travel in opposite directions. Each carries mc² = 511 keV, the rest energy of an electron or positron. PET scanners detect the coincident pair to locate the source.",
"Single gamma photons are common in γ decay."
],
"h": [
"Initial momentum ≈ 0.",
"E = mc² for an electron."
],
"p": "P1"
},
{
"t": "Radiation penetration",
"s": "Review sheet + Science Simplified (Nuclear vs EM radiation)",
"q": "Rank alpha, beta and gamma radiation from LEAST to MOST penetrating.",
"c": [
"α < β < γ",
"γ < β < α",
"β < α < γ",
"α < γ < β"
],
"a": 0,
"w": [
"Why it's correct: α (large, +2) is stopped by paper or skin; β (an electron/positron) by aluminum foil or plastic; γ (a photon) needs thick lead or concrete. Ionizing power runs in the reverse order (α is the most ionizing per distance).",
"This is reversed.",
"Alpha penetrates LESS than beta.",
"Gamma is the most penetrating."
],
"h": [
"Bigger and more charged = stopped sooner.",
"Photons pass through the most."
]
},
{
"t": "Electron capture",
"s": "Review sheet",
"q": "In electron capture, an inner-shell electron is absorbed by the nucleus. How do A and Z change?",
"c": [
"A decreases by 1; Z unchanged",
"A unchanged; Z increases by 1",
"A decreases by 4; Z decreases by 2",
"A unchanged; Z decreases by 1"
],
"a": 3,
"w": [
"Mass number doesn't change when p converts to n.",
"That is β⁻ decay.",
"That's alpha decay.",
"Why it's correct: p + e⁻ → n. Z drops by 1 (one fewer proton) and A stays the same (one more neutron). This is the same nuclear change as β⁺ decay. X-rays are emitted as outer electrons fill the vacancy."
],
"h": [
"p + e⁻ → n.",
"Z − 1."
]
},
{
"t": "Nuclear stability",
"s": "Science Simplified (Nuclear vs EM radiation) (Science Simplified)",
"q": "A heavy nucleus has a neutron-to-proton ratio well ABOVE the band of stability. Which decay is it most likely to undergo?",
"c": [
"Gamma decay",
"β⁻ decay",
"Electron capture",
"β⁺ decay"
],
"a": 1,
"w": [
"γ doesn't change N or Z.",
"Why it's correct: Too many neutrons → convert n → p via β⁻ to lower N/Z. Too many protons → β⁺ or electron capture. Very heavy nuclei (Z > 83) often α-decay. The stable N/Z ratio rises from ≈1 for light nuclei to ≈1.5 for heavy ones.",
"This also raises N/Z, the wrong direction.",
"β⁺ RAISES N/Z (it removes a proton and adds a neutron)."
],
"h": [
"Too many neutrons.",
"Which decay converts n → p?"
]
},
{
"t": "Units",
"s": "Kaplan + Anki deck",
"q": "One electronvolt (eV) is:",
"c": [
"The energy needed to ionize hydrogen",
"A unit of electric potential equal to 1 V",
"The charge carried by one electron (in C)",
"Energy gained by e⁻ across 1 V (1.6 × 10⁻¹⁹ J)"
],
"a": 3,
"w": [
"That's 13.6 eV.",
"eV is an ENERGY unit, not a potential.",
"That's e = 1.6 × 10⁻¹⁹ C (coulombs, not joules).",
"Why it's correct: 1 eV = e × 1 V = 1.6 × 10⁻¹⁹ J. Atomic energies are a few eV; nuclear energies are MeV (millions of eV), which is why nuclear reactions release about a million times more energy per event than chemical ones."
],
"h": [
"Energy = qV.",
"e × 1 V."
]
},
{
"t": "Exponential decay",
"s": "Review sheet",
"q": "The decay constant λ and half-life t½ are related by:",
"c": [
"t½ = ln 2/λ ≈ 0.693/λ",
"t½ = λ/2",
"t½ = 2λ",
"t½ = λ ln 2"
],
"a": 0,
"w": [
"Why it's correct: From n = n₀e^(−λt), setting n = n₀/2 gives e^(−λt½) = ½ → λt½ = ln 2. A larger decay constant means a shorter half-life (faster decay).",
"Half-life isn't half the decay constant.",
"A larger λ means faster decay, so t½ must be inversely related to λ.",
"The relationship is inverse: t½ = ln 2/λ."
],
"h": [
"Set n = n₀/2.",
"ln 2 ≈ 0.693."
]
},
{
"t": "Mass–energy",
"s": "Kaplan + Anki deck",
"q": "In a nuclear reaction, 1 × 10⁻²⁸ kg of mass is converted to energy. How much energy is released? (c = 3 × 10⁸ m/s)",
"c": [
"3 × 10⁻²⁰ J",
"9 × 10⁻¹² J",
"9 × 10⁻⁴⁴ J",
"9 × 10¹² J"
],
"a": 1,
"w": [
"This multiplies by c instead of c².",
"Why it's correct: E = mc² = (1 × 10⁻²⁸)(9 × 10¹⁶) = 9 × 10⁻¹² J ≈ 56 MeV. Tiny mass changes release large energies because c² is huge.",
"This multiplies the exponents instead of adding them.",
"The exponent sign is flipped."
],
"h": [
"E = mc².",
"c² = 9 × 10¹⁶."
]
},
{
"t": "Half-life",
"s": "Khan Academy F1–5 review",
"q": "Radiocarbon (¹⁴C, t½ ≈ 5,730 yr) dating is practical for samples up to roughly:",
"c": [
"About 4.5 billion years old",
"About 1 million years old",
"About 50,000 years old",
"About 5,000 years old"
],
"a": 2,
"w": [
"That's Earth's age, dated with U-Pb, not carbon.",
"After ~175 half-lives no measurable ¹⁴C remains.",
"Why it's correct: After ~9 half-lives (≈ 50,000 yr) less than 0.2% of the original ¹⁴C remains, too little to measure reliably. Older samples need isotopes with longer half-lives (K-40/Ar-40, U-Pb). (Khan's decay-graphs article quotes a ~5,000-yr half-life and a 100,000-yr fossil dated by carbon; that age is beyond carbon dating's range.)",
"That's about one half-life; much older samples can be dated."
],
"h": [
"~9 half-lives.",
"Too little ¹⁴C left."
]
}
]
};
