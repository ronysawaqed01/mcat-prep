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
  }
 ]
};
