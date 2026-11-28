import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: "cons-q51",
    number: 51,
    tier: "Basic",
    subfield: SF.hardProblemModal,
    topic: "Kripke: Rigid Designators & Pain",
    sourceAnchor: "Saul Kripke, Naming and Necessity (1980), Lecture III",
    stem: "According to Saul Kripke, why does \"pain = C-fiber firing\" NOT behave like the true scientific identity \"heat = mean molecular kinetic energy\"?",
    options: [
      "Because \"pain\" is a definite description meaning \"whatever happens to cause crying\"",
      "Both \"pain\" and \"C-fiber firing\" are rigid designators, so any genuine feeling of pain IS pain, leaving no gap between appearance and reality to explain away the illusion of contingency",
      "Kripke argued that \"heat\" is a non-physical mental property while \"pain\" is purely linguistic",
      "Kripke claimed C-fibers do not exist in mammalian nervous systems",
    ],
    correctIndex: 1,
    correctExplanation:
      "Kripke observes that for heat, we distinguish the external phenomenon (molecular motion) from how it feels to us (the sensation of heat), so we can imagine the sensation without molecular motion. For pain, however, the subjective feel IS the essence of pain; both terms designate rigidly, so any apparent contingency cannot be explained away as an epistemic illusion about an intermediate sensation.",
    teachingTakeaway:
      "For pain, you cannot peel apart \"the appearance of pain\" from \"pain itself\"—feeling like pain just is being in pain.",
    distractorAnalysis: {
      0: {
        trapName: "Functional-Description Trap",
        whyTempting: "Causal-role functionalism defines pain by its behavior/causes.",
        refutation: "Kripke explicitly denies that \"pain\" is a non-rigid functional description; he argues \"pain\" picks out its referent rigidly by its immediate qualitative feel.",
      },
      2: {
        trapName: "Reversed Domain Trap",
        whyTempting: "Both heat and pain are discussed together in Lecture III.",
        refutation: "Kripke treats heat as an ordinary physical phenomenon (molecular motion) and pain as a mental phenomenon.",
      },
      3: {
        trapName: "Empirical Denial Trap",
        whyTempting: "Philosophers sometimes challenge empirical correlates.",
        refutation: "Kripke grants C-fiber firing as the placeholder neurobiological correlate for argument’s sake; his critique is modal and semantic.",
      },
    },
  },
  {
    id: "cons-q52",
    number: 52,
    tier: "Basic",
    subfield: SF.hardProblemModal,
    topic: "McGinn: Cognitive Closure",
    sourceAnchor: "Colin McGinn, \"Can We Solve the Mind–Body Problem?\" (1989)",
    stem: "What does Colin McGinn mean by claiming human beings are \"cognitively closed\" with respect to the mind–body problem?",
    options: [
      "Humans refuse to study neuroscience because of religious dogma",
      "Computers will eventually verify that consciousness does not exist",
      "Consciousness is a supernatural soul beyond all natural laws in the universe",
      "There IS a natural physical property P that bridges brain and consciousness, but human evolutionary cognitive faculties (introspection and empirical perception) are constitutionally unsuited to grasp P",
    ],
    correctIndex: 3,
    correctExplanation:
      "McGinn’s \"Transcendental Naturalism\" (often dubbed New Mysterianism) holds that consciousness is fully natural and physically grounded, yet human minds lack the concept-forming apparatus to apprehend the bridging property P—just as a monkey’s brain is cognitively closed to quantum mechanics.",
    teachingTakeaway:
      "Cognitive closure is an epistemological humility thesis within naturalism, NOT dualism or anti-science mysticism.",
    distractorAnalysis: {
      0: {
        trapName: "Sociological Bias Trap",
        whyTempting: "Moral or cultural taboos sometimes slow research.",
        refutation: "Closure is a structural cognitive limitation built into our perceptual and introspective faculties, not a voluntary refusal.",
      },
      1: {
        trapName: "Eliminativist Confusion",
        whyTempting: "Some theorists dismiss qualia altogether.",
        refutation: "McGinn is a staunch realist about consciousness; he thinks its neural basis is real but inaccessible to human concepts.",
      },
      2: {
        trapName: "Supernatural Dualism Trap",
        whyTempting: "\"Mysterian\" sounds mystical or anti-naturalist.",
        refutation: "McGinn explicitly insists the mind–body link is natural and non-miraculous; the mystery lies in our evolved cognitive limits, not in nature.",
      },
    },
  },
  {
    id: "cons-q53",
    number: 53,
    tier: "Basic",
    subfield: SF.hardProblemModal,
    topic: "Chalmers: Type-A Materialism",
    sourceAnchor: "David Chalmers, \"Consciousness and Its Place in Nature\" (2003)",
    stem: "In Chalmers’s taxonomy of views on consciousness (Types A–F), what defines \"Type-A Materialism\"?",
    options: [
      "Denying that there is any epistemic or explanatory gap over and above functional/behavioral explanation, and denying that philosophical zombies are even ideally conceivable",
      "Arguing that non-physical qualia causally intervene in quantum wave-function collapse",
      "Accepting an unbridgeable epistemic gap while insisting consciousness is still identical to brain states",
      "Holding that fundamental physical particles possess proto-phenomenal intrinsic properties",
    ],
    correctIndex: 0,
    correctExplanation:
      "Type-A Materialists (such as Dennett, analytic functionalists, and illusionists) hold that once all functional, cognitive, and behavioral facts are explained, nothing remains to explain—there is no Hard Problem and no genuine epistemic gap, so zombies are conceptually incoherent.",
    teachingTakeaway:
      "Type-A denies the epistemic gap altogether; Type-B accepts the epistemic gap while denying any ontological gap.",
    distractorAnalysis: {
      1: {
        trapName: "Type-D Dualism Confusion",
        whyTempting: "Quantum consciousness theories appear in Chalmers’s taxonomy.",
        refutation: "Interactionist dualism (including quantum collapse proposals) is Type-D, not Type-A.",
      },
      2: {
        trapName: "Type-B Materialism Confusion",
        whyTempting: "Both Type-A and Type-B are materialist/physicalist.",
        refutation: "Accepting an epistemic gap while rejecting an ontological gap is the hallmark of Type-B, not Type-A, materialism.",
      },
      3: {
        trapName: "Type-F Monism Confusion",
        whyTempting: "Type-F also claims compatibility with science.",
        refutation: "Intrinsic proto-phenomenal properties at the micro-level define Type-F (Russellian Monism / Panpsychism).",
      },
    },
  },
  {
    id: "cons-q54",
    number: 54,
    tier: "Basic",
    subfield: SF.hardProblemModal,
    topic: "Chalmers: Meta-Problem of Consciousness",
    sourceAnchor: "David Chalmers, \"The Meta-Problem of Consciousness\" (2018)",
    stem: "What phenomenon does the \"Meta-Problem of Consciousness\" ask us to explain?",
    options: [
      "Which specific brain wave frequency causes dreamless sleep",
      "How cosmic inflation produced carbon-based nervous systems",
      "Why physical systems like us judge, intuit, and systematically report that consciousness is puzzling and non-physical",
      "Why we have moral duties toward sentient non-human animals",
    ],
    correctIndex: 2,
    correctExplanation:
      "The meta-problem is an \"easy\" (functional/psychological) problem: explaining our phenomenal reports, puzzle intuitions, and judgments about consciousness in purely topic-neutral causal terms—and examining whether solving it debunks or reinforces realism.",
    teachingTakeaway:
      "The Hard Problem asks why we are conscious; the Meta-Problem asks why we keep talking and feeling puzzled about consciousness.",
    distractorAnalysis: {
      0: {
        trapName: "Clinical NCC Trap",
        whyTempting: "Neural correlates are easy problems.",
        refutation: "Sleep rhythms are ordinary neurobiology, not specifically the explanation of why humans form anti-physicalist puzzle intuitions.",
      },
      1: {
        trapName: "Cosmological Origin Drift",
        whyTempting: "Broader origins of life sometimes appear in panpsychism.",
        refutation: "Chalmers’s meta-problem focuses narrowly on explaining our *judgments and intuitions* about the hard problem.",
      },
      3: {
        trapName: "Applied Ethics Drift",
        whyTempting: "Consciousness grounds moral status.",
        refutation: "Moral patienthood is a normative issue, whereas the meta-problem targets the cognitive explanation of our consciousness intuitions.",
      },
    },
  },
  {
    id: "cons-q55",
    number: 55,
    tier: "Basic",
    subfield: SF.maryPhysicalism,
    topic: "Conee: Acquaintance Hypothesis",
    sourceAnchor: "Earl Conee, \"Physicalism and Phenomenal Qualities\" (1994)",
    stem: "How does Earl Conee’s \"Acquaintance Hypothesis\" answer Jackson’s Knowledge Argument without conceding non-physical facts?",
    options: [
      "Mary learns only how to ride a bicycle and paint landscapes",
      "Mary’s brain becomes dualistically connected to an astral plane",
      "Mary learns a non-propositional \"knowledge by acquaintance\" (direct experiential familiarity with a physical brain/color property) rather than a new propositional fact",
      "Mary already hallucinated red inside her room, so she learned nothing",
    ],
    correctIndex: 2,
    correctExplanation:
      "Drawing on Bertrand Russell’s distinction between knowledge by description and knowledge by acquaintance, Conee argues that leaving the room gives Mary direct experiential acquaintance with an already-known physical property (e.g., redness or V4 neural activity), not knowledge of a new non-physical truth.",
    teachingTakeaway:
      "Acquaintance Hypothesis: Mary learns a new *way of knowing* (direct familiarity), not a new *thing known* (fact) nor merely a practical skill.",
    distractorAnalysis: {
      0: {
        trapName: "Ability Hypothesis Conflation",
        whyTempting: "Both Ability and Acquaintance deny new propositional facts.",
        refutation: "Lewis/Nemirow reduce Mary’s gain to know-how abilities; Conee argues she gains non-propositional *objectual familiarity* (acquaintance), which is distinct from mere skill.",
      },
      1: {
        trapName: "Dualist Concession Trap",
        whyTempting: "Acquaintance sounds epistemically special.",
        refutation: "Conee is defending physicalism: the object of Mary’s acquaintance is wholly physical.",
      },
      3: {
        trapName: "Empirical Violation Trap",
        whyTempting: "One could deny the premise that Mary never experienced color.",
        refutation: "Conee accepts Jackson’s setup as stated (no prior color experience) and explains what changes upon exit.",
      },
    },
  },
  {
    id: "cons-q56",
    number: 56,
    tier: "Basic",
    subfield: SF.maryPhysicalism,
    topic: "Type-B Phenomenal Concept Strategy",
    sourceAnchor: "Brian Loar, \"Phenomenal States\" (1990/1997)",
    stem: "What is the core move of the \"Phenomenal Concept Strategy\" (Loar, Papineau, Balog) in defending physicalism against Mary’s Room?",
    options: [
      "Granting that Mary learns a genuinely new true *thought* (propositional fact under a new mode of presentation), while insisting the *referent* of her new phenomenal concept is identical to a physical neural property she already knew scientifically",
      "Claiming Mary forgets all her neuroscience the instant she sees a ripe tomato",
      "Accepting that qualia are non-physical properties causally produced by the brain",
      "Denying that Mary learns any new truth or proposition whatsoever upon seeing red",
    ],
    correctIndex: 0,
    correctExplanation:
      "Unlike Ability or Acquaintance views, the Phenomenal Concept Strategy allows Mary to learn a new proposition in the Fregean sense—just as Lois Lane learns \"Clark Kent flies\" after already knowing \"Superman flies\"—because phenomenal concepts pick out ordinary physical states in a conceptually isolated, first-person way.",
    teachingTakeaway:
      "New concept (Fregean sense) + old physical property (referent) = genuine cognitive surprise without ontological dualism.",
    distractorAnalysis: {
      1: {
        trapName: "Amnesia Caricature",
        whyTempting: "Sounds like a silly loophole.",
        refutation: "Mary retains all her scientific knowledge and integrates it with her new first-person recognitional concept.",
      },
      2: {
        trapName: "Property Dualism Trap",
        whyTempting: "Conceding new knowledge often sounds dualist.",
        refutation: "Proponents of the Phenomenal Concept Strategy are strict Type-B physicalists who deny non-physical properties.",
      },
      3: {
        trapName: "Ability/Type-A Confusion",
        whyTempting: "Ability theorists deny Mary learns any new propositional truth.",
        refutation: "The defining advantage of the Phenomenal Concept Strategy is that it concedes Mary gains genuine new propositional knowledge (Fregean thoughts) while keeping ontology physical.",
      },
    },
  },
  {
    id: "cons-q57",
    number: 57,
    tier: "Basic",
    subfield: SF.maryPhysicalism,
    topic: "Nida-Rümelin: Marianna’s Room",
    sourceAnchor: "Martine Nida-Rümelin, \"Pseudonormal Vision\" / Marianna’s Room (1995)",
    stem: "In Martine Nida-Rümelin’s \"Marianna’s Room\" thought experiment, Marianna leaves a black-and-white room and is first shown unlabeled color slides (no tomatoes or sky, no names). What does this variant highlight?",
    options: [
      "Marianna becomes permanently color-blind due to sudden light exposure",
      "Marianna instantly deduces wavelengths solely from first-person staring",
      "Marianna gains only the motor skill of naming paint swatches",
      "Marianna learns what it is like to experience a phenomenal color WITHOUT yet knowing which external object or English word (\"red\", \"blue\") corresponds to it, showing phenomenal belief is genuine propositional knowledge",
    ],
    correctIndex: 3,
    correctExplanation:
      "Marianna can form a truth-evaluable belief like \"the slide I saw earlier had the same phenomenal color as this painting, which turns out to be called blue\"—proving she acquired genuine propositional phenomenal knowledge (which can be true or false) even before knowing how to apply public color labels.",
    teachingTakeaway:
      "Marianna’s Room separates knowing *what an experience is like* (phenomenal belief) from knowing *which public color category* it tracks.",
    distractorAnalysis: {
      0: {
        trapName: "Clinical Distractor",
        whyTempting: "Physiological damage from dark-rearing happens in real biology.",
        refutation: "This is a philosophical thought experiment assuming healthy color vision upon emergence.",
      },
      1: {
        trapName: "Scientific Deduction Inversion",
        whyTempting: "Mary knows physical wavelengths.",
        refutation: "The whole point of unlabeled slides is that Marianna CANNOT deduce from phenomenal red alone whether the slide is physically red (700 nm) or blue (450 nm) in pseudonormal contexts.",
      },
      2: {
        trapName: "Ability Reduction Trap",
        whyTempting: "Naming swatches looks like an ability.",
        refutation: "Nida-Rümelin specifically designed Marianna to refute the Ability Hypothesis by showing she holds truth-apt beliefs prior to public naming abilities.",
      },
    },
  },
  {
    id: "cons-q58",
    number: 58,
    tier: "Basic",
    subfield: SF.accessOverflow,
    topic: "Weiskrantz: Blindsight",
    sourceAnchor: "Lawrence Weiskrantz, Blindsight: A Case Study and Implications (1986)",
    stem: "What clinical phenomenon is called \"blindsight\" (studied extensively by Lawrence Weiskrantz and discussed by Ned Block)?",
    options: [
      "Inability to recognize familiar faces while still seeing colors and shapes clearly (prosopagnosia)",
      "Damage to primary visual cortex (V1) leaving patients reporting no conscious visual experience in the affected hemifield, yet performing well above chance in forced-choice discrimination of orientation, motion, or location",
      "Temporary visual suppression caused by rapid eye saccades",
      "Complete retinal degeneration accompanied by vivid visual hallucinations (Charles Bonnet syndrome)",
    ],
    correctIndex: 1,
    correctExplanation:
      "In blindsight, lesions to V1 abolish reported conscious visual phenomenology in the scotoma, yet subcortical visual pathways (e.g., via superior colliculus and pulvinar) allow accurate forced-choice guessing and visuomotor reaching.",
    teachingTakeaway:
      "Blindsight serves as a classic empirical probe into whether information processing and behavioral discrimination can dissociate from phenomenal consciousness.",
    distractorAnalysis: {
      0: {
        trapName: "Prosopagnosia Trap",
        whyTempting: "Prosopagnosia is a famous visual dissociation.",
        refutation: "Prosopagnosics have normal conscious vision of facial features but fail at face-identity recognition.",
      },
      2: {
        trapName: "Saccadic Suppression Trap",
        whyTempting: "Involves unconscious visual modulation.",
        refutation: "Saccadic suppression is transient normal eye-movement gating, whereas blindsight results from focal V1 brain damage.",
      },
      3: {
        trapName: "Charles Bonnet Trap",
        whyTempting: "Both involve partial blindness and unusual visual reports.",
        refutation: "Charles Bonnet patients have conscious visual hallucinations due to eye/pathway loss; blindsight patients report seeing *nothing* in the blind field.",
      },
    },
  },
  {
    id: "cons-q59",
    number: 59,
    tier: "Basic",
    subfield: SF.accessOverflow,
    topic: "Sperling: Partial-Report Paradigm",
    sourceAnchor: "George Sperling, \"The Information Available in Brief Visual Presentations\" (1960)",
    stem: "In George Sperling’s classic 1960 experiment, participants see a 3×4 grid of 12 letters for 50 milliseconds. What dramatic asymmetry did Sperling discover?",
    options: [
      "Participants remembered numbers better than letters regardless of cueing",
      "Participants could only report letters presented to the left ear",
      "Participants could report all 12 letters only if they listened to Mozart beforehand",
      "In whole-report, subjects recall only ~4 letters; in partial-report (an auditory tone cues one row immediately AFTER the grid vanishes), they accurately recall ~3–4 letters from whichever row is cued",
    ],
    correctIndex: 3,
    correctExplanation:
      "Because the tone sounds *after* the grid disappears and reliably enables subjects to report ~75–100% of *any* cued row, Sperling concluded that nearly all 12 items are briefly held in a high-capacity iconic store before a ~4-item working-memory bottleneck limits full report.",
    teachingTakeaway:
      "The post-stimulus cue proves the information from all rows was present before selection, sparking the Block vs. Dennett debate over whether that store is consciously experienced.",
    distractorAnalysis: {
      0: {
        trapName: "Stimulus Category Trap",
        whyTempting: "Letters and digits are common tachistoscope stimuli.",
        refutation: "The central finding contrasts *whole-report* vs. *post-cued partial-report*, not letters vs. digits.",
      },
      1: {
        trapName: "Dichotic Listening Confusion",
        whyTempting: "Auditory attention uses left/right ear cues.",
        refutation: "Sperling’s task is a visual array experiment with pitch cues for top/middle/bottom visual rows.",
      },
      2: {
        trapName: "Pop-Psychology Distractor",
        whyTempting: "Sounds like a cognitive enhancement test.",
        refutation: "Sperling used high/medium/low pitch tones solely as spatial row cues immediately after display offset.",
      },
    },
  },
  {
    id: "cons-q60",
    number: 60,
    tier: "Basic",
    subfield: SF.accessOverflow,
    topic: "Inattentional vs. Change Blindness",
    sourceAnchor: "Mack & Rock (1998); Simons & Chabris (1999); Rensink et al. (1997)",
    stem: "How do \"inattentional blindness\" and \"change blindness\" differ conceptually in consciousness experiments?",
    options: [
      "Inattentional blindness is permanent brain damage; change blindness occurs only under general anesthesia",
      "Change blindness happens only in auditory tasks; inattentional blindness happens only in smell",
      "Inattentional blindness is failing to notice an unexpected visible object (like a person in a gorilla suit) while attention is absorbed elsewhere; change blindness is failing to notice a large alteration between two alternating scenes separated by a brief flicker or saccade",
      "Both terms are synonyms for congenital color blindness",
    ],
    correctIndex: 2,
    correctExplanation:
      "Inattentional blindness (e.g., Simons & Chabris’s invisible gorilla) measures failure to consciously register an unpredicted item outside focal attention; change blindness (Rensink’s flicker paradigm) measures failure to detect a major difference across interrupted views because focused attention is required to compare details across time.",
    teachingTakeaway:
      "Inattentional blindness = missing an unexpected object in view; change blindness = missing a difference across views.",
    distractorAnalysis: {
      0: {
        trapName: "Clinical Pathology Trap",
        whyTempting: "The word \"blindness\" suggests lesion or damage.",
        refutation: "Both occur routinely in neurologically healthy adults with normal vision.",
      },
      1: {
        trapName: "Modality Restriction Trap",
        whyTempting: "Inattentional deafness exists too.",
        refutation: "Both standard paradigms (gorillas and flickering cityscapes) are quintessentially visual.",
      },
      3: {
        trapName: "Ocular Deficit Trap",
        whyTempting: "Literal blindness terminology misleads beginners.",
        refutation: "Neither involves retinal cone defects or ocular impairment; both probe attentional limits on awareness.",
      },
    },
  },
  {
    id: "cons-q61",
    number: 61,
    tier: "Basic",
    subfield: SF.representationalHot,
    topic: "Rosenthal: Transitivity Principle",
    sourceAnchor: "David Rosenthal, Consciousness and Mind (2005)",
    stem: "What does David Rosenthal’s \"Transitivity Principle\" state about conscious mental states?",
    options: [
      "Every conscious state is logically identical to an external bodily movement",
      "A mental state is conscious only if the subject is aware of being in that mental state in a suitable way",
      "Consciousness passes directly from parents to children through genetic transcription",
      "If state A causes state B and B causes C, then A must be conscious",
    ],
    correctIndex: 1,
    correctExplanation:
      "Rosenthal’s Transitivity Principle anchors Higher-Order theories: a mental state M is *conscious* (state consciousness) iff the subject is aware of M—if you have no awareness at all of being in a pain or visual state, that state is not a conscious mental state for you.",
    teachingTakeaway:
      "Transitivity Principle: A conscious state is a state you are conscious *of* being in.",
    distractorAnalysis: {
      0: {
        trapName: "Analytical Behaviorism Trap",
        whyTempting: "Rylean behaviorism reduces mind to behavior.",
        refutation: "Rosenthal is a cognitive representationalist, not a behaviorist.",
      },
      2: {
        trapName: "Biological Inheritance Trap",
        whyTempting: "\"Transitivity\" sounds like transmission.",
        refutation: "It is a conceptual principle about mental awareness, not biological heredity.",
      },
      3: {
        trapName: "Mathematical Transitivity Trap",
        whyTempting: "In logic, \"transitivity\" means A→B and B→C implies A→C.",
        refutation: "In consciousness theory, \"transitivity\" means state consciousness requires *transitive consciousness* (being conscious *of* the state).",
      },
    },
  },
  {
    id: "cons-q62",
    number: 62,
    tier: "Basic",
    subfield: SF.representationalHot,
    topic: "Tye: PANIC Theory",
    sourceAnchor: "Michael Tye, Ten Problems of Consciousness (1995)",
    stem: "In Michael Tye’s First-Order Representationalism, what does the acronym \"PANIC\" stand for in explaining phenomenal consciousness?",
    options: [
      "Poised, Abstract, Nonconceptual, Intentional Content",
      "Prefrontal Activation, Neural Integration, and Corticality",
      "Perceptual, Attentional, Neurochemical, Intrinsic Content",
      "Physicalist Anti-Nonreductionist Identity Claim",
    ],
    correctIndex: 0,
    correctExplanation:
      "Tye defines phenomenal character as identical to PANIC: Poised (ready to impact belief/desire formation), Abstract (not bound to one concrete token object), Nonconceptual (fine-grained beyond linguistic concepts), Intentional Content.",
    teachingTakeaway:
      "PANIC = Poised, Abstract, Nonconceptual, Intentional Content—designed to distinguish conscious perceptual states from ordinary unconscious beliefs or thermostat signals.",
    distractorAnalysis: {
      1: {
        trapName: "Neuro-GNW Drift",
        whyTempting: "Prefrontal and integration sound like empirical theories.",
        refutation: "Tye’s PANIC is a philosophical representationalist analysis of phenomenal content, not a brain-region acronym.",
      },
      2: {
        trapName: "Plausible Backronym Trap",
        whyTempting: "Contains perceptual and attentional.",
        refutation: "Tye does not include \"Neurochemical\" or \"Intrinsic\" (in fact he rejects non-representational intrinsic qualia).",
      },
      3: {
        trapName: "Metaphysical Label Trap",
        whyTempting: "Tye is a physicalist.",
        refutation: "PANIC specifically names the four functional/representational conditions on intentional content.",
      },
    },
  },
  {
    id: "cons-q63",
    number: 63,
    tier: "Basic",
    subfield: SF.neuroScientific,
    topic: "Casali & Massimini: PCI",
    sourceAnchor: "Casali et al., \"A Theoretically Based Index of Consciousness Independent of Sensory Processing and Behavior\" (2013)",
    stem: "What does the Perturbational Complexity Index (PCI), developed by Marcello Massimini and Giulio Tononi’s team, measure in clinical neurology?",
    options: [
      "The algorithmic complexity (Lempel–Ziv compressibility) of spatiotemporal EEG brain responses evoked by a direct magnetic pulse (TMS) to the cortex",
      "How loudly a coma patient reacts to painful pinpricks",
      "The total glucose metabolic rate in the cerebellum alone",
      "The number of grey-matter folds visible on a structural MRI",
    ],
    correctIndex: 0,
    correctExplanation:
      "Inspired by IIT’s twin requirements of integration and differentiation, PCI \"zaps\" cortex with Transcranial Magnetic Stimulation (TMS) and measures how widespread (integrated) and diverse (non-compressible) the resulting cortical EEG echo is—reliably separating wakefulness/REM dreaming (>0.31) from deep NREM sleep and anesthesia (<0.31) without requiring patient movement.",
    teachingTakeaway:
      "PCI acts as a \"zap-and-zip\" empirical consciousness meter that bypasses motor paralysis and verbal report.",
    distractorAnalysis: {
      1: {
        trapName: "Behavioral Scale Trap",
        whyTempting: "Glasgow Coma Scale uses pain/motor responses.",
        refutation: "PCI was specifically engineered to detect consciousness even in completely locked-in or unresponsive patients who cannot move.",
      },
      2: {
        trapName: "Cerebellar Confound",
        whyTempting: "PET scans measure glucose metabolism.",
        refutation: "IIT predicts and PCI targets thalamocortical complexity, not cerebellar glucose consumption.",
      },
      3: {
        trapName: "Static Anatomy Trap",
        whyTempting: "Structural MRI shows cortical surface.",
        refutation: "PCI measures *dynamic perturbational* effective connectivity in real time, not static anatomy.",
      },
    },
  },
  {
    id: "cons-q64",
    number: 64,
    tier: "Basic",
    subfield: SF.neuroScientific,
    topic: "Lamme: Recurrent Processing Theory",
    sourceAnchor: "Victor Lamme, \"Towards a True Neural Stance on Consciousness\" (2006)",
    stem: "According to Victor Lamme’s Recurrent Processing Theory (RPT), what neural event is sufficient for visual phenomenal consciousness?",
    options: [
      "The initial unconscious feedforward sweep from retina to V1 alone",
      "Local horizontal and feedback (recurrent) loops between visual areas (such as V4/IT feeding back to V1), even BEFORE widespread fronto-parietal global broadcast",
      "Motor activation of the vocal cords to say \"I see red\"",
      "Activity restricted solely to the brainstem reticular activating system",
    ],
    correctIndex: 1,
    correctExplanation:
      "Lamme distinguishes Stage 1–2 (unconscious feedforward sweep) from Stage 3 (localized recurrent processing within sensory cortex), arguing Stage 3 already produces phenomenal experience (supporting Block’s overflow), while Stage 4 (widespread frontal recurrence) adds cognitive access and reportability.",
    teachingTakeaway:
      "RPT bridges IIT and GNW: local sensory feedback suffices for P-consciousness; frontal ignition adds A-consciousness.",
    distractorAnalysis: {
      0: {
        trapName: "Feedforward Confound",
        whyTempting: "Feedforward sweeps carry rich feature tuning (e.g., object categorization in 100 ms).",
        refutation: "Lamme explicitly cites masking experiments showing feedforward sweeps remain unconscious until feedback signals arrive.",
      },
      2: {
        trapName: "Motor Output Confound",
        whyTempting: "Verbal report proves access.",
        refutation: "Lamme sides with Block in separating phenomenal experience from verbal reportability.",
      },
      3: {
        trapName: "Arousal System Confusion",
        whyTempting: "Brainstem arousal enables waking.",
        refutation: "Reticular activation is an enabling background condition (vigilance), not the specific cortical recurrence RPT identifies with conscious content.",
      },
    },
  },
  {
    id: "cons-q65",
    number: 65,
    tier: "Basic",
    subfield: SF.neuroScientific,
    topic: "Seth: Beast Machine / Interoceptive Inference",
    sourceAnchor: "Anil Seth, Being You: A New Science of Consciousness (2021)",
    stem: "In Anil Seth’s \"Beast Machine\" theory (building on predictive processing and Damasio), what is the foundational driver of basic conscious selfhood and emotion?",
    options: [
      "Purely abstract mathematical theorem-proving in dorsolateral prefrontal cortex",
      "Passive bottom-up photography of external geometry on the retina",
      "Continuous predictive control and interoceptive inference aimed at regulating the living body’s internal physiological homeostasis (allostasis)",
      "Quantum entanglement between cortical microtubules and distant galaxies",
    ],
    correctIndex: 2,
    correctExplanation:
      "Seth argues that consciousness evolved not primarily to contemplate abstract truth, but because living organisms must continuously predict and regulate internal bodily states (heart rate, viscera, temperature, hunger) through interoceptive active inference—making conscious experience a \"controlled hallucination\" anchored in being a living organism.",
    teachingTakeaway:
      "We do not have conscious selves despite being biological bodies; we experience selfhood *because* our brains predictively manage bodily survival.",
    distractorAnalysis: {
      0: {
        trapName: "Rationalist Top-Down Trap",
        whyTempting: "Higher cognition is linked to human self-awareness.",
        refutation: "Seth emphasizes deep subcortical/insular homeostatic regulation shared with non-linguistic animals (\"beast machine\").",
      },
      1: {
        trapName: "Naive Realism / Feedforward Trap",
        whyTempting: "Perception feels like passive mirroring.",
        refutation: "Predictive processing treats perception as top-down generative prediction constrained by prediction errors, not passive photography.",
      },
      3: {
        trapName: "Orch-OR Conflation",
        whyTempting: "Penrose–Hameroff is another well-known biological theory.",
        refutation: "Seth’s predictive processing relies on Bayesian cortical/interoceptive circuits, not quantum microtubule collapse.",
      },
    },
  },
  {
    id: "cons-q66",
    number: 66,
    tier: "Basic",
    subfield: SF.panpsychismMonism,
    topic: "Russellian Structuralism & Quiddities",
    sourceAnchor: "Bertrand Russell, The Analysis of Matter (1927); Arthur Eddington (1928)",
    stem: "What fundamental limitation of physics did Bertrand Russell and Arthur Eddington highlight that modern Russellian Monists exploit?",
    options: [
      "Physics already proves that electrons have human-like visual experiences of blue",
      "Physics denies that energy or momentum is conserved inside living brains",
      "Physics cannot measure distances smaller than one millimeter",
      "Physics uses mathematical equations that specify only extrinsic, relational, and dispositional profiles (what particles DO to one another), saying nothing about the intrinsic categorical nature (quiddity) of matter in itself",
    ],
    correctIndex: 3,
    correctExplanation:
      "As Russell famously noted, physics describes the mathematical structure of causal relations (mass is how a thing accelerates under force; charge is how it attracts/repels), leaving open *what* it is in itself that bears those dispositions. Russellian Monism slots phenomenal or proto-phenomenal qualities into this intrinsic \"quiddity\" role.",
    teachingTakeaway:
      "Physics tells us what matter *does* (relational structure); consciousness tells us at least one thing matter *is* intrinsically.",
    distractorAnalysis: {
      0: {
        trapName: "Naive Anthropomorphic Trap",
        whyTempting: "Panpsychism is linked to Russell.",
        refutation: "Physics says nothing positive about consciousness in electrons; it leaves an *epistemic silence* about intrinsic natures that Russellian Monism fills.",
      },
      1: {
        trapName: "Anti-Conservation Trap",
        whyTempting: "Interactionist dualists sometimes challenge physical closure.",
        refutation: "A chief selling point of Russellian Monism is that it respects physical causal closure and conservation laws completely.",
      },
      2: {
        trapName: "Technological Scale Trap",
        whyTempting: "Experimental physics has resolution limits.",
        refutation: "Russell’s point is conceptual and structural—even at the Planck scale, equations remain purely relational.",
      },
    },
  },
  {
    id: "cons-q67",
    number: 67,
    tier: "Basic",
    subfield: SF.panpsychismMonism,
    topic: "Micropsychism vs. Cosmopsychism",
    sourceAnchor: "Philip Goff, Consciousness and Fundamental Reality (2017); Nagasawa & Wager (2016)",
    stem: "What distinguishes \"cosmopsychism\" from standard \"micropsychism\" within contemporary panpsychism?",
    options: [
      "Micropsychism grants consciousness only to brains, whereas cosmopsychism grants it only to stars",
      "Micropsychism treats tiny fundamental particles (like quarks) as fundamental bearers of experience that combine upward; cosmopsychism treats the universe as a whole as the single fundamental conscious cosmos from which macro-minds derive downward",
      "Cosmopsychism is a version of strict eliminative materialism",
      "Cosmopsychism denies that the universe exists, whereas micropsychism studies telescopes",
    ],
    correctIndex: 1,
    correctExplanation:
      "Micropsychism builds human minds bottom-up from micro-subjects (and faces the Combination Problem). Cosmopsychism combines Priority Monism (the cosmos is metaphysically prior to its parts) with panpsychism: the cosmos is fundamentally conscious, and individual subjects are derivative aspects—trading the Combination Problem for the Decombination Problem.",
    teachingTakeaway:
      "Micropsychism builds consciousness bottom-up (particles -> brains); cosmopsychism derives it top-down (cosmos -> brains).",
    distractorAnalysis: {
      0: {
        trapName: "Scale Strawman",
        whyTempting: "Astrophysics studies stars and neuroscience studies brains.",
        refutation: "Micropsychism focuses on *fundamental microphysics* (not brains), and cosmopsychism focuses on the *whole universe* as priority monism (not individual stars).",
      },
      2: {
        trapName: "Eliminativist Misclassification",
        whyTempting: "Both reject emergent dualism.",
        refutation: "Cosmopsychism is hyper-realist about consciousness, placing it at the ontological ground of the entire cosmos.",
      },
      3: {
        trapName: "Wordplay Confusion",
        whyTempting: "Both have technical prefixes.",
        refutation: "Cosmopsychism is a realist metaphysical monism about the entire physical universe.",
      },
    },
  },
  {
    id: "cons-q68",
    number: 68,
    tier: "Basic",
    subfield: SF.illusionismTime,
    topic: "Dennett: Heterophenomenology",
    sourceAnchor: "Daniel Dennett, Consciousness Explained (1991), Ch. 4",
    stem: "How does Daniel Dennett’s \"heterophenomenology\" instruct scientists to treat a subject’s first-person experiential reports?",
    options: [
      "Dismiss all verbal reports as worthless lies and rely solely on rat mazes",
      "Accept every subject’s report as infallible metaphysical proof of a Cartesian soul",
      "Replace all human subjects with random number generators",
      "Treat subjects’ sincere reports about how things SEEM to them as authoritative, incorrigible data about *what they believe and seem to experience*, while remaining neutral on whether inner intrinsic \"qualia\" actually exist as described",
    ],
    correctIndex: 3,
    correctExplanation:
      "Heterophenomenology (\"phenomenology of another\") treats first-person reports the way an anthropologist treats a tribe’s sincere mythology about a deity (\"Feenoman\"): we take seriously *what subjects sincerely believe and seem to experience* as real behavioral/cognitive facts to be explained, without automatically assuming the posited \"qualia\" exist literally as reported.",
    teachingTakeaway:
      "Heterophenomenology takes *seemings* as sacred empirical data, without treating *seemers’ metaphysics* as infallible.",
    distractorAnalysis: {
      0: {
        trapName: "Watsonian Behaviorism Trap",
        whyTempting: "Dennett rejects Cartesian introspection.",
        refutation: "Dennett explicitly insists we MUST collect and explain rich verbal/introspective reports—unlike classical behaviorists who banned talk of mental states.",
      },
      1: {
        trapName: "Incorrigibility Trap",
        whyTempting: "First-person authority is central in phenomenology.",
        refutation: "Heterophenomenology holds subjects are authoritative about *what seems* to them, NOT infallible about the underlying ontology of qualia.",
      },
      2: {
        trapName: "Absurdity Distractor",
        whyTempting: "None—clearly inconsistent with cognitive science.",
        refutation: "Dennett’s whole book engages detailed empirical psychophysics and verbal reports.",
      },
    },
  },
  {
    id: "cons-q69",
    number: 69,
    tier: "Basic",
    subfield: SF.indianTraditions,
    topic: "Advaita Vedanta: Sakshi-Chaitanya",
    sourceAnchor: "Shankara, Brahma Sutra Bhashya & Vivekacudamani / Upadeshasahasri",
    stem: "In Advaita Vedanta, what is \"Sakshi-Chaitanya\" (Witness Consciousness), and why can it never be grasped as an ordinary object of knowledge?",
    options: [
      "It is the non-objectifiable, self-luminous pure awareness that illuminates all thoughts, perceptions, and even their absence, and therefore cannot be reduced to one more witnessed object",
      "It is an unconscious bodily reflex controlled by the spinal cord",
      "It is the physical optic nerve that transmits visual sensations to the cortex",
      "It is a temporary emotional mood that arises only during deep sleep",
    ],
    correctIndex: 0,
    correctExplanation:
      "Advaita argues via the *drg-drsya-viveka* (seer–seen discrimination) principle: everything knowable as an object (body, senses, mind/manas, ego/ahamkara) is *drsya* (the seen) and therefore inert (*jada*), whereas *Sakshi* is the changeless witnessing subject (*drk*) by whose self-luminosity all mental modifications are revealed.",
    teachingTakeaway:
      "The eye that sees everything cannot turn itself into an object outside itself—Sakshi is the condition of all witnessing, never an item witnessed.",
    distractorAnalysis: {
      1: {
        trapName: "Inert Reflex Trap",
        whyTempting: "Samkhya/Advaita classify subtle matter as inert.",
        refutation: "Unconscious reflexes are *jada* (insentient), the exact opposite of luminous *Sakshi-Chaitanya*.",
      },
      2: {
        trapName: "Materialist Organ Trap",
        whyTempting: "\"Witness\" invokes visual metaphors.",
        refutation: "In Advaita, the physical sense organs (*indriyas*) and mind (*antahkarana*) are themselves witnessed objects, not the Witness.",
      },
      3: {
        trapName: "Mental Modification (*Vritti*) Trap",
        whyTempting: "Emotions and sleep states are studied in the Upanishads.",
        refutation: "Sakshi is invariant across waking, dreaming, and deep sleep (*turiya*/witness of the three states), not a passing mood.",
      },
    },
  },
  {
    id: "cons-q70",
    number: 70,
    tier: "Intermediate",
    subfield: SF.hardProblemModal,
    topic: "2D Semantics: Primary vs. Secondary Intension",
    sourceAnchor: "David Chalmers, The Conscious Mind (1996), Ch. 2 & 4",
    stem: "In Chalmers’s Two-Dimensional Semantics, why does \"Water = H2O\" have a DIFFERENT primary intension and secondary intension, whereas \"Consciousness\" does NOT?",
    options: [
      "Because \"water\" has no secondary intension at all in modal logic",
      "Because Twin Earth has no H2O and no physical chemistry",
      "\"Water\" is a rigid designator whose secondary intension tracks H2O, while its primary intension tracks \"the clear watery stuff around here\" (which could be XYZ on Twin Earth); for \"consciousness,\" the primary intension (\"what feels like this\") already fixes its essence in every world",
      "Because water boils at 100°C only in our universe, whereas consciousness boils at all temperatures",
    ],
    correctIndex: 2,
    correctExplanation:
      "With \"water\", we can conceive of watery XYZ because \"watery stuff\" (1-intension) comes apart from H2O (2-intension). With pain or consciousness, anything that feels like pain (1-intension) *is* pain (2-intension), so an apparent 1-possibility of physical duplicate without experience cannot be written off as mere superficial misidentification.",
    teachingTakeaway:
      "1-intension (functional/epistemic appearance) vs. 2-intension (metaphysical essence) splits apart for water, but fuses together for phenomenal consciousness.",
    distractorAnalysis: {
      0: {
        trapName: "Reversed Intension Trap",
        whyTempting: "2D terms are easy to swap.",
        refutation: "\"Water\" famously has a rigid secondary intension (H2O across all counterfactual worlds) precisely per Putnam and Kripke.",
      },
      1: {
        trapName: "Twin Earth Misreading",
        whyTempting: "Putnam’s Twin Earth uses XYZ.",
        refutation: "Putnam’s Twin Earth has XYZ instead of H2O, yet shares identical superficial macro-chemistry—which illustrates primary-intension equivalence, not the absence of chemistry.",
      },
      3: {
        trapName: "Irrelevant Physics Trap",
        whyTempting: "Boiling point relates to Kripke’s heat/water examples.",
        refutation: "The semantic distinction turns on how concepts pick out referents across worlds considered as actual vs. counterfactual, not boiling constants.",
      },
    },
  },
  {
    id: "cons-q71",
    number: 71,
    tier: "Intermediate",
    subfield: SF.hardProblemModal,
    topic: "Type-C Materialism vs. Type-B Materialism",
    sourceAnchor: "David Chalmers, \"Consciousness and Its Place in Nature\" (2003)",
    stem: "How does \"Type-C Materialism\" (e.g., Thomas Nagel’s early conjecture or Patricia Churchland’s future-science optimism) differ from \"Type-B Materialism\"?",
    options: [
      "Type-C asserts consciousness exists only in artificial silicon networks",
      "Type-C embraces Cartesian substance dualism permanently",
      "Type-C agrees there is a deep epistemic gap *given our current concepts*, but claims a future conceptual revolution or unknown physical discovery will eventually close the gap and make the physical-to-phenomenal entailment transparent",
      "Type-C claims qualia are illusions invented by Descartes",
    ],
    correctIndex: 2,
    correctExplanation:
      "Type-B says the epistemic gap is permanent (due to isolated phenomenal concepts) yet ontology is physical; Type-C says the gap is real *right now* only because our physics/neuroscience lacks the right future concepts—just as vitalism seemed puzzling before molecular biology. Chalmers argues Type-C ultimately collapses into Type-A, Type-B, Type-D, or Type-F.",
    teachingTakeaway:
      "Type-C bets on a *future scientific conceptual breakthrough* (\"currently inconceivable, eventually intelligible\"); Type-B accepts a *permanent* conceptual gap.",
    distractorAnalysis: {
      0: {
        trapName: "Substrate Chauvinism Distractor",
        whyTempting: "Silicon vs. biology appears in Chalmers.",
        refutation: "Type-C concerns future conceptual/scientific revolutions, not silicon exclusivity.",
      },
      1: {
        trapName: "Dualist Collapse Trap",
        whyTempting: "Acknowledging a deep current puzzle sounds dualist.",
        refutation: "Type-C is a physicalist position betting on future physical science.",
      },
      3: {
        trapName: "Type-A Illusionist Confusion",
        whyTempting: "Churchland is an eliminativist.",
        refutation: "Illusionism/Eliminativism (Type-A) denies the gap exists *even now*; Type-C admits a massive gap exists today.",
      },
    },
  },
  {
    id: "cons-q72",
    number: 72,
    tier: "Intermediate",
    subfield: SF.hardProblemModal,
    topic: "Type-D vs. Type-E Dualism",
    sourceAnchor: "David Chalmers, \"Consciousness and Its Place in Nature\" (2003)",
    stem: "In Chalmers’s framework, what is the critical difference between Type-D and Type-E Dualism regarding physical causal closure?",
    options: [
      "Type-D rejects physical causal closure (mental states causally influence physical brain events); Type-E accepts physical causal closure (physical events cause consciousness, which has no downward causal effect on the physical)",
      "Type-D is physicalist while Type-E is panpsychist",
      "Type-E gives consciousness extra physical force in muscles, whereas Type-D denies it",
      "Type-D holds consciousness exists only in dreams, while Type-E holds it exists only while awake",
    ],
    correctIndex: 0,
    correctExplanation:
      "Type-D (Interactionist Dualism, e.g., Descartes, Popper/Eccles, quantum collapse proposals) allows non-physical mental states to exert causal influence on physical matter, violating physical causal closure. Type-E (Epiphenomenalism, e.g., Huxley, early Jackson) preserves physical causal closure at the cost of making qualia causally inert.",
    teachingTakeaway:
      "Type-D sacrifices physical causal closure to save mental causation; Type-E preserves physical causal closure by sacrificing mental causation.",
    distractorAnalysis: {
      1: {
        trapName: "Type Classification Swap",
        whyTempting: "Six types (A–F) are easy to scramble.",
        refutation: "Types A–C are materialist, Types D–E are dualist, and Type-F is Russellian Monism/Panpsychism.",
      },
      2: {
        trapName: "Reversed Causation Trap",
        whyTempting: "\"Epi-\" might sound like \"extra power\".",
        refutation: "\"Epi-phenomenon\" means a secondary by-product like steam off a locomotive—causally downstream, never pushing the train.",
      },
      3: {
        trapName: "State-of-Vigilance Confusion",
        whyTempting: "Sleep/wakefulness distinguishes mental states.",
        refutation: "D vs. E is strictly a causal-metaphysical distinction about downward causation.",
      },
    },
  },
  {
    id: "cons-q73",
    number: 73,
    tier: "Intermediate",
    subfield: SF.hardProblemModal,
    topic: "Levine’s Explanatory Gap vs. Kripke’s Modal Argument",
    sourceAnchor: "Joseph Levine, \"Materialism and Qualia: The Explanatory Gap\" (1983)",
    stem: "Why does Joseph Levine resist moving directly from his \"Explanatory Gap\" to Kripke’s anti-materialist metaphysical conclusion?",
    options: [
      "Levine believes C-fibers are located in the spleen rather than the nervous system",
      "Levine thinks zombies are empirically common in hospital wards",
      "Levine claims water is not really H2O after all",
      "Levine treats the explanatory gap as an *epistemological* problem—we lack a transparent reductive explanation—which does not by itself rule out *metaphysical* identity (Type-B physicalism remains live)",
    ],
    correctIndex: 3,
    correctExplanation:
      "Levine (1983) carefully distinguishes epistemic reducibility from metaphysical identity: unlike Kripke and Chalmers, who infer from conceivability/explanatory failure to metaphysical non-identity, Levine argues we may have brute psychophysical identities we simply cannot conceptually see through.",
    teachingTakeaway:
      "Levine’s Explanatory Gap = epistemic humility (still compatible with Type-B physicalism); Kripke/Chalmers = modal leap to anti-physicalism.",
    distractorAnalysis: {
      0: {
        trapName: "Anatomical Nonsense",
        whyTempting: "C-fibers are a philosopher’s placeholder.",
        refutation: "Levine’s critique is purely conceptual/epistemic, not anatomical.",
      },
      1: {
        trapName: "Empirical Zombie Misreading",
        whyTempting: "Clinical zombies (e.g., sleepwalkers) are sometimes mentioned in pop-lit.",
        refutation: "Philosophical zombies are microphysically identical creatures lacking qualia—never diagnosed clinically.",
      },
      2: {
        trapName: "Chemistry Denial Trap",
        whyTempting: "Water = H2O is Levine’s contrast case.",
        refutation: "Levine uses Water = H2O as the paradigm of a *closed* explanatory gap (macroscopic liquid traits follow mechanistically from molecular properties).",
      },
    },
  },
  {
    id: "cons-q74",
    number: 74,
    tier: "Intermediate",
    subfield: SF.maryPhysicalism,
    topic: "Loar: Phenomenal Concepts as Recognitional Concepts",
    sourceAnchor: "Brian Loar, \"Phenomenal States\" (1990/1997)",
    stem: "In Brian Loar’s influential account, why can a phenomenal concept (e.g., *red-experience*) refer directly to a physical brain state without functioning like a theoretical scientific concept?",
    options: [
      "Because every recognitional concept must list a chemical formula in its meaning",
      "Because phenomenal concepts are type-demonstrative *recognitional concepts* (\"that kind of state\") triggered directly by introspection, conceptually independent of physical-functional descriptions even while picking out the exact same physical property",
      "Because phenomenal concepts are inherited directly from Plato’s Realm of Forms",
      "Because phenomenal concepts refer only to empty fictional characters like unicorns",
    ],
    correctIndex: 1,
    correctExplanation:
      "Loar argues that recognitional concepts (\"that sort of sensation\") have no theoretical physical-functional meaning built into their cognitive role—they classify states directly upon first-person acquaintance. Thus Mary’s inability to deduce them a priori from black-and-white physics reflects conceptual independence, not non-physical ontology.",
    teachingTakeaway:
      "Recognitional concepts link to brain states *directly* without carrying neuroscientific descriptions inside their sense.",
    distractorAnalysis: {
      0: {
        trapName: "Semantic Internalism Trap",
        whyTempting: "Theoretical terms carry descriptive definitions.",
        refutation: "Loar explicitly denies that recognitional concepts have chemical/functional definitions attached; that conceptual gap is *why* Mary is surprised.",
      },
      2: {
        trapName: "Platonist Drift",
        whyTempting: "Abstract Forms explain non-physical concepts.",
        refutation: "Loar is a staunch physicalist explaining how concepts work inside neural architecture.",
      },
      3: {
        trapName: "Illusionist Reference Failure",
        whyTempting: "Illusionists compare qualia to unicorns/witches.",
        refutation: "Loar thinks phenomenal concepts genuinely *refer*—to real physical brain properties.",
      },
    },
  },
  {
    id: "cons-q75",
    number: 75,
    tier: "Intermediate",
    subfield: SF.maryPhysicalism,
    topic: "Nemirow & Lewis: Ability Hypothesis Details",
    sourceAnchor: "David Lewis, \"What Experience Teaches\" (1988); Laurence Nemirow (1980)",
    stem: "Which exact trio of cognitive abilities do Laurence Nemirow and David Lewis say Mary gains when she finally experiences red, instead of learning a new fact?",
    options: [
      "The abilities to compute Fourier transforms, measure photons, and isolate DNA",
      "The abilities to teleport, control autonomic heartbeat, and read others’ minds",
      "The abilities to hallucinate, to sleep deeply, and to speak French",
      "The abilities to *recognize* red experiences, *imagine* seeing red, and *remember* what red looks like",
    ],
    correctIndex: 3,
    correctExplanation:
      "Lewis specifies that knowing what an experience is like is purely *know-how*: the abilities to remember the experience, imagine it at will, and recognize it when it recurs—none of which constitutes grasping a new non-physical proposition.",
    teachingTakeaway:
      "Lewis’s trio: Remember, Imagine, Recognize (RIR)—three practical capacities masquerading as factual knowledge.",
    distractorAnalysis: {
      0: {
        trapName: "Theoretical Science Trap",
        whyTempting: "Mary is a brilliant scientist.",
        refutation: "Mary *already* mastered photon and optical science inside the black-and-white room.",
      },
      1: {
        trapName: "Paranormal Distractor",
        whyTempting: "Clearly incompatible with physicalism.",
        refutation: "Lewis defends strict physicalist naturalism.",
      },
      2: {
        trapName: "Irrelevant Skill Set",
        whyTempting: "Mentions mental capacities.",
        refutation: "Language and sleep are unrelated to Jackson’s color-experience puzzle.",
      },
    },
  },
  {
    id: "cons-q76",
    number: 76,
    tier: "Intermediate",
    subfield: SF.maryPhysicalism,
    topic: "Dennett: RoboMary",
    sourceAnchor: "Daniel Dennett, \"What RoboMary Knows\" (2006)",
    stem: "What does Daniel Dennett aim to expose with his \"RoboMary\" thought experiment (a color-blind robot equipped with complete knowledge of its own software and color hardware)?",
    options: [
      "That black-and-white cameras possess richer qualia than human retinas",
      "That robots automatically develop Cartesian souls once programmed in C++",
      "That Jackson wrongly assumes a knower of ALL physical facts would still be surprised—whereas if RoboMary genuinely knows every detail of how her system responds to red, she could already compute and simulate the exact internal reaction before seeing a red tomato",
      "That artificial intelligence can never discriminate wavelengths",
    ],
    correctIndex: 2,
    correctExplanation:
      "Dennett argues that our intuition that Mary learns something new is an \"intuition pump\" glitch caused by failing to imagine someone who *truly* knows all physical/functional facts: RoboMary could deliberately edit her own software/look-up state to know precisely how a red input would adjust every downstream belief, tendency, and disposition—leaving zero surprise upon exit.",
    teachingTakeaway:
      "RoboMary is the classic Type-A counterattack: we underestimate what \"knowing ALL physical facts\" actually includes.",
    distractorAnalysis: {
      0: {
        trapName: "Absurd Reversal",
        whyTempting: "Mentions black-and-white cameras.",
        refutation: "Dennett uses RoboMary’s monochrome cameras merely to mirror Mary’s black-and-white room.",
      },
      1: {
        trapName: "Dualist Inversion",
        whyTempting: "Thought experiments often get used by dualists.",
        refutation: "Dennett is an anti-dualist Type-A physicalist/illusionist.",
      },
      3: {
        trapName: "Anti-AI Capability Trap",
        whyTempting: "Critics often claim machines lack qualia.",
        refutation: "RoboMary is explicitly designed to demonstrate that complete physical knowledge includes complete internal state modeling.",
      },
    },
  },
  {
    id: "cons-q77",
    number: 77,
    tier: "Intermediate",
    subfield: SF.maryPhysicalism,
    topic: "Jackson: 1982 Epiphenomenalism vs. Later Shift",
    sourceAnchor: "Frank Jackson, \"Epiphenomenal Qualia\" (1982) vs. \"Mind and Illusion\" (2003)",
    stem: "In his original 1982 article, what metaphysical conclusion did Frank Jackson draw from Mary’s Room, and why did he call himself a \"qualia freak\"?",
    options: [
      "He maintained that verbal reports prove non-physical qualia push muscles during speech",
      "He concluded that physicalism is false and defended *epiphenomenalism*—holding that non-physical qualia are real by-products of brain activity that play no causal role in physical behavior",
      "He concluded that Mary only gained a practical motor habit (Ability Hypothesis)",
      "He argued that brain neurons are fundamentally composed of conscious micro-atoms",
    ],
    correctIndex: 1,
    correctExplanation:
      "Long before his 1998/2003 conversion to representationalism, Jackson (1982) embraced epiphenomenalist dualism: qualia are real, non-physical properties outside complete physical science, yet causally impotent regarding physical movement (leaving physical causal closure intact)—though critics soon objected this made it inexplicable how we ever know or talk about qualia.",
    teachingTakeaway:
      "1982 Jackson = Epiphenomenalist Dualist (\"qualia freak\"); 2003 Jackson = Physicalist Representationalist.",
    distractorAnalysis: {
      0: {
        trapName: "Interactionism Confusion",
        whyTempting: "Descartes made mind push the pineal gland.",
        refutation: "The title \"Epiphenomenal Qualia\" explicitly denotes *non-interacting* (causally idle) qualia.",
      },
      2: {
        trapName: "Physicalist Rejoinder Swap",
        whyTempting: "Ability Hypothesis is closely linked to the Mary debate.",
        refutation: "Nemirow and Lewis proposed the Ability Hypothesis *against* Jackson.",
      },
      3: {
        trapName: "Panpsychism Confusion",
        whyTempting: "Both reject standard physicalism.",
        refutation: "Panpsychism is Strawson/Chalmers’s Type-F view; early Jackson argued for Type-E epiphenomenalism.",
      },
    },
  },
  {
    id: "cons-q78",
    number: 78,
    tier: "Intermediate",
    subfield: SF.accessOverflow,
    topic: "No-Report Paradigms in Consciousness Science",
    sourceAnchor: "Tsuchiya, Wilke, Frässle & Lamme, \"No-Report Paradigms: Extracting the True Neural Correlates of Consciousness\" (2015)",
    stem: "Why were \"no-report paradigms\" (such as tracking involuntary eye-tracking reflexes during binocular rivalry without asking for button presses) introduced into NCC neuroscience?",
    options: [
      "To separate the neural correlates of *conscious experience itself* from neural activity caused merely by *post-perceptual cognitive report, working memory, and motor planning* in prefrontal cortex",
      "To prove that eye muscles are the seat of human visual awareness",
      "To ensure subjects hallucinate random sounds while watching grids",
      "To save money by testing patients while they are dead",
    ],
    correctIndex: 0,
    correctExplanation:
      "Standard report tasks force subjects to notice, remember, decide, and press a button—generating massive frontal-parietal activation. When Tsuchiya, Frässle, and colleagues measured rivalry percept switches via reflexive optokinetic nystagmus (OKN) and pupil dilation without report tasks, much of the frontal activity vanished while posterior sensory correlates remained.",
    teachingTakeaway:
      "Report paradigms contaminate the \"true NCC\" with decision/motor/working-memory confounds; no-report paradigms strip away the reporting machinery.",
    distractorAnalysis: {
      1: {
        trapName: "Peripheral Organ Confusion",
        whyTempting: "Eye tracking (OKN) is central to the method.",
        refutation: "OKN is used solely as an indirect *readout* of cortical visual dominance, not as the generator of consciousness.",
      },
      2: {
        trapName: "Cross-Modal Hallucination Trap",
        whyTempting: "Sensory paradigms vary.",
        refutation: "Binocular rivalry presents competing images to the two eyes; no auditory hallucination is induced.",
      },
      3: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "No-report studies require living, awake subjects whose perceptual switches are inferred objectively via physiology.",
      },
    },
  },
  {
    id: "cons-q79",
    number: 79,
    tier: "Intermediate",
    subfield: SF.accessOverflow,
    topic: "Kouider & Cohen: Partial Awareness / Ensemble Gist",
    sourceAnchor: "Sid Kouider et al. (2010); Michael Cohen & Daniel Dennett (2011)",
    stem: "How do Sid Kouider’s \"Partial Awareness Hypothesis\" and Michael Cohen’s \"Ensemble Statistics\" model challenge Block’s interpretation of Sperling’s 12-letter grid?",
    options: [
      "They argue subjects consciously access only *low-level fragments, vague proto-shapes, and summary ensemble gist* (\"a busy 3×4 grid of letter-like shapes\"), while specific letter identities remain unconscious until post-cued attention amplifies one row",
      "They argue Sperling faked all his laboratory reaction-time logs",
      "They hold that auditory tones erase visual working memory instantly",
      "They claim subjects actually consciously read all 12 letters in crystal-clear serif font before forgetting 8 of them",
    ],
    correctIndex: 0,
    correctExplanation:
      "Critics of overflow argue that the felt richness of the 12-letter array is explained without postulating unaccessed phenomenology: we consciously *access* coarse ensemble statistics (\"rows of black letters\") plus ~4 focal items, mistaking that generic gist for detailed conscious awareness of every specific letter.",
    teachingTakeaway:
      "Overflow says we experience 12 specific letters while accessing 4; Partial Awareness says we access 4 specific letters + generic \"lettery gist\" (zero overflow).",
    distractorAnalysis: {
      1: {
        trapName: "Ad Hominem Fraud Distractor",
        whyTempting: "Disputes in science can seem heated.",
        refutation: "Sperling’s empirical data are universally replicated; the dispute is strictly over their *phenomenological interpretation*.",
      },
      2: {
        trapName: "Reversed Cue Role",
        whyTempting: "Auditory tones follow the display.",
        refutation: "The post-stimulus tone *rescues/selects* one row from iconic decay, rather than erasing working memory.",
      },
      3: {
        trapName: "Overflow Concession Trap",
        whyTempting: "Sounds like rich phenomenology.",
        refutation: "That is closer to Block’s position; Kouider and Cohen explicitly *deny* conscious identity representation of all 12 unaccessed letters.",
      },
    },
  },
  {
    id: "cons-q80",
    number: 80,
    tier: "Intermediate",
    subfield: SF.accessOverflow,
    topic: "Split-Brain & Phenomenal Unity Puzzles",
    sourceAnchor: "Thomas Nagel, \"Brain Bisection and the Unity of Consciousness\" (1971)",
    stem: "What philosophical puzzle did Thomas Nagel draw from Sperry and Gazzaniga’s split-brain (corpus callosotomy) patients?",
    options: [
      "That the two disconnected hemispheres clearly belong to two separate biological species",
      "That there may be NO determinate whole number (\"one\" vs. \"two\") of conscious subjects in a split-brain patient—challenging our everyday assumption that minds are clean, indivisible atomic units",
      "That language resides exclusively in the cerebellum after callosotomy",
      "That patients immediately lose all conscious vision in both eyes",
    ],
    correctIndex: 1,
    correctExplanation:
      "Nagel notes that in artificial laboratory tachistoscope setups, left and right hemispheres exhibit incompatible intentions and isolated knowledge (suggesting two minds), yet in everyday life the patient acts as one seamlessly integrated person (suggesting one mind)—undermining simple Cartesian assumptions of absolute numerical unity.",
    teachingTakeaway:
      "Split-brain cases threaten the idea that \"how many conscious subjects are here?\" always has a neat whole-number answer.",
    distractorAnalysis: {
      0: {
        trapName: "Taxonomy Absurdity",
        whyTempting: "None.",
        refutation: "Split-brain patients remain fully human; only callosal interhemispheric white-matter fibers are severed.",
      },
      2: {
        trapName: "Anatomical Error Trap",
        whyTempting: "Lateralization is central to split-brain findings.",
        refutation: "Speech production typically resides in the *left cerebral hemisphere*, not the cerebellum.",
      },
      3: {
        trapName: "Sensory Blindness Trap",
        whyTempting: "Visual hemifield separation is part of the test.",
        refutation: "Patients have intact vision; each visual hemifield simply projects initially to the contralateral hemisphere without callosal sharing.",
      },
    },
  },
  {
    id: "cons-q81",
    number: 81,
    tier: "Intermediate",
    subfield: SF.representationalHot,
    topic: "Rosenthal: Non-Inferential & Assertoric HOTs",
    sourceAnchor: "David Rosenthal, \"A Theory of Consciousness\" (1990) / Consciousness and Mind (2005)",
    stem: "In David Rosenthal’s Higher-Order Thought (HOT) theory, why must the higher-order thought be BOTH *assertoric* (a belief-like thought) and *experienced as non-inferential*?",
    options: [
      "Because unconscious states never influence human behavior",
      "Because higher-order thoughts must occur at least ten minutes after the first-order pain",
      "Because otherwise merely *wondering* if I am in pain, or deducing from a therapist’s remark that I have repressed anger, would falsely count as making that unconscious state conscious",
      "Because only spoken sentences pronounced out loud count as thoughts",
    ],
    correctIndex: 2,
    correctExplanation:
      "If I merely *doubt* or *wonder* whether I feel jealous, that isn’t assertoric; and if I come to believe I have repressed hostility *only by conscious inference* from my therapist’s explanation, I still don’t *consciously feel* jealous. Hence Rosenthal requires an assertoric HOT that *seems* immediate/non-inferential to the subject.",
    teachingTakeaway:
      "HOT theory blocks trivial counterexamples (doubts and inferential self-diagnoses) via the \"assertoric + subjectively non-inferential\" constraint.",
    distractorAnalysis: {
      0: {
        trapName: "Cartesian Transparency Bias",
        whyTempting: "Classic Cartesians equated mind with consciousness.",
        refutation: "Rosenthal stresses that unconscious beliefs, desires, and repressed emotions strongly govern behavior.",
      },
      1: {
        trapName: "Temporal Delay Trap",
        whyTempting: "Higher-order processing might take milliseconds.",
        refutation: "A ten-minute delay would break real-time consciousness; HOTs occur virtually simultaneously.",
      },
      3: {
        trapName: "Verbal-Output Confound",
        whyTempting: "Rosenthal emphasizes human language capacities.",
        refutation: "HOTs are internal mental representational states, not overt vocalizations.",
      },
    },
  },
  {
    id: "cons-q82",
    number: 82,
    tier: "Intermediate",
    subfield: SF.representationalHot,
    topic: "Carruthers: Dispositional HOT vs. Actualist HOT",
    sourceAnchor: "Peter Carruthers, Phenomenal Consciousness (2000)",
    stem: "Why does Peter Carruthers propose a *dispositional* Higher-Order Thought theory instead of David Rosenthal’s *actualist* HOT theory?",
    options: [
      "Because Carruthers thinks only non-living rocks possess actual thoughts",
      "Because actualist HOT denies that perception uses sensory organs",
      "Because dispositional HOT rejects any connection between consciousness and representation",
      "To avoid cognitive overload: a perceptual state becomes conscious not by actually generating thousands of separate higher-order thoughts for every pixel of experience, but by being broadcast into a global workspace *available* (disposed) to a mindreading faculty",
    ],
    correctIndex: 3,
    correctExplanation:
      "A classic objection to Rosenthal’s actualist HOT is cognitive overload: when looking at a richly textured forest, must my brain actually form thousands of concurrent higher-order thoughts? Carruthers solves this by making the HOT *dispositional*—states entering a consumer workspace acquire dual analog/higher-order content simply by being *available* to mindreading.",
    teachingTakeaway:
      "Actualist HOT requires an *occurring* meta-thought (risking cognitive overload); Dispositional HOT requires *availability* to a higher-order faculty.",
    distractorAnalysis: {
      0: {
        trapName: "Panpsychism Strawman",
        whyTempting: "None.",
        refutation: "Carruthers’s theory applies strictly to cognitive architectures with Theory of Mind / mindreading systems.",
      },
      1: {
        trapName: "Anti-Sensory Trap",
        whyTempting: "HOT treats higher states as non-sensory thoughts.",
        refutation: "Actualist HOT still takes *first-order* perceptual states to originate via sensory organs.",
      },
      2: {
        trapName: "Anti-Representationalist Trap",
        whyTempting: "Dual-content terminology sounds complex.",
        refutation: "Carruthers is a staunch representationalist relying on teleosemantic consumer semantics.",
      },
    },
  },
  {
    id: "cons-q83",
    number: 83,
    tier: "Intermediate",
    subfield: SF.representationalHot,
    topic: "Prinz: AIR Theory",
    sourceAnchor: "Jesse Prinz, The Conscious Brain (2012)",
    stem: "According to Jesse Prinz’s \"AIR\" theory (Attended Intermediate-level Representations), why do NEITHER low-level retinal/V1 features NOR high-level abstract conceptual categories constitute the direct locus of visual consciousness?",
    options: [
      "Because high-level conceptual thoughts occur exclusively in the spinal cord",
      "Because consciousness resides at the *intermediate* sensory level (roughly Jackendoff’s viewpoint-specific 2.5D sketch—contours, surfaces, colors) *only when modulated by attention* so it becomes available to working memory",
      "Because human eyes cannot detect colors or edges at all",
      "Because Prinz agrees with Dennett that all consciousness is an illusion",
    ],
    correctIndex: 1,
    correctExplanation:
      "Building on Ray Jackendoff’s \"Intermediate Level Theory,\" Prinz argues we don’t consciously see raw photoreceptor pixels (low level) nor pure viewpoint-invariant dictionary concepts (high level); we see coherent viewpoint-bound surfaces and colors (intermediate level), and attention (\"A\" in AIR) makes them available to working memory (hence conscious).",
    teachingTakeaway:
      "AIR = Attended (not passive) + Intermediate-level (Jackendoff’s 2.5D surface/feature representations) + Representations.",
    distractorAnalysis: {
      0: {
        trapName: "Anatomical Nonsense",
        whyTempting: "Mentions high-level processing.",
        refutation: "High-level conceptual categorization occurs in anterior temporal and prefrontal association cortices, not the spinal cord.",
      },
      2: {
        trapName: "Sensory Deficit Trap",
        whyTempting: "Rejects V1 as the direct phenomenal site.",
        refutation: "Retina and V1 carry crucial color/edge input, even if phenomenology corresponds to intermediate viewpoint-bound surface levels.",
      },
      3: {
        trapName: "Illusionist Conflation",
        whyTempting: "Prinz is a neuro-functionalist.",
        refutation: "Prinz is a realist about phenomenal consciousness, proposing a reductive neurocognitive theory of it.",
      },
    },
  },
  {
    id: "cons-q84",
    number: 84,
    tier: "Intermediate",
    subfield: SF.representationalHot,
    topic: "Kriegel: Same-Order Self-Representationalism",
    sourceAnchor: "Uriah Kriegel, Subjective Consciousness: A Self-Representational Theory (2009)",
    stem: "How does Uriah Kriegel’s \"Self-Representational\" (Same-Order) theory steer a middle path between First-Order theories (Tye) and Higher-Order theories (Rosenthal)?",
    options: [
      "It denies that mental states represent the external world at all",
      "It claims only third-person observers can tell whether someone is awake",
      "It reduces consciousness to liver enzyme activity",
      "It agrees with HOT that a conscious state must represent *itself* (transitivity), but insists that this self-awareness is *intrinsic* to the same unified state (\"peripheral inner awareness\") rather than residing in a numerically distinct second state",
    ],
    correctIndex: 3,
    correctExplanation:
      "Inspired by Brentano and phenomenology, Kriegel preserves Rosenthal’s Transitivity insight (being conscious involves awareness of the state) while avoiding infinite regress and \"targetless HOT\" worries by arguing a conscious experience has two intentional aspects integrated into ONE complex state: focal awareness of the blue sky + peripheral awareness of itself.",
    teachingTakeaway:
      "First-order = world-directed only; Higher-order = distinct meta-state; Same-order = one state representing both world (focally) and itself (peripherally).",
    distractorAnalysis: {
      0: {
        trapName: "Solipsistic World-Denial Trap",
        whyTempting: "\"Self-representational\" sounds purely inward.",
        refutation: "Kriegel stresses that focal awareness remains directed outward at external objects (e.g., the blue sky).",
      },
      1: {
        trapName: "Third-Person Verificationism Trap",
        whyTempting: "Resembles behaviorism or heterophenomenology.",
        refutation: "Kriegel defends deep first-person subjectivity (\"for-me-ness\").",
      },
      2: {
        trapName: "Biological Absurdity",
        whyTempting: "None.",
        refutation: "Kriegel works squarely within philosophy of mind and neural-representational integration.",
      },
    },
  },
  {
    id: "cons-q85",
    number: 85,
    tier: "Intermediate",
    subfield: SF.neuroScientific,
    topic: "Dehaene: Global Ignition & P3b",
    sourceAnchor: "Stanislas Dehaene, Consciousness and the Brain (2014)",
    stem: "In Stanislas Dehaene’s experimental signatures of Global Neuronal Workspace (GNW), what happens around 270–350 ms post-stimulus when a masked image crosses the threshold into conscious reportability?",
    options: [
      "A sudden, non-linear \"global ignition\" sweeps into long-range fronto-parietal networks, producing a sustained positive EEG deflection known as the P3b wave and synchronized high-frequency gamma/beta communication",
      "The brain exhibits completely flat EEG lines matching clinical brain death",
      "Only the spinal motor neurons depolarize without cortical involvement",
      "Brain activity shrinks silently into primary visual cortex V1 and vanishes",
    ],
    correctIndex: 0,
    correctExplanation:
      "In contrast to subliminal masked words—whose activation dies out quickly in early sensory pathways—supraliminal stimuli trigger an all-or-none \"ignition\" across prefrontal and parietal workspace neurons around ~300 ms (the P3b event-related potential), making the content globally broadcast.",
    teachingTakeaway:
      "GNW’s empirical calling card: non-linear late (~300 ms) fronto-parietal ignition + P3b wave.",
    distractorAnalysis: {
      1: {
        trapName: "Isoelectric Confound",
        whyTempting: "Deep anesthesia flattens EEG.",
        refutation: "Conscious ignition is high-complexity, synchronized broad cortical engagement, the exact opposite of flatline isoelectric EEG.",
      },
      2: {
        trapName: "Spinal Reflex Trap",
        whyTempting: "Behavior can occur reflexively.",
        refutation: "GNW identifies consciousness specifically with cortical fronto-parietal broadcast, never isolated spinal arcs.",
      },
      3: {
        trapName: "Subliminal Decay Profile",
        whyTempting: "Early V1 activity definitely happens for visual stimuli.",
        refutation: "Dying out in sensory cortex characterizes *unconscious* subliminal masked stimuli in Dehaene’s experiments.",
      },
    },
  },
  {
    id: "cons-q86",
    number: 86,
    tier: "Intermediate",
    subfield: SF.neuroScientific,
    topic: "IIT: Mapping Axioms to Postulates",
    sourceAnchor: "Giulio Tononi et al., \"Integrated Information Theory: From Consciousness to Its Physical Substrate\" (2016)",
    stem: "In IIT 3.0/4.0, what do the \"Information\" and \"Integration\" axioms assert about EVERY possible conscious experience before looking at brain hardware?",
    options: [
      "Information: consciousness transmits radio waves; Integration: it obeys Einstein’s general relativity",
      "Information: every experience is completely blank and featureless; Integration: experiences are split into isolated left/right halves",
      "Information: every experience is *specific*—differing in its own way from countless alternative possible experiences; Integration: every experience is *unified*—irreducible to independent, non-interacting parts",
      "Information: consciousness requires reading English encyclopedias; Integration: it requires cortical myelination",
    ],
    correctIndex: 2,
    correctExplanation:
      "Tononi’s five axioms generalize Cartesian phenomenology: Experience exists *for itself* (Intrinsic Existence), is structured (Composition), is *this specific way* rather than trillions of alternatives (Information), is *one unified whole* that cannot be sliced into independent components without loss (Integration), and has definite borders/grain (Exclusion).",
    teachingTakeaway:
      "Information = specificity/differentiation (not Shannon transmission); Integration = irreducibility into independent parts.",
    distractorAnalysis: {
      0: {
        trapName: "Pseudophysics Distractor",
        whyTempting: "Sounds scientific.",
        refutation: "IIT’s axioms are purely *phenomenological* truths derived from first-person reflection, prior to physical postulates.",
      },
      1: {
        trapName: "Inverted Axiom Meanings",
        whyTempting: "Uses both terms.",
        refutation: "Blank/split is the exact negation of IIT’s Information (specific differentiation) and Integration (holistic unity).",
      },
      3: {
        trapName: "Anthropocentric Literacy Trap",
        whyTempting: "Everyday \"information\" means encyclopedias/facts.",
        refutation: "In IIT, \"information\" means phenomenal specificity (ruling out alternative states), which applies equally to infants and animals.",
      },
    },
  },
  {
    id: "cons-q87",
    number: 87,
    tier: "Intermediate",
    subfield: SF.neuroScientific,
    topic: "Lamme: Four Stages of Visual Processing",
    sourceAnchor: "Victor Lamme, \"Can Neuroscience Show Us the Soul?\" / Cognitive Neuroscience (2010)",
    stem: "In Victor Lamme’s 4-stage model of visual processing, what distinguishes Stage 3 from Stage 4, and why does this matter for philosophical debates?",
    options: [
      "Stage 3 is purely cognitive thought without sensory input; Stage 4 is motor paralysis",
      "Stage 3 is unconscious retinal transduction; Stage 4 is REM sleep",
      "Stage 3 is *localized sensory recurrence* (producing phenomenal consciousness without report); Stage 4 is *widespread fronto-parietal recurrence* (adding cognitive access and verbal report)—offering neural backing for Ned Block’s P/A distinction",
      "Stage 3 occurs only in insects; Stage 4 occurs only in primates",
    ],
    correctIndex: 2,
    correctExplanation:
      "Lamme maps Stage 1–2 (superficial/deep feedforward sweeps) to *unconscious* processing, Stage 3 (local recurrent loops within sensory areas) to *P-consciousness* (felt experience, fragile and easily overwritten before report), and Stage 4 (widespread frontal inclusion) to *A-consciousness* (reportable working memory).",
    teachingTakeaway:
      "Lamme Stage 3 = Block’s P-consciousness (local sensory recurrence); Lamme Stage 4 = Block’s A-consciousness (global frontal broadcast).",
    distractorAnalysis: {
      0: {
        trapName: "Reversed Sensory/Cognitive Order",
        whyTempting: "Swaps early vs. late.",
        refutation: "Sensory recurrence happens *first* (Stage 3), while executive frontal access happens *afterward* (Stage 4).",
      },
      1: {
        trapName: "Retinal/Sleep Mix-up",
        whyTempting: "Stages of sleep vs. stages of visual processing sound similar.",
        refutation: "Lamme’s 4 stages describe millisecond-by-millisecond cortical visual processing of a stimulus, not sleep architecture.",
      },
      3: {
        trapName: "Phylogenetic Split Trap",
        whyTempting: "Comparative cognition compares insects and primates.",
        refutation: "All four stages are studied inside the human/primate visual system.",
      },
    },
  },
  {
    id: "cons-q88",
    number: 88,
    tier: "Intermediate",
    subfield: SF.neuroScientific,
    topic: "Owen: Covert Consciousness in Vegetative State",
    sourceAnchor: "Adrian Owen et al., \"Detecting Awareness in the Vegetative State\" (Science, 2006)",
    stem: "How did Adrian Owen and colleagues (2006) demonstrate \"covert consciousness\" in a patient clinically diagnosed as being in a Vegetative State (Unresponsive Wakefulness Syndrome)?",
    options: [
      "By instructing the patient via headphones to imagine playing tennis or walking through her home, and observing task-specific fMRI activation in supplementary motor area (tennis) and parahippocampal place area (house) indistinguishable from healthy volunteers",
      "By interviewing the patient’s family about her childhood memories",
      "By showing the patient blinked in response to bright flashlights",
      "By discovering that the patient’s toes twitched randomly every hour",
    ],
    correctIndex: 0,
    correctExplanation:
      "A vegetative patient shows zero bedside behavioral responsiveness. Yet when Owen’s team gave verbal imagery commands, the patient voluntarily sustained distinct spatial/motor cortical patterns for 30-second blocks on cue—demonstrating preserved comprehension, working memory, and willed mental imagery despite total motor output failure (cognitive motor dissociation).",
    teachingTakeaway:
      "Bedside behavioral unresponsiveness ≠ unconsciousness: willed fMRI mental imagery exposes hidden awareness despite complete motor disconnection.",
    distractorAnalysis: {
      1: {
        trapName: "Third-Party Anecdote Trap",
        whyTempting: "Families often report awareness.",
        refutation: "Owen’s breakthrough was an *objective, time-locked neuroimaging* test matching healthy control signatures.",
      },
      2: {
        trapName: "Brainstem Reflex Trap",
        whyTempting: "Pupil/blink tests are standard neurology.",
        refutation: "Simple blink or pupillary light reflexes persist in unconscious vegetative patients; they do not prove volitional awareness.",
      },
      3: {
        trapName: "Spinal Reflex Confound",
        whyTempting: "Spontaneous twitches confuse families and clinicians.",
        refutation: "Random twitches reflect subcortical/spinal reflexes, whereas sustained command-driven cortical switching requires intentional agency.",
      },
    },
  },
  {
    id: "cons-q89",
    number: 89,
    tier: "Intermediate",
    subfield: SF.panpsychismMonism,
    topic: "Chalmers: Three Dimensions of the Combination Problem",
    sourceAnchor: "David Chalmers, \"The Combination Problem for Panpsychism\" (2016)",
    stem: "Which three distinct sub-problems does David Chalmers identify inside the overarching \"Combination Problem\" for constitutive panpsychism?",
    options: [
      "The Retina Problem, the Thalamus Problem, and the Cerebellum Problem",
      "The Thermal Problem, the Gravitational Problem, and the Entropy Problem",
      "The Language Problem, the Moral Problem, and the Sleep Problem",
      "The Subject-Summing Problem, the Palette/Quality Combination Problem, and the Structural Mismatch (Grain) Problem",
    ],
    correctIndex: 3,
    correctExplanation:
      "Chalmers breaks the Combination Problem into three axes matching subjects, qualities, and structure: (1) how micro-subjects combine into a macro-subject (Subject Combination); (2) how a handful of micro-qualities combine into rich sensory palettes like smell/taste/redness (Quality/Palette); and (3) why smooth, unified macro-phenomenology doesn’t mirror discrete neural/atomic structure (Structural Mismatch/Grain).",
    teachingTakeaway:
      "Even if you somehow solve *subject-summing*, panpsychists still face *palette* (rich qualia from basic charge/spin feels) and *grain* (smoothness vs. atomic discreteness).",
    distractorAnalysis: {
      0: {
        trapName: "Neuroanatomy List",
        whyTempting: "Brain regions appear in NCC debates.",
        refutation: "The Combination Problem is metaphysical, concerning micro-physics to macro-phenomenology, not gross brain organs alone.",
      },
      1: {
        trapName: "Thermodynamics List",
        whyTempting: "Panpsychists engage physics.",
        refutation: "Entropy and gravity belong to physics, not Chalmers’s three axes of phenomenal combination.",
      },
      2: {
        trapName: "General Philosophy Topics",
        whyTempting: "All are legitimate topics.",
        refutation: "Chalmers’s canonical taxonomy strictly divides combination into Subject, Quality, and Structure.",
      },
    },
  },
  {
    id: "cons-q90",
    number: 90,
    tier: "Intermediate",
    subfield: SF.panpsychismMonism,
    topic: "Coleman: Panqualityism (Unexperienced Qualia)",
    sourceAnchor: "Sam Coleman, \"Mental Chemistry: Combination for Panpsychists\" (2014/2017)",
    stem: "How does Sam Coleman’s \"Panqualityism\" attempt to dissolve the notorious Subject-Summing Problem faced by micro-subject panpsychists?",
    options: [
      "By declaring that only biological livers have intrinsic qualities",
      "By denying that fundamental physical entities are little *subjects* with points of view—proposing instead that fundamental physics has *unexperienced qualities* (proto-phenomenal qualities) that only become subjective when organized into a cognitive macro-subject",
      "By claiming every electron possesses full human self-reflection and language",
      "By embracing strict Type-A behaviorism",
    ],
    correctIndex: 1,
    correctExplanation:
      "If quarks have no *subjectivity* (no mini-egos) yet possess *qualitative* intrinsic natures (quiddities akin to \"unexperienced qualia\"), then macro-minds don’t have to magically fuse billions of tiny subjects together—human subjectivity arises when a single brain architecture grasps/monitors those qualities.",
    teachingTakeaway:
      "Panqualityism keeps *micro-qualities* while dropping *micro-subjects*, aiming to dodge subject-summing.",
    distractorAnalysis: {
      0: {
        trapName: "Organ Absurdity",
        whyTempting: "None.",
        refutation: "Panqualityism posits intrinsic qualities across all fundamental physics, not just specific organs.",
      },
      2: {
        trapName: "Micropsychist Strawman",
        whyTempting: "People mock panpsychism this way.",
        refutation: "Panqualityism explicitly *eliminates* micro-subjects even at the basic level.",
      },
      3: {
        trapName: "Behaviorism Drift",
        whyTempting: "Coleman tries to make Russellian Monism more scientifically palatable.",
        refutation: "Panqualityism retains robust qualitative realism (\"qualia\"), unlike behaviorism.",
      },
    },
  },
  {
    id: "cons-q91",
    number: 91,
    tier: "Intermediate",
    subfield: SF.illusionismTime,
    topic: "Dennett: Quining Qualia (Four Criteria)",
    sourceAnchor: "Daniel Dennett, \"Quining Qualia\" (1988)",
    stem: "In \"Quining Qualia,\" which four traditional defining features of qualia does Dennett argue cannot simultaneously hold together, using his \"Chase and Sanborn\" coffee-tasters thought experiment?",
    options: [
      "Rational, linguistic, propositional, and inferential",
      "Spatial, gravitational, radioactive, and temporal",
      "Physical, chemical, biological, and evolutionary",
      "Ineffable, intrinsic, private, and directly or immediately apprehensible in consciousness",
    ],
    correctIndex: 3,
    correctExplanation:
      "Dennett targets the classic four properties attributed to qualia: (1) ineffable (cannot be fully communicated), (2) intrinsic (non-relational), (3) private (inaccessible to interpersonal comparison), and (4) directly/immediately apprehensible. With Chase and Sanborn (who disagree on whether their taste-qualia stayed constant while their liking changed, or changed while judgment shifted), Dennett argues we cannot distinguish memory/judgment drift from real intrinsic qualia change.",
    teachingTakeaway:
      "Dennett’s \"Quining Qualia\" strategy: show that nothing in human psychology satisfies all four classic qualia axioms (ineffable, intrinsic, private, directly known).",
    distractorAnalysis: {
      0: {
        trapName: "Cognitive Thought Properties",
        whyTempting: "These describe beliefs/propositions.",
        refutation: "Qualia are traditionally defined as *non-propositional, non-inferential* feels—almost the opposite of linguistic inferential thought.",
      },
      1: {
        trapName: "Physics Properties Trap",
        whyTempting: "None.",
        refutation: "Physics traits are irrelevant to Dennett’s 4 phenomenological criteria.",
      },
      2: {
        trapName: "Natural Science Disciplines",
        whyTempting: "Dennett aligns with naturalism.",
        refutation: "Those are scientific disciplines, not the four philosophical hallmarks of classical qualia.",
      },
    },
  },
  {
    id: "cons-q92",
    number: 92,
    tier: "Intermediate",
    subfield: SF.illusionismTime,
    topic: "Graziano: Attention Schema Theory (AST)",
    sourceAnchor: "Michael Graziano, Consciousness and the Social Brain (2013); Rethinking Consciousness (2019)",
    stem: "In Michael Graziano’s Attention Schema Theory (AST), why does the brain report having an immaterial, magical inner \"awareness\"?",
    options: [
      "Because social communication evolved solely after the invention of writing",
      "Because the brain literally tunes into a non-physical mental ether",
      "Because just as the brain builds a simplified internal \"body schema\" to control limbs, it builds a simplified, cartoon-like \"attention schema\" to predict and control its own attention—and that schematic self-model lacks mechanistic neural detail, causing us to report a mysterious \"pure awareness\"",
      "Because attention requires no neural computation whatsoever",
    ],
    correctIndex: 2,
    correctExplanation:
      "AST aligns naturally with illusionism: the brain needs an internal predictive model of attention (both one’s own and others’ for social Theory of Mind). Because an effective control model omits messy synaptic mechanisms, introspection accesses a streamlined caricature—\"I have a non-physical ghostly awareness grasping the apple.\"",
    teachingTakeaway:
      "Attention is real data-enhancement; \"phenomenal awareness\" is the brain’s simplified, neurally blind internal control schema of attention.",
    distractorAnalysis: {
      0: {
        trapName: "Literacy Chronology Error",
        whyTempting: "Graziano’s 2013 book emphasizes the \"social brain.\"",
        refutation: "Social attention-tracking evolved millions of years before human writing.",
      },
      1: {
        trapName: "Dualist Trap",
        whyTempting: "Graziano explains why we *feel* like dualists.",
        refutation: "AST is a deeply mechanistic Type-A/illusionist neuroscientific theory.",
      },
      3: {
        trapName: "Anti-Mechanistic Trap",
        whyTempting: "Focuses on \"awareness\" reports.",
        refutation: "Graziano identifies attention with selective cortical signal competition and enhancement—thoroughly neural.",
      },
    },
  },
  {
    id: "cons-q93",
    number: 93,
    tier: "Intermediate",
    subfield: SF.illusionismTime,
    topic: "Libet: Readiness Potential & Temporal Agency",
    sourceAnchor: "Benjamin Libet et al., \"Time of Conscious Intention to Act in Relation to Onset of Cerebral Activity\" (1983)",
    stem: "What temporal sequence did Benjamin Libet’s 1983 EEG experiment observe when subjects flexed their wrist spontaneously while watching a rotating clock dot?",
    options: [
      "Conscious intention (W) occurred 2 seconds BEFORE any measurable brain activity began",
      "The unconscious cortical \"Readiness Potential\" (RP) ramped up ~550 ms before movement, whereas subjects reported first feeling the conscious urge/intention to move (W) only ~200 ms before movement (~350 ms AFTER RP onset)",
      "Muscle movement in the wrist occurred BEFORE any activity in motor cortex",
      "Subjects could never report the clock position at all",
    ],
    correctIndex: 1,
    correctExplanation:
      "Libet found RP onset around -550 ms, conscious awareness of the urge (W) around -200 ms, and EMG muscle movement at 0 ms—leading to widespread debate over whether unconscious brain processes initiate voluntary actions prior to conscious awareness (though Libet noted a ~150 ms \"free won’t\" veto window remained).",
    teachingTakeaway:
      "Libet’s timeline: -550 ms Readiness Potential -> -200 ms Conscious Urge (W) -> 0 ms Action (leaving open debates over backward referral and spontaneous accumulator noise).",
    distractorAnalysis: {
      0: {
        trapName: "Reversed Sequence Trap",
        whyTempting: "Reflects our everyday intuition that \"I decide first, then brain fires.\"",
        refutation: "Libet’s whole fame rests on finding the *opposite* order: RP preceded reported conscious urge W.",
      },
      2: {
        trapName: "Peripheral Priority Absurdity",
        whyTempting: "None.",
        refutation: "Motor cortex sends commands down corticospinal tracts prior to muscle contraction.",
      },
      3: {
        trapName: "Methodological Misreading",
        whyTempting: "Critics (like Dennett) challenge the accuracy of cross-modal clock timing.",
        refutation: "Subjects did consistently report clock positions (mean ~ -200 ms); the philosophical dispute concerns what that clock-reading measures.",
      },
    },
  },
  {
    id: "cons-q94",
    number: 94,
    tier: "Intermediate",
    subfield: SF.indianTraditions,
    topic: "Samkhya: Purusha, Prakriti, and Reflection (*Pratibimba*)",
    sourceAnchor: "Isvarakrsna, Samkhyakarika (vv. 19–21, 59–62); Vijnanabhikshu",
    stem: "In classical Samkhya dualism, how does wholly inactive, pure consciousness (*Purusha*) appear to suffer, rejoice, and think when all mental states belong to unconscious matter (*Prakriti* / *Buddhi*)?",
    options: [
      "Through a mutual illusion/reflection (*pratibimba* / *sannidhi*): just as a clear crystal looks red next to a hibiscus flower, the subtle, luminous *sattva*-dominated intellect (*buddhi*) reflects *Purusha*’s awareness, making *buddhi* appear conscious and *Purusha* misidentify with *buddhi*’s modifications",
      "Because Purusha physically digests food inside the stomach and transforms into neurons",
      "Because Samkhya denies that Purusha exists altogether",
      "Because Prakriti literally annihilates Purusha upon birth",
    ],
    correctIndex: 0,
    correctExplanation:
      "Samkhya splits the Cartesian mind in two: thoughts, emotions, memory, and ego (*ahamkara*/*buddhi*) are subtle *material* transformations of *Prakriti* (specifically transparent *sattva*-guna), while *Purusha* is pure, non-intentional witnessing consciousness. Their mere proximity (*sannidhi*) creates an apparent fusion like a red flower beside a crystal.",
    teachingTakeaway:
      "Samkhya solves mind–body interaction differently from Descartes: cognition/thought is *material* (*Prakriti*), leaving only pure awareness as non-material (*Purusha*).",
    distractorAnalysis: {
      1: {
        trapName: "Gross Materialist Mix-up",
        whyTempting: "Carvaka materialists reduce consciousness to bodily elements.",
        refutation: "Samkhya is sharply dualist (*Purusha* vs. *Prakriti*) and rejects reducing *Purusha* to biological matter.",
      },
      2: {
        trapName: "Buddhism/Carvaka Conflation",
        whyTempting: "Some Indian schools deny an enduring Self.",
        refutation: "Samkhya posits an infinity of distinct, eternal *Purushas*.",
      },
      3: {
        trapName: "Ontological Destruction Trap",
        whyTempting: "Liberation separates the two.",
        refutation: "In Samkhya, *Purusha* is eternally indestructible; liberation (*kaivalya*) simply ends *Purusha*’s mistaken identification with *Prakriti*.",
      },
    },
  },
  {
    id: "cons-q95",
    number: 95,
    tier: "Intermediate",
    subfield: SF.indianTraditions,
    topic: "Indian Epistemology: Svaprakashatva vs. Paraprakashatva",
    sourceAnchor: "Nyaya-Sutra / Gangesa; Kumarila Bhatta vs. Prabhakara & Shankara",
    stem: "How does the classical Indian debate between *Svaprakashatva* (self-luminosity) and *Paraprakashatva* (other-illumination) map onto contemporary analytic theories of consciousness?",
    options: [
      "*Paraprakashatva* (Nyaya’s *anuvyavasaya*—a cognition is made conscious only by a distinct second-order cognition) closely parallels *Higher-Order Thought (HOT)*, whereas *Svaprakashatva* (Advaita, Prabhakara, Dignaga—consciousness reveals itself without a second state) parallels *Same-Order / Pre-Reflective* views",
      "*Svaprakashatva* claims only external lamps can make thoughts visible through the eyeballs",
      "*Paraprakashatva* is exclusively an aesthetic theory about Sanskrit poetry",
      "Both camps agree consciousness is non-existent and only physical fire emits light",
    ],
    correctIndex: 0,
    correctExplanation:
      "Like Rosenthal’s HOT, Nyaya (*paraprakashatva*) holds that a primary cognition (\"this is a blue pot\") is initially unapprehended until a subsequent apperception (*anuvyavasaya*: \"I know this pot\") targets it. Conversely, Advaita, Yogacara Buddhists, and Prabhakara Mimamsakas defend *svaprakashatva*—comparing awareness to a lamp that lights both the pot and itself simultaneously without needing a second lamp.",
    teachingTakeaway:
      "Nyaya *anuvyavasaya* = Indian Higher-Order theory; *svaprakashatva* = Indian Same-Order / intrinsic self-awareness (raising identical regress arguments centuries before Rosenthal vs. Kriegel).",
    distractorAnalysis: {
      1: {
        trapName: "Inverted Meaning Trap",
        whyTempting: "Confuses *sva-* (self) with *para-* (other).",
        refutation: "*Svaprakasha* literally means *self*-illuminating (needs no external awareness); *paraprakasha* means *other*-illuminated.",
      },
      2: {
        trapName: "Rasa-Theory Drift",
        whyTempting: "Abhinavagupta wrote on both aesthetics and consciousness.",
        refutation: "While Kashmir Shaivism connects aesthetics to *camatkara*, *svaprakashatva vs. paraprakashatva* is first and foremost an epistemological-metaphysical debate over cognition.",
      },
      3: {
        trapName: "Literal Lamp Trap",
        whyTempting: "The metaphor of a lamp (*pradipa*) is central in the Sanskrit texts.",
        refutation: "The lamp is an epistemological analogy for awareness (*prakasha*), not physical optics.",
      },
    },
  },
  {
    id: "cons-q96",
    number: 96,
    tier: "Advanced",
    subfield: SF.hardProblemModal,
    topic: "2D Zombie Argument: Epistemic-to-Metaphysical Bridge",
    sourceAnchor: "David Chalmers, \"The Two-Dimensional Argument Against Materialism\" (2010)",
    stem: "In Chalmers’s formalized Two-Dimensional Zombie Argument (`P & ~Q`), how does he rule out the Type-B objection that a zombie world might be *epistemically* (1-possible) without being *metaphysically* (2-possible)?",
    options: [
      "By running an fMRI scanner on a hypothetical zombie in a sleep lab",
      "By claiming that because both `P` (fundamental physics) and `Q` (consciousness) have primary and secondary intensions that coincide (or because if `P & ~Q` is 1-possible, then EITHER physicalism fails `2-possibly (P & ~Q)` OR Russellian Monism holds where physical terms pick out hidden structural-only features leaving intrinsic quiddities uncaptured)",
      "By denying that physical chemistry ever involves rigid designators",
      "By asserting that modal logic rejects the distinction between conceivable and possible altogether for all scientific claims including \"Water ≠ H2O\"",
    ],
    correctIndex: 1,
    correctExplanation:
      "Chalmers’s 2D modal step says: (1) `P & ~Q` is ideally positively conceivable; (2) therefore `P & ~Q` is 1-possible (there is a centered world verifying `P & ~Q`); (3) since what feels like consciousness is consciousness (Q’s 1-intension = 2-intension), EITHER `P & ~Q` is 2-possible (refuting materialism) OR `P`’s primary intension (relational structure) differs from `P`’s secondary intension (intrinsic categorical nature = Russellian Monism/Type-F), which *still* refutes standard physicalism!",
    teachingTakeaway:
      "Chalmers’s brilliant 2D pincer: even if you reject naive conceivability-to-possibility for `P`, the only way out of Dualism (Type-D/E) is Russellian Monism (Type-F)—not standard Type-B physicalism.",
    distractorAnalysis: {
      0: {
        trapName: "Empirical Category Error",
        whyTempting: "None.",
        refutation: "Zombies are modal thought experiments, not clinical lab subjects.",
      },
      2: {
        trapName: "Kripkean Misreading",
        whyTempting: "Rigid designators are central.",
        refutation: "Chalmers fully grants that scientific natural-kind terms like \"water\" and \"H2O\" are rigid designators.",
      },
      3: {
        trapName: "Naive Conceivability Strawman",
        whyTempting: "Critics accuse Chalmers of confusing conceivability with possibility.",
        refutation: "Chalmers carefully builds 2D semantics *precisely* to respect Kripke’s a posteriori necessities (\"Water ≠ H2O\" is 1-possible even though 2-impossible).",
      },
    },
  },
  {
    id: "cons-q97",
    number: 97,
    tier: "Advanced",
    subfield: SF.hardProblemModal,
    topic: "Positive vs. Negative & Ideal vs. Prima Facie Conceivability",
    sourceAnchor: "David Chalmers, \"Does Conceivability Entail Possibility?\" (2002)",
    stem: "Why does Chalmers insist in \"Does Conceivability Entail Possibility?\" that ONLY *ideal positive conceivability*—not prima facie or merely negative conceivability—tracks 1-possibility?",
    options: [
      "Because only trained mathematicians can imagine colors",
      "Because negative conceivability only checks what happens on positive electrical charges",
      "Because \"prima facie negative conceivability\" (\"I see no obvious contradiction right now, like Goldbach’s conjecture\") can easily fail under idealized reasoning, whereas *ideal positive conceivability* requires being able to coherently imagine a complete, detailed concrete world-situation satisfying `P & ~Q` without hidden contradiction under ideal rational reflection",
      "Because positive conceivability guarantees moral goodness in a world",
    ],
    correctIndex: 2,
    correctExplanation:
      "Someone can negatively find \"Goldbach’s conjecture is false\" not *prima facie* contradictory simply out of mathematical ignorance. Chalmers therefore distinguishes prima facie vs. ideal (surviving idealized rational scrutiny) and negative (no contradiction seen) vs. positive (forming a coherent modal imagination of a verifying situation), claiming *ideal positive conceivability* entails 1-possibility.",
    teachingTakeaway:
      "Don’t confuse naive \"I can picture it easily\" with Chalmers’s *ideal positive conceivability* (complete, contradiction-free modal coherence under ideal reasoning).",
    distractorAnalysis: {
      0: {
        trapName: "Elitist Gatekeeping Trap",
        whyTempting: "\"Ideal\" sounds superhuman.",
        refutation: "Idealized reasoning is a normative philosophical idealization (free of finite computational slip-ups), not a math credential.",
      },
      1: {
        trapName: "Physics Literalism",
        whyTempting: "Uses \"positive/negative\".",
        refutation: "In modal epistemology, positive/negative refers to constructive modal imagination vs. absence of perceived contradiction, not electrical charge.",
      },
      3: {
        trapName: "Normative Equivocation",
        whyTempting: "\"Positive\" has evaluative meanings.",
        refutation: "Strictly semantic/modal terminology.",
      },
    },
  },
  {
    id: "cons-q98",
    number: 98,
    tier: "Advanced",
    subfield: SF.hardProblemModal,
    topic: "Type-B \"Strong Necessities\" Objection",
    sourceAnchor: "David Chalmers, \"Materialism and the Metaphysics of Modality\" (1999)",
    stem: "What are \"strong necessities\" posited by some Type-B physicalists (e.g., Hill, McLaughlin, Loar) against Chalmers, and why does Chalmers reject them?",
    options: [
      "They are thermodynamic laws limited to Earth’s atmosphere",
      "They are ethical imperatives discovered by Kant",
      "They are logical contradictions like \"round square\"",
      "They are supposed metaphysical necessities (`P → Q`) that are NEITHER a priori derivable NOR explainable via 2D Kripkean a posteriori separation (unlike `H2O → Water`)—which Chalmers rejects as an ad hoc, unmotivated exception to modal coherence invented solely to save physicalism",
    ],
    correctIndex: 3,
    correctExplanation:
      "Ordinary Kripkean a posteriori necessities (\"H2O = water\") are *not* strong necessities because their 1-intension (\"watery stuff\") already falls out a priori from complete physical facts (`P → watery behavior`), while rigidity bridges the rest. Type-B materialists must claim `P → Q` holds with metaphysical necessity even though `P & ~Q` remains 1-possible—an ad hoc \"brute modal lock\" found nowhere else in philosophy.",
    teachingTakeaway:
      "Water = H2O is a *weak* (2D-explainable) necessity; Type-B’s `Brain = Qualia` demands a *strong* (brute, non-2D) necessity—the central battleground of modal metaphysics.",
    distractorAnalysis: {
      0: {
        trapName: "Physical Law Confound",
        whyTempting: "Laws of nature are sometimes called nomological necessities.",
        refutation: "Nomological necessities are *weaker* than metaphysical necessity; Type-B claims `P → Q` holds with full *metaphysical* necessity.",
      },
      1: {
        trapName: "Kantian Moral Drift",
        whyTempting: "\"Necessity\" appears in Kantian deontology.",
        refutation: "Strong necessities belong purely to 2D modal metaphysics of mind.",
      },
      2: {
        trapName: "Analytic Contradiction Trap",
        whyTempting: "Logically necessary denials are contradictions.",
        refutation: "The defining trait of a *strong* necessity is that its denial is *logically and 1-conceivably coherent*, yet supposedly metaphysically impossible.",
      },
    },
  },
  {
    id: "cons-q99",
    number: 99,
    tier: "Advanced",
    subfield: SF.hardProblemModal,
    topic: "McGinn’s Epistemic Bind: Introspection vs. Perception",
    sourceAnchor: "Colin McGinn, \"Can We Solve the Mind–Body Problem?\" (1989)",
    stem: "In McGinn’s argument for cognitive closure, why can NEITHER *introspection* NOR *empirical perceptual neuroscience* ever discover the natural bridging property `P`?",
    options: [
      "Because introspection requires closing one’s eyes while neuroscience requires keeping them open",
      "Because introspection is restricted to internal non-spatial subjective states while perception is restricted to spatial external physical objects—so neither faculty has conceptual access to the spatial-experiential nexus `P` that connects them",
      "Because microscopes are incapable of magnifying cells smaller than 1 cm",
      "Because McGinn believes physical matter does not exist outside human brains",
    ],
    correctIndex: 1,
    correctExplanation:
      "McGinn traces our blindness to two distinct concept-forming channels: introspection gives us phenomenal concepts (*how things feel*, inherently non-spatial), while sensory perception gives us spatial-physical concepts (*brain structures and firing*). Because neither channel can form concepts spanning the non-spatial/spatial seam, property `P` lies permanently outside human concept-formation.",
    teachingTakeaway:
      "McGinn’s pincer: Introspection misses the brain’s spatial mechanics; perception misses experience’s subjective inwardness; neither can grab the bridge.",
    distractorAnalysis: {
      0: {
        trapName: "Trivial Procedural Parody",
        whyTempting: "Humorously misses the depth.",
        refutation: "Introspection vs. perception is a structural divergence in evolved cognitive architecture, not eyelid position.",
      },
      2: {
        trapName: "Instrument Resolution Strawman",
        whyTempting: "Technological optimism often counters mysterianism.",
        refutation: "McGinn explicitly emphasizes that even infinitely powerful microscopes only deliver more *spatial perceptual data*, never crossing the conceptual divide.",
      },
      3: {
        trapName: "Idealism Confound",
        whyTempting: "Berkeleyan idealism denies external matter.",
        refutation: "McGinn is an uncompromising naturalist realist about external physical reality.",
      },
    },
  },
  {
    id: "cons-q100",
    number: 100,
    tier: "Advanced",
    subfield: SF.maryPhysicalism,
    topic: "Chalmers’s Master Argument Against Phenomenal Concepts",
    sourceAnchor: "David Chalmers, \"Phenomenal Concepts and the Explanatory Gap\" (2007)",
    stem: "How does David Chalmers’s \"Master Argument\" force the Phenomenal Concept Strategy (PCS) into a fatal dilemma?",
    options: [
      "Chalmers argues no physicalist is allowed to use the word \"concept\"",
      "Chalmers shows that Type-B physicalists reject the laws of formal propositional logic",
      "Chalmers argues Mary actually hates the color red and therefore forgets everything",
      "Chalmers asks whether the psychological feature `C` (having phenomenal concepts that create our epistemic gap) is ITSELF physically explainable: if `C` IS physically explainable, zombies also possess `C`, which means `C` cannot account for why *conscious* beings grasp genuine non-zombie epistemic isolation; if `C` is NOT physically explainable, physicalism already fails!",
    ],
    correctIndex: 3,
    correctExplanation:
      "Chalmers targets any Type-B attempt to explain away the epistemic gap via special psychological/conceptual machinery `C` (phenomenal concepts). Consider thesis `C`: \"humans possess phenomenal concepts with property X.\" Either `P → C` is a priori explainable (meaning a physical duplicate *zombie* also has `C` and our exact epistemic predicament—so `C` fails to explain our unique *experiential* grasp of consciousness!), OR `P → C` itself has an explanatory gap, refuting physicalism.",
    teachingTakeaway:
      "Master Argument Horn 1: If zombies share your phenomenal concepts `C`, then `C` doesn’t capture real awareness; Horn 2: If zombies lack `C`, then `C` itself resists physical reduction.",
    distractorAnalysis: {
      0: {
        trapName: "Linguistic Ban Caricature",
        whyTempting: "None.",
        refutation: "Chalmers carefully engages Loar, Papineau, and Balog on their own semantic terms.",
      },
      1: {
        trapName: "Logic Rejection Strawman",
        whyTempting: "Some critics question modal axioms.",
        refutation: "Type-B theorists uphold standard formal logic; the battleground is modal semantics and psychological explainability.",
      },
      2: {
        trapName: "Absurd Narrative Twist",
        whyTempting: "None.",
        refutation: "Mary’s aesthetic preferences play no role in Chalmers’s argument.",
      },
    },
  },
  {
    id: "cons-q101",
    number: 101,
    tier: "Advanced",
    subfield: SF.maryPhysicalism,
    topic: "Balog: Constitutional / Quotational Phenomenal Concepts",
    sourceAnchor: "Katalin Balog, \"Acquaintance and the Mind–Body Problem\" (2012)",
    stem: "How does Katalin Balog’s \"constitutional account\" explain the felt immediacy of phenomenal concepts without abandoning physicalism?",
    options: [
      "It holds that a token phenomenal concept *physically contains* (is partly constituted by) a live token of the very neural experience it refers to—acting like quotation marks around the experience itself rather than describing it via external physics",
      "It claims phenomenal concepts are stored in a non-physical Platonic soul outside space-time",
      "It denies that subjects ever deploy concepts when introspecting pain",
      "It identifies phenomenal concepts with written English dictionary definitions",
    ],
    correctIndex: 0,
    correctExplanation:
      "Balog models phenomenal concepts on linguistic quotation (`\"red\"` literally contains the quoted token inside it): when Mary thinks *that feels like THIS*, the neural token of red-experience is *constitutively embedded* inside the concept-token itself. Thus no physical-functional description mediates the reference, explaining why physical knowledge alone didn’t supply that quotational concept.",
    teachingTakeaway:
      "Quotational/Constitutional concepts literally enclose a specimen of the physical brain state they refer to—explaining direct acquaintance physically.",
    distractorAnalysis: {
      1: {
        trapName: "Dualist Drift",
        whyTempting: "\"Constitutional\" sounds metaphysical.",
        refutation: "Balog’s view is a sophisticated Type-B *physicalist* defense.",
      },
      2: {
        trapName: "Non-Conceptualism Confusion",
        whyTempting: "Phenomenal states themselves are often called non-conceptual.",
        refutation: "Balog analyzes *concepts* (phenomenal concepts used in introspective judgments), arguing they physically incorporate experiential tokens.",
      },
      3: {
        trapName: "Public Language Trap",
        whyTempting: "Quotation comes from linguistics.",
        refutation: "Mental quotationality occurs in neural architecture inside the head, not public English orthography.",
      },
    },
  },
  {
    id: "cons-q102",
    number: 102,
    tier: "Advanced",
    subfield: SF.maryPhysicalism,
    topic: "Papineau: The Antipathetic Fallacy",
    sourceAnchor: "David Papineau, Thinking about Consciousness (2002)",
    stem: "What does David Papineau call the \"antipathetic fallacy\" in our intuitive resistance to mind–brain materialism?",
    options: [
      "Assuming physical neurons are emotionally hostile to dualist philosophers",
      "Believing that because we can sympathetically feel other people’s emotions, telepathy must be true",
      "Confusing the fact that third-person neuroscientific concepts do NOT automatically activate a faint replica of the experience (unlike phenomenal concepts, which reactivate sensory traces) with the mistaken conclusion that the brain state *lacks* the experiential feel",
      "Rejecting animal consciousness on ethical grounds",
    ],
    correctIndex: 2,
    correctExplanation:
      "Papineau explains that using a phenomenal concept (\"pain\") reactivates a sensory/affective resonance in us, whereas thinking \"C-fiber firing\" leaves us phenom-cold (non-sympathetic). We fallaciously project that coldness onto C-fiber firing itself, falsely concluding \"C-fiber firing leaves out the pain!\"",
    teachingTakeaway:
      "We mistake the *affective coldness of neuro-scientific words* for an *ontological absence of feeling* in the brain state itself.",
    distractorAnalysis: {
      0: {
        trapName: "Absurd Wordplay",
        whyTempting: "None.",
        refutation: "Neurons have no attitudes toward philosophers.",
      },
      1: {
        trapName: "Literal Sympathy Trap",
        whyTempting: "Contains \"antipathetic/sympathetic\".",
        refutation: "Papineau’s coinage refers to conceptual phenomenology (whether a concept \"feels like\" its referent), not interpersonal empathy or telepathy.",
      },
      3: {
        trapName: "Moral Ethics Drift",
        whyTempting: "\"Antipathy\" sounds moral.",
        refutation: "Purely philosophy-of-mind cognitive psychology.",
      },
    },
  },
  {
    id: "cons-q103",
    number: 103,
    tier: "Advanced",
    subfield: SF.maryPhysicalism,
    topic: "Epiphenomenalism & Phenomenal Judgment",
    sourceAnchor: "David Chalmers, The Conscious Mind (1996), Ch. 5 (\"The Paradox of Phenomenal Judgment\")",
    stem: "How does David Chalmers attempt to rescue epiphenomenalist or non-reductive dualism from the \"epistemic self-stultification\" charge (that if qualia are causally inert, we couldn’t reliably know or report them)?",
    options: [
      "By adopting Type-A illusionism about verbal reports",
      "By claiming that qualia silently telepathically move human vocal cords while leaving fMRI unchanged",
      "By arguing that introspective knowledge of qualia is *constitutive* rather than purely causal (our experience partly constitutes or directly grounds the justification of our phenomenal beliefs via *acquaintance*, even if physical brain processes cause the verbal utterance)",
      "By conceding that nobody has ever known whether they are in pain",
    ],
    correctIndex: 2,
    correctExplanation:
      "Chalmers grants that causal theories of knowledge fail for causally inert qualia, so he appeals to *non-causal acquaintance / constitutive grounding*: if psychophysical laws correlate brain process B with experience E, and B causes belief/utterance \"I am having E,\" then our judgment tracks E reliably through shared nomic correlation plus direct inner acquaintance.",
    teachingTakeaway:
      "Causal isolation threatens causal-reliabilist knowledge of qualia; dualists respond with non-causal acquaintance and constitutive belief grounding.",
    distractorAnalysis: {
      0: {
        trapName: "Illusionist Capitulation",
        whyTempting: "The paradox pushes many toward illusionism.",
        refutation: "Chalmers explicitly resists illusionism and defends realism about qualia.",
      },
      1: {
        trapName: "Hidden Interactionism Trap",
        whyTempting: "Tries to sneak causation back in.",
        refutation: "Moving vocal cords without neural causation violates physical causal closure—that would be Type-D interactionism, not epiphenomenalism.",
      },
      3: {
        trapName: "Global Skepticism Trap",
        whyTempting: "Critics *allege* epiphenomenalism leads to skepticism.",
        refutation: "Chalmers rejects skepticism and tries to show how self-knowledge remains possible without downward physical causation.",
      },
    },
  },
  {
    id: "cons-q104",
    number: 104,
    tier: "Advanced",
    subfield: SF.maryPhysicalism,
    topic: "Nida-Rümelin: Marianna vs. Ability Hypothesis",
    sourceAnchor: "Martine Nida-Rümelin, \"What Mary Couldn’t Know: Belief About Phenomenal States\" (1998)",
    stem: "Why does Martine Nida-Rümelin’s Marianna (confined to seeing unlabeled color slides before naming public colors) pose a deeper problem for the Ability Hypothesis than the original Mary story?",
    options: [
      "Because Marianna acquires a *truth-evaluable propositional belief* (\"this slide’s phenomenal property matches the sky-slide I saw yesterday\") BEFORE she acquires the public-color recognition or naming abilities Lewis cites",
      "Because Marianna turns out to be a silicon robot rather than a human being",
      "Because Marianna loses all linguistic memory inside the room",
      "Because unlabeled color slides emit no electromagnetic wavelengths",
    ],
    correctIndex: 0,
    correctExplanation:
      "Ability theorists tie Mary’s change to learning practical skills like recognizing red things. Yet Marianna can genuinely wonder, doubt, and form *true or false propositional beliefs* about phenomenal similarity across unlabeled slides before knowing which external color word or object category is red vs. blue—showing phenomenal knowledge-that exceeds mere public-naming know-how.",
    teachingTakeaway:
      "Phenomenal beliefs can be true or false (propositional!) independently of knowing which external objects bear those labels.",
    distractorAnalysis: {
      1: {
        trapName: "RoboMary Confusion",
        whyTempting: "Dennett’s RoboMary is a famous Mary variant.",
        refutation: "Marianna is fully human in Nida-Rümelin’s thought experiment.",
      },
      2: {
        trapName: "Aphasia Distractor",
        whyTempting: "Marianna cannot initially apply \"red\" or \"blue\" to slides.",
        refutation: "She retains full English and physics; she simply lacks *empirical pairing* between public color labels and her newly experienced color qualia.",
      },
      3: {
        trapName: "Physics Nonsense",
        whyTempting: "None.",
        refutation: "Colored slides emit ordinary visible light wavelengths.",
      },
    },
  },
  {
    id: "cons-q105",
    number: 105,
    tier: "Advanced",
    subfield: SF.accessOverflow,
    topic: "Phillips vs. Block on Blindsight & Criterion Bias",
    sourceAnchor: "Ian Phillips, \"Blindsight Is Qualitatively Degraded Conscious Vision\" (2021)",
    stem: "How does philosopher Ian Phillips challenge the textbook interpretation (championed by Ned Block and Weiskrantz) that blindsight proves wholly *unconscious* visual perception?",
    options: [
      "He claims blindsight patients secretly peek with their intact ears",
      "He denies that the primary visual cortex (V1) plays any role in vision",
      "He argues V1 damage actually sharpens vision to superhuman eagle acuity",
      "He argues blindsight patients may simply have *severely degraded conscious vision* combined with a conservative response criterion (`yes/no` threshold bias)—so when forced to guess, their residual weak awareness drives performance just as normal near-threshold observers do",
    ],
    correctIndex: 3,
    correctExplanation:
      "Using Signal Detection Theory, Phillips points out that \"I didn’t see anything\" in a yes/no task reflects a *subjective decision criterion*, not necessarily zero phenomenology (`d-prime` = 0 for consciousness). When tested with criterion-free forced-choice confidence measures, blindsight performance may track severely degraded, faint conscious glimpses rather than pure zombie vision.",
    teachingTakeaway:
      "Signal Detection warning: saying \"I saw nothing\" can reflect a strict *reporting threshold*, not guaranteed *zero consciousness*.",
    distractorAnalysis: {
      0: {
        trapName: "Cross-Modal Nonsense",
        whyTempting: "Echolocation exists in rare blind subjects.",
        refutation: "Blindsight studies isolate visual stimuli silently on screens.",
      },
      1: {
        trapName: "Anti-V1 Extremism",
        whyTempting: "Subcortical pathways exist.",
        refutation: "Phillips fully recognizes V1’s critical role in normal high-resolution conscious vision.",
      },
      2: {
        trapName: "Hyper-Acuity Inversion",
        whyTempting: "None.",
        refutation: "Phillips agrees V1 lesions drastically *degrade* vision; he denies it drops to literal zero awareness.",
      },
    },
  },
  {
    id: "cons-q106",
    number: 106,
    tier: "Advanced",
    subfield: SF.accessOverflow,
    topic: "Bayne vs. Tye: Subsumptive Unity vs. Experience-Sharing",
    sourceAnchor: "Tim Bayne, The Unity of Consciousness (2010); Michael Tye (2003)",
    stem: "How does Tim Bayne’s \"subsumptive\" model of phenomenal unity explain what unifies seeing a red rose and smelling coffee simultaneously?",
    options: [
      "Every conscious state shares an identical cortical neuron in V1",
      "Two phenomenal states are unified not because a ghostly glue connects separate atoms, nor because there are no part-experiences, but because they are *co-conscious aspects subsumed within one single, total overarching conscious experience* of what it is like to be the subject at that moment",
      "Because smell and sight cannot occur at the same time in humans",
      "Because only linguistic descriptions unify sensory inputs",
    ],
    correctIndex: 1,
    correctExplanation:
      "Bayne’s mereological (\"subsumptive\") account contrasts with Tye’s view (which resists calling component experiences conscious separately). For Bayne, you genuinely have a visual experience and an olfactory experience, and both are subsumed as parts of one overarching *conjoint phenomenal state*—there is something it is like to *both* see the rose *and* smell the coffee together.",
    teachingTakeaway:
      "Phenomenal unity is not external glue binding independent bubbles; it is being co-subsumed inside one total experiential field.",
    distractorAnalysis: {
      0: {
        trapName: "Anatomical Convergence Myth",
        whyTempting: "Binding problems often search for a single brain convergence site.",
        refutation: "Bayne is proposing a *phenomenological/mereological* analysis of unity, not claiming olfactory and visual signals collide in V1.",
      },
      2: {
        trapName: "Single-Channel Fallacy",
        whyTempting: "Attentional bottlenecks limit report.",
        refutation: "Cross-modal simultaneous phenomenology is an everyday datum Bayne aims to explain.",
      },
      3: {
        trapName: "Linguistic Reduction Trap",
        whyTempting: "Narration weaves experiences into a story.",
        refutation: "Pre-linguistic infants and animals enjoy cross-modal phenomenal unity without sentences.",
      },
    },
  },
  {
    id: "cons-q107",
    number: 107,
    tier: "Advanced",
    subfield: SF.accessOverflow,
    topic: "Change Blindness: Rich Phenomenology vs. Memory Failure",
    sourceAnchor: "Fred Dretske, \"Change Blindness\" (2004); Ronald Rensink (1997); Alva Noë (2004)",
    stem: "Why do defenders of rich visual consciousness (such as Block or Dretske) argue that *change blindness* fails to prove we lack rich conscious visual experience before a flicker?",
    options: [
      "Because change blindness only occurs in color-blind dogs",
      "Because participants intentionally lie to experimenters about seeing differences",
      "Because screens in change-blindness tasks are completely blank",
      "Because failing to *detect a change across two time points* could reflect the fragility of visual *working memory / comparison* rather than an absence of rich conscious experience during either individual frame",
    ],
    correctIndex: 3,
    correctExplanation:
      "To notice that the jet engine disappeared between Image A and Image B across a blank flicker, you must *store* the engine from Image A in working memory and *compare* it to Image B. Thus Dretske and Block distinguish \"seeing an object\" (or having rich phenomenal experience of Frame A) from \"noticing a difference between Frame A and Frame B\"—so change blindness may demonstrate sparse *visual memory*, not sparse *experience*.",
    teachingTakeaway:
      "Missing a difference between two snapshots doesn’t prove you didn’t consciously see the first snapshot—it may prove your visual working memory overwrites fast.",
    distractorAnalysis: {
      0: {
        trapName: "Species Error",
        whyTempting: "None.",
        refutation: "Change blindness is robustly demonstrated in normal human adults.",
      },
      1: {
        trapName: "Experimenter Demand Cynicism",
        whyTempting: "None.",
        refutation: "Subjects genuinely express astonishment when the huge background change is finally pointed out.",
      },
      2: {
        trapName: "Stimulus Misdescription",
        whyTempting: "A brief blank flicker (~80 ms) separates frames.",
        refutation: "The two photographic scenes are rich and crisp; only the brief inter-stimulus gap is blank.",
      },
    },
  },
  {
    id: "cons-q108",
    number: 108,
    tier: "Advanced",
    subfield: SF.accessOverflow,
    topic: "Temporal Overflow & Iconic Persistence in Sperling",
    sourceAnchor: "Ned Block, \"Perceptual Consciousness Overflows Cognitive Access\" (2011)",
    stem: "In defending Phenomenal Overflow against Dennett/Cohen, why does Ned Block highlight the brief ~300 ms time window during which Sperling’s post-stimulus tone still rescues a row?",
    options: [
      "Because the auditory tone travels backward in time physically",
      "Because working memory holds up to 500 independent letters simultaneously",
      "Because if the letters existed ONLY unconsciously before the cue, there would be no explanation for why subjects report *seeing all 12 letters visibly right when the grid flashed* and then feeling them fade—whereas visual iconic persistence (`P` outrunning `A`) explains both the subjective richness and the post-cue readout",
      "Because 300 ms is longer than human lifespan",
    ],
    correctIndex: 2,
    correctExplanation:
      "Subjects insist they saw a whole grid of sharp letters—not blank fuzzy smudges that magically sharpened only *after* hearing a tone 200 ms later. Block combines this phenomenological persistence with Landman/Sligte retro-cue experiments showing fragile high-capacity sensory persistence (~250–1000 ms) that vanishes if masked before selective attention transfers one subset to ~4-item working memory.",
    teachingTakeaway:
      "Retro-cue experiments track high-capacity sensory traces decaying *after* stimulus offset, which Block identifies as P-consciousness overflowing A-memory.",
    distractorAnalysis: {
      0: {
        trapName: "Retrocausation Trap",
        whyTempting: "Postdiction sometimes sounds magical.",
        refutation: "Neither Block nor Dennett claims physical backward-in-time causation; the race happens inside decaying neural persistence.",
      },
      1: {
        trapName: "Reversed Capacity Trap",
        whyTempting: "Iconic store is large; WM is small.",
        refutation: "Working memory is famously bounded around ~3–4 items/chunks (Cowan), which is the whole source of the overflow bottleneck.",
      },
      3: {
        trapName: "Scale Nonsense",
        whyTempting: "None.",
        refutation: "300 milliseconds is less than a third of a second.",
      },
    },
  },
  {
    id: "cons-q109",
    number: 109,
    tier: "Advanced",
    subfield: SF.representationalHot,
    topic: "Block’s \"Mental Paint\" vs. Harman’s Transparency",
    sourceAnchor: "Ned Block, \"Mental Paint and Mental Latex\" (1996/2003); Gilbert Harman (1990)",
    stem: "Which experiential counterexamples does Ned Block deploy to challenge Harman and Tye’s claim that experience is completely *transparent* (exhausted by world-directed represented properties)?",
    options: [
      "Pure mathematical axioms and syllogisms",
      "Orgasm sensations (which seem purely felt rather than representing an external property), phosphenes from pressing one’s closed eyelids, afterimages, and \"blurry vision\" seen deliberately without glasses—where intrinsic qualities of the *experiential medium* (\"mental paint\") seem distinct from represented external objects",
      "Unconscious blindsight guessing",
      "Ordinary reading of black print on white paper under bright light",
    ],
    correctIndex: 1,
    correctExplanation:
      "Harman argues that when you attend to a visual experience of a blue tree, you only ever notice qualities of the tree—never intrinsic qualities of the mental vehicle. Block counters with *afterimages, phosphenes, orgasms, ringing tinnitus,* and *myopic blur* (where you can notice *blurred vision* without falsely thinking the external wall itself turned fuzzy), arguing these reveal intrinsic non-representational \"mental paint.\"",
    teachingTakeaway:
      "Transparency defenders look outward at trees; \"Mental Paint\" defenders point to phosphenes, orgasms, and blurriness where the *medium itself* intrudes.",
    distractorAnalysis: {
      0: {
        trapName: "Cognitive Abstraction Trap",
        whyTempting: "Cognitive phenomenology debates mathematical thought.",
        refutation: "Block’s \"mental paint\" targets *sensory/bodily qualia*, not logical axioms.",
      },
      2: {
        trapName: "Unconscious Processing Trap",
        whyTempting: "Block analyzes blindsight heavily.",
        refutation: "Mental paint concerns *conscious* sensory feel, whereas blindsight lacks conscious visual feel.",
      },
      3: {
        trapName: "Transparency Ally Case",
        whyTempting: "Normal sharp vision *supports* Harman.",
        refutation: "Clear focused perception looks maximally transparent; Block uses *anomalous/non-world-bound* feels to expose mental paint.",
      },
    },
  },
  {
    id: "cons-q110",
    number: 110,
    tier: "Advanced",
    subfield: SF.representationalHot,
    topic: "Swampman & Teleosemantic Externalism",
    sourceAnchor: "Donald Davidson (1987); Fred Dretske (1995); Michael Tye (1995/2000)",
    stem: "Why does the \"Swampman\" thought experiment (a molecule-for-molecule human duplicate assembled instantaneously by random lightning in a swamp, with zero evolutionary history) threaten teleosemantic First-Order Representationalism?",
    options: [
      "Because if phenomenal redness just IS *evolutionarily selected teleological representation* of surface reflectance, Swampman—lacking any evolutionary selection history—would paradoxically be a *philosophical zombie* despite sharing an atom-for-atom identical brain!",
      "Because Swampman would immediately melt in sunlight",
      "Because lightning cannot strike organic carbon molecules",
      "Because Swampman proves Cartesian souls inhabit swamps",
    ],
    correctIndex: 0,
    correctExplanation:
      "Dretske’s and Tye’s representationalism often relies on historical *teleosemantics* (a neural state represents X because natural selection designed it to track X). Since Swampman sprang into existence accidentally by lightning, his neurons have zero evolutionary design history—forcing historical teleosemanticists either to bite the counterintuitive bullet that Swampman lacks all consciousness or to revise their theory toward non-historical tracking.",
    teachingTakeaway:
      "Historical teleosemantics makes consciousness depend on *ancestral Darwinian history*—creating the bizarre implication that an atom-for-atom lightning twin feels nothing.",
    distractorAnalysis: {
      1: {
        trapName: "Empirical Absurdity",
        whyTempting: "None.",
        refutation: "Swampman is stipulated to be biologically indistinguishable from Davidson.",
      },
      2: {
        trapName: "Physical Plausibility Distractor",
        whyTempting: "Thought experiments are physically improbable.",
        refutation: "Swampman tests *metaphysical/nomological* sufficiency, not statistical likelihood.",
      },
      3: {
        trapName: "Dualist Misreading",
        whyTempting: "Davidson introduced Swampman in an externalism debate.",
        refutation: "Swampman tests *internal vs. historical-external* physical supervenience, not dualism.",
      },
    },
  },
  {
    id: "cons-q111",
    number: 111,
    tier: "Advanced",
    subfield: SF.representationalHot,
    topic: "Block’s Inverted Earth vs. Representational Externalism",
    sourceAnchor: "Ned Block, \"Inverted Earth\" (1990)",
    stem: "How does Ned Block’s \"Inverted Earth\" scenario invert the classic Spectrum Inversion puzzle to attack *Externalist* Representationalism?",
    options: [
      "On Inverted Earth, every object has complementary physical colors (grass is red, sky is green) AND the inhabitants’ color words are swapped; when you are secretly fitted with color-inverting lenses and teleported there, your *internal brain/phenomenal qualia stay the same* while over time your external representational content switches from Earth-green to Inverted-Earth-red!",
      "Inverted Earth spins clockwise instead of counterclockwise, reversing gravity and pain",
      "On Inverted Earth, everyone lacks vision entirely and communicates by smell",
      "Inverted Earth proves that color qualia depend exclusively on atmospheric nitrogen",
    ],
    correctIndex: 0,
    correctExplanation:
      "Two inversions cancel each other out visually and behaviorally! Your inverting lenses flip Inverted-Earth’s red grass back into the exact retinal signals Earth’s green grass used to send, so your *inner phenomenal experience feels unchanged*. Yet after living there for years, causal/teleological tracking links your brain states to Inverted-Earth’s *red* objects—meaning *external representational content* shifted while *phenomenology* stayed identical (refuting externalist identity).",
    teachingTakeaway:
      "Inverted Earth = same inner phenomenology + changed external representational content (the mirror-image refutation of Spectrum Inversion’s same behavior + changed qualia).",
    distractorAnalysis: {
      1: {
        trapName: "Astrophysics Literalism",
        whyTempting: "\"Inverted Earth\" sounds planetary.",
        refutation: "The inversion is strictly chromatic and linguistic-representational.",
      },
      2: {
        trapName: "Sensory Deprivation Trap",
        whyTempting: "Mary’s room removes color.",
        refutation: "Inverted Earth is bursting with inverted colors.",
      },
      3: {
        trapName: "Atmospheric Distractor",
        whyTempting: "Twin Earth uses XYZ liquid.",
        refutation: "Block’s scenario alters surface reflectances, color words, and optical lenses—not nitrogen chemistry.",
      },
    },
  },
  {
    id: "cons-q112",
    number: 112,
    tier: "Advanced",
    subfield: SF.representationalHot,
    topic: "Zahavi & Sartre: Pre-Reflective Self-Awareness vs. HOT Regress",
    sourceAnchor: "Dan Zahavi, Subjectivity and Selfhood (2005); Jean-Paul Sartre, Being and Nothingness (1943)",
    stem: "What foundational objection do phenomenologists like Jean-Paul Sartre and Dan Zahavi raise against Higher-Order (HOT/HOP) accounts of consciousness?",
    options: [
      "Sartre insists consciousness is purely an unconscious liver secretion",
      "Higher-Order theories trigger either an *infinite regress* (if every state becomes conscious only via another higher state, that higher state would need yet another) OR leave the top-level higher-order thought *unconscious*—failing to explain the intrinsic *mineness / pre-reflective self-awareness* of first-person experience",
      "Higher-Order theories mistakenly assume babies cannot dream",
      "Phenomenologists deny that humans ever reflect on their own thoughts",
    ],
    correctIndex: 1,
    correctExplanation:
      "Rosenthal bites the bullet and admits the higher-order thought itself is *unconscious* unless a third-order thought targets it. Sartre and Zahavi object that it is phenomenologically absurd for an *unconscious* meta-thought to magically light up conscious experience from the outside; instead, consciousness must possess intrinsic *non-objectifying pre-reflective self-awareness* (*conscience (de) soi*) prior to explicit reflection.",
    teachingTakeaway:
      "Phenomenology’s dilemma for HOT: infinite regress of meta-thoughts, OR explaining how an *unconscious* HOT produces vivid *first-person* presence.",
    distractorAnalysis: {
      0: {
        trapName: "Biological Absurdity",
        whyTempting: "None.",
        refutation: "Sartre is famously anti-reductionist about non-positional self-consciousness.",
      },
      2: {
        trapName: "Developmental Tangent",
        whyTempting: "Critics sometimes ask whether infants have HOTs.",
        refutation: "That is the *animal/infant objection* (also real), whereas Sartre and Zahavi’s classic structural argument is the *regress / unconscious-meta-state* critique.",
      },
      3: {
        trapName: "Anti-Reflection Strawman",
        whyTempting: "Phenomenologists distinguish pre-reflective from reflective.",
        refutation: "Sartre and Zahavi analyze *reflective* self-awareness extensively, insisting it presupposes *pre-reflective* self-acquaintance.",
      },
    },
  },
  {
    id: "cons-q113",
    number: 113,
    tier: "Advanced",
    subfield: SF.neuroScientific,
    topic: "IIT: Exclusion Postulate & The Cerebellum",
    sourceAnchor: "Giulio Tononi, \"Integrated Information Theory\" (2008/2016)",
    stem: "How does Integrated Information Theory explain why the human *cerebellum*—despite containing nearly four times as many neurons (~69 billion) as the cerebral cortex (~16 billion)—contributes almost nothing to conscious experience?",
    options: [
      "Because IIT predicts only left-hemisphere language areas ever generate consciousness",
      "Because cerebellar neurons lack mitochondria and do not fire action potentials",
      "Because the cerebellum is wired into modular, parallel feedforward micro-circuits with weak horizontal cross-integration—yielding minuscule Φ—whereas the posterior thalamocortical system forms a dense, grid-like lattice with massive Φ_max",
      "Because cerebellar tissue sits outside the skull in the neck",
    ],
    correctIndex: 2,
    correctExplanation:
      "Clinical lesions confirm that massive cerebellar damage causes motor ataxia while leaving consciousness completely intact. IIT explains this cleanly: sheer neuron count isn’t enough; the cerebellum consists of largely independent, non-interacting modules (low integration, easily partitioned with minimal loss), yielding near-zero Φ compared to the interconnected posterior cortical \"hot zone.\"",
    teachingTakeaway:
      "69 billion cerebellar neurons ≈ Φ ≈ 0 because parallel modular wiring lacks *integration*; cortical grids win on Φ_max.",
    distractorAnalysis: {
      0: {
        trapName: "GNW/Language Confound",
        whyTempting: "Some older accounts tied consciousness strictly to left-hemisphere speech.",
        refutation: "IIT localizes primary sensory phenomenology bilaterally in posterior temporo-parieto-occipital cortices, not left Broca/Wernicke areas.",
      },
      1: {
        trapName: "Cellular Biology Error",
        whyTempting: "Tries to invent a metabolic deficiency.",
        refutation: "Cerebellar Purkinje and granule cells are metabolically vibrant and fire briskly.",
      },
      3: {
        trapName: "Anatomical Error",
        whyTempting: "None.",
        refutation: "The cerebellum lies inside the posterior cranial fossa right beneath the occipital lobes.",
      },
    },
  },
  {
    id: "cons-q114",
    number: 114,
    tier: "Advanced",
    subfield: SF.neuroScientific,
    topic: "Doerig et al.: The Unfolding Argument Against IIT",
    sourceAnchor: "Adrien Doerig et al., \"The Unfolding Argument: Why IIT and Other Causal Structure Theories Cannot Explain Consciousness\" (2019)",
    stem: "What is the core mathematical and philosophical move of Doerig, Schurger, Hess, and Herzog’s \"Unfolding Argument\" (2019) against IIT and other causal-structure theories?",
    options: [
      "Feedforward neural networks consume zero electrical power in physical hardware",
      "Unfolding paper maps proves the Earth is flat rather than spherical",
      "Human visual cortex contains zero recurrent synapses",
      "Any recurrent neural network with high Φ can be mathematically \"unfolded\" into an *input–output functionally equivalent feedforward network* with Φ = 0; thus, either the unfolded system makes identical verbal/behavioral reports (\"I am conscious!\") while supposedly being an unconscious zombie (making IIT empirically unfalsifiable), OR consciousness tracks function rather than causal loops",
    ],
    correctIndex: 3,
    correctExplanation:
      "By universal function approximation, any finite recurrent computation can be unrolled across time steps into a deep feedforward circuit implementing the exact same input–output mapping. Since feedforward circuits lack recurrent feedback, IIT assigns them Φ = 0. Therefore, a feedforward twin would pass every behavioral/verbal consciousness test while IIT calls it unconscious—severing subjective report from Φ.",
    teachingTakeaway:
      "Unfolding Argument: Functionally identical feedforward twin has Φ = 0 -> says \"I feel red!\" -> either functionalism wins or IIT becomes untestable via reports.",
    distractorAnalysis: {
      0: {
        trapName: "Thermodynamic Nonsense",
        whyTempting: "None.",
        refutation: "Unfolded feedforward networks typically require *more* hardware/energy, not zero.",
      },
      1: {
        trapName: "Metaphor Misreading",
        whyTempting: "None.",
        refutation: "In neural network theory, \"unfolding\" means unrolling recurrent cycles into sequential layers.",
      },
      2: {
        trapName: "Neuroanatomy Falsehood",
        whyTempting: "RPT stresses recurrence.",
        refutation: "Biological visual cortex is massively recurrent; the Unfolding Argument uses *artificial* functionally equivalent feedforward replacements as a logical test.",
      },
    },
  },
  {
    id: "cons-q115",
    number: 115,
    tier: "Advanced",
    subfield: SF.neuroScientific,
    topic: "COGITATE Adversarial Collaboration: IIT vs. GNW Predictions",
    sourceAnchor: "COGITATE Consortium (Melloni, Mudrik, Pitts et al., 2023/2025)",
    stem: "In the Templeton-funded COGITATE adversarial collaboration pitting IIT against GNW using fMRI, MEG, and intracranial EEG, which contrasting spatiotemporal neural signatures were pre-registered to test the two theories?",
    options: [
      "GNW predicted posterior visual cortex shuts down during conscious perception",
      "IIT predicted *sustained posterior cortical content decoding and synchronization* for the full duration of stimulus visibility; GNW predicted *transient fronto-parietal ignition at stimulus onset AND stimulus offset*, with weak sustained prefrontal content",
      "IIT predicted consciousness stops completely after 50 milliseconds, while GNW predicted it resides solely in the brainstem",
      "Both IIT and GNW pre-registered identical hypotheses predicting zero prefrontal activation",
    ],
    correctIndex: 1,
    correctExplanation:
      "Adversaries Tononi (IIT) and Dehaene (GNW) co-designed a rigorous multi-modal test (watching oriented faces/objects/letters for variable durations: 500, 1000, 1500 ms). IIT predicted *sustained* content representation and connectivity across posterior hot zones tracking stimulus duration; GNW predicted *phasic ignition* in prefrontal cortex updating the workspace at onset and offset. Empirically, results challenged *both* theories cleanly: sustained posterior content supported IIT, yet lack of sustained posterior-occipital-to-high-level-visual connectivity challenged IIT’s synchronization prediction while mixed/absent prefrontal offset ignition challenged GNW.",
    teachingTakeaway:
      "COGITATE’s clean split: Duration-matched posterior persistence (favored IIT) vs. prefrontal onset/offset ignition (tested GNW)—neither theory walked away unscathed.",
    distractorAnalysis: {
      0: {
        trapName: "Sensory Shutdown Myth",
        whyTempting: "GNW emphasizes prefrontal cortex.",
        refutation: "GNW requires active sensory processors broadcasting content *to* the prefrontal workspace, not shutting down.",
      },
      2: {
        trapName: "Inverted Neural Profiles",
        whyTempting: "Mixes up theories and timescales.",
        refutation: "IIT insists phenomenology persists as long as the percept does (not stopping at 50 ms), and GNW centers on *prefrontal-parietal* cortex, not brainstem.",
      },
      3: {
        trapName: "Null Consensus Trap",
        whyTempting: "Adversarial collaborations try to agree on methods.",
        refutation: "They agreed on *experimental protocols*, precisely because their theories made *sharply incompatible predictions* about prefrontal vs. posterior duration and connectivity.",
      },
    },
  },
  {
    id: "cons-q116",
    number: 116,
    tier: "Advanced",
    subfield: SF.neuroScientific,
    topic: "Seth & Friston: Interoceptive Active Inference & Valence",
    sourceAnchor: "Anil Seth & Karl Friston, \"Active Interoceptive Inference and the Emotional Brain\" (2016)",
    stem: "Within predictive processing, how do Anil Seth and Karl Friston explain why *interoceptive* prediction errors feel qualitatively like *emotional valence and embodied selfhood* rather than neutral exteroceptive vision?",
    options: [
      "Because visual cortex uses analog waves while the insula uses binary digital bits",
      "Because interoceptive nerves connect directly to outer air molecules",
      "Because emotional valence is wholly absent from active inference frameworks",
      "Because *exteroceptive* inference minimizes error to build an accurate map of external objects (\"what is out there\"), whereas *interoceptive* active inference minimizes error primarily to *control and keep physiological variables within narrow life-preserving homeostatic bounds* (\"allostasis\")—making error-reduction directly felt as affective urgency and bodily vitality",
    ],
    correctIndex: 3,
    correctExplanation:
      "In Seth and Friston’s model, exteroception updates *beliefs* about external causes (\"is that a coffee cup?\"), whereas interoception in insular and visceromotor networks regulates *essential survival set-points* (blood glucose, O2, heart rate) via autonomic reflexes (active inference). Because life depends on keeping internal states tightly bounded, interoceptive precision-weighted prediction errors manifest experientially as raw mood, arousal, craving, and \"mineness.\"",
    teachingTakeaway:
      "Exteroception models the world to *know* it; Interoception models the body to *regulate and survive*—explaining why mood and selfhood feel viscerally urgent.",
    distractorAnalysis: {
      0: {
        trapName: "Hardware Dichotomy Myth",
        whyTempting: "Computer metaphors tempt analogies.",
        refutation: "Both sensory systems use continuous cortical predictive hierarchies, differing in *functional control objective* (world-mapping vs. allostatic survival).",
      },
      1: {
        trapName: "Anatomy Inversion",
        whyTempting: "Swaps intero- and extero-.",
        refutation: "*Intero*ception monitors internal visceral milieu (gut, heart, lungs), whereas *extero*ception monitors external light/sound.",
      },
      2: {
        trapName: "Dry-Cognition Caricature",
        whyTempting: "Bayesian prediction sounds cold and intellectual.",
        refutation: "Seth & Friston specifically developed interoceptive active inference to bring affect, emotion, and felt embodiment into predictive coding.",
      },
    },
  },
  {
    id: "cons-q117",
    number: 117,
    tier: "Advanced",
    subfield: SF.panpsychismMonism,
    topic: "Goff: Conceivability Argument Against Subject-Summing",
    sourceAnchor: "Philip Goff, \"Why Panpsychism Doesn’t Help Us Explain Consciousness\" (2009) / Consciousness and Fundamental Reality (2017)",
    stem: "How did Philip Goff adapt Chalmers’s Zombie Argument *against* standard micro-subject panpsychism (\"the Anti-Combination Conceivability Argument\")?",
    options: [
      "Just as physicalists struggle to rule out physical zombies, micro-panpsychists struggle to explain why a whole group of tiny conscious micro-subjects interacting physically couldn’t exist *without* fusing into a unified macro-subject (\"micro-experiential zombies\")",
      "He proved mathematically that 1 + 1 = 0 in panpsychist ontology",
      "He claimed electrons never interact electromagnetically inside living brains",
      "He argued panpsychism entails that only plants have minds",
    ],
    correctIndex: 0,
    correctExplanation:
      "Wait—Goff turned Chalmers’s own weapon against micropsychism! Given complete knowledge of micro-subjects `Q_micro` and their physical/spatial relations, it remains ideally conceivable that those little subjects sit together in a brain *without* any overarching human macro-subject `Q_macro` existing (\"subject-summing zombie\"). Thus naive micropsychism inherits a Combination Explanatory Gap parallel to physicalism’s Hard Problem.",
    teachingTakeaway:
      "Subject-Summing is the panpsychist mirror of the Hard Problem: micro-experiences don’t obviously add up a priori to *one macro-experiencer*.",
    distractorAnalysis: {
      1: {
        trapName: "Arithmetic Parody",
        whyTempting: "William James famously wrote \"100 feelings don’t automatically make a 101st feeling.\"",
        refutation: "The issue is *metaphysical constitution of subjectivity*, not arithmetic errors.",
      },
      2: {
        trapName: "Physics Denial Trap",
        whyTempting: "None.",
        refutation: "Goff grants full standard electromagnetism and chemistry inside brains.",
      },
      3: {
        trapName: "Botanical Restriction Trap",
        whyTempting: "None.",
        refutation: "Panpsychism applies at fundamental microphysical or cosmic scales, not selectively to plants.",
      },
    },
  },
  {
    id: "cons-q118",
    number: 118,
    tier: "Advanced",
    subfield: SF.panpsychismMonism,
    topic: "Cosmopsychism: Priority vs. Decombination",
    sourceAnchor: "Yujin Nagasawa & Khai Wager (2016); Itay Shani (2015); Philip Goff (2017)",
    stem: "When cosmopsychists replace bottom-up micro-combination with top-down \"Priority Cosmopsychism,\" what symmetrical challenge replaces the Combination Problem?",
    options: [
      "The problem of why rocks feel more pain than mammals",
      "The problem of proving that the universe began 500 years ago",
      "The *Decombination* (or Individuation) Problem: explaining how one unified, all-encompassing cosmic consciousness grounds or differentiates into countless distinct, mutually ignorant finite human subjects without tearing itself into incoherence",
      "The problem of figuring out how big telescopes need to be to photograph consciousness",
    ],
    correctIndex: 2,
    correctExplanation:
      "Priority Cosmopsychism (Nagasawa & Wager) treats the cosmos as the sole fundamental conscious entity, making human minds derivative parts (like ripples in an ocean, or bounded perspectives via *dissociation* per Bernardo Kastrup / Itay Shani). Critics counter that explaining how one cosmic subject *partitions* into private, mutually inaccessible perspectives (\"subject-decombination\") is just as puzzling as fusing micro-subjects.",
    teachingTakeaway:
      "Bottom-up panpsychism asks how many minds fuse into one (Combination); top-down cosmopsychism asks how one cosmic mind splits into private perspectives (Decombination).",
    distractorAnalysis: {
      0: {
        trapName: "Rock-Panpsychism Caricature",
        whyTempting: "Common strawman against all panpsychism.",
        refutation: "Cosmopsychism explicitly *denies* that rocks are fundamental conscious subjects (only the cosmos as a whole and suitably integrated organisms/parts count).",
      },
      1: {
        trapName: "Absurd Chronology Trap",
        whyTempting: "None.",
        refutation: "Cosmopsychism accepts standard cosmological age (~13.8 billion years).",
      },
      3: {
        trapName: "Astronomical Instrument Trap",
        whyTempting: "Mentions \"cosmos\".",
        refutation: "Cosmopsychism is a metaphysical thesis grounded in Schaffer’s Priority Monism, not observational astronomy.",
      },
    },
  },
  {
    id: "cons-q119",
    number: 119,
    tier: "Advanced",
    subfield: SF.panpsychismMonism,
    topic: "Mørch: Phenomenal Powers & Mental Causation",
    sourceAnchor: "Hedda Hassel Mørch, \"Is Consciousness Intrinsic? A Problem for the Integrated Information Theory\" / \"Phenomenal Powers\" (2018)",
    stem: "How does Hedda Hassel Mørch’s \"Phenomenal Powers\" thesis use Russellian Panpsychism to give consciousness genuine causal efficacy in a physically closed universe?",
    options: [
      "By endorsing strict Type-E epiphenomenalism where qualia do nothing",
      "By denying that causality exists anywhere in physics",
      "By claiming that fundamental physical dispositions (like repulsion or pain-avoidance) are *constitutively grounded in* intrinsic phenomenal qualities (e.g., painfulness *itself* grounds the causal power to drive avoidance)—so physical causation IS phenomenal causation viewed from the outside",
      "By arguing consciousness violates conservation of energy by adding miraculous new forces",
    ],
    correctIndex: 2,
    correctExplanation:
      "Mørch rejects pure \"categoricalism\" (where intrinsic quiddities sit idly behind contingent laws of physics, making them functionally epiphenomenal). Under *Phenomenal Powers*, intrinsic phenomenal properties *are* the very categorical grounds of physical powers—just as pain’s unpleasantness intrinsically makes avoidance intelligible—uniting Russellian ontology with causal powers metaphysics.",
    teachingTakeaway:
      "Under \"Phenomenal Powers,\" physics’ causal laws don’t float loose from consciousness—intrinsic feel *powers* the physical disposition from the inside.",
    distractorAnalysis: {
      0: {
        trapName: "Epiphenomenalist Inversion",
        whyTempting: "Some critics accuse standard Russellian Monism of quiddity-epiphenomenalism.",
        refutation: "Mørch invented Phenomenal Powers *explicitly* to rescue Russellian Monism from epiphenomenalism.",
      },
      1: {
        trapName: "Humean Skepticism Trap",
        whyTempting: "Humeanism competes with dispositionalism.",
        refutation: "Mørch adopts *causal powers realism* (anti-Humeanism), the exact opposite of denying causation.",
      },
      3: {
        trapName: "Interactionist Dualism Trap",
        whyTempting: "Gives mind causal power.",
        refutation: "Unlike Type-D dualism, Russellian Phenomenal Powers *preserves* physical causal closure—no outside energy is injected.",
      },
    },
  },
  {
    id: "cons-q120",
    number: 120,
    tier: "Advanced",
    subfield: SF.illusionismTime,
    topic: "Kammerer: The Illusion Meta-Problem & Illusion Resistance",
    sourceAnchor: "François Kammerer, \"The Illusion of Conscious Experience\" (2018/2021)",
    stem: "What phenomenon does illusionist François Kammerer label \"the illusion of non-illusion\" (or *illusion resistance*), and why must an adequate illusionism explain it?",
    options: [
      "Why optical illusions like the Müller-Lyer lines *continue to look unequal* even after we measure them with a ruler—and analogously, why our belief in real phenomenal feel refuses to vanish even after reading Dennett or Frankish!",
      "Why magicians refuse to reveal card tricks to audiences",
      "Why physical mirrors break when exposed to bright laser light",
      "Why philosophers never change their minds about political ethics",
    ],
    correctIndex: 0,
    correctExplanation:
      "Kammerer points out a major challenge for illusionism (his \"illusion meta-problem\"): normally, once you expose a cognitive error (like learning that witches aren’t real), the belief collapses. Yet even hardcore illusionists *still feel* as though pain has an undeniable intrinsic ache! Explaining why introspective phenomenal concepts are cognitively \"encapsulated\" and resistant to theoretical debunking is essential for illusionism to rival realism.",
    teachingTakeaway:
      "Kammerer’s challenge: Illusionism cannot just declare qualia an error—it must explain why *even knowing the trick* leaves the felt illusion unshakable.",
    distractorAnalysis: {
      1: {
        trapName: "Stage Magic Literalism",
        whyTempting: "Frankish/Dennett use magic analogies.",
        refutation: "Kammerer’s analysis examines *modular introspective architecture*, not magician secrecy.",
      },
      2: {
        trapName: "Optics Literalism",
        whyTempting: "None.",
        refutation: "Optical illusions are merely an analogy for cognitive encapsulation of introspective schemas.",
      },
      3: {
        trapName: "Sociological Cynicism Trap",
        whyTempting: "None.",
        refutation: "Resistance here means perceptual/introspective architectural persistence, not stubborn debate habits.",
      },
    },
  },
  {
    id: "cons-q121",
    number: 121,
    tier: "Advanced",
    subfield: SF.illusionismTime,
    topic: "Color-Phi: Orwellian vs. Stalinesque Collapse",
    sourceAnchor: "Daniel Dennett & Marcel Kinsbourne, \"Time and the Observer\" (1992)",
    stem: "In Dennett and Kinsbourne’s analysis of the *color-phi* illusion (red flash left, green flash right ~150 ms later, perceived as a moving dot switching color mid-flight), why do they argue the \"Orwellian\" and \"Stalinesque\" models collapse into arbitrary verbal distinction?",
    options: [
      "Because Joseph Stalin and George Orwell jointly funded the psychophysics lab",
      "Because human eyes physically move to the green light before it flashes",
      "Because neither model allows subjects to report seeing green",
      "Because both models presuppose an illusory \"Cartesian Theater\" finish line where consciousness finally \"happens\": once distributed neural revisions (`Multiple Drafts`) produce the exact same downstream verbal/behavioral probes, asking whether the mid-flight motion was inserted *just before* (Stalinesque) or *just after* (Orwellian) a magical moment of consciousness has no empirical or experiential fact of the matter",
    ],
    correctIndex: 3,
    correctExplanation:
      "A Stalinesque model claims the brain delays consciousness slightly to splice in a \"fake\" mid-flight transition before the mental screen; an Orwellian model claims you briefly experienced red-then-green separately, then memory instantly rewrote the record before you could speak. Dennett & Kinsbourne argue that *below a ~100–200 ms probe resolution*, there is no fixed Cartesian Theater boundary separating \"actual consciousness\" from \"post-hoc memory revision\"—just competing parallel drafts.",
    teachingTakeaway:
      "At micro-temporal scales, \"did I briefly feel it and immediately forget (Orwellian) or was it edited before awareness (Stalinesque)?\" assumes a nonexistent Cartesian finish line.",
    distractorAnalysis: {
      0: {
        trapName: "Historical Absurdity",
        whyTempting: "None.",
        refutation: "Dennett’s literary labels contrast historical censorship/memory rewriting (1984) with staged show-trials (Stalin).",
      },
      1: {
        trapName: "Precognition Distractor",
        whyTempting: "Color-phi appears paradoxical at first glance.",
        refutation: "There is no backward causation; the visual system waits for the second flash before generating the unified motion trajectory.",
      },
      2: {
        trapName: "Data Denial Trap",
        whyTempting: "Both models try to explain the illusion.",
        refutation: "Both Orwellian and Stalinesque accounts accept the exact same psychophysical data (subjects report mid-flight color shift).",
      },
    },
  },
  {
    id: "cons-q122",
    number: 122,
    tier: "Advanced",
    subfield: SF.illusionismTime,
    topic: "Husserl: Retention–Primal Impression–Protention vs. Multiple Drafts",
    sourceAnchor: "Edmund Husserl, On the Phenomenology of the Consciousness of Internal Time (1905/1928)",
    stem: "How does Edmund Husserl’s tripartite structure of inner time-consciousness (*Retention*, *Primal Impression*, *Protention*) offer a phenomenological alternative to Dennett’s Multiple Drafts skepticism about the \"specious present\"?",
    options: [
      "Husserl agrees with Dennett that all phenomenal consciousness is a cognitive illusion",
      "Husserl argues that even a single instant of hearing a melody *intrinsically spans a temporal horizon*—directly retaining the just-elapsed note in living awareness (*retention*, distinct from subsequent recollective memory) while anticipating the next (*protention*)—so temporal succession is phenomenally given rather than merely stitched together in post-hoc drafts",
      "Husserl claims human minds experience the entire 20th century in one frozen instant without change",
      "Husserl identifies time-consciousness with unconscious spinal cord reflexes",
    ],
    correctIndex: 1,
    correctExplanation:
      "To hear a melody *as* a melody (not isolated disconnected bangs nor dead past facts recalled later), the current *Primal Impression* must carry an intrinsic halo of the just-past (*Retention*) and imminent future (*Protention*) inside a single living present. Unlike Dennett’s distributed non-phenomenal drafts, Husserlian/Zahavian phenomenology treats this dynamic temporal structure as a foundational feature of real experience.",
    teachingTakeaway:
      "Husserl’s three-part living present (Retention + Primal Impression + Protention) explains why hearing a melody feels continuous without requiring a static memory archive.",
    distractorAnalysis: {
      0: {
        trapName: "Illusionist Conflation",
        whyTempting: "Both reject naive \"point-instant snapshots.\"",
        refutation: "While both reject isolated frozen point-instants, Husserl defends real lived phenomenology while Dennett dissolves qualia into functional drafts.",
      },
      2: {
        trapName: "Eternalism Caricature",
        whyTempting: "Specious present spans seconds, not instants.",
        refutation: "Husserl’s specious present spans only a dynamic micro-window (~1–3 seconds), preserving temporal passage.",
      },
      3: {
        trapName: "Spinal Reflex Trap",
        whyTempting: "None.",
        refutation: "Husserl is a transcendental phenomenologist analyzing first-person lived temporality.",
      },
    },
  },
  {
    id: "cons-q123",
    number: 123,
    tier: "Advanced",
    subfield: SF.indianTraditions,
    topic: "Dignaga & Dharmakirti: The Memory Argument for *Svasamvedana*",
    sourceAnchor: "Dignaga, Pramanasamuccaya I.11; Dharmakirti, Pramanavarttika (Pratyaksha)",
    stem: "What is Dignaga and Dharmakirti’s celebrated \"Memory Argument\" (*smrti-anupapatti*) proving that every cognition must possess *svasamvedana* (intrinsic reflexive self-awareness)?",
    options: [
      "Because humans can memorize 10,000 Sanskrit verses only if they drink ghee",
      "Because memory is stored eternally inside an unchanging Cartesian soul (*Atman*)",
      "Because Dharmakirti argued human beings possess zero short-term memory",
      "Memory of a past experience (\"I remember *seeing* that blue pot yesterday,\" not merely \"there was a blue pot\") requires that the original cognition itself was *experienced at the time it occurred*—and since positing a separate second-order cognition to observe every cognition triggers an infinite regress, the cognition must know *itself* in the very act of knowing its object",
    ],
    correctIndex: 3,
    correctExplanation:
      "Dignaga’s two-step pincer against Nyaya (*paraprakashatva*): (1) Later, I remember not just the blue object, but *the previous subjective seeing of blue*—and you cannot remember what was never experienced (*nanubhutam smaryate*). (2) If seeing blue required a distinct second-order perception to become experienced, that second-order perception would need a third to become experienced, ad infinitum (or else you’d never transition between objects!). Thus awareness must be intrinsically self-cognizing (*svasamvedana*).",
    teachingTakeaway:
      "Dignaga’s Memory + Regress Argument: You remember *experiencing* the blue pot, not just the pot; avoiding infinite meta-cognitions requires built-in *svasamvedana*.",
    distractorAnalysis: {
      0: {
        trapName: "Dietary Folklore Distractor",
        whyTempting: "None.",
        refutation: "Dignaga’s argument is strict epistemological logic (*pramana* theory).",
      },
      1: {
        trapName: "Atman Confusion",
        whyTempting: "Advaita and Nyaya defend an enduring Self.",
        refutation: "As Buddhists (*anatman* / *kshanikavada*), Dignaga and Dharmakirti affirm *momentary* reflexive consciousness-events without an eternal substantial soul.",
      },
      2: {
        trapName: "Empirical Nonsense",
        whyTempting: "None.",
        refutation: "Episodic memory’s actual existence is the *premise* of Dignaga’s argument.",
      },
    },
  },
  {
    id: "cons-q124",
    number: 124,
    tier: "Advanced",
    subfield: SF.indianTraditions,
    topic: "Kashmir Shaivism: *Prakasha* and *Vimarsha*",
    sourceAnchor: "Abhinavagupta, Tantraloka & Isvarapratyabhijnavimarsini; Utpaladeva",
    stem: "How does Abhinavagupta’s Pratyabhijna (Kashmir Shaivism) critique Advaita Vedanta’s static *Sakshi-Chaitanya* by uniting *Prakasha* with *Vimarsha*?",
    options: [
      "Abhinavagupta holds that *Vimarsha* is a second physical organ located behind the liver",
      "Pratyabhijna denies that awareness can ever recognize itself",
      "Advaita treats ultimate consciousness as passive, actionless luminosity (*prakasha* alone—like a dead crystal reflecting things), whereas Pratyabhijna insists true consciousness is *Prakasha-Vimarsha*—luminosity fused with dynamic, free self-reflective awareness and creative agency (*svatantrya*), without which consciousness would be indistinguishable from an insentient mirror or crystal",
      "Kashmir Shaivism claims ultimate reality is unconscious physical dirt without any luminosity",
    ],
    correctIndex: 2,
    correctExplanation:
      "Utpaladeva and Abhinavagupta pose a razor-sharp philosophical objection to Advaita and Samkhya: a crystal or polished mirror shines (*prakasha* in a metaphorical sense) when light hits it, yet isn’t *conscious* because it lacks *vimarsha*—the inward, self-savoring, intentional self-recognition (\"I am aware!\"). Therefore consciousness cannot be inert passive reflection; *svatantrya* (dynamic creative self-awareness) is essential to *cit*.",
    teachingTakeaway:
      "Advaita *Sakshi* = pure passive illumination (*Prakasha*); Kashmir Shaivism = illumination + active self-reflective agency (*Prakasha + Vimarsha*).",
    distractorAnalysis: {
      0: {
        trapName: "Biological Organ Trap",
        whyTempting: "None.",
        refutation: "*Vimarsha* is the fundamental dynamic self-reflexive potency (*shakti*) of consciousness itself.",
      },
      1: {
        trapName: "Anti-Recognition Inversion",
        whyTempting: "None.",
        refutation: "\"Pratyabhijna\" literally means *recognition* (of one’s true nature as *Prakasha-Vimarsha*).",
      },
      3: {
        trapName: "Carvaka Inversion",
        whyTempting: "None.",
        refutation: "Kashmir Shaivism is an absolute non-dual idealism of Supreme Consciousness (*Paramasiva*).",
      },
    },
  },
  {
    id: "cons-q125",
    number: 125,
    tier: "Expert",
    subfield: SF.hardProblemModal,
    topic: "Modal Rationalism vs. Modal Empiricism (Hill & McLaughlin)",
    sourceAnchor: "Christopher Hill & Brian McLaughlin, \"There Are Fewer Things in Reality Than Are Dreamt of in Chalmers’s Philosophy\" (1999)",
    stem: "How do Christopher Hill and Brian McLaughlin argue that the conceivability of `P & ~Q` (zombies) arises as a psychological artifact of *cognitive architecture* rather than revealing genuine metaphysical possibility?",
    options: [
      "Because they reject the validity of all empirical science",
      "Because sensory imagination (which governs phenomenal concepts) and theoretical reasoning (which governs physical/neuroscientific concepts) operate via *modularly independent cognitive faculties*, we can freely recombine images from one with sentences from the other—making `P & ~Q` feel conceivable even when the underlying brain state and pain state are *metaphysically identical*",
      "Because Hill and McLaughlin proved that zombies actually exist in parallel quantum universes",
      "Because they define \"conceivable\" as \"physically visible under a light microscope\"",
    ],
    correctIndex: 1,
    correctExplanation:
      "Hill & McLaughlin accept that Type-B concepts are mutually isolated: phenomenal concepts depend on perceptual/imaginative sympathy, whereas physical concepts depend on causal-theoretical reasoning. Because there is no conceptual bridge across separate cognitive modules, you can imaginatively separate `P` and `Q` just as easily whether physicalism is true or false—undercutting Chalmers’s bridge from conceivability to metaphysical possibility.",
    teachingTakeaway:
      "Modal Empiricism’s punchline: Cognitive independence between *sympathetic imagination* and *theoretical neuroscience* manufactures fake zombie intuitions even if mind = brain.",
    distractorAnalysis: {
      0: {
        trapName: "Anti-Science Caricature",
        whyTempting: "None.",
        refutation: "Their argument relies directly on cognitive psychology and naturalistic semantics.",
      },
      2: {
        trapName: "Dualist Reversal Trap",
        whyTempting: "Mentions parallel worlds.",
        refutation: "Hill and McLaughlin are staunch Type-B *physicalists* denying the metaphysical possibility of zombies.",
      },
      3: {
        trapName: "Microscopy Literalism",
        whyTempting: "None.",
        refutation: "Conceivability is a modal/cognitive operation, never optical microscopy.",
      },
    },
  },
  {
    id: "cons-q126",
    number: 126,
    tier: "Expert",
    subfield: SF.hardProblemModal,
    topic: "The Russellian Loophole in the 2D Zombie Argument",
    sourceAnchor: "David Chalmers, \"The Two-Dimensional Argument Against Materialism\" (2010)",
    stem: "Why does Chalmers’s formal 2D Zombie Argument explicitly include a disjunction at its conclusion: EITHER *physicalism is false via Dualism* OR *Russellian Monism (Type-F) is true*?",
    options: [
      "Because `P` (the complete truth of microphysics) might have a *structural-relational primary intension* (\"whatever fills physics’ equations\") whose actual *secondary intension* includes hidden *phenomenal/proto-phenomenal intrinsic quiddities* (`P_quiddity`)—meaning a zombie with `P_struct & ~Q` is 1-possible while duplicating `P_quiddity` would prevent zombies!",
      "Because Chalmers wasn’t sure how to spell \"physicalism\" consistently",
      "Because Russellian Monism denies that physics uses mathematics",
      "Because dualism and Type-A illusionism are identical views",
    ],
    correctIndex: 0,
    correctExplanation:
      "In Chalmers’s strict 2D proof, what we actually conceive in a zombie is a duplicate of physics’ *structural-relational* profile (`P` under its primary intension) lacking consciousness (`~Q`). If fundamental physical properties in *our* world secretly carry intrinsic phenomenal/proto-phenomenal quiddities as their categorical nature (`P`’s secondary intension), then a true metaphysical duplicate of our world’s fundamental ontology *would* contain consciousness—escaping dualism only by endorsing Type-F Russellian Monism!",
    teachingTakeaway:
      "You only conceive structural physics lacking qualia; if real physics secretly *is* grounded in proto-phenomenal quiddities, Type-F survives the Zombie Argument!",
    distractorAnalysis: {
      1: {
        trapName: "Trivial Distractor",
        whyTempting: "None.",
        refutation: "The disjunction reflects high-precision modal logic regarding `P`’s two intensions.",
      },
      2: {
        trapName: "Anti-Math Misreading",
        whyTempting: "Russellian Monism critiques physics’ *limits*.",
        refutation: "Russellian Monism celebrates physics’ mathematical precision as capturing relational structure—while adding intrinsic categorical grounds.",
      },
      3: {
        trapName: "Taxonomy Collapse",
        whyTempting: "None.",
        refutation: "Type-A illusionism rejects qualia; Type-D/E dualism treats qualia as non-physical.",
      },
    },
  },
  {
    id: "cons-q127",
    number: 127,
    tier: "Expert",
    subfield: SF.hardProblemModal,
    topic: "Chalmers’s Meta-Problem Trilemma",
    sourceAnchor: "David Chalmers, \"The Meta-Problem of Consciousness\" (2018)",
    stem: "Why does solving the \"Meta-Problem\" (giving a purely topic-neutral neural/computational explanation of why we report qualia and feel puzzled) create an acute \"Problem of Coincidence\" for realists/dualists?",
    options: [
      "If purely physical/functional mechanisms (`M`) *completely explain why* we utter \"I have irreducible non-physical qualia!\", then either real phenomenal consciousness played zero causal role in generating our reports (an incredible *coincidence* unless consciousness matches `M`), OR Illusionism wins by debunking our reports as mere outputs of `M`",
      "Because solving the meta-problem proves human beings never talk about pain",
      "Because topic-neutral explanations require inventing supernatural angels",
      "Because Chalmers argues illusionism and epiphenomenalism agree on all experiments",
    ],
    correctIndex: 0,
    correctExplanation:
      "This is the razor edge of Chalmers (2018): suppose cognitive scientists find a completely physical, topic-neutral mechanism `M` (say, Graziano’s Attention Schema + introspective opacity) that would make even a *zombie* insist \"consciousness is deeply mysterious and irreducible!\" Dualists then face a brutal coincidence worry (why do our reports happen to align with real non-physical qualia if `M` alone causes the reports?)—unless they invoke Type-F *constitutionality* or argue real phenomenology uniquely shapes `M`.",
    teachingTakeaway:
      "Meta-Problem Dilemma: If physical circuits explain *all our consciousness-talk* without mentioning qualia, realists face a debunking coincidence problem unless awareness itself enters the mechanism.",
    distractorAnalysis: {
      1: {
        trapName: "Empirical Denial Trap",
        whyTempting: "None.",
        refutation: "The entire meta-problem *begins* from the empirical fact that humans systematically report and theorize about qualia.",
      },
      2: {
        trapName: "Opposite Definition Trap",
        whyTempting: "None.",
        refutation: "\"Topic-neutral\" explicitly means strictly physical/functional mechanisms making *no appeal* to phenomenal properties.",
      },
      3: {
        trapName: "Metaphysical Conflation",
        whyTempting: "Both predict identical physical behavior!",
        refutation: "While they agree on physical *behavior*, Illusionism denies qualia exist whereas Epiphenomenalism affirms real non-physical qualia.",
      },
    },
  },
  {
    id: "cons-q128",
    number: 128,
    tier: "Expert",
    subfield: SF.maryPhysicalism,
    topic: "Diaz-Leon & Sundström: Contingent Vehicles in PCS",
    sourceAnchor: "Esa Diaz-Leon (2010); Pär Sundström (2011); David Chalmers (2007)",
    stem: "In defending Katalin Balog’s Phenomenal Concept Strategy against Chalmers’s Master Argument, how do Type-B defenders (like Balog and Diaz-Leon) contest Chalmers’s dilemma horn that \"zombies would share phenomenal concepts `C`\"?",
    options: [
      "They claim Balog’s quotational concepts use actual printed paper inside the skull",
      "They argue that while a *functional* zombie cannot share a *constitutionally instantiated* phenomenal concept (since on Type-B physicalism the brain state *constitutionally inside* the concept IS the conscious experience—making a microphysical zombie *impossible*, not merely lacking `C`), Chalmers begs the question by assuming the physical account of `C` must make zombies conceivable with identical `C`",
      "They concede that zombies secretly possess non-physical souls",
      "They abandon physicalism and endorse Cartesian interactionism",
    ],
    correctIndex: 1,
    correctExplanation:
      "Balog and Diaz-Leon expose a subtle circularity in Chalmers’s Master Argument: Chalmers asks whether `P → C` is *a priori* explainable. If Type-B holds that phenomenal concept `C` literally *contains* physical brain property `N` (= phenomenal experience `Q`), then in any microphysically identical world `P`, `N` is present and `C` is present—and *since `N = Q`, zombies don’t exist in that world anyway!* Chalmers’s demand that physical explanations of `C` close the gap *a priori* simply replays his demand against `P → Q` in disguise.",
    teachingTakeaway:
      "PCS defenders’ counter-punch to Chalmers’s Master Argument: demanding an *a priori* physical explanation of phenomenal concepts presupposes Type-A rationalism, begging the question against Type-B identity.",
    distractorAnalysis: {
      0: {
        trapName: "Quotation Literalism",
        whyTempting: "Uses \"quotational\" metaphor.",
        refutation: "Mental quotation refers to neural token-incorporation, not physical paper.",
      },
      2: {
        trapName: "Zombie Dualism Flip",
        whyTempting: "Chalmers’s argument uses zombies as a test.",
        refutation: "Type-B physicalists reject *both* dualist souls and the metaphysical possibility of zombies.",
      },
      3: {
        trapName: "Surrender Trap",
        whyTempting: "Some authors do abandon physicalism.",
        refutation: "Balog and Diaz-Leon mount an explicit *defense* of Type-B physicalism.",
      },
    },
  },
  {
    id: "cons-q129",
    number: 129,
    tier: "Expert",
    subfield: SF.maryPhysicalism,
    topic: "Alter & Nagasawa: The Russellian Reply to Mary",
    sourceAnchor: "Torin Alter & Yujin Nagasawa, \"What Is Russellian Monism?\" (2012); Daniel Stoljar (2001)",
    stem: "How does the \"Russellian / Ignorance\" reply (Stoljar, Pereboom, Alter & Nagasawa) reinterpret what happens when Mary leaves her black-and-white room?",
    options: [
      "Mary discovers that human retinas lack red-sensitive cones altogether",
      "Mary proves that physicalism means nothing beyond linguistic behavior",
      "Even though Mary knew every *structural-relational* (\"physics-book\") fact inside the room, she lacked knowledge of the brain’s *intrinsic categorical/quiddistic* properties (`o-physical` / inscrutables)—so upon seeing red, she discovers real intrinsic features of physical reality rather than non-physical Cartesian ectoplasm",
      "Mary only gains improved eye muscles from stepping into sunlight",
    ],
    correctIndex: 2,
    correctExplanation:
      "Standard physicalism struggles if \"knowing all physical facts\" means knowing *every* fundamental fact. Stoljar’s Ignorance Hypothesis and Russellian Monism split \"physical\" into *t-physical* (structural/relational theory of physics) vs. *o-physical* (the underlying intrinsic categorical properties of physical objects). Mary mastered all *t-physical* facts in black-and-white books, leaving room to learn *o-physical* intrinsic properties upon seeing color.",
    teachingTakeaway:
      "Mary knows all *relational equations* (`t-physical`) in the room, yet learns *intrinsic categorical reality* (`o-physical`) outside—bridging Mary’s Room to Russellian Monism.",
    distractorAnalysis: {
      0: {
        trapName: "Physiological Falsehood",
        whyTempting: "None.",
        refutation: "Mary possesses normal trichromatic L, M, and S cones.",
      },
      1: {
        trapName: "Behaviorist Conflation",
        whyTempting: "Type-A sometimes shrinks physicalism to behavior.",
        refutation: "Russellian Monism is deeply *realist* about rich intrinsic properties, rejecting behaviorism.",
      },
      3: {
        trapName: "Trivial Physiology Trap",
        whyTempting: "Mary’s eyes adapt to daylight.",
        refutation: "Jackson assumes fully healthy chromatic photoreceptors ready to fire.",
      },
    },
  },
  {
    id: "cons-q130",
    number: 130,
    tier: "Expert",
    subfield: SF.maryPhysicalism,
    topic: "Tye vs. Conee: Externalist vs. Internalist Acquaintance",
    sourceAnchor: "Michael Tye, \"Knowing What It Is Like: The Ability Hypothesis and the Knowledge Argument\" (2009)",
    stem: "Why did Michael Tye revise his earlier sympathy for the Ability Hypothesis and adopt an *Externalist Acquaintance* reply to Mary’s Room in 2009?",
    options: [
      "Because Tye became an interactionist substance dualist",
      "Because Tye decided Mary actually saw red crayons inside her room",
      "Because Tye argued that color exists only inside the human stomach",
      "Because Tye concluded that \"knowing what red is like\" is non-propositional direct *acquaintance with the external physical color property (surface reflectance) itself* via visual experience—allowing physicalists to recognize genuine cognitive acquaintance without positing internal non-physical qualia",
    ],
    correctIndex: 3,
    correctExplanation:
      "Unlike Conee (who often treated acquaintance as familiarity with *internal* phenomenal qualities) and unlike Lewis (whose Ability Hypothesis struggled with Marianna’s Room and blind-spot counterexamples), Tye (2009) embraces Russellian acquaintance—but aims it *outward*: seeing a ripe tomato acquaints Mary directly with *physical external redness* itself, a property she only knew indirectly by description in her room.",
    teachingTakeaway:
      "Tye 2009 blends Conee + Representationalism: Mary gains *direct acquaintance*, not with inner mental paint, but with *external physical color* itself.",
    distractorAnalysis: {
      0: {
        trapName: "Dualist Conversion Myth",
        whyTempting: "Jackson changed his mind dramatically; maybe Tye did too?",
        refutation: "Tye remained an uncompromising physicalist representationalist; he merely shifted *which* physicalist reply to Mary works best.",
      },
      1: {
        trapName: "Premise Violation Trap",
        whyTempting: "None.",
        refutation: "Mary’s room strictly forbids colored objects.",
      },
      2: {
        trapName: "Anatomical Nonsense",
        whyTempting: "None.",
        refutation: "Color externalism locates colors on external physical surfaces (reflectances).",
      },
    },
  },
  {
    id: "cons-q131",
    number: 131,
    tier: "Expert",
    subfield: SF.accessOverflow,
    topic: "Phillips’s Methodological Dilemma Against Overflow",
    sourceAnchor: "Ian Phillips, \"The Methodological Puzzle of Phenomenal Consciousness\" (2016/2018)",
    stem: "What is Ian Phillips’s sharp \"methodological puzzle\" challenging Ned Block’s attempt to empirically prove Phenomenal Overflow (`P > A`) via Sperling and retro-cue tasks?",
    options: [
      "Block refused to allow any empirical neuroscience inside philosophy of mind",
      "Any evidence we gather for consciousness in unaccessed items must *either* wait for a post-cue report (which gives attention a chance to amplify an unconscious trace *into* consciousness right before report—undermining `P without A`!) OR avoid report altogether (leaving no criterion-free evidence that the unaccessed item was ever phenomenal rather than merely unconscious iconic data)",
      "Sperling’s grid had 13 letters instead of 12",
      "Neuroimaging scanners erase human consciousness during MRI scans",
    ],
    correctIndex: 1,
    correctExplanation:
      "Phillips exposes an empirical double-bind at the heart of Block’s research program: in Sperling tasks, once the cue sounds and the subject reports row 2, that row IS accessed—so how can we tell empirically whether row 2 was *already consciously experienced* before the cue (Block) or was *unconscious iconic info upgraded to consciousness by the post-cue* (Dennett/Cohen/Phillips)? Without a criterion-free, report-independent neural signature already validated *against* reports, `P > A` risks empirical underdetermination.",
    teachingTakeaway:
      "Phillips’s Overflow Dilemma: Once you ask for a report, you’ve granted Access; if you never ask, how do you verify the unaccessed trace was *phenomenal* rather than unconscious?",
    distractorAnalysis: {
      0: {
        trapName: "Anti-Empirical Caricature",
        whyTempting: "None.",
        refutation: "Block is one of the most empirically engaged philosophers of cognitive neuroscience alive.",
      },
      2: {
        trapName: "Trivial Arithmetic Error",
        whyTempting: "None.",
        refutation: "Sperling famously used 3×4 = 12 (or 3×3) arrays.",
      },
      3: {
        trapName: "Scanner Myth",
        whyTempting: "None.",
        refutation: "MRI does not erase consciousness.",
      },
    },
  },
  {
    id: "cons-q132",
    number: 132,
    tier: "Expert",
    subfield: SF.accessOverflow,
    topic: "Schechter: Partial Unity & Two Thinkers in Split-Brain",
    sourceAnchor: "Elizabeth Schechter, Self-Consciousness and \"Split\" Brains (2018)",
    stem: "How does Elizabeth Schechter’s detailed analysis of split-brain evidence challenge BOTH naive \"single-stream unity\" AND simplistic \"two separate autonomous persons\" models?",
    options: [
      "She shows that split-brain patients lose all capacity for emotional feeling",
      "She proves the left hemisphere controls both eyes completely while the right hemisphere shuts off",
      "She demonstrates that severing the corpus callosum makes patients telepathic with strangers",
      "She argues callosotomy produces *partial unity*—two distinct streams of conscious thinking/agency (\"two thinkers\") that nevertheless remain strongly synchronized in *one* embodied human person via shared sensory inputs, subcortical structures, and behavioral cross-cueing",
    ],
    correctIndex: 3,
    correctExplanation:
      "Recent experiments (e.g., Pinto et al. 2017 alongside Schechter 2018) show that split-brain patients sometimes exhibit *unified action* despite *divided visual perception/reporting*—pointing against two completely alienated Cartesian souls living in one skull, yet equally against unbroken phenomenal unity. Schechter distinguishes *thinkers/subjects of experience* (two) from *persons/embodied agents* (often functionally unified into one).",
    teachingTakeaway:
      "Split-brain isn’t cleanly \"one indivisible mind\" or \"two unrelated strangers\"—it is *two partially dissociated thinkers co-animating one unified person*.",
    distractorAnalysis: {
      0: {
        trapName: "Affective Deficit Myth",
        whyTempting: "None.",
        refutation: "Split-brain patients retain rich emotional reactivity (shared largely via intact subcortical limbic pathways).",
      },
      1: {
        trapName: "Anatomical Error",
        whyTempting: "Visual fields are lateralized.",
        refutation: "The *right* visual field projects to the *left* hemisphere and vice versa; the right hemisphere remains fully active and perceptually responsive.",
      },
      2: {
        trapName: "Parapsychology Distractor",
        whyTempting: "None.",
        refutation: "Cross-cueing happens via ordinary subtle head/eye/hand cues, never telepathy.",
      },
    },
  },
  {
    id: "cons-q133",
    number: 133,
    tier: "Expert",
    subfield: SF.representationalHot,
    topic: "Kriegel vs. Gennaro: Same-Order Architecture & WIV",
    sourceAnchor: "Uriah Kriegel (2009) vs. Rocco Gennaro, The Consciousness Paradox (2012)",
    stem: "Both Uriah Kriegel’s Same-Order Self-Representationalism and Rocco Gennaro’s Wide Intrinsicality View (WIV) resist Rosenthal’s purely *extrinsic* two-state HOT model. How do their internal architectures differ?",
    options: [
      "Kriegel models a conscious state as a unified complex whose *proper part* peripherally represents the *whole* state (\"self-representation\" grounded in neural synchrony binding parts into one complex), whereas Gennaro treats the higher-order metapsychological thought (`MET`) as an *intrinsic unconscious part inside* a wider single conscious complex targeting its *other* first-order world-directed part",
      "Kriegel endorses strict eliminative materialism while Gennaro endorses Cartesian substance dualism",
      "Gennaro holds that rocks possess higher-order metapsychological thoughts",
      "Kriegel denies that mental states represent external objects at all",
    ],
    correctIndex: 0,
    correctExplanation:
      "Both aim to capture the intuition that consciousness involves *intrinsic* self-awareness rather than a decoupled external meta-thought floating separately. In Kriegel’s Neo-Brentanian model, a state’s peripheral self-awareness is part-to-whole (avoiding bare irreflexive dualism while grounding a single unified state). In Gennaro’s WIV, a single wider conscious state `C` consists of two integrated parts: a first-order perception + an unconscious `MET` directed at that perception.",
    teachingTakeaway:
      "Same-Order (Kriegel) = part represents the *whole* complex reflexively; WIV (Gennaro) = one intrinsic meta-part represents a *companion first-order part* inside one wider state.",
    distractorAnalysis: {
      1: {
        trapName: "Metaphysical Mislabeling",
        whyTempting: "None.",
        refutation: "Both Kriegel and Gennaro are naturalistic, broadly representationalist philosophers of mind.",
      },
      2: {
        trapName: "Panpsychist Confusion",
        whyTempting: "None.",
        refutation: "Gennaro restricts conscious states to organisms capable of conceptual metapsychological thoughts.",
      },
      3: {
        trapName: "Internal Solipsism Trap",
        whyTempting: "Focuses on \"self-representation.\"",
        refutation: "Kriegel insists focal intentionality remains firmly world-directed.",
      },
    },
  },
  {
    id: "cons-q134",
    number: 134,
    tier: "Expert",
    subfield: SF.representationalHot,
    topic: "Weisberg / Block vs. Rosenthal: Targetless (\"Empty\") HOTs",
    sourceAnchor: "Ned Block (2011); Josh Weisberg (2011); David Rosenthal (2005/2011)",
    stem: "Why does the possibility of a *targetless* (empty) Higher-Order Thought—where I have the non-inferential thought \"I am now seeing red\" even though NO first-order visual red state exists in V4—pose a decisive dilemma for Rosenthal’s HOT theory?",
    options: [
      "Because V4 cannot process colors when a person is awake",
      "Because Block denies that people ever hallucinate",
      "Either a targetless HOT *does* feel subjectively like seeing red (meaning first-order perceptual states aren’t even necessary—so consciousness reduces entirely to conceptual meta-thoughts!), OR it *does not* feel like anything (meaning HOTs aren’t sufficient for consciousness and something extra in the first-order state carries the real phenomenology)",
      "Because Rosenthal proved targetless thoughts only occur in computers",
    ],
    correctIndex: 2,
    correctExplanation:
      "Block calls this the \"No-Target Dilemma\" for HOT. Surprisingly, Rosenthal (and Weisberg) *bite the first bullet*: a targetless HOT produces the exact *subjective appearance* of being in a conscious first-order state (\"what it is like for you\" is identical—just a false awareness!). Critics (Block, Neander) object that if a non-sensory, purely conceptual belief-like thought without any visual state gives full visual redness phenomenology, it’s unclear why first-order sensory states matter at all.",
    teachingTakeaway:
      "Empty HOT Dilemma: If an empty HOT *feels* like red, sensory cortex looks redundant; if it *doesn’t*, HOT alone doesn’t generate phenomenology.",
    distractorAnalysis: {
      0: {
        trapName: "Neurobiology Falsehood",
        whyTempting: "None.",
        refutation: "V4 is a primary cortical area for color constancy and hue processing.",
      },
      1: {
        trapName: "Empirical Denial Trap",
        whyTempting: "Targetless HOTs resemble hallucinations.",
        refutation: "Hallucinations normally involve *first-order sensory cortex activation* (e.g., V4); a genuinely *targetless* HOT lacks that first-order sensory token.",
      },
      3: {
        trapName: "AI Attribution Error",
        whyTempting: "None.",
        refutation: "The dilemma targets human neural architecture (prefrontal HOT vs. sensory V4).",
      },
    },
  },
  {
    id: "cons-q135",
    number: 135,
    tier: "Expert",
    subfield: SF.representationalHot,
    topic: "Carruthers: Dual-Content Theory vs. Thermostat Over-Attribution",
    sourceAnchor: "Peter Carruthers, Phenomenal Consciousness (2000), Ch. 8–9",
    stem: "How does Peter Carruthers’s \"Dual-Content Theory\" solve a classic objection against First-Order PANIC theories—namely, why simple sensors or unconscious dorsal-stream visuomotor representations don’t automatically count as conscious?",
    options: [
      "By claiming dorsal-stream grasping uses conscious verbal sentences",
      "By insisting thermostats possess phenomenal warmth but cannot tell us",
      "By requiring *consumer-relative higher-order analog content*: when analog perceptual states are broadcast to a global consumer system that includes a *mindreading (Theory of Mind)* faculty, they simultaneously acquire both world-directed content (\"red\") AND higher-order \"seems red / experience of red\" content",
      "By adding non-physical ectoplasm solely to primates",
    ],
    correctIndex: 2,
    correctExplanation:
      "Carruthers argues First-Order PANIC struggles to say cleanly why unconscious dorsal visuomotor states (which are arguably poised for action, abstract, and nonconceptual) aren’t conscious. By feeding the broadcast only to cognitive consumers that include an *analog-conceptual mindreading system* distinguishing reality (`is red`) from appearance (`seems red`), every broadcast state automatically bears *dual content*—accounting for both world-transparency and *for-me-ness*.",
    teachingTakeaway:
      "Carruthers merges Global Workspace + Mindreading Consumer Semantics: broadcast to a Theory-of-Mind consumer gives perceptual states *appears-like* higher-order content.",
    distractorAnalysis: {
      0: {
        trapName: "Dorsal/Ventral Swap",
        whyTempting: "Goodale & Milner’s two visual streams are relevant here.",
        refutation: "The dorsal (\"where/how\") stream guides fast unconscious motor grasping without verbalized phenomenology.",
      },
      1: {
        trapName: "Panpsychic Over-Attribution Trap",
        whyTempting: "Thermostats are a common test case against naive informational theories.",
        refutation: "Carruthers rejects thermostat consciousness precisely because thermostats lack a mindreading consumer system.",
      },
      3: {
        trapName: "Dualist Drift",
        whyTempting: "None.",
        refutation: "Carruthers is a strictly naturalistic cognitive representationalist.",
      },
    },
  },
  {
    id: "cons-q136",
    number: 136,
    tier: "Expert",
    subfield: SF.neuroScientific,
    topic: "IIT’s Anti-Functionalism & Causal Emergence",
    sourceAnchor: "Johannes Kleiner & Erik Hoel, \"Falsification and Consciousness\" (2021); Niccolò Negro (2020)",
    stem: "When pressed by Doerig et al.’s Unfolding Argument, why do IIT theorists (Tononi, Koch, Negro) refuse to abandon Φ in favor of pure input–output functionalism?",
    options: [
      "Because IIT is explicitly an *intrinsic causal-structure* identity theory rather than a *functionalist* theory: it takes an unfolded feedforward zombie (`Φ = 0`) that merely *mimics* human verbal reports to be a legitimate theoretical possibility—arguing our justification for believing humans aren’t unfolded feedforward systems rests on brain anatomy/intervention (`PCI`) plus our own first-person experience of integration",
      "Because IIT denies that computers can ever compute arithmetic",
      "Because Tononi believes unfolded feedforward networks actually have infinite Φ",
      "Because IIT defines consciousness as purely behavioral muscle contraction",
    ],
    correctIndex: 0,
    correctExplanation:
      "IIT deliberately bites the anti-functionalist bullet: *how a system is wired internally* (intrinsic cause-effect structure, Φ) matters ontologically, not just *what input–output function it computes*. Kleiner & Hoel note that if a researcher only ever relied on black-box verbal reports (`\"Are you conscious?\"`), *every* non-functionalist theory would face an unfolding/falsification challenge—so neuroscientists must test *internal causal structure* directly (e.g., via TMS–EEG perturbation) rather than treating black-box outputs as infallible.",
    teachingTakeaway:
      "IIT’s reply to Unfolding: Yes, a feedforward twin with identical outputs would be a \"brain-architecture zombie\" (`Φ = 0`)—and neuroscience checks *inside the box*, not just outputs.",
    distractorAnalysis: {
      1: {
        trapName: "Computational Denial Strawman",
        whyTempting: "IIT denies computation *suffices* for consciousness.",
        refutation: "IIT grants feedforward computers can implement any Turing-computable input–output function; it denies functional equivalence preserves consciousness.",
      },
      2: {
        trapName: "Reversed Math Error",
        whyTempting: "None.",
        refutation: "Pure feedforward graphs strictly yield Φ = 0 under IIT’s partition rules.",
      },
      3: {
        trapName: "Behaviorism Flip",
        whyTempting: "None.",
        refutation: "IIT is diametrically opposed to behaviorism.",
      },
    },
  },
  {
    id: "cons-q137",
    number: 137,
    tier: "Expert",
    subfield: SF.neuroScientific,
    topic: "Metzinger & Wiese: Minimal Phenomenal Experience (MPE)",
    sourceAnchor: "Thomas Metzinger, The Elephant and the Blind (2024); Wanja Wiese (2020)",
    stem: "What phenomenon does Thomas Metzinger investigate under \"Minimal Phenomenal Experience\" (MPE) as a neurocomputational bridge between meditation research and predictive processing?",
    options: [
      "The complete absence of all brain metabolism during cryogenic freezing",
      "The first 2 milliseconds of retinal phototransduction in goldfish",
      "A strict refusal to study first-person meditative reports in cognitive science",
      "Pure, contentless \"awareness itself\" reported in contemplative states and lucid dreamless sleep—modeled computationally as a transparent, non-egoic predictive representation of *epistemic capacity / tonic alertness* without an active phenomenal self-model (\"I\") or sensory objects",
    ],
    correctIndex: 3,
    correctExplanation:
      "Combining global meditation surveys (reports of \"pure awareness\" devoid of sensory sights, thoughts, or ego boundaries) with Karl Friston’s active-inference framework, Metzinger and Wiese argue that MPE strips away the Phenomenal Self-Model (`PSM`) and object models, leaving bare *epistemic openness / tonic wakefulness*—suggesting remarkable structural convergence with Advaita’s *Sakshi* and Buddhist *luminous mind* traditions.",
    teachingTakeaway:
      "MPE = stripped-down consciousness without sensory objects OR ego-self, modeled as pure predictive *epistemic capacity* (bridging predictive neuroscience and Indian witness accounts).",
    distractorAnalysis: {
      0: {
        trapName: "Clinical Death Confound",
        whyTempting: "\"Minimal\" sounds near-death.",
        refutation: "MPE describes vivid, wakeful, non-dual phenomenological episodes in living meditators and lucid sleepers.",
      },
      1: {
        trapName: "Peripheral Vision Distractor",
        whyTempting: "None.",
        refutation: "Retinal phototransduction is pre-conscious sensory transduction.",
      },
      2: {
        trapName: "Anti-Contemplative Inversion",
        whyTempting: "None.",
        refutation: "Metzinger’s MPE project collects thousands of cross-cultural contemplative phenomenology reports.",
      },
    },
  },
  {
    id: "cons-q138",
    number: 138,
    tier: "Expert",
    subfield: SF.neuroScientific,
    topic: "Masking & Attentional Blink: VAN (~200 ms) vs. P3b (~350 ms)",
    sourceAnchor: "Mika Koivisto & Antti Revonsuo (2010); Michael Pitts et al. (2014)",
    stem: "In EEG experiments comparing perceived vs. unperceived stimuli while controlling for task-relevance (e.g., Michael Pitts’s inattentional blindness and backward-masking tasks), why has the earlier Visual Awareness Negativity (*VAN*, ~200 ms over posterior cortex) challenged GNW’s reliance on the P3b (~300–450 ms)?",
    options: [
      "Because masked unconscious words produce a larger P3b than unmasked conscious words",
      "Because when subjects consciously *perceive* a stimulus that is *task-irrelevant* (no button press or report required right then), the late prefrontal-parietal P3b completely *disappears*, whereas the earlier posterior VAN *persists* whenever phenomenology is present!",
      "Because the P3b actually originates in the human foot rather than the brain",
      "Because VAN occurs 10 seconds after the participant leaves the lab",
    ],
    correctIndex: 1,
    correctExplanation:
      "Pitts, Shafto, and colleagues used a clever no-report / task-irrelevant design: subjects consciously saw unexpected shapes before being asked to track them for a task. Those genuinely *experienced* yet task-irrelevant shapes elicited a clear posterior VAN (~200 ms) with *zero P3b*! Only once the shapes became task-relevant for reporting did the late P3b appear—strongly suggesting P3b tracks *post-perceptual cognitive access/reporting* (supporting RPT/IIT) rather than phenomenal consciousness itself.",
    teachingTakeaway:
      "Task-irrelevant conscious shapes keep VAN (~200 ms posterior) and lose P3b (~350 ms frontal)—a decisive empirical blow against equating P3b with raw phenomenology.",
    distractorAnalysis: {
      0: {
        trapName: "Reversed Data Claim",
        whyTempting: "None.",
        refutation: "Unconscious masked words do NOT trigger P3b; P3b requires conscious task-relevant access.",
      },
      2: {
        trapName: "Anatomical Nonsense",
        whyTempting: "None.",
        refutation: "P3b is a classic centroparietal/fronto-parietal EEG event-related potential.",
      },
      3: {
        trapName: "Timing Absurdity",
        whyTempting: "None.",
        refutation: "VAN peaks around 200 ms post-stimulus onset.",
      },
    },
  },
  {
    id: "cons-q139",
    number: 139,
    tier: "Expert",
    subfield: SF.panpsychismMonism,
    topic: "Goff: Phenomenal Bonding & Its Epistemic Gap",
    sourceAnchor: "Philip Goff, Consciousness and Fundamental Reality (2017), Ch. 7",
    stem: "How does Philip Goff propose to resolve the Subject-Summing Problem via \"Phenomenal Bonding,\" and why does he acknowledge a lingering epistemic mystery?",
    options: [
      "He claims human brains physically melt their electrons into liquid mercury",
      "He argues micro-subjects email one another verbally through synapses",
      "He abandons panpsychism entirely in favor of Cartesian dualism",
      "He posits a fundamental *phenomenal bonding relation* (perhaps realized spatially/physically as the deep categorical ground of causal interaction) whose nature *necessarily* fuses micro-subjects into a unified macro-subject—while admitting humans lack direct introspective or perceptual concepts of *what that bonding relation is like*, mirroring McGinn’s epistemic gap!",
    ],
    correctIndex: 3,
    correctExplanation:
      "Goff observes that physics shows particles bound into unified physical systems (like entanglement or gravitational fields), whose intrinsic categorical nature could be a *phenomenal bonding relation* (`B`) such that whenever micro-subjects stand in `B`, a macro-subject necessarily results. Crucially, Goff admits we cannot *see* a priori how `B` works because neither third-person physics nor our own macro-introspection directly reveals `B`—creating an \"intelligibility gap\" inside panpsychism.",
    teachingTakeaway:
      "Phenomenal Bonding saves panpsychism from brute emergence only by positing a hidden relational quiddity we cannot introspect—trading dualism’s mystery for a *structural mysterianism*.",
    distractorAnalysis: {
      0: {
        trapName: "Chemical Literalism",
        whyTempting: "None.",
        refutation: "Bonding here is fundamental metaphysical/phenomenal relation, not mercury phase transition.",
      },
      1: {
        trapName: "Anthropomorphic Communication Trap",
        whyTempting: "Mocking panpsychist combination.",
        refutation: "Goff explicitly denies micro-subjects talk or think propositionally.",
      },
      2: {
        trapName: "Position Reversal",
        whyTempting: "None.",
        refutation: "Goff remains a leading contemporary champion of Russellian panpsychism / cosmopsychism.",
      },
    },
  },
  {
    id: "cons-q140",
    number: 140,
    tier: "Expert",
    subfield: SF.panpsychismMonism,
    topic: "Structural-Mismatch (Grain) Combination Problem",
    sourceAnchor: "Wilfrid Sellars (1962); Michael Lockwood (1989); David Chalmers (2016)",
    stem: "Why does the \"Grain Problem\" (or Structural-Mismatch Combination Problem, originally raised by Wilfrid Sellars) trouble constitutive panpsychists even more acutely than physicalists?",
    options: [
      "Because human eyes cannot distinguish coarse sand from fine flour",
      "Because physical brains are completely flat two-dimensional sheets",
      "Phenomenal experience appears *smooth, continuous, and structurally simple* (e.g., a homogeneous expanse of pink ice-cube redness), whereas the underlying physical brain and putative micro-experiences consist of *billions of discrete, jittery neuronal spikes and quantum fields*—raising a sharp structural isomorphism conflict between micro-structure and macro-qualia",
      "Because wheat grains lack consciousness according to Indian Samkhya philosophy",
    ],
    correctIndex: 2,
    correctExplanation:
      "Sellars’s Grain Problem: a physical brain state of seeing a smooth pink ice cube is an ultra-granular lattice of billions of disparate firing neurons, ion channels, and quarks—nothing inside the skull is smoothly continuous and homogeneously pink! For *constitutive* panpsychists, macro-phenomenology is literally constituted out of micro-experiences—so how can discrete micro-feels add up to a smooth, seamless unified phenomenal field without disappearing into coarse pixelation?",
    teachingTakeaway:
      "Sellars’s Grain Problem: Brain hardware is hyper-discrete and jittery; phenomenal experience is smooth and homogeneous—constitutive fusion must explain how the pixels vanish!",
    distractorAnalysis: {
      0: {
        trapName: "Sensory Threshold Distractor",
        whyTempting: "Psychophysics tests acuity.",
        refutation: "The puzzle is ontological structural mismatch, not visual acuity thresholds.",
      },
      1: {
        trapName: "Anatomical Nonsense",
        whyTempting: "None.",
        refutation: "Brains are 3D folded neural volumes.",
      },
      3: {
        trapName: "Botanical Pun",
        whyTempting: "Uses the word \"grain.\"",
        refutation: "Sellars’s \"grain\" refers to *fine-grained vs. homogeneous texture/resolution* of physical reality vs. phenomenal experience.",
      },
    },
  },
  {
    id: "cons-q141",
    number: 141,
    tier: "Expert",
    subfield: SF.panpsychismMonism,
    topic: "Critique of Panqualityism: The Awareness Gap",
    sourceAnchor: "Sam Coleman (2014); Luke Roelofs (2019); David Chalmers (2016)",
    stem: "What fatal counter-objection do critics (like Chalmers and Goff) bring against Sam Coleman’s \"Panqualityism\" (which eliminates micro-subjects in favor of *unexperienced* micro-qualities)?",
    options: [
      "Because Panqualityism is identical to Type-A behaviorism",
      "If fundamental qualities are genuinely *unexperienced* (lacking *any* \"what it is like for a subject\"), then explaining how putting unexperienced qualities into a cognitive system suddenly creates *felt subjective awareness* reopens the original Hard Problem all over again!",
      "Because Coleman claims rocks write philosophical treatises",
      "Because unexperienced qualities violate the Second Law of Thermodynamics",
    ],
    correctIndex: 1,
    correctExplanation:
      "Panqualityism neatly avoids fusing little subjects together—by removing little subjects at the bottom! Yet critics pounce immediately: you can easily conceive of an entire brain packed with *unexperienced* quality-quiddities wired into global workspace reporting *without anyone actually experiencing anything inside* (\"panqualityist zombie\")! Unless unexperienced qualities somehow *a priori* entail subjectivity upon functional organization, Panqualityism slides back into a Hard Problem for subjectivity.",
    teachingTakeaway:
      "Drop micro-subjects to dodge Subject-Summing -> accidentally re-open the Hard Problem of how *unexperienced* qualities light up into *subjective experience*.",
    distractorAnalysis: {
      0: {
        trapName: "Behaviorism Misclassification",
        whyTempting: "Both avoid micro-subjects.",
        refutation: "Panqualityism is robustly realist about qualitative intrinsic natures, whereas behaviorism reduces mentality to dispositions.",
      },
      2: {
        trapName: "Panpsychism Strawman",
        whyTempting: "None.",
        refutation: "Panqualityism assigns zero subjectivity to rocks.",
      },
      3: {
        trapName: "Thermodynamic Distractor",
        whyTempting: "None.",
        refutation: "Intrinsic quiddities sit orthogonally to thermodynamic entropy equations.",
      },
    },
  },
  {
    id: "cons-q142",
    number: 142,
    tier: "Expert",
    subfield: SF.illusionismTime,
    topic: "Frankish’s Illusion Problem vs. Pereboom’s Qualitative Inaccuracy",
    sourceAnchor: "Keith Frankish, \"Illusionism as a Theory of Consciousness\" (2016); Derk Pereboom (2011)",
    stem: "How does Keith Frankish use Derk Pereboom’s \"Qualitative Inaccuracy Hypothesis\" to frame the central positive task of Illusionism (\"The Illusion Problem\")?",
    options: [
      "Frankish distinguishes *weak illusionism* (merely rejecting Cartesian non-physical properties of qualia) from *strong illusionism*: introspection systematically *misrepresents* complex physical/functional \"quasi-phenomenal\" dispositions as simple, intrinsic, ineffable qualia—so the Illusion Problem is explaining how cognitive tracking mechanisms generate this persistent systematic *misrepresentation*",
      "Frankish argues Pereboom proved that human eyes cannot detect motion",
      "Frankish claims nobody ever experiences color illusions like the checker-shadow illusion",
      "Frankish endorses Property Dualism as the best reading of Qualitative Inaccuracy",
    ],
    correctIndex: 0,
    correctExplanation:
      "In Pereboom’s Qualitative Inaccuracy Hypothesis, just as perceptual color vision can misrepresent complex surface reflectances as simple primitive intrinsic redness, *introspection* is an inner perceptual/monitoring faculty that can misrepresent complex physical brain states (*quasi-phenomenal properties*) as simple, non-physical, irreducible \"phenomenal feels.\" Frankish adopts this to define strong illusionism’s agenda: dissolve the Hard Problem into explaining systematic *introspective error*.",
    teachingTakeaway:
      "Just as vision simplifies messy photon wavelengths into \"simple red,\" introspection simplifies messy neural activations into \"ineffable qualia\"—strong illusionism’s *Qualitative Inaccuracy*.",
    distractorAnalysis: {
      1: {
        trapName: "Perceptual Deficit Trap",
        whyTempting: "None.",
        refutation: "Pereboom analyzes *introspective* error, not retinal motion blindness.",
      },
      2: {
        trapName: "Literal Optical-Illusion Trap",
        whyTempting: "Uses \"illusion.\"",
        refutation: "Illusionists cite optical illusions (like Adelson’s checker-shadow) *to motivate* how representational systems generate systematic errors.",
      },
      3: {
        trapName: "Dualist Inversion",
        whyTempting: "None.",
        refutation: "Pereboom and Frankish deploy Qualitative Inaccuracy explicitly as an *anti-dualist, physicalist* strategy.",
      },
    },
  },
  {
    id: "cons-q143",
    number: 143,
    tier: "Expert",
    subfield: SF.illusionismTime,
    topic: "Kammerer: Architectural Roots of Introspective Illusion",
    sourceAnchor: "François Kammerer, \"The Illusion of Conscious Experience\" (2021)",
    stem: "Why does François Kammerer argue that illusionists CANNOT dismiss dualist intuitions as mere cultural philosophy errors—and instead must locate them inside an evolved, hard-wired *Theory of Mind* module?",
    options: [
      "Because cross-culturally, untrained children and non-philosophers immediately assume zombies are conceivable and mind feels utterly distinct from physical mechanism—pointing to an innate architectural *introspective phenomenal concept* evolved for fast self/other mental tracking rather than a modern Cartesian mistake",
      "Because Descartes wrote *Meditations* in ancient Sanskrit",
      "Because modern fMRI machines inject dualist beliefs magnetically",
      "Because Theory of Mind exists only in honeybees and octopuses",
    ],
    correctIndex: 0,
    correctExplanation:
      "If qualia realism were merely a contingent mistake spread by René Descartes in 1641, teaching cognitive science would cure the intuition immediately. Kammerer emphasizes that the intuition of an unbridgeable Hard Problem is *cognitively universal and stubbornly encapsulated*—meaning illusionists need an evolutionary-cognitive account (similar to Graziano’s attention schema or innate introspective dual-modeling) showing *why* biological Theory of Mind constructs naive phenomenal representations.",
    teachingTakeaway:
      "You can’t blame Descartes for the Hard Problem—its universality shows it grows out of *hardwired introspective architecture*, which illusionists must reverse-engineer.",
    distractorAnalysis: {
      1: {
        trapName: "Historical Absurdity",
        whyTempting: "None.",
        refutation: "Descartes wrote in Latin and French in the 17th century.",
      },
      2: {
        trapName: "Neuro-Tech Conspiracy Trap",
        whyTempting: "None.",
        refutation: "fMRI measures passive BOLD hemodynamics, never injecting beliefs.",
      },
      3: {
        trapName: "Comparative Inversion",
        whyTempting: "None.",
        refutation: "Sophisticated Theory of Mind is paradigmatically developed in humans (and arguably some primates/corvids).",
      },
    },
  },
  {
    id: "cons-q144",
    number: 144,
    tier: "Expert",
    subfield: SF.illusionismTime,
    topic: "Grush vs. Extensional/Retentional Specious Present",
    sourceAnchor: "Rick Grush, \"Trajectory Estimation and the Mystery of Temporal Experience\" (2005); Barry Dainton (2000)",
    stem: "How does Rick Grush’s \"Trajectory Estimation Model\" handle temporal illusions (like the cutaneous rabbit and color-phi) within the debate between *Extensional* and *Retentional* theories of the specious present?",
    options: [
      "By proving that sensory signals travel faster than the speed of light inside axons",
      "Instead of passive snapshot buffering, the brain acts as a Bayesian Kalman filter continuously estimating and *smoothly revising a unified spatiotemporal trajectory* over a brief sliding ~100–200 ms window—fitting a *retentional* (or dynamic representational) model where current neural representations encode temporal intervals without requiring the brain process itself to stretch identically across objective clock-time",
      "By denying that humans can perceive motion or rhythm at all",
      "By claiming the brain relies on Newtonian absolute space outside time",
    ],
    correctIndex: 1,
    correctExplanation:
      "Barry Dainton’s *Extensionalism* holds that a 1-second conscious experience literally unfolds across 1 second of physical brain-time. *Retentionalism* (Husserl, Grush) holds that a single momentary neural state can *represent* an extended temporal interval (\"just-happened -> happening -> imminent\"). Grush’s Trajectory Estimation (Kalman smoothing) models how incoming sensory delays update a coherent retrospective+predictive trajectory representation cleanly inside biological lag.",
    teachingTakeaway:
      "Grush’s Kalman smoother explains postdictive illusions naturally: the brain continuously updates a *represented temporal trajectory* rather than passively displaying raw delayed frames.",
    distractorAnalysis: {
      0: {
        trapName: "Physics Violation Trap",
        whyTempting: "Axon conduction is actually quite slow (~1–100 m/s).",
        refutation: "Precisely *because* axons are slow and noisy, the brain needs Kalman trajectory smoothing and postdiction.",
      },
      2: {
        trapName: "Data Denial Trap",
        whyTempting: "None.",
        refutation: "Trajectory estimation specifically explains *smooth* motion and rhythm perception.",
      },
      3: {
        trapName: "Newtonian Metaphysics Trap",
        whyTempting: "None.",
        refutation: "Grush’s model is computational control-theoretic neurobiology, not Newtonian absolute physics.",
      },
    },
  },
  {
    id: "cons-q145",
    number: 145,
    tier: "Expert",
    subfield: SF.indianTraditions,
    topic: "Madhyamaka Critique of Dignaga’s *Svasamvedana*",
    sourceAnchor: "Candrakirti, Madhyamakavatara VI.72–76; Santideva, Bodhicaryavatara IX.17–25",
    stem: "How do Madhyamaka philosophers (Candrakirti and Santideva) attack the Yogacara–Sautrantika doctrine of *svasamvedana* (intrinsic reflexive self-awareness), and how do they counter Dignaga’s \"lamp\" analogy?",
    options: [
      "They claim lamps emit consciousness particles rather than photons",
      "They assert memory is wholly impossible and human beings remember nothing",
      "Invoking the *irreflexivity principle* (\"a sword blade cannot cut itself, a fingertip cannot touch itself\"), they argue nothing can act directly upon itself intrinsically—and even a lamp is *never \"dark\" before shining*, so \"illuminating itself\" is an empty grammatical redundancy rather than genuine self-action; thus cognition is known conventionally via its *object* and subsequent reflection without ultimate intrinsic self-luminosity",
      "They argue that Dignaga was actually an Advaita Vedantin disguised as a Buddhist",
    ],
    correctIndex: 2,
    correctExplanation:
      "In one of classical philosophy’s sharpest debates, Santideva and Candrakirti dismantle Dignaga’s *svasamvedana*: (1) Action presupposes distinction of agent, object, and instrument (\"a dancer cannot climb onto her own shoulders\"). (2) The lamp analogy fails because a lamp is *not* covered in darkness waiting to be lit—so calling a lamp \"self-illuminating\" is a category mistake. (3) As for memory, seeing a rat bite and later feeling poison doesn’t require *svasamvedana* during the bite—seeing the *pot* (external object) suffices to ground later inferential/conventional recall (\"I saw the pot\")!",
    teachingTakeaway:
      "Madhyamaka’s razor against intrinsic self-awareness: \"A sword cannot cut itself; a lamp isn’t dark waiting to be lit; memory tracks the *experienced object*, not an isolated ultimate *svasamvedana*.\"",
    distractorAnalysis: {
      0: {
        trapName: "Literal Physics Trap",
        whyTempting: "None.",
        refutation: "Both sides use *pradipa* (lamp) strictly as an epistemological analogy.",
      },
      1: {
        trapName: "Total Memory Denial Trap",
        whyTempting: "Santideva rebuts Dignaga’s Memory Argument.",
        refutation: "Madhyamaka *accepts* conventional memory completely—denying only that memory requires Yogacara’s ultimate *svasamvedana* to explain it.",
      },
      3: {
        trapName: "Sectarian Misattribution",
        whyTempting: "Both Advaita and Dignaga endorse self-luminosity.",
        refutation: "Madhyamaka critics know Dignaga is Yogacara–Sautrantika Buddhist and attack his *pramana* school specifically on Buddhist *emptiness (sunyata)* grounds.",
      },
    },
  },
  {
    id: "cons-q146",
    number: 146,
    tier: "Expert",
    subfield: SF.indianTraditions,
    topic: "Pratyabhijna Critique of Advaita Static *Sakshi*",
    sourceAnchor: "Utpaladeva, Isvarapratyabhijnakarika; Abhinavagupta, Isvarapratyabhijnavimarsini",
    stem: "What critical philosophical dilemma does Kashmir Shaivism (Utpaladeva and Abhinavagupta) pose against Advaita Vedanta’s sharp separation between pure inactive *Brahman/Sakshi* and illusory *Maya*?",
    options: [
      "Advaita mistakenly places *Sakshi* in the physical heart rather than the brain",
      "Advaita rejects all Upanishadic texts on unity",
      "Kashmir Shaivism holds that *Maya* destroys pure consciousness forever",
      "If *Brahman* is sheer passive *prakasha* wholly devoid of active self-reflective power (*vimarsha*/*svatantrya*), then Advaita cannot account for *Maya* (illusion/world-appearance) without either introducing a second real entity alongside Brahman (breaking non-dualism!) OR admitting consciousness itself dynamically manifests world-differentiation via *vimarsha*",
    ],
    correctIndex: 3,
    correctExplanation:
      "Abhinavagupta argues Advaita faces an explanatory impasse over *avidya/maya*: if *Brahman* is purely inert witness consciousness lacking creative agency (*vimarsha*), where does cosmic multiplicity come from, and *who* gets deluded by ignorance? Advaita ends up treating *Maya* as an inexplicable anomaly (*anirvacaniya*). Pratyabhijna solves this by making *vimarsha*—freedom to manifest and self-recognize—intrinsic to *Paramasiva*, transforming the world from mere illusory error into real self-expression of consciousness.",
    teachingTakeaway:
      "Pratyabhijna to Advaita: Inert *Sakshi* makes world-illusion (*Maya*) a mystery; uniting *Prakasha* with *Vimarsha* makes appearance consciousness’s own free self-play.",
    distractorAnalysis: {
      0: {
        trapName: "Anatomical Myth",
        whyTempting: "Some Upanishads mention the \"cavity of the heart\" (*hrdayakasha*) metaphorically.",
        refutation: "Neither Advaita nor Kashmir Shaivism reduces ultimate consciousness to physical cardiac muscle.",
      },
      1: {
        trapName: "Textual Inversion",
        whyTempting: "None.",
        refutation: "Advaita Vedanta is literally grounded in Upanishadic *mahavakyas* of non-duality.",
      },
      2: {
        trapName: "Ontological Destruction Trap",
        whyTempting: "None.",
        refutation: "In both Advaita and Kashmir Shaivism, pure consciousness can never be destroyed.",
      },
    },
  },
  {
    id: "cons-q147",
    number: 147,
    tier: "Expert",
    subfield: SF.indianTraditions,
    topic: "Samkhya Reflection Paradox: Single vs. Mutual Reflection",
    sourceAnchor: "Vachaspati Misra (Tattvakaumudi) vs. Vijnanabhikshu (Sankhyapravacanabhashya); Shankara (Brahmasutrabhashya II.2)",
    stem: "In classical Indian commentaries on Samkhya dualism, why did Vijnanabhikshu propose *mutual reflection* (*anyonyapratibimba*) instead of Vachaspati Misra’s *one-way reflection*, and what Vedantic objection targets both?",
    options: [
      "Because Samkhya insists only physical atoms experience suffering",
      "Vachaspati held only *Purusha* reflects into *Buddhi* (making it hard to explain how *Purusha* actually *experiences* objects), so Vijnanabhikshu added a second reflection of *Buddhi*’s object-forms back into *Purusha*; Vedantins counter that *Purusha*—being formless and immutable—cannot literally receive reflections without changing, collapsing either into real interaction (contradicting Purusha’s immutability) or non-dualism",
      "Because Vijnanabhikshu denied that *Prakriti* exists outside human dreams",
      "Because Vachaspati Misra argued mirrors were unknown in ancient India",
    ],
    correctIndex: 1,
    correctExplanation:
      "The Samkhya interaction problem mirrors Descartes’s pineal-gland crisis! If *Purusha* never changes (*aparinami*) and *Buddhi* is insentient matter, how does *Purusha* become the \"enjoyer\" (*bhokta*) of pleasure/pain? Vachaspati’s one-way reflection left *Purusha* untouched—so how does he *feel* suffering? Vijnanabhikshu’s two-way reflection makes *Purusha* mirror *Buddhi*’s mental shapes—prompting Advaita Vedantins to ask how an unchangeable spirit can reflect anything without either real modification or collapsing *Buddhi* into mere appearance of one non-dual awareness.",
    teachingTakeaway:
      "Samkhya’s Reflection Regress: One-way reflection leaves *Purusha* unaware of objects; mutual reflection risks contaminating *Purusha*’s immutability.",
    distractorAnalysis: {
      0: {
        trapName: "Materialist Inversion",
        whyTempting: "None.",
        refutation: "In Samkhya, atoms/matter are wholly insentient (*jada*); suffering is only experienced through *Purusha*’s misidentification.",
      },
      2: {
        trapName: "Subjective Idealism Mix-up",
        whyTempting: "Yogacara/Advaita often treat world-objects as dreamlike.",
        refutation: "Samkhya is staunchly *realist* about *Prakriti* (material nature is real, eternal, and independent of mind).",
      },
      3: {
        trapName: "Historical Absurdity",
        whyTempting: "None.",
        refutation: "Polished metal mirrors (*darpana*) are ubiquitous in Sanskrit philosophy.",
      },
    },
  },
  {
    id: "cons-q148",
    number: 148,
    tier: "Expert",
    subfield: SF.indianTraditions,
    topic: "Kumarila’s *Jnatata* Inferentialism vs. Prabhakara’s *Triputi*",
    sourceAnchor: "Kumarila Bhatta, Slokavarttika; Salikanatha, Prakaranapanchika (Prabhakara Mimamsa)",
    stem: "Compare the two rival Mimamsa accounts of how we know our own conscious cognitions: Kumarila Bhatta’s *Jnatata* theory vs. Prabhakara’s *Triputi-Pratyaksha*.",
    options: [
      "Both Kumarila and Prabhakara hold that human beings have zero conscious awareness of external pots",
      "Kumarila defends pure *svasamvedana* while Prabhakara defends Nyaya’s second-order *anuvyavasaya*",
      "Prabhakara argues only spoken Vedic hymns count as mental cognitions",
      "Kumarila holds that cognition itself is an imperceptible act *inferred* after the fact from a relational property (\"cognizedness\", *jnatata*) produced in the external object; Prabhakara holds that every single conscious event simultaneously manifests three factors (*triputi*) at once: the knower (\"I\"), the known object (\"pot\"), and the self-luminous cognition itself—anticipating inferential self-attribution vs. Same-Order Self-Representationalism",
    ],
    correctIndex: 3,
    correctExplanation:
      "A stunning parallel to analytic debates! For Kumarila (Bhatta Mimamsa), you never directly introspect a cognition while having it; seeing a pot creates \"knownness\" (*jnatata*) in the pot, from which you *infer* a mental act occurred (paralleling inferential self-knowledge / extreme third-person/Carruthers-style accounts). For Prabhakara, every awareness illuminates *triputi*—subject + object + awareness—at one stroke without a second cognition (paralleling Kriegel/Zahavi’s Same-Order intrinsic self-awareness).",
    teachingTakeaway:
      "Kumarila *jnatata* = cognition is *inferred* from object-knownness; Prabhakara *triputi* = every cognition *directly co-reveals* knower, object, and itself.",
    distractorAnalysis: {
      0: {
        trapName: "Direct Realism Denial",
        whyTempting: "None.",
        refutation: "Both Mimamsa schools are staunch *epistemological realists* about external pots.",
      },
      1: {
        trapName: "Reversed Positions Trap",
        whyTempting: "Both are Mimamsakas.",
        refutation: "Prabhakara champions simultaneous *svaprakasha* (*triputi*); Kumarila denies direct self-awareness and relies on *anumana* (inference via *jnatata*).",
      },
      2: {
        trapName: "Vedic Ritual Caricature",
        whyTempting: "Mimamsa is rooted in Vedic hermeneutics.",
        refutation: "Mimamsa developed one of India’s most sophisticated general epistemologies (*pramanavada*) for everyday perception.",
      },
    },
  },
  {
    id: "cons-q149",
    number: 149,
    tier: "Expert",
    subfield: SF.hardProblemModal,
    topic: "Dennett’s \"Zombic Hunch\" vs. Modal Rationalism",
    sourceAnchor: "Daniel Dennett, \"The Unimagined Preposterousness of Zombies\" (1995) vs. David Chalmers (1996/2010)",
    stem: "Why does Daniel Dennett dismiss the \"zombic hunch\" (feeling that zombies are coherent) as an imaginative failure rather than a valid modal argument, and how does Chalmers reply?",
    options: [
      "Dennett argues that nobody actually *successfully imagines* a complete neuro-behavioral twin carrying on 20-year philosophical debates about Bach and heartbreak with zero inner life—they just *stipulate* it superficially; Chalmers replies that conceivability requires *structural/functional coherence* (`ideal positive conceivability`), not picturing every synapse visually, and no contradiction emerges in functional-physical specification without qualia",
      "Dennett insists zombies must wear torn Halloween clothes",
      "Chalmers concedes that zombies cannot speak any human language",
      "Dennett agrees zombies are metaphysically possible in other galaxies",
    ],
    correctIndex: 0,
    correctExplanation:
      "Dennett’s sharp critique (\"The Unimagined Preposterousness of Zombies\"): people think they imagine a zombie easily only because they gloss over the stupendous functional complexity of self-monitoring, emotional valence, and reactive speech—if you truly imagined *all* of that in place, Dennett claims, you’d see you’ve already imagined consciousness! Chalmers counters that Dennett conflates *pictorial mental visualization* with *ideal rational conceivability*: there is zero logical/conceptual contradiction in specifying functional mechanisms completely in objective physical terms without mentioning subjective feel.",
    teachingTakeaway:
      "Dennett: \"Zombies are an *under-imagined* bluff\"; Chalmers: \"Conceivability tracks *conceptual/logical coherence*, not imaginative theater—physics specifies structure without mentioning feel.\"",
    distractorAnalysis: {
      1: {
        trapName: "Pop-Culture Zombie Confusion",
        whyTempting: "Hollywood zombies.",
        refutation: "Philosophical zombies are physically and behaviorally indistinguishable from healthy humans.",
      },
      2: {
        trapName: "Functional Deficit Error",
        whyTempting: "None.",
        refutation: "By definition, a philosophical zombie utters identical sentences about pain, redness, and Bach.",
      },
      3: {
        trapName: "Metaphysical Flip",
        whyTempting: "None.",
        refutation: "Dennett holds zombies are utterly *incoherent and impossible* (Type-A).",
      },
    },
  },
  {
    id: "cons-q150",
    number: 150,
    tier: "Expert",
    subfield: SF.neuroScientific,
    topic: "Clinical Disorders of Consciousness: High PCI Without P3b",
    sourceAnchor: "Casali et al. (2013); Edlow, Claassen, Schiff & Owen (2021)",
    stem: "In modern neurology of Disorders of Consciousness (DoC), why do patients exhibiting \"Cognitive Motor Dissociation\" (e.g., high TMS–EEG PCI > 0.31 or positive fMRI mental imagery despite zero bedside behavior) pose an acute challenge to strict Global Neuronal Workspace (GNW) criteria?",
    options: [
      "Because GNW predicts that locked-in patients are unconscious simply because they cannot walk",
      "Because fMRI scans directly measure non-physical Cartesian ectoplasm",
      "Because many clinically unresponsive patients—or conscious subjects in disconnected dreaming/ketamine states—display high thalamocortical integration (PCI > 0.31) and preserved posterior phenomenology *even when prefrontal executive broadcast or overt behavioral P3b report signatures are degraded or absent*",
      "Because PCI proves that brain-dead donors possess high-level mathematical consciousness",
    ],
    correctIndex: 2,
    correctExplanation:
      "Casali, Massimini, and later ketamine/REM studies showed high PCI (>0.31) during vivid ketamine dreams and REM sleep—states where subjects have intense sensory phenomenology *without* waking prefrontal executive reality-testing or motor access. Similarly, DoC patients with covert awareness challenge over-reliance on behavioral report or late frontal P3b markers alone, favoring multi-modal indices (PCI + active imagery) to avoid devastating false-negative misdiagnoses.",
    teachingTakeaway:
      "High PCI in disconnected dreaming and covert DoC cautions against treating prefrontal report-readiness as the *sole* criterion of conscious experience.",
    distractorAnalysis: {
      0: {
        trapName: "Motor Output Strawman",
        whyTempting: "Conflates behavioral paralysis with GNW.",
        refutation: "GNW identifies consciousness with *internal cortical fronto-parietal broadcast*, NOT peripheral muscle movement—so GNW explicitly recognizes Locked-In consciousness.",
      },
      1: {
        trapName: "Dualist Technology Trap",
        whyTempting: "None.",
        refutation: "fMRI measures blood-oxygen-level-dependent (BOLD) neurovascular coupling.",
      },
      3: {
        trapName: "False Positive Myth",
        whyTempting: "Critics worry about over-attributing consciousness.",
        refutation: "Brain death and deep propofol anesthesia yield radically *low* PCI (<0.20–0.31).",
      },
    },
  },
];
