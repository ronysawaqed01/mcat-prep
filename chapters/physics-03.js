window.CHAPTER_DATA=window.CHAPTER_DATA||{};
window.CHAPTER_DATA["physics-03"]={
"P": {
"P1": "A researcher places 1 mol of an ideal gas in a cylinder with a movable, frictionless piston and takes it through a cycle. A→B: the gas is heated at constant volume from 100 kPa to 300 kPa (V = 0.010 m³). B→C: the gas expands isothermally to 0.030 m³. C→A: the gas is compressed at constant pressure (100 kPa) back to 0.010 m³.",
"P2": "In a burn unit, a 70 kg patient's core temperature must be lowered from 40 °C to 37 °C. Clinicians use evaporative cooling (spraying water on the skin) and cold IV saline. The specific heat of the human body is about 3.5 kJ/(kg·K), the latent heat of vaporization of water at skin temperature is about 2,400 kJ/kg, and saline's specific heat is about 4.0 kJ/(kg·K)."
},
"Q": [
{
"t": "Zeroth law",
"s": "Kaplan + Anki deck + Yusuf/Rayan lectures + Science Simplified (Rayan)",
"q": "Object A is in thermal equilibrium with B, and B is in thermal equilibrium with C. What does the zeroth law conclude?",
"c": [
"A and C have the same internal energy",
"Heat flows from A to C until B cools",
"A and C must be made of the same material",
"A and C are in thermal equilibrium"
],
"a": 3,
"w": [
"Same temperature doesn't mean same internal energy; that also depends on mass and composition.",
"If all three share a temperature, there is no net heat flow.",
"Thermal equilibrium only requires equal temperatures.",
"Why it's correct: The zeroth law is transitive: if A = B and B = C (in temperature), then A = C, and no net heat flows when A and C touch. This is what makes thermometers work. Correction: Rayan's lecture first suggested it is called 'zeroth' because it concerns absolute zero. It was actually named after the 1st–3rd laws already existed, because it is logically more fundamental."
],
"h": [
"Think of the transitive property.",
"Equilibrium means equal T."
]
},
{
"t": "Temperature",
"s": "Kaplan + Anki deck + Yusuf/Rayan lectures + Science Simplified",
"q": "Temperature is best described as a measure of:",
"c": [
"The average kinetic energy of the particles",
"The total energy contained in a substance",
"The amount of heat an object contains",
"The potential energy stored in chemical bonds"
],
"a": 0,
"w": [
"Why it's correct: Temperature ∝ the average translational KE of particles (KE_avg = 3/2 k_BT for an ideal gas). Heat is the TRANSFER of thermal energy due to a temperature difference. Rayan stressed that temperature and heat are not the same thing.",
"Total thermal energy depends on the amount of material; a bathtub of warm water holds more than a cup at the same T.",
"Objects contain internal energy; heat is energy in transit.",
"Bond energy is chemical PE, not temperature."
],
"h": [
"Average vs total.",
"Heat is a process."
]
},
{
"t": "Temperature scales",
"s": "Review sheet + Yusuf/Rayan lectures + Science Simplified",
"q": "Absolute zero is 0 K. What is it on the Celsius and Fahrenheit scales?",
"c": [
"−273.15 °C and −45.7 °F",
"0 °C and 32 °F",
"−273.15 °C and −459.67 °F",
"−459.67 °C and −273.15 °F"
],
"a": 2,
"w": [
"This repeats the lecture's slip; plug −273.15 into °F = 1.8(°C) + 32 to get −459.67.",
"That is the freezing point of water (273.15 K), not absolute zero.",
"Why it's correct: K = °C + 273.15 and °F = (9/5)°C + 32 → (9/5)(−273.15) + 32 = −459.67 °F. Correction: Yusuf's lecture gave a Fahrenheit value of about −45 °F, which is off by a factor of ~10. Kelvin has no degree sign and is never negative.",
"The two values are swapped between the scales."
],
"h": [
"°F = 1.8 °C + 32.",
"K = °C + 273."
]
},
{
"t": "Temperature scales",
"s": "Review sheet",
"q": "A patient's temperature is 104 °F. What is this in Celsius?",
"c": [
"38 °C",
"40 °C",
"57.8 °C",
"72 °C"
],
"a": 1,
"w": [
"38 °C ≈ 100.4 °F, a low-grade fever, not 104 °F.",
"Why it's correct: °C = (5/9)(°F − 32) = (5/9)(72) = 40 °C. Quick anchors: 98.6 °F = 37 °C (normal body temperature) and 212 °F = 100 °C. A 1 °C change = a 1.8 °F change = a 1 K change.",
"This multiplies 104 by 5/9 without subtracting 32 first.",
"That is °F − 32 without multiplying by 5/9."
],
"h": [
"Subtract 32 first.",
"Then multiply by 5/9."
]
},
{
"t": "Thermal expansion",
"s": "Review sheet + Yusuf/Rayan lectures + Science Simplified (Yusuf)",
"q": "A steel rod expands by ΔL when heated by ΔT. If an identical rod twice as long is heated by the same ΔT, it expands by:",
"c": [
"2ΔL",
"ΔL",
"ΔL/2",
"4ΔL"
],
"a": 0,
"w": [
"Why it's correct: ΔL = αLΔT is proportional to the original length L. Volume expansion: ΔV = βVΔT with β ≈ 3α. Yusuf called thermal expansion low-yield, but the proportional reasoning is testable.",
"Expansion scales with the starting length.",
"A longer rod expands MORE, not less.",
"L enters linearly, not squared."
],
"h": [
"ΔL = αLΔT.",
"L doubles → ?"
]
},
{
"t": "Heat transfer",
"s": "Kaplan + Anki deck",
"q": "Which heat-transfer mechanism can occur through a vacuum?",
"c": [
"Evaporation",
"Convection",
"Conduction",
"Radiation"
],
"a": 3,
"w": [
"Evaporation is a phase change that removes heat; it needs a liquid surface.",
"Convection requires a moving fluid to carry heat.",
"Conduction requires particles in contact to pass vibrations along.",
"Why it's correct: Radiation transfers energy as electromagnetic waves (e.g., infrared from the Sun), so it needs no medium. Conduction needs direct contact (molecular collisions), and convection needs fluid flow."
],
"h": [
"How does sunlight reach Earth?",
"EM waves need no medium."
]
},
{
"t": "Heat transfer",
"s": "Kaplan + Anki deck",
"q": "A metal spoon left in hot soup becomes hot along its handle. What is the main mechanism?",
"c": [
"Radiation",
"Convection",
"Conduction",
"Advection of steam"
],
"a": 2,
"w": [
"Some radiation occurs, but the spoon heating along its length is mainly conduction.",
"The spoon is a solid; convection requires fluid flow.",
"Why it's correct: Conduction is the direct transfer of energy by molecular collisions through a material; metals conduct well because free electrons carry energy. Convection is bulk fluid motion (e.g., soup circulating); radiation is EM emission.",
"Steam might warm the surface slightly, but the handle heats mainly by conduction through the metal."
],
"h": [
"Solid material, direct contact.",
"Metals have mobile electrons."
]
},
{
"t": "Specific heat",
"s": "Kaplan + Anki deck + Yusuf/Rayan lectures + Science Simplified (Rayan)",
"q": "How much heat is needed to raise 200 g of water from 20 °C to 70 °C? (c = 4.18 J/g·K)",
"c": [
"≈58 kJ",
"≈42 kJ",
"≈4.2 kJ",
"≈0.84 kJ"
],
"a": 1,
"w": [
"This uses the final temperature (70) instead of ΔT (50).",
"Why it's correct: q = mcΔT = 200 × 4.18 × 50 ≈ 41,800 J ≈ 42 kJ. Note: c has the SAME value per °C or per K because the size of a degree is identical (Rayan was unsure about this in lecture). 1 cal/(g·°C) = 4.184 J/(g·K).",
"This uses a ΔT of 5 °C instead of 50 °C.",
"This divides by ΔT instead of multiplying."
],
"h": [
"q = mcΔT.",
"ΔT = 50 K."
]
},
{
"t": "Specific heat",
"s": "Kaplan + Anki deck",
"q": "Equal masses of water (c = 4.18 J/g·K) and aluminum (c = 0.90 J/g·K) absorb the same amount of heat. Which statement is correct?",
"c": [
"Both rise by the same amount",
"Neither rises, because heat is absorbed as latent heat",
"The aluminum's temperature rises more",
"The water's temperature rises more"
],
"a": 2,
"w": [
"That would require equal specific heats.",
"No phase change is described.",
"Why it's correct: ΔT = q/(mc). The same q and m with a smaller c means a larger ΔT. Water's high specific heat (from hydrogen bonding) buffers temperature, which is why it is used in body temperature regulation and coastal climates.",
"Water has the larger c, so it resists temperature change."
],
"h": [
"ΔT = q/(mc).",
"Smaller c → ?"
]
},
{
"t": "Phase changes",
"s": "Kaplan + Anki deck + Review sheet",
"q": "During a phase change at constant pressure, the temperature of a substance:",
"c": [
"Stays constant while heat is absorbed or released",
"Rises at a rate set by the specific heat",
"Rises faster than in either single phase",
"Drops because heat is used to break bonds"
],
"a": 0,
"w": [
"Why it's correct: q = mL: the energy goes into breaking or forming intermolecular attractions (changing PE), not into raising average KE, so the temperature plateaus on a heating curve. L_vap > L_fus for water (2,260 vs 334 J/g).",
"q = mcΔT applies only within a single phase.",
"No; it is flat on the heating curve.",
"The temperature stays constant during the transition."
],
"h": [
"Think of a heating curve's plateaus.",
"q = mL."
]
},
{
"t": "Phase changes",
"s": "Kaplan + Anki deck",
"q": "Passage: about how much heat must be removed from the patient to lower his core temperature by 3 °C?",
"c": [
"≈9,800 kJ",
"≈735 kJ",
"≈245 kJ",
"≈73.5 kJ"
],
"a": 1,
"w": [
"This uses 40 °C as ΔT.",
"Why it's correct: q = mcΔT = 70 kg × 3.5 kJ/(kg·K) × 3 K = 735 kJ. (A 3 °C drop = a 3 K drop.)",
"This uses ΔT = 1 K.",
"This is off by a factor of 10; check 70 × 3.5 = 245, × 3 = 735."
],
"h": [
"q = mcΔT.",
"ΔT = 3 K."
],
"p": "P2"
},
{
"t": "Phase changes",
"s": "Kaplan + Anki deck",
"q": "Passage: roughly how much water must evaporate from the skin to remove that heat by evaporation alone?",
"c": [
"≈1.8 kg",
"≈0.03 kg",
"≈3 kg",
"≈0.3 kg"
],
"a": 3,
"w": [
"This is the mass you'd get by dividing by about 400 kJ/kg, far below water's L_vap.",
"Too small; check 2,400 × 0.03 = 72 kJ, not 735.",
"This is off by a factor of 10; 735/2,400 ≈ 0.3.",
"Why it's correct: m = q/L_vap = 735 kJ ÷ 2,400 kJ/kg ≈ 0.31 kg (about 300 mL). Evaporation is very effective because L_vap is large. That is why sweating (and spraying water plus fans) is a powerful cooling mechanism."
],
"h": [
"m = q/L.",
"735/2,400 ≈ ?"
],
"p": "P2"
},
{
"t": "First law",
"s": "Kaplan + Anki deck + Review sheet",
"q": "Using the physics convention ΔU = Q − W, a gas absorbs 500 J of heat and does 200 J of work on its surroundings. What is ΔU?",
"c": [
"+200 J",
"−300 J",
"+700 J",
"+300 J"
],
"a": 3,
"w": [
"That is just the work term, not ΔU.",
"The sign is flipped; the gas gained more heat than it spent on work.",
"This adds the work; the work done BY the gas removes energy from it.",
"Why it's correct: ΔU = Q − W = 500 − 200 = +300 J. In this convention W is work done BY the system (expansion is positive). Chemistry writes ΔU = q + w with w = work done ON the system (Science Simplified's 'U = w + q' video). Same physics, opposite sign on W. Always check which convention a question uses."
],
"h": [
"ΔU = Q − W (W by the gas).",
"Heat in is positive."
]
},
{
"t": "First law",
"s": "Yusuf/Rayan lectures + Science Simplified (Science Simplified)",
"q": "A gas is rapidly compressed in a bicycle pump with negligible heat exchange. What happens to its temperature?",
"c": [
"It stays constant because the process is isothermal",
"It increases",
"It decreases",
"It stays constant because Q = 0"
],
"a": 1,
"w": [
"Rapid compression with no time for heat exchange is adiabatic, not isothermal.",
"Why it's correct: Adiabatic (Q = 0) compression: work is done ON the gas (W_by < 0), so ΔU = Q − W = −W_by > 0 → U and T rise. Science Simplified: compressing a gas raises its internal energy and temperature. Adiabatic expansion cools a gas (e.g., releasing compressed air).",
"That happens in adiabatic EXPANSION, where the gas does work and loses internal energy.",
"Q = 0 doesn't mean ΔU = 0; work still changes U."
],
"h": [
"Q ≈ 0 → adiabatic.",
"Work done ON the gas → U rises."
]
},
{
"t": "Thermodynamic processes",
"s": "Yusuf/Rayan lectures + Science Simplified (Yusuf Ch 3 & 5)",
"q": "In an adiabatic process (using ΔU = Q − W), which relationship holds?",
"c": [
"ΔU = −W",
"ΔU = W",
"ΔU = 0",
"ΔU = Q"
],
"a": 0,
"w": [
"Why it's correct: Adiabatic means Q = 0, so ΔU = −W: expansion (W > 0) lowers U and compression raises U. Correction: Yusuf's lecture wrote 'ΔU = W' for adiabatic, which drops the sign. Rayan's later lecture had it right: 'ΔU equals negative work'.",
"This appeared in a lecture but drops the minus sign; with ΔU = Q − W and Q = 0, ΔU = −W.",
"That is the isothermal case (U depends only on T for an ideal gas).",
"That is the isochoric (constant-volume) case, where W = 0."
],
"h": [
"Set Q = 0 in ΔU = Q − W.",
"Watch the sign."
]
},
{
"t": "Thermodynamic processes",
"s": "Kaplan + Anki deck + Review sheet",
"q": "Which process is correctly paired with its defining condition and first-law result?",
"c": [
"Adiabatic: ΔT = 0, so ΔU = 0",
"Isochoric: ΔV = 0, so Q = W",
"Isothermal: ΔU = 0, so Q = W",
"Isobaric: ΔP = 0, so W = 0"
],
"a": 2,
"w": [
"Adiabatic means Q = 0; the temperature usually changes.",
"With ΔV = 0, W = 0, so ΔU = Q, not Q = W.",
"Why it's correct: Ideal gas U depends only on T, so isothermal → ΔU = 0 → Q = W (heat in = work out). Isochoric: W = 0 → ΔU = Q. Adiabatic: Q = 0 → ΔU = −W. Isobaric: W = PΔV and all three terms are generally nonzero.",
"Isobaric processes do work W = PΔV whenever the volume changes."
],
"h": [
"Iso-thermal = same T.",
"Ideal gas: U = f(T)."
]
},
{
"t": "Thermodynamic processes",
"s": "Kaplan + Anki deck",
"q": "Passage: during step A→B (constant volume heating), how much work does the gas do?",
"c": [
"2,000 J",
"0 J",
"3,000 J",
"1,000 J"
],
"a": 1,
"w": [
"This computes ΔP × V (200 kPa × 0.010 m³); work requires a volume change.",
"Why it's correct: Isochoric → ΔV = 0 → W = PΔV = 0. All the added heat goes into internal energy (ΔU = Q). On the P–V diagram, A→B is a vertical line with zero area beneath it.",
"This uses P_B × V; with no ΔV there is no work.",
"This uses P_A × V; again, no ΔV means no work."
],
"h": [
"Is the volume changing?",
"W = area under P–V."
],
"p": "P1"
},
{
"t": "Thermodynamic processes",
"s": "Kaplan + Anki deck",
"q": "Passage: during step C→A (isobaric compression at 100 kPa from 0.030 to 0.010 m³), what is the work done BY the gas?",
"c": [
"−2,000 J",
"0 J",
"−3,000 J",
"+2,000 J"
],
"a": 0,
"w": [
"Why it's correct: W = PΔV = (1.0 × 10⁵ Pa)(0.010 − 0.030 m³) = −2,000 J. Negative because the surroundings compress the gas (work is done ON it, +2,000 J). In the physics convention, the sign follows ΔV.",
"The pressure is constant, but the volume changes, so W ≠ 0.",
"This uses ΔV = 0.030 m³ instead of −0.020 m³.",
"That is the work done ON the gas; the gas itself does negative work during compression."
],
"h": [
"ΔV = V_final − V_initial.",
"W_by = PΔV."
],
"p": "P1"
},
{
"t": "Thermodynamic processes",
"s": "Kaplan + Anki deck",
"q": "Passage: for the complete cycle A→B→C→A, what are ΔU and the net work?",
"c": [
"ΔU > 0; net work is zero",
"ΔU = 0; net work by the gas is zero",
"ΔU = 0; net work by the gas is positive",
"ΔU = 0; net work by the gas is negative"
],
"a": 2,
"w": [
"U is a state function: same start and end → ΔU = 0. The work is the enclosed area, which is nonzero.",
"The cycle encloses area on the P–V diagram, so W ≠ 0.",
"Why it's correct: Internal energy is a state function, so returning to A gives ΔU_cycle = 0. Net work = enclosed area. The path runs A (low P) → B (high P, same V) → C (expands at high T) → back along the low-pressure line, which is clockwise on a P–V diagram, so W_net > 0 and Q_net = W_net > 0 (heat-engine behavior).",
"A clockwise cycle (expansion at the higher pressure) gives positive net work."
],
"h": [
"State function over a cycle?",
"Clockwise loop → W > 0."
],
"p": "P1"
},
{
"t": "State functions",
"s": "Review sheet + Yusuf/Rayan lectures + Science Simplified (Yusuf: high yield)",
"q": "Which quantity is a process (path) function rather than a state function?",
"c": [
"Internal energy",
"Entropy",
"Enthalpy",
"Work"
],
"a": 3,
"w": [
"U is a state function; ΔU is the same for any path between two states.",
"S is a state function.",
"H is a state function (used heavily in chemistry).",
"Why it's correct: Heat and work depend on the path between states. State functions depend only on the current state: P, V, T, ρ, U, H, S, G. Yusuf called state vs path functions 'quick, easy, high-yield'."
],
"h": [
"Does it depend on HOW you got there?",
"Q and W are path-dependent."
]
},
{
"t": "Second law & entropy",
"s": "Kaplan + Anki deck + Review sheet",
"q": "Which statement is consistent with the second law of thermodynamics?",
"c": [
"The entropy of an isolated system can spontaneously decrease",
"Heat flows spontaneously from hot to cold",
"A heat engine can convert heat entirely into work",
"Heat flows spontaneously from cold to hot"
],
"a": 1,
"w": [
"For isolated systems ΔS ≥ 0.",
"Why it's correct: Energy spontaneously spreads out: ΔS_universe ≥ 0 for any process (= 0 only for idealized reversible ones). Heat never flows spontaneously from cold to hot; refrigerators require work. Entropy is a measure of energy dispersal.",
"Some heat must always be rejected to a cold reservoir (efficiency < 100%).",
"That requires work input (e.g., a refrigerator)."
],
"h": [
"Energy spreads out.",
"ΔS_univ ≥ 0."
]
},
{
"t": "Entropy",
"s": "Yusuf/Rayan lectures + Science Simplified (Rayan Ch 3)",
"q": "When 1,000 J of heat is reversibly transferred into a large reservoir held at 250 K, what is the reservoir's entropy change?",
"c": [
"+250,000 J/K",
"+0.25 J/K",
"+4 J/K",
"−4 J/K"
],
"a": 2,
"w": [
"This multiplies Q by T; entropy is Q divided by T.",
"This inverts the ratio (T/Q).",
"Why it's correct: ΔS = Q_rev/T = 1,000/250 = +4 J/K. Use absolute temperature T in kelvin, not ΔT (Rayan emphasized 'T, not ΔT'). The same heat added at a lower temperature produces a larger entropy increase.",
"Heat entering a system increases its entropy."
],
"h": [
"ΔS = Q/T.",
"T in kelvin."
]
},
{
"t": "Systems",
"s": "Review sheet",
"q": "A sealed, rigid, insulated thermos is best classified as which type of system?",
"c": [
"Isolated: exchanges neither matter nor energy",
"Closed: exchanges matter but not energy",
"Open: exchanges both matter and energy",
"Closed: exchanges energy but not matter"
],
"a": 0,
"w": [
"Why it's correct: Isolated systems exchange neither matter nor energy (an ideal thermos, or the universe). Closed systems exchange energy but not matter (a sealed flask). Open systems exchange both (an open beaker, the human body).",
"That reverses the definition: closed systems exchange ENERGY but not matter.",
"Sealing it prevents matter exchange.",
"That describes a closed system, but insulation also blocks heat, so it's isolated."
],
"h": [
"Sealed → no matter exchange.",
"Insulated + rigid → no energy exchange."
]
},
{
"t": "Third law",
"s": "Yusuf/Rayan lectures + Science Simplified (Rayan Ch 3)",
"q": "According to the third law of thermodynamics, the entropy of a perfect crystal at absolute zero is:",
"c": [
"At its maximum value",
"Negative",
"Equal to its value at room temperature",
"Zero"
],
"a": 3,
"w": [
"Entropy is at its MINIMUM at 0 K.",
"Entropy can't be negative (S = k ln W with W ≥ 1).",
"Entropy increases with temperature.",
"Why it's correct: S = 0 for a perfect crystal at 0 K: there is only one possible microstate (W = 1, S = k ln 1 = 0). Absolute zero is approached but never reached. Rayan rated the third law low-yield, but it's a quick point if it appears."
],
"h": [
"How many arrangements are possible?",
"S = k ln W."
]
},
{
"t": "Heat engines",
"s": "Kaplan + Anki deck",
"q": "A heat engine absorbs 1,000 J from a hot reservoir and exhausts 600 J to a cold reservoir each cycle. What is its efficiency?",
"c": [
"67%",
"40%",
"160%",
"60%"
],
"a": 1,
"w": [
"This computes 400/600 (W/Q_C); divide by the heat INPUT instead.",
"Why it's correct: W_net = Q_H − Q_C = 400 J; efficiency = W/Q_H = 400/1,000 = 40%. By the second law, Q_C can never be zero, so no engine is 100% efficient.",
"Efficiency can't exceed 100%; this adds the heats.",
"That is Q_C/Q_H, the fraction WASTED."
],
"h": [
"W = Q_H − Q_C.",
"e = W/Q_H."
]
},
{
"t": "Heat transfer",
"s": "Kaplan + Anki deck",
"q": "On a cold day, a metal bench feels colder than a wooden bench even though both are at the same temperature. Why?",
"c": [
"Metal is at a lower temperature than the wood",
"Metal has a higher specific heat than wood",
"Metal conducts heat away from your skin faster",
"Wood radiates heat toward your skin"
],
"a": 2,
"w": [
"Both have equilibrated with the surrounding air (zeroth law).",
"Metals generally have LOWER specific heat; conductivity is the key.",
"Why it's correct: Both are at air temperature, but metal has much higher thermal conductivity, so it draws heat from your skin faster and your skin cools more. Your touch senses heat flow rate, not temperature directly.",
"Both radiate similarly at the same T; that's not the main difference."
],
"h": [
"Same temperature, different feel.",
"Rate of heat flow."
]
},
{
"t": "Heat of fusion",
"s": "Kaplan + Anki deck + Review sheet",
"q": "How much heat is needed to melt 50 g of ice at 0 °C? (L_fusion = 334 J/g)",
"c": [
"≈334 J",
"≈6.7 J",
"0 J, because the temperature doesn't change",
"≈16.7 kJ"
],
"a": 3,
"w": [
"This ignores the mass.",
"This divides 334 by 50.",
"A phase change still requires latent heat even at constant T.",
"Why it's correct: q = mL = 50 × 334 = 16,700 J. The temperature stays at 0 °C during melting; the energy goes into breaking intermolecular attractions."
],
"h": [
"q = mL.",
"50 × 334."
]
},
{
"t": "Calorimetry",
"s": "Kaplan + Anki deck",
"q": "100 g of water at 80 °C is mixed with 100 g of water at 20 °C in an insulated cup. What is the final temperature?",
"c": [
"50 °C",
"60 °C",
"100 °C",
"40 °C"
],
"a": 0,
"w": [
"Why it's correct: Heat lost = heat gained: mcΔT_hot = mcΔT_cold. With equal masses and the same c, the final T is the average: (80 + 20)/2 = 50 °C. With unequal masses, use a weighted average.",
"This weights the hot water more heavily, but the masses are equal.",
"Temperatures don't add.",
"This weights the cold water more heavily."
],
"h": [
"Heat lost = heat gained.",
"Equal masses → average."
]
},
{
"t": "Second law",
"s": "Kaplan + Anki deck",
"q": "Which process involves an INCREASE in the system's entropy?",
"c": [
"Ice melting into liquid water",
"Gas molecules combining into fewer molecules",
"Liquid water freezing",
"Water vapor condensing"
],
"a": 0,
"w": [
"Why it's correct: Solid → liquid → gas increases disorder and energy dispersal (ΔS > 0). Dissolving solids, increasing the moles of gas and raising the temperature also increase S. Freezing and condensing decrease the system's S.",
"Fewer gas moles → lower entropy.",
"Liquid → solid lowers the entropy.",
"Gas → liquid lowers the entropy."
],
"h": [
"More disorder?",
"Phase order: s < l < g."
]
},
{
"t": "Heat capacity",
"s": "Khan Academy gap check",
"q": "Why is a gas's molar heat capacity at constant pressure (Cp) larger than at constant volume (Cv)?",
"c": [
"Constant-volume heating does work on the container",
"Cp and Cv are actually equal for ideal gases",
"Gas molecules move faster at constant pressure",
"At constant P, some heat goes into expansion work"
],
"a": 3,
"w": [
"W = 0 when the volume is constant.",
"They differ by R.",
"The same ΔT means the same KE change in both cases.",
"Why it's correct: At constant volume, W = 0 and all heat raises internal energy (temperature). At constant pressure, the gas expands and does work (PΔV), so more heat is needed for the same ΔT. For an ideal gas, Cp − Cv = R; monatomic gas: Cv = 3/2 R, Cp = 5/2 R."
],
"h": [
"Where does the extra heat go?",
"Cp − Cv = R."
]
}
]
};
