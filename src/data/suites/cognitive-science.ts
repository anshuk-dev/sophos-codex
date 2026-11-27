import type { PhilosophySuite } from '../../types/philosophy';

const cognitiveScienceSuite: PhilosophySuite = {
  id: 'cognitive-science',
  code: '13',
  title: 'Cognitive Science',
  subtitle: 'Computation, Predictive Processing, 4E Cognition & Modularity',
  group: 'Mind, Brain & Phenomenology',
  guideWords: 'LOT — ENACTIVISM',
  summary:
    'Philosophy of cognitive science investigates the architecture of intelligent systems—whether cognition consists in syntactic symbol manipulation in an internal Language of Thought, subsymbolic distributed activation across neural networks, Bayesian prediction-error minimization, or embodied, embedded, enacted, and extended (4E) sensorimotor coupling.',
  primarySources: [
    'Jerry Fodor, The Language of Thought (1975)',
    'David Marr, Vision: A Computational Investigation (1982)',
    'Jerry Fodor, The Modularity of Mind (1983)',
    'David Rumelhart & James McClelland, Parallel Distributed Processing (1986)',
    'Jerry Fodor & Zenon Pylyshyn, "Connectionism and Cognitive Architecture" (Cognition, 1988)',
    'Francisco Varela, Evan Thompson & Eleanor Rosch, The Embodied Mind (1991)',
    'Andy Clark & David Chalmers, "The Extended Mind" (Analysis, 1998)',
    'Alva Noë, Action in Perception (2004)',
    'Karl Friston, "The Free-Energy Principle: A Unified Brain Theory?" (Nature Reviews Neuroscience, 2010)',
    'Edwin Hutchins, Cognition in the Wild (1995)',
  ],
  etymologyLexicon: [
    {
      term: 'Mentalese (Language of Thought)',
      tradition: 'Classical Computationalism',
      meaning:
        'An innate, non-natural, language-like system of internal mental representations possessing combinatorial syntax and compositional semantics.',
      source: 'Jerry Fodor, The Language of Thought (1975)',
    },
    {
      term: 'Informational Encapsulation',
      tradition: 'Modular Cognitive Architecture',
      meaning:
        'The architectural property whereby an input module cannot access beliefs, expectations, or encyclopedic knowledge stored in central cognitive systems during its computation.',
      source: 'Jerry Fodor, The Modularity of Mind (1983)',
    },
    {
      term: 'Isotropy & Quineanism',
      tradition: 'Central Cognition Theory',
      meaning:
        'Properties of non-modular central belief fixation: any belief in the web may in principle bear evidentially on any other (isotropy), and confirmation depends on global properties of the entire belief system (Quineanism).',
      source: 'Jerry Fodor, The Modularity of Mind (1983)',
    },
    {
      term: 'Autopoiesis',
      transliteration: 'auto (self) + poiesis (production)',
      tradition: 'Enactivism / Biology of Cognition',
      meaning:
        'Self-producing network of biochemical processes that continuously regenerates its own components and boundary, grounding biological autonomy and sense-making.',
      source: 'Humberto Maturana & Francisco Varela, Autopoiesis and Cognition (1980)',
    },
    {
      term: 'Sensorimotor Contingencies',
      tradition: 'Enactive Perception Theory',
      meaning:
        'Lawlike regularities governing how sensory stimulation systematically varies as a function of the perceiver’s own bodily movements.',
      source: 'J. Kevin O’Regan & Alva Noë (2001); Alva Noë, Action in Perception (2004)',
    },
    {
      term: 'Variational Free Energy',
      tradition: 'Predictive Processing / Active Inference',
      meaning:
        'An information-theoretic upper bound on sensory surprisal minimized by a generative model via perception (updating internal predictions) or action (sampling expected sensory states).',
      source: 'Karl Friston, Nature Reviews Neuroscience (2010)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Computational Foundations & Levels of Analysis',
      competency:
        'Distinguish classical symbol manipulation from connectionist networks and apply Marr’s three levels (computational, algorithmic, implementational) cleanly.',
      diagnosticCheck:
        'Can you classify a cognitive explanation into Marr’s three levels without confusing the abstract mathematical function with its step-by-step algorithm or physical hardware?',
    },
    {
      tier: 'Intermediate',
      focus: 'Modularity, Systematicity & Architectural Debates',
      competency:
        'Explain Fodor’s nine criteria for modularity (especially informational encapsulation), Pylyshyn’s cognitive penetrability, and the classicism-vs-connectionism systematicity debate.',
      diagnosticCheck:
        'Can you demonstrate why persistence of the Müller-Lyer illusion despite explicit knowledge supports informational encapsulation rather than domain specificity alone?',
    },
    {
      tier: 'Advanced',
      focus: '4E Cognition & Dynamical Alternatives',
      competency:
        'Evaluate embodied, embedded, enacted, and extended (4E) frameworks against intracranial representationalism, including Clark & Chalmers’s parity principle and van Gelder’s dynamical hypothesis.',
      diagnosticCheck:
        'Can you apply the "trust and glue" criteria to differentiate legitimate cognitive extension (Otto’s notebook) from mere causal tool use or cognitive bloat?',
    },
    {
      tier: 'Expert',
      focus: 'Predictive Processing, Enactive Synthesis & Grand Unification',
      competency:
        'Arbitrate whether Friston’s Free Energy Principle and hierarchical predictive coding vindicate internal Helmholtzian inference (Hohwy) or dissolve internal/external boundaries (Clark, Kirchhoff).',
      diagnosticCheck:
        'Can you explain how Markov blankets formally separate internal from external states while simultaneously mediating active inference across the agent-environment loop?',
    },
  ],
  coreConcepts: [
    {
      id: 'cogsci-marr-tri-level',
      name: 'Marr’s Tri-Level Hypothesis',
      tier: 'Basic',
      definition:
        'Any information-processing system must be understood at three distinct, complementary levels: computational theory, representation and algorithm, and hardware implementation.',
      mechanism:
        'The computational level specifies what function is computed and why it solves an ecological problem; the algorithmic level specifies data structures and transformation rules; the implementational level specifies physical neural or silicon realization.',
      primarySource: 'David Marr, Vision (1982), Ch. 1',
      recallAnchor: 'What/Why (Computational) -> How/Code (Algorithmic) -> Wetware/Hardware (Implementational).',
    },
    {
      id: 'cogsci-lot',
      name: 'Language of Thought (LOT) Hypothesis',
      tier: 'Basic',
      definition:
        'Thought occurs in a syntactically structured internal representational medium ("Mentalese") whose semantic content is determined compositionally by constituent symbols and combinatorial syntax.',
      mechanism:
        'Mental processes are causal sequences of tokened physical symbols sensitive to syntactic form, explaining how finitely bounded brains generate infinitely many structured thoughts.',
      primarySource: 'Jerry Fodor, The Language of Thought (1975)',
      recallAnchor: 'Productivity and systematicity require constituent structure: thinking "John loves Mary" entails the capacity to think "Mary loves John."',
    },
    {
      id: 'cogsci-modularity',
      name: 'Fodorian Modularity & Informational Encapsulation',
      tier: 'Intermediate',
      definition:
        'Peripheral perceptual and linguistic input systems are domain-specific, mandatory, fast, and informationally encapsulated modules, whereas central belief fixation is holistic and non-modular.',
      mechanism:
        'Because an input module cannot consult background beliefs during processing, perceptual outputs remain stable and fast even when central knowledge contradicts them (e.g., visual illusions).',
      primarySource: 'Jerry Fodor, The Modularity of Mind (1983)',
      recallAnchor: 'Encapsulation is the hallmark of modularity; knowing two lines are equal does not stop the Müller-Lyer illusion.',
    },
    {
      id: 'cogsci-systematicity',
      name: 'Connectionism vs. Classical Systematicity',
      tier: 'Intermediate',
      definition:
        'Connectionist networks process information via weighted activation vectors over distributed units, whereas Fodor & Pylyshyn argue genuine cognition exhibits systematicity requiring classical constituent structure.',
      mechanism:
        'Unless a connectionist architecture implements classical symbol-like compositional structure at a higher level (mere implementation), it allegedly fails to guarantee systematic generalization across grammatical roles.',
      primarySource: 'Fodor & Pylyshyn, "Connectionism and Cognitive Architecture" (1988)',
      recallAnchor: 'Fodor’s dilemma for connectionism: either it fails systematicity or it merely implements a classical symbolic architecture.',
    },
    {
      id: 'cogsci-extended-mind',
      name: 'Extended Mind & Parity Principle',
      tier: 'Advanced',
      definition:
        'Cognitive processes and mental states (such as dispositional beliefs) are not bounded by skin and skull when external artifacts play the same functional role as internal neural processes.',
      mechanism:
        'Under active externalism, if a coupled external resource is reliably available, automatically endorsed, and easily accessible ("trust and glue"), it constitutes part of the cognitive system.',
      primarySource: 'Andy Clark & David Chalmers, "The Extended Mind" (1998)',
      recallAnchor: 'Inga’s biological hippocampus vs. Otto’s notebook: functional parity underwrites extended belief.',
    },
    {
      id: 'cogsci-enactivism',
      name: 'Autopoietic & Sensorimotor Enactivism',
      tier: 'Advanced',
      definition:
        'Cognition is not the passive internal representation of a pregiven external world, but the active bringing forth of significance through an autonomous organism’s sensorimotor coupling with its environment.',
      mechanism:
        'Continuous feedback loops between bodily movement and sensory change enact perceptual presence without requiring complete inner pictorial models.',
      primarySource: 'Varela, Thompson & Rosch, The Embodied Mind (1991); Noë, Action in Perception (2004)',
      recallAnchor: 'Perception is not something that happens inside us; it is something we skillfully do.',
    },
    {
      id: 'cogsci-predictive-processing',
      name: 'Predictive Processing & Active Inference',
      tier: 'Expert',
      definition:
        'The brain acts as a hierarchical Bayesian prediction engine that continuously minimizes precision-weighted prediction error—and under Friston’s Free Energy Principle, unifies perception and action under variational free energy minimization.',
      mechanism:
        'Top-down generative models send predictions down cortical hierarchies while bottom-up pathways carry only residual prediction error; precision weighting acts as gain control, and active inference alters world states to fulfill predictions.',
      primarySource: 'Karl Friston (2010); Andy Clark, Surfing Uncertainty (2016)',
      recallAnchor: 'Minimize prediction error two ways: change your model (perception) or change the sensory stream by moving (action).',
    },
  ],
  conceptualChains: [
    {
      id: 'cogsci-chain-lot',
      title: 'From Linguistic Productivity to Classical Computationalism',
      arcSummary:
        'Traces why Fodor and Pylyshyn inferred an internal combinatorial syntax from behavioral regularities of human thought.',
      steps: [
        {
          stepNumber: 1,
          label: 'Poverty & Competence',
          thinkerOrText: 'Noam Chomsky, Aspects of the Theory of Syntax (1965)',
          claim: 'Human linguistic competence generates unbounded novel sentences from finite means, outstripping behaviorist stimulus-response reinforcement.',
          transitionWhy: 'Explaining unbounded generative capacity in language suggested an analogous generative rule system in thought itself.',
        },
        {
          stepNumber: 2,
          label: 'Representational Theory of Mind',
          thinkerOrText: 'Jerry Fodor, The Language of Thought (1975)',
          claim: 'Propositional attitudes are computational relations to inner tokened symbols in a combinatorial Language of Thought ("Mentalese").',
          transitionWhy: 'Turing-style formal computation shows how purely syntactic transitions can mirror semantic entailment without an inner homunculus.',
        },
        {
          stepNumber: 3,
          label: 'The Systematicity Challenge',
          thinkerOrText: 'Fodor & Pylyshyn (1988)',
          claim: 'Thought capacities come in structurally linked clusters (no thinker grasps "aRb" without grasping "bRa"), demanding classical constituent structure.',
          transitionWhy: 'Challenged subsymbolic connectionists either to capture systematicity natively (e.g., Smolensky’s tensor products) or serve as mere implementation.',
        },
      ],
    },
    {
      id: 'cogsci-chain-4e',
      title: 'From Disembodied GOFAI to 4E Cognition',
      arcSummary:
        'Follows the anti-Cartesian shift from skull-bound symbol crunching to situated, embodied, enacted, and extended minds.',
      steps: [
        {
          stepNumber: 1,
          label: 'The Frame Problem & Situatedness',
          thinkerOrText: 'Hubert Dreyfus (1972) & Rodney Brooks (1991)',
          claim: 'Decontextualized symbolic AI stalls on real-time relevance; embodied robots using subsumption architectures use "the world as its own best model."',
          transitionWhy: 'If bodily morphology and environmental structure offload computation, cognition is already embedded and embodied.',
        },
        {
          stepNumber: 2,
          label: 'Dynamical & Distributed Systems',
          thinkerOrText: 'Tim van Gelder (1995) & Edwin Hutchins (1995)',
          claim: 'Coupled differential equations (the Watt governor) and socio-technical navigation teams perform cognitive work without centralized symbolic plans.',
          transitionWhy: 'Once cognition spans coupled continuous loops and external artifacts, the skull boundary becomes theoretically arbitrary.',
        },
        {
          stepNumber: 3,
          label: 'Active Externalism & Enactivism',
          thinkerOrText: 'Clark & Chalmers (1998); Varela, Thompson & Rosch (1991)',
          claim: 'Coupled artifacts (Otto’s notebook) form extended cognitive loops, while enactivists reject representation-first metaphors in favor of autopoietic sense-making.',
          transitionWhy: 'Splits contemporary cognitive science between extended functionalists (retaining minimal action-oriented representations) and radical enactivists (Hutto & Myin).',
        },
      ],
    },
    {
      id: 'cogsci-chain-predictive',
      title: 'From Helmholtzian Inference to Active Inference',
      arcSummary:
        'Explains how 19th-century unconscious perceptual inference evolved into hierarchical predictive processing and the Free Energy Principle.',
      steps: [
        {
          stepNumber: 1,
          label: 'Inverse Optics Problem',
          thinkerOrText: 'Hermann von Helmholtz (1867); David Marr (1982)',
          claim: 'Retinal projections underdetermine 3D distal causes, forcing perception to reconstruct world states using prior constraints.',
          transitionWhy: 'Formalizing prior constraints probabilistically turns perception into approximate Bayesian inference.',
        },
        {
          stepNumber: 2,
          label: 'Hierarchical Predictive Coding',
          thinkerOrText: 'Rao & Ballard (1999); Karl Friston (2005)',
          claim: 'Cortical feedback sends predictions downward while feedforward axons transmit only unexpected residual prediction errors weighted by precision.',
          transitionWhy: 'Minimizing prediction error accounts for perception, attention (precision gain), and illusions within one cortical message-passing motif.',
        },
        {
          stepNumber: 3,
          label: 'Active Inference & Markov Blankets',
          thinkerOrText: 'Karl Friston (2010); Jakob Hohwy (2013) vs. Andy Clark (2016)',
          claim: 'Organisms resist thermodynamic dispersion by minimizing variational free energy across perception and motor action, bounded statistically by a Markov blanket.',
          transitionWhy: 'Triggers a fierce philosophical debate: does the Markov blanket isolate an inferential brain-in-a-vat (Hohwy) or dynamically couple brain, body, and world (Clark)?',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'cogsci-arg-systematicity',
      title: 'The Systematicity Argument for Classical Architecture',
      proponent: 'Jerry Fodor & Zenon Pylyshyn',
      sourceWork: '"Connectionism and Cognitive Architecture: A Critical Analysis" (Cognition, 1988)',
      premises: [
        'Human thought is empirically systematic: the ability to entertain certain thoughts (e.g., "John loves Mary") is intrinsically linked to the ability to entertain structurally related recombinations ("Mary loves John").',
        'A cognitive architecture explains systematicity non-accidentally only if mental representations possess combinatorial syntactic and semantic constituent structure, with structure-sensitive causal processes.',
        'Purely unstructured associationist or distributed connectionist networks lack genuine syntactic constituent structure unless they implement a classical symbolic architecture.',
      ],
      conclusion:
        'Therefore, either connectionism fails as a cognitive-level model of thought, or it succeeds only as an implementational level beneath a classical Language of Thought.',
      classicObjection:
        'Paul Smolensky (1988, 1990) argues that tensor product representations encode role-filler bindings in continuous vector spaces, yielding genuine subsymbolic compositionality without classical discrete symbol concatenation.',
      counterReply:
        'Fodor & McLaughlin (1990) reply that tensor product components are not genuinely causally active tokened constituents in transitions, or else if they are, Smolensky has simply reconstructed classical constituent structure inside vector algebra.',
    },
    {
      id: 'cogsci-arg-extended',
      title: 'The Parity Argument for the Extended Mind',
      proponent: 'Andy Clark & David Chalmers',
      sourceWork: '"The Extended Mind" (Analysis 58(1), 1998)',
      premises: [
        'Parity Principle: If a part of the world functions as a process which, were it done in the head, we would have no hesitation in recognizing as part of the cognitive process, then that part of the world is part of the cognitive process.',
        'Otto (with mild Alzheimer’s) relies on a constantly carried notebook in the exact functional role—reliable availability, automatic endorsement, easy accessibility—that Inga’s biological memory plays when navigating to MoMA on 53rd Street.',
        'Excluding Otto’s notebook solely because it lies outside biological skin privileges spatial location over functional role.',
      ],
      conclusion:
        'Therefore, cognitive processes and dispositional beliefs are not bounded by skin and skull; Otto believed MoMA was on 53rd Street even before consulting his notebook.',
      classicObjection:
        'Fred Adams & Kenneth Aizawa (2001, "The Bounds of Cognition") raise the coupling-constitution fallacy and the mark of the cognitive: biological memory involves intrinsic (non-derived) representations and distinctive psychophysical laws (e.g., primacy/recency, chunking), whereas notebook marks possess only derived conventional meaning.',
      counterReply:
        'Clark (2008, *Supersizing the Mind*) argues that extended cognition does not require intrinsic content in the artifact itself, only that the coupled brain-notebook loop satisfies the functional requirements of cognition, and that demanding intracranial marks begs the question against functionalism.',
    },
    {
      id: 'cogsci-arg-encapsulation',
      title: 'The Persistence-of-Illusion Argument for Input Modularity',
      proponent: 'Jerry Fodor',
      sourceWork: 'The Modularity of Mind (1983), Part III',
      premises: [
        'In the Müller-Lyer illusion, a subject explicitly knows and believes (having measured with a ruler) that the two horizontal shafts are equal in length.',
        'Despite this central belief, the visual perception of unequal length persists involuntarily and unchanged.',
        'If visual perceptual processing had unrestricted access to central encyclopedic knowledge (i.e., were cognitively penetrable), that knowledge would correct the perceptual output.',
      ],
      conclusion:
        'Therefore, early visual perceptual systems are informationally encapsulated modules insulated from central belief revision.',
      classicObjection:
        'Predictive coding theorists and New Look psychology proponents (e.g., Lupyan 2015) argue that top-down expectations, linguistic categories, and priors routinely penetrate perception (e.g., seeing ambiguous figures or color memory effects), challenging strict encapsulation.',
      counterReply:
        'Firestone & Scholl (2016, "Cognition does not affect perception") counter that putative top-down effects reflect pre-perceptual attention shifts, post-perceptual judgment bias, or peripheral task demands rather than genuine cognitive penetration of early vision.',
    },
  ],
  operationalAnalysis: {
    title: 'Architectural Diagnostic Protocol for Cognitive Explanations',
    purpose:
      'Systematically classify any proposed model of a mental capacity by Marr level, representational format, architectural boundary, and empirical falsifiability.',
    steps: [
      {
        phase: '1. Marr-Level Stratification',
        operation:
          'Separate the ecological problem being solved (computational), the data structures and transformation rules (algorithmic), and the physical substrate (implementational).',
        edgeCaseFailure:
          'Conflating an implementational property (e.g., neural firing rates or connectionist weights) with an algorithmic refutation of symbolic structure (Fodor’s implementation fallacy).',
      },
      {
        phase: '2. Representational Format Audit',
        operation:
          'Determine whether the model posits discrete combinatorial symbols (LOT), subsymbolic distributed vectors, modal perceptual simulators, or non-representational dynamical coupling.',
        edgeCaseFailure:
          'Assuming every dynamical correlation or causal covariance counts as a "representation" (stretching representation to triviality, as Ramsey warns).',
      },
      {
        phase: '3. Boundary & Encapsulation Test',
        operation:
          'Test whether the mechanism is cognitively penetrable by central beliefs (Fodor/Pylyshyn) and whether external props satisfy trust-and-glue coupling criteria rather than casual consultation.',
        edgeCaseFailure:
          'Cognitive bloat: counting the entire internet or an unread library book as part of one’s current beliefs merely because they are causally accessible.',
      },
      {
        phase: '4. Predictive vs. Enactive Arbitration',
        operation:
          'Evaluate whether error minimization is treated as internal Bayesian inference behind a skull-bound Markov blanket or as action-oriented control loops engaging environmental affordances.',
        edgeCaseFailure:
          'Treating "prediction" literally as propositional belief-guessing rather than subpersonal precision-weighted signal cancellation.',
      },
    ],
    workedCase: {
      scenario:
        'An expert bartender lines up uniquely shaped glasses in spatial order corresponding to drink orders on a noisy Friday night, cutting mental arithmetic errors in half.',
      diagnosis:
        'At Marr’s computational level, the task is ordered queue-management under working-memory limits. Algorithmically, the bartender offloads sequential memory into spatial order—a paradigm case of epistemic action (Kirsh & Maglio, 1994) and embedded/scaffolded cognition. Whether it qualifies as *extended* cognition depends on Clark & Chalmers’s coupling criteria: because the glasses are transient task props rather than a persistent, portable, self-endorsed memory store like Otto’s notebook, many theorists classify this as embedded/scaffolded cognition rather than a standing extended belief.',
    },
  },
  wisdomOutline: [
    'Marr’s three levels prevent category mistakes: computational goals, algorithmic representations, and neural hardware answer different "why" and "how" questions.',
    'Informational encapsulation—not mere domain specificity—is Fodor’s decisive criterion separating rigid input modules from holistic, Quinean central cognition.',
    'Fodor & Pylyshyn’s systematicity argument remains the sharpest test for any non-symbolic neural or vector-space cognitive model.',
    'The extended mind is not mere tool use: Clark & Chalmers require functional parity plus reliable, automatic, accessible coupling ("trust and glue").',
    'Radical enactivism denies that basic minds represent the world internally at all; sensorimotor mastery replaces inner pictorial reconstruction.',
    'Predictive processing turns perception upside down: feedforward pathways carry surprising prediction errors, while top-down priors synthesize expected input.',
    'Avoid the "coupling-constitution fallacy" (Adams & Aizawa): causal dependence on an artifact does not automatically make that artifact a constituent of cognition.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Syntax-Semantics & Structure-Sensitivity',
        mechanics:
          'From Turing machines to Fodor’s LOT, cognitive explanations bridge physical causality and rational normativity by encoding semantic relations into formal syntactic structure.',
      },
      {
        name: 'Boundary Contestation (Internalism vs. Externalism)',
        mechanics:
          'Whether through Putnam/Burge semantic externalism, Clark/Chalmers active externalism, or Markov blanket debates in predictive processing, cognitive science repeatedly asks where the mind stops.',
      },
      {
        name: 'Top-Down vs. Bottom-Up Architecture',
        mechanics:
          'Modularity insists on bottom-up encapsulation of perception; predictive processing reverses the flow so top-down generative priors explain away bottom-up sensory signals.',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'philosophy-of-mind',
        targetSuiteTitle: 'Philosophy of Mind',
        bridgeConcept: 'Functionalism & Multiple Realizability',
        structuralParallel:
          'Marr’s separation of computational/algorithmic levels from implementation generalizes Putnam’s functionalist insight that mental states are multiply realizable across physical substrates.',
      },
      {
        targetSuiteId: 'phenomenology',
        targetSuiteTitle: 'Phenomenology',
        bridgeConcept: 'Lifeworld & Embodied Intentionality',
        structuralParallel:
          'Varela, Thompson, and Noë explicitly draw on Merleau-Ponty’s *Phenomenology of Perception* to replace detached Cartesian observation with motor intentionality.',
      },
      {
        targetSuiteId: 'philosophy-of-ai',
        targetSuiteTitle: 'Philosophy of AI',
        bridgeConcept: 'Classical GOFAI vs. Subsymbolic Deep Learning',
        structuralParallel:
          'The cognitive science debate between Fodorian symbol systems and connectionist PDP networks directly parallels symbolic AI versus modern neural architectures.',
      },
      {
        targetSuiteId: 'neurophilosophy',
        targetSuiteTitle: 'Neurophilosophy',
        bridgeConcept: 'Cognitive Autonomy vs. Mechanistic Reduction',
        structuralParallel:
          'Marr’s autonomous computational/algorithmic levels clash with Bickle’s ruthless cellular reductionism while complementing Craver’s multilevel neural mechanisms.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'cogsci-dist-marr',
      trapName: 'Algorithmic-Implementational Conflation',
      confusedPair: 'Marr’s Algorithmic Level vs. Implementational Level',
      whySmartLearnersFallForIt:
        'Both describe "how" a system works rather than the abstract "what/why" goal, leading learners to treat neural firing or computer code as the same level.',
      exactDistinction:
        'The algorithmic level specifies representations and formal procedures (e.g., decimal vs. binary arithmetic), whereas the implementational level specifies the physical hardware realizing them (silicon gates vs. biological neurons).',
    },
    {
      id: 'cogsci-dist-modularity',
      trapName: 'Domain Specificity ≠ Encapsulation',
      confusedPair: 'Domain Specificity vs. Informational Encapsulation',
      whySmartLearnersFallForIt:
        'Both are features of Fodorian modules, so learners assume any specialized system (e.g., chess expertise or domain-specific reasoning) is modular in Fodor’s sense.',
      exactDistinction:
        'Domain specificity restricts *what inputs* a system processes; informational encapsulation restricts *what stored information* the system can access during processing—and Fodor calls encapsulation the essence of modularity.',
    },
    {
      id: 'cogsci-dist-extended',
      trapName: 'Embedded Scaffolding vs. Extended Constitution',
      confusedPair: 'Embedded Cognition vs. Extended Mind',
      whySmartLearnersFallForIt:
        'Both emphasize relying heavily on external tools, notebooks, or diagrams to solve cognitive tasks.',
      exactDistinction:
        'Embedded cognition merely claims external scaffolds causally *support* internal cranial cognition; the extended mind thesis makes the stronger ontological claim that tightly coupled external artifacts *constitute* part of the cognitive process itself.',
    },
    {
      id: 'cogsci-dist-enactivism',
      trapName: 'Radical Enactivism vs. Action-Oriented Representation',
      confusedPair: 'Radical Enactivism (Hutto & Myin) vs. Extended Functionalism (Clark)',
      whySmartLearnersFallForIt:
        'Both belong to "4E cognition" and reject classical detached armchair Cartesianism.',
      exactDistinction:
        'Clark’s extended functionalism retains internal and external mental representations (albeit action-oriented and frugal), whereas radical enactivism insists basic cognition is strictly non-representational and non-contentful.',
    },
    {
      id: 'cogsci-dist-pp',
      trapName: 'Prediction Error as Raw Sensory Input',
      confusedPair: 'Bottom-Up Feedforward Signal vs. Prediction Error',
      whySmartLearnersFallForIt:
        'In standard textbook neuroscience, ascending pathways simply carry raw sensory features from receptors upward.',
      exactDistinction:
        'In hierarchical predictive coding, ascending pathways carry only *prediction error*—the discrepancy between expected and actual signals—while expected features are suppressed ("explained away").',
    },
  ],
  questions: [
    // BASIC (Q1 - Q12)
    {
      id: 'cogsci-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Marr’s Tri-Level Framework',
      sourceAnchor: 'David Marr, Vision (1982), Ch. 1',
      stem: 'In David Marr’s tri-level framework, specifying the abstract mathematical mapping from inputs to outputs and the ecological goal of a task belongs to which level?',
      options: [
        'The algorithmic and representational level',
        'The computational theory level',
        'The hardware implementational level',
        'The subsymbolic connectionist level',
      ],
      correctIndex: 1,
      correctExplanation:
        'Marr defines the computational theory level as specifying what is computed, why it is appropriate, and the logic of the strategy mapping inputs to outputs.',
      distractorAnalysis: {
        0: {
          trapName: 'Level Shift',
          whyTempting: 'The algorithmic level uses mathematical procedures, so students confuse mathematical specification with algorithm design.',
          refutation: 'The algorithmic level specifies the particular representation (e.g., Arabic vs. binary numerals) and step-by-step transformation, whereas the computational level specifies the abstract function itself.',
        },
        2: {
          trapName: 'Substrate Confusion',
          whyTempting: 'Physical realizations also instantiate input-output mappings.',
          refutation: 'The implementational level addresses how representations and algorithms are physically realized in neurons or silicon.',
        },
        3: {
          trapName: 'Architecture Substitution',
          whyTempting: 'Connectionism is a cognitive architecture often contrasted with symbolic AI.',
          refutation: 'Connectionism is not one of Marr’s three levels; a connectionist network can itself be analyzed at computational, algorithmic, and implementational levels.',
        },
      },
    },
    {
      id: 'cogsci-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Language of Thought',
      sourceAnchor: 'Jerry Fodor, The Language of Thought (1975)',
      stem: 'Why does Jerry Fodor call the internal representational medium of classical cognitive science "Mentalese"?',
      options: [
        'Because human thoughts occur solely as subvocalized sentences in one’s native spoken language',
        'Because mental representations have a language-like combinatorial syntax and compositional semantics distinct from natural languages',
        'Because non-human animals possess spoken vocabularies prior to perceptual experience',
        'Because conscious introspection transparently translates neural spikes into English grammar',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fodor’s Language of Thought ("Mentalese") is an innate, non-natural internal symbolic system with syntactic structure and compositional semantics, shared even by pre-linguistic infants and some animals.',
      distractorAnalysis: {
        0: {
          trapName: 'Linguistic Determinism',
          whyTempting: 'People often experience inner speech when thinking consciously.',
          refutation: 'Fodor explicitly rejects the view that thinking is merely inner natural language; learning a natural language presupposes already having Mentalese to form hypotheses about word meanings.',
        },
        2: {
          trapName: 'Literal Language Conflation',
          whyTempting: 'Fodor uses animal and infant cognition as evidence for LOT.',
          refutation: 'Fodor argues pre-linguistic creatures have *internal* Mentalese representations, not spoken natural vocabularies.',
        },
        3: {
          trapName: 'Introspective Transparency Error',
          whyTempting: 'Mental states feel semantically meaningful to introspection.',
          refutation: 'Mentalese operates subpersonally as a computational medium; its syntactic rules are not read off directly by conscious introspection.',
        },
      },
    },
    {
      id: 'cogsci-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Turing Computation & Cognition',
      sourceAnchor: 'Zenon Pylyshyn, Computation and Cognition (1984)',
      stem: 'According to the classical computational theory of mind, what bridges physical causation and semantic rationality inside a cognitive system?',
      options: [
        'Quantum entanglement inside microtubules',
        'Eliminating all internal representations in favor of reflexes',
        'Direct telepathic acquaintance with Platonic universals',
        'Purely syntactic operations that mirror semantic relations between represented contents',
      ],
      correctIndex: 3,
      correctExplanation:
        'Following Turing, classical cognitive science explains how physical machines can think rationally: causal transitions depend on syntactic form, which is designed to track semantic validity (truth preservation).',
      distractorAnalysis: {
        0: {
          trapName: 'Orch-OR Crossover',
          whyTempting: 'Penrose and Hameroff invoke microtubule quantum effects for consciousness.',
          refutation: 'Classical computationalism relies on macro-level formal symbol manipulation, not quantum gravity in microtubules.',
        },
        1: {
          trapName: 'Behaviorist Collapse',
          whyTempting: 'Reflex arcs also link stimuli to responses physically.',
          refutation: 'Classical computationalism explicitly posits rich internal symbolic representations against behaviorism.',
        },
        2: {
          trapName: 'Non-Naturalist Retreat',
          whyTempting: 'Semantics involves abstract truth conditions.',
          refutation: 'Computationalism was introduced precisely to naturalize intentionality and inference without appealing to non-physical acquaintance.',
        },
      },
    },
    {
      id: 'cogsci-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Poverty of the Stimulus',
      sourceAnchor: 'Noam Chomsky, Aspects of the Theory of Syntax (1965)',
      stem: 'What does Noam Chomsky’s "poverty of the stimulus" argument aim to establish in cognitive science?',
      options: [
        'Children learn grammar solely through explicit parental correction and behavioral reinforcement',
        'Adult speakers have smaller vocabularies than behaviorist models predict',
        'Linguistic input received by infants underdetermines complex syntactic competence, implicating innate domain-specific constraints',
        'All human concepts are acquired by passive sensory association after birth',
      ],
      correctIndex: 2,
      correctExplanation:
        'Chomsky argued that the finite, noisy, and largely positive linguistic data children hear is insufficient for purely general induction to acquire hierarchical grammatical rules, pointing to innate Universal Grammar.',
      distractorAnalysis: {
        0: {
          trapName: 'Skinnerian Reversal',
          whyTempting: 'That describes B.F. Skinner’s *Verbal Behavior*, which Chomsky famously targeted.',
          refutation: 'Chomsky’s 1959 review and 1965 book directly refuted Skinner’s reinforcement account of language acquisition.',
        },
        1: {
          trapName: 'Vocabulary Red Herring',
          whyTempting: 'Words are part of language, and "poverty" sounds like scarcity.',
          refutation: 'The argument concerns abstract syntactic structure (e.g., auxiliary fronting, island constraints), not lexical size.',
        },
        3: {
          trapName: 'Blank-Slate Empiricism',
          whyTempting: 'Classical empiricism stresses sensory association.',
          refutation: 'Poverty of the stimulus is a rationalist nativist argument against tabula rasa empiricism.',
        },
      },
    },
    {
      id: 'cogsci-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Competence vs. Performance',
      sourceAnchor: 'Noam Chomsky, Aspects of the Theory of Syntax (1965)',
      stem: 'Why do cognitive scientists distinguish between linguistic "competence" and "performance"?',
      options: [
        'To distinguish written prose from spoken poetry',
        'To separate idealized underlying grammatical knowledge from real-time processing limits like memory lapses and slips of the tongue',
        'To argue that actual speech errors prove speakers lack mental grammar',
        'To replace psychological experiments with purely sociological surveys',
      ],
      correctIndex: 1,
      correctExplanation:
        'Competence denotes a speaker-hearer’s internalized system of grammatical rules, whereas performance denotes actual language use subject to memory bounds, attention, and fatigue.',
      distractorAnalysis: {
        0: {
          trapName: 'Literary Medium Confusion',
          whyTempting: 'Writing is more polished than casual speech.',
          refutation: 'Both writing and speaking are instances of performance reflecting underlying competence.',
        },
        2: {
          trapName: 'Error Over-Inference',
          whyTempting: 'Frequent false starts look ungrammatical.',
          refutation: 'The distinction exists precisely so performance glitches (like center-embedding limits) are not misdiagnosed as absence of grammatical competence.',
        },
        3: {
          trapName: 'Disciplinary Drift',
          whyTempting: 'Sociolinguistics studies speech communities.',
          refutation: 'Chomsky’s distinction focuses on individual cognitive psychology rather than sociological variation.',
        },
      },
    },
    {
      id: 'cogsci-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Connectionist Architectures',
      sourceAnchor: 'Rumelhart & McClelland, Parallel Distributed Processing (1986)',
      stem: 'Which property characterizes Parallel Distributed Processing (PDP) connectionist networks in contrast to classical symbolic rule systems?',
      options: [
        'Representations are distributed across patterns of weighted activation over simple interconnected units, enabling graceful degradation',
        'Knowledge is stored locally in explicit if-then production rules inside a central CPU',
        'Each individual concept must be encoded by a single dedicated "grandmother neuron"',
        'Networks cannot adjust their behavior through statistical exposure to training examples',
      ],
      correctIndex: 0,
      correctExplanation:
        'PDP models encode knowledge in connection weights and distributed activation vectors across many units, yielding content-addressable memory and graceful degradation under partial damage.',
      distractorAnalysis: {
        1: {
          trapName: 'GOFAI Confusion',
          whyTempting: 'Production systems (like ACT-R or Soar) are classic cognitive models.',
          refutation: 'Explicit if-then production rules inside a serial processor define classical symbolic AI, not PDP connectionism.',
        },
        2: {
          trapName: 'Localist Caricature',
          whyTempting: 'Some semantic networks use one node per concept.',
          refutation: 'Distributed PDP models explicitly distribute features across overlapping unit patterns rather than single localist nodes.',
        },
        3: {
          trapName: 'Anti-Learning Inversion',
          whyTempting: 'Classical nativism minimizes statistical learning.',
          refutation: 'Connectionist networks excel precisely at statistical weight adjustment (e.g., backpropagation or Hebbian learning) from training corpora.',
        },
      },
    },
    {
      id: 'cogsci-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Prototype Theory of Concepts',
      sourceAnchor: 'Eleanor Rosch (1973, 1975)',
      stem: 'What empirical finding led Eleanor Rosch to challenge the classical definition view of concepts (necessary and sufficient conditions)?',
      options: [
        'Subjects consistently exhibit typicality gradients (rating a robin as a better example of BIRD than an ostrich) and fuzzy category boundaries',
        'Subjects treat all members of a category like BIRD as equally representative instances',
        'Human languages contain no basic-level categories between superordinate and subordinate levels',
        'Concepts are strictly innate atomic symbols with zero internal structure',
      ],
      correctIndex: 0,
      correctExplanation:
        'Rosch demonstrated graded membership, typicality effects (robins verified faster as birds than penguins), and basic-level primacy, undermining classical all-or-nothing definitions.',
      distractorAnalysis: {
        1: {
          trapName: 'Classical Prediction Error',
          whyTempting: 'Under necessary-and-sufficient conditions, any member satisfying the definition is equally a member.',
          refutation: 'That is the exact classical prediction Rosch’s reaction-time and rating experiments refuted.',
        },
        2: {
          trapName: 'Basic-Level Inversion',
          whyTempting: 'Students forget which level Rosch found privileged.',
          refutation: 'Rosch specifically discovered that basic-level categories (e.g., "chair", "dog") are learned earliest and maximize cue validity.',
        },
        3: {
          trapName: 'Fodorian Atomism Shift',
          whyTempting: 'Fodor later defended conceptual atomism.',
          refutation: 'Fodor’s informational atomism rejects both classical definitions and prototype theory, whereas Rosch proposed structured prototype representations.',
        },
      },
    },
    {
      id: 'cogsci-q08',
      number: 8,
      tier: 'Basic',
      topic: '4E Cognition Overview',
      sourceAnchor: 'Newen, De Bruin & Gallagher, Oxford Handbook of 4E Cognition (2018)',
      stem: 'What do the "4Es" stand for in contemporary 4E cognitive science?',
      options: [
        'Empirical, Evolutionary, Epistemic, and Eliminative',
        'Encoded, Encapsulated, Emergent, and Explanatory',
        'Embodied, Embedded, Enacted, and Extended',
        'Experiential, Egocentric, Energetic, and Evaluative',
      ],
      correctIndex: 2,
      correctExplanation:
        '4E cognition groups four interrelated challenges to skull-bound disembodied cognitivism: Embodied, Embedded, Enacted, and Extended cognition.',
      distractorAnalysis: {
        0: {
          trapName: 'Philosophy of Science Buzzwords',
          whyTempting: 'All four terms appear in naturalistic philosophy.',
          refutation: 'None of those four defines the established 4E taxonomy in cognitive science.',
        },
        1: {
          trapName: 'Classical-Neuro Blend',
          whyTempting: 'Encapsulated and emergent are core CogSci terms.',
          refutation: 'Encapsulation belongs to Fodorian modularity, not the 4E coalition.',
        },
        3: {
          trapName: 'Phenomenological Guess',
          whyTempting: '4E overlaps with phenomenology.',
          refutation: 'The canonical four Es are Embodied, Embedded, Enacted, and Extended.',
        },
      },
    },
    {
      id: 'cogsci-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Subsumption Robotics',
      sourceAnchor: 'Rodney Brooks, "Intelligence Without Representation" (1991)',
      stem: 'What did Rodney Brooks mean by arguing that for situated mobile robots, "the world is its own best model"?',
      options: [
        'Robots should download complete 3D CAD maps of Earth before moving',
        'Instead of building heavy centralized symbolic world-models, simple layered sensorimotor circuits can sample the actual environment directly in real time',
        'Physical environments lack any stable causal structure',
        'Only human-level language models can navigate obstacle courses',
      ],
      correctIndex: 1,
      correctExplanation:
        'Brooks’s subsumption architecture bypassed centralized symbolic planning ("sense-model-plan-act") by coupling parallel behavior layers directly to continuous environmental sensing.',
      distractorAnalysis: {
        0: {
          trapName: 'Inverse Reading',
          whyTempting: 'CAD maps sound like accurate models of the world.',
          refutation: 'Brooks attacked internal map-building as slow, brittle, and redundant when the physical world itself remains continuously present to sensors.',
        },
        2: {
          trapName: 'Skeptical Misreading',
          whyTempting: 'Avoiding models might suggest the world is unknowable.',
          refutation: 'Brooks relied heavily on stable physical regularities in the world so robots would not have to duplicate them internally.',
        },
        3: {
          trapName: 'GOFAI/LLM Anachronism',
          whyTempting: 'Modern AI uses large internal models.',
          refutation: 'Brooks argued insect-level locomotion and obstacle avoidance require no symbolic or linguistic representations at all.',
        },
      },
    },
    {
      id: 'cogsci-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Distributed Cognition',
      sourceAnchor: 'Edwin Hutchins, Cognition in the Wild (1995)',
      stem: 'In Edwin Hutchins’s ethnographic study of naval navigation aboard the USS Palau, what is the primary unit of cognitive analysis?',
      options: [
        'The isolated frontal cortex of the ship’s captain',
        'Individual subconscious dreams of the helmsman',
        'A purely syntactic Lisp interpreter running on the ship’s radar',
        'The socio-technical system comprising multiple crew members, charts, alidades, and communication routines',
      ],
      correctIndex: 3,
      correctExplanation:
        'Hutchins’s distributed cognition treats computation as the propagation of representational states across a coordinated network of human actors and physical artifacts.',
      distractorAnalysis: {
        0: {
          trapName: 'Methodological Individualism',
          whyTempting: 'Traditional cognitive psychology locates cognition inside a single individual.',
          refutation: 'Hutchins showed no single crew member holds the whole navigation computation in their head; the team plus instruments computes the ship’s fix.',
        },
        1: {
          trapName: 'Psychoanalytic Intrusion',
          whyTempting: 'Unconscious processes occur in cognition.',
          refutation: 'Distributed cognition analyzes observable public representations and coordinated tool-mediated workflows.',
        },
        2: {
          trapName: 'GOFAI Projection',
          whyTempting: 'Hutchins uses Marr-inspired computational vocabulary.',
          refutation: 'The computation occurs across social interactions and physical tools like charts and bearing logs, not inside one software program.',
        },
      },
    },
    {
      id: 'cogsci-q11',
      number: 11,
      tier: 'Basic',
      topic: 'The Extended Mind',
      sourceAnchor: 'Andy Clark & David Chalmers, "The Extended Mind" (1998)',
      stem: 'In Clark and Chalmers’s thought experiment comparing Inga and Otto, what claim does Otto’s notebook illustrate?',
      options: [
        'Dispositional beliefs can be constituted partly by external artifacts when those artifacts satisfy functional parity with biological memory',
        'External tools can never play a role in rational belief formation',
        'Alzheimer’s disease destroys all capacity for semantic reference',
        'Inga lacks internal biological memory when navigating to the museum',
      ],
      correctIndex: 0,
      correctExplanation:
        'Because Otto’s notebook is constantly available, automatically endorsed, and reliably retrieved just like Inga’s biological memory, Clark and Chalmers argue Otto’s dispositional belief about MoMA’s address extends into his notebook.',
      distractorAnalysis: {
        1: {
          trapName: 'Internalist Denial',
          whyTempting: 'Common sense treats beliefs as strictly inside the skull.',
          refutation: 'Clark and Chalmers explicitly argue *against* this skull-bound intuition via the parity principle.',
        },
        2: {
          trapName: 'Pathology Exaggeration',
          whyTempting: 'Otto has mild memory loss.',
          refutation: 'Otto succeeds in navigating to MoMA precisely because he maintains semantic reference via his coupled notebook.',
        },
        3: {
          trapName: 'Character Swap',
          whyTempting: 'Two characters are easy to flip under speed reading.',
          refutation: 'Inga is the neurotypical character using internal biological memory; Otto uses the external notebook.',
        },
      },
    },
    {
      id: 'cogsci-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Helmholtzian Unconscious Inference',
      sourceAnchor: 'Hermann von Helmholtz, Treatise on Physiological Optics (1867)',
      stem: 'Why do contemporary Bayesian cognitive scientists frequently cite Hermann von Helmholtz as a philosophical precursor?',
      options: [
        'He defended Cartesian substance dualism against physiology',
        'He invented the backpropagation algorithm for deep neural networks',
        'He proved that visual illusions cannot occur in healthy humans',
        'He proposed that perception relies on rapid "unconscious inferences" combining ambiguous sensory cues with prior regularities',
      ],
      correctIndex: 3,
      correctExplanation:
        'Helmholtz recognized that retinal images underdetermine their 3D causes and proposed that the nervous system performs rapid unconscious inference using learned priors—the core intuition behind Bayesian brain models.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Materialist Swap',
          whyTempting: '19th-century thinkers sometimes defended vitalism or dualism.',
          refutation: 'Helmholtz was a staunch anti-vitalist physiologist and physicist.',
        },
        1: {
          trapName: 'Historical Anachronism',
          whyTempting: 'Backpropagation drives modern predictive networks.',
          refutation: 'Backpropagation was developed in the 1970s–1980s, a century after Helmholtz.',
        },
        2: {
          trapName: 'Infallibilist Error',
          whyTempting: 'Inference sounds accurate.',
          refutation: 'Helmholtz specifically explained visual illusions as natural byproducts of unconscious inferences operating under unusual cues.',
        },
      },
    },

    // INTERMEDIATE (Q13 - Q25)
    {
      id: 'cogsci-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Fodorian Modularity',
      sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983)',
      stem: 'Which feature does Jerry Fodor identify as the single most essential hallmark of a cognitive module, exemplified by the persistence of the Müller-Lyer illusion?',
      options: [
        'Unlimited global isotropy',
        'Conscious voluntary control',
        'Informational encapsulation',
        'Quinean confirmation holism',
      ],
      correctIndex: 2,
      correctExplanation:
        'While Fodor lists nine diagnostic features of modules, he insists informational encapsulation—an input system’s inability to access central beliefs during computation—is the decisive core.',
      distractorAnalysis: {
        0: {
          trapName: 'Central-System Flip',
          whyTempting: 'Isotropy appears prominently in *The Modularity of Mind*.',
          refutation: 'Fodor assigns isotropy to *non-modular* central belief systems, which is why he is pessimistic about a computational theory of central thought.',
        },
        1: {
          trapName: 'Mandatory-Voluntary Inversion',
          whyTempting: 'Agency feels central to mind.',
          refutation: 'Modules are *mandatory* (automatic and involuntary), not subject to conscious voluntary override.',
        },
        3: {
          trapName: 'Holism Intrusion',
          whyTempting: 'Quineanism is also discussed in the same 1983 book.',
          refutation: 'Quineanism characterizes global, unencapsulated central systems, the exact opposite of modularity.',
        },
      },
    },
    {
      id: 'cogsci-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Fodor’s First Law of the Nonexistence of Cognitive Science',
      sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), Part IV',
      stem: 'What motivated Fodor’s pessimistic "First Law of the Nonexistence of Cognitive Science" regarding central systems (such as scientific reasoning and belief fixation)?',
      options: [
        'Central systems are too fast to be measured by EEG',
        'Central belief fixation is isotropic and Quinean, making it globally context-sensitive and resistant to local computational tractability',
        'Central cognition relies entirely on peripheral spinal reflexes',
        'No language of thought exists for propositional attitudes',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because any background belief can become relevant to confirming a hypothesis (isotropy) and simplicity/conservatism are global properties (Quineanism), Fodor argued central cognition resists modular computational modeling.',
      distractorAnalysis: {
        0: {
          trapName: 'Measurement Red Herring',
          whyTempting: 'Timing limits affect neuroscience.',
          refutation: 'Fodor’s skepticism was computational and architectural (the frame problem), not an instrumentation problem.',
        },
        2: {
          trapName: 'Peripheral Reduction',
          whyTempting: 'Reflexes are simple and non-cognitive.',
          refutation: 'Fodor considered peripheral modules tractable and central cognition the intractable mystery.',
        },
        3: {
          trapName: 'Self-Contradiction',
          whyTempting: 'Skepticism about CogSci might sound like skepticism about LOT.',
          refutation: 'Fodor remained committed to LOT for propositional attitudes while doubting we could algorithmically capture global relevance.',
        },
      },
    },
    {
      id: 'cogsci-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Cognitive Penetrability',
      sourceAnchor: 'Zenon Pylyshyn (1984, 1999); Firestone & Scholl (2016)',
      stem: 'What does it mean for a perceptual process to be "cognitively impenetrable"?',
      options: [
        'Its internal computations cannot be altered in a semantically coherent way by the perceiver’s beliefs, desires, or goals',
        'It cannot be damaged by traumatic brain injury',
        'It produces representations that are entirely unconscious and unreportable',
        'It operates exclusively on linguistic propositions rather than sensory arrays',
      ],
      correctIndex: 0,
      correctExplanation:
        'Cognitive impenetrability means the functional architecture of early perception does not adjust its internal inferences in light of what the subject believes or desires (distinct from merely shifting spatial attention).',
      distractorAnalysis: {
        1: {
          trapName: 'Physical Hardiness Misreading',
          whyTempting: '"Impenetrable" sounds like physical invulnerability.',
          refutation: 'Modules exhibit characteristic neural breakdown patterns when damaged; impenetrability refers to informational insulation from central cognition.',
        },
        2: {
          trapName: 'Output-Internal Confusion',
          whyTempting: 'Fodor calls modular intermediate computations inaccessible.',
          refutation: 'Modular *outputs* (like seeing edges or hearing words) are typically consciously reportable; impenetrability concerns whether *beliefs* alter perceptual computation.',
        },
        3: {
          trapName: 'Format Inversion',
          whyTempting: 'Language modules process linguistic inputs.',
          refutation: 'Early vision is cognitively impenetrable yet operates over iconic/spatial sensory representations, not propositions.',
        },
      },
    },
    {
      id: 'cogsci-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Systematicity Debate',
      sourceAnchor: 'Fodor & Pylyshyn, Cognition (1988)',
      stem: 'How do Fodor and Pylyshyn respond to a connectionist network that successfully mimics human systematicity by implementing a classical symbol-processing architecture?',
      options: [
        'They concede that classical cognitive science has been refuted',
        'They abandon combinatorial semantics in favor of pure behaviorism',
        'They claim systematicity occurs only in formal mathematics, never in natural thought',
        'They argue that such a network operates at Marr’s implementational level and therefore supports rather than replaces the classical computational paradigm',
      ],
      correctIndex: 3,
      correctExplanation:
        'Fodor and Pylyshyn grant that neural networks physically implement cognition; their point is that if a network achieves systematicity only by implementing constituent structure, classicalism remains the true cognitive-level architecture.',
      distractorAnalysis: {
        0: {
          trapName: 'Concession Reversal',
          whyTempting: 'If a network works, it looks like a win for connectionism.',
          refutation: 'Their central dilemma targets connectionism *as an alternative cognitive architecture*, not as neural hardware implementation.',
        },
        1: {
          trapName: 'Dialectical Inversion',
          whyTempting: 'Both behaviorism and associationism lack inner syntax.',
          refutation: 'Fodor and Pylyshyn champion combinatorial semantics against associationism.',
        },
        2: {
          trapName: 'Scope Shrinkage',
          whyTempting: 'Logic and math are paradigm systematic domains.',
          refutation: 'Fodor and Pylyshyn emphasize everyday empirical thought ("John loves the girl") as pervasive proof of systematicity.',
        },
      },
    },
    {
      id: 'cogsci-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Massive Modularity',
      sourceAnchor: 'Cosmides & Tooby (1994); Carruthers (2006) vs. Fodor (2000)',
      stem: 'How does evolutionary psychology’s "massive modularity" thesis (Cosmides & Tooby, Carruthers) differ from Jerry Fodor’s original 1983 modularity framework?',
      options: [
        'Massive modularity denies that vision or language are modular',
        'Fodor originally claimed that 100% of human cognition is encapsulated',
        'Massive modularity insists the brain is a single blank-slate general-purpose learner',
        'Massive modularity proposes that the entire mind—including central reasoning, social exchange, and theory of mind—consists of evolved domain-specific modules',
      ],
      correctIndex: 3,
      correctExplanation:
        'Fodor restricted modularity to peripheral input systems and held central cognition to be holistic and non-modular; massive modularity theorists extend modular specialization (with relaxed encapsulation) across central reasoning.',
      distractorAnalysis: {
        0: {
          trapName: 'Peripheral Subtraction',
          whyTempting: 'Revisionist theories often reject older examples.',
          refutation: 'Massive modularists retain perceptual/linguistic modules and add central evolved modules like cheater detection.',
        },
        1: {
          trapName: 'Fodor Misattribution',
          whyTempting: 'Fodor wrote the classic book on modularity.',
          refutation: 'Fodor fiercely attacked massive modularity in *The Mind Doesn’t Work That Way* (2000), arguing central modules would still face the global relevance problem.',
        },
        2: {
          trapName: 'Standard Social Science Model Flip',
          whyTempting: 'General-purpose learning is often contrasted with modularity.',
          refutation: 'Cosmides and Tooby explicitly attacked the "blank-slate" general-purpose mind as evolutionarily implausible.',
        },
      },
    },
    {
      id: 'cogsci-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Compositionality & Prototype Theory',
      sourceAnchor: 'Fodor & Lepore (1996); Jerry Fodor, Concepts (1998)',
      stem: 'Why does Jerry Fodor cite the compound concept "PET FISH" as a decisive problem for prototype theories of concepts?',
      options: [
        'Because nobody can visualize a goldfish in a bowl',
        'Because the prototype of PET FISH (e.g., guppy/goldfish) is not a straightforward compositional function of the prototypes of PET (dog/cat) and FISH (trout/salmon)',
        'Because prototypes can only represent abstract mathematical objects',
        'Because dogs and fish cannot both be kept in domestic homes',
      ],
      correctIndex: 1,
      correctExplanation:
        'A typical pet is furry and warm (dog/cat), and a typical fish is large, gray, and edible (trout), yet a typical pet fish is small and brightly colored (goldfish); thus prototypes fail standard semantic compositionality.',
      distractorAnalysis: {
        0: {
          trapName: 'Imagery Denial',
          whyTempting: 'Prototypes are often linked to mental imagery.',
          refutation: 'The problem is precisely that people *do* have a vivid prototype of pet fish that does not derive compositionally from the constituent prototypes.',
        },
        2: {
          trapName: 'Abstraction Inversion',
          whyTempting: 'Formal logic handles abstract terms easily.',
          refutation: 'Prototypes handle concrete perceptual categories best and struggle with abstract or compositional ones.',
        },
        3: {
          trapName: 'Empirical Irrelevance',
          whyTempting: 'The example mentions domestic animals.',
          refutation: 'Fodor’s point is semantic/architectural compositionality, not domestic pet-keeping facts.',
        },
      },
    },
    {
      id: 'cogsci-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Perceptual Symbol Systems',
      sourceAnchor: 'Lawrence Barsalou, Behavioral and Brain Sciences (1999)',
      stem: 'How does Lawrence Barsalou’s Perceptual Symbol Systems (PSS) theory differ from classical amodal theories of conceptual representation?',
      options: [
        'PSS rejects all internal mental concepts and eliminates memory',
        'PSS holds that concepts are modal neural reactivations ("simulators") grounded in sensorimotor and introspective brain areas rather than arbitrary amodal symbols',
        'PSS restricts concepts strictly to auditory speech waveforms',
        'PSS claims visual areas play zero role in semantic comprehension',
      ],
      correctIndex: 1,
      correctExplanation:
        'Against classical amodal, arbitrary symbol lists, Barsalou argues concepts reuse modality-specific perceptual, motor, and introspective states as dynamic simulators capable of productive simulation.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Representational Overreach',
          whyTempting: 'Embodied theories are often lumped with anti-representationalism.',
          refutation: 'Barsalou explicitly defends *perceptual symbols* and productivity via simulation, rather than eliminating representation.',
        },
        2: {
          trapName: 'Single-Modality Collapse',
          whyTempting: 'Speech is a prominent cognitive modality.',
          refutation: 'PSS spans vision, audition, somatosensation, motor action, and internal affect/introspection.',
        },
        3: {
          trapName: 'Amodal Reversal',
          whyTempting: 'Traditional semantic memory models separate sensory cortex from amodal hubs.',
          refutation: 'PSS specifically predicts and relies on sensorimotor activation during conceptual tasks.',
        },
      },
    },
    {
      id: 'cogsci-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Trust & Glue Criteria',
      sourceAnchor: 'Andy Clark & David Chalmers (1998); Andy Clark, Supersizing the Mind (2008)',
      stem: 'Which set of criteria ("trust and glue") do Clark and Chalmers propose to prevent Otto’s notebook case from collapsing into absurd "cognitive bloat"?',
      options: [
        'The external resource must be manufactured from silicon and connected via Wi-Fi',
        'The resource must be consciously memorized verbatim before any use',
        'Constant reliable availability, automatic uncritical endorsement upon retrieval, and easy accessibility (plus past endorsement)',
        'The user must hold a philosophical degree in externalism',
      ],
      correctIndex: 2,
      correctExplanation:
        'To block arbitrary items like unread encyclopedias from counting as one’s beliefs, Clark & Chalmers require reliable availability, direct accessibility, and automatic endorsement (trust).',
      distractorAnalysis: {
        0: {
          trapName: 'Tech-Fixation',
          whyTempting: 'Modern extended mind examples often mention smartphones.',
          refutation: 'Otto’s classic example uses a paper notebook; substrate material is irrelevant under functionalism.',
        },
        1: {
          trapName: 'Internalization Demand',
          whyTempting: 'Memorization guarantees biological storage.',
          refutation: 'Demanding prior biological memorization defeats the whole point of extended external storage.',
        },
        3: {
          trapName: 'Reflective Over-Intellectualization',
          whyTempting: 'Endorsement sounds like theoretical reflection.',
          refutation: 'Automatic endorsement is an unreflective functional disposition, not explicit philosophical theory.',
        },
      },
    },
    {
      id: 'cogsci-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Epistemic vs. Pragmatic Action',
      sourceAnchor: 'David Kirsh & Paul Maglio, "On Distinguishing Epistemic from Pragmatic Action" (Cognitive Science, 1994)',
      stem: 'In Kirsh and Maglio’s study of expert Tetris players rotating falling blocks rapidly on-screen, what makes those rotations "epistemic actions"?',
      options: [
        'They alter the external environment physically to simplify computation, uncover information, or reduce internal mental workload rather than directly advancing the physical goal',
        'They directly score points regardless of where the block lands',
        'They occur only after the game has ended',
        'They prove humans lack any spatial working memory',
      ],
      correctIndex: 0,
      correctExplanation:
        'Whereas pragmatic actions bring an agent physically closer to a goal, epistemic actions manipulate the external world (like rotating Tetris pieces visually) to offload internal mental rotation and speed recognition.',
      distractorAnalysis: {
        1: {
          trapName: 'Pragmatic Misclassification',
          whyTempting: 'Moving pieces is part of playing Tetris.',
          refutation: 'Extra exploratory rotations do not move the piece into its final slot; they serve an informational/computational purpose.',
        },
        2: {
          trapName: 'Post-Hoc Timing Error',
          whyTempting: '"Epistemic" can sound reflective.',
          refutation: 'Epistemic actions occur rapidly online in the middle of sensorimotor performance.',
        },
        3: {
          trapName: 'All-or-Nothing Inference',
          whyTempting: 'Offloading suggests limits on internal capacity.',
          refutation: 'Offloading optimizes bounded internal spatial rotation; it does not imply humans lack spatial working memory altogether.',
        },
      },
    },
    {
      id: 'cogsci-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Dynamical Systems Hypothesis',
      sourceAnchor: 'Tim van Gelder, "What Might Cognition Be, If Not Computation?" (1995)',
      stem: 'Why does Tim van Gelder use James Watt’s centrifugal flyball governor as a paradigm metaphor against computational cognitive science?',
      options: [
        'Because the Watt governor executes an internal symbolic lookup table to regulate steam pressure',
        'Because steam engines have phenomenal consciousness',
        'Because the governor achieves continuous real-time control through coupled differential-equation dynamics without discrete symbolic representations or sequential steps',
        'Because biological brains run exclusively on mechanical hydraulics',
      ],
      correctIndex: 2,
      correctExplanation:
        'Van Gelder argues that the Watt governor solves a complex control problem via continuous mutual coupling of arm angle and engine speed—illustrating how dynamical systems can model cognition without discrete representations or algorithms.',
      distractorAnalysis: {
        0: {
          trapName: 'Computational Re-Projection',
          whyTempting: 'One could simulate the governor on a digital computer.',
          refutation: 'Van Gelder’s whole contrast is between a digital computational controller (measure speed, compute angle, adjust valve) and the non-computational continuous physical coupling of the governor.',
        },
        1: {
          trapName: 'Panpsychist Leap',
          whyTempting: 'Philosophy of mind often debates consciousness.',
          refutation: 'Van Gelder’s argument concerns cognitive architecture and control, not phenomenal consciousness.',
        },
        3: {
          trapName: 'Literal Substrate Fallacy',
          whyTempting: 'Cartesian physiology used hydraulic animal spirits.',
          refutation: 'The governor is a mathematical exemplar of dynamical coupling, not a claim about neural fluid mechanics.',
        },
      },
    },
    {
      id: 'cogsci-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Enactivism vs. Cognitivism',
      sourceAnchor: 'Francisco Varela, Evan Thompson & Eleanor Rosch, The Embodied Mind (1991)',
      stem: 'In *The Embodied Mind*, what core assumption of both classical cognitivism and connectionism do Varela, Thompson, and Rosch reject?',
      options: [
        'That organisms possess nervous systems',
        'That cognition consists primarily in recovering and internally representing a pregiven, observer-independent external world',
        'That perception depends on movement',
        'That biological organisms are thermodynamically open systems',
      ],
      correctIndex: 1,
      correctExplanation:
        'Enactivism rejects the "representationist" premise shared by classical AI and standard connectionism: rather than mirroring a pregiven world, an autonomous embodied agent brings forth a domain of significance ("enaction") through structural coupling.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Biology Distortion',
          whyTempting: 'Critiquing neurocentrism can be misread as ignoring brains.',
          refutation: 'Varela was a neurobiologist; enactivism embeds the nervous system inside whole-organism sensorimotor loops.',
        },
        2: {
          trapName: 'Position Inversion',
          whyTempting: 'Standard cognitivism treats perception as passive input.',
          refutation: 'Movement-dependent perception is a core *thesis* of enactivism, not what it rejects.',
        },
        3: {
          trapName: 'Autopoietic Contradiction',
          whyTempting: 'Autopoiesis sounds self-enclosed.',
          refutation: 'Autopoietic systems are operationally closed in organization yet thermodynamically open to matter and energy exchange.',
        },
      },
    },
    {
      id: 'cogsci-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Sensorimotor Contingency Theory',
      sourceAnchor: 'Alva Noë, Action in Perception (2004)',
      stem: 'How does Alva Noë explain why we experience a solid tomato as having a full 3D back side even though only its front surface projects onto our retinas?',
      options: [
        'The brain renders a complete high-resolution 3D virtual reality model inside visual cortex',
        'Retinal photoreceptors physically wrap around distant objects',
        'Tactile illusions trick us into thinking flat pictures are spherical',
        'The tomato’s unseen back is present to perception as an implicit practical mastery of how its appearance would change if we moved around it',
      ],
      correctIndex: 3,
      correctExplanation:
        'On Noë’s sensorimotor enactive view ("perceptual presence as absence"), we implicitly grasp sensorimotor contingencies: moving left or turning the tomato systematically brings its hidden profiles into view.',
      distractorAnalysis: {
        0: {
          trapName: 'Internal Snapshot Myth',
          whyTempting: 'Representationalism explains fullness via complete internal 3D reconstruction.',
          refutation: 'Noë rejects internal 3D completeness as the "snapshot fallacy," pointing to change blindness and inattentional blindness.',
        },
        1: {
          trapName: 'Absurd Optics',
          whyTempting: 'None—purely literal distortion of projection.',
          refutation: 'Light travels from the facing surface only; perceptual access to the back comes through counterfactual sensorimotor skill.',
        },
        2: {
          trapName: 'Illusion Reduction',
          whyTempting: 'Perception exceeds retinal projection.',
          refutation: 'Perceiving a 3D tomato’s volume is veridical perceptual presence, not an illusion.',
        },
      },
    },
    {
      id: 'cogsci-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Cognitive Load & Core Cognition',
      sourceAnchor: 'Susan Carey, The Origin of Concepts (2009)',
      stem: 'In Susan Carey’s developmental cognitive science, how do humans acquire genuinely novel scientific or mathematical concepts (like rational numbers) that exceed innate "core cognition"?',
      options: [
        'Through "Quinean bootstrapping," where placeholder linguistic/symbolic structures are mapped onto core cognitive systems via modeling and analogy',
        'Purely by innate maturation of Fodorian atomic concepts without cultural symbols',
        'By resetting all core cognition systems at age seven',
        'Through passive classical conditioning of retinal neurons',
      ],
      correctIndex: 0,
      correctExplanation:
        'Carey argues that while infants start with innate core cognition (object permanence, approximate number, agency), conceptual revolutions occur via Quinean bootstrapping—using interrelated external symbol placeholders interpreted through modeling processes.',
      distractorAnalysis: {
        1: {
          trapName: 'Radical Fodorian Nativism',
          whyTempting: 'Carey embraces innate core cognition, like Fodor.',
          refutation: 'Unlike Fodor’s radical concept nativism (which denies genuine new primitive concepts can be learned), Carey defends conceptual discontinuity created via bootstrapping.',
        },
        2: {
          trapName: 'Piagetian Stage Caricature',
          whyTempting: 'Developmental psychology mentions stage shifts around age 7.',
          refutation: 'Core cognition persists throughout adulthood alongside newly bootstrapped conceptual systems.',
        },
        3: {
          trapName: 'Empiricist Collapse',
          whyTempting: 'Learning relies on experience.',
          refutation: 'Carey rejects pure associationist empiricism as unable to account for either core cognition or conceptual leaps.',
        },
      },
    },

    // ADVANCED (Q26 - Q38)
    {
      id: 'cogsci-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Coupling-Constitution Fallacy',
      sourceAnchor: 'Fred Adams & Kenneth Aizawa, The Bounds of Cognition (2008)',
      stem: 'What is Adams and Aizawa’s "coupling-constitution fallacy" objection to the Extended Mind thesis?',
      options: [
        'Arguing that biological brains cannot couple causally with physical pens or paper',
        'Claiming that derived intentionality never exists in human artifacts',
        'Confusing Otto’s notebook with Inga’s biological hippocampus',
        'Inferring from the fact that an external object X is tightly causally coupled to cognitive process Y that X is therefore a constitutive part of Y',
      ],
      correctIndex: 3,
      correctExplanation:
        'Adams and Aizawa object that mere causal coupling (like a thermostat or a pencil interacting with a mathematician) does not make the external object a *constituent* of cognition without independent "marks of the cognitive" (non-derived content).',
      distractorAnalysis: {
        0: {
          trapName: 'Interaction Denial',
          whyTempting: 'Critics of externalism might deny external interaction.',
          refutation: 'Adams and Aizawa freely grant intense causal coupling; they dispute the ontological jump from coupling to constitution.',
        },
        1: {
          trapName: 'Intentionality Inversion',
          whyTempting: 'Derived vs. non-derived intentionality is their second pillar.',
          refutation: 'They assert artifacts *do* have derived intentionality, whereas genuine cognitive states require intrinsic (non-derived) content inside the brain.',
        },
        2: {
          trapName: 'Case Confusion',
          whyTempting: 'Both characters anchor the debate.',
          refutation: 'Adams and Aizawa criticize Clark & Chalmers’s inference about Otto, without confusing Otto and Inga.',
        },
      },
    },
    {
      id: 'cogsci-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Mark of the Cognitive',
      sourceAnchor: 'Mark Rowlands (2010); Adams & Aizawa (2001); Andy Clark (2010)',
      stem: 'How does Andy Clark respond to Adams and Aizawa’s demand that any constituent of cognition must bear "non-derived (intrinsic) content"?',
      options: [
        'By conceding that Otto’s notebook is purely non-cognitive',
        'By proving that ink on paper has intrinsic biological intentionality',
        'By arguing that a cognitive system as a whole may deploy mixtures of intrinsic and conventionally encoded external symbols without every sub-component carrying non-derived content',
        'By abandoning functionalism in favor of Cartesian dualism',
      ],
      correctIndex: 2,
      correctExplanation:
        'Clark argues that just as internal neural networks manipulate syntax or arbitrary intermediate flags lacking full intrinsic propositional content on their own, an extended system can integrate conventional notebook marks into genuine cognitive processes.',
      distractorAnalysis: {
        0: {
          trapName: 'Premature Surrender',
          whyTempting: 'The objection is influential.',
          refutation: 'Clark vigorously defends Otto’s notebook as part of an extended belief system.',
        },
        1: {
          trapName: 'Absurd Semantic Claim',
          whyTempting: 'Defending notebook cognition might seem to require intrinsic ink content.',
          refutation: 'Clark grants that notebook marks carry derived content while denying every piece of a cognitive loop must itself be intrinsically intentional.',
        },
        3: {
          trapName: 'Metaphysical Flip',
          whyTempting: 'Clark opposes neuro-chauvinism.',
          refutation: 'Clark’s extended mind thesis is grounded directly in wide functionalism, not dualism.',
        },
      },
    },
    {
      id: 'cogsci-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Radical Enactivism vs. Minimal Representation',
      sourceAnchor: 'Daniel Hutto & Erik Myin, Radicalizing Enactivism (2013)',
      stem: 'What is the "Hard Problem of Content" formulated by Daniel Hutto and Erik Myin to motivate Radical Enactive Cognition (REC)?',
      options: [
        'Explaining how purely natural causal covariance or biological function can generate truth-evaluable semantic content in basic minds without social-linguistic practices',
        'Explaining why consciousness feels red rather than green',
        'Calculating the total number of cortical synapses in *C. elegans*',
        'Translating Mentalese into Python source code',
      ],
      correctIndex: 0,
      correctExplanation:
        'Hutto and Myin argue that informational covariance ("smoke means fire") does not suffice for truth-conditional semantic content; therefore basic minds interact dynamically without internal representations, while contentful cognition arises only through socio-linguistic scaffolding.',
      distractorAnalysis: {
        1: {
          trapName: 'Chalmers Hard Problem Confusion',
          whyTempting: 'The phrase "Hard Problem" echoes David Chalmers.',
          refutation: 'Chalmers’s Hard Problem concerns phenomenal consciousness; Hutto and Myin explicitly coin the "Hard Problem of Content" for naturalistic representation.',
        },
        2: {
          trapName: 'Empirical Counting Error',
          whyTempting: 'Connectomics studies simple organisms.',
          refutation: 'The Hard Problem of Content is a conceptual problem about naturalizing semantic truth-conditions, not synapse counting.',
        },
        3: {
          trapName: 'GOFAI Engineering Trap',
          whyTempting: 'Software implements formal syntax.',
          refutation: 'REC rejects Mentalese altogether for basic sensorimotor cognition.',
        },
      },
    },
    {
      id: 'cogsci-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Ramsey’s Job Description Challenge',
      sourceAnchor: 'William Ramsey, Representation Reconsidered (2007)',
      stem: 'What does William Ramsey’s "job description challenge" demand of any cognitive theory that posits internal mental representations?',
      options: [
        'That every representation must be consciously visualized as a mental photograph',
        'That cognitive scientists restrict representation talk exclusively to spoken human sentences',
        'That the theory specify an explanatory role genuinely performed *as a representation* (serving as a stand-in or structural model), rather than mere causal relaying or covariance',
        'That neural networks achieve 100% accuracy on ImageNet',
      ],
      correctIndex: 2,
      correctExplanation:
        'Ramsey warns that calling any reliable causal detector ("receptor") a representation trivializes the concept; a genuine representation must earn its explanatory keep by functioning as a stand-in or structural map used by the system.',
      distractorAnalysis: {
        0: {
          trapName: 'Pictorial Fallacy',
          whyTempting: 'Images are obvious stand-ins.',
          refutation: 'Ramsey allows non-pictorial symbolic and structural ("S-representation") models, provided they play a genuinely representational functional role.',
        },
        1: {
          trapName: 'Linguistic Chauvinism',
          whyTempting: 'Public sentences are paradigmatic representations.',
          refutation: 'Ramsey’s target is over-loose subpersonal "receptor" representations in neuroscience, not denying non-linguistic internal models altogether.',
        },
        3: {
          trapName: 'Benchmark Irrelevance',
          whyTempting: 'Deep learning uses representation learning.',
          refutation: 'Ramsey’s challenge is a philosophical criterion of explanatory utility, not a classification benchmark.',
        },
      },
    },
    {
      id: 'cogsci-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Firestone & Scholl Critique of Top-Down Perception',
      sourceAnchor: 'Chaz Firestone & Brian Scholl, "Cognition does not affect perception" (BBS, 2016)',
      stem: 'Which pitfall do Firestone and Scholl identify across many studies claiming that high-level beliefs or desires alter what we literally see?',
      options: [
        'Subjects in psychology labs systematically lie about their ages',
        'Conflating genuine changes in early visual perception with post-perceptual judgment biases, memory distortions, or pre-perceptual shifts in spatial attention',
        'Using digital monitors instead of oil paintings',
        'Failure to administer fMRI scans during every trial',
      ],
      correctIndex: 1,
      correctExplanation:
        'Firestone and Scholl argue that putative "top-down" effects (e.g., backpacks making hills look steeper, or race priming color) typically reflect response bias, memory effects, or attention deployment—leaving core visual modularity intact.',
      distractorAnalysis: {
        0: {
          trapName: 'Trivial Methodology Error',
          whyTempting: 'Demand characteristics appear in their critique.',
          refutation: 'Task demands bias *reporting* or *judgment*, not demographic honesty about age.',
        },
        2: {
          trapName: 'Medium Distractor',
          whyTempting: 'Stimulus realism matters in vision science.',
          refutation: 'Their six pitfalls are conceptual/experimental confounds (attention, judgment, recognition, memory, demand, low-level features), not monitor hardware.',
        },
        3: {
          trapName: 'Neuroimaging Fetish',
          whyTempting: 'Neuroimaging can separate early visual cortex activity.',
          refutation: 'Firestone and Scholl formulate psychophysical behavioral tests and methodological pitfalls, not a blanket mandate for fMRI.',
        },
      },
    },
    {
      id: 'cogsci-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Predictive Coding Mechanics',
      sourceAnchor: 'Rajesh Rao & Dana Ballard (1999); Andy Clark (2013, 2016)',
      stem: 'In hierarchical predictive coding models of visual cortex, what information travels along *ascending* (feedforward) connections from lower to higher cortical areas?',
      options: [
        'Complete raw pixel-by-pixel retinal photographs',
        'Residual prediction error—the discrepancy between top-down predicted inputs and actual sensory signals',
        'Explicit English propositional sentences describing object categories',
        'Motor commands directly innervating skeletal muscles',
      ],
      correctIndex: 1,
      correctExplanation:
        'In predictive coding, top-down backward pathways transmit predictions while ascending forward pathways pass only the unexplained residual prediction error needed to update higher-level hypotheses.',
      distractorAnalysis: {
        0: {
          trapName: 'Classical Feedforward Reversal',
          whyTempting: 'Traditional Hubel-Wiesel bottom-up models pass raw feature activations upward.',
          refutation: 'Predictive coding replaces raw feature forwarding with error forwarding: predicted signals are cancelled out ("explained away").',
        },
        2: {
          trapName: 'LOT Projection',
          whyTempting: 'Hypotheses sound linguistic.',
          refutation: 'Cortical message-passing encodes probability distributions and continuous residuals, not natural-language sentences.',
        },
        3: {
          trapName: 'Efferent Confusion',
          whyTempting: 'Active inference links prediction error to motor output.',
          refutation: 'Descending proprioceptive predictions drive reflex arcs at the spinal level; ascending cortical error signals update perceptual models.',
        },
      },
    },
    {
      id: 'cogsci-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Precision Weighting & Attention',
      sourceAnchor: 'Feldman & Friston (2010); Andy Clark, Surfing Uncertainty (2016)',
      stem: 'Within predictive processing architectures, how is cognitive "attention" formally modeled?',
      options: [
        'As an immaterial spotlight operated by a Cartesian soul',
        'As shutting down all top-down priors across the entire brain',
        'As precision-weighting (synaptic gain control) on prediction error units according to estimated signal reliability',
        'As storing every sensory impression permanently in long-term memory',
      ],
      correctIndex: 2,
      correctExplanation:
        'Attention corresponds to optimizing the estimated *precision* (inverse variance / reliability) of prediction errors, boosting synaptic gain on trustworthy error channels and dampening noisy ones.',
      distractorAnalysis: {
        0: {
          trapName: 'Homunculus Fallacy',
          whyTempting: 'Attention is famously called a "spotlight."',
          refutation: 'Predictive processing replaces the spotlight homunculus with subpersonal precision-estimation mechanisms.',
        },
        1: {
          trapName: 'Global Ablation Error',
          whyTempting: 'Attention highlights bottom-up stimuli.',
          refutation: 'Precision weighting balances top-down prior precision against bottom-up sensory error precision dynamically rather than deleting priors.',
        },
        3: {
          trapName: 'Memory Conflation',
          whyTempting: 'Attended items are better remembered.',
          refutation: 'Attention is online gain-modulation of prediction error, distinct from long-term memory consolidation.',
        },
      },
    },
    {
      id: 'cogsci-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Fodorian Atomism & Concept Learning',
      sourceAnchor: 'Jerry Fodor, Concepts: Where Cognitive Science Went Wrong (1998)',
      stem: 'Why did Jerry Fodor famously arrive at "radical concept nativism" (claiming concepts like CARBURETOR are unlearned, albeit triggered)?',
      options: [
        'Because he believed humans have an innate evolutionary module specifically for auto mechanics',
        'Because he argued concept learning requires hypothesis-testing that already presupposes the target concept, and rejected definitional decomposition into simpler primitives',
        'Because empiricist conditioning directly copies mechanical parts into DNA',
        'Because carburetors are Platonic Forms perceived before birth',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fodor argued (1) definitions fail for almost all lexical concepts, so concepts are atomic; and (2) learning an atomic concept by inductive hypothesis confirmation presupposes already possessing it—leaving brute causal "triggering" ("doorknob/DOORKNOB" locking) rather than rational learning.',
      distractorAnalysis: {
        0: {
          trapName: 'Evolutionary Psychology Misreading',
          whyTempting: '"Innate" sounds like Darwinian adaptation.',
          refutation: 'Fodor explicitly joked against evolutionary adaptation for carburetors; his argument is logical/semantic (atomism + no-learning), invoking triggering rather than adaptation.',
        },
        2: {
          trapName: 'Lamarckian Fantasy',
          whyTempting: 'Links artifacts to genetics.',
          refutation: 'Fodor posits informational locking between mind and world, not Lamarckian genetic copying.',
        },
        3: {
          trapName: 'Platonic Mysticism',
          whyTempting: 'Plato’s *Meno* also raises a learning paradox.',
          refutation: 'Fodor secularizes the *Meno* paradox into causal-informational nomic locking with external properties.',
        },
      },
    },
    {
      id: 'cogsci-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Embodied Social Cognition & Theory of Mind',
      sourceAnchor: 'Shaun Gallagher (2001, 2005); Alvin Goldman (2006)',
      stem: 'How does Shaun Gallagher’s "Interaction Theory" challenge both Theory-Theory (TT) and Simulation Theory (ST) of social cognition?',
      options: [
        'It holds that primary social understanding is direct, embodied, perceptual engagement with others’ expressive gestures and shared situations rather than third-person mindreading inferences',
        'It argues humans have no awareness of other people’s emotions',
        'It claims infants perform explicit Bayesian belief attribution at birth',
        'It reduces all human empathy to classical logic puzzles',
      ],
      correctIndex: 0,
      correctExplanation:
        'Drawing on phenomenology and developmental psychology, Gallagher argues TT and ST wrongly assume mental states are hidden behind behavior; in primary and secondary intersubjectivity, we directly perceive intentions in bodily action and shared contexts.',
      distractorAnalysis: {
        1: {
          trapName: 'Skeptical Distortion',
          whyTempting: 'Rejecting TT and ST sounds like rejecting social understanding.',
          refutation: 'Interaction Theory makes social understanding *more* immediate and pervasive, not absent.',
        },
        2: {
          trapName: 'Theory-Theory Inversion',
          whyTempting: 'Developmental studies test infant false-belief sensitivity.',
          refutation: 'Interaction Theory explicitly rejects treating infant social engagement as implicit theoretical belief-desire attribution.',
        },
        3: {
          trapName: 'Hyper-Intellectualization',
          whyTempting: 'Mindreading debates use logical belief operators.',
          refutation: 'Gallagher criticizes TT precisely for over-intellectualizing embodied interpersonal perception.',
        },
      },
    },
    {
      id: 'cogsci-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Tensor Product Connectionism',
      sourceAnchor: 'Paul Smolensky, "Tensor Product Variable Binding" (1990)',
      stem: 'What architectural problem did Paul Smolensky design tensor product representations (TPRs) to solve for connectionist networks?',
      options: [
        'Eliminating the need for training data in machine learning',
        'Proving that natural languages have zero recursive syntax',
        'Replacing silicon GPUs with biological neurons in clinical surgery',
        'Encoding structured role-filler variable bindings (such as AGENT=John, PATIENT=Mary) inside continuous distributed vector spaces without losing algebraic structure',
      ],
      correctIndex: 3,
      correctExplanation:
        'Smolensky introduced TPRs (outer products of role vectors and filler vectors summed into superposition) to show how continuous subsymbolic neural vectors can capture compositional variable binding and answer Fodor & Pylyshyn’s systematicity challenge.',
      distractorAnalysis: {
        0: {
          trapName: 'Data-Free Fantasy',
          whyTempting: 'Innate structure reduces data needs.',
          refutation: 'TPRs provide a representational geometry for compositional binding, not magic data-free learning.',
        },
        1: {
          trapName: 'Linguistic Nihilism',
          whyTempting: 'Early connectionists downplayed symbolic rules.',
          refutation: 'Smolensky specifically respected linguistic/recursive structure enough to embed it mathematically into vector spaces.',
        },
        2: {
          trapName: 'Wetware Detour',
          whyTempting: 'Connectionism is brain-inspired.',
          refutation: 'TPRs are mathematical vector-space representations, not surgical hardware.',
        },
      },
    },
    {
      id: 'cogsci-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Scaffolded vs. Extended Mind (Sterelny)',
      sourceAnchor: 'Kim Sterelny, "Minds: Extended or Scaffolded?" (Phenomenology and the Cognitive Sciences, 2010)',
      stem: 'How does Kim Sterelny’s "scaffolded mind" framework reframe Clark and Chalmers’s extended mind cases?',
      options: [
        'By rejecting all evolutionary niche construction',
        'By placing Otto’s notebook on a broader biological continuum of environmental epistemic engineering—stressing trust, fortification against deception, and collective niches over binary extended-vs-internal boundaries',
        'By insisting only smartphones qualify as extended cognition',
        'By defending Fodorian central encapsulation',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sterelny argues Clark’s trust-and-glue criteria fit rare, individualized, uncontested props (like Otto’s notebook), whereas most human cognition relies on socially engineered, contested epistemic niches ("scaffolded cognition") where trust is fragile.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Denial',
          whyTempting: 'Sterelny critiques extended-mind criteria.',
          refutation: 'Sterelny *builds* the scaffolded mind thesis directly upon evolutionary niche construction theory.',
        },
        2: {
          trapName: 'Gadget Restriction',
          whyTempting: 'Digital tech is ubiquitous.',
          refutation: 'Sterelny emphasizes ancient ecological tools, maps, apprenticeships, and social artifacts.',
        },
        3: {
          trapName: 'Fodorian Misalignment',
          whyTempting: 'Both criticize parts of 4E.',
          refutation: 'Sterelny is an evolutionary naturalist focused on developmental and environmental scaffolding, not Fodorian encapsulation.',
        },
      },
    },
    {
      id: 'cogsci-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Grounding vs. Amodal Transduction',
      sourceAnchor: 'Stevan Harnad (1990); Lawrence Barsalou (2008)',
      stem: 'Why do embodied cognitive scientists argue that classical symbolic models face a "symbol grounding" deficit in explaining human concepts?',
      options: [
        'Because symbolic models run too slowly on modern laptops',
        'Because grounding violates conservation of energy',
        'Because human brains cannot store discrete words',
        'Because defining symbols solely in terms of other arbitrary amodal symbols yields an ungrounded dictionary loop unless tethered to sensorimotor perception and action',
      ],
      correctIndex: 3,
      correctExplanation:
        'Like trying to learn Chinese purely from a monolingual Chinese dictionary, amodal symbol systems leave meanings ungrounded unless anchored in categorical sensorimotor interactions with the world.',
      distractorAnalysis: {
        0: {
          trapName: 'Hardware Speed Distractor',
          whyTempting: 'Computation speed was an issue for early GOFAI.',
          refutation: 'Symbol grounding is a *semantic* problem about how symbols get intrinsic meaning, not a clock-speed bottleneck.',
        },
        1: {
          trapName: 'Physics Nonsense',
          whyTempting: 'Electrical "grounding" echoes physics.',
          refutation: 'Semantic grounding concerns intentional reference, not electrical circuits or thermodynamics.',
        },
        2: {
          trapName: 'Lexical Denial',
          whyTempting: 'Embodied cognition downplays amodal symbols.',
          refutation: 'Humans obviously store and use words; the question is how those words acquire meaning.',
        },
      },
    },
    {
      id: 'cogsci-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Situated Cognition & Morphological Computation',
      sourceAnchor: 'Rolf Pfeifer & Josh Bongard, How the Body Shapes the Way We Think (2007)',
      stem: 'What is "morphological computation" in embodied cognitive science?',
      options: [
        'Exploiting the physical geometry and material compliance of an agent’s body (e.g., passive dynamic walkers) to simplify control and reduce neural computation',
        'Solving differential equations solely about human linguistic morphology',
        'Downloading neural weights into cloud servers',
        'Using MRI scans to measure cortical gray matter thickness',
      ],
      correctIndex: 0,
      correctExplanation:
        'Morphological computation refers to how bodily structure, elasticity, and sensor placement (like passive dynamic bipedal walkers or insect compound-eye facet spacing) absorb control demands that would otherwise require central calculation.',
      distractorAnalysis: {
        1: {
          trapName: 'Linguistic Homonym Trap',
          whyTempting: '"Morphology" is a standard term in linguistics for word formation.',
          refutation: 'In embodied robotics and CogSci, morphology means physical body shape and material structure.',
        },
        2: {
          trapName: 'Disembodied Cloud Shift',
          whyTempting: 'Computation often implies servers.',
          refutation: 'Morphological computation is literally anti-disembodied: physical body mechanics perform the control work.',
        },
        3: {
          trapName: 'Neuroanatomy Measurement',
          whyTempting: 'Voxel-based morphometry measures brain structure.',
          refutation: 'Measuring cortical thickness is morphometry, not morphological computation.',
        },
      },
    },

    // EXPERT (Q39 - Q50)
    {
      id: 'cogsci-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Free Energy Principle & Surprisal',
      sourceAnchor: 'Karl Friston, "The Free-Energy Principle: A Unified Brain Theory?" (2010)',
      stem: 'In Friston’s mathematical formulation of the Free Energy Principle, why must an adaptive agent minimize *variational free energy* rather than minimizing *sensory surprisal* directly?',
      options: [
        'Because computing exact sensory surprisal ($-\\ln P(y|m)$) requires marginalizing over all hidden world states, which is analytically intractable, whereas variational free energy provides a computable upper bound',
        'Because sensory surprisal is always zero for living organisms',
        'Because free energy measures thermodynamic calories burned by skeletal muscles exclusively',
        'Because minimizing surprisal forces organisms into sensory deprivation ("Dark Room Problem") with no upper bound',
      ],
      correctIndex: 0,
      correctExplanation:
        'Exact Bayesian inference and exact surprisal require integrating over every possible latent state causing sensory data—intractable for real brains. Variational free energy is an informational upper bound on surprisal that can be minimized via local recognition densities.',
      distractorAnalysis: {
        1: {
          trapName: 'Triviality Error',
          whyTempting: 'Equilibrium states minimize surprise.',
          refutation: 'Living agents constantly encounter non-zero sensory perturbation; zero surprisal would mean static equilibrium (death), not life.',
        },
        2: {
          trapName: 'Helmholtz Thermodynamic Confusion',
          whyTempting: 'The phrase "free energy" originates in thermodynamics.',
          refutation: 'Friston’s variational free energy is a Kullback-Leibler-based *information-theoretic* functional (inspired mathematically by Feynman/Hinton), not muscular caloric burn.',
        },
        3: {
          trapName: 'Dark Room Inversion',
          whyTempting: 'The Dark Room Problem is a famous objection to FEP.',
          refutation: 'The Dark Room Problem asks why agents do not seek dark quiet rooms to avoid surprise (answered via evolutionary priors favoring foraging/homeostasis), not why surprisal is intractable to compute.',
        },
      },
    },
    {
      id: 'cogsci-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Markov Blankets: Hohwy vs. Clark/Kirchhoff',
      sourceAnchor: 'Jakob Hohwy (2013, 2016) vs. Andy Clark (2017) & Michael Kirchhoff et al. (2018)',
      stem: 'What philosophical dispute divides Jakob Hohwy from Andy Clark and Michael Kirchhoff regarding the "Markov blanket" in predictive processing?',
      options: [
        'Whether Bayes’ theorem holds for discrete probabilities',
        'Whether Fodorian modules use variational calculus',
        'Whether predictive coding happens in the liver rather than the cortex',
        'Whether the brain’s sensory-active Markov blanket entails internalist, skull-bound inferential seclusion (Hohwy) or dynamically nests across extended brain-body-environment loops (Clark/Kirchhoff)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Hohwy argues the Markov blanket shields internal generative models behind a statistical veil ("neurocentric seclusion"), whereas Clark, Kirchhoff, and Parr argue Markov blankets are scale-free and can encompass embodied actions and external artifacts.',
      distractorAnalysis: {
        0: {
          trapName: 'Mathematical Strawman',
          whyTempting: 'Both use Bayesian formalism.',
          refutation: 'Neither disputes Bayes’ theorem; they dispute the ontological boundaries of cognition implied by Markov blankets.',
        },
        1: {
          trapName: 'Framework Mixing',
          whyTempting: 'Modularity and predictive processing sometimes compare notes.',
          refutation: 'Fodorian encapsulation is antithetical to top-down predictive message-passing.',
        },
        2: {
          trapName: 'Anatomical Nonsense',
          whyTempting: '4E decentralizes the brain.',
          refutation: 'Even extended predictive theorists treat cortical networks as central hubs of hierarchical generative modeling.',
        },
      },
    },
    {
      id: 'cogsci-q41',
      number: 41,
      tier: 'Expert',
      topic: 'The Dark Room Problem',
      sourceAnchor: 'Friston, Thornton & Clark, Frontiers in Psychology (2012)',
      stem: 'How do Friston, Thornton, and Clark resolve the "Dark Room Problem" raised against the Free Energy Principle?',
      options: [
        'By admitting that humans prefer sitting motionless in dark rooms whenever possible',
        'By noting that evolutionary survival equips organisms with high-precision prior expectations (e.g., maintaining blood sugar, warmth, and epistemic exploration), making a dark barren room highly *surprising* relative to their homeostatic generative model',
        'By abandoning active inference in favor of classical symbolic search',
        'By claiming darkness violates retinal transduction',
      ],
      correctIndex: 1,
      correctExplanation:
        'Surprise is always relative to an agent’s *generative model* (phenotype). Because living organisms embody evolutionary priors expecting physiological homeostasis and information-seeking, starving in a dark room generates massive long-term surprisal.',
      distractorAnalysis: {
        0: {
          trapName: 'Capitulation Trap',
          whyTempting: 'If prediction error = 0 in total darkness, sitting still looks optimal.',
          refutation: 'That assumes a blank generative model with no homeostatic priors; real organisms predict nutrients, social contact, and environmental navigation.',
        },
        2: {
          trapName: 'Architectural Retreat',
          whyTempting: 'Symbolic goal-trees explain foraging easily.',
          refutation: 'Friston explains foraging *within* active inference via expected free energy (epistemic + pragmatic value), without reverting to GOFAI.',
        },
        3: {
          trapName: 'Photoreceptor Red Herring',
          whyTempting: 'Darkness reduces photon hits.',
          refutation: 'Dark-adapted rods still fire spontaneously; the philosophical puzzle is behavioral/motivational, not retinal physics.',
        },
      },
    },
    {
      id: 'cogsci-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Second-Wave vs. Third-Wave Extended Mind',
      sourceAnchor: 'John Sutton (2010); Michael Kirchhoff (2012); Richard Menary (2007)',
      stem: 'How does "second-wave" (complementarity-based) cognitive extension, articulated by John Sutton and Richard Menary, differ from Clark and Chalmers’s "first-wave" parity principle?',
      options: [
        'Rather than demanding functional *similarity* (parity) between inner memory and outer notebooks, second-wave theorists emphasize functional *complementarity*—how heterogeneous external media transform and augment biological capacities',
        'Second-wave theorists reject extended cognition completely in favor of skull-bound internalism',
        'Second-wave theorists require all extended tools to be surgically implanted',
        'First-wave theorists denied Otto’s notebook could store beliefs',
      ],
      correctIndex: 0,
      correctExplanation:
        'Sutton and Menary note that notebooks, diagrams, and mathematical notation do not mirror biological memory—they excel *because* their formats differ (stable, static, inspectable), forming hybrid cognitive integration via complementarity.',
      distractorAnalysis: {
        1: {
          trapName: 'Critique-as-Rejection Fallacy',
          whyTempting: 'Second-wave authors criticize the parity principle.',
          refutation: 'They critique *parity* only to strengthen *extension/integration* via complementarity ("cognitive integration").',
        },
        2: {
          trapName: 'Cyborg Literalism',
          whyTempting: 'Clark writes about "natural-born cyborgs."',
          refutation: 'Cognitive integration highlights external cultural tools (writing, abacuses, diagrams) without requiring surgical implants.',
        },
        3: {
          trapName: 'Wave Reversal',
          whyTempting: 'Two waves are easy to swap.',
          refutation: 'First-wave parity (Clark & Chalmers 1998) explicitly defended Otto’s notebook as storing beliefs.',
        },
      },
    },
    {
      id: 'cogsci-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Cognitive Penetration vs. Predictive Processing',
      sourceAnchor: 'Gary Lupyan (2015); Ned Block (2023); Firestone & Scholl (2016)',
      stem: 'Why does hierarchical predictive processing seem prima facie in tension with Fodorian encapsulation and Firestone & Scholl’s modularity defense?',
      options: [
        'Because predictive processing denies that human vision exists',
        'Because Fodor invented hierarchical predictive coding in 1983',
        'Because predictive processing models operate exclusively in serial COBOL',
        'Because predictive processing posits pervasive top-down expectations from higher conceptual levels shaping lower sensory predictions, potentially allowing cognitive penetration of perception',
      ],
      correctIndex: 3,
      correctExplanation:
        'If high-level conceptual/linguistic beliefs send descending predictions all the way down to early visual cortex (V1), perception is architecture-wise penetrable—challenging Fodor’s strict wall between central beliefs and input modules.',
      distractorAnalysis: {
        0: {
          trapName: 'Absurd Elimination',
          whyTempting: 'Error-forwarding changes standard visual stories.',
          refutation: 'Vision is one of the primary empirical domains for predictive coding (e.g., Rao & Ballard on V1 end-stopping).',
        },
        1: {
          trapName: 'Author Reversal',
          whyTempting: 'Fodor wrote on perceptual architecture in 1983.',
          refutation: 'Fodor defended bottom-up encapsulation; predictive coding descends from Helmholtz, Mumford, Rao/Ballard, and Friston.',
        },
        2: {
          trapName: 'Anachronistic Software',
          whyTempting: 'Classical AI used old programming languages.',
          refutation: 'Predictive coding is formulated in continuous neurocomputational differential equations, not COBOL.',
        },
      },
    },
    {
      id: 'cogsci-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Clark’s Defense of Minimal Action-Oriented Representation',
      sourceAnchor: 'Andy Clark, Being There (1997); Michael Wheeler (2005)',
      stem: 'In Andy Clark’s account of "action-oriented representations," how do cognitive systems navigate real-time tasks without exhaustive internal world models?',
      options: [
        'They wait 10 seconds to run full first-order predicate logic proofs before each step',
        'They eliminate all internal neural activity during behavior',
        'They maintain frugal, ego-centric, task-specific internal states that simultaneously describe relevant environmental features and prescribe motor responses',
        'They replace biological sensory organs with symbolic lookup tables',
      ],
      correctIndex: 2,
      correctExplanation:
        'Action-oriented representations (Clark 1997; Wheeler 2005) abandon detached, neutral, encyclopedic reconstructions in favor of fast, control-oriented representations encoding affordances directly tied to bodily action.',
      distractorAnalysis: {
        0: {
          trapName: 'GOFAI Slowdown',
          whyTempting: 'Classical planners used predicate logic.',
          refutation: 'That is the exact computational bottleneck ("Shakey the robot") action-oriented representations avoid.',
        },
        1: {
          trapName: 'Radical Elimination',
          whyTempting: 'Radical enactivists eliminate representations.',
          refutation: 'Clark takes a middle path ("representation-hungry" tasks still use frugal representations, unlike radical anti-representationalists).',
        },
        3: {
          trapName: 'Hardware Inversion',
          whyTempting: 'Mentions sensory/lookup metaphors.',
          refutation: 'Action-oriented representations operate within biological sensorimotor neural loops.',
        },
      },
    },
    {
      id: 'cogsci-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Grounding Problem in Large Language Models',
      sourceAnchor: 'Emily Bender & Alexander Koller (2020); Raphaël Millière & Cameron Buckner (2024)',
      stem: 'In contemporary philosophy of cognitive science, how does Harnad’s Symbol Grounding Problem reappear in debates over whether Large Language Models (LLMs) possess genuine semantic understanding?',
      options: [
        'Critics argue LLMs lack grounding because next-token prediction over disembodied text corpora never anchors linguistic form to non-linguistic perception and causal world-reference—an interpretation disputed by proponents of vector-space structural/multimodal grounding',
        'Everyone agrees that parameter count alone automatically solves sensorimotor embodiment',
        'Symbol grounding applies strictly to vacuum-tube computers from 1950',
        'LLMs use innate Fodorian Mentalese symbols programmed manually by linguists',
      ],
      correctIndex: 0,
      correctExplanation:
        'Bender & Koller’s "octopus test" revives Searle and Harnad against text-only distributional models lacking communicative intent and extralinguistic grounding, while defenders point to internal world-model geometry and multimodal sensorimotor training as emerging forms of grounding.',
      distractorAnalysis: {
        1: {
          trapName: 'Scale Triumphalism',
          whyTempting: 'Scaling laws dramatically improve benchmark fluency.',
          refutation: 'Whether scale yields semantic grounding or sophisticated statistical mimicry is the exact live controversy.',
        },
        2: {
          trapName: 'Historical Containment',
          whyTempting: 'Turing wrote in 1950.',
          refutation: 'Harnad posed the problem in 1990 specifically about hybrid symbolic-connectionist architectures, and it remains central to 2020s AI.',
        },
        3: {
          trapName: 'Classical Mischaracterization',
          whyTempting: 'LLMs manipulate linguistic tokens.',
          refutation: 'Transformer LLMs are subsymbolic neural networks learned via gradient descent, not hand-coded Mentalese rule bases.',
        },
      },
    },
    {
      id: 'cogsci-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Cognitive Integration & Marks of the Cognitive',
      sourceAnchor: 'Richard Menary, Cognitive Integration (2007)',
      stem: 'How does Richard Menary’s "Cognitive Integration" position reorient the extended mind debate away from Clark and Chalmers’s focus on static beliefs?',
      options: [
        'By denying that writing systems affect human mathematical reasoning',
        'By proving that Otto’s notebook is identical to Descartes’s pineal gland',
        'By treating cognition as the dynamic manipulation of bodily and external representational vehicles governed by culturally learned normative practices ("cognitive practices")',
        'By reducing all cultural practices to single-gene mutations',
      ],
      correctIndex: 2,
      correctExplanation:
        'Menary shifts focus from whether static notebook sentences count as "beliefs" to active hybrid processes: writing, diagramming, and calculating manipulate external vehicles according to public cognitive norms, integrating brain, body, and artifact.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Inversion',
          whyTempting: 'Some nativists downplay notation.',
          refutation: 'Menary uses written arithmetic and mathematical notation as prime evidence for cognitive integration.',
        },
        1: {
          trapName: 'Dualist Mockery',
          whyTempting: 'Both serve as mind-world interfaces.',
          refutation: 'Menary is a naturalized 4E philosopher who rejects Cartesian dualism.',
        },
        3: {
          trapName: 'Genetic Determinism',
          whyTempting: 'Evolutionary psychology emphasizes genes.',
          refutation: 'Cognitive practices are transmitted culturally through enculturation and training, not single-gene determinism.',
        },
      },
    },
    {
      id: 'cogsci-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Autopoiesis & Sense-Making',
      sourceAnchor: 'Evan Thompson, Mind in Life (2007)',
      stem: 'In Evan Thompson’s *Mind in Life*, why is biological *autopoiesis* insufficient by itself to explain full cognitive "sense-making" without *adaptivity* (Di Paolo 2005)?',
      options: [
        'Because autopoiesis occurs only in inorganic silicon microprocessors',
        'Because autopoietic cells lack lipid membranes',
        'Because pure autopoiesis is an all-or-nothing self-maintenance threshold (alive vs. dead), whereas adaptivity enables an organism to monitor graded viability tendencies and regulate interactions normatively before collapse',
        'Because sense-making requires human university education',
      ],
      correctIndex: 2,
      correctExplanation:
        'Following Ezequiel Di Paolo (2005), Thompson explains that basic autopoiesis alone cannot distinguish good from bad trends short of death; *adaptivity* adds graded sensitivity to viability boundaries, grounding genuine biological normativity and sense-making.',
      distractorAnalysis: {
        0: {
          trapName: 'Substrate Inversion',
          whyTempting: 'AI models simulate autopoiesis.',
          refutation: 'Autopoiesis was defined specifically for living biological cellular organization.',
        },
        1: {
          trapName: 'Biochemical Falsehood',
          whyTempting: 'Details of cell biology appear in the literature.',
          refutation: 'The semi-permeable membrane is the canonical example of an autopoietic boundary produced by the cell’s metabolism.',
        },
        3: {
          trapName: 'Anthropocentric Bias',
          whyTempting: '"Sense-making" sounds intellectual.',
          refutation: 'Enactivists trace basic sense-making all the way down to motile bacteria swimming up sucrose gradients.',
        },
      },
    },
    {
      id: 'cogsci-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Marr’s Levels & Mechanistic Explanation',
      sourceAnchor: 'Gualtiero Piccinini & Carl Craver (2011); David Marr (1982)',
      stem: 'How do Gualtiero Piccinini and Carl Craver propose integrating Marr’s tri-level computational framework with modern mechanistic neuroscience?',
      options: [
        'By declaring Marr’s computational level empirically meaningless',
        'By showing that neural mechanisms violate computational theory',
        'By treating computational and algorithmic analyses as "mechanism sketches" that become full explanations only when progressively filled in with concrete neural entities, activities, and organizational constraints',
        'By insisting that algorithms must never constrain hypotheses about brain circuits',
      ],
      correctIndex: 2,
      correctExplanation:
        'Piccinini and Craver argue against strict autonomy between psychology and neuroscience: functional/computational analyses act as abstract mechanism sketches whose structural variables get fixed via bottom-up and top-down mechanistic constraints.',
      distractorAnalysis: {
        0: {
          trapName: 'Eliminativist Leap',
          whyTempting: 'Mechanists critique pure top-down autonomy.',
          refutation: 'They integrate computational sketches into multilevel mechanisms rather than discarding computational analysis.',
        },
        1: {
          trapName: 'Antagonism Error',
          whyTempting: 'Classic debates pitted cognitive autonomy against neuro-reduction.',
          refutation: 'Piccinini and Craver explicitly bridge the divide through unified multilevel mechanistic computation.',
        },
        3: {
          trapName: 'One-Way Street Mistake',
          whyTempting: 'Mechanisms focus on neural parts.',
          refutation: 'They emphasize mutual constraints: computational task demands guide neural discovery and neural anatomy constrains viable algorithms.',
        },
      },
    },
    {
      id: 'cogsci-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Predictive Processing & Instrumentalist Objections',
      sourceAnchor: 'Matteo Colombo & Cory Wright (2017); Bruineberg, Kiverstein & Rietveld (2018)',
      stem: 'What philosophical tension arises when interpreting Karl Friston’s Free Energy Principle simultaneously as an explanatory theory of real brain mechanisms and as a universal mathematical characterization of any self-organizing system?',
      options: [
        'Thermodynamic entropy decreases monotonically in closed isolated systems',
        'The Free Energy Principle prohibits probabilistic modeling of cortical synapses',
        'Rocks possess richer hierarchical language models than primates',
        'If every system with a boundary (from rocks or thermostats to brains) trivially obeys the math "as if" minimizing free energy, the principle risks vacuity unless constrained by specific mechanistic realism',
      ],
      correctIndex: 3,
      correctExplanation:
        'Critics (e.g., Colombo & Wright; Andrews 2021) note that if FEP is merely an all-purpose mathematical redescription ("as-if" instrumentalism) applying to any steady-state system, it loses mechanistic specificity unless tethered to realistic neural/cognitive implementations.',
      distractorAnalysis: {
        0: {
          trapName: 'Physics Law Reversal',
          whyTempting: 'Entropy and free energy relate closely.',
          refutation: 'The Second Law states entropy *increases* (or stays non-decreasing) in isolated systems, not decreases.',
        },
        1: {
          trapName: 'Formal Inversion',
          whyTempting: 'FEP is abstract.',
          refutation: 'FEP specifically models cortical synapses via variational message passing and precision gain.',
        },
        2: {
          trapName: 'Pan-Cognitive Caricature',
          whyTempting: 'Critics joke about "pan-free-energy."',
          refutation: 'The critique is that *non-cognitive* systems might trivially satisfy the equations—showing the formalism alone does not specify cognition.',
        },
      },
    },
    {
      id: 'cogsci-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Isotropy & Relevance Realization',
      sourceAnchor: 'John Vervaeke, Timothy Lillicrap & Blake Richards (2012); Jerry Fodor (2000)',
      stem: 'Why does the "Relevance Problem" (identifying which subset of infinite stored facts and affordances matters right now) remain a central challenge linking Fodor’s critique of GOFAI to contemporary cognitive architectures?',
      options: [
        'Because exhaustive logical search over all potentially relevant beliefs triggers combinatorial explosion, requiring non-arbitrary dynamical or precision-guided mechanisms to zero in on relevance without an infinite regress of meta-rules',
        'Because human memory can store at most seven total facts over a lifetime',
        'Because relevance is determined entirely by alphabetical order of English words',
        'Because Fodor proved humans never notice relevant clues in novel situations',
      ],
      correctIndex: 0,
      correctExplanation:
        'Whether framed as AI’s Frame Problem, Fodor’s isotropy challenge, or Vervaeke’s relevance realization, finite agents cannot check all global beliefs via explicit rules without regress; they need self-organizing trade-offs (e.g., opponent processing, precision weighting) to dynamically frame salience.',
      distractorAnalysis: {
        1: {
          trapName: 'Miller’s 7±2 Distortion',
          whyTempting: '7±2 is a famous CogSci number.',
          refutation: 'Miller’s bound applies to *working memory* chunks, whereas long-term encyclopedic knowledge is vast—which is precisely why relevance search explodes.',
        },
        2: {
          trapName: 'Lexicographical Absurdity',
          whyTempting: 'Indexes sort alphabetically.',
          refutation: 'Semantic relevance depends on shifting pragmatic context, not spelling.',
        },
        3: {
          trapName: 'Inversion of Fodor’s Puzzle',
          whyTempting: 'Fodor was pessimistic about explaining central cognition.',
          refutation: 'Fodor stressed that humans *do* solve relevance effortlessly every day—which is why our failure to formalize it computationally was so puzzling.',
        },
      },
    },
  ],
};

export default cognitiveScienceSuite;
