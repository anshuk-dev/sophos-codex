import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const SUBFIELDS: SubfieldOverview[] = [
  {
    id: 'hard-problem-modal',
    name: 'Hard Problem, Subjectivity & Modal Arguments',
    summary:
      'Foundational arguments distinguishing subjective experiential character ("what it is like") and modal anti-physicalism from functional cognitive explanation.',
    coreTension:
      'Whether an epistemic/explanatory gap and ideal zombie conceivability entail an ontological breach in physicalism or merely reflect conceptual isolation.',
    whyOftenOverlooked:
      'Learners frequently collapse Levine’s epistemic Explanatory Gap, Kripke’s rigid-designator modal argument, and Chalmers’s 2D Zombie Argument into one undifferentiated objection, or mistake "easy problems" for trivial engineering tasks.',
  },
  {
    id: 'mary-physicalism',
    name: 'Knowledge Argument & Physicalist Strategies',
    summary:
      'Jackson’s Mary’s Room thought experiment and the competing physicalist rejoinders—Ability, Acquaintance, Phenomenal Concepts, Representationalism, and Epiphenomenalism.',
    coreTension:
      'Whether Mary gains a brand-new non-physical propositional fact outside the black-and-white room or acquires a practical ability, direct acquaintance, or physical concept under a novel mode of presentation.',
    whyOftenOverlooked:
      'Many readers treat all physicalist defenses as denying Mary learns anything, missing the crucial divide between Type-A denials (Dennett’s RoboMary) and Type-B strategies (Loar, Papineau, Balog) that grant genuine propositional surprise.',
  },
  {
    id: 'access-overflow',
    name: 'Access vs. Phenomenal, Attention & Overflow',
    summary:
      'Empirical and conceptual boundaries separating felt phenomenology (P-consciousness) from cognitive availability (A-consciousness), attention, reportability, and unity.',
    coreTension:
      'Whether rich sensory experience overflows limited prefrontal working memory (Block, Sperling, Lamme) or whether unaccessed representations are mere pre-conscious gist/partial awareness (Cohen, Dennett, Kouider).',
    whyOftenOverlooked:
      'Cognitive neuroscience routinely treats verbal or button-press report as the gold standard for consciousness, obscuring how no-report paradigms, blindsight, change blindness, and split-brain dissociations complicate access.',
  },
  {
    id: 'representational-hot',
    name: 'Higher-Order, Self-Representational & First-Order Theories',
    summary:
      'Architectural models asking whether consciousness is constituted by first-order world-directed intentional content, extrinsic higher-order monitoring, or intrinsic self-representation.',
    coreTension:
      'Whether a first-order perceptual state becomes conscious only when targeted by a separate higher-order thought/perception (Rosenthal, Lycan, Carruthers), through same-order self-intimation (Kriegel, Zahavi), or directly via poised representational transparency (Dretske, Tye, Prinz).',
    whyOftenOverlooked:
      'Students often confuse Rosenthal’s assertoric non-sensory Higher-Order Thought with Armstrong/Lycan’s inner-sense perception, or assume representational "transparency" means consciousness is invisible rather than world-directed.',
  },
  {
    id: 'neuro-scientific',
    name: 'Neuroscientific Theories & Clinical Boundaries',
    summary:
      'Leading empirical theories of consciousness—Global Neuronal Workspace (GNW), Integrated Information Theory (IIT), Recurrent Processing (RPT), Interoceptive Predictive Processing—and clinical/adversarial tests.',
    coreTension:
      'Whether consciousness arises from late fronto-parietal broadcast (GNW), intrinsic posterior cortical cause-effect integration Φ (IIT), local sensory recurrence (RPT), or interoceptive active inference (Seth/Damasio/Friston).',
    whyOftenOverlooked:
      'Empirical discussions frequently conflate Neural Correlates of Consciousness (NCC) with constitutive explanations, or overlook how Aaronson’s XOR grids and Doerig et al.’s Unfolding Argument target IIT’s anti-functionalism.',
  },
  {
    id: 'panpsychism-monism',
    name: 'Panpsychism, Russellian Monism & Cosmopsychism',
    summary:
      'Metaphysical proposals slotting experiential or proto-experiential properties into the intrinsic categorical nature left unspecified by physics’ relational equations.',
    coreTension:
      'How to avoid brute ex nihilo emergence from wholly non-experiential matter without succumbing to the bottom-up Combination Problem (micropsychism) or top-down Decombination Problem (cosmopsychism).',
    whyOftenOverlooked:
      'Critics routinely caricature Russellian panpsychism as claiming rocks have human beliefs, ignoring the technical structuralist distinction between dispositional physics and intrinsic quiddities.',
  },
  {
    id: 'illusionism-time',
    name: 'Illusionism, Heterophenomenology & Temporal Consciousness',
    summary:
      'Radical Type-A physicalist accounts treating intrinsic qualia as introspective user-illusions, alongside micro-temporal paradoxes of agency and perceptual editing.',
    coreTension:
      'Whether calling phenomenal feel an "illusion" dissolves the Hard Problem into the tractable Illusion Problem (Dennett, Frankish, Graziano, Kammerer) or collapses into self-refutation because "seeming" already presupposes phenomenology.',
    whyOftenOverlooked:
      'Illusionism is often misread as denying pain or color perception altogether, rather than replacing non-functional qualia with "quasi-phenomenal" physical dispositions tracked by flawed introspective schemas.',
  },
  {
    id: 'indian-traditions',
    name: 'Indian Consciousness Traditions & Cross-Cultural Parallels',
    summary:
      'Classical South Asian analyses of pure witness consciousness (Sakshi), self-luminosity (Svaprakashatva vs. Paraprakashatva), Purusha-Prakriti reflection, Buddhist Svasamvedana, and Shaiva Prakasha-Vimarsha.',
    coreTension:
      'Whether consciousness is contentless, inactive, self-luminous witness awareness (Advaita, Samkhya), reflexive self-cognizing moments (Dignaga/Dharmakirti), dynamic self-reflective agency (Abhinavagupta), or known only via a distinct secondary cognition (Nyaya/Bhatta Mimamsa).',
    whyOftenOverlooked:
      'Analytic consciousness curricula often omit over a millennium of rigorous Sanskrit debates over infinite regress, self-luminosity, and subject-object separation that directly anticipate contemporary Higher-Order vs. Same-Order disputes.',
  },
];

export const SF = {
  hardProblemModal: SUBFIELDS[0].name,
  maryPhysicalism: SUBFIELDS[1].name,
  accessOverflow: SUBFIELDS[2].name,
  representationalHot: SUBFIELDS[3].name,
  neuroScientific: SUBFIELDS[4].name,
  panpsychismMonism: SUBFIELDS[5].name,
  illusionismTime: SUBFIELDS[6].name,
  indianTraditions: SUBFIELDS[7].name,
} as const;

export const addedPrimarySources: string[] = [
  'Saul A. Kripke, Naming and Necessity (1980)',
  'Colin McGinn, "Can We Solve the Mind-Body Problem?" (Mind, 1989)',
  'David J. Chalmers, "Consciousness and Its Place in Nature" (2003) & "The Meta-Problem of Consciousness" (JCS, 2018)',
  'Earl Conee, "Phenomenal Knowledge" (Australasian Journal of Philosophy, 1994)',
  'David Papineau, Thinking About Consciousness (2002)',
  'Katalin Balog, "In Defense of the Phenomenal Concept Strategy" (Philosophy and Phenomenological Research, 2012)',
  'Gilbert Harman, "The Intrinsic Quality of Experience" (Philosophical Perspectives, 1990)',
  'Fred Dretske, Naturalizing the Mind (1995)',
  'William G. Lycan, Consciousness and Experience (1996)',
  'Peter Carruthers, Phenomenal Consciousness: A Naturalistic Theory (2000)',
  'Uriah Kriegel, Subjective Consciousness: A Self-Representational Theory (2009)',
  'Jesse J. Prinz, The Conscious Brain: How Attention Engenders Experience (2012)',
  'Victor A. F. Lamme, "Towards a True Neural Stance on Consciousness" (Trends in Cognitive Sciences, 2006)',
  'Anil K. Seth, Being You: A New Science of Consciousness (2021) & Antonio Damasio, The Feeling of What Happens (1999)',
  'Adrien Doerig, Aaron Schurger, Kathryn Hess & Michael H. Herzog, "The Unfolding Argument" (Consciousness and Cognition, 2019)',
  'Cogitate Consortium (Melloni, Mudrik, Pitts, Tononi, Dehaene et al.), Adversarial Testing of GNW and IIT (2023/2025)',
  'Philip Goff, Consciousness and Fundamental Reality (2017) & Bertrand Russell, The Analysis of Matter (1927)',
  'Michael S. A. Graziano, Consciousness and the Social Brain (2013)',
  'Adi Shankara, Brahmasutra Bhashya (Adhyasa Bhashya) & Vidyaranya, Panchadasi (Ch. 10, Natakadipa)',
  'Ishvarakrishna, Samkhyakarika & Dignaga, Pramanasamuccaya / Dharmakirti, Pramanavarttika',
  'Utpaladeva, Ishvarapratyabhijnakarika & Abhinavagupta, Ishvarapratyabhijnavimarshini',
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Rigid Designator',
    transliteration: 'Kripkean modal rigidity',
    tradition: 'Modal Metaphysics of Mind (Kripke)',
    meaning:
      'An expression that designates the very same entity or property in every possible world where it exists; Kripke argues both "pain" and "C-fiber stimulation" are rigid designators, blocking contingent-identity escapes.',
    source: 'Saul Kripke, Naming and Necessity (1980), Lecture III',
    contrastTerm: 'Non-Rigid Flaccid Description (e.g., "the cause of wincing")',
    teachingCue:
      'Ask students: "Can pain feel painful without being pain?"—showing why "pain" lacks a contingent surface appearance separate from its essence.',
  },
  {
    term: 'Primary vs. Secondary Intension',
    transliteration: '1-intension / 2-intension (2D semantics)',
    tradition: 'Two-Dimensional Semantics (Chalmers, Jackson)',
    meaning:
      'A term’s primary intension maps epistemic scenarios ("worlds considered as actual") to reference via superficial role; its secondary intension maps counterfactual worlds ("considered as counterfactual") using actual-world essence.',
    source: 'David Chalmers, The Conscious Mind (1996) & "The Two-Dimensional Argument" (2009)',
    contrastTerm: 'A Posteriori Necessity (Water = H2O)',
    teachingCue:
      'On Twin Earth, "water" picks out XYZ under primary intension but H2O under secondary intension; for consciousness, feeling conscious IS being conscious, fusing both intensions.',
  },
  {
    term: 'Cognitive Closure',
    transliteration: 'epistemic / representational closure',
    tradition: 'Transcendental Naturalism / New Mysterianism (McGinn)',
    meaning:
      'A mind type M is cognitively closed with respect to a property P if the concept-forming procedures available to M cannot grasp P, even though P is wholly natural.',
    source: 'Colin McGinn, "Can We Solve the Mind-Body Problem?" (1989)',
    contrastTerm: 'Ontological Non-Physicalism / Supernatural Dualism',
    teachingCue:
      'Use McGinn’s analogy: a dog’s brain is fully natural yet cognitively closed to prime number theory; human brains may be naturalistically closed to the psychophysical link P.',
  },
  {
    term: 'Phenomenal Concept',
    transliteration: 'recognitional / quotational first-person concept',
    tradition: 'Type-B Physicalism (Loar, Papineau, Balog)',
    meaning:
      'A conceptually isolated, direct first-person concept acquired through experiencing a mental state, referring to the exact same brain state as neuroscientific concepts without a priori semantic overlap.',
    source: 'Brian Loar, "Phenomenal States" (1990/1997); Katalin Balog (2012)',
    contrastTerm: 'Theoretical / Functional-Physical Concept (e.g., "V4 firing")',
    teachingCue:
      'Compare "Cicero = Tully" or a sample-quoting stamp: one brain state can be thought of both from outside (scan) and by directly instantiating it in thought.',
  },
  {
    term: 'Epistemic Self-Stultification',
    transliteration: 'paradox of phenomenal judgment',
    tradition: 'Philosophy of Mind (Chalmers, Jackson, Shoemaker)',
    meaning:
      'The objection that if qualia are causally inert (epiphenomenal), then our beliefs, memories, and spoken reports about qualia are caused solely by physical brain events and cannot be reliably anchored to qualia themselves.',
    source: 'David Chalmers, The Conscious Mind (1996), Ch. 5',
    contrastTerm: 'Interactionist Dualism / Physicalist Representationalism',
    teachingCue:
      'Ask: "If a zombie writes the exact same paper claiming qualia exist, how do your qualia justify your belief more than the zombie’s?"',
  },
  {
    term: 'Phenomenal Overflow',
    transliteration: 'P > A capacity overflow',
    tradition: 'Empirical Philosophy of Perception (Block)',
    meaning:
      'The hypothesis that sensory phenomenal consciousness has higher representational bandwidth and detail (e.g., all 12 items in a Sperling grid) than prefrontal working-memory cognitive access can report (~4 items).',
    source: 'Ned Block, Behavioral and Brain Sciences (2007)',
    contrastTerm: 'Partial Awareness / Fridge-Light Illusion (Kouider, Dennett)',
    teachingCue:
      'Show a 3x4 grid flash: observers feel they saw every letter vividly, yet report drops to 4 unless a post-cue selects one row.',
  },
  {
    term: 'Blindsight',
    transliteration: 'striate-lesion residual visual discrimination',
    tradition: 'Neuropsychology (Weiskrantz, Pöppel)',
    meaning:
      'A clinical syndrome caused by primary visual cortex (V1) damage where patients deny consciously seeing stimuli in their blind scotoma yet perform reliably above chance when forced to guess location, orientation, or motion.',
    source: 'Lawrence Weiskrantz, Blindsight: A Case Study and Implications (1986)',
    contrastTerm: 'Super-Blindsight (hypothetical unprompted A-without-P)',
    teachingCue:
      'Distinguish real patients (who require forced guessing, lacking both P and spontaneous A) from Block’s hypothetical "super-blindsight" thought experiment.',
  },
  {
    term: 'Transparency of Experience',
    transliteration: 'diaphanousness (G.E. Moore -> Harman/Tye)',
    tradition: 'First-Order Representationalism (Harman, Tye, Dretske)',
    meaning:
      'The phenomenological claim that when one tries to attend introspectively to an experience itself, one sees right through it to the apparent external worldly properties represented, discovering no intrinsic "mental paint."',
    source: 'Gilbert Harman (1990); Michael Tye, Ten Problems of Consciousness (1995)',
    contrastTerm: 'Mental Paint / Mental Latex (Ned Block)',
    teachingCue:
      'Compare looking through clean glass at a blue ocean: focusing on "the blueness of the experience" only presents the blue of the water, not paint on the glass.',
  },
  {
    term: 'Transitivity Principle',
    transliteration: 'transitive state-consciousness criterion',
    tradition: 'Higher-Order Theories (Rosenthal)',
    meaning:
      'The thesis that a mental state is conscious if and only if the subject is aware (in a suitably non-inferential way) of being in that mental state.',
    source: 'David Rosenthal, Consciousness and Mind (2005)',
    contrastTerm: 'First-Order Intransitive Consciousness (Dretske, Block)',
    teachingCue:
      'Contrast "being conscious OF a red apple" (transitive object awareness) with "a conscious state" (requiring awareness OF the mental state itself).',
  },
  {
    term: 'Pre-Reflective Self-Awareness',
    transliteration: 'for-me-ness / tacit mineness',
    tradition: 'Same-Order & Phenomenological Consciousness (Zahavi, Kriegel, Sartre)',
    meaning:
      'An intrinsic, non-objectifying self-familiarity built directly into every conscious experience itself, without requiring a separate higher-order reflection or meta-thought.',
    source: 'Dan Zahavi, Subjectivity and Selfhood (2005); Uriah Kriegel (2009)',
    contrastTerm: 'Reflective / Extrinsic Higher-Order Thought (Rosenthal)',
    teachingCue:
      'If state B makes state A conscious, what makes B conscious? Pre-reflective awareness stops the regress inside a single unified experience.',
  },
  {
    term: 'Global Ignition',
    transliteration: 'nonlinear fronto-parietal reverberation',
    tradition: 'Global Neuronal Workspace (Dehaene, Changeux)',
    meaning:
      'A sudden, all-or-none transition ~250–300 ms post-stimulus in which local sensory activation triggers sustained bidirectional amplification across prefrontal and parietal long-range pyramidal networks.',
    source: 'Stanislas Dehaene, Consciousness and the Brain (2014)',
    contrastTerm: 'Localized Posterior Recurrent Loops (Lamme RPT)',
    teachingCue:
      'Contrast a spark dying inside visual cortex (subliminal masking) with a wildfire jumping across long-range fronto-parietal highways.',
  },
  {
    term: 'Perturbational Complexity Index (PCI)',
    transliteration: 'TMS-EEG algorithmic complexity metric',
    tradition: 'Empirical IIT Neuroscience (Casali, Massimini, Tononi)',
    meaning:
      'A quantitative bedside index measuring the spatiotemporal Lempel-Ziv compressibility of cortical EEG responses following a direct transcranial magnetic stimulation (TMS) pulse, distinguishing conscious wakefulness/REM from NREM sleep and anesthesia.',
    source: 'Casali, Gosseries, Rosanova, Boly, Sarasso, Casali, Casarotto, Bruno, Laureys, Tononi & Massimini (2013)',
    contrastTerm: 'Behavioral Responsiveness / Glasgow Coma Scale',
    teachingCue:
      'Bang the cortical bell with TMS: an unconscious brain replies with either silence or a simple local echo (low PCI), while a conscious brain produces a rich yet integrated symphony (high PCI).',
  },
  {
    term: 'Recurrent Processing (RPT)',
    transliteration: 'feedback / re-entrant cortical loops',
    tradition: 'Neuroscience of Visual Consciousness (Victor Lamme)',
    meaning:
      'The hypothesis that horizontal and top-down feedback loops within sensory areas (e.g., V4/IT back to V1) suffice for phenomenal experience prior to and independently of prefrontal attentional access.',
    source: 'Victor Lamme, "Towards a True Neural Stance on Consciousness" (2006)',
    contrastTerm: 'Pure Feedforward Sweep (unconscious) & Global Ignition (GNW)',
    teachingCue:
      'Map three neural stages: (1) fast feedforward sweep = unconscious; (2) local sensory recurrence = phenomenal feel; (3) global fronto-parietal recurrence = verbal report.',
  },
  {
    term: 'Interoceptive Predictive Processing',
    transliteration: 'controlled hallucination & Beast Machine',
    tradition: 'Computational Neurobiology of Consciousness (Seth, Friston, Damasio)',
    meaning:
      'The framework treating conscious perception and selfhood as Bayesian predictive inference ("controlled hallucinations") fundamentally anchored in homeostatic regulation of the living physiological body.',
    source: 'Anil Seth, Being You (2021); Antonio Damasio (1999); Karl Friston (2010)',
    contrastTerm: 'Disembodied Silicon Computation / Passive Feedforward Feature Detection',
    teachingCue:
      'Ask: "Why do we feel alive and real rather than like data streams?"—Seth answers that consciousness exists primarily to keep a meat-body alive through interoceptive prediction.',
  },
  {
    term: 'Quiddity',
    transliteration: 'intrinsic categorical nature',
    tradition: 'Russellian Monism (Russell, Chalmers, Goff)',
    meaning:
      'The intrinsic, non-relational "what-something-is-in-itself" property that grounds and plays the causal-dispositional roles described mathematically by physics (e.g., mass or charge).',
    source: 'Bertrand Russell, The Analysis of Matter (1927); David Chalmers (2015)',
    contrastTerm: 'Pure Structural-Dispositional Profile (Dispositional Essentialism)',
    teachingCue:
      'Physics tells us what a chess piece can *do* (moves); quiddity asks what the piece is *carved out of* (wood, ivory, or proto-experience).',
  },
  {
    term: 'Combination Problem',
    transliteration: 'subject-summing, quality-palette & grain puzzles',
    tradition: 'Critique of Constitutive Panpsychism (James, Chalmers)',
    meaning:
      'The challenge explaining how microscopic experiential subjects, micro-qualities, and simple micro-structures combine to constitute unified, rich, macro-phenomenal human consciousness.',
    source: 'William James, Principles of Psychology (1890), Ch. VI; David Chalmers (2016)',
    contrastTerm: 'Decombination Problem (Cosmopsychism)',
    teachingCue:
      'Put 100 people in a room each feeling one toothache; no 101st super-mind automatically feels all 100 pains at once.',
  },
  {
    term: 'Heterophenomenology',
    transliteration: 'third-person neutral phenomenology of subjects’ beliefs',
    tradition: 'Cognitive Philosophy (Dennett)',
    meaning:
      'Dennett’s scientific method of cataloguing a subject’s verbal reports and behaviors charitably as an "as-if" fictional text—treating what subjects *believe* they experience as authoritative data without assuming those beliefs accurately mirror inner non-physical qualia.',
    source: 'Daniel Dennett, Consciousness Explained (1991), Ch. 4',
    contrastTerm: 'Autophenomenology / First-Person Introspective Infallibility',
    teachingCue:
      'Study subjects’ consciousness the way an anthropologist studies a believer’s account of a tribal deity: take their testimony seriously as data about their beliefs, neutral on whether the deity literally exists.',
  },
  {
    term: 'Sakshi-Chaitanya',
    transliteration: 'sākṣī-caitanya (witness consciousness)',
    tradition: 'Advaita Vedanta (Shankara, Vidyaranya)',
    meaning:
      'The unchanging, non-agentive, self-luminous awareness that silently illuminates waking, dreaming, and deep sleep—as well as every mental modification (vritti)—without itself undergoing change.',
    source: 'Vidyaranya, Panchadasi (Ch. 10, Natakadipa); Adi Shankara, Upadeshasahasri',
    contrastTerm: 'Antahkarana-Vritti (changing mental modification / cognitive state)',
    teachingCue:
      'Use Vidyaranya’s theater-lamp simile: the overhead stage lamp shines indifferently on the dancing actors, the audience, and the empty stage after everyone leaves.',
  },
  {
    term: 'Svaprakashatva vs. Paraprakashatva',
    transliteration: 'svaprakāśatva vs. paraprakāśatva (self- vs. other-illumination)',
    tradition: 'Classical Indian Epistemology & Consciousness Debates (Advaita/Yogacara vs. Nyaya/Mimamsa)',
    meaning:
      'The dispute over whether consciousness illuminates itself directly in the very act of arising (svaprakasha, like a lamp) or requires a distinct second-order mental cognition (anuvyavasaya) or inference to become known (paraprakasha, like a pot lit by a lamp).',
    source: 'Citsukha, Tattvapradipika; Gangesha, Tattvacintamani; Shankara, Brahmasutra Bhashya',
    contrastTerm: 'Analytic Same-Order Self-Awareness vs. Higher-Order Thought (HOT)',
    teachingCue:
      'This ancient Indian debate directly mirrors Kriegel/Zahavi (same-order self-luminosity) against Rosenthal (second-order thought illuminating an unconscious first state)!',
  },
  {
    term: 'Svasamvedana / Prakasha-Vimarsha',
    transliteration: 'svasaṃvedana (Dignaga) / prakāśa-vimarśa (Kashmir Shaivism)',
    tradition: 'Buddhist Pramana & Pratyabhijna Shaivism',
    meaning:
      'Svasamvedana is Dignaga/Dharmakirti’s thesis that every momentary cognition reflexively intuits itself alongside its object; Kashmir Shaivism adds Vimarsha (dynamic self-reflective awareness and creative freedom) to static Prakasha (luminosity).',
    source: 'Dignaga, Pramanasamuccaya I.9–12; Abhinavagupta, Ishvarapratyabhijnavimarshini',
    contrastTerm: 'Purely Passive Advaita Sakshi or Madhyamaka Rejection of Self-Awareness',
    teachingCue:
      'Abhinavagupta challenges Advaita: sheer passive light (prakasha) without active self-knowing resonance (vimarsha) would be an inert mirror, not living consciousness.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // =========================================================================
  // 1. Hard Problem, Subjectivity & Modal Arguments (5 concepts)
  // =========================================================================
  {
    id: 'kripke-modal-argument',
    name: 'Kripke’s Rigid Designator Argument Against Identity Theory',
    tier: 'Intermediate',
    subfield: SF.hardProblemModal,
    definition:
      'Saul Kripke’s modal argument that if "pain" and "C-fiber firing" are both rigid designators naming the same essence in every possible world, their identity must be metaphysically necessary—yet unlike "heat = molecular motion," we cannot explain away the apparent contingency of pain without C-fiber firing.',
    intuitiveAnalogy:
      'You can imagine feeling heat-sensations without molecular kinetic energy because "heat" picks out molecules via an intermediate sensory appearance; you cannot separate "pain" from "feeling like pain," because feeling painful IS pain.',
    mechanism:
      'For natural-kind identities like "heat = mean molecular kinetic energy," apparent contingency arises because we imagine an epistemic counterpart world where something *else* causes our heat-feeling. For pain, any state *feeling* like pain *is* pain, leaving no intermediate appearance to absorb the conceivability of C-fibers occurring without pain.',
    nuanceAndEdgeCases:
      'Kripke did not embrace full property-dualist panpsychism or build 2D semantics; his argument targets strict type-identity materialism (Smart/Place) by showing its standard "water = H2O" modal defense fails for phenomenal states.',
    argueAndTeachPlaybook:
      'When someone says "Pain = brain firing is just an empirical discovery like Water = H2O," ask them: "Could something feel exactly like Water yet not be H2O? Yes, XYZ. Could something feel exactly like Pain yet not be Pain? No—that breaks the asymmetry."',
    linkedConceptIds: ['nagel-bat-subjectivity', 'chalmers-hard-problem', 'modal-argument-2d-semantics'],
    linkedSuiteIds: ['philosophy-of-mind', 'metaphysics', 'recent-philosophy'],
    primarySource: 'Saul A. Kripke, Naming and Necessity (1980), Lecture III',
    recallAnchor: 'Heat has an appearance separate from molecular motion; pain’s appearance IS pain.',
  },
  {
    id: 'modal-argument-2d-semantics',
    name: 'Two-Dimensional Semantics & Zombie Conceivability',
    tier: 'Expert',
    subfield: SF.hardProblemModal,
    definition:
      'David Chalmers’s formal semantic machinery distinguishing a term’s primary intension (epistemic referent across worlds considered as actual) from its secondary intension (metaphysical referent across counterfactual worlds) to bridge ideal zombie conceivability to metaphysical possibility.',
    intuitiveAnalogy:
      'Like evaluating a map twice: first asking "What country does this compass needle point to if I am actually living there?" (1-intension) vs. "Knowing I live in Canada, which country does \'my home\' pick out in alternate histories?" (2-intension).',
    mechanism:
      'Normally, conceiving P & ~Q (e.g., water without H2O) yields only 1-possibility (watery XYZ), not 2-possibility (real water without H2O). Chalmers argues fundamental physical micro-concepts and phenomenal concepts ("pain") lack diverging primary/secondary intensions, so 1-possibility of a zombie world (P & ~Q) entails 2-possibility—unless Russellian categorical properties are hidden behind physical primary intensions.',
    nuanceAndEdgeCases:
      'Notice Chalmers’s vital escape hatch: if fundamental physics terms have structural primary intensions whose secondary intensions point to intrinsic Russellian categorical grounds (Type-F), then zombies are 1-possible (purely structural duplicates lack consciousness) while 2-impossible (true intrinsic physical duplicates include proto-consciousness).',
    argueAndTeachPlaybook:
      'Show advanced students why Chalmers isn’t blindly conflating conceivability with possibility: he agrees "Hesperus ≠ Phosphorus" is conceivable in a loose sense, and builds 2D semantics precisely to separate deceptive conceivability from rock-bottom zombie conceivability.',
    linkedConceptIds: ['chalmers-hard-problem', 'kripke-modal-argument', 'chalmers-type-a-f-taxonomy', 'russell-eddington-quiddity-structuralism'],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy', 'logic'],
    primarySource: 'David J. Chalmers, "The Two-Dimensional Argument Against Materialism" (2009)',
    recallAnchor: '1-possibility = epistemic scenario; coinciding 1- & 2-intensions force 2-possibility unless Russellian grounds intervene.',
  },
  {
    id: 'chalmers-type-a-f-taxonomy',
    name: 'Chalmers’s Type-A through Type-F Metaphysical Taxonomy',
    tier: 'Intermediate',
    subfield: SF.hardProblemModal,
    definition:
      'The standard six-part classification of positions on the mind-body problem sorted by how each responds to the epistemic gap and ontological anti-physicalism.',
    intuitiveAnalogy:
      'A six-lane highway interchange facing a canyon: Lane A claims there is no canyon; Lane B says the canyon is only in our eyesight; Lane C waits for a better bridge; Lanes D and E build dualistic helicopters; Lane F discovers the ground underneath both sides is experiential bedrock.',
    mechanism:
      'Type-A (Dennett, Frankish, Ryle) denies any epistemic gap; Type-B (Loar, Papineau, Block, Tye) grants an epistemic gap/zombie conceivability while claiming a posteriori physical identity; Type-C (Nagel, McGinn-adjacent) holds the gap is currently unbridgeable only due to conceptual/scientific incompleteness; Type-D (Eccles, Swinburne) posits interactionist dualism; Type-E (Huxley, early Jackson) adopts epiphenomenalism; Type-F (Russell, Strawson, Chalmers) adopts Russellian monism/panpsychism.',
    nuanceAndEdgeCases:
      'Chalmers argues Type-C is unstable: once a future science remains strictly structural-dynamical, it stays vulnerable to zombies (collapsing into D/E/F) unless it radically changes our concept of matter itself (Type-F) or dissolves qualia (Type-A).',
    argueAndTeachPlaybook:
      'Use A-B-C-D-E-F as the first diagnostic sorting tool in any seminar debate: never argue against a Type-B physicalist using arguments designed for Type-A illusionists.',
    linkedConceptIds: ['chalmers-hard-problem', 'phenomenal-concept-strategy', 'frankish-dennett-illusionism', 'strawson-panpsychism'],
    linkedSuiteIds: ['philosophy-of-mind', 'metaphysics'],
    primarySource: 'David J. Chalmers, "Consciousness and Its Place in Nature" (2003)',
    recallAnchor: 'A: no gap; B: epistemic gap only; C: future conceptual bridge; D: interaction; E: epiphenomenal; F: Russellian monism.',
  },
  {
    id: 'mcginn-cognitive-closure',
    name: 'New Mysterianism & Cognitive Closure (McGinn)',
    tier: 'Advanced',
    subfield: SF.hardProblemModal,
    definition:
      'Colin McGinn’s Transcendental Naturalism: consciousness arises through an entirely natural physical property P of brains, yet human minds are constitutionally "cognitively closed" to forming the bridging concept connecting spatial neural tissue to non-spatial subjective experience.',
    intuitiveAnalogy:
      'Just as human eyes lack infrared perception and a monkey’s cortex cannot grasp quantum field equations, human concept-formation splits cleanly into spatial perception (outer brain) and non-spatial introspection (inner qualia) with no shared mental bridge.',
    mechanism:
      'We have only two epistemic routes to mind-brain phenomena: introspection (which reveals subjective feel without neural geometry) and perceptual-scientific observation (which reveals spatial neural geometry without subjective feel). Because neither faculty nor constructive inference from spatial concepts can generate property P, the explanatory gap is permanent for humans—not supernatural in nature.',
    nuanceAndEdgeCases:
      'Crucially, McGinn is NOT an ontological dualist or mystic; he stresses consciousness is as natural as photosynthesis, only epistemically inaccessible to our species’ evolutionary architecture. Critics (Dennett, Flanagan) counter that cognitive closure assumes too early that no indirect conceptual revolution can ever bridge introspection and neuroscience.',
    argueAndTeachPlaybook:
      'Clarify the frequent misreading: "Mysterian" does NOT mean "magic" or "divine miracle"—it means naturalistic realism paired with evolutionary epistemic humility.',
    linkedConceptIds: ['nagel-bat-subjectivity', 'chalmers-hard-problem', 'chalmers-type-a-f-taxonomy'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-mind', 'cognitive-science'],
    primarySource: 'Colin McGinn, "Can We Solve the Mind-Body Problem?" (Mind, 1989)',
    recallAnchor: '100% natural in reality, permanently ungraspable by our spatial/introspective human faculties.',
  },
  {
    id: 'meta-problem-of-consciousness',
    name: 'The Meta-Problem of Consciousness & Problem Reports',
    tier: 'Expert',
    subfield: SF.hardProblemModal,
    definition:
      'David Chalmers’s research program investigating why physical human beings systematically believe, judge, and utter "problem reports" claiming consciousness feels non-physical, mysterious, and hard to explain.',
    intuitiveAnalogy:
      'Instead of asking directly whether ghosts exist, ask why a camera lens reliably produces glowing orbs in photographs—because every scientist, believer or skeptic, agrees the orbs on film have a purely optical explanation.',
    mechanism:
      'Because vocalizations, essays, and beliefs ("Consciousness is hard!") are physical-behavioral facts, even physicalists and illusionists owe a topic-neutral explanation of the cognitive mechanisms generating problem intuitions—such as introspective opacity, primitive concepts of sensory qualities, and phenomenal self-models. Realists can then test whether solving the meta-problem *debunks* (illusionism) or *tracks* (realism) actual phenomenal states.',
    nuanceAndEdgeCases:
      'The meta-problem reveals an awkward asymmetry for Type-B physicalists: if purely physical cognitive mechanisms (also shared by zombies!) explain why we find consciousness non-physical and mysterious, why invoke real phenomenal states as the cause of our problem intuitions at all?',
    argueAndTeachPlaybook:
      'Frame the Meta-Problem as the peace treaty between Chalmers and Frankish: both can collaborate scientifically on *why humans think qualia are mysterious* before fighting over whether qualia actually exist.',
    linkedConceptIds: ['chalmers-hard-problem', 'frankish-dennett-illusionism', 'frankish-quasi-phenomenal-illusion-problem', 'phenomenal-concept-strategy'],
    linkedSuiteIds: ['cognitive-science', 'philosophy-of-mind'],
    primarySource: 'David J. Chalmers, "The Meta-Problem of Consciousness" (JCS, 2018)',
    recallAnchor: 'Explain why brains *say* consciousness is hard—topic-neutral battleground between Illusionism and Realism.',
  },

  // =========================================================================
  // 2. Knowledge Argument & Physicalist Strategies (5 concepts)
  // =========================================================================
  {
    id: 'ability-vs-acquaintance-hypothesis',
    name: 'Ability Hypothesis (Lewis/Nemirow) vs. Acquaintance Hypothesis (Conee)',
    tier: 'Basic',
    subfield: SF.maryPhysicalism,
    definition:
      'Two classical non-propositional physicalist replies to Mary’s Room: Lewis and Nemirow reduce knowing what an experience is like to practical skills (knowing-how), while Earl Conee reduces it to direct non-propositional acquaintance with a physical brain state.',
    intuitiveAnalogy:
      'Ability Hypothesis says Mary is like someone who read every physics manual on swimming yet only gains motor know-how upon jumping in the pool; Acquaintance Hypothesis says she already knew the city map and now meets the city in person.',
    mechanism:
      'Under Lewis/Nemirow, Mary acquires abilities to imagine, recognize, and remember red—none of which constitute new *factual* ("knowing-that") knowledge. Under Conee, knowing what red looks like requires "knowing X" (objectual acquaintance with a brain/experience state) rather than knowing a new propositional truth or gaining a skill (since someone paralyzed or lacking color-imagination could still know what red is like while experiencing it!).',
    nuanceAndEdgeCases:
      'Conee’s counterexample (someone unable to *remember* or *visualize* red later still knows what red feels like *while looking at it*) decisively undercuts strict Ability accounts, yet realists (Alter, Gertler) respond that Mary still learns new indexical *facts* ("So *this* is what others see!").',
    argueAndTeachPlaybook:
      'Use Ryle’s "knowing-that vs. knowing-how" to explain Lewis, then introduce Conee’s "non-imaging subject" thought experiment to show why acquaintance improves on pure abilities.',
    linkedConceptIds: ['jackson-knowledge-argument', 'phenomenal-concept-strategy', 'robomary-and-nida-rumelin-marianna'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-mind'],
    primarySource: 'David Lewis, "What Experience Teaches" (1988); Earl Conee, "Phenomenal Knowledge" (1994)',
    recallAnchor: 'Lewis = know-how skills; Conee = direct non-propositional acquaintance ("meeting" the brain state).',
  },
  {
    id: 'phenomenal-concept-strategy',
    name: 'Phenomenal Concept Strategy (Loar, Papineau & Perry)',
    tier: 'Intermediate',
    subfield: SF.maryPhysicalism,
    definition:
      'The leading Type-B physicalist defense holding that Mary gains genuinely new propositional thoughts upon seeing red, not by discovering a new non-physical property, but by grasping an already-known physical brain property via a brand-new, conceptually isolated first-person phenomenal concept.',
    intuitiveAnalogy:
      'Knowing "Hesperus shines in the evening" and "Phosphorus shines in the morning" gives two genuinely informative thoughts about the single physical planet Venus; similarly, "C-fibers firing" and "this pain feel" are two disconnected ways of thinking about one neural event.',
    mechanism:
      'Loar characterizes phenomenal concepts as "recognitional concepts" triggered directly by internal experiences without relying on contingent descriptive appearances; Papineau models them as "quotational-indexical" concepts that incorporate an experience-sample; Perry frames them within "antecedent physicalism" using reflexive indexicals. Because they share no a priori inferential links with third-person neuroscientific concepts, the explanatory gap is purely conceptual.',
    nuanceAndEdgeCases:
      'Chalmers’s Master Argument tests whether phenomenal concepts themselves are physically explainable: if zombies also share physically explainable recognitional concepts without feeling anything, those concepts seem insufficient to explain *our* substantive explanatory gap.',
    argueAndTeachPlaybook:
      'Emphasize the Fregean sense/reference distinction: Mary gains a new *sense* (mode of presentation), NOT a new ontological *referent*—keeping Type-B physicalism intact.',
    linkedConceptIds: ['jackson-knowledge-argument', 'chalmers-type-a-f-taxonomy', 'balog-constitutional-quotationalism', 'kripke-modal-argument'],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology', 'recent-philosophy'],
    primarySource: 'Brian Loar, "Phenomenal States" (1990/1997); David Papineau (2002); John Perry (2001)',
    recallAnchor: 'New Fregean concept, old physical brain referent—conceptual isolation creates the illusion of an ontological gap.',
  },
  {
    id: 'balog-constitutional-quotationalism',
    name: 'Balog’s Constitutional Account of Phenomenal Concepts',
    tier: 'Expert',
    subfield: SF.maryPhysicalism,
    definition:
      'Katalin Balog’s refinement of the Phenomenal Concept Strategy arguing that a token phenomenal concept literally incorporates the physical phenomenal state it refers to as its own constitutive mode of presentation.',
    intuitiveAnalogy:
      'Instead of describing a red swatch with the words "700 nm reflectance," a constitutional concept glues an actual tiny piece of the red fabric directly inside the dictionary entry as the symbol itself.',
    mechanism:
      'Because a phenomenal concept token uses a concrete neural-experience state itself as part of its conceptual vehicle, instantiating the concept guarantees acquaintance with its referent—explaining why phenomenal concepts feel peculiarly "direct" and "revealing" (yielding the Antipathic Fallacy/Explanatory Gap) compared to purely descriptive brain-scan concepts, while remaining 100% physical.',
    nuanceAndEdgeCases:
      'Critics (Chalmers, Goff) press whether the constitutional physical token *reveals* the essence of the brain state or only *contains* a physical state whose qualitative essence remains hidden; if it reveals essence, how does a zombie token reveal nothing?',
    argueAndTeachPlaybook:
      'Pair Balog with Papineau’s quotational account to show the strongest contemporary version of Type-B physicalism: concepts that *contain* their own neural referents.',
    linkedConceptIds: ['phenomenal-concept-strategy', 'jackson-knowledge-argument', 'meta-problem-of-consciousness'],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology'],
    primarySource: 'Katalin Balog, "In Defense of the Phenomenal Concept Strategy" (2012)',
    recallAnchor: 'Concept token literally incorporates the brain state itself as its mode of presentation.',
  },
  {
    id: 'epiphenomenalism-phenomenal-judgment',
    name: 'Epiphenomenalism & The Paradox of Phenomenal Judgment',
    tier: 'Advanced',
    subfield: SF.maryPhysicalism,
    definition:
      'The Type-E dualist thesis (T.H. Huxley, early Jackson) that physical brain activity causes non-physical qualia which exert zero causal power back onto the physical world—and the resulting epistemological crisis of how we can know or speak about causally impotent qualia.',
    intuitiveAnalogy:
      'Like the steam whistle on a locomotive (Huxley’s metaphor): the engine’s boiler produces the whistle’s sound, yet the whistle’s sound does nothing to turn the train’s wheels—Wait: if the whistle never touched the driver’s ears or logs, how did the train’s logbook accurately record the whistle?',
    mechanism:
      'By keeping qualia causally inert, epiphenomenalism respects the Causal Closure of the Physical (unlike Cartesian interactionism). Yet Chalmers notes the Paradox of Phenomenal Judgment: my vocal cords saying "I feel pain!" are physically caused solely by neural firing, not by the epiphenomenal quale—making our beliefs about qualia seem detached from qualia unless acquaintance or nomological correlation restores reliability.',
    nuanceAndEdgeCases:
      'Early Jackson (1982) boldly bit the bullet on epiphenomenalism via evolutionary "by-products" (like polar bears’ heavy coats having warmth as an advantage and weight as an unavoidable side-effect), before ultimately abandoning epiphenomenalism in 1998–2003 specifically because causal isolation makes phenomenal knowledge inexplicable.',
    argueAndTeachPlaybook:
      'Walk students through the historical arc: Causal Closure pushes dualists into Epiphenomenalism -> Epiphenomenalism triggers the Self-Stultification Paradox -> pushing Jackson to Representationalism and others to Russellian Monism.',
    linkedConceptIds: ['jackson-knowledge-argument', 'chalmers-type-a-f-taxonomy', 'constitutive-vs-emergent-panpsychism'],
    linkedSuiteIds: ['philosophy-of-mind', 'metaphysics'],
    primarySource: 'Frank Jackson, "Epiphenomenal Qualia" (1982); David Chalmers, The Conscious Mind (1996), Ch. 5',
    recallAnchor: 'Respects physical causal closure at the cost of making talk about qualia causally decoupled from qualia.',
  },
  {
    id: 'robomary-and-nida-rumelin-marianna',
    name: 'Dennett’s RoboMary & Nida-Rümelin’s Marianna',
    tier: 'Advanced',
    subfield: SF.maryPhysicalism,
    definition:
      'Two opposing refinements of Mary’s Room: Dennett’s Type-A "RoboMary" argues complete physical knowledge lets Mary simulate and predict her own red-brain reaction beforehand (no surprise!), whereas Martine Nida-Rümelin’s "Marianna" isolates pure phenomenal *knowledge* from phenomenal *belief* before naming.',
    intuitiveAnalogy:
      'Dennett shows Mary a blue banana outside and watches her instantly shout "You painted that banana blue!" because her physical brain model already predicts exactly which V4 activation corresponds to yellow; Nida-Rümelin shows Marianna colored slides without telling her which physical colors correspond to which everyday color words.',
    mechanism:
      'In Dennett’s "Blue Banana" twist, physical omniscience includes exact knowledge of how *her own* visual system reacts to color wavelengths, so she refuses to be tricked; Nida-Rümelin isolates non-linguistic phenomenal beliefs ("this is like *that*") from descriptive facts ("skies look this way"), arguing Marianna acquires genuine factual truth-evaluable beliefs even before learning the word "blue."',
    nuanceAndEdgeCases:
      'Realists object to RoboMary that Dennett’s Mary merely updates internal software registers, smuggling in Type-A denial of qualia; meanwhile Marianna challenges Lewis’s Ability Hypothesis because Marianna has full color abilities yet still lacks the factual knowledge of *which* color is called "red" vs "blue."',
    argueAndTeachPlaybook:
      'Use the Blue Banana trick as an unforgettable classroom hook: "Could an omniscient neuroscientist actually be fooled by a blue banana?"—then show why Nida-Rümelin still presses physicalists on factual uncertainty.',
    linkedConceptIds: ['jackson-knowledge-argument', 'ability-vs-acquaintance-hypothesis', 'frankish-dennett-illusionism'],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology'],
    primarySource: 'Daniel Dennett, "What RoboMary Doesn’t Know" (2006); Martine Nida-Rümelin (1995/1998)',
    recallAnchor: 'Dennett’s Blue Banana denies surprise (Type-A); Nida-Rümelin’s Marianna separates phenomenal belief from color naming.',
  },

  // =========================================================================
  // 3. Access vs. Phenomenal, Attention & Overflow (5 concepts)
  // =========================================================================
  {
    id: 'sperling-overflow-vs-partial-awareness',
    name: 'Sperling Overflow vs. Partial Awareness (Kouider / Phillips)',
    tier: 'Intermediate',
    subfield: SF.accessOverflow,
    definition:
      'The empirical showdown over George Sperling’s 12-letter partial-report grid: Ned Block sees high-capacity visual P-consciousness overflowing 4-item working-memory A-access, whereas Kouider, Dennett, and Phillips deny all 12 identities are simultaneously consciously determinate.',
    intuitiveAnalogy:
      'Look briefly at a crowded bookshelf: it feels like you consciously see every spine title simultaneously, yet maybe your visual system only constructs crisp generic "book-texture" plus 3–4 focal titles until attention zooms in.',
    mechanism:
      'Sperling flashed 3x4 letter arrays for ~50 ms; subjects report ~4 letters in whole report yet nearly 100% of whichever row a post-stimulus tone cues. Block infers all 12 were phenomenally conscious in visual cortex prior to prefrontal selection. Kouider’s Partial Awareness Hypothesis counters that subjects have only degraded low-level features ("letter shapes") consciously, with post-cue attention elevating unconscious high-level identity fragments; Ian Phillips adds that post-cue selection can operate backward over pre-conscious iconic persistence.',
    nuanceAndEdgeCases:
      'Cohen and Dennett (2011) push a methodological dilemma: any empirical claim about *unaccessed* P-consciousness in principle cannot be verified by subject report, making overflow untestable unless neural signatures independently prove phenomenal status.',
    argueAndTeachPlaybook:
      'Present both sides cleanly on one whiteboard diagram: raw sensory buffer (12 items) -> post-cue bottleneck -> report (4 items). The philosophical battle is solely *where along that arrow* the light of phenomenology turns on.',
    linkedConceptIds: ['block-p-vs-a', 'no-report-paradigms', 'lamme-recurrent-processing-theory'],
    linkedSuiteIds: ['cognitive-science', 'neurophilosophy'],
    primarySource: 'Ned Block (2007); Sid Kouider et al. (2010); Cohen & Dennett (2011); Ian Phillips (2011)',
    recallAnchor: 'Block: 12 determinate letter qualia overflow 4-slot access; Kouider/Dennett: generic gist + fridge-light retrieval.',
  },
  {
    id: 'blindsight-dissociation',
    name: 'Blindsight (Type 1 vs. Type 2) & P/A Dissociation',
    tier: 'Basic',
    subfield: SF.accessOverflow,
    definition:
      'A neurological syndrome following V1 (primary visual cortex) damage in which patients report total blindness in the affected visual field yet accurately guess stimulus location, motion, or orientation—showing preserved dorsal/subcortical visuomotor guidance without normal conscious vision.',
    intuitiveAnalogy:
      'Like having a silent GPS sensor wired straight to your steering hands while your dashboard screen stays completely black: when forced to turn left or right, your hands guess right far above chance.',
    mechanism:
      'Secondary visual pathways bypassing V1 (retina -> superior colliculus / pulvinar -> extrastriate cortex like MT/V5) carry motion and spatial signals sufficient for forced-choice discrimination. Type 1 blindsight exhibits zero phenomenal awareness whatsoever; Type 2 blindsight (e.g., patient GY with fast high-contrast stimuli) involves vague non-visual "feelings" that something moved without seeing an image.',
    nuanceAndEdgeCases:
      'Careful precision is crucial: ordinary blindsight patients do NOT spontaneously report or act on blindsight stimuli—so real blindsight lacks BOTH P-consciousness and spontaneous A-consciousness. Block uses *hypothetical* "super-blindsight" (training oneself to prompt spontaneously) to illustrate A-consciousness without P-consciousness.',
    argueAndTeachPlaybook:
      'Stop students immediately from saying "Blindsight is A-consciousness without P-consciousness"—emphasize forced-choice prompting vs. Block’s hypothetical super-blindsight.',
    linkedConceptIds: ['block-p-vs-a', 'inattentional-and-change-blindness'],
    linkedSuiteIds: ['neurophilosophy', 'cognitive-science', 'philosophy-of-mind'],
    primarySource: 'Lawrence Weiskrantz, Blindsight: A Case Study and Implications (1986)',
    recallAnchor: 'Real blindsight = subcortical accuracy on forced guesses (lacks P & spontaneous A); super-blindsight = hypothetical A without P.',
  },
  {
    id: 'inattentional-and-change-blindness',
    name: 'Inattentional Blindness & Change Blindness',
    tier: 'Basic',
    subfield: SF.accessOverflow,
    definition:
      'Empirical demonstrations that observers routinely miss glaring unexpected objects (Simons & Chabris’s gorilla) or huge flicker-masked scene alterations (Rensink, O’Regan & Clark) whenever focal top-down attention is elsewhere.',
    intuitiveAnalogy:
      'Even though your visual field feels like an all-seeing HD panorama, in reality your conscious perception acts more like a narrow searchlight—missing a person in a gorilla suit walking right across a basketball court.',
    mechanism:
      'In change blindness, introducing a brief blank flicker or eye saccade disrupts local motion transients that normally capture attention, leaving dramatic color or object swaps invisible until focal attention hits the changed region. Mack & Rock (1998) similarly showed foveated stimuli go unseen under high attentional load.',
    nuanceAndEdgeCases:
      'Both GNW/Illusionists and Block cite these phenomena differently: Dennett and O’Regan take them as devastating refutations of rich perceptual qualia ("grand illusion" of visual richness), whereas Block replies that subjects may *briefly experience* unattended background features or lose *comparison memory* across flickers rather than lacking P-consciousness.',
    argueAndTeachPlaybook:
      'Ask students: "In change blindness, did you fail to *see* the plane’s missing engine before the flicker, or fail to *store and compare* it across the gap?"—exposing the memory-vs-phenomenology ambiguity.',
    linkedConceptIds: ['block-p-vs-a', 'sperling-overflow-vs-partial-awareness', 'heterophenomenology-method'],
    linkedSuiteIds: ['cognitive-science', 'neurophilosophy'],
    primarySource: 'Rensink, O’Regan & Clark (1997); Mack & Rock (1998); Simons & Chabris (1999)',
    recallAnchor: 'Missing the gorilla or flickering engine tests whether attention gates phenomenology or only comparative access.',
  },
  {
    id: 'no-report-paradigms',
    name: 'No-Report Paradigms & NCC Decomposition',
    tier: 'Advanced',
    subfield: SF.accessOverflow,
    definition:
      'Experimental neuroimaging protocols using physiological reflexes (optokinetic nystagmus, pupil dilation) or post-hoc tracking instead of overt button presses to strip prefrontal decision/report confounds from neural correlates of consciousness.',
    intuitiveAnalogy:
      'If you want to identify which kitchen appliance heats soup, don’t measure the power draw while the chef is shouting "Soup’s hot!" and pressing a buzzer—isolate the stove burner from the announcement system.',
    mechanism:
      'In traditional binocular rivalry or masking studies, subjects press buttons whenever their percept flips, lighting up prefrontal and motor decision networks. Tsuchiya et al. (2015) and Frässle et al. (2014) used eye-tracking reflexes during rivalry to show much of the prefrontal P3b/ignition signature disappears when overt reporting is removed—while posterior sensory modulation persists.',
    nuanceAndEdgeCases:
      'Dehaene and GNW defenders caution that even without overt button presses, subjects may *covertly monitor* or internally report stimuli ("boredom reflection")—or conversely, passive no-report stimuli may fail to elicit consciousness if subjects disengage entirely.',
    argueAndTeachPlaybook:
      'Connect no-report paradigms directly to Koch/Chalmers’s threefold NCC split: NCC-prerequisites (background arousal), Core NCC (phenomenal substrate), and NCC-consequences (prefrontal report/memory).',
    linkedConceptIds: ['block-p-vs-a', 'gnw-ignition-and-p3b', 'unfolding-argument-aaronson-cogitate'],
    linkedSuiteIds: ['neurophilosophy', 'cognitive-science', 'philosophy-of-science'],
    primarySource: 'Tsuchiya, Wilke, Frässle & Lamme, "No-Report Paradigms" (TiCS, 2015); Koch et al. (2016)',
    recallAnchor: 'Removing button presses strips prefrontal report signatures, isolating core NCC from downstream consequences.',
  },
  {
    id: 'split-brain-and-phenomenal-unity',
    name: 'Split-Brain Syndromes & Phenomenal Unity (Nagel / Bayne)',
    tier: 'Advanced',
    subfield: SF.accessOverflow,
    definition:
      'Neuropsychological and conceptual investigations of corpus callosotomy patients examining whether severing interhemispheric fibers bifurcates a single human subject into two conscious streams or fragments access while preserving unified phenomenology.',
    intuitiveAnalogy:
      'Two experienced rowers who normally coordinate by shouting across the boat have their intercom severed: under strict lab blindfolds each grabs a different oar, yet in open daylight both still watch the same river and keep the boat moving straight.',
    mechanism:
      'Sperry and Gazzaniga flashed lateralized stimuli to one hemisphere: the verbal left hemisphere names right-field objects while the mute left hand (right hemisphere) chooses left-field associates—prompting the left hemisphere’s "interpreter" to confabulate reasons. Nagel (1971) concluded our whole-number count ("one mind or two?") breaks down; Tim Bayne later distinguished *phenomenal unity* (subsumption under a single conjoint experience) from *access/representational unity*, arguing for a "switch model" or partial disunity, while Pinto et al. (2017) found split-brain patients can exhibit split perception alongside unified action control.',
    nuanceAndEdgeCases:
      'Split-brain data refutes Cartesian indivisible mental substance while sparking rigorous debate between Bayne’s switch-unity (consciousness shifts quickly between hemispheres), dual-stream models, and Gazzaniga’s modular interpreter framework.',
    argueAndTeachPlaybook:
      'Clarify Gazzaniga’s "Left-Hemisphere Interpreter": even when the left hand acts from right-hemisphere knowledge, the verbal left hemisphere invents a seamless story—illuminating confabulation across consciousness studies.',
    linkedConceptIds: ['nagel-bat-subjectivity', 'block-p-vs-a', 'graziano-attention-schema-theory'],
    linkedSuiteIds: ['neurophilosophy', 'philosophy-of-mind'],
    primarySource: 'Thomas Nagel (1971); Michael Gazzaniga (1970/2000); Tim Bayne, The Unity of Consciousness (2010)',
    recallAnchor: 'Callosotomy splits hemispheric access and prompts left-brain confabulation, troubling simple "1 vs. 2 minds" counts.',
  },

  // =========================================================================
  // 4. Higher-Order, Self-Representational & First-Order Theories (5 concepts)
  // =========================================================================
  {
    id: 'rosenthal-transitivity-and-hot',
    name: 'Rosenthal’s Transitivity Principle & Empty HOTs',
    tier: 'Basic',
    subfield: SF.representationalHot,
    definition:
      'David Rosenthal’s Higher-Order Thought (HOT) architecture holding that a mental state is conscious only if accompanied by an immediate, non-inferential, assertoric thought that one is in that state—even in controversial cases where the first-order state is absent or misrepresented.',
    intuitiveAnalogy:
      'Imagine an unlit painting in a dark room: the painting exists (unconscious first-order visual state), and only becomes visible (conscious) when a separate spotlight (a higher-order thought) shines on it—Wait: what if the spotlight turns on with a slide projector when no painting is on the wall?',
    mechanism:
      'Rosenthal avoids circular regress because the Higher-Order Thought itself is normally *unconscious* (we don’t feel a meta-thought unless we introspect via a third-order thought). Against Block’s "targetless/empty HOT" objection, Rosenthal bites the bullet: subjective phenomenology depends solely on how the HOT represents us as being, so an empty HOT ("I am seeing red") yields the subjective appearance of seeing red.',
    nuanceAndEdgeCases:
      'Critics (Block, Neander, Kriegel) reply that an *unconscious* thought merely asserting "I am seeing red" lacks all sensory qualitative grain—why should thinking "I have red experience" *feel* red rather than merely believing a blind proposition?',
    argueAndTeachPlaybook:
      'Teach the exact three conditions on a Rosenthal HOT: (1) Assertoric (not mere wondering), (2) Occurrent (not merely potential), (3) Non-inferential ("I seem to know it immediately, not by reading my MRI").',
    linkedConceptIds: ['hop-vs-dispositional-hot', 'self-representational-same-order', 'svaprakashatva-vs-paraprakashatva'],
    linkedSuiteIds: ['philosophy-of-mind', 'phenomenology'],
    primarySource: 'David M. Rosenthal, Consciousness and Mind (2005)',
    recallAnchor: 'State is conscious iff targeted by an assertoric, non-inferential, normally unconscious higher-order thought.',
  },
  {
    id: 'hop-vs-dispositional-hot',
    name: 'Higher-Order Perception (Lycan/Armstrong) & Dispositional HOT (Carruthers)',
    tier: 'Intermediate',
    subfield: SF.representationalHot,
    definition:
      'Two major variants within Higher-Order representationalism: Armstrong and Lycan model higher-order awareness on quasi-perceptual internal scanning (HOP), whereas Peter Carruthers replaces *occurrent* meta-thoughts with *dispositional* availability to a Theory-of-Mind module.',
    intuitiveAnalogy:
      'Rosenthal puts a live narrator talking about every conscious state; Lycan installs an internal security camera scanning brain buffers; Carruthers avoids cognitive clutter by putting sensory buffers in an "open inbox" ready for higher-order consumers to read anytime.',
    mechanism:
      'HOP (Armstrong 1968; Lycan 1996) uses internal attention mechanisms like an "inner sense" targeting first-order states, yet faces objections that no dedicated higher-order sense organ or higher-order quale exists. Carruthers (2000) solves cognitive overload (how can humans constantly generate thousands of occurrent meta-thoughts for peripheral vision?) by arguing first-order states acquire "dual intentional content" (both "red" and "seeming red") simply by being poised for consumer Theory-of-Mind systems.',
    nuanceAndEdgeCases:
      'Carruthers’s Dual-Content Dispositional HOT moves close to Global Workspace and Prinz’s availability views—yet critics ask how a mere *disposition* to be thought about can magically make a presently un-thought-about sensory state *feel* conscious right now.',
    argueAndTeachPlaybook:
      'Draw the 3-way HOT family tree: Occurrent Assertoric Thought (Rosenthal) vs. Inner-Sense Scanner (Lycan/Armstrong) vs. Dispositional Consumer Availability (Carruthers).',
    linkedConceptIds: ['rosenthal-transitivity-and-hot', 'self-representational-same-order', 'gnw-ignition-and-p3b'],
    linkedSuiteIds: ['philosophy-of-mind', 'cognitive-science'],
    primarySource: 'William Lycan, Consciousness and Experience (1996); Peter Carruthers, Phenomenal Consciousness (2000)',
    recallAnchor: 'HOP = inner-sense scanner; Carruthers = dispositional consumer availability ("dual content"), avoiding cognitive overload.',
  },
  {
    id: 'self-representational-same-order',
    name: 'Same-Order Self-Representationalism (Kriegel) & Pre-Reflective Mineness (Zahavi)',
    tier: 'Advanced',
    subfield: SF.representationalHot,
    definition:
      'Theories bridging analytic higher-orderism and continental phenomenology by arguing a conscious state represents *both* its worldly object and *itself* within a single unified mental act, preserving Brentano’s "inner consciousness" without extrinsic regress.',
    intuitiveAnalogy:
      'Like a candle flame illuminating the table *and* simultaneously illuminating itself—unlike a separate flashlight pointed at a rock (HOT) or a blind camera pointed only at the table (pure first-order).',
    mechanism:
      'Uriah Kriegel (2009) analyzes consciousness as an experience having a focal first-order intentional content ("blue sky") plus a peripheral, intrinsic self-representing aspect ("this very experience of blue") unified into one complex state (also echoed by Rocco Gennaro’s Wide Intrinsicality View). Dan Zahavi draws on Husserl and Sartre’s *pre-reflective cogito* to argue this "for-me-ness" is non-objectifying, not a miniature internal subject-object split.',
    nuanceAndEdgeCases:
      'Rosenthal objects that genuine representation requires distinct representational vehicles (a sentence cannot literally assert its own truth without semantic paradox, or one part merely represents another part—collapsing back into internal HOT).',
    argueAndTeachPlaybook:
      'Show the astonishing cross-cultural parallel: Kriegel/Zahavi vs. Rosenthal replays Dharmakirti’s *svasamvedana* (lamp lighting itself) vs. Nyaya’s *anuvyavasaya* (second cognition)!',
    linkedConceptIds: ['rosenthal-transitivity-and-hot', 'svaprakashatva-vs-paraprakashatva', 'buddhist-svasamvedana-debate'],
    linkedSuiteIds: ['phenomenology', 'philosophy-of-mind', 'indian-philosophy'],
    primarySource: 'Uriah Kriegel, Subjective Consciousness (2009); Dan Zahavi, Subjectivity and Selfhood (2005)',
    recallAnchor: 'One unified conscious state represents world focally and itself peripherally—no extrinsic regress.',
  },
  {
    id: 'first-order-transparency-panic',
    name: 'First-Order Representationalism: Dretske & Tye’s PANIC',
    tier: 'Intermediate',
    subfield: SF.representationalHot,
    definition:
      'The externalist first-order theory (Fred Dretske, Michael Tye, Gilbert Harman) identifying phenomenal character not with inner mental paint or higher-order thoughts, but with poised, abstract, non-conceptual intentional representation of external world properties.',
    intuitiveAnalogy:
      'A thermometer doesn’t possess "inner heat-qualia" inside its glass—its mercury level carries information *about* external room temperature; similarly, your visual experience’s redness is simply your visual system cleanly representing external surface reflectance.',
    mechanism:
      'Tye’s PANIC acronym specifies four criteria separating conscious experiences from unconscious perceptual registration or abstract belief: Poised (available directly to belief/desire cognitive systems), Abstract (independent of particular objects—hallucinations match veridical perceptions), Non-conceptual (finer-grained than color words like "crimson"), Intentional Content. Dretske anchors representational content in evolutionary teleosemantic "indicator functions."',
    nuanceAndEdgeCases:
      'Because pure Dretske/Tye externalism locates qualia in represented *external* properties, it collides with Block’s Inverted Earth (swapped external referents without internal change) and Davidson-style Swampman (an accidental molecule-by-molecule replica lacking evolutionary teleosemantic history yet arguably still conscious!).',
    argueAndTeachPlaybook:
      'Spell out PANIC step by step so learners see Tye isn’t claiming *every* representation (like a sentence or early V1 edge map) is conscious—it must be *poised*, *abstract*, and *non-conceptual*.',
    linkedConceptIds: ['block-mental-paint-vs-prinz-air', 'rosenthal-transitivity-and-hot', 'block-p-vs-a'],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology'],
    primarySource: 'Fred Dretske, Naturalizing the Mind (1995); Michael Tye, Ten Problems of Consciousness (1995)',
    recallAnchor: 'Phenomenal feel = Poised, Abstract, Non-conceptual Intentional Content (PANIC); Swampman & Inverted Earth attack externalism.',
  },
  {
    id: 'block-mental-paint-vs-prinz-air',
    name: 'Mental Paint/Latex (Block) vs. Attended Intermediate Representations (Prinz)',
    tier: 'Expert',
    subfield: SF.representationalHot,
    definition:
      'Block’s internalist defense of non-representational experiential properties ("mental paint" and "mental latex") contrasted with Jesse Prinz’s neuro-philosophical AIR theory (Attended Intermediate-level Representations).',
    intuitiveAnalogy:
      'Suppose two artists paint a blue sky with oil paint vs. pastel chalk: both depict the same blue sky (representational content), yet the medium itself ("mental paint") affects how it looks—and unfocused blurriness or phosphenes are like raw paint smeared on the canvas without depicting anything ("mental latex").',
    mechanism:
      'Block cites phosphenes, orgasmic sensation, emotional tone, and deliberate blurriness (seeing sharp lines blurry without representing the world itself as physically fuzzy) against pure transparency. Jesse Prinz’s AIR theory keeps first-order sensory representations at Jackendoff’s "intermediate level" (viewpoint-specific 2.5D sketches, neither pixel maps nor abstract object categories) and argues they become conscious strictly when modulated by gamma-band attention making them available to working memory.',
    nuanceAndEdgeCases:
      'Notice the sharp disagreement between Prinz and Block: Prinz insists *attention* is necessary for consciousness (siding with change-blindness limits against Block’s unattended P-overflow), yet stays first-order/intermediate-level rather than requiring prefrontal GNW ignition or Rosenthal’s meta-thoughts.',
    argueAndTeachPlaybook:
      'Contrast three stances on blurry vision: Pure Externalist Tye says "you merely lack sharp representation of edge positions"; Block says "blur is non-representational mental latex"; Prinz ties phenomenal quality to attended 2.5D sensory format.',
    linkedConceptIds: ['first-order-transparency-panic', 'block-p-vs-a', 'inattentional-and-change-blindness'],
    linkedSuiteIds: ['philosophy-of-mind', 'cognitive-science'],
    primarySource: 'Ned Block, "Mental Paint and Mental Latex" (2003); Jesse Prinz, The Conscious Brain (2012)',
    recallAnchor: 'Block: intrinsic medium (paint/latex) beats transparency; Prinz AIR: consciousness = Attended Intermediate-level Representations.',
  },

  // =========================================================================
  // 5. Neuroscientific Theories & Clinical Boundaries (5 concepts)
  // =========================================================================
  {
    id: 'gnw-ignition-and-p3b',
    name: 'Global Neuronal Workspace (GNW): Subliminal vs. Ignition Threshold',
    tier: 'Basic',
    subfield: SF.neuroScientific,
    definition:
      'Baars’s cognitive architecture and Dehaene-Changeux-Naccache’s neural implementation identifying conscious access with nonlinear all-or-none ignition across long-range fronto-parietal layer 2/3 pyramidal neurons.',
    intuitiveAnalogy:
      'Like breaking news at a local radio desk: dozens of local sensory reporters send low-level signals, yet only a story crossing the editorial threshold triggers a nationwide simultaneous emergency broadcast across every station.',
    mechanism:
      'Dehaene’s masking and attentional-blink paradigms show unconscious stimuli propagate strongly through feedforward visual cortex and even trigger semantic/motor priming, fading within ~200 ms. Above a strict temporal threshold, mutual top-down/bottom-up excitation ignites prefrontal-parietal workspace hubs (~250–300 ms, P3b ERP component, sustained high-frequency synchrony and long-range sharing), maintaining content in working memory for flexible report and planning.',
    nuanceAndEdgeCases:
      'Recent intracranial EEG and no-report studies show P3b often vanishes when overt task-reporting is absent (Cohen et al., Pitts et al.), pushing GNW proponents to separate transient ignition signatures from explicit motor-report responses.',
    argueAndTeachPlaybook:
      'Always pair GNW with its signature empirical contrast: subliminal feedforward cascade (early, local, transient) vs. conscious global ignition (late ~300 ms, fronto-parietal, sustained).',
    linkedConceptIds: ['global-neuronal-workspace', 'no-report-paradigms', 'lamme-recurrent-processing-theory'],
    linkedSuiteIds: ['cognitive-science', 'neurophilosophy', 'philosophy-of-ai'],
    primarySource: 'Bernard Baars (1988); Stanislas Dehaene, Consciousness and the Brain (2014)',
    recallAnchor: 'Unconscious = feedforward wave fades; conscious = ~300 ms all-or-none fronto-parietal global ignition.',
  },
  {
    id: 'iit-axioms-and-exclusion',
    name: 'IIT 3.0/4.0: Axioms, Postulates, Exclusion & Φ-Structure',
    tier: 'Advanced',
    subfield: SF.neuroScientific,
    definition:
      'Giulio Tononi’s phenomenological-first neuroscientific framework deriving physical causal-structure requirements from five intrinsic axioms of experience, culminating in IIT 4.0’s system-level Φ (phi_s) and maximally irreducible cause-effect Φ-structure.',
    intuitiveAnalogy:
      'A symphony orchestra isn’t conscious just because it makes music together, nor is each lone violin player separately dominant inside a brain—IIT says only the tightly interdependent causal network boundary achieving the *highest* irreducible integration over its parts counts as the real conscious subject.',
    mechanism:
      'IIT translates five axioms—Intrinsic Existence (for itself), Composition (structured parts), Information (specific way rather than others), Integration (irreducible to partitioned halves at Minimum Information Partition), and Exclusion (definite borders/grain)—into mathematical cause-effect postulates over transition probability matrices. IIT 4.0 sharpens how the scalar quantity of consciousness (φ_s) pairs with the full qualitative geometry (Φ-structure of distinctions and relations) specifying *what* the experience feels like, predicting a posterior temporo-parieto-occipital "hot zone" over the cerebellum.',
    nuanceAndEdgeCases:
      'Because Exclusion chooses only the *local maximum* complex, two separate human brains remain separately conscious (higher internal integration than across room air), whereas adding one artificial slow bridge between two hemispheres could theoretically merge or collapse borders depending on maximum φ_s.',
    argueAndTeachPlaybook:
      'Highlight IIT’s astonishing structural prediction: the cerebellum holds ~69 billion neurons (~4x the cortex!) yet patients missing a cerebellum remain fully conscious—because cerebellar architecture consists of modular parallel loops with very low Φ.',
    linkedConceptIds: ['integrated-information-theory', 'unfolding-argument-aaronson-cogitate', 'lamme-recurrent-processing-theory'],
    linkedSuiteIds: ['neurophilosophy', 'philosophy-of-ai', 'metaphysics'],
    primarySource: 'Oizumi, Albantakis & Tononi (2014, IIT 3.0); Albantakis et al. (2023, IIT 4.0, PLoS Comp Bio)',
    recallAnchor: 'Five phenomenological axioms -> causal postulates; Exclusion picks max-Φ complex; posterior hot zone beats cerebellum.',
  },
  {
    id: 'lamme-recurrent-processing-theory',
    name: 'Recurrent Processing Theory (Victor Lamme)',
    tier: 'Intermediate',
    subfield: SF.neuroScientific,
    definition:
      'Victor Lamme’s neurobiological theory identifying phenomenal consciousness strictly with localized horizontal and feedback (recurrent) cortical loops in sensory cortex, independent of prefrontal cognitive broadcast.',
    intuitiveAnalogy:
      'Think of a photography studio (sensory cortex) developing a vivid color print through back-and-forth chemical feedback before any courier carries a summary note up to the executive boardroom (prefrontal cortex).',
    mechanism:
      'Electrophysiological recordings in macaque V1 show a fast feedforward sweep (~40–80 ms) extracts complex visual features unconsciously; only slightly later (~100+ ms) do top-down recurrent signals from extrastriate areas (V4, MT) modulate V1 figure-ground segregation—disrupted selectively by backward masking or TMS over early visual cortex. Lamme aligns closely with Block’s P > A overflow.',
    nuanceAndEdgeCases:
      'Critics (Dehaene, Cohen, Kouider) protest that backward-masked or ignored recurrent loops fail every behavioral test for subjective awareness, arguing Lamme confuses early perceptual feature-binding with conscious experience.',
    argueAndTeachPlaybook:
      'Map Lamme neatly between Block and Tononi: like Block, he isolates posterior sensory phenomenology from prefrontal report; unlike Tononi’s metaphysical axioms, RPT stays strictly empirical-neurophysiological.',
    linkedConceptIds: ['block-p-vs-a', 'gnw-ignition-and-p3b', 'sperling-overflow-vs-partial-awareness'],
    linkedSuiteIds: ['neurophilosophy', 'cognitive-science'],
    primarySource: 'Victor A. F. Lamme, "Towards a True Neural Stance on Consciousness" (TiCS, 2006)',
    recallAnchor: 'Fast feedforward = unconscious; local sensory recurrent loops = P-consciousness; prefrontal loop = report.',
  },
  {
    id: 'seth-friston-interoceptive-beast-machine',
    name: 'Interoceptive Predictive Processing & Seth’s "Beast Machine"',
    tier: 'Intermediate',
    subfield: SF.neuroScientific,
    definition:
      'Anil Seth, Karl Friston, and Antonio Damasio’s biologically grounded framework viewing conscious experience—especially emotional feeling and "being a self"—as Bayesian predictive control (active inference) serving homeostatic survival of an embodied organism.',
    intuitiveAnalogy:
      'Your skull-locked brain has no window into the outside world or stomach; it constantly runs a best-guess virtual reality simulation ("controlled hallucination") calibrated by prediction errors, whose deepest anchor is keeping heart, blood sugar, and body temperature alive.',
    mechanism:
      'Building on Damasio’s "proto-self" and "core consciousness" (mapping internal visceral states moment by moment), Friston’s Free Energy Principle and Seth’s interoceptive predictive coding argue that exteroceptive perception tells us what objects are out there, whereas top-down *interoceptive* predictions regulating bodily homeostasis generate emotional valence, mood, and the felt reality of embodied selfhood ("Beast Machine").',
    nuanceAndEdgeCases:
      'Critics note predictive processing brilliantly explains *why* perception takes the structural forms it does (including hallucinations and rubber-hand illusions) while leaving open Chalmers’s Hard Problem: why do biological homeostatic predictions *feel* like warmth or dread rather than running in silent silicon?',
    argueAndTeachPlaybook:
      'Use Seth’s contrast between "controlled hallucination" (normal perception) and "uncontrolled hallucination" (psychosis/dreams) to unify perception, predictive coding, and embodied selfhood.',
    linkedConceptIds: ['chalmers-hard-problem', 'gnw-ignition-and-p3b', 'graziano-attention-schema-theory'],
    linkedSuiteIds: ['cognitive-science', 'neurophilosophy', 'philosophy-of-ai'],
    primarySource: 'Anil K. Seth, Being You (2021); Antonio Damasio, The Feeling of What Happens (1999)',
    recallAnchor: 'Perception = controlled hallucination; Beast Machine roots conscious selfhood in interoceptive homeostatic prediction.',
  },
  {
    id: 'unfolding-argument-aaronson-cogitate',
    name: 'IIT Stress Tests: Aaronson Grids, Unfolding Argument & COGITATE',
    tier: 'Expert',
    subfield: SF.neuroScientific,
    definition:
      'Three flagship scientific-mathematical tests of Integrated Information Theory and GNW: Scott Aaronson’s high-Φ XOR expander grids, Doerig et al.’s Unfolding Argument against causal-structure falsifiability, and the adversarial COGITATE collaboration.',
    intuitiveAnalogy:
      'If a mathematician proves a flat grid of dead doorbells has a higher consciousness score than Beethoven’s brain (Aaronson), and a clever rewiring makes an input-output clone with zero score (Unfolding), you have to test the rival models head-to-head inside real brains (COGITATE).',
    mechanism:
      'Aaronson (2014) constructed low-complexity 2D Vandermonde/XOR logic arrays attaining arbitrarily huge Φ, challenging sufficiency; Doerig et al. (2019) proved any finite recurrent system can be mathematically unfolded into an input-output equivalent feedforward network with Φ = 0, forcing causal-structure theories either to declare behavior/reports evidentially useless or abandon structural uniqueness. Meanwhile, the adversarial COGITATE consortium pre-registered competing predictions: IIT’s posterior sustained content decoding & connectivity largely held up, while GNW’s predicted prefrontal offset ignition failed to appear robustly, though prefrontal onset content emerged—showing neither theory scored a clean sweep.',
    nuanceAndEdgeCases:
      'Be exact about COGITATE’s empirical verdict: it did NOT completely refute or prove either IIT or GNW; instead it yielded mixed results challenging key predictions of *both* camps and underscoring the danger of adversarial confirmation bias.',
    argueAndTeachPlaybook:
      'Never let students misstate Aaronson vs. Doerig: Aaronson challenges Φ’s *sufficiency* (high Φ, seemingly dumb system), while Unfolding challenges *testability via behavioral reports* (identical reports, Φ > 0 vs. Φ = 0).',
    linkedConceptIds: ['integrated-information-theory', 'iit-axioms-and-exclusion', 'no-report-paradigms', 'gnw-ignition-and-p3b'],
    linkedSuiteIds: ['philosophy-of-science', 'neurophilosophy', 'philosophy-of-ai'],
    primarySource: 'Scott Aaronson (2014); Doerig et al. (2019); Cogitate Consortium (2023/2025)',
    recallAnchor: 'Aaronson: high-Φ dumb grids; Unfolding: Φ=0 feedforward behavioral twins; COGITATE: mixed posterior/prefrontal results.',
  },

  // =========================================================================
  // 6. Panpsychism, Russellian Monism & Cosmopsychism (5 concepts)
  // =========================================================================
  {
    id: 'russell-eddington-quiddity-structuralism',
    name: 'Russell & Eddington on Physics’ Structural Silence (Quiddities)',
    tier: 'Basic',
    subfield: SF.panpsychismMonism,
    definition:
      'The epistemic insight from Bertrand Russell and Arthur Eddington that mathematical physics characterizes fundamental entities solely by their extrinsic causal-relational profiles, leaving completely open what intrinsic categorical nature ("quiddity") realizes those equations.',
    intuitiveAnalogy:
      'Physics is like a subway transit map that gives exact distances, transfers, and travel times between every station—without ever telling you whether the trains are made of steel, glass, or melody.',
    mechanism:
      'Mass is defined by resisting acceleration and curving spacetime; electric charge by attracting/repelling other charges. Every physical property is defined relationally in terms of other physical properties—a circular structural graph. Since human introspection directly acquaints us with one intrinsic categorical reality (phenomenal consciousness), Russellian monists propose phenomenal or protophenomenal qualities serve as physics’ intrinsic categorical realizers.',
    nuanceAndEdgeCases:
      'Dispositional Essentialists (Shoemaker, Bird) object that fundamental physical properties might simply BE pure causal powers with no hidden categorical quiddities behind them—closing Russell’s ontological slot.',
    argueAndTeachPlaybook:
      'Always emphasize Russellian Monism respects physics 100%: it adds NO extra forces, fields, or violations of conservation laws—it fills in the *intrinsic nature* behind physics’ equations.',
    linkedConceptIds: ['strawson-panpsychism', 'constitutive-vs-emergent-panpsychism', 'chalmers-type-a-f-taxonomy'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science', 'philosophy-of-mind'],
    primarySource: 'Bertrand Russell, The Analysis of Matter (1927); Arthur Eddington, The Nature of the Physical World (1928)',
    recallAnchor: 'Physics maps causal relations only; experientiality supplies the missing intrinsic quiddity behind the equations.',
  },
  {
    id: 'constitutive-vs-emergent-panpsychism',
    name: 'Constitutive vs. Emergentist Panpsychism & Mental Causation',
    tier: 'Advanced',
    subfield: SF.panpsychismMonism,
    definition:
      'David Chalmers’s division within Type-F theories between constitutive panpsychism (macro-consciousness is metaphysically grounded/constituted out of micro-experiences) and emergentist panpsychism (micro-experiences plus new macro-psychophysical laws generate novel macro-subjects).',
    intuitiveAnalogy:
      'Constitutive panpsychism builds a brick wall directly out of bricks (macro-mind constituted by micro-minds); emergentist panpsychism mixes chemicals until a brand-new butterfly magically hatches above the flask.',
    mechanism:
      'Constitutive panpsychism avoids both brute emergence from non-mental matter AND epiphenomenalism: because micro-phenomenal properties ARE the intrinsic categorical grounds realizing microphysical causal powers (Hedda Hassel Mørch’s "phenomenal powers"), macro-consciousness inherits real causal efficacy without violating physical causal closure. Emergentist panpsychism escapes the Combination Problem only by re-introducing mysterious macro-emergence laws and Kim-style downward-causation exclusion worries.',
    nuanceAndEdgeCases:
      'Notice the trade-off: Constitutive panpsychism wins on mental causation and anti-emergence, yet collides head-on with the Combination Problem; Emergentist panpsychism dodges micro-subject summing, yet collapses back toward Type-D/E dualism.',
    argueAndTeachPlaybook:
      'Put the two-by-two trade-off on the board: Constitutive = clean mental causation, hard Combination Problem; Emergentist = dodges Combination Problem, hard Causal Exclusion.',
    linkedConceptIds: ['strawson-panpsychism', 'combination-problem-three-dimensions', 'epiphenomenalism-phenomenal-judgment'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-mind'],
    primarySource: 'David J. Chalmers, "Panpsychism and Panprotopsychism" (2015); Hedda Hassel Mørch (2014)',
    recallAnchor: 'Constitutive preserves physical closure & mental causation (faces Combination); Emergentist dodges Combination (faces Causal Exclusion).',
  },
  {
    id: 'combination-problem-three-dimensions',
    name: 'The Three Dimensions of the Combination Problem',
    tier: 'Expert',
    subfield: SF.panpsychismMonism,
    definition:
      'David Chalmers’s systematic decomposition of William James’s Combination Problem into three distinct metaphysical hurdles confronting constitutive panpsychism: Subject Combination, Quality Combination (Palette Problem), and Structure Combination (Grain Problem).',
    intuitiveAnalogy:
      'Even if electrons feel tiny sparks, how do 10^27 tiny observers merge into one "I" (Subject), how do two simple electron feels paint purple, middle-C, and espresso aroma (Quality), and why does smooth continuous visual space look nothing like jagged brain-cell wiring (Structure)?',
    mechanism:
      '1) Subject-summing: no collection of distinct conscious subjects logically entails a brand-new unified subject (Goff’s "Conceivability Argument against Subject-Summing" mimics the zombie argument in reverse!). 2) Palette Problem: fundamental particles come in only a handful of physical types (quarks/leptons), yet human consciousness features vast qualitative richness across vision, sound, smell, and emotion. 3) Grain Problem (Sellars/Lockwood): continuous, smooth phenomenal expanses lack the granular lattice geometry of billions of discrete synapses.',
    nuanceAndEdgeCases:
      'Notice Goff’s irony: the exact modal conceivability weapon Chalmers used against physicalism ("micro-zombies" without macro-subject are conceivable!) turns back against constitutive micropsychism ("micro-subjects existing without combining into macro-subjects" are equally conceivable!).',
    argueAndTeachPlaybook:
      'Teach students that "the Combination Problem" is NOT one slogan—score every defense by whether it solves Subject-summing, Quality-palette, AND Structural-grain.',
    linkedConceptIds: ['strawson-panpsychism', 'constitutive-vs-emergent-panpsychism', 'cosmopsychism-and-decombination', 'panqualityism-unexperienced-qualia'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-mind'],
    primarySource: 'David J. Chalmers, "The Combination Problem for Panpsychism" (2016); Philip Goff (2017)',
    recallAnchor: 'Three sub-puzzles: Subject-summing (many -> one I), Palette (few particle types -> rich qualia), Grain (discrete neurons -> smooth experience).',
  },
  {
    id: 'cosmopsychism-and-decombination',
    name: 'Cosmopsychism, Priority Monism & The Decombination Problem',
    tier: 'Expert',
    subfield: SF.panpsychismMonism,
    definition:
      'A top-down variant of panpsychism (Philip Goff, Yujin Nagasawa, Khai Wager) combining Russellian monism with Jonathan Schaffer’s Priority Monism: the entire cosmos is the sole fundamental conscious bearer whose cosmic experience differentiates into localized human minds.',
    intuitiveAnalogy:
      'Instead of trying to glue billions of separate ocean drops together to manufacture one wave (bottom-up micropsychism), start with the single continuous ocean (the cosmos) and examine how localized whirlpools (human minds) pinch off from it.',
    mechanism:
      'Inspired by quantum entanglement holism and Schaffer’s thesis that the cosmic whole is ontologically prior to its subatomic parts, Priority Cosmopsychism bypasses bottom-up Subject-Summing. Yet it immediately inherits the mirror-image "Decombination" (or Individuation) Problem: how can one unified cosmic consciousness contain or subsume billions of finite, ignorant human subjects who do *not* know each other’s secrets without either splitting impossibly or making the cosmos feel incoherent contradictory pains?',
    nuanceAndEdgeCases:
      'Beware the common confusion with classical Advaita Brahman or Spinoza: analytic Priority Cosmopsychists keep the cosmic bearer strictly natural and non-theistic (often stripping it of anthropomorphic omniscience or worship-worthy agency), though cross-cultural comparisons with Kashmir Shaivism and Vedanta are actively debated.',
    argueAndTeachPlaybook:
      'Map Micropsychism vs. Cosmopsychism onto Mereological Atomism vs. Priority Monism—showing how both swap Combination for Decombination.',
    linkedConceptIds: ['combination-problem-three-dimensions', 'strawson-panpsychism', 'advaita-sakshi-chaitanya'],
    linkedSuiteIds: ['metaphysics', 'indian-philosophy', 'philosophy-of-mind'],
    primarySource: 'Philip Goff, Consciousness and Fundamental Reality (2017); Nagasawa & Wager (2017)',
    recallAnchor: 'Whole cosmos is fundamental conscious bearer (Priority Monism); replaces Combination with the Decombination Problem.',
  },
  {
    id: 'panqualityism-unexperienced-qualia',
    name: 'Panqualityism & Panprotopsychism (Coleman)',
    tier: 'Expert',
    subfield: SF.panpsychismMonism,
    definition:
      'Sam Coleman’s and Chalmers-discussed non-subjectivist variant of Russellian monism positing unexperienced qualitative natures ("panqualities" or protophenomenal properties) at the microphysical level—eliminating micro-subjects so there are no tiny minds needing to be summed.',
    intuitiveAnalogy:
      'Imagine raw paint pigments sitting on an artist’s palette before anyone looks at them: redness-quality exists intrinsically as paint without needing each drop of paint to be a miniature viewer—a unified conscious human viewer only emerges when neural awareness structures frame them.',
    mechanism:
      'Because "subject-summing" is widely seen as the toughest barrier to micropsychism, panqualityism strips subjectivity ("for-me-ness" / awareness) out of quarks and puts purely qualitative categorical properties ("qualities") in the Russellian slot, explaining macro-consciousness when a brain integrates and presents these qualities to a single perspective.',
    nuanceAndEdgeCases:
      'Critics (Strawson, Goff) counter with the "non-subject quality" paradox: what on earth is an *unexperienced* pain-quality or *unfelt* redness? If a quality lacks all "what-it-is-likeness" for any subject, adding organization seems to smuggle emergence of subjectivity right back in!',
    argueAndTeachPlaybook:
      'Contrast the three Type-F sub-camps on micro-matter: Micropsychism (micro-subjects + micro-qualia), Panqualityism (micro-qualia WITHOUT subjects), Panprotopsychism (non-phenomenal proto-properties structuring consciousness).',
    linkedConceptIds: ['combination-problem-three-dimensions', 'russell-eddington-quiddity-structuralism', 'strawson-panpsychism'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-mind'],
    primarySource: 'Sam Coleman, "The Real Combination Problem" (Erkenntnis, 2014); David Chalmers (2015)',
    recallAnchor: 'Unexperienced micro-qualities replace micro-subjects—dodging subject-summing, risking mysterious emergence of subjectivity.',
  },

  // =========================================================================
  // 7. Illusionism, Heterophenomenology & Temporal Consciousness (5 concepts)
  // =========================================================================
  {
    id: 'heterophenomenology-method',
    name: 'Dennett’s Heterophenomenology & Joycean Virtual Machine',
    tier: 'Basic',
    subfield: SF.illusionismTime,
    definition:
      'Daniel Dennett’s third-person scientific protocol for studying consciousness—recording subjects’ beliefs and expressions with complete epistemic neutrality toward qualia—paired with his cognitive model of serial conscious stream as a software "Joycean machine" running on parallel neural hardware.',
    intuitiveAnalogy:
      'Just as a word-processor user interface runs linearly on top of thousands of parallel silicon logic gates, human self-talking conscious stream is a linguistic software virtual machine simulated atop messy parallel brain circuits.',
    mechanism:
      'Rather than declaring introspection infallible ("autophenomenology") or discarding first-person reports altogether (Skinnerian behaviorism), heterophenomenology constructs the subject’s "heterophenomenological world" (what seems true *to them*). That data must be explained scientifically—without reifying fictional inner theater spectators or non-physical qualia.',
    nuanceAndEdgeCases:
      'Critics (Chalmers, Nagel) complain heterophenomenology begs the question by reducing conscious experience to *judgments and reports about experience*, thereby systematically ignoring phenomenology whenever someone cannot report or differs from beliefs.',
    argueAndTeachPlaybook:
      'Use Dennett’s "Feenomanology" joke (anthropologist interviewing worshippers of the jungle god Feenoman): heterophenomenology validates the *existence of the belief*, while staying strictly skeptical about the *object* believed in.',
    linkedConceptIds: ['frankish-dennett-illusionism', 'quining-qualia-four-criteria', 'orwellian-vs-stalinesque-color-phi'],
    linkedSuiteIds: ['cognitive-science', 'philosophy-of-science', 'philosophy-of-mind'],
    primarySource: 'Daniel C. Dennett, Consciousness Explained (1991), Ch. 4 & 8',
    recallAnchor: 'Treat first-person reports as authoritative data about *beliefs*, neutral on whether inner qualia exist.',
  },
  {
    id: 'quining-qualia-four-criteria',
    name: 'Quining Qualia: Coffee-Tasters & Surgical Invert Tests',
    tier: 'Intermediate',
    subfield: SF.illusionismTime,
    definition:
      'Daniel Dennett’s destructive conceptual audit targeting the four classical properties attributed to qualia—ineffable, intrinsic, private, and directly apprehensible—via thought experiments like Chase and Sanborn’s Maxwell House coffee tasters.',
    intuitiveAnalogy:
      'Two lifelong coffee tasters both stop liking Maxwell House coffee: Chase says "the coffee still tastes identical to me, only my preferences shifted"; Sanborn says "my taste qualia actually changed, though my old preference stayed the same." Dennett asks: could *either* man—or any neuroscientist—ever verify which happened?',
    mechanism:
      'Dennett shows that once you probe Chase and Sanborn’s memory tampering, shifting reactive standards, or "neurosurgical color inversion" (did the surgeon swap your optic-nerve color wiring OR invert your color-memory archive?), the supposed invariant bedrock of "direct, private, intrinsic qualia" dissolves into conflicting dispositions, memories, and judgments.',
    nuanceAndEdgeCases:
      'Defenders of qualia (Block, Chalmers) reply that Dennett loads the dice with an overly strict Cartesian bundle (absolute infallibility + absolute ineffability); moderate phenomenal realists allow memories can drift while insisting present felt quality remains real right now.',
    argueAndTeachPlaybook:
      'Walk students through Chase & Sanborn: let them guess which taster is right—then reveal Dennett’s punchline that subjective certainty fails to distinguish shifting qualia from shifting memory/attitude.',
    linkedConceptIds: ['frankish-dennett-illusionism', 'heterophenomenology-method', 'block-mental-paint-vs-prinz-air'],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology'],
    primarySource: 'Daniel C. Dennett, "Quining Qualia" (1988)',
    recallAnchor: 'Chase & Sanborn show "intrinsic, ineffable, private, infallible qualia" cannot even be separated from memory and preference.',
  },
  {
    id: 'orwellian-vs-stalinesque-color-phi',
    name: 'Orwellian vs. Stalinesque Revision, Color-Phi & Libet Timing',
    tier: 'Expert',
    subfield: SF.illusionismTime,
    definition:
      'Dennett and Kinsbourne’s analysis of micro-temporal illusions (Color-Phi, Cutaneous Rabbit) demonstrating there is no unique timestamp or Cartesian finish line in the brain—alongside Benjamin Libet’s timing of conscious will (Readiness Potential) vs. Schurger’s stochastic accumulator reinterpretation.',
    intuitiveAnalogy:
      'Did the ministry censor the newspaper *before* printing (Stalinesque show-trial) or burn the accurate printed paper and rewrite history one second *afterward* (Orwellian)? If nobody ever read the edition inside the 150-ms gap, the distinction collapses.',
    mechanism:
      'In Kolers & von Grünau’s Color-Phi test, a red flash on the left followed 150 ms later by a green flash on the right is consciously seen as a dot moving smoothly across and turning green *midway*—before the green stimulus arrived! Both Stalinesque delay-buffers and Orwellian memory-rewrites predict identical introspective reports and neural cascades, dismantling any single "finish line" of consciousness. Similarly, Libet (1983) showed an EEG Readiness Potential (~-550 ms) precedes reported conscious intention W (~-200 ms) before finger movement (0 ms); yet Schurger et al. (2012) demonstrated the slow RP ramp reflects averaged spontaneous neural noise crossing a decision threshold rather than an unconscious deterministic command dictating your action half a second early.',
    nuanceAndEdgeCases:
      'Be exact about Libet’s own view: Libet did NOT reject all agency—he famously proposed "conscious veto" ("free won’t") during the final ~150–200 ms window! And Schurger’s drift-diffusion model turns the RP into a statistical artifact of averaging threshold-aligned noise.',
    argueAndTeachPlaybook:
      'Connect Color-Phi + Cutaneous Rabbit + Libet/Schurger as one unified lesson: micro-temporal perception and motor initiation are distributed neural reconstructions, never instantaneous Cartesian-Theater screenings.',
    linkedConceptIds: ['heterophenomenology-method', 'frankish-dennett-illusionism', 'gnw-ignition-and-p3b'],
    linkedSuiteIds: ['neurophilosophy', 'cognitive-science'],
    primarySource: 'Dennett & Kinsbourne (1992); Benjamin Libet (1983); Aaron Schurger et al. (2012)',
    recallAnchor: 'Color-Phi collapses Stalinesque vs. Orwellian editing; Schurger dissolves Libet’s deterministic Readiness Potential via noise-threshold averaging.',
  },
  {
    id: 'graziano-attention-schema-theory',
    name: 'Graziano’s Attention Schema Theory (AST)',
    tier: 'Basic',
    subfield: SF.illusionismTime,
    definition:
      'Neuroscientist Michael Graziano’s cognitive-evolutionary theory proposing that subjective awareness is the brain’s simplified, sketchy internal model ("attention schema") built to monitor and control its own selective attention—analogous to the body schema used for limbs.',
    intuitiveAnalogy:
      'Just as your motor brain builds a rough, schematic "body schema" tracking where your arm is (missing cellular details, which is why rubber-hand illusions work), your social/cognitive brain builds a simplified "attention schema" lacking neural wiring details—making attention feel like a ghostly, weightless inner spotlight ("awareness").',
    mechanism:
      'To coordinate attention flexibly across targets—and read other people’s minds socially (Theory of Mind)—the temporoparietal junction (TPJ) and associated control circuits construct a continuously updated descriptive model of attentional focus. Because that user-friendly control schema omits underlying synapses and neurotransmitters, it depicts itself as a non-physical experiential substance inside us.',
    nuanceAndEdgeCases:
      'AST aligns seamlessly with Frankish’s Illusionism and Chalmers’s Meta-Problem by providing a concrete neuro-evolutionary engine explaining *why* physical brains insist they possess non-physical awareness, though realists reply an attention schema explains only *our report* of awareness, not actual felt redness.',
    argueAndTeachPlaybook:
      'Use Graziano’s "white paint" / "body schema" analogy: just as the body schema can be fooled into feeling a rubber hand as yours, the attention schema is a simplified self-control diagram that mistakes neural attention for ethereal qualia.',
    linkedConceptIds: ['frankish-dennett-illusionism', 'frankish-quasi-phenomenal-illusion-problem', 'meta-problem-of-consciousness'],
    linkedSuiteIds: ['cognitive-science', 'neurophilosophy', 'philosophy-of-ai'],
    primarySource: 'Michael S. A. Graziano, Consciousness and the Social Brain (2013) & Rethinking Consciousness (2019)',
    recallAnchor: 'Body schema models limbs; Attention Schema (TPJ) models attention—feeling like ghostly awareness because synapses are omitted.',
  },
  {
    id: 'frankish-quasi-phenomenal-illusion-problem',
    name: 'Strong vs. Weak Illusionism, Quasi-Phenomenal States & Kammerer’s Challenge',
    tier: 'Advanced',
    subfield: SF.illusionismTime,
    definition:
      'Keith Frankish’s distinction between Weak Illusionism (qualia are merely physical states mischaracterized as ineffable) and Strong Illusionism (classic phenomenal consciousness does not exist at all), anchored in physical "quasi-phenomenal properties" and François Kammerer’s cognitive-architectural "Illusion Problem."',
    intuitiveAnalogy:
      'Compare a computer’s desktop trash-can icon: clicking it genuinely deletes files (real quasi-phenomenal function), yet there is no literal miniature metal bucket inside the monitor—a stubborn interface illusion tricks users who lack hardware diagrams.',
    mechanism:
      'Frankish preserves real psychological/sensory differences by defining *quasi-phenomenal* properties: complex physical/reactive brain patterns (e.g., nociceptive alarm cascades plus avoidance urges) that introspection maps onto illusory simple phenomenal markers ("painfulness"). Because realists ask why an illusion wouldn’t vanish once you know the theory (like knowing the Müller-Lyer lines are equal yet still *seeing* them unequal!), Kammerer argues our innate phenomenal-concept architecture creates a cognitively impenetrable "phenomenal illusion"—even after mastering illusionism.',
    nuanceAndEdgeCases:
      'Strong Illusionism must strictly define "seeming" doxastically/dispositionally (being wired to judge and react *as if* intrinsic qualia occurred), because allowing even a sliver of *experiential* seeming immediately concedes phenomenal realism.',
    argueAndTeachPlaybook:
      'Sharpen the crucial distinction: Weak Illusionism keeps phenomenal consciousness (redefined scientifically, like Type-B), whereas Strong Illusionism eliminates phenomenal consciousness outright while preserving *quasi-phenomenal* physical states.',
    linkedConceptIds: ['frankish-dennett-illusionism', 'graziano-attention-schema-theory', 'meta-problem-of-consciousness', 'chalmers-type-a-f-taxonomy'],
    linkedSuiteIds: ['philosophy-of-mind', 'cognitive-science', 'neurophilosophy'],
    primarySource: 'Keith Frankish (2016); François Kammerer, "The Illusion of Conscious Experience" (Synthese, 2021)',
    recallAnchor: 'Strong Illusionism eliminates qualia, keeps real physical quasi-phenomenal states; Kammerer explains why the illusion resists debunking.',
  },

  // =========================================================================
  // 8. Indian Consciousness Traditions & Cross-Cultural Parallels (5 concepts)
  // =========================================================================
  {
    id: 'advaita-sakshi-chaitanya',
    name: 'Advaita Vedanta: Sakshi-Chaitanya, Adhyasa & Turiya',
    tier: 'Basic',
    subfield: SF.indianTraditions,
    definition:
      'Advaita Vedanta’s analysis of consciousness as unchanging, non-dual, self-luminous Witness Consciousness (Sakshi / Turiya), strictly distinct from changing mental modifications (antahkarana-vrittis) erroneously conflated with it via superimposition (adhyasa).',
    intuitiveAnalogy:
      'Vidyaranya’s Theater Lamp (Natakadipa): the ceiling lamp illuminates the patron, the dancers, and even the empty stage after everyone leaves—without itself dancing, aging, or blinking out when the performers exit.',
    mechanism:
      'Drawing on the *Mandukya Upanishad*’s four states—waking (*jagrat*), dreaming (*svapna*), deep dreamless sleep (*sushupti*), and *Turiya* (the invariant fourth ground)—Shankara’s *Adhyasa Bhashya* argues ordinary ego-consciousness confuses immutable Witness Awareness (*Drg*) with active mind-body states (*Drishya*). In deep sleep, thoughts and sensory objects vanish, yet upon waking one recalls "I slept happily knowing nothing"—cited by Advaitins as evidence that pure Witness Awareness persisted through the absence of thoughts.',
    nuanceAndEdgeCases:
      'Beware conflating *Sakshi* with a modern Kantian or Cartesian ego-subject: *Sakshi* is NOT an empirical thinker performing acts of judgment (*pramata* / empirical knower), which belongs to the reflected intellect (*cidabhasa* in the *antahkarana*).',
    argueAndTeachPlaybook:
      'Contrast "contents of consciousness" (thoughts, emotions, perceptions = *vrittis*) with "consciousness witnessing contents" (*Sakshi*)—helping Western students spot why Advaita dissolves the mind-body problem at the subject-object root.',
    linkedConceptIds: ['svaprakashatva-vs-paraprakashatva', 'samkhya-purusha-prakriti-reflection', 'kashmir-shaivism-prakasha-vimarsha'],
    linkedSuiteIds: ['indian-philosophy', 'phenomenology', 'metaphysics'],
    primarySource: 'Adi Shankara, Brahmasutra Bhashya (Adhyasa Bhashya); Vidyaranya, Panchadasi (Ch. 10); Mandukya Upanishad',
    recallAnchor: 'Sakshi = unchanging stage lamp illuminating mental movies (vrittis); Turiya persists beneath waking, dream, and deep sleep.',
  },
  {
    id: 'svaprakashatva-vs-paraprakashatva',
    name: 'Svaprakashatva (Self-Luminosity) vs. Paraprakashatva (Nyaya/Bhatta)',
    tier: 'Advanced',
    subfield: SF.indianTraditions,
    definition:
      'The classic Indian epistemological clash over whether consciousness reveals itself intrinsically in the moment of arising (Svaprakashatva) or remains un-apprehended until targeted by a separate subsequent cognition (Anuvyavasaya) or inference (Paraprakashatva).',
    intuitiveAnalogy:
      'Does a glowing lantern need a *second* lantern to see that it is shining (Advaita/Prabhakara/Dignaga say no; it shines by itself), or is every thought like an un-mirrored eye that can see a pot yet needs a *second* eye (Nyaya’s *anuvyavasaya*) to see itself?',
    mechanism:
      'Nyaya-Vaisheshika and Kumarila Bhatta’s Mimamsa defend *Paraprakashatva*: a first-order cognition (*vyavasaya*, "this is a pot") cognizes only the pot; only when an introspective after-cognition (*anuvyavasaya*, "I know the pot") arises—or via Kumarila’s inferred "cognizedness" (*jñatata*)—is the cognition itself grasped. Advaitins (Citsukha, Shankara) and Prabhakara Mimamsakas reply with an infinite regress argument (*anavastha*): if cognition C1 requires C2 to become conscious, C2 would require C3 ad infinitum—or leave C2 unconscious like Rosenthal’s HOT!',
    nuanceAndEdgeCases:
      'Notice the surgical difference between Advaita and Prabhakara Mimamsa: Prabhakara’s *triputi-pratyaksha* holds every single cognition reveals three things at once (knower, known object, and itself as momentary cognition), whereas Advaita holds only pure undivided *Chit* is timelessly self-luminous, never a sequence of fleeting mental episodes.',
    argueAndTeachPlaybook:
      'Draw the exact bridge on the board: Nyaya *Anuvyavasaya* <-> Rosenthal’s extrinsic HOT; Advaita/Buddhist *Svaprakashatva* <-> Kriegel/Zahavi same-order self-awareness!',
    linkedConceptIds: ['advaita-sakshi-chaitanya', 'buddhist-svasamvedana-debate', 'rosenthal-transitivity-and-hot', 'self-representational-same-order'],
    linkedSuiteIds: ['indian-philosophy', 'epistemology', 'philosophy-of-mind'],
    primarySource: 'Citsukha, Tattvapradipika; Gangesha, Tattvacintamani; Shankara, Brahmasutra Bhashya',
    recallAnchor: 'Svaprakasha (self-lit lamp) vs. Nyaya Anuvyavasaya (second-order spotlight)—ancient Indian anticipation of Same-Order vs. HOT.',
  },
  {
    id: 'samkhya-purusha-prakriti-reflection',
    name: 'Samkhya Dualism: Purusha, Buddhi & Reflection Theory',
    tier: 'Basic',
    subfield: SF.indianTraditions,
    definition:
      'Samkhya philosophy’s radical substance dualism separating plural, inactive, contentless conscious witnesses (Purushas) from dynamic unconscious psycho-physical matter (Prakriti, including intellect/Buddhi), bridged through reflection (pratibimba) in luminous sattva.',
    intuitiveAnalogy:
      'The Lame and the Blind (*Samkhyakarika* 21): Purusha can "see" (pure consciousness) yet cannot move or act; Prakriti (including brain/intellect *Buddhi*) can act and process complex thoughts yet is wholly blind/unconscious—together like a lame rider on a blind runner’s shoulders, they navigate the world.',
    mechanism:
      'Unlike Cartesian dualism where *cogito*-thinking belongs to immaterial soul, Samkhya assigns EVERY cognitive function—perception, memory, emotion, conceptual reasoning, ego-sense (*ahamkara*), and intellect (*buddhi*)—to material *Prakriti*! Because *buddhi* has a predominance of subtle *sattva* (clarity/luminosity), Purusha’s pure consciousness reflects upon *buddhi* (and per Vijñanabhikshu’s *anyonyapratibimba*, mutual reflection), making insentient mental processes appear conscious.',
    nuanceAndEdgeCases:
      'This is one of the sharpest contrasts in comparative philosophy: Descartes puts intellect/thought on the *soul* side of dualism; Samkhya puts ALL information-processing and cognitive thought inside unconscious physical *Prakriti* (almost like Chalmers’s "easy problems" in matter!), leaving *Purusha* strictly as pure non-functional witness consciousness!',
    argueAndTeachPlaybook:
      'Shock students with this historical inversion: Samkhya anticipates Chalmers’s Easy vs. Hard split by over two millennia—placing computation, memory, and reasoning squarely in physical *Prakriti* while reserving raw witnessing for *Purusha*.',
    linkedConceptIds: ['advaita-sakshi-chaitanya', 'chalmers-hard-problem', 'kashmir-shaivism-prakasha-vimarsha'],
    linkedSuiteIds: ['indian-philosophy', 'philosophy-of-mind', 'metaphysics'],
    primarySource: 'Ishvarakrishna, Samkhyakarika (vv. 17–21, 55–66); Vijñanabhikshu, Sankhyapravachanabhashya',
    recallAnchor: 'Samkhya puts mind/intellect (Buddhi) inside unconscious Prakriti; Purusha is pure inactive witness (lame rider on blind runner).',
  },
  {
    id: 'buddhist-svasamvedana-debate',
    name: 'Dignaga & Dharmakirti’s Svasamvedana vs. Madhyamaka Critique',
    tier: 'Intermediate',
    subfield: SF.indianTraditions,
    definition:
      'The intra-Buddhist debate between Dignaga/Dharmakirti’s reflexive self-awareness thesis (Svasamvedana—every cognition has dual aspect, simultaneously apprehending object-appearance and its own subjective experience) and Madhyamaka’s anti-essentialist refutation (Candrakirti, Shantideva).',
    intuitiveAnalogy:
      'Dignaga says a lit lamp illuminates both the table and itself without needing another lamp; Shantideva and Candrakirti reply with classic anti-reflexivity paradoxes: a sharp sword blade cannot cut itself, and a gymnast cannot climb onto their own shoulders.',
    mechanism:
      'Dignaga (*Pramanasamuccaya* I.11) and Dharmakirti (*Pramanavarttika*) advance the **Memory Argument** for *svasamvedana*: you can remember not merely "there was a blue patch" yesterday, but "I *saw* blue yesterday"; since memory can only recall what was previously experienced, the earlier cognition must have experienced *itself* at the time (otherwise an unconscious first cognition leaves an infinite regress of higher-order cognitions). Candrakirti (*Madhyamakavatara*) and Shantideva (*Bodhicaryavatara*) retort that memory doesn’t require *svasamvedana*: remembering the object ("blue") naturally entails inferential reconstruction ("I must have seen it"), whereas intrinsic self-cognition violates dependent origination (*shunyata*).',
    nuanceAndEdgeCases:
      'Note carefully: *Svasamvedana* is NOT an eternal Advaita Self (*Atman*); for Dignaga/Dharmakirti it is strictly *momentary* (*kshanika*), non-dual (*advaya*), non-conceptual reflexive awareness of fleeting conscious events—which Madhyamaka still rejects as reifying intrinsic nature (*svabhava*).',
    argueAndTeachPlaybook:
      'Teach the Memory Argument clearly—it remains one of the finest anti-HOT arguments in world philosophy—and pair it with Shantideva’s "sword cannot cut itself" reply.',
    linkedConceptIds: ['svaprakashatva-vs-paraprakashatva', 'self-representational-same-order', 'rosenthal-transitivity-and-hot'],
    linkedSuiteIds: ['indian-philosophy', 'epistemology', 'phenomenology'],
    primarySource: 'Dignaga, Pramanasamuccaya I.9–12; Dharmakirti, Pramanavarttika; Shantideva, Bodhicaryavatara IX.17–25',
    recallAnchor: 'Memory Argument proves momentary reflexive Svasamvedana; Madhyamaka counters "a sword cannot cut itself."',
  },
  {
    id: 'kashmir-shaivism-prakasha-vimarsha',
    name: 'Kashmir Shaivism: Prakasha (Luminosity) & Vimarsha (Self-Reflective Agency)',
    tier: 'Expert',
    subfield: SF.indianTraditions,
    definition:
      'Utpaladeva and Abhinavagupta’s Pratyabhijna non-dualism insisting that authentic consciousness (Samvit/Chit) unites two inseparable aspects: Prakasha (pure manifestive light) and Vimarsha (dynamic, self-aware, creative reflective power/freedom).',
    intuitiveAnalogy:
      'A spotless crystal mirror reflects sunlight brightly, yet a mirror is inert stone (*jada*) because it never *knows* or actively *savors* its own reflection; living consciousness is a self-knowing light that dynamically grasps "I am shining" (*Prakasha + Vimarsha*).',
    mechanism:
      'Abhinavagupta directly critiques both Advaita’s purely passive static *Sakshi* and Samkhya’s inactive *Purusha*: mere static luminosity (*Prakasha*) stripped of active self-reflective potency (*Vimarsha* / *Svatantrya*) would be indistinguishable from insentient matter! Even pre-linguistic perceptual awareness pulses with a subtle *spanda* (vibration) and implicit *aham-vimarsha* ("I-am-ness"), bridging raw phenomenality, dynamic agency, and cosmic manifestation without dualism or illusion-dismissal of the world.',
    nuanceAndEdgeCases:
      'Unlike Rosenthal’s *extrinsic* higher-order thought, *Vimarsha* is NOT a separate second mental state arriving later; it is the intrinsic, non-dual, self-resonant dynamism of consciousness itself.',
    argueAndTeachPlaybook:
      'Close the Indian tradition module with Abhinavagupta’s crystal challenge: ask whether passive witnessing alone (Advaita/Samkhya) explains active subjectivity, or whether consciousness intrinsically combines manifestive glow (*Prakasha*) with dynamic self-resonance (*Vimarsha*).',
    linkedConceptIds: ['advaita-sakshi-chaitanya', 'samkhya-purusha-prakriti-reflection', 'self-representational-same-order', 'svaprakashatva-vs-paraprakashatva'],
    linkedSuiteIds: ['indian-philosophy', 'phenomenology', 'aesthetics'],
    primarySource: 'Utpaladeva, Ishvarapratyabhijnakarika; Abhinavagupta, Ishvarapratyabhijnavimarshini',
    recallAnchor: 'Prakasha (light) without Vimarsha (dynamic self-awareness) = dead crystal; consciousness is self-resonant creative freedom.',
  },
];
