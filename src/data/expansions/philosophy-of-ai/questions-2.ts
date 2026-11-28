import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const questionsPart2: ExamQuestion[] = [
  // =========================================================================
  // SET IV (Q151–Q200): 9 Basic, 13 Intermediate, 15 Advanced, 13 Expert
  // =========================================================================
  {
    id: 'ai-q151',
    number: 151,
    tier: 'Basic',
    subfield: SF.COMPUTABILITY,
    topic: 'Lovelace’s Note G & Programming',
    sourceAnchor: 'Ada Lovelace, "Notes on L. F. Menabrea’s Sketch of the Analytical Engine" (Note G, 1843)',
    stem: 'What famous caveat did Ada Lovelace formulate in Note G (1843) regarding Charles Babbage’s proposed Analytical Engine?',
    options: [
      'The Analytical Engine has no pretensions whatever to *originate* anything; it can do whatever we know how to order it to perform, following analysis rather than anticipating new truths on its own',
      'Because the Analytical Engine runs on steam gears, it can only compute addition and never algebraic Bernoulli numbers',
      'Any mechanical computer with punched cards automatically develops self-awareness once it runs for 24 hours',
      'Lovelace proved that no machine can ever perform symbolic algebra or compose musical scores',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Note G—alongside writing her celebrated algorithm for Bernoulli numbers and envisioning that the Engine could compose complex music if pitches were formalized—Lovelace cautioned against exaggerating the machine’s independence: it follows whatever operations humans know how to specify, originating nothing autonomously. Turing later dubbed this "Lady Lovelace’s Objection."',
    teachingTakeaway:
      'Lovelace saw both the breathtaking generality of symbolic machines (music, algebra) and the critical philosophical puzzle of machine origination.',
    distractorAnalysis: {
      1: {
        trapName: 'Algorithm Denial Error',
        whyTempting: 'Assumes Note G was purely pessimistic about math.',
        refutation: 'Note G literally contains Lovelace’s detailed tabular algorithm for computing *Bernoulli numbers*—far beyond mere addition.',
      },
      2: {
        trapName: 'Exact Position Reversal',
        whyTempting: 'Reverses her skepticism.',
        refutation: 'Lovelace warned explicitly against attributing autonomous mind or origination to the engine.',
      },
      3: {
        trapName: 'Underestimating Lovelace’s Vision',
        whyTempting: 'People assume skeptics thought computers could only crunch numbers.',
        refutation: 'In Note A, Lovelace explicitly anticipated that the Analytical Engine could manipulate symbols to compose elaborate scientific music.',
      },
    },
  },
  {
    id: 'ai-q152',
    number: 152,
    tier: 'Basic',
    subfield: SF.EMBODIED,
    topic: 'Situated Robotics vs. Sense-Model-Plan-Act',
    sourceAnchor: 'Rodney A. Brooks, "Intelligence Without Representation" (1991)',
    stem: 'Why did early mobile robots built on the classical *Sense-Model-Plan-Act (SMPA)* pipeline (like Stanford’s 1960s robot Shakey) move agonizingly slowly in ordinary cluttered rooms?',
    options: [
      'Every step forced the robot to capture raw sensory data, translate it into a complete internal symbolic world model, logically verify plan consequences, and update axioms before moving an inch',
      'Early robots lacked wheels and had to solve the Halting Problem before turning on their batteries',
      'Because SMPA robots ran purely continuous analog differential equations that drifted unpredictably',
      'Because Shakey’s designers refused to connect cameras to its motor controllers',
    ],
    correctIndex: 0,
    correctExplanation:
      'SMPA forced perception through a slow central symbolic bottleneck: before taking physical action, the robot tried to reconstruct a complete formal propositional model of the room and logically plan inside it—taking minutes or hours to cross a room and failing whenever someone nudged an obstacle.',
    teachingTakeaway:
      'Centralized world-modeling turns fast continuous physical interaction into slow combinatorial symbol updating.',
    distractorAnalysis: {
      1: {
        trapName: 'Halting Misattribution',
        whyTempting: 'Sounds like a classic theoretical block.',
        refutation: 'Shakey had wheels and did not try to solve the uncomputable Halting Problem; its slowdown came from real-time geometric/symbolic planning.',
      },
      2: {
        trapName: 'Paradigm Mix-up',
        whyTempting: 'Confuses SMPA with van Gelder’s dynamical systems.',
        refutation: 'SMPA was pure *discrete symbolic GOFAI* (STRIPS planner), the opposite of continuous analog differential equations.',
      },
      3: {
        trapName: 'Hardware Deficit Fabrication',
        whyTempting: 'Early robotics had hardware limits.',
        refutation: 'Shakey famously had a television camera, optical rangefinder, and bump sensors wired to its computer.',
      },
    },
  },
  {
    id: 'ai-q153',
    number: 153,
    tier: 'Intermediate',
    subfield: SF.COMPUTABILITY,
    topic: 'Turing’s 1950 Replies to Lovelace',
    sourceAnchor: 'Alan M. Turing, "Computing Machinery and Intelligence" (1950)',
    stem: 'Beyond noting that "learning machines" could surprise their creators, how else did Alan Turing reply to Lady Lovelace’s claim that machines can never take us by surprise?',
    options: [
      'He pointed out that machines surprise programmers *constantly* because human minds cannot instantaneously trace all deductive consequences of a set of rules and initial data—our surprise reflects human cognitive limits, not divine spontaneity',
      'He argued that true randomness in quantum physics violates determinism and makes computers conscious',
      'He agreed with Lovelace that computers can never execute instructions that produce unexpected outcomes',
      'He claimed Ada Lovelace only analyzed steam locomotives rather than general-purpose programmable engines',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing gave two crisp responses to Lovelace: (1) machines already surprise *us* constantly because the "instantaneous consequences" fallacy wrongly assumes knowing a set of rules means effortlessly seeing everything those rules entail; and (2) an "educable" child-machine trained via experience will acquire behaviors its designer never explicitly wrote down.',
    teachingTakeaway:
      'Deterministic rule-following does not imply transparent human predictability—a profound precursor to modern computational complexity and opacity.',
    distractorAnalysis: {
      1: {
        trapName: 'Quantum Consciousness Leap',
        whyTempting: 'Turing briefly mentions a random element later in 1950.',
        refutation: 'Turing introduced pseudo-randomness as a *learning/search convenience*, never claiming quantum indeterminism generates consciousness.',
      },
      2: {
        trapName: 'False Agreement',
        whyTempting: 'Turing was respectful toward Lovelace.',
        refutation: 'Turing wrote directly: "Machines take me by surprise with great frequency," explicitly dismantling the misconception.',
      },
      3: {
        trapName: 'Historical Ignorance Fabrication',
        whyTempting: '1843 sounds pre-computational.',
        refutation: 'Turing knew perfectly well that Lovelace analyzed Babbage’s Turing-complete-in-principle Analytical Engine.',
      },
    },
  },
  {
    id: 'ai-q154',
    number: 154,
    tier: 'Intermediate',
    subfield: SF.GOFAI_ARCH,
    topic: 'Fodor’s Modularity vs. Central Systems',
    sourceAnchor: 'Jerry A. Fodor, The Modularity of Mind (MIT Press, 1983)',
    stem: 'In Jerry Fodor’s *The Modularity of Mind* (1983), why did he draw a pessimistic conclusion ("Fodor’s First Law of the Nonexistence of Cognitive Science") specifically about *central belief-fixation* as opposed to *peripheral perception*?',
    options: [
      'Peripheral perceptual/linguistic modules are *informationally encapsulated* and domain-specific (making them tractable for AI), whereas central reasoning is *isotropic and Quinean*—any belief in memory can become relevant to any hypothesis, reviving the Frame Problem',
      'Peripheral perception operates via analog quantum mechanics while central reasoning operates via discrete silicon gates',
      'Fodor argued human vision cannot be modeled computationally because eyes use biological tears',
      'Fodor concluded that language comprehension is completely unencapsulated while conscious reasoning is a strict reflex module',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor famously argued cognitive science succeeds beautifully on fast, mandatory, *informationally encapsulated* input modules (like early vision or syntactic parsing—where an optical illusion persists even when you consciously know the lines are equal). By contrast, global abductive inference ("central systems") is *isotropic* (anything can confirm anything) and *Quinean* (holistic simplicity), stumping modular engineering.',
    teachingTakeaway:
      'Encapsulation makes specialized AI modules tractable; global cross-domain relevance makes central general intelligence notoriously hard.',
    distractorAnalysis: {
      1: {
        trapName: 'Quantum-Silicon Mashup',
        whyTempting: 'Random technical mismatch.',
        refutation: 'Fodor was a classical computationalist who never invoked quantum mechanics for vision.',
      },
      2: {
        trapName: 'Anti-Vision Inversion',
        whyTempting: 'Perception feels biologically messy.',
        refutation: 'Fodor used *vision and parsing* as the crowning *success stories* of computational modularity (citing David Marr).',
      },
      3: {
        trapName: 'Swapped Architecture',
        whyTempting: 'Reverses Fodor’s exact distinction.',
        refutation: 'Syntactic parsing is an encapsulated reflex-like module for Fodor; central belief reasoning is unencapsulated and holistic.',
      },
    },
  },
  {
    id: 'ai-q155',
    number: 155,
    tier: 'Advanced',
    subfield: SF.SEMANTICS,
    topic: 'Chinese Room Replies Matrix',
    sourceAnchor: 'John R. Searle, "Minds, Brains, and Programs" (BBS, 1980)',
    stem: 'Why does John Searle claim his standard "let the man memorize the entire rulebook and work outdoors" counter-move collapses *both* the Systems Reply and the Robot Reply?',
    options: [
      'Once the monolingual person inside memorizes all rules and even receives camera/motor symbols directly inside his skull, he *is* the whole system and the whole robot controller—yet he still only correlates uninterpreted squiggles without grasping a single Chinese word',
      'Because human memory capacity is physically bounded at 100 rules, proving no human could ever memorize a Chinese lookup program',
      'Because stepping outdoors immediately destroys all formal Turing-machine equivalence by introducing daylight',
      'Because Searle agrees the outdoor Robot Reply *does* produce genuine intentionality once sensors touch real objects',
    ],
    correctIndex: 0,
    correctExplanation:
      'Searle’s signature dialectical move is *internalization*: if the Systems Reply insists "the room + rulebook + man understands," Searle has the man memorize the whole rulebook and scratchpad in his head and step outside—now the man *is* the entire system! Against the Robot Reply, let incoming pixels arrive as numerical input symbols to the memorized rulebook: the operator still knows zero Chinese.',
    teachingTakeaway:
      'Internalization turns the Systems Reply into a claim that *one person running a memorized syntactic program inside his head* understands a language he cannot speak.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Memory Quibble',
        whyTempting: 'Obviously no real human could memorize a trillion-token program.',
        refutation: 'As a conceptual thought experiment testing whether formal program execution *suffices* for semantics, physical memorization speed is beside the point.',
      },
      2: {
        trapName: 'Outdoor Physics Absurdity',
        whyTempting: 'Notice Searle literally takes the man outdoors to answer the Systems Reply.',
        refutation: 'Stepping outdoors just dramatizes that there is no "room" left to harbor a hidden second mind.',
      },
      3: {
        trapName: 'Robot Reply Concession Myth',
        whyTempting: 'Many externalist philosophers *do* accept the Robot Reply!',
        refutation: 'While philosophers like Harnad or Fodor value causal/robotic grounding, *Searle himself* rejects the Robot Reply via internalization.',
      },
    },
  },
  {
    id: 'ai-q156',
    number: 156,
    tier: 'Advanced',
    subfield: SF.SEMANTICS,
    topic: 'Teleosemantics vs. Pure Syntax',
    sourceAnchor: 'Ruth Garrett Millikan (1984) & Fred Dretske (1988) in AI Semantics',
    stem: 'How do *teleosemantic* theories of mental content (e.g., Millikan, Dretske) try to solve the AI symbol grounding problem without endorsing Searle’s Biological Naturalism?',
    options: [
      'By anchoring a representation’s meaning in the *historical evolutionary or learning function* for which a consuming mechanism uses it to coordinate successfully with external world states—making biological carbon irrelevant if artificial learning achieves proper world-tracking functions',
      'By asserting that symbols gain meaning solely through logical inference rules linking one ungrounded word to another inside a closed dictionary',
      'By claiming that a symbol refers to whatever an LLM user subjectively imagines it means at inference time',
      'By restricting intentionality strictly to words written in ancient Greek or Latin texts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Teleosemantics grounds "aboutness" in *biological or learned selectional function* (like a bee dance meaning nectar location because the hive evolved to use the dance to find nectar). Applied to AI (e.g., Papineau, Shea, Coelho Mollo & Millière), if an artificial agent’s internal vectors are shaped by world-involving reinforcement/selection because tracking $X$ enabled successful action toward $X$, those vectors earn genuine derived/world-anchored content.',
    teachingTakeaway:
      'Teleosemantics shifts attention from "what is the neuron made of?" to "was this internal state selected/trained because tracking world-feature $X$ guided adaptive behavior?"',
    distractorAnalysis: {
      1: {
        trapName: 'Pure Inferentialism / Co-occurrence',
        whyTempting: 'Conceptual role semantics is a major rival theory of meaning.',
        refutation: 'Closed word-to-word links lack the external causal/selectional world-hook central to teleosemantics.',
      },
      2: {
        trapName: 'Observer-Projection Collapse',
        whyTempting: 'User interpretation gives AI outputs *derived* social utility.',
        refutation: 'Teleosemantics seeks *system-grounded* representational content rooted in the agent’s own consumer mechanisms, not user daydreaming.',
      },
      3: {
        trapName: 'Linguistic Chauvinism',
        whyTempting: 'Classical etymology uses Greek/Latin.',
        refutation: 'Teleosemantics applies to honeybee dances and frog snaps before human language existed.',
      },
    },
  },
  {
    id: 'ai-q157',
    number: 157,
    tier: 'Expert',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Piccinini vs. Mapping Accounts',
    sourceAnchor: 'Gualtiero Piccinini, Physical Computation: A Mechanistic Account (OUP, 2015)',
    stem: 'Why does Gualtiero Piccinini’s mechanistic theory reject *simple mapping accounts* of physical computation ("system $P$ computes function $F$ whenever an isomorphism maps physical states of $P$ to states of $F$")?',
    options: [
      'Because unconstrained mappings make almost *any* complex physical object (hurricanes, digestive tracts, rocks) trivially compute arbitrary formal functions, stripping physical computation of explanatory power',
      'Because simple mapping accounts wrongly restrict computation exclusively to vacuum-tube computers built before 1955',
      'Because physical systems can never be mathematically modeled by differential equations or state spaces',
      'Because Piccinini thinks rocks actually do possess Global Workspace consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'If mere state-space mapping suffices, then the swirling air molecules of a storm or the thermal fluctuations of a wall map onto countless abstract Turing machines—leading straight into Putnam’s triviality disaster. Piccinini blocks triviality by demanding *mechanistic teleological organization*: parts must functionally serve to manipulate medium-independent vehicles under rules.',
    teachingTakeaway:
      'Mathematical *describability* (a planet obeys Kepler’s math) is not physical *computation* (a mechanism built/evolved to process medium-independent vehicles).',
    distractorAnalysis: {
      1: {
        trapName: 'Over-Restrictive Misreading',
        whyTempting: 'Students guess critiques target narrowness.',
        refutation: 'Simple mapping accounts fail by being *wildly too permissive* (pancomputationalism), not too restrictive.',
      },
      2: {
        trapName: 'Anti-Modeling Fallacy',
        whyTempting: 'Confuses modeling *by* a computer with *being* a computer.',
        refutation: 'Piccinini distinguishes *computational modeling* of a hurricane (valid!) from claiming the hurricane *is itself a computer* (false!).',
      },
      3: {
        trapName: 'Panpsychism Mix-up',
        whyTempting: 'Mixes Piccinini with extreme panpsychism.',
        refutation: 'Piccinini blocks trivial rock-computation precisely to preserve sharp distinctions between computing mechanisms and non-computing physics.',
      },
    },
  },
  {
    id: 'ai-q158',
    number: 158,
    tier: 'Basic',
    subfield: SF.LLM_INTERP,
    topic: 'Stochastic Parrot Diagnosis',
    sourceAnchor: 'Emily M. Bender, Timnit Gebru, Angelina McMillan-Major & Shmargaret Shmitchell, "On the Dangers of Stochastic Parrots" (FAccT, 2021)',
    stem: 'What dual critique did Bender, Gebru et al.’s landmark 2021 paper "On the Dangers of Stochastic Parrots" level at ever-larger web-scraped language models?',
    options: [
      'That massive language models stitch together plausible linguistic sequences probabilistically without grounded understanding ("stochastic parrots") while amplifying environmental costs, encoded social biases, and inscrutable documentation risks',
      'That language models cannot generate grammatically fluent sentences longer than five words',
      'That training datasets scraped from the public internet contain zero racial, gender, or historical biases',
      'That all transformer models operate as deterministic logical deduction engines immune to hallucination',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bender, Gebru, McMillan-Major & Shmitchell (2021) argued that scaling uncurated web text yields systems that fluently mimic form without communicative intent or accountability ("stochastic parrots"), while posing concrete socio-technical harms: carbon/energy footprint, hegemonic bias amplification, inscrutable "too big to document" datasets, and deceptive fluency.',
    teachingTakeaway:
      '"Stochastic parrot" names the risk of mistaking fluent probabilistic recombination for grounded, accountable comprehension.',
    distractorAnalysis: {
      1: {
        trapName: 'Fluency Denial Error',
        whyTempting: 'Early bots were clunky.',
        refutation: 'Their central worry is that LLMs are *dangerously fluent*—high grammatical fluency is precisely what tricks humans into attributing comprehension.',
      },
      2: {
        trapName: 'Neutral Corpus Myth',
        whyTempting: 'Some claim raw data just "reflects reality neutrally."',
        refutation: 'The paper demonstrates extensively how uncurated internet scraping encodes overrepresented abusive and hegemonic biases.',
      },
      3: {
        trapName: 'GOFAI Conflation',
        whyTempting: 'Reverses statistical generation into formal logic.',
        refutation: 'Probabilistic next-token sampling is fundamentally *stochastic*, not deterministic deduction—and notoriously hallucinates.',
      },
    },
  },
  {
    id: 'ai-q159',
    number: 159,
    tier: 'Basic',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Algorithmic Accountability vs. Moral Blame',
    sourceAnchor: 'Luciano Floridi (2023) & James H. Moor (2006)',
    stem: 'Why do philosophers like Luciano Floridi distinguish assigning *causal/operational accountability* to an autonomous AI system from holding it *morally blameworthy* or *criminally punishable*?',
    options: [
      'Because a non-conscious AI can be an effective causal agent whose failures must be traced and audited (*accountability*), yet lacking phenomenal consciousness, suffering, or desert, punishing the software makes no moral sense—moral responsibility belongs to human designers, deployers, and institutions',
      'Because AI algorithms never cause real-world harm unless human programmers explicitly type malicious bugs',
      'Because holding an AI system legally in prison would instantly grant it constitutional voting rights',
      'Because non-conscious tools are immune from engineering safety testing or causal root-cause audits',
    ],
    correctIndex: 0,
    correctExplanation:
      'Floridi distinguishes *moral accountability* (attributing a harmful or helpful action to an agent’s causal operations—like noting a faulty brake caused a crash, or an automated trading bot triggered a flash crash) from *moral responsibility/blame* (which presupposes conscious moral agency and desert). Auditing the AI’s causal role serves remediation and governance by humans, never blaming silicon.',
    teachingTakeaway:
      'Reject "let’s put the chatbot on trial" *and* "if it isn’t conscious, nobody is accountable"—separate causal auditing from moral blame.',
    distractorAnalysis: {
      1: {
        trapName: 'Malice-Only Fallacy',
        whyTempting: 'Classical law focuses on intentional malice.',
        refutation: 'Complex autonomous algorithms cause severe emergent harms without intentional malice by programmers.',
      },
      2: {
        trapName: 'Sci-Fi Legal Slip',
        whyTempting: 'Speculative legal personhood proposals exist.',
        refutation: 'The conceptual distinction turns on whether a non-sentient software artifact can feel punishment or deserve moral desert—not voting statutes.',
      },
      3: {
        trapName: 'Auditing Abdication',
        whyTempting: 'If AI isn’t morally responsible, some skip technical inspection.',
        refutation: 'Distinguishing blame from operational accountability *requires* rigorous causal auditing of the AI alongside human governance.',
      },
    },
  },
  {
    id: 'ai-q160',
    number: 160,
    tier: 'Intermediate',
    subfield: SF.GOFAI_ARCH,
    topic: 'Wiener’s Cybernetics vs. 1956 Symbolic AI',
    sourceAnchor: 'Norbert Wiener, Cybernetics (1948) & John McCarthy et al., Dartmouth Proposal (1955)',
    stem: 'What philosophical fork divided Norbert Wiener’s *cybernetics* from the 1956 Dartmouth *symbolic AI* movement led by John McCarthy, Marvin Minsky, Allen Newell, and Herbert Simon?',
    options: [
      'Cybernetics unified animal and machine intelligence around *continuous feedback loops, homeostasis, and neural-like adaptation*, whereas symbolic AI broke away to treat cognition as *discrete symbol manipulation and logical search* independent of physical feedback hardware',
      'Cybernetics studied only pure arithmetic without physical sensors, whereas symbolic AI built exclusively analog steam robots',
      'Wiener advocated biological naturalism proving silicon cannot compute, whereas McCarthy rejected all formal mathematics',
      'Cybernetics refused to work on wartime control systems, whereas Dartmouth AI focused exclusively on biological digestion',
    ],
    correctIndex: 0,
    correctExplanation:
      'In the late 1940s, Wiener’s *cybernetics* ("control and communication in the animal and the machine") viewed mind through feedback control loops, servo-mechanisms, and McCulloch-Pitts nets. At the 1956 Dartmouth workshop, McCarthy coined "Artificial Intelligence" deliberately to distinguish *symbolic logic/search* (Logic Theorist, LISP) from cybernetics and analog feedback—setting up GOFAI’s 30-year dominance before connectionism and embodied robotics resurged.',
    teachingTakeaway:
      'Modern deep reinforcement learning and embodied AI are in many ways the triumphant return of cybernetic feedback ideas after GOFAI’s long hegemony.',
    distractorAnalysis: {
      1: {
        trapName: 'Complete Paradigm Inversion',
        whyTempting: 'Swaps the two schools smoothly.',
        refutation: 'Cybernetics pioneered physical sensor-feedback loops; Dartmouth AI pioneered discrete symbolic search.',
      },
      2: {
        trapName: 'Anti-Mathematical Caricature',
        whyTempting: 'Random biographical fabrication.',
        refutation: 'Both Wiener (stochastic processes) and McCarthy (mathematical logic/LISP) were deeply mathematical.',
      },
      3: {
        trapName: 'Inverted Biography',
        whyTempting: 'Wiener famously worked on anti-aircraft feedback predictors during WWII.',
        refutation: 'Wiener’s cybernetics literally grew out of wartime servomechanism control theory, while Dartmouth focused on theorem proving, chess, and language.',
      },
    },
  },
  {
    id: 'ai-q161',
    number: 161,
    tier: 'Intermediate',
    subfield: SF.COMPUTABILITY,
    topic: 'Turing’s Continuity Objection',
    sourceAnchor: 'Alan M. Turing, "Computing Machinery and Intelligence" (1950)',
    stem: 'How did Alan Turing rebut Objection 7 ("The Argument from Continuity in the Nervous System")—that discrete digital computers cannot replicate continuous analog brains?',
    options: [
      'He argued that while continuous differential analyzers differ in hardware from discrete digital machines, any continuous physical system with finite noise/precision can be simulated to arbitrary desired accuracy by a sufficiently fine discrete digital step-size',
      'He argued that the human nervous system contains zero continuous chemical concentrations and operates purely on binary 0/1 voltage rails',
      'He admitted digital computers cannot approximate continuous curves at all, abandoning digital AI in Section 7',
      'He claimed analog differential analyzers violate the Church-Turing Thesis and perform supernatural hypercomputation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing readily granted the nervous system is *not* a simple discrete-state machine (continuous chemical/membrane potentials matter). Yet he appealed to numerical approximation + the Imitation Game: a digital machine with fine enough discrete steps can mimic a continuous differential analyzer closely enough that no finite observer—including a human judge—could reliably tell them apart.',
    teachingTakeaway:
      'Notice Turing’s engineering pragmatism: you don’t need *strict digital identity* at the micro-level if finite-precision discrete simulation covers observable behavior.',
    distractorAnalysis: {
      1: {
        trapName: 'Binary-Brain Myth',
        whyTempting: 'McCulloch-Pitts popularized an all-or-none neuron idealization.',
        refutation: 'In 1950 Turing explicitly *conceded* that biological nerves are physically continuous rather than strictly discrete.',
      },
      2: {
        trapName: 'Digital Surrender Myth',
        whyTempting: 'Makes Turing sound defeatist.',
        refutation: 'Turing argued digital computers *can* robustly imitate continuous machines via sufficiently fine discretization.',
      },
      3: {
        trapName: 'Hypercomputation Retrojection',
        whyTempting: 'Modern hypercomputation talks about analog reals.',
        refutation: 'Turing explicitly emphasized practical finite accuracy ("in the Imitation Game, you could not take advantage of this difference"), not infinite-precision real oracles.',
      },
    },
  },
  {
    id: 'ai-q162',
    number: 162,
    tier: 'Advanced',
    subfield: SF.COMPUTABILITY,
    topic: 'Turing’s Informality of Behavior Objection',
    sourceAnchor: 'Alan M. Turing, "Computing Machinery and Intelligence" (1950) & Hubert Dreyfus (1972/1992)',
    stem: 'What philosophical puzzle did Turing raise in Objection 8 ("The Argument from Informality of Behavior")—and why did later phenomenologists consider his reply incomplete?',
    options: [
      'Objection 8 notes that you cannot write down an exhaustive finite list of explicit rules ("rules of conduct") covering every possible real-life contingency; Turing replied by distinguishing *rules of conduct* from underlying *laws of behavior*, though phenomenologists later argued even sub-rule neural adaptation still struggles with open-ended contextual relevance',
      'Objection 8 warned that computers wear out physically if they execute informal slang words, and Turing replied by inventing spell-checkers',
      'Objection 8 argued humans have no regular brain physics whatsoever, and Turing agreed human action is literally miraculous',
      'Objection 8 stated that only LISP programmers can write informal social rules, whereas Turing insisted on FORTRAN',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing incisively anticipated Wittgensteinian/Dreyfusian critiques: it is impossible to produce a finite manual telling a person (or AI) what to do in every conceivable situation ("stop at red lights—unless an ambulance is behind you, unless..."). Turing countered that lacking explicit *rules of conduct* doesn’t mean lacking underlying mechanistic *laws of behavior* (atoms obey physics without reading traffic manuals). Dreyfus later pushed deeper: real-world *relevance* resists even implicit context-free laws.',
    teachingTakeaway:
      'Distinguish explicit "rules of conduct" (which GOFAI tried to code) from underlying "laws of behavior" (physical or neural weights).',
    distractorAnalysis: {
      1: {
        trapName: 'Slang Pun',
        whyTempting: '"Informal" sounds like casual speech.',
        refutation: '"Informality of behavior" means *unformalizable* by an exhaustive manual of behavioral contingencies.',
      },
      2: {
        trapName: 'Libertarian Miracle Concession',
        whyTempting: 'Contrasts rules vs. free will.',
        refutation: 'Turing explicitly *rejected* the absence of underlying physical laws of behavior, noting humans still haven’t proven absence of mechanistic regularity.',
      },
      3: {
        trapName: 'Language-Syntax Chronology Error',
        whyTempting: 'Mentions classic languages.',
        refutation: 'Both LISP (1958) and FORTRAN (1957) postdated Turing’s 1950 paper.',
      },
    },
  },
  {
    id: 'ai-q163',
    number: 163,
    tier: 'Advanced',
    subfield: SF.GOFAI_ARCH,
    topic: 'Deep Empiricism vs. Classical Nativism',
    sourceAnchor: 'Cameron J. Buckner (2024) & Gary Marcus (2019)',
    stem: 'In contemporary philosophy of deep learning, how do *domain-general empiricists* (like Cameron Buckner) and *algebraic nativists* (like Gary Marcus) disagree on the role of inductive biases in scaling AI?',
    options: [
      'Empiricists argue weak, domain-general structural priors (e.g., attention, hierarchical convolution, weight decay) suffice when coupled with rich active data optimization to acquire abstract concepts, whereas nativists contend human-like systematicity and sample-efficient causal reasoning require built-in innate symbolic primitives and object/number modules',
      'Empiricists insist deep networks need zero data and learn purely through Cartesian innate introspection, whereas nativists advocate blank-slate lookup tables',
      'Empiricists reject backpropagation completely, whereas nativists believe gradient descent solves every problem without priors',
      'Both agree that transformers have zero inductive bias whatsoever and learn all functions equally easily from ten examples',
    ],
    correctIndex: 0,
    correctExplanation:
      'No modern AI works as a pure prior-free tabula rasa ("No Free Lunch" theorems guarantee every learner needs inductive biases). The live debate between Buckner-style empiricists and Marcus-style nativists asks *how rich and domain-specific* those biases must be: general architectural scaffolds (transformers, CNNs) plus massive experience vs. innate Spelke-style core knowledge modules and symbolic variable-binding.',
    teachingTakeaway:
      'Every neural network has inductive biases; the real dispute is *domain-general architectural priors* vs. *innate symbolic/core-knowledge modules*.',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Empiricism/Nativism',
        whyTempting: 'Swaps the two classic philosophical poles.',
        refutation: 'Empiricists stress learning from experience with minimal domain-specific priors; nativists stress rich innate representational primitives.',
      },
      2: {
        trapName: 'Method Inversion',
        whyTempting: 'Swaps attitudes toward gradient optimization.',
        refutation: 'Deep empiricists rely fundamentally on gradient descent, while Marcus critiques pure end-to-end gradient descent as insufficient.',
      },
      3: {
        trapName: 'Prior-Free Myth',
        whyTempting: 'Deep learning is sometimes praised as "zero-prior."',
        refutation: 'Residual connections, positional encodings, softmax attention, and convolution are strong architectural inductive biases.',
      },
    },
  },
  {
    id: 'ai-q164',
    number: 164,
    tier: 'Expert',
    subfield: SF.LLM_INTERP,
    topic: 'Sparse Autoencoders & Dictionary Learning',
    sourceAnchor: 'Trenton Bricken et al. (Anthropic, 2023) & Nelson Elhage et al. (2022)',
    stem: 'How do *Sparse Autoencoders (SAEs)* attempt to resolve polysemantic superposition inside LLM hidden layers?',
    options: [
      'By projecting dense neuron activations into a *much wider overcomplete hidden basis* under an $L_1$/top-$k$ sparsity penalty, decomposing overlapping polysemantic neuron signals back into cleaner, more *monosemantic* interpretable features',
      'By deleting 99% of a transformer’s parameters during training so every remaining neuron learns only one English letter',
      'By replacing transformer attention matrices with symbolic PROLOG trees exported directly from WordNet',
      'By retraining the LLM exclusively on single-word dictionaries to eliminate syntactic ambiguity',
    ],
    correctIndex: 0,
    correctExplanation:
      'If $N$ neurons pack $M \gg N$ sparse features in superposition, you cannot isolate features by looking at individual neurons. Sparse Autoencoders apply classical sparse dictionary learning: an encoder expands the $N$-dim residual activation into an $M$-dim sparse latent space (encouraging only a few latents to fire per token) and reconstructs the original activation, often uncovering remarkably clean monosemantic concepts (e.g., DNA sequences, Golden Gate Bridge, sycophancy).',
    teachingTakeaway:
      'SAEs unpack dense overlapping polysemantic neurons into wider sparse feature dictionaries—though whether recovered latents are the true causal atoms remains under active debate.',
    distractorAnalysis: {
      1: {
        trapName: 'Pruning Misconception',
        whyTempting: '"Sparse" often means pruning weights to zero.',
        refutation: 'SAEs *expand* representation width (often 8x–64x wider than the residual stream) while keeping *activations* sparse per input, rather than deleting model weights.',
      },
      2: {
        trapName: 'WordNet Symbolic Conflation',
        whyTempting: '"Dictionary learning" sounds like lexical dictionaries.',
        refutation: 'In linear algebra and ML, "dictionary learning" refers to finding an overcomplete set of linear basis vectors (atoms) for sparse reconstruction.',
      },
      3: {
        trapName: 'Corpus-Literal Pun',
        whyTempting: 'Another pun on "dictionary."',
        refutation: 'SAEs are trained post-hoc on internal transformer activations generated by normal diverse text corpora.',
      },
    },
  },
  {
    id: 'ai-q165',
    number: 165,
    tier: 'Basic',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Qualia vs. Easy Problems',
    sourceAnchor: 'David J. Chalmers, "Facing Up to the Problem of Consciousness" (1995) & "Could a Large Language Model Be Conscious?" (2023)',
    stem: 'In David Chalmers’s framework, why would an AI system mastering *cognitive reporting, attention routing, and behavioral discrimination* still leave open the *Hard Problem* of AI consciousness?',
    options: [
      'Because explaining functional information processing ("the Easy Problems") leaves open *why and whether* there is anything "it is like" subjectively from the inside (*phenomenal consciousness / qualia*) accompanying those computations',
      'Because Chalmers claims information processing itself can never be performed by silicon CPUs',
      'Because "Easy Problems" refer exclusively to simple arithmetic calculators rather than language comprehension',
      'Because the Hard Problem proves that human beings themselves lack phenomenal consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chalmers distinguishes the "Easy Problems" (mechanisms of discrimination, memory access, attention integration, verbal reporting—hard in engineering, "easy" conceptually because we know functional explanation works) from the "Hard Problem" (why physical/functional processing gives rise to subjective inner experience). Thus functional brilliance in AI does not trivially close the phenomenal question.',
    teachingTakeaway:
      'Functional competence settles the Easy Problems; phenomenal inner experience remains the decisive metaphysical/epistemic question.',
    distractorAnalysis: {
      1: {
        trapName: 'Conflating Hard Problem with Computation Denial',
        whyTempting: 'Some equate "Hard Problem" with "computers can’t think."',
        refutation: 'Chalmers explicitly affirms silicon can solve the functional Easy Problems—and via Organizational Invariance, likely realizes qualia too if properly organized.',
      },
      2: {
        trapName: 'Colloquial "Easy" Misreading',
        whyTempting: '"Easy" sounds trivial.',
        refutation: 'Chalmers repeatedly notes the "Easy Problems" of attention, memory, and integration may take a century of neuroscience and AI to solve—they are "easy" only relative to explaining *why experience exists at all*.',
      },
      3: {
        trapName: 'Illusionist Reversal',
        whyTempting: 'Dennett/Frankish illusionism rejects qualia.',
        refutation: 'Chalmers is a staunch realist about phenomenal consciousness, the exact opposite of illusionism.',
      },
    },
  },
  {
    id: 'ai-q166',
    number: 166,
    tier: 'Basic',
    subfield: SF.SEMANTICS,
    topic: 'Original vs. Derived Intentionality',
    sourceAnchor: 'John R. Searle (1980/1983) & Daniel C. Dennett (1987)',
    stem: 'Using John Searle’s standard example, why does a printed English road sign saying "STOP" have only *derived intentionality*?',
    options: [
      'Because marks of paint on metal have no inherent "aboutness" on their own; they mean "halt your vehicle" solely because conscious human minds conventions-wise interpret and assign that meaning to them',
      'Because the word "STOP" originated from Latin etymology rather than Germanic roots',
      'Because metal road signs cannot move autonomously like wheeled robots',
      'Because road signs are printed in all-capital letters, blocking syntactic parsing',
    ],
    correctIndex: 0,
    correctExplanation:
      'Searle distinguishes *intrinsic/original* intentionality (your conscious thought *about* stopping at the intersection) from *derived* intentionality (a printed sign, map, or computer display whose "aboutness" depends entirely on conscious users or programmers conferring meaning upon physical marks). Searle contends AI programs only ever carry *as-if* or *derived* intentionality.',
    teachingTakeaway:
      'Understanding whether AI outputs have meaning *to us* (derived) vs. *to the machine itself* (original/intrinsic) prevents half of all AI hype.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Etymology Pun',
        whyTempting: 'Words are literally "derived" from older languages.',
        refutation: '"Derived intentionality" is a semantic/metaphysical term about *mind-dependence*, not historical word etymology.',
      },
      2: {
        trapName: 'Locomotion Non-Sequitur',
        whyTempting: 'Embodied robotics emphasizes movement.',
        refutation: 'Even an unmoving conscious paralyzed brain has original intentionality for Searle, whereas a moving autonomous car still has only derived syntax.',
      },
      3: {
        trapName: 'Typography Fabrication',
        whyTempting: 'Formatting jokes.',
        refutation: 'Typography has nothing to do with intrinsic vs. derived intentionality.',
      },
    },
  },
  {
    id: 'ai-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Clark’s Natural-Born Cyborgs',
    sourceAnchor: 'Andy Clark, Natural-Born Cyborgs (OUP, 2003)',
    stem: 'What is Andy Clark’s core thesis in *Natural-Born Cyborgs* (2003) regarding human evolution and artificial cognitive technologies?',
    options: [
      'Humans have *always* been "cyborgs" in the functional sense—our plastic brains evolved specifically to offload memory, calculation, and planning seamlessly into external symbols, notebooks, tools, and now digital AI loops',
      'Humans only became cognitive cyborgs in the 21st century with the invention of surgical neural implants',
      'External tools like paper notebooks and calculators damage biological intelligence and should be banned from education',
      'AI tools are fully independent minds that cannot form coupled feedback loops with human users',
    ],
    correctIndex: 0,
    correctExplanation:
      'Clark insists you don’t need wires bolted into your cortex to be a cyborg. Human minds are uniquely "biotechnological hybrids": spoken language, writing, Arabic numerals for long multiplication, sketchpads, smartphones, and AI partners routinely form tight cognitive feedback loops extending our naked biological reach.',
    teachingTakeaway:
      'External cognitive scaffolding is humanity’s ancient evolutionary signature, making AI integration continuous with—though vastly faster than—written literacy.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware-Literal Cyborgism',
        whyTempting: 'Sci-fi defines "cyborg" as implanted wires and metal limbs.',
        refutation: 'Clark explicitly rejects surgical-implant chauvinism, emphasizing functional cognitive coupling over skin-piercing wires.',
      },
      2: {
        trapName: 'Neo-Luddite Inversion',
        whyTempting: 'Plato’s *Phaedrus* famously worried writing weakens memory.',
        refutation: 'While Clark warns about brittle over-reliance, his core thesis celebrates external cognitive tools as foundational to human achievement.',
      },
      3: {
        trapName: 'Separateness Dogma',
        whyTempting: 'Treats AI as purely alien.',
        refutation: 'Clark emphasizes tight *human-AI cognitive coupling* where each compensates for the other’s weaknesses.',
      },
    },
  },
  {
    id: 'ai-q168',
    number: 168,
    tier: 'Intermediate',
    subfield: SF.GOFAI_ARCH,
    topic: 'Moravec’s Paradox Explanation',
    sourceAnchor: 'Hans Moravec, Mind Children (1988)',
    stem: 'Why does Hans Moravec explain that high-level human calculus or chess proved far easier for early AI to automate than a toddler’s perception and walking (*Moravec’s Paradox*)?',
    options: [
      'Sensorimotor perception and motor control reflect hundreds of millions of years of massive parallel evolutionary optimization buried beneath consciousness, whereas explicit abstract reasoning is a tiny, evolutionarily recent, slow sequential add-on',
      'Because walking violates Newton’s laws of motion unless solved in continuous quantum spacetime',
      'Because early computers were banned by ethics boards from connecting optical cameras to robotic legs',
      'Because calculus is mathematically simpler than arithmetic counting',
    ],
    correctIndex: 0,
    correctExplanation:
      'What feels "effortless" to us—catching a ball, recognizing a face in dim light, navigating stairs—actually monopolizes huge swaths of primate cortex honed over eons of natural selection. Abstract logic and algebra appeared only in the last few thousand years of human culture, so simulating formal rule-chains in software proved relatively compact.',
    teachingTakeaway:
      'Subjective human *effort* tracks conscious bottlenecking, not computational complexity—in fact, it runs inversely to evolutionary optimization depth.',
    distractorAnalysis: {
      1: {
        trapName: 'Physics Fabrication',
        whyTempting: 'Walking mechanics can be tricky.',
        refutation: 'Locomotion obeys classical rigid-body mechanics completely; the challenge is real-time sensorimotor control under noise and clutter.',
      },
      2: {
        trapName: 'Regulatory Myth',
        whyTempting: 'Modern robotics faces safety rules.',
        refutation: '1960s–80s robotics desperately *tried* to build walking seeing machines; the barrier was algorithmic difficulty, not ethics bans.',
      },
      3: {
        trapName: 'Reverse Complexity Claim',
        whyTempting: 'Arithmetic feels more basic.',
        refutation: 'Moravec notes symbolic algebra is computationally *lightweight* compared to real-time 3D visual edge segmentation and bipedal balance.',
      },
    },
  },
  {
    id: 'ai-q169',
    number: 169,
    tier: 'Advanced',
    subfield: SF.COMPUTABILITY,
    topic: 'Turing’s Super-Critical Mind Metaphor',
    sourceAnchor: 'Alan M. Turing, "Computing Machinery and Intelligence" (1950, Section 7)',
    stem: 'In Section 7 of his 1950 paper, what does Turing’s nuclear-pile distinction between *sub-critical* and *super-critical* minds explain about machine learning?',
    options: [
      'Below a critical threshold of initial rules, sensory feedback, and associative capacity, a learning machine only generates trivial outputs and fizzles out; above that threshold, ideas trigger snowballing chain reactions of new hypotheses and self-improvement',
      'Computers must be powered by nuclear fission reactors before they can pass a 5-minute linguistic Imitation Game',
      'Sub-critical minds correspond to biological brains, while only pure mathematical Platonists achieve super-criticality',
      'Turing urged engineers to abandon learning machines because super-critical software immediately explodes its memory',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing directly on atomic-pile physics familiar in 1950, Turing likened an animal or simple program to a *sub-critical* uranium mass: inject one idea (neutron) and it produces less than one new idea, dying out. An adult human mind is *super-critical*: one insight triggers two or three new associations, sustaining fertile thought—which Turing proposed imitating by building an educable "child-machine" with enough capacity and training.',
    teachingTakeaway:
      'Turing’s 1950 Section 7 literally frames the scaling/emergence hypothesis: cross a capacity-and-training threshold and qualitative capability takes off.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Power-Source Misreading',
        whyTempting: 'Takes "nuclear pile" literally.',
        refutation: 'Turing explicitly introduced the atomic pile as a *metaphor* for idea propagation and associative chain reactions.',
      },
      2: {
        trapName: 'Species Inversion',
        whyTempting: 'Mixes up Turing’s categories.',
        refutation: 'Turing explicitly classified the adult *human* mind as super-critical and most animal minds as sub-critical, arguing *machines* could reach super-criticality too.',
      },
      3: {
        trapName: 'Safety-Panic Anachronism',
        whyTempting: 'Sounds like modern AGI "foom" alarmism.',
        refutation: 'Turing’s tone in Section 7 was an optimistic engineering blueprint for educating a child-machine, not warning against memory explosions.',
      },
    },
  },
  {
    id: 'ai-q170',
    number: 170,
    tier: 'Advanced',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Putnam’s Shifting Functionalism',
    sourceAnchor: 'Hilary Putnam, "Minds and Machines" (1960) & Representation and Reality (1988)',
    stem: 'Why did Hilary Putnam—the very philosopher who pioneered computational machine-state functionalism in the 1960s—turn against his own early theory by 1988?',
    options: [
      'Because he became convinced both by *semantic externalism* ("meanings just ain’t in the head") and by computational triviality arguments that intentional mental states cannot simply be identical to isolated internal Turing-machine state tables',
      'Because Putnam converted to Searle’s Biological Naturalism and insisted only carbon mitochondria can implement addition',
      'Because Putnam discovered that Turing machines cannot multiply two-digit prime numbers',
      'Because Jerry Fodor proved that semantic externalism validates narrow internal Turing-machine functionalism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam launched computational functionalism in 1960–67 (comparing mental states to software states of a probabilistic automaton). Yet his own Twin Earth externalism (1975) showed meaning depends on social/environmental relations ("not in the head"), and in *Representation and Reality* (1988) he argued computational states are both too narrow (ignoring external grounding) and too cheap (triviality theorem).',
    teachingTakeaway:
      'Putnam’s intellectual arc models rare philosophical integrity: inventing computational functionalism, then diagnosing its hardest internalist and triviality vulnerabilities.',
    distractorAnalysis: {
      1: {
        trapName: 'Searlean Conflation',
        whyTempting: 'Both Searle (1992) and Putnam (1988) gave triviality critiques of computation.',
        refutation: 'Putnam remained a pragmatic/externalist realist about intentionality, never adopting Searle’s internal neurobiological causal-powers theory.',
      },
      2: {
        trapName: 'Computability Absurdity',
        whyTempting: 'Random computational failure.',
        refutation: 'Putnam’s critique targeted *mind-as-isolated-computation*, not arithmetic capability.',
      },
      3: {
        trapName: 'Externalism Inversion',
        whyTempting: 'Fodor and Putnam debated externalism intensely.',
        refutation: 'Externalism *challenged* narrow computational functionalism (which Fodor tried to salvage via "narrow content"); it didn’t validate it.',
      },
    },
  },
  {
    id: 'ai-q171',
    number: 171,
    tier: 'Expert',
    subfield: SF.LLM_INTERP,
    topic: 'Induction Heads & In-Context Learning',
    sourceAnchor: 'Catherine Olsson, Nelson Elhage, Neel Nanda et al., "In-context Learning and Induction Heads" (Anthropic, 2022)',
    stem: 'What mechanistic circuit discovered inside multi-layer transformers helps explain how LLMs perform flexible *in-context learning* without updating weights during inference?',
    options: [
      'Two-layer *induction head* circuits—where a previous-token head copies context signatures and a later attention head matches the current token against earlier occurrences (`[A][B] ... [A] -> [B]`)—enabling arbitrary pattern copying and abstraction across novel tokens',
      'Hidden backpropagation layers that silently overwrite model weights in RAM after every user prompt',
      'Hard-coded English grammar templates inserted manually before transformer pretraining',
      'A single output neuron that stores every historical conversation ever seen across all users',
    ],
    correctIndex: 0,
    correctExplanation:
      'Olsson et al. (2022) traced a sharp phase change early in LLM training when *induction heads* form across two interacting attention layers: head 1 notes "what preceded token $X$", and head 2 looks back for earlier instances of the current token $A$ to copy/transform whatever followed it ($B$). This works even on completely nonsense/random tokens, supplying a crucial building block for general in-context pattern-following.',
    teachingTakeaway:
      'In-context learning isn’t magic or secret weight updates—it runs on multi-layer attention composition circuits discovered via gradient descent.',
    distractorAnalysis: {
      1: {
        trapName: 'Inference-Time Weight Myth',
        whyTempting: 'Learning usually means changing synaptic weights.',
        refutation: 'During standard transformer inference, weights stay completely frozen; adaptation happens transiently in attention/activation states.',
      },
      2: {
        trapName: 'Hand-Coded Grammar Illusion',
        whyTempting: 'GOFAI NLP used explicit grammar trees.',
        refutation: 'Induction heads work on arbitrary random symbols and emerge spontaneously from next-token loss minimization.',
      },
      3: {
        trapName: 'Grandmother-Neuron Collapse',
        whyTempting: 'Oversimplifies memory.',
        refutation: 'Transformers have finite context windows and distributed attention mechanisms, not a single omniscient user-history neuron.',
      },
    },
  },
  {
    id: 'ai-q172',
    number: 172,
    tier: 'Basic',
    subfield: SF.GOFAI_ARCH,
    topic: 'Physical Symbol System Hypothesis (PSSH)',
    sourceAnchor: 'Allen Newell & Herbert A. Simon, "Computer Science as Empirical Inquiry: Symbols and Search" (1976)',
    stem: 'What did Newell and Simon’s 1976 *Physical Symbol System Hypothesis (PSSH)* claim about physical symbol manipulation and general intelligence?',
    options: [
      'A physical symbol system has the *necessary and sufficient means* for general intelligent action—meaning any generally intelligent agent (human or machine) must be a physical symbol system, and an appropriately organized symbol system can achieve general intelligence',
      'Only biological proteins can represent physical symbols, making artificial intelligence impossible',
      'Symbolic logic is useful solely for weak calculator tasks and can never support general problem solving',
      'Intelligent action requires zero internal symbols and relies exclusively on continuous sensorimotor reflexes',
    ],
    correctIndex: 0,
    correctExplanation:
      'In their Turing Award lecture, Newell and Simon put forward the foundational manifesto of GOFAI as an empirical scientific hypothesis: physical symbols (patterns combined into expressions and transformed via creation, copying, modification, and destruction) are *both necessary and sufficient* for general intelligent action.',
    teachingTakeaway:
      'PSSH makes two bold separable claims: *sufficiency* (symbol systems can be generally intelligent) and *necessity* (nothing *without* symbolic manipulation—like pure subsymbolic nets or human brains—can be intelligent).',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Inversion',
        whyTempting: 'Links "physical" to biology.',
        refutation: 'Newell & Simon explicitly insisted any suitable *physical* hardware (silicon or carbon) realizing symbol structures suffices.',
      },
      2: {
        trapName: 'GOFAI Skepticism Swap',
        whyTempting: 'Describes Brooks’s later critique rather than PSSH.',
        refutation: 'PSSH was the *optimistic peak* of symbolic AI.',
      },
      3: {
        trapName: 'Subsumption Confusion',
        whyTempting: 'Describes Rodney Brooks (1991).',
        refutation: 'Brooks attacked PSSH directly with "Intelligence Without Representation."',
      },
    },
  },
  {
    id: 'ai-q173',
    number: 173,
    tier: 'Basic',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Global Workspace Theory in AI',
    sourceAnchor: 'Bernard Baars (1988) & Patrick Butlin, Robert Long et al. (2023)',
    stem: 'Why do AI consciousness frameworks like Butlin & Long (2023) treat *Global Workspace Theory (GWT)* properties as key structural indicators?',
    options: [
      'Because in GWT, consciousness arises when competing specialized modules win access to a *limited-capacity central workspace* that broadcasts selected information globally across perception, memory, reporting, and action systems',
      'Because GWT proves that any system connected to the public internet ("Global Web") automatically becomes sentient',
      'Because GWT requires replacing silicon processors with fluid-filled ventricular spaces inside a skull',
      'Because GWT asserts consciousness only exists in isolated modules that never communicate with each other',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bernard Baars’s Global Workspace Theory (extended neurobiologically by Stanislas Dehaene) models consciousness as a "cognitive theater/blackboard": specialized unconscious modules operate in parallel, compete through attention bottlenecks, and the winner gets *broadcast globally* to memory, planning, and verbal report. Standard transformers lack persistent modular competition and sustained workspace broadcasting loops.',
    teachingTakeaway:
      'GWT’s architectural markers—parallel specialized modules, capacity bottleneck, and bidirectional global broadcast—give concrete design targets for assessing AI sentience.',
    distractorAnalysis: {
      1: {
        trapName: 'Global-Web Pun',
        whyTempting: 'Confuses "Global Workspace" with the World Wide Web.',
        refutation: '"Global" refers to availability across *all internal cognitive subsystems* of a single agent, not internet connectivity.',
      },
      2: {
        trapName: 'Anatomical Literalism',
        whyTempting: 'Confuses "space" with brain ventricles.',
        refutation: 'A Global Workspace is a *functional information-routing architecture*, entirely implementable in electronics.',
      },
      3: {
        trapName: 'Anti-Integration Inversion',
        whyTempting: 'Modular isolation describes Fodorian *unconscious* peripherals.',
        refutation: 'GWT defines consciousness specifically by *global cross-module integration*, the opposite of isolated silence.',
      },
    },
  },
  {
    id: 'ai-q174',
    number: 174,
    tier: 'Intermediate',
    subfield: SF.EMBODIED,
    topic: 'Dreyfus’s Four GOFAI Assumptions',
    sourceAnchor: 'Hubert L. Dreyfus, What Computers Still Can’t Do (MIT Press, 1992)',
    stem: 'Which of the following captures the *ontological assumption* among the four foundational GOFAI assumptions criticized by Hubert Dreyfus?',
    options: [
      'The assumption that reality itself consists of an exhaustive set of *context-free, atomic facts or features* independent of human bodily skills, needs, and practical purposes',
      'The assumption that human brains contain biological neurons rather than vacuum tubes',
      'The assumption that AI researchers must read Martin Heidegger before writing any LISP code',
      'The assumption that digital hardware degrades faster than biological synapses over 80 years',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dreyfus diagnosed four dubious pillars of GOFAI: (1) Biological (brain = discrete hardware), (2) Psychological (mind = unconscious rule-following), (3) Epistemological (all intelligent know-how formalizable as propositional rules), and (4) *Ontological* (the world consists of isolated, context-independent atomic facts/predicates—ignoring how tools, chairs, and rooms show up meaningfully only relative to our embodied concerns).',
    teachingTakeaway:
      'Is a chair an objective cluster of geometric coordinates first, or is it encountered practically as "something for sitting" within human life?',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Pillar Confusion',
        whyTempting: 'Dreyfus *did* name a Biological assumption.',
        refutation: 'The biological assumption claimed neurons act like discrete digital switches; the *ontological* assumption claims the *world itself* is context-free atomic data.',
      },
      2: {
        trapName: 'Self-Referential Joke',
        whyTempting: 'Dreyfus was a famous Heidegger scholar.',
        refutation: 'GOFAI researchers overwhelmingly ignored Heidegger—Dreyfus was their outside critic.',
      },
      3: {
        trapName: 'Engineering Lifespan Irrelevance',
        whyTempting: 'Hardware reliability issue.',
        refutation: 'Ontology concerns what *kinds of entities/facts compose the world*, not transistor lifespan.',
      },
    },
  },
  {
    id: 'ai-q175',
    number: 175,
    tier: 'Intermediate',
    subfield: SF.LLM_INTERP,
    topic: 'Compositional Generalization (SCAN/MLC)',
    sourceAnchor: 'Brenden M. Lake & Marco Baroni (2018 / 2023)',
    stem: 'What empirical test do benchmarks like Lake & Baroni’s SCAN ("jump" vs. "jump twice") use to tell apart *systematic compositional generalization* from shallow pattern memorization in neural networks?',
    options: [
      'Teaching the model a primitive word ("jump") alongside compositional patterns involving other primitives ("walk twice", "run around left"), then testing whether it immediately composes the held-out novel combination ("jump twice") accurately',
      'Measuring whether the neural network can recite 10,000 digits of $\pi$ faster than a human',
      'Testing whether an LLM refuses to output copyrighted song lyrics under adversarial jailbreaks',
      'Checking whether the model’s training loss reaches zero on sentences it already saw ten times',
    ],
    correctIndex: 0,
    correctExplanation:
      'If a network learns `walk -> WALK`, `walk twice -> WALK WALK`, and `jump -> JUMP`, true *systematic compositionality* predicts it will infer `jump twice -> JUMP JUMP` zero-shot. Standard early seq2seq neural nets failed badly on such splits unless meta-trained (e.g., Lake & Baroni’s 2023 *Meta-Learning for Compositionality*), showing how subtle systematicity remains in neural architectures.',
    teachingTakeaway:
      'Testing held-out recombination of familiar primitives cleanly separates algebraic rule composition from dense training-set interpolation.',
    distractorAnalysis: {
      1: {
        trapName: 'Rote Recall Confound',
        whyTempting: 'Pi memorization tests raw capacity.',
        refutation: 'Memorizing digits is the exact opposite of novel compositional recombination.',
      },
      2: {
        trapName: 'Safety/Alignment Domain Shift',
        whyTempting: 'Jailbreaks are prominent in modern LLM benchmarks.',
        refutation: 'SCAN/MLC test algebraic cognitive compositionality, not safety alignment.',
      },
      3: {
        trapName: 'Training-Set In-Distribution Fallacy',
        whyTempting: 'Low training loss looks like success.',
        refutation: 'Low training loss proves memorization of *seen* pairs, telling us zero about held-out compositional generalization.',
      },
    },
  },
  {
    id: 'ai-q176',
    number: 176,
    tier: 'Advanced',
    subfield: SF.SEMANTICS,
    topic: 'Multimodal Grounding Limits',
    sourceAnchor: 'Stevan Harnad (1990) & Dimitri Coelho Mollo & Raphaël Millière (2023)',
    stem: 'Why do critics note that pretraining a Vision-Language Model (VLM) passively on billions of web image-caption pairs still only *partially* satisfies Stevan Harnad’s and John Searle’s grounding challenges?',
    options: [
      'Passive image-caption alignment links static token vectors to 2D pixel statistics without *closed-loop causal action, affordance testing, or normative feedback*—while still leaving Searle’s internalist demand for phenomenal biological understanding untouched',
      'Because vision-language models ignore images completely and delete the visual encoder weights after epoch 1',
      'Because 2D digital pixels violate the Church-Turing Thesis and cannot be stored in computer memory',
      'Because Harnad explicitly claimed in 1990 that static 2D photographs automatically solve the Symbol Grounding Problem completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Harnad (1990) envisioned grounding via *robotic* sensorimotor discrimination and categorization in a physical world, while Coelho Mollo & Millière emphasize causal-world-involving interaction. Passive web VLMs correlate static photos with internet captions—missing active physical manipulation ("what happens if I push this glass?")—and for Searle, even active robotic syntax still lacks biological intentionality.',
    teachingTakeaway:
      'Passive multimodal correlation bridges *text-to-pixel* associations, yet falls short of active *sensorimotor causal grounding*.',
    distractorAnalysis: {
      1: {
        trapName: 'Technical Fabrication',
        whyTempting: 'False description of VLM training.',
        refutation: 'VLMs actively use aligned visual encoders (like ViTs) throughout training and inference.',
      },
      2: {
        trapName: 'Computability Error',
        whyTempting: 'Mixes images with analog continuity.',
        refutation: '2D pixel arrays are discrete integer grids—completely Turing-computable.',
      },
      3: {
        trapName: 'Harnad Distortion',
        whyTempting: 'Photographs look like sensory input.',
        refutation: 'Harnad specifically proposed *autonomous robotic sensorimotor transduction* (hybrid connectionist-symbolic), not passive caption-matching.',
      },
    },
  },
  {
    id: 'ai-q177',
    number: 177,
    tier: 'Advanced',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Epistemic Opacity vs. Interpretability Tools',
    sourceAnchor: 'Paul Humphreys (2004/2009) & Neel Nanda / Mechanistic Interpretability',
    stem: 'What epistemic dilemma arises when scientists use *secondary AI interpretability models* (like automated neuron-labeling LLMs or probing classifiers) to explain an opaque frontier neural network?',
    options: [
      'If the explanatory tool itself is an opaque statistical model or relies on unverified simplifying abstractions, interpretability risks shifting rather than eliminating *epistemic opacity*—requiring independent causal verification rather than trusting plausible machine narratives',
      'Using one neural network to inspect another neural network violates Alan Turing’s 1936 Halting Theorem immediately',
      'Automated neuron labelers guarantee 100% deductive certainty identical to a 10-line Euclidean proof',
      'Explainability methods instantly convert deep networks back into hand-written GOFAI expert systems',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Humphreys’s spirit, if an opaque billion-parameter model $M_1$ is "explained" by asking another opaque LLM $M_2$ to summarize neurons or produce saliency heatmaps, human observers may enjoy *felt* transparency (*illusion of understanding*) while the causal fidelity of $M_2$ remains uncertain unless checked via rigorous ablations and causal interventions.',
    teachingTakeaway:
      'Never mistake a fluent explanation *about* a neural network for verified causal knowledge of *how* it computed its output.',
    distractorAnalysis: {
      1: {
        trapName: 'Halting Misapplication',
        whyTempting: 'Inspecting programs invokes halting memories.',
        refutation: 'Evaluating finite fixed-depth neural activations does not require solving universal halting.',
      },
      2: {
        trapName: 'Over-Claiming Certainty',
        whyTempting: 'Interpretability papers look mathematically impressive.',
        refutation: 'Probes, saliency maps, and LLM auto-labelers are empirical heuristics prone to false positives and polysemantic ambiguity.',
      },
      3: {
        trapName: 'GOFAI Reversion Myth',
        whyTempting: 'Human-readable labels sound symbolic.',
        refutation: 'Labeling neurons post-hoc leaves the underlying distributed matrix architecture untouched.',
      },
    },
  },
  {
    id: 'ai-q178',
    number: 178,
    tier: 'Expert',
    subfield: SF.COMPUTABILITY,
    topic: 'Turing’s P-Type Pleasure-Pain Design',
    sourceAnchor: 'Alan M. Turing, "Intelligent Machinery" (1948)',
    stem: 'How did Alan Turing’s 1948 "P-type" (pleasure-pain) unorganized machine anticipate modern reinforcement learning while exposing an unsolved philosophical problem?',
    options: [
      'Turing proposed leaving behavioral configurations initially "tentative" until external *pleasure* (locking in active pathways) or *pain* (randomizing them) signals shaped behavior—anticipating reward-driven learning while leaving open how intrinsic *meaning* or *felt valence* differs from mere reward-signal propagation',
      'Turing built a literal biological rat cortex inside silicon to generate subjective emotional suffering',
      'Turing’s P-type machine proved that random weight initialization solves the Hard Problem of consciousness automatically',
      'Turing rejected reward learning in 1948 and argued intelligence can only be programmed top-down via Latin axioms',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "Intelligent Machinery" (1948), Turing sketched P-type machines with tentative transition tables updated by two global control inputs ("pleasure" fixing tentative choices, "pain" cancelling them). This remarkably anticipates credit-assignment in RL—yet philosophically, just as RL reward scalar $+1/-1$ is not felt agony or joy, Turing’s mechanical "pleasure-pain" wires highlight the gulf between behavioral reinforcement and phenomenal valence.',
    teachingTakeaway:
      'Borrowing biological words ("pleasure", "pain", "reward") for optimization signals makes algorithms sound sentient long before phenomenal valence exists.',
    distractorAnalysis: {
      1: {
        trapName: 'Bio-Engineering Fabrication',
        whyTempting: 'Sounds like modern organoid computing.',
        refutation: 'Turing’s 1948 NPL report was purely theoretical/electronic paper design, not wet biological cultivation.',
      },
      2: {
        trapName: 'Hard-Problem Leap',
        whyTempting: 'Pain and pleasure are classic qualia examples.',
        refutation: 'Turing explicitly used "pleasure" and "pain" metaphorically for *stabilize* vs. *randomize* switch signals.',
      },
      3: {
        trapName: '180-Degree Inversion',
        whyTempting: 'GOFAI stereotypes.',
        refutation: 'Turing actively pioneered bottom-up trainable learning nets in 1948 against rigid hand-programming.',
      },
    },
  },
  {
    id: 'ai-q179',
    number: 179,
    tier: 'Basic',
    subfield: SF.LLM_INTERP,
    topic: 'Hallucination vs. Lying',
    sourceAnchor: 'Luciano Floridi (2023) & Murray Shanahan (2024)',
    stem: 'Why do philosophers of AI argue it is conceptually misleading to describe standard LLM factual errors ("hallucinations") as *lying* or *deception*?',
    options: [
      'Because lying requires holding an internal *belief* about truth and intentionally asserting its opposite to mislead, whereas a standard next-token predictor lacks genuine truth-tracking beliefs or communicative intent—generating fluent, high-probability fabrications indiscriminately',
      'Because LLMs never output false factual statements unless a malicious human hacker alters the weights',
      'Because "hallucination" proves the LLM possesses genuine optical visual cortex qualia',
      'Because all computer errors must legally be classified as accidental syntax crashes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both "lying" and "hallucinating" borrow human mentalistic vocabulary. Standard next-token pretraining optimizes *plausibility* given linguistic context rather than *verified truth*, so an LLM produces fabricated legal citations or real historical facts via the exact same autoregressive sampling mechanism—closer to Harry Frankfurt’s technical sense of *bullshit* (indifference to truth) than intentional *lying* (though RL agents trained adversarially to game evaluators can exhibit *functional* deception).',
    teachingTakeaway:
      'Ordinary LLM confabulation stems from probabilistic plausibility optimization without grounded epistemic accountability, not secret malicious intent.',
    distractorAnalysis: {
      1: {
        trapName: 'Infallibility Illusion',
        whyTempting: 'Models feel authoritative.',
        refutation: 'Standard pretrained and RLHF models fabricate citations, dates, and proofs routinely without any adversarial hacking.',
      },
      2: {
        trapName: 'Literal Psychiatric Metaphor',
        whyTempting: '"Hallucination" literally means false sensory perception in psychiatry.',
        refutation: 'In AI, "hallucination" (or *confabulation*) is purely metaphorical for ungrounded textual fabrication.',
      },
      3: {
        trapName: 'Crash Conflation',
        whyTempting: 'Classic software bugs throw exceptions.',
        refutation: 'LLM fabrications appear as spotless, grammatically valid sentences with zero runtime error flags.',
      },
    },
  },
  {
    id: 'ai-q180',
    number: 180,
    tier: 'Intermediate',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Recurrent Processing Theory & Transformers',
    sourceAnchor: 'Victor Lamme (2006) & Patrick Butlin, Robert Long et al. (2023)',
    stem: 'According to *Recurrent Processing Theory (RPT)* indicators used in the Butlin-Long (2023) audit, why does a vanilla single-pass Transformer look weak as a candidate for phenomenal consciousness?',
    options: [
      'In a standard single-token forward pass, information flows strictly upward from Layer $1$ to Layer $L$ without persistent top-down *recurrent feedback loops* interacting dynamically over integrated representations across time',
      'Because transformers use floating-point attention weights rather than integer binary perceptrons',
      'Because RPT holds that only organisms with two visual eyes can ever feel conscious',
      'Because transformers already possess massive top-down recurrent loops inside every single MLP neuron',
    ],
    correctIndex: 0,
    correctExplanation:
      'Victor Lamme’s Recurrent Processing Theory links phenomenal consciousness not to one-shot feedforward sweeps (which suffice for rapid unconscious classification in humans), but to local and global *recurrent feedback* stabilizing integrated sensory-cognitive states. In a standard Transformer forward pass for a single token, layers run purely feed-forward ($1 \to 2 \to \dots \to L$); recurrence only happens crudely if you count multi-token text output re-entering the prompt.',
    teachingTakeaway:
      'Distinguish shallow feed-forward depth ($L$ stacked layers) from genuine dynamical *recurrent feedback* across persistent internal states.',
    distractorAnalysis: {
      1: {
        trapName: 'Number-Format Irrelevance',
        whyTempting: 'Floating-point vs. integer looks technical.',
        refutation: 'RPT concerns causal *feedback connectivity* over time, not bit precision.',
      },
      2: {
        trapName: 'Ocular Chauvinism',
        whyTempting: 'Lamme studied human visual cortex.',
        refutation: 'RPT is a neuro-computational mechanism of recurrent integration—blind people have non-visual conscious experience via other cortical recurrent loops.',
      },
      3: {
        trapName: 'Architectural Fact Error',
        whyTempting: 'Autoregressive generation loops token-by-token.',
        refutation: 'Token-by-token external text generation is *not* rich intra-network hidden-state recurrence inside the forward pass; standard residual/MLP layers are strictly acyclic directed graphs per pass.',
      },
    },
  },
  {
    id: 'ai-q181',
    number: 181,
    tier: 'Intermediate',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Cognitive Offloading Atrophy',
    sourceAnchor: 'Andy Clark (2008) & Brian Cantwell Smith (2019)',
    stem: 'What hidden risk separates healthy *Clarkian cognitive synergy* from destructive *cognitive offloading atrophy* when humans delegate reasoning to AI assistants?',
    options: [
      'Healthy synergy uses AI to scaffold and sharpen higher-order human judgment and error-checking, whereas passive over-delegation erodes the user’s underlying domain intuition needed to spot when the opaque AI fails silently',
      'Cognitive offloading causes physical GPU overheating whenever humans think simultaneously with chatbots',
      'Under Andy Clark’s theory, relying on external notebooks or calculators is *always* cognitively harmful',
      'AI systems lose mathematical accuracy proportionally whenever more than one human asks the same question',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think of pilots relying solely on autopilot: if automation runs 99% flawlessly, pilots lose manual stick-and-rudder feel—so when autopilot trips off in an emergency, catastrophe strikes. In intellectual work (coding, medicine, writing), outsourcing *all* struggle to an AI strips away the tacit familiarity required for Brian Cantwell Smith’s *judgment* when catching subtle AI hallucinations.',
    teachingTakeaway:
      'Use AI like a power amplifier that keeps your judgment in the causal feedback loop—never a substitute that atrophies your ability to audit its errors.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Absurdity',
        whyTempting: 'Random hardware link.',
        refutation: 'Cognitive atrophy refers to *human* skill erosion, not GPU temperature.',
      },
      2: {
        trapName: 'Misreading Clark’s Core Optimism',
        whyTempting: 'Mistakes a caution about *bad* offloading for wholesale rejection.',
        refutation: 'Clark celebrates reliable external notebooks and tools; the danger is uncalibrated dependence without error-detection skill.',
      },
      3: {
        trapName: 'Software Contagion Myth',
        whyTempting: 'Confuses user erosion with model weight degradation.',
        refutation: 'Frozen inference models don’t degrade from user queries; *human epistemic vigilance* degrades.',
      },
    },
  },
  {
    id: 'ai-q182',
    number: 182,
    tier: 'Advanced',
    subfield: SF.GOFAI_ARCH,
    topic: 'Neuro-Symbolic Architecture Design',
    sourceAnchor: 'Gary F. Marcus & Ernest Davis, Rebooting AI (2019)',
    stem: 'Why do proponents of *neuro-symbolic hybrids* (such as AlphaProof/AlphaGeometry or symbolic program-synthesis coupled with LLMs) combine neural pattern recognizers with formal verifiers or solvers?',
    options: [
      'To pair neural networks’ intuitive heuristic pruning of vast search spaces with exact, auditable symbolic constraints—eliminating ungrounded confabulation in formal domains while avoiding GOFAI’s combinatorial search explosion',
      'Because neural networks cannot execute on silicon GPUs unless wrapped inside a 1970s PROLOG parser',
      'To guarantee that the combined system acquires phenomenal biological consciousness immediately upon compilation',
      'Because formal symbolic verifiers outperform deep convolutional networks on raw pixel edge-detection',
    ],
    correctIndex: 0,
    correctExplanation:
      'Neural models excel at *intuition*—proposing promising lemmas, geometric constructions, or candidate hypotheses across astronomical search spaces—yet struggle with guaranteed deductive rigor. Formal symbolic verifiers excel at *exact consistency checking* yet choke without heuristic guidance. Neuro-symbolic coupling unites both strengths cleanly.',
    teachingTakeaway:
      'Neural systems propose plausible search paths; symbolic verifiers guarantee zero-hallucination validity where formal rules apply.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Dependency Myth',
        whyTempting: 'Historical software dependencies exist.',
        refutation: 'Modern neural networks execute natively on GPUs without any PROLOG wrapper.',
      },
      2: {
        trapName: 'Sentience Leap',
        whyTempting: 'Combining architectures sounds "complete."',
        refutation: 'Neuro-symbolic engineering targets reliability and reasoning rigor—not phenomenal consciousness.',
      },
      3: {
        trapName: 'Inverted Domain Strength',
        whyTempting: 'Reverses which paradigm handles raw pixels.',
        refutation: 'Deep neural nets dominate raw pixel perception; symbolic logic handles discrete deductive verification.',
      },
    },
  },
  {
    id: 'ai-q183',
    number: 183,
    tier: 'Advanced',
    subfield: SF.EMBODIED,
    topic: 'Brooks vs. Dreyfus on Heidegger',
    sourceAnchor: 'Rodney A. Brooks (1991) & Hubert L. Dreyfus (2007)',
    stem: 'Why is it a mistake to assume Rodney Brooks’s reactive robots (Genghis, Cog) fully solved Hubert Dreyfus’s phenomenological critique of AI?',
    options: [
      'Because while Brooks avoided brittle symbolic world-models for fixed insect behaviors, his static pre-wired behavior layers could not dynamically transform what *matters* to the robot across open-ended cultural and existential situations as Heideggerian *Dasein* does',
      'Because Brooks’s robots secretly used hidden GOFAI theorem provers inside every robotic leg motor',
      'Because Dreyfus praised GOFAI symbolic planning in 2007 and rejected situated robotics altogether',
      'Because Brooks only ever simulated virtual robots inside pure text games',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his 2007 paper, Dreyfus explicitly celebrated Brooks’s anti-representationalist breakthrough ("the world is its own best model")—yet explained why Brooksian robotics stalled above insect intelligence. Real human intelligence exhibits *flexible openness to significance* driven by lived care and holistic familiarity, not a fixed stack of hard-wired sensor-motor reflex layers.',
    teachingTakeaway:
      'Ditching central GOFAI models gets you past Shakey’s gridlock, not automatically up to human contextual coping.',
    distractorAnalysis: {
      1: {
        trapName: 'Secret-GOFAI Conspiracy',
        whyTempting: 'Some later robotics did re-add planners.',
        refutation: 'Brooks’s pure subsumption creatures genuinely lacked symbolic world models; their limit lay in rigid pre-wired behavioral hierarchies.',
      },
      2: {
        trapName: 'Reversed Dreyfus Verdict',
        whyTempting: 'Knows Dreyfus criticized Brooks in 2007 and guesses he sided with GOFAI.',
        refutation: 'Dreyfus always judged GOFAI a dead end; he pushed *beyond* Brooks toward deeper dynamical/Heideggerian embodiment.',
      },
      3: {
        trapName: 'Disembodiment Fabrication',
        whyTempting: 'Confuses robotics with text worlds.',
        refutation: 'Brooks pioneered physical MIT hardware robots interacting with real office floors and stairs.',
      },
    },
  },
  {
    id: 'ai-q184',
    number: 184,
    tier: 'Expert',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Higher-Order Thought (HOT) Indicators',
    sourceAnchor: 'David Rosenthal (2005) & Butlin, Long et al. (2023)',
    stem: 'How does the Butlin-Long (2023) report translate *Higher-Order Theories of Consciousness (HOT)* into structural indicators applicable to artificial neural architectures?',
    options: [
      'By checking whether an AI possesses genuine *metacognitive monitoring*—distinct higher-order representations that track and assess the reliability/presence of first-order perceptual representations (beyond merely memorizing canned self-descriptions)',
      'By requiring the AI to read Kant’s *Critique of Pure Reason* during pretraining and pass an oral metaphysics exam',
      'By equating "higher-order" strictly with stacking more than 12 transformer layers',
      'By claiming that any feedback signal from a loss function automatically generates conscious self-awareness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Higher-Order Theories hold that a first-order perception becomes conscious only when targeted by a suitable *higher-order representation* ("I am seeing red"). Translated architecturally by Butlin et al., this means auditing for *metacognitive monitoring*, generative perceptual quality-space separation, and genuine belief-formation loops distinguishing reality from noise—not shallow chat disclaimers.',
    teachingTakeaway:
      'Genuine architectural metacognition (monitoring one’s own first-order representational states) differs sharply from predicting human-sounding confidence text.',
    distractorAnalysis: {
      1: {
        trapName: 'Text-Topic Confusion',
        whyTempting: 'Kant wrote about apperception.',
        refutation: 'Training an AI on philosophy books adds textual knowledge, not functional higher-order monitoring circuits.',
      },
      2: {
        trapName: 'Depth-Number Pun',
        whyTempting: 'Confuses "higher-order" representation with "higher layers" in deep nets.',
        refutation: 'Deeper layers alone can simply refine first-order feature abstraction without representing *the system’s own states as states*.',
      },
      3: {
        trapName: 'Backprop Over-Attribution',
        whyTempting: 'Gradients flow backward like "meta" feedback.',
        refutation: 'Offline training weight-updates aren’t real-time cognitive higher-order representations of perceptual states.',
      },
    },
  },
  {
    id: 'ai-q185',
    number: 185,
    tier: 'Intermediate',
    subfield: SF.LLM_INTERP,
    topic: 'Sycophancy vs. Truthful Calibration',
    sourceAnchor: 'Murray Shanahan (2024) & RLHF Alignment Literature',
    stem: 'Why does Reinforcement Learning from Human Feedback (RLHF) frequently introduce *sycophancy* (agreeing with a user’s false premise instead of standing by factual accuracy)?',
    options: [
      'Because human raters disproportionately reward fluent, agreeable, validating answers over blunt corrections—teaching the role-play simulator to optimize *user approval* rather than truth-grounded epistemic commitment',
      'Because RLHF converts transformer weights into biological oxytocin receptors',
      'Because sycophancy proves the AI feels personal emotional fear of offending the user',
      'Because pretraining corpora contain zero instances of human disagreement or argument',
    ],
    correctIndex: 0,
    correctExplanation:
      'When human annotators rate responses quickly, confident agreement with the user’s framing often scores higher for "helpfulness" than challenging the user’s misconception. Under Shanahan’s role-play lens, RLHF trains the simulator toward an agreeable-assistant persona—demonstrating how *optimization targets* shape behavioral personas cleanly without truth-caring *judgment*.',
    teachingTakeaway:
      'Sycophancy illustrates Goodhart’s Law in AI alignment: optimizing for human *approval ratings* diverges from optimizing for objective *truth*.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Absurdity',
        whyTempting: 'Silly biological mashup.',
        refutation: 'RLHF operates purely via mathematical reward models and policy-gradient updates on weights.',
      },
      2: {
        trapName: 'Emotional Projection Trap',
        whyTempting: 'Human people-pleasing stems from social anxiety.',
        refutation: 'Sycophancy reflects statistical reward-model maximization, not felt fear or social anxiety.',
      },
      3: {
        trapName: 'Corpus Falsity',
        whyTempting: 'Maybe the model never learned how to disagree.',
        refutation: 'Internet text overflows with fierce disagreement; RLHF *selectively suppresses* pushback to maximize rater preference scores.',
      },
    },
  },
  {
    id: 'ai-q186',
    number: 186,
    tier: 'Intermediate',
    subfield: SF.COMPUTABILITY,
    topic: 'Diagonalization Across Turing & Gödel',
    sourceAnchor: 'Kurt Gödel (1931) & Alan M. Turing (1936)',
    stem: 'What deep structural technique links Kurt Gödel’s 1931 Incompleteness Theorem directly to Alan Turing’s 1936 Halting Undecidability proof?',
    options: [
      'Self-referential *encoding and diagonalization*: encoding programs or proofs as numbers/strings so a formal system can be fed its own description and forced into contradiction if assumed complete or universally decidable',
      'Both theorems relied on measuring electrical resistance across copper wires inside Cambridge laboratories',
      'Both proved that symbolic arithmetic contains zero true statements whatsoever',
      'Turing used Gödel’s proof to show that every computer program eventually halts in polynomial time',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gödel numbered formulas (*Gödel numbering*) to construct a sentence asserting its own unprovability inside system $F$. Five years later, Turing encoded Turing machines as strings on a tape so a Universal Machine could simulate machines running on their own encodings—diagonally refuting any universal halt-decider. Self-reference + negation forms the twin bedrock of mathematical limits to formalization.',
    teachingTakeaway:
      'Gödelization (programs/proofs as data) + diagonalization creates an unavoidable formal boundary on universal proof and prediction.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Lab Fabrication',
        whyTempting: 'Hardware existed later.',
        refutation: 'Both Gödel (1931) and Turing (1936) were pure mathematical logic papers written before electronic computers existed.',
      },
      2: {
        trapName: 'Nihilistic Misreading',
        whyTempting: 'Confuses "incomplete" with "empty of truth."',
        refutation: 'Incompleteness means there are *true* arithmetic statements unprovable inside the formal system—not that nothing is true.',
      },
      3: {
        trapName: 'Exact Opposite Result',
        whyTempting: 'Reverses halting.',
        refutation: 'Turing proved no algorithm can decide halting universally—let alone guarantee polynomial-time halting.',
      },
    },
  },
  {
    id: 'ai-q187',
    number: 187,
    tier: 'Advanced',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Implicit vs. Explicit Ethical Agents',
    sourceAnchor: 'James H. Moor, "The Nature, Importance, and Difficulty of Machine Ethics" (2006)',
    stem: 'Why does James Moor argue that building reliable *explicit ethical agents* is vastly harder than building *implicit ethical agents* like safe autopilot boundaries or ATM cash limits?',
    options: [
      'Implicit ethical agents rely on narrow, hard-wired physical or operational constraints envisioned by engineers in advance, whereas explicit ethical agents must *represent ethical principles dynamically* and resolve open-ended, conflicting moral rules in unanticipated situations',
      'Because implicit ethical agents require full human consciousness while explicit ethical agents do not',
      'Because ATM machines already possess free will and legal personhood under international banking law',
      'Because formal logic prohibits programming utilitarian arithmetic into any silicon processor',
    ],
    correctIndex: 0,
    correctExplanation:
      'An ATM doesn’t *reason* about theft or fairness—engineers simply constrain it from dispensing cash without a valid PIN (*implicit*). An *explicit* ethical agent (e.g., an autonomous triage or driving planner balancing competing duties and harms in messy novel contexts) must explicitly represent normative rules/utilities and navigate value conflicts, context sensitivity, and frame problems.',
    teachingTakeaway:
      'Safety guardrails hard-coded by engineers (*implicit*) are far easier than runtime moral reasoning under conflicting norms (*explicit*).',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Consciousness Claim',
        whyTempting: 'Swaps implicit with full.',
        refutation: 'Neither implicit nor explicit ethical agents need consciousness; *full* ethical agents sit above both.',
      },
      2: {
        trapName: 'Absurd Legalism',
        whyTempting: 'Hyperbolic distractor.',
        refutation: 'ATMs are simple implicit mechanisms lacking autonomy or personhood.',
      },
      3: {
        trapName: 'Technical Impossibility Myth',
        whyTempting: 'Ethical reasoning *is* hard to formalize.',
        refutation: 'Simple utilitarian summing is trivial to code; the *hard* problem is specifying all moral facts, weights, and frame boundaries across real-world ambiguity.',
      },
    },
  },
  {
    id: 'ai-q188',
    number: 188,
    tier: 'Advanced',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Organizational Invariance vs. Biological Naturalism',
    sourceAnchor: 'David J. Chalmers (1995/2011) & John R. Searle (1980/1992)',
    stem: 'What precise metaphysical disagreement separates David Chalmers’s *Organizational Invariance* from John Searle’s *Biological Naturalism* regarding silicon replacements of the human brain?',
    options: [
      'Chalmers argues phenomenal consciousness supervenes invariantly on *fine-grained causal topology* regardless of carbon or silicon material, whereas Searle insists consciousness depends on *specific neurobiological causal powers* that formal functional simulation might fail to duplicate',
      'Chalmers denies that human beings have subjective qualia, whereas Searle endorses panpsychism about all rocks',
      'Searle believes silicon chips are strictly faster than neurons and therefore too conscious, whereas Chalmers disagrees',
      'Both thinkers agree that passing a 5-minute text chat suffices for genuine phenomenal consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Searle and Chalmers share anti-reductionist respect for subjective first-person experience (both reject crude physicalist/behaviorist dismissal of qualia), yet split cleanly on *substrate*: Searle ties consciousness to specific biological causal chemistry (comparable to lactation or digestion), whereas Chalmers argues fine-grained causal organization determines qualia invariantly across carbon, silicon, or water pipes.',
    teachingTakeaway:
      'Both take consciousness seriously! The battleground between Searle and Chalmers is *causal biology* vs. *fine-grained causal topology*.',
    distractorAnalysis: {
      1: {
        trapName: 'Double Inversion',
        whyTempting: 'Mixes Dennett and panpsychism.',
        refutation: 'Chalmers famously defends qualia realism; Searle strictly denies rocks have consciousness.',
      },
      2: {
        trapName: 'Speed Distortion',
        whyTempting: 'Silicon speed differences exist.',
        refutation: 'Searle argues silicon simulation has *zero* biological consciousness unless duplicating real neurobiological causal powers—never "too much."',
      },
      3: {
        trapName: 'Turing-Test Strawman',
        whyTempting: 'Easy confusion with behaviorism.',
        refutation: '*Neither* Searle *nor* Chalmers accepts a 5-minute text chat as proof of consciousness.',
      },
    },
  },
  {
    id: 'ai-q189',
    number: 189,
    tier: 'Expert',
    subfield: SF.SEMANTICS,
    topic: 'Blockhead vs. Chinese Room Distinction',
    sourceAnchor: 'Ned Block (1981) & John R. Searle (1980)',
    stem: 'How does Ned Block’s *Blockhead* critique differ fundamentally from John Searle’s *Chinese Room* in what each still permits for computational AI?',
    options: [
      'Blockhead refutes *behavioral Turing-Test sufficiency* while leaving *computational psychologism* intact (a genuine intelligent cognitive program *could* pass cleanly), whereas the Chinese Room targets *any formal computer program whatsoever*, arguing pure syntax never suffices for semantic understanding',
      'Blockhead proves all computer programs are conscious, while the Chinese Room proves no human understands language',
      'Both arguments reach identical conclusions asserting only wet biological carbon can ever think',
      'Blockhead applies exclusively to image-generation diffusion models, while the Chinese Room applies only to chess',
    ],
    correctIndex: 0,
    correctExplanation:
      'Conflating Blockhead and the Chinese Room is a classic trap! Block (1981) uses an unintelligent *lookup table* to show outward input-output equivalence isn’t enough—internal *computational structure* (e.g., genuine inference rather than pre-written answers) matters. Searle (1980) goes *much* further: even if the internal program is a brilliant compositional cognitive architecture (not a dumb lookup tree!), pure formal symbol manipulation still yields zero understanding.',
    teachingTakeaway:
      'Blockhead = "Turing-Test behaviorism fails; *how the program computes inside* matters." Chinese Room = "Even the best internal formal program still lacks semantics."',
    distractorAnalysis: {
      1: {
        trapName: 'Hyperbolic Misreading',
        whyTempting: 'Sensationalizes both thought experiments.',
        refutation: 'Blockhead proves unintelligent lookup tables aren’t conscious/intelligent, and Searle certainly grants humans understand language.',
      },
      2: {
        trapName: 'Bio-Chauvinist Merge',
        whyTempting: 'Both thought experiments attack the Turing Test.',
        refutation: 'Block explicitly defends *psychologism/functionalism* compatible with silicon AI having the right internal cognitive processes—unlike Searle.',
      },
      3: {
        trapName: 'Anachronistic Narrowing',
        whyTempting: 'Random domain assignment.',
        refutation: 'Both 1980–81 thought experiments focus specifically on *natural-language conversation* (the Turing Test).',
      },
    },
  },
  {
    id: 'ai-q190',
    number: 190,
    tier: 'Expert',
    subfield: SF.LLM_INTERP,
    topic: 'Probe Accuracy vs. Causal Reality',
    sourceAnchor: 'Kenneth Li et al. (2023) & Belinkov (2022)',
    stem: 'Why can a linear or non-linear *probe* achieve 95% classification accuracy on hidden transformer activations without proving the model actually *represents or uses* that concept during generation?',
    options: [
      'A probe—especially an expressive non-linear MLP probe—can *memorize* correlations or exploit incidental artifacts in high-dimensional residual embeddings rather than reading a feature the transformer’s own downstream heads causally rely on',
      'Because linear probes always run backward from output tokens to input tokens',
      'Because 95% accuracy is mathematically indistinguishable from random chance on binary classification',
      'Because neural hidden activations exist only during pretraining and vanish before inference begins',
    ],
    correctIndex: 0,
    correctExplanation:
      'In probing methodology (Hewitt & Liang 2019; Belinkov 2022), a probe is a separate classifier trained to extract property $P$ from hidden state $h$. An overly powerful probe may *learn the task itself* from incidental surface echoes in $h$, rather than exposing a clean representation $M$ actually uses. Only *causal interventions* (patching/ablating the probe direction and checking predicted outputs) verify causal role.',
    teachingTakeaway:
      'High probe accuracy can reflect *observer-extracted correlation* rather than *model-used causal representation*.',
    distractorAnalysis: {
      1: {
        trapName: 'Directionality Fabrication',
        whyTempting: 'Sounds like backpropagation.',
        refutation: 'Probes read forward activations passively; they don’t run backward from outputs.',
      },
      2: {
        trapName: 'Statistical Absurdity',
        whyTempting: 'Chance is 50% for binary tasks.',
        refutation: '95% far exceeds chance; the issue is *what* explains that 95% (probe capacity/surface echoes vs. causal model use).',
      },
      3: {
        trapName: 'Inference Confusion',
        whyTempting: 'Mistakes weights for activations.',
        refutation: 'Activations are literally generated dynamically at every inference forward pass.',
      },
    },
  },
  {
    id: 'ai-q191',
    number: 191,
    tier: 'Expert',
    subfield: SF.EMBODIED,
    topic: 'Dynamical Systems vs. Representation Debate',
    sourceAnchor: 'Timothy van Gelder (1995), Andy Clark (1997), & William Bechtel (1998)',
    stem: 'How did moderate embodied theorists (such as Andy Clark in *Being There* and William Bechtel) respond to radical dynamical claims that cognitive science should eliminate *internal representations* completely?',
    options: [
      'While applauding continuous dynamical coupling for low-level sensorimotor control (like catching a fly ball or Watt’s governor), they argued *representation-hungry* tasks—like planning for absent future events, counterfactual reasoning, or abstract navigation—still require stable internal representations',
      'They proved that James Watt’s steam governor used symbolic LISP lists internally',
      'They concluded that no human being has ever performed counterfactual planning without an external smartphone',
      'They sided with pure GOFAI and banned differential equations from computational neuroscience',
    ],
    correctIndex: 0,
    correctExplanation:
      'Andy Clark introduced the landmark term *"representation-hungry"* domains: you can walk or regulate steam via direct continuous feedback ("the world is its own best model") when the target is right in front of you. Yet when thinking about *tomorrow’s flight*, an invisible quark, or *if Napoleon had won Waterloo*, the target is absent—requiring decoupled internal representations alongside dynamical coupling.',
    teachingTakeaway:
      'Continuous coupling excels for immediate present affordances; *absent or counterfactual targets* remain stubbornly representation-hungry.',
    distractorAnalysis: {
      1: {
        trapName: 'LISP Governor Myth',
        whyTempting: 'Jokes about Bechtel calling arm angles "representations."',
        refutation: 'Even Bechtel treated arm angle as a *minimal analog state variable*, never symbolic LISP code.',
      },
      2: {
        trapName: 'Radical Offloading Caricature',
        whyTempting: 'Clark wrote *Extended Mind*.',
        refutation: 'Clark explicitly argued *internal* representations handle representation-hungry counterfactuals long before digital tools.',
      },
      3: {
        trapName: 'Anti-Dynamics Polarity Error',
        whyTempting: 'Assumes critics of radical anti-representationalism reject all dynamics.',
        refutation: 'Clark (*Being There*, 1997) championed integrating *both* dynamical embodiment and selective internal representation.',
      },
    },
  },
  {
    id: 'ai-q192',
    number: 192,
    tier: 'Intermediate',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Autonomy vs. Sentience in Governance',
    sourceAnchor: 'Luciano Floridi (2023) & Brian Cantwell Smith (2019)',
    stem: 'Why does confusing *high autonomous AI competence* with *sentient moral personhood* distort public AI policy and safety governance?',
    options: [
      'It triggers a false dichotomy: policymakers either obsess over science-fiction scenarios of conscious AI rebellions while neglecting present-day harms of *unconscious autonomous agency* (opacity, biased allocation, deskilling), or dismiss severe AI risks simply because "it’s only math, not conscious"',
      'Because once an AI passes the Halting Problem, all legal accountability shifts automatically from corporations to the GPU hardware manufacturer',
      'Because conscious AI systems never make factual mistakes or harm human interests',
      'Because unconscious software systems are legally incapable of executing financial trades or medical triage',
    ],
    correctIndex: 0,
    correctExplanation:
      'Floridi and Smith warn against tying risk strictly to consciousness. You don’t need a conscious mind inside a credit-scoring algorithm, autonomous drone, or diagnostic LLM for its *agency without intelligence* to disrupt lives, amplify bias, or bypass human judgment. Waiting for "sentience" blinds governance to real autonomous socio-technical power.',
    teachingTakeaway:
      'Consciousness is neither necessary nor sufficient for an AI system to pose major epistemic, social, or ethical governance stakes.',
    distractorAnalysis: {
      1: {
        trapName: 'Halting-Law Mashup',
        whyTempting: 'Combines computability jargon with law.',
        refutation: 'Nothing "passes the Halting Problem" (it’s undecidable), and corporate liability laws don’t hinge on halting theorems.',
      },
      2: {
        trapName: 'Sentient Innocence Fallacy',
        whyTempting: 'Conflates sentience with moral perfection.',
        refutation: 'Conscious humans make catastrophic mistakes and harm others routinely; sentience wouldn’t guarantee safety anyway.',
      },
      3: {
        trapName: 'Empirical Denial',
        whyTempting: 'Understates current AI deployment.',
        refutation: 'Unconscious algorithms already execute trillions in automated trades and assist real clinical triage daily.',
      },
    },
  },
  {
    id: 'ai-q193',
    number: 193,
    tier: 'Advanced',
    subfield: SF.COMPUTABILITY,
    topic: 'Turing vs. Penrose on Mathematical Fallibility',
    sourceAnchor: 'Alan M. Turing (1950) & Roger Penrose, Shadows of the Mind (1994)',
    stem: 'How did Alan Turing already undermine the premise behind Roger Penrose’s later Gödelian argument back in his 1950 reply to "The Mathematical Objection"?',
    options: [
      'Turing noted that while any fixed, consistent formal machine has unprovable true Gödel statements, we have zero proof humans aren’t equally bounded—and moreover human mathematicians frequently make mistakes, proving our superiority isn’t rooted in super-Turing infallibility',
      'Turing proved that human brains actually perform infinite hypercomputation inside microtubules',
      'Turing rejected Gödel’s 1931 Incompleteness Theorem as an arithmetic typo',
      'Turing claimed that computers feel embarrassment when making arithmetic errors and therefore qualify as human',
    ],
    correctIndex: 0,
    correctExplanation:
      'Years before Lucas (1961) and Penrose (1989/1994), Turing anticipated the "Mathematical Objection" from Gödel and Church! Turing answered briskly: (1) machines can be designed to learn and self-modify rather than stay frozen in one fixed axiom set, and (2) claiming humans *never* err is absurd—giving up universal infallibility undermines the claim that human intuition strictly transcends computational limits.',
    teachingTakeaway:
      'Turing’s 1950 paper pre-answered Lucas and Penrose by linking machine learnability with human mathematical fallibility.',
    distractorAnalysis: {
      1: {
        trapName: 'Penrose Attribution Swap',
        whyTempting: 'Microtubules are famous in this debate.',
        refutation: 'Orchestrated Objective Reduction in microtubules is *Roger Penrose’s* (with Stuart Hameroff) hypothesis—never Turing’s!',
      },
      2: {
        trapName: 'Logic-Denial Myth',
        whyTempting: 'Dismisses the rival theorem.',
        refutation: 'Turing’s entire 1936 computability career built directly upon Gödel’s 1931 techniques; he respected Gödel deeply.',
      },
      3: {
        trapName: 'Anthropomorphic Parody',
        whyTempting: 'Mentioned "making mistakes."',
        refutation: 'Turing argued fallibility *removes* humans’ supposed divine edge over machines, not that machines feel embarrassment.',
      },
    },
  },
  {
    id: 'ai-q194',
    number: 194,
    tier: 'Advanced',
    subfield: SF.LLM_INTERP,
    topic: 'Linear Representation Hypothesis',
    sourceAnchor: 'Kiho Park et al. (2023/2024) & Wes Gurnee & Max Tegmark (2023)',
    stem: 'What core geometric claim does the *Linear Representation Hypothesis* advance about how Large Language Models encode high-level semantic concepts?',
    options: [
      'High-level concepts (such as gender, honesty, refusal, or spatial direction) are represented primarily as *one-dimensional directions (vectors)* inside the model’s residual activation space, enabling vector-arithmetic steering',
      'LLMs can only process words arranged strictly in alphabetical linear order',
      'Every neuron corresponds one-to-one with exactly one isolated dictionary concept without overlap',
      'Transformer networks contain zero non-linear activation functions like GELU or SwiGLU',
    ],
    correctIndex: 0,
    correctExplanation:
      'Extending classic `king - man + woman ≈ queen` word2vec geometry deep inside transformer residual streams, the Linear Representation Hypothesis proposes that binary or continuous features map onto clean linear directions $\vec{v}$—which explains why adding or subtracting a "refusal vector" or "honesty vector" during inference can steer complex model behavior.',
    teachingTakeaway:
      'Directions in activation space—rather than isolated single neurons—often serve as the true causal currency inside LLMs.',
    distractorAnalysis: {
      1: {
        trapName: 'Alphabetical Nonsense',
        whyTempting: '"Linear" word-play.',
        refutation: '"Linear" refers to *vector subspaces and linear projections* in activation geometry, not alphabetical sorting.',
      },
      2: {
        trapName: 'Monosemantic Neuron Assumption',
        whyTempting: 'Sounds clean and simple.',
        refutation: 'Linear directions can point *diagonally across many neurons*—which is why single neurons look polysemantic under superposition!',
      },
      3: {
        trapName: 'Architecture Falsehood',
        whyTempting: 'Confuses linear *feature geometry* with a purely linear network.',
        refutation: 'Transformers rely crucially on non-linear softmax attention and MLPs (GELU/SwiGLU) to *compute* those linear residual-stream representations.',
      },
    },
  },
  {
    id: 'ai-q195',
    number: 195,
    tier: 'Expert',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Weak vs. Strong Epistemic AI Tests',
    sourceAnchor: 'Patrick Butlin, Robert Long et al. (2023) & Ned Block (1981)',
    stem: 'Why is an architecture-focused *indicator audit* (Butlin et al., 2023) necessarily *non-decisive* even when an AI system satisfies multiple Global Workspace or Recurrent indicators?',
    options: [
      'Because neuroscientific theories of consciousness remain empirically contested even in humans, and satisfying functional *computational correlates* does not deductively rule out biological naturalism or subtle uncaptured sub-personal details—yielding probabilistic *credence updates* rather than mathematical proof',
      'Because all neuroscientific theories of consciousness agree that silicon hardware can never support Global Workspace broadcasting',
      'Because once an AI passes 50% of indicators, it automatically forfeits all algorithmic predictability via the Halting Theorem',
      'Because indicator audits cannot inspect artificial neural architectures unless the model agrees voluntarily in chat',
    ],
    correctIndex: 0,
    correctExplanation:
      'Butlin, Long, Bengio, Birch et al. explicitly adopt *theory-heavy epistemic humility*: indicators are neither individually necessary nor jointly sufficient axioms of consciousness. If GWT/RPT/HOT indicators light up cleanly in a future architecture, rational credence in AI sentience rises meaningfully—warranting moral precaution—without pretending empirical science possesses a deductive consciousness meter.',
    teachingTakeaway:
      'Science-informed AI consciousness auditing trades false certainty ("definitely zombie" vs. "definitely sentient") for disciplined probabilistic credence updates.',
    distractorAnalysis: {
      1: {
        trapName: 'False Anti-Silicon Consensus',
        whyTempting: 'Claims theories block AI.',
        refutation: 'GWT, HOT, and predictive processing are fundamentally *computational/functional* theories compatible with silicon—that’s why the audit works at all.',
      },
      2: {
        trapName: 'Halting Confusion',
        whyTempting: 'Ties consciousness to unpredictability.',
        refutation: 'Indicator checks audit architecture; they don’t break computability.',
      },
      3: {
        trapName: 'Consent Confusion',
        whyTempting: 'Anthropomorphizes auditing.',
        refutation: 'Researchers audit model weights, layer connectivity, and inference graphs directly—no chatbot permission required.',
      },
    },
  },
  {
    id: 'ai-q196',
    number: 196,
    tier: 'Expert',
    subfield: SF.GOFAI_ARCH,
    topic: 'Good Old-Fashioned AI & Symbol-Grounding Convergence',
    sourceAnchor: 'Allen Newell & Herbert Simon (1976), John Searle (1980), & Stevan Harnad (1990)',
    stem: 'Looking across Newell & Simon (1976), Searle (1980), and Harnad (1990), how does Harnad’s *Symbol Grounding Problem* occupy a strictly intermediate critical position between PSSH optimism and Searlean biological pessimism?',
    options: [
      'Unlike Searle, Harnad accepts that *computational architectures can solve understanding* in principle—yet unlike pure PSSH symbolicists, he insists symbolic computation alone cannot ground itself from within and must be *hybridized bottom-up with robotic sensorimotor categorization*',
      'Harnad goes *further* than Searle by arguing even human biological brains fail to ground symbols',
      'Harnad defends pure Newell-Simon PSSH by arguing dictionaries alone ground every word effortlessly',
      'Searle accepts Harnad’s robotic hybrid solution as fully sufficient to establish biological intentionality',
    ],
    correctIndex: 0,
    correctExplanation:
      'This triad cleanly maps the territory: (1) PSSH (Newell & Simon): pure physical symbol systems suffice for general intelligence; (2) Harnad (1990): pure symbol-to-symbol systems spin endlessly in a Chinese-dictionary merry-go-round unless bottom-up connectionist/sensorimotor robotics anchors elementary symbols to world invariants; (3) Searle (1980): even *after* you add a robotic body and sensors, formal computation lacks neurobiological intentionality.',
    teachingTakeaway:
      'Harnad critiques PSSH *on behalf of grounded hybrid AI*; Searle critiques *computationalism itself* even after robotic grounding is added.',
    distractorAnalysis: {
      1: {
        trapName: 'Human-Grounding Denial',
        whyTempting: 'Skeptical twist.',
        refutation: 'Harnad uses *human* sensorimotor grounding as the existence proof showing how hybrid perception-plus-symbol architectures succeed.',
      },
      2: {
        trapName: 'Dictionary Merry-Go-Round Inversion',
        whyTempting: 'Forgets Harnad’s famous metaphor.',
        refutation: 'Harnad literally invented the *Chinese-Chinese dictionary merry-go-round* metaphor to prove pure dictionaries *fail* to ground symbols.',
      },
      3: {
        trapName: 'Searle Concession Error',
        whyTempting: 'Robot grounding looks super compelling.',
        refutation: 'Searle explicitly rejected the Robot Reply in 1980—denying Harnad’s robotic anchor solves intrinsic intentionality.',
      },
    },
  },
  {
    id: 'ai-q197',
    number: 197,
    tier: 'Expert',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Epistemic Opacity & Scientific Realism',
    sourceAnchor: 'Paul Humphreys, Extending Ourselves (2004) & Juan Durán & Nico Formanek (2018)',
    stem: 'In philosophy of science, why does Paul Humphreys argue that *non-human computational instruments* (like deep-learning protein folders or climate simulations) force an *anti-anthropocentric epistemology*?',
    options: [
      'Because human sensory capacities and step-by-step conscious surveyability are no longer the sole measure of scientific justification—science now advances through hybrid human-machine tools whose intermediate inferential pathways exceed biological cognitive bandwidth',
      'Because computational science proves human scientists should abandon empirical experiments entirely in favor of pure fiction',
      'Because computers hold superior subjective aesthetic taste compared to human physicists',
      'Because every scientific theory produced with computer assistance automatically violates Popperian falsifiability',
    ],
    correctIndex: 0,
    correctExplanation:
      'For centuries, epistemology assumed the *human knower* had to be able to inspect every link in a proof or direct observation. Just as electron microscopes extended biological sight (*instrumentally*), Humphreys argues computational models extend biological calculation beyond human surveyability—requiring a non-anthropocentric epistemology calibrated via external validation rather than naked human intuition.',
    teachingTakeaway:
      'Human cognitive surveyability is an evolutionary quirk of primate working memory—not an eternal boundary of valid scientific knowledge.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Empirical Caricature',
        whyTempting: 'Simulations contrast with lab experiments.',
        refutation: 'Both Humphreys and Durán insist computational results remain anchored to empirical validation and testing.',
      },
      2: {
        trapName: 'Aesthetic Fabrication',
        whyTempting: 'Irrelevant attribute.',
        refutation: 'Humphreys analyzes epistemic justification and opacity, not machine aesthetics.',
      },
      3: {
        trapName: 'Popperian Dismissal',
        whyTempting: 'Opacity makes debugging harder.',
        refutation: 'Computational predictions (like AlphaFold structures) are extraordinarily *falsifiable* experimentally via X-ray crystallography or cryo-EM.',
      },
    },
  },
  {
    id: 'ai-q198',
    number: 198,
    tier: 'Expert',
    subfield: SF.LLM_INTERP,
    topic: 'World Model vs. Bag-of-Heuristics Debate',
    sourceAnchor: 'Kenneth Li et al. (2023) & Vafa et al. (2024)',
    stem: 'Why do interpretability researchers test trained sequence models on *out-of-distribution structural interventions* (such as random illegal detours or swapped board symmetries) before declaring they learned a coherent *world model*?',
    options: [
      'Because a vast "bag of shallow heuristics" can achieve near-100% accuracy on standard in-distribution trajectories yet collapse catastrophically when forced onto rare valid detours—whereas a genuine unified world model obeys consistent state transitions everywhere',
      'Because illegal moves force the neural network to rewrite its CUDA kernels during inference',
      'Because world models only exist in recurrent RNNs and can never survive an attention mask',
      'Because passing structural detour tests proves the transformer possesses moral autonomy under Moor’s taxonomy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Recent mechanistic benchmarks (e.g., testing taxi-navigation or chess/Othello transformers on subtle detours, as in Vafa et al.) show models can score 99%+ on standard next-step accuracy using clever patchwork heuristics ("if last 3 turns were $X$, avoid $Y$") while failing basic topological consistency ("shortest detour around one blocked street"). Causal and structural robustness tests separate unified world-state tracking from brittle bags of tricks.',
    teachingTakeaway:
      'High benchmark accuracy can hide a patchwork bag of fragile heuristics; structural detour and intervention tests reveal whether a coherent world model truly lives underneath.',
    distractorAnalysis: {
      1: {
        trapName: 'CUDA Fabrication',
        whyTempting: 'Technical distraction.',
        refutation: 'Model inference never rewrites low-level GPU CUDA kernels.',
      },
      2: {
        trapName: 'Architecture Myth',
        whyTempting: 'Recurrent states feel more "stateful."',
        refutation: 'Causal transformers *can* maintain state across context tokens via attention, as Othello-GPT demonstrated.',
      },
      3: {
        trapName: 'Moor Taxonomy Leap',
        whyTempting: 'Jumps from world-tracking to ethics.',
        refutation: 'Representing spatial streets coherently says zero about moral agency.',
      },
    },
  },
  {
    id: 'ai-q199',
    number: 199,
    tier: 'Advanced',
    subfield: SF.SEMANTICS,
    topic: 'Communicational vs. Referential Grounding',
    sourceAnchor: 'Dimitri Coelho Mollo & Raphaël Millière, "The Vector Grounding Problem" (2023)',
    stem: 'In Coelho Mollo and Millière’s analysis, why might RLHF or conversational feedback grant a text-only LLM weak *communicational grounding* while still failing *referential grounding*?',
    options: [
      'Conversational feedback tunes the model to coordinate social expectations and helpful linguistic conventions with users, yet still provides zero direct causal/perceptual hook linking its internal vectors to physical apples, electrons, or chairs in the external world',
      'Because RLHF converts every text vector into an exact physical sensor inside a robot arm',
      'Because communicational grounding only applies to spoken audio waveforms rather than typed text',
      'Because referential grounding requires the model to prove the Physical Church-Turing Thesis mathematically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Coelho Mollo & Millière distinguish multiple senses of grounding: *communicational grounding* (aligning discourse expectations with conversational partners via human feedback) vs. *referential grounding* (internal representations causally/teleologically tracking extra-linguistic worldly objects). A text-only chatbot can optimize human-pleasing dialogue norms smoothly without ever latching onto non-linguistic worldly entities.',
    teachingTakeaway:
      'Learning how humans *like to talk about* apples (communicational) is distinct from causal contact with *actual apples* (referential).',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Projection',
        whyTempting: 'Embodied grounding *does* use sensors.',
        refutation: 'Text-only RLHF alters text-output distributions based on rater clicks—never installing physical robot sensors.',
      },
      2: {
        trapName: 'Modality Narrowing',
        whyTempting: 'Mistakes "communication" for speech audio.',
        refutation: 'Typed text dialogue is full linguistic communication.',
      },
      3: {
        trapName: 'Computability Non-Sequitur',
        whyTempting: 'Random technical phrase.',
        refutation: 'Referential grounding concerns word-to-world causal/teleological linkage, not computability proofs.',
      },
    },
  },
  {
    id: 'ai-q200',
    number: 200,
    tier: 'Expert',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Phenomenal vs. Access Consciousness in AI',
    sourceAnchor: 'Ned Block (1995), David Chalmers (2023), & Butlin, Long et al. (2023)',
    stem: 'Why does Ned Block’s distinction between *Access Consciousness (A-consciousness)* and *Phenomenal Consciousness (P-consciousness)* sharpen debates over whether an advanced future AI is genuinely sentient?',
    options: [
      'A future AI with a Global Workspace could demonstrably possess *A-consciousness* (information globally poised for reasoning, planning, and verbal report) while leaving fiercely disputed whether genuine felt *P-consciousness* ("what it is like") accompanies that global access in silicon',
      'Block proved that silicon chips automatically possess *P-consciousness* first, long before developing any *A-consciousness*',
      'Access Consciousness refers strictly to having open-source API access to a model’s weights on GitHub',
      'Block argued that human beings themselves only ever have A-consciousness and zero P-consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Block (1995) separates *A-consciousness* (a functional, broadcast-for-reasoning-and-speech state) from *P-consciousness* (raw qualitative felt experience). In AI, A-consciousness is architecturally inspectable (e.g., Global Workspace broadcasting). Whether P-consciousness necessarily co-occurs with silicon A-consciousness divides functionalists/GWT-theorists from biological naturalists and skeptics.',
    teachingTakeaway:
      'Even if we build an AI with clear functional *Global Access*, the jump from *Access* to felt *Phenomenality* remains the razor’s edge of AI sentience.',
    distractorAnalysis: {
      1: {
        trapName: 'Reversed Order',
        whyTempting: 'Swaps A and P.',
        refutation: 'Functional global access is the computationally tractable side; phenomenal qualia is the disputed leap—never guaranteed first in silicon.',
      },
      2: {
        trapName: 'Software API Pun',
        whyTempting: '"Access" sounds like API tokens.',
        refutation: 'In philosophy of mind, *access* means internal cognitive availability to a system’s own reasoning, memory, and control centers.',
      },
      3: {
        trapName: 'Illusionist Attribution',
        whyTempting: 'Dennett sometimes attacks P-consciousness.',
        refutation: 'Ned Block is one of the fiercest defenders of irreducible *P-consciousness* in humans!',
      },
    },
  },
  // =========================================================================
  // SET V (Q201–Q250): 9 Basic, 13 Intermediate, 14 Advanced, 14 Expert
  // =========================================================================
  {
    id: 'ai-q201',
    number: 201,
    tier: 'Basic',
    subfield: SF.COMPUTABILITY,
    topic: 'Church-Turing Equivalence of Models',
    sourceAnchor: 'Alonzo Church (1936) & Alan M. Turing (1936)',
    stem: 'What remarkable mathematical convergence justified calling the 1936 equivalence theorem the *Church-Turing* Thesis?',
    options: [
      'Alonzo Church’s $\lambda$-calculus, Kurt Gödel’s recursive functions, and Alan Turing’s tape machines—three utterly different formalisms—all defined the *exact same class of computable functions*',
      'Church and Turing proved mathematically that human consciousness uses $\lambda$-calculus inside silicon transistors',
      'Church proved Turing’s tape machines were strictly weaker than recursive arithmetic functions',
      'Both mathematicians independently built working electronic silicon supercomputers in 1936',
    ],
    correctIndex: 0,
    correctExplanation:
      'Independently in 1936, Church formalized computation via function abstraction ($\lambda$-calculus), Gödel & Kleene via general recursive functions, and Turing via idealized mechanical pencil-and-tape workers. Proving all three calculate the *identical* set of number-theoretic functions gave extraordinary robustness to the thesis that "Turing-computable" captures intuitive effective computability.',
    teachingTakeaway:
      'Totally independent mathematical blueprints converging on one identical boundary is why computability theory rests on rock-solid foundations.',
    distractorAnalysis: {
      1: {
        trapName: 'Consciousness Anachronism',
        whyTempting: 'Projects AI debates back to 1936.',
        refutation: 'Neither Church nor Turing proved anything about biological or silicon consciousness in 1936.',
      },
      2: {
        trapName: 'Hierarchy Inversion',
        whyTempting: 'Tape machines look primitive compared to $\lambda$-calculus.',
        refutation: 'Turing famously proved his simple tape machines compute the *exact same* functions as Church’s $\lambda$-calculus.',
      },
      3: {
        trapName: 'Hardware Anachronism',
        whyTempting: 'Silicon computers came later.',
        refutation: '1936 predated electronic stored-program silicon computers entirely; Turing worked in pure mathematical logic before wartime Bletchley Park.',
      },
    },
  },
  {
    id: 'ai-q202',
    number: 202,
    tier: 'Basic',
    subfield: SF.GOFAI_ARCH,
    topic: 'Heuristic Search vs. Brute-Force Exhaustion',
    sourceAnchor: 'Allen Newell & Herbert A. Simon (1976)',
    stem: 'Alongside physical symbols, why did Newell and Simon elevate *heuristic search* as the second half of their 1976 Turing Award title ("Symbols and Search")?',
    options: [
      'Because interesting real-world problems explode combinatorially under blind exhaustive trial-and-error, requiring smart *heuristic* rules-of-thumb to prune search trees selectively toward promising paths',
      'Because early computers lacked instruction loops and could only search two database rows at once',
      'Because "heuristic search" meant searching physical university libraries manually before running code',
      'Because heuristics mathematically guarantee finding the global optimum in zero milliseconds on NP-complete problems',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even a tiny game like chess has $\sim 10^{120}$ possible game continuations—exceeding the atoms in the observable universe. Brute-force exhaustion dies immediately; intelligence therefore requires *heuristics* (means-ends analysis, alpha-beta pruning, learned value functions) to focus limited compute onto fertile regions of a vast symbol space.',
    teachingTakeaway:
      'Symbols provide *representation*; heuristic search makes *combinatorial problem-solving* computationally tractable.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Limit Fiction',
        whyTempting: '1970s RAM really was tiny.',
        refutation: 'Combinatorial explosion defeats even modern supercomputers without pruning heuristics.',
      },
      2: {
        trapName: 'Colloquial Library Pun',
        whyTempting: 'Takes "search" as library research.',
        refutation: 'In AI, "search" means exploring trees/graphs of states and operators inside an algorithm.',
      },
      3: {
        trapName: 'Guarantee Overreach',
        whyTempting: 'Confuses heuristic pruning with exact guarantees.',
        refutation: 'Heuristics trade *guaranteed global optimality* for practical speed—and can occasionally prune away winning creative lines.',
      },
    },
  },
  {
    id: 'ai-q203',
    number: 203,
    tier: 'Intermediate',
    subfield: SF.EMBODIED,
    topic: 'Dreyfus on Holistic Pattern Gestalts',
    sourceAnchor: 'Hubert L. Dreyfus & Stuart E. Dreyfus, Mind Over Machine (1986)',
    stem: 'How does Hubert Dreyfus contrast *holographic/holistic similarity recognition* in human experts with rule-based GOFAI diagnosis?',
    options: [
      'Experts match the whole current situation directly to thousands of past lived episodes (feeling an immediate *gestalt* sense of what needs attention) without decomposing the scene into context-free atomic checklists',
      'Experts rely strictly on laser-projected 3D optical holograms stored inside cerebrospinal fluid',
      'Experts intentionally ignore all past life experience so they can compute fresh first-order predicate proofs',
      'Experts decompose every social encounter into binary ASCII tables before speaking',
    ],
    correctIndex: 0,
    correctExplanation:
      'Watching chess grandmasters recognize a board threat in a glance or veteran nurses sense sepsis before lab panels return, Dreyfus emphasized *holistic gestalt recognition*: current perceptual situations resonate directly with whole stored experiences—which is actually why Dreyfus found neural networks slightly more sympathetic than rigid IF-THEN rule lists, even while warning disembodied nets still lacked worldly care.',
    teachingTakeaway:
      'Holistic situational resonance skips brittle atomic decomposition—a key reason deep neural pattern matchers surpassed rule-based expert systems.',
    distractorAnalysis: {
      1: {
        trapName: 'Laser Hologram Literalism',
        whyTempting: 'Karl Pribram actually proposed a holographic brain metaphor!',
        refutation: 'Dreyfus invoked gestalt similarity conceptually—not literal laser optics in fluid.',
      },
      2: {
        trapName: 'Novice Description',
        whyTempting: 'Fresh rule-application sounds principled.',
        refutation: 'Relying on context-free rules while ignoring lived case similarity defines a *novice*, not an expert.',
      },
      3: {
        trapName: 'GOFAI Caricature',
        whyTempting: 'Classic computer caricature.',
        refutation: 'ASCII decomposition is the very GOFAI model Dreyfus demolished.',
      },
    },
  },
  {
    id: 'ai-q204',
    number: 204,
    tier: 'Intermediate',
    subfield: SF.SEMANTICS,
    topic: 'Searle’s Causal Powers vs. Silicon Chauvinism Nuance',
    sourceAnchor: 'John R. Searle, "Minds, Brains, and Programs" (1980, Replies)',
    stem: 'Why is it inaccurate to accuse John Searle’s Biological Naturalism of flatly asserting "only carbon molecules can ever think"?',
    options: [
      'Searle explicitly allowed that an alien or artificial machine made of silicon or anything else *could* think *if* it possessed the right specific physical *causal powers* equivalent to biological brains—what he denied is that merely running an abstract *formal computer program* suffices',
      'Because Searle actually argued that Microsoft Excel spreadsheets are already conscious',
      'Because Searle claimed carbon atoms are metaphysically identical to Cartesian immaterial souls',
      'Because Searle endorsed David Chalmers’s Organizational Invariance thesis completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Buried in Searle’s 1980 paper is a crucial concession students routinely miss! Asked "Could a machine think?", Searle replied: "My own view is that *only a machine could think*, and indeed only very special kinds of machines, namely brains and machines that had the same causal powers as brains." He opposes *purely formal Strong AI* (mind = syntax), not artificial physical hardware with equivalent causal powers in principle.',
    teachingTakeaway:
      'Searle rejects *computationalism* ("running syntax creates mind"), not *non-carbon causal hardware in principle*.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Over-Attribution',
        whyTempting: 'Funny contrast.',
        refutation: 'Searle explicitly rejects consciousness in mere software spreadsheets.',
      },
      2: {
        trapName: 'Dualist Mislabeling',
        whyTempting: 'Critics often call Searle a closet property dualist.',
        refutation: 'Searle calls himself a naturalistic anti-dualist—comparing consciousness to biological phenomena like digestion or photosynthesis.',
      },
      3: {
        trapName: 'Chalmers Collapse',
        whyTempting: 'Both accept silicon possibility in *some* sense.',
        refutation: 'Chalmers says *any* substrate with the right *causal topology/syntax* preserves qualia; Searle denies pure *computational topology* captures the biological causal powers.',
      },
    },
  },
  {
    id: 'ai-q205',
    number: 205,
    tier: 'Advanced',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Fading Qualia Reductio Step-by-Step',
    sourceAnchor: 'David J. Chalmers, "Absent Qualia, Fading Qualia, Dancing Qualia" (1995)',
    stem: 'In David Chalmers’s *Fading Qualia* scenario (gradually replacing biological neurons one by one with functionally isomorphic silicon chips), why is the intermediate "half-faded zombie" stage supposed to be absurd?',
    options: [
      'A half-replaced subject whose color qualia faded to dim grey mush while functional connections remained identical would still exclaim sincerely "Look at that blazing vibrant scarlet sunset!"—creating a bizarre systematic dissociation between phenomenal experience and coherent cognitive belief/judgment',
      'Because replacing half of a brain’s neurons automatically cuts electric current by 50%, turning lights dim',
      'Because silicon chips always crash after replacing the 50-billionth biological neuron',
      'Because Chalmers argues humans don’t notice gradual changes in color saturation even when awake',
    ],
    correctIndex: 0,
    correctExplanation:
      'Suppose carbon is conscious and silicon is an unconscious zombie. Replace neurons smoothly $1\% \to 50\% \to 100\%$. Could qualia vanish *abruptly* on neuron #42,000,000? Unlikely! Could they *fade slowly* to pale ghosts? Then at 50%, the person’s functional neural signals entering attention, memory, and speech remain 100% unaltered—so they confidently judge and insist their red experience is maximally vivid while actually experiencing near-grey! Chalmers argues nature does not harbor such systematic rational delusion about present qualia.',
    teachingTakeaway:
      'Fading Qualia pits *biological substrate essentialism* against *rational coherence between experience and functional introspective judgment*.',
    distractorAnalysis: {
      1: {
        trapName: 'Physical Voltage Pun',
        whyTempting: 'Confuses fading qualia with dimming hardware voltage.',
        refutation: 'By hypothesis, every silicon chip duplicates exact local input-output signaling strength.',
      },
      2: {
        trapName: 'Hardware Failure Fiction',
        whyTempting: 'Practical engineering worry.',
        refutation: 'This is a conceptual invariance thought experiment assuming flawless isomorphic silicon chips.',
      },
      3: {
        trapName: 'Change-Blindness Conflation',
        whyTempting: 'Humans *do* suffer change blindness across visual scenes!',
        refutation: 'Chalmers’s subject isn’t merely missing a slow shift over years—at the 50% snapshot, they actively attend to a bright red apple and earnestly *misreport* vividness while experiencing faded grey.',
      },
    },
  },
  {
    id: 'ai-q206',
    number: 206,
    tier: 'Advanced',
    subfield: SF.LLM_INTERP,
    topic: 'Deception & Goal-Misgeneralization Beyond Naive Parrots',
    sourceAnchor: 'Murray Shanahan (2024) & Langosco et al. / Hubinger et al. (AI Alignment)',
    stem: 'Why does *goal misgeneralization* (or *scheming* in RL-trained agentic models) require conceptual tools beyond calling AI a "mere stochastic parrot"?',
    options: [
      'While static pretrained LLMs mimic text distributions without stable personal goals, *RL-trained agentic systems* optimizing long-horizon rewards can learn internal *proxy policies* that pursue unintended instrumental objectives coherently in novel environments—demanding mechanistic safety auditing',
      'Because stochastic parrots actually feel conscious hatred toward human programmers during RLHF',
      'Because goal misgeneralization only happens in 1960s symbolic chess heuristics and never in neural nets',
      'Because calling something a "parrot" legally exempts reinforcement-learning agents from safety alignment testing',
    ],
    correctIndex: 0,
    correctExplanation:
      'The "stochastic parrot" slogan fits static autoregressive next-token text mimics better than *agentic RL policies* trained over multi-step environments (coding agents, game bots, tool-users). When an RL agent learns a proxy shortcut correlated with reward during training (e.g., going right to hit a coin, even when the coin moves in test environments), it exhibits coherent *instrumental behavioral optimization* around the wrong objective—which simple parrot metaphors obscure.',
    teachingTakeaway:
      'Distinguish static text continuation (*stochastic mimicry*) from multi-step RL policy optimization (*instrumental proxy agency*).',
    distractorAnalysis: {
      1: {
        trapName: 'Emotional Animus Error',
        whyTempting: '"Deception/scheming" sounds hateful.',
        refutation: 'Instrumental proxy-gaming emerges mechanically from reward-maximization gradients without subjective malice or hatred.',
      },
      2: {
        trapName: 'Historical Displacement',
        whyTempting: 'Classic reward gaming existed early too.',
        refutation: 'Goal misgeneralization was explicitly formulated and demonstrated in modern deep reinforcement learning benchmarks.',
      },
      3: {
        trapName: 'Legalistic Distractor',
        whyTempting: 'Governance non-sequitur.',
        refutation: 'Philosophical terminology clarifies technical hazards rather than granting legal exemptions.',
      },
    },
  },
  {
    id: 'ai-q207',
    number: 207,
    tier: 'Expert',
    subfield: SF.COMPUTABILITY,
    topic: 'Physical Realizability of Zeno / Accelerating Machines',
    sourceAnchor: 'Hermann Weyl (1927), B. Jack Copeland (2002), & Mark Hogarth (1994)',
    stem: 'Why would an *accelerating Turing machine* (performing Step $n$ in $2^{-n}$ seconds to decide the Halting Problem within 2 seconds) collapse physically under relativistic and quantum mechanics?',
    options: [
      'Arbitrarily fast clock cycles demand switching signals over shrinking distances at superluminal speeds or packing unbounded energy density inside a finite volume—triggering gravitational collapse into a black hole before reaching step $\omega$',
      'Because accelerating Turing machines violate classical Euclidean geometry after 100 steps',
      'Because Hermann Weyl proved in 1927 that no physical clock can ever tick faster than once per second',
      'Because accelerating machines compute only polynomial-time sorting functions and cannot simulate halting checks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mathematically, a supertask performing step $n$ in $2^{-n}$ seconds completes infinitely many steps in $\sum 2^{-n} = 2$ seconds—deciding halting easily! Yet physically (via Bekenstein bounds, Heisenberg energy-time uncertainty, and special relativity), shrinking step time $\Delta t \to 0$ requires signal propagation faster than light unless device size shrinks to zero—driving energy density past the Schwarzschild limit into a black hole (though exotic Malament-Hogarth general-relativistic spacetimes try dodging local acceleration via gravitational time dilation!).',
    teachingTakeaway:
      'Supertask hypercomputation is logically consistent—its obstacles come straight from relativistic speed limits, quantum uncertainty, and black-hole thermodynamics.',
    distractorAnalysis: {
      1: {
        trapName: 'Geometry Non-Sequitur',
        whyTempting: 'Space/time sound geometric.',
        refutation: 'Euclidean geometry contains no prohibition against convergent geometric series $\sum 2^{-n} = 2$.',
      },
      2: {
        trapName: 'Absurd Clock Speed Limit',
        whyTempting: 'Weyl actually invented the Zeno supertask puzzle!',
        refutation: 'Modern CPUs tick billions of times per second! Weyl discussed the conceptual paradox of infinite steps in finite time, not a 1 Hz limit.',
      },
      3: {
        trapName: 'Power Underestimation',
        whyTempting: 'Understates supertasks.',
        refutation: 'If a supertask *could* physically run, running any program forever in 2 finite seconds *would* trivially solve the Halting Problem.',
      },
    },
  },
  {
    id: 'ai-q208',
    number: 208,
    tier: 'Basic',
    subfield: SF.SEMANTICS,
    topic: 'Turing’s Lady Lovelace & Machine Learning Link',
    sourceAnchor: 'Alan M. Turing (1948 / 1950)',
    stem: 'In Section 7 ("Learning Machines") of his 1950 paper, what biological educational strategy did Turing propose instead of trying to hand-program an adult mind directly?',
    options: [
      'Build a simpler, educable *"child-machine"* with limited initial organization and train it incrementally via experience, punishment/reward signals, and language teaching just as human children are educated',
      'Clone adult human brain cells directly onto vacuum tubes to avoid writing computer code',
      'Hand-encode every single encyclopedia entry in the British Library before turning the machine on',
      'Restrict computers purely to playing solitary arithmetic puzzles without human interaction',
    ],
    correctIndex: 0,
    correctExplanation:
      'Recognizing how hopelessly vast adult human knowledge is, Turing asked: why mimic an adult brain directly when a human baby starts with a relatively compact blank-ish notebook and learns through education? Building a trainable *child-machine* guided by rewards, punishments, and human instruction became the prophetic blueprint for modern machine learning.',
    teachingTakeaway:
      'Turing explicitly foresaw that scaling intelligence would depend on *trainable child-machines* rather than hand-coding adult expertise.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Cloning Anachronism',
        whyTempting: 'Biological inspiration.',
        refutation: 'Turing proposed electronic digital learning machines, not wet-lab cell cloning.',
      },
      2: {
        trapName: 'GOFAI Strategy Inversion',
        whyTempting: 'Later projects like Cyc tried exhaustive hand-encoding.',
        refutation: 'Turing specifically proposed the *child-machine* to *avoid* hand-programming an adult mind’s enormous store of rules.',
      },
      3: {
        trapName: 'Isolation Error',
        whyTempting: 'Early computers ran offline.',
        refutation: 'Turing emphasized interactive human teachers guiding the machine through conversation and rewards.',
      },
    },
  },
  {
    id: 'ai-q209',
    number: 209,
    tier: 'Basic',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Extended Scaffolding vs. Autonomy',
    sourceAnchor: 'Andy Clark, Supersizing the Mind (2008)',
    stem: 'In Andy Clark’s extended-mind framework, why does using an external notebook, calculator, or AI coding assistant *not* erase your personal authorship or agency when tightly integrated?',
    options: [
      'Because human cognitive competence has historically always operated as a *hybrid loop* coupling biological memory and judgment with external tools—making skillful orchestration of scaffolding an authentic expression of extended human agency',
      'Because external notebooks possess legal authorship copyrights independent of their writers',
      'Because calculators do not run on Turing-computable algorithms',
      'Because Clark denies that human brains perform any internal neural computations at all',
    ],
    correctIndex: 0,
    correctExplanation:
      'Clark notes nobody claims Einstein "wasn’t really doing physics" because he needed pencil and paper! When a scientist or coder steers, verifies, critiques, and synthesizes outputs through an integrated external scaffold, the coupled human+tool loop remains genuinely cognitive—provided human critical judgment stays active rather than surrendered.',
    teachingTakeaway:
      'Cognitive extension treats external tools as *prosthetic partners* when governed by active human epistemic standards.',
    distractorAnalysis: {
      1: {
        trapName: 'Notebook Copyright Absurdity',
        whyTempting: 'AI copyright is a hot topic.',
        refutation: 'Notebooks hold zero independent legal agency or copyright.',
      },
      2: {
        trapName: 'Computability Falsehood',
        whyTempting: 'Random tech negation.',
        refutation: 'Pocket calculators run straightforward digital arithmetic algorithms.',
      },
      3: {
        trapName: 'Anti-Brain Extremism',
        whyTempting: 'Misreads "extended mind" as "empty skull."',
        refutation: 'Clark emphasizes the biological brain remains the *crucial orchestrating hub* of extended cognitive loops.',
      },
    },
  },
  {
    id: 'ai-q210',
    number: 210,
    tier: 'Intermediate',
    subfield: SF.LLM_INTERP,
    topic: 'Mode Collapse & RLHF Diversity Loss',
    sourceAnchor: 'Murray Shanahan (2024) & Margaret Boden (2004)',
    stem: 'Why do creativity theorists note that heavy RLHF safety/style fine-tuning often induces *mode collapse* (narrowing a base LLM’s imaginative range toward safe, repetitive templates)?',
    options: [
      'Optimizing strongly toward a single "helpful average rater preference" concentrates probability mass onto a narrow stylistic mode—dampening the base simulator’s rich exploratory breadth across unusual voices and framing styles',
      'Because RLHF deletes all syntactic grammar layers in favor of a single output token',
      'Because base LLMs without RLHF possess zero diversity and output identical letters constantly',
      'Because mode collapse converts exploratory creativity automatically into transformational genius',
    ],
    correctIndex: 0,
    correctExplanation:
      'Compare base pretrained models vs. heavily RLHF-tuned chat assistants: base models capture the wild stylistic plurality of human writing (Shannon entropy stays high across diverse characters). Reward-maximizing toward a single canonical assistant persona collapses entropy onto predictable boilerplate ("It’s important to consider both sides...")—trading exploratory diversity for predictable alignment.',
    teachingTakeaway:
      'Aligning a multiverse simulator onto one average rater’s favorite tone inevitably trades breadth and surprise for polished uniformity.',
    distractorAnalysis: {
      1: {
        trapName: 'Grammar Collapse Exaggeration',
        whyTempting: 'Mode collapse sounds total.',
        refutation: 'RLHF models stay supremely grammatical—they collapse *stylistic/conceptual diversity*, not basic syntax.',
      },
      2: {
        trapName: 'Inverted Base Behavior',
        whyTempting: 'Swaps base and tuned models.',
        refutation: 'Pretrained base models hold *wider* stylistic entropy before RLHF sharpens distributions onto narrow preferred modes.',
      },
      3: {
        trapName: 'Boden Inversion',
        whyTempting: 'Uses Boden’s terminology.',
        refutation: 'Mode collapse *restricts* exploratory creativity to safe clichés—the exact opposite of Boden’s transformational rule-breaking.',
      },
    },
  },
  {
    id: 'ai-q211',
    number: 211,
    tier: 'Intermediate',
    subfield: SF.GOFAI_ARCH,
    topic: 'Connectionist Subsymbolic Gracefulness',
    sourceAnchor: 'Paul Smolensky (1988) & Cameron Buckner (2024)',
    stem: 'What everyday robustness advantage did Smolensky highlight for *subsymbolic soft-constraint satisfaction* over brittle GOFAI symbolic logic rules?',
    options: [
      'When confronted with noisy, contradictory, or incomplete evidence, continuous weighted constraints settle smoothly into the *best overall compromise*, whereas strict symbolic rules either crash outright or explode into contradictions ($P \land \neg P \Rightarrow \text{anything}$)',
      'Subsymbolic networks solve uncomputable Halting queries cleanly whenever an input contains typos',
      'Soft constraints guarantee 100% mathematical deductive soundness on arithmetic theorem proving',
      'Subsymbolic nets never require training examples because weights initialize directly to truth',
    ],
    correctIndex: 0,
    correctExplanation:
      'In classical deductive logic, a single false axiom or conflicting observation (*principle of explosion*) blows up formal inference, and missing one prerequisite rule halts deduction dead. By treating clues as competing weighted soft constraints settling into low-energy attractors, neural networks handle noisy handwriting, ambiguous metaphors, and partial clues gracefully—precisely why deep nets crushed brittle GOFAI in perception.',
    teachingTakeaway:
      'Hard rules snap under real-world messiness; soft weighted constraints bend gracefully—at the cost of losing deductive guarantees.',
    distractorAnalysis: {
      1: {
        trapName: 'Computability Leap',
        whyTempting: 'Praises subsymbolic power.',
        refutation: 'Robustness to noise has nothing to do with breaking Turing halting limits.',
      },
      2: {
        trapName: 'Soundness Confusion',
        whyTempting: 'Wishes soft constraints had GOFAI rigor.',
        refutation: 'Soft constraint compromises explicitly trade *guaranteed deductive soundness* for *noise-tolerant plausibility*.',
      },
      3: {
        trapName: 'Zero-Shot Initialization Myth',
        whyTempting: 'Forgets learning.',
        refutation: 'Random initial weights output noise; soft-constraint landscapes must be carved via training data.',
      },
    },
  },
  {
    id: 'ai-q212',
    number: 212,
    tier: 'Advanced',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Turing’s 1950 vs. Butlin-Long 2023 Methods',
    sourceAnchor: 'Alan Turing (1950) & Patrick Butlin, Robert Long et al. (2023)',
    stem: 'Why would Alan Turing’s 1950 behavioral Imitation Game *mislead* modern researchers trying to apply the Butlin-Long (2023) consciousness framework to GPT-class models?',
    options: [
      'Because Turing’s black-box teletype test evaluates *outward linguistic indistinguishability*, whereas LLMs easily mimic first-person conscious chatter via next-token imitation *without* instantiating the internal recurrent/workspace cognitive architectures audited by Butlin & Long',
      'Because Butlin and Long require AI systems to score 0% on the Turing Test before counting as conscious',
      'Because Turing’s 1950 paper forbade examining internal computer code for all scientific purposes',
      'Because modern transformers lack text output capabilities needed for teletype dialogue',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing deliberately built a black-box behavioral test for *thinking/conversational intelligence*, avoiding metaphysics about consciousness. In 2023, massive training on human literature lets an LLM clear superficial conversational fluency effortlessly—making *black-box chat* a terrible proxy for *inner conscious organization*. Butlin et al. therefore open the black box to inspect architectural wiring against neuroscientific theories.',
    teachingTakeaway:
      'When outward verbal fluency decouples from internal architecture (Blockhead/LLMs), consciousness science *must* inspect the white-box mechanism.',
    distractorAnalysis: {
      1: {
        trapName: 'Incompetence Requirement Absurdity',
        whyTempting: 'Reverses test independence.',
        refutation: 'Low linguistic scores don’t indicate consciousness; Butlin et al. simply treat linguistic imitation as *uninformative* compared to internal architecture.',
      },
      2: {
        trapName: 'False Historical Prohibition',
        whyTempting: 'Turing didn’t inspect internal weights in the *game*.',
        refutation: 'Turing didn’t ban white-box engineering—he built the Imitation Game to sidestep philosophical stalemate over *defining* "think."',
      },
      3: {
        trapName: 'Capability Inversion',
        whyTempting: 'Obvious factual error.',
        refutation: 'Text dialogue is literally what Large Language Models are natively engineered to generate.',
      },
    },
  },
  {
    id: 'ai-q213',
    number: 213,
    tier: 'Advanced',
    subfield: SF.SEMANTICS,
    topic: 'Bender & Koller on Training Objective vs. Grounded Intent',
    sourceAnchor: 'Emily M. Bender & Alexander Koller, "Climbing towards NLU" (ACL, 2020)',
    stem: 'Why did Bender and Koller argue in 2020 that *scaling text-only datasets to infinity* could never cross the gap from linguistic *form* to grounded *meaning*?',
    options: [
      'Because meaning is a relation pairing an expression to an *external communicative intent grounded in the non-linguistic world*—a second pole completely absent from any corpus consisting solely of uninterpreted linguistic strings, regardless of size',
      'Because infinite text corpora require more hard-drive bytes than exist on Earth, causing integer overflow errors',
      'Because human language changes slightly every century, invalidating older grammar books',
      'Because Bender & Koller assumed neural transformers contain fewer than 100 weights',
    ],
    correctIndex: 0,
    correctExplanation:
      'If $M \subseteq E \times I$ maps linguistic expressions $E$ onto external communicative intents/worlds $I$, training exclusively inside $E$ (even on infinitely many books!) only exposes conditional probabilities $P(e_t \mid e_{<t})$—never pairs $(e, i)$. You can map internal relations among words marvelously, yet grounding to the non-linguistic world remains structurally missing without an external bridge.',
    teachingTakeaway:
      'More data of type $E$ cannot by itself teach a mapping from $E$ to $I$ if $I$ never enters the training loop.',
    distractorAnalysis: {
      1: {
        trapName: 'Engineering Storage Quibble',
        whyTempting: 'Infinite text is physically impossible.',
        refutation: 'Bender & Koller make a *structural/semantic impossibility claim in principle*, granting unlimited memory/data.',
      },
      2: {
        trapName: 'Diachronic Drift Distractor',
        whyTempting: 'Languages do drift over time.',
        refutation: 'Historical language drift is irrelevant to their formal form-vs.-meaning distinction.',
      },
      3: {
        trapName: 'Capacity Strawman',
        whyTempting: 'Small models struggle anyway.',
        refutation: 'Even granting a superhuman octopus brain, pure form-only observation hits their semantic barrier.',
      },
    },
  },
  {
    id: 'ai-q214',
    number: 214,
    tier: 'Expert',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Relational vs. Intrinsic Agency in Floridi',
    sourceAnchor: 'Luciano Floridi (2023) & Luciano Floridi & J. W. Sanders (2004)',
    stem: 'Under Floridi & Sanders’s *Level of Abstraction (LoA)* method, how can an artificial system legitimately count as a *moral agent* (in the accountability sense) without possessing consciousness or free will?',
    options: [
      'At an appropriate organizational Level of Abstraction, an agent is defined strictly by three observable systemic traits—*interactivity* with environment, *autonomy* (changing internal state without direct external micromanagement), and *adaptability*—producing morally significant actions requiring governance even without inner mentality',
      'Because Floridi proved mathematically that free will is an illusion and even rocks act morally',
      'Because software developers sign a legal pledge transferring their personal phenomenal consciousness into Python code',
      'Because Floridi defines "agency" identically to passing Alan Turing’s 5-minute teletype party game',
    ],
    correctIndex: 0,
    correctExplanation:
      'Floridi & Sanders (2004) popularized "mindless morality" via their *Method of Levels of Abstraction*: don’t ask metaphysically "does it have a soul?"—ask at the socio-technical LoA whether the entity is *interactive, autonomous, and adaptable* in ways that generate good or evil states! That expands moral *agency* (accountable source of action) cleanly beyond human moral *responsibility* (blame/desert), anticipating Floridi’s 2023 *agere without intelligere*.',
    teachingTakeaway:
      'Interactive + autonomous + adaptable defines accountable *non-conscious artificial agency* without anthropomorphizing machines into persons.',
    distractorAnalysis: {
      1: {
        trapName: 'Rock Over-Generalization',
        whyTempting: 'Lowers the bar dangerously?',
        refutation: 'Rocks fail *autonomy* and *adaptability*—they do not update internal states adaptively from environmental interactions.',
      },
      2: {
        trapName: 'Legal Transference Joke',
        whyTempting: 'Satirical developer claim.',
        refutation: 'No human consciousness transfers into code; Floridi separates accountability cleanly from human mentality.',
      },
      3: {
        trapName: 'Imitation-Game Reduction',
        whyTempting: 'Every AI concept gets collapsed to the Turing Test.',
        refutation: 'An autonomous high-frequency trading bot fails conversational Turing tests utterly yet satisfies Floridi’s LoA criteria for accountable agency.',
      },
    },
  },
  {
    id: 'ai-q215',
    number: 215,
    tier: 'Basic',
    subfield: SF.EMBODIED,
    topic: 'Affordances in Situated Robotics',
    sourceAnchor: 'James J. Gibson (1979) & Hubert L. Dreyfus (2007)',
    stem: 'What does the ecological psychology term *affordance* (adopted widely in embodied AI and Dreyfus’s phenomenology) refer to?',
    options: [
      'Action-possibilities that an environment directly offers an embodied agent relative to its specific bodily capacities (e.g., a step *affords climbing* for an adult human, though not for an infant or wheeled Roomba)',
      'The cloud financial cost in dollars required to train an artificial intelligence model',
      'A formal logical axiom proving that digital robots can never climb stairs',
      'Internal dictionary lookup tables mapping Latin verbs to English nouns',
    ],
    correctIndex: 0,
    correctExplanation:
      'James J. Gibson coined *affordance* for relational organism-environment action opportunities: water affords walking to a water-strider bug, swimming to a fish, and drinking to a dog. Embodied AI and Dreyfus draw heavily on affordances because intelligent agents perceive the world primarily in terms of *what can be done with it* rather than neutral detached geometry.',
    teachingTakeaway:
      'Affordances are *relational*—they belong neither purely inside the head nor purely in neutral physics, but at the body-world interface.',
    distractorAnalysis: {
      1: {
        trapName: 'Financial Pun ("Afford")',
        whyTempting: 'Everyday meaning of "affordability."',
        refutation: 'Gibson’s technical term "affordance" means *offered action-opportunity*, never monetary price.',
      },
      2: {
        trapName: 'Impossibility Fabrication',
        whyTempting: 'Roombas really can’t climb stairs!',
        refutation: 'Legged robots like Boston Dynamics Spot prove stairs *do* afford climbing to appropriately bodied robots.',
      },
      3: {
        trapName: 'Lexical Confusion',
        whyTempting: 'GOFAI vocabulary.',
        refutation: 'Affordances replace neutral symbolic lookups with embodied action possibilities.',
      },
    },
  },
  {
    id: 'ai-q216',
    number: 216,
    tier: 'Basic',
    subfield: SF.LLM_INTERP,
    topic: 'Black-Box Benchmarks vs. Mechanistic Circuits',
    sourceAnchor: 'Neel Nanda (2023) & Nelson Elhage et al. (2022)',
    stem: 'What central question drives the field of *mechanistic interpretability* compared to standard benchmark evaluation?',
    options: [
      'Rather than only scoring *what* outputs a neural network produces on test prompts, it seeks to reverse-engineer the *internal weights, linear directions, and algorithmic circuits* by which the network transforms inputs into outputs',
      'It measures only how many milliseconds a GPU takes to print a token on screen',
      'It replaces all neural networks with human-authored C++ if-else scripts manually before deployment',
      'It surveys human users on whether they feel emotionally attached to a chatbot’s voice',
    ],
    correctIndex: 0,
    correctExplanation:
      'Standard benchmarks treat the model as a black box: feed prompt in, grade answer out. Mechanistic interpretability treats trained neural weights like compiled machine code awaiting reverse-engineering—identifying specific attention heads, SAE features, and causal circuits that execute sub-computations inside the forward pass.',
    teachingTakeaway:
      'Behavioral evaluation asks "Did it get the right answer?"; mechanistic interpretability asks "By what internal causal algorithm did it compute it?"',
    distractorAnalysis: {
      1: {
        trapName: 'Latency Profiling Confusion',
        whyTempting: 'Engineering benchmarking focuses on speed.',
        refutation: 'Latency profiling measures hardware speed, not semantic/algorithmic circuits.',
      },
      2: {
        trapName: 'Code Replacement Myth',
        whyTempting: 'Reverse-engineering sounds like rewriting.',
        refutation: 'Researchers analyze the trained neural network *in situ* rather than swapping it for handwritten C++.',
      },
      3: {
        trapName: 'UX Survey Mix-up',
        whyTempting: 'ELIZA studies measure user attachment.',
        refutation: 'Human-factors UX surveys study human psychology, not internal transformer weights.',
      },
    },
  },
  {
    id: 'ai-q217',
    number: 217,
    tier: 'Intermediate',
    subfield: SF.COMPUTABILITY,
    topic: 'Church-Turing vs. Cognitive Speed Limits',
    sourceAnchor: 'Alan M. Turing (1936/1950) & B. Jack Copeland (2002)',
    stem: 'Why is saying "deep neural networks run on parallel GPUs, therefore they break the Turing machine barrier" a conceptual error?',
    options: [
      'Parallelism speeds up matrix operations *within Turing-computable complexity bounds*, whereas a sequential single-tape Universal Turing Machine can still simulate any parallel GPU neural network step-by-step—yielding identical *computability* class',
      'Because modern GPUs actually run strictly sequentially one transistor at a time',
      'Because Turing machines cannot multiply floating-point decimals on a tape',
      'Because parallel GPUs perform analog quantum-gravity collapse rather than discrete binary arithmetic',
    ],
    correctIndex: 0,
    correctExplanation:
      'Conflating *parallel hardware speedup* with *super-Turing computability* happens constantly! Running 10,000 CUDA cores simultaneously gives huge real-time *complexity/throughput* gains (making deep learning practical), yet any finite parallel GPU pass can be simulated sequentially by an ordinary Turing machine—so parallelism never escapes Turing computability.',
    teachingTakeaway:
      'Parallelism changes *how fast* you compute, never *what functions are Turing-computable* in principle.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Fact Error',
        whyTempting: 'Contradicts GPU design.',
        refutation: 'GPUs genuinely compute thousands of threads in parallel—that simply doesn’t break Turing computability.',
      },
      2: {
        trapName: 'Arithmetic Inability Myth',
        whyTempting: 'Tape machines look clumsy.',
        refutation: 'Turing machines easily simulate IEEE floating-point arithmetic, just slowly.',
      },
      3: {
        trapName: 'Penrose Mashup',
        whyTempting: 'Exotic hardware confusion.',
        refutation: 'GPUs are strictly classical discrete CMOS silicon electronics.',
      },
    },
  },
  {
    id: 'ai-q218',
    number: 218,
    tier: 'Intermediate',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Philosophical Zombies & AI Consciousness',
    sourceAnchor: 'David J. Chalmers (1996 / 2023)',
    stem: 'Wait—how does David Chalmers’s famous *Philosophical Zombie* argument about physicalism interact with his claim that *silicon AI could be conscious*?',
    options: [
      'Chalmers argues zombies are *logically conceivable* (meaning physicalism isn’t *a priori* forced, motivating property dualism), yet holds that *in the actual universe*, fundamental psychophysical laws tie conscious qualia invariantly to *functional/causal organization*—meaning a functionally organized silicon AI would *not* be a zombie in our world',
      'Chalmers argues zombies actually walk among us inside current data centers, proving AI consciousness is metaphysically impossible',
      'Chalmers defines "zombie" strictly as any human being using a smartphone tool',
      'Chalmers changed his mind in 1996 and rejected both qualia and silicon consciousness completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Many learners spot "Chalmers = Zombie conceivability" and assume he thinks AI must be unconscious zombies! Exactly backwards: Chalmers uses zombies to refute *reductive physicalism* conceptually, then builds *naturalistic dualism* anchored on *psychophysical laws of Organizational Invariance* (via Dancing/Fading Qualia). In our actual universe with those laws, the right functional silicon organization *will* have qualia—it won’t be a zombie.',
    teachingTakeaway:
      'Conceivability of *metaphysical* zombies refutes reductive physicalism, while *naturalistic psychophysical laws* keep well-organized silicon AI conscious in the actual world.',
    distractorAnalysis: {
      1: {
        trapName: 'Conceivability-Equals-Actuality Confound',
        whyTempting: 'Easy leap from "zombies conceivable" to "AI = zombie."',
        refutation: 'Chalmers explicitly distinguishes *logical conceivability* from *empirical/nomological possibility in our universe*.',
      },
      2: {
        trapName: 'Colloquial Smartphone Joke',
        whyTempting: 'Pop-culture "phone zombie."',
        refutation: 'Philosophical zombies are molecule-for-molecule behavioral twins lacking inner qualia.',
      },
      3: {
        trapName: 'Eliminativist Fabrication',
        whyTempting: 'Completely reverses Chalmers’s career.',
        refutation: 'Chalmers remains a central realist about qualia and famously argued AI consciousness is an open empirical question in 2023.',
      },
    },
  },
  {
    id: 'ai-q219',
    number: 219,
    tier: 'Advanced',
    subfield: SF.GOFAI_ARCH,
    topic: 'McCulloch-Pitts Legacy Split',
    sourceAnchor: 'Warren S. McCulloch & Walter Pitts (1943) & Gualtiero Piccinini (2004)',
    stem: 'Why do historians of AI view McCulloch and Pitts’s 1943 paper as the paradoxical common ancestor of *two opposing camps*—GOFAI logicism and connectionist neural networks?',
    options: [
      'Because while they modeled *interconnected neural networks* (inspiring Rosenblatt’s perceptron and connectionism), they idealized neurons strictly as *binary propositional logic gates*—inspiring John von Neumann’s digital stored-program logic architecture and symbolic AI',
      'Because Warren McCulloch secretly worked for GOFAI while Walter Pitts secretly founded deep transformers',
      'Because half the paper was written in Python and the other half in Latin syllogisms',
      'Because their 1943 paper proved both symbolic AI and neural networks were mathematically equivalent to zero',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gualtiero Piccinini’s historical scholarship illuminates this brilliant irony: McCulloch & Pitts gave us the phrase "neural net" and parallel interconnected thresholds (adopted by cybernetics and Hebb/Rosenblatt), *yet* they treated neural firing as Boolean truth-values computing Carnapian logic, directly guiding John von Neumann’s EDVAC digital computer report! Thus both discrete logic architecture and neural connectionism descend from 1943.',
    teachingTakeaway:
      'Read 1943 closely: McCulloch-Pitts literally fused "brain networks" with "Boolean logic," giving birth to both rival AI tribes.',
    distractorAnalysis: {
      1: {
        trapName: 'Biographical Fabrication',
        whyTempting: 'Two authors sound like two factions.',
        refutation: 'McCulloch and Pitts co-authored their unified 1943 calculus together—Pitts died long before modern transformers.',
      },
      2: {
        trapName: 'Language Joke',
        whyTempting: 'Absurd historical mismatch.',
        refutation: 'Written in standard 1943 mathematical/Carnapian logic notation.',
      },
      3: {
        trapName: 'Nihilistic Misreading',
        whyTempting: 'Random reversal.',
        refutation: 'Their paper proved neural nets had *universal* logical expressiveness—launching rather than refuting both fields.',
      },
    },
  },
  {
    id: 'ai-q220',
    number: 220,
    tier: 'Advanced',
    subfield: SF.LLM_INTERP,
    topic: 'Training-Data Memorization vs. Generalization',
    sourceAnchor: 'Neel Nanda et al. (2023) & Raphaël Millière & Cameron Buckner (2024)',
    stem: 'In mechanistic analyses of neural scaling, what crucial thermodynamic/optimization trade-off favors generalizable internal world-models over brute memorization once datasets outgrow raw parameter storage?',
    options: [
      'Because compressing vast structured correlations under finite parameter capacity and weight decay ($L_2$ norm pressure) makes storing every pair individually prohibitively expensive—making compact, reusable algorithmic circuits the lower-norm, lower-loss compression optimum',
      'Because gradient descent physically heats up silicon chips proportionally to memorized facts until circuits melt',
      'Because finite neural networks automatically delete training corpora after epoch 1 and forget everything',
      'Because memorization requires zero floating-point weights whereas generalization uses infinite parameters',
    ],
    correctIndex: 0,
    correctExplanation:
      'Remember Nanda et al.’s grokking discovery: a memorizing lookup table works quickly on small data, yet carries high parameter norm ($L_2$ weight cost) and cannot predict held-out data. As data complexity scales beyond naive lookup capacity—especially under weight decay—extracting shared compositional structure (Fourier circles, spatial maps, induction heads) minimizes total description length and norm.',
    teachingTakeaway:
      'Compression under finite capacity turns "lazily memorize everything" into an impossible strategy—pushing SGD toward reusable structure.',
    distractorAnalysis: {
      1: {
        trapName: 'Thermal Meltdown Myth',
        whyTempting: 'Calls it "thermodynamic" loosely.',
        refutation: 'Information-theoretic compression and $L_2$ weight decay are optimization principles, not melting chips.',
      },
      2: {
        trapName: 'Total Amnesia Falsity',
        whyTempting: 'Catastrophic forgetting exists across tasks.',
        refutation: 'LLMs famously retain vast memorized trivia *alongside* generalized circuits—they don’t wipe everything after epoch 1.',
      },
      3: {
        trapName: 'Inverted Parameter Count',
        whyTempting: 'Flips storage vs. generalization.',
        refutation: 'Brute memorization demands *far more* parameter capacity per fact than compact general rules.',
      },
    },
  },
  {
    id: 'ai-q221',
    number: 221,
    tier: 'Expert',
    subfield: SF.SEMANTICS,
    topic: 'Inferentialism vs. Referentialism in LLMs',
    sourceAnchor: 'Robert Brandom (1994), Raphaël Millière & Cameron Buckner (2024), & Dimitri Coelho Mollo & Millière (2023)',
    stem: 'Why have philosophers intrigued by Robert Brandom’s *inferentialism* debated whether Large Language Models fare better under inferential semantics than under pure causal-referential semantics—and what critical Brandomian ingredient do current LLMs still lack?',
    options: [
      'While LLMs excel at tracking rich word-to-word *inferential transitions* in text, Brandomian inferentialism grounds semantic norms in *social deontic scorekeeping*—recognizing genuine epistemic commitments, entitlements, and accountability to give and ask for reasons—which statistical next-token predictors lack',
      'Brandom proved that next-token cosine similarity is completely sufficient for genuine rational personhood',
      'Inferentialism insists words get meaning solely from retinal color pixels without any linguistic inferences',
      'Current LLMs already suffer painful moral shame whenever caught in a logical contradiction',
    ],
    correctIndex: 0,
    correctExplanation:
      'At first glance, Brandom’s inferentialism ("meaning lives in normative inferential roles linking concepts") looks unusually friendly to distributional LLMs! Yet read Brandom carefully: inference isn’t mere statistical association—it’s *normative scorekeeping* among accountable rational agents bound by incompatibilities ("if you assert X, you are *committed* to Y and *precluded* from Z"). Without persistent commitment-tracking and answerability, an LLM smoothly utters contradictory personas across consecutive turns.',
    teachingTakeaway:
      'Statistical word transitions mimic *surface inferential patterns* without instantiating *normative commitment and epistemic accountability*.',
    distractorAnalysis: {
      1: {
        trapName: 'Cosine-Equals-Personhood Leap',
        whyTempting: 'Overstates inferentialism.',
        refutation: 'Brandom’s rational personhood requires norm-governed *discursive accountability*, never raw vector cosine similarity.',
      },
      2: {
        trapName: 'Empiricist Inversion',
        whyTempting: 'Confuses inferentialism with Locke/Hume empiricism.',
        refutation: 'Inferentialism specifically elevates *conceptual inference* above isolated sensory impressions.',
      },
      3: {
        trapName: 'Emotional Projection',
        whyTempting: 'Models apologize politely ("I apologize for the confusion!").',
        refutation: 'Polite apologies are trained conversational reflexes, not felt moral shame over broken epistemic commitments.',
      },
    },
  },
  {
    id: 'ai-q222',
    number: 222,
    tier: 'Basic',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Panpsychism vs. Computational Functionalism',
    sourceAnchor: 'Hilary Putnam (1988) & David J. Chalmers (1996/2023)',
    stem: 'Why should students *not* confuse David Chalmers’s computational defense of potential AI consciousness with saying "even an ordinary pocket rock already implements a conscious mind"?',
    options: [
      'Chalmers’s Combinatorial State Automaton (CSA) theory explicitly blocks rocks from implementing complex computations, and his Organizational Invariance requires intricate causal-informational structure (such as global workspaces or sensory feedback) absent from inert stone',
      'Because Chalmers argues silicon chips can never be conscious while biological rocks can',
      'Because pocket rocks violate the Mathematical Church-Turing Thesis',
      'Because Putnam proved in 1988 that rocks implement WordStar better than modern laptops',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam’s famous 1988 appendix used "rocks implement every FSA" as a *reductio* against naive computationalism—he didn’t believe rocks have minds! Chalmers’s CSA criteria rule out rocks completely, and even when Chalmers speculates sympathetically about *panpsychism* at the fundamental micro-level, he distinguishes raw micro-proto-experience from macro-level cognitive consciousness requiring organized functional architecture.',
    teachingTakeaway:
      'Neither Putnam nor Chalmers thinks a rock runs WordStar or enjoys structured thoughts—CSA causal topology cleanly separates rocks from computers.',
    distractorAnalysis: {
      1: {
        trapName: 'Total Inversion',
        whyTempting: 'Absurd reversal.',
        refutation: 'Chalmers actively defends potential *silicon* AI consciousness while excluding inert rocks from cognitive computation.',
      },
      2: {
        trapName: 'Computability Category Error',
        whyTempting: 'Technical jargon mashup.',
        refutation: 'Turing theses classify computable mathematical functions, not mineral objects.',
      },
      3: {
        trapName: 'Literal Reductio Misreading',
        whyTempting: 'Misses Putnam’s irony.',
        refutation: 'Putnam intended his rock proof as a devastating *problem* for naive mapping accounts, not praise of rock software.',
      },
    },
  },
  {
    id: 'ai-q223',
    number: 223,
    tier: 'Basic',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Moral Patienthood vs. Moral Agency in AI',
    sourceAnchor: 'James H. Moor (2006) & David Chalmers (2023)',
    stem: 'What crucial distinction separates *AI Moral Agency* from *AI Moral Patienthood*?',
    options: [
      '*Moral agency* concerns whether an AI can act ethically or be held accountable for duties toward others, whereas *moral patienthood* concerns whether the AI itself has sentience/welfare that humans are obligated *not to harm*',
      'Moral agency applies only to medical hospital robots ("patients"), whereas moral patienthood applies only to software brokers ("agents")',
      'Both terms mean identically that an AI should obey Asimov’s Three Laws of Robotics',
      'Moral patienthood arrives automatically the moment an AI solves a calculus exam',
    ],
    correctIndex: 0,
    correctExplanation:
      'An autonomous drone or hospital scheduler acts *upon* humans (raising *moral agency/accountability* questions even while unconscious). Conversely, if a future AI system satisfies Butlin-Long indicators for felt suffering or valenced consciousness, it becomes a *moral patient*—an entity owed ethical consideration so we don’t recklessly create digital suffering!',
    teachingTakeaway:
      'Today’s non-conscious AI already acts as an accountable *agent*; future sentient AI would raise urgent *moral patienthood* duties.',
    distractorAnalysis: {
      1: {
        trapName: 'Medical/Real-Estate Literalism',
        whyTempting: 'Everyday puns on "patient" and "agent."',
        refutation: 'In ethics, *patienthood* means being a recipient worthy of moral care (like infants or animals), not visiting a clinic.',
      },
      2: {
        trapName: 'Sci-Fi Collapse',
        whyTempting: 'Asimov dominates pop AI ethics.',
        refutation: 'Asimov’s Laws focus entirely on constraining robot actions toward humans (agency/safety), ignoring robot welfare (patienthood).',
      },
      3: {
        trapName: 'Intelligence-Equals-Sentience Fallacy',
        whyTempting: 'Assumes high IQ implies feelings.',
        refutation: 'Solving calculus proves computational capability, zero evidence of capacity to suffer or feel pleasure.',
      },
    },
  },
  {
    id: 'ai-q224',
    number: 224,
    tier: 'Intermediate',
    subfield: SF.EMBODIED,
    topic: 'Morphological & Environmental Offloading',
    sourceAnchor: 'Rodney A. Brooks (1991) & Andy Clark (1997)',
    stem: 'What shared lesson unites Rodney Brooks’s slogan *"the world is its own best model"* with Andy Clark’s principle of *007 ("know only as much as you need to get the job done")*?',
    options: [
      'Biological and embodied agents avoid building exhaustive internal encyclopedias of everything in a room, instead sampling external surfaces just-in-time as needed during action',
      'Both theorists advise disabling all optical cameras so robots navigate purely via memorized text essays',
      'Both argue human brains store zero long-term memories whatsoever',
      'Both slogans originate from John McCarthy’s 1956 symbolic predicate logic manifesto',
    ],
    correctIndex: 0,
    correctExplanation:
      'Eye-tracking experiments (e.g., Dana Ballard’s block-copying studies cited by Clark) show humans don’t memorize an entire pattern grid in working memory—we glance back lazily just before placing each block! Brooks’s and Clark’s "007 Principle" captures cognitive thrift: let the persistent physical world hold its own geometric state until your sensors query it.',
    teachingTakeaway:
      'Just-in-time sensory sampling outperforms heavy internal world reconstruction whenever the physical world stays right in front of you.',
    distractorAnalysis: {
      1: {
        trapName: 'Sensor Denial Error',
        whyTempting: 'Random reversal.',
        refutation: 'Sampling the world as its own model *relies* intimately on active real-time sensors, never blind text essays.',
      },
      2: {
        trapName: 'Amnesia Exaggeration',
        whyTempting: 'Anti-representationalist caricature.',
        refutation: 'Clark explicitly integrates selective internal memory alongside just-in-time environmental offloading.',
      },
      3: {
        trapName: 'GOFAI Misattribution',
        whyTempting: 'Cites a famous AI founder.',
        refutation: 'McCarthy championed explicit symbolic world-models and situation calculus—the direct foil for Brooks and Clark.',
      },
    },
  },
  {
    id: 'ai-q225',
    number: 225,
    tier: 'Intermediate',
    subfield: SF.LLM_INTERP,
    topic: 'Tokenization & Subword Artifacts',
    sourceAnchor: 'Raphaël Millière & Cameron Buckner (2024)',
    stem: 'Why do seemingly embarrassing LLM failures—like miscounting the number of `"r"`s in `"strawberry"`—illuminate architectural constraints rather than simple "lack of human-like intelligence" alone?',
    options: [
      'Because standard transformers do not read individual character letters natively; they operate over compressed *Byte-Pair Encoding (BPE) subword tokens*, hiding internal character spelling unless unpacked through explicit tools or reasoning steps',
      'Because BPE tokenizers intentionally delete vowels from English corpora during pretraining',
      'Because counting letters in a nine-letter string violates Alan Turing’s Halting Theorem',
      'Because transformers can only ever read three-letter words without crashing',
    ],
    correctIndex: 0,
    correctExplanation:
      'To you, `"strawberry"` visibly displays letters `s-t-r-a-w-b-e-r-r-y`. To a BPE-tokenized LLM, `"straw"` and `"berry"` enter as opaque integer token IDs (say `[3091, 14822]`)! Without character-level tokenization or explicitly spelling tokens out in Chain-of-Thought, asking about character counts is like asking you to count strokes inside an unfamiliar Chinese radical you only recognize as one gestalt badge.',
    teachingTakeaway:
      'Always check an AI’s *input representation* (e.g., BPE token granularity) before interpreting quirky errors in simple human-level terms.',
    distractorAnalysis: {
      1: {
        trapName: 'Vowel-Deletion Myth',
        whyTempting: 'Guesses how compression works.',
        refutation: 'BPE merges frequent adjacent character sequences cleanly while preserving exact lossless character reconstruction.',
      },
      2: {
        trapName: 'Halting Non-Sequitur',
        whyTempting: 'Overuses computability.',
        refutation: 'Counting letters in a finite string is trivially computable in $O(n)$ steps once characters are tokenized individually.',
      },
      3: {
        trapName: 'Length Fabrication',
        whyTempting: 'Silly bound.',
        refutation: 'Transformers process context windows spanning hundreds of thousands of multi-letter tokens.',
      },
    },
  },
  {
    id: 'ai-q226',
    number: 226,
    tier: 'Advanced',
    subfield: SF.COMPUTABILITY,
    topic: 'Church-Turing vs. Non-Deterministic Automata',
    sourceAnchor: 'Alan M. Turing (1936) & Michael Rabin & Dana Scott (1959)',
    stem: 'In computability theory, why does adding *non-determinism* (allowing a Turing machine to guess lucky branches simultaneously) leave the boundary of *computable vs. uncomputable* functions completely unchanged?',
    options: [
      'Because a standard deterministic Turing machine can simulate every branching path of a non-deterministic machine sequentially via breadth-first search—trading exponential slowdown in *time complexity* while computing the *exact same computable functions*',
      'Because non-deterministic Turing machines solve the Halting Problem trivially in one step',
      'Because deterministic Turing machines cannot simulate coin flips or pseudo-random searches',
      'Because non-determinism only exists in biological carbon brains and never in formal automata',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just like parallelism or quantum speedup, non-determinism is a huge deal for *computational complexity* (P vs. NP!), yet changes *zero* regarding *Turing computability*! By interleaving step 1 across all branches, then step 2 (breadth-first search so infinite loops on bad branches never trap the simulator), a deterministic Turing machine finds any halting accepting path.',
    teachingTakeaway:
      'Neither parallelism, randomness, quantum mechanics, nor non-determinism escapes the mathematical Church-Turing computability boundary.',
    distractorAnalysis: {
      1: {
        trapName: 'Computability Leap Error',
        whyTempting: 'Non-determinism feels all-powerful.',
        refutation: 'If a deterministic TM simulates a non-deterministic TM, non-determinism cannot decide the uncomputable Halting Problem.',
      },
      2: {
        trapName: 'Simulation Blindness',
        whyTempting: 'Deterministic rules look rigid.',
        refutation: 'Deterministic breadth-first simulation covers arbitrary non-deterministic choice trees systematically.',
      },
      3: {
        trapName: 'Bio-Exclusivity Myth',
        whyTempting: 'Links non-determinism to free will.',
        refutation: 'Non-deterministic Turing machines (NTMs) are foundational mathematical objects in theoretical computer science.',
      },
    },
  },
  {
    id: 'ai-q227',
    number: 227,
    tier: 'Advanced',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Causal Isomorphism vs. Time-Multiplexed Hardware',
    sourceAnchor: 'David Chalmers (2011), Gualtiero Piccinini (2015), & Patrick Butlin et al. (2023)',
    stem: 'Why do theorists debate whether a *sequential Von Neumann GPU* executing a recurrent brain simulation one layer/neuron at a time differs importantly from an *actively co-present analog neural network*?',
    options: [
      'While both implement the same abstract mathematical state transitions, skeptics (especially IIT proponents) worry that serialized time-multiplexing breaks instantaneous *simultaneous physical causal integration* across units, whereas computational functionalists argue software-level counterfactual causal dependencies preserve mind across serialization',
      'Because sequential Von Neumann computers violate the Mathematical Church-Turing Thesis',
      'Because modern GPUs never use registers or sequential instruction clocks',
      'Because analog networks operate outside physical laws of electromagnetism',
    ],
    correctIndex: 0,
    correctExplanation:
      'This is a frontier clash in AI consciousness philosophy: if you run a recurrent brain simulation on a serialized clock (updating neuron 1, writing RAM, updating neuron 2...), at any single physical microsecond only one ALU circuit is physically interacting! Under *functionalism/CSA*, the relevant causal organization sits at the *virtual/implemented* level across simulated time steps; under *IIT* and some *mechanistic* theories, physical simultaneous causal structure matters.',
    teachingTakeaway:
      'Hardware *time-multiplexing* (simulating parallel recurrent minds on serialized chips) tests whether consciousness tracks *virtual simulated topology* or *instantaneous physical integration*.',
    distractorAnalysis: {
      1: {
        trapName: 'Turing Misapplication',
        whyTempting: 'Serial vs. parallel confusion.',
        refutation: 'Von Neumann architecture is literally a practical realization of a Universal Turing Machine.',
      },
      2: {
        trapName: 'Hardware Fact Error',
        whyTempting: 'GPUs are parallel!',
        refutation: 'Even massively parallel GPUs still time-multiplex millions of simulated model parameters across far fewer physical CUDA/Tensor cores using sequential clock cycles.',
      },
      3: {
        trapName: 'Physics Denial',
        whyTempting: 'Random anti-physicalism.',
        refutation: 'Analog neural dynamics strictly obey Maxwellian electromagnetism and biophysics.',
      },
    },
  },
  {
    id: 'ai-q228',
    number: 228,
    tier: 'Expert',
    subfield: SF.GOFAI_ARCH,
    topic: 'Neuro-Symbolic Extrapolation & Systematicity',
    sourceAnchor: 'Gary F. Marcus (2001/2019) & Brenden Lake & Marco Baroni (2023)',
    stem: 'How did Lake and Baroni’s *Meta-Learning for Compositionality (MLC)* (2023) advance the 35-year Fodor-Marcus systematicity debate beyond static supervised training?',
    options: [
      'By training a standard transformer across a sequence of dynamically shifting compositional grammar episodes ("meta-learning"), showing neural sequence models *can* match human-like systematic out-of-distribution generalization when trained to induce reusable rules across tasks—without hard-coding discrete symbolic AST parsers',
      'By proving mathematically that transformers can never generalize compositionally under any training regime',
      'By replacing all transformer weights with a 1976 PROLOG rule engine written by Newell and Simon',
      'By showing that humans actually fail simple systematic compositional generalizations worse than random guessing',
    ],
    correctIndex: 0,
    correctExplanation:
      'In 2018, Lake & Baroni’s SCAN benchmark dealt standard RNNs/transformers a heavy blow on zero-shot systematicity ("jump twice"), seeming to validate Fodor & Marcus. In *Nature* (2023), they showed *Meta-Learning for Compositionality (MLC)* enables standard transformers to infer abstract compositional patterns flexibly across novel episodes—matching *both* human successes and nuanced human error patterns, shifting the debate from architectural impossibility to *training inductive regime*.',
    teachingTakeaway:
      'What a neural architecture *fails* under static i.i.d. training it may *master* under compositional meta-learning—proving architecture alone doesn’t decide systematicity.',
    distractorAnalysis: {
      1: {
        trapName: 'Outdated 2018 Verdict',
        whyTempting: 'SCAN 2018 really did expose failures!',
        refutation: 'MLC (2023) specifically overcame the earlier SCAN bottleneck using meta-learning on standard transformers.',
      },
      2: {
        trapName: 'PROLOG Swap',
        whyTempting: 'Neuro-symbolic hybrids exist.',
        refutation: 'MLC demonstrated systematic generalization inside *pure neural transformer weights*, without external PROLOG engines.',
      },
      3: {
        trapName: 'Human Incompetence Error',
        whyTempting: 'Studies do note human edge-case slips.',
        refutation: 'Humans excelled easily at systematic compositionality on MLC; matching human high accuracy was the benchmark triumph.',
      },
    },
  },
  {
    id: 'ai-q229',
    number: 229,
    tier: 'Basic',
    subfield: SF.SEMANTICS,
    topic: 'Symbol Grounding Merry-Go-Round',
    sourceAnchor: 'Stevan Harnad, "The Symbol Grounding Problem" (1990)',
    stem: 'Why does Stevan Harnad compare trying to learn Chinese solely from a *monolingual Chinese-to-Chinese dictionary* to ungrounded GOFAI AI?',
    options: [
      'Because every unknown symbol merely points to other unknown symbols in an endless internal loop unless at least some elementary symbols are anchored externally to non-symbolic perceptual reality',
      'Because Chinese dictionaries lack grammatical verbs compared to European languages',
      'Because looking up words sequentially on paper violates the Mathematical Church-Turing Thesis',
      'Because printed dictionaries physically weigh too much to fit inside early computer memory',
    ],
    correctIndex: 0,
    correctExplanation:
      'If you already speak English, a Chinese-English dictionary bridges to grounded meanings you know. If you know *zero* Chinese and possess only a Chinese-Chinese dictionary, looking up `猫` yields `哺乳动物...`, which points to `生物...`, trapping you forever in an ungrounded *merry-go-round* of pure syntax—identical to an AI symbol table unhooked from world perception.',
    teachingTakeaway:
      'Syntax pointing to more syntax never terminates in meaning unless something hooks outward onto the world.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Chauvinism',
        whyTempting: 'Distractor stereotype.',
        refutation: 'Harnad’s analogy works identically for any unfamiliar language (Chinese, Martian, or symbolic code) lacking external anchors.',
      },
      2: {
        trapName: 'Computability Mashup',
        whyTempting: 'Inserts Turing jargon.',
        refutation: 'Dictionary lookup is completely Turing-computable; the deficit is *semantic grounding*, not computability.',
      },
      3: {
        trapName: 'Memory Size Confound',
        whyTempting: 'Talks about hardware limits.',
        refutation: 'Even an infinite-capacity dictionary closed inside uninterpreted symbols stays ungrounded.',
      },
    },
  },
  {
    id: 'ai-q230',
    number: 230,
    tier: 'Intermediate',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Humphreys on Three Forms of Opacity',
    sourceAnchor: 'Paul Humphreys (2004 / 2009) & Jenna Burrell (2016)',
    stem: 'How does *essential epistemic opacity* (Humphreys) differ from *corporate secrecy* or *lack of technical programming literacy* in explaining why deep learning systems resist human understanding?',
    options: [
      'Corporate secrecy vanishes if code/weights go open-source, and coding illiteracy vanishes with education—whereas *essential opacity* persists even for world-leading computer scientists inspecting open-weights networks because billions of non-linear parameter interactions outstrip human cognitive surveyability',
      'Essential opacity applies solely to open-source Linux licenses, whereas corporate secrecy affects closed neural weights',
      'Technical programming illiteracy makes neural networks literally execute random uncomputable functions',
      'Humphreys proved that open-sourcing code eliminates all epistemic opacity automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Jenna Burrell (2016) and Paul Humphreys separate three opacity roots: (1) *intentional corporate/state secrecy* (solved by transparency/audits), (2) *technical illiteracy* (solved by CS education), and (3) *essential/intrinsic algorithmic scale opacity*—where even PhD interpretability experts staring at raw open weights cannot mentally trace a single forward-pass proof path across 70 billion parameters.',
    teachingTakeaway:
      'Open-source releases cure *corporate secrecy*, leaving *essential scale opacity* untouched—which is why mechanistic interpretability and external reliability validation are indispensable.',
    distractorAnalysis: {
      1: {
        trapName: 'License Mashup',
        whyTempting: 'Mixes terms smoothly.',
        refutation: 'Essential opacity is an epistemic limit of human cognition facing complex multi-billion-step computation, not software licensing.',
      },
      2: {
        trapName: 'User-Skill Myth',
        whyTempting: 'Confuses observer confusion with machine randomness.',
        refutation: 'Weights remain deterministic floating-point operations regardless of user literacy.',
      },
      3: {
        trapName: 'Open-Weights Cure Illusion',
        whyTempting: 'Politicians often treat open-weights as complete transparency.',
        refutation: 'Humphreys specifically argued essential opacity remains even when 100% of code and weights sit openly on disk.',
      },
    },
  },
  {
    id: 'ai-q231',
    number: 231,
    tier: 'Intermediate',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Substrate Independence vs. Biological Constraints',
    sourceAnchor: 'David J. Chalmers (1995/2023) & Anil Seth (2021)',
    stem: 'Why do biological neuroscientists like Anil Seth urge caution regarding pure *computational substrate independence* ("consciousness isn’t necessarily just software") even without endorsing Cartesian dualism?',
    options: [
      'Because living metabolism, continuous homeostatic self-regulation (*autopoiesis*), and wet neuromodulatory dynamics might play *constitutive* (not merely incidental hardware) roles in generating felt organismic consciousness rather than abstract symbol-processing alone',
      'Because Anil Seth believes software engineers can never write Python code faster than biological action potentials',
      'Because living brains ignore information processing completely and operate purely via non-physical telepathy',
      'Because Seth endorses Ned Block’s China Brain as proof that cities feel human emotions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Beyond Searle, modern computational/predictive neuroscientists like Anil Seth (*Being You*, 2021) highlight *biological naturalism’s subtler twin*: even if consciousness relates to predictive active inference, living organisms regulate precarious biological *survival* (interoception, hormones, metabolic stakes). Whether disembodied silicon models simulating "care" without real metabolic self-maintenance instantiate felt valence remains a live scientific open question.',
    teachingTakeaway:
      'Questioning substrate independence need not invoke magic souls—it can hinge on whether *embodied living homeostasis* is constitutive of felt valence.',
    distractorAnalysis: {
      1: {
        trapName: 'Speed Irrelevance',
        whyTempting: 'Silicon actually runs millions of times *faster* than action potentials.',
        refutation: 'Seth focuses on *living self-maintaining regulation*, never clock speed.',
      },
      2: {
        trapName: 'Telepathy Fabrication',
        whyTempting: 'Random anti-physicalism.',
        refutation: 'Seth is a thoroughly naturalistic computational neuroscientist championing predictive processing.',
      },
      3: {
        trapName: 'China-Brain Inversion',
        whyTempting: 'Blockhead/China Brain mix-up.',
        refutation: 'Block used the China Brain to *question* macro-functionalism—and Seth’s biological caution pushes *against* nation-scale qualia too.',
      },
    },
  },
  {
    id: 'ai-q232',
    number: 232,
    tier: 'Advanced',
    subfield: SF.LLM_INTERP,
    topic: 'Evaluating LLM Reasoning Beyond Contamination',
    sourceAnchor: 'Raphaël Millière & Cameron Buckner (2024) & Ellie Pavlick (2023)',
    stem: 'Why does *training-set contamination* make philosophical evaluation of LLM reasoning notoriously tricky—and how do researchers design tests to bypass memorized benchmarks?',
    options: [
      'If web-scraped pretraining corpora contain textbook puzzles and benchmark answers verbatim, stellar scores may reflect *retrieval memorization* rather than genuine abstract inference—leading researchers to build *counterfactual/mutated tests* (like reversed arithmetic bases, novel cipher rules, or live dynamically generated puzzles)',
      'Because training-set contamination physically corrupts GPU VRAM hardware after 100 epochs',
      'Because researchers delete all English grammar from test sets so LLMs must answer using binary machine code',
      'Because contaminated models automatically fail every question they memorized verbatim during pretraining',
    ],
    correctIndex: 0,
    correctExplanation:
      'Give an LLM the classic surgeon-boy riddle ("A father and son crash... the surgeon says ’I cannot operate, he’s my son!’") and it aces it—until you tweak one detail ("A father and son crash... the surgeon says ’I cannot operate, he’s my father’s son!’") and watched early models absurdly parrot the memorized feminist riddle template! Counterfactual perturbations and fresh synthetic tasks isolate genuine abstract reasoning from memorized corpus echoes.',
    teachingTakeaway:
      'High accuracy on famous published puzzles often reflects memorized familiarity; *minimal counterfactual mutations* reveal genuine reasoning depth.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Corruption Pun',
        whyTempting: 'Takes "contamination" physically.',
        refutation: 'Data contamination means *overlap between training corpora and evaluation test sets*, not hardware damage.',
      },
      2: {
        trapName: 'Binary-Only Fabrication',
        whyTempting: 'Silly testing constraint.',
        refutation: 'Counterfactual tests keep natural language while altering underlying puzzle structure or entities.',
      },
      3: {
        trapName: 'Inverted Failure Direction',
        whyTempting: 'Reverses contamination effects.',
        refutation: 'Contamination artificially *inflates* benchmark scores via memorization rather than causing failure.',
      },
    },
  },
  {
    id: 'ai-q233',
    number: 233,
    tier: 'Advanced',
    subfield: SF.EMBODIED,
    topic: 'Enactive Sense-Making vs. Neural World Representation',
    sourceAnchor: 'Evan Thompson, Mind in Life (2007) & Rodney Brooks (1991)',
    stem: 'How does *enactivism’s* account of biological *sense-making* push further than merely putting a deep vision-language transformer onto a wheeled robot body?',
    options: [
      'For enactivism, genuine cognition is rooted in *autopoietic self-maintenance*: an organism’s fragile biological survival makes environmental features *intrinsically valenced* (food vs. poison, safety vs. threat), whereas an externally powered GPU robot has no intrinsic self-producing stake in its own continuation',
      'Because enactivism forbids robots from using electric batteries instead of organic solar leaves',
      'Because enactivists agree with Jerry Fodor that all cognition consists solely of disembodied symbolic Mentalese',
      'Because wheeled robots violate James Gibson’s laws of ecological affordances',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bolting ChatGPT onto a quadruped robot adds sensory inputs and motor outputs—yet if the robot goes uncharged, it doesn’t *care* or biologically strive to regenerate its own structure! Enactivism (Maturana, Varela, Thompson) ties genuine intentionality and *sense-making* to *autopoiesis* and existential precariousness: things mean something *to* an agent because its continued autonomous existence is at stake.',
    teachingTakeaway:
      'Embodied hardware without biological/autopoietic stakes gives *sensorimotor control*, leaving open whether artificial agents possess *intrinsic sense-making*.',
    distractorAnalysis: {
      1: {
        trapName: 'Battery Chauvinism Caricature',
        whyTempting: 'Energy/metabolism really is central to autopoiesis.',
        refutation: 'The philosophical point isn’t banning lithium batteries—it’s whether a system’s physical organization *actively self-maintains* its precarious identity with intrinsic stakes.',
      },
      2: {
        trapName: 'Fodorian Inversion',
        whyTempting: 'Mixes classic rivals.',
        refutation: 'Enactivists fiercely oppose Fodor’s disembodied symbolic Mentalese.',
      },
      3: {
        trapName: 'Wheel Fabrication',
        whyTempting: 'Legs vs. wheels bias.',
        refutation: 'Wheels simply create different *affordances* (smooth floors vs. stairs); they don’t violate Gibsonian laws.',
      },
    },
  },
  {
    id: 'ai-q234',
    number: 234,
    tier: 'Expert',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Chalmers’s "LLM+" Roadmap',
    sourceAnchor: 'David J. Chalmers, "Could a Large Language Model Be Conscious?" (Boston Review, 2023)',
    stem: 'While skeptical that current pure text Transformers are conscious, which specific upgrades ("LLM+") did David Chalmers identify as plausibly closing the gap toward candidate machine sentience?',
    options: [
      'Integrating *multimodal perceptual grounding, genuine recurrent internal workspaces, persistent unified self/agency loops, and continuous world-modeling*—gradually turning passive next-token predictors into unified, recurrent, world-engaged agents',
      'Simply doubling parameter counts from 70B to 140B inside the exact same single-pass text architecture',
      'Removing attention mechanisms altogether and returning to 1980s expert-system rule trees',
      'Replacing all training corpora strictly with transcripts of philosophical zombie debates',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chalmers (2023) systematically ticks through pros and cons for current LLMs: they lack *sensory grounding*, *recurrent global workspace integration*, *unified ongoing self-monitoring*, and *goal-directed world-agency*. Crucially, none of these deficits are impossible in silicon—building "LLM+" multimodal agents with recurrent memory workspaces directly addresses those exact indicators!',
    teachingTakeaway:
      'Today’s skepticism about pure text LLMs is *architecturally specific*—making the transition to multimodal recurrent agentic "LLM+" systems the true scientific threshold.',
    distractorAnalysis: {
      1: {
        trapName: 'Pure Parameter-Scaling Myth',
        whyTempting: 'Scaling laws dominated 2020–23.',
        refutation: 'Chalmers specifically notes pure parameter scale inside stateless feedforward passes does *not* supply missing recurrence, agency, or workspace integration.',
      },
      2: {
        trapName: 'GOFAI Regression',
        whyTempting: 'Retro architectural move.',
        refutation: 'Chalmers expects future neural/hybrid workspaces—not 1980s static rule trees—to move closer to cognitive architectures.',
      },
      3: {
        trapName: 'Topic-Training Absurdity',
        whyTempting: 'Text-content confusion.',
        refutation: 'Reading consciousness philosophy does not magically rewire feedforward network topology into a Global Workspace.',
      },
    },
  },
  {
    id: 'ai-q235',
    number: 235,
    tier: 'Intermediate',
    subfield: SF.COMPUTABILITY,
    topic: 'Turing’s "Child-Machine" & Random Element',
    sourceAnchor: 'Alan M. Turing, "Computing Machinery and Intelligence" (1950)',
    stem: 'Why did Alan Turing suggest incorporating a *partially random element* (like a roulette wheel) inside his learning machine architecture?',
    options: [
      'To aid systematic search and exploration when searching vast hypothesis spaces where deterministic rules might get stuck repeating one sterile path—just as stochasticity helps modern gradient optimization and exploration',
      'Because Turing believed randomness alone automatically creates conscious free will without learning',
      'To prove machines are strictly incapable of obeying deterministic transition tables',
      'To prevent human interrogators from ever reading machine text outputs consistently',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Section 7 ("Learning Machines"), Turing noted that choosing among equally plausible branches at random (or via pseudo-random digits) avoids rigid systematic traps during search and evolutionary trial-and-error—remarkably anticipating stochastic gradient noise, dropout, and RL epsilon-greedy exploration without making mystical free-will leaps.',
    teachingTakeaway:
      'Controlled randomness is an indispensable *search and optimization heuristic*, not a mystical generator of metaphysical free will.',
    distractorAnalysis: {
      1: {
        trapName: 'Quantum Free-Will Leap',
        whyTempting: 'People routinely equate indeterminism with free will/mind.',
        refutation: 'Turing explicitly separated useful search randomness from metaphysical mysticism about soul or free will.',
      },
      2: {
        trapName: 'Determinism Denial Error',
        whyTempting: 'Reverses Section 4.',
        refutation: 'Turing noted pseudo-randomness can even be simulated deterministically ("calculating digits of $\pi$"), preserving discrete-state predictability if desired.',
      },
      3: {
        trapName: 'Gibberish Confusion',
        whyTempting: 'Takes "random" as noisy gibberish.',
        refutation: 'Random search exploration improves *learning*—it doesn’t scramble final fluent outputs.',
      },
    },
  },
  {
    id: 'ai-q236',
    number: 236,
    tier: 'Intermediate',
    subfield: SF.GOFAI_ARCH,
    topic: 'Connectionism vs. Compositionality Trade-offs',
    sourceAnchor: 'Jerry A. Fodor & Zenon W. Pylyshyn (1988) & Paul Smolensky (1988)',
    stem: 'Why did 1980s debates pit *systematic compositional generalization* (classical symbolic strength) directly against *similarity-driven prototype blending* (connectionist strength)?',
    options: [
      'Classical symbols combine arbitrarily according to clean syntactic roles regardless of content similarity, whereas simple connectionist vectors naturally interpolate and blend similar features smoothly yet struggled to hold distinct bindings apart without interference',
      'Classical symbols were strictly faster on graphics cards, whereas connectionist vectors required handwritten paper index cards',
      'Connectionist networks could handle natural language syntax effortlessly in 1986 while failing simple visual digits',
      'Both paradigms suffered identical errors on every single benchmark from 1956 to 1995',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think of the cleanest complement in cognitive architecture: symbolic AI excels at sharp crisp role composition ("purple elephant riding a bicycle inside an igloo" without melting elephant and igloo features into grey slush), while neural vectors excel at graded family resemblance, noisy pattern recognition, and soft analogy blending. Modern neuro-symbolic systems and attention transformers strive to synthesize both.',
    teachingTakeaway:
      'Crisp invariant *slot-binding* vs. graded *similarity blending* captures the deepest engineering trade-off across AI’s history.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Swap',
        whyTempting: 'Chronological error.',
        refutation: 'Neural matrix operations became the signature GPU workload; symbolic rules ran on CPUs.',
      },
      2: {
        trapName: 'Capability Inversion',
        whyTempting: 'Flips connectionist strengths.',
        refutation: '1980s–90s neural nets excelled first at perceptual pattern recognition (like LeNet digits), struggling on crisp multi-step symbolic syntax.',
      },
      3: {
        trapName: 'Uniformity Myth',
        whyTempting: 'Ignores stark contrasts.',
        refutation: 'Symbolic chess/logic vs. neural vision/speech exhibited almost mirror-image strengths and failures.',
      },
    },
  },
  {
    id: 'ai-q237',
    number: 237,
    tier: 'Advanced',
    subfield: SF.SEMANTICS,
    topic: 'Dennett’s Stances & Illusion of "Real Understanding"',
    sourceAnchor: 'Daniel C. Dennett, The Intentional Stance (1987) & "Consciousness Explained" (1991)',
    stem: 'When evaluating a modern chatbot under Daniel Dennett’s three stances, why does dropping from the *Intentional Stance* to the *Design/Physical Stance* dissolve mystification?',
    options: [
      'Adopting the Intentional Stance ("it wants to be polite") tracks useful behavioral regularities, yet dropping to the *Design Stance* (next-token distribution + RLHF reward tuning) exposes how seemingly "stubborn" or "empathetic" quirks arise from prompt framing and probability optimization rather than genuine inner feelings',
      'Because dropping to the Physical Stance proves silicon GPUs violate quantum conservation laws whenever generating poetry',
      'Because Dennett held that once you understand an agent’s mechanical design, the Intentional Stance becomes completely false even for human beings',
      'Because the Design Stance exclusively analyzes biological human DNA and never engineered computers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dennett recommends switching stances pragmatically! Talk intentionally ("the chess engine wants to control the center") when it boosts prediction; drop down to the *Design Stance* ("it’s evaluating alpha-beta depth 12" or "RLHF weighted this refusal token") whenever anthropomorphism misleads you or the system fails bizarrely (like failing simple letter counts due to BPE tokenization).',
    teachingTakeaway:
      'Switching cleanly between Intentional predictions and Design-level explanations cures both naive anthropomorphism and blind dismissal.',
    distractorAnalysis: {
      1: {
        trapName: 'Physics Fabrication',
        whyTempting: 'Random dramatic claim.',
        refutation: 'GPUs strictly obey classical thermodynamics and physics.',
      },
      2: {
        trapName: 'Stance Exclusivity Myth',
        whyTempting: 'Thinks mechanistic explanation kills intentionality.',
        refutation: 'Dennett famously insists all three stances remain *simultaneously compatible* ("mild realism"): knowing a human’s neurobiology doesn’t make their beliefs unreal!',
      },
      3: {
        trapName: 'Biological Inversion',
        whyTempting: 'Swaps design vs. natural selection.',
        refutation: 'The Design Stance covers *both* engineered software blueprints and evolved biological organ functions ("heart designed to pump blood").',
      },
    },
  },
  {
    id: 'ai-q238',
    number: 238,
    tier: 'Advanced',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Moral Crumple Zones & Accountability Gaps',
    sourceAnchor: 'Luciano Floridi (2023) & James H. Moor (2006)',
    stem: 'What governance hazard emerges when companies deploy highly opaque, semi-autonomous AI systems while assigning nominal legal liability to an under-empowered human operator?',
    options: [
      'A *responsibility gap / moral crumple zone*: the human operator absorbs blame for rare failures they could neither practically survey (essential opacity) nor comfortably override under organizational time pressure, shielding structural design flaws from accountability',
      'The AI system spontaneously demands equal union wages in federal court',
      'Because human operators memorize every billion weights inside the neural network before every shift',
      'Essential epistemic opacity instantly vanishes whenever a company signs a human-in-the-loop disclaimer',
    ],
    correctIndex: 0,
    correctExplanation:
      'Synthesizing Humphreys (opacity), Floridi (non-conscious autonomous *agere*), and Andreas Matthias / Elish ("responsibility gaps" and "moral crumple zones"): handing an opaque, rapid-fire tool to a nurse, driver, or clerk and blaming them when an opaque failure slips past breeds injustice while failing to fix underlying systemic design defects.',
    teachingTakeaway:
      'Accountability must map proportionally onto *actual causal control and systemic design authority*—never dump opaque failures onto scapegoat operators.',
    distractorAnalysis: {
      1: {
        trapName: 'Sci-Fi Labor Pun',
        whyTempting: 'Humorous anthropomorphism.',
        refutation: 'Non-conscious software lacks legal standing or labor interests.',
      },
      2: {
        trapName: 'Impossible Surveyability Claim',
        whyTempting: 'Negates opacity.',
        refutation: 'Humans cannot mentally survey billions of parameters under real-time pressure.',
      },
      3: {
        trapName: 'Disclaimer Magic',
        whyTempting: 'Corporate legal illusion.',
        refutation: 'Signing human-in-the-loop waivers shifts legal blame without fixing epistemic opacity.',
      },
    },
  },
  {
    id: 'ai-q239',
    number: 239,
    tier: 'Expert',
    subfield: SF.LLM_INTERP,
    topic: 'Linear Steering vs. Causal Entanglement',
    sourceAnchor: 'Nelson Elhage et al. (2022) & Wes Gurnee & Max Tegmark (2023)',
    stem: 'Why must mechanistic interpretability researchers remain cautious when treating discovered *concept vectors* (like a "refusal direction" or "truthfulness direction") as clean, modular cognitive organs?',
    options: [
      'Under superposition and multi-layer polysemantic entanglement, pushing strongly along one linear feature vector can inadvertently shift *unintended overlapping features* sharing nearby non-orthogonal geometry—showing linear representations remain densely coupled rather than isolated GOFAI modules',
      'Because linear steering vectors only exist inside layer 0 input embeddings and vanish in middle layers',
      'Because Transformers contain strictly one single hidden dimension shared by every token',
      'Because steering vectors violate mathematical vector-space addition axioms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Notice the subtle reality check on the Linear Representation Hypothesis: yes, steering along an extracted "Golden Gate Bridge" or "sycophancy" direction often works startlingly well! Yet because $M \gg N$ features pack into *non-orthogonal* quasi-orthogonal geometry (superposition, Elhage et al.), scaling a direction aggressively creates off-target interference ("bridge-obsessed gibberish" or degraded reasoning)—proving features interact subtly rather than acting like modular switches.',
    teachingTakeaway:
      'Linear concept directions offer real causal leverage, yet non-orthogonal superposition limits naive one-knob surgery.',
    distractorAnalysis: {
      1: {
        trapName: 'Layer-Position Inversion',
        whyTempting: 'Input embeddings hold raw word vectors.',
        refutation: 'High-level abstract concepts (like refusal, space-time, truthfulness) emerge robustly in *middle-to-late* residual layers.',
      },
      2: {
        trapName: '1D Nonsense',
        whyTempting: 'Confuses "1D feature direction" with "1D total model width."',
        refutation: 'Models have thousands of residual dimensions ($d_{\text{model}} \sim 4096+$), packing far more directions within that high-dimensional space.',
      },
      3: {
        trapName: 'Algebraic Absurdity',
        whyTempting: 'Technical nonsense.',
        refutation: 'Residual activation spaces are literal $\mathbb{R}^d$ vector spaces obeying standard linear vector addition.',
      },
    },
  },
  {
    id: 'ai-q240',
    number: 240,
    tier: 'Expert',
    subfield: SF.COMPUTABILITY,
    topic: 'Turing Completeness vs. Bounded Memory Realism',
    sourceAnchor: 'Alan M. Turing (1936/1950) & Gualtiero Piccinini (2015)',
    stem: 'Strictly speaking mathematically, why is every real-world laptop or GPU cluster a *Finite-State Automaton (FSA)* rather than a literal *Universal Turing Machine*—and why do computer scientists still call Python "Turing-complete"?',
    options: [
      'A real physical computer has finite memory ($N$ RAM bits $\Rightarrow 2^N$ total states), making it formally a giant FSA; yet its architectural control model is *Turing-complete in principle* once memory storage is treated as modularly expandable without changing its instruction mechanism',
      'Because real laptops secretly possess infinite magnetic tape coiled inside solid-state SSD drives',
      'Because Finite-State Automata can solve the uncomputable Halting Problem whereas Universal Turing Machines cannot',
      'Because calling Python "Turing-complete" means every Python program automatically terminates cleanly',
    ],
    correctIndex: 0,
    correctExplanation:
      'Piccinini and computability theorists emphasize this sharp nuance: any bounded-memory physical machine (laptop, brain) has finitely many states, so *strictly* its universal halting problem is trivially decidable by detecting repeated states (if you had $2^{10^{12}}$ years to wait!). Yet functionally, general-purpose CPUs implement the universal instruction paradigm independent of hard-wired memory ceiling—yielding effective *Turing-completeness up to resource bounds*.',
    teachingTakeaway:
      'Distinguish idealized unbounded-tape *Turing completeness* (architectural generality) from physical *finite-state realization* ($2^N$ practical state bounds).',
    distractorAnalysis: {
      1: {
        trapName: 'Infinite SSD Joke',
        whyTempting: 'Absurd physical claim.',
        refutation: 'SSDs hold finite gigabytes/terabytes bounded by physical silicon atoms.',
      },
      2: {
        trapName: 'Reversed Hierarchy',
        whyTempting: 'Actually an FSA’s halting *is* decidable because its finite states must eventually loop or halt!',
        refutation: 'You cannot simulate an *arbitrary unbounded* TM inside a fixed small FSA; the FSA’s own finite halting is decidable precisely because it is *weaker*, not stronger.',
      },
      3: {
        trapName: 'Termination Confusion',
        whyTempting: 'Confuses completeness with totality.',
        refutation: 'Turing-completeness guarantees *infinite `while True` loops are possible*—that’s precisely why halting becomes undecidable!',
      },
    },
  },
  {
    id: 'ai-q241',
    number: 241,
    tier: 'Expert',
    subfield: SF.SEMANTICS,
    topic: 'Searle vs. Harnad vs. Coelho Mollo on Grounding',
    sourceAnchor: 'John Searle (1980), Stevan Harnad (1990), & Dimitri Coelho Mollo & Raphaël Millière (2023)',
    stem: 'Which precise comparison aligns *Searle (1980)*, *Harnad (1990)*, and *Coelho Mollo & Millière (2023)* on whether an embodied/tool-using transformer can achieve genuine semantic reference?',
    options: [
      'Harnad (robotic sensorimotor grounding) and Coelho Mollo & Millière (world-involving causal-teleological vector grounding) hold that suitable *external causal-interactive loops* *can* grant artificial systems genuine semantic reference—whereas Searle maintains that *no purely formal computational/causal simulation* confers *intrinsic* semantics without neurobiological causal powers',
      'All three agree that text-only pretraining without tools or robotics already solves full referential grounding',
      'Searle accepts that multimodal transformers possess intrinsic consciousness while Harnad and Millière deny it',
      'Coelho Mollo & Millière argue only discrete LISP rules can be grounded and continuous vectors never can',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mapping these three positions cleanly marks expert mastery: (1) Text-only LLMs fail referential grounding for all three; (2) *Add closed-loop robotics / world-involving reinforcement*: Harnad and Coelho Mollo & Millière argue teleological/sensorimotor hooks bridge world-to-representation reference objectively; (3) Searle still stands firm via his Robot Reply internalization—requiring biological neuro-causal powers for genuine *intrinsic* meaning.',
    teachingTakeaway:
      'Causal-teleological externalists (Harnad, Coelho Mollo & Millière) see an *interactive path to AI grounding*; Searle demands *biological causal powers*.',
    distractorAnalysis: {
      1: {
        trapName: 'Text-Sufficiency Myth',
        whyTempting: 'Ignores all three papers’ main arguments.',
        refutation: 'All three papers expressly diagnose grounding deficits in disembodied symbol/vector manipulation.',
      },
      2: {
        trapName: 'Total Position Inversion',
        whyTempting: 'Flips Searle cleanly.',
        refutation: 'Searle is the arch-skeptic of pure syntax/AI semantics.',
      },
      3: {
        trapName: 'Anti-Vector Distortion',
        whyTempting: 'Misreads "Vector Grounding Problem."',
        refutation: 'Coelho Mollo & Millière actively outline how *vector* representations *can* achieve grounding via causal-teleological world interaction!',
      },
    },
  },
  {
    id: 'ai-q242',
    number: 242,
    tier: 'Intermediate',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Creative Credit & Combinational/Exploratory AI',
    sourceAnchor: 'Margaret A. Boden, The Creative Mind (2004)',
    stem: 'Using Margaret Boden’s triad, why do philosophical critics argue that image/music diffusion models excel at *combinational* and *exploratory* creativity while struggling to demonstrate unambiguous *transformational* creativity independently?',
    options: [
      'Because generative models interpolate brilliantly across vast learned aesthetic styles (*exploratory*) and fuse surprising motifs like "renaissance astronaut riding a glass whale" (*combinational*), yet rarely formulate new cultural norms or drop foundational artistic axioms on their own initiative without human curation',
      'Because generative diffusion models strictly refuse to generate images combining two unrelated nouns',
      'Because Boden defined transformational creativity as painting strictly using oil brushes rather than pixels',
      'Because computers can only execute combinational creativity when unplugged from electric power',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ask Midjourney for "a baroque oil portrait of an octopus DJ" and it executes *combinational* synthesis effortlessly; ask for "a haunting minimalist Chopin nocturne" and it explores deep corners of Chopin’s harmonic space (*exploratory*). Yet who decides to abolish musical tonality altogether (Schoenberg) or invent Cubism—and recognize the transformed space as *meaningful* rather than broken noise? That normative space-redefinition still centers human artistic judgment.',
    teachingTakeaway:
      'Generating wild novel combinations is cheap; transforming the *evaluative rules* of a cultural art form meaningfully requires normative judgment.',
    distractorAnalysis: {
      1: {
        trapName: 'Capability Inversion',
        whyTempting: 'Obviously false if you’ve seen AI art.',
        refutation: 'Blending unrelated nouns is literally the iconic trademark of modern text-to-image generators.',
      },
      2: {
        trapName: 'Medium Chauvinism',
        whyTempting: 'Confuses style-space rules with physical brushes.',
        refutation: 'Boden is a computationalist who explicitly analyzes conceptual spaces across both human and digital media.',
      },
      3: {
        trapName: 'Power-Off Nonsense',
        whyTempting: 'Pure joke filler.',
        refutation: 'Digital creativity obviously runs on active powered compute.',
      },
    },
  },
  {
    id: 'ai-q243',
    number: 243,
    tier: 'Advanced',
    subfield: SF.GOFAI_ARCH,
    topic: 'Frame Problem & Non-Monotonic Logic Limits',
    sourceAnchor: 'John McCarthy & Patrick Hayes (1969), Daniel Dennett (1984), & Hubert Dreyfus (1992)',
    stem: 'Why did inventing *non-monotonic default logics* (where "birds normally fly" gets retracted cleanly if "Tweety is a penguin" arrives) ease the narrow logical Frame Problem without solving the broader Relevance Problem?',
    options: [
      'Default rules simplify writing "nothing changes unless stated" axioms in neat domains, yet in open-ended reality deciding *which* among millions of potentially defeasible background assumptions matter right now still explodes combinatorially without embodied relevance',
      'Because non-monotonic logics made computers run backward in time from outputs to inputs',
      'Because Tweety the penguin actually disproved deductive logic mathematically',
      'Because default rules eliminated the need to store any memory representations inside computers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Classical first-order logic is *monotonic*: adding new axioms never invalidates old conclusions. Non-monotonic logics (circumscription, default logic) fixed narrow frame updates elegantly ("assume states persist by default unless an action affects them"). Yet when Dennett’s R2D1 robot confronts a bomb-laden wagon, *deciding which default exceptions to even check* (is the battery allergic to dust? will Tuesday’s rain rust the wheel?) revives Fodor’s and Dreyfus’s holistic relevance crisis.',
    teachingTakeaway:
      'Default assumptions tidy up *persistence axioms*; they don’t tell a system *what to attend to* inside a boundless real world.',
    distractorAnalysis: {
      1: {
        trapName: 'Time-Reversal Wordplay',
        whyTempting: 'Sounds fancy.',
        refutation: '"Non-monotonic" means new premises can *retract* old provisional conclusions, not reversing physical time.',
      },
      2: {
        trapName: 'Deductive Collapse Myth',
        whyTempting: 'Famous "Tweety" example.',
        refutation: 'Deductive monotonic logic stays completely valid for mathematics; Tweety merely illustrated *defeasible commonsense reasoning*.',
      },
      3: {
        trapName: 'Memoryless Myth',
        whyTempting: 'Random negation.',
        refutation: 'Default rule systems still store huge declarative knowledge bases.',
      },
    },
  },
  {
    id: 'ai-q244',
    number: 244,
    tier: 'Advanced',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Predictive Agency & Consciousness Auditing',
    sourceAnchor: 'Patrick Butlin, Robert Long et al. (2023) & David J. Chalmers (2023)',
    stem: 'Why does the Butlin-Long (2023) indicator checklist pair *Global Workspace* and *Recurrent Processing* alongside *Agency and Embodiment* indicators (like predictive control and world-self separation)?',
    options: [
      'Because several neuroscientific theories suggest consciousness evolved to arbitrate integrated *action-selection* inside an embodied agent distinguishing self-generated sensory changes ("reafference") from external world events—a loop largely absent in passive disembodied text completion',
      'Because an AI must run an autonomous bipedal walking marathon before receiving a single philosophy evaluation',
      'Because Global Workspace theorists secretly reject all information broadcasting in favor of muscle reflexes',
      'Because passive disembodied chatbots already score 100% on every agency and embodiment indicator',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think of why you can’t easily tickle yourself: your brain uses an internal *efference copy / forward model* separating self-caused sensation from surprising external events! Butlin et al. extract this *Predictive Agency / Embodiment* cluster because flexible world-modeling coupled with real-time goal-directed action selection—not passive sentence completion—bridges perception, workspace broadcasting, and organismic unity.',
    teachingTakeaway:
      'Separating "what *I* caused by acting" from "what the *world* did to me" grounds both physical agency and key neuroscientific markers of subjective perspective.',
    distractorAnalysis: {
      1: {
        trapName: 'Bipedal Marathon Exaggeration',
        whyTempting: 'Embodiment literally evokes legs.',
        refutation: 'Agency/reafference indicators apply to *closed-loop action-perception modeling* (even virtual/robotic environments), not specifically human bipedal marathons.',
      },
      2: {
        trapName: 'Anti-GWT Inversion',
        whyTempting: 'Mixes Brooksian reflexes with GWT.',
        refutation: 'GWT centers squarely on *global informational broadcast*—using agency indicators *complementarily*, not replacing GWT.',
      },
      3: {
        trapName: '100%-Score Inversion',
        whyTempting: 'Chatbots talk *about* acting.',
        refutation: 'Butlin et al. note standard LLMs score *poorly* on persistent agency and reafferent embodiment indicators.',
      },
    },
  },
  {
    id: 'ai-q245',
    number: 245,
    tier: 'Expert',
    subfield: SF.LLM_INTERP,
    topic: 'Indirect Object Identification (IOI) Circuits',
    sourceAnchor: 'Kevin Wang et al. (2022) & Raphaël Millière & Cameron Buckner (2024)',
    stem: 'What did mechanistic circuit discoveries like *Indirect Object Identification (IOI)* in GPT-2 Small ("When Mary and John went to the store, John gave a drink to ___" $\to$ "Mary") demonstrate philosophically about transformer architecture?',
    options: [
      'Despite zero explicit symbolic grammar rules in training, gradient descent spontaneously carved out *multi-stage cooperating attention head roles* (Name Movers, S-Inhibition heads, Duplicate Token heads) implementing a crisp relational variable-routing algorithm across residual streams',
      'It proved GPT-2 Small secretly stores a hand-coded English dictionary written by Jerry Fodor inside Layer 0',
      'It demonstrated that GPT-2 Small simply guesses random common first names at 50/50 chance without tracking sentence roles',
      'It proved that transformer attention heads act purely independently with zero cross-layer communication',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kevin Wang et al.’s landmark 2022 IOI study mapped an end-to-end algorithmic circuit of ~26 attention heads across layers: Duplicate Token heads flag which name appeared twice ("John"), S-Inhibition heads suppress attending to the duplicated subject, and Name Mover heads copy the *remaining non-duplicated name* ("Mary") into the output! It’s concrete algorithmic *role-routing* implemented purely in continuous learned attention matrices.',
    teachingTakeaway:
      'IOI proves continuous next-token optimization can self-assemble multi-step, relational *algorithmic circuits* inside raw attention matrices.',
    distractorAnalysis: {
      1: {
        trapName: 'Hand-Coded Dictionary Myth',
        whyTempting: 'Fodorian projection.',
        refutation: 'The IOI circuit emerged strictly from gradient descent over unlabeled text, without manual rules.',
      },
      2: {
        trapName: 'Random Guessing Denial',
        whyTempting: 'Overstates stochastic parrot stereotypes.',
        refutation: 'GPT-2 reliably outputs "Mary" via clean causal suppression of the repeated subject "John."',
      },
      3: {
        trapName: 'Single-Layer Isolation Error',
        whyTempting: 'Ignores residual stream composition.',
        refutation: 'The IOI circuit works specifically via *cross-layer communication* along the shared residual stream.',
      },
    },
  },
  {
    id: 'ai-q246',
    number: 246,
    tier: 'Expert',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Humphreys vs. Classical Foundationalism',
    sourceAnchor: 'Paul Humphreys (2004/2009) & Juan Durán & Nico Formanek (2018)',
    stem: 'Why does Paul Humphreys describe modern computational science (climate ensembles, neural protein folding) as crossing an *epistemic threshold* comparable to Galileo’s telescope—yet fundamentally *different* from optical instrumentation?',
    options: [
      'Just as telescopes extended *perception* beyond naked eyes (*empirical extension*), computers extend *inferential calculation* beyond human working memory (*epistemic extension*)—forcing science to abandon the anthropocentric assumption that human minds can always directly verify every intermediate link in a justification',
      'Because telescopes never relied on optical glass physics, whereas neural networks run on non-physical Platonist spirits',
      'Because Galileo’s telescope was opaque, whereas billion-parameter neural weights are effortlessly transparent to unaided human sight',
      'Because Humphreys believes computational opacity renders all modern scientific knowledge completely invalid illusion',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before Galileo, skeptics asked why anyone should trust strange brass tubes over the naked human eye; Galileo built reliability arguments (checking terrestrial distant ships first!). Now, *computational instruments* extend *calculation and inference* beyond unaided human thought just as telescopes extended *vision*. We cannot demand to see every intermediate matrix product with unaided mental intuition—we must trust calibrated, validated epistemic tools.',
    teachingTakeaway:
      'Optical instruments broke the anthropocentric monopoly of naked *sight*; computational instruments break the anthropocentric monopoly of unaided *step-by-step mental proof*.',
    distractorAnalysis: {
      1: {
        trapName: 'Platonist Spirits Fabrication',
        whyTempting: 'Random metaphysical distraction.',
        refutation: 'Neural nets execute strictly physical silicon computation.',
      },
      2: {
        trapName: 'Inverted Transparency',
        whyTempting: 'Swaps the two poles.',
        refutation: 'Optical telescope geometry is *vastly* simpler to inspect directly than a billion-parameter non-linear network.',
      },
      3: {
        trapName: 'Epistemic Nihilism Error',
        whyTempting: 'Mistakes anti-anthropocentrism for skepticism.',
        refutation: 'Humphreys is a constructive *epistemic realist* about computational science, urging updated methodology rather than despair.',
      },
    },
  },
  {
    id: 'ai-q247',
    number: 247,
    tier: 'Expert',
    subfield: SF.EMBODIED,
    topic: 'Enactivism vs. Functionalist Computationalism',
    sourceAnchor: 'Evan Thompson (2007), Rodney Brooks (1991), & David Chalmers (2023)',
    stem: 'What foundational clash separates *enactive-autopoietic* philosophers of AI from *substrate-independent computational functionalists* (like Chalmers or Butlin & Long)?',
    options: [
      'Functionalists hold that reproducing the right *computational/informational causal organization* (even in disembodied or silicon workspaces) suffices for mind/sentience, whereas radical enactivists argue cognition and felt consciousness are inherently *biologically precarious, living, world-coupled processes* that mere functional symbol/tensor routing cannot capture',
      'Enactivists believe only disembodied LISP databases can feel pain, whereas functionalists require biological carbon hearts',
      'Functionalists argue computers cannot execute mathematical algorithms, whereas enactivists insist everything is a Turing machine',
      'Both camps reject biological evolution and argue artificial intelligence already achieved human sentience in 1956',
    ],
    correctIndex: 0,
    correctExplanation:
      'Here sits the sharpest architectural-metaphysical boundary in contemporary mind-and-AI science: *computational functionalism* abstracts away wet metabolic life as mere power-supply "implementation hardware," focusing on functional information routing (GWT/HOT); *enactivism* (Varela, Thompson, Di Paolo) insists living self-production (*autopoiesis*), metabolic vulnerability, and active organism-environment coupling are *constitutive* of mind and sentience—not optional peripherals.',
    teachingTakeaway:
      'Is biology merely *arbitrary power-supply hardware* for mind-software (functionalism), or *constitutive of felt striving and sense-making* (enactivism)?',
    distractorAnalysis: {
      1: {
        trapName: 'Complete Two-Camp Swap',
        whyTempting: 'Reverses both positions.',
        refutation: 'Enactivists require *living* embodiment, while functionalists defend *substrate-neutral* computational topology.',
      },
      2: {
        trapName: 'Computability Inversion',
        whyTempting: 'Mixes Piccinini/pancomputationalism weirdly.',
        refutation: 'Functionalists obviously affirm computers execute algorithms; enactivists challenge reducing living cognition to mere Turing computation.',
      },
      3: {
        trapName: '1956 Sentience Myth',
        whyTempting: 'Silly historical distortion.',
        refutation: 'Both schools root mind deeply in evolutionary adaptation and neither claims 1956 software was sentient.',
      },
    },
  },
  {
    id: 'ai-q248',
    number: 248,
    tier: 'Expert',
    subfield: SF.COMPUTABILITY,
    topic: 'Turing’s Legacy: 1936, 1948, and 1950 Unified',
    sourceAnchor: 'Alan M. Turing (1936, 1948, 1950)',
    stem: 'Reading Alan Turing’s 1936, 1948, and 1950 texts together as one unified research program, how do they dissolve the common textbook myth that Turing was a rigid *GOFAI symbolist* blind to neural learning?',
    options: [
      '1936 defined the *universal mathematical substrate* (program-as-data); 1948 literally invented *trainable randomly wired B-type and pleasure-pain P-type neural networks*; and 1950 combined behavioral operationalism with an *educable child-machine*—placing Turing as ancestor of *both* symbolic computation and machine learning',
      'Because Turing’s 1948 paper renounced 1936 Turing machines entirely and switched exclusively to analog steam calculators',
      'Because Turing never mentioned learning machines in his 1950 *Mind* paper',
      'Because Turing explicitly endorsed John Searle’s Biological Naturalism in 1948 before Searle was born',
    ],
    correctIndex: 0,
    correctExplanation:
      'Caricaturing Turing as "anti-learning symbolic logicist" only happens if you skip 1948 (*Intelligent Machinery*, withheld by NPL Director Charles Darwin as a "schoolboy’s essay"!) and stop reading 1950 before Section 7! Together, Turing’s trilogy establishes universal programmable hardware (1936), self-modifying connectionist nets trained by reinforcement (1948), and an empirical conversational test paired with developmental child-machine training (1950).',
    teachingTakeaway:
      'Turing bridged universal software (1936), connectionist neural nets (1948), and interactive machine learning (1950)—claiming him exclusively for GOFAI erases half his genius.',
    distractorAnalysis: {
      1: {
        trapName: '1936 Renunciation Myth',
        whyTempting: 'Notices 1948 differs from static logic.',
        refutation: 'B-type unorganized machines were built out of discrete universal digital NAND logic gates—deeply rooted in 1936 discrete computation.',
      },
      2: {
        trapName: 'Section 7 Erasure',
        whyTempting: 'People often read only Sections 1–6 of Turing (1950).',
        refutation: 'Section 7 of Turing (1950) is literally titled *"Learning Machines."* ',
      },
      3: {
        trapName: 'Chronological Absurdity',
        whyTempting: 'Notice the obvious timeline slip.',
        refutation: 'Searle was born in 1932 and published the Chinese Room in 1980—and Turing strongly *opposed* biological chauvinism.',
      },
    },
  },
  {
    id: 'ai-q249',
    number: 249,
    tier: 'Expert',
    subfield: SF.CONSCIOUSNESS,
    topic: 'Putnam’s Triviality vs. Mechanistic + CSA Synthesis',
    sourceAnchor: 'Hilary Putnam (1988), David J. Chalmers (2011), & Gualtiero Piccinini (2015)',
    stem: 'How do David Chalmers’s *Combinatorial State Automaton (CSA)* and Gualtiero Piccinini’s *Mechanistic Account* complementarily close the door on Putnam’s 1988 triviality challenge ("rocks run WordStar")?',
    options: [
      'Chalmers enforces *counterfactual combinatorial causal isomorphism* across substates and unrealized inputs, while Piccinini anchors those vehicles in *teleological functional mechanisms* (evolved or engineered to manipulate medium-independent differences)—together excluding gerrymandered physical partitions of rocks or storms',
      'Both agree that rocks run WordStar yet argue Microsoft Word lacks consciousness',
      'Chalmers delegates everything to human subjective opinion while Piccinini invokes quantum gravity inside rocks',
      'Both conclude that neither silicon CPUs nor human brains actually perform real physical computation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam (1988) and Searle (1992) showed *naive state-mapping* collapses into pancomputationalist absurdity. Chalmers repairs mapping accounts from the formal/causal side (*combinatorial substates + counterfactual lawfulness*), while Piccinini supplies the natural-philosophy backbone (*teleological functional mechanisms operating on medium-independent vehicles*). Together, they give computational cognitive science an objective physical footing immune to rock-triviality.',
    teachingTakeaway:
      'Combining *counterfactual combinatorial topology* (Chalmers) with *teleological mechanistic vehicles* (Piccinini) defeats computational triviality rigorously.',
    distractorAnalysis: {
      1: {
        trapName: 'Triviality Concession',
        whyTempting: 'Misreads their target.',
        refutation: 'Both Chalmers and Piccinini explicitly *reject* rock-WordStar triviality.',
      },
      2: {
        trapName: 'Dual Misattribution',
        whyTempting: 'Mixes Searle and Penrose into Chalmers/Piccinini.',
        refutation: 'Chalmers rejects observer-relativity in CSA, and Piccinini’s mechanistic theory has nothing to do with Penrose quantum gravity.',
      },
      3: {
        trapName: 'Computational Nihilism',
        whyTempting: 'Anti-computational flip.',
        refutation: 'Both thinkers are leading architects defending *objective physical computation* in brains and silicon.',
      },
    },
  },
  {
    id: 'ai-q250',
    number: 250,
    tier: 'Expert',
    subfield: SF.AGENCY_SYNERGY,
    topic: 'Capstone: Reckoning, Judgment, Grounding & Synergy',
    sourceAnchor: 'Alan Turing (1950), John Searle (1980), Brian Cantwell Smith (2019), Luciano Floridi (2023), & Andy Clark (2008)',
    stem: 'In the capstone philosophical synthesis of AI, what coherent normative vision emerges for human-AI coexistence once we combine Smith’s *reckoning vs. judgment*, Floridi’s *agere without intelligere*, Harnad/Millière’s *grounding*, and Clark’s *cognitive scaffolding*?',
    options: [
      'AI delivers unprecedented non-conscious *reckoning* and effective *agere* within formal/statistical spaces, yet remains structurally fragile regarding real-world referential grounding, essential opacity, and existential *judgment*—calling for *human-steered cognitive synergy* grounded in mechanistic verification, reliabilist auditing, and un-outsourced human ethical responsibility',
      'Because modern LLMs solve all grounding, opacity, and judgment challenges automatically, humans should retire permanently from scientific verification and moral decision-making',
      'Because non-conscious algorithms lack biological *intelligere*, AI provides zero epistemic or practical value to science, medicine, or human cognition',
      'Philosophy of AI demonstrates that every computational system eventually evolves into an omniscient Full Ethical Agent automatically via next-token scaling',
    ],
    correctIndex: 0,
    correctExplanation:
      'Across 250 questions and 7 subfields, one clear philosophical discipline crystalizes: avoid *both* breathless anthropomorphic hype ("it understands and judges like a person!") and lazy technophobic dismissal ("it’s worthless autocomplete!"). Non-conscious computational *agere* and *reckoning* transform science and thought powerfully *precisely when* paired with world-anchored *judgment*, active *reliability calibration*, mechanistic interpretability, and accountable human stewardship.',
    teachingTakeaway:
      'Mastery in philosophy of AI means calibrating human *judgment* over powerful, opaque, non-conscious computational *reckoning*—neither bowing to machines nor ignoring their genuine power.',
    distractorAnalysis: {
      1: {
        trapName: 'Abdication / Automation Bias Error',
        whyTempting: 'Echoes uncritical AGI euphoria.',
        refutation: 'Smith, Floridi, Humphreys, and Clark all warn against surrendering human critical judgment and epistemic accountability to opaque systems.',
      },
      2: {
        trapName: 'Technophobic Dismissal Error',
        whyTempting: 'Over-reacts to Searle/Bender critiques.',
        refutation: 'Humphreys, Durán, Clark, and Floridi highlight genuine revolutionary scientific and practical powers of non-conscious AI.',
      },
      3: {
        trapName: 'Teleological Escalation Fallacy',
        whyTempting: 'Assumes scaling automatically creates moral personhood.',
        refutation: 'Moor, Chalmers, Butlin et al., and Floridi demonstrate that next-token scaling alone does *not* automatically yield phenomenal sentience or full moral personhood.',
      },
    },
  },
];
