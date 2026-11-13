window.SHEET_DATA=window.SHEET_DATA||{};
window.SHEET_DATA["physics-equations"]={
 "title": "Physics & Math Equation Sheet: Equations, Trends, Diagrams",
 "subject": "Physics and Math",
 "intro": "Every equation, constant and trend from the 12 Kaplan Physics & Math chapters, pulled from the Science Simplified, Yusuf/Rayan and Ace the MCAT videos, the Anki decks and the review sheet. It includes diagrams, a 'fast answer' proportionality table, and a list of mistakes in the source lectures, corrected. Search it, jump to a chapter, or print it.",
 "groups": [
  {
   "label": "Constants & conversions to know cold",
   "items": [
    {
     "n": "Acceleration due to gravity",
     "eq": "g = 9.8 m/s² ≈ 10 m/s²",
     "src": "Ace the MCAT + Review sheet",
     "note": "Use 10 for estimation unless the answers are close (e.g., 78,400 vs 80,000)."
    },
    {
     "n": "Universal gravitational constant",
     "eq": "G = 6.67 × 10⁻¹¹ N·m²/kg²",
     "src": "Yusuf/Rayan lectures",
     "note": "= m³/(kg·s²). One lecture wrote m³/kg² (missing s²)."
    },
    {
     "n": "Coulomb's constant",
     "eq": "k = 1/(4πε₀) = 8.99 × 10⁹ ≈ 9 × 10⁹ N·m²/C²",
     "src": "Science Simplified + Yusuf/Rayan lectures"
    },
    {
     "n": "Permittivity of free space",
     "eq": "ε₀ = 8.85 × 10⁻¹² C²/(N·m²)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Permeability of free space",
     "eq": "μ₀ = 4π × 10⁻⁷ T·m/A",
     "src": "Yusuf/Rayan lectures",
     "note": "A = amperes (a lecture said 'angstroms')."
    },
    {
     "n": "Elementary charge",
     "eq": "e = 1.6 × 10⁻¹⁹ C; 1 C ≈ 6.24 × 10¹⁸ electrons",
     "src": "Ace the MCAT"
    },
    {
     "n": "Speed of light",
     "eq": "c = 3.0 × 10⁸ m/s",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Planck's constant",
     "eq": "h = 6.6 × 10⁻³⁴ J·s (= J/Hz)",
     "src": "Ace the MCAT + Yusuf/Rayan lectures",
     "note": "Units derive from E = hf: J ÷ Hz = J·s = kg·m²/s."
    },
    {
     "n": "Electron-volt",
     "eq": "1 eV = 1.6 × 10⁻¹⁹ J",
     "src": "Kaplan + Anki deck",
     "note": "Energy unit (charge × 1 V), not a potential."
    },
    {
     "n": "Atmospheric pressure",
     "eq": "1 atm = 1.013 × 10⁵ Pa = 101.3 kPa = 760 mmHg = 760 torr",
     "src": "Ace the MCAT + Review sheet",
     "note": "≈100 kPa for estimation. Each 10 m of water ≈ +1 atm."
    },
    {
     "n": "Density of water",
     "eq": "ρ = 1 g/cm³ = 1 g/mL = 1,000 kg/m³ = 1 kg/L",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Specific heat of water",
     "eq": "c = 1 cal/(g·°C) = 4.184 J/(g·K)",
     "src": "Kaplan + Anki deck",
     "note": "Same number per °C or per K (degree sizes are equal)."
    },
    {
     "n": "Speed of sound",
     "eq": "≈343 m/s in air at 20–25 °C; ≈331 m/s at 0 °C; ≈1,500 m/s in water; ≈1,540 m/s in soft tissue",
     "src": "Kaplan + Anki deck",
     "note": "One lecture said ≈300 m/s at 0 °C; use ≈331."
    },
    {
     "n": "Temperature conversions",
     "eq": "K = °C + 273; °F = (9/5)°C + 32",
     "src": "Kaplan + Anki deck",
     "note": "Absolute zero = 0 K = −273.15 °C = −459.67 °F."
    },
    {
     "n": "Metric prefixes",
     "eq": "G 10⁹ · M 10⁶ · k 10³ · c 10⁻² · m 10⁻³ · μ 10⁻⁶ · n 10⁻⁹ · Å 10⁻¹⁰ m · p 10⁻¹²",
     "src": "Kaplan + Anki deck",
     "note": "Square/cube the whole factor: 1 m² = 10⁴ cm², 1 m³ = 10⁶ cm³ = 1,000 L."
    },
    {
     "n": "Derived SI units",
     "eq": "N = kg·m/s² · J = N·m = kg·m²/s² · W = J/s · Pa = N/m² · V = J/C · Ω = V/A · F = C/V · T = N/(A·m)",
     "src": "Yusuf/Rayan lectures",
     "note": "If you forget an equation, rebuild it from units (Yusuf's #1 tip)."
    }
   ]
  },
  {
   "label": "Ch 1: Kinematics & Dynamics",
   "fig": "<svg viewBox=\"0 0 800 220\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Position, velocity and acceleration versus time for constant acceleration\" font-family=\"IBM Plex Sans, system-ui, sans-serif\"><defs><marker id=\"ahm\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#444\"/></marker></defs><rect x=\"40\" y=\"20\" width=\"200\" height=\"140\" fill=\"#fbfaf7\" stroke=\"#ccc\"/><line x1=\"40\" y1=\"90.0\" x2=\"240\" y2=\"90.0\" stroke=\"#bbb\" stroke-dasharray=\"3 3\"/><text x=\"140.0\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#222\">time</text><text x=\"32\" y=\"90.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#222\" transform=\"rotate(-90 32 90.0)\">position x</text><path d=\"M40 90 Q 140 90 240 25\" fill=\"none\" stroke=\"#1f5f8b\" stroke-width=\"2.5\"/><text x=\"140\" y=\"190\" font-size=\"12\" text-anchor=\"middle\" fill=\"#444\">slope = velocity</text><rect x=\"300\" y=\"20\" width=\"200\" height=\"140\" fill=\"#fbfaf7\" stroke=\"#ccc\"/><line x1=\"300\" y1=\"90.0\" x2=\"500\" y2=\"90.0\" stroke=\"#bbb\" stroke-dasharray=\"3 3\"/><text x=\"400.0\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#222\">time</text><text x=\"292\" y=\"90.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#222\" transform=\"rotate(-90 292 90.0)\">velocity v</text><line x1=\"300\" y1=\"90\" x2=\"500\" y2=\"30\" stroke=\"#1f5f8b\" stroke-width=\"2.5\"/><path d=\"M300 90 L500 30 L500 90 Z\" fill=\"#1f5f8b\" opacity=\".12\"/><text x=\"400\" y=\"190\" font-size=\"12\" text-anchor=\"middle\" fill=\"#444\">slope = a · area = displacement</text><rect x=\"560\" y=\"20\" width=\"200\" height=\"140\" fill=\"#fbfaf7\" stroke=\"#ccc\"/><line x1=\"560\" y1=\"90.0\" x2=\"760\" y2=\"90.0\" stroke=\"#bbb\" stroke-dasharray=\"3 3\"/><text x=\"660.0\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#222\">time</text><text x=\"552\" y=\"90.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#222\" transform=\"rotate(-90 552 90.0)\">acceleration a</text><line x1=\"560\" y1=\"60\" x2=\"760\" y2=\"60\" stroke=\"#1f5f8b\" stroke-width=\"2.5\"/><rect x=\"560\" y=\"60\" width=\"200\" height=\"30\" fill=\"#1f5f8b\" opacity=\".12\"/><text x=\"660\" y=\"190\" font-size=\"12\" text-anchor=\"middle\" fill=\"#444\">area = Δv</text><text x=\"400\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#666\">Constant positive acceleration from rest. Dashed line = zero. Area below zero counts as negative.</text></svg>",
   "items": [
    {
     "n": "Average velocity / speed",
     "eq": "v̄ = Δx/Δt (displacement) · speed = distance/time",
     "src": "Ace the MCAT",
     "note": "Round trip → v̄ = 0 even though the speed isn't zero."
    },
    {
     "n": "Acceleration",
     "eq": "a = Δv/Δt",
     "src": "Kaplan + Anki deck",
     "note": "Opposite signs of v and a → slowing down."
    },
    {
     "n": "Kinematics (constant a)",
     "eq": "v = v₀ + at · Δx = v₀t + ½at² · v² = v₀² + 2aΔx · Δx = ½(v₀ + v)t",
     "src": "Kaplan + Anki deck",
     "note": "Pick the equation missing the variable you neither have nor need. No t → v² = v₀² + 2aΔx."
    },
    {
     "n": "Free fall",
     "eq": "a = −g; t to fall h from rest = √(2h/g); v = √(2gh)",
     "src": "Kaplan + Anki deck",
     "note": "Mass doesn't matter (without air)."
    },
    {
     "n": "Projectile components",
     "eq": "vₓ = v₀cos θ (constant) · v_y = v₀sin θ − gt",
     "src": "Kaplan + Anki deck",
     "note": "Peak: v_y = 0, speed = vₓ. Horizontal launch: fall time depends only on height."
    },
    {
     "n": "Projectile extras",
     "eq": "t_peak = v₀sin θ/g · range (level ground) = v₀² sin 2θ/g",
     "src": "Kaplan + Anki deck",
     "note": "Max range at 45° on level ground."
    },
    {
     "n": "Newton's 2nd law",
     "eq": "ΣF = ma",
     "src": "Kaplan + Anki deck",
     "note": "Always use NET force."
    },
    {
     "n": "Newton's 3rd law",
     "eq": "F_AB = −F_BA",
     "src": "Kaplan + Anki deck",
     "note": "Pairs act on DIFFERENT objects, so they never cancel."
    },
    {
     "n": "Weight",
     "eq": "W = mg",
     "src": "Kaplan + Anki deck",
     "note": "Mass is constant; weight depends on g."
    },
    {
     "n": "Universal gravitation",
     "eq": "F = Gm₁m₂/r²",
     "src": "Kaplan + Anki deck",
     "note": "Inverse-square: 2r → ¼F."
    },
    {
     "n": "Friction",
     "eq": "f_s ≤ μ_sN (self-adjusting) · f_k = μ_kN · usually μ_k < μ_s",
     "src": "Kaplan + Anki deck",
     "note": "Static friction equals the applied force until the max is exceeded."
    },
    {
     "n": "Incline",
     "eq": "F∥ = mg sin θ · N = mg cos θ · a (frictionless) = g sin θ · f = μmg cos θ",
     "src": "Review sheet",
     "note": "'Sin is sliding.'"
    },
    {
     "n": "Centripetal",
     "eq": "a_c = v²/r · F_c = mv²/r (net inward force, not a new force)",
     "src": "Kaplan + Anki deck",
     "note": "Points to the center; velocity is tangential."
    },
    {
     "n": "Torque",
     "eq": "τ = rF sin θ (CCW +, CW −) · equilibrium: ΣF = 0 and Στ = 0",
     "src": "Kaplan + Anki deck",
     "note": "CCW-positive is only a sign convention."
    },
    {
     "n": "Lever balance",
     "eq": "F₁r₁ = F₂r₂ (or m₁r₁ = m₂r₂)",
     "src": "Ace the MCAT"
    },
    {
     "n": "Vectors",
     "eq": "|A| = √(Aₓ² + A_y²) · θ = tan⁻¹(A_y/Aₓ) · A·B = AB cos θ (scalar) · |A×B| = AB sin θ (vector)",
     "src": "Review sheet + Yusuf/Rayan lectures"
    }
   ]
  },
  {
   "label": "Inclined plane free body diagram",
   "fig": "<svg viewBox=\"0 0 760 270\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Free body diagram for a block on an inclined plane\" font-family=\"IBM Plex Sans, system-ui, sans-serif\"><defs><marker id=\"ahi\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#444\"/></marker></defs><polygon points=\"60,250 460,250 460,60\" fill=\"#f3efe6\" stroke=\"#999\"/><text x=\"110\" y=\"242\" font-size=\"14\" fill=\"#444\">θ</text><path d=\"M100 250 A 40 40 0 0 0 97 236\" fill=\"none\" stroke=\"#444\"/><g transform=\"rotate(-25.4 290 116)\"><rect x=\"255\" y=\"94\" width=\"70\" height=\"44\" fill=\"#dfe9f2\" stroke=\"#1f5f8b\"/></g><line x1=\"290\" y1=\"116\" x2=\"290\" y2=\"211\" stroke=\"#b03a2e\" stroke-width=\"2.5\" marker-end=\"url(#ahi)\"/><text x=\"296\" y=\"208\" font-size=\"13\" fill=\"#b03a2e\">mg</text><line x1=\"290\" y1=\"116\" x2=\"256\" y2=\"44\" stroke=\"#1f5f8b\" stroke-width=\"2.5\" marker-end=\"url(#ahi)\"/><text x=\"180\" y=\"40\" font-size=\"13\" fill=\"#1f5f8b\">N = mg cos θ</text><line x1=\"290\" y1=\"116\" x2=\"218\" y2=\"150\" stroke=\"#2e7d32\" stroke-width=\"2.5\" marker-end=\"url(#ahi)\"/><text x=\"90\" y=\"156\" font-size=\"13\" fill=\"#2e7d32\">mg sin θ (down the slope)</text><line x1=\"290\" y1=\"116\" x2=\"362\" y2=\"82\" stroke=\"#8e44ad\" stroke-width=\"2.5\" marker-end=\"url(#ahi)\"/><text x=\"330\" y=\"66\" font-size=\"13\" fill=\"#8e44ad\">friction (opposes sliding)</text><text x=\"490\" y=\"150\" font-size=\"13\" fill=\"#222\">\"SIN is sliding down the slide\"</text><text x=\"490\" y=\"172\" font-size=\"12\" fill=\"#444\">Frictionless: a = g sin θ</text><text x=\"490\" y=\"192\" font-size=\"12\" fill=\"#444\">Check θ = 0: sin = 0, N = mg ✓</text><text x=\"490\" y=\"212\" font-size=\"12\" fill=\"#444\">MA of ramp = length / height</text></svg>",
   "items": [
    {
     "n": "Ramp forces",
     "eq": "F∥ = mg sin θ · F⊥ = N = mg cos θ · f = μ mg cos θ · a = g(sin θ − μ cos θ) sliding down",
     "src": "Review sheet + Yusuf/Rayan lectures",
     "note": "Constant speed up a ramp: push = mg sin θ + friction."
    }
   ]
  },
  {
   "label": "Ch 2: Work & Energy",
   "items": [
    {
     "n": "Work",
     "eq": "W = Fd cos θ",
     "src": "Kaplan + Anki deck",
     "note": "θ = 90° → 0 (normal force, magnetic force, centripetal force)."
    },
    {
     "n": "Work–energy theorem",
     "eq": "W_net = ΔKE",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Kinetic energy",
     "eq": "KE = ½mv²",
     "src": "Kaplan + Anki deck",
     "note": "2v → 4KE."
    },
    {
     "n": "Gravitational PE",
     "eq": "U = mgh (near Earth) · U = −GMm/r (general)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Elastic PE / Hooke's law",
     "eq": "U = ½kx² · F = −kx (k in N/m)",
     "src": "Kaplan + Anki deck",
     "note": "An Ace video gave k as N·m; it is N/m."
    },
    {
     "n": "Mechanical energy",
     "eq": "E = KE + PE = constant (conservative forces only) · ΔE = W_nonconservative",
     "src": "Kaplan + Anki deck",
     "note": "Friction, air resistance and drag remove mechanical energy (→ heat)."
    },
    {
     "n": "Power",
     "eq": "P = W/t = ΔE/t = Fv cos θ",
     "src": "Kaplan + Anki deck",
     "note": "1 kWh = 3.6 × 10⁶ J (energy)."
    },
    {
     "n": "Mechanical advantage",
     "eq": "MA = F_out/F_in · ramp: L/h · lever: effort arm/load arm · movable pulley: 2",
     "src": "Kaplan + Anki deck",
     "note": "Machines trade force for distance; work is unchanged."
    },
    {
     "n": "Efficiency",
     "eq": "η = W_out/W_in = P_out/P_in",
     "src": "Kaplan + Anki deck",
     "note": "Body ≈ 25% efficient → the rest is heat."
    },
    {
     "n": "Work by a gas",
     "eq": "W = PΔV (constant P) = area under the P–V curve",
     "src": "Kaplan + Anki deck",
     "note": "With ΔU = Q − W, W_by gas = +PΔV for expansion. The review sheet's W = −PΔV is the chemistry convention (work ON the gas)."
    }
   ]
  },
  {
   "label": "Ch 3: Thermodynamics",
   "fig": "<svg viewBox=\"0 0 760 300\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Pressure-volume diagram showing isochoric, isothermal, isobaric and adiabatic processes\" font-family=\"IBM Plex Sans, system-ui, sans-serif\"><defs><marker id=\"ahp\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#444\"/></marker></defs><rect x=\"40\" y=\"20\" width=\"400\" height=\"250\" fill=\"#fbfaf7\" stroke=\"#ccc\"/><text x=\"240\" y=\"292\" font-size=\"13\" text-anchor=\"middle\">Volume V</text><text x=\"18\" y=\"145\" font-size=\"13\" text-anchor=\"middle\" transform=\"rotate(-90 18 145)\">Pressure P</text><line x1=\"130\" y1=\"230\" x2=\"130\" y2=\"70\" stroke=\"#b03a2e\" stroke-width=\"2.5\" marker-end=\"url(#ahp)\"/><text x=\"124\" y=\"190\" font-size=\"11\" fill=\"#b03a2e\" text-anchor=\"end\">isochoric</text><text x=\"124\" y=\"204\" font-size=\"11\" fill=\"#b03a2e\" text-anchor=\"end\">W = 0</text><text x=\"124\" y=\"218\" font-size=\"11\" fill=\"#b03a2e\" text-anchor=\"end\">ΔU = Q</text><path d=\"M130 70 C 210 150, 290 205, 420 225\" fill=\"none\" stroke=\"#1f5f8b\" stroke-width=\"2.5\" marker-end=\"url(#ahp)\"/><text x=\"300\" y=\"150\" font-size=\"12\" fill=\"#1f5f8b\">isothermal: PV = const</text><text x=\"300\" y=\"165\" font-size=\"11\" fill=\"#1f5f8b\">ΔU = 0, Q = W</text><line x1=\"420\" y1=\"230\" x2=\"134\" y2=\"230\" stroke=\"#2e7d32\" stroke-width=\"2.5\" marker-end=\"url(#ahp)\"/><text x=\"280\" y=\"252\" font-size=\"11\" fill=\"#2e7d32\" text-anchor=\"middle\">isobaric: W = PΔV (negative here: compression)</text><path d=\"M130 70 C 160 150, 200 200, 290 224\" fill=\"none\" stroke=\"#8e44ad\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><path d=\"M130 230 L130 70 C 210 150, 290 205, 420 225 L420 230 Z\" fill=\"#1f5f8b\" opacity=\".07\"/><text x=\"470\" y=\"60\" font-size=\"13\" fill=\"#222\">ΔU = Q − W  (W = work BY gas)</text><text x=\"470\" y=\"82\" font-size=\"12\" fill=\"#444\">Work = area under the curve</text><text x=\"470\" y=\"102\" font-size=\"12\" fill=\"#444\">Cycle: W_net = enclosed area (shaded)</text><text x=\"470\" y=\"122\" font-size=\"12\" fill=\"#444\">Clockwise → net work done BY gas</text><text x=\"470\" y=\"142\" font-size=\"12\" fill=\"#444\">ΔU_cycle = 0 (state function)</text><text x=\"470\" y=\"166\" font-size=\"12\" fill=\"#8e44ad\">Purple dashed = adiabatic (steeper than</text><text x=\"470\" y=\"182\" font-size=\"12\" fill=\"#8e44ad\">isothermal): Q = 0, ΔU = −W</text><text x=\"470\" y=\"212\" font-size=\"12\" fill=\"#b03a2e\">Chem convention: ΔU = q + w,</text><text x=\"470\" y=\"228\" font-size=\"12\" fill=\"#b03a2e\">w = work ON gas = −PΔV</text></svg>",
   "items": [
    {
     "n": "Zeroth law",
     "eq": "A ~ B and B ~ C → A ~ C (thermal equilibrium)",
     "src": "Kaplan + Anki deck",
     "note": "Not named for absolute zero; named zeroth because it is more fundamental than the 1st–3rd."
    },
    {
     "n": "First law (physics)",
     "eq": "ΔU = Q − W (W = work BY system)",
     "src": "Kaplan + Anki deck",
     "note": "Chem: ΔU = q + w (w ON system)."
    },
    {
     "n": "Processes",
     "eq": "isothermal ΔU = 0 → Q = W · adiabatic Q = 0 → ΔU = −W · isochoric W = 0 → ΔU = Q · isobaric W = PΔV",
     "src": "Kaplan + Anki deck",
     "note": "One lecture wrote adiabatic ΔU = +W. The minus sign matters."
    },
    {
     "n": "Heat (single phase)",
     "eq": "q = mcΔT",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Heat (phase change)",
     "eq": "q = mL (T constant) · water: L_f = 334 J/g, L_v = 2,260 J/g",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Thermal expansion",
     "eq": "ΔL = αLΔT · ΔV = βVΔT (β ≈ 3α)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Entropy",
     "eq": "ΔS = Q_rev/T (T in K) · ΔS_universe ≥ 0",
     "src": "Kaplan + Anki deck",
     "note": "Use T, not ΔT."
    },
    {
     "n": "Heat engine efficiency",
     "eq": "e = W/Q_H = 1 − Q_C/Q_H",
     "src": "Kaplan + Anki deck",
     "note": "Always < 100%."
    },
    {
     "n": "Heat transfer",
     "eq": "conduction (contact) · convection (fluid flow) · radiation (EM, works in vacuum)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "State vs path functions",
     "eq": "State: P, V, T, U, H, S, G, ρ · Path: Q, W",
     "src": "Kaplan + Anki deck",
     "note": "High-yield per Yusuf."
    }
   ]
  },
  {
   "label": "Ch 4: Fluids",
   "fig": "<svg viewBox=\"0 0 780 295\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Pipe narrowing: continuity and Bernoulli (Venturi effect)\" font-family=\"IBM Plex Sans, system-ui, sans-serif\"><defs><marker id=\"ahc\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#444\"/></marker></defs><path d=\"M40 60 L260 60 C 320 60, 330 100, 380 100 L520 100 C 570 100, 580 60, 640 60 L740 60 L740 220 L640 220 C 580 220, 570 180, 520 180 L380 180 C 330 180, 320 220, 260 220 L40 220 Z\" fill=\"#dfe9f2\" stroke=\"#1f5f8b\" stroke-width=\"2\"/><line x1=\"70\" y1=\"100\" x2=\"130\" y2=\"100\" stroke=\"#1f5f8b\" stroke-width=\"2\" marker-end=\"url(#ahc)\"/><line x1=\"70\" y1=\"140\" x2=\"130\" y2=\"140\" stroke=\"#1f5f8b\" stroke-width=\"2\" marker-end=\"url(#ahc)\"/><line x1=\"70\" y1=\"180\" x2=\"130\" y2=\"180\" stroke=\"#1f5f8b\" stroke-width=\"2\" marker-end=\"url(#ahc)\"/><line x1=\"400\" y1=\"125\" x2=\"500\" y2=\"125\" stroke=\"#b03a2e\" stroke-width=\"2\" marker-end=\"url(#ahc)\"/><line x1=\"400\" y1=\"140\" x2=\"500\" y2=\"140\" stroke=\"#b03a2e\" stroke-width=\"2\" marker-end=\"url(#ahc)\"/><line x1=\"400\" y1=\"155\" x2=\"500\" y2=\"155\" stroke=\"#b03a2e\" stroke-width=\"2\" marker-end=\"url(#ahc)\"/><rect x=\"150\" y=\"10\" width=\"14\" height=\"50\" fill=\"none\" stroke=\"#666\"/><rect x=\"151\" y=\"20\" width=\"12\" height=\"40\" fill=\"#1f5f8b\" opacity=\".5\"/><rect x=\"443\" y=\"10\" width=\"14\" height=\"90\" fill=\"none\" stroke=\"#666\"/><rect x=\"444\" y=\"62\" width=\"12\" height=\"38\" fill=\"#1f5f8b\" opacity=\".5\"/><text x=\"120\" y=\"250\" font-size=\"13\" text-anchor=\"middle\">wide: A₁ large, v₁ slow, P₁ HIGH</text><text x=\"450\" y=\"250\" font-size=\"13\" text-anchor=\"middle\" fill=\"#b03a2e\">narrow: A₂ small, v₂ fast, P₂ LOW</text><text x=\"390\" y=\"282\" font-size=\"13\" text-anchor=\"middle\" fill=\"#222\">Continuity A₁v₁ = A₂v₂ (Q constant) · Bernoulli P + ½ρv² + ρgh = const · Venturi: the side tube column drops where v is high</text></svg>",
   "items": [
    {
     "n": "Density / specific gravity",
     "eq": "ρ = m/V · SG = ρ/ρ_water",
     "src": "Kaplan + Anki deck",
     "note": "Floating: fraction submerged = SG."
    },
    {
     "n": "Pressure",
     "eq": "P = F/A (scalar, ⊥ to surfaces)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Hydrostatic",
     "eq": "P_gauge = ρgh · P_abs = P₀ + ρgh",
     "src": "Kaplan + Anki deck",
     "note": "Depth matters, not container shape. Denser fluid → more P at the same depth."
    },
    {
     "n": "Pascal's principle",
     "eq": "F₁/A₁ = F₂/A₂ · A₁d₁ = A₂d₂",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Buoyancy (Archimedes)",
     "eq": "F_b = ρ_fluid·V_displaced·g",
     "src": "Kaplan + Anki deck",
     "note": "Apparent weight = W − F_b."
    },
    {
     "n": "Flow rate / continuity",
     "eq": "Q = Av = constant → A₁v₁ = A₂v₂",
     "src": "Kaplan + Anki deck",
     "note": "2r → 4A → ¼v. Capillaries are slow because their TOTAL area is huge."
    },
    {
     "n": "Bernoulli",
     "eq": "P + ½ρv² + ρgh = constant",
     "src": "Kaplan + Anki deck",
     "note": "Each term = energy per volume (Pa = J/m³). Fast flow → low pressure (Venturi)."
    },
    {
     "n": "Poiseuille (laminar)",
     "eq": "Q = πr⁴ΔP/(8ηL) · R ∝ ηL/r⁴",
     "src": "Kaplan + Anki deck",
     "note": "Q ∝ r⁴, a direct power law ('inverse exponential' on the review sheet is wrong). ½r → 1/16 Q."
    },
    {
     "n": "Hemodynamics analog",
     "eq": "ΔP = Q × R (like V = IR) · MAP = CO × TPR",
     "src": "Yusuf/Rayan lectures"
    },
    {
     "n": "Viscosity",
     "eq": "η in Pa·s; viscous drag is non-conservative",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Surface effects",
     "eq": "cohesion → surface tension · adhesion > cohesion → capillary rise, concave meniscus (water) · cohesion > adhesion → convex (mercury)",
     "src": "Kaplan + Anki deck"
    }
   ]
  },
  {
   "label": "Ch 5: Electrostatics & Magnetism",
   "fig": "<svg viewBox=\"0 0 780 280\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Electric field lines between a positive and a negative charge with equipotential lines\" font-family=\"IBM Plex Sans, system-ui, sans-serif\"><defs><marker id=\"ahe\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#444\"/></marker></defs><circle cx=\"200\" cy=\"140\" r=\"16\" fill=\"#b03a2e\"/><text x=\"200\" y=\"146\" font-size=\"18\" fill=\"#fff\" text-anchor=\"middle\">+</text><circle cx=\"460\" cy=\"140\" r=\"16\" fill=\"#1f5f8b\"/><text x=\"460\" y=\"146\" font-size=\"20\" fill=\"#fff\" text-anchor=\"middle\">−</text><path d=\"M216 122.0 C 300 32.0, 360 32.0, 444 122.0\" fill=\"none\" stroke=\"#444\" stroke-width=\"1.5\" marker-end=\"url(#ahe)\"/><path d=\"M216 131.0 C 300 86.0, 360 86.0, 444 131.0\" fill=\"none\" stroke=\"#444\" stroke-width=\"1.5\" marker-end=\"url(#ahe)\"/><path d=\"M216 140.0 C 300 140.0, 360 140.0, 444 140.0\" fill=\"none\" stroke=\"#444\" stroke-width=\"1.5\" marker-end=\"url(#ahe)\"/><path d=\"M216 149.0 C 300 194.0, 360 194.0, 444 149.0\" fill=\"none\" stroke=\"#444\" stroke-width=\"1.5\" marker-end=\"url(#ahe)\"/><path d=\"M216 158.0 C 300 248.0, 360 248.0, 444 158.0\" fill=\"none\" stroke=\"#444\" stroke-width=\"1.5\" marker-end=\"url(#ahe)\"/><circle cx=\"200\" cy=\"140\" r=\"40\" fill=\"none\" stroke=\"#2e7d32\" stroke-dasharray=\"5 4\"/><circle cx=\"460\" cy=\"140\" r=\"40\" fill=\"none\" stroke=\"#2e7d32\" stroke-dasharray=\"5 4\"/><circle cx=\"200\" cy=\"140\" r=\"70\" fill=\"none\" stroke=\"#2e7d32\" stroke-dasharray=\"5 4\"/><circle cx=\"460\" cy=\"140\" r=\"70\" fill=\"none\" stroke=\"#2e7d32\" stroke-dasharray=\"5 4\"/><text x=\"560\" y=\"70\" font-size=\"13\" fill=\"#222\">Field lines: + → −</text><text x=\"560\" y=\"90\" font-size=\"12\" fill=\"#444\">(path of a + test charge)</text><text x=\"560\" y=\"115\" font-size=\"12\" fill=\"#444\">Denser lines = stronger E</text><text x=\"560\" y=\"140\" font-size=\"12\" fill=\"#2e7d32\">Dashed = equipotentials (⊥ to E)</text><text x=\"560\" y=\"160\" font-size=\"12\" fill=\"#2e7d32\">No work moving along one</text><text x=\"560\" y=\"185\" font-size=\"12\" fill=\"#444\">+ charges move to lower V</text><text x=\"560\" y=\"205\" font-size=\"12\" fill=\"#444\">− charges move to higher V</text></svg>",
   "items": [
    {
     "n": "Coulomb's law",
     "eq": "F = kq₁q₂/r²",
     "src": "Kaplan + Anki deck",
     "note": "Inverse-square, not 'exponential'."
    },
    {
     "n": "Electric field",
     "eq": "E = F/q = kQ/r² (N/C = V/m) · parallel plates: E = V/d",
     "src": "Kaplan + Anki deck",
     "note": "A negative charge feels F opposite to E."
    },
    {
     "n": "Electric potential",
     "eq": "V = kQ/r (scalar, add with signs) · ΔV = W/q",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Electric potential energy",
     "eq": "U = kq₁q₂/r = qV",
     "src": "Kaplan + Anki deck",
     "note": "Opposite charges → U < 0 (bound)."
    },
    {
     "n": "Work in a field",
     "eq": "W = qΔV (path-independent; zero along equipotentials)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Dipole",
     "eq": "p = qd · τ = pE sin θ · V_dipole = kqd cos θ/r²",
     "src": "Kaplan + Anki deck",
     "note": "A uniform field gives torque, no net force."
    },
    {
     "n": "Magnetic force (charge)",
     "eq": "F = qvB sin θ",
     "src": "Kaplan + Anki deck",
     "note": "Zero if v ∥ B or v = 0. Never does work."
    },
    {
     "n": "Magnetic force (wire)",
     "eq": "F = ILB sin θ",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Fields from currents",
     "eq": "straight wire B = μ₀I/(2πr) · loop center B = μ₀I/(2r)",
     "src": "Kaplan + Anki deck",
     "note": "Wire: 2r → ½B (not ¼)."
    },
    {
     "n": "Circular motion in B",
     "eq": "qvB = mv²/r → r = mv/(qB)",
     "src": "Kaplan + Anki deck",
     "note": "Mass spectrometer: heavier → larger r."
    },
    {
     "n": "Lorentz force",
     "eq": "F = qE + qv × B",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Magnetic materials",
     "eq": "diamagnetic (paired, weakly repelled) · paramagnetic (unpaired, weakly attracted) · ferromagnetic (domains, strongly attracted)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Units",
     "eq": "1 T = 10⁴ gauss · V = J/C · E = N/C = V/m",
     "src": "Kaplan + Anki deck"
    }
   ]
  },
  {
   "label": "Ch 6: Circuits",
   "fig": "<svg viewBox=\"0 0 760 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Series versus parallel circuits for resistors and capacitors\" font-family=\"IBM Plex Sans, system-ui, sans-serif\"><defs><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#444\"/></marker></defs><text x=\"180\" y=\"22\" font-size=\"13\" text-anchor=\"middle\" fill=\"#222\">Series</text><text x=\"560\" y=\"22\" font-size=\"13\" text-anchor=\"middle\" fill=\"#222\">Parallel</text><rect x=\"40\" y=\"40\" width=\"280\" height=\"120\" fill=\"none\" stroke=\"#444\" stroke-width=\"2\"/><line x1=\"40\" y1=\"85\" x2=\"40\" y2=\"115\" stroke=\"#fbfaf7\" stroke-width=\"4\"/><line x1=\"30\" y1=\"88\" x2=\"50\" y2=\"88\" stroke=\"#444\" stroke-width=\"3\"/><line x1=\"34\" y1=\"98\" x2=\"46\" y2=\"98\" stroke=\"#444\" stroke-width=\"3\"/><polyline points=\"110,40 118,30 126,50 134,30 142,50 150,40\" fill=\"#fff\" stroke=\"#b03a2e\" stroke-width=\"2\"/><polyline points=\"220,40 228,30 236,50 244,30 252,50 260,40\" fill=\"#fff\" stroke=\"#b03a2e\" stroke-width=\"2\"/><text x=\"180\" y=\"185\" font-size=\"12\" text-anchor=\"middle\">Same I through each · V divides · R_eq = R₁ + R₂</text><text x=\"180\" y=\"203\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f5f8b\">Capacitors: 1/C_eq = 1/C₁ + 1/C₂ (same Q)</text><rect x=\"420\" y=\"40\" width=\"280\" height=\"120\" fill=\"none\" stroke=\"#444\" stroke-width=\"2\"/><line x1=\"410\" y1=\"88\" x2=\"430\" y2=\"88\" stroke=\"#444\" stroke-width=\"3\"/><line x1=\"414\" y1=\"98\" x2=\"426\" y2=\"98\" stroke=\"#444\" stroke-width=\"3\"/><line x1=\"560\" y1=\"40\" x2=\"560\" y2=\"160\" stroke=\"#444\" stroke-width=\"2\"/><line x1=\"640\" y1=\"40\" x2=\"640\" y2=\"160\" stroke=\"#444\" stroke-width=\"2\"/><polyline points=\"560,80 550,86 570,94 550,102 570,110 560,116\" fill=\"#fff\" stroke=\"#b03a2e\" stroke-width=\"2\"/><polyline points=\"640,80 630,86 650,94 630,102 650,110 640,116\" fill=\"#fff\" stroke=\"#b03a2e\" stroke-width=\"2\"/><text x=\"560\" y=\"185\" font-size=\"12\" text-anchor=\"middle\">Same V across each · I divides · 1/R_eq = 1/R₁ + 1/R₂</text><text x=\"560\" y=\"203\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f5f8b\">Capacitors: C_eq = C₁ + C₂ (same V)</text><text x=\"370\" y=\"228\" font-size=\"12\" text-anchor=\"middle\" fill=\"#444\">Ammeter in series (≈0 Ω) · Voltmeter in parallel (huge Ω) · Junction rule = charge conservation · Loop rule = energy conservation</text></svg>",
   "items": [
    {
     "n": "Current",
     "eq": "I = Q/Δt (A = C/s); conventional current + → −, electrons − → +",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Ohm's law",
     "eq": "V = IR",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Resistance",
     "eq": "R = ρL/A (ρ in Ω·m)",
     "src": "Kaplan + Anki deck",
     "note": "Long → more R; thick → less R; hot metal → more R; hot semiconductor → less R."
    },
    {
     "n": "Power",
     "eq": "P = IV = I²R = V²/R",
     "src": "Kaplan + Anki deck",
     "note": "Series: bigger R brighter (same I). Parallel: smaller R brighter (same V)."
    },
    {
     "n": "Series / parallel R",
     "eq": "R_s = R₁ + R₂ + … · 1/R_p = 1/R₁ + 1/R₂ + … (two: R₁R₂/(R₁ + R₂))",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Kirchhoff",
     "eq": "junction ΣI_in = ΣI_out (charge) · loop ΣV = 0 (energy)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "EMF & internal resistance",
     "eq": "V_terminal = ε − Ir",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Capacitance",
     "eq": "C = Q/V · C = κε₀A/d",
     "src": "Kaplan + Anki deck",
     "note": "Geometry sets C; a dielectric multiplies it by κ."
    },
    {
     "n": "Capacitor energy",
     "eq": "U = ½CV² = ½QV = Q²/(2C)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Series / parallel C",
     "eq": "1/C_s = 1/C₁ + 1/C₂ (same Q) · C_p = C₁ + C₂ (same V)",
     "src": "Kaplan + Anki deck",
     "note": "Opposite of resistors."
    },
    {
     "n": "Dielectric cases",
     "eq": "connected (V fixed): Q, U × κ · isolated (Q fixed): V, U ÷ κ",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "RC time constant",
     "eq": "τ = RC (≈63% charged after 1τ)",
     "src": "Kaplan + Anki deck"
    }
   ]
  },
  {
   "label": "Ch 7: Waves & Sound",
   "fig": "<svg viewBox=\"0 0 760 250\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Standing wave harmonics in open and closed tubes\" font-family=\"IBM Plex Sans, system-ui, sans-serif\"><defs><marker id=\"ahs\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#444\"/></marker></defs><text x=\"40\" y=\"18\" font-size=\"13\" fill=\"#222\">String fixed at both ends: λ = 2L/n, n = 1, 2, 3…</text><rect x=\"40\" y=\"36\" width=\"220\" height=\"48\" fill=\"none\" stroke=\"#bbb\"/><polyline points=\"40.0,60.0 42.2,59.4 44.4,58.9 46.6,58.3 48.8,57.7 51.0,57.2 53.2,56.6 55.4,56.1 57.6,55.5 59.8,55.0 62.0,54.4 64.2,53.9 66.4,53.4 68.6,52.9 70.8,52.3 73.0,51.8 75.2,51.3 77.4,50.8 79.6,50.4 81.8,49.9 84.0,49.4 86.2,49.0 88.4,48.5 90.6,48.1 92.8,47.7 95.0,47.3 97.2,46.9 99.4,46.5 101.6,46.1 103.8,45.8 106.0,45.4 108.2,45.1 110.4,44.8 112.6,44.5 114.8,44.2 117.0,44.0 119.2,43.7 121.4,43.5 123.6,43.3 125.8,43.1 128.0,42.9 130.2,42.7 132.4,42.6 134.6,42.4 136.8,42.3 139.0,42.2 141.2,42.1 143.4,42.1 145.6,42.0 147.8,42.0 150.0,42.0 152.2,42.0 154.4,42.0 156.6,42.1 158.8,42.1 161.0,42.2 163.2,42.3 165.4,42.4 167.6,42.6 169.8,42.7 172.0,42.9 174.2,43.1 176.4,43.3 178.6,43.5 180.8,43.7 183.0,44.0 185.2,44.2 187.4,44.5 189.6,44.8 191.8,45.1 194.0,45.4 196.2,45.8 198.4,46.1 200.6,46.5 202.8,46.9 205.0,47.3 207.2,47.7 209.4,48.1 211.6,48.5 213.8,49.0 216.0,49.4 218.2,49.9 220.4,50.4 222.6,50.8 224.8,51.3 227.0,51.8 229.2,52.3 231.4,52.9 233.6,53.4 235.8,53.9 238.0,54.4 240.2,55.0 242.4,55.5 244.6,56.1 246.8,56.6 249.0,57.2 251.2,57.7 253.4,58.3 255.6,58.9 257.8,59.4 260.0,60.0\" fill=\"none\" stroke=\"#1f5f8b\" stroke-width=\"2\"/><polyline points=\"40.0,60.0 42.2,60.6 44.4,61.1 46.6,61.7 48.8,62.3 51.0,62.8 53.2,63.4 55.4,63.9 57.6,64.5 59.8,65.0 62.0,65.6 64.2,66.1 66.4,66.6 68.6,67.1 70.8,67.7 73.0,68.2 75.2,68.7 77.4,69.2 79.6,69.6 81.8,70.1 84.0,70.6 86.2,71.0 88.4,71.5 90.6,71.9 92.8,72.3 95.0,72.7 97.2,73.1 99.4,73.5 101.6,73.9 103.8,74.2 106.0,74.6 108.2,74.9 110.4,75.2 112.6,75.5 114.8,75.8 117.0,76.0 119.2,76.3 121.4,76.5 123.6,76.7 125.8,76.9 128.0,77.1 130.2,77.3 132.4,77.4 134.6,77.6 136.8,77.7 139.0,77.8 141.2,77.9 143.4,77.9 145.6,78.0 147.8,78.0 150.0,78.0 152.2,78.0 154.4,78.0 156.6,77.9 158.8,77.9 161.0,77.8 163.2,77.7 165.4,77.6 167.6,77.4 169.8,77.3 172.0,77.1 174.2,76.9 176.4,76.7 178.6,76.5 180.8,76.3 183.0,76.0 185.2,75.8 187.4,75.5 189.6,75.2 191.8,74.9 194.0,74.6 196.2,74.2 198.4,73.9 200.6,73.5 202.8,73.1 205.0,72.7 207.2,72.3 209.4,71.9 211.6,71.5 213.8,71.0 216.0,70.6 218.2,70.1 220.4,69.6 222.6,69.2 224.8,68.7 227.0,68.2 229.2,67.7 231.4,67.1 233.6,66.6 235.8,66.1 238.0,65.6 240.2,65.0 242.4,64.5 244.6,63.9 246.8,63.4 249.0,62.8 251.2,62.3 253.4,61.7 255.6,61.1 257.8,60.6 260.0,60.0\" fill=\"none\" stroke=\"#1f5f8b\" stroke-width=\"1.2\" opacity=\".5\"/><text x=\"270\" y=\"64\" font-size=\"12\">n = 1: L = 1λ/2</text><rect x=\"40\" y=\"88\" width=\"220\" height=\"48\" fill=\"none\" stroke=\"#bbb\"/><polyline points=\"40.0,112.0 42.2,110.9 44.4,109.7 46.6,108.6 48.8,107.5 51.0,106.4 53.2,105.4 55.4,104.3 57.6,103.3 59.8,102.4 62.0,101.4 64.2,100.5 66.4,99.7 68.6,98.9 70.8,98.1 73.0,97.4 75.2,96.8 77.4,96.2 79.6,95.7 81.8,95.3 84.0,94.9 86.2,94.6 88.4,94.3 90.6,94.1 92.8,94.0 95.0,94.0 97.2,94.0 99.4,94.1 101.6,94.3 103.8,94.6 106.0,94.9 108.2,95.3 110.4,95.7 112.6,96.2 114.8,96.8 117.0,97.4 119.2,98.1 121.4,98.9 123.6,99.7 125.8,100.5 128.0,101.4 130.2,102.4 132.4,103.3 134.6,104.3 136.8,105.4 139.0,106.4 141.2,107.5 143.4,108.6 145.6,109.7 147.8,110.9 150.0,112.0 152.2,113.1 154.4,114.3 156.6,115.4 158.8,116.5 161.0,117.6 163.2,118.6 165.4,119.7 167.6,120.7 169.8,121.6 172.0,122.6 174.2,123.5 176.4,124.3 178.6,125.1 180.8,125.9 183.0,126.6 185.2,127.2 187.4,127.8 189.6,128.3 191.8,128.7 194.0,129.1 196.2,129.4 198.4,129.7 200.6,129.9 202.8,130.0 205.0,130.0 207.2,130.0 209.4,129.9 211.6,129.7 213.8,129.4 216.0,129.1 218.2,128.7 220.4,128.3 222.6,127.8 224.8,127.2 227.0,126.6 229.2,125.9 231.4,125.1 233.6,124.3 235.8,123.5 238.0,122.6 240.2,121.6 242.4,120.7 244.6,119.7 246.8,118.6 249.0,117.6 251.2,116.5 253.4,115.4 255.6,114.3 257.8,113.1 260.0,112.0\" fill=\"none\" stroke=\"#1f5f8b\" stroke-width=\"2\"/><polyline points=\"40.0,112.0 42.2,113.1 44.4,114.3 46.6,115.4 48.8,116.5 51.0,117.6 53.2,118.6 55.4,119.7 57.6,120.7 59.8,121.6 62.0,122.6 64.2,123.5 66.4,124.3 68.6,125.1 70.8,125.9 73.0,126.6 75.2,127.2 77.4,127.8 79.6,128.3 81.8,128.7 84.0,129.1 86.2,129.4 88.4,129.7 90.6,129.9 92.8,130.0 95.0,130.0 97.2,130.0 99.4,129.9 101.6,129.7 103.8,129.4 106.0,129.1 108.2,128.7 110.4,128.3 112.6,127.8 114.8,127.2 117.0,126.6 119.2,125.9 121.4,125.1 123.6,124.3 125.8,123.5 128.0,122.6 130.2,121.6 132.4,120.7 134.6,119.7 136.8,118.6 139.0,117.6 141.2,116.5 143.4,115.4 145.6,114.3 147.8,113.1 150.0,112.0 152.2,110.9 154.4,109.7 156.6,108.6 158.8,107.5 161.0,106.4 163.2,105.4 165.4,104.3 167.6,103.3 169.8,102.4 172.0,101.4 174.2,100.5 176.4,99.7 178.6,98.9 180.8,98.1 183.0,97.4 185.2,96.8 187.4,96.2 189.6,95.7 191.8,95.3 194.0,94.9 196.2,94.6 198.4,94.3 200.6,94.1 202.8,94.0 205.0,94.0 207.2,94.0 209.4,94.1 211.6,94.3 213.8,94.6 216.0,94.9 218.2,95.3 220.4,95.7 222.6,96.2 224.8,96.8 227.0,97.4 229.2,98.1 231.4,98.9 233.6,99.7 235.8,100.5 238.0,101.4 240.2,102.4 242.4,103.3 244.6,104.3 246.8,105.4 249.0,106.4 251.2,107.5 253.4,108.6 255.6,109.7 257.8,110.9 260.0,112.0\" fill=\"none\" stroke=\"#1f5f8b\" stroke-width=\"1.2\" opacity=\".5\"/><text x=\"270\" y=\"116\" font-size=\"12\">n = 2: L = 2λ/2</text><rect x=\"40\" y=\"140\" width=\"220\" height=\"48\" fill=\"none\" stroke=\"#bbb\"/><polyline points=\"40.0,164.0 42.2,162.3 44.4,160.6 46.6,159.0 48.8,157.4 51.0,155.8 53.2,154.4 55.4,153.0 57.6,151.7 59.8,150.5 62.0,149.4 64.2,148.5 66.4,147.7 68.6,147.1 70.8,146.6 73.0,146.2 75.2,146.0 77.4,146.0 79.6,146.1 81.8,146.4 84.0,146.9 86.2,147.5 88.4,148.2 90.6,149.1 92.8,150.1 95.0,151.3 97.2,152.5 99.4,153.9 101.6,155.3 103.8,156.9 106.0,158.4 108.2,160.1 110.4,161.7 112.6,163.4 114.8,165.1 117.0,166.8 119.2,168.5 121.4,170.1 123.6,171.7 125.8,173.2 128.0,174.6 130.2,175.9 132.4,177.1 134.6,178.2 136.8,179.2 139.0,180.0 141.2,180.7 143.4,181.3 145.6,181.7 147.8,181.9 150.0,182.0 152.2,181.9 154.4,181.7 156.6,181.3 158.8,180.7 161.0,180.0 163.2,179.2 165.4,178.2 167.6,177.1 169.8,175.9 172.0,174.6 174.2,173.2 176.4,171.7 178.6,170.1 180.8,168.5 183.0,166.8 185.2,165.1 187.4,163.4 189.6,161.7 191.8,160.1 194.0,158.4 196.2,156.9 198.4,155.3 200.6,153.9 202.8,152.5 205.0,151.3 207.2,150.1 209.4,149.1 211.6,148.2 213.8,147.5 216.0,146.9 218.2,146.4 220.4,146.1 222.6,146.0 224.8,146.0 227.0,146.2 229.2,146.6 231.4,147.1 233.6,147.7 235.8,148.5 238.0,149.4 240.2,150.5 242.4,151.7 244.6,153.0 246.8,154.4 249.0,155.8 251.2,157.4 253.4,159.0 255.6,160.6 257.8,162.3 260.0,164.0\" fill=\"none\" stroke=\"#1f5f8b\" stroke-width=\"2\"/><polyline points=\"40.0,164.0 42.2,165.7 44.4,167.4 46.6,169.0 48.8,170.6 51.0,172.2 53.2,173.6 55.4,175.0 57.6,176.3 59.8,177.5 62.0,178.6 64.2,179.5 66.4,180.3 68.6,180.9 70.8,181.4 73.0,181.8 75.2,182.0 77.4,182.0 79.6,181.9 81.8,181.6 84.0,181.1 86.2,180.5 88.4,179.8 90.6,178.9 92.8,177.9 95.0,176.7 97.2,175.5 99.4,174.1 101.6,172.7 103.8,171.1 106.0,169.6 108.2,167.9 110.4,166.3 112.6,164.6 114.8,162.9 117.0,161.2 119.2,159.5 121.4,157.9 123.6,156.3 125.8,154.8 128.0,153.4 130.2,152.1 132.4,150.9 134.6,149.8 136.8,148.8 139.0,148.0 141.2,147.3 143.4,146.7 145.6,146.3 147.8,146.1 150.0,146.0 152.2,146.1 154.4,146.3 156.6,146.7 158.8,147.3 161.0,148.0 163.2,148.8 165.4,149.8 167.6,150.9 169.8,152.1 172.0,153.4 174.2,154.8 176.4,156.3 178.6,157.9 180.8,159.5 183.0,161.2 185.2,162.9 187.4,164.6 189.6,166.3 191.8,167.9 194.0,169.6 196.2,171.1 198.4,172.7 200.6,174.1 202.8,175.5 205.0,176.7 207.2,177.9 209.4,178.9 211.6,179.8 213.8,180.5 216.0,181.1 218.2,181.6 220.4,181.9 222.6,182.0 224.8,182.0 227.0,181.8 229.2,181.4 231.4,180.9 233.6,180.3 235.8,179.5 238.0,178.6 240.2,177.5 242.4,176.3 244.6,175.0 246.8,173.6 249.0,172.2 251.2,170.6 253.4,169.0 255.6,167.4 257.8,165.7 260.0,164.0\" fill=\"none\" stroke=\"#1f5f8b\" stroke-width=\"1.2\" opacity=\".5\"/><text x=\"270\" y=\"168\" font-size=\"12\">n = 3: L = 3λ/2</text><text x=\"420\" y=\"18\" font-size=\"13\" fill=\"#222\">Tube closed at one end: λ = 4L/n, n = 1, 3, 5… only</text><rect x=\"420\" y=\"36\" width=\"220\" height=\"48\" fill=\"none\" stroke=\"#bbb\"/><line x1=\"420\" y1=\"36\" x2=\"420\" y2=\"84\" stroke=\"#222\" stroke-width=\"5\"/><polyline points=\"420.0,60.0 422.2,59.7 424.4,59.4 426.6,59.2 428.8,58.9 431.0,58.6 433.2,58.3 435.4,58.0 437.6,57.7 439.8,57.5 442.0,57.2 444.2,56.9 446.4,56.6 448.6,56.3 450.8,56.1 453.0,55.8 455.2,55.5 457.4,55.3 459.6,55.0 461.8,54.7 464.0,54.4 466.2,54.2 468.4,53.9 470.6,53.6 472.8,53.4 475.0,53.1 477.2,52.9 479.4,52.6 481.6,52.3 483.8,52.1 486.0,51.8 488.2,51.6 490.4,51.3 492.6,51.1 494.8,50.8 497.0,50.6 499.2,50.4 501.4,50.1 503.6,49.9 505.8,49.6 508.0,49.4 510.2,49.2 512.4,49.0 514.6,48.7 516.8,48.5 519.0,48.3 521.2,48.1 523.4,47.9 525.6,47.7 527.8,47.5 530.0,47.3 532.2,47.1 534.4,46.9 536.6,46.7 538.8,46.5 541.0,46.3 543.2,46.1 545.4,46.0 547.6,45.8 549.8,45.6 552.0,45.4 554.2,45.3 556.4,45.1 558.6,45.0 560.8,44.8 563.0,44.7 565.2,44.5 567.4,44.4 569.6,44.2 571.8,44.1 574.0,44.0 576.2,43.8 578.4,43.7 580.6,43.6 582.8,43.5 585.0,43.4 587.2,43.3 589.4,43.2 591.6,43.1 593.8,43.0 596.0,42.9 598.2,42.8 600.4,42.7 602.6,42.6 604.8,42.6 607.0,42.5 609.2,42.4 611.4,42.4 613.6,42.3 615.8,42.3 618.0,42.2 620.2,42.2 622.4,42.1 624.6,42.1 626.8,42.1 629.0,42.1 631.2,42.0 633.4,42.0 635.6,42.0 637.8,42.0 640.0,42.0\" fill=\"none\" stroke=\"#b03a2e\" stroke-width=\"2\"/><polyline points=\"420.0,60.0 422.2,60.3 424.4,60.6 426.6,60.8 428.8,61.1 431.0,61.4 433.2,61.7 435.4,62.0 437.6,62.3 439.8,62.5 442.0,62.8 444.2,63.1 446.4,63.4 448.6,63.7 450.8,63.9 453.0,64.2 455.2,64.5 457.4,64.7 459.6,65.0 461.8,65.3 464.0,65.6 466.2,65.8 468.4,66.1 470.6,66.4 472.8,66.6 475.0,66.9 477.2,67.1 479.4,67.4 481.6,67.7 483.8,67.9 486.0,68.2 488.2,68.4 490.4,68.7 492.6,68.9 494.8,69.2 497.0,69.4 499.2,69.6 501.4,69.9 503.6,70.1 505.8,70.4 508.0,70.6 510.2,70.8 512.4,71.0 514.6,71.3 516.8,71.5 519.0,71.7 521.2,71.9 523.4,72.1 525.6,72.3 527.8,72.5 530.0,72.7 532.2,72.9 534.4,73.1 536.6,73.3 538.8,73.5 541.0,73.7 543.2,73.9 545.4,74.0 547.6,74.2 549.8,74.4 552.0,74.6 554.2,74.7 556.4,74.9 558.6,75.0 560.8,75.2 563.0,75.3 565.2,75.5 567.4,75.6 569.6,75.8 571.8,75.9 574.0,76.0 576.2,76.2 578.4,76.3 580.6,76.4 582.8,76.5 585.0,76.6 587.2,76.7 589.4,76.8 591.6,76.9 593.8,77.0 596.0,77.1 598.2,77.2 600.4,77.3 602.6,77.4 604.8,77.4 607.0,77.5 609.2,77.6 611.4,77.6 613.6,77.7 615.8,77.7 618.0,77.8 620.2,77.8 622.4,77.9 624.6,77.9 626.8,77.9 629.0,77.9 631.2,78.0 633.4,78.0 635.6,78.0 637.8,78.0 640.0,78.0\" fill=\"none\" stroke=\"#b03a2e\" stroke-width=\"1.2\" opacity=\".5\"/><text x=\"650\" y=\"64\" font-size=\"12\">n = 1: L = 1λ/4</text><rect x=\"420\" y=\"88\" width=\"220\" height=\"48\" fill=\"none\" stroke=\"#bbb\"/><line x1=\"420\" y1=\"88\" x2=\"420\" y2=\"136\" stroke=\"#222\" stroke-width=\"5\"/><polyline points=\"420.0,112.0 422.2,111.2 424.4,110.3 426.6,109.5 428.8,108.6 431.0,107.8 433.2,107.0 435.4,106.2 437.6,105.4 439.8,104.6 442.0,103.8 444.2,103.1 446.4,102.4 448.6,101.6 450.8,101.0 453.0,100.3 455.2,99.7 457.4,99.1 459.6,98.5 461.8,98.0 464.0,97.4 466.2,97.0 468.4,96.5 470.6,96.1 472.8,95.7 475.0,95.4 477.2,95.1 479.4,94.8 481.6,94.6 483.8,94.4 486.0,94.2 488.2,94.1 490.4,94.0 492.6,94.0 494.8,94.0 497.0,94.1 499.2,94.1 501.4,94.3 503.6,94.4 505.8,94.6 508.0,94.9 510.2,95.2 512.4,95.5 514.6,95.8 516.8,96.2 519.0,96.7 521.2,97.1 523.4,97.6 525.6,98.1 527.8,98.7 530.0,99.3 532.2,99.9 534.4,100.5 536.6,101.2 538.8,101.9 541.0,102.6 543.2,103.3 545.4,104.1 547.6,104.9 549.8,105.6 552.0,106.4 554.2,107.3 556.4,108.1 558.6,108.9 560.8,109.7 563.0,110.6 565.2,111.4 567.4,112.3 569.6,113.1 571.8,114.0 574.0,114.8 576.2,115.7 578.4,116.5 580.6,117.3 582.8,118.1 585.0,118.9 587.2,119.7 589.4,120.4 591.6,121.2 593.8,121.9 596.0,122.6 598.2,123.3 600.4,123.9 602.6,124.5 604.8,125.1 607.0,125.7 609.2,126.2 611.4,126.7 613.6,127.2 615.8,127.6 618.0,128.0 620.2,128.4 622.4,128.7 624.6,129.0 626.8,129.3 629.0,129.5 631.2,129.7 633.4,129.8 635.6,129.9 637.8,130.0 640.0,130.0\" fill=\"none\" stroke=\"#b03a2e\" stroke-width=\"2\"/><polyline points=\"420.0,112.0 422.2,112.8 424.4,113.7 426.6,114.5 428.8,115.4 431.0,116.2 433.2,117.0 435.4,117.8 437.6,118.6 439.8,119.4 442.0,120.2 444.2,120.9 446.4,121.6 448.6,122.4 450.8,123.0 453.0,123.7 455.2,124.3 457.4,124.9 459.6,125.5 461.8,126.0 464.0,126.6 466.2,127.0 468.4,127.5 470.6,127.9 472.8,128.3 475.0,128.6 477.2,128.9 479.4,129.2 481.6,129.4 483.8,129.6 486.0,129.8 488.2,129.9 490.4,130.0 492.6,130.0 494.8,130.0 497.0,129.9 499.2,129.9 501.4,129.7 503.6,129.6 505.8,129.4 508.0,129.1 510.2,128.8 512.4,128.5 514.6,128.2 516.8,127.8 519.0,127.3 521.2,126.9 523.4,126.4 525.6,125.9 527.8,125.3 530.0,124.7 532.2,124.1 534.4,123.5 536.6,122.8 538.8,122.1 541.0,121.4 543.2,120.7 545.4,119.9 547.6,119.1 549.8,118.4 552.0,117.6 554.2,116.7 556.4,115.9 558.6,115.1 560.8,114.3 563.0,113.4 565.2,112.6 567.4,111.7 569.6,110.9 571.8,110.0 574.0,109.2 576.2,108.3 578.4,107.5 580.6,106.7 582.8,105.9 585.0,105.1 587.2,104.3 589.4,103.6 591.6,102.8 593.8,102.1 596.0,101.4 598.2,100.7 600.4,100.1 602.6,99.5 604.8,98.9 607.0,98.3 609.2,97.8 611.4,97.3 613.6,96.8 615.8,96.4 618.0,96.0 620.2,95.6 622.4,95.3 624.6,95.0 626.8,94.7 629.0,94.5 631.2,94.3 633.4,94.2 635.6,94.1 637.8,94.0 640.0,94.0\" fill=\"none\" stroke=\"#b03a2e\" stroke-width=\"1.2\" opacity=\".5\"/><text x=\"650\" y=\"116\" font-size=\"12\">n = 3: L = 3λ/4</text><rect x=\"420\" y=\"140\" width=\"220\" height=\"48\" fill=\"none\" stroke=\"#bbb\"/><line x1=\"420\" y1=\"140\" x2=\"420\" y2=\"188\" stroke=\"#222\" stroke-width=\"5\"/><polyline points=\"420.0,164.0 422.2,162.6 424.4,161.2 426.6,159.8 428.8,158.4 431.0,157.1 433.2,155.8 435.4,154.6 437.6,153.4 439.8,152.3 442.0,151.3 444.2,150.3 446.4,149.4 448.6,148.7 450.8,148.0 453.0,147.4 455.2,146.9 457.4,146.5 459.6,146.2 461.8,146.1 464.0,146.0 466.2,146.1 468.4,146.2 470.6,146.5 472.8,146.9 475.0,147.4 477.2,148.0 479.4,148.7 481.6,149.4 483.8,150.3 486.0,151.3 488.2,152.3 490.4,153.4 492.6,154.6 494.8,155.8 497.0,157.1 499.2,158.4 501.4,159.8 503.6,161.2 505.8,162.6 508.0,164.0 510.2,165.4 512.4,166.8 514.6,168.2 516.8,169.6 519.0,170.9 521.2,172.2 523.4,173.4 525.6,174.6 527.8,175.7 530.0,176.7 532.2,177.7 534.4,178.6 536.6,179.3 538.8,180.0 541.0,180.6 543.2,181.1 545.4,181.5 547.6,181.8 549.8,181.9 552.0,182.0 554.2,181.9 556.4,181.8 558.6,181.5 560.8,181.1 563.0,180.6 565.2,180.0 567.4,179.3 569.6,178.6 571.8,177.7 574.0,176.7 576.2,175.7 578.4,174.6 580.6,173.4 582.8,172.2 585.0,170.9 587.2,169.6 589.4,168.2 591.6,166.8 593.8,165.4 596.0,164.0 598.2,162.6 600.4,161.2 602.6,159.8 604.8,158.4 607.0,157.1 609.2,155.8 611.4,154.6 613.6,153.4 615.8,152.3 618.0,151.3 620.2,150.3 622.4,149.4 624.6,148.7 626.8,148.0 629.0,147.4 631.2,146.9 633.4,146.5 635.6,146.2 637.8,146.1 640.0,146.0\" fill=\"none\" stroke=\"#b03a2e\" stroke-width=\"2\"/><polyline points=\"420.0,164.0 422.2,165.4 424.4,166.8 426.6,168.2 428.8,169.6 431.0,170.9 433.2,172.2 435.4,173.4 437.6,174.6 439.8,175.7 442.0,176.7 444.2,177.7 446.4,178.6 448.6,179.3 450.8,180.0 453.0,180.6 455.2,181.1 457.4,181.5 459.6,181.8 461.8,181.9 464.0,182.0 466.2,181.9 468.4,181.8 470.6,181.5 472.8,181.1 475.0,180.6 477.2,180.0 479.4,179.3 481.6,178.6 483.8,177.7 486.0,176.7 488.2,175.7 490.4,174.6 492.6,173.4 494.8,172.2 497.0,170.9 499.2,169.6 501.4,168.2 503.6,166.8 505.8,165.4 508.0,164.0 510.2,162.6 512.4,161.2 514.6,159.8 516.8,158.4 519.0,157.1 521.2,155.8 523.4,154.6 525.6,153.4 527.8,152.3 530.0,151.3 532.2,150.3 534.4,149.4 536.6,148.7 538.8,148.0 541.0,147.4 543.2,146.9 545.4,146.5 547.6,146.2 549.8,146.1 552.0,146.0 554.2,146.1 556.4,146.2 558.6,146.5 560.8,146.9 563.0,147.4 565.2,148.0 567.4,148.7 569.6,149.4 571.8,150.3 574.0,151.3 576.2,152.3 578.4,153.4 580.6,154.6 582.8,155.8 585.0,157.1 587.2,158.4 589.4,159.8 591.6,161.2 593.8,162.6 596.0,164.0 598.2,165.4 600.4,166.8 602.6,168.2 604.8,169.6 607.0,170.9 609.2,172.2 611.4,173.4 613.6,174.6 615.8,175.7 618.0,176.7 620.2,177.7 622.4,178.6 624.6,179.3 626.8,180.0 629.0,180.6 631.2,181.1 633.4,181.5 635.6,181.8 637.8,181.9 640.0,182.0\" fill=\"none\" stroke=\"#b03a2e\" stroke-width=\"1.2\" opacity=\".5\"/><text x=\"650\" y=\"168\" font-size=\"12\">n = 5: L = 5λ/4</text><text x=\"380\" y=\"222\" font-size=\"12\" text-anchor=\"middle\" fill=\"#444\">Fixed string ends and closed tube ends = NODES; open tube ends = ANTINODES. Strings: # of antinodes = harmonic number.</text><text x=\"380\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" fill=\"#444\">A tube open at BOTH ends has the same λ = 2L/n and f = nv/2L as the string (all n), but with antinodes at both ends.</text></svg>",
   "items": [
    {
     "n": "Wave speed",
     "eq": "v = fλ · T = 1/f · ω = 2πf",
     "src": "Kaplan + Anki deck",
     "note": "v is set by the medium; f is set by the source."
    },
    {
     "n": "Speed of sound",
     "eq": "v = √(B/ρ)",
     "src": "Kaplan + Anki deck",
     "note": "Solids > liquids > gases; warmer air → faster."
    },
    {
     "n": "Intensity",
     "eq": "I = P/A = P/(4πr²) ∝ A² (amplitude²)",
     "src": "Kaplan + Anki deck",
     "note": "10× distance → 1/100 I."
    },
    {
     "n": "Decibels",
     "eq": "β = 10 log(I/I₀), I₀ = 10⁻¹² W/m²",
     "src": "Kaplan + Anki deck",
     "note": "×10 I → +10 dB; ×2 I → +3 dB; ×100 → +20 dB."
    },
    {
     "n": "Doppler effect",
     "eq": "f' = f(v ± v_D)/(v ∓ v_S)",
     "src": "Kaplan + Anki deck",
     "note": "Top signs = moving toward. No relative motion → no shift."
    },
    {
     "n": "Doppler ultrasound",
     "eq": "Δf ≈ 2fv cos θ/c",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Open pipe / string",
     "eq": "λ = 2L/n, f = nv/(2L), n = 1, 2, 3…",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Closed pipe (one end)",
     "eq": "λ = 4L/n, f = nv/(4L), n = 1, 3, 5…",
     "src": "Ace the MCAT",
     "note": "120 Hz fundamental → next is 360 Hz."
    },
    {
     "n": "Beats",
     "eq": "f_beat = |f₁ − f₂|",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Interference",
     "eq": "in phase → A₁ + A₂ · 180° out of phase → |A₁ − A₂|",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Ranges",
     "eq": "audible 20 Hz–20 kHz · ultrasound > 20 kHz · infrasound < 20 Hz",
     "src": "Kaplan + Anki deck"
    }
   ]
  },
  {
   "label": "Ch 8: Light & Optics",
   "fig": "<svg viewBox=\"0 0 760 262\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Ray diagrams for converging and diverging lenses\" font-family=\"IBM Plex Sans, system-ui, sans-serif\"><defs><marker id=\"ahl\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#444\"/></marker></defs><text x=\"190\" y=\"18\" font-size=\"13\" text-anchor=\"middle\" fill=\"#222\">Converging (convex) lens, object beyond 2f</text><line x1=\"20\" y1=\"130\" x2=\"360\" y2=\"130\" stroke=\"#999\"/><ellipse cx=\"190\" cy=\"130\" rx=\"10\" ry=\"80\" fill=\"#dfe9f2\" stroke=\"#1f5f8b\"/><circle cx=\"130\" cy=\"130\" r=\"3\"/><circle cx=\"250\" cy=\"130\" r=\"3\"/><text x=\"130\" y=\"148\" font-size=\"11\" text-anchor=\"middle\">F</text><text x=\"250\" y=\"148\" font-size=\"11\" text-anchor=\"middle\">F</text><line x1=\"50\" y1=\"130\" x2=\"50\" y2=\"80\" stroke=\"#2e7d32\" stroke-width=\"3\" marker-end=\"url(#ahl)\"/><text x=\"50\" y=\"72\" font-size=\"11\" text-anchor=\"middle\">object</text><polyline points=\"50,80 190,80 305,176\" fill=\"none\" stroke=\"#b03a2e\"/><line x1=\"50\" y1=\"80\" x2=\"305\" y2=\"171\" stroke=\"#1f5f8b\"/><line x1=\"295\" y1=\"130\" x2=\"295\" y2=\"165\" stroke=\"#8e44ad\" stroke-width=\"3\" marker-end=\"url(#ahl)\"/><text x=\"295\" y=\"192\" font-size=\"11\" text-anchor=\"middle\">real, inverted, smaller</text><text x=\"560\" y=\"18\" font-size=\"13\" text-anchor=\"middle\" fill=\"#222\">Diverging (concave) lens: always virtual, upright, smaller</text><line x1=\"400\" y1=\"130\" x2=\"740\" y2=\"130\" stroke=\"#999\"/><path d=\"M555 50 Q 570 130 555 210 L585 210 Q 570 130 585 50 Z\" fill=\"#dfe9f2\" stroke=\"#1f5f8b\"/><circle cx=\"500\" cy=\"130\" r=\"3\"/><circle cx=\"640\" cy=\"130\" r=\"3\"/><text x=\"500\" y=\"148\" font-size=\"11\" text-anchor=\"middle\">F</text><line x1=\"440\" y1=\"130\" x2=\"440\" y2=\"80\" stroke=\"#2e7d32\" stroke-width=\"3\" marker-end=\"url(#ahl)\"/><polyline points=\"440,80 570,80 660,16\" fill=\"none\" stroke=\"#b03a2e\"/><line x1=\"570\" y1=\"80\" x2=\"500\" y2=\"130\" stroke=\"#b03a2e\" stroke-dasharray=\"4 3\"/><line x1=\"440\" y1=\"80\" x2=\"650\" y2=\"161\" stroke=\"#1f5f8b\"/><line x1=\"529\" y1=\"130\" x2=\"529\" y2=\"118\" stroke=\"#8e44ad\" stroke-width=\"3\" marker-end=\"url(#ahl)\"/><text x=\"520\" y=\"170\" font-size=\"11\" text-anchor=\"start\">↑ virtual image (purple)</text><text x=\"440\" y=\"148\" font-size=\"11\" text-anchor=\"middle\">object</text><text x=\"380\" y=\"252\" font-size=\"12\" text-anchor=\"middle\" fill=\"#444\">1/f = 1/o + 1/i · m = −i/o · f &gt; 0 converging, f &lt; 0 diverging · i &gt; 0 real (opposite side for lenses), i &lt; 0 virtual · m &lt; 0 inverted</text></svg>",
   "items": [
    {
     "n": "EM wave",
     "eq": "c = fλ · E = hf = hc/λ",
     "src": "Kaplan + Anki deck",
     "note": "Convert nm → m. hc ≈ 1,240 eV·nm."
    },
    {
     "n": "Index of refraction",
     "eq": "n = c/v ≥ 1 (water 1.33, glass 1.5)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Reflection",
     "eq": "θᵢ = θᵣ (measured from the normal)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Snell's law",
     "eq": "n₁ sin θ₁ = n₂ sin θ₂",
     "src": "Kaplan + Anki deck",
     "note": "Into higher n → toward the normal. f is constant, λ shrinks."
    },
    {
     "n": "Critical angle",
     "eq": "sin θ_c = n₂/n₁ (only n₁ > n₂)",
     "src": "Kaplan + Anki deck",
     "note": "TIR → fiber optics."
    },
    {
     "n": "Mirror / lens equation",
     "eq": "1/f = 1/o + 1/i · m = −i/o",
     "src": "Kaplan + Anki deck",
     "note": "f > 0 converging; i > 0 real; m < 0 inverted."
    },
    {
     "n": "Mirror focal length",
     "eq": "f = R/2",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Lens power",
     "eq": "P = 1/f (diopters, f in m) · lenses in contact: P = P₁ + P₂ · m_total = m₁m₂",
     "src": "Kaplan + Anki deck",
     "note": "Myopia → diverging (−D); hyperopia → converging (+D)."
    },
    {
     "n": "Lensmaker",
     "eq": "1/f = (n − 1)(1/R₁ − 1/R₂)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Image rules",
     "eq": "object > 2f: real, inverted, smaller · 2f: same size · f to 2f: real, inverted, larger · at f: no image · < f: virtual, upright, larger · diverging lens or convex mirror: always virtual, upright, smaller · plane mirror: virtual, upright, same size",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Single slit / double slit",
     "eq": "a sin θ = nλ (dark) · d sin θ = mλ (bright)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Polarization",
     "eq": "1st polarizer → ½I₀ · Malus: I = I₁cos²θ",
     "src": "Kaplan + Anki deck"
    }
   ]
  },
  {
   "label": "EM spectrum",
   "fig": "<svg viewBox=\"0 0 720 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Electromagnetic spectrum ordered by frequency and energy\" font-family=\"IBM Plex Sans, system-ui, sans-serif\"><defs><marker id=\"ahx\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#444\"/></marker></defs><defs><linearGradient id=\"vis\"><stop offset=\"0\" stop-color=\"red\"/><stop offset=\".25\" stop-color=\"orange\"/><stop offset=\".5\" stop-color=\"yellow\"/><stop offset=\".7\" stop-color=\"green\"/><stop offset=\".85\" stop-color=\"blue\"/><stop offset=\"1\" stop-color=\"violet\"/></linearGradient></defs><rect x=\"30\" y=\"40\" width=\"100\" height=\"40\" fill=\"#9e9e9e\" opacity=\".85\"/><text x=\"80.0\" y=\"100\" font-size=\"12\" text-anchor=\"middle\">Radio</text><rect x=\"130\" y=\"40\" width=\"100\" height=\"40\" fill=\"#8d6e63\" opacity=\".85\"/><text x=\"180.0\" y=\"100\" font-size=\"12\" text-anchor=\"middle\">Micro</text><rect x=\"230\" y=\"40\" width=\"100\" height=\"40\" fill=\"#c62828\" opacity=\".85\"/><text x=\"280.0\" y=\"100\" font-size=\"12\" text-anchor=\"middle\">IR</text><rect x=\"330\" y=\"40\" width=\"60\" height=\"40\" fill=\"url(#vis)\" opacity=\".85\"/><text x=\"360.0\" y=\"100\" font-size=\"12\" text-anchor=\"middle\">Vis</text><rect x=\"390\" y=\"40\" width=\"100\" height=\"40\" fill=\"#6a1b9a\" opacity=\".85\"/><text x=\"440.0\" y=\"100\" font-size=\"12\" text-anchor=\"middle\">UV</text><rect x=\"490\" y=\"40\" width=\"100\" height=\"40\" fill=\"#283593\" opacity=\".85\"/><text x=\"540.0\" y=\"100\" font-size=\"12\" text-anchor=\"middle\">X-ray</text><rect x=\"590\" y=\"40\" width=\"100\" height=\"40\" fill=\"#000\" opacity=\".85\"/><text x=\"640.0\" y=\"100\" font-size=\"12\" text-anchor=\"middle\">Gamma</text><line x1=\"30\" y1=\"125\" x2=\"690\" y2=\"125\" stroke=\"#444\" marker-end=\"url(#ahx)\"/><text x=\"360\" y=\"145\" font-size=\"12\" text-anchor=\"middle\">frequency ↑ · energy ↑ (E = hf) · wavelength ↓ (c = fλ)</text><text x=\"360\" y=\"25\" font-size=\"12\" text-anchor=\"middle\" fill=\"#444\">Visible: 700 nm red → 400 nm violet (ROYGBIV). UV, X-ray and gamma are ionizing.</text></svg>",
   "items": [
    {
     "n": "Ordering",
     "eq": "radio < microwave < IR < red … violet < UV < X-ray < gamma (in f and E)",
     "src": "Review sheet + Ace the MCAT",
     "note": "Visible ≈ 400–700 nm. Ionizing: high UV, X-ray, gamma."
    }
   ]
  },
  {
   "label": "Ch 9: Atomic & Nuclear",
   "items": [
    {
     "n": "Photoelectric effect",
     "eq": "K_max = hf − W · W = hf₀",
     "src": "Kaplan + Anki deck",
     "note": "Intensity ↑ → more electrons; frequency ↑ → faster electrons."
    },
    {
     "n": "Bohr hydrogen",
     "eq": "Eₙ = −13.6 eV/n² · E_photon = |ΔE| = hf",
     "src": "Kaplan + Anki deck",
     "note": "Lyman → n = 1 (UV), Balmer → 2 (visible), Paschen → 3 (IR)."
    },
    {
     "n": "Mass–energy",
     "eq": "E = mc² · binding energy = Δm·c²",
     "src": "Kaplan + Anki deck",
     "note": "1 u ≈ 931 MeV."
    },
    {
     "n": "Alpha decay",
     "eq": "ᴬ_ZX → ᴬ⁻⁴_(Z−2)Y + ⁴₂He",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Beta-minus decay",
     "eq": "n → p + e⁻ + ν̄ (Z + 1, A same)",
     "src": "Kaplan + Anki deck",
     "note": "'Beta' alone = β⁻."
    },
    {
     "n": "Beta-plus / electron capture",
     "eq": "p → n + e⁺ + ν (Z − 1) · p + e⁻ → n (Z − 1)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Gamma decay",
     "eq": "X* → X + γ (A, Z unchanged)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Exponential decay",
     "eq": "N = N₀e^(−λt) = N₀(½)^(t/t½) · t½ = 0.693/λ",
     "src": "Kaplan + Anki deck",
     "note": "After n half-lives, (½)ⁿ remains."
    },
    {
     "n": "Penetration",
     "eq": "α < β < γ (ionizing power runs the opposite way)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Annihilation",
     "eq": "e⁺ + e⁻ → 2γ (511 keV each, opposite directions) → PET",
     "src": "Kaplan + Anki deck"
    }
   ]
  },
  {
   "label": "Ch 10: MCAT Math",
   "items": [
    {
     "n": "Exponents",
     "eq": "10ᵃ·10ᵇ = 10ᵃ⁺ᵇ · 10ᵃ/10ᵇ = 10ᵃ⁻ᵇ · (10ᵃ)ᵇ = 10ᵃᵇ · √10²ⁿ = 10ⁿ",
     "src": "Science Simplified + Review sheet"
    },
    {
     "n": "Logs",
     "eq": "log(AB) = log A + log B · log(A/B) = log A − log B · log Aᴮ = B log A · log 1 = 0 · ln x ≈ 2.303 log x",
     "src": "Kaplan + Anki deck",
     "note": "log 2 ≈ 0.30 · log 3 ≈ 0.48 · log 5 ≈ 0.70."
    },
    {
     "n": "p-scale shortcut",
     "eq": "−log(A × 10⁻ᴮ) = B − log A",
     "src": "Kaplan + Anki deck",
     "note": "The review sheet's B − 0.A is a rough approximation only."
    },
    {
     "n": "Estimation",
     "eq": "× : round one up and one down · ÷ : round both the same direction",
     "src": "Review sheet"
    },
    {
     "n": "Trig values",
     "eq": "sin 30 = cos 60 = 0.5 · sin 60 = cos 30 ≈ 0.87 · sin 45 = cos 45 ≈ 0.71 · tan 45 = 1",
     "src": "Kaplan + Anki deck",
     "note": "30-60-90 = 1 : √3 : 2 · 45-45-90 = 1 : 1 : √2."
    },
    {
     "n": "Unit circle",
     "eq": "(cos θ, sin θ): 0° (1, 0) · 90° (0, 1) · 180° (−1, 0) · 270° (0, −1)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Squares to memorize",
     "eq": "11² = 121 … 15² = 225 · 16² = 256 · 17² = 289 · 18² = 324 · 19² = 361 · 20² = 400",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Graph types",
     "eq": "semilog straight → exponential · log–log straight → power law · slope units = y/x",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Percent change",
     "eq": "(new − old)/old × 100",
     "src": "Kaplan + Anki deck"
    }
   ]
  },
  {
   "label": "Ch 11–12: Research Design & Statistics",
   "fig": "<svg viewBox=\"0 0 830 280\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Normal distribution with the 68-95-99.7 rule and skew summary\" font-family=\"IBM Plex Sans, system-ui, sans-serif\"><defs><marker id=\"ahn\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#444\"/></marker></defs><polyline points=\"60.0,229.6 63.0,229.6 66.0,229.5 69.0,229.5 72.0,229.4 75.0,229.3 78.0,229.2 81.0,229.1 84.0,229.0 87.0,228.9 90.0,228.8 93.0,228.7 96.0,228.5 99.0,228.4 102.0,228.2 105.0,228.0 108.0,227.7 111.0,227.5 114.0,227.2 117.0,226.9 120.0,226.6 123.0,226.3 126.0,225.9 129.0,225.5 132.0,225.1 135.0,224.6 138.0,224.1 141.0,223.5 144.0,222.9 147.0,222.2 150.0,221.5 153.0,220.8 156.0,220.0 159.0,219.1 162.0,218.2 165.0,217.2 168.0,216.2 171.0,215.0 174.0,213.9 177.0,212.6 180.0,211.3 183.0,209.8 186.0,208.3 189.0,206.8 192.0,205.1 195.0,203.3 198.0,201.5 201.0,199.6 204.0,197.6 207.0,195.4 210.0,193.2 213.0,190.9 216.0,188.5 219.0,186.1 222.0,183.5 225.0,180.8 228.0,178.1 231.0,175.2 234.0,172.3 237.0,169.3 240.0,166.2 243.0,163.0 246.0,159.8 249.0,156.5 252.0,153.1 255.0,149.7 258.0,146.3 261.0,142.7 264.0,139.2 267.0,135.6 270.0,132.0 273.0,128.4 276.0,124.8 279.0,121.2 282.0,117.6 285.0,114.1 288.0,110.5 291.0,107.0 294.0,103.6 297.0,100.2 300.0,96.9 303.0,93.7 306.0,90.6 309.0,87.6 312.0,84.7 315.0,81.9 318.0,79.2 321.0,76.7 324.0,74.4 327.0,72.1 330.0,70.1 333.0,68.2 336.0,66.5 339.0,65.0 342.0,63.7 345.0,62.6 348.0,61.7 351.0,60.9 354.0,60.4 357.0,60.1 360.0,60.0 363.0,60.1 366.0,60.4 369.0,60.9 372.0,61.7 375.0,62.6 378.0,63.7 381.0,65.0 384.0,66.5 387.0,68.2 390.0,70.1 393.0,72.1 396.0,74.4 399.0,76.7 402.0,79.2 405.0,81.9 408.0,84.7 411.0,87.6 414.0,90.6 417.0,93.7 420.0,96.9 423.0,100.2 426.0,103.6 429.0,107.0 432.0,110.5 435.0,114.1 438.0,117.6 441.0,121.2 444.0,124.8 447.0,128.4 450.0,132.0 453.0,135.6 456.0,139.2 459.0,142.7 462.0,146.3 465.0,149.7 468.0,153.1 471.0,156.5 474.0,159.8 477.0,163.0 480.0,166.2 483.0,169.3 486.0,172.3 489.0,175.2 492.0,178.1 495.0,180.8 498.0,183.5 501.0,186.1 504.0,188.5 507.0,190.9 510.0,193.2 513.0,195.4 516.0,197.6 519.0,199.6 522.0,201.5 525.0,203.3 528.0,205.1 531.0,206.8 534.0,208.3 537.0,209.8 540.0,211.3 543.0,212.6 546.0,213.9 549.0,215.0 552.0,216.2 555.0,217.2 558.0,218.2 561.0,219.1 564.0,220.0 567.0,220.8 570.0,221.5 573.0,222.2 576.0,222.9 579.0,223.5 582.0,224.1 585.0,224.6 588.0,225.1 591.0,225.5 594.0,225.9 597.0,226.3 600.0,226.6 603.0,226.9 606.0,227.2 609.0,227.5 612.0,227.7 615.0,228.0 618.0,228.2 621.0,228.4 624.0,228.5 627.0,228.7 630.0,228.8 633.0,228.9 636.0,229.0 639.0,229.1 642.0,229.2 645.0,229.3 648.0,229.4 651.0,229.5 654.0,229.5 657.0,229.6 660.0,229.6\" fill=\"none\" stroke=\"#1f5f8b\" stroke-width=\"2.5\"/><line x1=\"102.85714285714286\" y1=\"230\" x2=\"102.85714285714286\" y2=\"228.1114705884988\" stroke=\"#bbb\" stroke-dasharray=\"3 3\"/><text x=\"102.85714285714286\" y=\"248\" font-size=\"12\" text-anchor=\"middle\">−3σ</text><line x1=\"188.57142857142856\" y1=\"230\" x2=\"188.57142857142856\" y2=\"206.99300184977585\" stroke=\"#bbb\" stroke-dasharray=\"3 3\"/><text x=\"188.57142857142856\" y=\"248\" font-size=\"12\" text-anchor=\"middle\">−2σ</text><line x1=\"274.2857142857143\" y1=\"230\" x2=\"274.2857142857143\" y2=\"126.88978784885232\" stroke=\"#bbb\" stroke-dasharray=\"3 3\"/><text x=\"274.2857142857143\" y=\"248\" font-size=\"12\" text-anchor=\"middle\">−1σ</text><line x1=\"360.0\" y1=\"230\" x2=\"360.0\" y2=\"60.0\" stroke=\"#bbb\" stroke-dasharray=\"3 3\"/><text x=\"360.0\" y=\"248\" font-size=\"12\" text-anchor=\"middle\">μ</text><line x1=\"445.7142857142857\" y1=\"230\" x2=\"445.7142857142857\" y2=\"126.88978784885232\" stroke=\"#bbb\" stroke-dasharray=\"3 3\"/><text x=\"445.7142857142857\" y=\"248\" font-size=\"12\" text-anchor=\"middle\">+1σ</text><line x1=\"531.4285714285714\" y1=\"230\" x2=\"531.4285714285714\" y2=\"206.99300184977585\" stroke=\"#bbb\" stroke-dasharray=\"3 3\"/><text x=\"531.4285714285714\" y=\"248\" font-size=\"12\" text-anchor=\"middle\">+2σ</text><line x1=\"617.1428571428571\" y1=\"230\" x2=\"617.1428571428571\" y2=\"228.1114705884988\" stroke=\"#bbb\" stroke-dasharray=\"3 3\"/><text x=\"617.1428571428571\" y=\"248\" font-size=\"12\" text-anchor=\"middle\">+3σ</text><line x1=\"60\" y1=\"230\" x2=\"660\" y2=\"230\" stroke=\"#444\"/><text x=\"360\" y=\"200\" font-size=\"13\" text-anchor=\"middle\" fill=\"#b03a2e\">68%</text><text x=\"360\" y=\"270\" font-size=\"12\" text-anchor=\"middle\" fill=\"#444\">±1σ ≈ 68% · ±2σ ≈ 95% · ±3σ ≈ 99.7% · mean = median = mode</text><text x=\"690\" y=\"60\" font-size=\"12\" fill=\"#222\">Right skew: tail →</text><text x=\"690\" y=\"78\" font-size=\"12\" fill=\"#444\">mean &gt; median &gt; mode</text><text x=\"690\" y=\"104\" font-size=\"12\" fill=\"#222\">Left skew: ← tail</text><text x=\"690\" y=\"122\" font-size=\"12\" fill=\"#444\">mean &lt; median &lt; mode</text></svg>",
   "items": [
    {
     "n": "Study designs",
     "eq": "RCT (assign + randomize → causation) · cohort (exposure → follow forward, relative risk) · case-control (outcome → look back, odds ratio) · cross-sectional (one snapshot, prevalence)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Hill's criteria",
     "eq": "temporality is REQUIRED; others (strength, dose-response, consistency, plausibility…) only support causation",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Variables",
     "eq": "IV manipulated · DV measured · confounder linked to both · mediator on the causal path · moderator changes strength",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Bias",
     "eq": "selection (sample ≠ population) · detection (look harder in one group) · recall · Hawthorne (being watched) · social desirability · placebo",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Validity",
     "eq": "accuracy = validity (true value) · precision = reliability (consistency) · internal (causal) vs external (generalizable)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Ethics",
     "eq": "research: respect for persons, beneficence, justice (+ equipoise) · medical: beneficence, nonmaleficence, autonomy, justice",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Central tendency",
     "eq": "mean (pulled by outliers) · median (robust) · mode",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Normal rule",
     "eq": "±1σ 68% · ±2σ 95% · ±3σ 99.7%",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Hypothesis testing",
     "eq": "p < α → reject H₀ · Type I = false positive (α) · Type II = false negative (β) · power = 1 − β (↑ with n, effect size, α)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Confidence intervals",
     "eq": "difference CI containing 0 (or ratio CI containing 1) → not significant · 99% CI wider than 95%",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Test statistics",
     "eq": "sensitivity = TP/(TP + FN) · specificity = TN/(TN + FP) · PPV = TP/(TP + FP) · NPV = TN/(TN + FN)",
     "src": "Kaplan + Anki deck",
     "note": "PPV falls when prevalence is low."
    },
    {
     "n": "Probability",
     "eq": "independent: P(A and B) = P(A)P(B) · P(A or B) = P(A) + P(B) − P(A and B) · at least one = 1 − P(none)",
     "src": "Kaplan + Anki deck"
    }
   ]
  },
  {
   "label": "Trends & proportionalities (fast answer rules)",
   "items": [
    {
     "n": "Inverse-square laws",
     "eq": "F_grav, F_Coulomb, E (point charge), sound/light intensity ∝ 1/r²",
     "src": "Kaplan + Anki deck",
     "note": "2r → ¼."
    },
    {
     "n": "Inverse (1/r) laws",
     "eq": "V (point charge), U (two charges), B (straight wire) ∝ 1/r",
     "src": "Kaplan + Anki deck",
     "note": "2r → ½."
    },
    {
     "n": "Squared dependences",
     "eq": "KE ∝ v² · F_c ∝ v² · U_spring ∝ x² · P = I²R · U_cap ∝ V² · A_circle ∝ r² · I ∝ amplitude²",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Fourth power",
     "eq": "Poiseuille Q ∝ r⁴ (½r → 1/16 Q; ⁴√2 ≈ 1.19 × r doubles Q)",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Things that DON'T change",
     "eq": "free-fall a (any mass) · sound speed vs frequency · light frequency across a boundary · work done by a machine · fall time vs horizontal speed · bottom pressure vs container shape · half-life vs amount",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Direction of change",
     "eq": "into higher n → slower, bends toward normal, shorter λ · approaching source → higher f · faster flow → lower P · hotter metal → higher R · narrower slit → wider diffraction · larger RC → slower charging",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Series vs parallel",
     "eq": "resistors: series add, parallel shrink · capacitors: parallel add, series shrink · series share I (or Q), parallel share V",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Sign conventions",
     "eq": "lenses/mirrors: f+ converging, i+ real, m− inverted · ΔU = Q − W: Q in +, W by +",
     "src": "Kaplan + Anki deck",
     "note": "Chem's w is the opposite sign."
    },
    {
     "n": "Spectrum order",
     "eq": "radio < microwave < IR < visible (R→V) < UV < X-ray < γ in f and E",
     "src": "Kaplan + Anki deck"
    }
   ]
  },
  {
   "label": "Corrections to the lectures & review sheet (so you don't memorize these wrong)",
   "items": [
    {
     "n": "Absolute zero in °F",
     "eq": "−459.67 °F (not −45 °F)",
     "src": "Yusuf Ch 3 & 5"
    },
    {
     "n": "Adiabatic first law",
     "eq": "ΔU = −W (not +W) with ΔU = Q − W",
     "src": "Yusuf Ch 3 & 5"
    },
    {
     "n": "Zeroth law name",
     "eq": "named for being more fundamental, not for absolute zero",
     "src": "Rayan Ch 3"
    },
    {
     "n": "Torque direction",
     "eq": "CCW-positive is a convention; torques can rotate either way",
     "src": "Rayan Ch 1"
    },
    {
     "n": "Units of G",
     "eq": "N·m²/kg² = m³/(kg·s²)",
     "src": "Rayan Ch 1"
    },
    {
     "n": "Cubic conversion",
     "eq": "1 m³ = 10⁶ cm³ (not 100 cm³)",
     "src": "Rayan Ch 1"
    },
    {
     "n": "Specific heat units",
     "eq": "4.184 J/(g·°C) = 4.184 J/(g·K)",
     "src": "Rayan Ch 3"
    },
    {
     "n": "Wire magnetic field",
     "eq": "B ∝ 1/r: at 2r it is ½B (not ¼B)",
     "src": "Rayan E&M"
    },
    {
     "n": "μ₀ units",
     "eq": "T·m/A (amperes, not angstroms)",
     "src": "Rayan E&M"
    },
    {
     "n": "Diamagnetism",
     "eq": "weakly REPELLED (not unaffected)",
     "src": "Rayan E&M"
    },
    {
     "n": "Coulomb/distance",
     "eq": "inverse-square, not exponential",
     "src": "Ace the MCAT"
    },
    {
     "n": "Spring constant units",
     "eq": "N/m (not N·m)",
     "src": "Ace the MCAT"
    },
    {
     "n": "Density definition",
     "eq": "mass per VOLUME (not area)",
     "src": "Ace the MCAT"
    },
    {
     "n": "Sound at 0 °C",
     "eq": "≈331 m/s (not 300 m/s)",
     "src": "Science Simplified"
    },
    {
     "n": "Gas work sign",
     "eq": "use W_by = +PΔV with ΔU = Q − W; W = −PΔV is work ON the gas",
     "src": "Review sheet"
    },
    {
     "n": "Poiseuille wording",
     "eq": "Q ∝ r⁴ is a direct power law, not 'inverse exponential'",
     "src": "Review sheet"
    },
    {
     "n": "Speed of light typo",
     "eq": "c = 3 × 10⁸ m/s (the sheet shows 10⁶)",
     "src": "Review sheet"
    },
    {
     "n": "Log shortcut",
     "eq": "−log(A × 10⁻ᴮ) = B − log A; 'B − 0.A' is only rough (log 3 = 0.48, not 0.3)",
     "src": "Review sheet"
    },
    {
     "n": "Exam-coverage opinions",
     "eq": "Mirrors, Snell's law and Doppler math ARE on the AAMC outline; don't skip them",
     "src": "Ace the MCAT"
    },
    {
     "n": "1 atm",
     "eq": "101,325 Pa = 760 mm Hg (Khan's barometer video: 103,000 Pa → 0.77 m)",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "Specific gravity > 1",
     "eq": "the object SINKS; fraction submerged = SG only when SG < 1 (Khan: SG 2.7 → '270% submerged')",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "Carbon dating",
     "eq": "t½ ≈ 5,730 yr; limit ≈ 50,000 yr (Khan: ~5,000 yr and a 100,000-yr fossil)",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "Energy units",
     "eq": "v = √200 ≈ 14.1 m/s, not m/s² (a units slip in Khan's conservation-of-energy video)",
     "src": "Khan Academy F1–5 review"
    },
    {
     "n": "Magnetic poles",
     "eq": "Earth's geographic North is near a magnetic SOUTH pole (it attracts compass north ends)",
     "src": "Khan Academy F1–5 review"
    }
   ]
  },
  {
   "label": "How to get a 132-level physics score (strategy from the videos)",
   "items": [
    {
     "n": "Units first",
     "eq": "Most questions can be solved or checked by unit analysis (Yusuf: ~50% of physics)",
     "src": "Yusuf/Rayan lectures"
    },
    {
     "n": "Proportions over plugging",
     "eq": "Write the proportionality (e.g., F ∝ 1/r²) and scale; skip the full calculation",
     "src": "Kaplan + Anki deck"
    },
    {
     "n": "Round aggressively",
     "eq": "g = 10, π ≈ 3, √2 ≈ 1.4, √3 ≈ 1.7; cancel zeros (Ace's trick)",
     "src": "Ace the MCAT"
    },
    {
     "n": "Biology context",
     "eq": "Expect blood flow, ultrasound, the eye, nerve conduction, PET, the lungs; translate them to the physics",
     "src": "Ace the MCAT"
    },
    {
     "n": "Review missed questions",
     "eq": "Write out why the right answer is right and why each wrong answer is wrong; label content gap vs reasoning gap",
     "src": "Ace the MCAT"
    },
    {
     "n": "Weight your time",
     "eq": "Physics ≈ ¼ of C/P (~15 questions): know the high-yield equations cold, then practice timed",
     "src": "Ace the MCAT"
    }
   ]
  }
 ]
};
