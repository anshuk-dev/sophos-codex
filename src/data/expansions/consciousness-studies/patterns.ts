import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Rigidity-to-Dualism Asymmetry',
    subfield: SF.hardProblemModal,
    mechanics:
      'Every time a materialist tries to defend brain-mind identity using "Water = H2O" or "Heat = molecular motion," anti-physicalists exploit the collapse of the appearance/reality distinction for conscious feels: there is no "fool’s pain" behind pain’s appearance.',
    canonicalExamples: [
      'Kripke’s rigid designator critique of Smart’s pain = C-fiber identity',
      'Chalmers’s 2D intension coincidence in the Zombie Argument',
    ],
    recognitionCue:
      'Watch for an analogy between consciousness and an everyday natural kind (water, gold, lightning, heat).',
    teachingHook:
      'Ask instantly: "What plays the role of XYZ fool’s-water when we imagine C-fibers firing without pain?"',
    linkedConceptIds: ['kripke-modal-argument', 'modal-argument-2d-semantics'],
  },
  {
    name: 'Conceptual Closure vs. Ontological Inflation',
    subfield: SF.hardProblemModal,
    mechanics:
      'Theorists repeatedly diverge over whether permanent explanatory limits reflect human cognitive wiring (McGinn’s Mysterianism, Type-B conceptual isolation) or genuine non-physical ontology (Type-D/E dualism, Type-F panpsychism).',
    canonicalExamples: [
      'Colin McGinn’s spatial vs. introspective cognitive closure',
      'Joseph Levine’s epistemic Explanatory Gap vs. Chalmers’s metaphysical dualism',
    ],
    recognitionCue:
      'Notice whether an argument claims "we cannot *conceive/explain* the link" versus "the link *does not metaphysically obtain*."',
    teachingHook:
      'Draw the fence line: "Does this author blame *reality* (extra ontology) or *our concepts/brains* (epistemic closure)?"',
    linkedConceptIds: ['mcginn-cognitive-closure', 'chalmers-type-a-f-taxonomy'],
  },
  {
    name: 'Topic-Neutral Meta-Problem Convergence',
    subfield: SF.hardProblemModal,
    mechanics:
      'Rival camps that disagree irreconcilably on whether qualia exist (Illusionism vs. Type-B vs. Dualism) can collaborate on why physical organisms systematically utter "problem reports" claiming consciousness feels mysterious.',
    canonicalExamples: [
      'Chalmers’s Meta-Problem research program (2018)',
      'Graziano’s Attention Schema Theory explaining awareness intuitions',
    ],
    recognitionCue:
      'Look for explanations targeting *beliefs, judgments, and verbal puzzle-reports* about consciousness rather than consciousness itself.',
    teachingHook:
      'Frame the Meta-Problem as explaining why humans *write papers about qualia*, before arguing over whether qualia exist.',
    linkedConceptIds: ['meta-problem-of-consciousness', 'graziano-attention-schema-theory'],
  },
  {
    name: 'Non-Propositional vs. Concept-Splitting Escape',
    subfield: SF.maryPhysicalism,
    mechanics:
      'Facing Mary’s Room, physicalist defenses branch sharply depending on whether they deny Mary learns a new proposition (Lewis abilities, Conee acquaintance) or grant propositional novelty via isolated modes of presentation (Loar, Papineau, Balog).',
    canonicalExamples: [
      'Lewis’s Ability Hypothesis vs. Conee’s Acquaintance Hypothesis',
      'Loar/Balog’s Phenomenal Concept Strategy',
    ],
    recognitionCue:
      'Check whether the physicalist says "Mary gains *know-how* / direct *contact* without new truths" or "Mary learns a *new true thought* about an *old physical referent*."',
    teachingHook:
      'Test both replies against Conee’s non-imaging subject and Nida-Rümelin’s pre-linguistic Marianna.',
    linkedConceptIds: ['ability-vs-acquaintance-hypothesis', 'phenomenal-concept-strategy', 'robomary-and-nida-rumelin-marianna'],
  },
  {
    name: 'Epiphenomenalist Closure-vs-Knowledge Trap',
    subfield: SF.maryPhysicalism,
    mechanics:
      'Any non-physicalist who shields physical causal closure by stripping qualia of causal power (epiphenomenalism) immediately sabotages our causal route for knowing, remembering, or reliably reporting qualia.',
    canonicalExamples: [
      'Huxley’s steam-whistle epiphenomenalism',
      'Frank Jackson’s 1998–2003 conversion away from epiphenomenal qualia',
    ],
    recognitionCue:
      'Trigger this whenever non-physical qualia are declared "causally inert side-effects."',
    teachingHook:
      'Ask: "If a zombie’s vocal cords say \'I love red qualia!\' for purely neural reasons, why do *your* vocal cords know better?"',
    linkedConceptIds: ['epiphenomenalism-phenomenal-judgment', 'jackson-knowledge-argument'],
  },
  {
    name: 'Overflow vs. Fridge-Light Retrospection',
    subfield: SF.accessOverflow,
    mechanics:
      'Psychophysical tasks with rich fleeting displays (Sperling, change blindness) systematically split observers who infer rich unattended phenomenology (P > A) from skeptics who attribute apparent richness to rapid attentional sampling and retrospective gist-inflation.',
    canonicalExamples: [
      'Block’s Sperling overflow vs. Kouider’s Partial Awareness Hypothesis',
      'Change blindness debates between O’Regan/Dennett and Block',
    ],
    recognitionCue:
      'Look for any experiment comparing rich subjective confidence ("I saw the whole grid") against narrow ~4-item report bottlenecks.',
    teachingHook:
      'Contrast "camera captured 12 megapixels before cropping" with "fridge light only shines wherever attention opens the door."',
    linkedConceptIds: ['sperling-overflow-vs-partial-awareness', 'inattentional-and-change-blindness'],
  },
  {
    name: 'NCC Three-Way Stratification (Prereq / Core / Consequence)',
    subfield: SF.accessOverflow,
    mechanics:
      'Empirical brain imaging constantly risks mistaking background life-support/arousal (NCC-prerequisites) or post-perceptual button-press/memory waves (NCC-consequences) for the minimal core substrate of experience itself.',
    canonicalExamples: [
      'Tsuchiya et al.’s no-report binocular rivalry paradigms',
      'Koch, Massimini, Boly & Tononi’s NCC decomposition (2016)',
    ],
    recognitionCue:
      'Spot any study contrasting active button-press trials against passive eye-reflex or physiological trials.',
    teachingHook:
      'Ask: "Did prefrontal activity generate the visual percept, or just prepare the finger to press button #1?"',
    linkedConceptIds: ['no-report-paradigms', 'gnw-ignition-and-p3b'],
  },
  {
    name: 'Dissociation & Interpreter Confabulation',
    subfield: SF.accessOverflow,
    mechanics:
      'Clinical brain-lesion and callosotomy syndromes reveal how intact motor/action guidance or confabulatory left-hemisphere storytelling can operate independently of unified conscious visual awareness.',
    canonicalExamples: [
      'Weiskrantz’s V1 blindsight Type 1 vs. Type 2',
      'Gazzaniga’s split-brain left-hemisphere interpreter confabulation',
    ],
    recognitionCue:
      'Look for forced-choice accuracy above chance despite verbal denial of seeing, or post-hoc verbal rationalizations of right-hemisphere actions.',
    teachingHook:
      'Use Gazzaniga’s "snow shovel / chicken claw" case to show consciousness actively invents coherent cover stories.',
    linkedConceptIds: ['blindsight-dissociation', 'split-brain-and-phenomenal-unity'],
  },
  {
    name: 'Higher-Order Regress vs. Unconscious Illuminator Dilemma',
    subfield: SF.representationalHot,
    mechanics:
      'Extrinsic Higher-Order theories face a classic fork: if the higher-order thought illuminating a perception must itself be conscious, infinite regress ensues; if the higher-order thought is unconscious, it becomes mysterious how two unconscious states conjure felt experience.',
    canonicalExamples: [
      'Rosenthal’s unconscious HOT vs. Kriegel/Zahavi’s Same-Order critique',
      'Advaita / Dharmakirti’s anavastha regress objection to Nyaya anuvyavasaya',
    ],
    recognitionCue:
      'Whenever state B is required to make state A conscious, immediately ask: "What is the conscious status of B?"',
    teachingHook:
      'Pair Rosenthal’s bullet-bite ("B is unconscious!") with Citsukha and Zahavi’s incredulity ("two dark rooms don’t make sunlight!").',
    linkedConceptIds: ['rosenthal-transitivity-and-hot', 'self-representational-same-order', 'svaprakashatva-vs-paraprakashatva'],
  },
  {
    name: 'Targetless Meta-State vs. Intrinsic Unity',
    subfield: SF.representationalHot,
    mechanics:
      'Decoupling the consciousness-conferring thought from the first-order sensory state exposes Higher-Order models to misfiring empty thoughts, pushing successors (Gennaro WIV, Kriegel Same-Order) to bind target and self-awareness inside one unified state.',
    canonicalExamples: [
      'Block’s empty/misrepresenting HOT objection to Rosenthal',
      'Kriegel’s peripheral self-representation & Gennaro’s Wide Intrinsicality View',
    ],
    recognitionCue:
      'Look for thought experiments where higher-order belief says "red" while first-order sensory cortex encodes "green" or nothing.',
    teachingHook:
      'Ask: "If sensory cortex isn’t even needed once the higher-order thought misfires, why have sensory qualia theories at all?"',
    linkedConceptIds: ['rosenthal-transitivity-and-hot', 'hop-vs-dispositional-hot', 'self-representational-same-order'],
  },
  {
    name: 'Externalist Swampman & Inverted-Earth Stress Test',
    subfield: SF.representationalHot,
    mechanics:
      'Any theory anchoring phenomenal character in wide causal history or external environmental tracking (Dretske, Tye) gets tested by holding internal brain states fixed while changing evolutionary history (Swampman) or external referents (Inverted Earth).',
    canonicalExamples: [
      'Block’s Inverted Earth with color-inverting lenses',
      'Swampman counterexample to Dretske’s evolutionary teleosemantics',
    ],
    recognitionCue:
      'Watch for thought experiments swapping historical origins or outer environments while freezing internal neural micro-states.',
    teachingHook:
      'Summarize the challenge in one line: "If qualia live out there in world-history, why don’t internal micro-clones differ when history/environment swaps?"',
    linkedConceptIds: ['first-order-transparency-panic', 'block-mental-paint-vs-prinz-air'],
  },
  {
    name: 'Feedforward Collapse vs. Recurrent Threshold',
    subfield: SF.neuroScientific,
    mechanics:
      'Neuroscientific theories demarcate unconscious from conscious processing by where feedforward sweeps transition into sustained feedback—either locally in sensory cortex (Lamme RPT) or globally in fronto-parietal hubs (Dehaene GNW).',
    canonicalExamples: [
      'Dehaene’s masked subliminal semantic priming vs. ~300 ms P3b ignition',
      'Lamme’s early feedforward sweep (~50 ms) vs. V1-extrastriate recurrent loop (~100 ms)',
    ],
    recognitionCue:
      'Track experimental timelines (50–100 ms vs. 250–300 ms) and anatomical reach (sensory-only vs. fronto-parietal).',
    teachingHook:
      'Compare a fast one-way telegraph pulse (unconscious feedforward) against a resonant echo loop (conscious feedback).',
    linkedConceptIds: ['gnw-ignition-and-p3b', 'lamme-recurrent-processing-theory'],
  },
  {
    name: 'Causal-Structure Sufficiency vs. Behavioral Unfolding',
    subfield: SF.neuroScientific,
    mechanics:
      'Non-functionalist theories like IIT tie consciousness to internal causal integration topology rather than input-output mapping, triggering dual attacks: strange dumb structures with massive Φ (Aaronson) and Φ=0 behavioral clones (Doerig Unfolding).',
    canonicalExamples: [
      'Aaronson’s Vandermonde/XOR logic-gate expander grids',
      'Doerig et al.’s Unfolding Argument turning recurrent networks feedforward',
    ],
    recognitionCue:
      'Spot any counterexample holding input-output behavior fixed while transforming internal recurrent wiring into feedforward lookup layers—or inflating Φ with trivial logic gates.',
    teachingHook:
      'Pair them cleanly: Aaronson asks "too much Φ in dumb grids?"; Unfolding asks "how test Φ=0 clones that talk just like us?"',
    linkedConceptIds: ['iit-axioms-and-exclusion', 'unfolding-argument-aaronson-cogitate'],
  },
  {
    name: 'Homeostatic Prediction as Ground of Selfhood',
    subfield: SF.neuroScientific,
    mechanics:
      'Embodied neurobiological theories shift focus from abstract visual classification to closed-loop interoceptive regulation, arguing subjective feeling and "mineness" emerge from keeping a vulnerable organism alive.',
    canonicalExamples: [
      'Damasio’s proto-self and core consciousness',
      'Anil Seth & Karl Friston’s interoceptive active inference ("Beast Machine")',
    ],
    recognitionCue:
      'Look for Bayesian prediction error coupled specifically to visceral, cardiac, metabolic, or homeostatic body loops.',
    teachingHook:
      'Contrast silicon chess engines (zero bodily survival stakes) with Seth’s Beast Machine: perception as controlled hallucination serving life.',
    linkedConceptIds: ['seth-friston-interoceptive-beast-machine'],
  },
  {
    name: 'Dispositional Physics vs. Intrinsic Quiddity Slot',
    subfield: SF.panpsychismMonism,
    mechanics:
      'Whenever mathematical physics appears completely exhaustive yet leaves experience out, Russellian Monists identify an open ontological slot—pointing out physics specifies only *relations and dispositions*, never *intrinsic categorical nature*.',
    canonicalExamples: [
      'Bertrand Russell’s Analysis of Matter structuralism',
      'Galen Strawson’s Realistic Monism & Hedda Hassel Mørch’s phenomenal powers',
    ],
    recognitionCue:
      'Look for phrases like "physics only describes what matter *does*, not what it *is in itself*" or "categorical ground of dispositions."',
    teachingHook:
      'Remind students: Russellian monists don’t break physics equations—they claim consciousness IS the intrinsic stuff obeying those equations.',
    linkedConceptIds: ['russell-eddington-quiddity-structuralism', 'constitutive-vs-emergent-panpsychism'],
  },
  {
    name: 'Combination-to-Decombination Conservation of Mystery',
    subfield: SF.panpsychismMonism,
    mechanics:
      'Attempts to cure the bottom-up Combination Problem (micropsychism) tend to displace—rather than erase—the composition puzzle: dropping micro-subjects leaves subjectivity emergent (panqualityism), while inverting to cosmic wholes swaps combination for top-down individuation (cosmopsychism).',
    canonicalExamples: [
      'Chalmers’s triad (Subject, Quality, Grain) vs. Coleman’s Panqualityism',
      'Goff & Nagasawa’s Priority Cosmopsychism vs. the Decombination Problem',
    ],
    recognitionCue:
      'Track how each revision to panpsychism solves one Jamesian puzzle while reopening another mereological seam.',
    teachingHook:
      'Draw a balance scale: Bottom-up = Subject-Summing; Non-subjective qualities = Subject Emergence; Top-down = Cosmic Decombination.',
    linkedConceptIds: ['combination-problem-three-dimensions', 'panqualityism-unexperienced-qualia', 'cosmopsychism-and-decombination'],
  },
  {
    name: 'Quasi-Phenomenal Proxy Substitution',
    subfield: SF.illusionismTime,
    mechanics:
      'To avoid absurdly denying pain or color discrimination, Illusionists substitute *quasi-phenomenal properties* (real physical neuro-reactive dispositions) for classic ineffable qualia, reframing the Hard Problem as explaining introspective misrepresentation.',
    canonicalExamples: [
      'Keith Frankish’s Strong Illusionism & Illusion Problem',
      'Michael Graziano’s Attention Schema Theory & Kammerer’s cognitive-impenetrability model',
    ],
    recognitionCue:
      'Check whether an author distinguishes *real physical dispositions that trigger phenomenal illusions* from *illusory intrinsic qualia themselves*.',
    teachingHook:
      'Never let anyone summarize Illusionism as "you don’t actually feel anything when burned"—insert Frankish’s *quasi-phenomenal* alarm states immediately.',
    linkedConceptIds: ['frankish-quasi-phenomenal-illusion-problem', 'graziano-attention-schema-theory'],
  },
  {
    name: 'Micro-Temporal Indeterminacy Against the Finish Line',
    subfield: SF.illusionismTime,
    mechanics:
      'Psychophysical illusions and motor-timing curves below ~200 ms dissolve the intuitive myth of an instantaneous "conscious now" where sensory streams cross a Cartesian screening finish line.',
    canonicalExamples: [
      'Dennett & Kinsbourne’s Orwellian vs. Stalinesque collapse in Color-Phi',
      'Schurger’s stochastic threshold accumulator reinterpreting Libet’s Readiness Potential',
    ],
    recognitionCue:
      'Look for millisecond-scale retroactive illusions (Color-Phi, Cutaneous Rabbit) or EEG timing ramps preceding subjective awareness reports.',
    teachingHook:
      'Show how Color-Phi destroys both "memory rewrite" and "pre-conscious delay" once drafts settle inside 150 ms.',
    linkedConceptIds: ['orwellian-vs-stalinesque-color-phi', 'heterophenomenology-method'],
  },
  {
    name: 'Witness vs. Instrument Stratification (Drg–Drishya)',
    subfield: SF.indianTraditions,
    mechanics:
      'Rather than lumping thoughts, memories, and ego-identity with pure awareness (as Descartes does), Advaita and Samkhya systematically push all changing cognitive machinery into insentient nature/mind (*Prakriti* / *Antahkarana*), isolating immutable, non-objectifiable Witness Awareness (*Sakshi* / *Purusha*).',
    canonicalExamples: [
      'Samkhyakarika’s placement of Buddhi, Ahamkara, and Manas inside Prakriti',
      'Vidyaranya’s Panchadasi theater-lamp (Natakadipa) & Shankara’s Adhyasa Bhashya',
    ],
    recognitionCue:
      'Spot any test sorting thoughts/emotions/intellect on the *observed object* side rather than on the *observing consciousness* side.',
    teachingHook:
      'Ask: "If you can watch a thought arise and fade, doesn’t that place the thought among observed objects rather than the unchanging observer?"',
    linkedConceptIds: ['advaita-sakshi-chaitanya', 'samkhya-purusha-prakriti-reflection'],
  },
  {
    name: 'Lamp vs. Pot Reflexivity Dialectics',
    subfield: SF.indianTraditions,
    mechanics:
      'Indian epistemologists debate self-awareness using two paradigmatic physical metaphors: either awareness is like a *lamp* revealing objects and itself simultaneously (*svaprakasha* / *svasamvedana*), or like an *unlit pot / eye* requiring a second light/glance (*paraprakasha* / *anuvyavasaya*)—with Shaivas adding dynamic self-savoring (*Vimarsha*) to prevent static lamps from resembling dead crystal.',
    canonicalExamples: [
      'Citsukha & Dignaga’s lamp analogy vs. Nyaya anuvyavasaya and Shantideva’s sword critique',
      'Abhinavagupta’s Prakasha-Vimarsha crystal critique of pure passive witness awareness',
    ],
    recognitionCue:
      'Look for debates invoking lamps, pots, swords cutting themselves, or crystals reflecting light.',
    teachingHook:
      'Use the 3-step Indian visual sequence: Pot (Nyaya *paraprakasha*) -> Self-lit Lamp (Advaita/Dignaga *svaprakasha*) -> Self-savoring Radiant Freedom (Shaiva *Prakasha-Vimarsha*).',
    linkedConceptIds: ['svaprakashatva-vs-paraprakashatva', 'buddhist-svasamvedana-debate', 'kashmir-shaivism-prakasha-vimarsha'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'indian-philosophy',
    targetSuiteTitle: 'Indian Philosophy',
    bridgeConcept: 'Sakshi-Chaitanya, Svaprakashatva, Svasamvedana & Purusha-Prakriti',
    structuralParallel:
      'Classical Indian debates between Advaita/Dignaga self-luminosity and Nyaya anuvyavasaya directly anticipate contemporary clashes between Kriegel’s Same-Order Self-Representationalism and Rosenthal’s Higher-Order Thought, while Samkhya’s placement of Buddhi inside Prakriti prefigures Chalmers’s functional/phenomenal boundary.',
    keyContrast:
      'Advaita *Sakshi* treats non-dual consciousness as ultimately real and world-separation as *adhyasa* (opposite of Frankish’s physicalist illusionism), while Buddhist *svasamvedana* insists on strict momentariness (*kshanikatva*) without an eternal Atman.',
    teachingBridge:
      'Pair Dignaga’s Memory Argument directly alongside Rosenthal’s Transitivity Principle in seminar to demonstrate global convergence on the regress problem.',
  },
  {
    targetSuiteId: 'cognitive-science',
    targetSuiteTitle: 'Cognitive Science',
    bridgeConcept: 'Global Workspace, Predictive Processing & Attention Schema',
    structuralParallel:
      'Baars/Dehaene’s Global Neuronal Workspace, Seth/Friston’s interoceptive predictive coding, and Graziano’s Attention Schema Theory translate philosophical questions of access, perception, and introspection into testable computational architectures.',
    keyContrast:
      'Cognitive science primarily models *functional information routing* ("easy problems"), whereas consciousness studies evaluates whether those functional architectures constitutively explain or merely correlate with phenomenal feel.',
    teachingBridge:
      'Use Sperling partial-report and Prinz’s 2.5D intermediate-level representations to connect Marr’s algorithmic level with Block’s P/A split.',
  },
  {
    targetSuiteId: 'epistemology',
    targetSuiteTitle: 'Epistemology',
    bridgeConcept: 'Introspective Knowledge, Anti-Luminosity & Knowledge by Acquaintance',
    structuralParallel:
      'Conee’s Acquaintance Hypothesis, Russellian direct familiarity, and Indian *svaprakashatva* vs. *paraprakashatva* center on whether first-person phenomenal awareness provides infallible luminous knowledge or remains fallible (connecting with Williamson’s anti-luminosity argument).',
    keyContrast:
      'Epistemology examines justification and truth-conditions across *all* belief domains, whereas consciousness studies focuses on whether experiential acquaintance introduces non-physical facts (Mary’s Room) or unique phenomenal concepts.',
    teachingBridge:
      'Contrast Williamson’s sorites anti-luminosity critique with Descartes/Zahavi’s pre-reflective givenness and Dennett’s heterophenomenology.',
  },
  {
    targetSuiteId: 'metaphysics',
    targetSuiteTitle: 'Metaphysics',
    bridgeConcept: 'Grounding, Modal Rigidity, Structuralism & Priority Monism',
    structuralParallel:
      'Chalmers’s 2D zombie argument, Kripkean modal necessity, Russellian categorical quiddities vs. dispositional essentialism, and Goff’s Priority Cosmopsychism apply core tools of contemporary analytic metaphysics directly to consciousness.',
    keyContrast:
      'General metaphysics studies substance, modality, and mereological grounding abstractly, whereas consciousness studies uses immediate first-person phenomenology as an irreducibly empirical-epistemic anchor constraining ontological emergence.',
    teachingBridge:
      'Show how Jonathan Schaffer’s Priority Monism ("whole cosmos prior to parts") directly underpins cosmopsychism’s escape from bottom-up micro-subject summing.',
  },
  {
    targetSuiteId: 'philosophy-of-science',
    targetSuiteTitle: 'Philosophy of Science',
    bridgeConcept: 'Falsifiability, Adversarial Collaboration & Operationalization',
    structuralParallel:
      'Doerig et al.’s Unfolding Argument against IIT, no-report methodological control (Tsuchiya et al.), and the pre-registered COGITATE consortium exemplify live philosophy-of-science dilemmas regarding how subjective phenomena can be rigorously tested.',
    keyContrast:
      'Standard scientific realism infers unobservables cleanly from external instruments, whereas consciousness science must calibrate third-person brain metrics (PCI, P3b) against inherently first-person subjective data.',
    teachingBridge:
      'Use the Unfolding Argument as a textbook case of underdetermination and falsifiability: two models sharing every behavioral output yet assigning Φ > 0 vs. Φ = 0.',
  },
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics & Metaethics',
    bridgeConcept: 'Sentience, Phenomenal Valence & Moral Patienthood',
    structuralParallel:
      'Whether pain hurtfulness involves intrinsic real qualia (Benthamite sentience realism), functional motivational valence, or Frankish’s quasi-phenomenal alarms directly shapes moral standing across humans, non-human animals, and minimally conscious patients.',
    keyContrast:
      'Ethics asks what duties follow once pain or welfare exists; consciousness studies disputes what *constitutes* felt suffering and how we verify sentience in non-verbal or non-biological systems.',
    teachingBridge:
      'Ask ethics students: "If Illusionism were true, does moral horror over torture rest on quasi-phenomenal suffering—or does real pain phenomenology remain foundational to moral realism?"',
  },
  {
    targetSuiteId: 'ai-ethics',
    targetSuiteTitle: 'AI Ethics & Alignment',
    bridgeConcept: 'Artificial Sentience Indicators, Mimicry & Moral Patienthood Risks',
    structuralParallel:
      'Divergent criteria from consciousness theories yield opposing verdicts on AI moral status: GNW/AST allow silicon global workspaces or attention schemas to acquire consciousness, whereas IIT predicts feedforward large language models have Φ ≈ 0 despite human-like empathy mimicry.',
    keyContrast:
      'AI ethics concentrates on governance risk (under-attributing suffering vs. over-attributing anthropomorphic rights to stochastic mimics), while consciousness studies provides the theoretical criteria (reciprocity, integration, interoception) behind indicator assessments.',
    teachingBridge:
      'Compare Anil Seth’s biological Beast Machine skepticism toward disembodied AI sentience with Chalmers’s substrate-neutral Organizational Invariance.',
  },
  {
    targetSuiteId: 'aesthetics',
    targetSuiteTitle: 'Aesthetics',
    bridgeConcept: 'Aesthetic Qualia, Transparency & Kashmir Shaiva Rasa/Chamatkara',
    structuralParallel:
      'Phenomenal contrast debates (Susanna Siegel), first-order transparency, and Kashmir Shaiva *Vimarsha* (linking Abhinavagupta’s aesthetic *Rasa/Chamatkara* philosophy directly to reflexive self-savoring awareness) illuminate how felt beauty saturates perceptual experience.',
    keyContrast:
      'Aesthetics evaluates normative taste, disinterested contemplation, and artistic value, whereas consciousness studies examines the underlying experiential capacity enabling any aesthetic relish at all.',
    teachingBridge:
      'Highlight Abhinavagupta’s twin mastery of consciousness (*Pratyabhijna*) and aesthetics (*Abhinavabharati*): aesthetic wonder (*camatkara*) is *vimarsha* savoring its own unobstructed manifestation.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Kripkean Semantics, Chalmers 2D Framework & Nagel’s View from Nowhere',
    structuralParallel:
      'Contemporary philosophy of consciousness inherits the linguistic-to-metaphysical turn led by Kripke’s *Naming and Necessity*, Putnam’s Twin Earth externalism, and 2D modal semantics.',
    keyContrast:
      'Recent analytic metaphysics often focused on external natural kinds (gold, water, Hesperus), whereas consciousness studies exposed the exact point where externalist/a posteriori necessity breaks down: subjective feel.',
    teachingBridge:
      'Trace Twin Earth (Putnam) -> Rigid Designation (Kripke) -> 2D Zombie Argument (Chalmers) as one continuous arc in late-20th-century analytic philosophy.',
  },
  {
    targetSuiteId: 'western-philosophy',
    targetSuiteTitle: 'Western Philosophy',
    bridgeConcept: 'Cartesian Indubitability, Spinozan Dual-Aspect & Kantian Apperception',
    structuralParallel:
      'Descartes’s indivisible *cogito*, Leibniz’s Mill Argument (walking inside a mechanical brain never reveals perception), Spinoza’s attribute parallelism, and Kant’s Transcendental Unity of Apperception directly prefigure zombies, Russellian dual-aspect monism, and binding/unity debates.',
    keyContrast:
      'Early modern rationalists grounded consciousness in theological substance or transcendental deduction, whereas contemporary consciousness studies confronts experimental neuroscience, information geometry, and computational cognitive architectures.',
    teachingBridge:
      'Read Leibniz’s Mill (*Monadology* §17) beside Chalmers’s Hard Problem: three centuries apart, both target the exact same structural-mechanical gap.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'trap-kripke-contingent-identity',
    trapName: 'The Contingent-Identity Escape Trap',
    subfield: SF.hardProblemModal,
    severity: 'Lethal',
    confusedPair: 'Kripke’s modal argument vs. claiming identities like "Water = H2O" are contingent',
    whySmartLearnersFallForIt:
      'Because "Water = H2O" is discovered *empirically* (a posteriori), learners assume empirical identities are only contingently true.',
    exactDistinction:
      'Kripke proved identities between rigid designators ("Water = H2O," "Pain = C-fibers") are metaphysically *necessary* if true at all. What looks contingent for water is merely imagining watery-looking XYZ; for pain, any state *feeling* painful IS pain—blocking that escape.',
    primarySourceDisproof:
      'Saul Kripke, Naming and Necessity (1980), Lecture III ("If pain is identical to brain state B, the identity must be necessary").',
    quickDiagnosticTest:
      'Ask: "Does Kripke say Water = H2O is contingent or necessary?" (Necessary a posteriori!)',
    argueToExposeIt:
      'Point out Kripke invented rigid designation *precisely* to show empirical identities can be necessary—then used pain’s lack of a superficial proxy to corner physicalists.',
  },
  {
    id: 'trap-2d-flat-conceivability',
    trapName: 'The Flat "Conceivable = Possible" Strawman',
    subfield: SF.hardProblemModal,
    severity: 'Subtle',
    confusedPair: 'Chalmers’s ideal 2D conceivability argument vs. naive "anything I can imagine is real"',
    whySmartLearnersFallForIt:
      'Critics casually mock zombie arguments by saying "I can imagine water isn’t H2O, yet water is necessarily H2O!"',
    exactDistinction:
      'Chalmers explicitly rejects naive conceivability-to-possibility inferences; his 2D semantics distinguishes primary from secondary intensions precisely to explain *why* conceiving water without H2O fails (yields XYZ) whereas ideal positive conceivability of zombies succeeds unless Russellian categorical grounds intervene.',
    primarySourceDisproof:
      'David Chalmers, "The Two-Dimensional Argument Against Materialism" (2009), §§2–4.',
    quickDiagnosticTest:
      'Check if the critic accounts for Chalmers’s 1-intension vs. 2-intension distinction.',
    argueToExposeIt:
      'Reply: "Chalmers agrees you can’t make H2O without water possible—now explain why his 2D distinction between primary and secondary intensions fails for consciousness!"',
  },
  {
    id: 'trap-mcginn-mysticism',
    trapName: 'The "Mysterian = Supernatural" Trap',
    subfield: SF.hardProblemModal,
    severity: 'Classic',
    confusedPair: 'Colin McGinn’s New Mysterianism vs. supernatural dualism or religious mysticism',
    whySmartLearnersFallForIt:
      'The word "Mysterian" evokes occult mysteries, souls, or anti-scientific superstition.',
    exactDistinction:
      'McGinn’s Transcendental Naturalism insists consciousness is 100% physical/natural in reality—there are no ghosts or dualist miracles—only an evolutionary limit ("cognitive closure") preventing human spatial/introspective concepts from grasping the natural psychophysical link P.',
    primarySourceDisproof:
      'Colin McGinn, "Can We Solve the Mind-Body Problem?" (Mind, 1989), p. 350 ("Consciousness is entirely natural... cognitive closure").',
    quickDiagnosticTest:
      'Ask: "Does McGinn believe consciousness violates physics?" (No! Only our human conceptual tools fall short.)',
    argueToExposeIt:
      'Use McGinn’s dog-and-calculus analogy: a dog is cognitively closed to calculus without calculus being supernatural magic.',
  },
  {
    id: 'trap-ability-vs-acquaintance',
    trapName: 'The Ability = Acquaintance Collapse',
    subfield: SF.maryPhysicalism,
    severity: 'Subtle',
    confusedPair: 'Lewis/Nemirow’s Ability Hypothesis vs. Earl Conee’s Acquaintance Hypothesis',
    whySmartLearnersFallForIt:
      'Both defend physicalism against Mary’s Room by denying Mary learns a brand-new non-physical propositional fact.',
    exactDistinction:
      'Ability Hypothesis reduces phenomenal knowledge to practical *know-how* (imagining, remembering, recognizing); Conee uses non-imaging amnesic subjects to refute Ability Hypothesis, arguing Mary gains *objectual acquaintance* ("knowing the thing directly") without needing lasting skills.',
    primarySourceDisproof:
      'Earl Conee, "Phenomenal Knowledge" (Australasian Journal of Philosophy, 1994).',
    quickDiagnosticTest:
      'Run the 1-second crimson glance test where Mary forgets immediately afterward: Conee says she still knew what it was like *during* the glance; pure Ability accounts struggle.',
    argueToExposeIt:
      'Separate the three physicalist replies cleanly: Know-How (Lewis), Meeting-in-Person (Conee), New Propositional Concept (Loar).',
  },
  {
    id: 'trap-pcs-denies-new-belief',
    trapName: 'The "Type-B Denies Mary Learns Any Truth" Trap',
    subfield: SF.maryPhysicalism,
    severity: 'Subtle',
    confusedPair: 'Phenomenal Concept Strategy (Loar, Papineau, Balog) vs. Type-A denial of new knowledge',
    whySmartLearnersFallForIt:
      'Students assume all materialists must insist Mary learns zero new facts upon seeing red.',
    exactDistinction:
      'Phenomenal Concept theorists explicitly *grant* Mary learns genuinely new, informative, truth-evaluable propositions/thoughts ("So *this* is what seeing red is!")—explaining that epistemic gain via a novel first-person concept referring to the very same physical brain state she already knew third-personally.',
    primarySourceDisproof:
      'Brian Loar, "Phenomenal States" (1990/1997); Katalin Balog (2012).',
    quickDiagnosticTest:
      'Compare "Hesperus = Phosphorus": did learning it teach an informative truth about one planet? Yes.',
    argueToExposeIt:
      'Show that denying Mary has any cognitive/propositional shock puts you in Dennett’s Type-A camp (RoboMary), NOT Loar’s Type-B camp.',
  },
  {
    id: 'trap-jackson-stuck-dualist',
    trapName: 'The "Jackson Never Changed His Mind" Trap',
    subfield: SF.maryPhysicalism,
    severity: 'Classic',
    confusedPair: 'Frank Jackson’s 1982–1986 Knowledge Argument vs. his later physicalist position',
    whySmartLearnersFallForIt:
      'Textbooks routinely teach Mary’s Room as the signature dualist argument without mentioning Jackson’s post-1998 philosophical conversion.',
    exactDistinction:
      'By 1998–2003 ("Postscript on Qualia," "Mind and Illusion"), Frank Jackson renounced epiphenomenalism and embraced physicalist representationalism—persuaded that epiphenomenal qualia make our knowledge/reports of them causally unexplainable.',
    primarySourceDisproof:
      'Frank Jackson, "Mind and Illusion" (Royal Institute of Philosophy Supplement, 2003).',
    quickDiagnosticTest:
      'Ask: "Why did Jackson himself eventually reject Mary’s Room?" (Epiphenomenalist causal-epistemic worry + representationalism.)',
    argueToExposeIt:
      'Cite Jackson (2003) directly: the creator of Mary’s Room became a physicalist specifically over the Paradox of Phenomenal Judgment.',
  },
  {
    id: 'trap-blindsight-equals-a-without-p',
    trapName: 'The Real-Blindsight = A-Without-P Trap',
    subfield: SF.accessOverflow,
    severity: 'Lethal',
    confusedPair: 'Clinical V1 blindsight patients vs. Ned Block’s hypothetical "super-blindsight"',
    whySmartLearnersFallForIt:
      'Blindsight is the standard textbook example mentioned right next to Block’s P- vs. A-consciousness distinction.',
    exactDistinction:
      'Real clinical blindsight patients do NOT spontaneously use their blind-field information in reasoning, speech, or voluntary action—they must be *forced to guess*! Thus real blindsight lacks BOTH P-consciousness and spontaneous A-consciousness; Block invented *super-blindsight* (self-prompting spontaneous report without visual feel) to illustrate pure A-without-P.',
    primarySourceDisproof:
      'Ned Block, "On a Confusion about a Function of Consciousness" (BBS, 1995), §3 ("Blindsight vs. Super-blindsight").',
    quickDiagnosticTest:
      'Ask: "Can real patient DB spontaneously yell out \'There’s an X on my left!\' without being asked to guess?" (No!)',
    argueToExposeIt:
      'Always verify whether an example involves forced-choice guessing (real blindsight: ~P, ~A) or unprompted cognitive poise (hypothetical super-blindsight: ~P, +A).',
  },
  {
    id: 'trap-sperling-proves-long-memory',
    trapName: 'The Sperling-Equals-Working-Memory Error',
    subfield: SF.accessOverflow,
    severity: 'Classic',
    confusedPair: 'High-capacity brief iconic persistence (~300 ms) vs. durable working-memory report',
    whySmartLearnersFallForIt:
      'Because subjects report cued rows accurately, it sounds like all 12 items entered durable conscious working memory.',
    exactDistinction:
      'Whole un-cued report collapses at ~4 items; Sperling’s partial-report window decays rapidly within a few hundred milliseconds—testing precisely whether pre-bottleneck sensory iconic representations are already P-conscious (Block) or merely unconscious/gist buffers until attentional selection (Kouider/Dennett).',
    primarySourceDisproof:
      'George Sperling (1960); Ned Block (BBS, 2007).',
    quickDiagnosticTest:
      'Check what happens if the audio tone arrives 1.5 seconds *after* stimulus offset: performance drops back to the ~4-item ceiling.',
    argueToExposeIt:
      'Point out the whole point of Sperling is the *discrepancy* between whole report (~4) and cued row accuracy—not lasting multi-second memory.',
  },
  {
    id: 'trap-no-report-equals-unconscious',
    trapName: 'The No-Report = Zero-Access Misreading',
    subfield: SF.accessOverflow,
    severity: 'Subtle',
    confusedPair: 'Experimental no-report paradigms vs. proving subjects lack cognitive access or covert thought',
    whySmartLearnersFallForIt:
      'Removing button presses seems like an effortless direct window into pure un-accessed phenomenology.',
    exactDistinction:
      'No-report paradigms (Tsuchiya et al., 2015) cleanly remove overt motor execution and explicit task-reporting confounds—yet critics note passive subjects can still *covertly notice or internally think about* salient percepts, or conversely disengage into mind-wandering.',
    primarySourceDisproof:
      'Tsuchiya, Wilke, Frässle & Lamme (TiCS, 2015), Box on "Covert Monitoring and Boredom Effects."',
    quickDiagnosticTest:
      'Ask: "Does not pressing a button guarantee the prefrontal cortex didn’t notice the stimulus covertly?" (No.)',
    argueToExposeIt:
      'Acknowledge no-report paradigms eliminate *overt motor/decision confounds* while carefully distinguishing covert reflection from pure phenomenology.',
  },
  {
    id: 'trap-hot-must-be-conscious',
    trapName: 'The "HOT Requires Conscious Meta-Thought" Fallacy',
    subfield: SF.representationalHot,
    severity: 'Lethal',
    confusedPair: 'David Rosenthal’s Higher-Order Thought (HOT) vs. deliberate conscious introspection',
    whySmartLearnersFallForIt:
      '"Higher-Order Thought" sounds like explicit reflective self-scrutiny ("I am thinking about my seeing blue").',
    exactDistinction:
      'Rosenthal insists the Higher-Order Thought making a perception conscious is almost always **unconscious** itself! You only become aware of your HOT when a *third-order* thought targets it during deliberate introspection—how Rosenthal avoids infinite regress.',
    primarySourceDisproof:
      'David M. Rosenthal, Consciousness and Mind (2005), Ch. 2 ("Ordinary conscious states depend on unconscious HOTs").',
    quickDiagnosticTest:
      'Ask: "Under Rosenthal’s HOT, are you normally conscious of having the higher-order thought?" (No—only when introspecting!)',
    argueToExposeIt:
      'Remind critics that attacking HOT for making us constantly feel self-conscious attacks a strawman—the real challenge to HOT is explaining how an *unconscious* thought generates felt phenomenality.',
  },
  {
    id: 'trap-prinz-equals-gnw-or-hot',
    trapName: 'The Prinz AIR = GNW/HOT Conflation',
    subfield: SF.representationalHot,
    severity: 'Subtle',
    confusedPair: 'Jesse Prinz’s AIR Theory (Attended Intermediate-level Representations) vs. Dehaene’s GNW or Rosenthal’s HOT',
    whySmartLearnersFallForIt:
      'All three connect consciousness to attention or availability to higher cognitive systems.',
    exactDistinction:
      'Unlike Rosenthal’s HOT (requiring conceptual meta-thoughts) and Dehaene’s GNW (requiring actual prefrontal global broadcast ignition), Prinz’s AIR holds that *first-order* 2.5D sensory representations become conscious strictly when *attention* renders them *available* to working memory—without needing actual prefrontal entry or meta-representation.',
    primarySourceDisproof:
      'Jesse J. Prinz, The Conscious Brain (2012), Ch. 3–5.',
    quickDiagnosticTest:
      'Ask: "Does Prinz require conceptual higher-order thoughts or actual prefrontal P3b ignition?" (Neither—attended intermediate sensory representations poised for WM suffice.)',
    argueToExposeIt:
      'Place Prinz precisely on the map: intermediate-level FOR + attention gating = neither pure unattended Lamme/Block nor prefrontal GNW nor conceptual HOT.',
  },
  {
    id: 'trap-same-order-is-extrinsic',
    trapName: 'The Self-Representational = Extrinsic Reflection Error',
    subfield: SF.representationalHot,
    severity: 'Subtle',
    confusedPair: 'Kriegel/Zahavi same-order self-awareness vs. Brentano-dismissed second-order introspection',
    whySmartLearnersFallForIt:
      'Both talk about "self-representation" or "inner awareness."',
    exactDistinction:
      'Same-Order Self-Representationalism (Kriegel) and phenomenological pre-reflective mineness (Zahavi/Sartre) locate self-awareness *intrinsically inside the single experience itself* (focal world-content + peripheral self-intimation), explicitly rejecting two separate states (object-state + observer-state).',
    primarySourceDisproof:
      'Uriah Kriegel, Subjective Consciousness (2009); Dan Zahavi, Subjectivity and Selfhood (2005).',
    quickDiagnosticTest:
      'Check how many distinct mental states exist: HOT = 2 states (1st + 2nd); Same-Order = 1 unified self-representing state.',
    argueToExposeIt:
      'Use the candle analogy: one flame illuminates both table and itself—no second flashlight required.',
  },
  {
    id: 'trap-unfolding-vs-aaronson',
    trapName: 'The Unfolding = Aaronson Conflation',
    subfield: SF.neuroScientific,
    severity: 'Subtle',
    confusedPair: 'Scott Aaronson’s XOR-grid objection vs. Doerig et al.’s Unfolding Argument against IIT',
    whySmartLearnersFallForIt:
      'Both are famous computational critiques of Giulio Tononi’s IIT.',
    exactDistinction:
      'Aaronson’s XOR/Vandermonde grid attacks Φ’s **sufficiency** (showing dumb passive logic arrays achieve colossal Φ); Doerig’s Unfolding Argument attacks causal-structure **empirical testability via reports** (unfolding any recurrent brain into an input-output equivalent feedforward network with Φ = 0).',
    primarySourceDisproof:
      'Scott Aaronson (2014) vs. Doerig, Schurger, Hess & Herzog (Consciousness and Cognition, 2019).',
    quickDiagnosticTest:
      'Ask whether Φ in the counterexample is *astronomically huge* (Aaronson) or *strictly zero* despite identical behavior (Unfolding).',
    argueToExposeIt:
      'Pin the distinction to the scoreboard: Aaronson = huge Φ / dumb circuit; Unfolding = zero Φ / smart-talking behavioral twin.',
  },
  {
    id: 'trap-cogitate-knockout',
    trapName: 'The "COGITATE Refuted One & Proved the Other" Trap',
    subfield: SF.neuroScientific,
    severity: 'Classic',
    confusedPair: 'The nuanced mixed empirical outcomes of COGITATE vs. a total victory for either IIT or GNW',
    whySmartLearnersFallForIt:
      'Popular media headlines crave winner-take-all scientific knockouts.',
    exactDistinction:
      'COGITATE pre-registered specific opposing predictions: posterior sustained content decoding & connectivity matched key IIT expectations while challenging GNW’s predicted prefrontal offset ignition and posterior maintenance limits—yet neither theory satisfied all pre-registered tests cleanly (and prefrontal onset representations also appeared).',
    primarySourceDisproof:
      'Cogitate Consortium (Melloni, Mudrik, Pitts et al., 2023/2025).',
    quickDiagnosticTest:
      'Check whether *both* theories saw contested/falsified predictions alongside partial support. (Yes!)',
    argueToExposeIt:
      'Quote the consortium’s own adversarial discipline: pre-registered challenges exposed weaknesses in *both* GNW and IIT rather than crowning an unblemished victor.',
  },
  {
    id: 'trap-ncc-equals-theory',
    trapName: 'The "NCC = Solved Hard Problem" Trap',
    subfield: SF.neuroScientific,
    severity: 'Classic',
    confusedPair: 'Identifying a minimal Neural Correlate of Consciousness (NCC) vs. explaining why neural firing feels conscious',
    whySmartLearnersFallForIt:
      'Finding exact brain circuits switching percepts on/off feels like discovering the ultimate mechanism of consciousness.',
    exactDistinction:
      'Chalmers (2000) and Crick/Koch explicitly define an NCC as a *correlation*—minimal neural sufficiency for experience—remaining metaphysically neutral among physicalism, panpsychism, and property dualism, and not by itself closing Levine’s Explanatory Gap.',
    primarySourceDisproof:
      'David Chalmers, "What Is a Neural Correlate of Consciousness?" (2000).',
    quickDiagnosticTest:
      'Ask: "Would a property dualist or Russellian monist disagree that cortical state N reliably correlates with redness?" (Not at all!)',
    argueToExposeIt:
      'Point out correlation tells us *which neural switch tracks which percept*, never *why the switch produces subjective experience*.',
  },
  {
    id: 'trap-constitutive-equals-emergent-panpsychism',
    trapName: 'The Constitutive = Emergentist Panpsychism Mix-Up',
    subfield: SF.panpsychismMonism,
    severity: 'Subtle',
    confusedPair: 'Constitutive Russellian panpsychism vs. Emergentist panpsychism',
    whySmartLearnersFallForIt:
      'Both assign fundamental experientiality to micro-particles.',
    exactDistinction:
      'Constitutive panpsychism grounds macro-consciousness *directly* out of micro-experiences acting as categorical bases of physics (preserving causal closure while facing the Combination Problem); Emergentist panpsychism posits novel macro-laws generating new macro-subjects (dodging Combination while re-exposing itself to downward mental-causation exclusion).',
    primarySourceDisproof:
      'David Chalmers, "Panpsychism and Panprotopsychism" (2015).',
    quickDiagnosticTest:
      'Ask: "Which variant wins on mental causation yet collides head-on with Subject-Summing?" (Constitutive.)',
    argueToExposeIt:
      'Highlight the inescapable Type-F trade-off: constitutive grounding vs. macro-emergent laws.',
  },
  {
    id: 'trap-cosmopsychism-equals-theism',
    trapName: 'The Priority Cosmopsychism = Anthropomorphic Theism Trap',
    subfield: SF.panpsychismMonism,
    severity: 'Classic',
    confusedPair: 'Analytic Priority Cosmopsychism (Goff, Nagasawa) vs. personal benevolent creator God',
    whySmartLearnersFallForIt:
      'Saying "the universe itself is a conscious fundamental entity" sounds instantly like classical theology.',
    exactDistinction:
      'Priority Cosmopsychism applies Jonathan Schaffer’s mereological Priority Monism to Russellian monism—the cosmos is the intrinsic categorical bearer behind physical laws, often stripped of moral deliberation, omnibenevolence, or external creation.',
    primarySourceDisproof:
      'Philip Goff, Consciousness and Fundamental Reality (2017); Yujin Nagasawa & Khai Wager (2017).',
    quickDiagnosticTest:
      'Ask: "Does Priority Cosmopsychism require the universe to be an all-loving moral planner?" (No—many models treat cosmic consciousness as vastly non-anthropomorphic or impersonal.)',
    argueToExposeIt:
      'Separate metaphysical mereology ("whole prior to parts") from theological attributes ("omniscience/worship-worthiness").',
  },
  {
    id: 'trap-illusionism-denies-pain',
    trapName: 'The "Illusionism Says Pain Doesn’t Exist" Caricature',
    subfield: SF.illusionismTime,
    severity: 'Classic',
    confusedPair: 'Keith Frankish’s Strong Illusionism vs. absurdly denying nociception, distress, and color discrimination',
    whySmartLearnersFallForIt:
      'Saying "phenomenal consciousness is an illusion" sounds like claiming stubbing your toe causes nothing at all.',
    exactDistinction:
      'Illusionism denies only **classic intrinsic, non-functional, ineffable qualia**. Frankish insists physical **quasi-phenomenal properties**—complex sensory, attentional, affective, and evaluative brain states—are completely real and reliably tracked (albeit distorted) by introspection.',
    primarySourceDisproof:
      'Keith Frankish, "Illusionism as a Theory of Consciousness" (JCS, 2016), §2 ("Quasi-phenomenal properties").',
    quickDiagnosticTest:
      'Ask: "According to Frankish, does an illusionist still suffer real physical/cognitive distress when burned?" (Yes—quasi-phenomenal distress without magical dualist qualia.)',
    argueToExposeIt:
      'Introduce the *quasi-phenomenal* distinction immediately so debates focus on *what introspection misrepresents*, not absurd denial of pain behavior.',
  },
  {
    id: 'trap-libet-killed-agency',
    trapName: 'The "Libet Disproved All Conscious Control" Overreach',
    subfield: SF.illusionismTime,
    severity: 'Subtle',
    confusedPair: 'Libet’s early Readiness Potential timing vs. absolute denial of conscious veto or Schurger’s reinterpretation',
    whySmartLearnersFallForIt:
      'Popular summaries quote "-550 ms RP precedes -200 ms W-time!" as conclusive proof of helpless epiphenomenal puppetry.',
    exactDistinction:
      'Two critical corrections apply: (1) Benjamin Libet himself still defended a ~150 ms conscious **"veto" ("free won’t")** capable of aborting initiated impulses; (2) Aaron Schurger et al. (2012) demonstrated the classic slow RP ramp is largely a statistical artifact of averaging spontaneous neural noise right before crossing a decision threshold.',
    primarySourceDisproof:
      'Benjamin Libet (Brain, 1983); Aaron Schurger, Jacobo Sitt & Stanislas Dehaene (PNAS, 2012).',
    quickDiagnosticTest:
      'Ask: "What did Schurger’s stochastic accumulator model reveal about the pre--200 ms Readiness Potential?" (Threshold-aligned spontaneous noise averaging!)',
    argueToExposeIt:
      'Cite both Libet’s own "free won’t" veto window and Schurger’s PNAS 2012 drift-diffusion proof.',
  },
  {
    id: 'trap-advaita-maya-equals-illusionism',
    trapName: 'The "Advaita Maya = Frankish Illusionism" Inversion',
    subfield: SF.indianTraditions,
    severity: 'Lethal',
    confusedPair: 'Advaita Vedanta’s Mithya/Adhyasa (world-duality as appearance on real pure consciousness) vs. Frankish’s Strong Illusionism',
    whySmartLearnersFallForIt:
      'Both traditions famously use the word "illusion" around mind and world.',
    exactDistinction:
      'They are **diametric ontological opposites**: Frankish’s Type-A Illusionism holds dead physical brain matter is ultimate reality and *phenomenal consciousness* is an introspective illusion; Advaita Vedanta holds self-luminous pure consciousness (*Chit/Brahman*) is the sole unsublatable reality and *finite insentient separation* is illusory superimposition (*adhyasa*).',
    primarySourceDisproof:
      'Adi Shankara, Brahmasutra Bhashya (Adhyasa Bhashya) vs. Keith Frankish (2016).',
    quickDiagnosticTest:
      'Ask: "In Advaita vs. Frankish, which one survives ultimate metaphysical scrutiny—pure consciousness or non-experiential matter?"',
    argueToExposeIt:
      'Invert the contrast clearly: Frankish eliminates qualia into physical matter; Advaita dissolves apparent matter-duality into pure self-luminous consciousness.',
  },
  {
    id: 'trap-samkhya-equals-cartesian',
    trapName: 'The "Samkhya Purusha = Cartesian Thinking Ego" Trap',
    subfield: SF.indianTraditions,
    severity: 'Lethal',
    confusedPair: 'Samkhya’s contentless inactive Purusha vs. Descartes’s thinking immaterial res cogitans',
    whySmartLearnersFallForIt:
      'Both Samkhya and Descartes defend explicit substance dualism between consciousness and matter.',
    exactDistinction:
      'Descartes places thinking, judging, doubting, willing, and intellect inside the immaterial *mind* (*res cogitans*). Samkhya places ALL cognitive faculties—intellect (*buddhi*), ego-sense (*ahamkara*), sensory mind (*manas*), memory, and desire—inside physical *Prakriti*, restricting *Purusha* strictly to inactive, contentless witnessing (*chetanah*).',
    primarySourceDisproof:
      'Ishvarakrishna, Samkhyakarika vv. 17–21, 35–37; Descartes, Meditations II & VI.',
    quickDiagnosticTest:
      'Ask: "In Samkhya, does the intellect (Buddhi) belong to Purusha or Prakriti?" (Prakriti!)',
    argueToExposeIt:
      'Highlight that Samkhya draws the dualistic line *above* thought and computation—far closer to Chalmers’s Easy-vs-Hard divide than to Cartesian thinking-substance dualism.',
  },
  {
    id: 'trap-svasamvedana-equals-atman',
    trapName: 'The "Buddhist Svasamvedana = Eternal Self" Trap',
    subfield: SF.indianTraditions,
    severity: 'Subtle',
    confusedPair: 'Dignaga/Dharmakirti’s momentary reflexive Svasamvedana vs. Advaita’s permanent non-dual Atman/Sakshi',
    whySmartLearnersFallForIt:
      'Both defend *svaprakasha* (self-luminosity) against Nyaya’s second-order *anuvyavasaya*.',
    exactDistinction:
      'While Advaita defends one eternal, immutable, substantial *Atman/Sakshi* standing behind changing thoughts, Dignaga and Dharmakirti uphold Buddhist *anatman* (no-self) and *kshanikatva* (momentariness): *svasamvedana* is strictly an evanescent, moment-by-moment self-intimation of fleeting mental episodes—which Madhyamaka still rejects as reifying intrinsic essence (*svabhava*).',
    primarySourceDisproof:
      'Dharmakirti, Pramanavarttika III.320–360; Shankara, Brahmasutra Bhashya II.2.28.',
    quickDiagnosticTest:
      'Ask: "Does Dharmakirti’s svasamvedana affirm a permanent enduring self underlying moments?" (Absolutely not—each momentary cognition illuminates only itself!) ',
    argueToExposeIt:
      'Separate *epistemic self-luminosity* (shared by Advaita and Dharmakirti against Nyaya) from *metaphysical permanence* (affirmed by Advaita, denied by Dharmakirti).',
  },
];
