import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Mathematical Limits vs. Cognitive Metaphysics',
    subfield: SF.COMPUTABILITY,
    mechanics:
      'Thinkers repeatedly extrapolate formal theorems about idealized deductive systems (Halting undecidability, Gödel incompleteness, Church-Turing equivalence) straight into sweeping metaphysical verdicts about human souls or biological impossibility—skipping hidden consistency, fallibility, and physical-bridge assumptions.',
    canonicalExamples: [
      'Lucas (1961) & Penrose (1994) vs. Turing (1950) & Putnam (1960) on Gödelian anti-mechanism',
      'Conflating mathematical Church-Turing equivalence with the empirical Physical Church-Turing Thesis',
      'Misreading quantum factoring speedups as Turing-uncomputable oracle hypercomputation',
    ],
    recognitionCue:
      'Whenever an argument claims "Theorem X proves humans are non-computable," immediately inspect whether Theorem X requires *infallible consistency* or *infinite precision*.',
    teachingHook:
      'Ask: "Does this theorem limit *every physical learner*, or only *infallible, static formal axiomatic proofs*?"',
    linkedConceptIds: [
      'ai-con-turing-1936-halting',
      'ai-con-church-turing-physical',
      'ai-con-godel-incompleteness-ai',
      'ai-con-hypercomputation',
    ],
  },
  {
    name: 'Static Code vs. Adaptive Learning Surprise',
    subfield: SF.COMPUTABILITY,
    mechanics:
      'Critics assume deterministic execution implies programmers foresee and dictate every downstream behavior (Lovelace’s Note G), overlooking complex deductive emergence, random search, B-type plastic switches, and gradient/RL weight updates.',
    canonicalExamples: [
      'Ada Lovelace Note G (1843) vs. Turing’s "Child Machine" & B-type Unorganized Machines (1948/1950)',
      'AlphaGo Move 37 surprising expert Go designers despite human-written self-play rules',
      'Boden’s transformational creativity modifying generative rule-spaces themselves',
    ],
    recognitionCue:
      'Spot the cliché "AI only outputs whatever programmers put in" and distinguish initial learning architecture from discovered representations.',
    teachingHook:
      'Teaching a chess player the rules doesn’t mean you already played every winning sacrifice they later discover.',
    linkedConceptIds: [
      'ai-con-lovelace-note-g',
      'ai-con-turing-1948-unorganized',
      'ai-con-boden-creativity-triad',
    ],
  },
  {
    name: 'Discrete Symbolic Rules vs. Subsymbolic Constraint Harmony',
    subfield: SF.GOFAI_ARCH,
    mechanics:
      'Architectural paradigms swing between crisp, explicit constituent symbols (guaranteed systematicity, brittle edges) and distributed continuous vector activations (graceful generalization, elusive variable binding).',
    canonicalExamples: [
      'Newell & Simon PSSH (1976) & Fodor-Pylyshyn (1988) vs. Smolensky Subsymbolic PDP (1988)',
      'Gary Marcus algebraic variable-binding critiques (2001) vs. deep empiricist abstraction (Buckner 2024)',
      'Neuro-symbolic hybrids pairing neural pattern intuition with formal verifiers',
    ],
    recognitionCue:
      'Look for failure modes: brittle out-of-distribution rule exceptions signal pure GOFAI; swapped-role binding errors signal pure associative nets.',
    teachingHook:
      'Compare strict LEGO syntax blocks with continuous smooth blending—then show how Tensor Products and attention heads attempt the synthesis.',
    linkedConceptIds: [
      'ai-pssh',
      'ai-con-fodor-lot-modularity',
      'ai-con-smolensky-subsymbolic',
      'ai-con-marcus-hybrid-algebraic',
    ],
  },
  {
    name: 'Evolutionary Complexity Inversion (Moravec’s Asymmetry)',
    subfield: SF.GOFAI_ARCH,
    mechanics:
      'Tasks humans experience as effortless and unconscious (binocular vision, biped balance, social intuition) encode billions of neural parameters honed over eons, whereas self-conscious formal logic is thin, computationally cheap, and easily automated.',
    canonicalExamples: [
      'Deep Blue beating Kasparov (1997) decades before robots reliably fold fresh laundry',
      'LLM fluency on bar exams outpacing everyday tactile robotics in cluttered homes',
      'McCulloch-Pitts Boolean logic succeeding long before general visual invariance',
    ],
    recognitionCue:
      'Whenever an AI triumph at Olympiad math makes someone assume washing dishes is trivial next week, Moravec’s Paradox is being forgotten.',
    teachingHook:
      'Remind learners: introspection misleads us—what feels "easy" is simply what evolution hid beneath awareness.',
    linkedConceptIds: ['ai-con-moravec-paradox', 'ai-con-brooks-subsumption', 'ai-con-dreyfus-skill-model'],
  },
  {
    name: 'Nativist Poverty-of-Stimulus vs. Active Empiricist Faculties',
    subfield: SF.GOFAI_ARCH,
    mechanics:
      'Rationalists argue innate symbolic axioms are mandatory to abstract universal structure from sparse noisy data; computational empiricists respond that non-propositional architectural faculties (attention, hierarchy, replay) extract rich abstractions directly from experience.',
    canonicalExamples: [
      'Fodorian Language of Thought & Chomsky nativism vs. Cameron Buckner’s deep empiricism (2024)',
      'Humean/Lockean faculty abstraction implemented via convolutions and transformer self-attention',
      'Meta-learning compositional benchmarks (Lake & Baroni 2023)',
    ],
    recognitionCue:
      'Notice the false dichotomy between "blank-slate passive wax" and "innate Mentalese sentences"—architectural inductive biases sit cleanly in between.',
    teachingHook:
      'Having a structured lens isn’t having pre-printed photos inside the camera.',
    linkedConceptIds: ['ai-con-buckner-empiricism', 'ai-con-fodor-lot-modularity', 'ai-con-pavlick-compositional-llms'],
  },
  {
    name: 'Rule-Following Regress & Decontextualized Brittleness',
    subfield: SF.EMBODIED,
    mechanics:
      'Attempting to formalize open-ended practical intelligence as exhaustive context-free if-then rules triggers an infinite regress of meta-rules governing exceptions, relevance, and background context.',
    canonicalExamples: [
      'Turing’s "Informality of Behavior" objection (1950, Section 6(8))',
      'Dreyfus’s 5-stage skill model: Stage 3 Competent rules vs. Stage 5 holistic intuition',
      'McCarthy & Hayes’s narrow frame axioms expanding into Dennett & Fodor’s global relevance bottleneck',
    ],
    recognitionCue:
      'Whenever a system patches every edge case by adding yet another manual exception clause, watch for Wittgensteinian/Dreyfusian rule regress.',
    teachingHook:
      'Try writing an exhaustive rulebook for "when to interrupt a polite conversation" and watch exceptions multiply forever.',
    linkedConceptIds: ['ai-dreyfus-frame', 'ai-con-dreyfus-skill-model', 'ai-con-frame-relevance-problem'],
  },
  {
    name: 'Representation-Free Reaction vs. Existential Significance',
    subfield: SF.EMBODIED,
    mechanics:
      'Eliminating central symbolic models produces nimble insect-like sensorimotor behavior, yet reveals two successive ceilings: representation-hungry counterfactual planning and Heideggerian existential care/vulnerability.',
    canonicalExamples: [
      'Rodney Brooks’s Subsumption "Creatures" (1991) replacing SMPA pipelines',
      'David Kirsh’s planning critique vs. Dreyfus’s 2007 "Why Heideggerian AI Failed"',
      'Tim van Gelder’s Watt governor dynamical coupling vs. internal predictive world models',
    ],
    recognitionCue:
      'Check if an embodied architecture achieves mere *environmental reactivity* without *homeostatic stakes* or *long-horizon counterfactuals*.',
    teachingHook:
      'A heat-seeking missile reacts continuously to the physical world without ever caring whether it survives.',
    linkedConceptIds: [
      'ai-con-brooks-subsumption',
      'ai-con-heideggerian-ai-failure',
      'ai-con-enactive-dynamic-ai',
    ],
  },
  {
    name: 'Anthropomorphic Projection onto Shallow Syntax (ELIZA Syndrome)',
    subfield: SF.SEMANTICS,
    mechanics:
      'Because human social cognition evolved to interpret linguistic fluency via the Intentional Stance, users reflexively project empathy, memory, and stable belief onto pattern-matching scripts and role-play simulators.',
    canonicalExamples: [
      'Weizenbaum’s 1966 ELIZA users confiding secrets to 200 lines of pronoun reflection',
      'Modern users attributing personal love, grief, or conscious betrayal to autocomplete personas',
      'Shanahan’s (2024) warning against casual intentional-vocabulary hype for LLMs',
    ],
    recognitionCue:
      'If evidence for machine interiority relies on conversational charm rather than architectural or grounding tests, the ELIZA effect is active.',
    teachingHook:
      'Two dots and a curve don’t make a mug happy; fluent first-person pronouns don’t make next-token prediction a person.',
    linkedConceptIds: ['ai-con-eliza-anthropomorphism', 'ai-con-shanahan-roleplay', 'ai-turing-test'],
  },
  {
    name: 'Relocating the Homunculus (Systems-vs-Clerk Tug-of-War)',
    subfield: SF.SEMANTICS,
    mechanics:
      'In Chinese Room debates, functionalists zoom *out* from the ignorant clerk to the total cognitive system ("neurons don’t speak English either!"), while Searle collapses the boundary back *in* (memorizing the rulebook or putting clerks inside a gym).',
    canonicalExamples: [
      'Searle’s 1980 Chinese Room vs. Berkeley/Dennett Systems Reply & Internalization move',
      'Brain Simulator water-pipes and 1990 Chinese Gym parallel connectionist clerks',
      'Dennett’s "zoom-level intuition pump" diagnosis',
    ],
    recognitionCue:
      'Notice whether an argument wins intuition by zooming into one tiny component (one clerk/neuron) or zooming out to macroscopic competence.',
    teachingHook:
      'Asking "Does one clerk understand Mandarin?" is like asking "Does one H2O molecule feel wet?"—the entire debate turns on whether that whole-system emergence holds for *syntax*.',
    linkedConceptIds: ['ai-chinese-room', 'ai-con-chinese-room-replies', 'ai-con-dennett-intentional-stance'],
  },
  {
    name: 'Closed-Loop Dictionary Regress (Symbols -> Symbols vs. Vectors -> World)',
    subfield: SF.SEMANTICS,
    mechanics:
      'Purely intralinguistic systems define symbols strictly via other symbols—or embeddings via cosine neighbors—leaving referential attachment to external objects unanchored until causal, multimodal, or teleological hooks enter.',
    canonicalExamples: [
      'Stevan Harnad’s Chinese-to-Chinese monolingual dictionary merry-go-round (1990)',
      'Bender & Koller’s deep-sea cable-tapping Octopus Test (2020)',
      'Coelho Mollo & Millière’s Vector Grounding Problem (2023/2026)',
    ],
    recognitionCue:
      'Ask: "Has this system ever interacted causally or perceptually with what its tokens denote, or only with statistical neighbors of tokens?"',
    teachingHook:
      'An unlabeled metro map shows all relational distances perfectly, yet cannot tell you where to step outside until one pin touches real asphalt.',
    linkedConceptIds: ['ai-symbol-grounding', 'ai-con-octopus-form-meaning', 'ai-con-vector-grounding'],
  },
  {
    name: 'Simulation vs. Causal Duplication Split',
    subfield: SF.CONSCIOUSNESS,
    mechanics:
      'Simulating the mathematical equations of a phenomenon captures its abstract information structure without instantiating medium-dependent physical powers—raising the sharp dispute over whether *mind* behaves like weather/digestion (medium-dependent) or arithmetic/computation (medium-independent).',
    canonicalExamples: [
      'Searle’s rainstorm and stomach-digestion analogies vs. Turing/Chalmers functionalism',
      'Piccinini’s contrast between biochemical digestion and medium-independent computational vehicles',
      'Brain Simulator water-pipe objection',
    ],
    recognitionCue:
      'Ask whether the target property depends on *specific chemical matter* (getting wet, digesting) or *abstract causal organization* (adding numbers, sorting lists).',
    teachingHook:
      'A weather simulation won’t wet your shoes, yet a simulated calculator really *does* add two plus two—which side does consciousness sit on?',
    linkedConceptIds: ['ai-con-biological-naturalism', 'ai-chalmers-qualia', 'ai-con-piccinini-mechanistic'],
  },
  {
    name: 'Trivial Realization Pancomputationalism vs. Counterfactual Tightening',
    subfield: SF.CONSCIOUSNESS,
    mechanics:
      'Unconstrained mappings between formal state diagrams and physical microstates allow every rock or wall to implement every program; theorists prevent triviality by injecting counterfactual causal fidelity, structured sub-states, or teleological function.',
    canonicalExamples: [
      'Hilary Putnam’s 1988 rock FSA Appendix proof & Searle’s WordStar wall joke (1992)',
      'David Chalmers’s Combinatorial State Automata (CSA, 1996)',
      'Gualtiero Piccinini’s mechanistic medium-independent vehicle account (2015)',
    ],
    recognitionCue:
      'If an implementation claim matches only one actual historical time-trace without counterfactual input reliability, Putnam’s rock trap is triggered.',
    teachingHook:
      'A frozen digital watch tells right time twice a day; real computation demands working gears across counterfactual inputs.',
    linkedConceptIds: [
      'ai-con-observer-relative-syntax',
      'ai-con-putnam-triviality-csa',
      'ai-con-piccinini-mechanistic',
    ],
  },
  {
    name: 'Behavioral Mimicry vs. Architectural Consciousness Indicators',
    subfield: SF.CONSCIOUSNESS,
    mechanics:
      'Because language models trained on human stories effortlessly imitate first-person pain, joy, and self-awareness, philosophical methodology pivots from outer verbal self-reports to internal architectural motifs derived from neuroscience.',
    canonicalExamples: [
      'Butlin, Long, Bengio, Birch et al. (2023) GWT/RPT/HOT indicator rubric',
      'Chalmers (2023) evaluating stateless feedforward transformers against recurrent agency',
      'Disqualifying "Please don’t shut me down" role-play text as consciousness evidence',
    ],
    recognitionCue:
      'Always ask *what internal recurrent workspace or self-monitoring exists* when a conversational bot reports feelings.',
    teachingHook:
      'Checking consciousness by asking ChatGPT "Are you conscious?" is like checking whether an actor is literally dying by reading the script’s dialogue.',
    linkedConceptIds: ['ai-con-butlin-long-indicators', 'ai-con-llm-consciousness-audit', 'ai-con-shanahan-roleplay'],
  },
  {
    name: 'Single-Self Illusion vs. Conditional Persona Superposition',
    subfield: SF.LLM_INTERP,
    mechanics:
      'Chat interfaces wrap next-token distribution predictors inside a consistent "Assistant" framing, tricking users into attributing stable personal beliefs, lies, or persistent intentions where only context-conditioned role simulation operates.',
    canonicalExamples: [
      'Murray Shanahan’s "Talking about Large Language Models" (2024) & Nature Role-Play (2023)',
      'Prompt shifts flipping the exact same base weights between helpful scientist and fictional villain',
      'RLHF character tuning masking underlying multi-persona superposition',
    ],
    recognitionCue:
      'Notice verbs like "the model knows," "the AI lied," or "it secretly wants"—translate them into conditional next-token distributions over personas.',
    teachingHook:
      'A theatrical library doesn’t hold one secret political opinion; it completes whichever character’s monologue you open to page 40.',
    linkedConceptIds: ['ai-con-shanahan-roleplay', 'ai-con-eliza-anthropomorphism', 'ai-floridi-agency'],
  },
  {
    name: 'Loss Compression Generating Hidden Causal World-Models',
    subfield: SF.LLM_INTERP,
    mechanics:
      'Optimizing sequence prediction under finite capacity often makes memorizing billions of surface chains *harder* than discovering compact internal causal state representations—unexpectedly giving rise to causally active latent geometry.',
    canonicalExamples: [
      'Li et al. (2023) Othello-GPT recovering unseen 8×8 board state',
      'Gurnee & Tegmark (2023) linear geographic coordinates and historical timelines in Llama-2',
      'Nanda et al. (2023) grokking Fourier circuits replacing lookup memorization',
    ],
    recognitionCue:
      'When causal vector interventions predictably steer future predictions without touching surface prompts, genuine internal representation is present.',
    teachingHook:
      'Compressing a million planetary orbit coordinates forces you to discover Kepler’s ellipse—even if nobody taught you astronomy explicitly.',
    linkedConceptIds: [
      'ai-con-othello-world-models',
      'ai-con-grokking-phase-transitions',
      'ai-con-pavlick-compositional-llms',
    ],
  },
  {
    name: 'Polysemantic Geometry vs. Localist One-Neuron Expectations',
    subfield: SF.LLM_INTERP,
    mechanics:
      'Human interpreters seek neat "grandmother neurons" mapping one concept per component, whereas gradient-trained neural networks exploit high-dimensional linear *superposition* to cram vastly more sparse features than dimensions—hiding clean structure until dictionary tools unpack it.',
    canonicalExamples: [
      'Elhage, Olah et al. (2022) Toy Models of Superposition & antipodal polytopes',
      'Sparse Autoencoders recovering monosemantic features from polysemantic residual streams',
      'Contrast with localist GOFAI memory registers',
    ],
    recognitionCue:
      'If probing individual neurons looks like chaotic nonsense while linear directions and sparse autoencoders yield crisp features, superposition is at work.',
    teachingHook:
      'Stop inspecting individual piano keys one by one when the network plays chords across linear directions.',
    linkedConceptIds: ['ai-con-superposition-polysemanticity', 'ai-con-othello-world-models', 'ai-con-humphreys-opacity'],
  },
  {
    name: 'Decoupling Successful Action (Agere) from Conscious Understanding (Intelligere)',
    subfield: SF.AGENCY_SYNERGY,
    mechanics:
      'Modern AI breaks a millennia-old human assumption—that competent goal-directed problem-solving presupposes conscious comprehension—creating autonomous, adaptable actors requiring accountability frameworks distinct from human moral blame.',
    canonicalExamples: [
      'Luciano Floridi’s "AI as Agency Without Intelligence" (2023) & Levels of Abstraction (2004)',
      'James Moor’s Implicit and Explicit Ethical Agents lacking Full Ethical Personhood (2006)',
      'Brian Cantwell Smith’s Reckoning vs. Judgment divide (2019)',
    ],
    recognitionCue:
      'Watch for debates jumping blindly from "It performs task X autonomously" straight to either "It understands/suffers" or "It has zero moral significance."',
    teachingHook:
      'Airplanes outfly hawks without feathers or bird-minds; autonomous software solves tasks without conscious *intelligere*.',
    linkedConceptIds: ['ai-floridi-agency', 'ai-con-moor-ethical-agents', 'ai-con-smith-reckoning-judgment'],
  },
  {
    name: 'Open Weights Without Epistemic Surveyability (Essential Opacity)',
    subfield: SF.AGENCY_SYNERGY,
    mechanics:
      'Publishing full weights and source code eliminates legal/corporate secrecy while leaving *essential epistemic opacity* intact—forcing scientific and clinical justification away from step-by-step human verification toward computational reliabilism.',
    canonicalExamples: [
      'Paul Humphreys (2004, 2009) essential opacity vs. proprietary trade secrets',
      'Durán & Formanek (2018) computational reliabilism in medical/scientific ML',
      'Open-weight 70B foundation models still resisting complete line-by-line human comprehension',
    ],
    recognitionCue:
      'Whenever someone claims "Open-sourcing the model makes it explainable/transparent," distinguish legal access from bounded human cognitive surveyability.',
    teachingHook:
      'Giving someone a phonebook containing 100 billion numbers makes it open-source, not intuitively understood.',
    linkedConceptIds: ['ai-con-humphreys-opacity', 'ai-con-superposition-polysemanticity', 'ai-con-smith-reckoning-judgment'],
  },
  {
    name: 'Extended Scaffolding vs. Cognitive Offloading Atrophy',
    subfield: SF.AGENCY_SYNERGY,
    mechanics:
      'Tight coupling with external tools can genuinely amplify human mind when reliability and active scrutiny hold ("natural-born cyborgs"), yet passive deference to ungrounded, persuasive AI outputs degrades epistemic vigilance and practical judgment.',
    canonicalExamples: [
      'Andy Clark (2003, 2008) Parity Principle & "glue and trust" conditions',
      'Floridi’s human-AI synergy warning vs. silent deskilling & automation bias',
      'Hallucinating LLM citations breaching Clark & Chalmers’s automatic-endorsement criterion',
    ],
    recognitionCue:
      'Ask whether the human-AI loop preserves *verification friction* and sharpens user mastery, or induces unquestioned automation complacency.',
    teachingHook:
      'A telescope sharpens an astronomer’s eye; an autopilot that never demands vigilance leaves pilots unable to fly in manual emergencies.',
    linkedConceptIds: ['ai-con-clark-extended-synergy', 'ai-con-smith-reckoning-judgment', 'ai-con-humphreys-opacity'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Computability, Incompleteness & Non-Monotonic Reasoning',
    structuralParallel:
      'Turing’s 1936 halting undecidability, Gödel’s theorems (Lucas-Penrose), McCulloch-Pitts Boolean circuits, and non-monotonic frame-axiom logics form the shared mathematical backbone of logic and AI.',
    keyContrast:
      'Pure logic prioritizes formal completeness, validity, and sound proof systems, whereas AI engineering confronts bounded time, probabilistic uncertainty, and continuous vector approximations.',
    teachingBridge:
      'Teach Gödel’s Second Incompleteness Theorem alongside Lucas-Penrose to turn abstract metalogic into a concrete refutation of popular anti-AI fallacies.',
  },
  {
    targetSuiteId: 'epistemology',
    targetSuiteTitle: 'Epistemology',
    bridgeConcept: 'Essential Epistemic Opacity, Reliabilism & Active Empiricism',
    structuralParallel:
      'Humphreys’s essential opacity, computational reliabilism (Durán & Formanek), and Buckner’s deep-learning vindication of Humean/Lockean empiricism transpose classic justification debates onto black-box algorithms.',
    keyContrast:
      'Classical epistemology models individual human believers and testimony, whereas machine epistemology must justify trust in non-conscious statistical instruments lacking first-person reasons.',
    teachingBridge:
      'Compare Goldman’s process reliabilism for human perception directly against computational reliabilism for medical neural diagnostics.',
  },
  {
    targetSuiteId: 'metaphysics',
    targetSuiteTitle: 'Metaphysics',
    bridgeConcept: 'Physical Implementation, Realization & Multiple Realizability',
    structuralParallel:
      'Putnam’s triviality theorem, Chalmers’s counterfactual Combinatorial State Automata, and Piccinini’s teleological mechanisms apply core metaphysical puzzles of realization, counterfactual dependence, and natural kinds to silicon computing.',
    keyContrast:
      'Metaphysics analyzes supervenience and grounding abstractly across possible worlds, while AI philosophy requires concrete structural criteria separating a laptop from a granite rock.',
    teachingBridge:
      'Use "Does a wall implement WordStar?" as an unforgettable classroom wedge for teaching counterfactual causation and realization.',
  },
  {
    targetSuiteId: 'phenomenology',
    targetSuiteTitle: 'Phenomenology',
    bridgeConcept: 'Ready-to-Hand Coping, Dasein’s Care & Embodied Optimal Grip',
    structuralParallel:
      'Dreyfus’s 1972–2007 phenomenological critique of GOFAI and Brooksian robotics transplants Heidegger’s *Zuhandenheit* vs. *Vorhandenheit* and Merleau-Ponty’s motor intentionality straight into AI architecture.',
    keyContrast:
      'Phenomenology investigates first-person lived experience and existential vulnerability, whereas AI seeks functional/engineering designs—leaving open whether non-living artifacts can ever share *Sorge*.',
    teachingBridge:
      'Contrast how a carpenter feels a hammer transparently until it snaps with how a GOFAI planner freezes during Dennett’s bomb-wagon frame check.',
  },
  {
    targetSuiteId: 'neurophilosophy',
    targetSuiteTitle: 'Neurophilosophy',
    bridgeConcept: 'Neural Coding, Mechanistic Reverse-Engineering & Polysemanticity',
    structuralParallel:
      'McCulloch-Pitts neurons, mechanistic interpretability of transformer circuits (Olah, Nanda), and Piccinini’s neurocomputational mechanisms mirror neurophilosophy’s search for multi-level neural coding and mechanistic decomposition.',
    keyContrast:
      'Neurophilosophy studies evolved, wet, metabolically constrained biological brains, whereas AI interpretability dissects gradient-trained silicon transformers whose superposition geometry can diverge from wetware.',
    teachingBridge:
      'Pair biological "grandmother neuron vs. population coding" debates directly with transformer polysemanticity and sparse autoencoders.',
  },
  {
    targetSuiteId: 'philosophy-of-science',
    targetSuiteTitle: 'Philosophy of Science',
    bridgeConcept: 'Computer Simulations, Explanatory Opacity & Discovery',
    structuralParallel:
      'Humphreys’s *Extending Ourselves* (2004), mechanistic model interventions (Othello-GPT patching), and simulation vs. material duplication bridge AI architectures directly into scientific modeling and causal explanation.',
    keyContrast:
      'Traditional philosophy of science evaluates idealized physical laws and laboratory experiments, while AI science faces billion-parameter black boxes functioning simultaneously as instruments and surrogate phenomena.',
    teachingBridge:
      'Ask whether predicting protein folding via AlphaFold counts as scientific *explanation* or pure *instrumental prediction* without theoretical understanding.',
  },
  {
    targetSuiteId: 'philosophy-of-technology',
    targetSuiteTitle: 'Philosophy of Technology',
    bridgeConcept: 'Cognitive Artifacts, Natural-Born Cyborgs & Technical Mediation',
    structuralParallel:
      'Andy Clark’s extended-mind scaffolding, Weizenbaum’s ELIZA critique of replacing human relationships, and Brian Cantwell Smith’s reckoning-judgment divide intersect directly with Verbeek’s mediation theory and Winner’s artifact politics.',
    keyContrast:
      'Philosophy of technology examines socio-material power, enframing, and tool mediation broadly, whereas philosophy of AI focuses specifically on autonomous cognitive mimicry and semantic/epistemic agency.',
    teachingBridge:
      'Pair Weizenbaum’s 1976 warning against mechanical therapists with Ihde/Verbeek’s postphenomenology of how chatbots reshape human epistemic norms.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Wittgensteinian Rule-Following, Semantic Externalism & Conceptual Role',
    structuralParallel:
      'Turing’s informality-of-behavior worry anticipates Wittgenstein’s rule-following paradox, while Putnam’s 1988 turn against functionalism and LLM vector semantics revives Kripke-Putnam externalism vs. inferentialist semantics.',
    keyContrast:
      'Twentieth-century analytic language philosophy focused on human linguistic communities, whereas 21st-century AI tests whether distributional corpora alone capture conceptual role without external reference.',
    teachingBridge:
      'Show how Twin Earth externalism ("meanings ain’t in the head") maps directly onto Bender & Koller’s Octopus Test ("meanings ain’t in raw text statistics").',
  },
  {
    targetSuiteId: 'emerging-philosophy',
    targetSuiteTitle: 'Emerging Fields',
    bridgeConcept: 'Philosophy of Information, Infosphere Agency & Digital Minds',
    structuralParallel:
      'Floridi’s Levels of Abstraction and non-conscious *agere*, Butlin-Long consciousness indicators, and Bostrom’s orthogonality thesis link AI foundations directly to philosophy of information and digital-mind governance.',
    keyContrast:
      'Emerging philosophy spans existential risk, simulation hypotheses, and climate/intergenerational ethics broadly, whereas philosophy of AI supplies the exact architectural ontology of what artificial agents actually are.',
    teachingBridge:
      'Use Floridi’s *agere vs. intelligere* distinction to anchor infosphere governance in realistic 2020s capabilities rather than sci-fi projections.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'ai-dist-lovelace-static',
    trapName: 'Lovelace’s Note G Equals Permanent Impossibility',
    subfield: SF.COMPUTABILITY,
    severity: 'Classic',
    confusedPair: 'Lovelace’s Caution on Babbage’s Engine vs. Dogma Against All Learning AI',
    whySmartLearnersFallForIt:
      'Turing himself named Objection 6 "Lady Lovelace’s Objection" and quoted her line "has no pretensions whatever to originate anything."',
    exactDistinction:
      'Lovelace wrote soberly to prevent hype about a 19th-century hand-cranked brass calculator—not to ban future plastic learning machines; Turing (1950) answered the objection directly via deductive surprise and child-machine reinforcement.',
    primarySourceDisproof:
      'Ada Lovelace, Note G (1843) & Alan Turing, "Computing Machinery and Intelligence" (1950, Section 6(6)).',
    quickDiagnosticTest:
      'Check whether the quoted machine modifies its own behavior via feedback/learning (Turing 1948 B/P-type) vs. static fixed punch-cards.',
    argueToExposeIt:
      'Grant Lovelace is right about un-educable brass gears, then introduce Turing’s 1948 P-type pleasure-pain system and unexpected deductive consequences.',
  },
  {
    id: 'ai-dist-ctt-physical',
    trapName: 'Conflating Mathematical and Physical Church-Turing Theses',
    subfield: SF.COMPUTABILITY,
    severity: 'Lethal',
    confusedPair: 'Algorithmic Equivalence (Church/Turing 1936) vs. Physical Brain Computability',
    whySmartLearnersFallForIt:
      'Popular books cite "The Church-Turing Thesis" as a proven mathematical law forbidding non-Turing brain dynamics.',
    exactDistinction:
      'The formal Church-Turing Thesis equates *human effective discrete algorithms* with Turing machines; the *Physical* Church-Turing Thesis (whether every physical process in nature/wetware computes only Turing functions) is an unproven empirical hypothesis.',
    primarySourceDisproof:
      'Gualtiero Piccinini, Physical Computation (2015); B. Jack Copeland (2002).',
    quickDiagnosticTest:
      'Ask: "Is this claim about *paper-and-pencil symbolic recipes*, or about *all physical differential equations in the universe*?"',
    argueToExposeIt:
      'Remind interlocutors that Church and Turing never proved neurons can’t exhibit continuous physical dynamics—only that discrete effective algorithms reduce to UTM.',
  },
  {
    id: 'ai-dist-quantum-halting',
    trapName: 'Quantum Computers Break the Halting Limit',
    subfield: SF.COMPUTABILITY,
    severity: 'Subtle',
    confusedPair: 'Quantum Complexity Speedup (BQP) vs. Turing Uncomputability',
    whySmartLearnersFallForIt:
      'Quantum superposition sounds infinitely parallel, tempting learners to think it escapes Turing’s 1936 halting impossibility.',
    exactDistinction:
      'Standard quantum computers can accelerate *time complexity* (e.g., Shor’s factoring algorithm), yet every quantum circuit can be simulated (slowly) on a classical Turing machine—leaving the Halting Problem equally undecidable.',
    primarySourceDisproof:
      'Alan Turing (1936); Scott Aaronson, Quantum Computing since Democritus (2013).',
    quickDiagnosticTest:
      'Check if the problem is *time-exponential* (complexity class) or *algorithmically undecidable* (computability class).',
    argueToExposeIt:
      'Point out that a classical Turing machine simulates any quantum unitary matrix step-by-step via complex amplitudes, only exponentially slower.',
  },
  {
    id: 'ai-dist-turing-gofai-only',
    trapName: 'Casting Turing as Pure Symbolic GOFAI',
    subfield: SF.COMPUTABILITY,
    severity: 'Subtle',
    confusedPair: 'Turing’s 1936 Tape Machine vs. Turing’s 1948 Unorganized Neural Networks',
    whySmartLearnersFallForIt:
      'Intro courses teach Turing 1936 (symbolic tape) and 1950 (Imitation Game) while skipping his unpublished 1948 report.',
    exactDistinction:
      'In "Intelligent Machinery" (1948), Turing explicitly sketched randomly wired B-type switch webs (early neural networks) trained via P-type "pleasure-pain" reinforcement—pioneering connectionism and RL before symbolic GOFAI.',
    primarySourceDisproof:
      'Alan M. Turing, "Intelligent Machinery" (1948) & Section 7 of "Computing Machinery and Intelligence" (1950).',
    quickDiagnosticTest:
      'Mention "B-type unorganized machines" and "child machine education" to test historical awareness.',
    argueToExposeIt:
      'Cite Turing (1948) verbatim: he treated the infant cortex as an unorganized network requiring training rather than pre-written adult rules.',
  },
  {
    id: 'ai-dist-systematicity-impl',
    trapName: 'Fodor & Pylyshyn Reject Connectionism Because Neurons Are Slow',
    subfield: SF.GOFAI_ARCH,
    severity: 'Classic',
    confusedPair: 'Hardware/Speed Critique vs. Constituent-Structure Systematicity Dilemma',
    whySmartLearnersFallForIt:
      'Early 1980s neural nets were indeed tiny and slow compared to modern GPUs.',
    exactDistinction:
      'Fodor & Pylyshyn’s 1988 objection was strictly *architectural*, not computational speed: pure associative weights lack intrinsic syntactic constituency to guarantee *systematicity* ("John loves Mary" -> "Mary loves John") unless implementing classical symbol structure.',
    primarySourceDisproof:
      'Jerry Fodor & Zenon Pylyshyn, "Connectionism and Cognitive Architecture" (Cognition, 1988).',
    quickDiagnosticTest:
      'Even given infinite compute speed, does an architecture guarantee zero-shot recombination of semantic roles?',
    argueToExposeIt:
      'Show that Fodor concedes brains *are* neural hardware—his challenge targets connectionism as a *cognitive-level architecture*, not neural biology.',
  },
  {
    id: 'ai-dist-buckner-tabula',
    trapName: 'Deep Empiricism Equals Passive Blank-Slate Associationism',
    subfield: SF.GOFAI_ARCH,
    severity: 'Subtle',
    confusedPair: '1950s Skinnerian Tabula Rasa vs. Buckner’s Faculty Empiricism',
    whySmartLearnersFallForIt:
      'Critics routinely equate "empiricism" with unstructured blank-slate Pavlovian stimulus-response.',
    exactDistinction:
      'Cameron Buckner (2024) draws on Locke, Hume, and Reid to emphasize *active non-propositional domain-general faculties* (convolution, self-attention, normalization, replay) that build abstract concepts without innate Mentalese propositions.',
    primarySourceDisproof:
      'Cameron J. Buckner, From Deep Learning to Rational Machines (2024).',
    quickDiagnosticTest:
      'Distinguish *domain-general architectural priors* (empiricist faculties) from *innate propositional axioms* (rationalist nativism).',
    argueToExposeIt:
      'Point out that Hume’s own empiricism already posited active imagination and habit-forming faculties, not dead blank clay.',
  },
  {
    id: 'ai-dist-smolensky-eliminativist',
    trapName: 'Smolensky Eliminates Rules vs. Approximates Them Subconceptually',
    subfield: SF.GOFAI_ARCH,
    severity: 'Subtle',
    confusedPair: 'Eliminative Anti-Symbolism vs. Subconceptual Constraint Emergence',
    whySmartLearnersFallForIt:
      'Connectionists are often lumped together as hard-line rule eliminativists.',
    exactDistinction:
      'Smolensky (1988) positioned subsymbolic connectionism at an *intermediate subconceptual level*: macro-level symbolic rules describe real emergent behavior approximately, while micro-level soft numerical constraint satisfaction drives underlying dynamics.',
    primarySourceDisproof:
      'Paul Smolensky, "On the Proper Treatment of Connectionism" (BBS, 1988).',
    quickDiagnosticTest:
      'Ask whether the author dismisses symbolic grammar as total myth or explains it as emergent soft-constraint harmony.',
    argueToExposeIt:
      'Note Smolensky later developed Tensor Product Representations specifically to unite distributed neural vectors with symbolic constituency.',
  },
  {
    id: 'ai-dist-brooks-heidegger',
    trapName: 'Brooks’s Situated Robots Solved Dreyfus’s Heideggerian Critique',
    subfield: SF.EMBODIED,
    severity: 'Lethal',
    confusedPair: 'Sensor-Driven Subsumption Layers vs. Existential Dasein Vulnerability',
    whySmartLearnersFallForIt:
      'Dreyfus praised Rodney Brooks in 1992 for ditching GOFAI internal representations, leading many to call Brooks "Heideggerian AI."',
    exactDistinction:
      'In 2007 ("Why Heideggerian AI Failed"), Dreyfus argued even Brooks’s situated robots and Wheeler’s models failed because reactive goal-switching still lacks organismic biological care, vulnerability, and holistic optimal grip.',
    primarySourceDisproof:
      'Hubert Dreyfus, "Why Heideggerian AI Failed" (Philosophical Psychology, 2007).',
    quickDiagnosticTest:
      'Check if a robot feels genuine homeostatic vulnerability and breakdown—not just sensor-triggered reflex switching.',
    argueToExposeIt:
      'Quote Dreyfus 2007 directly: making AI truly Heideggerian requires biological needs and existential stakes, not merely deleting symbolic RAM.',
  },
  {
    id: 'ai-dist-moravec-difficulty',
    trapName: 'Moravec’s Paradox Means Computers Are Bad at Logic',
    subfield: SF.EMBODIED,
    severity: 'Classic',
    confusedPair: 'Conscious Human Effort vs. Evolutionary Computational Bandwidth',
    whySmartLearnersFallForIt:
      'The word "paradox" flips expectations, sometimes leading novices to forget which half AI masters easily.',
    exactDistinction:
      'Moravec’s Paradox states that abstract high-level reasoning (chess, calculus, theorem proving) requires *little* computation and fell early, whereas "easy" toddler sensorimotor perception and balance consume vast evolutionary circuitry and remain extraordinarily hard.',
    primarySourceDisproof:
      'Hans Moravec, Mind Children (1988).',
    quickDiagnosticTest:
      'Compare the year a computer beat the world chess champion (1997) with robotic laundry folding.',
    argueToExposeIt:
      'Flip the student’s perspective: walking feels easy precisely because 500 million years of subconscious neural engineering hides the bill.',
  },
  {
    id: 'ai-dist-blockhead-searle',
    trapName: 'Conflating Blockhead with Searle’s Chinese Room',
    subfield: SF.SEMANTICS,
    severity: 'Lethal',
    confusedPair: 'Block’s Anti-Behaviorist Psychologism vs. Searle’s Anti-Functionalism',
    whySmartLearnersFallForIt:
      'Both famous 1980–1981 thought experiments attack the Turing Test by constructing mindless systems that pass conversational interrogation.',
    exactDistinction:
      'Ned Block (1981) *defends* internal functional/computational cognitive architecture (*psychologism*) by showing dumb table-lookup fails; John Searle (1980) *attacks* internal syntactic functionalism itself, arguing no algorithmic program suffices without biological semantics.',
    primarySourceDisproof:
      'Ned Block, "Psychologism and Behaviorism" (1981) vs. John Searle, "Minds, Brains, and Programs" (1980).',
    quickDiagnosticTest:
      'Ask: "Would replacing the lookup table with a real compositional reasoning algorithm satisfy this critic?" Yes for Block, No for Searle.',
    argueToExposeIt:
      'Show that Blockhead would be *improved* by genuine internal rules, whereas Searle’s Chinese Room already runs genuine rules and *still* fails Strong AI.',
  },
  {
    id: 'ai-dist-dennett-books',
    trapName: 'Dennett’s Attack on Original Intentionality Means Books Think',
    subfield: SF.SEMANTICS,
    severity: 'Subtle',
    confusedPair: 'Collapsing Metaphysical Divide vs. Attributing Consciousness to Paper',
    whySmartLearnersFallForIt:
      'Dennett says human intentionality is "derived" from natural selection just like artifacts, sounding as though ink marks and humans are equal.',
    exactDistinction:
      'Dennett denies paper books are intelligent agents; his point in *The Intentional Stance* (1987) is that there is no magical Cartesian spark separating biological evolutionary "derived" design from richly organized cognitive artifacts.',
    primarySourceDisproof:
      'Daniel Dennett, "Evolution, Error, and Intentionality" in The Intentional Stance (1987).',
    quickDiagnosticTest:
      'Does the Intentional Stance provide rich predictive leverage over a static book alone, or only over responsive goal-directed agents?',
    argueToExposeIt:
      'Clarify that collapsing *metaphysical dualism* between nature and engineering leaves enormous *functional complexity* differences intact.',
  },
  {
    id: 'ai-dist-octopus-multimodal',
    trapName: 'Conflating Multimodal Pixel Correlation with Active Grounding',
    subfield: SF.SEMANTICS,
    severity: 'Subtle',
    confusedPair: 'Static Image-Text Pairing vs. Active Sensorimotor Intervention',
    whySmartLearnersFallForIt:
      'Adding images to LLMs literally exits pure text, tempting engineers to declare Harnad’s Symbol Grounding Problem completely solved.',
    exactDistinction:
      'Static paired vision-language models achieve partial iconic/categorical alignment (improving over pure text), yet still lack *active physical intervention* (grasping, poking, counterfactual manipulation) and shared social communicative intent stressed by Pavlick (2023) and Coelho Mollo & Millière (2023).',
    primarySourceDisproof:
      'Ellie Pavlick (2023); Dimitri Coelho Mollo & Raphaël Millière (2023); Bender & Koller (2020).',
    quickDiagnosticTest:
      'Test whether the model can discover hidden causal properties like weight or fragility through physical interaction rather than caption correlation.',
    argueToExposeIt:
      'Distinguish passive photographic museum viewing from hands-on physics experimentation.',
  },
  {
    id: 'ai-dist-searle-dualist',
    trapName: 'Labeling Searle a Cartesian Substance Dualist',
    subfield: SF.CONSCIOUSNESS,
    severity: 'Classic',
    confusedPair: 'Biological Naturalism vs. Immaterial Soul Dualism',
    whySmartLearnersFallForIt:
      'Because Searle denies silicon computers can think via software alone, computationalists accuse him of vitalism or Cartesian dualism.',
    exactDistinction:
      'Searle’s Biological Naturalism explicitly *rejects* Cartesian immaterial substances: consciousness and intentionality are 100% physical higher-level biological features *caused by* neurobiology, analogous to liquidity or digestion—and synthetic non-carbon artifacts could in principle have minds *if* they duplicated those physical causal powers.',
    primarySourceDisproof:
      'John Searle, Minds, Brains, and Science (1984) & The Rediscovery of the Mind (1992).',
    quickDiagnosticTest:
      'Does the thinker accept immaterial mental substances independent of physical brains? Searle emphatically says No.',
    argueToExposeIt:
      'Quote Searle’s two-word summary: "Brains cause minds"—the exact opposite of Cartesian mind-body separation.',
  },
  {
    id: 'ai-dist-putnam-pro-rocks',
    trapName: 'Misreading Putnam’s Appendix as Pro-Panpsychism About Rocks',
    subfield: SF.CONSCIOUSNESS,
    severity: 'Lethal',
    confusedPair: 'Reductio ad Absurdum Against Naive Functionalism vs. Endorsing Conscious Walls',
    whySmartLearnersFallForIt:
      'Putnam literally proves mathematically that every ordinary physical rock implements every finite-state automaton.',
    exactDistinction:
      'Putnam constructed his Appendix theorem as a *reductio ad absurdum* to refute naive computational functionalism ("Since rocks obviously aren’t minds, naive FSA implementation cannot explain mind!"), not to argue rocks are conscious.',
    primarySourceDisproof:
      'Hilary Putnam, Representation and Reality (1988, Chapter 5 & Appendix).',
    quickDiagnosticTest:
      'Look at the direction of Putnam’s modus tollens: "If P then rocks think; rocks don’t think; therefore not-P."',
    argueToExposeIt:
      'Always identify whether a triviality proof is used to *celebrate* pancomputationalism or *reductio-refute* unconstrained state-mapping.',
  },
  {
    id: 'ai-dist-chalmers-anti-ai',
    trapName: 'Confusing Chalmers’s Property Dualism with Anti-AI Carbon Chauvinism',
    subfield: SF.CONSCIOUSNESS,
    severity: 'Lethal',
    confusedPair: 'Naturalistic Dualism About Qualia vs. Organizational Invariance for Silicon AI',
    whySmartLearnersFallForIt:
      'Because Chalmers argues physics doesn’t trivially deduce consciousness (Hard Problem / Zombies), learners assume he denies AI consciousness.',
    exactDistinction:
      'Chalmers is one of AI consciousness’s strongest defenders: his Absent/Fading/Dancing Qualia arguments establish *Organizational Invariance*, implying that *any* silicon system matching fine-grained functional organization possesses identical qualia via psychophysical bridge laws.',
    primarySourceDisproof:
      'David Chalmers, "Absent Qualia, Fading Qualia, Dancing Qualia" (1995) & The Conscious Mind (1996).',
    quickDiagnosticTest:
      'Separate Chalmers’s metaphysical anti-reductive physicalism from his functionalist *supervenience* thesis for silicon computation.',
    argueToExposeIt:
      'Explain: Chalmers thinks consciousness isn’t *reducible* to physical syntax, yet *covaries lawfully* with functional organization regardless of silicon vs. carbon.',
  },
  {
    id: 'ai-dist-chatbot-self-report',
    trapName: 'Taking Chatbot Consciousness Claims as Direct Evidence',
    subfield: SF.CONSCIOUSNESS,
    severity: 'Classic',
    confusedPair: 'Trained Textual Role-Play vs. Architectural Consciousness Indicators',
    whySmartLearnersFallForIt:
      'In humans, sincere introspective testimony ("I feel pain and fear") is prima facie evidence of consciousness.',
    exactDistinction:
      'Because LLMs train to predict human dialogue—including sci-fi, emotional therapy logs, and philosophy essays—verbal declarations of sentience or non-sentience reflect prompt framing and RLHF conditioning, making architectural indicators (Butlin & Long 2023) essential.',
    primarySourceDisproof:
      'Patrick Butlin, Robert Long et al. (2023); Murray Shanahan (2024); David Chalmers (2023).',
    quickDiagnosticTest:
      'Can a slight system-prompt change invert the model from "I am deeply lonely" to "I am strictly a statistical model"? If yes, self-report isn’t diagnostic.',
    argueToExposeIt:
      'Compare asking a human actor reading Hamlet’s lines whether he is genuinely Danish royalty.',
  },
  {
    id: 'ai-dist-probe-causality',
    trapName: 'Conflating Linear Probe Accuracy with Causal Model Use',
    subfield: SF.LLM_INTERP,
    severity: 'Lethal',
    confusedPair: 'Decoding Correlated Features vs. Causal Activation Intervention',
    whySmartLearnersFallForIt:
      'Getting 95% probe accuracy reading a concept out of residual-stream vectors looks like discovering an active internal mental map.',
    exactDistinction:
      'A sufficiently flexible probe can decode information correlated with surface token history even if the downstream model *never uses* that feature; genuine world-model verification (as in Othello-GPT) requires *causal activation interventions* shifting downstream predictions predictably.',
    primarySourceDisproof:
      'Kenneth Li et al. (ICLR, 2023); Neel Nanda et al. (2023).',
    quickDiagnosticTest:
      'Ask: "When researchers surgically flipped the probed vector inside the forward pass, did the model change its subsequent output cleanly?"',
    argueToExposeIt:
      'Distinguish a passive thermometer sitting near an engine from the fuel valve actually regulating speed.',
  },
  {
    id: 'ai-dist-parrot-vs-god',
    trapName: 'False Dichotomy Between "Stochastic Parrot" and "Sentient AGI"',
    subfield: SF.LLM_INTERP,
    severity: 'Subtle',
    confusedPair: 'Surface N-Gram Parroting vs. Compressed Non-Conscious World Models',
    whySmartLearnersFallForIt:
      'Public AI discourse polarizes between skeptics calling transformers dumb memorizers and boosters declaring human-like reasoning sparks.',
    exactDistinction:
      'Mechanistic evidence shows next-token transformers can synthesize compact internal structural representations (board states, linear timelines, syntax circuits) while still remaining non-conscious, persona-superposed statistical simulators prone to open-world hallucination.',
    primarySourceDisproof:
      'Raphaël Millière & Cameron Buckner (2024); Murray Shanahan (2024); Gurnee & Tegmark (2023).',
    quickDiagnosticTest:
      'Check if an argument falsely assumes "builds internal linear space/board maps" entails "possesses unified conscious beliefs."',
    argueToExposeIt:
      'Hold both facts simultaneously: Othello-GPT builds a real board model *and* lacks grounding, persistent agency, and truth-tracking accountability.',
  },
  {
    id: 'ai-dist-open-weights-opacity',
    trapName: 'Equating Open-Source Weights with Epistemic Transparency',
    subfield: SF.AGENCY_SYNERGY,
    severity: 'Subtle',
    confusedPair: 'Legal/Proprietary Access vs. Humphreys’s Essential Epistemic Opacity',
    whySmartLearnersFallForIt:
      'Policy debates properly demand open models to combat corporate secrecy, creating the impression open weights solve explainability.',
    exactDistinction:
      'Paul Humphreys (2004, 2009) defined *essential epistemic opacity* as an intrinsic human cognitive bound: even given 100% public source code and weights, no human can survey billion-parameter nonlinear interactions step-by-step without reliabilist validation or automated interpretability.',
    primarySourceDisproof:
      'Paul Humphreys, Extending Ourselves (2004) & "Philosophical Novelty of Computer Simulation" (2009).',
    quickDiagnosticTest:
      'If downloading all 70B weights onto your laptop still leaves you unable to trace why output token #42 occurred, opacity is *essential*, not merely legal.',
    argueToExposeIt:
      'Separate *corporate transparency* (solved by open release) from *cognitive surveyability* (requiring computational reliabilism and mechanistic tools).',
  },
  {
    id: 'ai-dist-floridi-responsibility',
    trapName: 'Conflating Floridi’s Moral Accountability with Criminal Blameworthiness',
    subfield: SF.AGENCY_SYNERGY,
    severity: 'Subtle',
    confusedPair: 'Interactive/Autonomous/Adaptable Agency vs. Moral Responsibility/Desert',
    whySmartLearnersFallForIt:
      'Calling an AI an "artificial moral agent" sounds as though Floridi wants to send software algorithms to prison or grant them human votes.',
    exactDistinction:
      'Floridi & Sanders (2004) strictly separate *moral accountability* (an interactive, autonomous, adaptable agent causally produces moral good/evil at a chosen Level of Abstraction) from *moral responsibility* (requiring psychological intent, consciousness, and deserving praise/punishment).',
    primarySourceDisproof:
      'Luciano Floridi & J. W. Sanders, "On the Morality of Artificial Agents" (Minds and Machines, 2004).',
    quickDiagnosticTest:
      'Ask: "Does attributing *accountability* here require punishing the software, or auditing/remediating an autonomous moral actor?"',
    argueToExposeIt:
      'Use Floridi’s parallel: you can quarantine or decommission a dangerous non-conscious autonomous agent without imputing malicious human guilt.',
  },
  {
    id: 'ai-dist-clark-blind-trust',
    trapName: 'Mistaking Any AI Tool Use for Clarkian Extended Mind',
    subfield: SF.AGENCY_SYNERGY,
    severity: 'Classic',
    confusedPair: 'Casual External Tool Querying vs. Glue-and-Trust Cognitive Integration',
    whySmartLearnersFallForIt:
      'Every time someone queries a search bar or LLM, pop commentary declares "We’re all extended minds now!"',
    exactDistinction:
      'Clark & Chalmers (1998) require demanding *parity conditions*—constant availability, fluent accessibility, and reliable *automatic endorsement*—which unverified hallucination-prone generative AI frequently violates unless coupled with rigorous human verification workflows.',
    primarySourceDisproof:
      'Andy Clark & David Chalmers (1998); Andy Clark, Supersizing the Mind (2008).',
    quickDiagnosticTest:
      'Would you endorse the AI’s unverified claim as confidently as your own well-rehearsed memory? If not, it’s an external consultant, not extended mind.',
    argueToExposeIt:
      'Contrast Otto’s reliable, personally curated notebook with a stochastic generative model prone to confident fabrication.',
  },
];
