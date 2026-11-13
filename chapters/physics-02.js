window.CHAPTER_DATA=window.CHAPTER_DATA||{};
window.CHAPTER_DATA["physics-02"]={
"P": {
"P1": "A 60 kg patient in cardiac rehabilitation climbs a flight of stairs with a vertical rise of 4.0 m in 8.0 s at roughly constant speed. Later she rides a stationary bike that displays 'mechanical power output' of 120 W. A physiologist estimates that the human body converts chemical energy to mechanical work with about 25% efficiency. Use g = 10 m/s².",
"P2": "In a lab, a 2.0 kg cart is held against a horizontal spring (k = 800 N/m) compressed by 0.10 m and released on a frictionless track. The cart then rolls up a frictionless ramp. In a second run, the track has a 1.0 m rough patch (μk = 0.20) before the ramp. Use g = 10 m/s²."
},
"Q": [
{
"t": "Work",
"s": "Science Simplified + Yusuf/Rayan lectures + Kaplan + Anki deck",
"q": "A 10 N force pulls a sled 5 m across the snow at an angle of 60° above the horizontal. How much work does the force do?",
"c": [
"43 J",
"0 J",
"50 J",
"25 J"
],
"a": 3,
"w": [
"This uses sin 60° (≈0.87); the component along the displacement uses cosine.",
"Zero work occurs only when the force is perpendicular to the displacement (θ = 90°).",
"This ignores the angle (it assumes the force is parallel to the motion).",
"Why it's correct: W = Fd cos θ = 10 × 5 × cos 60° = 50 × 0.5 = 25 J. Only the component of force ALONG the displacement does work (the dot product F·d). The vertical component does no work on horizontal motion."
],
"h": [
"W = Fd cos θ.",
"cos 60° = 0.5."
]
},
{
"t": "Work",
"s": "Science Simplified + Yusuf/Rayan lectures",
"q": "A 10 N push moves a box 10 m to the right while friction of 2 N acts to the left. What is the NET work done on the box?",
"c": [
"+80 J",
"+120 J",
"−20 J",
"+100 J"
],
"a": 0,
"w": [
"Why it's correct: W_push = +10 × 10 = +100 J; W_friction = 2 × 10 × cos 180° = −20 J. Net = +80 J. Equivalently, F_net × d = 8 N × 10 m = 80 J (Science Simplified's 'calculating net work'). By the work–energy theorem, KE rises by 80 J.",
"This adds friction's work as if it were positive. A force opposing motion does negative work.",
"That is friction's work alone, not the net.",
"That is only the push's work, without friction's −20 J."
],
"h": [
"Friction does negative work.",
"W_net = F_net·d."
]
},
{
"t": "Work",
"s": "Review sheet + Ace the MCAT",
"q": "Which force does NO work on its object?",
"c": [
"Friction on a sliding hockey puck",
"The magnetic force on a moving charge",
"Gravity on a falling apple",
"A person lifting a bag upward"
],
"a": 1,
"w": [
"Friction opposes motion (θ = 180°), so the work is negative, not zero.",
"Why it's correct: The magnetic force is always perpendicular to velocity (F = qv × B), so W = Fd cos 90° = 0 and it cannot change the particle's speed or KE (Rayan's E&M lecture). Likewise, centripetal force in uniform circular motion and the normal force on a level surface do no work.",
"The force and displacement are both downward (θ = 0), so the work is positive.",
"The force and displacement are both upward, so the work is positive."
],
"h": [
"W = 0 when F ⊥ d.",
"F_B = qvB sin θ is ⊥ v."
]
},
{
"t": "Work–energy theorem",
"s": "Kaplan + Anki deck + Review sheet",
"q": "What does the work–energy theorem state?",
"c": [
"Work done by friction on any object always equals zero",
"Net work equals the change in potential energy",
"Net work on an object equals its change in kinetic energy",
"Work done on a system creates new energy within it"
],
"a": 2,
"w": [
"Friction does negative work and removes mechanical energy.",
"Work done BY a conservative force = −ΔPE; the NET work relates to KE.",
"Why it's correct: W_net = ΔKE = ½mv_f² − ½mv_i². Positive net work speeds an object up; negative net work slows it. Note that it is NET work (from all forces) that equals ΔKE, not the work of any single force.",
"Work transfers energy; it never creates it."
],
"h": [
"Which energy depends on speed?",
"W_net = ΔK."
]
},
{
"t": "Kinetic energy",
"s": "Kaplan + Anki deck",
"q": "A cyclist doubles her speed. By what factor does her kinetic energy change?",
"c": [
"8",
"4",
"√2",
"2"
],
"a": 1,
"w": [
"KE goes as v², not v³.",
"Why it's correct: KE = ½mv² ∝ v², so doubling v multiplies KE by 2² = 4. This is why braking distance roughly quadruples when speed doubles: friction must remove four times the energy.",
"Square roots appear when solving FOR v from KE, not the reverse.",
"This treats KE as linear in v; it depends on v SQUARED."
],
"h": [
"KE = ½mv².",
"Square the factor."
]
},
{
"t": "Potential energy",
"s": "Kaplan + Anki deck",
"q": "A 2 kg book is lifted from the floor to a 1.5 m shelf (g = 10). By how much does its gravitational potential energy increase?",
"c": [
"15 J",
"20 J",
"30 J",
"3 J"
],
"a": 2,
"w": [
"This omits the mass (10 × 1.5).",
"This omits the height (2 × 10).",
"Why it's correct: ΔU = mgΔh = 2 × 10 × 1.5 = 30 J. Only the CHANGE in height matters (the zero of PE is arbitrary). Gravity is conservative: the path taken to the shelf doesn't matter.",
"This omits g (2 × 1.5)."
],
"h": [
"U = mgh.",
"Multiply all three."
]
},
{
"t": "Elastic PE",
"s": "Kaplan + Anki deck + Science Simplified + Yusuf/Rayan lectures (Rayan)",
"q": "Passage: how much elastic potential energy is stored in the compressed spring before release?",
"c": [
"4 J",
"40 J",
"80 J",
"8 J"
],
"a": 0,
"w": [
"Why it's correct: U = ½kx² = ½(800)(0.10)² = ½(800)(0.01) = 4 J. Rayan's analogy: ½kx² mirrors ½mv² (k ↔ m, x ↔ v). At maximum compression v = 0, so all of the energy is elastic PE.",
"This forgets to square x (½ × 800 × 0.1).",
"This uses kx (Hooke's force, 80 N), which is a force, not an energy.",
"This drops the ½ (kx²)."
],
"h": [
"U = ½kx².",
"Square 0.10 m first."
],
"p": "P2"
},
{
"t": "Conservation of energy",
"s": "Kaplan + Anki deck",
"q": "Passage, run 1 (frictionless): what is the cart's speed just after leaving the spring?",
"c": [
"√8 m/s",
"1 m/s",
"4 m/s",
"2 m/s"
],
"a": 3,
"w": [
"This forgets the mass: v² = 2U alone gives 8.",
"This uses v² = 4/4; correctly, v² = 2U/m = 8/2 = 4.",
"This sets ½mv² = 4 J with the ½ or the mass mishandled (v² = 16).",
"Why it's correct: Energy conservation: 4 J = ½(2)v² → v² = 4 → v = 2 m/s. With only conservative forces, mechanical energy (KE + PE) stays constant."
],
"h": [
"½mv² = 4 J.",
"Solve for v."
],
"p": "P2"
},
{
"t": "Conservation of energy",
"s": "Kaplan + Anki deck",
"q": "Passage, run 1: how high up the frictionless ramp does the cart rise before stopping?",
"c": [
"2.0 m",
"0.40 m",
"0.20 m",
"It depends on the ramp angle"
],
"a": 2,
"w": [
"This divides by m only (4/2); you must divide by mg = 20 N.",
"This uses h = v²/g; it should be v²/(2g).",
"Why it's correct: All 4 J becomes gravitational PE: mgh = 4 → h = 4/(2 × 10) = 0.20 m. Shortcut: h = v²/(2g) = 4/20 = 0.20 m, independent of the ramp angle (a path-independent conservative force).",
"For frictionless ramps, the height depends only on energy, not on the slope."
],
"h": [
"KE → mgh.",
"h = v²/2g."
],
"p": "P2"
},
{
"t": "Non-conservative forces",
"s": "Kaplan + Anki deck + Science Simplified + Yusuf/Rayan lectures (Rayan Ch 2)",
"q": "Passage, run 2: how much mechanical energy is lost crossing the 1.0 m rough patch?",
"c": [
"4 J (all of it)",
"0 J",
"0.4 J",
"2 J"
],
"a": 0,
"w": [
"Why it's correct: Friction work = μk·mg·d = 0.20 × 2 × 10 × 1.0 = 4 J. That equals the cart's total 4 J of mechanical energy, so it stops right at the end of the patch and never reaches the ramp. Friction is non-conservative: path-dependent, converting mechanical energy into thermal energy.",
"That would be true only for a frictionless surface; this patch has μk = 0.20.",
"This drops g (0.2 × 2 × 1).",
"This uses μ·m·g·d with μ halved or m halved; recompute 0.2 × 20 N × 1 m."
],
"h": [
"W_f = μk mg d.",
"Compare with 4 J."
],
"p": "P2"
},
{
"t": "Conservative forces",
"s": "Kaplan + Anki deck + Review sheet",
"q": "Which pair contains only conservative forces?",
"c": [
"Friction and gravity",
"Gravity and electrostatic force",
"Viscous drag and electrostatic force",
"Air resistance and spring force"
],
"a": 1,
"w": [
"Friction is non-conservative; its work depends on the path length.",
"Why it's correct: Conservative forces are path-INDEPENDENT; their work around a closed loop is zero, and they store energy as PE (gravity, springs, electrostatics). Non-conservative forces (friction, air resistance, viscous drag) are path-dependent and dissipate mechanical energy as heat.",
"Viscous drag is non-conservative.",
"Air resistance is non-conservative (drag)."
],
"h": [
"Path-independent?",
"Does a closed loop return all the energy?"
]
},
{
"t": "Conservative forces",
"s": "Kaplan + Anki deck",
"q": "A ball is moved from point A to point B along three different paths in a uniform gravitational field. How does the work done by gravity compare?",
"c": [
"It is largest for the longest path",
"It is largest for the shortest path",
"It is zero for all paths",
"It is the same for all three paths"
],
"a": 3,
"w": [
"Path length matters for friction, not for gravity.",
"Gravity's work depends only on Δh.",
"Only if A and B are at the same height.",
"Why it's correct: Gravity is conservative: W_g = −mgΔh depends only on the starting and ending heights. Displacement is path-independent too, while distance is path-dependent."
],
"h": [
"Only Δh matters.",
"Conservative force → state function."
]
},
{
"t": "Power",
"s": "Kaplan + Anki deck + Review sheet",
"q": "Passage: what average mechanical power does the patient generate climbing the stairs?",
"c": [
"300 W",
"75 W",
"2,400 W",
"30 W"
],
"a": 0,
"w": [
"Why it's correct: Work against gravity = mgh = 60 × 10 × 4 = 2,400 J. P = W/t = 2,400/8 = 300 W. Power is the rate of energy transfer (1 W = 1 J/s).",
"That would be the power if the climb took 32 s instead of 8 s.",
"That is the work in joules, not divided by time.",
"This drops a factor of 10 (it uses m × h / t)."
],
"h": [
"W = mgh.",
"P = W/t."
],
"p": "P1"
},
{
"t": "Efficiency",
"s": "Kaplan + Anki deck + Review sheet",
"q": "Passage: at 25% efficiency, about how much chemical energy does the patient's body use to produce the 120 W bike output for one minute?",
"c": [
"7.2 kJ",
"≈1.8 kJ",
"≈480 J",
"≈29 kJ"
],
"a": 3,
"w": [
"That is the useful mechanical output only.",
"This multiplies by 0.25 instead of dividing; input must EXCEED output.",
"This divides 120 W by 0.25 without multiplying by time (it gives watts, not joules).",
"Why it's correct: Mechanical work = 120 W × 60 s = 7,200 J. Efficiency = output/input → input = 7,200/0.25 = 28,800 J ≈ 29 kJ. The other 75% (≈21.6 kJ) is released as heat, which is why exercise warms you."
],
"h": [
"Output = P × t.",
"Input = output / efficiency."
],
"p": "P1"
},
{
"t": "Power",
"s": "Kaplan + Anki deck",
"q": "Which expression correctly gives the power delivered by a constant force F acting on an object moving at velocity v?",
"c": [
"P = Fv²",
"P = Fv cos θ",
"P = ½Fv",
"P = F/v"
],
"a": 1,
"w": [
"Units: N·m²/s² ≠ J/s.",
"Why it's correct: P = W/t = (Fd cos θ)/t = Fv cos θ. Useful for 'constant speed while pushing against drag' questions, e.g., a car's engine power = drag force × speed.",
"There is no ½; you may be thinking of KE = ½mv².",
"Units: N ÷ (m/s) ≠ watts."
],
"h": [
"P = W/t and W = Fd.",
"d/t = v."
]
},
{
"t": "Mechanical advantage",
"s": "Kaplan + Anki deck + Review sheet",
"q": "A ramp 6 m long rises 1.5 m. Ignoring friction, what is its mechanical advantage, and what happens to the work needed to lift a box onto the platform?",
"c": [
"MA = 4; the work quadruples",
"MA = 0.25; the work is unchanged",
"MA = 4; the work is unchanged",
"MA = 4; the work drops to one-fourth"
],
"a": 2,
"w": [
"Ideal machines neither add nor remove work.",
"The ratio is inverted. MA = output force / input force = L/h > 1.",
"Why it's correct: MA of an incline = length/height = 6/1.5 = 4, so you push with 1/4 the force over 4× the distance. Work = force × distance is the same (energy is conserved). Simple machines trade force for distance; they never reduce the work.",
"Simple machines can't reduce work; the force falls but the distance rises."
],
"h": [
"MA = length/height.",
"W = F·d is conserved."
]
},
{
"t": "Pulleys",
"s": "Science Simplified + Yusuf/Rayan lectures (Rayan Ch 2)",
"q": "A 200 N load hangs from a single movable pulley supported by two rope segments. Ignoring friction and the pulley's mass, what force must you apply to lift it at constant speed?",
"c": [
"100 N",
"200 N",
"400 N",
"50 N"
],
"a": 0,
"w": [
"Why it's correct: Two supporting segments share the load: 2T = mg → T = 100 N (MA = 2, Rayan's '2T − mg = ma' setup with a = 0). You must pull 2 m of rope for every 1 m the load rises, so the work is unchanged.",
"That is a fixed pulley (MA = 1), which only redirects the force.",
"A movable pulley reduces the force; it doesn't increase it.",
"That would need four supporting segments (MA = 4)."
],
"h": [
"Count the rope segments holding the load.",
"Constant speed → ΣF = 0."
]
},
{
"t": "Energy types",
"s": "Kaplan + Anki deck",
"q": "Which statement about chemical potential energy is correct?",
"c": [
"It depends on the compression of a spring",
"It is energy stored in the bonds of compounds",
"It is the energy of an object's motion",
"It depends on an object's height in a gravitational field"
],
"a": 1,
"w": [
"That is elastic PE (½kx²).",
"Why it's correct: Chemical PE is stored in bond arrangements and released (as heat or work) when the reaction products are more stable, e.g., ATP hydrolysis or glucose oxidation. Other stored forms: gravitational (position in a field), elastic (deformation, ½kx²) and electrical (kq₁q₂/r).",
"That is kinetic energy (½mv²).",
"That describes gravitational PE (mgh)."
],
"h": [
"Where is the energy in food stored?",
"Bonds."
]
},
{
"t": "Work by gases",
"s": "Review sheet + Science Simplified + Yusuf/Rayan lectures (Rayan Ch 2)",
"q": "A gas expands at a constant pressure of 2 × 10⁵ Pa from 1.0 L to 3.0 L. How much work does the gas do on its surroundings?",
"c": [
"400,000 J",
"−400 J",
"400 J",
"600 J"
],
"a": 2,
"w": [
"This forgets to convert L to m³ (2 × 10⁵ × 2).",
"In physics convention (ΔU = Q − W), work BY an expanding gas is positive. −400 J is the work done ON the gas.",
"Why it's correct: W_by gas = PΔV = (2 × 10⁵ Pa)(2.0 × 10⁻³ m³) = 400 J. Convert liters: 1 L = 10⁻³ m³. On a P–V graph, this is the rectangle under the isobaric line. Correction: the review sheet writes W = −PΔV (the chemistry convention for work done ON the gas) right next to ΔU = Q − W (the physics convention for work done BY the gas). With ΔU = Q − W, use W = +PΔV for expansion.",
"This multiplies by the final volume (3 L) rather than ΔV (2 L)."
],
"h": [
"ΔV = 2 L = 2 × 10⁻³ m³.",
"W = PΔV."
]
},
{
"t": "Work by gases",
"s": "Kaplan + Anki deck + Science Simplified + Yusuf/Rayan lectures",
"q": "On a pressure–volume diagram, how is the work done by a gas during a process represented?",
"c": [
"The final pressure times the final volume",
"The y-intercept of the curve",
"The slope of the curve",
"The area under the curve"
],
"a": 3,
"w": [
"PV relates to nRT, not to work done.",
"Intercepts don't represent work.",
"Slope = ΔP/ΔV, which has no direct meaning as work.",
"Why it's correct: W = ∫P dV, which is the area under the P–V curve. For an isochoric (vertical) process the area is zero, so W = 0. For a closed cycle, net work = area enclosed (clockwise = net work done BY the gas). Rayan noted that a real isotherm is a curve (P ∝ 1/V), not a straight line."
],
"h": [
"W = PΔV for constant P.",
"Think of a rectangle."
]
},
{
"t": "Units",
"s": "Ace the MCAT + Science Simplified + Yusuf/Rayan lectures",
"q": "A kilowatt-hour (kWh), the unit used on electric bills, is a unit of:",
"c": [
"Energy",
"Current",
"Force",
"Power"
],
"a": 0,
"w": [
"Why it's correct: kW is power (J/s) and h is time, so kW × h = energy. 1 kWh = 1,000 W × 3,600 s = 3.6 × 10⁶ J. Ace the MCAT notes that watts often appear as kilowatts and amps as milliamps; watch the prefixes.",
"Current is in amperes (C/s).",
"Force is in newtons; there is no time factor in force units.",
"A kilowatt alone is power; multiplying by hours gives energy."
],
"h": [
"Power × time = ?",
"W × s = J."
]
},
{
"t": "Conservation of energy",
"s": "Science Simplified + Yusuf/Rayan lectures",
"q": "A 10 kg ball is held 10 m above the ground and released (g = 10). Ignoring air resistance, what is its kinetic energy when it is 4 m above the ground?",
"c": [
"400 J",
"600 J",
"240 J",
"1,000 J"
],
"a": 1,
"w": [
"That is the PE remaining at 4 m, not the KE.",
"Why it's correct: Total energy = mgh₀ = 10 × 10 × 10 = 1,000 J. At 4 m, PE = 10 × 10 × 4 = 400 J, so KE = 1,000 − 400 = 600 J (Science Simplified's conservation-of-energy example). KE depends on how far it has FALLEN (6 m), not its current height.",
"This takes 60% of 400 J, which mixes up the PE and KE values; KE = mg × 6 m.",
"That is the total energy, all of which would be KE only at ground level."
],
"h": [
"E_total = mgh₀.",
"KE = E − PE."
]
},
{
"t": "Gravitational PE",
"s": "Kaplan + Anki deck",
"q": "The general expression for the gravitational potential energy between two masses is U = −GMm/r. What does the negative sign mean?",
"c": [
"Work is done by the objects to move apart spontaneously",
"Gravity is a repulsive force at large distances",
"The potential energy is less than zero joules of mass",
"The masses are bound; energy must be added to separate them"
],
"a": 3,
"w": [
"Separating them requires external work; they won't separate on their own.",
"Gravity is always attractive.",
"U is an energy; the sign reflects the zero reference, not a mass.",
"Why it's correct: U is defined as 0 at infinite separation. Bringing masses together releases energy, so U < 0. To escape (reach r = ∞), you must supply +GMm/r. Electrostatic attraction between opposite charges works the same way (U = kq₁q₂/r < 0)."
],
"h": [
"Where is U = 0?",
"Attractive systems have negative U."
]
},
{
"t": "Power",
"s": "Ace the MCAT (Using Equations for Power)",
"q": "Motor A lifts a 100 kg crate 10 m in 20 s. Motor B lifts the same crate 10 m in 40 s. Which statement is correct?",
"c": [
"Both have the same power because the work is the same",
"B does more work because it runs longer",
"Both do the same work; A has twice the power",
"A does twice the work and has the same power"
],
"a": 2,
"w": [
"Power also depends on time: P = W/t.",
"Time doesn't change W = mgh.",
"Why it's correct: Work = mgh = 10,000 J for both. Power = W/t: A = 500 W and B = 250 W. Doing the same work faster means more power.",
"The work depends only on the force and the distance, not on time."
],
"h": [
"W = mgh.",
"P = W/t."
]
},
{
"t": "Work",
"s": "Kaplan + Anki deck",
"q": "A waiter carries a tray horizontally across a room at constant velocity. How much work does his upward supporting force do on the tray?",
"c": [
"Zero",
"Positive, equal to mg times the distance",
"Negative, because gravity opposes him",
"Positive, equal to his kinetic energy"
],
"a": 0,
"w": [
"Why it's correct: The supporting force is vertical and the displacement is horizontal (θ = 90°), so W = Fd cos 90° = 0. Holding something still also does zero mechanical work on it, even though muscles spend metabolic energy.",
"That would require vertical displacement.",
"Gravity is also perpendicular to the horizontal motion, so it does zero work too.",
"At constant velocity ΔKE = 0, and the supporting force does no work."
],
"h": [
"Angle between F and d?",
"cos 90° = 0."
]
},
{
"t": "Mechanical advantage",
"s": "Review sheet",
"q": "A lever has a load arm of 0.2 m and an effort arm of 1.0 m. What is its ideal mechanical advantage?",
"c": [
"1.2",
"5",
"25",
"0.2"
],
"a": 1,
"w": [
"This adds the arms; MA is a ratio.",
"Why it's correct: IMA = effort arm/load arm = 1.0/0.2 = 5: a 100 N effort balances a 500 N load. The effort moves 5× farther than the load, so the work is unchanged.",
"This squares the ratio.",
"This inverts the ratio."
],
"h": [
"Effort arm ÷ load arm.",
"Torque balance."
]
}
]
};
