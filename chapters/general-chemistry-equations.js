window.SHEET_DATA=window.SHEET_DATA||{};
window.SHEET_DATA["general-chemistry-equations"]={
 "title": "General Chemistry Equation Sheet",
 "subject": "General Chemistry",
 "intro": "Every equation and constant we touch on in General Chemistry, grouped by chapter, with what each symbol means and a quick note on when to use it. Search it, jump to a chapter, or print it.",
 "groups": [
  {
   "label": "Constants",
   "items": [
    {
     "n": "Avogadro's number",
     "eq": "N_A = 6.022 × 10²³ particles/mol",
     "v": "1 mole of anything contains N_A particles",
     "src": "Review sheet + Anki deck"
    },
    {
     "n": "Planck's constant",
     "eq": "h = 6.626 × 10⁻³⁴ J·s",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Speed of light",
     "eq": "c = 3.0 × 10⁸ m/s",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Planck × speed of light (shortcut)",
     "eq": "hc ≈ 2.0 × 10⁻²⁵ J·m",
     "note": "Divide by wavelength in meters to get photon energy fast.",
     "src": "Review sheet equation appendix"
    },
    {
     "n": "Elementary charge",
     "eq": "e = 1.6 × 10⁻¹⁹ C",
     "v": "Charge of a proton (+e) or electron (−e)",
     "src": "Lecture"
    },
    {
     "n": "Rydberg energy (hydrogen)",
     "eq": "R_H ≈ 2.18 × 10⁻¹⁸ J  (≈ 13.6 eV)",
     "note": "Energy needed to ionize ground-state hydrogen.",
     "src": "Textbook (Bohr model)"
    },
    {
     "n": "Particle masses",
     "eq": "proton ≈ neutron ≈ 1 amu;  electron ≈ 1/1836 amu",
     "note": "Lecture rounds the electron to about 1/2000 amu.",
     "src": "Lecture"
    },
    {
     "n": "Visible light range",
     "eq": "violet ≈ 400 nm … red ≈ 700 nm",
     "note": "Shorter wavelength = higher energy.",
     "src": "Review sheet equation appendix"
    },
    {
     "n": "Gas constant R",
     "eq": "R = 8.314 J/mol·K = 0.0821 L·atm/mol·K",
     "src": "Review sheet"
    },
    {
     "n": "Faraday constant",
     "eq": "F ≈ 96,485 C/mol e⁻ (≈ 10⁵)",
     "src": "Anki deck"
    },
    {
     "n": "Water ion product",
     "eq": "Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C",
     "src": "Anki deck"
    }
   ]
  },
  {
   "label": "Ch 1 · Atomic Structure",
   "items": [
    {
     "n": "Mass number",
     "eq": "A = Z + N",
     "v": "A = mass number, Z = protons (atomic number), N = neutrons",
     "note": "Element notation ᴬ_Z X. Neutrons = A − Z.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Ion charge",
     "eq": "charge = protons − electrons",
     "note": "Cation (+) lost electrons; anion (−) gained electrons. The nucleus doesn't change.",
     "src": "Lecture"
    },
    {
     "n": "Atomic weight (weighted average)",
     "eq": "atomic weight = Σ (fractional abundance × isotope mass)",
     "note": "e.g., Cl: 0.758(34.97) + 0.242(36.97) ≈ 35.45 amu",
     "src": "Intro lecture + Anki deck"
    },
    {
     "n": "Photon energy (frequency)",
     "eq": "E = hf",
     "v": "E = energy (J), h = Planck's constant, f = frequency (Hz = 1/s)",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Wave speed",
     "eq": "c = fλ",
     "v": "λ = wavelength (m)",
     "note": "Convert nm → m by multiplying by 10⁻⁹.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Photon energy (wavelength)",
     "eq": "E = hc / λ",
     "note": "Shorter wavelength → more energy. Shows up on almost every MCAT.",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "Bohr energy levels (hydrogen)",
     "eq": "Eₙ = −R_H / n²",
     "note": "Negative = bound electron; Eₙ → 0 as n → ∞.",
     "src": "Textbook (Bohr model)"
    },
    {
     "n": "Energy of a transition",
     "eq": "ΔE = R_H (1/nᵢ² − 1/n_f²);  photon energy = |ΔE| = hf",
     "note": "ΔE < 0 → energy released (emission, electron falls to lower n). ΔE > 0 → energy absorbed (electron rises). AHED: Absorb → Higher → Excited → Distant.",
     "src": "Review sheet equation appendix"
    },
    {
     "n": "Coulomb's law (why electrons are held)",
     "eq": "F = k q₁q₂ / r²",
     "note": "Bigger charge → stronger pull; more distance → much weaker pull. Explains periodic trends.",
     "src": "Intro lecture"
    },
    {
     "n": "Effective nuclear charge",
     "eq": "Z_eff ≈ Z − (number of core electrons)",
     "note": "e.g., Li: 3 − 2 = +1; C: 6 − 2 = +4; F: 9 − 2 = +7; Cl: 17 − 10 = +7.",
     "src": "Intro lecture + Anki deck"
    },
    {
     "n": "Quantum number ranges",
     "eq": "n = 1, 2, 3…;  l = 0 … n−1;  m_l = −l … +l;  m_s = +½ or −½",
     "note": "l: 0 = s, 1 = p, 2 = d, 3 = f. If n = 1, l can only be 0 (only 1s exists).",
     "src": "Lecture + Review sheet + class correction"
    },
    {
     "n": "Orbitals in a sublevel",
     "eq": "orbitals = 2l + 1",
     "note": "s = 1, p = 3, d = 5, f = 7. Each orbital holds 2 electrons.",
     "src": "Anki deck + class correction"
    },
    {
     "n": "Electrons in a sublevel",
     "eq": "max e⁻ = 4l + 2 = 2(2l + 1)",
     "note": "s = 2, p = 6, d = 10, f = 14.",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Orbitals and electrons in an energy level",
     "eq": "orbitals = n²;  max e⁻ = 2n²",
     "note": "n = 3 → 9 orbitals, 18 electrons.",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Moles",
     "eq": "n = mass (g) ÷ molar mass (g/mol)",
     "note": "Particles = n × N_A.",
     "src": "Anki deck"
    }
   ]
  },
  {
   "label": "Ch 2 · The Periodic Table",
   "items": [
    {
     "n": "Effective nuclear charge across a period",
     "eq": "Z_eff ≈ Z − core e⁻   (period 3 core = 10)",
     "note": "Na +1, Mg +2, Al +3 … Cl +7. Same group → about the same Z_eff, but more shells.",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Valence electrons from group number",
     "eq": "groups 1–2: valence e⁻ = group #;  groups 13–18: valence e⁻ = group # − 10",
     "note": "Group 15 → 5 valence e⁻ → typical ion −3.",
     "src": "Lecture"
    },
    {
     "n": "Ion charge to reach an octet",
     "eq": "metals: lose valence e⁻ → +;  nonmetals: gain (8 − valence e⁻) → −",
     "note": "Transition metals lose 4s electrons before 3d (commonly +2).",
     "src": "Lecture"
    },
    {
     "n": "Successive ionization energies",
     "eq": "IE₁ < IE₂ < IE₃ < …  (huge jump when a core electron is removed)",
     "note": "Mg: 738 → 1,450 → 7,730 kJ/mol. The big jump reveals the number of valence electrons.",
     "src": "Lecture"
    },
    {
     "n": "Ionization energy (sign)",
     "eq": "X(g) → X⁺(g) + e⁻    ΔH = IE > 0 (always endothermic)",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Electron affinity (sign)",
     "eq": "X(g) + e⁻ → X⁻(g)    ΔH < 0, but EA is reported as a positive value",
     "note": "Noble gases ≈ 0 (it takes energy to force an electron on).",
     "src": "Review sheet"
    },
    {
     "n": "Ion size",
     "eq": "cation < neutral atom < anion;  isoelectronic: more protons → smaller",
     "note": "Mg²⁺ < Na⁺ < F⁻ < O²⁻ (all 10 electrons).",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Electronegativities to know",
     "eq": "H 2.1 · B 2.0 · C 2.5 · N 3.0 · O 3.5 · F 4.0 · Cl ≈ 3.0 · Cs ≈ 0.7",
     "note": "Exact Pauling values: H 2.20, C 2.55, N 3.04, O 3.44, F 3.98.",
     "src": "Lecture + Review sheet + Anki deck"
    },
    {
     "n": "Bond type from ΔEN",
     "eq": "ΔEN < 0.5 nonpolar · 0.5 ≤ ΔEN < 1.7 polar · ΔEN ≥ 1.7 ionic",
     "note": "C–H (≈ 0.4) is the nonpolar baseline.",
     "src": "Lecture"
    },
    {
     "n": "Periodic trend summary",
     "eq": "↑ toward upper right: Z_eff, IE, EA, EN;   ↑ toward lower left: atomic radius",
     "src": "Lecture + Anki deck + Review sheet"
    }
   ]
  },
  {
   "label": "Ch 3 · Bonding and Chemical Interactions",
   "items": [
    {
     "n": "Formal charge",
     "eq": "FC = V − N − B   (valence − dots − sticks)",
     "v": "V = valence e⁻ · N = nonbonding e⁻ · B = bonds",
     "note": "NH₄⁺: 5 − 0 − 4 = +1. Best structure: formal charges near 0, negative charge on the more electronegative atom.",
     "src": "Lecture + Recap + Anki deck"
    },
    {
     "n": "Dipole moment",
     "eq": "μ = q · d",
     "v": "q = charge magnitude · d = separation distance (unit: debye)",
     "note": "Molecular polarity = vector sum of bond dipoles. CO₂ and CF₄ have polar bonds but μ = 0 (symmetry).",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Bond type from ΔEN",
     "eq": "ΔEN < 0.5 nonpolar · 0.5–1.7 polar · ≥ 1.7 ionic",
     "note": "C–H (≈ 0.4) counts as nonpolar. Coordinate covalent = both electrons from one atom (Lewis base → Lewis acid).",
     "src": "Lecture + Recap + Review sheet"
    },
    {
     "n": "Bond order trends",
     "eq": "single → double → triple: length ↓, energy ↑",
     "note": "Single = 1σ; double = 1σ + 1π; triple = 1σ + 2π. One σ > one π, but a double bond > single bond overall. Forming bonds releases energy.",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Electron groups → shape",
     "eq": "2 sp 180° · 3 sp² 120° · 4 sp³ 109.5° · 5 sp³d 90/120° · 6 sp³d² 90°",
     "v": "groups = bonded atoms + lone pairs",
     "note": "4 groups: CH₄ tetrahedral (109.5°), NH₃ trigonal pyramidal (~107°), H₂O bent (~104.5°).",
     "src": "Review sheet + Anki deck"
    },
    {
     "n": "Electron domain count",
     "eq": "domains = bonds (any order) + lone pairs → fill s, p, p, p, d, d",
     "note": "2 sp · 3 sp² · 4 sp³ · 5 sp³d · 6 sp³d². Double/triple bond = 1 domain (π bonds use unhybridized p orbitals). H isn't hybridized. Resonance-participating atom → sp² (amide N is planar).",
     "src": "VSEPR lecture"
    },
    {
     "n": "Shapes with lone pairs (bonds + lone pairs)",
     "eq": "3+1 trigonal pyramidal · 2+2 bent · 4+1 seesaw · 3+2 T-shaped · 2+3 linear · 5+1 square pyramidal · 4+2 square planar",
     "note": "Examples: NH₃, H₂O, SF₄, ClF₃, XeF₂, BrF₅, XeF₄. 5-domain lone pairs go equatorial; 6-domain lone pairs sit opposite (180°).",
     "src": "VSEPR lecture + Review sheet"
    },
    {
     "n": "Repulsion strength",
     "eq": "LP–LP > LP–BP > BP–BP",
     "note": "Lone pairs take more space → CH₄ 109.5° > NH₃ ~107° > H₂O ~104.5°.",
     "src": "VSEPR lecture + Anki deck"
    },
    {
     "n": "% s character",
     "eq": "sp 50% · sp² 33% · sp³ 25%",
     "note": "More s character → shorter, stronger bonds, more electronegative atom.",
     "src": "Anki deck"
    },
    {
     "n": "Octet exceptions",
     "eq": "incomplete: H, He (2), Be (4), B (6) · expanded: period 3+ (P, S, Cl…) · odd: NO (11 e⁻)",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "IMF strength",
     "eq": "ion–dipole > H-bond > dipole–dipole > induced dipoles > London dispersion",
     "note": "H-bond donor = H on F/O/N; acceptor = lone pair on F/O/N. Branching ↓ dispersion forces.",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "IMFs vs phase behavior",
     "eq": "stronger IMF → ↑ boiling point, ↓ vapor pressure",
     "note": "Bigger, more polarizable electron cloud → stronger dispersion (2-F < 2-Cl < 2-Br-butane boiling points). Like dissolves like.",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Electron vs molecular geometry",
     "eq": "electron geometry = all domains · molecular geometry = atoms only",
     "note": "CH₄, NH₃, H₂O: all tetrahedral electron geometry (sp³); shapes tetrahedral / trigonal pyramidal / bent.",
     "src": "Hybridization recap"
    }
   ]
  },
  {
   "label": "Ch 4 · Compounds and Stoichiometry",
   "items": [
    {
     "n": "Moles from mass",
     "eq": "n = mass ÷ molar mass",
     "v": "n in mol · mass in g · molar mass in g/mol",
     "note": "48 g glucose ÷ 180 g/mol ≈ 0.27 mol. Estimate with easy fractions.",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "Moles from particles",
     "eq": "n = N ÷ N_A   ·   N = n × N_A",
     "v": "N_A = 6.022 × 10²³ mol⁻¹",
     "note": "Moles is always the smaller number. g/mol = amu/molecule (numerically).",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Percent composition",
     "eq": "% element = (mass of element in formula ÷ molar mass) × 100",
     "note": "Glucose: C 40%, H 6.7%, O 53.3%. Same empirical formula → same %.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Empirical → molecular formula",
     "eq": "multiplier = molar mass ÷ empirical formula mass",
     "note": "From % data: assume 100 g → grams → moles → divide by smallest.",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Molarity",
     "eq": "M = mol solute ÷ L solution",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "Equivalents",
     "eq": "equivalents = mass ÷ GEW   ·   GEW = molar mass ÷ n",
     "v": "n = H⁺ (or e⁻, etc.) per formula unit",
     "note": "H₂CO₃: 62 ÷ 2 = 31 g/eq.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Normality",
     "eq": "N = equivalents ÷ L = n × M",
     "note": "1 M H₂SO₄ = 2 N; 1 N H₂SO₄ = 0.5 M; 1 M H₃PO₄ = 3 N.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Percent yield",
     "eq": "% yield = (actual ÷ theoretical) × 100",
     "note": "Theoretical yield comes from the limiting reagent (the one that makes the least product).",
     "src": "Anki deck"
    },
    {
     "n": "Limiting reagent method",
     "eq": "grams → moles → ÷ coefficient → smallest = limiting",
     "note": "Compare moles to the balanced ratio, never grams.",
     "src": "Anki deck"
    },
    {
     "n": "Conservation",
     "eq": "mass reactants = mass products · charge in = charge out",
     "note": "Balance C, then H, then O last; 'make your odds even.'",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Density",
     "eq": "ρ = m ÷ V",
     "src": "Anki deck"
    },
    {
     "n": "Oxyanion naming",
     "eq": "hypo-…-ite < -ite < -ate < per-…-ate (more O →)",
     "note": "ClO⁻, ClO₂⁻, ClO₃⁻, ClO₄⁻. Acids: -ate → -ic; -ite → -ous. Roman numerals / -ous (lower) / -ic (higher) for metal charges.",
     "src": "Lecture + Review sheet"
    }
   ]
  },
  {
   "label": "Ch 5 · Chemical Kinetics",
   "items": [
    {
     "n": "Rate law",
     "eq": "rate = k[A]ˣ[B]ʸ",
     "v": "x, y = orders (from experiment, not coefficients) · overall order = x + y",
     "note": "Change one concentration at a time: rate × 2ˣ when [A] × 2. Check with a trial where both change.",
     "src": "Lecture + Recap + Review sheet"
    },
    {
     "n": "Rate definition",
     "eq": "rate = −(1/a)Δ[A]/Δt = (1/c)Δ[C]/Δt",
     "v": "for aA + bB → cC + dD",
     "src": "Review sheet"
    },
    {
     "n": "Zero order",
     "eq": "rate = k · [A] = [A]₀ − kt · t½ = [A]₀/2k · k in M/s",
     "note": "[A] vs t linear. Saturated enzyme (high [S]).",
     "src": "Review sheet + Anki deck"
    },
    {
     "n": "First order",
     "eq": "rate = k[A] · ln[A] = ln[A]₀ − kt · t½ = 0.693/k · k in s⁻¹",
     "note": "ln[A] vs t linear. t½ constant (radioactive decay). After n half-lives: (½)ⁿ left.",
     "src": "Review sheet + Anki deck"
    },
    {
     "n": "Second order",
     "eq": "rate = k[A]² · 1/[A] = 1/[A]₀ + kt · t½ = 1/(k[A]₀) · k in M⁻¹s⁻¹",
     "note": "1/[A] vs t linear.",
     "src": "Review sheet + Anki deck"
    },
    {
     "n": "Units of k",
     "eq": "M^(1 − overall order) · s⁻¹",
     "src": "Anki deck"
    },
    {
     "n": "Arrhenius",
     "eq": "k = A·e^(−Eₐ/RT)",
     "v": "A = frequency factor · Eₐ = activation energy · T in K",
     "note": "T ↑ → k ↑; Eₐ ↓ (catalyst) → k ↑; A ↑ → k ↑.",
     "src": "Review sheet + Anki deck"
    },
    {
     "n": "Catalysts",
     "eq": "lower Eₐ (forward & reverse) · ΔG, ΔH, K unchanged",
     "note": "Stabilize the transition state. Regenerated (appear as a reactant first). Intermediates appear as a product first.",
     "src": "Lecture + Recap + Anki deck"
    },
    {
     "n": "Kinetic vs thermodynamic product",
     "eq": "kinetic: low Eₐ, fast, low T, less stable · thermodynamic: high Eₐ, more stable (more −ΔG), high T, long time",
     "src": "Recap + Anki deck"
    },
    {
     "n": "Hammond postulate",
     "eq": "exergonic → early transition state (reactant-like) · endergonic → late (product-like)",
     "src": "Lecture + Recap"
    }
   ]
  },
  {
   "label": "Ch 6 · Equilibrium",
   "items": [
    {
     "n": "Equilibrium constant",
     "eq": "K = [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ",
     "note": "Coefficients → exponents. Exclude pure solids and liquids (activity = 1). Only T changes K.",
     "src": "Lecture + Recap + Review sheet"
    },
    {
     "n": "Reaction quotient",
     "eq": "Q < K → forward · Q = K → equilibrium · Q > K → reverse",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "Manipulating K",
     "eq": "reverse → 1/K · coefficients × n → Kⁿ · add reactions → multiply K's",
     "src": "Anki deck"
    },
    {
     "n": "Free energy & K",
     "eq": "ΔG° = −RT ln K   ·   K = e^(−ΔG°/RT)",
     "note": "K > 1 ↔ ΔG° < 0. K = 1 ↔ ΔG° = 0.",
     "src": "Lecture + Recap + Anki deck"
    },
    {
     "n": "Free energy & Q",
     "eq": "ΔG = ΔG° + RT ln Q = RT ln(Q/K)",
     "src": "Anki deck"
    },
    {
     "n": "Free energy & cell potential",
     "eq": "ΔG° = −nFE°cell · E°cell = (RT/nF) ln K · E = (TΔS − ΔH)/nF",
     "src": "Lecture + Recap + Anki deck"
    },
    {
     "n": "Acid dissociation",
     "eq": "Ka = [H₃O⁺][A⁻]/[HA] · pKa = −log Ka · Kw = Ka·Kb",
     "note": "Acetic acid: Ka 1.8 × 10⁻⁵, pKa ≈ 4.75. Strong acids: HCl, HBr, HI, HNO₃, H₂SO₄, HClO₄.",
     "src": "Lecture + Recap + Anki deck"
    },
    {
     "n": "Weak acid (ICE shortcut)",
     "eq": "[H⁺] ≈ √(Ka·C) · % dissociation = [H⁺]/C × 100",
     "src": "Lecture"
    },
    {
     "n": "Solubility product",
     "eq": "Ksp = [M]ᵐ[X]ˣ  (no denominator)",
     "src": "Anki deck"
    },
    {
     "n": "Le Châtelier",
     "eq": "add reactant / remove product → right · ↑P → fewer gas moles · exothermic + heat → left (K ↓)",
     "note": "Common ion → less dissociation. Catalyst or inert gas (constant V) → no shift.",
     "src": "Lecture + Recap + Anki deck"
    },
    {
     "n": "Bicarbonate buffer",
     "eq": "CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻",
     "note": "pH ↓ → breathe faster (blow off CO₂). pH ↑ → breathe slower.",
     "src": "Anki deck + Review sheet"
    }
   ]
  },
  {
   "label": "Math tools (Ch 6 lecture)",
   "items": [
    {
     "n": "Log rules",
     "eq": "log(ab) = log a + log b · log(a/b) = log a − log b · log aⁿ = n log a",
     "note": "log_b(N) = x ↔ bˣ = N. p(X) = −log X. ln x ≈ 2.303 log x.",
     "src": "Math lecture + Recap"
    },
    {
     "n": "Log approximations",
     "eq": "log 2 ≈ 0.3 · log 3 ≈ 0.48 · log 3.2 ≈ 0.5 · log 6 ≈ 0.8 · log 8 ≈ 0.9",
     "note": "−log(a × 10⁻ⁿ) = n − log a.",
     "src": "Math lecture"
    },
    {
     "n": "Metric prefixes",
     "eq": "M 10⁶ · k 10³ · d 10⁻¹ · c 10⁻² · m 10⁻³ · μ 10⁻⁶ · n 10⁻⁹ · p 10⁻¹²",
     "src": "Math lecture"
    },
    {
     "n": "Derived SI units",
     "eq": "N = kg·m/s² · J = kg·m²/s² · W = J/s = kg·m²/s³",
     "src": "Math lecture"
    },
    {
     "n": "Percent swap",
     "eq": "x% of y = y% of x",
     "note": "47% of 50 = 50% of 47 = 23.5.",
     "src": "Math lecture"
    }
   ]
  },
  {
   "label": "Ch 7 · Thermochemistry",
   "items": [
    {
     "n": "First law",
     "eq": "ΔU = Q − W",
     "v": "Q = heat added to system · W = work done by system",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Pressure–volume work",
     "eq": "W_by gas = PΔV   (W_on gas = −PΔV)",
     "note": "Area under the P–V curve. 1 L·atm ≈ 101 J.",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Process types",
     "eq": "isothermal: ΔU = 0, Q = W · adiabatic: Q = 0, ΔU = −W · isochoric: W = 0, ΔU = Q · isobaric: W = PΔV",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "Calorimetry",
     "eq": "q = mcΔT",
     "v": "c(water) = 4.18 J/g·°C (1 cal/g·°C)",
     "note": "Coffee-cup (constant P) → ΔH. Bomb (constant V) → ΔU.",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Phase-change heat",
     "eq": "q = m·L  (L = ΔH_fus or ΔH_vap)",
     "note": "Temperature constant on plateaus. Water: 334 J/g fusion, 2260 J/g vaporization.",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "ΔH from heats of formation",
     "eq": "ΔH°rxn = ΣΔH°f(products) − ΣΔH°f(reactants)",
     "note": "ΔH°f of an element in its standard state = 0.",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "ΔH from bond energies",
     "eq": "ΔH = Σ bonds broken − Σ bonds formed",
     "note": "Reverse of the formation formula (reactants − products).",
     "src": "Recap + Anki deck + Review sheet"
    },
    {
     "n": "Hess's law",
     "eq": "ΔH_total = ΔH₁ + ΔH₂ + …",
     "note": "Reverse a step → flip sign; × n → ΔH × n.",
     "src": "Recap + Review sheet"
    },
    {
     "n": "Entropy",
     "eq": "ΔS = q_rev/T · ΔS°rxn = ΣS°(products) − ΣS°(reactants)",
     "note": "ΔS_universe > 0 for spontaneous processes. S ↑ with gas moles, melting, dissolving, T.",
     "src": "Review sheet + Anki deck"
    },
    {
     "n": "Gibbs free energy",
     "eq": "ΔG = ΔH − TΔS",
     "note": "(−,+) always spontaneous · (+,−) never · (−,−) low T · (+,+) high T. Crossover T = ΔH/ΔS.",
     "src": "Lecture + Recap + Anki deck"
    },
    {
     "n": "Spontaneity",
     "eq": "ΔG < 0 spontaneous · ΔG = 0 equilibrium · ΔG > 0 non-spontaneous",
     "src": "Anki deck"
    },
    {
     "n": "Conditions & temperature",
     "eq": "standard: 298 K, 1 atm, 1 M · STP: 273 K, 1 atm · K = °C + 273 · °F = (9/5)°C + 32",
     "note": "25 °C = 77 °F; 37 °C = 98.6 °F.",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "State functions",
     "eq": "P, D, T, V, H, U, G, S (path functions: Q, W)",
     "src": "Lecture + Anki deck"
    }
   ]
  },
  {
   "label": "Ch 8 · The Gas Phase",
   "items": [
    {
     "n": "Pressure units",
     "eq": "1 atm = 760 mmHg = 760 torr = 101.3 kPa ≈ 14.7 psi",
     "note": "P = F/A; 1 Pa = 1 N/m².",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "Ideal gas law",
     "eq": "PV = nRT",
     "v": "R = 0.0821 L·atm/mol·K = 8.314 J/mol·K · T in K",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "Combined gas law",
     "eq": "P₁V₁/(n₁T₁) = P₂V₂/(n₂T₂)",
     "note": "Cancel what's constant to get the simple laws.",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "Simple gas laws",
     "eq": "Boyle P₁V₁ = P₂V₂ · Charles V₁/T₁ = V₂/T₂ · Gay-Lussac P₁/T₁ = P₂/T₂ · Avogadro V₁/n₁ = V₂/n₂",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Gas density & molar mass",
     "eq": "ρ = PM/RT   ·   M = ρRT/P",
     "note": "Or M = mass ÷ n with n from PV = nRT.",
     "src": "Lecture + Review sheet"
    },
    {
     "n": "Molar volume",
     "eq": "1 mol ideal gas = 22.4 L at STP (273 K, 1 atm)",
     "note": "Same T, P: liter ratios = mole ratios (gases only).",
     "src": "Lecture part 2 + Anki deck"
    },
    {
     "n": "Dalton's law",
     "eq": "P_total = P_A + P_B + … · P_A = X_A·P_total",
     "v": "X_A = n_A / n_total",
     "src": "Lecture part 2 + Review sheet"
    },
    {
     "n": "Henry's law",
     "eq": "[A] = k_H·P_A   ·   [A]₁/P₁ = [A]₂/P₂",
     "note": "Gas solubility ∝ its partial pressure (the bends, soda fizz).",
     "src": "Lecture part 2 + Review sheet"
    },
    {
     "n": "Kinetic energy of a gas",
     "eq": "KE_avg = ½mv² = (3/2)k_B·T",
     "v": "k_B = 1.38 × 10⁻²³ J/K",
     "note": "Depends only on T. U(monatomic) = (3/2)nRT.",
     "src": "Lecture part 2 + Anki deck + Review sheet"
    },
    {
     "n": "rms speed",
     "eq": "u_rms = √(3RT/M)",
     "v": "R = 8.314 · M in kg/mol",
     "src": "Lecture part 2 + Review sheet"
    },
    {
     "n": "Graham's law",
     "eq": "r₁/r₂ = √(M₂/M₁)",
     "note": "Lighter gas effuses/diffuses faster.",
     "src": "Lecture part 2 + Review sheet"
    },
    {
     "n": "Van der Waals",
     "eq": "(P + an²/V²)(V − nb) = nRT",
     "v": "a = attractions · b = molecular volume",
     "note": "Ideal at high T, low P. Moderate high P / low T → V < ideal; extreme P → V > ideal.",
     "src": "Lecture part 2 + Review sheet"
    }
   ]
  },
  {
   "label": "Ch 9 · Solutions",
   "items": [
    {
     "n": "Concentration units",
     "eq": "M = mol solute / L solution · m = mol solute / kg solvent · X_A = n_A / n_total",
     "note": "% by mass = mass solute / mass solution × 100. N = n × M.",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Dilution",
     "eq": "M₁V₁ = M₂V₂",
     "src": "Lecture + Anki deck"
    },
    {
     "n": "Solubility product",
     "eq": "Ksp = [A]ᵃ[B]ᵇ  (solid excluded)",
     "note": "For AB: molar solubility s = √Ksp. For AB₂: Ksp = 4s³.",
     "src": "Lecture + Recap + Review sheet"
    },
    {
     "n": "Ion product vs Ksp",
     "eq": "Q < Ksp unsaturated · Q = Ksp saturated · Q > Ksp precipitate",
     "note": "Common ion → solubility ↓. Complex-ion formation (large Kf) → solubility ↑.",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Raoult's law",
     "eq": "P_A = X_A·P°_A",
     "note": "Nonvolatile solute lowers vapor pressure.",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Boiling point elevation",
     "eq": "ΔTb = i·Kb·m",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Freezing point depression",
     "eq": "ΔTf = i·Kf·m",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Osmotic pressure",
     "eq": "Π = iMRT",
     "v": "i = van 't Hoff factor (glucose 1, NaCl 2, CaCl₂ 3)",
     "note": "Osmolarity = i × M. Water moves toward higher solute concentration. Oncotic = osmotic pressure from plasma proteins.",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "Solubility rules (always soluble)",
     "eq": "Group 1, NH₄⁺, NO₃⁻ salts",
     "note": "Halides except Ag⁺, Pb²⁺, Hg₂²⁺. Sulfates except Ca²⁺, Sr²⁺, Ba²⁺, Pb²⁺, Hg₂²⁺, Ag⁺. OH⁻, CO₃²⁻, PO₄³⁻, S²⁻ mostly insoluble.",
     "src": "Anki deck + Review sheet"
    }
   ]
  },
  {
   "label": "Ch 10 · Acids and Bases",
   "items": [
    {
     "n": "pH & pOH",
     "eq": "pH = −log[H⁺] · pOH = −log[OH⁻] · pH + pOH = 14",
     "note": "−log(A × 10⁻ᴮ) ≈ B − log A.",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Acid/base constants",
     "eq": "Ka = [H₃O⁺][A⁻]/[HA] · Kb = [BH⁺][OH⁻]/[B] · Ka·Kb = Kw · pKa + pKb = 14",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "Henderson–Hasselbalch",
     "eq": "pH = pKa + log([A⁻]/[HA])   ·   pOH = pKb + log([BH⁺]/[B])",
     "note": "Buffer works best within ±1 of pKa. At half-equivalence, pH = pKa.",
     "src": "Recap + Anki deck + Review sheet"
    },
    {
     "n": "Weak acid pH",
     "eq": "[H⁺] ≈ √(Ka·C)",
     "src": "Lecture"
    },
    {
     "n": "Equivalence point",
     "eq": "N_a·V_a = N_b·V_b",
     "note": "SA + SB → pH 7 · WA + SB → pH > 7 · WB + SA → pH < 7. Indicator range should match the equivalence pH.",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Strong acids",
     "eq": "HCl, HBr, HI, HNO₃, H₂SO₄, HClO₄ (HClO₃)",
     "note": "HF is weak.",
     "src": "Lecture + Recap"
    },
    {
     "n": "Conjugate base stability (acid strength)",
     "eq": "size (down a group) · electronegativity (across a period) · resonance · induction · hybridization (more s character)",
     "src": "Lecture + High-yield lecture"
    },
    {
     "n": "Polyprotic acids",
     "eq": "H₃PO₄ pKa ≈ 2.1, 7.2, 12.3 · H₂CO₃ pKa₁ ≈ 6.1",
     "note": "One buffer region and equivalence point per proton.",
     "src": "Lecture + Anki deck"
    }
   ]
  },
  {
   "label": "Ch 11 · Oxidation–Reduction",
   "items": [
    {
     "n": "Redox definitions",
     "eq": "OIL RIG: oxidation is loss, reduction is gain (of e⁻)",
     "note": "Oxidizing agent is reduced; reducing agent is oxidized.",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "Oxidation number rules",
     "eq": "element = 0 · monatomic ion = charge · F = −1 · O = −2 (peroxide −1) · H = +1 (metal hydride −1) · Σ = overall charge",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Half-reaction balancing (acidic)",
     "eq": "atoms → O with H₂O → H with H⁺ → charge with e⁻ → equalize e⁻ → add",
     "note": "Basic: then add OH⁻ to both sides to cancel H⁺.",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Net ionic equation",
     "eq": "split (aq) ionic compounds · keep s, l, g · cancel spectators",
     "src": "Anki deck + Review sheet"
    }
   ]
  },
  {
   "label": "Ch 12 · Electrochemistry",
   "items": [
    {
     "n": "Cell potential",
     "eq": "E°cell = E°red(cathode) − E°red(anode)",
     "note": "Higher E° is reduced. Don't multiply E° by coefficients.",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "Free energy & cell potential",
     "eq": "ΔG° = −nFE°cell = −RT ln K",
     "v": "F ≈ 96,485 C/mol e⁻",
     "src": "Lecture + Anki deck + Review sheet"
    },
    {
     "n": "Cell types",
     "eq": "galvanic: E > 0, ΔG < 0, anode (−) · electrolytic: E < 0, ΔG > 0, anode (+) · concentration: E° = 0",
     "note": "An Ox, Red Cat. Electrons flow anode → cathode.",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Nernst equation",
     "eq": "E = E° − (RT/nF) ln Q = E° − (0.0592/n) log Q  (25 °C)",
     "src": "Anki deck + Review sheet"
    },
    {
     "n": "Electrolysis (Faraday's law)",
     "eq": "mol e⁻ = I·t / F",
     "v": "I in A · t in s",
     "src": "Anki deck"
    },
    {
     "n": "ETC reduction potentials",
     "eq": "NAD⁺ −0.32 → FAD ~0 → Q +0.05 → cyt c +0.25 → O₂ +0.82 V",
     "note": "Electrons flow toward higher E°; complexes I, III, IV pump H⁺.",
     "src": "Lecture"
    }
   ]
  },
  {
   "label": "Khan Academy corrections (what the videos got wrong)",
   "items": [
    {
     "n": "Conjugate strength",
     "eq": "Weak acid → WEAK conjugate base (Ka·Kb = Kw); only very weak acids give strong bases",
     "note": "Khan's titration-curve article: 'weak acids have strong conjugate bases'.",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "Orbital vs subshell",
     "eq": "Each orbital holds 2 e⁻; p subshell (3 orbitals) holds 6",
     "note": "Khan's article: six electrons 'living in an orbital of type p'.",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "Reversible process",
     "eq": "Quasi-static, near equilibrium, ΔS_univ = 0",
     "note": "A Khan Gibbs video calls this idealization 'irreversible'.",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "1 atm",
     "eq": "101,325 Pa = 760 mm Hg",
     "note": "Khan's barometer video: 103,000 Pa → 0.77 m.",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "Alcohol oxidation by dichromate",
     "eq": "Cr(VI) (orange) → Cr(III) (green)",
     "note": "One Khan video says chromium goes from '4+' to 3+.",
     "src": "Khan Academy F1–5 review"
    }
   ]
  }
 ]
};
