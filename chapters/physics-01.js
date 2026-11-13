window.CHAPTER_DATA=window.CHAPTER_DATA||{};
window.CHAPTER_DATA["physics-01"]={
"P": {
"P1": "A physical therapist studies a patient's gait by having her toss a 0.50 kg medicine ball from shoulder height (1.5 m above the floor). In Trial 1 the ball leaves her hands horizontally at 4.0 m/s. In Trial 2 she launches it at 30° above the horizontal at 10 m/s. In Trial 3 she drops the ball from rest. Air resistance is negligible, and g = 10 m/s². (sin 30° = 0.5, cos 30° ≈ 0.87.)",
"P2": "An orthopedics lab models the forearm as a lever. The elbow is the pivot. The biceps tendon inserts 4 cm from the elbow and pulls straight up. The forearm and hand weigh 20 N, acting at the forearm's center of mass 15 cm from the elbow. A 50 N weight is held in the hand 35 cm from the elbow. The forearm is held horizontal and motionless."
},
"Q": [
{
"t": "Units",
"s": "Science Simplified + Yusuf/Rayan lectures + Kaplan + Anki deck",
"q": "Which combination of SI base units is equivalent to the joule?",
"c": [
"kg·m²/s²",
"kg·m²/s",
"kg·m/s",
"kg·m/s²"
],
"a": 0,
"w": [
"Why it's correct: Work = force × distance, so J = N·m = (kg·m/s²)(m) = kg·m²/s². The Yusuf lecture's tip: when you forget an equation, rebuild it from units. Check: ½mv² gives kg·(m/s)² = kg·m²/s² ✓.",
"That is the unit of Planck's constant (J·s) and of angular momentum; the seconds are only to the first power.",
"That is momentum (p = mv). Energy needs velocity squared: ½mv².",
"That is the newton (force), not the joule. You still need to multiply by one more meter (W = Fd)."
],
"h": [
"Start from W = Fd.",
"N = kg·m/s²."
]
},
{
"t": "Units",
"s": "Science Simplified + Yusuf/Rayan lectures",
"q": "A student reports a quantity in units of kg/(m·s²). Which physical quantity could it be?",
"c": [
"Force",
"Power",
"Impulse",
"Pressure"
],
"a": 3,
"w": [
"Force = kg·m/s². Dividing force by area (m²) gives kg/(m·s²), which is pressure, not force.",
"Power = J/s = kg·m²/s³. That has m² on top, not m on the bottom.",
"Impulse = F·t = kg·m/s (same as momentum), with no length in the denominator.",
"Why it's correct: Pressure = F/A = (kg·m/s²)/m² = kg/(m·s²), the pascal. The Rayan lecture derived Pa this way. 1 atm ≈ 1.013 × 10⁵ Pa (the lecture was unsure whether it was 10⁵ or 10⁶; it is 10⁵). Pressure is also an energy density: J/m³ = kg/(m·s²)."
],
"h": [
"Divide newtons by square meters.",
"Which quantity is force per area?"
]
},
{
"t": "Units",
"s": "Science Simplified + Yusuf/Rayan lectures (Rayan Ch 1)",
"q": "The universal gravitational constant G has a value of 6.67 × 10⁻¹¹. Which units does it carry?",
"c": [
"N·kg²/m²",
"m³/kg²",
"N·m²/kg²",
"N/kg"
],
"a": 2,
"w": [
"This is inverted. Solve G = Fr²/(m₁m₂): the r² goes on top and the masses on the bottom.",
"This version appeared in a lecture, but it is missing s². Since N = kg·m/s², N·m²/kg² = m³/(kg·s²).",
"Why it's correct: From F = Gm₁m₂/r², G = Fr²/(m₁m₂), so the units are N·m²/kg², which equals m³/(kg·s²). Correction: in the Rayan lecture, G was written as m³/kg²; that drops the s² in the denominator. A constant is what turns a proportionality (F ∝ m₁m₂/r²) into an equation, as Yusuf put it.",
"N/kg is the unit of little g (gravitational field strength, 9.8 N/kg = 9.8 m/s²), not of big G."
],
"h": [
"Rearrange F = Gm₁m₂/r² for G.",
"Keep newtons as N."
]
},
{
"t": "Unit conversion",
"s": "Science Simplified + Yusuf/Rayan lectures",
"q": "A cell culture plate has an area of 80,000 cm². What is this area in m²?",
"c": [
"0.08 m²",
"8 m²",
"800 m²",
"80 m²"
],
"a": 1,
"w": [
"This over-divides (by 10⁶, the cubic factor). For area, use 10⁴.",
"Why it's correct: 1 m = 100 cm, so 1 m² = (100 cm)² = 10⁴ cm². 80,000 cm² ÷ 10⁴ = 8 m². Square the WHOLE conversion factor (Science Simplified's dimensional-analysis video). Rayan's lecture first said 1 m³ = 100 cm³ before correcting it: in fact 1 m³ = 10⁶ cm³.",
"This divides by 100 only (a linear conversion). Area needs the factor squared: 100² = 10⁴.",
"This divides by 1,000, which is not a valid cm²→m² factor."
],
"h": [
"(100 cm)² = ?",
"Square the conversion factor."
]
},
{
"t": "Vectors vs scalars",
"s": "Kaplan + Anki deck",
"q": "Which list contains ONLY vector quantities?",
"c": [
"Displacement, acceleration, force",
"Force, energy, charge",
"Velocity, work, pressure",
"Distance, speed, mass"
],
"a": 0,
"w": [
"Why it's correct: Vectors have magnitude AND direction: displacement, velocity, acceleration, force, torque, momentum, E and B fields. Scalars have magnitude only: distance, speed, mass, time, energy, work, power, pressure, temperature, charge.",
"Force is a vector; energy and electric charge are scalars (charge has a sign, not a direction).",
"Velocity is a vector, but work (a dot product) and pressure are scalars.",
"All three are scalars. Distance and speed are the magnitude-only counterparts of displacement and velocity."
],
"h": [
"Does it need a direction to be fully described?",
"Work is F·d, a dot product."
]
},
{
"t": "Vector operations",
"s": "Review sheet + Kaplan + Anki deck",
"q": "What does the dot product of two vectors give, and what does the cross product give?",
"c": [
"Both give a scalar",
"Dot: a vector; cross: a scalar",
"Both give a vector",
"Dot: a scalar; cross: a vector"
],
"a": 3,
"w": [
"The cross product yields a vector perpendicular to both inputs.",
"This is reversed. Work (a dot product) is a scalar; torque (a cross product) has a direction.",
"The dot product collapses two vectors into a single number.",
"Why it's correct: A·B = |A||B|cos θ is a scalar (e.g., work = F·d). A×B = |A||B|sin θ is a new vector perpendicular to both, with direction from the right-hand rule (e.g., torque = r × F, magnetic force = qv × B)."
],
"h": [
"Work is F·d.",
"Torque is r × F."
]
},
{
"t": "Vector components",
"s": "Science Simplified + Yusuf/Rayan lectures (Yusuf Ch 1–2)",
"q": "A force of 20 N acts at 30° above the horizontal. What are its horizontal and vertical components?",
"c": [
"20 N horizontal, 0 N vertical",
"≈17 N horizontal, 10 N vertical",
"15 N horizontal, 5 N vertical",
"10 N horizontal, ≈17 N vertical"
],
"a": 1,
"w": [
"That would be a force at 0°. At 30° part of the force points upward.",
"Why it's correct: Fx = F cos θ = 20(0.87) ≈ 17 N; Fy = F sin θ = 20(0.5) = 10 N. Check: √(17² + 10²) ≈ 20 ✓. Cosine goes with the side ADJACENT to the angle. Rayan rounded √3/2 to 0.9; 0.87 is closer, and on close answer choices that matters.",
"These do not satisfy Fx² + Fy² = F²: 15² + 5² = 250, but 20² = 400.",
"Sine and cosine are swapped. The horizontal side is adjacent to a 30° angle measured from the horizontal → cosine."
],
"h": [
"cos 30° ≈ 0.87, sin 30° = 0.5",
"Adjacent to the angle → cosine."
]
},
{
"t": "Vector addition",
"s": "Kaplan + Anki deck",
"q": "A rat runs 3 m east and then 4 m north. What are its distance traveled and displacement magnitude?",
"c": [
"7 m distance, 7 m displacement",
"5 m distance, 7 m displacement",
"7 m distance, 5 m displacement",
"5 m distance, 5 m displacement"
],
"a": 2,
"w": [
"Displacement equals distance only for straight-line motion in one direction.",
"This is reversed. Displacement can never exceed distance.",
"Why it's correct: Distance is path-DEPENDENT (add the path lengths: 3 + 4 = 7 m). Displacement is path-INDEPENDENT: it runs straight from start to finish. Tip-to-tail with Pythagoras: √(3² + 4²) = 5 m (a 3-4-5 triangle).",
"The distance is the full path length, 3 + 4 = 7 m."
],
"h": [
"Displacement = straight line start→end.",
"3-4-5 triangle."
]
},
{
"t": "Velocity & acceleration",
"s": "Science Simplified + Yusuf/Rayan lectures",
"q": "A car moving in the +x direction has a velocity of +10 m/s and an acceleration of −3 m/s². What is happening to the car?",
"c": [
"It is slowing down",
"It is speeding up in the −x direction",
"It is speeding up in the +x direction",
"It is moving at constant velocity"
],
"a": 0,
"w": [
"Why it's correct: When velocity and acceleration point in OPPOSITE directions the object slows down; when they point the SAME way it speeds up. A negative acceleration alone does not mean slowing (a car moving in −x with a = −3 m/s² speeds up). Rayan joked about 'slowing up or speeding down', but this sign comparison is a real MCAT trap.",
"It is still moving in +x (v = +10 m/s). The opposite acceleration first reduces its speed.",
"To speed up in +x, the acceleration would also have to be positive.",
"Any nonzero acceleration changes velocity."
],
"h": [
"Compare the signs of v and a.",
"Opposite signs → ?"
]
},
{
"t": "Motion graphs",
"s": "Science Simplified + Yusuf/Rayan lectures",
"q": "On a velocity-versus-time graph, what do the slope and the area under the curve represent?",
"c": [
"Slope = jerk; area = speed",
"Slope = velocity; area = acceleration",
"Slope = displacement; area = acceleration",
"Slope = acceleration; area = displacement"
],
"a": 3,
"w": [
"Jerk is the slope of an acceleration–time graph. The area under v–t gives displacement, not speed.",
"Slope = velocity applies to a POSITION–time graph, not a velocity–time graph.",
"These are swapped. Slope is a rate (Δv/Δt) and area is an accumulation (v × t).",
"Why it's correct: a = Δv/Δt (the slope of v–t), and displacement = ∫v dt (the area under v–t, signed: area below the axis is negative displacement). For position–time graphs, slope = velocity. For acceleration–time graphs, area = Δv."
],
"h": [
"Units: slope of v–t = (m/s)/s.",
"Area units: (m/s)·s."
]
},
{
"t": "Motion graphs",
"s": "Science Simplified + Yusuf/Rayan lectures",
"q": "On a velocity–time graph, an object goes from 0 to +4 m/s in 4 s, holds +4 m/s for 2 s, then decelerates uniformly to 0 over 2 s. What is its total displacement?",
"c": [
"16 m",
"20 m",
"4 m",
"32 m"
],
"a": 1,
"w": [
"This misses the final deceleration triangle (½ × 2 s × 4 m/s = 4 m).",
"Why it's correct: Add the areas: triangle ½(4)(4) = 8 m, plus rectangle 4 × 2 = 8 m, plus triangle ½(2)(4) = 4 m, for a total of 20 m. All of the area is above the axis, so every piece counts as positive (Science Simplified's 'area under the velocity graph' method).",
"This is the final speed in m/s, not the area under the curve.",
"This treats the whole 8 s as if it were at 4 m/s; the triangles are only half-rectangles."
],
"h": [
"Break the graph into triangles and rectangles.",
"Triangle area = ½ × base × height."
]
},
{
"t": "Kinematics equations",
"s": "Science Simplified + Yusuf/Rayan lectures + Kaplan + Anki deck",
"q": "A car starts from rest and accelerates uniformly at 2 m/s² for 6 s. How far does it travel?",
"c": [
"24 m",
"12 m",
"36 m",
"72 m"
],
"a": 2,
"w": [
"This uses Δx = at·(t/3) or a similar mix-up; check it with v_avg × t = 6 × 6.",
"That is the final velocity in m/s (v = at = 12), not a distance.",
"Why it's correct: Δx = v₀t + ½at² = 0 + ½(2)(6²) = 36 m. Check with average velocity: v_f = 12 m/s, v_avg = 6 m/s, × 6 s = 36 m ✓. Science Simplified emphasized that the full equation includes v₀t; it only drops out here because v₀ = 0.",
"This drops the ½ (computes at² instead of ½at²)."
],
"h": [
"Use Δx = v₀t + ½at².",
"Check with average velocity."
]
},
{
"t": "Kinematics equations",
"s": "Science Simplified + Yusuf/Rayan lectures + Kaplan + Anki deck",
"q": "Which kinematic equation should you use when time is NOT given and NOT asked for?",
"c": [
"Δx = v₀t + ½at²",
"v² = v₀² + 2aΔx",
"Δx = ½(v₀ + v)t",
"v = v₀ + at"
],
"a": 1,
"w": [
"This contains t. Use it when the final velocity is unknown.",
"Why it's correct: This is the only constant-acceleration equation without t. Choose by the missing variable: missing Δx → v = v₀ + at; missing v → Δx = v₀t + ½at²; missing a → Δx = ½(v₀ + v)t; missing t → v² = v₀² + 2aΔx.",
"This contains t and lacks acceleration.",
"This needs t, and it lacks displacement."
],
"h": [
"Pick the equation missing the variable you don't have.",
"Which equation has no t?"
]
},
{
"t": "Free fall",
"s": "Science Simplified + Yusuf/Rayan lectures",
"q": "A ball is dropped from rest. Using g = 10 m/s², how fast is it moving after falling 45 m?",
"c": [
"30 m/s",
"450 m/s",
"15 m/s",
"900 m/s"
],
"a": 0,
"w": [
"Why it's correct: v² = v₀² + 2gh = 0 + 2(10)(45) = 900, so v = 30 m/s. Equivalently: h = ½gt² → t = 3 s → v = gt = 30 m/s. All objects fall with the same g regardless of mass (Science Simplified's gravity video).",
"This forgets to take the square root of 2gh = 900.",
"This uses v = √(gh) and drops the factor of 2.",
"That is v², not v."
],
"h": [
"No time given → v² = v₀² + 2aΔx.",
"√900 = 30."
]
},
{
"t": "Free fall",
"s": "Science Simplified + Yusuf/Rayan lectures + Kaplan + Anki deck",
"q": "A feather and a hammer are dropped together in a vacuum chamber. Which statement is correct?",
"c": [
"Neither falls, because there is no air to push them down",
"The feather lands first because it has less inertia",
"They hit the ground at the same time",
"The hammer lands first because its weight is larger"
],
"a": 2,
"w": [
"Gravity does not need air; air only adds drag.",
"Lower inertia is exactly balanced by a smaller gravitational force.",
"Why it's correct: In the absence of air resistance, every object near Earth accelerates at g ≈ 9.8 m/s² regardless of mass, because F_g = mg and a = F/m = g. Mass cancels. With air, drag matters more for the light feather.",
"Its weight is larger, but so is its inertia; a = mg/m = g for both."
],
"h": [
"a = F/m = mg/m.",
"Vacuum → no drag."
]
},
{
"t": "Projectile motion",
"s": "Kaplan + Anki deck + Review sheet",
"q": "For a projectile with no air resistance, which quantity stays constant during flight?",
"c": [
"The speed",
"The vertical velocity",
"The kinetic energy",
"The horizontal velocity"
],
"a": 3,
"w": [
"Speed = √(v_x² + v_y²) changes because v_y changes; it is smallest at the top.",
"Gravity changes v_y continuously: it decreases going up, is zero at the peak, and grows downward.",
"KE depends on speed, which changes; KE converts to PE on the way up.",
"Why it's correct: Gravity acts only vertically, so a_x = 0 and v_x = v₀cos θ stays constant. The vertical velocity changes by −g each second and is zero at the peak. Speed is minimum (not zero) at the peak, where it equals v_x."
],
"h": [
"Which direction has zero acceleration?",
"a_x = 0."
]
},
{
"t": "Projectile motion",
"s": "Kaplan + Anki deck",
"q": "Passage Trial 1: the ball leaves her hands horizontally at 4.0 m/s from 1.5 m. Approximately how far horizontally does it travel before hitting the floor?",
"c": [
"≈2.2 m",
"≈0.6 m",
"≈1.1 m",
"≈6.0 m"
],
"a": 0,
"w": [
"Why it's correct: Vertical: 1.5 = ½(10)t² → t² = 0.3 → t ≈ 0.55 s. Horizontal: x = v_x t = 4.0 × 0.55 ≈ 2.2 m. The horizontal launch speed does not affect fall time; only height does.",
"That is roughly the fall time in seconds, not the range.",
"This uses half the fall time; the ball is in the air for the whole ≈0.55 s.",
"This multiplies speed by height (4 × 1.5), which is not a valid kinematic step."
],
"h": [
"Find the fall time from the height alone.",
"x = v_x × t."
],
"p": "P1"
},
{
"t": "Projectile motion",
"s": "Kaplan + Anki deck",
"q": "Passage: compare Trial 1 (horizontal launch at 4 m/s) with Trial 3 (dropped from rest at the same height). Which statement about the time to reach the floor is correct?",
"c": [
"Trial 1 is faster because its total speed is larger",
"Both take the same time",
"Trial 3 takes longer because it has no initial speed",
"Trial 1 takes longer because it travels farther"
],
"a": 1,
"w": [
"Only v_y matters for hitting the floor; both start with v_y = 0.",
"Why it's correct: Fall time depends only on the vertical motion: the same initial v_y (= 0), the same height and the same g → the same t. The horizontal velocity is independent (the classic 'bullet fired vs dropped' result).",
"Trial 3's initial VERTICAL velocity (zero) matches Trial 1's.",
"A larger horizontal distance does not change the vertical motion."
],
"h": [
"Treat x and y independently.",
"What is v_y at launch in each trial?"
],
"p": "P1"
},
{
"t": "Projectile motion",
"s": "Kaplan + Anki deck",
"q": "Passage Trial 2 (10 m/s at 30°): what is the ball's speed at the highest point of its path?",
"c": [
"5 m/s",
"10 m/s",
"≈8.7 m/s",
"0 m/s"
],
"a": 2,
"w": [
"That is v₀sin 30°, the INITIAL vertical component, which is zero at the top.",
"That is the launch speed; part of it (the vertical part) is lost by the peak.",
"Why it's correct: At the peak v_y = 0, so speed = v_x = v₀cos θ = 10(0.87) ≈ 8.7 m/s. A common error is to answer 0 m/s; only the vertical component is zero at the top.",
"Only v_y is zero at the peak; the horizontal component continues unchanged."
],
"h": [
"At the peak, v_y = ?",
"v_x = v₀cos θ."
],
"p": "P1"
},
{
"t": "Projectile motion",
"s": "Kaplan + Anki deck",
"q": "Passage Trial 2: how long after launch does the ball reach its maximum height?",
"c": [
"1.0 s",
"0.87 s",
"0.25 s",
"0.5 s"
],
"a": 3,
"w": [
"That is 2 × the time to peak, which applies only if launch and landing heights are equal.",
"This uses cos 30° for the vertical component; vertical goes with sine.",
"This uses an extra factor of ½; at the peak, simply set v_y = 0.",
"Why it's correct: v_y = v₀sin θ − gt = 0 → t = (10)(0.5)/10 = 0.5 s. Total flight time is longer than 2 × 0.5 s here, because the ball lands 1.5 m BELOW the launch height."
],
"h": [
"v_y = 0 at the peak.",
"v₀y = v₀sin 30° = 5 m/s."
],
"p": "P1"
},
{
"t": "Newton's laws",
"s": "Science Simplified + Yusuf/Rayan lectures + Kaplan + Anki deck",
"q": "A 10 kg box is pushed with 15 N to the right while friction exerts 5 N to the left. What is its acceleration?",
"c": [
"0.5 m/s² to the left",
"2 m/s² to the right",
"1.5 m/s² to the right",
"1 m/s² to the right"
],
"a": 3,
"w": [
"This uses only the friction force; the net force points right.",
"This adds the forces (20 N) even though they point in opposite directions.",
"This uses only the 15 N push and ignores friction.",
"Why it's correct: Newton's 2nd law uses the NET force: ΣF = 15 − 5 = 10 N → a = 10/10 = 1 m/s² rightward. Plugging in a single force (15 N) instead of the net force is the common mistake Science Simplified warned about."
],
"h": [
"Sum the forces first.",
"F_net = ma."
]
},
{
"t": "Newton's laws",
"s": "Science Simplified + Yusuf/Rayan lectures (Science Simplified)",
"q": "A horse pulls a cart forward. By Newton's third law, the cart pulls back on the horse with an equal force. Why can the cart still accelerate?",
"c": [
"The paired forces act on different objects",
"Third-law forces only apply when objects are at rest",
"The horse's force is slightly larger than the cart's",
"The forces cancel, so the motion comes from inertia"
],
"a": 0,
"w": [
"Why it's correct: Third-law pairs (F_AB = −F_BA) act on DIFFERENT bodies, so they never cancel each other. The cart's acceleration depends only on forces acting ON the cart (the horse's pull vs friction on the cart). The horse moves forward because the ground pushes it forward harder than the cart pulls back. Science Simplified flagged this as a common mistake.",
"Newton's third law holds at all times, moving or not.",
"Third-law pairs are always exactly equal in magnitude.",
"They cannot cancel; they act on two different objects."
],
"h": [
"Which object does each force act ON?",
"Only forces on the cart affect the cart."
]
},
{
"t": "Newton's laws",
"s": "Kaplan + Anki deck",
"q": "An elevator moves upward at a constant 3 m/s. How does the tension in its cable compare with the elevator's weight?",
"c": [
"Tension is zero, because the elevator coasts",
"Tension equals the weight",
"Tension is less than the weight",
"Tension is greater than the weight"
],
"a": 1,
"w": [
"Without tension, gravity would make it accelerate downward.",
"Why it's correct: Constant velocity → a = 0 → ΣF = 0 (Newton's first law; translational equilibrium). So T = mg. Moving is not the same as accelerating. Tension would exceed mg only while the elevator accelerates upward (or decelerates while moving down).",
"That requires a downward acceleration (e.g., slowing on the way up).",
"That requires an upward ACCELERATION; constant velocity has none."
],
"h": [
"Constant velocity → a = ?",
"ΣF = ma."
]
},
{
"t": "Mass vs weight",
"s": "Kaplan + Anki deck + Science Simplified + Yusuf/Rayan lectures",
"q": "An astronaut has a mass of 70 kg on Earth. On the Moon (g ≈ 1.6 m/s²), what are her mass and weight?",
"c": [
"≈11 kg; 70 N",
"≈11 kg; ≈112 N",
"70 kg; ≈112 N",
"70 kg; 686 N"
],
"a": 2,
"w": [
"This mixes the two concepts: mass is still 70 kg and the weight is mg.",
"Mass is unchanged. Weight drops; mass does not.",
"Why it's correct: Mass (inertia, the quantity of matter) does not change with location. Weight = mg = 70 × 1.6 ≈ 112 N (on Earth ≈ 686 N). Rayan stressed this mass/weight distinction: scales read force but display it as mass.",
"686 N is her weight on EARTH (70 × 9.8)."
],
"h": [
"Mass is an intrinsic property.",
"W = mg."
]
},
{
"t": "Gravity",
"s": "Science Simplified + Yusuf/Rayan lectures + Ace the MCAT",
"q": "If the distance between two satellites doubles and the mass of one of them also doubles, what happens to the gravitational force between them?",
"c": [
"It is halved",
"It is unchanged",
"It decreases to one-fourth",
"It doubles"
],
"a": 0,
"w": [
"Why it's correct: F ∝ m₁m₂/r². Doubling one mass gives ×2; doubling r gives ×1/4. Net: 2 × 1/4 = 1/2. This is the same inverse-square law as Coulomb's law (Ace the MCAT notes the parallel).",
"This treats doubling r as cancelling doubling m, but r is squared.",
"That is only the distance effect; the doubled mass doubles it back to 1/2.",
"This ignores the r² in the denominator."
],
"h": [
"F ∝ m₁m₂/r².",
"Multiply the factors."
]
},
{
"t": "Friction",
"s": "Kaplan + Anki deck + Science Simplified + Yusuf/Rayan lectures (Rayan)",
"q": "A 50 kg crate rests on a floor (μs = 0.4, μk = 0.3, g = 10). A worker pushes horizontally with 150 N. What is the friction force on the crate?",
"c": [
"50 N (net force)",
"150 N (kinetic)",
"150 N (static)",
"200 N (static)"
],
"a": 2,
"w": [
"With no motion, the net force is zero; friction cancels the push.",
"Kinetic friction applies only once the crate slides. It hasn't, since 150 N < 200 N.",
"Why it's correct: The maximum static friction is μsN = 0.4 × 500 = 200 N. Since 150 N < 200 N, the crate does not move, and static friction matches the push exactly: 150 N. Static friction is 'only as large as it needs to be' (0 ≤ fs ≤ μsN), per Rayan's 149 N example.",
"200 N is the MAXIMUM static friction. It is reached only when the push reaches 200 N."
],
"h": [
"Compare the push with μsN.",
"Static friction is self-adjusting."
]
},
{
"t": "Friction",
"s": "Kaplan + Anki deck",
"q": "Why is a box typically easier to keep sliding than to start sliding?",
"c": [
"Kinetic friction pushes in the motion's direction",
"The coefficient μk is usually less than μs",
"Static friction only acts on heavier objects",
"The normal force drops once the box moves"
],
"a": 1,
"w": [
"Kinetic friction always opposes the relative sliding motion.",
"Why it's correct: Generally μk < μs, so kinetic friction (μkN) is smaller than the maximum static friction (μsN). Friction arises from electrostatic interactions between surfaces, and these are weaker once the surfaces are moving relative to each other.",
"Static friction acts on any object at rest under an applied force.",
"N on a level floor stays mg whether moving or not."
],
"h": [
"Compare μs and μk.",
"f = μN."
]
},
{
"t": "Inclined planes",
"s": "Kaplan + Anki deck + Review sheet",
"q": "A block of mass m sits on a frictionless ramp inclined at θ. Which expressions give the force component down the ramp and the normal force?",
"c": [
"mg tan θ down the ramp; N = mg",
"mg cos θ down the ramp; N = mg sin θ",
"mg down the ramp; N = mg",
"mg sin θ down the ramp; N = mg cos θ"
],
"a": 3,
"w": [
"tan θ is not a component of a single vector; use sin and cos.",
"These are swapped. On a flat surface (θ = 0) this would give zero normal force, which is impossible.",
"Gravity must be split into components; only a fraction acts along the ramp.",
"Why it's correct: Review-sheet mnemonic: 'SIN is sliding down the slide.' The parallel component is mg sin θ (it drives sliding); the perpendicular component mg cos θ is balanced by N. Check: at θ = 0, sin = 0 (no sliding) and N = mg ✓. Friction on an incline = μmg cos θ."
],
"h": [
"Test the limit θ = 0.",
"'Sin is sliding.'"
]
},
{
"t": "Inclined planes",
"s": "Kaplan + Anki deck",
"q": "A box slides down a frictionless 30° ramp. What is its acceleration (g = 10 m/s²)?",
"c": [
"8.7 m/s²",
"2.5 m/s²",
"10 m/s²",
"5 m/s²"
],
"a": 3,
"w": [
"This uses g cos θ, the perpendicular component.",
"This uses g sin θ / 2; there is no extra factor of ½.",
"That is free-fall acceleration; the ramp redirects part of gravity.",
"Why it's correct: a = g sin θ = 10 × 0.5 = 5 m/s². Mass cancels (ma = mg sin θ), so any mass gives the same result on a frictionless ramp."
],
"h": [
"a = g sin θ.",
"sin 30° = 0.5."
]
},
{
"t": "Circular motion",
"s": "Kaplan + Anki deck + Science Simplified + Yusuf/Rayan lectures (Rayan)",
"q": "A car rounds a flat curve at constant speed. Which force supplies the centripetal force, and which way does it point?",
"c": [
"Kinetic friction, toward the center",
"Static friction, toward the center",
"The normal force, toward the center",
"Centrifugal force, away from the center"
],
"a": 1,
"w": [
"If the tires were sliding, the car would skid; rolling tires use static friction.",
"Why it's correct: Centripetal force is not a new force; it is the NET inward force, supplied here by static friction from the tires (static because the tire contact patch does not slide). It points radially inward; the velocity is tangential. F_c = mv²/r.",
"On a flat road, N is vertical and balances gravity.",
"'Centrifugal' force is a fictitious effect felt in the rotating frame; the real net force points inward."
],
"h": [
"What keeps tires from skidding outward?",
"Net force points to the center."
]
},
{
"t": "Circular motion",
"s": "Kaplan + Anki deck",
"q": "A child on a merry-go-round moves in a circle at constant speed. If her speed doubles at the same radius, what happens to the required centripetal force?",
"c": [
"It stays the same, because the speed is constant",
"It doubles",
"It quadruples",
"It halves"
],
"a": 2,
"w": [
"Constant speed within each scenario doesn't mean the same force across scenarios; v changed.",
"Force scales with v SQUARED, not v.",
"Why it's correct: F_c = mv²/r ∝ v². Doubling v → 2² = 4× the force. (If instead r doubled at the same v, F_c would halve.)",
"That would be the effect of doubling the radius, not the speed."
],
"h": [
"F_c = mv²/r.",
"Square the factor."
]
},
{
"t": "Torque",
"s": "Kaplan + Anki deck + Review sheet",
"q": "By convention, which rotation direction is assigned positive torque, and what maximizes torque for a given force?",
"c": [
"Counterclockwise; applying the force perpendicular to the lever arm",
"Clockwise; applying the force perpendicular to the lever arm",
"Clockwise; applying the force parallel to the lever arm",
"Counterclockwise; applying the force parallel to the lever arm"
],
"a": 0,
"w": [
"Why it's correct: τ = rF sin θ is maximized at θ = 90° (sin = 1). CCW = positive and CW = negative is only a sign CONVENTION. Correction: Rayan's lecture said torques 'almost always cause a counterclockwise rotation', which is false; real torques can rotate either way.",
"Perpendicular is right, but CW is the negative direction by convention.",
"Both parts are wrong. A force parallel to r (θ = 0) produces zero torque.",
"The sign convention is right, but sin 0° = 0 gives zero torque."
],
"h": [
"τ = rF sin θ.",
"When is sin θ = 1?"
]
},
{
"t": "Torque",
"s": "Ace the MCAT (Torque & Levers)",
"q": "A 30 kg child sits 2 m from the pivot of a seesaw. Where must a 40 kg child sit on the other side to balance it?",
"c": [
"2 m from the pivot",
"1.5 m from the pivot",
"1.0 m from the pivot",
"2.67 m from the pivot"
],
"a": 1,
"w": [
"Equal distances balance only equal masses.",
"Why it's correct: Rotational equilibrium: Στ = 0 → m₁gr₁ = m₂gr₂ → 30(2) = 40(r) → r = 1.5 m. The heavier child sits closer. g cancels, so you can work with masses directly (Ace the MCAT lever practice).",
"This gives 40 × 1 = 40, which doesn't match 30 × 2 = 60.",
"This inverts the ratio; the heavier child must sit CLOSER, not farther."
],
"h": [
"Clockwise torque = counterclockwise torque.",
"m₁r₁ = m₂r₂."
]
},
{
"t": "Torque",
"s": "Kaplan + Anki deck",
"q": "Passage: using the elbow as the pivot, what force must the biceps exert to hold the forearm horizontal?",
"c": [
"≈70 N",
"≈440 N",
"≈510 N",
"≈18 N"
],
"a": 2,
"w": [
"This just adds the loads (20 + 50); torques depend on lever arms.",
"This ignores the forearm's own weight (it uses only 50 × 35 / 4 ≈ 437 N).",
"Why it's correct: Στ = 0 about the elbow: F_b(4) = 20(15) + 50(35) = 300 + 1,750 = 2,050 N·cm → F_b ≈ 512 N. The short biceps lever arm means the muscle force is about 10× the load: a mechanical DISADVANTAGE in force, traded for speed and range of motion at the hand.",
"This inverts the lever arms. The muscle is CLOSER to the pivot, so it needs MORE force."
],
"h": [
"Pick the elbow as the pivot so the joint force has no torque.",
"Sum the clockwise torques."
],
"p": "P2"
},
{
"t": "Equilibrium",
"s": "Kaplan + Anki deck",
"q": "Passage: the forearm is horizontal and motionless. Which statement must be true?",
"c": [
"Both the net force and the net torque on the forearm are zero",
"The biceps force must equal the total weight it supports",
"The net force is zero, but the net torque can be nonzero",
"The net torque is zero, but the net force can be nonzero"
],
"a": 0,
"w": [
"Why it's correct: 'Motionless' means translational equilibrium (ΣF = 0) AND rotational equilibrium (Στ = 0). Because the 512 N biceps force exceeds the 70 N of loads, the elbow joint must push DOWN on the forearm with ≈442 N for ΣF = 0.",
"Unequal lever arms mean the muscle force is much larger; the joint reaction makes up the difference.",
"A nonzero net torque would cause angular acceleration.",
"A nonzero net force would accelerate the forearm."
],
"h": [
"Motionless → no linear or angular acceleration.",
"Two equilibrium conditions."
],
"p": "P2"
},
{
"t": "Equilibrium",
"s": "Kaplan + Anki deck",
"q": "Which situation shows an object in translational equilibrium but NOT rotational equilibrium?",
"c": [
"A ball accelerating in free fall",
"A car moving at constant velocity on a straight road",
"A book resting on a table",
"Two equal, opposite forces at opposite ends of a rod"
],
"a": 3,
"w": [
"ΣF = mg ≠ 0, so it is not in translational equilibrium.",
"Constant velocity and no rotation change: both equilibria hold.",
"ΣF = 0 and Στ = 0: full equilibrium.",
"Why it's correct: Equal and opposite forces → ΣF = 0 (translational equilibrium). But if they act along different lines (a 'couple'), they create a net torque, so the rod spins up. Free body diagrams for rotation must include WHERE each force acts."
],
"h": [
"Equal and opposite forces → ΣF = 0.",
"But do they create a torque?"
]
},
{
"t": "Units",
"s": "Science Simplified + Yusuf/Rayan lectures (Yusuf Ch 1–2)",
"q": "One angstrom (Å), a unit often used for atomic radii and bond lengths, equals:",
"c": [
"10⁻¹⁰ m",
"10⁻⁸ m",
"10⁻¹² m",
"10⁻⁹ m"
],
"a": 0,
"w": [
"Why it's correct: 1 Å = 10⁻¹⁰ m = 0.1 nm. Common prefixes: nano 10⁻⁹, micro 10⁻⁶, milli 10⁻³, centi 10⁻², kilo 10³, mega 10⁶, giga 10⁹. Visible light (400–700 nm) = 4,000–7,000 Å.",
"That is 10 nm, which is 100 Å.",
"That is one picometer, 0.01 Å.",
"That is one nanometer, which is 10 Å."
],
"h": [
"1 nm = 10 Å.",
"Nano = 10⁻⁹."
]
},
{
"t": "Vector subtraction",
"s": "Review sheet + Kaplan + Anki deck",
"q": "To find A − B graphically, what do you do?",
"c": [
"Subtract the magnitudes and keep A's direction",
"Add B to A tip-to-tail without changing it",
"Reverse B, then add it tip-to-tail to A",
"Multiply A by B using the dot product"
],
"a": 2,
"w": [
"Vectors can't be subtracted by magnitude alone; their directions matter.",
"That gives A + B, not A − B.",
"Why it's correct: A − B = A + (−B): flip the direction of B (same magnitude), then add tip-to-tail. Example: Δv = v_f − v_i is found this way, which is why an object moving in a circle at constant speed still has Δv ≠ 0.",
"The dot product gives a scalar, not a vector difference."
],
"h": [
"A − B = A + (−B).",
"Reverse B."
]
},
{
"t": "Average velocity",
"s": "Ace the MCAT (Understanding Velocity)",
"q": "A runner completes one full lap of a 400 m track in 80 s, ending where she started. What are her average speed and average velocity?",
"c": [
"0 m/s; 5 m/s",
"0 m/s; 0 m/s",
"5 m/s; 5 m/s",
"5 m/s; 0 m/s"
],
"a": 3,
"w": [
"These are swapped: speed uses the distance traveled.",
"She covered 400 m, so her average speed isn't zero.",
"Velocity uses displacement, which is zero for a closed loop.",
"Why it's correct: Average speed = distance/time = 400/80 = 5 m/s. Average velocity = displacement/time = 0/80 = 0 m/s, because she ended at her starting point. Ace called this a 'trick question' worth knowing."
],
"h": [
"Speed = distance/time.",
"Velocity = displacement/time."
]
}
]
};
