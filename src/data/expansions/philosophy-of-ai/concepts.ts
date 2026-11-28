import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const SF = {
  COMPUTABILITY: 'Computability, Turing & Mathematical Foundations',
  GOFAI_ARCH: 'GOFAI, Symbolism, Connectionism & Architecture Debates',
  EMBODIED: 'Embodied AI, Situated Robotics & Phenomenological Critiques',
  SEMANTICS: 'Semantics, Intentionality & The Chinese Room',
  CONSCIOUSNESS: 'Implementation, Substrate Independence & Machine Consciousness',
  LLM_INTERP: 'Large Language Models, World Models & Mechanistic Interpretability',
  AGENCY_SYNERGY: 'Artificial Agency, Machine Epistemology & Human-AI Synergy',
} as const;

export const SUBFIELDS: SubfieldOverview[] = [
  {
    id: 'computability-turing',
    name: SF.COMPUTABILITY,
    summary:
      'Investigates what digital machines can and cannot compute in principle—spanning Lovelace’s Note G, Turing’s 1936 Entscheidungsproblem and 1948 learning networks, the Church-Turing thesis, and Gödelian anti-mechanism debates.',
    coreTension:
      'Does formal algorithmic computability exhaust human mathematical insight and cognition, or do analog dynamics, fallibility, and non-computational physics mark genuine boundaries?',
    whyOftenOverlooked:
      'Popular discussions jump straight to Turing’s 1950 Imitation Game and skip his 1936 halting theorems, 1948 B-type neural networks, and the logical gap between mathematical and physical Church-Turing claims.',
  },
  {
    id: 'gofai-connectionism',
    name: SF.GOFAI_ARCH,
    summary:
      'Contrasts classical symbolic AI (Physical Symbol System Hypothesis, Fodorian Mentalese) against parallel distributed processing, neuro-symbolic hybrids, and deep-learning empiricism.',
    coreTension:
      'Must genuine intelligence manipulate discrete, syntactically structured symbols with hard rules, or can soft subsymbolic constraint satisfaction and hierarchical neural abstraction achieve systematicity?',
    whyOftenOverlooked:
      'Modern deep learning’s empirical triumph often obscures why Fodor & Pylyshyn’s 1988 systematicity challenge and Smolensky’s subconceptual emergence still structure architectural debates.',
  },
  {
    id: 'embodied-phenomenology',
    name: SF.EMBODIED,
    summary:
      'Examines situated robotics, Dreyfus’s Heideggerian-Merleau-Pontyan critiques of representationalism, the Frame and relevance problems, and enactive/dynamical AI.',
    coreTension:
      'Can intelligent action emerge from sensorimotor coupling without internal world-models, or do even situated robots secretly require affective care, vulnerability, and holistic relevance?',
    whyOftenOverlooked:
      'Disembodied LLM benchmarks create the illusion that language solves intelligence, masking why Moravec’s Paradox and Dreyfus’s critique of decontextualized rules remain acute in physical reality.',
  },
  {
    id: 'semantics-intentionality',
    name: SF.SEMANTICS,
    summary:
      'Probes the gap between syntactic form and semantic understanding through Searle’s Chinese Room and replies, Blockhead anti-behaviorism, Dennett’s Intentional Stance, and modern LLM grounding debates.',
    coreTension:
      'When do internal representations or external behavioral dispositions suffice for genuine reference and understanding, versus merely mimicking communicative competence?',
    whyOftenOverlooked:
      'Learners routinely conflate Searle’s intrinsic-intentionality critique with Harnad’s functional symbol-grounding problem or Bender & Koller’s form-meaning distinction.',
  },
  {
    id: 'implementation-consciousness',
    name: SF.CONSCIOUSNESS,
    summary:
      'Analyzes what makes a physical system implement a computation (Putnam, Chalmers, Piccinini), whether silicon systems could possess qualia, and how neuroscientific theories yield machine-consciousness indicators.',
    coreTension:
      'Is consciousness tethered to biological causal powers, or does it supervene invariantly on fine-grained causal organization regardless of carbon or silicon substrate?',
    whyOftenOverlooked:
      'Discussions of "AI sentience" rarely examine the prior metaphysical question of computational implementation—how to stop every rock or wall from trivially running a mind.',
  },
  {
    id: 'llms-interpretability',
    name: SF.LLM_INTERP,
    summary:
      'Evaluates Large Language Models through role-play metaphysics, emergent world-model probes (Othello-GPT, space-time linear features), superposition, grokking, and compositional generalization.',
    coreTension:
      'Are next-token transformers mere surface statistical mimics, or does minimizing prediction loss compressively force the discovery of causally active internal world models and reusable circuits?',
    whyOftenOverlooked:
      'Sweeping slogans ("stochastic parrots" vs. "sparks of AGI") bypass hard mechanistic evidence about linear probes, polysemantic superposition, and sparse autoencoders.',
  },
  {
    id: 'agency-synergy',
    name: SF.AGENCY_SYNERGY,
    summary:
      'Clarifies artificial agency without intelligence (Floridi), machine ethics taxonomies (Moor), reckoning vs. judgment (Smith), computational epistemic opacity (Humphreys), and extended-mind synergy (Clark).',
    coreTension:
      'How should humans conceptualize, trust, and collaborate with autonomous non-conscious agents whose internal operations exceed human cognitive surveyability?',
    whyOftenOverlooked:
      'Ethics conversations often assume AI must first become conscious to pose philosophical challenges, ignoring non-conscious autonomous agency, epistemic opacity, and human deskilling.',
  },
];

export const addedPrimarySources: string[] = [
  'Ada Lovelace, "Notes on L. F. Menabrea’s Sketch of the Analytical Engine" (Note G, Scientific Memoirs, 1843)',
  'Alan M. Turing, "On Computable Numbers, with an Application to the Entscheidungsproblem" (Proceedings of the London Mathematical Society, 1936)',
  'Warren S. McCulloch & Walter Pitts, "A Logical Calculus of the Ideas Immanent in Nervous Activity" (Bulletin of Mathematical Biophysics, 1943)',
  'Alan M. Turing, "Intelligent Machinery" (National Physical Laboratory Report, 1948)',
  'Jerry A. Fodor, The Modularity of Mind (1983) & Jerry A. Fodor & Zenon W. Pylyshyn, "Connectionism and Cognitive Architecture" (Cognition, 1988)',
  'Paul Smolensky, "On the Proper Treatment of Connectionism" (Behavioral and Brain Sciences, 1988)',
  'Hilary Putnam, Representation and Reality (MIT Press, 1988)',
  'Rodney A. Brooks, "Intelligence Without Representation" (Artificial Intelligence, 1991)',
  'Andy Clark, Being There (MIT Press, 1997) & Supersizing the Mind (Oxford University Press, 2008)',
  'Paul Humphreys, Extending Ourselves: Computational Science, Empiricism, and Scientific Method (Oxford University Press, 2004)',
  'James H. Moor, "The Nature, Importance, and Difficulty of Machine Ethics" (IEEE Intelligent Systems, 2006)',
  'Gualtiero Piccinini, Physical Computation: A Mechanistic Account (Oxford University Press, 2015)',
  'Brian Cantwell Smith, The Promise of Artificial Intelligence: Reckoning and Judgment (MIT Press, 2019)',
  'David J. Chalmers, "Could a Large Language Model Be Conscious?" (Boston Review, 2023)',
  'Patrick Butlin, Robert Long, Eric Elmoznino, Yoshua Bengio, Jonathan Birch et al., "Consciousness in Artificial Intelligence: Insights from the Science of Consciousness" (2023)',
  'Cameron J. Buckner, From Deep Learning to Rational Machines: What the History of Philosophy Can Teach Us about the Future of Artificial Intelligence (Oxford University Press, 2024)',
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Halting Problem & Entscheidungsproblem',
    tradition: 'Computability Theory (Turing, Church)',
    meaning:
      'David Hilbert’s 1928 decision problem asked for a general algorithm to decide validity of any first-order formula; Turing (1936) proved no Turing machine can decide for arbitrary program-input pairs whether computation ever halts.',
    source: 'Alan M. Turing, "On Computable Numbers" (1936)',
    contrastTerm: 'Universal Turing Machine (UTM)',
    teachingCue:
      'Use diagonalization/self-reference: ask what a hypothetical halt-oracle does when fed its own negated verdict.',
  },
  {
    term: 'Unorganized Machine (A-Type / B-Type / P-Type)',
    tradition: 'Early Connectionism & Reinforcement Learning (Turing)',
    meaning:
      'Turing’s 1948 neural-network precursors: A-types are random NAND-gate webs, B-types add modifiable switch-links organized via external training, and P-types self-organize through "pleasure-pain" reward/punishment signals.',
    source: 'Alan M. Turing, "Intelligent Machinery" (1948)',
    contrastTerm: 'Hand-Coded Symbolic Program',
    teachingCue:
      'Remind students that Turing sketched neural networks and RL in 1948—two years before his famous 1950 paper.',
  },
  {
    term: 'Physical Church-Turing Thesis',
    tradition: 'Foundations of Computation (Copeland, Piccinini)',
    meaning:
      'The empirical hypothesis that every function computable by any physical system in our universe can be computed (or arbitrarily closely simulated) by a classical Turing machine.',
    source: 'Gualtiero Piccinini, Physical Computation (2015); B. Jack Copeland (2002)',
    contrastTerm: 'Mathematical Church-Turing Thesis',
    teachingCue:
      'Always separate the mathematical equivalence of effective algorithms from the empirical claim about all physical brains.',
  },
  {
    term: 'Hypercomputation',
    tradition: 'Non-Standard Computation Theory',
    meaning:
      'Hypothetical models of computation capable of solving Turing-uncomputable problems (such as the Halting Problem) via infinite-time supertasks, exact infinite-precision real numbers, or non-computable physical processes.',
    source: 'B. Jack Copeland (2002); Roger Penrose, Shadows of the Mind (1994)',
    contrastTerm: 'Classical Turing Computability',
    teachingCue:
      'Distinguish mere speedup (like standard quantum BQP algorithms) from genuine non-Turing uncomputable capability.',
  },
  {
    term: 'Combinatorial State Automaton (CSA)',
    tradition: 'Implementation Theory (Chalmers)',
    meaning:
      'A formal automaton whose overall state decomposes into structured sub-state vectors governed by counterfactual causal transition dependencies, preventing trivial mappings onto rocks or walls.',
    source: 'David J. Chalmers, "Does a Rock Implement Every Finite-State Automaton?" (1996)',
    contrastTerm: 'Simple Finite-State Automaton (FSA) Mapping',
    teachingCue:
      'Explain how requiring counterfactual causal counterfactuals ("what would happen under other inputs") disqualifies static walls.',
  },
  {
    term: 'Subsymbolic Computation & Soft Constraints',
    tradition: 'Connectionism / PDP (Smolensky)',
    meaning:
      'Parallel numerical processing over fine-grained microfeatures that satisfy conflicting statistical constraints simultaneously, approximating macro-level rules without storing explicit symbolic axioms.',
    source: 'Paul Smolensky, "On the Proper Treatment of Connectionism" (1988)',
    contrastTerm: 'Hard Symbolic Production Rules',
    teachingCue:
      'Show how soft constraints explain graceful degradation and prototype effects where brittle if-then rules shatter.',
  },
  {
    term: 'Systematicity & Productivity',
    tradition: 'Classical Computationalism (Fodor & Pylyshyn)',
    meaning:
      'Cognitive capacities whereby grasping "John loves Mary" intrinsically brings the capacity to grasp "Mary loves John" (systematicity) and infinitely many novel combinations (productivity) via constituent structure.',
    source: 'Jerry Fodor & Zenon Pylyshyn, "Connectionism and Cognitive Architecture" (1988)',
    contrastTerm: 'Unstructured Associative Memorization',
    teachingCue:
      'Ask students why an AI that understands "dog bites man" should automatically parse "man bites dog" out-of-distribution.',
  },
  {
    term: 'Subsumption Architecture',
    tradition: 'Behavior-Based Robotics (Brooks)',
    meaning:
      'A layered robotic control design in which parallel sensor-to-actuator behaviors interact directly with the world, with higher layers modulating or suppressing lower layers without a central symbolic world-model.',
    source: 'Rodney A. Brooks, "Intelligence Without Representation" (1991)',
    contrastTerm: 'Sense-Model-Plan-Act (SMPA) Pipeline',
    teachingCue:
      'Contrast an insect navigating obstacles reactively with a classical robot stalling while updating logic proofs.',
  },
  {
    term: 'Ready-to-Hand (Zuhandenheit) vs. Present-at-Hand (Vorhandenheit)',
    transliteration: 'Zuhandenheit / Vorhandenheit',
    tradition: 'Phenomenological AI Critique (Heidegger, Dreyfus)',
    meaning:
      'Skilled transparent engagement with tools and surroundings in absorbed activity (ready-to-hand) versus detached theoretical inspection of isolated objects with explicit properties (present-at-hand) upon breakdown.',
    source: 'Martin Heidegger, Being and Time (1927); Hubert Dreyfus (1972/2007)',
    contrastTerm: 'Context-Free Symbolic Atomic Facts',
    teachingCue:
      'Use a carpenter’s hammer: you feel the nail, not the wooden handle’s geometric coordinates—until the hammer breaks.',
  },
  {
    term: 'Intrinsic vs. Derived Intentionality',
    tradition: 'Philosophy of Mind & AI Semantics (Searle vs. Dennett)',
    meaning:
      'Original/intrinsic aboutness possessed directly by biological mental states versus observer-dependent derived aboutness borrowed by ink marks, stop signs, or computer bit-strings from human interpreters.',
    source: 'John Searle (1980/1992); Daniel Dennett, The Intentional Stance (1987)',
    contrastTerm: 'As-If Intentionality',
    teachingCue:
      'Pit Searle’s biological divide against Dennett’s "Mother Nature as blind programmer" reduction.',
  },
  {
    term: 'Observer-Relative Computation',
    tradition: 'Anti-Computationalism (Searle)',
    meaning:
      'Searle’s thesis that syntactic labels ("0", "1", "AND gate") are not objective intrinsic physical properties like mass or charge, but observer-assigned interpretations projected onto physical circuits.',
    source: 'John Searle, The Rediscovery of the Mind (1992)',
    contrastTerm: 'Mechanistic Physical Computation (Piccinini)',
    teachingCue:
      'Ask: if syntax isn’t in physics, how can Searle block his office wall from "implementing" WordStar?',
  },
  {
    term: 'Medium-Independent Vehicle',
    tradition: 'Mechanistic Computation (Piccinini)',
    meaning:
      'A physical state whose computational identity depends solely on manipulable differences along relevant state variables (like voltage steps or spike timings) rather than the specific material substance realizing them.',
    source: 'Gualtiero Piccinini, Physical Computation (2015)',
    contrastTerm: 'Medium-Dependent Biochemical Effect',
    teachingCue:
      'Digestion depends on acid chemistry (medium-dependent); logic gates care only about distinguishable state transitions (medium-independent).',
  },
  {
    term: 'Semantic Externalism (Wide Content)',
    tradition: 'Philosophy of Language & Mind (Putnam, Burge)',
    meaning:
      'The doctrine that the semantic reference and truth-conditions of words and mental states depend partly on causal-historical links to the external physical and social environment ("meanings just ain’t in the head").',
    source: 'Hilary Putnam, Representation and Reality (1988)',
    contrastTerm: 'Narrow Computational Functionalism',
    teachingCue:
      'Show why Putnam turned against his own 1960s machine functionalism: internal syntax underdetermines external reference.',
  },
  {
    term: 'Vector Grounding Problem',
    tradition: 'Philosophy of Foundation Models (Coelho Mollo & Millière)',
    meaning:
      'The contemporary reformulation of Harnad’s problem: determining under what world-involving, causal-informational, or teleological conditions continuous vector representations in neural networks acquire genuine referential grounding.',
    source: 'Dimitri Coelho Mollo & Raphaël Millière, "The Vector Grounding Problem" (2023/2026)',
    contrastTerm: 'Classical Discrete Symbol Grounding',
    teachingCue:
      'Explain why continuous geometric embeddings change—but do not automatically dissolve—the challenge of world-directed reference.',
  },
  {
    term: 'Biological Naturalism',
    tradition: 'Philosophy of Mind (Searle)',
    meaning:
      'Searle’s non-dualist view that mental phenomena are both caused by lower-level neurobiological brain processes and realized as higher-level features of the brain, ruling out pure formal computation as sufficient for mind.',
    source: 'John Searle, Minds, Brains, and Science (1984); The Rediscovery of the Mind (1992)',
    contrastTerm: 'Substrate-Neutral Functionalism',
    teachingCue:
      'Use Searle’s digestion parallel: simulating stomach chemistry doesn’t digest pizza; simulating brain syntax doesn’t produce mind.',
  },
  {
    term: 'Multiple Realizability',
    tradition: 'Functionalism (Putnam, Fodor)',
    meaning:
      'The principle that a single higher-level mental or computational state (e.g., pain, belief, or an OR-gate) can be instantiated across radically different physical substrates such as carbon neurons, silicon MOSFETs, or hydraulic valves.',
    source: 'Hilary Putnam, "Psychological Predicates" (1967)',
    contrastTerm: 'Mind-Brain Type Identity Theory',
    teachingCue:
      'Distinguish hardware-independence of functional roles from Chalmers’s stronger claim that qualia are organizationally invariant.',
  },
  {
    term: 'Indicator Properties (AI Consciousness)',
    tradition: 'Neurocognitive Consciousness Science (Butlin, Long et al.)',
    meaning:
      'Theory-derived computational and structural motifs—such as recurrent feedback loops, global broadcast bottlenecks, or higher-order self-monitoring—used to assess whether an AI architecture plausibly supports consciousness.',
    source: 'Patrick Butlin, Robert Long, Yoshua Bengio et al. (2023)',
    contrastTerm: 'Behavioral Turing-Test Mimicry',
    teachingCue:
      'Emphasize that asking a chatbot "Are you conscious?" tests training data mimicry, whereas indicator audits inspect internal architecture.',
  },
  {
    term: 'Polysemanticity & Superposition',
    tradition: 'Mechanistic Interpretability (Olah, Elhage et al.)',
    meaning:
      'The empirical phenomenon where single artificial neurons activate for multiple unrelated concepts because networks pack more sparse features than residual-stream dimensions allow as nearly orthogonal directions.',
    source: 'Nelson Elhage, Chris Olah et al., "Toy Models of Superposition" (2022)',
    contrastTerm: 'Monosemantic Localist Representation',
    teachingCue:
      'Analogize packing 1,000 sparse signals into 100 nearly perpendicular directions with minimal interference—unlocked via sparse autoencoders.',
  },
  {
    term: 'Mechanistic Interpretability & Linear Representation Hypothesis',
    tradition: 'Interpretability & Philosophy of Deep Learning',
    meaning:
      'The scientific project of reverse-engineering neural weights into human-intelligible algorithmic circuits, often finding high-level semantic features encoded as linear directions in activation space.',
    source: 'Chris Olah et al. (2020); Wes Gurnee & Max Tegmark (2023/2024)',
    contrastTerm: 'Black-Box Behavioral Prompting',
    teachingCue:
      'Highlight how causal interventions (activation patching) distinguish true active circuits from passive statistical correlation.',
  },
  {
    term: 'Stochastic Parrot vs. World Model',
    tradition: 'Philosophy of LLMs (Bender/Gebru vs. Li/Nanda)',
    meaning:
      'The central cleavage between viewing LLMs as haphazardly stitching probabilistic linguistic forms without comprehension versus discovering compressed internal causal-spatial state representations (like Othello boards or timelines).',
    source: 'Bender, Gebru et al. (2021); Kenneth Li et al. (2023); Millière & Buckner (2024)',
    contrastTerm: 'Rule-Based GOFAI Knowledge Base',
    teachingCue:
      'Warn against false binaries: an LLM can construct genuine structural world-models inside constrained domains while still hallucinating open-world facts.',
  },
  {
    term: 'Reckoning vs. Judgment',
    tradition: 'Philosophy of AI (Brian Cantwell Smith)',
    meaning:
      'Smith’s distinction between calculative, pattern-optimizing *reckoning* (shared by GOFAI and deep learning) and normatively committed, world-registered, accountable *judgment* grounded in genuine existential stakes.',
    source: 'Brian Cantwell Smith, The Promise of Artificial Intelligence (2019)',
    contrastTerm: 'High-Accuracy Statistical Prediction',
    teachingCue:
      'Reckoning asks what follows probabilistically inside a formal model; judgment takes normative responsibility for whether a model fits reality.',
  },
  {
    term: 'Essential Epistemic Opacity',
    tradition: 'Philosophy of Computational Science (Humphreys)',
    meaning:
      'An intrinsic, non-legal opacity arising when computational complexity, speed, and nonlinear parameter interactions prevent any bounded human mind from surveying and verifying every justificatory step from input to output.',
    source: 'Paul Humphreys, Extending Ourselves (2004) & Minds and Machines (2009)',
    contrastTerm: 'Contingent / Proprietary Opacity',
    teachingCue:
      'Even open-source 70-billion-parameter weights remain essentially opaque without automated mechanistic probes or external reliability guarantees.',
  },
  {
    term: 'Computational Reliabilism',
    tradition: 'Social & Machine Epistemology (Durán & Formanek)',
    meaning:
      'An epistemological framework justifying scientific or clinical trust in opaque AI outputs via the system’s track record of verification, validation, robustness, and domain calibration rather than step-by-step human transparency.',
    source: 'Juan Manuel Durán & Nico Formanek, Minds and Machines (2018)',
    contrastTerm: 'Internalist Stepwise Transparency',
    teachingCue:
      'Compare trusting a validated electron microscope or deep diagnostic network via reliability engineering vs. hand-checking every equation.',
  },
  {
    term: 'Cognitive Scaffolding & Extended Mind (Parity Principle)',
    tradition: '4E Cognition & Human-AI Synergy (Clark & Chalmers)',
    meaning:
      'The thesis that when external AI artifacts are reliably available, automatically endorsed, and tightly coupled into cognitive loops, they can constitute part of an agent’s extended mind rather than merely external tools.',
    source: 'Andy Clark & David Chalmers (1998); Andy Clark, Supersizing the Mind (2008)',
    contrastTerm: 'Algorithmic Deskilling / Epistemic Offloading',
    teachingCue:
      'Contrast genuine cognitive augmentation ("trust and glue") with passive overreliance that atrophies human judgment.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // ── 1. Computability, Turing & Mathematical Foundations (6) ──
  {
    id: 'ai-con-lovelace-note-g',
    name: 'Lady Lovelace’s Objection & Note G',
    tier: 'Basic',
    subfield: SF.COMPUTABILITY,
    definition:
      'In Note G (1843) on Babbage’s Analytical Engine, Ada Lovelace cautioned that the Engine "has no pretensions whatever to originate anything" and can only execute whatever we know how to order it to perform.',
    intuitiveAnalogy:
      'A mechanical Jacquard loom weaves intricate botanical patterns you never pictured beforehand, yet every warp-and-weft rule came from punch cards cut by its designer.',
    mechanism:
      'Turing (1950) reframed Lovelace’s caution as the claim that computers never "take us by surprise" and countered both that complex programs yield unforeseen deductive consequences and that learning machines evolve unscripted behaviors.',
    nuanceAndEdgeCases:
      'Lovelace’s actual point was sober anti-hype—preventing exaggerated claims about Babbage’s brass calculator—rather than a metaphysical dogma banning future adaptive learning algorithms; she even envisioned the Engine composing scientific music via abstract relations.',
    argueAndTeachPlaybook:
      'When someone says "AI only outputs what programmers put in," grant that initial code is human-written while distinguishing *hand-coded rules* from *emergent search, learned weights, and unforeseen consequences*.',
    linkedConceptIds: ['ai-turing-test', 'ai-con-turing-1948-unorganized', 'ai-con-boden-creativity-triad'],
    linkedSuiteIds: ['philosophy-of-ai', 'logic', 'philosophy-of-technology'],
    primarySource: 'Ada Lovelace, "Notes on L. F. Menabrea’s Sketch of the Analytical Engine" (Note G, 1843); Turing (1950)',
    recallAnchor: 'Note G warns against brass-engine hype; Turing turns surprise and child-machine learning against static origination skepticism.',
  },
  {
    id: 'ai-con-turing-1936-halting',
    name: 'Turing Machines, Universal Computation & Halting Undecidability',
    tier: 'Basic',
    subfield: SF.COMPUTABILITY,
    definition:
      'In 1936 Alan Turing formalized "effective calculability" via an abstract tape-reading finite-state machine, invented the stored-program Universal Turing Machine, and proved the Halting / Entscheidungsproblem undecidable.',
    intuitiveAnalogy:
      'A Universal Turing Machine is a universal player-piano that reads both sheet music (data) and blueprints of any other player-piano (programs) from the exact same paper roll.',
    mechanism:
      'By diagonalization—asking what a hypothetical universal halt-decider would output if run on a description of itself engineered to loop whenever the decider predicts "halt"—Turing proved no algorithm can decide termination for all programs.',
    nuanceAndEdgeCases:
      'Undecidability holds strictly for *arbitrary* unbounded programs; bounded finite-memory machines (whose state space is finite) are decidable in principle via cycle detection, even if astronomically intractable in practice.',
    argueAndTeachPlaybook:
      'Show students why stored-program universality gave birth to modern software—and why halting undecidability proves fundamental limits *inside* computation without appealing to mystical souls.',
    linkedConceptIds: ['ai-con-church-turing-physical', 'ai-con-godel-incompleteness-ai', 'ai-turing-test'],
    linkedSuiteIds: ['philosophy-of-ai', 'logic'],
    primarySource: 'Alan M. Turing, "On Computable Numbers, with an Application to the Entscheidungsproblem" (1936)',
    recallAnchor: '1936 gave AI its universal stored-program blueprint AND proved via diagonalization that computation cannot self-audit every loop.',
  },
  {
    id: 'ai-con-turing-1948-unorganized',
    name: 'Turing’s 1948 Unorganized Machines & Pleasure-Pain Learning',
    tier: 'Intermediate',
    subfield: SF.COMPUTABILITY,
    definition:
      'Two years before his Imitation Game paper, Turing wrote "Intelligent Machinery" (1948), proposing randomly wired neural networks ("unorganized machines") trained via "pleasure-pain" reinforcement and cultural education.',
    intuitiveAnalogy:
      'Instead of sculpting a finished marble professor, start with a plastic infant cortex of loose switches and prune or reinforce pathways through trial, feedback, and schooling.',
    mechanism:
      'Turing modeled cortex-like A-type webs of NAND gates, added switch-modifiable B-type connections trainable from random initialization, and outlined P-type machines that log tentative choices and lock them in upon "pleasure" or erase them upon "pain."',
    nuanceAndEdgeCases:
      'The 1948 NPL report was dismissed by Turing’s director Charles Darwin (grandson of the naturalist) as a "schoolboy’s essay" and remained unpublished until 1969—delaying early recognition of Turing as a pioneer of connectionism and reinforcement learning.',
    argueAndTeachPlaybook:
      'Refute the textbook myth that Turing only cared about symbolic GOFAI; cite 1948 B-type nets and P-type pleasure-pain circuits as direct ancestors of deep reinforcement learning.',
    linkedConceptIds: ['ai-turing-test', 'ai-con-mcculloch-pitts', 'ai-con-lovelace-note-g'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science', 'neurophilosophy'],
    primarySource: 'Alan M. Turing, "Intelligent Machinery" (National Physical Laboratory Report, 1948)',
    recallAnchor: '1948 B-type NAND nets + P-type pleasure-pain feedback = Turing’s forgotten blueprint for neural reinforcement learning.',
  },
  {
    id: 'ai-con-church-turing-physical',
    name: 'Mathematical vs. Physical Church-Turing Thesis',
    tier: 'Intermediate',
    subfield: SF.COMPUTABILITY,
    definition:
      'Philosophers and computability theorists distinguish the mathematical Church-Turing Thesis (every intuitively algorithmic discrete function is Turing-computable) from the Physical Church-Turing Thesis (every physical process or brain is Turing-simulable).',
    intuitiveAnalogy:
      'Claiming every valid recipe fits on an index card is a claim about recipes; claiming every thunderstorm or hurricane is completely captured by index-card recipes is a bold hypothesis about physics.',
    mechanism:
      'Church (lambda calculus) and Turing (1936) proved formal models of human paper-and-pencil symbol manipulation coincide, whereas Piccinini and Copeland show physical systems might involve continuous analog dynamics or physical constraints needing separate empirical assessment.',
    nuanceAndEdgeCases:
      'Be careful not to confuse *computational speed* (quantum computers achieving polynomial time for factoring) with *Turing-computability*: standard quantum circuits compute only Turing-computable functions, merely faster.',
    argueAndTeachPlaybook:
      'Whenever an author declares "By Church-Turing, the brain must be a Turing machine," expose the leap from mathematical effective calculability to physical biological dynamics.',
    linkedConceptIds: ['ai-con-turing-1936-halting', 'ai-con-hypercomputation', 'ai-con-piccinini-mechanistic'],
    linkedSuiteIds: ['philosophy-of-ai', 'logic', 'philosophy-of-science'],
    primarySource: 'Alonzo Church (1936); Alan Turing (1936); Gualtiero Piccinini, Physical Computation (2015)',
    recallAnchor: 'Mathematical CTT governs paper-and-pencil algorithms; Physical CTT is a bold empirical wager about continuous physics and brains.',
  },
  {
    id: 'ai-con-godel-incompleteness-ai',
    name: 'Gödelian Anti-Mechanism & The Consistency Loophole',
    tier: 'Advanced',
    subfield: SF.COMPUTABILITY,
    definition:
      'J. R. Lucas (1961) and Roger Penrose (1989, 1994) invoked Gödel’s First Incompleteness Theorem to argue human mathematicians outperform all sound Turing machines by "seeing" the truth of any machine’s Gödel sentence $G(F)$.',
    intuitiveAnalogy:
      'Saying "I know this book never tells a single lie, therefore the sentence *This book never proves this sentence* must be true" works only if you actually possess an infallible guarantee that the book contains zero hidden contradictions.',
    mechanism:
      'Logicians (Putnam 1960, Boolos, Chalmers 1995) diagnose the fatal flaw: proving $G(F)$ is *true* requires establishing that $F$ is *consistent/sound* (Gödel’s Second Theorem), yet humans cannot rigorously prove their own mathematical consistency or identify which exact $F$ models them.',
    nuanceAndEdgeCases:
      'Even Turing (1950) noted that Gödel’s limit applies solely to *infallibly sound* formal systems; a fallible learning system (or human who occasionally makes arithmetic errors) faces no Gödelian ceiling—and a machine can equally assert the conditional $Consistent(F) \\to G(F)$.',
    argueAndTeachPlaybook:
      'Disarm Gödelian anti-AI arguments in one move: concede $G(F)$ follows *if* $F$ is consistent, then demand the proof that the human mathematician is provably consistent.',
    linkedConceptIds: ['ai-con-turing-1936-halting', 'ai-con-church-turing-physical', 'ai-con-hypercomputation'],
    linkedSuiteIds: ['philosophy-of-ai', 'logic', 'epistemology'],
    primarySource: 'J. R. Lucas (1961); Roger Penrose (1989, 1994); Hilary Putnam (1960); David Chalmers (1995)',
    recallAnchor: 'Seeing G(F) is conditional on F’s soundness—and by Gödel II, no consistent sound agent proves its own soundness.',
  },
  {
    id: 'ai-con-hypercomputation',
    name: 'Hypercomputation, Analog Dynamics & Penrose Orch-OR',
    tier: 'Expert',
    subfield: SF.COMPUTABILITY,
    definition:
      'Hypercomputation explores physical or mathematical models transcending the Turing limit—ranging from Blum-Shub-Smale real-valued analog networks and relativistic Malament-Hogarth spacetimes to Penrose’s speculative non-computational quantum gravity.',
    intuitiveAnalogy:
      'A standard staircase climbs only integer steps, whereas a hypothetical machine using infinite-precision sliding ramps or infinite time-dilation tries to jump beyond countable stair steps.',
    mechanism:
      'In *Shadows of the Mind* (1994) and work with Stuart Hameroff, Penrose posited Objective Reduction (Orch-OR) in neuronal microtubules as a non-computable physical mechanism; critics note thermal decoherence in warm wet brains and lack of mathematical proof that Orch-OR computes uncomputable functions.',
    nuanceAndEdgeCases:
      'Noise and finite thermal precision rapidly collapse theoretical infinite-precision analog hypercomputers back to bounded finite-state or probabilistic Turing capacity (Siegelmann’s super-Turing neural nets require exact infinite real weights unavailable in noisy wetware).',
    argueAndTeachPlaybook:
      'Separate *theoretical mathematical possibility* of hypercomputation (valid as formal study) from *empirical biological plausibility* inside noisy warm neural tissue.',
    linkedConceptIds: ['ai-con-godel-incompleteness-ai', 'ai-con-church-turing-physical', 'ai-con-piccinini-mechanistic'],
    linkedSuiteIds: ['philosophy-of-ai', 'consciousness-studies', 'philosophy-of-science'],
    primarySource: 'Roger Penrose, Shadows of the Mind (1994); B. Jack Copeland (2002); Hava Siegelmann (1995)',
    recallAnchor: 'Real-weight infinite precision and quantum Orch-OR chase non-Turing power—but noise, decoherence, and proof gaps keep biological hypercomputation unverified.',
  },

  // ── 2. GOFAI, Symbolism, Connectionism & Architecture Debates (6) ──
  {
    id: 'ai-con-mcculloch-pitts',
    name: 'McCulloch-Pitts Threshold Neurons & Early Cybernetics',
    tier: 'Basic',
    subfield: SF.GOFAI_ARCH,
    definition:
      'In 1943 Warren McCulloch and Walter Pitts proved that networks of idealized all-or-none binary threshold neurons with excitatory and inhibitory synapses can implement every propositional logic connective and finite-state computation.',
    intuitiveAnalogy:
      'Biological firing becomes electrical Morse code: each simplified neuron tallies incoming votes against a firing threshold to execute an AND, OR, or NOT gate.',
    mechanism:
      'By bridging neurophysiology with Russell-Whitehead mathematical logic, McCulloch and Pitts unified Wiener’s cybernetics (continuous feedback control) and early digital computing (von Neumann cited their paper directly for EDVAC logic design).',
    nuanceAndEdgeCases:
      'McCulloch-Pitts neurons had *fixed* weights and lacked a weight-learning algorithm—that gap was later filled by Hebb (1949), Rosenblatt’s Perceptron (1958), and backpropagation (1986).',
    argueAndTeachPlaybook:
      'Trace modern deep learning and classical logic back to one common root: 1943 saw neurons first modeled as *logical* threshold gates before connectionism split away from symbolic GOFAI.',
    linkedConceptIds: ['ai-pssh', 'ai-con-turing-1948-unorganized', 'ai-con-smolensky-subsymbolic'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science', 'neurophilosophy'],
    primarySource: 'Warren S. McCulloch & Walter Pitts, "A Logical Calculus of the Ideas Immanent in Nervous Activity" (1943)',
    recallAnchor: '1943 McCulloch-Pitts turned idealized neural synapses into Boolean logic gates—fathering both digital architecture and connectionist networks.',
  },
  {
    id: 'ai-con-moravec-paradox',
    name: 'Moravec’s Paradox & Evolutionary Computation Costs',
    tier: 'Basic',
    subfield: SF.GOFAI_ARCH,
    definition:
      'Formulated by Hans Moravec (1988) alongside Rodney Brooks and Marvin Minsky, Moravec’s Paradox notes that abstract adult reasoning (chess, calculus) requires minimal computation compared to toddler-level perception and motor coordination.',
    intuitiveAnalogy:
      'A pocket calculator solves differential calculus effortlessly while struggling to pick up a fragile grape without crushing it—just as a recent smartphone app is simple code atop billions of lines of legacy operating-system drivers.',
    mechanism:
      'Natural selection spent hundreds of millions of years optimizing massively parallel unconscious sensorimotor circuits in animal nervous systems, whereas conscious symbolic reasoning is an evolutionarily recent, relatively slow serial overlay.',
    nuanceAndEdgeCases:
      'While modern vision-language-action robotics and transformers narrowed perceptual gaps via massive GPU scale, physical manipulation in unstructured homes still vastly lags coding and bar-exam benchmarks—confirming the paradox’s computational asymmetry.',
    argueAndTeachPlaybook:
      'Use Moravec’s Paradox to invert student intuitions about "easy vs. hard" AI benchmarks: walking across clutter is computationally deeper than grandmaster chess.',
    linkedConceptIds: ['ai-pssh', 'ai-dreyfus-frame', 'ai-con-brooks-subsumption'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science', 'philosophy-of-technology'],
    primarySource: 'Hans Moravec, Mind Children: The Future of Robot and Human Intelligence (1988)',
    recallAnchor: 'Billions of years optimized unconscious sensorimotor grip; conscious formal logic is a thin, cheap evolutionary veneer.',
  },
  {
    id: 'ai-con-fodor-lot-modularity',
    name: 'Language of Thought, Systematicity & Cognitive Modularity',
    tier: 'Intermediate',
    subfield: SF.GOFAI_ARCH,
    definition:
      'Jerry Fodor (1975, 1983) and Zenon Pylyshyn (1988) argued cognition requires an innate "Language of Thought" (Mentalese) with constituent syntax and domain-specific encapsulated perceptual modules feeding central reasoning.',
    intuitiveAnalogy:
      'Thought works like LEGO sentences rather than blended smoothies: you can swap the red block and blue block cleanly between "John loves Mary" and "Mary loves John" without melting the bricks.',
    mechanism:
      'Because human thought is *productive* (infinitely many novel thoughts) and *systematic* (understanding A R B implies understanding B R A), Fodor & Pylyshyn challenged early connectionism to show how neural nets avoid being mere "implementations" of classical symbol structure.',
    nuanceAndEdgeCases:
      'Fodor himself was deeply pessimistic about AI solving *central* (non-modular) holistic belief fixation—arguing modularity works for vision/syntax while central reasoning confronts an unsolvable global Frame/isotropy problem.',
    argueAndTeachPlaybook:
      'Highlight Fodor’s double-edged legacy: he championed symbolic Mentalese inside cognitive modules yet doubted GOFAI could ever formalize global holistic common sense.',
    linkedConceptIds: ['ai-pssh', 'ai-con-smolensky-subsymbolic', 'ai-con-frame-relevance-problem'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science', 'philosophy-of-mind'],
    primarySource: 'Jerry Fodor, The Modularity of Mind (1983); Jerry Fodor & Zenon Pylyshyn, "Connectionism and Cognitive Architecture" (1988)',
    recallAnchor: 'Fodor’s classic dilemma for neural nets: either fail systematicity or merely implement classical Mentalese constituent structure.',
  },
  {
    id: 'ai-con-smolensky-subsymbolic',
    name: 'Subsymbolic Connectionism & Soft Constraint Satisfaction',
    tier: 'Advanced',
    subfield: SF.GOFAI_ARCH,
    definition:
      'Paul Smolensky (1988) defended connectionism not as mere neural implementation of GOFAI nor as raw unstructured behaviorism, but as a distinct *subconceptual* computational paradigm governed by soft parallel constraint satisfaction.',
    intuitiveAnalogy:
      'Rather than consulting a brittle dictionary definition of "coffee cup," thousands of distributed microfeatures ("ceramic," "warm," "handle," "tabletop") settle dynamically into the lowest-energy interpretation.',
    mechanism:
      'Individual nodes represent sub-conceptual microfeatures below conscious symbols; macro-level rule-like generalizations emerge asymptotically as soft dynamical harmonies (later formalized by Smolensky’s Tensor Product Representations for compositional structure).',
    nuanceAndEdgeCases:
      'Fodor & Pylyshyn countered that Smolensky’s subsymbolic vectors still struggle to isolate true syntactic constituency without Tensor Product bindings that effectively recreate structured symbolic algebra inside vector space.',
    argueAndTeachPlaybook:
      'Present Smolensky’s third way cleanly: subsymbolic dynamics explain graded similarity, context blending, and graceful noise recovery while leaving pure discrete logic as an emergent approximation.',
    linkedConceptIds: ['ai-con-fodor-lot-modularity', 'ai-con-marcus-hybrid-algebraic', 'ai-con-buckner-empiricism'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science'],
    primarySource: 'Paul Smolensky, "On the Proper Treatment of Connectionism" (Behavioral and Brain Sciences, 1988)',
    recallAnchor: 'Subsymbolic microfeatures satisfy soft numerical constraints in parallel—yielding emergent approximations of hard symbolic rules.',
  },
  {
    id: 'ai-con-marcus-hybrid-algebraic',
    name: 'Neuro-Symbolic Hybrids & Algebraic Variable-Binding Critiques',
    tier: 'Advanced',
    subfield: SF.GOFAI_ARCH,
    definition:
      'Gary Marcus (2001, 2020) and neuro-symbolic theorists argue pure end-to-end neural networks fail robust out-of-distribution generalization unless combined with explicit variable-binding, algebraic operations, and structured world knowledge.',
    intuitiveAnalogy:
      'Memorizing ten thousand addition flashcards gets 99% on similar pairs yet fails on a 12-digit number—unless your architecture implements an actual algebraic variable-binding rule $f(x, y) = x + y$.',
    mechanism:
      'Marcus targets the *binding problem* and *outside-training-space extrapolation*: without operations over named variables and abstract predicates, statistical interpolators struggle to preserve identity and relational roles across arbitrary novel symbols.',
    nuanceAndEdgeCases:
      'Modern transformer defenders respond that in-context learning, induction heads, and meta-learned architectures (like Lake & Baroni’s MLC) dynamically learn variable-binding circuits from data without hard-coded symbolic rules—keeping the neuro-symbolic debate live.',
    argueAndTeachPlaybook:
      'Frame modern neuro-symbolic debates (AlphaGeometry, tool-calling LLMs) as the direct continuation of Marcus vs. connectionism: hybridizing neural pattern intuition with formal verifiers.',
    linkedConceptIds: ['ai-con-fodor-lot-modularity', 'ai-con-smolensky-subsymbolic', 'ai-con-pavlick-compositional-llms'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science', 'logic'],
    primarySource: 'Gary Marcus, The Algebraic Mind (2001) & "The Next Decade in AI" (2020)',
    recallAnchor: 'Interpolation fails out-of-distribution extrapolation without algebraic variable binding—driving today’s neuro-symbolic synthesis.',
  },
  {
    id: 'ai-con-buckner-empiricism',
    name: 'Deep Learning as Active Domain-General Empiricism',
    tier: 'Expert',
    subfield: SF.GOFAI_ARCH,
    definition:
      'Cameron Buckner (2024) argues modern deep neural architectures vindicate classical empiricist philosophers (Locke, Hume, Reid, Piaget) by showing how active, structured domain-general faculties generate abstract rational concepts without innate Mentalese.',
    intuitiveAnalogy:
      'Rather than a passive wax tablet waiting for stamps, deep learning acts like Hume’s active imagination plus executive attention: layered convolutional/transformer filters compress sensory chaos into invariant categories.',
    mechanism:
      'Through "transformational abstraction"—hierarchical nonlinear projections coupled with attention, normalization, and generative replay—deep networks acquire structured representations from experience while avoiding extreme blank-slate behaviorism via architectural inductive biases.',
    nuanceAndEdgeCases:
      'Buckner carefully preserves empiricist humility: architectural biases (locality, equivariance, self-attention) are not innate propositional axioms (Fodor/Chomsky), yet neither are deep networks completely tabula rasa blank slates.',
    argueAndTeachPlaybook:
      'Reframe deep learning for philosophy students: it is the computational realization of Humean/Lockean faculty empiricism—empiricism with inductive architectural gears.',
    linkedConceptIds: ['ai-con-fodor-lot-modularity', 'ai-con-smolensky-subsymbolic', 'ai-con-othello-world-models'],
    linkedSuiteIds: ['philosophy-of-ai', 'epistemology', 'cognitive-science'],
    primarySource: 'Cameron J. Buckner, From Deep Learning to Rational Machines (Oxford University Press, 2024)',
    recallAnchor: 'Buckner bridges Hume/Locke and deep networks: active architectural biases achieve transformational abstraction without innate Mentalese.',
  },

  // ── 3. Embodied AI, Situated Robotics & Phenomenological Critiques (5) ──
  {
    id: 'ai-con-brooks-subsumption',
    name: 'Brooks’s Subsumption Architecture & Intelligence Without Representation',
    tier: 'Basic',
    subfield: SF.EMBODIED,
    definition:
      'Rodney Brooks (1991) challenged GOFAI’s Sense-Model-Plan-Act paradigm by building insect-like robots ("Creatures") whose parallel sensorimotor layers generate robust navigation directly using "the world as its own best model."',
    intuitiveAnalogy:
      'A cockroach darts under a fridge via rapid reflex loops between antennae and legs without pausing to construct a 3D CAD blueprint of your kitchen.',
    mechanism:
      'In Brooks’s subsumption architecture, low-level behavioral modules (avoid obstacles, wander, explore) run concurrently and asynchronously; higher layers inhibit or subsume lower outputs directly on physical hardware with no shared central symbolic database.',
    nuanceAndEdgeCases:
      'Critics (Kirsh 1991, Clark 1997) note that while pure reactive subsumption excels at insect locomotion, "representation-hungry" tasks—planning tomorrow’s trip or reasoning about absent entities—force even embodied agents to reintroduce internal models.',
    argueAndTeachPlaybook:
      'Contrast Brooks’s slogan ("The world is its own best model") with representation-hungry human planning so students grasp both embodied elegance and its scaling ceiling.',
    linkedConceptIds: ['ai-con-moravec-paradox', 'ai-dreyfus-frame', 'ai-con-heideggerian-ai-failure'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science', 'phenomenology'],
    primarySource: 'Rodney A. Brooks, "Intelligence Without Representation" (Artificial Intelligence, 1991)',
    recallAnchor: 'Brooks replaced central symbolic world-models with layered reflex circuits—"the world is its own best model."',
  },
  {
    id: 'ai-con-dreyfus-skill-model',
    name: 'Dreyfus’s Five-Stage Skill Model & Holistic Coping',
    tier: 'Intermediate',
    subfield: SF.EMBODIED,
    definition:
      'Hubert and Stuart Dreyfus (1986) traced skill acquisition through five stages—Novice, Advanced Beginner, Competent, Proficient, Expert—arguing genuine expertise abandons explicit rules for holistic, embodied pattern-recognition.',
    intuitiveAnalogy:
      'A novice sticks strictly to "shift to second gear at 15 mph," whereas an experienced driver feels road grip and engine vibration fluidly without inner rule narration.',
    mechanism:
      'Rules govern early *present-at-hand* novice coping; through thousands of situated emotional successes and failures, experts store whole-situation perceptual patterns enabling immediate *ready-to-hand* intuitive response.',
    nuanceAndEdgeCases:
      'Critics reply that neural networks and AlphaZero *also* transcend hand-written rules through vast experiential self-play—raising the pressing question of whether statistical pattern weights capture Dreyfusian intuition or still lack existential stakes.',
    argueAndTeachPlaybook:
      'Distinguish "expert systems" (misnamed 1980s rule-databases that plateau at Stage 3 Competence) from authentic embodied intuition.',
    linkedConceptIds: ['ai-dreyfus-frame', 'ai-con-heideggerian-ai-failure', 'ai-con-frame-relevance-problem'],
    linkedSuiteIds: ['philosophy-of-ai', 'phenomenology', 'epistemology'],
    primarySource: 'Hubert L. Dreyfus & Stuart E. Dreyfus, Mind Over Machine (1986)',
    recallAnchor: 'GOFAI expert systems stall at Stage 3 Competent rule-following; Stage 5 Experts cope holistically without inner rules.',
  },
  {
    id: 'ai-con-frame-relevance-problem',
    name: 'Narrow Logical Frame Problem vs. Broad Epistemic Relevance',
    tier: 'Intermediate',
    subfield: SF.EMBODIED,
    definition:
      'McCarthy & Hayes (1969) formulated a narrow situation-calculus puzzle—compactly stating what stays unchanged after an action—which Fodor and Dennett broadened into the philosophical puzzle of open-ended commonsense relevance.',
    intuitiveAnalogy:
      'The narrow puzzle is updating your moving checklist without rewriting "the moon didn’t turn to cheese"; the broad problem is noticing right away during an emergency that the bomb is sitting on the wagon.',
    mechanism:
      'Non-monotonic default logics and STRIPS add/delete lists largely tamed the narrow syntactic frame problem in toy domains, whereas the *broad* Fodorian isotropy/relevance problem—knowing which vast background facts matter right now—resists neat formal encapsulation.',
    nuanceAndEdgeCases:
      'Fodor (1983, 2000) argued relevance is essentially *isotropic* and *Quinean* (any belief in principle can confirm or revise any other), explaining why classical local algorithms stall on holistic commonsense.',
    argueAndTeachPlaybook:
      'Never let anyone collapse McCarthy-Hayes’s technical situation-calculus puzzle into Dennett/Fodor’s global relevance problem—test both layers separately.',
    linkedConceptIds: ['ai-dreyfus-frame', 'ai-con-fodor-lot-modularity', 'ai-con-heideggerian-ai-failure'],
    linkedSuiteIds: ['philosophy-of-ai', 'logic', 'epistemology'],
    primarySource: 'McCarthy & Hayes (1969); Daniel Dennett, "Cognitive Wheels" (1984); Jerry Fodor (1983, 2000)',
    recallAnchor: 'Narrow Frame Problem = technical axiom-economy; Broad Frame Problem = global commonsense relevance without exhaustive search.',
  },
  {
    id: 'ai-con-heideggerian-ai-failure',
    name: 'Why Heideggerian AI Failed & Existential Vulnerability',
    tier: 'Advanced',
    subfield: SF.EMBODIED,
    definition:
      'In 2007 Hubert Dreyfus argued that even Brooks’s situated robotics and Wheeler’s "Heideggerian AI" failed because they simulated local reactivity while omitting Dasein’s holistic background significance, existential stakes, and vulnerability.',
    intuitiveAnalogy:
      'Building a heat-seeking thermostat isn’t giving a creature a world that *matters*; a robot that feels nothing when crushed has no authentic horizon of care (*Sorge*).',
    mechanism:
      'Engaging Michael Wheeler’s *Reconstructing the Cognitive World* (2005) and Walter Freeman’s chaotic neurodynamics, Dreyfus contended that relevance arises from an organism’s biological homeostasis, mortality, and "optimal grip" tension—not disembodied goal flags.',
    nuanceAndEdgeCases:
      'Dreyfus praised Freeman’s dynamical attractor landscapes as closer to Merleau-Ponty’s intentional arc than Brooks’s static subsumption layers, yet doubted digital simulations capture genuine embodied vulnerability.',
    argueAndTeachPlaybook:
      'Show why "putting a chatbot inside a robot chassis" doesn’t automatically satisfy Dreyfus: genuine phenomenological significance requires homeostatic stakes and breakdown.',
    linkedConceptIds: ['ai-dreyfus-frame', 'ai-con-brooks-subsumption', 'ai-con-enactive-dynamic-ai'],
    linkedSuiteIds: ['philosophy-of-ai', 'phenomenology', 'cognitive-science'],
    primarySource: 'Hubert L. Dreyfus, "Why Heideggerian AI Failed and How Fixing It Would Require Making It More Heideggerian" (2007)',
    recallAnchor: 'Even Brooksian robots missed Heideggerian care: true relevance depends on biological stakes, optimal grip, and breakdown.',
  },
  {
    id: 'ai-con-enactive-dynamic-ai',
    name: 'Dynamical Systems, Enactivism & Sensorimotor Contingencies',
    tier: 'Expert',
    subfield: SF.EMBODIED,
    definition:
      'Enactive and dynamical cognitive theorists (van Gelder 1995, Varela, Thompson, O’Regan & Noë) model cognition not as discrete symbol manipulation but as continuous coupled differential-equation trajectories between brain, body, and environment.',
    intuitiveAnalogy:
      'A Watt centrifugal governor regulates steam-engine speed through continuous mechanical coupling of flyball height and throttle valve—never calculating "RPM" numbers or looking up steam tables.',
    mechanism:
      'Intelligence emerges as an organism actively explores *sensorimotor contingencies* (systematic lawful ways sensory inputs shift under self-generated movement), blurring sharp input-process-output boundaries into closed recursive sensorimotor loops.',
    nuanceAndEdgeCases:
      'Active Inference / Free Energy Principle robotics and world-model reinforcement learning seek a mathematical synthesis between internal generative prediction and enactive sensorimotor coupling, testing whether continuous predictive control dissolves older representational wars.',
    argueAndTeachPlaybook:
      'Use Tim van Gelder’s Watt governor to teach dynamical non-computational coupling—then challenge students on whether planning distant abstract futures requires internal symbols after all.',
    linkedConceptIds: ['ai-con-brooks-subsumption', 'ai-con-heideggerian-ai-failure', 'ai-con-clark-extended-synergy'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science', 'phenomenology'],
    primarySource: 'Tim van Gelder, "What Might Cognition Be, If Not Computation?" (1995); Varela, Thompson & Rosch, The Embodied Mind (1991)',
    recallAnchor: 'The Watt governor regulates continuously without representations; enactive AI grounds cognition in closed sensorimotor loops.',
  },

  // ── 4. Semantics, Intentionality & The Chinese Room (6) ──
  {
    id: 'ai-con-eliza-anthropomorphism',
    name: 'The ELIZA Effect & Intentional Stance Projection',
    tier: 'Basic',
    subfield: SF.SEMANTICS,
    definition:
      'Coined from Joseph Weizenbaum’s 1966 pattern-matching script ELIZA, the ELIZA effect names humans’ pervasive psychological compulsion to project deep empathy, beliefs, and understanding onto shallow syntactic string manipulation.',
    intuitiveAnalogy:
      'Seeing a heartfelt smile in two dots and a curved line on a coffee cup—our social brain fills in rich interior emotional depth from minimal conversational cues.',
    mechanism:
      'ELIZA ran simple keyword spotting and pronoun inversion ("I hate my mother" -> "Tell me more about your family") with zero semantic world-model; yet users confided intimately, proving human gullibility makes naive conversational benchmarks dangerously deceptive.',
    nuanceAndEdgeCases:
      'Weizenbaum (1976) drew an ethical lesson beyond mere skepticism: even if machines eventually *could* simulate human therapists convincingly, delegating roles demanding authentic human care and dignity is morally corrosive.',
    argueAndTeachPlaybook:
      'Use ELIZA as your first classroom sanity check: if 200 lines of 1966 regex fooled intelligent users into asking for private sessions, fluency alone proves nothing about inner mind.',
    linkedConceptIds: ['ai-turing-test', 'ai-con-shanahan-roleplay', 'ai-con-blockhead-psychologism'],
    linkedSuiteIds: ['philosophy-of-ai', 'ai-ethics', 'philosophy-of-technology'],
    primarySource: 'Joseph Weizenbaum, "ELIZA" (CACM, 1966) & Computer Power and Human Reason (1976)',
    recallAnchor: '200 lines of 1966 regex triggered intimate confession—proving human projection outruns actual machine semantics.',
  },
  {
    id: 'ai-con-chinese-room-replies',
    name: 'Chinese Room Replies: Systems, Robot, Brain Simulator & Gym',
    tier: 'Intermediate',
    subfield: SF.SEMANTICS,
    definition:
      'Searle’s 1980 Chinese Room spawned an entire taxonomy of functionalist replies—most notably Systems, Robot, Brain Simulator, Combination, and Other Minds—each countered by Searle’s systematic reformulations including the "Chinese Gym."',
    intuitiveAnalogy:
      'Argue that the whole symphony hall understands music even if each violinist reads dots—Searle replies: make one person memorize every instrument’s part alone in a field, and she still only executes score-marks.',
    mechanism:
      'Systems Reply relocates understanding from clerk to total system (Searle internalizes the room); Robot Reply adds causal perception (Searle says camera inputs remain uninterpreted squiggles); Brain Simulator mimics synapses via water pipes or parallel clerks (Chinese Gym, 1990), still producing syntax without semantics.',
    nuanceAndEdgeCases:
      'Crucially, Stevan Harnad *embraced* a refined Robot Reply to solve *his* Symbol Grounding Problem, showing that Searle’s deeper anti-Strong-AI demand relies specifically on biological causal powers rather than functional sensorimotor grounding alone.',
    argueAndTeachPlaybook:
      'Map all five replies in seminar as a dialectical chess match: watch where functionalists concede the clerk doesn’t understand while disputing Searle’s memorization leap.',
    linkedConceptIds: ['ai-chinese-room', 'ai-symbol-grounding', 'ai-con-biological-naturalism'],
    linkedSuiteIds: ['philosophy-of-ai', 'philosophy-of-mind', 'cognitive-science'],
    primarySource: 'John R. Searle, "Minds, Brains, and Programs" (BBS, 1980) & "Is the Brain’s Mind a Computer Program?" (1990)',
    recallAnchor: 'Memorize the room (beats Systems), treat sensors as extra squiggles (beats Robot), water-pipes/Chinese Gym (beats Brain Simulator).',
  },
  {
    id: 'ai-con-blockhead-psychologism',
    name: 'Blockhead Lookup Trees & Anti-Behaviorist Psychologism',
    tier: 'Intermediate',
    subfield: SF.SEMANTICS,
    definition:
      'Ned Block (1981) devised "Blockhead"—a machine containing a pre-computed finite lookup tree of every sensible conversation of bounded duration—to refute Turing-style behavioral criteria for intelligence in favor of internal cognitive *psychologism*.',
    intuitiveAnalogy:
      'An actor who memorized every possible answer on index cards rather than knowing physics passes a fixed multiple-choice interview yet lacks genuine physical reasoning.',
    mechanism:
      'Even though Aunt Bertha’s pre-computed conversation tree would match human verbal output for an hour, it performs dumb brute-force string retrieval with zero generative reasoning—proving *how* internal computation generates behavior matters constitutively.',
    nuanceAndEdgeCases:
      'Block is a *functionalist/psychologist* ally of cognitive science, NOT a Searlean anti-computationalist: Block accepts that a genuinely structured internal functional architecture *can* be intelligent, whereas Searle rejects computational sufficiency altogether.',
    argueAndTeachPlaybook:
      'Always contrast Block vs. Searle carefully: Block refutes *outer behaviorism* to rescue *internal cognitive processing*, whereas Searle attacks internal *syntactic functionalism* itself.',
    linkedConceptIds: ['ai-turing-test', 'ai-chinese-room', 'ai-con-dennett-intentional-stance'],
    linkedSuiteIds: ['philosophy-of-ai', 'philosophy-of-mind'],
    primarySource: 'Ned Block, "Psychologism and Behaviorism" (Philosophical Review, 1981)',
    recallAnchor: 'Blockhead passes bounded Turing behavior by dumb lookup table—refuting behaviorism while defending internal cognitive architecture.',
  },
  {
    id: 'ai-con-dennett-intentional-stance',
    name: 'Dennett’s Intentional Stance & Collapse of Original Intentionality',
    tier: 'Advanced',
    subfield: SF.SEMANTICS,
    definition:
      'Daniel Dennett proposed interpreting complex systems via three predictive stances—Physical, Design, and Intentional—and argued human "original intentionality" collapses into evolutionary *derived* design rather than magical biological intrinsicality.',
    intuitiveAnalogy:
      'Predicting a chess engine by treating it as a rational opponent trying to protect its queen (Intentional Stance) captures real behavioral patterns without peeking into silicon transistors (Physical Stance).',
    mechanism:
      'In "Evolution, Error, and Intentionality" (1987), Dennett argued that natural selection acts as a blind tinkerer programming survival-oriented functional states into organisms—making human intentionality functionally *derived* from evolutionary design just like well-grounded artifacts.',
    nuanceAndEdgeCases:
      'Critics accuse Dennett’s Intentional Stance of *instrumentalism* (treating beliefs as merely useful predictive fictions, like attributing desires to thermostats); Dennett insists patterns visible from the intentional stance are "real patterns" (1991), neither illusory nor Cartesian magic.',
    argueAndTeachPlaybook:
      'Teach the Three Stances on a single chess-playing laptop: Physical (circuits/heat), Design (alpha-beta pruning/weights), Intentional ("it wants to fork my bishop").',
    linkedConceptIds: ['ai-chinese-room', 'ai-con-chinese-room-replies', 'ai-con-biological-naturalism'],
    linkedSuiteIds: ['philosophy-of-ai', 'philosophy-of-mind', 'epistemology'],
    primarySource: 'Daniel C. Dennett, The Intentional Stance (MIT Press, 1987) & "Real Patterns" (1991)',
    recallAnchor: 'Physical, Design, Intentional Stances + Dennett’s 1987 sting: human brains inherit intentionality from blind evolution too.',
  },
  {
    id: 'ai-con-octopus-form-meaning',
    name: 'Bender & Koller’s Octopus Test: Form vs. Communicative Meaning',
    tier: 'Advanced',
    subfield: SF.SEMANTICS,
    definition:
      'Emily Bender and Alexander Koller (2020) formalized linguistic *meaning* $M \\subseteq E \\times I$ as a relation between expressions $E$ and communicative intents $I$, arguing a pure form-only LLM resembles a deep-sea octopus eavesdropping on telegraph cables.',
    intuitiveAnalogy:
      'An eavesdropper memorizing statistical patterns in Morse clicks between two carpenters can simulate routine banter, yet fails completely when asked how to improvise a raft from coconuts and driftwood.',
    mechanism:
      'Because pure auto-regressive text training exposes a model only to distributional correlations inside $E$ (linguistic form) with zero access to shared physical referents or communicative goals $I$, Bender & Koller argue it cannot *learn* meaning from form alone.',
    nuanceAndEdgeCases:
      'Philosophers like Piantadosi & Hill (2022) and Millière & Buckner (2024) counter that Conceptual Role Semantics (inferential relationships inside an abstract conceptual geometry) and structural world-models capture genuine semantic structure even before robotic embodiment.',
    argueAndTeachPlaybook:
      'Pair the Octopus Test with Conceptual Role Semantics so learners see both why pure form lacks external referential grounding and how structuralists fight back.',
    linkedConceptIds: ['ai-symbol-grounding', 'ai-con-vector-grounding', 'ai-con-othello-world-models'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science', 'recent-philosophy'],
    primarySource: 'Emily M. Bender & Alexander Koller, "Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data" (ACL, 2020)',
    recallAnchor: 'Meaning links Form (E) to extralinguistic Intent (I); pure text distributions map E-to-E like an ungrounded cable-tapping octopus.',
  },
  {
    id: 'ai-con-vector-grounding',
    name: 'The Vector Grounding Problem & World-Model Reference',
    tier: 'Expert',
    subfield: SF.SEMANTICS,
    definition:
      'Dimitri Coelho Mollo and Raphaël Millière (2023) updated Harnad’s Symbol Grounding Problem for deep neural networks as the "Vector Grounding Problem": asking when continuous internal activation vectors achieve world-directed referential grounding.',
    intuitiveAnalogy:
      'Replacing dictionary index cards with a high-dimensional geometric map of word similarities still leaves open whether the map’s coordinates are anchored to real physical cities or floating in pure linguistic space.',
    mechanism:
      'Coelho Mollo & Millière distinguish *referential grounding* (world-directed aboutness grounded in causal/historical/teleological relations to extralinguistic entities) from mere *communicative* or *relational* grounding inside vector manifolds—analyzing whether RLHF, tool-use, or multimodal training suffice.',
    nuanceAndEdgeCases:
      'Even text-only models exhibit *parasitic/mediated* reference inherited via human-authored training corpora (much like human testimony), yet direct *autonomous* grounding typically demands causal-world feedback loops (sensorimotor, code execution, or multimodal interaction).',
    argueAndTeachPlaybook:
      'Upgrade classic 1990 symbol grounding for the 2020s: replace "Chinese-Chinese dictionary" with "unanchored cosine-similarity vector manifolds" and evaluate multimodal/tool feedback.',
    linkedConceptIds: ['ai-symbol-grounding', 'ai-con-octopus-form-meaning', 'ai-con-pavlick-compositional-llms'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science', 'recent-philosophy'],
    primarySource: 'Dimitri Coelho Mollo & Raphaël Millière, "The Vector Grounding Problem" (2023/2026)',
    recallAnchor: 'Vector Grounding asks how continuous neural representations—not discrete tokens—earn autonomous referential linkage to the world.',
  },

  // ── 5. Implementation, Substrate Independence & Machine Consciousness (6) ──
  {
    id: 'ai-con-biological-naturalism',
    name: 'Searle’s Biological Naturalism & Simulation-Duplication Gap',
    tier: 'Basic',
    subfield: SF.CONSCIOUSNESS,
    definition:
      'Searle’s positive account holds that consciousness and intentionality are biological phenomena caused by specific lower-level neurobiological processes in brains—meaning formal computer simulation does not duplicate causal biological power.',
    intuitiveAnalogy:
      'A supercomputer weather model accurately simulating a Category 5 hurricane doesn’t blow a single umbrella away inside the server room.',
    mechanism:
      'Searle rejects both Cartesian substance dualism and computational functionalism: mental states are *ontologically subjective* higher-level features of brains (like liquidity is a higher-level feature of $H_2O$ molecules), requiring appropriate causal materials rather than mere abstract syntax.',
    nuanceAndEdgeCases:
      'Searle technically admits *synthetic* non-carbon minds are physically possible in principle *if* an artificial material duplicates the brain’s specific causal powers—what he denies is that *running a formal computer program* constitutes duplicating those causal powers.',
    argueAndTeachPlaybook:
      'Clarify a common misconception: Searle is NOT a dualist, and he allows artificial brains *in principle* if they match causal neurochemistry—just not via syntactic software.',
    linkedConceptIds: ['ai-chinese-room', 'ai-chalmers-qualia', 'ai-con-observer-relative-syntax'],
    linkedSuiteIds: ['philosophy-of-ai', 'philosophy-of-mind', 'neurophilosophy'],
    primarySource: 'John R. Searle, Minds, Brains, and Science (1984) & The Rediscovery of the Mind (1992)',
    recallAnchor: 'Brains cause minds like stomachs digest food—simulating causal syntax leaves the server room bone dry.',
  },
  {
    id: 'ai-con-observer-relative-syntax',
    name: 'Searle’s Observer-Relative Syntax & Wall-WordStar Triviality',
    tier: 'Intermediate',
    subfield: SF.CONSCIOUSNESS,
    definition:
      'In *The Rediscovery of the Mind* (1992), Searle pushed beyond the Chinese Room to argue that computation itself is not intrinsic to objective physics: syntax exists only relative to an observer who assigns binary interpretations to physical voltages.',
    intuitiveAnalogy:
      'There are no little "0" and "1" stamps printed onto electrons in a silicon wire; only engineers treating >3V as "1" and <1V as "0" turn voltage physics into binary syntax.',
    mechanism:
      'If any physical system with rich enough microstates can be mapped by an inventive observer onto any formal program (e.g., Searle’s joke that his office wall implements the WordStar word processor), then "being a digital computer" cannot be an intrinsic, explanatory property of the brain.',
    nuanceAndEdgeCases:
      'Notice the self-undermining hazard Searle’s thesis creates for *cognitive neuroscience*: if computation were purely observer-relative, calling human visual cortex "computational" would be a mere metaphor—motivating Piccinini and Chalmers’s objective implementation accounts.',
    argueAndTeachPlaybook:
      'Show students how Searle’s 1992 critique escalates 1980: instead of "syntax isn’t semantics," 1992 argues "syntax isn’t even *in* physics without observers!"',
    linkedConceptIds: ['ai-con-biological-naturalism', 'ai-con-putnam-triviality-csa', 'ai-con-piccinini-mechanistic'],
    linkedSuiteIds: ['philosophy-of-ai', 'philosophy-of-mind', 'metaphysics'],
    primarySource: 'John R. Searle, "Is the Brain a Digital Computer?" (APA Address, 1990) & The Rediscovery of the Mind (1992)',
    recallAnchor: 'Searle 1992: physics contains voltages, not syntax—without an observer-independent implementation theory, even walls run WordStar.',
  },
  {
    id: 'ai-con-putnam-triviality-csa',
    name: 'Putnam’s Realization Theorem & Chalmers’s Combinatorial State Automata',
    tier: 'Expert',
    subfield: SF.CONSCIOUSNESS,
    definition:
      'Hilary Putnam (1988, Appendix) proved that every ordinary open physical object trivially realizes every inputless finite-state automaton via arbitrary disjunctive state groupings; David Chalmers (1996) neutralized this by requiring Combinatorial State Automata (CSAs) with counterfactual causal fidelity.',
    intuitiveAnalogy:
      'Drawing arbitrary chalk lines across random cloud puffs over five minutes can mimic the letters A-B-C once, yet clouds lack reliable physical causal gearwork that would reliably output D if prompted differently.',
    mechanism:
      'Putnam used the Principle of Noncyclical Behavior (an ordinary rock passes through distinct physical microstates every millisecond) to map arbitrary disjunctions of microstates to FSA states; Chalmers demanded structured *sub-state vectors* and *subjunctive/counterfactual conditionals* across inputs so transitions hold lawfully, not accidentally.',
    nuanceAndEdgeCases:
      'Putnam wasn’t defending pancomputationalism—he constructed his Appendix proof as a *reductio ad absurdum* against his own earlier 1960s machine-state functionalism, alongside semantic externalism and belief holism.',
    argueAndTeachPlaybook:
      'Use this classic one-two punch: Putnam’s triviality proof exposes naive state-mapping; Chalmers’s CSA + counterfactual causation repairs physical computation.',
    linkedConceptIds: ['ai-chalmers-qualia', 'ai-con-observer-relative-syntax', 'ai-con-piccinini-mechanistic'],
    linkedSuiteIds: ['philosophy-of-ai', 'metaphysics', 'philosophy-of-mind'],
    primarySource: 'Hilary Putnam, Representation and Reality (1988, Appendix); David Chalmers, "Does a Rock Implement Every Finite-State Automaton?" (Synthese, 1996)',
    recallAnchor: 'Putnam proved naive FSA mapping lets rocks compute anything; Chalmers’s CSA + counterfactual reliability bars rocks and rescues implementation.',
  },
  {
    id: 'ai-con-piccinini-mechanistic',
    name: 'Piccinini’s Mechanistic Account & Medium-Independent Vehicles',
    tier: 'Expert',
    subfield: SF.CONSCIOUSNESS,
    definition:
      'Gualtiero Piccinini (2015) grounded objective, observer-independent physical computation without semantic assumptions: a physical system computes iff it is a *teleological functional mechanism* whose concrete function is manipulating *medium-independent vehicles* according to rules.',
    intuitiveAnalogy:
      'A mechanical adding machine or biological neural circuit computes objectively because its gears or ion channels are organized for systematic transformations of discrete or analog state-differences—regardless of what material builds them.',
    mechanism:
      'By requiring (1) mechanistic decomposition into functional components and (2) vehicles defined purely by manipulable structural differences (voltage, pulses, beads) rather than specific chemical matter, Piccinini excludes hurricanes and rocks while validating digital, analog, and neural computation alike.',
    nuanceAndEdgeCases:
      'Piccinini separates *computation* (non-semantic, mechanistic processing of medium-independent vehicles) from *representation/intentionality*, allowing cognitive science to identify neural computation objectively before settling semantic content.',
    argueAndTeachPlaybook:
      'Show how Piccinini escapes both Searle’s observer-relativity and Fodor’s "no computation without representation": mechanisms + medium-independent vehicles keep physical computation objective.',
    linkedConceptIds: ['ai-con-observer-relative-syntax', 'ai-con-putnam-triviality-csa', 'ai-con-church-turing-physical'],
    linkedSuiteIds: ['philosophy-of-ai', 'philosophy-of-science', 'neurophilosophy'],
    primarySource: 'Gualtiero Piccinini, Physical Computation: A Mechanistic Account (Oxford University Press, 2015)',
    recallAnchor: 'Mechanistic computation = functional mechanism manipulating medium-independent vehicles—disproving both pancomputationalism and observer-relativity.',
  },
  {
    id: 'ai-con-butlin-long-indicators',
    name: 'Theory-Derived AI Consciousness Indicators (GWT, RPT, HOT, AST)',
    tier: 'Expert',
    subfield: SF.CONSCIOUSNESS,
    definition:
      'Butlin, Long, Elmoznino, Bengio, Birch et al. (2023) established a science-led methodology for assessing AI sentience by translating leading neuroscientific theories of consciousness into testable architectural "indicator properties."',
    intuitiveAnalogy:
      'Just as doctors verify brain activity via structured functional imaging rather than trusting recorded voice playback, researchers audit an AI’s internal workspace and recurrence rather than its polite self-reports.',
    mechanism:
      'Assuming computational functionalism as a working hypothesis, the report distills indicators from Recurrent Processing Theory (algorithmic recurrence), Global Workspace Theory (limited-capacity shared broadcast workspace across specialized modules), Higher-Order Theories (metacognitive monitoring), Attention Schema Theory, and Agency/Embodiment.',
    nuanceAndEdgeCases:
      'While concluding no current system (circa 2023) satisfies enough indicators to be a strong candidate, the authors emphasize no technical barrier prevents building future AI architectures that satisfy nearly all of them—creating dual risks of *under-attributing* real AI sentience and *over-attributing* fake linguistic mimicry.',
    argueAndTeachPlaybook:
      'Contrast "theory-heavy architectural indicators" against both unscientific "vibes/chatbot self-reports" and dogmatic "carbon-only impossibility."',
    linkedConceptIds: ['ai-chalmers-qualia', 'ai-con-llm-consciousness-audit', 'ai-floridi-agency'],
    linkedSuiteIds: ['philosophy-of-ai', 'consciousness-studies', 'ai-ethics'],
    primarySource: 'Patrick Butlin, Robert Long, Eric Elmoznino, Yoshua Bengio, Jonathan Birch et al., "Consciousness in Artificial Intelligence" (2023)',
    recallAnchor: 'Audit internal GWT, RPT, HOT, and agency indicators rather than chatbot confessions: current LLMs score low, future recurrent agents might not.',
  },
  {
    id: 'ai-con-llm-consciousness-audit',
    name: 'Why Current Feedforward Transformers Diverge from Consciousness Criteria',
    tier: 'Advanced',
    subfield: SF.CONSCIOUSNESS,
    definition:
      'David Chalmers (2023) and Butlin-Long indicators identify concrete architectural gaps—stateless single-pass processing, lack of persistent recurrent workspace, and absence of unified embodiment or enduring self-models—casting doubt on consciousness in base LLMs.',
    intuitiveAnalogy:
      'A brilliant novelist freezing into complete amnesia after typing each single word and restarting solely from the written page lacks an enduring continuous stream of inner awareness.',
    mechanism:
      'Standard decoder-only transformers perform a bounded-depth feedforward pass per token without persistent internal recurrent working state between turns (re-reading external context window text instead), lacking global workspace ignition, continuous affective homeostasis, and genuine world-directed agency.',
    nuanceAndEdgeCases:
      'Chalmers stresses these deficits are *contingent architectural features* of 2020s transformers rather than permanent impossibilities for silicon AI: adding persistent memory, recurrent loops, multimodal embodiment, and unified goal-monitoring ("LLM+") could rapidly close the gap.',
    argueAndTeachPlaybook:
      'Explain clearly why a computational functionalist can say "No, current ChatGPT is almost certainly not conscious—and yet future agentic silicon systems could well be."',
    linkedConceptIds: ['ai-chalmers-qualia', 'ai-con-butlin-long-indicators', 'ai-con-shanahan-roleplay'],
    linkedSuiteIds: ['philosophy-of-ai', 'consciousness-studies'],
    primarySource: 'David J. Chalmers, "Could a Large Language Model Be Conscious?" (Boston Review, 2023)',
    recallAnchor: 'Base LLMs lack recurrence, unified workspace, and persistent agency—contingent engineering gaps, not eternal carbon prohibitions.',
  },

  // ── 6. Large Language Models, World Models & Mechanistic Interpretability (6) ──
  {
    id: 'ai-con-winograd-commonsense',
    name: 'Winograd Schemas & Pragmatic Commonsense Disambiguation',
    tier: 'Basic',
    subfield: SF.LLM_INTERP,
    definition:
      'Proposed by Hector Levesque (2012) after Terry Winograd’s famous sentence pair, Winograd Schemas test whether AI resolves ambiguous pronouns whose referent flips completely when a single contrast word alters real-world physics or social causality.',
    intuitiveAnalogy:
      'Switching "The city councilmen refused the demonstrators a permit because *they* feared/advocated violence" preserves identical grammar yet flips who "they" are using social commonsense.',
    mechanism:
      'Designed specifically as a "Turing Test done right" resistant to ELIZA-style deflection, Winograd Schemas defeated 2010s syntactic parsers until large pre-trained transformers began scoring >90%—prompting deeper scrutiny of dataset shortcuts versus genuine reasoning.',
    nuanceAndEdgeCases:
      'Researchers discovered subtle statistical biases in early Winograd benchmarks (leading to harder WinoGrande variants), illustrating Goodhart’s law in AI philosophy: behavioral benchmarks constantly degrade into proxy patterns unless paired with out-of-distribution tests.',
    argueAndTeachPlaybook:
      'Use Winograd pairs to demonstrate why identical syntax can carry opposite real-world reference—and why benchmark saturation prompts mechanistic probing.',
    linkedConceptIds: ['ai-turing-test', 'ai-con-pavlick-compositional-llms', 'ai-con-octopus-form-meaning'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science', 'recent-philosophy'],
    primarySource: 'Hector J. Levesque, Ernest Davis & Leora Morgenstern, "The Winograd Schema Challenge" (KR, 2012)',
    recallAnchor: 'One swapped adjective flips pronoun reference under identical syntax—exposing statistical shortcuts vs. causal world knowledge.',
  },
  {
    id: 'ai-con-shanahan-roleplay',
    name: 'Shanahan’s Role-Play Simulator & Superposition of Personas',
    tier: 'Intermediate',
    subfield: SF.LLM_INTERP,
    definition:
      'Murray Shanahan (2023, 2024) argues we should stop asking what a single underlying LLM "believes" and instead conceptualize an LLM as a probabilistic *role-play simulator* navigating a superposition of diverse human-text personas.',
    intuitiveAnalogy:
      'An improvisational actor channeling hundreds of possible characters from a script archive doesn’t have one secret personal biography behind every improvised scene.',
    mechanism:
      'Pre-training minimizes next-token cross-entropy across myriad authors, genres, and voices; in-context prompting narrows the superposition onto a helpful assistant persona—yet adversarial prompts can collapse the distribution onto wholly inconsistent characters, debunking single-self anthropomorphism.',
    nuanceAndEdgeCases:
      'Even after RLHF fine-tuning promotes a stable "assistant" character, Shanahan notes the underlying model remains fundamentally a conditional simulator rather than an epistemic truth-seeker possessing grounded personal beliefs or unified agency.',
    argueAndTeachPlaybook:
      'When someone asks "Did the AI lie because it knew the truth?", shift them to Shanahan’s role-play lens: it sampled a plausible continuation within a simulated persona rather than harboring deceptive personal intent.',
    linkedConceptIds: ['ai-con-eliza-anthropomorphism', 'ai-floridi-agency', 'ai-con-llm-consciousness-audit'],
    linkedSuiteIds: ['philosophy-of-ai', 'philosophy-of-mind', 'ai-ethics'],
    primarySource: 'Murray Shanahan, "Talking about Large Language Models" (CACM, 2024) & Shanahan, McDonell & Reynolds, "Role Play with Large Language Models" (Nature, 2023)',
    recallAnchor: 'An LLM isn’t one persistent believer—it’s a conditional role-play simulator sampling across a superposition of human personas.',
  },
  {
    id: 'ai-con-othello-world-models',
    name: 'Emergent World Models in Sequence Predictors (Othello-GPT & Space-Time Probes)',
    tier: 'Advanced',
    subfield: SF.LLM_INTERP,
    definition:
      'Mechanistic probing experiments—such as Li et al.’s Othello-GPT (2023), Nanda’s linear board probes, and Gurnee & Tegmark’s spatial/temporal probes (2023)—show auto-regressive transformers can synthesize compressed linear internal models of unseen world states purely from sequence prediction.',
    intuitiveAnalogy:
      'Listening strictly to radio play-by-play moves without ever seeing a chessboard, a clever learner reconstructs an internal 2D picture of the board simply because tracking the hidden state is the simplest way to predict legal moves.',
    mechanism:
      'Causal intervention (editing hidden residual-stream vectors along probed directions for tile color or geographic coordinates) predictably flips the transformer’s downstream move or location predictions, proving those internal models are *causally active*, not decorative epiphenomena.',
    nuanceAndEdgeCases:
      'Philosophers (Millière & Buckner 2024) note a crucial caveat: structured board/geographic representations in constrained domains do not magically eliminate open-world hallucinations or establish full physical embodiment, yet they refute simplistic claims that next-token predictors *only* memorize surface bigrams.',
    argueAndTeachPlaybook:
      'Distinguish mere *correlational decoding* from *causal activation intervention*: intervention proved Othello-GPT actually uses its internal board map to compute next moves.',
    linkedConceptIds: ['ai-con-buckner-empiricism', 'ai-con-octopus-form-meaning', 'ai-con-superposition-polysemanticity'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science', 'philosophy-of-science'],
    primarySource: 'Kenneth Li et al. (ICLR, 2023); Wes Gurnee & Max Tegmark (2023/2024); Raphaël Millière & Cameron Buckner (2024)',
    recallAnchor: 'Predicting sequences compresses complexity via hidden state-tracking—yields causally active linear board, space, and time maps.',
  },
  {
    id: 'ai-con-superposition-polysemanticity',
    name: 'Superposition, Polysemantic Neurons & Sparse Autoencoders',
    tier: 'Expert',
    subfield: SF.LLM_INTERP,
    definition:
      'Elhage, Olah et al. (2022) explained why individual neurons frequently fire for unrelated concepts (*polysemanticity*): neural networks pack far more sparse independent features than geometric dimensions via nearly orthogonal linear *superposition*.',
    intuitiveAnalogy:
      'Squeezing five distinct conversation lines onto three shared telephone wires works if callers rarely speak simultaneously—and nonlinear filters clean out small cross-talk interference.',
    mechanism:
      'Because natural concepts occur sparsely in any given input, storing $M \\gg d$ features as nearly orthogonal vectors in a $d$-dimensional residual stream creates sharp phase transitions governed by feature importance and sparsity; sparse autoencoders (dictionary learning) reverse-project activations into wider overcomplete bases to recover monosemantic features.',
    nuanceAndEdgeCases:
      'Superposition undercuts naive localist philosophy ("one neuron = one concept") and explains why inspecting raw neurons fails interpretability—forcing mechanistic scientists to extract distributed linear *directions* rather than single-neuron units.',
    argueAndTeachPlaybook:
      'Use superposition to bridge geometry and philosophy of mind: distributed representations can encode crisp, decomposable features without human-tidy one-neuron-one-word localization.',
    linkedConceptIds: ['ai-con-othello-world-models', 'ai-con-grokking-phase-transitions', 'ai-con-humphreys-opacity'],
    linkedSuiteIds: ['philosophy-of-ai', 'neurophilosophy', 'philosophy-of-science'],
    primarySource: 'Nelson Elhage, Chris Olah et al., "Toy Models of Superposition" (2022); Chris Olah et al., "Zoom In" (Distill, 2020)',
    recallAnchor: 'Polysemantic neurons hide sparse features packed in nearly orthogonal linear superposition—unpacked by sparse dictionary learning.',
  },
  {
    id: 'ai-con-grokking-phase-transitions',
    name: 'Grokking, Circuit Emergence & Mechanistic Reverse-Engineering',
    tier: 'Expert',
    subfield: SF.LLM_INTERP,
    definition:
      '"Grokking" (Power et al. 2022; Nanda et al. 2023) reveals sudden delayed generalization long after 100% training memorization, explained mechanistically as weight decay slowly dismantling rote lookup circuits in favor of compact algorithmic circuits.',
    intuitiveAnalogy:
      'A student initially passes drills by memorizing specific quiz answers, then suddenly grasps the underlying modular arithmetic rule weeks later—and stops needing flashcards once simple elegance beats rote storage.',
    mechanism:
      'Neel Nanda et al. (2023) used Fourier analysis and ablation "progress measures" on modular addition transformers to watch clean trigonometric calculation circuits silently form and overtake memorization weights across training epochs.',
    nuanceAndEdgeCases:
      'Grokking demonstrates philosophically why training-loss curves alone hide sharp internal mechanistic phase transitions—two networks with identical 100% training accuracy can house completely different computational algorithms (lookup vs. structured circuit).',
    argueAndTeachPlaybook:
      'Connect grokking directly back to Ned Block’s Blockhead vs. real reasoning: weight regularization physically drives a network from Blockhead memorization to genuine generalizable circuits.',
    linkedConceptIds: ['ai-con-blockhead-psychologism', 'ai-con-superposition-polysemanticity', 'ai-con-othello-world-models'],
    linkedSuiteIds: ['philosophy-of-ai', 'philosophy-of-science', 'cognitive-science'],
    primarySource: 'Neel Nanda et al., "Progress Measures for Grokking via Mechanistic Interpretability" (ICLR, 2023)',
    recallAnchor: 'Grokking catches a neural net shifting mid-training from Blockhead memorization circuits to compact Fourier algorithms.',
  },
  {
    id: 'ai-con-pavlick-compositional-llms',
    name: 'Compositional Generalization & Structural Abstraction in LLMs',
    tier: 'Advanced',
    subfield: SF.LLM_INTERP,
    definition:
      'Work by Ellie Pavlick (2023) and Millière & Buckner (2024) reassesses classic Fodorian anti-connectionist critiques in light of transformers that exhibit emergent compositional reasoning, syntactic structure, and context-sensitive conceptual abstraction.',
    intuitiveAnalogy:
      'Whereas early 1980s networks broke on unseen word swaps, modern transformers acquire reusable internal attention circuits ("induction heads" and syntactic projections) that generalize zero-shot across novel structural templates.',
    mechanism:
      'Pavlick argues debates must examine internal causal representations—whether transformers encode abstract linguistic hierarchies and relational structure—rather than judging purely from cherry-picked failures or hyped leaderboard scores.',
    nuanceAndEdgeCases:
      'Yet neural compositionality remains *graded and uneven*: performance still drops on deeply nested recursion or adversarial prompt perturbations compared to formal compilers, keeping neuro-symbolic debates vibrant.',
    argueAndTeachPlaybook:
      'Avoid both extremes ("LLMs have zero compositionality" vs. "LLMs solved Fodor completely"): emphasize empirical probe evidence alongside persistent recursive fragility.',
    linkedConceptIds: ['ai-con-fodor-lot-modularity', 'ai-con-marcus-hybrid-algebraic', 'ai-con-vector-grounding'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science', 'recent-philosophy'],
    primarySource: 'Ellie Pavlick, "Symbols and Grounding in Large Language Models" (Phil. Trans. R. Soc. A, 2023); Millière & Buckner (2024)',
    recallAnchor: 'Pavlick & Millière-Buckner: probe internal causal structure rather than surface chat scores to map partial neural compositionality.',
  },

  // ── 7. Artificial Agency, Machine Epistemology & Human-AI Synergy (5) ──
  {
    id: 'ai-con-boden-creativity-triad',
    name: 'Boden’s Combinational, Exploratory & Transformational Creativity',
    tier: 'Basic',
    subfield: SF.AGENCY_SYNERGY,
    definition:
      'Margaret Boden (1990) answered Lady Lovelace’s Objection by distinguishing *P-creativity* (novel to the individual) from *H-creativity* (historically new) and classifying generative breakthroughs as combinational, exploratory, or transformational.',
    intuitiveAnalogy:
      'Mixing jazz and classical chords is *combinational*; discovering an unplayed masterpiece inside strict 12-tone rules is *exploratory*; changing musical rules altogether—like inventing atonal serialism—is *transformational*.',
    mechanism:
      'Generative rules define a "conceptual space": combinatorial systems recombine familiar motifs, exploratory systems search neglected regions inside existing rules (like AlphaGo’s Move 37), and evolutionary/meta-learning systems transform the defining generative constraints themselves.',
    nuanceAndEdgeCases:
      'Boden reminds critics that *evaluation*—judging which surprising variations are valuable rather than absurd noise—remains the hardest part of creative agency, often distinguishing human artistic judgment from raw stochastic generation.',
    argueAndTeachPlaybook:
      'Always clarify P-creativity vs. H-creativity and show why transformational creativity directly tests whether machines can change their own rule-space.',
    linkedConceptIds: ['ai-con-lovelace-note-g', 'ai-floridi-agency', 'ai-con-smith-reckoning-judgment'],
    linkedSuiteIds: ['philosophy-of-ai', 'aesthetics', 'emerging-philosophy'],
    primarySource: 'Margaret A. Boden, The Creative Mind: Myths and Mechanisms (1990)',
    recallAnchor: 'Combinational blends, Exploratory searches within rules, Transformational alters the rule-space itself.',
  },
  {
    id: 'ai-con-moor-ethical-agents',
    name: 'James Moor’s Four-Tier Taxonomy of Ethical Agency',
    tier: 'Intermediate',
    subfield: SF.AGENCY_SYNERGY,
    definition:
      'James Moor (2006) mapped four ascending tiers of machine ethical status—ethical impact agents, implicit ethical agents, explicit ethical agents, and full ethical agents—preventing false equivalence between safe software and moral persons.',
    intuitiveAnalogy:
      'A robotic surgical scalpel (ethical impact), an ATM programmed not to shortchange cash (implicit), an autonomous triage planner weighing fairness rules (explicit), and an adult human deliberating with conscience (full).',
    mechanism:
      'Implicit agents constrain action safely by design; explicit agents symbolically represent and reason over ethical principles in novel conflicts; full ethical agents additionally possess consciousness, intentionality, and free will grounding moral desert.',
    nuanceAndEdgeCases:
      'Moor argued engineers need *explicit* ethical agents where contexts are too unpredictable for pre-coded implicit rules, while remaining deeply agnostic about whether machines will ever (or should) attain *full* ethical personhood.',
    argueAndTeachPlaybook:
      'Deploy Moor’s 4-tier ladder whenever debates collapse into "Either AI is a toaster or a human citizen"—most real AI sits squarely at Tier 2 or Tier 3.',
    linkedConceptIds: ['ai-floridi-agency', 'ai-con-smith-reckoning-judgment', 'ai-con-butlin-long-indicators'],
    linkedSuiteIds: ['philosophy-of-ai', 'ai-ethics', 'ethics'],
    primarySource: 'James H. Moor, "The Nature, Importance, and Difficulty of Machine Ethics" (IEEE Intelligent Systems, 2006)',
    recallAnchor: 'Impact -> Implicit (hard-coded safety) -> Explicit (principle-reasoning) -> Full (conscious, intentional moral persons).',
  },
  {
    id: 'ai-con-humphreys-opacity',
    name: 'Essential Epistemic Opacity & Computational Reliabilism',
    tier: 'Advanced',
    subfield: SF.AGENCY_SYNERGY,
    definition:
      'Paul Humphreys (2004, 2009) showed computational science and neural AI introduce *essential epistemic opacity*: even with zero trade secrecy, no human investigator can inspect all justificatory steps linking parameters to outputs.',
    intuitiveAnalogy:
      'Handing you the full 100-billion-weight open-source blueprint of a neural net gives legal transparency without epistemic surveyability—like handing a biologist every atomic coordinate of a whale.',
    mechanism:
      'Surpassing human "anthropocentric epistemology," computational instruments act as "epistemic enhancers" justified not by step-by-step Cartesian deduction, but by *computational reliabilism* (Durán & Formanek 2018): rigorous validation, calibration, robustness, and empirical convergence.',
    nuanceAndEdgeCases:
      'Crucially, Humphreys warns against *epistemic anthropocentrism* (demanding every valid scientific instrument think like a human blackboard proof) while still insisting reliabilist safeguards against silent distributional failure.',
    argueAndTeachPlaybook:
      'Separate *proprietary corporate secrecy* from *essential cognitive opacity*—open-sourcing weights alone never solves essential opacity.',
    linkedConceptIds: ['ai-con-superposition-polysemanticity', 'ai-con-smith-reckoning-judgment', 'ai-con-clark-extended-synergy'],
    linkedSuiteIds: ['philosophy-of-ai', 'epistemology', 'philosophy-of-science'],
    primarySource: 'Paul Humphreys, Extending Ourselves (2004) & "The Philosophical Novelty of Computer Simulation Methods" (2009); Durán & Formanek (2018)',
    recallAnchor: 'Open-source weights ≠ human understanding: essential opacity demands reliabilist verification over Cartesian step-audits.',
  },
  {
    id: 'ai-con-smith-reckoning-judgment',
    name: 'Brian Cantwell Smith’s Divide: Computational Reckoning vs. Judgment',
    tier: 'Advanced',
    subfield: SF.AGENCY_SYNERGY,
    definition:
      'Brian Cantwell Smith (2019) draws a sharp philosophical boundary between *reckoning*—calculative, pattern-optimizing manipulation of formal models—and *judgment*, which commits normatively to real-world truth, relevance, and accountability.',
    intuitiveAnalogy:
      'An actuarial spreadsheet calculates mortality risk flawlessly (*reckoning*); a physician looking a patient in the eye and deciding when a statistical threshold fails this unique human life exercises *judgment*.',
    mechanism:
      'Smith traces "First-Wave" GOFAI and "Second-Wave" deep learning alike to the *reckoning* side of the divide: both optimize formal structures relative to fixed encodings without taking existential, ontological responsibility for whether their representations match an open-ended world.',
    nuanceAndEdgeCases:
      'Smith warns not merely that AI fails judgment today, but that over-deferring to fast computational reckoning tempts human institutions to *downgrade the very meaning of intelligence* down to mere reckoning.',
    argueAndTeachPlaybook:
      'Use Smith’s Reckoning vs. Judgment to critique "AGI by scaling" claims without belittling AI’s real mathematical power.',
    linkedConceptIds: ['ai-floridi-agency', 'ai-con-humphreys-opacity', 'ai-con-moor-ethical-agents'],
    linkedSuiteIds: ['philosophy-of-ai', 'ai-ethics', 'epistemology'],
    primarySource: 'Brian Cantwell Smith, The Promise of Artificial Intelligence: Reckoning and Judgment (MIT Press, 2019)',
    recallAnchor: 'GOFAI and deep learning master formal *reckoning*; authentic world-registered, accountable *judgment* stays distinctly human.',
  },
  {
    id: 'ai-con-clark-extended-synergy',
    name: 'Natural-Born Cyborgs, Cognitive Scaffolding & Human-AI Synergy',
    tier: 'Expert',
    subfield: SF.AGENCY_SYNERGY,
    definition:
      'Building on Andy Clark and David Chalmers’s Extended Mind (1998) and Clark’s *Natural-Born Cyborgs* (2003) / *Supersizing the Mind* (2008), theorists examine when tightly coupled AI systems genuinely extend human cognition versus causing epistemic deskilling.',
    intuitiveAnalogy:
      'A jazz musician’s saxophone isn’t an alien competitor replacing musical thought—it is coupled motor-acoustic scaffolding that unlocks musical ideas unreachable by bare humming.',
    mechanism:
      'Under Clark & Chalmers’s "glue and trust" criteria (reliability, accessibility, automatic endorsement upon retrieval), tightly integrated external AI loops can become constitutive cognitive resources—provided human agency preserves critical scrutiny against algorithmic manipulation ("epistemic hijacking").',
    nuanceAndEdgeCases:
      'Philosophers like Karina Vold and Luciano Floridi (2023) caution that *generative LLMs* violate naive automatic-endorsement trust conditions whenever unchecked hallucinations bypass verification—requiring "cognitive friction" and verified human-in-the-loop workflows.',
    argueAndTeachPlaybook:
      'Test any human-AI workflow against Clark’s parity criteria AND Floridi’s human-AI complementarity: ask whether the tool deepens human judgment or induces silent passive atrophy.',
    linkedConceptIds: ['ai-floridi-agency', 'ai-con-enactive-dynamic-ai', 'ai-con-smith-reckoning-judgment'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science', 'philosophy-of-technology'],
    primarySource: 'Andy Clark, Natural-Born Cyborgs (2003) & Supersizing the Mind (2008); Luciano Floridi (2023)',
    recallAnchor: 'Natural-born cyborgs extend mind through reliable scaffolding—but AI hallucinations require critical friction, not blind endorsement.',
  },
];
