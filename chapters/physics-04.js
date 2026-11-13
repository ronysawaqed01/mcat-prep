window.CHAPTER_DATA=window.CHAPTER_DATA||{};
window.CHAPTER_DATA["physics-04"]={
"P": {
"P1": "A vascular surgeon evaluates a patient's femoral artery. Upstream of a plaque, the artery's radius is 4 mm and blood flows at 0.3 m/s. At the plaque, the lumen radius narrows to 2 mm. Blood density is about 1,060 kg/m³. Assume steady, laminar, incompressible flow, and treat the artery as horizontal.",
"P2": "An IV bag of saline (density ≈ 1,000 kg/m³) hangs so that its fluid surface is 1.0 m above the patient's arm vein. The venous gauge pressure is about 1.3 kPa (≈10 mmHg). The bag is open to the atmosphere. Use g = 10 m/s²."
},
"Q": [
{
"t": "Density",
"s": "Ace the MCAT + Kaplan + Anki deck",
"q": "A 0.50 kg block has a volume of 2.0 × 10⁻⁴ m³. What is its density, and will it float in water?",
"c": [
"2.5 kg/m³; it floats",
"2,500 kg/m³; it floats",
"250 kg/m³; it floats",
"2,500 kg/m³; it sinks"
],
"a": 3,
"w": [
"This forgets the 10⁻⁴; 2.5 g/cm³ (not kg/m³) is the equivalent value.",
"The density is right, but anything denser than water sinks.",
"This slips a factor of 10 in the exponent; 0.5/0.0002 = 2,500.",
"Why it's correct: ρ = m/V = 0.50/(2.0 × 10⁻⁴) = 2,500 kg/m³ = 2.5 g/cm³. Specific gravity = 2.5 > 1, so it sinks in water (ρ_water = 1,000 kg/m³ = 1 g/cm³). Correction: an Ace video described density as 'stuff in a given AREA'. It is mass per unit VOLUME."
],
"h": [
"ρ = m/V.",
"Compare with 1,000 kg/m³."
]
},
{
"t": "Specific gravity",
"s": "Ace the MCAT + Science Simplified + Rayan (Fluids) (Rayan)",
"q": "Benzene has a specific gravity of 0.877. What is its density?",
"c": [
"877 kg/m³",
"1,140 kg/m³",
"0.877 kg/m³",
"8.77 kg/m³"
],
"a": 0,
"w": [
"Why it's correct: SG = ρ/ρ_water → ρ = 0.877 × 1,000 kg/m³ = 877 kg/m³ = 0.877 g/cm³. SG is dimensionless. Ace's olive oil example: SG ≈ 0.91 → it floats with 91% of its volume submerged.",
"That is 1,000/0.877; you multiply by SG, not divide.",
"This forgets to multiply by water's 1,000 kg/m³.",
"Off by 100×; SG converts directly to g/cm³."
],
"h": [
"SG = ρ/ρ_water.",
"ρ_water = 1,000 kg/m³."
]
},
{
"t": "Pressure",
"s": "Ace the MCAT + Kaplan + Anki deck",
"q": "Why does a needle penetrate skin more easily than a finger pushing with the same force?",
"c": [
"The needle applies a greater force",
"Pressure is greater over the smaller area",
"Pressure is independent of area",
"The needle reduces the skin's density"
],
"a": 1,
"w": [
"The question states the force is the same.",
"Why it's correct: P = F/A: the same force over a tiny area gives an enormous pressure (Ace's needle example). Pressure is a scalar; it acts perpendicular to surfaces. 1 Pa = 1 N/m².",
"P = F/A depends directly on area.",
"Density isn't changed by the needle."
],
"h": [
"P = F/A.",
"Small A → ?"
]
},
{
"t": "Hydrostatic pressure",
"s": "Science Simplified + Rayan (Fluids) + Ace the MCAT",
"q": "A diver descends from 10 m to 20 m below the ocean surface. What happens to the gauge pressure and the absolute pressure?",
"c": [
"Gauge rises by 1 atm; absolute doubles",
"Both double",
"Gauge doubles; absolute rises by about 1 atm",
"Neither changes, because water is incompressible"
],
"a": 2,
"w": [
"These are reversed; gauge ∝ h, so it is gauge that doubles.",
"Absolute pressure includes the constant 1 atm from the air above, so it doesn't double.",
"Why it's correct: Gauge pressure = ρgh, so it doubles (≈1 atm → ≈2 atm). Absolute = P_atm + ρgh goes from ≈2 atm to ≈3 atm, a 50% increase, not a doubling. Rule of thumb: each 10 m of water ≈ +1 atm (review sheet).",
"Incompressibility affects density, not the weight of the water above."
],
"h": [
"P_gauge = ρgh.",
"P_abs = P_atm + ρgh."
]
},
{
"t": "Hydrostatic pressure",
"s": "Ace the MCAT (Absolute Pressure)",
"q": "What is the absolute pressure 15 m below the surface of a freshwater lake? (P_atm ≈ 100 kPa, g = 10)",
"c": [
"≈250 kPa",
"≈115 kPa",
"≈50 kPa",
"≈150 kPa"
],
"a": 0,
"w": [
"Why it's correct: ρgh = 1,000 × 10 × 15 = 150 kPa (gauge). Absolute = 100 + 150 = 250 kPa (Ace's worked problem; ≈249 kPa with g = 9.8 and P_atm = 101.3 kPa).",
"This adds h to P_atm without multiplying by ρg.",
"This subtracts atmospheric pressure instead of adding it.",
"That is gauge pressure only; absolute pressure adds atmospheric pressure."
],
"h": [
"Compute ρgh first.",
"Add P_atm."
]
},
{
"t": "Hydrostatic pressure",
"s": "Science Simplified + Rayan (Fluids) (Science Simplified)",
"q": "At the same depth of 10 m, how does the pressure due to mercury (ρ ≈ 13,600 kg/m³) compare with that due to water?",
"c": [
"About 13.6 times smaller in mercury",
"About 13.6 times greater in mercury",
"It depends on the container's width",
"The same, because depth is the same"
],
"a": 1,
"w": [
"A denser fluid gives a GREATER pressure at the same depth.",
"Why it's correct: P = ρgh: at the same h, P ∝ ρ. Science Simplified warned that the exam may compare two liquids at the same depth, and density decides. This is also why barometers use mercury: 760 mmHg = 1 atm, while a water column would need ~10.3 m.",
"Hydrostatic pressure depends only on ρ, g and h (container shape doesn't matter).",
"Depth alone isn't enough; ρ also multiplies."
],
"h": [
"P = ρgh.",
"Same h, different ρ."
]
},
{
"t": "Hydrostatic pressure",
"s": "Kaplan + Anki deck + Science Simplified + Rayan (Fluids)",
"q": "Three containers of different shapes are filled with water to the same height. How does the pressure at the bottom of each compare?",
"c": [
"Greatest in the widest container",
"It depends on the total volume of water",
"Greatest in the narrowest container",
"It is the same in all three"
],
"a": 3,
"w": [
"More water doesn't mean more pressure at the bottom; only depth matters.",
"Volume affects total weight, not the pressure at a given depth.",
"Shape doesn't affect P = ρgh.",
"Why it's correct: The hydrostatic paradox: P_bottom = P_atm + ρgh depends only on depth, not on container shape or total volume. A narrow tube and a wide tank of the same height have the same bottom pressure (though different total force on bottoms of different area)."
],
"h": [
"P = ρgh.",
"Only h matters."
]
},
{
"t": "Gauge pressure",
"s": "Kaplan + Anki deck",
"q": "Passage: what is the gauge pressure at the vein end of the IV line (ignoring flow resistance)?",
"c": [
"≈100 kPa",
"≈110 kPa",
"≈10 kPa",
"≈1 kPa"
],
"a": 2,
"w": [
"That is roughly atmospheric pressure, not ρgh for 1 m.",
"That is ABSOLUTE pressure (it adds 100 kPa of atmosphere).",
"Why it's correct: P_gauge = ρgh = 1,000 × 10 × 1.0 = 10,000 Pa = 10 kPa (≈75 mmHg). That exceeds the venous gauge pressure of 1.3 kPa, so fluid flows into the vein. Raising the bag increases the driving pressure.",
"This drops a factor of 10 (it forgets g)."
],
"h": [
"ρgh with h = 1 m.",
"Gauge excludes P_atm."
],
"p": "P2"
},
{
"t": "Gauge pressure",
"s": "Kaplan + Anki deck",
"q": "Passage: what is the minimum height of the bag's fluid surface above the vein for saline to just begin entering the vein?",
"c": [
"≈0.13 m",
"Any height above the arm works",
"≈1.3 m",
"≈0.013 m"
],
"a": 0,
"w": [
"Why it's correct: The bag must at least match the venous gauge pressure: ρgh = 1,300 Pa → h = 1,300/(1,000 × 10) = 0.13 m. Below that height, blood would back up into the line.",
"The bag must overcome the vein's 1.3 kPa gauge pressure.",
"This is off by 10 (it forgets g or misplaces a decimal).",
"Too small: 1,000 × 10 × 0.013 = 130 Pa < 1,300 Pa."
],
"h": [
"Set ρgh = P_vein.",
"h = P/(ρg)."
],
"p": "P2"
},
{
"t": "Pascal's principle",
"s": "Kaplan + Anki deck + Ace the MCAT (Hydraulics)",
"q": "In a hydraulic lift, the small piston has area 0.01 m² and the large piston 0.50 m². What force on the small piston lifts a 25,000 N car?",
"c": [
"25,000 N",
"1,250,000 N",
"500 N",
"50 N"
],
"a": 2,
"w": [
"That would need equal piston areas.",
"This multiplies by the area ratio instead of dividing.",
"Why it's correct: Pascal: a pressure change spreads undiminished, so F₁/A₁ = F₂/A₂ → F₁ = 25,000 × (0.01/0.50) = 500 N (MA = 50). Energy is conserved: A₁d₁ = A₂d₂, so the small piston moves 50× farther (Rayan's derivation).",
"This divides by 500 instead of by 50."
],
"h": [
"F₁/A₁ = F₂/A₂.",
"Area ratio = 50."
]
},
{
"t": "Pascal's principle",
"s": "Kaplan + Anki deck",
"q": "In the hydraulic lift above, the small piston is pushed down 1.0 m. How far does the car rise?",
"c": [
"20 cm",
"2 cm",
"1.0 m",
"50 m"
],
"a": 1,
"w": [
"This is off by 10; 0.01/0.50 = 0.02.",
"Why it's correct: Incompressible fluid: the volume displaced is equal, A₁d₁ = A₂d₂ → d₂ = (0.01)(1.0)/0.50 = 0.02 m = 2 cm. Work in = work out (500 N × 1 m = 25,000 N × 0.02 m = 500 J).",
"That would only happen with equal areas.",
"This multiplies by the area ratio; the larger piston moves LESS."
],
"h": [
"A₁d₁ = A₂d₂.",
"Work in = work out."
]
},
{
"t": "Buoyancy",
"s": "Science Simplified + Rayan (Fluids) + Kaplan + Anki deck",
"q": "What determines the buoyant force on a fully submerged object?",
"c": [
"The depth at which the object is submerged",
"The object's own weight",
"The object's density times its volume times g",
"The weight of the fluid it displaces"
],
"a": 3,
"w": [
"Once fully submerged, F_b doesn't change with depth for an incompressible fluid.",
"That is true only for FLOATING objects at equilibrium; a sinking object has weight > F_b.",
"That gives the object's weight, not the buoyant force.",
"Why it's correct: Archimedes: F_b = ρ_fluid × V_displaced × g. Note that it uses the FLUID's density, not the object's. A fully submerged object displaces its whole volume, regardless of depth."
],
"h": [
"F_b = ρ_fluid V g.",
"Whose density?"
]
},
{
"t": "Buoyancy",
"s": "Science Simplified + Rayan (Fluids) (Science Simplified) + Ace the MCAT",
"q": "A block of wood (ρ = 600 kg/m³) floats in water. What fraction of its volume is submerged?",
"c": [
"40%",
"60%",
"100%",
"Not enough information without its mass"
],
"a": 1,
"w": [
"That is the fraction ABOVE water.",
"Why it's correct: For a floating object, F_b = weight → ρ_fluid V_sub g = ρ_obj V g → V_sub/V = ρ_obj/ρ_fluid = 600/1,000 = 0.60 (Science Simplified's 'density ratio formula'). Equivalently, % submerged = specific gravity × 100%.",
"A fully submerged object would need ρ ≥ ρ_water.",
"The mass cancels; only the density ratio matters."
],
"h": [
"V_sub/V = ρ_obj/ρ_fluid.",
"Specific gravity."
]
},
{
"t": "Buoyancy",
"s": "Kaplan + Anki deck",
"q": "An iceberg (ρ ≈ 920 kg/m³) floats in seawater (ρ ≈ 1,025 kg/m³). About what fraction is above the surface?",
"c": [
"≈90%",
"≈1%",
"≈10%",
"≈50%"
],
"a": 2,
"w": [
"That is the SUBMERGED fraction.",
"Too little; 920/1,025 is far from 0.99.",
"Why it's correct: Fraction submerged = 920/1,025 ≈ 0.90, so ≈10% is above water ('tip of the iceberg'). In fresh water (1,000 kg/m³) it would sit lower: 92% submerged, 8% above.",
"Only if the ice were half as dense as seawater."
],
"h": [
"Fraction submerged = ρ_ice/ρ_sea.",
"1 − that = above."
]
},
{
"t": "Buoyancy",
"s": "Kaplan + Anki deck",
"q": "A 3.0 kg metal object (volume 1.0 × 10⁻³ m³) hangs from a scale, fully submerged in water. What does the scale read (g = 10)?",
"c": [
"40 N",
"10 N",
"30 N",
"20 N"
],
"a": 3,
"w": [
"Buoyancy pushes UP, reducing the scale reading.",
"That is the buoyant force itself, not the scale reading.",
"That is the weight in air; submersion adds an upward buoyant force.",
"Why it's correct: Weight = 30 N. Buoyant force = ρ_water V g = 1,000 × 10⁻³ × 10 = 10 N. Apparent weight = 30 − 10 = 20 N. Apparent weight loss = buoyant force (used to measure density: SG = weight/weight loss = 30/10 = 3)."
],
"h": [
"W − F_b.",
"F_b = ρVg."
]
},
{
"t": "Viscosity",
"s": "Kaplan + Anki deck + Review sheet",
"q": "Which statement about viscosity is correct?",
"c": [
"It measures a fluid's internal friction",
"It increases a fluid's flow rate",
"It is a conservative force",
"It is the same as density"
],
"a": 0,
"w": [
"Why it's correct: Viscosity (η, units Pa·s, per Rayan) is resistance to flow due to internal friction between fluid layers. Viscous drag is a non-conservative force. Honey is more viscous than water. An 'ideal fluid' has zero viscosity, which is assumed in Bernoulli's equation.",
"Higher viscosity SLOWS flow (Poiseuille's law).",
"Viscous drag dissipates mechanical energy as heat.",
"Density is mass per volume; mercury is dense but not very viscous."
],
"h": [
"Honey vs water.",
"Internal friction."
]
},
{
"t": "Flow types",
"s": "Kaplan + Anki deck + Science Simplified + Rayan (Fluids) (Rayan)",
"q": "Which describes laminar flow?",
"c": [
"Flow that only occurs in gases",
"Flow at the highest possible speed",
"Chaotic swirling with eddies",
"Smooth, parallel layers with no mixing"
],
"a": 3,
"w": [
"Liquids and gases can both flow laminarly.",
"Laminar flow occurs BELOW a critical velocity.",
"That describes turbulent flow.",
"Why it's correct: Laminar flow is orderly: layers slide past each other in parallel. Turbulent flow is chaotic with eddies; it occurs above a critical speed (high Reynolds number), as in a stenosed artery (it causes bruits/murmurs). Poiseuille's law applies only to laminar flow."
],
"h": [
"'Lamina' = layer.",
"Opposite of turbulent."
]
},
{
"t": "Poiseuille's law",
"s": "Kaplan + Anki deck + Review sheet",
"q": "If an arteriole's radius decreases by half while the pressure gradient, length and viscosity stay constant, what happens to the flow rate?",
"c": [
"It decreases to 1/16",
"It increases 16-fold",
"It decreases to 1/2",
"It decreases to 1/4"
],
"a": 0,
"w": [
"Why it's correct: Poiseuille: Q = πr⁴ΔP/(8ηL), so Q ∝ r⁴ → (1/2)⁴ = 1/16. Resistance ∝ 1/r⁴. This is why small changes in arteriolar radius control blood flow so powerfully. Correction: the review sheet calls the radius relationship 'inverse exponential to the fourth power'. It is a DIRECT fourth-power (power-law) relationship: Q ∝ r⁴, not an exponential.",
"A smaller radius REDUCES flow.",
"Flow depends on r⁴, not r.",
"That would be r², the area dependence."
],
"h": [
"Q ∝ r⁴.",
"(1/2)⁴ = ?"
]
},
{
"t": "Continuity",
"s": "Kaplan + Anki deck + Science Simplified + Rayan (Fluids) + Ace the MCAT",
"q": "Passage: how fast does the blood flow through the narrowed section at the plaque?",
"c": [
"0.075 m/s",
"0.6 m/s",
"1.2 m/s",
"4.8 m/s"
],
"a": 2,
"w": [
"The fluid must SPEED UP in a narrow region, not slow down.",
"This scales with r instead of r².",
"Why it's correct: Continuity (incompressible): A₁v₁ = A₂v₂. A ∝ r², so halving r cuts A to 1/4 → v increases 4× → 0.3 × 4 = 1.2 m/s. Ace's version: doubling the radius → 4× the area → 1/4 the velocity.",
"This uses r⁴ (Poiseuille's dependence); continuity uses area ∝ r²."
],
"h": [
"A₁v₁ = A₂v₂.",
"A = πr²."
],
"p": "P1"
},
{
"t": "Bernoulli",
"s": "Kaplan + Anki deck + Science Simplified + Rayan (Fluids)",
"q": "Passage: compared with the upstream segment, the blood pressure at the plaque is:",
"c": [
"Lower, because the blood's density decreases",
"Lower, because the flow speed is higher",
"Unchanged, because the flow rate is constant",
"Higher, because the fluid is squeezed"
],
"a": 1,
"w": [
"Blood is treated as incompressible; ρ is constant.",
"Why it's correct: Bernoulli (horizontal): P + ½ρv² = constant. A higher v at the narrowing means a lower static pressure (the Venturi effect). This is why a stenosis can collapse slightly during flow and why flutter occurs.",
"Q is constant, but pressure trades off with KE density.",
"Intuitive but wrong: by energy conservation, faster flow means less static pressure."
],
"h": [
"P + ½ρv² = const.",
"v↑ → P?"
],
"p": "P1"
},
{
"t": "Bernoulli",
"s": "Kaplan + Anki deck",
"q": "Passage: estimate the pressure drop between the upstream segment and the plaque.",
"c": [
"≈48 Pa",
"≈1,430 Pa",
"≈760 Pa",
"≈720 Pa"
],
"a": 3,
"w": [
"This uses the velocity difference squared (0.9²); it should be the difference of the squares.",
"This drops the ½.",
"This uses only v₂² (½ρv₂²) and ignores the upstream KE term.",
"Why it's correct: ΔP = ½ρ(v₂² − v₁²) = ½(1,060)(1.2² − 0.3²) = 530 × (1.44 − 0.09) = 530 × 1.35 ≈ 716 Pa ≈ 5.4 mmHg."
],
"h": [
"ΔP = ½ρ(v₂² − v₁²).",
"1.44 − 0.09 = 1.35."
],
"p": "P1"
},
{
"t": "Bernoulli",
"s": "Kaplan + Anki deck",
"q": "Each term of Bernoulli's equation (P, ½ρv², ρgh) has units of pressure. What else do these units represent?",
"c": [
"Force per unit length",
"Momentum per unit time",
"Energy per unit volume",
"Power per unit area"
],
"a": 2,
"w": [
"That would be N/m (like surface tension), not N/m².",
"That is force (N).",
"Why it's correct: Pa = N/m² = (N·m)/m³ = J/m³. Bernoulli is conservation of energy per unit volume for an ideal fluid: static pressure + KE density + gravitational PE density = constant (Rayan's derivation).",
"That is intensity (W/m²)."
],
"h": [
"Multiply Pa by m/m.",
"N·m = J."
]
},
{
"t": "Flow rate",
"s": "Ace the MCAT (Volume Flow Rate)",
"q": "A pipe of diameter 0.10 m carries oil at 3.0 m/s. What is the volume flow rate? (Use π ≈ 3.)",
"c": [
"≈0.023 m³/s",
"≈0.09 m³/s",
"≈0.30 m³/s",
"≈0.0075 m³/s"
],
"a": 0,
"w": [
"Why it's correct: Convert diameter to radius first: r = 0.05 m. A = πr² ≈ 3 × 0.0025 = 0.0075 m². Q = Av = 0.0075 × 3 = 0.0225 m³/s (Ace's oil-pipeline problem). Q has units of m³/s.",
"This uses the diameter as the radius (A = 3 × 0.01 = 0.03).",
"This multiplies the diameter by v (0.1 × 3), not the area.",
"That is the area in m², not the flow rate."
],
"h": [
"r = d/2.",
"Q = Av."
]
},
{
"t": "Blood flow",
"s": "Ace the MCAT + Kaplan + Anki deck",
"q": "Blood moves fastest in the aorta and slowest in the capillaries, even though each capillary is tiny. Why?",
"c": [
"Each individual capillary has a very wide radius",
"Their combined cross-sectional area is far larger",
"Capillaries have a higher blood pressure than arteries",
"Blood viscosity is much lower inside capillaries"
],
"a": 1,
"w": [
"Each is about 5–10 μm; it is their NUMBER that matters.",
"Why it's correct: Continuity applies to the total area: Q = A_total × v. Billions of capillaries in parallel have a combined area ~1,000× that of the aorta, so v is slowest there, which allows time for exchange (Ace: the MCAT likes blood-flow contexts).",
"Pressure is LOWER in capillaries than in arteries.",
"Viscosity changes don't explain the large velocity drop."
],
"h": [
"Q = A_total × v.",
"Many vessels in parallel."
]
},
{
"t": "Surface tension",
"s": "Kaplan + Anki deck",
"q": "In a narrow glass tube, water rises above the surrounding water level. What explains this?",
"c": [
"Cohesion is stronger than adhesion to glass",
"Water is less dense inside narrow tubes",
"Atmospheric pressure is lower inside the tube",
"Adhesion to glass exceeds water's cohesion"
],
"a": 3,
"w": [
"That causes a liquid to be depressed, like mercury.",
"Density doesn't change with tube width.",
"The open tube has the same atmospheric pressure.",
"Why it's correct: Capillary action: when adhesive forces (water–glass) exceed cohesive forces (water–water), the liquid climbs the walls, giving a concave meniscus. Mercury does the opposite: cohesion > adhesion, so it is depressed with a convex meniscus. Cohesion produces surface tension."
],
"h": [
"Adhesion vs cohesion.",
"Concave meniscus."
]
},
{
"t": "Pressure",
"s": "Science Simplified + Rayan (Fluids) (Rayan)",
"q": "During a storm, the air pressure outside a window drops to 0.8 atm while it stays at 1.0 atm inside. The window has an area of 2 m². What is the net force on it? (1 atm ≈ 1.0 × 10⁵ Pa)",
"c": [
"≈4 × 10⁴ N outward",
"≈2 × 10⁵ N outward",
"≈0.4 N outward",
"≈4 × 10⁴ N inward"
],
"a": 0,
"w": [
"Why it's correct: F = ΔP × A = (0.2 atm × 10⁵ Pa/atm) × 2 m² = 4 × 10⁴ N, pushing from high pressure (inside) toward low pressure (outside). Convert atm to Pa before multiplying by area (Rayan's window example).",
"This uses the full 1 atm instead of the 0.2 atm difference.",
"This multiplies 0.2 atm by 2 m² without converting atm to Pa.",
"The net force points from higher to lower pressure, i.e., outward."
],
"h": [
"F = ΔP·A.",
"Force points from high P to low P."
]
},
{
"t": "Venturi",
"s": "Review sheet + Kaplan + Anki deck",
"q": "In a Venturi tube (a horizontal pipe that narrows), vertical side tubes show the fluid column is lower at the narrow section. Why?",
"c": [
"The fluid is less dense at the narrow section",
"Faster flow there means lower static pressure",
"The flow rate drops at the narrow section",
"Gravity is weaker at the narrow section"
],
"a": 1,
"w": [
"Liquids are treated as incompressible.",
"Why it's correct: Continuity: v rises at the narrow section. Bernoulli: P + ½ρv² is constant at the same height, so P falls where v is high, and the column drops. This lets a Venturi meter measure flow speed.",
"Q is constant; v rises because A shrinks.",
"g is the same everywhere along the pipe."
],
"h": [
"A↓ → v↑.",
"v↑ → P↓."
]
},
{
"t": "Fluids vs solids",
"s": "Review sheet + Kaplan + Anki deck",
"q": "Which statement distinguishes fluids from solids?",
"c": [
"Fluids are always less dense than solids",
"Fluids cannot exert any pressure on surfaces",
"Fluids cannot withstand shear forces",
"Only gases count as fluids"
],
"a": 2,
"w": [
"Mercury is denser than many solids.",
"Fluids exert perpendicular pressure on walls.",
"Why it's correct: Fluids (liquids and gases) flow and take the shape of their containers because they can't resist shear (tangential) forces; they exert only perpendicular (normal) forces on walls. Solids resist shear and keep their shape.",
"Liquids are fluids too."
],
"h": [
"Shear = parallel force.",
"Flow."
]
},
{
"t": "Pressure units",
"s": "Ace the MCAT + Review sheet",
"q": "Which list correctly equates standard atmospheric pressure in different units?",
"c": [
"1 atm = 101.3 kPa = 760 mmHg",
"1 atm = 101.3 Pa = 760 mmHg",
"1 atm = 10.13 kPa = 7,600 mmHg",
"1 atm = 1,013 kPa = 76 mmHg"
],
"a": 0,
"w": [
"Why it's correct: 1 atm ≈ 1.013 × 10⁵ Pa = 101.3 kPa = 760 mmHg = 760 torr ≈ 14.7 psi. Ace rounds to about 100 kPa for quick estimates; Rayan's lecture was unsure whether it was 10⁵ or 10⁶ Pa, and it is 10⁵.",
"101.3 Pa is far too small; it's 101.3 kPa.",
"Both are off by a factor of 10 the other way.",
"Both values are off by a factor of 10."
],
"h": [
"≈10⁵ Pa.",
"760 mmHg."
]
},
{
"t": "Fluid dynamics",
"s": "Khan Academy gap check",
"q": "A Pitot tube on an airplane measures airspeed by comparing:",
"c": [
"Buoyant force on the wings",
"Stagnation pressure with static pressure",
"The Doppler shift of engine noise",
"Air temperature at two altitudes"
],
"a": 1,
"w": [
"Buoyancy is negligible for an airplane.",
"Why it's correct: Air brought to rest at the tube's opening has stagnation pressure P + ½ρv². A side port reads static pressure P. By Bernoulli, the difference equals ½ρv², so v = √(2ΔP/ρ). It's an application of Bernoulli's equation, like the Venturi meter.",
"The Pitot tube is a pressure-based device.",
"Temperature doesn't give airspeed directly."
],
"h": [
"½ρv².",
"Bernoulli application."
]
},
{
"t": "Pressure",
"s": "Khan Academy F1–5 review",
"q": "At sea level, a mercury barometer reads about:",
"c": [
"770 mm Hg (1 atm ≈ 103 kPa)",
"10.3 m Hg (1 atm ≈ 101 kPa)",
"76 mm Hg (1 atm ≈ 10 kPa)",
"760 mm Hg (1 atm ≈ 101 kPa)"
],
"a": 3,
"w": [
"103 kPa is a misremembered value; 1 atm = 101.3 kPa.",
"About 10.3 m is the height of a WATER column, not mercury.",
"That is 1/10 of an atmosphere.",
"Why it's correct: 1 atm = 101,325 Pa = 760 mm Hg = 760 torr ≈ 14.7 psi. h = P/(ρg) = 101,325 ÷ (13,600 × 9.8) ≈ 0.76 m. (Khan's barometer video says 1 atm = 103,000 Pa and gets 0.77 m; the standard value is 101.3 kPa.) A water barometer would need ~10.3 m."
],
"h": [
"ρ_Hg = 13.6 g/cm³.",
"h = P/ρg."
]
},
{
"t": "Buoyancy",
"s": "Khan Academy F1–5 review",
"q": "A solid aluminum block (specific gravity 2.7) is placed in water. What happens?",
"c": [
"It floats with 27% submerged",
"It floats with 73% submerged",
"It sinks and is fully submerged",
"It floats with 270% of its volume submerged"
],
"a": 2,
"w": [
"That would need SG 0.27.",
"That would need SG 0.73.",
"Why it's correct: An object floats only if its average density is less than the fluid's. With SG 2.7 > 1, the maximum buoyant force (ρ_water·V·g) is less than its weight, so it sinks; it can't be more than 100% submerged. For a floating object, fraction submerged = SG_object ÷ SG_fluid (e.g., ice 0.92). (Khan's specific-gravity article says SG 2.7 means '270% submerged,' which is meaningless.)",
"Nothing can be more than fully submerged; SG > 1 sinks."
],
"h": [
"Compare to 1.",
"Fraction = SG (if floating)."
]
}
]
};
