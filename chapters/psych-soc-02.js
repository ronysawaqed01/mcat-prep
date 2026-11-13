window.CHAPTER_DATA=window.CHAPTER_DATA||{};
window.CHAPTER_DATA["psych-soc-02"]={
"P": {
"P1": "In a signal detection experiment, a radiologist reviews 200 scans; 100 contain a small tumor. She reports a tumor in 90 of the tumor scans and in 30 of the normal scans. After being told that missing a tumor is very costly, she later reports a tumor more often in both kinds of scans.",
"P2": "Participants judge weights. Starting from a 100 g weight, the just-noticeable difference (JND) is 5 g. In a separate test, light of 500 nm and 560 nm is shone on the fovea and on the peripheral retina in a dark room, and participants report what they see.",
"K1": "An audiologist tests a patient's hearing. A tone is played at many intensities; at 20 dB the patient reports hearing it on 50% of trials. In a second task, the patient reports whether a faint tone was present in white noise. Over 100 trials with a tone, she says 'yes' 80 times; over 100 trials with no tone, she says 'yes' 30 times. Later the clinic tells her that missing a tone will lead to an expensive retest, and her 'yes' responses rise on both trial types."
},
"Q": [
{
"t": "Thresholds",
"s": "Khan Academy notes + Anki deck",
"q": "What is the absolute threshold?",
"c": [
"The smallest detectable change between two stimuli",
"The maximum stimulus intensity a person can tolerate",
"A fixed intensity that's identical for all people",
"The minimum intensity detected 50% of the time"
],
"a": 3,
"w": [
"That's the JND. That's the DIFFERENCE threshold (JND): the smallest detectable CHANGE between two stimuli, also defined at 50%.",
"No. No sensory threshold is defined by tolerance; pain thresholds are a separate concept.",
"Varies. Thresholds vary between people and even within one person depending on state (fatigue, motivation).",
"Why it's correct: The minimum stimulus intensity detected 50% of the time; it varies with EXPECTATION, EXPERIENCE, MOTIVATION and ALERTNESS. Stimuli below it are SUBLIMINAL. The DIFFERENCE threshold (JND) is the smallest detectable CHANGE (also 50% of the time).  Stimuli below the absolute threshold are SUBLIMINAL. The threshold shifts with expectation, experience, motivation and alertness."
],
"h": [
"Minimum detectable.",
"50%.",
"Subliminal below."
],
"_fixed": 1
},
{
"t": "Thresholds",
"s": "Passage + Khan Academy notes",
"p": "P2",
"q": "Using Weber's law, what is the JND for a 400 g weight?",
"c": [
"5 g",
"20 g",
"10 g",
"40 g"
],
"a": 1,
"w": [
"The JND scales with intensity. 5 g was the JND for 100 g; it must scale up 4× for a 400 g weight.",
"Why it's correct: 20 g: ΔI/I = k → 5/100 = 0.05, so ΔI = 0.05 × 400 = 20 g (the JND is a constant PROPORTION of the original stimulus).  The key idea: the JND scales with the starting stimulus. A heavier weight needs a bigger change to be noticed.",
"Wrong proportion. 10 g would be a Weber fraction of 0.025, not 0.05.",
"Double. 40 g would be a fraction of 0.10, double the actual constant."
],
"h": [
"ΔI/I = k.",
"k = 0.05.",
"× 400."
],
"_fixed": 1
},
{
"t": "Signal Detection",
"s": "Passage + Khan Academy notes",
"p": "P1",
"q": "What are her hit and false-alarm rates, and how did her strategy change?",
"c": [
"Hits 30%, false alarms 90%; more liberal",
"Hits 90%, false alarms 30%; more conservative",
"Hits 90%, false alarms 0%; more liberal",
"Hits 90%, false alarms 30%; more liberal"
],
"a": 3,
"w": [
"Swapped. These are swapped: 90 yes-responses came on signal trials (hits), 30 on noise trials (false alarms).",
"Liberal. Saying 'yes' MORE often is LIBERAL; conservative means saying 'no' more to avoid false alarms.",
"There were 30 false alarms. She said 'yes' on 30 of the noise trials, so false alarms can't be 0%.",
"Why it's correct: HITS = 90/100 = 90% (said 'yes' when the signal was present); FALSE ALARMS = 30/100 = 30% (said 'yes' when absent). Saying 'yes' more often after hearing that misses are costly is a shift to a more LIBERAL criterion (more hits and more false alarms, fewer misses); her sensitivity (d′) needn't change. Four outcomes: hit, miss, false alarm, correct rejection. A CONSERVATIVE strategy says 'no' unless sure (fewer false alarms, more misses). Hit rate uses signal-present trials; false-alarm rate uses signal-ABSENT trials. Raising the cost of misses pushes the criterion toward 'yes'."
],
"h": [
"Hits/false alarms.",
"Says yes more.",
"Liberal."
],
"_fixed": 1
},
{
"t": "Signal Detection",
"s": "Khan Academy notes correction",
"q": "In signal detection theory, what do d′ and the criterion (c) represent?",
"c": [
"d′ = response bias; c = sensitivity",
"c > 0 means a liberal response bias",
"d′ = sensitivity; c = response bias",
"Both measure only the stimulus intensity"
],
"a": 2,
"w": [
"Reversed. Reversed: d′ measures how separable signal and noise are; c measures willingness to say 'yes'.",
"Conservative. c > 0 is CONSERVATIVE; the notes' '>1/<1' cutoffs are wrong.",
"Why it's correct: d′ = SENSITIVITY (separation between noise and signal distributions; bigger = easier to detect); c = RESPONSE BIAS (criterion). c = 0 is unbiased; c < 0 is LIBERAL; c > 0 is CONSERVATIVE. (The notes give the cutoffs as <1 and >1; the bias sign is relative to 0.) Correction to the notes: the criterion is centered at 0, not 1. c < 0 = liberal (says yes easily), c > 0 = conservative.",
"No. They measure the PERCEIVER (sensitivity and bias), not the stimulus."
],
"h": [
"d′: sensitivity.",
"c: bias.",
"0 = neutral."
],
"_fixed": 1
},
{
"t": "Sensory Adaptation",
"s": "Khan Academy notes",
"q": "Which is an example of sensory adaptation?",
"c": [
"Learning to ride a bike over time",
"Habituating to a repeated lecture topic",
"Remembering a phone number for a minute",
"No longer noticing a constant smell"
],
"a": 3,
"w": [
"Motor learning. That's procedural (motor) learning.",
"That's habituation. Habituation is a LEARNED (cognitive/behavioral) decrease in response; adaptation is at the receptor level.",
"Memory. That's short-term/working memory.",
"Why it's correct: No longer noticing the feel of your clothes or a constant smell after a while (receptors DECREASE their response to an unchanging stimulus); in the dark, pupils dilate and rods regenerate rhodopsin (dark adaptation). Sensory adaptation happens at the receptor level; habituation (Ch 3) is a learned reduction in response. Sensory adaptation happens at the RECEPTOR level: receptors reduce their response to an unchanging stimulus. Dark adaptation (pupils dilate, rods regenerate rhodopsin) is another example."
],
"h": [
"Constant stimulus.",
"Receptors tune down.",
"Clothes, smells."
],
"_fixed": 1
},
{
"t": "Perception",
"s": "Khan Academy notes correction",
"q": "Which statement about bottom-up and top-down processing is correct?",
"c": [
"Bottom-up processing is always correct",
"Top-down processing uses expectations",
"Top-down processing ignores expectations",
"Only infants rely on top-down processing"
],
"a": 1,
"w": [
"The notes say 'always correct'; bottom-up perception can still mislead. Correction: the notes/deck call bottom-up 'always correct'; it's slower but can still err (noise, illusions).",
"Why it's correct: BOTTOM-UP: DATA-DRIVEN, building perception from the raw stimulus up; TOP-DOWN: CONCEPT-DRIVEN, using expectations and prior knowledge (faster but prone to errors and illusions, e.g., seeing faces in clouds). Normal perception uses both.  Bottom-up is data-driven (from the raw stimulus); top-down is concept-driven (prior knowledge), faster but prone to errors like seeing faces in clouds. Normal perception uses both.",
"It relies on them. Expectations are the DEFINING feature of top-down processing.",
"Everyone uses both. Adults rely on top-down processing constantly (reading misspelled words easily)."
],
"h": [
"Data-driven.",
"Expectation-driven.",
"Both together."
],
"_fixed": 1
},
{
"t": "Perception",
"s": "Khan Academy notes + Anki deck",
"q": "Seeing a circle with small gaps as a complete circle illustrates which Gestalt principle?",
"c": [
"Similarity",
"Common fate",
"Proximity",
"Closure"
],
"a": 3,
"w": [
"Group similar items. Similarity groups items that look alike (color, shape).",
"Group moving items. Common fate groups items that move together.",
"Group near items. Proximity groups items that are close together.",
"Why it's correct: CLOSURE (filling in missing information). Others: SIMILARITY (group similar items), PROXIMITY (group near items), CONTINUITY (follow the smoothest path), PRÄGNANZ (simplest form), COMMON FATE (items moving together are grouped).  Other Gestalt laws: similarity, proximity, continuity, Prägnanz (simplest form), common fate. See the Gestalt diagrams on the study sheet."
],
"h": [
"Gaps filled in.",
"Whole object.",
"Closure."
],
"_fixed": 1
},
{
"t": "Perception",
"s": "Khan Academy notes + Anki deck",
"q": "Which depth cue requires TWO eyes?",
"c": [
"Retinal disparity",
"Relative size",
"Interposition",
"Motion parallax"
],
"a": 0,
"w": [
"Why it's correct: RETINAL DISPARITY (each eye gets a slightly different image) and CONVERGENCE (eyes turn inward more for near objects) are BINOCULAR cues. Monocular cues: relative size, interposition (overlap), relative height, shading, linear perspective, MOTION PARALLAX (near objects seem to move faster). CONSTANCY (size, shape, color) keeps perception stable despite changing retinal images. Binocular cues: retinal disparity and convergence. Monocular cues: relative size, interposition, relative height, shading, linear perspective, motion parallax.",
"Monocular. Relative size works with one eye (smaller = farther).",
"Monocular. Interposition (overlap) is monocular.",
"Monocular. Motion parallax is monocular: near objects seem to move faster as you move."
],
"h": [
"Binocular.",
"Disparity.",
"Convergence."
],
"_fixed": 1
},
{
"t": "Vision",
"s": "Khan Academy notes + Anki deck",
"q": "Trace the path of light into the eye.",
"c": [
"Lens → cornea → pupil → retina",
"Cornea → pupil → lens → retina",
"Retina → lens → cornea → pupil",
"Pupil → cornea → lens → retina"
],
"a": 1,
"w": [
"Cornea first. The cornea is the outermost layer; light hits it before the lens.",
"Why it's correct: CORNEA (most refraction) → aqueous humor → PUPIL (size set by the IRIS) → LENS (fine focus; ciliary muscle adjusts shape: accommodation) → vitreous humor → RETINA (photoreceptors → bipolar cells → ganglion cells → OPTIC NERVE). The BLIND SPOT is where the optic nerve leaves (no photoreceptors). Full path: cornea (most refraction) → aqueous humor → pupil (iris sets size) → lens (accommodation via ciliary muscle) → vitreous humor → retina (photoreceptors → bipolar → ganglion → optic nerve).",
"Backward. This is backward; the retina is the final destination.",
"Cornea first. The cornea covers the pupil, so light passes through the cornea first."
],
"h": [
"Cornea first.",
"Lens focuses.",
"Ganglion → optic nerve."
],
"_fixed": 1
},
{
"t": "Vision",
"s": "Passage + Khan Academy notes + Anki deck",
"p": "P2",
"q": "Which statement about rods and cones is correct?",
"c": [
"Cones are concentrated in the fovea",
"Cones are concentrated in the periphery",
"Rods are responsible for color vision",
"The fovea contains mostly rods"
],
"a": 0,
"w": [
"Why it's correct: CONES (concentrated in the FOVEA): color (blue, green, red/short-medium-long), high acuity, need bright light. RODS (periphery, more numerous): very sensitive, dim light and night vision, no color, low acuity. In the dark, peripheral (rod) vision is better for faint light. Phototransduction: light converts 11-cis to all-trans retinal → rhodopsin activates transducin → cGMP phosphodiesterase lowers cGMP → Na⁺ channels close → the rod HYPERPOLARIZES (less glutamate released). Cones: color, high acuity, bright light. Rods: dim light, no color, more numerous, peripheral. That's why faint stars are easier to see off-center.",
"Fovea. The periphery is rod-dominated.",
"Cones do. Rods contain only rhodopsin, so they can't distinguish color.",
"Cones only. The fovea is almost all cones."
],
"h": [
"Cones: color, fovea.",
"Rods: dim, periphery.",
"Hyperpolarize in light."
],
"_fixed": 1
},
{
"t": "Vision",
"s": "Khan Academy notes + Anki deck",
"q": "After the optic chiasm, what does the right optic tract carry?",
"c": [
"Only signals from the right eye",
"The left visual field from both eyes",
"Only the nasal half of the right eye",
"The right visual field from both eyes"
],
"a": 1,
"w": [
"Both eyes. After the chiasm, each tract carries fibers from BOTH eyes.",
"Why it's correct: Information from the LEFT VISUAL FIELD of BOTH eyes: NASAL retinal fibers CROSS at the chiasm, temporal fibers stay ipsilateral. The tract goes to the thalamus (LATERAL GENICULATE nucleus) → primary visual cortex (occipital lobe). A lesion at the chiasm causes bitemporal hemianopia (loss of both outer visual fields). Nasal retinal fibers cross at the chiasm; temporal fibers stay. Each tract → lateral geniculate nucleus (thalamus) → occipital cortex. See the visual pathway diagram.",
"Plus left temporal. It carries the right eye's temporal fibers plus the left eye's nasal fibers.",
"Left field. Each hemisphere processes the OPPOSITE visual field."
],
"h": [
"Nasal fibers cross.",
"Contralateral field.",
"LGN → V1."
],
"_fixed": 1
},
{
"t": "Vision",
"s": "Khan Academy notes + Anki deck",
"q": "What is parallel processing in vision?",
"c": [
"Analyzing several features simultaneously",
"Analyzing one visual feature at a time",
"Both eyes receiving the identical image",
"Rods alone processing all motion"
],
"a": 0,
"w": [
"Why it's correct: The brain analyzes several features SIMULTANEOUSLY (color, form, motion, depth); FEATURE DETECTORS (Hubel and Wiesel) in the visual cortex respond to specific edges, orientations and movement. Magnocellular pathway: motion; parvocellular: color and fine detail.  Feature detectors (Hubel & Wiesel) respond to edges, orientation and movement. Magnocellular pathway: motion; parvocellular: color and fine detail.",
"Simultaneous. That's serial processing.",
"No. The eyes get slightly different images (retinal disparity).",
"No. Motion is processed by the magnocellular pathway, which gets input from many receptors."
],
"h": [
"Simultaneous.",
"Feature detectors.",
"Magno: motion."
],
"_fixed": 1
},
{
"t": "Hearing",
"s": "Khan Academy notes + Anki deck",
"q": "How is pitch coded in the cochlea?",
"c": [
"All frequencies stimulate the whole membrane",
"High frequencies stimulate the apex",
"High frequencies stimulate the base",
"The ossicles detect pitch directly"
],
"a": 2,
"w": [
"Place matters. Different frequencies peak at different places (tonotopy).",
"Base. Reversed: the apex responds to LOW frequencies.",
"Why it's correct: PLACE THEORY: high frequencies stimulate hair cells near the BASE (stiff, narrow) of the basilar membrane; low frequencies near the APEX. FREQUENCY (temporal) theory helps explain low pitches. Path: outer ear → tympanic membrane → ossicles (malleus, incus, stapes) → oval window → cochlea (hair cells in the organ of Corti) → auditory nerve. Hair cells bend → K⁺ channels open → depolarization. Loudness = more hair cells/firing. Place theory: the base is stiff and narrow (high pitch); the apex is floppy and wide (low pitch). Frequency theory explains low pitches. Path: outer ear → tympanic membrane → ossicles → oval window → cochlea (organ of Corti) → auditory nerve.",
"They amplify. The ossicles amplify vibration; hair cells in the cochlea transduce it."
],
"h": [
"Place theory.",
"High = base.",
"Hair cells."
],
"_fixed": 1
},
{
"t": "Other Senses",
"s": "Khan Academy notes + Anki deck",
"q": "Which statement about the vestibular system is correct?",
"c": [
"The cochlea detects head rotation",
"The otolith organs detect sound",
"Semicircular canals detect rotation",
"The vestibular sense has no receptors"
],
"a": 2,
"w": [
"Hearing. The cochlea is for hearing.",
"Balance. Otoliths detect linear acceleration and gravity.",
"Why it's correct: The SEMICIRCULAR CANALS (endolymph moves) detect ROTATIONAL acceleration; the OTOLITH organs (utricle and saccule, with calcium carbonate crystals) detect LINEAR acceleration and head position relative to gravity. After spinning, endolymph keeps moving → dizziness.  Semicircular canals (endolymph) detect rotational acceleration; otolith organs (utricle and saccule, CaCO₃ crystals) detect linear acceleration and head position. After spinning, endolymph keeps moving → dizziness.",
"Hair cells. Hair cells in the canals and otolith organs are its receptors."
],
"h": [
"Canals: rotation.",
"Otoliths: linear.",
"Endolymph."
],
"_fixed": 1
},
{
"t": "Other Senses",
"s": "Khan Academy notes + Anki deck",
"q": "Which pairing of skin receptor and what it detects is correct?",
"c": [
"Pacinian corpuscles: light touch only",
"Merkel discs: vibration and deep pressure",
"Pacinian corpuscles: deep pressure and vibration",
"Ruffini endings: pain and temperature"
],
"a": 2,
"w": [
"Vibration. Light touch is mainly Meissner corpuscles.",
"Pressure. Merkel discs detect sustained light pressure and texture.",
"Why it's correct: MEISSNER corpuscles: light touch, flutter (fast-adapting); MERKEL discs: sustained pressure, fine detail (slow-adapting); RUFFINI endings: skin stretch (slow-adapting); PACINIAN corpuscles: deep pressure, VIBRATION (fast-adapting); free nerve endings: pain (nociception) and temperature. Proprioception (body position) uses muscle spindles and Golgi tendon organs; kinesthesia = sense of movement. Meissner: light touch (fast-adapting); Merkel: sustained pressure, fine detail (slow); Ruffini: stretch (slow); Pacinian: deep pressure, vibration (fast); free nerve endings: pain and temperature.",
"Stretch. Pain and temperature are free nerve endings; Ruffini endings detect stretch."
],
"h": [
"Pacinian: vibration.",
"Merkel: pressure.",
"Free endings: pain."
],
"_fixed": 1
},
{
"t": "Other Senses",
"s": "Khan Academy notes + Anki deck",
"q": "Which statement about pain, smell and taste is correct?",
"c": [
"Smell signals pass through the thalamus first",
"Smell bypasses the thalamus",
"Taste has only three basic qualities",
"Pain signals can't be modulated"
],
"a": 1,
"w": [
"Bypasses it. Olfaction is the exception that skips the thalamus.",
"Why it's correct: GATE CONTROL theory: non-painful input (rubbing) can close a spinal 'gate' and reduce pain. OLFACTION is the only sense that bypasses the thalamus (olfactory bulb → olfactory cortex, amygdala), which helps explain smell's link to emotion and memory; PHEROMONES are chemical signals detected by the vomeronasal system. Taste: sweet, sour, salty, bitter, umami. The somatosensory HOMUNCULUS shows lips and hands with large cortical areas (high receptor density). Olfactory bulb → olfactory cortex and amygdala, which helps explain smell's link to emotion and memory. Pheromones use the vomeronasal system. Gate control theory: rubbing can close a spinal 'gate' to pain. Taste: sweet, sour, salty, bitter, umami.",
"Five. There are five: sweet, sour, salty, bitter, umami.",
"Gate control. Gate control theory and endorphins show pain is modulated."
],
"h": [
"Gate control.",
"Smell bypasses thalamus.",
"Five tastes."
],
"_fixed": 1
},
{
"t": "Vision",
"s": "Anki deck + Khan Academy notes",
"q": "How do the trichromatic and opponent-process theories of color vision fit together?",
"c": [
"Trichromatic at receptors, opponent later",
"Only one of the two can be true",
"Opponent-process explains the cone types",
"Trichromatic theory explains afterimages"
],
"a": 0,
"w": [
"Why it's correct: TRICHROMATIC (Young–Helmholtz): three cone types (short/blue, medium/green, long/red) at the RECEPTOR level. OPPONENT-PROCESS (Hering): later neurons code PAIRS (red–green, blue–yellow, black–white), which explains AFTERIMAGES and why we can't see 'reddish-green'. Red–green color blindness usually reflects a missing/defective cone type (X-linked). Trichromatic (Young–Helmholtz): three cone types. Opponent-process (Hering): later neurons code red–green, blue–yellow, black–white, explaining afterimages and why 'reddish-green' is impossible.",
"Both apply at different stages. Both are true at different stages.",
"Reversed. Cone types come from trichromatic theory.",
"Opponent process does. Afterimages come from opponent-process fatigue."
],
"h": [
"Receptors: 3 cones.",
"Later: opponent pairs.",
"Afterimages."
],
"_fixed": 1
},
{
"t": "Thresholds",
"s": "Anki deck + Khan Academy notes",
"q": "What is sensory transduction?",
"c": [
"Converting stimuli into neural signals",
"Interpreting meaning from sensations",
"Storing sensations as memories",
"Moving signals between the hemispheres"
],
"a": 0,
"w": [
"Why it's correct: Converting physical energy (light, sound waves, pressure, chemicals) into NEURAL signals (action potentials) by sensory RECEPTORS; this is SENSATION, while PERCEPTION is the brain's organization and interpretation of those signals. Sensory ganglia carry the signals toward the CNS. Transduction is done by receptors (light, sound waves, pressure, chemicals → action potentials). This is SENSATION; PERCEPTION is the brain organizing and interpreting.",
"That's perception. That's perception.",
"No. That's memory encoding.",
"No. That's the corpus callosum's job."
],
"h": [
"Energy → neural signal.",
"Receptors.",
"Sensation vs perception."
],
"_fixed": 1
},
{
"t": "Thresholds",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Passage: the 20 dB value represents the patient's:",
"c": [
"Terminal threshold",
"Subliminal threshold",
"Difference threshold (JND)",
"Absolute threshold"
],
"a": 3,
"w": [
"That is the maximum intensity before sensation becomes pain or saturates.",
"Subliminal stimuli fall BELOW the absolute threshold.",
"The JND concerns detecting a change between two stimuli, not detecting a stimulus at all.",
"Why it's correct: The absolute threshold is the minimum stimulus intensity detected 50% of the time (Khan stresses the 50% clause because detection is probabilistic, not all-or-none). The difference threshold (JND) is the smallest CHANGE detectable 50% of the time."
],
"h": [
"Detected half the time.",
"Minimum to detect."
],
"p": "K1"
},
{
"t": "Signal detection",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Passage: what are the patient's hit rate and false-alarm rate in the noise task?",
"c": [
"Hits 20%; false alarms 30%",
"Hits 30%; false alarms 80%",
"Hits 80%; false alarms 30%",
"Hits 80%; false alarms 70%"
],
"a": 2,
"w": [
"20% is the miss rate.",
"These are swapped.",
"Why it's correct: Hit = 'yes' when the signal is present (80/100). False alarm = 'yes' when it's absent (30/100). Misses = 20%, correct rejections = 70%. Signal detection theory separates sensitivity (d′) from response bias (criterion).",
"70% is the correct-rejection rate."
],
"h": [
"Yes + signal = hit.",
"Yes + no signal = false alarm."
],
"p": "K1"
},
{
"t": "Signal detection",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Passage: after learning that misses are costly, her 'yes' rate rises on both trial types. What changed?",
"c": [
"Her absolute threshold decreased",
"Her sensitivity (d′) increased",
"Her criterion became more conservative",
"Her response criterion became more liberal"
],
"a": 3,
"w": [
"The tone's detectability didn't change; her willingness to say yes did.",
"If d′ rose, hits would rise WITHOUT more false alarms.",
"Conservative = fewer 'yes' answers, the opposite pattern.",
"Why it's correct: Incentives shift the criterion (response bias), not sensitivity. A liberal criterion → more hits AND more false alarms. Sensitivity (d′, the distance between the noise and signal distributions, per Khan's part 2) depends on stimulus strength and the observer's ability, which didn't change."
],
"h": [
"Both 'yes' rates went up.",
"Bias vs sensitivity."
],
"p": "K1"
},
{
"t": "Weber's law",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Holding a 2.0 lb weight, you notice a change to 2.2 lb. According to Weber's law, which change could you just barely notice from a 5.0 lb weight?",
"c": [
"5.0 → 5.5 lb",
"5.0 → 5.05 lb",
"5.0 → 5.2 lb",
"5.0 → 7.0 lb"
],
"a": 0,
"w": [
"Why it's correct: Weber's law: the JND is a constant PROPORTION of the original stimulus (ΔI/I = k). 0.2/2.0 = 10%, so for 5.0 lb you need ~0.5 lb. Khan's example: 5.0 → 5.2 lb goes unnoticed even though 2.0 → 2.2 is noticed.",
"Only 1%, well below the JND.",
"A fixed 0.2 lb change is only 4% of 5 lb, below the 10% Weber fraction.",
"Detectable, but far more than the just-noticeable 10%."
],
"h": [
"Constant ratio, not constant amount.",
"10% of 5 lb."
]
},
{
"t": "Sensory adaptation",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Which is an example of sensory adaptation rather than habituation?",
"c": [
"Learning to ignore a ticking clock over days",
"Receptors firing less to a constant stimulus",
"Becoming more jumpy after a scare",
"Associating a sound with food"
],
"a": 1,
"w": [
"That is habituation, a form of non-associative learning.",
"Why it's correct: Sensory adaptation happens at the RECEPTOR level: receptors desensitize to a constant stimulus (e.g., no longer feeling your watch, pupils adjusting to light, ear muscles damping loud sound). Habituation is a learned, central decrease in response to a repeated, harmless stimulus. Khan notes that adaptation also protects cells from overexcitation (e.g., too much capsaicin can kill pain receptors).",
"That is sensitization.",
"That is classical conditioning."
],
"h": [
"Receptor level.",
"Constant stimulus."
]
},
{
"t": "Perception",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Looking at an aircraft cockpit for the first time, a novice examines each gauge separately to build up an understanding. This illustrates:",
"c": [
"Perceptual constancy",
"Top-down processing",
"Bottom-up (data-driven) processing",
"Feature-blind (gestalt-first) processing"
],
"a": 2,
"w": [
"Constancy keeps perceived properties stable despite changing input.",
"Top-down relies on prior knowledge, which the novice lacks.",
"Why it's correct: Bottom-up processing builds perception from individual stimulus features up to the whole, especially with novel stimuli (Khan's cockpit example). Top-down processing uses expectations and prior knowledge to interpret stimuli (theory-driven), e.g., a pilot recognizing the instrument panel at a glance.",
"Not a standard term; the novice is attending to features."
],
"h": [
"Novel stimulus.",
"Parts to whole."
]
},
{
"t": "Gestalt",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "We tend to see a set of dots arranged in rows as several rows rather than columns when the dots within each row are closer together. Which Gestalt principle is this?",
"c": [
"Proximity",
"Closure",
"Similarity",
"Prägnanz"
],
"a": 0,
"w": [
"Why it's correct: Proximity: elements close together are grouped. Similarity: alike elements are grouped. Prägnanz (simplicity): we perceive the simplest possible form. Closure fills gaps. Continuity follows smooth lines. Common region groups elements sharing an enclosed area.",
"Closure fills in missing parts of a figure.",
"Similarity groups by shared features (color, shape), not distance.",
"Prägnanz favors the simplest interpretation overall."
],
"h": [
"Distance between elements.",
"Near = grouped."
]
},
{
"t": "Depth perception",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Which depth cue is BINOCULAR?",
"c": [
"Interposition",
"Retinal disparity",
"Motion parallax",
"Linear perspective"
],
"a": 1,
"w": [
"Overlap is a monocular cue.",
"Why it's correct: The eyes are ~2.5 inches apart, so each retina receives a slightly different image; the brain uses that difference (retinal disparity) and the eyes' convergence to judge depth. Monocular cues work with one eye: relative size, interposition, linear perspective, texture gradient, shading and motion parallax.",
"This works with one eye as you move.",
"Converging parallel lines work with one eye."
],
"h": [
"Requires two eyes.",
"Two slightly different images."
]
},
{
"t": "Constancy",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "A red cup looks the same red in sunlight and in shade even though different wavelengths reach the eye. This is:",
"c": [
"Opponent-process afterimage",
"Size constancy",
"Color constancy",
"Sensory adaptation"
],
"a": 2,
"w": [
"Afterimages appear after prolonged viewing; they don't stabilize color.",
"Size constancy concerns distance, not lighting.",
"Why it's correct: Perceptual constancy keeps object properties stable despite changing sensory input: size constancy (a person walking away doesn't seem to shrink), shape constancy (a door opening still looks rectangular), and color constancy (Khan's red cup).",
"Adaptation reduces responsiveness; it doesn't stabilize perceived color."
],
"h": [
"Changing light, same perceived color.",
"Constancy."
]
},
{
"t": "Somatosensation",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Which mechanoreceptor detects deep pressure and vibration and adapts rapidly?",
"c": [
"Ruffini ending",
"Merkel disc",
"Meissner's corpuscle",
"Pacinian corpuscle"
],
"a": 3,
"w": [
"Ruffini endings sense stretch and are slowly adapting.",
"Merkel discs are slowly adapting, for sustained light touch.",
"Meissner's detects light touch and texture, not deep vibration.",
"Why it's correct: Pacinian corpuscles (layered 'onion' lamellae, deep dermis) detect vibration and deep pressure, rapidly adapting. Meissner's corpuscles detect light touch and texture (rapidly adapting, glabrous skin). Merkel discs detect sustained light touch and pressure (slowly adapting, near the stratum basale). Ruffini endings detect skin stretch (slow)."
],
"h": [
"Lamellae.",
"Deep and vibration."
]
},
{
"t": "Somatosensation",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "On the somatosensory homunculus, why are the lips and fingertips drawn so large?",
"c": [
"They are processed in the occipital lobe",
"The most cortex is devoted to their input",
"They have very few sensory receptors overall",
"They are the largest body parts by area"
],
"a": 1,
"w": [
"Somatosensation is in the parietal lobe.",
"Why it's correct: The homunculus maps the postcentral gyrus (primary somatosensory cortex, parietal lobe). Body parts are drawn in proportion to the cortical area that processes their input, which reflects receptor density and sensitivity, not physical size. Hands and lips get disproportionate cortex.",
"They're especially rich in receptors.",
"Physical size doesn't determine cortical area."
],
"h": [
"Cortical magnification.",
"Receptor density."
]
},
{
"t": "Proprioception",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "How does proprioception differ from kinesthesia?",
"c": [
"Proprioception senses position; kinesthesia senses movement",
"Both refer only to the vestibular system",
"Kinesthesia is the sense of temperature",
"Proprioception senses movement; kinesthesia senses position"
],
"a": 0,
"w": [
"Why it's correct: Khan: proprioception = awareness of body position in space (e.g., knowing where your arm is with eyes closed). Kinesthesia = sense of body MOVEMENT. Both rely on muscle spindles, Golgi tendon organs and joint receptors. The vestibular system adds balance and head orientation.",
"They rely mostly on muscle and joint receptors.",
"Temperature sense is thermoception.",
"These are reversed."
],
"h": [
"Where vs moving.",
"Muscle spindles."
]
},
{
"t": "Pain & temperature",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Capsaicin in chili peppers feels hot because it:",
"c": [
"Raises the actual temperature of the tongue",
"Binds TRPM8, the cold receptor",
"Binds TRPV1, the receptor activated by heat",
"Activates Pacinian corpuscles"
],
"a": 2,
"w": [
"It doesn't change tissue temperature; it triggers heat receptors.",
"TRPM8 responds to cold and menthol.",
"Why it's correct: TRPV1 channels open in response to noxious heat (>~43 °C) and capsaicin, causing the same conformational change and a burning sensation. Clarification: Khan presents TRPV1 as THE temperature receptor; cold is sensed by other channels (e.g., TRPM8, activated by menthol). Pain fibers: A-delta (fast, sharp) and C (slow, dull); A-beta fibers carry touch.",
"Those are vibration mechanoreceptors."
],
"h": [
"Same receptor as heat.",
"Menthol is the cold analog."
]
},
{
"t": "Vestibular",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Which vestibular structure detects LINEAR acceleration and head tilt relative to gravity?",
"c": [
"The semicircular canals",
"The tympanic membrane",
"The cochlea",
"The otolith organs"
],
"a": 3,
"w": [
"The canals sense rotation (angular acceleration).",
"The eardrum vibrates with sound.",
"The cochlea transduces sound.",
"Why it's correct: Otolith organs contain calcium carbonate crystals (otoconia) on a gel layer; because the crystals are heavier than the gel, linear acceleration or tilting shifts them and bends the hair cells. The three semicircular canals, set orthogonally (at right angles), detect ROTATIONAL acceleration via endolymph flow. Mismatched signals cause vertigo and dizziness."
],
"h": [
"Crystals heavier than gel.",
"Linear vs rotational."
]
},
{
"t": "Vision",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Arrange the photoreceptor events of phototransduction in order.",
"c": [
"cGMP rises → Na⁺ channels close → retinal isomerizes",
"Light opens Na⁺ channels → rod depolarizes → more glutamate is released",
"All-trans → 11-cis retinal → transducin → K⁺ channels open",
"Retinal isomerizes → transducin → PDE breaks cGMP → Na⁺ channels close"
],
"a": 3,
"w": [
"cGMP FALLS, and isomerization comes first.",
"Light CLOSES Na⁺ channels and hyperpolarizes photoreceptors.",
"Light converts 11-cis → all-trans, not the reverse.",
"Why it's correct: Light converts 11-cis retinal to all-trans retinal in rhodopsin, which activates transducin (a G protein), which activates phosphodiesterase. PDE lowers cGMP, so cGMP-gated Na⁺ channels CLOSE. The rod hyperpolarizes and releases LESS glutamate onto bipolar cells. In the dark, the channels stay open (the 'dark current')."
],
"h": [
"Light hyperpolarizes rods.",
"cGMP falls."
]
},
{
"t": "Vision",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Which statement about rods and cones is correct?",
"c": [
"Rods are ~1,000× more light-sensitive; cones give color",
"Rods are concentrated in the fovea",
"The optic disc has the most cones",
"Cones outnumber rods ~20:1 and dominate the retinal periphery"
],
"a": 0,
"w": [
"Why it's correct: ~120 million rods, mostly peripheral, contain rhodopsin and handle dim-light and night vision. ~6 million cones are concentrated in the fovea for color and high acuity. Khan gives cone proportions of ~60% L (red), 30% M (green), 10% S (blue). S-cones are actually only ~2–7%. The optic disc (blind spot) has no photoreceptors.",
"The fovea is packed with cones.",
"The optic disc has NO photoreceptors (blind spot).",
"Rods outnumber cones ~20:1 and dominate the periphery."
],
"h": [
"Night vision.",
"Fovea = cones."
]
},
{
"t": "Vision",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "A tumor compresses the optic chiasm. Which visual-field loss is most likely?",
"c": [
"Loss of the entire left visual field",
"Complete blindness in one eye",
"Loss of both temporal (outer) visual fields",
"Loss of both nasal (inner) visual fields"
],
"a": 2,
"w": [
"That results from damage to the right optic tract or cortex.",
"That would result from damage to one optic nerve before the chiasm.",
"Why it's correct: At the chiasm, fibers from the NASAL half of each retina cross. The nasal retina sees the TEMPORAL visual field, so chiasm compression (e.g., a pituitary tumor) causes bitemporal hemianopia ('tunnel vision'). Temporal-retina fibers stay ipsilateral.",
"Nasal-field fibers (temporal retina) don't cross at the chiasm."
],
"h": [
"Crossing fibers.",
"Nasal retina sees the temporal field."
]
},
{
"t": "Vision",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Hubel and Wiesel's discovery of neurons that respond to edges at particular orientations supports:",
"c": [
"Opponent-process theory",
"Feature detection",
"Trichromatic theory",
"Top-down processing"
],
"a": 1,
"w": [
"That explains color afterimages via paired opponent cells.",
"Why it's correct: Feature detectors in the visual cortex respond to specific features (lines, angles, motion). Parallel processing handles color, form, motion and depth simultaneously in separate pathways. Khan's example: spinning wheels are hard to see in detail because the motion pathway dominates.",
"That explains color via three cone types.",
"Edge-detecting cells are a bottom-up mechanism."
],
"h": [
"Orientation-specific cells.",
"Nobel Prize, cat cortex."
]
},
{
"t": "Hearing",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "In what order does sound pass through the ear?",
"c": [
"Pinna → cochlea → eardrum → ossicles",
"Eardrum → stapes → incus → malleus → round window → cochlea",
"Cochlea → oval window → ossicles → eardrum",
"Eardrum → malleus → incus → stapes → oval window → cochlea"
],
"a": 3,
"w": [
"The cochlea is the innermost structure.",
"The ossicle order is reversed, and the stapes contacts the OVAL window.",
"This is backwards.",
"Why it's correct: The ossicles amplify vibrations from the tympanic membrane and the stapes pushes on the OVAL window (Khan's transcript says 'elliptical window'; the standard name is oval window), creating fluid waves in the cochlea that bend hair cells on the basilar membrane (organ of Corti). The round window relieves the pressure."
],
"h": [
"Hammer, anvil, stirrup.",
"The stapes meets the oval window."
]
},
{
"t": "Hearing",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Hair cells at the BASE of the basilar membrane (near the oval window) respond best to which frequencies?",
"c": [
"Low frequencies (~20 Hz, the lower limit of hearing)",
"All frequencies equally",
"High frequencies (up to ~20,000 Hz)",
"About 1,600 Hz only"
],
"a": 2,
"w": [
"Low frequencies peak near the apex.",
"Different regions are tuned to different frequencies (tonotopy).",
"Why it's correct: Place theory: the stiff, narrow base resonates to high frequencies; the wide, floppy apex to low ones. Humans hear ~20–20,000 Hz. Correction: Khan's auditory-processing video labels the basal hair cells '1,600 Hz'. The base actually codes the highest frequencies (~20 kHz). Low frequencies are also coded by firing rate (frequency/volley theory).",
"That figure in the video is an error; the base codes the highest frequencies."
],
"h": [
"Stiff, narrow base.",
"Place theory."
]
},
{
"t": "Hearing",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "A patient has sensorineural ('nerve') deafness from damaged cochlear hair cells. Which treatment directly bypasses the damaged cells?",
"c": [
"A cochlear implant",
"Tympanic membrane repair",
"Removing the ossicles",
"A conventional hearing aid"
],
"a": 0,
"w": [
"Why it's correct: Cochlear implants pick up sound with a microphone and processor, transmit it to an internal receiver, and stimulate the auditory nerve directly through an electrode array in the cochlea, bypassing the hair cells. Hearing aids just amplify sound and help conductive or mild loss.",
"That treats conductive loss from eardrum damage.",
"The ossicles conduct sound; removing them would worsen hearing.",
"Amplification doesn't help if hair cells can't transduce the sound."
],
"h": [
"Bypass the hair cells.",
"Electrodes on the auditory nerve."
]
},
{
"t": "Smell",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Which feature of olfaction is unique among the senses?",
"c": [
"It has only five receptor types",
"It bypasses the thalamus",
"It projects first to the occipital lobe",
"It uses ionotropic receptors only"
],
"a": 1,
"w": [
"That's taste (5 tastes); smell has hundreds of receptor types.",
"Why it's correct: Olfactory receptor neurons (GPCRs; ~400 types, each neuron expressing one) pass through the cribriform plate and synapse in olfactory-bulb glomeruli. Mitral/tufted cells project to olfactory cortex, amygdala and entorhinal cortex, bypassing the thalamus. That direct limbic link helps explain smell's strong tie to emotion and memory.",
"The occipital lobe handles vision.",
"Odorant receptors are G-protein-coupled (metabotropic)."
],
"h": [
"Relay station exception.",
"Emotion and memory link."
]
},
{
"t": "Pheromones",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "In many animals, pheromones are detected by which system and influence which brain structure?",
"c": [
"Vomeronasal system → amygdala",
"Retina → visual cortex",
"Taste buds → gustatory cortex",
"Cochlea → auditory cortex"
],
"a": 0,
"w": [
"Why it's correct: Khan: pheromones bind receptors in the vomeronasal organ (accessory olfactory system), which projects to the accessory olfactory bulb and then the amygdala/hypothalamus to trigger behavioral responses (mating, aggression). They're especially important in insects; their role in humans is debated.",
"That's vision.",
"Taste is a separate chemical sense.",
"That's hearing."
],
"h": [
"Accessory olfactory system.",
"Behavioral responses."
]
},
{
"t": "Taste",
"s": "Khan Academy (MCAT Foundation 6)",
"q": "Which list contains the five basic tastes?",
"c": [
"Sweet, sour, salty, savory, minty",
"Sweet, sour, salty, bitter, spicy",
"Sweet, sour, salty, bitter, umami",
"Sweet, bitter, metallic, fatty, salty"
],
"a": 2,
"w": [
"'Minty' is a cold sensation (TRPM8).",
"'Spicy' is pain/heat (TRPV1), not a taste.",
"Why it's correct: Each taste cell in a bud is specialized for one of the five tastes; signals travel via cranial nerves (VII, IX, X) to the brainstem and thalamus, then to the gustatory cortex (insula/frontal operculum). Much of 'flavor' actually comes from smell. Note: Khan's transcript mentions '3 different types of taste buds'. The key fact is five taste QUALITIES.",
"Umami and sour are standard; 'metallic' and 'fatty' aren't among the classic five."
],
"h": [
"Savory = umami.",
"Capsaicin isn't a taste."
]
}
]
};
