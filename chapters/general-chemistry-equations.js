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
  }
 ]
};
