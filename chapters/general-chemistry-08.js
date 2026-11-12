window.CHAPTER_DATA=window.CHAPTER_DATA||{};
window.CHAPTER_DATA["general-chemistry-08"]={
 "P": {
  "P1": "A scuba diver breathes compressed air (about 21% O₂ and 78% N₂ by moles). At sea level the total pressure is 1 atm; every 10 m of seawater adds about 1 atm, so at 30 m the diver breathes air at about 4 atm. The amount of a gas that dissolves in blood is proportional to that gas's partial pressure. If the diver rises too quickly, dissolved N₂ comes out of solution as bubbles in tissues and blood (decompression sickness, 'the bends').",
  "P2": "A student fills four identical latex balloons to the same volume at the same temperature and pressure: one each with H₂ (2 g/mol), He (4 g/mol), O₂ (32 g/mol) and CO₂ (44 g/mol). The gas leaks out through tiny pores in the latex, and she records how long each balloon takes to deflate halfway.",
  "P3": "The van der Waals equation corrects the ideal gas law for real gases:\n(P + an²/V²)(V − nb) = nRT\nTable of constants (a in L²·atm/mol², b in L/mol):\nHe: a = 0.034, b = 0.024\nN₂: a = 1.37, b = 0.039\nCO₂: a = 3.64, b = 0.043\nH₂O: a = 5.54, b = 0.031"
 },
 "Q": [
  {
   "t": "Pressure",
   "s": "Lecture + Anki deck + Review sheet",
   "q": "Which pressure conversion is correct?",
   "c": [
    "1 torr = 760 mmHg",
    "1 atm = 1 mmHg",
    "1 atm = 760 mmHg = 760 torr = 101.3 kPa (101,325 Pa) ≈ 14.7 psi",
    "1 atm = 1 kPa"
   ],
   "a": 2,
   "w": [
    "1 torr = 1 mmHg.",
    "1 atm = 760 mmHg.",
    "Correct. Pressure = force/area; the SI unit is the pascal (1 Pa = 1 N/m²). 1 torr = 1 mmHg. 1 bar = 10⁵ Pa ≈ 1 atm.",
    "101.3 kPa."
   ],
   "h": [
    "760 is the key number.",
    "torr = mmHg.",
    "~101 kPa."
   ]
  },
  {
   "t": "Pressure",
   "s": "Lecture",
   "q": "How does a mercury barometer measure atmospheric pressure?",
   "c": [
    "Atmospheric pressure pushes on the open mercury reservoir and supports a mercury column in a sealed, evacuated tube; the column height (760 mm at sea level) balances the atmospheric pressure",
    "Gas inside the tube pushes the mercury up.",
    "It measures the pressure of a gas in a closed container.",
    "It measures temperature."
   ],
   "a": 0,
   "w": [
    "Correct. Higher atmospheric pressure → taller column. A manometer, by contrast, measures the pressure of a gas in a closed container (U-tube, compared against atmospheric pressure).",
    "The space above the column is a vacuum.",
    "That's a manometer.",
    "No."
   ],
   "h": [
    "Vacuum on top.",
    "Air pushes on the reservoir.",
    "Column height = pressure."
   ]
  },
  {
   "t": "Gas Laws",
   "s": "Lecture + Anki deck + Review sheet",
   "q": "Which gas law and relationship is correct?",
   "c": [
    "Boyle's: P₁V₁ = P₂V₂ (inverse; n, T constant). Charles's: V₁/T₁ = V₂/T₂ (n, P constant). Gay-Lussac's: P₁/T₁ = P₂/T₂ (n, V constant). Avogadro's: V₁/n₁ = V₂/n₂ (T, P constant)",
    "Boyle's: P ∝ V (n, T constant)",
    "Charles's law: V ∝ 1/T",
    "Avogadro's law: V ∝ 1/n"
   ],
   "a": 0,
   "w": [
    "Correct. Temperatures must be in KELVIN. Boyle's plot is a hyperbola; the others are straight lines through the origin.",
    "P and V are inversely related.",
    "Direct, not inverse.",
    "Direct."
   ],
   "h": [
    "Only Boyle's is inverse.",
    "Kelvin always.",
    "Hold the other variables constant."
   ]
  },
  {
   "t": "Gas Laws",
   "s": "Lecture",
   "q": "A 1.0 L sample of helium at 12 atm is allowed to expand isothermally to 4 atm. What is the new volume?",
   "c": [
    "0.33 L",
    "4.0 L",
    "3.0 L",
    "12 L"
   ],
   "a": 2,
   "w": [
    "Inverse: lower P → larger V.",
    "That's ×4, not ×3.",
    "Correct. Boyle's: 12 × 1.0 = 4 × V₂ → V₂ = 3.0 L.",
    "That would need 1 atm."
   ],
   "h": [
    "Isothermal + fixed n → Boyle.",
    "P₁V₁ = P₂V₂.",
    "12/4."
   ]
  },
  {
   "t": "Gas Laws",
   "s": "Lecture",
   "q": "At constant pressure, 2.0 L of gas is heated from 290 K to 580 K. What is the final volume?",
   "c": [
    "1.0 L",
    "2.0 L",
    "8.0 L",
    "4.0 L"
   ],
   "a": 3,
   "w": [
    "Heating expands a gas.",
    "Volume does change.",
    "Not squared.",
    "Correct. Charles's law: V₂ = 2.0 × 580/290 = 4.0 L (Kelvin doubled → volume doubled)."
   ],
   "h": [
    "Charles's law.",
    "V ∝ T (in K).",
    "T doubled."
   ]
  },
  {
   "t": "Gas Laws",
   "s": "Lecture",
   "q": "A rigid container of gas at 300 K and 2.0 atm is heated until the pressure is 5.0 atm. What is the final temperature?",
   "c": [
    "120 K",
    "600 K",
    "477 K",
    "750 K"
   ],
   "a": 3,
   "w": [
    "Upside-down ratio.",
    "That's ×2.",
    "477 is the answer in °C (750 − 273), not in kelvin.",
    "Correct. Gay-Lussac's: T₂ = 300 × 5.0/2.0 = 750 K (= 477 °C). Always use kelvin in gas-law ratios."
   ],
   "h": [
    "Rigid → constant V.",
    "P ∝ T.",
    "× 5/2."
   ]
  },
  {
   "t": "Gas Laws",
   "s": "Lecture + Anki deck + Review sheet",
   "q": "Why is the combined gas law, P₁V₁/(n₁T₁) = P₂V₂/(n₂T₂), the only one you strictly need to memorize?",
   "c": [
    "Cancel whatever stays constant and it reduces to Boyle's, Charles's, Gay-Lussac's or Avogadro's law",
    "It isn't valid.",
    "It only works at STP.",
    "It replaces PV = nRT entirely."
   ],
   "a": 0,
   "w": [
    "Correct. Both states equal R, so they equal each other. Example: n and T constant → P₁V₁ = P₂V₂.",
    "It is.",
    "Works at any conditions (ideal gases).",
    "It's derived from it."
   ],
   "h": [
    "Both sides = R.",
    "Cancel what's constant.",
    "Get the simple laws."
   ]
  },
  {
   "t": "Ideal Gas Law",
   "s": "Lecture + Anki deck + Review sheet",
   "q": "What is the value of R, and when do you use each form?",
   "c": [
    "R = 8.314 L·atm/mol·K always",
    "R = 1.38 × 10⁻²³ J/K",
    "R = 0.0821 L·atm/mol·K for P in atm and V in L; R = 8.314 J/mol·K for energy calculations (e.g., rms speed, ΔG = −RT ln K, Arrhenius)",
    "R = 22.4 L/mol"
   ],
   "a": 2,
   "w": [
    "Units mixed.",
    "That's Boltzmann's constant.",
    "Correct. Units must cancel. (k_B = R/N_A is the per-molecule version.)",
    "That's molar volume at STP."
   ],
   "h": [
    "Match units.",
    "atm·L → 0.0821.",
    "Joules → 8.314."
   ]
  },
  {
   "t": "Ideal Gas Law",
   "s": "Lecture",
   "q": "What volume do 12 g of helium (4 g/mol) occupy at 27 °C and 380 mmHg?",
   "c": [
    "About 7.4 L",
    "About 148 L",
    "About 74 L",
    "About 36 L"
   ],
   "a": 1,
   "w": [
    "Wrong pressure conversion.",
    "Correct. n = 3 mol; T = 300 K; P = 380/760 = 0.50 atm. V = nRT/P = 3 × 0.0821 × 300/0.50 ≈ 148 L. (Rounding R to 0.08, as the lecture did, gives 144 L, close enough to pick the right answer.)",
    "Forgot to convert 380 mmHg to 0.5 atm.",
    "Forgot the moles."
   ],
   "h": [
    "g → mol, °C → K, mmHg → atm.",
    "V = nRT/P.",
    "3 × 0.08 × 300/0.5."
   ]
  },
  {
   "t": "Ideal Gas Law",
   "s": "Lecture + Review sheet",
   "q": "What is the density of CO₂ gas at 2.0 atm and 273 °C?",
   "c": [
    "About 0.5 g/L",
    "About 4.0 g/L",
    "About 2.0 g/L",
    "About 44 g/L"
   ],
   "a": 2,
   "w": [
    "Too low.",
    "Used 273 K instead of 546 K.",
    "Correct. ρ = PM/RT = (2.0 × 44)/(0.0821 × 546) ≈ 88/44.8 ≈ 1.96 g/L. Remember to convert 273 °C → 546 K.",
    "That's the molar mass."
   ],
   "h": [
    "ρ = PM/RT.",
    "°C → K: 546.",
    "88/45."
   ]
  },
  {
   "t": "Ideal Gas Law",
   "s": "Lecture",
   "q": "A 22.4 L sample of an unknown gas has a mass of 225 g at 273 °C and 10 atm. What is its molar mass?",
   "c": [
    "About 10 g/mol",
    "About 45 g/mol",
    "About 22.5 g/mol",
    "About 225 g/mol"
   ],
   "a": 1,
   "w": [
    "No.",
    "Correct. First n = PV/RT = (10 × 22.4)/(0.0821 × 546) ≈ 224/44.8 = 5.0 mol; then M = mass/moles = 225/5.0 = 45 g/mol. (The density form of the ideal gas law needs ρ, which you'd have to compute anyway.)",
    "Assumed 10 mol.",
    "Assumed 1 mol (that's only true at STP)."
   ],
   "h": [
    "Find n with PV = nRT.",
    "M = mass ÷ n.",
    "Not STP: 546 K, 10 atm."
   ]
  },
  {
   "t": "Ideal Gas Law",
   "s": "Anki deck + Review sheet",
   "q": "Which statement about STP and molar volume is correct?",
   "c": [
    "1 mol of any substance occupies 22.4 L at STP.",
    "Molar volume depends on the gas's identity.",
    "STP is 298 K.",
    "1 mol of any IDEAL GAS occupies 22.4 L at STP (273 K, 1 atm); this doesn't apply to liquids, solids, or gases at other conditions"
   ],
   "a": 3,
   "w": [
    "Gases only.",
    "For ideal gases, it doesn't.",
    "STP = 273 K.",
    "Correct. Don't confuse STP (gas laws) with standard conditions (298 K, 1 atm, 1 M; thermodynamics)."
   ],
   "h": [
    "Gases only.",
    "273 K, 1 atm.",
    "22.4 L/mol."
   ]
  },
  {
   "t": "Gas Stoichiometry",
   "s": "Lecture part 2",
   "q": "In N₂(g) + 3 H₂(g) → 2 NH₃(g), all measured at the same T and P, how many liters of H₂ react with 2.0 L of N₂?",
   "c": [
    "2.0 L",
    "4.0 L",
    "6.0 L",
    "0.67 L"
   ],
   "a": 2,
   "w": [
    "Use the 1 : 3 ratio.",
    "That's NH₃.",
    "Correct. By Avogadro's law, volume ratios = mole ratios for gases at the same T and P. It doesn't work for liquids or solids, or for gases at different conditions.",
    "Inverted."
   ],
   "h": [
    "Same T, P → L : L = mol : mol.",
    "1 : 3.",
    "2 × 3."
   ]
  },
  {
   "t": "Gas Stoichiometry",
   "s": "Lecture part 2",
   "q": "At constant T and P, 2.0 L of a gas contains 5 mol. If 25 more moles are added, what is the new volume?",
   "c": [
    "10 L",
    "2.4 L",
    "12 L",
    "30 L"
   ],
   "a": 2,
   "w": [
    "Used 25 mol instead of the 30 mol total.",
    "Inverted.",
    "Correct. Avogadro's law: V₂ = 2.0 × 30/5 = 12 L.",
    "Confused moles with liters."
   ],
   "h": [
    "Total moles = 30.",
    "V ∝ n.",
    "× 6."
   ]
  },
  {
   "t": "Partial Pressures",
   "s": "Lecture part 2 + Review sheet",
   "q": "A vessel contains 0.75 mol N₂, 0.20 mol H₂ and 0.05 mol F₂ at a total pressure of 2.5 atm. What is the partial pressure of N₂?",
   "c": [
    "0.75 atm",
    "About 1.9 atm",
    "2.5 atm",
    "0.30 atm"
   ],
   "a": 1,
   "w": [
    "That's the mole fraction, not the pressure.",
    "Correct. X(N₂) = 0.75/1.00 = 0.75; P = X × P_total = 0.75 × 2.5 ≈ 1.88 atm. Dalton: P_total = P_N₂ + P_H₂ + P_F₂ = 1.875 + 0.50 + 0.125.",
    "That's the total.",
    "No."
   ],
   "h": [
    "Mole fraction first.",
    "P_A = X_A × P_total.",
    "0.75 × 2.5."
   ]
  },
  {
   "t": "Partial Pressures",
   "s": "Passage",
   "p": "P1",
   "q": "What is the partial pressure of O₂ the diver breathes at 30 m?",
   "c": [
    "0.21 atm",
    "4 atm",
    "About 0.84 atm",
    "0.84 mmHg"
   ],
   "a": 2,
   "w": [
    "That's at sea level.",
    "That's the total.",
    "Correct. P_O₂ = X_O₂ × P_total = 0.21 × 4 ≈ 0.84 atm (four times the sea-level value). At high partial pressures, O₂ itself becomes toxic, which limits the depth for breathing air.",
    "Units wrong."
   ],
   "h": [
    "Dalton.",
    "X × P_total.",
    "0.21 × 4."
   ]
  },
  {
   "t": "Henry's Law",
   "s": "Passage + Lecture part 2 + Review sheet",
   "p": "P1",
   "q": "Why does more N₂ dissolve in the diver's blood at 30 m, and why does rising too fast cause bubbles?",
   "c": [
    "N₂ is more soluble in cold water only.",
    "Bubbles form because temperature rises.",
    "N₂ reacts with hemoglobin at depth.",
    "Henry's law: [gas dissolved] = k_H × P_gas. At depth, P_N₂ is ~4 times higher, so ~4 times more N₂ dissolves; if pressure drops quickly, the extra dissolved N₂ can't leave through the lungs fast enough and forms bubbles"
   ],
   "a": 3,
   "w": [
    "Pressure is the factor here.",
    "No.",
    "N₂ is inert here.",
    "Correct. Same reason a soda fizzes when opened: CO₂'s partial pressure above the liquid drops. (The lecture blended this with vapor pressure; Henry's law is about how a gas's solubility depends on its partial pressure above the liquid.)"
   ],
   "h": [
    "Solubility ∝ partial pressure.",
    "Depth → higher P_N₂.",
    "Fast ascent → bubbles."
   ]
  },
  {
   "t": "Henry's Law",
   "s": "Lecture part 2",
   "q": "4 × 10⁻⁴ mol of a gas dissolve in 2 L of solution at 2 atm. What will its concentration be at 10 atm?",
   "c": [
    "2 × 10⁻⁴ M",
    "4 × 10⁻⁵ M",
    "4 × 10⁻⁴ M",
    "1 × 10⁻³ M"
   ],
   "a": 3,
   "w": [
    "That's the starting concentration.",
    "Went the wrong way.",
    "Forgot to divide by the volume.",
    "Correct. [A]₁ = 4 × 10⁻⁴/2 = 2 × 10⁻⁴ M. [A]₂ = [A]₁ × P₂/P₁ = 2 × 10⁻⁴ × 5 = 1 × 10⁻³ M."
   ],
   "h": [
    "[A]₁/P₁ = [A]₂/P₂.",
    "Pressure ×5.",
    "Concentration ×5."
   ]
  },
  {
   "t": "Kinetic Molecular Theory",
   "s": "Lecture part 2 + Anki deck",
   "q": "Which is NOT an assumption of the kinetic molecular theory?",
   "c": [
    "The average kinetic energy depends on the identity (mass) of the gas.",
    "Collisions are perfectly elastic.",
    "Particles have no intermolecular attractions or repulsions.",
    "Gas particles have negligible volume compared to the space between them."
   ],
   "a": 0,
   "w": [
    "Correct. Average KE depends ONLY on absolute temperature: KE = ½mv² = (3/2)k_B T. At the same T, all gases have the same average KE; heavier ones simply move slower. Pressure comes from collisions with the container walls.",
    "It is an assumption.",
    "It is an assumption.",
    "It is an assumption."
   ],
   "h": [
    "List the 5 assumptions.",
    "KE ∝ T only.",
    "Identity doesn't matter."
   ]
  },
  {
   "t": "Kinetic Molecular Theory",
   "s": "Lecture part 2 + Review sheet",
   "q": "At the same temperature, how do H₂ and O₂ molecules compare?",
   "c": [
    "Same average kinetic energy; H₂ moves faster (u_rms = √(3RT/M), so lighter molecules are faster)",
    "Same average speed; different kinetic energy",
    "O₂ moves faster.",
    "H₂ has more kinetic energy."
   ],
   "a": 0,
   "w": [
    "Correct. Raising T increases speed for every gas; a higher molar mass means slower molecules.",
    "Reversed.",
    "Heavier = slower.",
    "Same T → same average KE."
   ],
   "h": [
    "KE depends on T only.",
    "½mv² equal.",
    "Smaller m → bigger v."
   ]
  },
  {
   "t": "Kinetic Molecular Theory",
   "s": "Lecture part 2",
   "q": "Estimate the rms speed of XeF₂ (≈ 170 g/mol) at 20 °C.",
   "c": [
    "About 20 m/s",
    "About 6.5 m/s",
    "About 2000 m/s",
    "About 200 m/s"
   ],
   "a": 3,
   "w": [
    "Off by 10.",
    "No.",
    "Forgot to convert g → kg.",
    "Correct. u = √(3RT/M) with M in kg/mol: √(3 × 8.314 × 293/0.170) ≈ √(43,000) ≈ 208 m/s. Use R = 8.314 J/mol·K and M in kg/mol so the units come out in m/s."
   ],
   "h": [
    "M in kg/mol.",
    "R = 8.314.",
    "√(3RT/M)."
   ]
  },
  {
   "t": "Kinetic Molecular Theory",
   "s": "Lecture part 2",
   "q": "What happens to a Maxwell–Boltzmann speed distribution when temperature increases?",
   "c": [
    "The peak gets taller and shifts left.",
    "The curve flattens and broadens, and its peak shifts to higher speeds: more molecules move fast",
    "Nothing",
    "All molecules reach the same speed."
   ],
   "a": 1,
   "w": [
    "Opposite.",
    "Correct. The area under the curve stays the same (same number of molecules). A heavier gas at the same T looks like a lower-T curve (narrower, peak at lower speed).",
    "It changes.",
    "There's always a spread."
   ],
   "h": [
    "Higher T → faster.",
    "Flatter, shifted right.",
    "Same area."
   ]
  },
  {
   "t": "Diffusion & Effusion",
   "s": "Lecture part 2 + Review sheet",
   "q": "What's the difference between diffusion and effusion?",
   "c": [
    "They're the same.",
    "Diffusion: gas particles spread out from high to low concentration (perfume spreading through a room). Effusion: gas escapes through a tiny opening into a vacuum or lower-pressure region. Both are faster for lighter gases",
    "Effusion is only for liquids.",
    "Diffusion only happens in solids."
   ],
   "a": 1,
   "w": [
    "Different processes.",
    "Correct. Graham's law: rate₁/rate₂ = √(M₂/M₁).",
    "Gases.",
    "Gases and liquids."
   ],
   "h": [
    "Diffusion = spreading.",
    "Effusion = through a pinhole.",
    "Lighter = faster."
   ]
  },
  {
   "t": "Diffusion & Effusion",
   "s": "Passage",
   "p": "P2",
   "q": "Which balloon deflates first, and which last?",
   "c": [
    "CO₂ first, H₂ last",
    "H₂ first, CO₂ last",
    "All at the same time",
    "O₂ first, He last"
   ],
   "a": 1,
   "w": [
    "Reversed.",
    "Correct. Lowest molar mass → fastest effusion. Order: H₂ > He > O₂ > CO₂.",
    "Different molar masses → different rates.",
    "He (4) is lighter than O₂ (32)."
   ],
   "h": [
    "Graham's law.",
    "Rate ∝ 1/√M.",
    "Lightest leaves first."
   ]
  },
  {
   "t": "Diffusion & Effusion",
   "s": "Passage + Lecture part 2",
   "p": "P2",
   "q": "How many times faster does H₂ effuse than O₂?",
   "c": [
    "16 times",
    "8 times",
    "2 times",
    "4 times"
   ],
   "a": 3,
   "w": [
    "Forgot the square root.",
    "No.",
    "√4 isn't the ratio here.",
    "Correct. rate(H₂)/rate(O₂) = √(32/2) = √16 = 4. Similarly, if O₂ averages 500 m/s, H₂ averages 2000 m/s at the same T."
   ],
   "h": [
    "√(M₂/M₁).",
    "32/2 = 16.",
    "√16."
   ]
  },
  {
   "t": "Diffusion & Effusion",
   "s": "Passage",
   "p": "P2",
   "q": "About how fast does He effuse compared with CO₂?",
   "c": [
    "About 11 times",
    "About 3.3 times",
    "About 1.1 times",
    "About 0.3 times"
   ],
   "a": 1,
   "w": [
    "That's the mass ratio without the square root.",
    "Correct. √(44/4) = √11 ≈ 3.3.",
    "No.",
    "That's CO₂ relative to He."
   ],
   "h": [
    "√(44/4).",
    "√11.",
    "≈ 3.3."
   ]
  },
  {
   "t": "Real Gases",
   "s": "Lecture part 2 + Anki deck + Review sheet",
   "q": "Under which conditions do real gases behave most like ideal gases?",
   "c": [
    "High temperature and low pressure: molecules are far apart (their own volume is negligible) and moving fast (attractions matter little)",
    "High pressure and low temperature",
    "Low temperature only",
    "High pressure only"
   ],
   "a": 0,
   "w": [
    "Correct. Real gases deviate at low T, high P, and for large or highly polarizable molecules.",
    "That's where they deviate most.",
    "Low T increases deviation.",
    "High P increases deviation."
   ],
   "h": [
    "Far apart.",
    "Fast moving.",
    "High T, low P."
   ]
  },
  {
   "t": "Real Gases",
   "s": "Lecture part 2 correction + Review sheet",
   "q": "Compared with the ideal gas law prediction, how does a real gas's volume behave at moderately high vs extremely high pressure?",
   "c": [
    "Moderately high P (or low T): SMALLER than predicted, because attractions pull molecules together. Extremely high P: LARGER than predicted, because the molecules' own volume can't be compressed away",
    "Always smaller",
    "Always larger",
    "Always equal"
   ],
   "a": 0,
   "w": [
    "Correct. In van der Waals terms: the a term (attraction) lowers the pressure the gas exerts; the b term (excluded volume) raises the volume needed.",
    "Not at extreme pressure. (The lecture said particle volume makes the actual volume 'less than predicted'; it's the opposite: particle volume makes real V larger.)",
    "Not at moderate pressure.",
    "Real gases deviate."
   ],
   "h": [
    "Attractions → less volume.",
    "Particle size → more volume.",
    "Which effect wins depends on P."
   ]
  },
  {
   "t": "Real Gases",
   "s": "Passage",
   "p": "P3",
   "q": "Which gas in the table behaves most ideally, and which has the strongest intermolecular attractions?",
   "c": [
    "CO₂ most ideal; He strongest attractions",
    "H₂O most ideal",
    "N₂ both",
    "He most ideal (smallest a and b); H₂O strongest attractions (largest a, due to hydrogen bonding)"
   ],
   "a": 3,
   "w": [
    "Reversed.",
    "H₂O deviates most.",
    "No.",
    "Correct. a corrects for attractions (larger for polar or highly polarizable molecules); b corrects for molecular volume (larger for bigger molecules: CO₂ has the largest b here)."
   ],
   "h": [
    "a = attractions.",
    "b = size.",
    "He: tiny and nonpolar."
   ]
  },
  {
   "t": "Real Gases",
   "s": "Passage",
   "p": "P3",
   "q": "In (P + an²/V²)(V − nb) = nRT, why is an²/V² ADDED to the measured pressure?",
   "c": [
    "Real gases exert more pressure than ideal ones.",
    "Attractions pull molecules back from the walls, so the measured pressure is LOWER than ideal; adding an²/V² corrects it back up to the 'ideal' pressure",
    "It corrects for molecular volume.",
    "It's a unit conversion."
   ],
   "a": 1,
   "w": [
    "Attractions lower the measured pressure.",
    "Correct. Similarly, nb is subtracted from V because the molecules themselves take up some of the container's volume, leaving less free space.",
    "That's the b term.",
    "No."
   ],
   "h": [
    "Attractions → softer wall hits.",
    "Measured P too low.",
    "Add it back."
   ]
  },
  {
   "t": "Kinetic Molecular Theory",
   "s": "Lecture + Anki deck",
   "q": "Why does compressing a gas (at constant T) increase its pressure, while heating it (at constant V) also increases pressure?",
   "c": [
    "Both increase the average kinetic energy.",
    "Compressing creates new molecules.",
    "Compressing: the same molecules hit a smaller wall area more often. Heating: molecules move faster, hitting harder and more often. Pressure comes from collisions with the walls",
    "Heating reduces the volume."
   ],
   "a": 2,
   "w": [
    "Compression at constant T doesn't change KE.",
    "No.",
    "Correct. This links Boyle's and Gay-Lussac's laws to kinetic molecular theory.",
    "Volume is fixed."
   ],
   "h": [
    "Pressure = wall collisions.",
    "Smaller box → more hits.",
    "Hotter → harder, more frequent hits."
   ]
  },
  {
   "t": "Kinetic Molecular Theory",
   "s": "Anki deck",
   "q": "What is the internal energy of 2 mol of a monatomic ideal gas at 300 K?",
   "c": [
    "About 7.5 kJ",
    "About 2.5 kJ",
    "About 5.0 kJ",
    "About 750 J"
   ],
   "a": 0,
   "w": [
    "Correct. U = (3/2)nRT = 1.5 × 2 × 8.314 × 300 ≈ 7,480 J ≈ 7.5 kJ. For an ideal gas, U depends only on T (so ΔU = 0 in an isothermal process).",
    "That's for 1 mol × 1 (missing the 3/2).",
    "Missing the 3/2.",
    "Off by 10."
   ],
   "h": [
    "U = (3/2)nRT.",
    "R = 8.314.",
    "1.5 × 2 × 8.3 × 300."
   ]
  }
 ]
};
