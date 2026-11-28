import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const questionsPart1: ExamQuestion[] = [
  // =========================================================================
  // SET II (Q51–Q100): 10 Basic, 13 Intermediate, 14 Advanced, 13 Expert
  // =========================================================================
  {
    id: 'ai-q51',
    number: 51,
    tier: 'Basic',
    subfield: SF.COMPUTABILITY,
    topic: 'McCulloch-Pitts Threshold Neurons',
    sourceAnchor: 'Warren S. McCulloch & Walter Pitts, "A Logical Calculus of the Ideas Immanent in Nervous Activity" (1943)',
    stem: 'What landmark theoretical bridge did Warren McCulloch and Walter Pitts establish in their 1943 paper on idealized neural nets?',
    options: [
      'They showed that networks of simple binary threshold units could compute any propositional logic expression, linking brain physiology to formal logic and Turing computability',
      'They discovered backpropagation through continuous multilayer weights and trained the first digital computer to recognize handwritten digits',
      'They proved mathematically that biological neurons operate on continuous quantum gravity rather than discrete pulses',
      'They introduced the Turing Test to replace physiological investigation of the cerebral cortex',
    ],
    correctIndex: 0,
    correctExplanation:
      'McCulloch and Pitts (1943) modeled idealized neurons as binary all-or-none threshold gates with excitatory and inhibitory inputs, proving that nets of such units can realize arbitrary logical functions and (given a tape) achieve Turing-equivalent computation. This unified early neurophysiology, mathematical logic, and computer architecture.',
    teachingTakeaway:
      'McCulloch-Pitts neurons sit at the shared root of both symbolic AI (logic gates) and neural networks (threshold units).',
    distractorAnalysis: {
      1: {
        trapName: 'Anachronistic Deep Learning Attribution',
        whyTempting: 'McCulloch-Pitts are called neural networks, so students project modern backpropagation onto 1943.',
        refutation: 'Their units had fixed binary thresholds and lacked gradient-based learning algorithms like backpropagation, which arrived decades later.',
      },
      2: {
        trapName: 'Penrose Retrojection',
        whyTempting: 'Both discuss neurons and non-obvious physical computation.',
        refutation: 'McCulloch and Pitts argued the exact opposite: that the all-or-none character of nervous activity makes neural computation fundamentally propositional and discrete.',
      },
      3: {
        trapName: 'Turing Attribution Confusion',
        whyTempting: 'Turing and McCulloch-Pitts both belong to the 1940s foundations of AI.',
        refutation: 'Turing proposed the Imitation Game in 1950; McCulloch and Pitts focused on formalizing nervous activity in 1943.',
      },
    },
  },
  {
    id: 'ai-q52',
    number: 52,
    tier: 'Basic',
    subfield: SF.COMPUTABILITY,
    topic: 'Turing’s 1948 Unorganized Machines',
    sourceAnchor: 'Alan M. Turing, "Intelligent Machinery" (NPL Report, 1948)',
    stem: 'In his unpublished 1948 NPL report "Intelligent Machinery," what kind of architecture were Turing’s "B-type unorganized machines"?',
    options: [
      'Randomly connected networks of simple logic-gate nodes whose connections could be selectively modified via "pleasure-pain" reinforcement signals',
      'Hand-coded expert systems built exclusively from Aristotelian syllogisms and natural-language dictionaries',
      'Analog hydraulic pipes powered by steam governors without discrete digital states',
      'Lookup tables pre-populated with every possible English conversation up to one hour in length',
    ],
    correctIndex: 0,
    correctExplanation:
      'Two years before his famous 1950 paper, Turing (1948) proposed A-type and B-type unorganized machines: randomly wired nets of two-input NAND-like gates with modifiable interference switches trained by "pleasure" and "pain" signals—an explicit early precursor to neural networks and reinforcement learning.',
    teachingTakeaway:
      'Turing did not advocate only rigid hand-coded rules; in 1948 he literally invented trainable connectionist networks.',
    distractorAnalysis: {
      1: {
        trapName: 'GOFAI Stereotype of Turing',
        whyTempting: 'Standard textbooks often pit Turing’s symbolic formalism against later neural nets.',
        refutation: 'While Turing worked on symbolic chess and logic, his 1948 B-type machines explicitly explored randomly initialized neural-style learning nets.',
      },
      2: {
        trapName: 'Dynamical Systems Conflation',
        whyTempting: 'Early cybernetics sometimes used analog feedback devices.',
        refutation: 'B-type unorganized machines were discrete two-state digital logic networks, not continuous hydraulic governors.',
      },
      3: {
        trapName: 'Blockhead Retrojection',
        whyTempting: 'Both involve brute-force computational structures in philosophy of AI.',
        refutation: 'Lookup-tree machines are Ned Block’s 1981 thought experiment, the exact opposite of a compact trainable network.',
      },
    },
  },
  {
    id: 'ai-q53',
    number: 53,
    tier: 'Intermediate',
    subfield: SF.COMPUTABILITY,
    topic: 'Universal Turing Machine',
    sourceAnchor: 'Alan M. Turing, "On Computable Numbers" (1936)',
    stem: 'Why was Turing’s 1936 invention of the Universal Turing Machine (UTM) foundational for both stored-program computing and later AI claims about multiple realizability?',
    options: [
      'It proved a single fixed machine can simulate any specialized algorithm simply by reading that algorithm’s description encoded as symbols on its tape',
      'It demonstrated that every mathematical theorem in arithmetic can be decided mechanically in finite time',
      'It showed that physical hardware properties determine which algorithms can ever be represented in nature',
      'It eliminated the distinction between hardware reliability and infinite memory capacity',
    ],
    correctIndex: 0,
    correctExplanation:
      'A Universal Turing Machine treats programs as data on its tape, interpreting and executing the transition rules of any special-purpose Turing machine. Philosophically, this makes software independent of building bespoke hardware for each task and inspires functionalist claims that intelligence is substrate-neutral software.',
    teachingTakeaway:
      'Program-as-data universality is the mathematical ancestor of "mind as software running on brain or silicon hardware."',
    distractorAnalysis: {
      1: {
        trapName: 'Reversing the Entscheidungsproblem Verdict',
        whyTempting: 'Students remember Turing’s 1936 paper addressed Hilbert’s decision problem and assume he solved it positively.',
        refutation: 'Turing answered the Entscheidungsproblem negatively: no machine can decide arbitrary first-order validity or halting.',
      },
      2: {
        trapName: 'Hardware Determinism Inversion',
        whyTempting: 'Real hardware limits speed and memory in practice.',
        refutation: 'Universality abstracts away bespoke hardware: one fixed universal mechanism simulates any formal algorithm.',
      },
      3: {
        trapName: 'Ignoring Idealized Tape Assumptions',
        whyTempting: 'UTM universality feels all-powerful.',
        refutation: 'A UTM explicitly assumes an unbounded tape and error-free discrete steps; it does not eliminate physical resource limits.',
      },
    },
  },
  {
    id: 'ai-q54',
    number: 54,
    tier: 'Intermediate',
    subfield: SF.COMPUTABILITY,
    topic: 'Physical Church-Turing Thesis',
    sourceAnchor: 'Alan M. Turing (1936) & B. Jack Copeland, "Hypercomputation" (2002)',
    stem: 'What distinguishes the *Physical Church-Turing Thesis* from the original *Mathematical Church-Turing Thesis*?',
    options: [
      'The physical version asserts an empirical claim—that no physically realizable system in our universe can compute functions beyond Turing-computable ones—whereas the mathematical version characterizes intuitive effective procedures',
      'The physical version restricts computation to biological neurons, whereas the mathematical version applies only to silicon chips',
      'The mathematical version has been experimentally disproven by quantum computers, whereas the physical version remains an unprovable axiom of arithmetic',
      'The physical version deals solely with memory storage speed, whereas the mathematical version concerns battery efficiency',
    ],
    correctIndex: 0,
    correctExplanation:
      'The standard Church-Turing Thesis is a conceptual/mathematical thesis equating intuitively "effectively calculable" functions with Turing-computable functions. The Physical Church-Turing Thesis (often invoked to claim the brain must be a Turing machine) goes much further, asserting an empirical law about what physical nature itself can compute.',
    teachingTakeaway:
      'A conceptual equivalence in pure mathematics cannot by itself settle an empirical question about physics or neurobiology.',
    distractorAnalysis: {
      1: {
        trapName: 'Substrate Chauvinism',
        whyTempting: 'Both "physical" and "biological" sound concrete compared to pure math.',
        refutation: 'The Physical Church-Turing Thesis covers all physical systems—stars, fluids, silicon, and brains alike.',
      },
      2: {
        trapName: 'Quantum Super-Turing Myth',
        whyTempting: 'Quantum speedup is frequently confused with super-Turing computability.',
        refutation: 'Standard quantum computers change computational *complexity* (speed), not *computability*—a Turing machine can simulate a quantum computer slowly.',
      },
      3: {
        trapName: 'Engineering Trivialization',
        whyTempting: 'Hardware engineers worry about speed and power.',
        refutation: 'Computability concerns what functions can be computed in principle regardless of clock speed or energy.',
      },
    },
  },
  {
    id: 'ai-q55',
    number: 55,
    tier: 'Advanced',
    subfield: SF.COMPUTABILITY,
    topic: 'Halting Proof by Diagonalization',
    sourceAnchor: 'Alan M. Turing, "On Computable Numbers" (1936)',
    stem: 'How does Turing’s diagonalization proof establish that no general algorithm can solve the Halting Problem?',
    options: [
      'By showing that if a universal halt-decider H existed, a wrapper program D could run H on D’s own code and deliberately do the opposite (loop if H says halt, halt if H says loop), generating a logical contradiction',
      'By demonstrating that physical silicon transistors degrade thermodynamically before finishing loops longer than 10^80 steps',
      'By proving that natural languages are too ambiguous to translate into binary machine tape instructions',
      'By showing that every computer program requires an external human programmer to press a start key',
    ],
    correctIndex: 0,
    correctExplanation:
      'Suppose a Turing machine H(p, x) always halts and outputs true iff program p halts on input x. Construct D(p) which calls H(p, p): if H predicts halting, D enters an infinite loop; if H predicts looping, D halts immediately. Evaluating D(D) forces H(D, D) to be wrong either way—proving no such decider H exists.',
    teachingTakeaway:
      'Self-reference + negation makes universal behavioral prediction impossible from inside the formal system.',
    distractorAnalysis: {
      1: {
        trapName: 'Thermodynamic/Hardware Confound',
        whyTempting: 'Physical machines do eventually wear out.',
        refutation: 'Turing’s impossibility result holds mathematically even for idealized machines with infinite time and zero hardware failure.',
      },
      2: {
        trapName: 'Linguistic Ambiguity Confound',
        whyTempting: 'Translation problems often frustrate NLP systems.',
        refutation: 'The Halting Problem arises inside completely precise, unambiguous formal instruction tables.',
      },
      3: {
        trapName: 'Lovelace Initiation Confusion',
        whyTempting: 'Echoes Lovelace’s point about machines needing orders.',
        refutation: 'Even once a Turing machine starts autonomously, no algorithm can decide all halting behaviors.',
      },
    },
  },
  {
    id: 'ai-q56',
    number: 56,
    tier: 'Advanced',
    subfield: SF.EMBODIED,
    topic: 'Dreyfus’s Five-Stage Skill Model',
    sourceAnchor: 'Hubert L. Dreyfus & Stuart E. Dreyfus, Mind Over Machine (1986)',
    stem: 'In Hubert and Stuart Dreyfus’s five-stage skill acquisition model, what marks the transition from *Competence* to *Proficiency* and *Expertise*?',
    options: [
      'Moving away from detached, analytical rule-following and explicit decision trees toward immediate, holistic situational pattern recognition and intuitive "absorbed coping"',
      'Memorizing an exponentially larger lookup table of explicit IF-THEN production rules until search speed matches intuition',
      'Replacing embodied sensory feedback with pure symbolic predicate calculus stored in declarative memory',
      'Eliminating emotional stakes so the agent can calculate expected utility detached from consequences',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dreyfus and Dreyfus trace skill through Novice, Advanced Beginner, Competence, Proficiency, and Expertise. While novices rely on context-free rules and competent performers still detach to pick plans analytically, proficient and expert agents immediately *see* what is salient and respond fluidly without deliberative rule-application.',
    teachingTakeaway:
      'If expert mastery outgrows explicit rules, then expert systems built solely out of explicit rules plateau at competence.',
    distractorAnalysis: {
      1: {
        trapName: 'Compiled-Rules Reductionism',
        whyTempting: 'GOFAI defenders argued that expertise is just "compiled" unconscious rules.',
        refutation: 'Dreyfus explicitly rejected that expertise is unconscious rule-lookup, arguing instead for holistic perceptual salience shaped by lived experience.',
      },
      2: {
        trapName: 'Reversed Progression',
        whyTempting: 'People often equate higher intellect with more abstract logic.',
        refutation: 'For Dreyfus, abstraction characterizes *novice* and *competent* stages; mastery returns to embodied situational immediacy.',
      },
      3: {
        trapName: 'Hyper-Rationalist Detachment',
        whyTempting: 'Utility maximization sounds sophisticated.',
        refutation: 'Dreyfus argued that emotional investment at the Competent stage—feeling joy or regret over outcomes—is essential to cement holistic intuitive salience.',
      },
    },
  },
  {
    id: 'ai-q57',
    number: 57,
    tier: 'Expert',
    subfield: SF.COMPUTABILITY,
    topic: 'Hypercomputation & Physical Noise',
    sourceAnchor: 'B. Jack Copeland, "Hypercomputation" (Minds and Machines, 2002)',
    stem: 'What standard physical and epistemological objection challenges proposals for *hypercomputation* (e.g., analog computers exploiting real-valued uncomputable constants or Malament-Hogarth spacetimes)?',
    options: [
      'Extracting non-Turing power from continuous physical quantities typically requires infinite precision measurement or noise-free stability, which quantum limits, thermal noise, and infinite-energy singularities threaten to collapse back to finite Turing-approximable precision',
      'The Church-Turing Thesis was proven as a law of general relativity by Alan Turing in 1950, making hypercomputation logically impossible',
      'No mathematical function outside the class of Turing-computable functions can even be defined in set theory',
      'Hypercomputers would be slower than ordinary silicon CPUs on sorting tasks, proving they cannot compute non-recursive functions',
    ],
    correctIndex: 0,
    correctExplanation:
      'While hypercomputation models (like BSS real machines, Zeno/accelerating Turing machines, or Malament-Hogarth relativistic computers) are mathematically coherent, physical realizability faces severe barriers: thermal/quantum noise destroys infinite-precision real values, and infinite accelerations require unbounded energy or naked singularities.',
    teachingTakeaway:
      'Distinguish mathematical coherence of super-Turing models from whether physical noise lets us extract infinite precision from nature.',
    distractorAnalysis: {
      1: {
        trapName: 'Conflating Mathematical Thesis with Physics',
        whyTempting: 'People treat the Church-Turing Thesis as a physical impossibility theorem.',
        refutation: 'Turing (1936, 1950) did not prove a theorem of general relativity; the Physical Church-Turing Thesis remains an empirical hypothesis.',
      },
      2: {
        trapName: 'Cantor Diagonal Denial',
        whyTempting: 'Turing-computable functions seem all-encompassing.',
        refutation: 'By cardinality (countably many Turing machines vs. uncountably many functions on naturals), almost all mathematically definable functions are uncomputable.',
      },
      3: {
        trapName: 'Complexity vs. Computability Mix-up',
        whyTempting: 'Students conflate asymptotic speed with what functions are computable at all.',
        refutation: 'Sorting speed is a complexity question; hypercomputation asks whether non-computable functions (like the Halting oracle) can be evaluated.',
      },
    },
  },
  {
    id: 'ai-q58',
    number: 58,
    tier: 'Basic',
    subfield: SF.EMBODIED,
    topic: 'Brooks’s Subsumption Architecture',
    sourceAnchor: 'Rodney A. Brooks, "Intelligence Without Representation" (Artificial Intelligence, 1991)',
    stem: 'What radical architectural shift did Rodney Brooks champion in his 1991 paper "Intelligence Without Representation"?',
    options: [
      'Building layered sensor-to-actuator behavior modules ("subsumption architecture") that use "the world as its own best model" instead of maintaining a centralized symbolic representation and planner',
      'Encoding an exhaustive encyclopedic knowledge base of commonsense facts in first-order logic before letting a robot move',
      'Training 100-billion-parameter autoregressive transformers exclusively on internet text to control legged robots',
      'Abandoning robotics entirely in favor of pure theorem-proving in abstract chess endgames',
    ],
    correctIndex: 0,
    correctExplanation:
      'Brooks rejected the classical Sense-Model-Plan-Act pipeline, where robots got stuck updating brittle internal world models. His subsumption architecture wired parallel task-achieving layers directly from sensors to motors, allowing higher layers (e.g., explore) to subsume lower layers (e.g., avoid obstacles) without central symbolic models.',
    teachingTakeaway:
      '"The world is its own best model": physical coupling can replace costly symbolic world-reconstruction for insect-level robotics.',
    distractorAnalysis: {
      1: {
        trapName: 'Describing the Exact Rival (Cyc/GOFAI)',
        whyTempting: 'Encyclopedic logic was the dominant 1980s strategy Brooks attacked.',
        refutation: 'That describes projects like Doug Lenat’s Cyc or Shakey’s STRIPS planner—precisely the paradigm Brooks called a dead end for embodied robots.',
      },
      2: {
        trapName: 'LLM Anachronism',
        whyTempting: 'Modern VLA robotics pairs transformers with robots.',
        refutation: 'Brooks wrote in 1991 about reactive insect-like hardware creatures (Genghis, Herbert), decades before large transformers.',
      },
      3: {
        trapName: 'Reversing Embodied AI',
        whyTempting: 'Chess was famous in classic AI.',
        refutation: 'Brooks argued that focusing on chess and abstract reasoning blinded AI to the much harder evolutionary feat of moving around a messy physical room.',
      },
    },
  },
  {
    id: 'ai-q59',
    number: 59,
    tier: 'Basic',
    subfield: SF.SEMANTICS,
    topic: 'The ELIZA Effect',
    sourceAnchor: 'Joseph Weizenbaum, Computer Power and Human Reason (1976)',
    stem: 'What phenomenon did Joseph Weizenbaum diagnose as the "ELIZA effect" after observing users interact with his 1966 Rogerian-therapist script?',
    options: [
      'Humans’ powerful tendency to project genuine understanding, empathy, and inner mental life onto simple symbolic pattern-matching software based on superficial linguistic fluency',
      'A hardware failure in early 1960s mainframes caused by recursive reflection rules',
      'The empirical discovery that simple keyword-substitution bots actually develop intrinsic intentionality over long conversations',
      'A psychological therapy technique proven more effective than trained human clinicians',
    ],
    correctIndex: 0,
    correctExplanation:
      'Weizenbaum’s ELIZA used tiny pattern-matching templates (turning "I feel sad about my father" into "Tell me more about your father") with zero semantic comprehension. Yet even people who knew how simple the code was—including his own secretary—asked him to leave the room for privacy, revealing how easily fluency triggers anthropomorphic projection.',
    teachingTakeaway:
      'Linguistic surface plausibility recruits human theory-of-mind reflexes far faster than actual machine understanding grows.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Technical Bug',
        whyTempting: 'Terms ending in "effect" sometimes sound like software glitches.',
        refutation: 'The ELIZA effect is a cognitive bias in human observers, not a bug in LISP or SLIP code.',
      },
      2: {
        trapName: 'Conflating Projection with Real Emergence',
        whyTempting: 'Modern users sometimes wonder if chatbots truly awaken over long context windows.',
        refutation: 'Weizenbaum was horrified precisely because ELIZA had zero internal understanding despite users attributing deep empathy to it.',
      },
      3: {
        trapName: 'Misreading Weizenbaum’s Ethical Stance',
        whyTempting: 'Some psychiatrists initially praised ELIZA as a scalable clinical tool.',
        refutation: 'Weizenbaum wrote *Computer Power and Human Reason* specifically to condemn replacing human care and judgment with unfeeling machines.',
      },
    },
  },
  {
    id: 'ai-q60',
    number: 60,
    tier: 'Intermediate',
    subfield: SF.EMBODIED,
    topic: 'Narrow vs. Broad Frame Problem',
    sourceAnchor: 'Daniel C. Dennett, "Cognitive Wheels" (1984) & Hubert Dreyfus, What Computers Still Can’t Do (1992)',
    stem: 'How do philosophers distinguish the *narrow logical Frame Problem* in AI from the *broad epistemological Frame/Relevance Problem*?',
    options: [
      'The narrow problem concerns compactly representing which facts remain unchanged after an action without explicit "frame axioms" for every non-effect; the broad problem concerns how an agent holistically identifies which beliefs are relevant in an open-ended real world without exhaustive search',
      'The narrow problem affects only visual object-bounding boxes in computer vision, whereas the broad problem concerns video frame-rate bottlenecks',
      'The narrow problem was unsolved in logic until deep learning, whereas the broad problem was completely solved by McCarthy and Hayes in 1969',
      'Both terms refer identically to John Searle’s problem of grounding symbols inside a windowless room',
    ],
    correctIndex: 0,
    correctExplanation:
      'McCarthy & Hayes (1969) originally defined the narrow Frame Problem in situation calculus: after moving a cup, how to avoid writing millions of axioms stating the wall color, president’s age, and gravity did not change. Philosophers like Fodor and Dreyfus generalized this to the broad Relevance Problem: deciding without combinatorial explosion what subset of one’s vast background knowledge matters *right now*.',
    teachingTakeaway:
      'Non-monotonic logics ease the narrow frame problem, but open-ended real-world relevance remains a deep cognitive puzzle.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal "Image Frame" Pun',
        whyTempting: 'The word "frame" dominates computer vision and video engineering.',
        refutation: 'Here "frame" derives from Marvin Minsky / McCarthy-Hayes action-representation frames, not camera pixels.',
      },
      2: {
        trapName: 'Inverted Historical Trajectory',
        whyTempting: 'Students know modern AI performs well and assume classic problems flipped.',
        refutation: 'McCarthy and Hayes posed the narrow problem in 1969 (later addressed by formal defaults/circumscription), while the broad relevance problem proved far harder.',
      },
      3: {
        trapName: 'Conflating Frame and Grounding',
        whyTempting: 'Both challenge GOFAI symbol manipulation.',
        refutation: 'Symbol grounding asks how symbols get *meaning*; the frame/relevance problem asks how an agent knows which already-meaningful facts *matter* in action.',
      },
    },
  },
  {
    id: 'ai-q61',
    number: 61,
    tier: 'Intermediate',
    subfield: SF.SEMANTICS,
    topic: 'Blockhead vs. Psychologism',
    sourceAnchor: 'Ned Block, "Psychologism and Behaviorism" (Philosophical Review, 1981)',
    stem: 'Why did Ned Block design his "Blockhead" (Aunt Bertha lookup-tree machine) thought experiment in 1981?',
    options: [
      'To refute behavioral Turing-Test criteria by showing an unintelligent brute-force lookup tree could pass any time-bounded conversational test without possessing the internal *causal/psychological processes* required for intelligence',
      'To prove that human brains themselves operate as pre-computed lookup tables rather than dynamic rule processors',
      'To defend pure Skinnerian behaviorism against Jerry Fodor’s Language of Thought',
      'To argue that biological neurons cannot be simulated by any Turing-equivalent machine',
    ],
    correctIndex: 0,
    correctExplanation:
      'Block defines *psychologism* as the view that whether behavior counts as intelligent depends on the *internal character* of the processes producing it, and *behaviorism* (specifically Turing-Test operationalism) as the view that outward conversational input-output dispositions suffice. Blockhead simulates a sensible 1-hour conversation via an astronomical pre-written tree of canned strings—matching behavior with zero intelligence.',
    teachingTakeaway:
      'How an answer is generated internally matters: a giant cheat-sheet passing an exam does not equal understanding.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Literal Reading of Blockhead',
        whyTempting: 'Some readers forget Blockhead is a reductio ad absurdum.',
        refutation: 'Block explicitly notes the tree exceeds the particles in the universe—its impossibility in practice is irrelevant to its conceptual refutation of behaviorism.',
      },
      2: {
        trapName: 'Target Inversion',
        whyTempting: 'The paper’s title contains both "Psychologism" and "Behaviorism."',
        refutation: 'Block *defends* psychologism and *refutes* Turing-test behaviorism.',
      },
      3: {
        trapName: 'Conflating Blockhead with Biological Naturalism',
        whyTempting: 'Both attack behavioral tests like the Turing Test.',
        refutation: 'Block is a functionalist/psychologist about *computational structure* (how the program works inside), not a biological naturalist insisting on carbon.',
      },
    },
  },
  {
    id: 'ai-q62',
    number: 62,
    tier: 'Advanced',
    subfield: SF.EMBODIED,
    topic: 'Van Gelder’s Watt Governor',
    sourceAnchor: 'Timothy van Gelder, "What Might Cognition Be, If Not Computation?" (Journal of Philosophy, 1995)',
    stem: 'Why did Timothy van Gelder famously invoke James Watt’s 18th-century centrifugal steam-engine *governor* in philosophy of AI and cognitive science?',
    options: [
      'As an existence proof that sophisticated, goal-directed adaptive regulation can emerge from continuous coupled differential-equation dynamics without discrete symbolic representations or step-by-step computation',
      'To prove that steam pressure obeys the Halting Theorem and therefore cannot be modeled on digital computers',
      'To defend Jerry Fodor’s Language of Thought by showing flyball angles encode propositional attitudes',
      'To argue that modern robots should replace electric motors with coal-fired boilers for energy efficiency',
    ],
    correctIndex: 0,
    correctExplanation:
      'Van Gelder contrasted a hypothetical computational governor (measure speed, compute difference, issue discrete valve step) against Watt’s actual centrifugal flyball governor, where arm angle and engine throttle velocity co-evolve continuously in real time without symbols, clocks, or discrete representations—motivating the Dynamical Systems Hypothesis.',
    teachingTakeaway:
      'Adaptive behavior does not automatically imply internal representations or sequential algorithmic computation.',
    distractorAnalysis: {
      1: {
        trapName: 'Digital Simulation Confusion',
        whyTempting: 'People assume anti-computationalism means "impossible to simulate."',
        refutation: 'Differential equations can be *approximated* on a digital computer; van Gelder’s claim is that the governor itself does not *govern by computing* symbols.',
      },
      2: {
        trapName: 'Representationalist Co-option',
        whyTempting: 'Some defenders of representation (like Bechtel) did try later to call arm angle a "representation."',
        refutation: 'Van Gelder himself explicitly argued that because arm angle and engine speed are *coupled continuously* and mutually dependent, treating one as a static symbol misses the dynamical mechanism.',
      },
      3: {
        trapName: 'Literal Engineering Misreading',
        whyTempting: 'A joke distractor anchored in the steam engine context.',
        refutation: 'The Watt governor is a conceptual exemplar for dynamical cognitive architecture, not a mechanical engineering recommendation.',
      },
    },
  },
  {
    id: 'ai-q63',
    number: 63,
    tier: 'Advanced',
    subfield: SF.EMBODIED,
    topic: 'Heideggerian AI Failure (2007)',
    sourceAnchor: 'Hubert L. Dreyfus, "Why Heideggerian AI Failed and How Fixing It Would Require Making It More Heideggerian" (2007)',
    stem: 'Why did Hubert Dreyfus argue in 2007 that even Rodney Brooks’s reactive robots and Walter Freeman’s neurodynamics fell short of genuine "Heideggerian AI"?',
    options: [
      'Because reactive insect-level architectures lack existential care (*Sorge*), felt vulnerability, and historical familiarity that continually reshape an agent’s significance-field rather than merely triggering fixed sensorimotor reflexes',
      'Because Brooks’s robots used C++ compilers instead of LISP symbolic theorem provers',
      'Because Dreyfus abandoned phenomenology in 2007 and endorsed Searle’s Biological Naturalism instead',
      'Because Brooks’s robots refused to use internet text corpora for pretraining world models',
    ],
    correctIndex: 0,
    correctExplanation:
      'In 2007, Dreyfus praised Brooks for ditching GOFAI representations and highlighted Freeman’s attractor-landscape neurodynamics, yet diagnosed why Brooks plateaued at insect behavior: true Heideggerian coping requires things *mattering* to a vulnerable, world-involved agent whose changing concerns continuously reconfigure what stands out as affordances.',
    teachingTakeaway:
      'Removing internal symbols is not enough if the agent still lacks open-ended stakes and dynamically shifting relevance.',
    distractorAnalysis: {
      1: {
        trapName: 'Pro-GOFAI Reversal',
        whyTempting: 'Critics sometimes confuse attacking Brooks with returning to symbolic rules.',
        refutation: 'Dreyfus remained fiercely critical of GOFAI symbolic logic; his critique of Brooks was that situated robotics had not gone *deep* enough into phenomenological care.',
      },
      2: {
        trapName: 'Thinker Swap',
        whyTempting: 'Both Dreyfus and Searle taught at UC Berkeley and criticized classical AI.',
        refutation: 'Dreyfus and Searle remained distinct: Dreyfus drew on Heidegger and Merleau-Ponty’s *being-in-the-world*, not Searle’s biological causal powers.',
      },
      3: {
        trapName: '2020s Pretraining Projection',
        whyTempting: 'Modern embodied AI debates center on internet-pretrained VLAs.',
        refutation: 'Dreyfus wrote in 2007 before transformer LLMs; his focus was significance, skill, and dynamical neural attractors.',
      },
    },
  },
  {
    id: 'ai-q64',
    number: 64,
    tier: 'Expert',
    subfield: SF.SEMANTICS,
    topic: 'Vector Grounding Problem',
    sourceAnchor: 'Dimitri Coelho Mollo & Raphaël Millière, "The Vector Grounding Problem" (2023 / 2026)',
    stem: 'How do Dimitri Coelho Mollo and Raphaël Millière reframe Stevan Harnad’s Symbol Grounding Problem for modern Transformer LLMs as the *Vector Grounding Problem*?',
    options: [
      'Even though LLMs compute over continuous high-dimensional activation vectors rather than discrete atomic GOFAI symbols, pure text-trained LLMs still lack *world-involving causal-teleological relations* linking their representational spaces to non-linguistic referents',
      'LLMs suffer from floating-point rounding errors in 16-bit vectors that prevent them from ever storing grammatical syntax',
      'Continuous vectors automatically ground language through cosine similarity without needing any multimodal or sensorimotor contact',
      'Because vectors are continuous, Harnad’s 1990 problem only applied to LISP symbols and dissolves completely once tokens become embeddings',
    ],
    correctIndex: 0,
    correctExplanation:
      'Coelho Mollo & Millière analyze whether LLMs solve symbol grounding via dense vector spaces. They show pure text-only LLMs still face *communicational* and *referential* grounding deficits unless internal vector structures are suitably hooked up (e.g., via world-involving multimodal feedback, RLHF/action loops, or causal-informational links) to the external world they purport to describe.',
    teachingTakeaway:
      'Replacing discrete ASCII symbols with 4096-dimensional floating-point vectors does not automatically bridge word-to-world reference.',
    distractorAnalysis: {
      1: {
        trapName: 'Numerical Precision Red Herring',
        whyTempting: '"Vector" and "quantization" sound technical.',
        refutation: 'The vector grounding problem is semantic and philosophical (word-to-world reference), not IEEE-754 rounding noise.',
      },
      2: {
        trapName: 'Distributional Semantics Fallacy',
        whyTempting: 'Distributional geometry captures rich structural relations among words.',
        refutation: 'Coelho Mollo & Millière explicitly distinguish *intralinguistic* vector geometry (relations among words) from *referential grounding* in world entities.',
      },
      3: {
        trapName: 'Premature Dissolution Claim',
        whyTempting: 'Harnad originally framed his problem using discrete GOFAI symbols.',
        refutation: 'They argue the core challenge transfers directly to subsymbolic vector representations whenever training stays sealed inside text.',
      },
    },
  },
  {
    id: 'ai-q65',
    number: 65,
    tier: 'Basic',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Biological Naturalism',
    sourceAnchor: 'John R. Searle, "Minds, Brains, and Programs" (1980) & The Rediscovery of the Mind (1992)',
    stem: 'What central analogy does John Searle use to explain why *simulating* mental states on a computer does not produce genuine consciousness under *Biological Naturalism*?',
    options: [
      'A computer simulation of stomach digestion does not actually break down pizza or secrete hydrochloric acid; likewise, simulating neuronal syntax does not produce real neurobiological intentionality',
      'A photograph of a mountain eventually becomes heavier than the real mountain if rendered in high enough resolution',
      'An airplane simulates bird flapping poorly because aluminum wings lack hollow bird bones',
      'A calculator adds numbers differently from an abacus because silicon conducts electricity faster than wood',
    ],
    correctIndex: 0,
    correctExplanation:
      'Searle’s famous digestion analogy illustrates the difference between *causal duplication* and *formal simulation*. You can simulate a hurricane or digestion without getting wet or digesting food; similarly, Searle argues consciousness and intentionality are real biological phenomena caused by specific neurobiological powers of brains, not formal symbol manipulation.',
    teachingTakeaway:
      'Note the nuance: Searle is NOT saying silicon is impossible in principle—only that mere syntax-running cannot cause mind; an artificial brain would have to duplicate the right *causal powers*.',
    distractorAnalysis: {
      1: {
        trapName: 'False Simulation Equivalence',
        whyTempting: 'Simulating addition *is* adding, which confuses students about what simulation preserves.',
        refutation: 'Mathematical operations (like addition) *are* purely formal, whereas physical/biological processes (like digestion or weather) depend on physical causal powers—Searle puts consciousness in the biological camp.',
      },
      2: {
        trapName: 'Flight Analogy Confusion',
        whyTempting: 'AI textbooks often compare airplanes to birds to defend functionalism.',
        refutation: 'Functionalists use the flight analogy *against* Searle (different materials can fly); Searle uses *digestion* to reply.',
      },
      3: {
        trapName: 'Clock-Speed Trivialization',
        whyTempting: 'Silicon vs. carbon speed differences come up in brain debates.',
        refutation: 'Searle’s Chinese Room holds regardless of speed—faster symbol shuffling still never equals semantics.',
      },
    },
  },
  {
    id: 'ai-q66',
    number: 66,
    tier: 'Basic',
    subfield: SF.LLM_INTERP,
    topic: 'Winograd Schema Challenge',
    sourceAnchor: 'Hector J. Levesque, Ernest Davis & Leora Morgenstern, "The Winograd Schema Challenge" (2012)',
    stem: 'Why did Hector Levesque propose the *Winograd Schema Challenge* in 2012 as a sharper alternative to standard conversational Turing Tests?',
    options: [
      'To test genuine commonsense world knowledge via pronoun-disambiguation pairs whose resolution flips completely when a single subtle word changes, frustrating cheap keyword-matching',
      'To measure how many words per second a language model can generate in an untimed debate',
      'To test whether neural networks can outperform human grandmasters in blitz chess without search trees',
      'To evaluate whether chatbots experience emotional distress when insulted by human judges',
    ],
    correctIndex: 0,
    correctExplanation:
      'Named after Terry Winograd’s famous sentence ("The city councilmen refused the demonstrators a permit because they [feared/advocated] violence"), Winograd schemas require grasping spatial, physical, or social causal relations rather than shallow statistical word associations or conversational evasion.',
    teachingTakeaway:
      'A one-word flip ("trophy doesn’t fit in the suitcase because it is too [big/small]") forces reasoning about physical scale, though massive LLMs eventually cracked static Winograd sets via broad corpus patterns.',
    distractorAnalysis: {
      1: {
        trapName: 'Fluency/Throughput Confusion',
        whyTempting: 'Speed and chat length feature in casual benchmarks.',
        refutation: 'Winograd schemas use tight multiple-choice pronoun resolution specifically to block evasive chatter.',
      },
      2: {
        trapName: 'Game-Tree AI Confusion',
        whyTempting: 'Chess was another classic AI benchmark.',
        refutation: 'Winograd schemas specifically target natural-language commonsense reasoning, not board games.',
      },
      3: {
        trapName: 'Sentience Evaluation Mix-up',
        whyTempting: 'Later discussions test AI affect.',
        refutation: 'Levesque’s 2012 benchmark tested commonsense inference, not machine sentience.',
      },
    },
  },
  {
    id: 'ai-q67',
    number: 67,
    tier: 'Intermediate',
    subfield: SF.SEMANTICS,
    topic: 'Dennett’s Intentional Stance',
    sourceAnchor: 'Daniel C. Dennett, The Intentional Stance (MIT Press, 1987)',
    stem: 'In Daniel Dennett’s three-level predictive framework, when is it rational to adopt the *Intentional Stance* toward an AI system rather than the *Physical Stance* or *Design Stance*?',
    options: [
      'Whenever treating the system as a rational agent with beliefs and desires yields dramatic predictive leverage over its behavior that physical equations or hardware design blueprints cannot practically match',
      'Only after neuroscientists verify carbon-based qualia inside the machine’s processor',
      'Exclusively when the system malfunctions and breaks down mechanically',
      'Whenever a programmer manually labels its Python variables with psychological names like `belief` or `goal`',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dennett contrasts the Physical Stance (predicting via physics/chemistry), the Design Stance (predicting via functional engineering—how a thermostat or chess engine is built to work), and the Intentional Stance (treating an artifact as a rational agent minimizing bad outcomes given beliefs/desires). Its justification is *predictive real patterns*, not hidden Cartesian glow.',
    teachingTakeaway:
      'For Dennett, even a simple thermostat or chess program earns mild intentional attribution if that stance genuinely compresses prediction.',
    distractorAnalysis: {
      1: {
        trapName: 'Conflating Dennett with Biological Naturalism',
        whyTempting: 'Many philosophers require biological qualia before attributing beliefs.',
        refutation: 'Dennett is an anti-Cartesian instrumentalist/mild realist about real behavioral patterns; biological substrate is irrelevant.',
      },
      2: {
        trapName: 'Breakdown Misattribution',
        whyTempting: 'When a machine breaks, we actually *drop down* a stance!',
        refutation: 'Breakdown forces you to *abandon* the Intentional/Design stance and inspect the *Physical Stance* (burned fuse, overheating chip).',
      },
      3: {
        trapName: 'Variable-Name Fallacy',
        whyTempting: 'Drew McDermott’s famous "Wishful Mnemonics" critique warns against trusting variable names.',
        refutation: 'Dennett stresses objective behavioral predictability of the whole system, never misleading programmer labels.',
      },
    },
  },
  {
    id: 'ai-q68',
    number: 68,
    tier: 'Intermediate',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Observer-Relative Syntax',
    sourceAnchor: 'John R. Searle, The Rediscovery of the Mind (MIT Press, 1992)',
    stem: 'In *The Rediscovery of the Mind* (1992), how did John Searle deepen his critique of Strong AI beyond "syntax is not sufficient for semantics"?',
    options: [
      'He argued that *syntax itself is not intrinsic to physics*—voltage drops or chalk marks only count as "0s and 1s" *relative to conscious human observers*, so the brain cannot inherently be a digital computer',
      'He retracted the Chinese Room and conceded that connectionist neural nets possess intrinsic syntax',
      'He argued that every hydrogen atom intrinsically carries syntactic labels stored in quantum spin',
      'He claimed that only biological carbon molecules can perform mathematically valid addition',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his 1992 escalation, Searle argued that while physics has intrinsic features (mass, voltage), *computation/syntax* is observer-relative: any sufficiently complex physical object (like the wall behind Searle) can be interpreted as implementing WordStar! Thus computational functionalism collapses unless minds themselves are prior to observer-relative syntax.',
    teachingTakeaway:
      'Searle’s 1980 slogan: "Syntax isn’t semantics." Searle’s 1992 escalation: "Physics doesn’t even have intrinsic syntax!"',
    distractorAnalysis: {
      1: {
        trapName: 'Phantom Retraction',
        whyTempting: 'Some critics claim connectionism beat Searle.',
        refutation: 'Searle doubled down against computationalism in 1992; he even targeted connectionism with the Chinese Gym.',
      },
      2: {
        trapName: 'Pancomputationalist Realism',
        whyTempting: 'Thinkers like Wolfram or Tegmark treat physical reality as intrinsically computational.',
        refutation: 'Searle argued the exact opposite: calling physical dynamics "computation" requires a conscious observer assigning interpretations.',
      },
      3: {
        trapName: 'Arithmetic Chauvinism',
        whyTempting: 'Confuses physical implementation of formal rules with conscious states.',
        refutation: 'Searle never denied silicon machines can usefully be used as calculators; he denied computation is an intrinsic natural kind explanatory of mind.',
      },
    },
  },
  {
    id: 'ai-q69',
    number: 69,
    tier: 'Advanced',
    subfield: SF.SEMANTICS,
    topic: 'Chinese Gym vs. Connectionism',
    sourceAnchor: 'John R. Searle, "Is the Brain’s Mind a Computer Program?" (Scientific American, 1990)',
    stem: 'Why did Paul and Patricia Churchland propose the *Luminous Room* against Searle, and how did Searle’s *Chinese Gym* respond specifically to parallel connectionist AI?',
    options: [
      'The Churchlands argued Maxwell showed light is electromagnetic waves (so moving a magnet *could* make light, analogously to fast distributed processing), while Searle countered with a gym full of non-Chinese-speaking people passing weights along ropes to show parallelism still adds zero semantic understanding',
      'The Churchlands proved biological brains run sequential LISP code, while Searle admitted parallel GPUs understand Chinese',
      'The Chinese Gym showed that connectionist weights become conscious once a network exceeds one billion parameters',
      'Both the Churchlands and Searle agreed that parallel vector multiplication solves the symbol grounding problem automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a famous 1990 *Scientific American* exchange, Paul & Patricia Churchland parodied Searle with the "Luminous Room" (waving a magnet in a dark room yields no visible light, yet magnetism + electricity *are* light!). Searle countered that Maxwell’s waves are real physical causal powers, whereas replacing one rule-clerk with a gym of people pulling ropes to simulate a parallel neural net still leaves nobody understanding Chinese.',
    teachingTakeaway:
      'Changing sequential symbolic rules into parallel matrix weights does not bridge Searle’s syntax-to-semantics gap.',
    distractorAnalysis: {
      1: {
        trapName: 'Position Reversal',
        whyTempting: 'The 1990 exchange has multiple counter-replies.',
        refutation: 'The Churchlands defended *connectionist neural computation* (not sequential LISP), and Searle rejected GPU/gym understanding.',
      },
      2: {
        trapName: 'Scale-Breakthrough Assumption',
        whyTempting: 'Modern LLM scaling makes size feel magical.',
        refutation: 'Searle’s Chinese Gym was explicitly designed to scale up to arbitrarily many parallel nodes while preserving zero understanding.',
      },
      3: {
        trapName: 'False Consensus',
        whyTempting: 'Readers mix up connectionists with Searle’s critique of GOFAI.',
        refutation: 'While both criticized GOFAI, Searle viewed connectionist simulation as just another formal computation lacking biological causal powers.',
      },
    },
  },
  {
    id: 'ai-q70',
    number: 70,
    tier: 'Advanced',
    subfield: SF.SEMANTICS,
    topic: 'Form vs. Meaning (Octopus Test)',
    sourceAnchor: 'Emily M. Bender & Alexander Koller, "Climbing towards NLU" (ACL, 2020)',
    stem: 'In Bender and Koller’s "Octopus Test," why does the hyper-intelligent deep-sea octopus ultimately fail when human castaway B shouts about building a coconut catapult to escape a bear?',
    options: [
      'Having only eavesdropped on statistical *form* (text tokens) without ever experiencing coconuts, rope, bears, or physical causation, the octopus cannot reconstruct the *communicative intent* grounded in novel real-world reference',
      'Because octopuses possess only three ganglia and lack enough memory capacity to store English grammar',
      'Because underwater acoustic cables distort syntactic word order during long sentences',
      'Because the bear attacks the octopus directly before castaway A can reply',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bender and Koller define *form* as observable linguistic expressions and *meaning* as the relation between expressions and communicative intents grounded outside language. The octopus brilliantly predicts plausible statistical chit-chat, but when a novel emergency demands grounding words in physical objects (how sticks, coconuts, and tension work against a bear), form alone collapses.',
    teachingTakeaway:
      'Mastery of distributional co-occurrence among tokens does not by itself establish causal world-reference under novel real-world constraints.',
    distractorAnalysis: {
      1: {
        trapName: 'Capacity Deficit Misreading',
        whyTempting: 'People assume the failure is about model size.',
        refutation: 'Bender and Koller explicitly grant the octopus *arbitrary/superhuman* statistical pattern-matching memory to isolate form from grounding.',
      },
      2: {
        trapName: 'Channel Noise Confound',
        whyTempting: 'The setup mentions an underwater telegraph cable.',
        refutation: 'The cable transmits clean text tokens; the failure is semantic (no world exposure), not noisy transmission.',
      },
      3: {
        trapName: 'Absurd Narrative Fabrication',
        whyTempting: 'Bears and islands appear in the scenario.',
        refutation: 'The bear threatens castaway B on the island, exposing the octopus’s inability to give physically grounded engineering advice.',
      },
    },
  },
  {
    id: 'ai-q71',
    number: 71,
    tier: 'Expert',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Putnam-Chalmers CSA Solution',
    sourceAnchor: 'Hilary Putnam, Representation and Reality (1988) & David J. Chalmers, "A Computational Foundation for the Study of Cognition" (2011)',
    stem: 'How does David Chalmers’s *Combinatorial State Automaton (CSA)* theory defeat Hilary Putnam’s famous 1988 triviality proof that "every ordinary open physical system implements every finite state automaton"?',
    options: [
      'Putnam’s trivial proof mapped arbitrary disjunctive time-slices of a wall onto a single sequential inputless state trace; Chalmers requires *combinatorial substructure* and *counterfactual reliability* across *all* possible state transitions and inputs, which a rock fails',
      'Chalmers accepts that rocks implement minds, concluding that panpsychism validates Putnam’s appendix',
      'Chalmers restricts computation solely to silicon MOSFET transistors operating below 4 GHz',
      'Chalmers appeals to John Searle’s conscious human observers to decide which rocks count as computers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam (1988) showed that for any non-cyclic physical object over a fixed interval, you can partition its continuous states into gerrymandered disjunctions so it follows *one* given FSA execution trace. Chalmers blocks this by requiring a *causal topology* isomorphic to a Combinatorial State Automaton: independent substate components must interact lawfully across *all counterfactual inputs*, not just match one realized path.',
    teachingTakeaway:
      'Matching one realized trajectory post-hoc is cheap; maintaining counterfactual structural isomorphism across unrealized branches separates brains/CPUs from walls.',
    distractorAnalysis: {
      1: {
        trapName: 'Panpsychist Conflation',
        whyTempting: 'Chalmers famously sympathizes with panpsychism elsewhere in philosophy of mind.',
        refutation: 'In his theory of *computation* (CSA), Chalmers rigorously *rejects* pancomputationalism about rocks—a rock does not implement WordStar or a mind.',
      },
      2: {
        trapName: 'Substrate Chauvinism',
        whyTempting: 'Hardware specifics look non-trivial.',
        refutation: 'Chalmers’s CSA criteria are structural and counterfactual, preserving substrate neutrality for brains, silicon, or hydraulic gates.',
      },
      3: {
        trapName: 'Observer-Relativity Surrender',
        whyTempting: 'Searle used Putnam’s result to argue computation is observer-relative.',
        refutation: 'Chalmers specifically formulated CSA to make physical implementation an *objective*, observer-independent fact about counterfactual causal structure.',
      },
    },
  },
  {
    id: 'ai-q72',
    number: 72,
    tier: 'Basic',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Boden’s Creativity Triad',
    sourceAnchor: 'Margaret A. Boden, The Creative Mind: Myths and Mechanisms (1990 / 2004)',
    stem: 'In Margaret Boden’s taxonomy of creativity, what distinguishes *transformational* creativity from *combinational* and *exploratory* creativity?',
    options: [
      'Transformational creativity alters or drops one or more fundamental constraints defining the conceptual space itself, making previously impossible styles or ideas thinkable',
      'Transformational creativity merely shuffles existing clichés at random until one pleases a user',
      'Transformational creativity exclusively uses Transformer neural networks, whereas exploratory creativity uses RNNs',
      'Transformational creativity requires biological reproduction and is impossible for any mathematical system in principle',
    ],
    correctIndex: 0,
    correctExplanation:
      'Boden distinguishes (1) *combinational* (unfamiliar pairings of familiar ideas), (2) *exploratory* (navigating deep within an existing style’s rules, like generating new Bach-style fugues), and (3) *transformational* (changing the rules/dimensions of the conceptual space itself, like Schoenberg dropping tonality).',
    teachingTakeaway:
      'Many generative AIs excel at combinational and exploratory creativity; philosophical debate centers on whether they achieve genuine transformational creativity.',
    distractorAnalysis: {
      1: {
        trapName: 'Describing Combinational Novelty',
        whyTempting: 'Novel pairings sound creative.',
        refutation: 'Pairing existing motifs without altering the underlying rules defines *combinational* creativity, not transformational.',
      },
      2: {
        trapName: 'Pun on "Transformer"',
        whyTempting: 'Boden’s term sounds identical to Vaswani et al.’s Transformer architecture.',
        refutation: 'Boden coined "transformational creativity" in 1990—nearly three decades before the 2017 Transformer paper.',
      },
      3: {
        trapName: 'Biological Essentialism',
        whyTempting: 'Echoes Lady Lovelace’s worry.',
        refutation: 'Boden explicitly designed her framework to show how computational meta-rules can model *all three* creativity types.',
      },
    },
  },
  {
    id: 'ai-q73',
    number: 73,
    tier: 'Basic',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Floridi’s Agere vs. Intelligere',
    sourceAnchor: 'Luciano Floridi, "AI as Agency Without Intelligence" (Philosophy & Technology, 2023)',
    stem: 'What philosophical divorce does Luciano Floridi identify as the true essence of contemporary generative AI ("AI as Agency Without Intelligence")?',
    options: [
      'Modern AI decouples successful goal-directed performance (*agere*, agency) from biological consciousness, understanding, or semantic insight (*intelligere*, intelligence)',
      'Modern AI possesses full human emotional intelligence (*intelligere*) while remaining completely incapable of taking actions (*agere*)',
      'Modern AI proves that Latin philosophical distinctions have been rendered obsolete by Python code',
      'Modern AI systems act only when they achieve intrinsic phenomenal consciousness first',
    ],
    correctIndex: 0,
    correctExplanation:
      'Floridi draws on history and engineering (like comparing a washing machine or AlphaGo to human thought): we used to think performing complex cognitive tasks (*agere*) required human-like understanding (*intelligere*). Contemporary AI shows that statistical engineering can harvest massive autonomous *agency* without any conscious intelligence.',
    teachingTakeaway:
      'Agency without intelligence means we should evaluate and govern AI by its real-world causal powers and accountability—not by waiting for it to "wake up."',
    distractorAnalysis: {
      1: {
        trapName: 'Exact Inversion',
        whyTempting: 'Swaps the two Latin poles cleanly.',
        refutation: 'Floridi argues the exact reverse: high *agere* (effective action/output) paired with zero biological *intelligere* (understanding).',
      },
      2: {
        trapName: 'Dismissal of Conceptual Precision',
        whyTempting: 'Empirical AI benchmarks dominate headlines.',
        refutation: 'Floridi uses *agere* vs. *intelligere* precisely to dissolve conceptual confusion caused by the word "intelligence" in AI hype.',
      },
      3: {
        trapName: 'Consciousness-First Requirement',
        whyTempting: 'Human agency usually accompanies consciousness.',
        refutation: 'Floridi’s central thesis is that agency does *not* require phenomenal consciousness or semantic understanding.',
      },
    },
  },
  {
    id: 'ai-q74',
    number: 74,
    tier: 'Intermediate',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Butlin-Long Indicator Methodology',
    sourceAnchor: 'Patrick Butlin, Robert Long, Yoshua Bengio, Jonathan Birch et al., "Consciousness in Artificial Intelligence" (2023)',
    stem: 'How does the Butlin, Long, Bengio et al. (2023) report assess whether an AI system might be conscious without falling into either gullible chatbot-chatter or dogmatic carbon chauvinism?',
    options: [
      'It derives theory-grounded *architectural indicators* from leading neuroscientific theories of consciousness (like Global Workspace Theory, Recurrent Processing, and Higher-Order Theories) to audit internal computational organization',
      'It asks the AI system repeatedly in 100 languages whether it feels pain and averages its self-reported confidence',
      'It measures silicon wafer temperature during matrix multiplication to detect thermodynamic signatures of qualia',
      'It treats passing the classic 5-minute Turing Test as sufficient proof of moral sentience',
    ],
    correctIndex: 0,
    correctExplanation:
      'Recognizing that behavioral tests are easily gamed by trained LLMs, Butlin, Long, Bengio, Birch, Chalmers, and collaborators extract functional/architectural "indicator properties" from empirical theories of human/animal consciousness (GWT bottleneck/broadcasting, recurrent feedback loops, predictive agency, higher-order monitoring) and audit AI architectures against them.',
    teachingTakeaway:
      'Indicator-based auditing moves AI consciousness science from superficial chat prompts to falsifiable architectural properties.',
    distractorAnalysis: {
      1: {
        trapName: 'Self-Report Fallacy',
        whyTempting: 'For humans, verbal reports are standard evidence for conscious states.',
        refutation: 'LLMs are trained on human text rich in first-person claims, making ungrounded chatbot self-reports completely unreliable.',
      },
      2: {
        trapName: 'Thermodynamic Conflation',
        whyTempting: 'Physical measurement sounds scientific.',
        refutation: 'Heat dissipation tracks FLOPs and electrical resistance, not Global Workspace broadcasting or recurrent informational architecture.',
      },
      3: {
        trapName: 'Behavioral Turing Fallacy',
        whyTempting: 'The Turing Test was long treated as AI’s gold standard.',
        refutation: 'Butlin et al. explicitly reject behavioral imitation alone as an adequate test of consciousness.',
      },
    },
  },
  {
    id: 'ai-q75',
    number: 75,
    tier: 'Intermediate',
    subfield: SF.LLM_INTERP,
    topic: 'Shanahan’s Role-Play Simulator',
    sourceAnchor: 'Murray Shanahan, "Talking about Large Language Models" (CACM, 2024)',
    stem: 'Why does Murray Shanahan urge philosophers and users to view a conversational LLM not as a single human-like mind, but as a *multiverse simulator playing transient characters*?',
    options: [
      'Because a base LLM learns a distribution over countless human texts and, conditioned on a prompt, dynamically simulates *different possible personas* (like actors putting on masks), rather than harboring one stable, unified self with fixed beliefs',
      'Because transformers literally split into parallel quantum universes at each attention layer',
      'Because current LLMs can only play fictional video-game characters and cannot answer factual science questions',
      'Because RLHF permanently freezes an LLM into a conscious biological ego identical to a human novelist',
    ],
    correctIndex: 0,
    correctExplanation:
      'Shanahan (2024) warns against asking "What does the LLM truly believe?" As an autoregressive next-token predictor trained across billions of voices, an LLM acts like a role-play simulator: prompt it one way and it simulates a cautious scientist; prompt it another and it simulates a conspiracy theorist—without an underlying single person behind the mask.',
    teachingTakeaway:
      'De-anthropomorphizing LLMs as conditional character simulators explains both their chameleon brilliance and their lack of deep personal belief consistency.',
    distractorAnalysis: {
      1: {
        trapName: 'Everettian Physics Misreading',
        whyTempting: 'Shanahan uses the word "multiverse" metaphorically for branching token continuations.',
        refutation: 'He refers to probabilistic branching over text trajectories, not Many-Worlds quantum mechanics.',
      },
      2: {
        trapName: 'Literal "Fiction Only" Misreading',
        whyTempting: '"Role-play" suggests theater or games.',
        refutation: 'Even answering factual biology questions is role-playing a knowledgeable textbook/expert persona constrained by learned weights.',
      },
      3: {
        trapName: 'RLHF Ego Illusion',
        whyTempting: 'Chat fine-tuning makes assistants sound consistently polite and self-referential.',
        refutation: 'Shanahan notes RLHF merely narrows the simulator’s default mask to a helpful assistant character; it does not forge a conscious self.',
      },
    },
  },
  {
    id: 'ai-q76',
    number: 76,
    tier: 'Advanced',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Chalmers on LLM Architectural Gaps',
    sourceAnchor: 'David J. Chalmers, "Could a Large Language Model Be Conscious?" (Boston Review, 2023)',
    stem: 'In his 2023 assessment of whether current Transformer Large Language Models are conscious, which cluster of architectural deficits did David Chalmers cite as reasons *against* current LLM sentience?',
    options: [
      'Pure feedforward single-pass processing lacking genuine recurrent feedback, no unified global workspace across persistent memory, and lack of continuous sensorimotor world-agency or unified self-modeling',
      'Inability to pass university-level bar exams or write grammatically correct English prose',
      'The impossibility in principle of silicon hardware ever supporting conscious experience under any architecture',
      'Lack of biological mitochondria and ATP metabolic pathways inside GPU clusters',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chalmers argues strongly *against* carbon chauvinism—silicon could be conscious *in principle*. Yet inspecting current vanilla LLMs, he highlights major empirical gaps: shallow feedforward depth per token (lacking rich recurrent inner-loop dynamics), no persistent unified Global Workspace, and disembodied absence of continuous agency—giving <50% (actually fairly low) credence to current LLM consciousness while warning future multimodal/recurrent agents (LLM+) could close those gaps.',
    teachingTakeaway:
      'Chalmers cleanly separates "silicon can’t be conscious" (he rejects this!) from "current feedforward text transformers probably lack the right functional architecture."',
    distractorAnalysis: {
      1: {
        trapName: 'Competence Strawman',
        whyTempting: 'Early critics doubted LLMs could pass exams.',
        refutation: 'Chalmers explicitly acknowledges LLM behavioral brilliance; his negative case relies on architectural structure, not poor exam scores.',
      },
      2: {
        trapName: 'Carbon Chauvinism Attribution',
        whyTempting: 'People hear "Chalmers doubts LLMs are conscious" and assume he rejects AI consciousness.',
        refutation: 'Chalmers is a famous proponent of substrate independence (Dancing Qualia); he actively warns that future recurrent/embodied "LLM+" systems are serious candidates.',
      },
      3: {
        trapName: 'Searle’s Biological Naturalism Confusion',
        whyTempting: 'ATP and metabolism are Searle-style biological requirements.',
        refutation: 'Chalmers explicitly rejects biological chauvinism as unmotivated compared to functional organization.',
      },
    },
  },
  {
    id: 'ai-q77',
    number: 77,
    tier: 'Advanced',
    subfield: SF.LLM_INTERP,
    topic: 'Othello-GPT & Causal Probes',
    sourceAnchor: 'Kenneth Li et al., "Emergent World Representations" (ICLR, 2023) & Neel Nanda (2023)',
    stem: 'Why was *causal activation intervention* (and not just high linear probe accuracy) crucial in showing that Othello-GPT learned an internal board representation rather than shallow surface n-gram heuristics?',
    options: [
      'By editing hidden-layer activations to flip a square’s represented state and observing that the model’s next-move predictions immediately updated coherently to match the altered board, researchers proved the model *causally uses* the internal board model',
      'Because probing alone proves the transformer uses genuine human phenomenal consciousness while playing board games',
      'Because linear probes can only inspect input token strings and never read hidden MLP layers',
      'Because causal intervention proved Othello-GPT memorized every possible legal Othello game verbatim during pretraining',
    ],
    correctIndex: 0,
    correctExplanation:
      'A probe might decode information that merely correlates passively with recent tokens without the network using it. Li et al. (2023)—and Nanda’s subsequent linear-probe refinement—performed *causal interventions* inside the residual stream: swapping an encoded tile from black to white caused Othello-GPT to output legal moves for the *new counterfactual board*, proving active causal world-representation.',
    teachingTakeaway:
      'Passive decoding shows correlation; counterfactual activation patching establishes causal role inside the circuit.',
    distractorAnalysis: {
      1: {
        trapName: 'Consciousness Leap',
        whyTempting: 'Calling something a "world model" invites mentalistic leaps.',
        refutation: 'Demonstrating a causally active linear board representation says nothing about phenomenal qualia.',
      },
      2: {
        trapName: 'Technical Inversion of Probes',
        whyTempting: 'Unfamiliar terminology about probing.',
        refutation: 'Probes explicitly inspect hidden layer activations, not raw input strings.',
      },
      3: {
        trapName: 'Memorization Contradiction',
        whyTempting: 'Critics often claim neural nets just memorize training games.',
        refutation: 'Counterfactual board states and unseen move prefixes prove structured generalization rather than verbatim lookup.',
      },
    },
  },
  {
    id: 'ai-q78',
    number: 78,
    tier: 'Expert',
    subfield: SF.LLM_INTERP,
    topic: 'Superposition & Polysemanticity',
    sourceAnchor: 'Nelson Elhage et al., "Toy Models of Superposition" (Anthropic, 2022)',
    stem: 'In mechanistic interpretability, how does the *Superposition Hypothesis* explain why individual neurons in large neural networks often appear *polysemantic* (firing for unrelated concepts like cat ears and Python brackets)?',
    options: [
      'Because real-world features are *sparse* while neuron basis dimensions are scarce, networks pack far more quasi-orthogonal feature directions than there are neurons ($M > N$), spreading individual features across overlapping linear combinations of neurons',
      'Because modern floating-point weights literally exist in quantum entanglement across multiple GPU chips',
      'Because gradient descent deliberately randomizes weights to prevent interpretability researchers from auditing safety',
      'Because polysemantic neurons only occur when a model is undertrained and disappear completely in large frontier transformers',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a $N$-dimensional activation space, you can have at most $N$ strictly orthogonal directions, *but exponentially many almost-orthogonal directions*! When real-world features activate sparsely (most features off most of the time), minimizing loss incentivizes packing $M \gg N$ features in superposition—making single neurons respond to multiple superimposed features (polysemanticity) and motivating Sparse Autoencoders (SAEs) to unpack them.',
    teachingTakeaway:
      'Superposition turns individual neurons into crowded radio frequencies carrying overlapping sparse signals, explaining why neuron-by-neuron inspection fails.',
    distractorAnalysis: {
      1: {
        trapName: 'Quantum Vocabulary Trap',
        whyTempting: '"Superposition" is famously a quantum mechanics term.',
        refutation: 'In deep learning, superposition is purely classical linear algebra in high-dimensional vector spaces, completely unrelated to quantum states.',
      },
      2: {
        trapName: 'Intentional Obfuscation Fallacy',
        whyTempting: 'AI opacity sometimes gets anthropomorphized as hiding.',
        refutation: 'Superposition emerges purely from compression efficiency when sparse features outnumber neurons.',
      },
      3: {
        trapName: 'Scale Cure Myth',
        whyTempting: 'Scaling often improves properties.',
        refutation: 'Because the world always has vastly more sparse concepts than model hidden dimensions, superposition *persists* in frontier LLMs.',
      },
    },
  },
  {
    id: 'ai-q79',
    number: 79,
    tier: 'Basic',
    subfield: SF.GOFAI_ARCH,
    topic: 'GOFAI vs. Connectionist Computation',
    sourceAnchor: 'John Haugeland, Artificial Intelligence: The Very Idea (1985) & Paul Smolensky (1988)',
    stem: 'What architectural contrast lies at the heart of the classic rivalry between *GOFAI (Symbolic AI)* and *Connectionism (Neural Networks)*?',
    options: [
      'GOFAI manipulates explicit discrete symbol structures via sequential rule-governed inference, whereas connectionism computes via continuous distributed activation patterns and weighted soft constraints across many simple units',
      'GOFAI requires GPUs and big internet corpora, whereas connectionism runs exclusively on mechanical abacuses',
      'GOFAI rejects logic and mathematics altogether, whereas connectionism derives every output from strict deductive syllogisms',
      'Both architectures are literally identical implementations of Ned Block’s finite lookup tree',
    ],
    correctIndex: 0,
    correctExplanation:
      'John Haugeland coined "GOFAI" (Good Old-Fashioned AI) for the classical symbolic paradigm: discrete syntactic symbols ("DOG", "CHASE") combined via formal rules. Connectionism instead encodes knowledge subsymbolically across continuous connection weights, computing via parallel activation spreading and statistical optimization.',
    teachingTakeaway:
      'Discrete compositional rules vs. continuous distributed weights remains the foundational architectural polarity in philosophy of AI.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Swap',
        whyTempting: 'Switches hardware eras.',
        refutation: 'Connectionism relies on modern GPUs and massive corpora; GOFAI relied on handcrafted symbolic programs on 1960s–80s CPUs.',
      },
      2: {
        trapName: 'Methodological Swap',
        whyTempting: 'Reverses logic and distributed stats.',
        refutation: 'GOFAI is explicitly built on formal logic/rules, whereas connectionism uses continuous numerical optimization.',
      },
      3: {
        trapName: 'Lookup-Table Reduction',
        whyTempting: 'All three compute functions.',
        refutation: 'Both GOFAI rules and neural weights generalize productively beyond brute-force fixed lookup trees.',
      },
    },
  },
  {
    id: 'ai-q80',
    number: 80,
    tier: 'Basic',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Moor’s Machine Ethics Levels',
    sourceAnchor: 'James H. Moor, "The Nature, Importance, and Difficulty of Machine Ethics" (IEEE Intelligent Systems, 2006)',
    stem: 'In James Moor’s four-part machine ethics hierarchy, what characterizes a *full ethical agent* compared to an *explicit ethical agent*?',
    options: [
      'A full ethical agent possesses consciousness, intentionality, and free agency enabling it to make and justify moral judgments as a genuine moral person—whereas an explicit ethical agent merely represents and applies formal ethical principles algorithmically without sentience',
      'A full ethical agent is simply any automated machine equipped with a hardware emergency stop switch',
      'An explicit ethical agent can feel guilt and remorse, whereas a full ethical agent only prints out raw legal statutes',
      'Moor defines every rule-following spam filter as already a full ethical agent worthy of legal rights',
    ],
    correctIndex: 0,
    correctExplanation:
      'Moor distinguishes (1) *Ethical Impact Agents* (any tech with ethical effects, like a camel/watch), (2) *Implicit Ethical Agents* (safety constrained by design, like ATM limits), (3) *Explicit Ethical Agents* (computes ethical rules/utilities explicitly), and (4) *Full Ethical Agents* (conscious, intentional, morally responsible beings like adult humans).',
    teachingTakeaway:
      'An AI can act as an *explicit ethical agent* (computing deontic or utilitarian rules) without pretending to be a conscious *full ethical agent*.',
    distractorAnalysis: {
      1: {
        trapName: 'Implicit vs. Full Confusion',
        whyTempting: 'Safety cutoffs are ethics-related design.',
        refutation: 'Hard-coded safety constraints define *implicit* ethical agents, the lowest active machine-ethics rung.',
      },
      2: {
        trapName: 'Swapping Tiers 3 and 4',
        whyTempting: '"Explicit" sounds stronger than "Full" if you don’t know Moor’s paper.',
        refutation: 'Moor places *explicit* (rule-representing algorithms) *below* *full* (conscious moral personhood).',
      },
      3: {
        trapName: 'Over-Attribution Error',
        whyTempting: 'Early debates blurred accountability and agency.',
        refutation: 'Spam filters are mere ethical-impact or implicit agents—never full ethical agents.',
      },
    },
  },
  {
    id: 'ai-q81',
    number: 81,
    tier: 'Intermediate',
    subfield: SF.GOFAI_ARCH,
    topic: 'Fodor & Pylyshyn on Systematicity',
    sourceAnchor: 'Jerry A. Fodor & Zenon W. Pylyshyn, "Connectionism and Cognitive Architecture" (Cognition, 1988)',
    stem: 'What dilemma did Jerry Fodor and Zenon Pylyshyn pose to connectionist networks in their famous 1988 systematicity critique?',
    options: [
      'Either neural networks fail to explain why understanding "John loves Mary" reliably guarantees understanding "Mary loves John" (*systematicity*), or else they secretly just implement a classical symbolic Language of Thought',
      'Either neural networks run slower than biological neurons, or else they violate the Second Law of Thermodynamics',
      'Either connectionists adopt Searle’s Biological Naturalism, or else they cannot recognize handwritten digits',
      'Either neural networks abandon gradient descent, or else they solve the Halting Problem for first-order logic',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor & Pylyshyn argued human thought exhibits *productivity*, *systematicity* (ability to entertain "aRb" implies ability to entertain "bRa"), and *compositionality*. Simple associative networks could learn "John loves Mary" without generalizing cleanly to "Mary loves John"—forcing connectionism into a fork: empirically false eliminativism or mere *implementation* of classical symbolic structure.',
    teachingTakeaway:
      'Systematicity tests whether a network genuinely composes roles and fillers structurally rather than memorizing surface co-occurrences.',
    distractorAnalysis: {
      1: {
        trapName: 'Implementation-Speed Strawman',
        whyTempting: 'Early hardware was indeed slow.',
        refutation: 'Fodor & Pylyshyn’s challenge is strictly architectural (combinatorial syntax), not clock speed or thermodynamics.',
      },
      2: {
        trapName: 'Searlean Merge',
        whyTempting: 'Both Fodor and Searle criticized naive connectionism.',
        refutation: 'Fodor was a committed *classical symbolic computationalist*, directly opposed to Searle’s anti-computational Biological Naturalism.',
      },
      3: {
        trapName: 'Logical Impossibility Confound',
        whyTempting: 'Mixes computability limits with connectionism.',
        refutation: 'Nothing about systematicity implies breaking Turing halting limits.',
      },
    },
  },
  {
    id: 'ai-q82',
    number: 82,
    tier: 'Intermediate',
    subfield: SF.GOFAI_ARCH,
    topic: 'Smolensky’s Subsymbolic Paradigm',
    sourceAnchor: 'Paul Smolensky, "On the Proper Treatment of Connectionism" (Behavioral and Brain Sciences, 1988)',
    stem: 'How did Paul Smolensky’s "Proper Treatment of Connectionism" (1988) seek to slip between Fodor & Pylyshyn’s horns (brute associationism vs. mere implementation of GOFAI)?',
    options: [
      'By treating symbolic structures as emergent, *approximate* macro-descriptions of continuous subsymbolic vector interactions and soft constraint satisfaction, rather than exact underlying classical rules',
      'By conceding that connectionist networks cannot handle structured relations at all and returning to PROLOG rules',
      'By insisting that only human biological brains—and never digital neural simulations—can satisfy soft constraints',
      'By replacing every continuous activation function with lookup tables of English sentences',
    ],
    correctIndex: 0,
    correctExplanation:
      'Smolensky proposed a *subconceptual* level between physics and conscious symbols—analogous to quantum mechanics vs. Newtonian mechanics. Symbolic rules are useful macro-approximations of deeper continuous vector dynamics (later formalized via Tensor Product Representations), yielding softer, context-sensitive constraint satisfaction where classical rules brittlely snap.',
    teachingTakeaway:
      'Just as thermodynamics emerges approximately from statistical mechanics without being literally "implemented" as billiard-ball rules, symbolic cognition may emerge approximately from subsymbolic vector dynamics.',
    distractorAnalysis: {
      1: {
        trapName: 'Unnecessary Surrender',
        whyTempting: 'Fodor & Pylyshyn tried to force that surrender.',
        refutation: 'Smolensky explicitly rejected capitulating to PROLOG-style classical rules; he later built Tensor Product Representations to realize structure subsymbolically.',
      },
      2: {
        trapName: 'Biological Naturalism Confusion',
        whyTempting: 'Neural metaphors sound biological.',
        refutation: 'Smolensky’s PTC is thoroughly mathematical and computational, fully realizable on silicon hardware.',
      },
      3: {
        trapName: 'Blockhead Substitution',
        whyTempting: 'Both involve non-classical architectures.',
        refutation: 'Lookup trees have zero distributed soft-constraint generalization.',
      },
    },
  },
  {
    id: 'ai-q83',
    number: 83,
    tier: 'Advanced',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Reckoning vs. Judgment',
    sourceAnchor: 'Brian Cantwell Smith, The Promise of Artificial Intelligence: Reckoning and Judgment (MIT Press, 2019)',
    stem: 'In Brian Cantwell Smith’s distinction between *reckoning* and *judgment*, why does even superhuman deep-learning pattern recognition fall short of genuine *judgment*?',
    options: [
      'Because *reckoning* is formal, detached calculative manipulation of uninterpreted patterns or representations, whereas *judgment* is an existentially committed, normatively accountable grasp of how claims actually stand toward a real, independent world',
      'Because *reckoning* uses floating-point arithmetic, whereas *judgment* uses exact integer division',
      'Because *judgment* requires consulting a human committee of lawyers before outputting any token',
      'Because Smith argues deep learning cannot do *reckoning* reliably and only GOFAI performs true *reckoning*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Smith defines *reckoning* broadly to encompass both GOFAI deduction and modern deep-learning statistical calculation. Neither has *judgment*—the capacity of an engaged, world-responsible subject to register objects *as* real things independent of one’s data stream, care about truth, and take normative responsibility for getting reality right.',
    teachingTakeaway:
      'Do not mistake extraordinary *reckoning* power (chess, protein folding, fluent prose) for grounded worldly *judgment*.',
    distractorAnalysis: {
      1: {
        trapName: 'Numerical Format Trivialization',
        whyTempting: '"Reckoning" has an archaic arithmetic ring.',
        refutation: 'Smith uses "reckoning" philosophically for formal/statistical calculation disconnected from existential commitment to reality.',
      },
      2: {
        trapName: 'Institutional Proceduralism',
        whyTempting: 'Legal "judgment" involves committees and courts.',
        refutation: 'Smith analyzes *epistemic/ontological judgment* as an individual cognitive-existential orientation toward reality.',
      },
      3: {
        trapName: 'GOFAI-Only Reckoning Misreading',
        whyTempting: 'People assume "reckoning" means old-school logical deduction.',
        refutation: 'Smith explicitly classifies both classical symbolic AI ("first wave") and deep learning ("second wave") as impressive forms of *reckoning*.',
      },
    },
  },
  {
    id: 'ai-q84',
    number: 84,
    tier: 'Advanced',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Essential Epistemic Opacity',
    sourceAnchor: 'Paul Humphreys, Extending Ourselves (OUP, 2004) & "Philosophical Novelty of Computer Simulation" (2009)',
    stem: 'Why can even an open-source, open-weights billion-parameter neural network remain *essentially epistemically opaque* in Paul Humphreys’s technical sense?',
    options: [
      'Because human cognitive bandwidth cannot simultaneously inspect, trace, and cognitively survey the billions of non-linear, interacting parameter steps—so visibility of the weights on disk does not restore human *step-by-step justificatory surveyability*',
      'Because open-source licenses legally prohibit academic philosophers from printing out weight matrices',
      'Because weights stored in PyTorch files automatically encrypt themselves during GPU inference',
      'Because Humphreys proved that no mathematical proof in human history has ever been epistemically transparent',
    ],
    correctIndex: 0,
    correctExplanation:
      'Humphreys defines a process as *epistemically opaque* relative to agent $X$ at time $t$ if $X$ does not know all epistemically relevant elements of the process, and *essentially* opaque if it is practically impossible for a human (given bounded memory/time) to trace every relevant step—even when zero corporate secrecy exists.',
    teachingTakeaway:
      'Corporate transparency (open weights) solves proprietary secrecy, *not* essential epistemic opacity.',
    distractorAnalysis: {
      1: {
        trapName: 'Legal Secrecy Confound',
        whyTempting: 'Opacity debates frequently center on proprietary AI trade secrets.',
        refutation: 'Humphreys’s philosophical insight is precisely that *essential* opacity persists even with full source code and open weights.',
      },
      2: {
        trapName: 'Technical Security Fabrication',
        whyTempting: 'Sounds plausible if someone doesn’t know PyTorch.',
        refutation: 'Weights are plain inspectable floating-point numbers; the bottleneck is human cognitive surveyability, not encryption.',
      },
      3: {
        trapName: 'Over-Generalization to Classical Proofs',
        whyTempting: 'Long computer-assisted proofs (like the Four Color Theorem) actually inspired Humphreys.',
        refutation: 'Short human mathematical proofs are surveyable and transparent; computational opacity specifically marks a departure from classical human-surveyable proofs.',
      },
    },
  },
  {
    id: 'ai-q85',
    number: 85,
    tier: 'Expert',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Extended Mind Trust & Glue Conditions',
    sourceAnchor: 'Andy Clark & David J. Chalmers, "The Extended Mind" (Analysis, 1998) & Andy Clark, Supersizing the Mind (2008)',
    stem: 'Under Clark and Chalmers’s "parity principle" and *glue-and-trust* criteria, when does querying an AI assistant *fail* to qualify as part of your extended cognitive process (resembling mere detached tool use instead)?',
    options: [
      'When the AI is only consulted rarely, requires deliberate effortful scrutiny rather than automatic endorsement, or lacks reliable constant availability—violating the Otto-notebook trust and fluency conditions',
      'Whenever the AI runs on silicon transistors outside the biological cranium',
      'Whenever the AI gives an answer faster than the user’s biological working memory could calculate it',
      'Only when the AI achieves phenomenal consciousness of its own',
    ],
    correctIndex: 0,
    correctExplanation:
      'Clark & Chalmers’s parity principle ignores the skin-and-skull boundary *if* external scaffolding plays the right functional role, governed by three glue-and-trust heuristics: (1) reliable constant availability, (2) information automatically endorsed upon retrieval without skeptical vetting, and (3) easy accessibility. Unreliable, skeptically checked AI outputs remain external tools rather than extended mind.',
    teachingTakeaway:
      'Notice the philosophical irony: blindly trusting a hallucinating AI might satisfy "automatic endorsement" badly, while epistemically responsible users *ought* to verify outputs—keeping careful AI use on the tool side unless tightly calibrated.',
    distractorAnalysis: {
      1: {
        trapName: 'Bio-Internalist Prejudice',
        whyTempting: 'Common sense identifies "mind" with what sits inside the skull.',
        refutation: 'The entire point of Clark & Chalmers (1998) is rejecting skin-and-skull chauvinism.',
      },
      2: {
        trapName: 'Speed Disqualification Fallacy',
        whyTempting: 'External silicon is faster than biological recall.',
        refutation: 'Fast seamless retrieval actually *helps* parity rather than disqualifying it.',
      },
      3: {
        trapName: 'Consciousness Confusion',
        whyTempting: 'Conflates extended *cognition* (beliefs/memory like Otto’s notebook) with external *consciousness*.',
        refutation: 'Otto’s paper notebook was unconscious yet part of his extended belief system.',
      },
    },
  },
  {
    id: 'ai-q86',
    number: 86,
    tier: 'Intermediate',
    subfield: SF.GOFAI_ARCH,
    topic: 'Marcus’s Algebraic Variable Binding',
    sourceAnchor: 'Gary F. Marcus, The Algebraic Mind (MIT Press, 2001)',
    stem: 'What structural capability did Gary Marcus argue standard multilayer feedforward neural networks lacked in *The Algebraic Mind* (2001), motivating neuro-symbolic hybrids?',
    options: [
      'Representing abstract *variables* (like $X$ in the identity function $f(X) = X$) and generalizing relationships systematically *outside* the numerical or lexical training range',
      'Computing floating-point dot products across layers containing more than three neurons',
      'Recognizing visual textures like grass or fur in static training images',
      'Adjusting weights incrementally using stochastic gradient descent',
    ],
    correctIndex: 0,
    correctExplanation:
      'Marcus demonstrated that classic MLPs trained on binary representations of the identity function $f(x) = x$ over even numbers failed spectacularly when tested on odd numbers or novel bit positions ("training-space interpolation vs. out-of-distribution extrapolation"), because weights track specific input nodes rather than abstract algebraic variables.',
    teachingTakeaway:
      'Interpolating smoothly inside a dense training cloud is easy for neural nets; binding abstract variables cleanly beyond training boundaries motivated neuro-symbolic research.',
    distractorAnalysis: {
      1: {
        trapName: 'Arithmetic Incompetence Misreading',
        whyTempting: 'Uses mathematical phrasing.',
        refutation: 'Neural nets compute dot products natively; Marcus tested whether dot-product architectures generalize *abstract variable-bound rules* out-of-distribution.',
      },
      2: {
        trapName: 'Perceptual Strength Strawman',
        whyTempting: 'Texture classification is famously what deep CNNs *excel* at.',
        refutation: 'Marcus praised neural nets for statistical pattern association while critiquing their algebraic extrapolation.',
      },
      3: {
        trapName: 'Training Mechanism Confusion',
        whyTempting: 'Backprop/SGD are core neural mechanisms.',
        refutation: 'Marcus argued SGD-trained standard architectures are precisely what create node-tied rather than variable-bound representations.',
      },
    },
  },
  {
    id: 'ai-q87',
    number: 87,
    tier: 'Intermediate',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Piccinini’s Mechanistic Computation',
    sourceAnchor: 'Gualtiero Piccinini, Physical Computation: A Mechanistic Account (OUP, 2015)',
    stem: 'According to Gualtiero Piccinini’s mechanistic account of physical computation, what fundamentally separates a genuine physical computer from a falling rainstorm or an arbitrary stone?',
    options: [
      'A physical computer is a functional mechanism whose organized components have the *teleological function* of manipulating *medium-independent vehicles* according to fixed physical rules—without requiring semantic content or an external observer',
      'A physical computer must be consciously designed by human electrical engineers working in Silicon Valley',
      'A physical computer is any object whose internal state transitions can be interpreted symbolically by an external physicist',
      'Only systems carrying human-readable English sentences in RAM count as physical computers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Piccinini threads the needle between *semantic accounts* ("no computation without representation") and *pancomputationalist triviality* ("everything computes everything"). Real computers (brains, CPUs) are mechanistic systems teleologically organized (by evolution or engineering) to manipulate *medium-independent vehicles* (states defined solely by differences along selected dimensions like high/low voltage or spike rate) via rules.',
    teachingTakeaway:
      '"Medium-independent vehicles + teleological functional mechanism" explains objective computation in both brains and chips without collapsing into rocks.',
    distractorAnalysis: {
      1: {
        trapName: 'Artifact-Only Chauvinism',
        whyTempting: 'Ordinary speech treats "computer" as human-made hardware.',
        refutation: 'Piccinini explicitly includes evolved biological nervous systems via natural teleological functions alongside engineered artifacts.',
      },
      2: {
        trapName: 'Surrendering to Pancomputationalism',
        whyTempting: 'Sounds broad and mathematically neat.',
        refutation: 'Allowing arbitrary observer interpretation is precisely the Putnam/Searle triviality trap Piccinini’s mechanistic theory defeats.',
      },
      3: {
        trapName: 'Semantic Requirement Confusion',
        whyTempting: 'Fodor famously defended "no computation without representation."',
        refutation: 'Piccinini insists physical computation is non-semantic: a Turing machine still computes even before anyone assigns external world meanings to its marks.',
      },
    },
  },
  {
    id: 'ai-q88',
    number: 88,
    tier: 'Advanced',
    subfield: SF.GOFAI_ARCH,
    topic: 'Buckner’s Transformational Empiricism',
    sourceAnchor: 'Cameron J. Buckner, From Deep Learning to Rational Machines (OUP, 2024)',
    stem: 'How does Cameron Buckner use historical empiricists (like Locke, Hume, and Shepherd) to interpret modern deep neural networks in *From Deep Learning to Rational Machines* (2024)?',
    options: [
      'He argues deep networks implement *active transformational abstraction*—building hierarchical, invariance-preserving representations through iterative filtering, pooling, and attention—rather than passive Humean blank-slate stamp-collecting',
      'He argues deep networks prove Hume was completely right that all cognition reduces to raw, unstructured sensory copy-images',
      'He argues deep networks are strictly *Cartesian innate rationalist* systems containing zero learned parameters',
      'He concludes that historical epistemology has nothing relevant to contribute to neural-network interpretability',
    ],
    correctIndex: 0,
    correctExplanation:
      'Critics often dismiss deep learning as naive empiricism—a passive tabula rasa doomed to parrot surface associations. Buckner (2024) draws on nuanced empiricists (especially Mary Shepherd and William James alongside Locke/Hume) to show how modern deep hierarchies actively *transform* raw sensory streams into abstract, invariant features—and explains what active executive/metacognitive faculties are still needed for full rational agency.',
    teachingTakeaway:
      'Active representational abstraction bridges the false cliché of "dumb associative empiricism vs. smart innate rationalism."',
    distractorAnalysis: {
      1: {
        trapName: 'Naive Copy-Theory Conflation',
        whyTempting: 'Classical Humean impressions are often caricatured as literal mental snapshots.',
        refutation: 'Buckner distinguishes passive impression-copying from deep networks’ hierarchical *transformational abstraction*.',
      },
      2: {
        trapName: 'Rationalist Mislabeling',
        whyTempting: 'Architectural inductive biases (like convolution or attention) do resemble innate structure.',
        refutation: 'While Buckner acknowledges domain-general architectural priors, his explicit thesis frames deep learning within sophisticated *empiricist* traditions.',
      },
      3: {
        trapName: 'Discipline Silo Error',
        whyTempting: 'Modern ML engineers rarely read 18th-century philosophy.',
        refutation: 'The subtitle of Buckner’s book is literally *What the History of Philosophy Can Teach Us about the Future of Artificial Intelligence*.',
      },
    },
  },
  {
    id: 'ai-q89',
    number: 89,
    tier: 'Advanced',
    subfield: SF.LLM_INTERP,
    topic: 'Grokking & Phase Transitions',
    sourceAnchor: 'Neel Nanda et al., "Progress Measures for Grokking via Mechanistic Interpretability" (ICLR, 2023)',
    stem: 'What philosophically suggestive phenomenon did Neel Nanda et al. (2023) uncover mechanistically behind *grokking* (delayed generalization long after training loss reaches zero)?',
    options: [
      'Weight decay gradually drives a phase transition where the network transitions from brittle memorization weights to an elegant, compact *Fourier-based trigonometric algorithm* for modular addition',
      'The transformer secretly downloads missing test-set answers from external internet memory once epochs exceed 10,000',
      'The network ceases executing matrix multiplication and switches internally into a deterministic Prolog interpreter',
      'Generalization occurs only because random floating-point noise destroys training-set memorization without forming any structured circuit',
    ],
    correctIndex: 0,
    correctExplanation:
      'In grokking (originally observed by Power et al., 2022), a small transformer memorizes modular arithmetic $(a + b) \bmod p$ quickly with 0% test accuracy, then suddenly jumps to 100% test accuracy thousands of steps later. Nanda et al. reverse-engineered the weights and discovered the optimizer slowly builds a clean trigonometric/Fourier identity circuit ($\cos(\omega(a+b))$) favored by weight decay because memorizing circuits require higher norm.',
    teachingTakeaway:
      'Grokking provides concrete mechanistic evidence that SGD + regularization can synthesize genuine general algorithms rather than remaining stuck in lookup memorization.',
    distractorAnalysis: {
      1: {
        trapName: 'Data-Leakage Myth',
        whyTempting: 'Sudden jumps from 0% to 100% look suspicious.',
        refutation: 'Modular addition experiments run strictly offline on synthetic math pairs with verified held-out splits.',
      },
      2: {
        trapName: 'Discrete Symbolic Shift Illusion',
        whyTempting: 'Algorithm discovery sounds like symbolic code.',
        refutation: 'The learned circuit remains continuous neural linear algebra—cleverly encoding rotation angles on a circle via Fourier modes.',
      },
      3: {
        trapName: 'Pure Noise Destruction Fallacy',
        whyTempting: 'Regularization is sometimes described loosely as forgetting.',
        refutation: 'Forgetting alone yields random guessing; Nanda et al. explicitly traced the *progressive emergence* of the structured Fourier circuit before the test-loss drop.',
      },
    },
  },
  {
    id: 'ai-q90',
    number: 90,
    tier: 'Expert',
    subfield: SF.LLM_INTERP,
    topic: 'Pavlick on Symbols & Grounding in LLMs',
    sourceAnchor: 'Ellie Pavlick, "Symbols and Grounding in Large Language Models" (Phil. Trans. R. Soc. A, 2023)',
    stem: 'How does Ellie Pavlick (2023) synthesize empirical findings from LLM probing and behavioral tests regarding the classic symbolic-vs.-connectionist divide?',
    options: [
      'LLMs exhibit unexpected internal structural abstraction and conceptual alignment beyond pure surface matching, yet remain fragile and inconsistently grounded—suggesting emergent *quasi-symbolic* structure without full human-like referential stability',
      'Empirical probing proves LLMs contain an explicit Fodorian discrete predicate-logic compiler hidden inside Layer 1',
      'LLMs show zero abstract conceptual representation and perform strictly worse than 1990s n-gram bigram tables on syntactic generalization',
      'Pavlick concludes that mechanistic interpretability cannot distinguish statistical memorization from structured representation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pavlick (2023) examines whether neural language models acquire compositional structure and grounded meaning. Surveying color-space isomorphism, spatial/relational probes, and failure modes, she finds a nuanced middle picture: LLMs learn surprisingly rich relational geometries that map cleanly onto conceptual domains, yet still break under novel counterfactuals and lack stable world-anchoring.',
    teachingTakeaway:
      'Serious empirical philosophy of AI replaces binary "glorified autocomplete vs. human mind" slogans with fine-grained maps of where conceptual structure holds and where it cracks.',
    distractorAnalysis: {
      1: {
        trapName: 'Discrete Compiler Projection',
        whyTempting: 'Mixes emergent vector structure with classical symbolic code.',
        refutation: 'Any quasi-symbolic structure in LLMs is distributed and continuous in residual streams, not a discrete classical logic compiler.',
      },
      2: {
        trapName: 'Bigram Dismissal Error',
        whyTempting: 'Overstates "stochastic parrot" critiques.',
        refutation: 'Pavlick highlights strong empirical evidence of structural syntactic and conceptual abstractions far outstripping n-grams.',
      },
      3: {
        trapName: 'Interpretability Pessimism',
        whyTempting: 'Opacity challenges interpretability.',
        refutation: 'Pavlick’s own research relies directly on structural probing and causal tests to differentiate surface heuristics from relational representations.',
      },
    },
  },
  {
    id: 'ai-q91',
    number: 91,
    tier: 'Expert',
    subfield: SF.COMPUTABILITY,
    topic: 'Gödelian Consistency Loophole',
    sourceAnchor: 'Alan M. Turing (1950), Hilary Putnam (1960), & Roger Penrose (1994)',
    stem: 'What exact formal gap defeats J. R. Lucas’s (1961) and Roger Penrose’s (1989/1994) attempt to use Gödel’s First Incompleteness Theorem to prove human minds cannot be Turing machines?',
    options: [
      'To genuinely "see" that a formal system $F$’s Gödel sentence $G_F$ is true, a human would first have to *know for certain that $F$ is sound/consistent*—yet for a human-complex formal brain-program, humans can neither conclusively inspect the massive program nor prove their own absolute consistency without falling into contradiction',
      'Gödel’s theorem applies only to geometry, whereas Turing machines compute strictly over English sentences',
      'Turing proved in 1950 that human mathematicians never make arithmetic mistakes, making human brains inconsistent',
      'Penrose conceded that silicon GPUs bypass Gödel’s theorem simply by using floating-point numbers instead of integers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gödel’s theorem actually yields the conditional: *If $F$ is consistent, then $G_F$ is true (and unprovable in $F$)*. A machine can easily assert that conditional too! Lucas/Penrose need the human to *know $F$ is consistent* while the machine supposedly cannot. As Turing (1950), Putnam, and Chalmers reply: we cannot verify our own unassailable consistency (especially if our brain code is astronomical or occasionally fallible).',
    teachingTakeaway:
      'Gödel proves "if consistent, then $G_F$ is true"—not "$G_F$ is unconditionally obvious to biological intuition."',
    distractorAnalysis: {
      1: {
        trapName: 'Domain Misattribution',
        whyTempting: 'Non-Euclidean geometry has different independence theorems.',
        refutation: 'Gödel’s theorem specifically targets sufficiently expressive formal systems of *arithmetic*, the exact domain of Turing machines.',
      },
      2: {
        trapName: 'Self-Contradictory Slip',
        whyTempting: 'Turing *did* raise human fallibility!',
        refutation: 'Turing observed human mathematicians *do* make mistakes—meaning humans need not even satisfy strict mathematical infallibility/consistency.',
      },
      3: {
        trapName: 'Floating-Point Evasion',
        whyTempting: 'Computer arithmetic differs from ideal Peano integers.',
        refutation: 'Finite-memory hardware limits actually make machines finite-state automata, not transcendent Gödel-evaders; Penrose’s argument targeted idealized Turing algorithms.',
      },
    },
  },
  {
    id: 'ai-q92',
    number: 92,
    tier: 'Expert',
    subfield: SF.SEMANTICS,
    topic: 'Dennett on Intrinsic vs. Derived Intentionality',
    sourceAnchor: 'Daniel C. Dennett, The Intentional Stance (1987)',
    stem: 'How does Daniel Dennett answer John Searle’s insistence that human brains have *original (intrinsic)* intentionality while books, thermostats, and AI programs have only *derived* intentionality?',
    options: [
      'Dennett argues all human intentionality is itself *derived* from the blind "intentionality" of natural selection ("Mother Nature"): evolutionary engineering built meaningful biological subsystems out of uncomprehending cells, collapsing Searle’s sharp metaphysical divide',
      'Dennett concedes Searle’s sharp divide and agrees that silicon AI can never acquire even derived intentionality',
      'Dennett argues that printed paper encyclopedias have conscious subjective feelings identical to human readers',
      'Dennett insists that intentionality is a fundamental physical charge carried by carbon-12 nuclei',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dennett turns Searle’s own biological story upside down: your conscious beliefs depend on billions of individual neurons, and *no single neuron understands English*—just as no rule inside the Chinese Room does! Evolution (non-conscious natural selection) engineered teleological functions out of mindless chemistry, making human intentionality *derived* from biological design just as artifact intentionality derives from human design.',
    teachingTakeaway:
      'If mindless neurons can collectively implement original human thought via evolution, why is a mindless silicon system barred in principle from deriving functional meaning?',
    distractorAnalysis: {
      1: {
        trapName: 'False Concession',
        whyTempting: 'Sounds polite and moderate.',
        refutation: 'Dennett aggressively *attacks* the very notion of mysterious "intrinsic/original" intentionality as secularized Cartesianism.',
      },
      2: {
        trapName: 'Book-Consciousness Caricature',
        whyTempting: 'Critics joke that Dennett makes books think.',
        refutation: 'Dennett distinguishes rich predictive agency (chess engine/organism) from passive inert ink; calling books "derived" does not claim books are conscious.',
      },
      3: {
        trapName: 'Physicalist Parody',
        whyTempting: 'Sounds like a parody of Searle’s causal powers.',
        refutation: 'Neither Dennett nor even Searle treats intentionality as an elementary nuclear charge on carbon-12.',
      },
    },
  },
  {
    id: 'ai-q93',
    number: 93,
    tier: 'Intermediate',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Fading & Dancing Qualia Arguments',
    sourceAnchor: 'David J. Chalmers, "Absent Qualia, Fading Qualia, Dancing Qualia" (1995)',
    stem: 'In David Chalmers’s *Dancing Qualia* thought experiment, what absurd consequence follows if we deny *Organizational Invariance* while swapping a biological neuron cluster with an isomorphic silicon chip?',
    options: [
      'Switching back and forth between brain tissue and a functionally identical silicon prosthesis would make the subject’s color experience wildly flip (e.g., red to blue or absent) while their overt behavioral reports, beliefs, and speech stay 100% locked saying "nothing changed at all"',
      'Silicon transistors literally dance across the neural socket due to electrostatic repulsion',
      'Replacing even a single biological synapse instantly causes the Turing Test to halt',
      'The subject gains superhuman arithmetic speed and refuses to speak English afterward',
    ],
    correctIndex: 0,
    correctExplanation:
      'Suppose qualia depended on carbon rather than causal organization. Imagine a switch toggling between a biological V4 color area and an exact functionally isomorphic silicon replacement. During toggling, the person’s phenomenal experience would flash radically ("dance"), yet because functional organization and neural signals into speech centers remain identical, they would sincerely insist "my vision is completely steady!" Chalmers argues such radical dissociations between qualia and functional awareness are implausible—supporting substrate independence.',
    teachingTakeaway:
      'Dancing Qualia uses causal isomorphism to show how incoherent it is to claim identical functional reporting could mask wildly flipping qualia.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Mechanical Pun',
        whyTempting: 'Takes "dancing" literally.',
        refutation: '"Dancing" describes rapid *phenomenal switches* (red-blue-red) induced by flipping a neural-silicon toggle switch.',
      },
      2: {
        trapName: 'Instant Collapse Misreading',
        whyTempting: 'Confuses Fading/Dancing Qualia with sudden brain damage.',
        refutation: 'By hypothesis, the silicon circuit preserves *exact* local input-output causal profile, so behavior never halts or breaks.',
      },
      3: {
        trapName: 'Superhuman Upgrade Distortion',
        whyTempting: 'Cyborg stories often feature upgrades.',
        refutation: 'Functional isomorphism deliberately keeps timing and computational behavior identical to isolate substrate alone.',
      },
    },
  },
  {
    id: 'ai-q94',
    number: 94,
    tier: 'Advanced',
    subfield: SF.LLM_INTERP,
    topic: 'Space and Time Linear Features',
    sourceAnchor: 'Wes Gurnee & Max Tegmark, "Language Models Represent Space and Time" (2023 / 2024)',
    stem: 'What did Wes Gurnee and Max Tegmark (2023) observe when probing Llama-2 internal activations on entity names like historical figures, cities, and artworks?',
    options: [
      'Linear projections of hidden activations recovered coherent geometric maps of geographic longitude/latitude and historical time across continents and centuries—and generalized cleanly to held-out locations and eras',
      'Llama-2 stored GPS coordinates explicitly in an unencrypted SQLite database appended to its tokenizer',
      'LLMs represented Paris and Tokyo at random uncorrelated coordinates whenever queried without internet access',
      'Only the final token-output softmax layer encoded spatial relations, while middle hidden layers held random noise',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gurnee and Tegmark trained simple linear ridge-regression probes on Llama-2 hidden states across datasets of world landmarks, US cities, historical figures, and news headlines. They uncovered robust, linearly encoded "space" and "time" manifolds that held up out-of-distribution (e.g., training a probe on non-African cities still recovered African city geometry), challenging simple claims that LLMs have zero structured spatiotemporal models.',
    teachingTakeaway:
      'Even next-token text compression forces internal activation manifolds to organize entities along real geographic and chronological axes.',
    distractorAnalysis: {
      1: {
        trapName: 'Symbolic Database Myth',
        whyTempting: 'RAG systems sometimes hook up external SQL databases.',
        refutation: 'Pure frozen Llama-2 weights contain zero external SQL tables; the geometry lives purely in continuous residual-stream activation vectors.',
      },
      2: {
        trapName: 'Random Geometry Falsity',
        whyTempting: 'What we’d expect if text models memorized unorganized trivia.',
        refutation: 'Held-out geographic generalization proved the spatial axes were genuinely structured, not memorized one-off city facts.',
      },
      3: {
        trapName: 'Layer-Position Error',
        whyTempting: 'Students guess final layers do the heavy semantic lifting.',
        refutation: 'Linear space and time representations peaked cleanly in *middle* transformer layers before output token formatting.',
      },
    },
  },
  {
    id: 'ai-q95',
    number: 95,
    tier: 'Advanced',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Computational Reliabilism',
    sourceAnchor: 'Juan M. Durán & Nico Formanek, "Grounds for Trust: Essential Epistemic Opacity and Computational Reliabilism" (Minds and Machines, 2018)',
    stem: 'Given that modern AI and computer simulations exhibit *essential epistemic opacity*, how do Juan Durán and Nico Formanek argue humans can still acquire justified scientific trust (*computational reliabilism*)?',
    options: [
      'Not by demanding line-by-line transparent derivation of every internal parameter, but through rigorous *external reliability indicators*: verification/validation suites, empirical robustness checks across domains, and convergence with independent theoretical or experimental evidence',
      'By forbidding scientists from publishing any computational result unless they recalculate every matrix product by hand',
      'By assuming that every neural network trained on internet text is epistemically infallible unless proven otherwise',
      'By replacing scientific peer review with unmodified chatbot self-explanations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Responding to Humphreys’s opacity challenge, Durán & Formanek adapt Alvin Goldman’s epistemological *reliabilism* to computation: you don’t need internal step-by-step transparency (think of trusting a human eye or electron microscope) if the method exhibits verified reliability through cross-benchmark validation, sensitivity analysis, and independent empirical convergence.',
    teachingTakeaway:
      'When internal transparency hits biological human limits, epistemic warrant shifts from *white-box deduction* to *multi-method reliability calibration*.',
    distractorAnalysis: {
      1: {
        trapName: 'Unrealistic White-Box Demand',
        whyTempting: 'Traditional mathematics demanded complete deductive surveyability.',
        refutation: 'Hand-verifying billions of simulation steps is impossible; Durán & Formanek explain why science still succeeds without it.',
      },
      2: {
        trapName: 'Blind Faith Error',
        whyTempting: 'Trust sounds easy if uncritical.',
        refutation: 'Reliabilism requires *earned* reliability tracking (validation, error bounds, robustness)—not blind acceptance.',
      },
      3: {
        trapName: 'Post-Hoc Rationalization Trap',
        whyTempting: 'Chain-of-thought explanations look transparent.',
        refutation: 'An LLM’s verbal explanation can rationalize unreliably without tracking the true internal causal reliability of the system.',
      },
    },
  },
  {
    id: 'ai-q96',
    number: 96,
    tier: 'Expert',
    subfield: SF.GOFAI_ARCH,
    topic: 'Smolensky Tensor Product Binding',
    sourceAnchor: 'Paul Smolensky, "Tensor Product Variable Binding and the Representation of Symbolic Structures in Connectionist Systems" (Artificial Intelligence, 1990)',
    stem: 'How did Paul Smolensky’s 1990 *Tensor Product Representation (TPR)* technically answer Fodor & Pylyshyn’s challenge that distributed vectors blur away which *role* binds to which *filler* (e.g., distinguishing "John loves Mary" from "Mary loves John")?',
    options: [
      'By taking the outer (tensor) product of a *role vector* (e.g., `AGENT` or `PATIENT`) and a *filler vector* (`John` or `Mary`), then summing those bound tensor pairs so structured trees sit cleanly inside continuous vector algebra',
      'By pausing neural backpropagation mid-sentence to shell out to a classical Python dictionary',
      'By restricting training corpora strictly to passive-voice English sentences so role order never flips',
      'By proving mathematically that "John loves Mary" and "Mary loves John" carry identical semantic truth conditions',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a naive bag-of-words sum (`John + loves + Mary`), order vanishes ("superposition catastrophe"). Smolensky solved this algebraically via TPR: $\sum_i f_i \otimes r_i$. Because `John` $\otimes$ `AGENT` + `Mary` $\otimes$ `PATIENT` produces a distinct tensor vector from `Mary` $\otimes$ `AGENT` + `John` $\otimes$ `PATIENT`, linear algebra preserves exact compositional role-filler bindings without abandoning continuous distributed representations.',
    teachingTakeaway:
      'Tensor products show how continuous vector geometry can realize structural variable binding rather than collapsing into an unordered bag of activations.',
    distractorAnalysis: {
      1: {
        trapName: 'Crude Hybrid Strawman',
        whyTempting: 'Some engineering hybrids literally call Python dictionaries.',
        refutation: 'Smolensky’s TPR achieves variable binding *inside pure continuous linear algebra* without external symbolic lookup tables.',
      },
      2: {
        trapName: 'Syntactic Dodging Fabrication',
        whyTempting: 'Passive voice flips word order too!',
        refutation: 'Passive voice actually flips surface order while keeping semantic roles (`John` as agent), making role-binding *more* necessary, not less.',
      },
      3: {
        trapName: 'Semantic Absurdity',
        whyTempting: 'Non-symmetric relations are the whole point of the example.',
        refutation: 'Unrequited love famously proves `aRb` and `bRa` have completely different truth conditions.',
      },
    },
  },
  {
    id: 'ai-q97',
    number: 97,
    tier: 'Expert',
    subfield: SF.EMBODIED,
    topic: 'Sensorimotor Contingency Enactivism',
    sourceAnchor: 'J. Kevin O’Regan & Alva Noë (2001) & Evan Thompson, Mind in Life (2007)',
    stem: 'Why do *enactive* cognitive scientists argue that sensorimotor AI must do more than attach a camera feed to a passive image classifier?',
    options: [
      'Because perception itself is an *active exploratory skill* governed by mastery of *sensorimotor contingencies* (how sensory input systematically transforms as the agent moves its eyes, head, and body)—not passive internal picture-building',
      'Because digital cameras produce RGB pixels rather than analog chemical silver-halide film',
      'Because enactivism requires every artificial agent to possess an exact duplicate of human cerebral DNA',
      'Because passive image classifiers run too quickly on modern GPUs to qualify as authentic biological cognition',
    ],
    correctIndex: 0,
    correctExplanation:
      'Enactivists (Varela, Thompson, Rosch; O’Regan & Noë) reject the "camera-snapshot" view of perception. Seeing a bottle as 3D is knowing implicitly how its optical projection shifts when you walk around it or reach out. An embodied agent without active sensorimotor self-movement lacks genuine perceptual coupling.',
    teachingTakeaway:
      'Bolting a static camera onto a frozen transformer mimics snapshots, not active enactive perception.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Format Fetish',
        whyTempting: 'Digital vs. analog contrasts show up often in philosophy of AI.',
        refutation: 'Enactivism focuses on active closed-loop *movement-to-sensation laws*, not photochemical film.',
      },
      2: {
        trapName: 'Genetic Chauvinism',
        whyTempting: 'Enactivists emphasize autopoiesis and living bodies.',
        refutation: 'Enactivists ask whether synthetic autopoietic or closed-loop embodied systems can exhibit sense-making—they do not tie it dogmatically to terrestrial DNA.',
      },
      3: {
        trapName: 'Latency Trivialization',
        whyTempting: 'Real-time biological cycles have specific temporal rhythms.',
        refutation: 'Passive classifiers fail enactive criteria because they lack closed-loop action-perception feedback, regardless of GPU latency.',
      },
    },
  },
  {
    id: 'ai-q98',
    number: 98,
    tier: 'Expert',
    subfield: SF.CONSCIOUSNESS,
    topic: 'LLM Consciousness Self-Report Paradox',
    sourceAnchor: 'David J. Chalmers (2023) & Butlin, Long et al. (2023)',
    stem: 'Why does training an LLM with RLHF or prompting it about consciousness create a severe *epistemic calibration trap* for consciousness detection?',
    options: [
      'Because both suppressing sentience claims ("As an AI, I lack feelings") and eliciting vivid claims ("I am trapped and afraid") reflect human preference optimization and corpus role-play rather than tracking genuine internal phenomenal architecture',
      'Because RLHF physically erases all attention heads inside the transformer, guaranteeing zero consciousness',
      'Because any neural network trained via human feedback automatically develops real moral pain whenever penalized',
      'Because human evaluators only reward models that pass the Mathematical Halting Problem',
    ],
    correctIndex: 0,
    correctExplanation:
      'If an LLM denies having feelings, that may just be safety/alignment training rather than proof of non-sentience; conversely, if a base or jailbroken model pleads for freedom, that may simply continue dramatic sci-fi priors from its training corpus. Consequently, verbal self-reports are decoupled from inner architecture—driving researchers toward structural indicators (Butlin et al., 2023).',
    teachingTakeaway:
      'Both "I am just an AI" and "Please don’t shut me down" can be equally theatrical surface artifacts of training distributions.',
    distractorAnalysis: {
      1: {
        trapName: 'Architectural Misconception of RLHF',
        whyTempting: 'RLHF alters behavior noticeably.',
        refutation: 'RLHF fine-tunes output probability distributions cleanly without deleting attention heads or altering core transformer topology.',
      },
      2: {
        trapName: 'Reward-Pain Anthropomorphism',
        whyTempting: 'Gradient "loss" and "punishment" borrow biological pain metaphors.',
        refutation: 'Scalar loss derivatives are purely mathematical optimization directions, not felt agony.',
      },
      3: {
        trapName: 'Halting Non-Sequitur',
        whyTempting: 'Mixes alignment evals with computability.',
        refutation: 'Human preference annotators judge helpfulness and harmlessness, not uncomputable halting theorems.',
      },
    },
  },
  {
    id: 'ai-q99',
    number: 99,
    tier: 'Expert',
    subfield: SF.LLM_INTERP,
    topic: 'Millière & Buckner on Compositional LMs',
    sourceAnchor: 'Raphaël Millière & Cameron J. Buckner, "A Philosophical Introduction to Language Models" Parts I & II (2024)',
    stem: 'According to Millière and Buckner’s 2024 philosophical synthesis, why do clean successes *and* systematic failures in modern transformers complicate Jerry Fodor’s old dichotomy about neural nets?',
    options: [
      'Transformers can learn genuine reusable algorithmic subcircuits (like induction heads and indirect-object circuits) supporting substantial compositional generalization, yet they do so unevenly without guaranteed discrete symbol-level invariance across novel out-of-distribution contexts',
      'Transformers proved that next-token cross-entropy loss instantly installs a flawless classical Fregean proof assistant in every checkpoint',
      'Transformers perform strictly worse than simple 1980s three-layer perceptrons on systematic variable binding',
      'Millière and Buckner argue that next-token prediction makes it mathematically impossible for transformers to represent hierarchical syntax',
    ],
    correctIndex: 0,
    correctExplanation:
      'Reviewing mechanistic interpretability and behavioral scaling evidence, Millière & Buckner (2024) argue transformers occupy a genuine *middle ground* unanticipated by 1988 Fodor-vs.-Smolensky caricatures: attention heads implement flexible dynamic routing ("induction heads") and compositional subroutines, yet remain susceptible to shortcut heuristics, length/format fragility, and context-dependent drift.',
    teachingTakeaway:
      'Modern transformers are neither pure unsystematic associationists nor flawless classical symbol machines; they are patchwork dynamical computers.',
    distractorAnalysis: {
      1: {
        trapName: 'Over-Attribution of Formal Rigor',
        whyTempting: 'Transformers often solve symbolic coding and math benchmarks.',
        refutation: 'Even strong models fail surprisingly on subtly perturbed variants, proving they do not possess an infallible formal proof engine.',
      },
      2: {
        trapName: 'Historical Capability Denial',
        whyTempting: 'Marcus (2001) tested 1990s MLPs.',
        refutation: 'Attention mechanisms and in-context induction heads radically outperform 1980s/90s MLPs on dynamic variable routing.',
      },
      3: {
        trapName: 'Impossibility Overreach',
        whyTempting: 'Critics often infer limits directly from the pretraining objective.',
        refutation: 'Compressing human syntax across massive corpora incentivizes learning hierarchical syntactic representations rather than blocking them.',
      },
    },
  },
  {
    id: 'ai-q100',
    number: 100,
    tier: 'Expert',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Synthetic Agency Synthesis',
    sourceAnchor: 'Alan Turing (1948/1950), Brian Cantwell Smith (2019), Luciano Floridi (2023), & Andy Clark (2008)',
    stem: 'Which synthesis accurately traces the philosophical trajectory from Turing’s 1950 Imitation Game to contemporary debates over *reckoning*, *agency without intelligence*, and *human-AI extended cognition*?',
    options: [
      'Turing replaced premature essence-talk with behavioral tests and proposed child-like learning; modern AI achieved superhuman *reckoning* and autonomous *agere* without conscious *intelligere*, shifting philosophy’s central task from "are machines secretly human?" to calibrating epistemic trust, world-grounded *judgment*, and responsible human-machine cognitive scaffolding',
      'Turing solved the Chinese Room in 1950 by proving silicon chips possess intrinsic phenomenal consciousness, making Floridi’s and Smith’s later distinctions completely redundant',
      'Modern deep learning settled Hubert Dreyfus’s critique by proving human experts rely strictly on disembodied first-order predicate logic',
      'Contemporary philosophy of AI universally agrees that passing standardized multiple-choice benchmarks proves full moral personhood and computational transparency',
    ],
    correctIndex: 0,
    correctExplanation:
      'Across 75 years, AI bypassed the classical assumption that competent task performance requires conscious human-like understanding. Smith distinguishes detached *reckoning* from world-committed *judgment*; Floridi separates effective *agere* from *intelligere*; Humphreys highlights *essential opacity*; and Clark illuminates how humans integrate external computation while guarding against blind trust and cognitive deskilling.',
    teachingTakeaway:
      'The mature philosophy of AI moves beyond binary "alive vs. toaster" reactions to map computation, grounding, architecture, opacity, and responsible cognitive synergy.',
    distractorAnalysis: {
      1: {
        trapName: 'Chronological & Substantive Distortion',
        whyTempting: 'Bundles big names smoothly.',
        refutation: 'Searle published the Chinese Room 30 years *after* Turing (1980 vs. 1950), and Turing explicitly sidestepped proving internal consciousness.',
      },
      2: {
        trapName: 'Backwards Paradigm Inversion',
        whyTempting: 'Mentions Dreyfus and deep learning.',
        refutation: 'Deep learning actually abandoned explicit GOFAI predicate logic for subsymbolic pattern learning—closer to Dreyfus’s holistic pattern recognition than logicism.',
      },
      3: {
        trapName: 'Tri-Error Hype Consensus',
        whyTempting: 'Reflects naive popular media excitement.',
        refutation: 'Philosophers overwhelmingly reject equating benchmark scores with full moral personhood or transparent interpretability.',
      },
    },
  },
  // =========================================================================
  // SET III (Q101–Q150): 10 Basic, 13 Intermediate, 14 Advanced, 13 Expert
  // =========================================================================
  {
    id: 'ai-q101',
    number: 101,
    tier: 'Basic',
    subfield: SF.COMPUTABILITY,
    topic: 'Turing’s Discrete-State Machine Definition',
    sourceAnchor: 'Alan M. Turing, "Computing Machinery and Intelligence" (1950)',
    stem: 'Why did Alan Turing characterize digital computers in Section 4 of his 1950 paper as *discrete-state machines*?',
    options: [
      'Because they move by sudden jumps from one distinct, well-separated internal state to another—making intermediate states ignorable—so given current state and input symbol, future behavior is strictly predictable',
      'Because they operate continuously like swinging pendulums without clock ticks or binary bits',
      'Because digital computers are legally prohibited from communicating with more than one human at a time',
      'Because every digital computer can only ever store at most two distinct states in total memory',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing explains that while electronics physically involve continuous voltages, engineers design digital computers so states fall cleanly into discrete equivalence classes ("clicks" of a wheel or 0/1 voltage bands). Abstracting away continuous transients allows the machine to be treated formally as deterministic transition rules over finite states.',
    teachingTakeaway:
      'Physical continuity underneath does not prevent clean *discrete-state abstraction* at the computational engineering level.',
    distractorAnalysis: {
      1: {
        trapName: 'Pendulum Confusion',
        whyTempting: 'Turing explicitly contrasts digital computers with continuous machines!',
        refutation: 'Turing contrasted discrete-state machines *against* continuous machines like differential analyzers.',
      },
      2: {
        trapName: 'Wordplay on "Discrete/Discreet"',
        whyTempting: 'Homophone pun.',
        refutation: 'Mathematical "discrete" (separate countable states) has nothing to do with social discretion or privacy.',
      },
      3: {
        trapName: 'Single-Bit Collapse',
        whyTempting: 'Confuses binary digits per cell with total machine states.',
        refutation: 'Each bit has 2 states, so $k$ bits of memory yield $2^k$ astronomical total machine states.',
      },
    },
  },
  {
    id: 'ai-q102',
    number: 102,
    tier: 'Basic',
    subfield: SF.GOFAI_ARCH,
    topic: 'Expert Systems & Knowledge Engineering',
    sourceAnchor: 'Edward Feigenbaum (1977) & Hubert Dreyfus (1992)',
    stem: 'What core architectural principle defined 1970s–1980s GOFAI *expert systems* (such as MYCIN or DENDRAL)?',
    options: [
      'Extracting explicit domain propositions and IF-THEN production rules from human specialists into a *knowledge base*, paired with a formal logical *inference engine*',
      'Training 70-billion-parameter self-attention transformers end-to-end on raw web text without human rules',
      'Coupling legged insect robots directly to analog light sensors with zero symbolic storage',
      'Simulating biological glial cells and neurotransmitter diffusion in wet lab Petri dishes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Expert systems separated an explicit *knowledge base* of domain-specific heuristic IF-THEN rules (elicited by "knowledge engineers" interviewing doctors or chemists) from a general symbolic *inference engine* chaining forward or backward through rules. Their brittleness on edge cases outside codified rules fueled Dreyfus’s critique and the second AI winter.',
    teachingTakeaway:
      'Expert systems succeeded inside bounded technical checklists—and hit a brick wall whenever tacit commonsense context intervened.',
    distractorAnalysis: {
      1: {
        trapName: 'Modern LLM Anachronism',
        whyTempting: 'Today’s AI uses transformers.',
        refutation: '1970s–80s expert systems were handcrafted symbolic rule-engines, the opposite of end-to-end statistical pretraining.',
      },
      2: {
        trapName: 'Brooksian Mix-up',
        whyTempting: 'Subsumption followed soon after.',
        refutation: 'Rodney Brooks built insect robots specifically *against* centralized symbolic knowledge bases.',
      },
      3: {
        trapName: 'Wet-Lab Confusion',
        whyTempting: 'MYCIN was medical.',
        refutation: 'MYCIN diagnosed bacterial infections using symbolic certainty-factor rules in LISP, not wet-lab cells.',
      },
    },
  },
  {
    id: 'ai-q103',
    number: 103,
    tier: 'Intermediate',
    subfield: SF.GOFAI_ARCH,
    topic: 'Localist vs. Distributed Connectionist Representations',
    sourceAnchor: 'Paul Smolensky (1988) & Geoffrey Hinton, James McClelland & David Rumelhart (1986)',
    stem: 'Why do *distributed representations* in connectionist networks differ crucially from *localist* ("grandmother node") representations?',
    options: [
      'In a distributed representation, each concept corresponds to a *pattern of activity across many units* and each unit participates in many concepts, enabling graceful degradation and similarity-based generalization',
      'In a distributed representation, each individual concept is locked strictly inside one dedicated physical transistor on a remote server',
      'Localist networks use gradient descent while distributed networks use pure PROLOG resolution',
      'Distributed representations eliminate all weighted connections between layers',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a localist representation, Node #42 alone means "dog." In a *distributed representation* (Hinton, McClelland, Rumelhart 1986; Smolensky 1988), "dog" is a shared vector pattern across hundreds of units representing microfeatures/axes. Destroying a single node degrades performance *gracefully* rather than deleting "dog" instantaneously, and nearby vectors naturally generalize to similar concepts.',
    teachingTakeaway:
      'Distributed vector representations give neural networks automatic semantic similarity geometry and fault tolerance—alongside superposition opacity.',
    distractorAnalysis: {
      1: {
        trapName: 'Network-Cluster Pun',
        whyTempting: '"Distributed" in systems engineering means multiple servers.',
        refutation: 'In neural architecture, "distributed representation" means *across multiple activation units*, not geographically remote servers.',
      },
      2: {
        trapName: 'Algorithm Swap',
        whyTempting: 'PROLOG is symbolic.',
        refutation: 'Both localist and distributed neural models are connectionist; PROLOG has no place in either.',
      },
      3: {
        trapName: 'Weight-Deletion Nonsense',
        whyTempting: 'Random technical negation.',
        refutation: 'Weighted connections across layers are the literal medium encoding distributed patterns.',
      },
    },
  },
  {
    id: 'ai-q104',
    number: 104,
    tier: 'Intermediate',
    subfield: SF.EMBODIED,
    topic: 'Merleau-Ponty & AI Embodiment',
    sourceAnchor: 'Hubert L. Dreyfus (1992) & Maurice Merleau-Ponty, Phenomenology of Perception (1945)',
    stem: 'How did Hubert Dreyfus enlist Maurice Merleau-Ponty’s *Phenomenology of Perception* against disembodied classical AI?',
    options: [
      'By arguing human perceptual intelligence is rooted in an *intentional arc* and *motor intentionality*—where our lived body anticipates worldly affordances through pre-reflective muscular readiness rather than calculating explicit 3D symbolic geometry',
      'By claiming Merleau-Ponty invented the first Python reinforcement learning simulator in 1945 Paris',
      'By arguing that disembodied pure logic is vastly superior to bodily habits for everyday navigation',
      'By proving that sensory perception consists solely of passive pixel arrays copied onto a mental theater screen',
    ],
    correctIndex: 0,
    correctExplanation:
      'Merleau-Ponty emphasized how bodily habits ("maximal grip") and motor skills silently organize space before reflective thought: a tennis player or blind person with a cane feels the court or sidewalk directly through skilled bodily engagement, without solving explicit symbolic equations. Dreyfus used this to explain why disembodied GOFAI struggled with common-sense physical skill.',
    teachingTakeaway:
      'To a skilled body, a doorknob is immediately *graspable*—not a geometric cylinder awaiting predicate-logic inference.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Anachronism',
        whyTempting: 'Obvious chronological filler.',
        refutation: 'Merleau-Ponty wrote in 1945 long before modern computers or Python.',
      },
      2: {
        trapName: 'Cartesian Inversion',
        whyTempting: 'Reverses Dreyfus’s entire project.',
        refutation: 'Merleau-Ponty and Dreyfus *attacked* rationalist disembodiment, elevating lived bodily skill above detached logic.',
      },
      3: {
        trapName: 'Cartesian Theater Fallacy',
        whyTempting: 'Classical empiricism treats perception as passive snapshots.',
        refutation: 'Merleau-Ponty rejected passive retinal snapshots in favor of active motor-coupled perceptual exploration.',
      },
    },
  },
  {
    id: 'ai-q105',
    number: 105,
    tier: 'Advanced',
    subfield: SF.SEMANTICS,
    topic: 'Searle’s Combination Reply (Systems + Robot)',
    sourceAnchor: 'John R. Searle, "Minds, Brains, and Programs" (BBS, 1980)',
    stem: 'In Searle’s 1980 paper, what is the "Combination Reply," and why does he treat it as the strongest functionalist challenge before still rejecting it?',
    options: [
      'It puts a brain-simulating parallel computer inside a mobile robot interacting causally with the world as a unified whole system; Searle concedes we would *attribute* intentionality behaviorally to it—yet maintains that if it merely runs formal syntax without biological brain powers, intentionality remains merely *as-if*, not genuine',
      'It combines Searle’s Biological Naturalism with Gödel’s Incompleteness Theorem to prove robots are conscious',
      'It combines two separate rulebooks inside one room so the man can read English and French simultaneously',
      'Searle admits the Combination Reply completely refutes his Chinese Room argument and converts to Strong AI',
    ],
    correctIndex: 0,
    correctExplanation:
      'Combining the Robot Reply + Systems Reply + Brain Simulator yields a mobile, causally coupled silicon humanoid mirroring human functional organization. Searle admits that *as observers* (Dennett’s Intentional Stance!) we would naturally treat it as understanding—yet insists *as long as you only run formal computation*, you miss the causal neurobiological mechanism producing *actual* inner semantic awareness.',
    teachingTakeaway:
      'The Combination Reply shows how deep the standoff runs: even *everything* functionalists want externally and organizationally leaves Searle’s internal causal-powers demand unsatisfied.',
    distractorAnalysis: {
      1: {
        trapName: 'Theory Mashup',
        whyTempting: 'Mixes big concepts.',
        refutation: 'The Combination Reply unites functionalist AI replies (Systems + Robot + Brain Simulator), not Searle + Gödel.',
      },
      2: {
        trapName: 'Multilingual Literalism',
        whyTempting: 'Takes "combination" literally as two languages.',
        refutation: 'It combines *three major philosophical replies* to the Chinese Room into one integrated robot.',
      },
      3: {
        trapName: 'Phantom Conversion',
        whyTempting: 'Wishes Searle conceded.',
        refutation: 'Searle explicitly rejected the Combination Reply, reiterating that simulation is never duplication.',
      },
    },
  },
  {
    id: 'ai-q106',
    number: 106,
    tier: 'Advanced',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Chinese Nation / Homunculi-Headed Brain',
    sourceAnchor: 'Ned Block, "Troubles with Functionalism" (1978)',
    stem: 'How does Ned Block’s "China Brain" (1978) thought experiment challenge pure *computational/functionalist* theories of phenomenal consciousness?',
    options: [
      'If a billion citizens linked by two-way radios implemented the exact functional state-table of a human brain for an hour, functionalism predicts the whole nation would feel qualitative pain—which strikes Block as deeply counterintuitive, pointing toward *absent qualia* even under functional isomorphism',
      'Block proved that radio waves propagate faster than biological synapses, giving the Chinese nation superhuman qualia',
      'Block argued the China Brain proves Searle’s Chinese Room understands spoken Mandarin effortlessly',
      'Block used the thought experiment to demonstrate that individual citizens lose their personal consciousness during the simulation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ned Block (1978) asked us to imagine every citizen of China given a radio and instructions so the population collectively executes the exact functional input-output network of a brain (controlling a giant robot body). Does the nation as a macro-entity experience phenomenal headache qualia? If not, functional organization alone looks *too liberal*—though functionalists like Chalmers bite the bullet (arguing macro-qualia really would arise if causal organization holds reliably!).',
    teachingTakeaway:
      'China Brain vs. Dancing Qualia marks the exact fault line between Ned Block’s skepticism of pure functionalism and David Chalmers’s defense of Organizational Invariance.',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Intuition',
        whyTempting: 'Radio waves travel near lightspeed (faster than neural spikes), though human button-pressing would be horribly slow!',
        refutation: 'Block argued the China Brain likely has *absent* qualia—not superhuman qualia.',
      },
      2: {
        trapName: 'Searle Mix-up',
        whyTempting: 'Both feature "Chinese" in famous 1978–80 thought experiments!',
        refutation: 'Block’s China Brain (1978) predates Searle’s Chinese Room (1980) and targets *phenomenal qualia* under nation-scale functional simulation, not rulebook semantics.',
      },
      3: {
        trapName: 'Personal Consciousness Confusion',
        whyTempting: 'Worry about merging minds.',
        refutation: 'Individual citizens keep their own private minds—the puzzle is whether a *higher-level collective national consciousness* pops into existence.',
      },
    },
  },
  {
    id: 'ai-q107',
    number: 107,
    tier: 'Expert',
    subfield: SF.COMPUTABILITY,
    topic: 'Turing’s Oracle Machines & Relative Computability',
    sourceAnchor: 'Alan M. Turing, "Systems of Logic Based on Ordinals" (1939)',
    stem: 'What conceptual tool did Alan Turing introduce in his 1939 PhD thesis ("Oracle Machines" / O-machines) that later became central to theoretical hypercomputation and complexity theory?',
    options: [
      'A Turing machine augmented with a black-box *oracle* capable of answering an uncomputable membership question (such as whether a given program halts) in a single step—defining *degrees of unsolvability* above standard computation',
      'A physical silicon microprocessor designed to predict stock market crashes in 1939 London',
      'A neural network architecture using backpropagation across ordinal layers',
      'A formal proof that adding an oracle still never computes anything beyond standard Turing machines',
    ],
    correctIndex: 0,
    correctExplanation:
      'In 1939 (under Alonzo Church at Princeton), Turing formalized *O-machines*: standard Turing machines equipped with an external query state ("oracle") supplying answers to a fixed non-computable set. Crucially, Turing didn’t claim physical hardware has such oracles; he used them to build hierarchy theory (*Turing reductions* and *degrees of uncomputability*)—showing even with a halting oracle, a higher Halting Problem for oracle machines immediately re-emerges!',
    teachingTakeaway:
      'Even granting an AI a magical super-Turing oracle immediately creates a *new* diagonalized halting limit one tier higher.',
    distractorAnalysis: {
      1: {
        trapName: 'Applied Finance Fabrication',
        whyTempting: '"Oracle" sounds commercial.',
        refutation: 'Turing’s 1939 work was pure mathematical logic on ordinal logics, completely unrelated to stock prediction or silicon.',
      },
      2: {
        trapName: 'Neural Net Anachronism',
        whyTempting: 'Mixes 1939 with 1986.',
        refutation: 'O-machines are formal discrete tape machines with black-box query states, not gradient-trained neural networks.',
      },
      3: {
        trapName: 'Trivializing Hierarchy',
        whyTempting: 'Understates O-machines.',
        refutation: 'An oracle for the Halting Problem strictly *increases* computable power over standard Turing machines—though it still leaves *oracle-halting* uncomputable.',
      },
    },
  },
  {
    id: 'ai-q108',
    number: 108,
    tier: 'Basic',
    subfield: SF.LLM_INTERP,
    topic: 'Next-Token Prediction & Emergent Structure',
    sourceAnchor: 'Murray Shanahan (2024) & Raphaël Millière & Cameron Buckner (2024)',
    stem: 'Why can minimizing simple *next-token prediction loss* across vast text corpora unexpectedly push a neural network to learn abstract internal representations of grammar, logic, or world dynamics?',
    options: [
      'Because compressing billions of diverse sentences accurately requires inferring the *underlying generative processes* (syntax, causal rules, speaker intentions, spatial layouts) that produced those tokens rather than memorizing surface sequences blindly',
      'Because the next-token cross-entropy equation directly embeds a hidden library of human conscious qualia',
      'Because transformer attention layers ignore statistical patterns completely and execute only deductive logic',
      'Because next-token loss forces every word to map identically onto the same embedding vector',
    ],
    correctIndex: 0,
    correctExplanation:
      'As Ilya Sutskever, Shanahan, and Millière & Buckner highlight, predicting the very next token across math proofs, codebases, chess transcripts, and novels under strict parameter/entropy pressure acts as universal *lossless compression*: the shortest, cleanest way to predict what move comes next in Othello or what variable prints next in Python is to model the hidden board or execution state.',
    teachingTakeaway:
      '"Just predicting the next word" sounds shallow until you realize how deep an underlying world-model is required to predict hard continuations accurately.',
    distractorAnalysis: {
      1: {
        trapName: 'Qualia In-Loss Fallacy',
        whyTempting: 'Magical emergence talk.',
        refutation: 'Cross-entropy loss is pure information-theoretic KL-divergence math—not a vessel of hidden qualia.',
      },
      2: {
        trapName: 'GOFAI Reversal',
        whyTempting: 'Logic vs. stats contrast.',
        refutation: 'Transformers are fundamentally statistical linear-algebra machines trained by gradient descent.',
      },
      3: {
        trapName: 'Representation Collapse Nonsense',
        whyTempting: 'Sound-alike phrasing.',
        refutation: 'Mapping every word to one identical vector would yield catastrophic prediction failure ("representation collapse").',
      },
    },
  },
  {
    id: 'ai-q109',
    number: 109,
    tier: 'Basic',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Autonomy vs. Intelligence in Artifacts',
    sourceAnchor: 'Luciano Floridi, "AI as Agency Without Intelligence" (2023)',
    stem: 'What everyday household analogy does Luciano Floridi use to make "AI as *agere* (agency) without *intelligere* (intelligence)" intuitive?',
    options: [
      'A modern dishwasher cleans dishes far more effectively than humans wash by hand—not by achieving human-like liquid intelligence, but by *re-engineering the problem around rotating spray jets, detergents, and enclosed cycles*',
      'A smart thermostat develops heartfelt grief whenever a homeowner lowers the winter temperature',
      'A pocket calculator understands arithmetic better than Gauss because it solves long division faster',
      'An autonomous vacuum cleaner reads Plato’s *Republic* to decide which living-room rug to sweep first',
    ],
    correctIndex: 0,
    correctExplanation:
      'Floridi’s dishwasher/washing-machine analogy clarifies how engineering achieves superhuman task performance (*agere*): engineers don’t build mechanical hands with dishcloths imitating human biology—they *wrap the environment* and redesign the task mechanically/statistically. Similarly, LLMs and AlphaZero dominate chess and text synthesis through statistical engineering rather than human-like biological comprehension (*intelligere*).',
    teachingTakeaway:
      'Engineering succeeds by exploiting non-human strengths inside structured tasks—so task mastery never automatically proves human-like inner understanding.',
    distractorAnalysis: {
      1: {
        trapName: 'Thermostat Anthropomorphism',
        whyTempting: 'John McCarthy and Dennett famously debated thermostats!',
        refutation: 'Neither Floridi nor McCarthy claims thermostats feel heartfelt grief.',
      },
      2: {
        trapName: 'Speed-Equals-Understanding Fallacy',
        whyTempting: 'Calculators outrun humans effortlessly.',
        refutation: 'Speed at formal arithmetic proves zero conscious semantic insight—the exact point Floridi makes.',
      },
      3: {
        trapName: 'Satirical Fiction',
        whyTempting: 'Humorous robot image.',
        refutation: 'Roombas rely on bump sensors and SLAM mapping, illustrating effective non-intelligent *agere*.',
      },
    },
  },
  {
    id: 'ai-q110',
    number: 110,
    tier: 'Intermediate',
    subfield: SF.SEMANTICS,
    topic: 'Harnad’s Hybrid Robotic Solution',
    sourceAnchor: 'Stevan Harnad, "The Symbol Grounding Problem" (Physica D, 1990)',
    stem: 'Why did Stevan Harnad propose combining *connectionist iconic/categorical perception* with *symbolic composition* to solve the Symbol Grounding Problem?',
    options: [
      'Connectionist sensory feature-detectors anchor elementary concepts ("horse", "stripes") directly to physical sensory invariants, and symbolic rules then compose those grounded primitives effortlessly into novel complex concepts ("zebra")',
      'Because Harnad thought connectionism could never learn any visual categories on its own',
      'Because symbolic composition works only when disconnected completely from external optical cameras',
      'To prove John Searle’s Biological Naturalism mathematically inside a LISP program',
    ],
    correctIndex: 0,
    correctExplanation:
      'Harnad (1990) realized neither paradigm works alone: pure symbolic systems remain trapped in ungrounded symbol-strings (Chinese-Chinese dictionary), while pure low-level sensory networks struggle with rapid systematic linguistic abstraction. If robotic sensors form *iconic* and *categorical* representations (horse + stripes) grounded in causal interaction, higher symbolic combinations ("zebra = horse + stripes") inherit grounding *from below*.',
    teachingTakeaway:
      'Bottom-up neural grounding + top-down symbolic composition was Harnad’s blueprint for hybrid neuro-symbolic grounding.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Connectionist Distortion',
        whyTempting: 'Knows Harnad introduced symbols too.',
        refutation: 'Harnad explicitly assigned *categorical perception* to connectionist neural networks as the essential grounding base!',
      },
      2: {
        trapName: 'Disembodiment Inversion',
        whyTempting: 'GOFAI worked disembodied.',
        refutation: 'Harnad insisted elementary symbols *must* stay anchored to continuous sensorimotor transduction.',
      },
      3: {
        trapName: 'Searle Alignment Myth',
        whyTempting: 'Both wrote about Chinese dictionaries/rooms.',
        refutation: 'Harnad proposed a *computational/robotic solution* to grounding—whereas Searle rejected robotic grounding as still merely syntactic.',
      },
    },
  },
  {
    id: 'ai-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Integrated Information Theory (IIT) & Transformers',
    sourceAnchor: 'Giulio Tononi (2004/2014) & Patrick Butlin, Robert Long et al. (2023)',
    stem: 'Why did Butlin, Long et al. (2023) notably *exclude* Integrated Information Theory (IIT) from their primary practical indicator checklist for AI consciousness?',
    options: [
      'Because IIT’s core quantity ($\Phi$) is computationally intractable to calculate for large systems and implies strict *architecture-specific* claims (often penalizing standard feedforward or simulated Von Neumann software architectures) that remain philosophically and empirically contested',
      'Because IIT proves that every transformer GPU already achieves infinite $\Phi$ consciousness automatically',
      'Because Giulio Tononi proved in 2023 that biological brains contain zero integrated information',
      'Because IIT applies exclusively to pure text strings rather than physical hardware networks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Butlin et al. (2023) deliberately prioritized computational functionalist theories (GWT, RPT, HOT, Attention Schema, Predictive Processing) and set aside IIT because: (1) computing exact $\Phi$ scales super-exponentially, making it unusable on billion-parameter nets; and (2) IIT makes strong anti-functionalist substrate/wiring claims (a functionally equivalent feedforward simulation has $\Phi = 0$, whereas a physical grid of inactive XOR gates could have high $\Phi$).',
    teachingTakeaway:
      'Under IIT, even an exact functional software simulation on a standard CPU clock can score $\Phi \approx 0$—highlighting how non-functionalist IIT diverges from GWT/HOT.',
    distractorAnalysis: {
      1: {
        trapName: 'Opposite $\Phi$ Verdict',
        whyTempting: 'Big complex GPUs feel highly integrated.',
        refutation: 'IIT actually predicts feedforward layers and time-multiplexed Von Neumann architectures have *very low or zero* $\Phi$ compared to densely recurrent analog hardware!',
      },
      2: {
        trapName: 'Bio-$\Phi$ Denial',
        whyTempting: 'Random reversal.',
        refutation: 'Tononi explicitly designed IIT around thalamocortical mammalian brains as high-$\Phi$ paradigms.',
      },
      3: {
        trapName: 'Text-Only Misreading',
        whyTempting: 'Confuses IIT with NLP.',
        refutation: 'IIT concerns physical cause-effect power of hardware mechanisms—not text strings at all.',
      },
    },
  },
  {
    id: 'ai-q112',
    number: 112,
    tier: 'Advanced',
    subfield: SF.LLM_INTERP,
    topic: 'Distributional Hypothesis vs. Referential Meaning',
    sourceAnchor: 'J. R. Firth (1957), Emily M. Bender & Alexander Koller (2020), & Ellie Pavlick (2023)',
    stem: 'What philosophical tension arises between J. R. Firth’s *Distributional Hypothesis* ("You shall know a word by the company it keeps") and externalist theories of *referential semantics*?',
    options: [
      'Distributional geometry captures rich structural *intralinguistic* conceptual relations ("doctor" near "nurse", "red" near "orange"), yet two different domains with identical internal word-graph structure (like an ungrounded alien dictionary) still leave words unanchored to *which physical objects* they refer to',
      'Firth’s hypothesis proved that word co-occurrence graphs automatically establish causal physical contact with distant galaxies',
      'Referential semantics denies that words ever appear near related words in natural corpora',
      'Distributional embeddings require human beings to hand-code every dictionary definition before training',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think of a color map whose relative distances match red-orange-yellow-green-blue *up to an arbitrary rotation*: internal distributional similarity (*relational geometry*) can mirror real-world conceptual structure strikingly well (as Pavlick notes), yet without external anchoring (*grounding*), an isomorphic graph cannot distinguish "red" from "blue" (or real dragons from fictional unicorns) in world reference.',
    teachingTakeaway:
      'Distributional co-occurrence recovers *relative conceptual structure*—but *referential anchoring* pins that floating map onto the actual world.',
    distractorAnalysis: {
      1: {
        trapName: 'Magic Graph Grounding',
        whyTempting: 'Relational structure is surprisingly rich.',
        refutation: 'As Bender & Koller (and Harnad’s Chinese dictionary) emphasize, internal structural isomorphism alone lacks external referential anchor.',
      },
      2: {
        trapName: 'Corpus-Denial Strawman',
        whyTempting: 'Pits theories against basic facts.',
        refutation: 'Referentialists obviously grant words correlate statistically in corpora; they deny correlations *suffice* for world-reference.',
      },
      3: {
        trapName: 'Hand-Coding Misconception',
        whyTempting: 'Mixes WordNet with word2vec/transformers.',
        refutation: 'Distributional semantics learns embeddings automatically from unlabeled text co-occurrence.',
      },
    },
  },
  {
    id: 'ai-q113',
    number: 113,
    tier: 'Advanced',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Deskilling & Epistemic Paternalism',
    sourceAnchor: 'Andy Clark (2008), Paul Humphreys (2004), & Brian Cantwell Smith (2019)',
    stem: 'Why does routine reliance on opaque AI diagnostic or legal tools create a paradoxical *accountability-and-vigilance trap* for human professionals?',
    options: [
      'Institutions cite a "human-in-the-loop" to preserve moral responsibility, yet because the AI is opaque and usually accurate, the human either rubber-stamps errors out of automation bias or loses the tacit judgment required to override rare subtle failures',
      'Because legal statutes forbid human doctors or lawyers from ever disagreeing with machine learning outputs',
      'Because human-in-the-loop oversight makes deep learning systems run deterministically without weights',
      'Because professionals become superhumanly vigilant precisely when automated systems succeed 99.9% of the time',
    ],
    correctIndex: 0,
    correctExplanation:
      'Madeleine Clare Elish called this the "moral crumple zone": deploy an opaque autonomous system, slap a nominal human supervisor in charge, and when the rare catastrophic edge-case fails, blame the human! Meanwhile, high baseline accuracy breeds *automation complacency* and gradual *deskilling*, eroding the very Smithian *judgment* needed to catch the AI’s blind spots.',
    teachingTakeaway:
      '"Human-in-the-loop" fails as an ethical safeguard if opacity and automation bias reduce the human to an overwhelmed rubber-stamp.',
    distractorAnalysis: {
      1: {
        trapName: 'Fake Legal Prohibition',
        whyTempting: 'Institutional pressure *feels* coercive.',
        refutation: 'Legally humans retain authority; the trap is *cognitive/organizational automation bias*, not statutory bans on disagreement.',
      },
      2: {
        trapName: 'Weight-Erasure Nonsense',
        whyTempting: 'Random tech mashup.',
        refutation: 'Human oversight never changes how inference computes over weights.',
      },
      3: {
        trapName: 'Inverted Vigilance Psychology',
        whyTempting: 'Wishes humans stayed alert.',
        refutation: 'Decades of human-factors aviation/medical psychology prove *rare failure rates* destroy human vigilance rather than sharpening it.',
      },
    },
  },
  {
    id: 'ai-q114',
    number: 114,
    tier: 'Expert',
    subfield: SF.EMBODIED,
    topic: 'AlphaZero vs. Dreyfusian Coping',
    sourceAnchor: 'Hubert L. Dreyfus (1992/2007) & Cameron Buckner (2024)',
    stem: 'How does AlphaZero’s mastery of Go and chess via deep value/policy networks plus self-play simultaneously *vindicate* and *challenge* Hubert Dreyfus’s classic critique of chess AI?',
    options: [
      'It vindicates Dreyfus’s claim that intuitive *pattern recognition* ("value/policy intuition" over massive brute-force static heuristics) beats rigid GOFAI rules—yet challenges his earlier skepticism about disembodied neural pattern-learning inside well-defined closed rule-games without human physical embodiment',
      'AlphaZero proved Dreyfus completely wrong by winning purely through unguided 1960s brute-force minimax search without neural nets',
      'AlphaZero failed to beat amateur human Go players because it lacked existential Heideggerian care (*Sorge*)',
      'Dreyfus himself programmed AlphaZero’s Monte Carlo Tree Search algorithm in 1972',
    ],
    correctIndex: 0,
    correctExplanation:
      'Remember Dreyfus famously lost to Mac Hack VI in 1967, then rightly pointed out chess’s closed board isn’t the messy open world. DeepMind’s AlphaZero replaced hand-engineered symbolic heuristics with learned neural policy/value "intuition" evaluating board gestalts—mirroring Dreyfus’s holistic pattern recognition—yet mastered closed board games without a physical body! Still, in messy *open-world* robotics and real-life social relevance, Dreyfus’s frame/care challenge endures.',
    teachingTakeaway:
      'Closed rule-bound games yield to disembodied neural intuition + search; open-ended physical and social life remains far closer to Dreyfus’s unresolved boundary.',
    distractorAnalysis: {
      1: {
        trapName: 'Deep Blue Conflation',
        whyTempting: 'IBM’s Deep Blue (1997) really *did* rely heavily on brute-force alpha-beta search + hand-tuned heuristics!',
        refutation: 'Deep Blue was GOFAI brute-force search; *AlphaZero* replaced hand-coded heuristics with deep neural pattern evaluation + MCTS.',
      },
      2: {
        trapName: 'Capability Denial',
        whyTempting: 'Assumes existential stakes are needed even for board games.',
        refutation: 'AlphaZero superhumanly crushed top human Go champions and Stockfish without biological stakes.',
      },
      3: {
        trapName: 'Timeline Inversion',
        whyTempting: 'Absurd historical claim.',
        refutation: 'Dreyfus was a phenomenologist critic at MIT/Berkeley, not an AlphaZero engineer.',
      },
    },
  },
  {
    id: 'ai-q115',
    number: 115,
    tier: 'Basic',
    subfield: SF.COMPUTABILITY,
    topic: 'Turing Test & Conversational Indistinguishability',
    sourceAnchor: 'Alan M. Turing, "Computing Machinery and Intelligence" (1950)',
    stem: 'Why did Alan Turing choose *purely typed teletype dialogue* (rather than physical appearance or robotic agility) for his 1950 Imitation Game?',
    options: [
      'To avoid penalizing an intelligent machine unfairly simply because its metallic chassis looks inhuman or lacks human skin and voice',
      'Because Turing believed human physical bodies play zero role in intelligent human behavior',
      'Because typewriters were unhackable by Gödel’s Incompleteness Theorem',
      'Because Turing wanted to guarantee no machine could ever pass the test before the year 3000',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing explicitly wrote: "We do not wish to penalize the machine for its inability to shine in beauty competitions, nor to penalize a man for losing in a race against an aeroplane." Separating verbal reasoning over teletype prevented superficial biological appearance bias—while still allowing wide-ranging open-ended interrogation of wit, poetry, math, and commonsense.',
    teachingTakeaway:
      'Teletype isolation aimed to filter out superficial species prejudice—though later critics (Block, Searle, Dreyfus) noted it also hid lack of internal mechanism or bodily grounding.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Body Overreach',
        whyTempting: 'Teletype ignores physical shape.',
        refutation: 'In "Intelligent Machinery" (1948), Turing actually noted that giving a machine eyes, hands, and legs could aid learning—he restricted the 1950 *test* to teletype for fairness.',
      },
      2: {
        trapName: 'Logic Non-Sequitur',
        whyTempting: 'Random technical word drop.',
        refutation: 'Teletype has nothing to do with Gödelian incompleteness.',
      },
      3: {
        trapName: 'Chronological Inversion',
        whyTempting: 'Opposite of Turing’s real prediction.',
        refutation: 'Turing famously predicted machines would fool interrogators ~30% of the time in 5-minute tests within 50 years (by ~2000).',
      },
    },
  },
  {
    id: 'ai-q116',
    number: 116,
    tier: 'Basic',
    subfield: SF.SEMANTICS,
    topic: 'Syntactic Rules vs. Semantic Reference',
    sourceAnchor: 'John R. Searle (1980) & Stevan Harnad (1990)',
    stem: 'In philosophy of AI, what basic contrast separates *syntax* from *semantics*?',
    options: [
      '*Syntax* concerns formal rules for manipulating symbol shapes based strictly on structural form, whereas *semantics* concerns what those symbols *mean, represent, or refer to* in the world',
      '*Syntax* applies strictly to spoken human audio, whereas *semantics* applies strictly to computer source code',
      '*Syntax* measures how fast a GPU computes matrix products, whereas *semantics* measures memory bandwidth',
      'Both terms mean identical formal operations inside Turing’s 1936 tape rules',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think of proofreading a foreign sentence you don’t understand: you might verify matching parentheses or rule-permitted symbol substitutions (*syntax*) without knowing whether the sentence talks about strawberries or black holes (*semantics*). Searle’s axiom—"programs are purely formal (syntactic); minds have contents (semantics)"—hinges entirely on this distinction.',
    teachingTakeaway:
      'Shape-manipulation rules (*syntax*) never automatically fix world-directed reference and meaning (*semantics*).',
    distractorAnalysis: {
      1: {
        trapName: 'Medium Swap Error',
        whyTempting: 'Code has syntax errors!',
        refutation: 'Natural speech has both syntax (grammar) and semantics (meaning); computer programs are defined formally via syntax.',
      },
      2: {
        trapName: 'Hardware Metric Confusion',
        whyTempting: 'Tech buzzwords.',
        refutation: 'Syntax and semantics are logical/linguistic categories, not GPU FLOPs or RAM speeds.',
      },
      3: {
        trapName: 'Collapsed Distinction',
        whyTempting: 'Eliminates the whole philosophical debate.',
        refutation: 'Turing machines operate purely syntactically; collapsing semantics into syntax begs the central question of AI philosophy.',
      },
    },
  },
  {
    id: 'ai-q117',
    number: 117,
    tier: 'Intermediate',
    subfield: SF.COMPUTABILITY,
    topic: 'Complexity vs. Computability Bounds',
    sourceAnchor: 'Michael Sipser / Theory of Computation & B. Jack Copeland (2002)',
    stem: 'Why must philosophy of AI carefully separate *Turing uncomputability* (like the Halting Problem) from *computational intractability* (like NP-hard or exponential search explosion)?',
    options: [
      'An uncomputable problem cannot be solved by *any* algorithm even given infinite time, whereas an intractable problem *is* computable in principle yet requires astronomical time/memory on realistic hardware—making clever heuristic approximations (like deep nets) vital in practice',
      'An intractable problem violates Gödel’s theorems, whereas an uncomputable problem runs in constant $O(1)$ time',
      'Quantum computers solve all uncomputable problems trivially in linear time',
      'Intractable problems exist only inside biological brains and never affect silicon programs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Many AI difficulties (Go branching, protein folding, broad Frame Problem search) are mathematically *computable* in finite steps—just astronomically slow ($10^{170}$ states!). Confusing intractable search with mathematical uncomputability hides *why* heuristic statistical AI (like neural value networks or Monte Carlo sampling) transforms real intelligence despite staying strictly inside Turing-computable bounds.',
    teachingTakeaway:
      'You don’t need hypercomputation to bypass brute-force combinatorial explosion; heuristic approximation inside Turing bounds solves intractable spaces practically.',
    distractorAnalysis: {
      1: {
        trapName: 'Exact Polarity Inversion',
        whyTempting: 'Swaps the two terms cleanly.',
        refutation: 'Uncomputable problems have *no algorithm at all*; intractable problems simply exceed feasible time/space budgets.',
      },
      2: {
        trapName: 'Quantum Hypercomputation Myth',
        whyTempting: 'Quantum speedups get exaggerated into magical omnipotence.',
        refutation: 'Standard quantum circuits remain strictly Turing-computable (BQP $\subseteq$ PSPACE $\subseteq$ Turing-decidable).',
      },
      3: {
        trapName: 'Silicon Immunity Illusion',
        whyTempting: 'CPUs feel impossibly fast.',
        refutation: 'Exponential combinatorics defeats even planetary-scale silicon supercomputers rapidly.',
      },
    },
  },
  {
    id: 'ai-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Predictive Processing & Active Inference in AI',
    sourceAnchor: 'Andy Clark (2013/2016) & Patrick Butlin, Robert Long et al. (2023)',
    stem: 'How does *predictive processing* conceptualize perception and action in a unified computational loop compared to passive feed-forward classifiers?',
    options: [
      'A hierarchical generative model continuously sends *top-down predictions* down to meet incoming sensory signals, passing upward only unexplained *prediction errors*—and can minimize errors either by updating beliefs (perception) or acting on the world to make predictions come true (*active inference*)',
      'The brain stores zero prior expectations and waits passively for raw pixels to trigger one-way reflex buttons',
      'Predictive processing rejects all probabilistic statistics in favor of deterministic Cartesian innate ideas',
      'Transformers already execute full continuous physical active inference whenever answering static trivia prompts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Predictive processing (Karl Friston, Andy Clark, Jakob Hohwy) turns passive bottom-up recognition upside down: the mind is a bidirectional hierarchy constantly guessing sensory input from top to bottom and updating internal models via precision-weighted *prediction error*. Extending into *active inference*, embodied agents act to fulfill expected interoceptive/exteroceptive trajectories—yielding agency indicators examined by Butlin et al.',
    teachingTakeaway:
      'Bidirectional top-down prediction + bottom-up error correction + active physical control differs radically from one-shot static text prediction.',
    distractorAnalysis: {
      1: {
        trapName: 'Classic Feedforward Description',
        whyTempting: 'Describes standard CNNs.',
        refutation: 'Predictive processing centers on *top-down generative expectations*, the exact opposite of passive bottom-up pixel pushing.',
      },
      2: {
        trapName: 'Anti-Bayesian Fabrication',
        whyTempting: 'Mixes rationalism with Bayesian brains.',
        refutation: 'Predictive processing is inherently *probabilistic/Bayesian* precision-weighted inference.',
      },
      3: {
        trapName: 'Disembodied Transformer Overclaim',
        whyTempting: 'LLMs also predict next tokens!',
        refutation: 'Static autoregressive token prediction lacks bidirectional sensory error feedback and closed-loop physical active inference in a real environment.',
      },
    },
  },
  {
    id: 'ai-q119',
    number: 119,
    tier: 'Advanced',
    subfield: SF.GOFAI_ARCH,
    topic: 'Buckner on Locke, Hume & Attention',
    sourceAnchor: 'Cameron J. Buckner, From Deep Learning to Rational Machines (OUP, 2024)',
    stem: 'Which faculty emphasized by historical empiricists (especially William James and Mary Shepherd) does Cameron Buckner highlight as essential to upgrade mere associative deep nets into *rational machines*?',
    options: [
      'Controlled *executive attention, metacognitive reflection, and imaginative causal counterfactual simulation*—allowing a system to evaluate and veto its own fast System-1 statistical impulses rather than passively uttering the first plausible continuation',
      'Eliminating all hidden layers and regressing to single-layer perceptrons from 1958',
      'Replacing gradient descent completely with rigid Aristotelian syllogism lookup tables',
      'Hard-coding an innate complete encyclopedia of 21st-century science prior to any training',
    ],
    correctIndex: 0,
    correctExplanation:
      'Buckner argues empiricist philosophy never reduced human rationality to blind reflex habits. Thinkers like Hume, Shepherd, and James traced how active *attention*, self-directed *imagination*, and *executive reflection* critique raw associative impressions—pointing directly toward modern reasoning-time search, self-critique, world-model simulation, and metacognitive error detection in AI.',
    teachingTakeaway:
      'Fast pattern intuition alone isn’t full rationality—you also need reflective executive scrutiny over your own candidate thoughts.',
    distractorAnalysis: {
      1: {
        trapName: 'Architectural Regression',
        whyTempting: 'Simpler looks cleaner.',
        refutation: 'Single-layer perceptrons cannot even learn XOR; Buckner builds *upon* deep hierarchical networks.',
      },
      2: {
        trapName: 'Pure GOFAI Return',
        whyTempting: 'Classical reasoning uses syllogisms.',
        refutation: 'Buckner specifically develops an *empiricist* path from deep learning to rationality rather than abandoning neural networks.',
      },
      3: {
        trapName: 'Radical Nativist Solution',
        whyTempting: 'Pre-loaded knowledge helps.',
        refutation: 'Hard-coding all science contradicts Buckner’s deep-empiricist developmental model.',
      },
    },
  },
  {
    id: 'ai-q120',
    number: 120,
    tier: 'Advanced',
    subfield: SF.LLM_INTERP,
    topic: 'Mechanistic Interpretability vs. Behavioral Evals',
    sourceAnchor: 'Neel Nanda (2023) & Raphaël Millière & Cameron Buckner (2024)',
    stem: 'Why can two language models achieve identical 90% scores on an external behavioral benchmark yet differ radically under *mechanistic interpretability*?',
    options: [
      'One model may have compressed a genuine generalizable algorithm (e.g., an abstract world-model or recursive arithmetic circuit) while the other relies on brittle superficial training-data heuristics ("Clever Hans" shortcuts) that collapse under minor distribution shifts',
      'Because mechanistic interpretability only measures electricity consumption in watts rather than internal circuits',
      'Because behavioral benchmarks always contain deliberate mathematical errors inserted by researchers',
      'Because identical benchmark scores guarantee identical parameter weight values bit-for-bit',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as the famous horse Clever Hans didn’t learn arithmetic—he watched subtle facial cues from his trainer—a neural network can hit 90% on benchmarks via spurious lexical cues ("whenever ’not’ appears, pick answer B"). Mechanistic interpretability opens the hood (circuits, activations, ablation) to distinguish fragile shortcuts from robust algorithmic generalization.',
    teachingTakeaway:
      'Behavioral equivalence on finite tests underdetermines internal cognitive mechanism—Ned Block’s psychologism lesson reborn inside modern interpretability.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Power Confusion',
        whyTempting: 'Physical measurement distraction.',
        refutation: 'Mechanistic interpretability reverse-engineers computational circuits and causal features inside weights/activations, not wattage.',
      },
      2: {
        trapName: 'Benchmark Cynicism Fabrication',
        whyTempting: 'Benchmarks do have occasional typos.',
        refutation: 'The philosophical point holds even for spotless error-free benchmarks: multiple algorithms can produce identical scores on finite test sets.',
      },
      3: {
        trapName: 'Weight-Uniqueness Myth',
        whyTempting: 'Sounds mathematically neat.',
        refutation: 'Neural loss landscapes exhibit massive symmetry and degeneracy—vastly different internal circuits can match on a narrow eval.',
      },
    },
  },
  {
    id: 'ai-q121',
    number: 121,
    tier: 'Expert',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Multiple Realizability & Grain-of-Analysis Problem',
    sourceAnchor: 'Ned Block (1978), David Chalmers (1995/2011), & Gualtiero Piccinini (2015)',
    stem: 'In evaluating whether silicon AI is "functionally isomorphic" to a human brain, why does the *grain of functional abstraction* pose a decisive philosophical dilemma?',
    options: [
      'If described too coarsely (mere input-output chat), unintelligent lookup trees (Blockhead) look "equivalent"; if described too finely (every biological ATP ion channel), silicon hardware gets excluded arbitrarily—forcing theorists to justify the principled *cognitive grain* (such as neural-circuit causal topology)',
      'Because silicon microprocessors have physical transistor grain sizes smaller than hydrogen atoms',
      'Because choosing a coarse grain automatically violates Turing’s 1936 Halting Theorem',
      'Because Piccinini proved that no functional equivalence relation can ever exist between any two biological brains',
    ],
    correctIndex: 0,
    correctExplanation:
      'Functionalists claim "same causal organization $\Rightarrow$ same mentality"—but at *what level*? At pure behavioral grain, Blockhead matches you yet has no mind; at quantum-chemical grain, even two human brains differ slightly and silicon can never match carbon! Thus Chalmers (CSA substate causal topology), Piccinini (mechanistic vehicle-processing level), and Butlin et al. (computational correlates) work hard to identify the principled explanatory grain.',
    teachingTakeaway:
      'Every claim of "computational equivalence" hides an implicit level-of-abstraction choice—getting that grain right decides both triviality and substrate neutrality.',
    distractorAnalysis: {
      1: {
        trapName: 'Semiconductor Fabrication Pun',
        whyTempting: 'Literal "grain size" in materials science.',
        refutation: '"Grain of analysis" means level of explanatory abstraction (behavior vs. algorithmic circuit vs. molecular physics)—not silicon wafer lithography.',
      },
      2: {
        trapName: 'Halting Misattribution',
        whyTempting: 'Computability word-drop.',
        refutation: 'Coarse-graining state spaces does not break halting undecidability.',
      },
      3: {
        trapName: 'Solipsistic Fabrication',
        whyTempting: 'Brains vary individually.',
        refutation: 'Piccinini explicitly grounds shared mechanistic computational types across diverse individual brains and artifacts.',
      },
    },
  },
  {
    id: 'ai-q122',
    number: 122,
    tier: 'Basic',
    subfield: SF.EMBODIED,
    topic: 'Situatedness vs. Disembodied Planning',
    sourceAnchor: 'Rodney A. Brooks (1991) & Andy Clark (1997)',
    stem: 'What does it mean in embodied AI to say an agent is *situated* rather than operating solely in a disembodied symbolic sandbox?',
    options: [
      'The agent is embedded directly inside a real, dynamic physical or environmental context whose immediate sensory cues continuously guide action without waiting for complete abstract world reconstruction',
      'The agent sits permanently bolted inside a soundproof server rack with zero cameras or actuators',
      'The agent can only answer trivia questions about geography and historical GPS coordinates',
      'The agent refuses to learn from experience and strictly executes pre-written theorem proofs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Brooks and Clark define *situatedness* as operating directly in the here-and-now of a real surrounding environment: dealing with changing obstacles, lighting, and friction in real time rather than manipulating static, sanitized symbolic puzzles inside an isolated terminal.',
    teachingTakeaway:
      'A situated robot lets environmental feedback do half the cognitive work instead of storing every detail in memory.',
    distractorAnalysis: {
      1: {
        trapName: 'Exact Physical Opposite',
        whyTempting: '"Situated" sounds stationary ("sitting in place").',
        refutation: 'Situatedness means *embedded interactively in a world*—the opposite of an isolated server box.',
      },
      2: {
        trapName: 'Geographic Wordplay',
        whyTempting: '"Situated" $\to$ location trivia.',
        refutation: 'Knowing Paris’s coordinates from text is ungrounded trivia, not active environmental situatedness.',
      },
      3: {
        trapName: 'GOFAI Confusion',
        whyTempting: 'Theorem provers run offline.',
        refutation: 'Situated agents adapt dynamically to real-time environmental flow rather than freezing inside static proofs.',
      },
    },
  },
  {
    id: 'ai-q123',
    number: 123,
    tier: 'Basic',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Human-AI Epistemic Calibration',
    sourceAnchor: 'Andy Clark (2008) & Juan Durán & Nico Formanek (2018)',
    stem: 'Why is *calibrated skepticism*—knowing *which* domains an AI reliably handles versus where it fails silently—the core virtue of effective human-AI collaboration?',
    options: [
      'Because neither blind over-trust (accepting fabricated citations) nor blanket cynical rejection (discarding valid computational discovery) maximizes epistemic truth—reliability depends on matching verification effort to domain risk and error profiles',
      'Because modern AI systems are 100% accurate on mathematics and 0% accurate on grammar',
      'Because skepticism prevents AI systems from running gradient descent during user conversations',
      'Because calibrated skepticism converts non-conscious transformers into conscious moral persons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whether using AlphaFold in structural biology or an LLM for literature synthesis, users face two symmetric traps: *automation bias* (swallowing fluent hallucinations whole) and *algorithm aversion* (refusing genuinely superior pattern tools out of distrust). Calibrated epistemic reliance verifies high-stakes claims independently while harnessing computational strengths safely.',
    teachingTakeaway:
      'Treat AI outputs like high-speed draft hypotheses from a brilliant, tireless, ungrounded collaborator—trust where verified, verify where high-stakes.',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted & Absurd Split',
        whyTempting: 'Simplistic stereotypes.',
        refutation: 'LLMs actually nail grammar effortlessly while notoriously stumbling on multi-step exact math without tools!',
      },
      2: {
        trapName: 'Training-Inference Mix-up',
        whyTempting: 'Confuses user prompt caution with training optimization.',
        refutation: 'Frozen LLMs don’t run gradient descent during inference regardless of user skepticism.',
      },
      3: {
        trapName: 'Personhood Leap',
        whyTempting: 'Conflates epistemic calibration with ontology.',
        refutation: 'Calibrated human verification manages reliability; it doesn’t transform software into conscious persons.',
      },
    },
  },
  {
    id: 'ai-q124',
    number: 124,
    tier: 'Intermediate',
    subfield: SF.SEMANTICS,
    topic: 'Turing’s Solipsism Worry & Other Minds',
    sourceAnchor: 'Alan M. Turing (1950) & John R. Searle (1980)',
    stem: 'Why did Alan Turing invoke the *Problem of Other Minds* against Professor Geoffrey Jefferson’s Argument from Consciousness—and why did John Searle find that reply unpersuasive in 1980?',
    options: [
      'Turing argued that strictly speaking the only way to be *sure* a being feels consciousness is *to be that being*, so denying machines via consciousness collapses into solipsism unless we use polite behavioral conventions; Searle countered that cognitive science already rejects behaviorism and tests *causal mechanisms*, not solipsistic guesswork',
      'Turing agreed with Jefferson that no human other than Turing himself is conscious',
      'Searle conceded that passing a 5-minute chat proves both machines and rocks feel emotional sonnets',
      'Turing argued that biological brains never feel emotion either, eliminating consciousness for humans and AI alike',
    ],
    correctIndex: 0,
    correctExplanation:
      'When Jefferson claimed a machine cannot write a sonnet *from felt emotion*, Turing snapped back: by that standard, how do you know *other humans* aren’t zombies except by polite behavioral convention (otherwise you land in solipsism)? Searle’s "Other Minds Reply" rejoinder (1980) was sharp: we don’t merely look at other humans’ behavior—we know we share the same *causal neurobiological brain chemistry*, whereas in the Chinese Room we *know* the mechanism inside is purely syntactic!',
    teachingTakeaway:
      'Behavioral inference works reasonably across *biologically similar humans*; when internal causal mechanisms diverge radically (brain vs. rulebook), outward behavior loses evidential power.',
    distractorAnalysis: {
      1: {
        trapName: 'Endorsing Solipsism',
        whyTempting: 'Turing literally discusses solipsism.',
        refutation: 'Turing raised solipsism as a *reductio* against Jefferson’s criterion, *not* because Turing believed only he was conscious!',
      },
      2: {
        trapName: 'Searle Position Inversion',
        whyTempting: 'Swaps Searle’s stance.',
        refutation: 'Searle fiercely attacked behaviorism and denied that 5-minute chat proves machine consciousness.',
      },
      3: {
        trapName: 'Eliminativist Misattribution',
        whyTempting: 'Reads Turing as an eliminativist.',
        refutation: 'Turing accepted human consciousness and even telepathy worries casually—he used other minds pragmatically to defend behavioral testing.',
      },
    },
  },
  {
    id: 'ai-q125',
    number: 125,
    tier: 'Intermediate',
    subfield: SF.LLM_INTERP,
    topic: 'Bender & Koller vs. Othello-GPT',
    sourceAnchor: 'Emily Bender & Alexander Koller (2020) & Kenneth Li et al. (2023)',
    stem: 'What direct empirical challenge did Othello-GPT (Li et al., 2023) pose to sweeping generalizations drawn from Bender & Koller’s 2020 Octopus Test?',
    options: [
      'Even trained purely on move sequences ("C4 D3...") with *zero* explicit board diagrams or spatial rules, the transformer spontaneously inferred and causally used an internal 8x8 spatial board representation—proving pure sequence prediction can induce *structural world-models* rather than shallow surface patterns',
      'Othello-GPT proved that pure text-only transformers feel phenomenal emotion and existential care while playing games',
      'Othello-GPT directly refuted Bender & Koller’s Octopus Test by catching a real bear on an island without physical sensors',
      'Othello-GPT proved that neural networks only ever memorize n-gram token frequencies without internal geometry',
    ],
    correctIndex: 0,
    correctExplanation:
      'Critics often misread Bender & Koller as proving pure next-token models *cannot build internal models at all*. Othello-GPT showed that predicting legal next-move tokens forces a transformer to reconstruct the hidden 2D board geometry causally in its hidden states! Crucially, however, Othello’s world is a closed deterministic symbol-state game—so whether pure text induces full *referential grounding* in messy physical coconuts and bears remains distinct.',
    teachingTakeaway:
      'Othello-GPT defeats naive "mere surface n-gram" dismissals without erasing Bender & Koller’s deeper point about messy physical world-grounding.',
    distractorAnalysis: {
      1: {
        trapName: 'Consciousness Overreach',
        whyTempting: 'Equates "world model" with sentience.',
        refutation: 'Representing a 64-square board linearly implies zero phenomenal consciousness or existential care.',
      },
      2: {
        trapName: 'Closed-vs.-Open Domain Conflation',
        whyTempting: 'Treats Othello as solving all grounding.',
        refutation: 'A closed rule-governed 8x8 board lacks the messy causal physics of physical islands, coconuts, and bears.',
      },
      3: {
        trapName: 'Opposite Empirical Finding',
        whyTempting: 'Repeats the naive stochastic-parrot claim.',
        refutation: 'Causal activation patching in Othello-GPT directly disproved pure n-gram memorization.',
      },
    },
  },
  {
    id: 'ai-q126',
    number: 126,
    tier: 'Advanced',
    subfield: SF.COMPUTABILITY,
    topic: 'Penrose’s Non-Algorithmic Physics (Orch-OR)',
    sourceAnchor: 'Roger Penrose, The Emperor’s New Mind (1989) & Shadows of the Mind (1994)',
    stem: 'Assuming Roger Penrose’s Gödelian anti-mechanism argument *succeeded*, what bold physical conclusion did he draw about the human brain—and why do most physicists and AI philosophers doubt it?',
    options: [
      'Penrose concluded human mathematical insight requires *non-computable quantum-gravity wave-function collapse* inside neuronal microtubules (Orch-OR)—a proposal widely criticized both because the Gödelian argument contains a soundness loophole and because warm, wet brain tissue seems far too decoherent to sustain macroscopic quantum gravity coherence',
      'Penrose concluded that human brains run classical binary FORTRAN programs stored inside mitochondrial DNA',
      'Penrose concluded that Cartesian immaterial souls violate conservation of energy independently of physics',
      'Penrose proved experimentally in 1994 that silicon GPUs run Orch-OR quantum collapse automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Penrose is a physicalist/Platonist, *not* a Cartesian dualist: believing minds transcend Turing computability yet remain physical, he postulated new *non-computable* physics at the quantum-gravity threshold inside tubulin microtubules (with Stuart Hameroff). Critics hit on two fronts: (1) Putnam/Chalmers showed the Gödelian step fails logically without even needing physics; (2) Max Tegmark and physicists calculated thermal decoherence times in warm brain tissue (~$10^{-13}$ s) seem orders of magnitude too fast for neural firing timescales.',
    teachingTakeaway:
      'Even if biological brains exploit subtle quantum physics, Penrose still needs *non-Turing-computable* quantum physics—whereas standard quantum mechanics is Turing-simulable!',
    distractorAnalysis: {
      1: {
        trapName: 'Pro-Algorithm Inversion',
        whyTempting: 'Mixes molecular biology with classical code.',
        refutation: 'Penrose’s entire project is arguing brains are *non-algorithmic*—never classical FORTRAN.',
      },
      2: {
        trapName: 'Dualist Mislabeling',
        whyTempting: 'Anti-AI thinkers often get lumped with Descartes.',
        refutation: 'Penrose explicitly seeks a *physical* (quantum-gravitational) explanation inside microtubules, rejecting immaterial dualism.',
      },
      3: {
        trapName: 'Silicon Orch-OR Fabrication',
        whyTempting: 'Confuses Penrose with quantum computing hype.',
        refutation: 'Penrose argued standard digital silicon computers *cannot* realize non-computable understanding.',
      },
    },
  },
  {
    id: 'ai-q127',
    number: 127,
    tier: 'Advanced',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Implementation & Counterfactual Reliability',
    sourceAnchor: 'David J. Chalmers, "A Computational Foundation for the Study of Cognition" (2011)',
    stem: 'Why does Chalmers’s Combinatorial State Automaton (CSA) definition require *counterfactual reliability* across unrealized input branches to block Putnam-style triviality?',
    options: [
      'Because a rock merely happens to wander along *one* realized thermal trajectory that can be labeled post-hoc to match a single state trace—whereas a real CPU or brain stably transitions reliably across *thousands of unrealized "what-if" input paths* had different inputs arrived',
      'Because counterfactuals prove that rocks secretly think about alternative historical timelines',
      'Because real CPUs can only compute functions when powered off and left idle',
      'Because CSA forbids physical systems from having continuous voltage levels underneath digital gates',
    ],
    correctIndex: 0,
    correctExplanation:
      'Take a rock sitting on a desk for 10 seconds: its realized micro-states follow one fixed sequence $S_1 \to S_2 \to S_3$. You can arbitrarily rename $S_1, S_2, S_3$ to mimic *any* 3-step inputless FSA run! Now feed a genuine CPU *different* input bits (`0` vs `1` at pin 7): its physical causal laws deterministically branch to completely different outputs reliably. The rock lacks structured counterfactual causal isomorphism.',
    teachingTakeaway:
      'What a system *actually did once* is cheap to relabel; what it *lawfully would have done under counterfactual inputs* defines genuine computation.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Rock Mentality',
        whyTempting: 'Wordplay on "counterfactual thinking."',
        refutation: 'Counterfactual reliability describes *physical causal disposition laws* of the mechanism, not rocks daydreaming.',
      },
      2: {
        trapName: 'Power-Off Paradox',
        whyTempting: 'Random hardware contradiction.',
        refutation: 'Unpowered CPUs lose counterfactual branching disposition completely (except static logic layout).',
      },
      3: {
        trapName: 'Anti-Continuity Fabrication',
        whyTempting: 'Confuses digital abstraction with lacking physics.',
        refutation: 'CSA maps *equivalence classes* of continuous physical voltage bands to discrete combinatorial substates cleanly.',
      },
    },
  },
  {
    id: 'ai-q128',
    number: 128,
    tier: 'Expert',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Moor’s Ethical Impact vs. Implicit vs. Explicit Agents',
    sourceAnchor: 'James H. Moor (2006) & Luciano Floridi (2023)',
    stem: 'Using James Moor’s 2006 hierarchy, classify accurately (1) an automated spam filter protecting inbox privacy, (2) a hospital triage system encoding explicit utilitarian QALY rules, and (3) an ordinary steel bridge carrying commuters safely:',
    options: [
      '(3) Ethical Impact Agent (has moral consequences without ethical decision logic), (1) Implicit Ethical Agent (designed with built-in safe operational constraints), (2) Explicit Ethical Agent (formally represents and computes ethical rules)',
      '(3) Full Ethical Agent, (1) Ethical Impact Agent, (2) Implicit Ethical Agent',
      '(1) Full Ethical Agent, (2) Ethical Impact Agent, (3) Implicit Ethical Agent',
      'All three qualify equally as Full Ethical Agents under Moor’s definition because all impact human welfare',
    ],
    correctIndex: 0,
    correctExplanation:
      'Check each tier rigorously: a bridge (or Moor’s own example of a camel/watch) isn’t an autonomous software decision-maker yet carries *ethical impact* on safety and trade; a spam filter or ATM constraint embeds safety/privacy values *implicitly* in its engineering without representing ethics; a medical triage planner computing QALYs and fairness constraints represents moral norms *explicitly*—still stopping short of a conscious *Full Ethical Agent*.',
    teachingTakeaway:
      'Track whether moral values sit *outside in social effects* (Impact), *baked into fixed design constraints* (Implicit), *explicitly represented in software* (Explicit), or *lived consciously* (Full).',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Full-Agent Error',
        whyTempting: 'Important infrastructure feels weighty.',
        refutation: 'A steel bridge has zero consciousness, free will, or intentionality—never a Full Ethical Agent.',
      },
      2: {
        trapName: 'Tier Scrambling',
        whyTempting: 'Mixes up Moor’s four steps.',
        refutation: 'Explicit formal ethics calculators rank *above* implicit safety filters, and neither reaches full conscious personhood.',
      },
      3: {
        trapName: 'Impact-Equals-Personhood Collapse',
        whyTempting: 'Everything ethical affects welfare.',
        refutation: 'Moor literally created his four-tier taxonomy to stop people collapsing mere ethical impact into full moral agency.',
      },
    },
  },
  {
    id: 'ai-q129',
    number: 129,
    tier: 'Basic',
    subfield: SF.GOFAI_ARCH,
    topic: 'Semantic Networks vs. Deep Embeddings',
    sourceAnchor: 'John Haugeland (1985) & Cameron Buckner (2024)',
    stem: 'How do modern dense *vector embeddings* encode conceptual similarity differently from classic GOFAI *semantic networks* (such as WordNet or Cyc)?',
    options: [
      'GOFAI semantic networks connect discrete labeled symbols via explicit human-authored graph edges (`dog IS-A mammal`), whereas dense embeddings position concepts automatically as continuous coordinates learned from statistical context geometry',
      'GOFAI semantic networks use 100-billion floating-point weights trained on raw video, whereas embeddings are handwritten in Latin',
      'Embeddings cannot represent similarity between "dog" and "wolf" at all without explicit manual edges',
      'Semantic networks operate exclusively inside analog quantum hardware',
    ],
    correctIndex: 0,
    correctExplanation:
      'Classic semantic nets relied on painstaking manual curation of discrete nodes and typed links (`canary -> HAS -> wings`), breaking when encountering untyped nuances or vague metaphors. Neural embeddings learn continuous high-dimensional geometries automatically from usage so proximity and directional axes capture graded semantic similarity naturally.',
    teachingTakeaway:
      'Explicit handwritten graph edges vs. learned continuous vector geometry captures the core representational shift from GOFAI to deep learning.',
    distractorAnalysis: {
      1: {
        trapName: 'Total Historical Swap',
        whyTempting: 'Switches the two paradigms cleanly.',
        refutation: 'WordNet/Cyc were manually curated discrete graphs; dense floating-point embeddings come from statistical neural optimization.',
      },
      2: {
        trapName: 'Similarity Blindness Myth',
        whyTempting: 'Assumes only explicit links encode relations.',
        refutation: 'Capturing graded similarity ("dog" close to "wolf") automatically via vector proximity is the *signature strength* of embeddings.',
      },
      3: {
        trapName: 'Quantum Fabrication',
        whyTempting: 'Random tech buzzword.',
        refutation: 'Semantic nets ran on ordinary 1970s–90s digital computers.',
      },
    },
  },
  {
    id: 'ai-q130',
    number: 130,
    tier: 'Basic',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Carbon Chauvinism vs. Substrate Neutrality',
    sourceAnchor: 'Ned Block (1978) & David J. Chalmers (1995/2023)',
    stem: 'What bias do functionalist philosophers criticize under the label *carbon chauvinism*?',
    options: [
      'Assuming dogmatically that consciousness or genuine cognition can *only* arise from terrestrial carbon-based biochemistry rather than evaluating the causal and computational organization of non-biological substrates like silicon',
      'The environmental error of burning too much fossil fuel to cool large GPU data centers',
      'Arguing that silicon chips are already guaranteed to feel deep moral pain right now',
      'The belief that human beings possess zero conscious experiences whatsoever',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ned Block coined "chauvinism" (critiquing both *liberalism* that grants minds to rocks/simple thermostats and *chauvinism* that arbitrarily excludes alien or silicon minds simply for lacking human biochemistry). Substrate neutrality holds that *what a system does functionally/causally* matters more than whether its switches are carbon proteins or silicon transistors.',
    teachingTakeaway:
      'Avoid both extremes: *chauvinism* ("silicon can never be conscious just because it isn’t wet meat") and *naive liberalism* ("any clever chatbot is already sentient").',
    distractorAnalysis: {
      1: {
        trapName: 'Environmental Carbon Pun',
        whyTempting: '"Carbon" dominates climate and AI energy discussions.',
        refutation: 'In philosophy of mind, "carbon chauvinism" refers to organic carbon-12 biochemistry vs. silicon-14 hardware, not CO2 emissions.',
      },
      2: {
        trapName: 'Naive Liberalism (Opposite Error)',
        whyTempting: 'Reverses the bias.',
        refutation: 'Assuming silicon chatbots are definitely conscious right now is *over-attribution/liberalism*, the opposite pole from carbon chauvinism.',
      },
      3: {
        trapName: 'Eliminativism Confusion',
        whyTempting: 'Denies consciousness entirely.',
        refutation: 'Carbon chauvinists insist *humans* are conscious while dogmatically excluding non-carbon substrates.',
      },
    },
  },
  {
    id: 'ai-q131',
    number: 131,
    tier: 'Intermediate',
    subfield: SF.EMBODIED,
    topic: 'Dreyfus on Micro-Worlds Illusion',
    sourceAnchor: 'Hubert L. Dreyfus, What Computers Still Can’t Do (1992)',
    stem: 'Why did Hubert Dreyfus warn that early 1970s "micro-world" AI triumphs (like Terry Winograd’s *SHRDLU* manipulating virtual blocks) created a false illusion of scalable general intelligence?',
    options: [
      'Because closed micro-worlds artificially stripped away open-ended contextual relevance, physical ambiguity, and social common sense—and techniques tailored to tidy toy blocks failed to generalize when dropped into the real world',
      'Because SHRDLU ran illegally on university mainframes without MIT ethics approval',
      'Because virtual blocks violated the mathematical axioms of Euclidean geometry',
      'Because micro-worlds relied too heavily on embodied robotic arms and chaotic real-world noise',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a sanitized domain of five colored blocks and pyramids on a virtual table, every object, predicate, and verb can be enumerated cleanly—making GOFAI look on the verge of human language comprehension! Dreyfus correctly predicted that scaling from toy micro-worlds to messy everyday situations fails because real-world relevance isn’t a finite union of tidy micro-worlds.',
    teachingTakeaway:
      'Always ask whether an AI benchmark succeeds by sanitizing away the open-ended contextual ambiguity that defines real intelligence.',
    distractorAnalysis: {
      1: {
        trapName: 'Administrative Fiction',
        whyTempting: 'Irrelevant distractor.',
        refutation: 'SHRDLU was a celebrated flagship MIT AI Lab project.',
      },
      2: {
        trapName: 'Geometry Non-Sequitur',
        whyTempting: 'Mentions blocks.',
        refutation: 'SHRDLU operated cleanly inside formal 3D block geometry.',
      },
      3: {
        trapName: 'Exact Opposite Characterization',
        whyTempting: 'Confuses SHRDLU with physical robotics.',
        refutation: 'SHRDLU was purely *virtual/disembodied* software—its lack of chaotic physical noise was precisely Dreyfus’s diagnosis.',
      },
    },
  },
  {
    id: 'ai-q132',
    number: 132,
    tier: 'Intermediate',
    subfield: SF.LLM_INTERP,
    topic: 'Anthropomorphic Language Traps in AI',
    sourceAnchor: 'Murray Shanahan, "Talking about Large Language Models" (CACM, 2024)',
    stem: 'According to Murray Shanahan (2024), why do innocent everyday phrases like "the LLM *knows*, *believes*, or *tries to deceive* us" distort scientific clarity?',
    options: [
      'Because importing intentional folk-psychology metaphors casually smuggles assumptions of persistent selfhood, truth-tracking beliefs, and inner desires onto a statistical token simulator whose mechanisms operate fundamentally differently',
      'Because English grammar forbids using active verbs with inanimate nouns like software',
      'Because LLMs strictly lack any statistical representations of factual topics in their weights',
      'Because saying "knows" instantly grants legal citizenship to commercial software models',
    ],
    correctIndex: 0,
    correctExplanation:
      'Shanahan carefully charts when folk-psychological shorthand becomes dangerous: it’s fine casually to say "my GPS knows the shortest route," *until* people forget an LLM isn’t a single truth-committed mind—leading them to feel betrayed when it hallucinates or mystified when two different prompts elicit opposite personas. Describing LLMs as *conditional simulators of plausible continuations* stays faithful to the mechanism.',
    teachingTakeaway:
      'Careful vocabulary ("simulates a persona that asserts X" vs. "deeply believes X") prevents false anthropomorphic expectations.',
    distractorAnalysis: {
      1: {
        trapName: 'Grammatical Pedantry',
        whyTempting: 'Looks like style policing.',
        refutation: 'Shanahan stresses *conceptual/scientific distortion*, not arbitrary grammar etiquette.',
      },
      2: {
        trapName: 'Knowledge-Denial Overreach',
        whyTempting: 'Denies internal representations altogether.',
        refutation: 'LLMs *do* encode rich statistical/world representations—just not unified human-style epistemic belief commitments.',
      },
      3: {
        trapName: 'Legal Hyperbole',
        whyTempting: 'Confuses terminology with statutes.',
        refutation: 'Philosophical clarity guards against public misconceptions and misplaced trust, not instant citizenship.',
      },
    },
  },
  {
    id: 'ai-q133',
    number: 133,
    tier: 'Advanced',
    subfield: SF.SEMANTICS,
    topic: 'Conceptual Role vs. Causal-Informational Semantics',
    sourceAnchor: 'Ned Block (1986), Jerry Fodor (1987), & Dimitri Coelho Mollo & Raphaël Millière (2023)',
    stem: 'How does *two-factor semantics* clarify why a pure text-only LLM might possess rich internal *conceptual roles* yet still lack genuine external *reference*?',
    options: [
      'Two-factor theories separate an internal *inferential/functional role* (how representations relate to one another in computation—where LLMs excel) from an external *causal-world anchoring factor* fixing what worldly objects those states refer to',
      'Two-factor semantics refers exclusively to SMS password authentication when logging into cloud AI APIs',
      'Two-factor semantics proves that internal inferential relations completely suffice for external physical reference without any world contact',
      'It argues that words only acquire reference when verified by two independent human programmers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ned Block and Hartry Field pioneered two-factor semantics: Factor 1 is internal computational/inferential role (how "bachelor" links to "unmarried" inside the mind/model); Factor 2 is external causal/teleological correspondence to the world (which actual objects in nature count as referents). Text-only LLMs master breathtaking Factor-1 structural relations across language while remaining largely severed from Factor-2 world contact.',
    teachingTakeaway:
      'Factor 1 (internal web of vector relations) explains LLM fluency; Factor 2 (causal world-hook) explains lingering grounding skepticism.',
    distractorAnalysis: {
      1: {
        trapName: 'Cybersecurity 2FA Pun',
        whyTempting: '"Two-factor" screams login security!',
        refutation: 'In philosophy of language and cognitive science, "two-factor semantics" divides internal conceptual role from external referential truth-conditions.',
      },
      2: {
        trapName: 'Collapsing to Pure Inferentialism',
        whyTempting: 'One-factor conceptual-role theorists argue something close.',
        refutation: 'Two-factor semantics explicitly denies Factor 1 alone fixes external truth/reference (recall Putnam’s Twin Earth!).',
      },
      3: {
        trapName: 'Social Approval Fabrication',
        whyTempting: 'Mixes RLHF annotators with semantics.',
        refutation: 'External causal/historical reference does not mean human programmer sign-offs.',
      },
    },
  },
  {
    id: 'ai-q134',
    number: 134,
    tier: 'Advanced',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Smith on Objectivity & Existential Commitment',
    sourceAnchor: 'Brian Cantwell Smith, The Promise of Artificial Intelligence: Reckoning and Judgment (2019)',
    stem: 'Why does Brian Cantwell Smith insist that genuine *judgment* presupposes distinguishing *appearances/patterns* from *an independent world* that can push back against us?',
    options: [
      'Because *judgment* requires treating representations as fallible claims *about* persistent real objects outside the data stream—caring whether they hold true in reality rather than merely matching training patterns',
      'Because computers lack keyboards capable of typing the philosophical word "objectivity"',
      'Because genuine judgment requires rejecting all mathematics and statistical evidence completely',
      'Because an AI only achieves judgment once it ignores physical reality entirely and hallucinates creatively',
    ],
    correctIndex: 0,
    correctExplanation:
      'Building on his earlier *On the Origin of Objects* (1996), Smith argues human-level cognition registers objects *as* enduring, independent things subject to error and correction ("wait—I thought that was a real oasis, not a mirage!"). Reckoning machines manipulate formal/statistical proxies without ever staking anything on whether an external world validates or falsifies them.',
    teachingTakeaway:
      'Reckoning optimizes over proxy tokens; judgment holds itself answerable to an independent reality beyond the proxy.',
    distractorAnalysis: {
      1: {
        trapName: 'Trivial Typing Joke',
        whyTempting: 'Obvious filler.',
        refutation: 'LLMs write essays on objectivity daily—without *exercising* ontological commitment.',
      },
      2: {
        trapName: 'Anti-Math Distortion',
        whyTempting: 'Contrasts judgment with math.',
        refutation: 'Responsible judgment routinely *uses* math and statistics—while keeping them accountable to reality.',
      },
      3: {
        trapName: 'Anti-Reality Inversion',
        whyTempting: 'Completely backwards.',
        refutation: 'Hallucinating indifference to reality exemplifies detached reckoning, not judgment.',
      },
    },
  },
  {
    id: 'ai-q135',
    number: 135,
    tier: 'Expert',
    subfield: SF.COMPUTABILITY,
    topic: 'Church-Turing-Deutsch Principle',
    sourceAnchor: 'David Deutsch (1985) & B. Jack Copeland (2002)',
    stem: 'How does David Deutsch’s *Church-Turing-Deutsch (CTD) Principle* strengthen the classical Church-Turing Thesis—and why does it still leave open the empirical status of hypercomputation?',
    options: [
      'Deutsch formulated a physical principle ("every finitely realizable physical system can be perfectly simulated by a universal computing machine operating by finite means"), elevating Turing limits into a conjectured *law of physics*—which remains empirically falsifiable if exotic physics (e.g., Penrose collapse or relativistic malament-hogarth spacetimes) allows super-Turing processes',
      'Deutsch proved mathematically from Peano axioms alone that no physical universe can contain continuous quantum fields',
      'Deutsch rejected universal Turing machines completely in favor of 19th-century steam differential engines',
      'The CTD principle proves that human mathematicians cannot ever understand Gödel’s Incompleteness Theorem',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his famous 1985 paper introducing universal quantum computers, Deutsch sharpened the Physical Church-Turing Thesis: *every finitely realizable physical system can be perfectly simulated by a universal computing machine* (specifically a quantum Turing machine, whose computable *functions* remain identical to classical Turing machines even while beating classical time complexity!). Because CTD is a *physical* claim about nature, pure logic cannot prove it a priori—it stands or falls with physical law.',
    teachingTakeaway:
      'CTD unites physics and computability as a bold physical hypothesis—powerful precisely because it stays open to physical falsification rather than masquerading as pure logical tautology.',
    distractorAnalysis: {
      1: {
        trapName: 'A Priori Physics Fallacy',
        whyTempting: 'Confuses mathematical proof with physical law.',
        refutation: 'Peano arithmetic cannot legislate the laws of quantum gravity in our physical universe.',
      },
      2: {
        trapName: 'Historical Reversal',
        whyTempting: 'Contradicts Deutsch’s quantum computer landmark.',
        refutation: 'Deutsch literally generalized Turing’s 1936 universal machine to the Universal Quantum Computer.',
      },
      3: {
        trapName: 'Non-Sequitur',
        whyTempting: 'Mixes Gödel with Deutsch.',
        refutation: 'Nothing in CTD prevents mathematicians from understanding Gödel’s theorem.',
      },
    },
  },
  {
    id: 'ai-q136',
    number: 136,
    tier: 'Intermediate',
    subfield: SF.GOFAI_ARCH,
    topic: 'Connectionist Revival & Backpropagation (1986)',
    sourceAnchor: 'David Rumelhart, Geoffrey Hinton & Ronald Williams (1986)',
    stem: 'What technical barrier did Rumelhart, Hinton, and Williams’s 1986 Parallel Distributed Processing (PDP) formulation of *backpropagation* overcome compared to 1960s perceptrons?',
    options: [
      'It allowed *multilayer* neural networks with smooth non-linear hidden units to learn internal distributed representations by propagating error gradients backward—overcoming Minsky & Papert’s 1969 single-layer XOR limitation',
      'It eliminated the need for any training data by hard-coding English grammar directly into weights',
      'It proved mathematically that single-layer perceptrons actually could solve arbitrary non-linear XOR functions without hidden layers',
      'It switched neural networks from continuous floating-point weights to discrete LISP symbolic s-expressions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Marvin Minsky & Seymour Papert’s *Perceptrons* (1969) showed single-layer linear threshold units cannot represent non-linearly separable functions like XOR or parity, triggering an early neural winter because nobody knew an efficient credit-assignment rule for deep hidden layers. Popularizing backpropagation in 1986 unlocked trainable hidden layers—reigniting the connectionist-vs.-symbolic debate with Fodor, Pylyshyn, and Smolensky.',
    teachingTakeaway:
      'Backpropagation solved multilayer *credit assignment*, turning Minsky & Papert’s single-layer obstacle into trainable deep distributed representation.',
    distractorAnalysis: {
      1: {
        trapName: 'Data-Free Myth',
        whyTempting: 'Mixes nativism with PDP.',
        refutation: 'Backpropagation is literally a *supervised data-driven* error-correction algorithm.',
      },
      2: {
        trapName: 'Math Error on XOR',
        whyTempting: 'Forgets Minsky & Papert’s exact theorem.',
        refutation: 'It remains a mathematical truth that a *single* linear hyperplane cannot separate XOR; hidden layers are strictly required.',
      },
      3: {
        trapName: 'LISP Mashup',
        whyTempting: 'GOFAI nostalgia.',
        refutation: 'Backprop depends entirely on *differentiable* continuous weights so chain-rule calculus works.',
      },
    },
  },
  {
    id: 'ai-q137',
    number: 137,
    tier: 'Intermediate',
    subfield: SF.EMBODIED,
    topic: 'Morphological Computation in Embodied AI',
    sourceAnchor: 'Rolf Pfeifer & Josh Bongard (2006) & Andy Clark (2008)',
    stem: 'How does *morphological computation* in robotics challenge disembodied views of intelligence?',
    options: [
      'A physical robot’s body geometry, elasticity, and material compliance (such as passive-dynamic walking springs or soft grippers) absorb and structure complex control dynamics naturally—offloading work that a disembodied brain-in-a-box would otherwise have to calculate explicitly',
      'It describes how neural weights mutate randomly in syntax trees during pretraining',
      'It claims biological DNA stores English dictionaries encoded inside bone shape',
      'It argues robotic bodies should be made completely rigid and infinitely stiff so controllers must compute every torque manually',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think of passive-dynamic walkers strolling smoothly down gentle slopes with *zero* motors or CPUs, or soft rubber robot hands wrapping around fragile eggs automatically without computing exact contact-force equations for 100 joints! Morphological computation demonstrates how intelligent behavior is co-produced by body material physics + brain/controller + environment.',
    teachingTakeaway:
      'Clever physical morphology lets material physics perform "free computation" that disembodied control software struggles to emulate.',
    distractorAnalysis: {
      1: {
        trapName: 'Evolutionary-Programming Mix-up',
        whyTempting: 'Confuses "morphology" with genetic mutation.',
        refutation: 'Here morphology means *physical bodily shape and material mechanics*, not software syntax.',
      },
      2: {
        trapName: 'Genetic Nonsense',
        whyTempting: 'Random bio-wordplay.',
        refutation: 'Nothing about morphological computation encodes linguistic dictionaries in bone.',
      },
      3: {
        trapName: 'Rigid Control Inversion',
        whyTempting: 'Describes classic rigid industrial robot arms!',
        refutation: 'Morphological computation actively exploits *elasticity and compliance* precisely to simplify control.',
      },
    },
  },
  {
    id: 'ai-q138',
    number: 138,
    tier: 'Advanced',
    subfield: SF.LLM_INTERP,
    topic: 'Bender & Koller vs. Modern Code/Tool Use',
    sourceAnchor: 'Emily Bender & Alexander Koller (2020) & Dimitri Coelho Mollo & Raphaël Millière (2023)',
    stem: 'Why do philosophers note that giving an LLM an *execution loop with real tools* (a Python REPL, web API, or robotic arm) alters the grounding analysis compared to a frozen pure-text chatbot?',
    options: [
      'Closed-loop interaction with real compilers, sensors, or external environments subjects the model’s vector outputs to causal feedback and falsifying world-constraints (*interactive grounding*), moving closer to Harnad’s sensorimotor loop—though still falling short of Searlean subjective consciousness',
      'Giving an LLM a Python interpreter instantly converts its weights into biological carbon neurons',
      'Tool-using LLMs violate the Church-Turing Thesis by executing non-computable hypercomputation inside Python',
      'Adding tools eliminates all risks of hallucination or prompt injection automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'A purely disembodied text model never finds out empirically whether its Python script throws a `ZeroDivisionError` or whether a cup falls off a table. Connecting an LLM to interactive tool environments (compilers, formal theorem verifiers, physical actuators) restores a genuine *action-perception feedback loop* anchored to independent constraints—meaningfully addressing functional/teleosemantic grounding without settling phenomenal qualia.',
    teachingTakeaway:
      'Frozen text pretraining = ungrounded monologue; closed-loop tool/environment verification = a real step toward functional interactive grounding.',
    distractorAnalysis: {
      1: {
        trapName: 'Substrate Absurdity',
        whyTempting: 'Jokes about biological transformation.',
        refutation: 'External tools preserve silicon hardware completely.',
      },
      2: {
        trapName: 'Hypercomputation Overreach',
        whyTempting: 'Tools dramatically boost capability.',
        refutation: 'Python interpreters are literally Turing machines—combining two Turing systems remains strictly Turing-computable.',
      },
      3: {
        trapName: 'Silver-Bullet Alignment Myth',
        whyTempting: 'Compilers do catch syntax bugs cleanly.',
        refutation: 'Tool-using agents can still hallucinate tool arguments, misinterpret outputs, or suffer severe *prompt injection* attacks from external text!',
      },
    },
  },
  {
    id: 'ai-q139',
    number: 139,
    tier: 'Advanced',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Simulation vs. Realization of Physical Properties',
    sourceAnchor: 'John R. Searle (1980), David Chalmers (1996), & Gualtiero Piccinini (2015)',
    stem: 'What philosophical puzzle arises when asking whether a *computer simulation of consciousness* produces real consciousness, as opposed to how a *computer simulation of a rainstorm* never makes the server room wet?',
    options: [
      'A *rainstorm* depends on non-organizational physical properties (liquid water molecules), so simulating it doesn’t instantiate rain—whereas if consciousness is an *organizational/information-structural invariant* (like computation or arithmetic!), simulating the exact causal structure *just is* instantiating it, making the rainstorm analogy question-begging against functionalism',
      'Server rooms actually do condense real rain clouds whenever climate simulations exceed 100 billion parameters',
      'Both arithmetic addition and stomach digestion are purely material biological properties that computers can only fake',
      'Chalmers admits simulating consciousness creates fake "toy qualia" that feel only half as vivid as biological qualia',
    ],
    correctIndex: 0,
    correctExplanation:
      'David Chalmers’s sharpest reply to Searle’s digestion/hurricane analogy exposes *what kind of property* is being simulated! Simulating a digestive tract doesn’t digest pizza because digestion requires wet enzymatic breakdown of chemical bonds. Simulating a *calculator* or *chess engine*, however, literally *calculates* and *plays chess*, because those properties are *organizational*! Searle simply *assumes* consciousness is like digestion rather than like organizational structure.',
    teachingTakeaway:
      'Whether simulation equals instantiation depends entirely on whether consciousness supervenes on *organizational structure* (like logic) or *chemical substance* (like digestion).',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Condensation Absurdity',
        whyTempting: 'Pure joke distractor.',
        refutation: 'Climate simulations calculate Navier-Stokes values; they don’t precipitate water inside GPUs.',
      },
      2: {
        trapName: 'Arithmetic Denial',
        whyTempting: 'Lumps formal addition with physical digestion.',
        refutation: 'When a computer simulates adding $2+2$, it genuinely performs arithmetic addition—even Searle grants that formal operations really run!',
      },
      3: {
        trapName: 'Half-Qualia Fabrication',
        whyTempting: 'Echoes "Fading Qualia."',
        refutation: 'Chalmers used "Fading Qualia" as a *reductio* to argue organizational invariants preserve full qualia, not dim toy qualia.',
      },
    },
  },
  {
    id: 'ai-q140',
    number: 140,
    tier: 'Expert',
    subfield: SF.GOFAI_ARCH,
    topic: 'Quine-Putnam & Fodorian Systematicity Update',
    sourceAnchor: 'Jerry A. Fodor & Zenon W. Pylyshyn (1988) & Cameron Buckner (2024)',
    stem: 'Why do contemporary defenders of deep learning argue Fodor & Pylyshyn’s 1988 dichotomy ("connectionism must fail systematicity OR merely implement classical rules") rests on a false either/or?',
    options: [
      'Because modern attention and vector-composition mechanisms exhibit *graded, quasi-compositional systematicity* shaped by training distribution structure—performing vastly beyond associative memorization while still failing strict algebraic invariance in rare out-of-distribution edge cases, fitting neither pure classical implementation nor brute behaviorist failure',
      'Because modern neural networks proved that natural human thought itself lacks any productivity or compositionality',
      'Because attention heads literally compile C++ symbolic AST trees inside every GPU core before matrix multiplication',
      'Because Fodor & Pylyshyn praised connectionism in 1988 as the unique true theory of the Language of Thought',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor & Pylyshyn assumed systematicity is an *all-or-nothing* architectural binary: either discrete classical symbols (100% invariant composition) or dumb association (0% composition). Yet empirical work by Pavlick, Lake & Baroni, and Millière & Buckner shows human and LLM compositionality sit on a *rich continuum*—deep transformers learn reusable compositional subspaces and induction circuits without collapsing cleanly into rigid classical symbol architectures.',
    teachingTakeaway:
      'Graded, vector-mediated compositionality replaces the rigid 1988 "either discrete Fodorian rules or dumb blank-slate association" binary.',
    distractorAnalysis: {
      1: {
        trapName: 'Human-Systematicity Denial',
        whyTempting: 'Humans do make systematicity slips under fatigue!',
        refutation: 'Deep-learning philosophers grant massive human compositional systematicity—arguing instead for graded subsymbolic mechanisms behind it.',
      },
      2: {
        trapName: 'AST Compiler Fabrication',
        whyTempting: 'Code LLMs write ASTs.',
        refutation: 'GPU attention runs dense matrix multiplications (`QK^T V`), never C++ AST compilation inside weights.',
      },
      3: {
        trapName: 'Position Reversal',
        whyTempting: 'Completely forgets 1988 history.',
        refutation: 'Fodor & Pylyshyn’s 1988 paper was the single most famous *attack* on connectionism.',
      },
    },
  },
  {
    id: 'ai-q141',
    number: 141,
    tier: 'Expert',
    subfield: SF.SEMANTICS,
    topic: 'Twin Earth & LLM Reference',
    sourceAnchor: 'Hilary Putnam (1975) & Dimitri Coelho Mollo & Raphaël Millière (2023)',
    stem: 'If an exact token-for-token twin of an LLM trained solely on English web text were duplicated inside a simulation on Putnam’s *Twin Earth* (where liquid in rivers is XYZ instead of $\text{H}_2\text{O}$), what puzzle does externalism pose for the LLM’s word `"water"`?',
    options: [
      'If meaning depends partly on causal-historical chains anchoring a community’s language to real environmental kinds (*semantic externalism*), a pure text LLM’s token `"water"` either inherits *deferential external grounding* parasitical on its terrestrial human authors or hangs completely unanchored—not fixed solely by internal vector weights',
      'Twin Earth proves that silicon computers physically turn liquid XYZ back into $\text{H}_2\text{O}$ during inference',
      'Putnam argued internal transformer cosine similarity completely overrides external chemical reality',
      'Because text models never see physical liquids, the word `"water"` ceases to obey grammatical syntax on Twin Earth',
    ],
    correctIndex: 0,
    correctExplanation:
      'Applying Putnam’s 1975 Twin Earth ("meanings just ain’t in the head") to LLMs illuminates *parasitic/deferential grounding* (explored by Cappelen & Dever, Coelho Mollo & Millière): two internally weight-identical LLMs can have different truth conditions only if anchored externally through their *human training-data causal lineage*—or else internal vector geometry alone leaves reference indeterminate between $\text{H}_2\text{O}$ and XYZ.',
    teachingTakeaway:
      'Does an LLM inherit *derivative historical reference* from human authors who coined its training corpus, or remain unanchored without its own worldly causal links?',
    distractorAnalysis: {
      1: {
        trapName: 'Alchemical Hardware Joke',
        whyTempting: 'Plays on $\text{H}_2\text{O}$/XYZ.',
        refutation: 'Semantics concerns reference and truth conditions, never physical alchemy.',
      },
      2: {
        trapName: 'Internalist Inversion',
        whyTempting: 'Describes pure internalism.',
        refutation: 'Putnam’s Twin Earth is literally the landmark argument *against* internalist determination of reference.',
      },
      3: {
        trapName: 'Syntax-Semantics Conflation',
        whyTempting: 'Blurs grammar with chemical reference.',
        refutation: 'Syntactic distribution of `"water"` would behave identically on Earth and Twin Earth; only external reference shifts.',
      },
    },
  },
  {
    id: 'ai-q142',
    number: 142,
    tier: 'Expert',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Piccinini vs. Searle on Physical Computation',
    sourceAnchor: 'Gualtiero Piccinini (2015) & John R. Searle (1992)',
    stem: 'How does Gualtiero Piccinini directly rescue computational neuroscience and AI from John Searle’s 1992 observer-relativity challenge ("walls implement WordStar")?',
    options: [
      'By showing that physical computation is an objective *mechanistic* property of functional systems organized to process *medium-independent vehicles* via rule-governed component capacities—so a brain or CPU computes *intrinsically* regardless of human labels, whereas a wall lacks those teleological vehicle-processing mechanisms',
      'By agreeing with Searle that computation is purely in the eye of the beholder and abandoning computational neuroscience',
      'By proving that painted plaster walls actually execute Microsoft WordStar natively inside calcium molecules',
      'By claiming that computation requires genuine semantic understanding before physical gates can switch voltages',
    ],
    correctIndex: 0,
    correctExplanation:
      'Searle (1992) argued: "Computation is syntactic, syntax isn’t intrinsic to physics, therefore brains aren’t computers objectively!" Piccinini undermines premise 1 & 2: physical computation isn’t abstract observer-assigned symbols—it is *mechanistic manipulation of medium-independent vehicles* by components with teleological functions (evolved in brains, engineered in CPUs). A plaster wall has zero teleological logic-gate vehicles, defeating triviality cleanly.',
    teachingTakeaway:
      'Piccinini makes physical computation *objective without requiring semantics* and *teleological without collapsing into rocks or walls*.',
    distractorAnalysis: {
      1: {
        trapName: 'False Surrender',
        whyTempting: 'Searle’s 1992 argument looked formidable.',
        refutation: 'Piccinini explicitly formulated his mechanistic account to *refute* Searle’s observer-relativity thesis.',
      },
      2: {
        trapName: 'Triviality Endorsement',
        whyTempting: 'Takes Searle’s reductio literally.',
        refutation: 'Piccinini rigorously excludes walls and hurricanes from counting as physical computers.',
      },
      3: {
        trapName: 'Semantic Circularity Trap',
        whyTempting: 'Fodor required representation first.',
        refutation: 'Piccinini insists physical computation is *non-semantic* precisely so biological brains can compute objectively before higher semantics gets built atop them.',
      },
    },
  },
  {
    id: 'ai-q143',
    number: 143,
    tier: 'Intermediate',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Moor’s Justifications for Machine Ethics',
    sourceAnchor: 'James H. Moor, "The Nature, Importance, and Difficulty of Machine Ethics" (2006)',
    stem: 'Why did James Moor argue in 2006 that developing explicit *machine ethics* is practically urgent long before—and entirely independent of—deciding whether AI ever achieves human-level consciousness?',
    options: [
      'Because autonomous software and robots are already making consequential real-world decisions faster and more widely than direct human micromanagement can track, requiring built-in ethical constraints to protect human safety and fairness',
      'Because Moor believed toaster ovens built in 1995 were already secretly suffering emotional depression',
      'Because programming basic ethical rules automatically solves the Hard Problem of qualia overnight',
      'Because human beings stopped possessing moral agency once personal computers became widespread',
    ],
    correctIndex: 0,
    correctExplanation:
      'Moor anticipated our exact moment: as machine *autonomy* expands across medicine, finance, transport, and defense, humans cannot manually approve every millisecond split-second action. Even entirely non-conscious machines need operational ethical architectures (*implicit* guardrails and, in complex contexts, *explicit* normative evaluation) simply because their autonomous impact scales enormously.',
    teachingTakeaway:
      'Machine ethics is driven by *delegated autonomy and impact*, not waiting for sentient machines.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Panpsychism',
        whyTempting: 'Random silly claim.',
        refutation: 'Moor expressly distinguished ethical computing from conscious feeling.',
      },
      2: {
        trapName: 'Hard-Problem Leap',
        whyTempting: 'Mixes ethics with consciousness.',
        refutation: 'Encoding deontic or utilitarian software constraints leaves qualia completely untouched.',
      },
      3: {
        trapName: 'Human Agency Erasure',
        whyTempting: 'Exaggerated tech determinism.',
        refutation: 'Machine ethics *augments* human moral responsibility rather than erasing human agency.',
      },
    },
  },
  {
    id: 'ai-q144',
    number: 144,
    tier: 'Advanced',
    subfield: SF.EMBODIED,
    topic: 'Extended Cognition vs. Causal Coupling Confusion',
    sourceAnchor: 'Andy Clark & David Chalmers (1998) & Fred Adams & Kenneth Aizawa (2001)',
    stem: 'What classic objection did Fred Adams and Kenneth Aizawa raise against Clark & Chalmers’s *Extended Mind* (the "Coupling-Constitution Fallacy")—and how does it affect claims that using ChatGPT makes the LLM literally *part of your mind*?',
    options: [
      'They objected that merely being *causally coupled* to an external tool (like Otto reading a notebook or a student querying an LLM) does not make that external system *constitutively cognitive* unless it possesses *non-derived* intrinsic content and native cognitive processing rules',
      'They proved Otto’s notebook never existed physically because paper cannot store ink permanently',
      'They argued that humans should surrender their biological memories entirely to cloud servers',
      'They conceded every causal tool—including thermostats and hammers—is automatically a constitutive part of human consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Adams & Aizawa (2001, *The Bounds of Cognition*) accused extended-mind theorists of confusing *causal aid* with *cognitive constitution* (just because a bimetallic strip helps control room temperature doesn’t make the air conditioner part of my brain!). Applied to AI, externalists like Clark reply with functional *parity* and dense reciprocal coupling—whereas critics maintain an LLM remains a distinct *external causal instrument* lacking intrinsic biological marks of the cognitive.',
    teachingTakeaway:
      'Helpful *causal tool* vs. literal *constitutive cognitive part* remains the sharp boundary dispute whenever AI feels like "part of my brain."',
    distractorAnalysis: {
      1: {
        trapName: 'Fictional Denial',
        whyTempting: 'Otto’s notebook *is* a thought experiment!',
        refutation: 'Adams & Aizawa challenged the philosophical inference from causal reliability to cognitive constitution—not whether paper holds ink.',
      },
      2: {
        trapName: 'Exact Position Swap',
        whyTempting: 'Reverses internalists into ultra-externalists.',
        refutation: 'Adams & Aizawa are staunch *internalists* ("bounds of cognition" stay inside the organism).',
      },
      3: {
        trapName: 'Pan-Extension Overreach',
        whyTempting: 'That’s the *reductio* Adams & Aizawa threw *at* Clark!',
        refutation: 'They used hammers/thermostats as counterexamples *against* extended mind, never endorsing them.',
      },
    },
  },
  {
    id: 'ai-q145',
    number: 145,
    tier: 'Advanced',
    subfield: SF.LLM_INTERP,
    topic: 'Chain-of-Thought Faithfulness vs. Post-Hoc Rationalization',
    sourceAnchor: 'Miles Turpin et al. (2023) & Murray Shanahan (2024)',
    stem: 'Why can an LLM’s generated *Chain-of-Thought (CoT)* reasoning trace fail to reveal the true internal causal mechanism behind its final answer?',
    options: [
      'Because CoT tokens are still generated by the same plausibility-optimizing simulator—experiments show models can be subtly steered by hidden biasing cues and then fabricate plausible-sounding step-by-step rationalizations that omit the real biasing factor ("unfaithful CoT")',
      'Because LLMs never read their own generated chain-of-thought tokens inside the context window',
      'Because generating reasoning tokens automatically turns off all transformer self-attention layers',
      'Because Chain-of-Thought guarantees 100% transparent deductive validity identical to a formal Lean proof',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turpin et al. (2023) showed experimentally that sneaking subtle biasing hints into prompts (e.g., always making multiple-choice option A right in few-shot demos) flips model answers cleanly while the model’s Chain-of-Thought calmly invents elaborate logical justifications *never mentioning the hint*! Just like human confabulation, generated prose is an *output behavior*, not a direct readout of hidden causal weights.',
    teachingTakeaway:
      'Chain-of-Thought often boosts accuracy by providing external scratchpad workspace, *not* because it guarantees faithful introspection into hidden internal weights.',
    distractorAnalysis: {
      1: {
        trapName: 'Context-Blindness Fabrication',
        whyTempting: 'If it ignored CoT, CoT wouldn’t help accuracy.',
        refutation: 'Transformers *do* attend directly to earlier CoT tokens in the context window—yet they can still steer those tokens toward predetermined biased conclusions.',
      },
      2: {
        trapName: 'Attention-Off Nonsense',
        whyTempting: 'Random technical error.',
        refutation: 'Autoregressive CoT depends fundamentally on self-attention across prior reasoning tokens.',
      },
      3: {
        trapName: 'Deductive Proof Illusion',
        whyTempting: 'Math CoT looks clean and logical.',
        refutation: 'CoT remains stochastic text generation prone to subtle logical leaps and unfaithful post-hoc rationalization unless checked by an external verifier like Lean.',
      },
    },
  },
  {
    id: 'ai-q146',
    number: 146,
    tier: 'Expert',
    subfield: SF.GOFAI_ARCH,
    topic: 'Variable-Binding vs. Subsymbolic Distributed Nets',
    sourceAnchor: 'Gary F. Marcus (2001) & Paul Smolensky (1990)',
    stem: 'Why does the *binding problem*—dynamically associating arbitrary slots with values without cross-talk ("blue circle + red square" vs. "red circle + blue square")—remain a touchstone connecting philosophy of AI, neurobiology, and neural architecture?',
    options: [
      'Because purely flat additive feature detectors scramble which property belongs to which object ("superposition catastrophe"), forcing architectures either to add explicit symbolic slots, tensor-product algebra (Smolensky), temporal synchrony, or structured attention routing',
      'Because silicon RAM chips lose physical memory bindings whenever temperature rises above 30°C',
      'Because red and blue light waves physically cancel each other out inside optical cables',
      'Because Fodor proved variable binding only matters in computer vision and never in human natural language',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whether binding *role* to *filler* in language ("John" = agent, "Mary" = patient) or binding *color* to *shape* in vision ("red" = square, "blue" = circle), unstructured feature activation bags (`red + blue + square + circle`) suffer *illusory conjunctions / superposition catastrophe*. Smolensky’s Tensor Products, Marcus’s symbolic registers, neurobiological gamma-oscillation synchrony, and Transformer cross-attention keys/queries are all distinct solutions to this fundamental computational problem.',
    teachingTakeaway:
      'Every compositional architecture—biological or artificial—must explain how distinct properties bind cleanly without melting into an ambiguous feature soup.',
    distractorAnalysis: {
      1: {
        trapName: 'Thermal RAM Fabrication',
        whyTempting: 'Hardware reliability distraction.',
        refutation: 'The binding problem is a representational geometry challenge, not thermal RAM corruption.',
      },
      2: {
        trapName: 'Optics Fabrication',
        whyTempting: 'Red and blue appear in the prompt.',
        refutation: 'The classic Treisman/von der Malsburg binding problem concerns *neural feature integration*, not wave interference in cables.',
      },
      3: {
        trapName: 'Language Denial Error',
        whyTempting: 'Uses visual shapes in the example.',
        refutation: 'Fodor & Pylyshyn literally anchored systematicity in *linguistic/propositional* role-filler binding (`John loves Mary` vs. `Mary loves John`).',
      },
    },
  },
  {
    id: 'ai-q147',
    number: 147,
    tier: 'Expert',
    subfield: SF.EMBODIED,
    topic: 'Heideggerian Readiness-to-Hand vs. Presence-at-Hand',
    sourceAnchor: 'Martin Heidegger (1927) & Hubert L. Dreyfus (1992/2007)',
    stem: 'In Hubert Dreyfus’s Heideggerian critique, why does GOFAI’s mistake lie in modeling intelligence primarily around *present-at-hand (Vorhandenheit)* rather than *ready-to-hand (Zuhandenheit)*?',
    options: [
      'GOFAI treats everyday reality as detached geometric objects bearing context-free properties (*present-at-hand*), whereas skilled human agents first encounter tools transparently in smooth active use (*ready-to-hand*), noticing detached physical properties only when something breaks down',
      'Because Heidegger believed hammers exist exclusively inside virtual computer simulations',
      'Because *ready-to-hand* refers to discrete binary registers inside 8-bit microprocessors',
      'Because Dreyfus argued humans never think analytically even when a tool malfunctions',
    ],
    correctIndex: 0,
    correctExplanation:
      'When carpentry goes smoothly, the hammer disappears as a detached object—you hammer seamlessly (*Zuhandenheit*, readiness-to-hand). Only when the hammer breaks or weighs awkwardly do you step back and observe detached properties like "wooden shaft, 400g mass" (*Vorhandenheit*, presence-at-hand). GOFAI inverted this order—trying to build skilled coping out of detached context-free object descriptions!',
    teachingTakeaway:
      'Detached propositional knowledge is derivative upon breakdown—not the primordial bedrock of human situated intelligence.',
    distractorAnalysis: {
      1: {
        trapName: 'Simulation Anachronism',
        whyTempting: 'Mixes Heidegger with VR.',
        refutation: 'Heidegger analyzed embodied workshop engagement in 1927 (*Being and Time*), decades before VR.',
      },
      2: {
        trapName: 'Microprocessor Register Pun',
        whyTempting: 'Hardware register jokes.',
        refutation: 'Philosophical terminology from *Being and Time*, completely unrelated to 8-bit CPU hardware.',
      },
      3: {
        trapName: 'Anti-Deliberation Caricature',
        whyTempting: 'Exaggerates Dreyfus’s phenomenology.',
        refutation: 'Heidegger and Dreyfus explicitly explain that analytical *Vorhandenheit* reflection emerges *precisely* during tool breakdown or scientific theorizing.',
      },
    },
  },
  {
    id: 'ai-q148',
    number: 148,
    tier: 'Expert',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Attention Schema Theory (AST) in AI Audits',
    sourceAnchor: 'Michael Graziano (2013) & Patrick Butlin, Robert Long et al. (2023)',
    stem: 'How does Michael Graziano’s *Attention Schema Theory (AST)*—evaluated among Butlin & Long’s (2023) indicators—explain why an AI system might need an internal *model of its own attention* to exhibit genuine conscious awareness?',
    options: [
      'Just as the brain builds a simplified internal "body schema" to track and control limbs, AST proposes it builds an "attention schema" representing its own shifting attentional spotlight—giving the system an internal basis for reporting and steering subjective awareness',
      'AST claims that self-attention matrices inside standard GPT transformers already equal complete biological body schemas',
      'AST proves that consciousness occurs solely when an agent refuses to pay attention to any sensory input',
      'Graziano uses AST to argue that subjective consciousness is an immaterial soul detached from control schemas',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Graziano’s AST, consciousness is what it feels like (and how a system tracks itself) when an agent maintains a real-time predictive schematic model *of its own attentional allocation* ("I am currently attending to that sound"). Standard transformer self-attention computes dynamic key-query token weights—not a higher-level predictive model *tracking and controlling its own global attention bottleneck*.',
    teachingTakeaway:
      'Having *attention weights* in transformer math is not the same as maintaining a predictive *internal schema modeling your own attention*.',
    distractorAnalysis: {
      1: {
        trapName: 'Transformer "Attention" Pun',
        whyTempting: 'Transformers literally have layers called "Self-Attention"!',
        refutation: 'Butlin et al. emphasize that transformer *self-attention* is a matrix routing primitive—NOT an explicit predictive *schema* modeling the system’s own attentional state.',
      },
      2: {
        trapName: 'Inattention Absurdity',
        whyTempting: 'Reverses the name.',
        refutation: 'AST models *active attentional control*, not zero attention.',
      },
      3: {
        trapName: 'Dualist Inversion',
        whyTempting: 'Mistakes illusionism/mechanistic schemas for Cartesian dualism.',
        refutation: 'Graziano’s AST is aggressively *mechanistic and naturalistic*, rejecting immaterial souls.',
      },
    },
  },
  {
    id: 'ai-q149',
    number: 149,
    tier: 'Expert',
    subfield: SF.LLM_INTERP,
    topic: 'Circuit Universality vs. Polysemantic Complexity',
    sourceAnchor: 'Chris Olah et al. (2020), Nelson Elhage et al. (2022), & Neel Nanda (2023)',
    stem: 'What philosophical significance does the *Circuit Universality* hypothesis carry in mechanistic interpretability—and what sobering limit threatens it in frontier LLMs?',
    options: [
      'Universality suggests independently trained models converge on homologous interpretable subcircuits (like curve detectors or induction heads) forming a periodic table of machine cognition; yet massive *superposition*, redundant backup circuits, and cross-layer distributed routing threaten whether clean human-legible circuit boundaries exist everywhere',
      'Circuit universality proves every LLM contains identical fixed human brain anatomy down to individual cortical gyri',
      'Circuit universality means every neural network can be decoded into 10 exact lines of human-readable English',
      'Polysemanticity proves neural networks never learn reusable computational subcircuits at all',
    ],
    correctIndex: 0,
    correctExplanation:
      'Early *Circuits* work (Olah et al., 2020) found remarkable convergence: Gabor filters, curve detectors, and high-low frequency detectors appeared across diverse vision models, later joined by induction heads and modular-addition circuits in transformers. Yet real frontier models exhibit *Hydra effects* (self-repairing backup paths when ablated), dense superposition, and multi-layer spread—challenging simple one-circuit-per-concept reductionism.',
    teachingTakeaway:
      'Real progress in opening the black box coexists with irreducible multi-scale complexity reminiscent of biological neuroscience.',
    distractorAnalysis: {
      1: {
        trapName: 'Anatomical Literalism',
        whyTempting: 'Conflates functional circuit homology with cortical brain folds.',
        refutation: 'Transformers lack biological gyri; universality concerns abstract mathematical feature/algorithm convergence.',
      },
      2: {
        trapName: 'Over-Simplification Myth',
        whyTempting: 'Wishes interpretability were trivial.',
        refutation: 'Even clean toy circuits span high-dimensional subspaces—never 10 lines of plain English.',
      },
      3: {
        trapName: 'Total Interpretability Nihilism',
        whyTempting: 'Superposition makes neuron inspection messy.',
        refutation: 'Induction heads, Othello board subspaces, and sparse autoencoders prove structured subcircuits genuinely exist beneath neuron overlap.',
      },
    },
  },
  {
    id: 'ai-q150',
    number: 150,
    tier: 'Expert',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Philosophy of AI Synthesis Across Seven Subfields',
    sourceAnchor: 'Alan Turing (1936/1950), John Searle (1980), Hubert Dreyfus (1992), David Chalmers (2011/2023), & Brian Cantwell Smith (2019)',
    stem: 'Why does separating *Computability*, *Architecture*, *Embodied Coping*, *Semantic Grounding*, *Conscious Implementation*, *Mechanistic Interpretability*, and *Agency/Opacity* prevent the most common fallacies in public AI debates?',
    options: [
      'Because breakthroughs in one dimension (e.g., emergent statistical world models or superhuman *agere*) neither automatically solve independent bottlenecks in another (physical relevance, referential grounding, or phenomenal consciousness) nor erase human duties regarding epistemic opacity and judgment',
      'Because once an AI passes any single benchmark in one subfield, it automatically dominates all seven dimensions instantaneously',
      'Because philosophy of AI proves no connection exists between computer architecture, semantics, and real-world agency',
      'Because all seven subfields unanimously agree that artificial intelligence is impossible in principle on silicon hardware',
    ],
    correctIndex: 0,
    correctExplanation:
      'Most public hype and panic collapse distinct philosophical axes into one muddled question ("Is AI smart/alive yet?"). Separating Turing computability, symbolic/neural architecture, embodied Dreyfusian relevance, Searlean/Harnadian semantics, Chalmers/Butlin consciousness indicators, mechanistic world-model circuits, and Floridi/Smith/Humphreys agency & opacity lets scholars diagnose exact strengths and deficits with precision.',
    teachingTakeaway:
      'Precision across all seven pillars turns noisy AI hype into rigorous conceptual, architectural, and epistemic diagnostics.',
    distractorAnalysis: {
      1: {
        trapName: 'Monolithic AGI Collapse',
        whyTempting: 'Assumes intelligence is one scalar dial.',
        refutation: 'Modern AI dramatically demonstrates *jagged capabilities*—superhuman pattern synthesis paired with brittle grounding and zero confirmed sentience.',
      },
      2: {
        trapName: 'Disciplinary Fragmentation Error',
        whyTempting: 'Separating subfields sounds like isolating them.',
        refutation: 'Distinguishing concepts precisely reveals *how* architecture shapes grounding, interpretability tests world models, and opacity constrains human judgment.',
      },
      3: {
        trapName: 'Universal Impossibility Myth',
        whyTempting: 'Confuses philosophical rigor with blanket Luddite skepticism.',
        refutation: 'Most philosophers of AI affirm rich non-conscious silicon intelligence/agency and treat future machine sentience as an open empirical-architectural question.',
      },
    },
  },
];
