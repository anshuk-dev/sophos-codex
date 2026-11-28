import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'cogsci-chain-psychosemantics',
    title: 'From Dretskean Information to Teleosemantics and Ramsey’s Challenge',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    arcSummary:
      'Follows the naturalistic quest to ground intentional content and misrepresentation in physical biology without circular mentalism.',
    synthesisTakeaway:
      'Causal covariance alone cannot separate truth from error (the Disjunction Problem); viable psychosemantics requires either consumer-driven evolutionary functions (Millikan) or exploitable structural isomorphism passing Ramsey’s job-description test (Shea).',
    linkedConceptIds: [
      'cogsci-disjunction-problem',
      'cogsci-teleosemantics',
      'cogsci-ramsey-jdc',
      'cogsci-rad-enactivism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Dretske’s Informational Semantics',
        thinkerOrText: 'Fred Dretske, Knowledge and the Flow of Information (1981)',
        claim:
          'Internal indicator states carry informational content by nomologically covarying with distal properties (like tree rings indicating age), with error explained via privileged learning-period conditioning.',
        transitionWhy:
          'Critics noted that outside fixed learning windows, natural selection or counterfactual accidents blur what counts as genuine misrepresentation versus disjunctive covariance.',
      },
      {
        stepNumber: 2,
        label: 'The Disjunction Problem',
        thinkerOrText: 'Jerry Fodor, Psychosemantics (1987)',
        claim:
          'If both horses and dark-night cows cause internal HORSE-tokens under physical law, naive causal theories predict the symbol means HORSE-OR-DARK-NIGHT-COW and can never be false.',
        transitionWhy:
          'Prompted Fodor to construct asymmetric causal dependence, turning counterfactual dependence into a semantic wedge.',
      },
      {
        stepNumber: 3,
        label: 'Asymmetric Causal Dependence',
        thinkerOrText: 'Jerry Fodor, A Theory of Content (1990)',
        claim:
          'COW-causes-HORSE depends asymmetrically on HORSE-causes-HORSE: breaking the cow link leaves horses triggering HORSE, whereas breaking the horse link severs dark-night cow errors.',
        transitionWhy:
          'Biological critics argued asymmetric causal laws remain ad hoc and struggle with evolutionary illusions or Swampman edge cases.',
      },
      {
        stepNumber: 4,
        label: 'Consumer-Based Teleosemantics',
        thinkerOrText: 'Ruth Garrett Millikan, Language, Thought, and Other Biological Categories (1984)',
        claim:
          'Content is anchored in the Proper Function of downstream consumer systems: a bee dance or neural map means whatever condition enabled consumers to succeed over evolutionary history.',
        transitionWhy:
          'Shifted focus from what *triggers* a signal to how organisms *use* it, though sparking disputes over broad vs. narrow ecological contents (Neander).',
      },
      {
        stepNumber: 5,
        label: 'Ramsey’s Job Description Challenge',
        thinkerOrText: 'William M. Ramsey, Representation Reconsidered (2007); Nicholas Shea (2018)',
        claim:
          'Mere relay receptors fail to function *as* representations; cognitive models earn representational posits only when internal states act as structurally isomorphic maps or models exploited for action.',
        transitionWhy:
          'Equipped contemporary cognitive neuroscience with a sharp filter distinguishing genuine neural maps from passive stimulus correlation.',
      },
    ],
  },
  {
    id: 'cogsci-chain-concepts',
    title: 'From Classical Definitions to Prototypes, Atomism, and Core Bootstrapping',
    subfield: 'Concepts, Categorization & Core Knowledge',
    arcSummary:
      'Traces the fifty-year dialectic explaining both everyday graded categorization and productive combinatorial thought.',
    synthesisTakeaway:
      'Empirical typicality gradients defeated classical definitions, compositional paradoxes defeated pure prototypes, and Carey’s Quinean bootstrapping bridged innate core cognition with adult scientific concepts without Fodor’s extreme atomistic nativism.',
    linkedConceptIds: [
      'cogsci-prototype-exemplar',
      'cogsci-theory-theory',
      'cogsci-fodor-atomism',
      'cogsci-core-cognition',
      'cogsci-pluralism-concepts',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Collapse of Necessary & Sufficient Definitions',
        thinkerOrText: 'Ludwig Wittgenstein (1953) & Eleanor Rosch (1975)',
        claim:
          'Everyday categories lack clean definitional boundaries and exhibit sharp typicality gradients (robin > penguin) and basic-level primacy.',
        transitionWhy:
          'Motivated statistical similarity architectures—summary prototypes and stored exemplar clouds.',
      },
      {
        stepNumber: 2,
        label: 'The PET FISH Compositionality Crisis',
        thinkerOrText: 'Daniel Osherson & Edward Smith (1981); Jerry Fodor & Ernest Lepore (1996)',
        claim:
          'Combining prototypes fails to yield emergent typicality for intersections like PET FISH (a guppy is a typical pet fish despite being an atypical pet and atypical fish).',
        transitionWhy:
          'Showed that concepts cannot simply *be* fuzzy prototype vectors if complex thoughts compose systematically.',
      },
      {
        stepNumber: 3,
        label: 'Causal Theory-Theory & Essentialism',
        thinkerOrText: 'Gregory Murphy & Douglas Medin (1985); Susan Gelman (2003)',
        claim:
          'Concepts behave like nodes in intuitive causal theories, tracking hidden internal essences (skunk DNA) over surface perceptual similarity.',
        transitionWhy:
          'Raised the holism worry: if theory-role individuates concepts, conceptual change alters concept identity entirely.',
      },
      {
        stepNumber: 4,
        label: 'Fodorian Atomism & Doorknob Nativism',
        thinkerOrText: 'Jerry Fodor, Concepts (1998)',
        claim:
          'To preserve strict compositionality and defeat holism, lexical concepts must be unstructured atomic symbols locked directly onto world properties rather than learned by hypothesis-testing.',
        transitionWhy:
          'Fodor’s anti-learning paradox provoked developmental psychologists to prove genuine conceptual discontinuity actually occurs.',
      },
      {
        stepNumber: 5,
        label: 'Core Cognition & Quinean Bootstrapping',
        thinkerOrText: 'Elizabeth Spelke (2000); Susan Carey, The Origin of Concepts (2009)',
        claim:
          'Infants begin with innate domain-specific core systems (objects, approximate number) and construct genuinely new concepts (exact integers, fraction density) using external linguistic placeholders and analogical mapping.',
        transitionWhy:
          'Explained how human cognition expands its expressive power historically without reducing concepts either to blank-slate associations or innate atom lists.',
      },
      {
        stepNumber: 6,
        label: 'Conceptual Pluralism vs. Eliminativism',
        thinkerOrText: 'Edouard Machery (2009) vs. Daniel Weiskopf (2009)',
        claim:
          'Because prototypes, exemplars, and causal theories coexist as distinct retrieval systems, Machery urges eliminating "concept" as a natural kind while pluralists retain it as a functional super-category.',
        transitionWhy:
          'Reframed debates around hybrid multi-format cognitive architectures rather than winner-take-all theories.',
      },
    ],
  },
  {
    id: 'cogsci-chain-connectionism',
    title: 'From PDP Networks to Tensor Binding, SRNs, and Algebraic Rules',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    arcSummary:
      'Charts the architectural duel between subsymbolic statistical learning and discrete variable-binding rules.',
    synthesisTakeaway:
      'Subsymbolic networks naturally deliver noise tolerance and graded trajectories, yet true out-of-distribution generalization continues to force hybrid architectures combining continuous weights with structured role-filler or attention-based variable routing.',
    linkedConceptIds: [
      'cogsci-pdp-distributed',
      'cogsci-systematicity',
      'cogsci-smolensky-ics',
      'cogsci-elman-srn',
      'cogsci-marcus-algebraic',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Perceptrons & The Linear Separability Wall',
        thinkerOrText: 'Marvin Minsky & Seymour Papert, Perceptrons (1969)',
        claim:
          'Single-layer threshold networks cannot compute non-linearly separable functions like XOR, halting early connectionist enthusiasm in favor of symbolic AI.',
        transitionWhy:
          'Multi-layer hidden representations trained by backpropagation eventually broke the XOR barrier.',
      },
      {
        stepNumber: 2,
        label: 'Parallel Distributed Processing Revival',
        thinkerOrText: 'Rumelhart, McClelland & PDP Research Group (1986)',
        claim:
          'Multi-layer distributed weight matrices learn quasi-regular domains (English past tense) via statistical gradient descent, exhibiting graceful degradation and prototype extraction.',
        transitionWhy:
          'Fodor & Pylyshyn immediately counter-attacked on compositional productivity and systematicity.',
      },
      {
        stepNumber: 3,
        label: 'The Systematicity Dilemma',
        thinkerOrText: 'Jerry Fodor & Zenon Pylyshyn, Cognition (1988)',
        claim:
          'Without constituent syntactic structure, distributed networks cannot guarantee that learning "John loves Mary" entails the capacity to process "Mary loves John."',
        transitionWhy:
          'Challenged connectionists to embed compositional binding natively inside continuous vector geometry.',
      },
      {
        stepNumber: 4,
        label: 'Tensor Product Binding & Recurrent Trajectories',
        thinkerOrText: 'Paul Smolensky (1990); Jeffrey Elman (1990)',
        claim:
          'Smolensky encodes role-filler trees via outer tensor products, while Elman’s Simple Recurrent Networks encode sequential grammar as continuous geometric trajectories.',
        transitionWhy:
          'Prompted empirical tests probing whether continuous networks generalize algebraic identity rules beyond training examples.',
      },
      {
        stepNumber: 5,
        label: 'Algebraic Rules & Modern Attention Bridges',
        thinkerOrText: 'Gary Marcus (2001); Brenden Lake & Marco Baroni (2018)',
        claim:
          'Standard MLPs fail to extrapolate identity rules outside their training hull, driving modern neural architectures toward explicit key-query variable routing and neuro-symbolic hybrids.',
        transitionWhy:
          'Reframed the classicism-connectionism war into engineering unified architectures possessing both statistical fluidity and algebraic systematicity.',
      },
    ],
  },
  {
    id: 'cogsci-chain-modularity',
    title: 'From Input Encapsulation to Massive Modularity and Neural Reuse',
    subfield: 'Modularity & Cognitive Architecture',
    arcSummary:
      'Follows how architectural debates expanded modularity from peripheral vision to evolutionary psychology, only to encounter empirical brain recycling.',
    synthesisTakeaway:
      'Strict Fodorian encapsulation holds best in early sensory reflex arcs, while central cognition blends transient functional coalitions (neural reuse) with globally broadcast frontoparietal workspaces rather than static Swiss-Army anatomical boxes.',
    linkedConceptIds: [
      'cogsci-modularity',
      'cogsci-fodor-nine-criteria',
      'cogsci-cog-penetrability',
      'cogsci-massive-modularity',
      'cogsci-neural-reuse-modularity',
      'cogsci-global-workspace-arch',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Fodorian Peripheral Modularity',
        thinkerOrText: 'Jerry Fodor, The Modularity of Mind (1983)',
        claim:
          'Sensory and syntactic analyzers are fast, mandatory, and informationally encapsulated, contrasting sharply with holistic, isotropic central belief fixation.',
        transitionWhy:
          'Left central thinking shrouded in Fodor’s pessimistic First Law—inviting evolutionary psychologists to break open central cognition.',
      },
      {
        stepNumber: 2,
        label: 'Darwinian Massive Modularity',
        thinkerOrText: 'Leda Cosmides & John Tooby (1994); Dan Sperber (1994)',
        claim:
          'Domain-general problem solvers suffer combinatorial explosion, so natural selection engineered specialized modules for social exchange, kin detection, and naïve physics.',
        transitionWhy:
          'Fodor countered that massively modular minds lack a non-modular router to select which module handles novel situations.',
      },
      {
        stepNumber: 3,
        label: 'Frugal Central Modularity',
        thinkerOrText: 'Peter Carruthers, The Architecture of the Mind (2006)',
        claim:
          'Central modules weaken strict informational encapsulation into computational frugality (searching narrow databases) and integrate outputs across domain boundaries via natural-language inner speech.',
        transitionWhy:
          'Raised empirical questions: do actual brains exhibit dedicated fixed anatomical boxes, and is early perception truly impenetrable?',
      },
      {
        stepNumber: 4,
        label: 'Penetrability Backlash & Methodological Hygiene',
        thinkerOrText: 'Gary Lupyan (2015) vs. Chaz Firestone & Brian Scholl (2016)',
        claim:
          'Claims of top-down cognitive penetration by emotion and language face Firestone & Scholl’s six confound traps (attention shifts, post-perceptual bias, demand effects).',
        transitionWhy:
          'Sharpened experimental standards separating early perceptual computation from peripheral orienting and cognitive judgment.',
      },
      {
        stepNumber: 5,
        label: 'Neural Reuse & Global Workspace Synthesis',
        thinkerOrText: 'Michael Anderson (2010); Stanislas Dehaene (2011)',
        claim:
          'Neuroimaging shows circuits are massively redeployed across domains rather than forming static anatomical modules, yet functional coalitions broadcast selected winners into a Global Neuronal Workspace.',
        transitionWhy:
          'Reconciles domain-specialized parallel computation with flexible cross-domain central reasoning.',
      },
    ],
  },
  {
    id: 'cogsci-chain-extended-waves',
    title: 'Three Waves of the Extended Mind: Parity, Complementarity, and Blankets',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    arcSummary:
      'Traces active externalism from Otto’s notebook through anti-coupling critiques into dynamical cognitive integration.',
    synthesisTakeaway:
      'Moving from First-Wave similarity ("parity") to Second-Wave complementarity ("brain + tool synergy") deflected trivial mismatch objections, yet sharpened the demand for non-circular criteria distinguishing genuine cognitive assembly from environmental support.',
    linkedConceptIds: [
      'cogsci-epistemic-action',
      'cogsci-extended-mind',
      'cogsci-coupling-constitution',
      'cogsci-scaffolded-mind',
      'cogsci-second-third-wave',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Epistemic Action & Cognition in the Wild',
        thinkerOrText: 'David Kirsh & Paul Maglio (1994); Edwin Hutchins (1995)',
        claim:
          'Real-world agents offload working memory and mental rotation onto physical workspaces and socio-technical instruments.',
        transitionWhy:
          'Demonstrated functional offloading, preparing the ontological leap from "tools aiding minds" to "tools *as* parts of mind."',
      },
      {
        stepNumber: 2,
        label: 'First-Wave Parity & Trust-and-Glue',
        thinkerOrText: 'Andy Clark & David Chalmers, "The Extended Mind" (1998)',
        claim:
          'If an external notebook fulfills the exact functional role of Inga’s biological memory under reliable accessibility and automatic endorsement, it constitutes part of Otto’s beliefs.',
        transitionWhy:
          'Immediate critics accused parity functionalists of confusing causal interaction with constitutive identity.',
      },
      {
        stepNumber: 3,
        label: 'Coupling-Constitution & Cognitive Bloat Objections',
        thinkerOrText: 'Fred Adams & Kenneth Aizawa (2001); Robert Rupert (2004)',
        claim:
          'External marks possess only derived content and fail hippocampal psychophysical laws, while looser coupling blurs the boundary of mind across entire libraries.',
        transitionWhy:
          'Forced extended-mind theorists to stop arguing that notebooks act *just like* biological brains.',
      },
      {
        stepNumber: 4,
        label: 'Second-Wave Complementarity & Niche Scaffolding',
        thinkerOrText: 'Richard Menary (2007); John Sutton (2010); Kim Sterelny (2010)',
        claim:
          'Tools are integrated precisely *because* their stable external properties complement squishy, associative biological memory inside a multidimensional epistemic niche.',
        transitionWhy:
          'Dissolved parity mismatches, setting up scale-free dynamical reformulations.',
      },
      {
        stepNumber: 5,
        label: 'Third-Wave Fluid Predictive Boundaries',
        thinkerOrText: 'Michael Kirchhoff (2012); Andy Clark (2017)',
        claim:
          'Cognition forms transient, dynamically reconfigurable predictive assemblies whose Markov blankets continually reshape across neural, bodily, and technological elements.',
        transitionWhy:
          'United 4E externalism directly with the mathematical framework of predictive processing and active inference.',
      },
    ],
  },
  {
    id: 'cogsci-chain-bayesian-bounded',
    title: 'From Optimal Rational Analysis to Ecological Heuristics and Precision Control',
    subfield: 'Predictive Processing, Bayesian Mind & Free Energy',
    arcSummary:
      'Follows probabilistic cognitive modeling from idealized Bayesian optimization to bounded ecological shortcuts and neural precision gain.',
    synthesisTakeaway:
      'Bayesian rational analysis illuminates what ecological inference problems demand at Marr Level 1, while fast-and-frugal heuristics and precision-weighted predictive coding specify how finite brains approximate inference tractably under real-time noise.',
    linkedConceptIds: [
      'cogsci-marr-tri-level',
      'cogsci-bayesian-rational',
      'cogsci-predictive-processing',
      'cogsci-precision-attention',
      'cogsci-dark-room',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Rational Analysis at Marr Level 1',
        thinkerOrText: 'John R. Anderson (1990); Griffiths, Chater & Tenenbaum (2008)',
        claim:
          'Human memory, inductive generalization, and causal learning behave as if solving optimal Bayesian inference problems tailored to environmental statistics.',
        transitionWhy:
          'Sparked sharp methodological criticism: exact Bayesian integration is computationally intractable (NP-hard) in large hypothesis spaces.',
      },
      {
        stepNumber: 2,
        label: 'Fast-and-Frugal Ecological Heuristics',
        thinkerOrText: 'Gerd Gigerenzer & Peter Todd, Simple Heuristics That Make Us Smart (1999)',
        claim:
          'In uncertain "large worlds" with sparse data, ignoring cues via frugal lexicographic heuristics ("Take the Best") can *outperform* complex regression/Bayesian weighting ("less-is-more" effect).',
        transitionWhy:
          'Pitted algorithmic ecological rationality against Marr Level 1 Bayesian optimality.',
      },
      {
        stepNumber: 3,
        label: 'The Overfitting & Unconstrained Priors Critique',
        thinkerOrText: 'Matt Jones & Bradley Love, Behavioral and Brain Sciences (2011)',
        claim:
          'Unconstrained Bayesian models risk "Bayesian fundamentalism" by tuning ad hoc priors to rationalize arbitrary behavior without specifying neural mechanisms.',
        transitionWhy:
          'Pushed modelers toward biologically grounded approximations (particle filtering, predictive coding).',
      },
      {
        stepNumber: 4,
        label: 'Hierarchical Predictive Coding & Precision Gain',
        thinkerOrText: 'Rajesh Rao & Dana Ballard (1999); Harriet Feldman & Karl Friston (2010)',
        claim:
          'Cortex approximates Bayesian belief updating locally by passing only precision-weighted prediction errors upward and generative predictions downward.',
        transitionWhy:
          'Provided an algorithmic-implementational bridge linking attention (synaptic gain) directly to probabilistic inference.',
      },
      {
        stepNumber: 5,
        label: 'Active Inference & Epistemic Foraging',
        thinkerOrText: 'Karl Friston et al. (2012); Andy Clark (2016)',
        claim:
          'Extending error minimization to motor action converts passive perception into curiosity-driven information foraging—escaping the Dark Room via expected free-energy minimization.',
        transitionWhy:
          'Unified perception, attention, action, and ecological exploration under a single variational formalism.',
      },
    ],
  },
  {
    id: 'cogsci-chain-metacognition',
    title: 'From Mindreading Wars to Interpretive Self-Knowledge and Decoupling',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    arcSummary:
      'Traces debates over how minds attribute mental states to others, read their own thoughts, and override intuitive defaults.',
    synthesisTakeaway:
      'Mentalizing involves an interplay of rapid implicit tracking and explicit simulation/theorizing, while metacognitive self-knowledge relies largely on turning outward interpretive inference inward rather than transparent Cartesian introspection.',
    linkedConceptIds: [
      'cogsci-tom-simulation',
      'cogsci-dual-process',
      'cogsci-theory-theory',
      'cogsci-global-workspace-arch',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Explicit False-Belief Milestone',
        thinkerOrText: 'Heinz Wimmer & Josef Perner (1983); Alison Gopnik (1993)',
        claim:
          'Children around age four pass verbal Sally-Anne false-belief tasks, which Theory-Theorists interpret as conceptual paradigm shift from desire-psychology to representational belief-psychology.',
        transitionWhy:
          'Simulation theorists rejected tacit belief-law computation in favor of running one’s own planning engine in pretend mode.',
      },
      {
        stepNumber: 2,
        label: 'Offline Simulation & Hybrid Architectures',
        thinkerOrText: 'Alvin Goldman (2006); Shaun Nichols & Stephen Stich (2003)',
        claim:
          'Agents feed pretend beliefs into their own decision/emotion circuits offline and project outputs onto others, supplemented by minimal theoretical rules.',
        transitionWhy:
          'Implicit infant looking-time studies soon complicated both pure-theory and slow-simulation timelines.',
      },
      {
        stepNumber: 3,
        label: 'Two-System Mindreading',
        thinkerOrText: 'Kristine Onishi & Renée Baillargeon (2005); Ian Apperly & Stephen Butterfill (2009)',
        claim:
          'Fifteen-month-olds pass non-verbal violation-of-expectation false-belief paradigms, suggesting a fast, signature-limited Type 1 "belief-like registration" system alongside slow Type 2 conceptual mindreading.',
        transitionWhy:
          'Connected social cognition directly to broader dual-process cognitive architecture.',
      },
      {
        stepNumber: 4,
        label: 'Cognitive Decoupling & Dual-Process Control',
        thinkerOrText: 'Jonathan Evans & Keith Stanovich (2013)',
        claim:
          'Representing counterfactuals, false beliefs, and analytical alternatives requires Type 2 working-memory decoupling to quarantine hypothetical models from factual reality.',
        transitionWhy:
          'Raised the parallel question for *self-knowledge*: do we know our own minds directly, or via similar interpretive mechanisms?',
      },
      {
        stepNumber: 5,
        label: 'Interpretive Sensory-Access Metacognition',
        thinkerOrText: 'Peter Carruthers, The Opacity of Mind (2011)',
        claim:
          'We lack direct introspective access to our own propositional beliefs and intentions; instead, the mindreading system infers our own attitudes by interpreting sensory imagery, inner speech, and behavior.',
        transitionWhy:
          'Dissolved Cartesian self-transparency in cognitive science by unifying social attribution and self-interpretation.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'cogsci-arg-poverty',
    title: 'Chomsky’s Poverty of the Stimulus Argument for Linguistic Nativism',
    subfield: 'Computationalism & Language of Thought',
    proponent: 'Noam Chomsky',
    sourceWork: 'Aspects of the Theory of Syntax (1965); Reflections on Language (1975)',
    premises: [
      'Children effortlessly acquire subtle, structure-dependent grammatical rules (e.g., fronting the main-clause auxiliary rather than the linearly nearest auxiliary in relative clauses) by around age four.',
      'The primary linguistic data children encounter are finite, noisy, and virtually devoid of systematic negative corrections ruling out linearly simpler but ungrammatical hypotheses.',
      'An unbiased, purely domain-general empiricist learner confronting sparse positive input would sample linearly simpler rules before hierarchical syntactic structure.',
    ],
    bridgeRule:
      'Inference to the Best Architectural Constraint: when mature inductive convergence reliably leaps past finite positive data onto a narrow class of hierarchical hypotheses, innate domain-specific constraints must prune the hypothesis space beforehand.',
    conclusion:
      'Therefore, human infants possess innate grammatical constraints (Universal Grammar) rather than acquiring language via blank-slate associative induction.',
    steelmanVersion:
      'Even granting strong statistical sensitivity, children never produce systematic linear-auxiliary errors on complex nested clauses despite rare exposure to parasitic-gap or island-constraint constructions—requiring either domain-specific syntactic priors or extraordinarily rich innate hierarchical biases.',
    classicObjection:
      'Perfors, Tenenbaum & Regier (2011) and connectionist/LLM critics argue that a domain-general hierarchical Bayesian learner equipped with a broad simplicity prior over context-free grammars can infer structure-dependence from actual child-directed speech corpora without innate Universal Grammar.',
    counterReply:
      'Nativists (Berwick et al., 2011) reply that equipping a Bayesian model with hierarchical phrase-structure grammars as candidate hypotheses *already smuggles in* innate structural biases absent from unstructured empiricist associationism.',
    seminarDebateMove:
      'When an opponent cites large language models learning grammar without Universal Grammar, press the *data-scale asymmetry*: modern LLMs consume orders of magnitude more tokens than a 4-year-old human hears and lack explicit structure-independent error guarantees without massive scale.',
    teachingAnalogy:
      'Imagine guessing a secret sequence after hearing only three examples; you only converge on the exact prime-polynomial rule if your brain already ruled out a billion simpler arithmetic guesses in advance.',
  },
  {
    id: 'cogsci-arg-isotropy',
    title: 'Fodor’s Isotropy Argument for Cognitive Science Pessimism',
    subfield: 'Modularity & Cognitive Architecture',
    proponent: 'Jerry Fodor',
    sourceWork: 'The Modularity of Mind (1983), Part IV; The Mind Doesn’t Work That Way (2000)',
    premises: [
      'Central cognitive belief fixation (like scientific confirmation and abductive common sense) is both isotropic (any belief may become evidentially relevant to any other) and Quinean (rational acceptance depends on global properties like overall simplicity and conservatism).',
      'Classical Turing/computational processes are inherently local: syntactic transitions depend strictly on the intrinsic formal properties of discrete symbols currently inside a local workspace.',
      'No known classical computational architecture can compute global, context-sensitive relevance properties across an unbounded belief web without triggering combinatorial frame explosion.',
    ],
    bridgeRule:
      'Locality-Holism Mismatch Principle: locally encapsulated formal symbol crunching cannot capture globally sensitive abductive relevance without halting in exponential search.',
    conclusion:
      'Therefore, while encapsulated perceptual modules are tractable, classical computational cognitive science cannot in principle explain central rational belief fixation (Fodor’s First Law).',
    steelmanVersion:
      'Fodor’s point is not mystical dualism; it is a sharp complexity-theoretic diagnosis that classical syntactic derivation evaluates *local* form whereas rational confirmation depends on *global* web-wide trade-offs.',
    classicObjection:
      'Peter Carruthers (2006) and Bayesian/predictive processing theorists object that real human brains do *not* achieve global Quinean perfection; bounded heuristics, frugal modular sampling, and hierarchical prediction-error loops achieve fast "good-enough" relevance.',
    counterReply:
      'Fodor (2000) retorts that cheap heuristics only work once a non-modular mechanism already knows *which* narrow heuristic applies to a novel situation—reintroducing the exact global relevance problem one step earlier.',
    seminarDebateMove:
      'Challenge an interlocutor defending pure GOFAI or massive modularity: "Show me the non-holistic routing table that decides *beforehand* that noticing muddy footprints on a carpet is relevant to astrophysics—or irrelevant to baking bread!"',
    teachingAnalogy:
      'Local syntax works like checking individual grammar errors sentence by sentence; global common sense works like checking whether adding one plot twist ruins the plausibility of an entire 500-page novel.',
  },
  {
    id: 'cogsci-arg-watt',
    title: 'Van Gelder’s Watt Governor Argument for the Dynamical Hypothesis',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    proponent: 'Tim van Gelder',
    sourceWork: '"What Might Cognition Be, If Not Computation?" (Journal of Philosophy 92, 1995)',
    premises: [
      'A computational governor measures engine speed symbolically, calculates steam discrepancy step-by-step via algorithmic rules, and outputs discrete valve adjustments.',
      'James Watt’s centrifugal governor regulates engine speed cleanly and continuously through coupled physical feedback between spinning flyball angle and throttle opening—containing zero internal symbols, clock cycles, or discrete steps.',
      'Real-time embodied cognitive tasks (walking over uneven terrain, infant A-not-B reaching) likewise unfold through continuous, time-locked sensorimotor feedback loops modeled best by differential equations.',
    ],
    bridgeRule:
      'Explanatory Economy & Non-Computational Adequacy: if continuous coupled dynamical models capture cognitive temporal coupling directly without discrete representations or algorithmic steps, cognitive science need not presume computationalism.',
    conclusion:
      'Therefore, cognitive systems may fundamentally be non-computational, non-representational dynamical systems rather than digital symbol manipulators.',
    steelmanVersion:
      'Even if we *can* simulate a Watt governor on a digital computer, the governor itself does not run an algorithm; similarly, human motor coordination exploits continuous physical dynamics rather than fetch-decode-execute cycles.',
    classicObjection:
      'William Bechtel (1998) and Fred Adams & Kenneth Aizawa argue the Watt governor’s flyball arm *does* carry analog representational information about engine speed (its angle varies systematically to steer the valve), and dynamical equations describe kinematics without replacing mechanistic component decomposition.',
    counterReply:
      'Van Gelder and Chemero reply that mere causal covariance between flyball angle and valve height stretches "representation" past breaking point (failing Ramsey’s job description test), since no homunculus reads or decodes the arm angle.',
    seminarDebateMove:
      'Pivot the debate from "can computers approximate differential equations?" (trivial yes) to "does the *explanatory work* come from symbolic decoding or continuous attractor geometry?"',
    teachingAnalogy:
      'Two dancers holding hands adjust weight continuously through tension and momentum; neither converts pressure into discrete spreadsheets before stepping left.',
  },
  {
    id: 'cogsci-arg-marcus',
    title: 'Marcus’s Algebraic Extrapolation Argument Against Standard PDP',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    proponent: 'Gary F. Marcus',
    sourceWork: 'The Algebraic Mind (2001); Science (1999)',
    premises: [
      'Seven-month-old infants and adult speakers effortlessly extrapolate abstract algebraic relations (such as $f(x, y, x)$ ABA syllable grammars or universal identity $f(x)=x$) to entirely novel tokens lying outside training space.',
      'Standard feed-forward and simple recurrent neural networks distribute weights over specific input feature nodes without explicit variable slots separating roles from particular feature values.',
      'Empirical simulations show that when tested on input vectors orthogonal to or outside the convex hull of training vectors (e.g., odd-vs-even parity on unseen bit positions), standard PDP networks fail systematically.',
    ],
    bridgeRule:
      'Universal Quantification over Variables Requires Role-Filler Binding: generalizing an algebraic relationship across wholly unseen feature spaces requires operations over abstract variables rather than feature-node interpolation.',
    conclusion:
      'Therefore, purely eliminative PDP networks cannot capture core human algebraic cognition unless augmented with explicit variable-binding mechanisms.',
    steelmanVersion:
      'Marcus grants that connectionist networks excel at fuzzy prototype interpolation inside familiar training manifolds while insisting human rule-learning leaps *outside* the training manifold after brief exposure.',
    classicObjection:
      'Connectionists and modern deep-learning researchers respond that richer inductive biases—meta-learning, convolutional weight-sharing, or Transformer self-attention keys and values—enable out-of-distribution structural generalization without classical GOFAI LISP symbols.',
    counterReply:
      'Marcus replies that weight-sharing and key-query attention succeed *precisely because* they architecturally implement variable-like indirection and role-binding, vindicating hybrid symbol-manipulation constraints.',
    seminarDebateMove:
      'Test any neural model claim on *training-space extrapolation*: "Does it generalize *between* seen examples (interpolation) or apply an identity law to completely novel orthogonal symbols (extrapolation)?"',
    teachingAnalogy:
      'Teaching a student that "anything equals itself" works for unseen Sanskrit letters immediately; memorizing input-output pixel pairs only recognizes fonts you practiced.',
  },
  {
    id: 'cogsci-arg-atomism',
    title: 'Fodor’s Anti-Learning Argument for Conceptual Atomism',
    subfield: 'Concepts, Categorization & Core Knowledge',
    proponent: 'Jerry Fodor',
    sourceWork: 'Concepts: Where Cognitive Science Went Wrong (1998), Ch. 6',
    premises: [
      'Every empirically testable psychological model of concept learning proceeds via hypothesis formation and confirmation: to learn concept C, the mind tests whether C applies whenever simpler constituent concepts apply.',
      'Formulating a hypothesis for lexical concept C (e.g., CARBURETOR or DOORKNOB) presupposes that C is analytically definable out of previously possessed simpler concepts.',
      'Virtually no lexical concepts possess clean necessary-and-sufficient definitions (as Wittgenstein, Quine, and Fodor’s own arguments show), and prototypes fail compositionality.',
    ],
    bridgeRule:
      'No Definition, No Inductive Hypothesis: if lexical concepts lack decompositional definitions, hypothesis-testing theories of concept learning cannot explain how they are acquired.',
    conclusion:
      'Therefore, lexical concepts are unstructured atomic primitives whose acquisition must be a brute non-rational causal "mind-world locking" triggered by experience (not inductive learning).',
    steelmanVersion:
      'Fodor isn’t absurdly claiming babies are born dreaming of carburetors; he argues the physical encounter with doorknobs *triggers* a dedicated atomic mental symbol rather than rationally *teaching* a definition of DOORKNOB.',
    classicObjection:
      'Susan Carey (*The Origin of Concepts*, 2009) and Laurence & Margolis (2002) argue Fodor overlooks *non-definitional* causal-historical and Quinean bootstrapping mechanisms—such as building exact integer concepts out of linguistic placeholders plus analogical mapping from core number systems.',
    counterReply:
      'Fodorians reply that analogical bootstrapping still either relies on implicit theoretical inference (threatening meaning holism) or collapses into causal triggering once semantic locking occurs.',
    seminarDebateMove:
      'Corner an opponent on *how* a mind acquires a brand-new concept: "Give me an algorithm that learns DOORKNOB without either presupposing DOORKNOB in the hypothesis space or secretly defining it into parts!"',
    teachingAnalogy:
      'You cannot spell a brand-new letter of the alphabet using older letters; either it breaks down into old strokes (definition) or a keystroke simply creates a fresh atomic character (triggering).',
  },
  {
    id: 'cogsci-arg-coupling',
    title: 'Adams & Aizawa’s Coupling-Constitution Critique of Extended Mind',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    proponent: 'Fred Adams & Kenneth Aizawa',
    sourceWork: '"The Bounds of Cognition" (Philosophical Psychology 14, 2001); The Bounds of Cognition (2008)',
    premises: [
      'Genuine cognitive states require the "Mark of the Cognitive": specifically, non-derived (intrinsic) semantic representations transformed by distinctive causal-cognitive processes (such as human memory decay, chunking, and priming laws).',
      'External artifacts such as Otto’s notebook or smartphones carry purely *derived* conventional symbols (ink marks meaningful only by social convention) and lack intrinsic cognitive processing laws.',
      'Inferring that an external tool constitutes part of cognition merely because brain and tool interact in a tight causal feedback loop commits the coupling-constitution fallacy.',
    ],
    bridgeRule:
      'Causal Interaction ≠ Mereological Parthood: $X$ causally affecting $Y$ within a feedback loop does not turn $X$ into a proper constitutive part of $Y$’s kind.',
    conclusion:
      'Therefore, Otto’s notebook merely scaffolds internal cranial cognition causally (embedded cognition) rather than constituting an extended cognitive mind.',
    steelmanVersion:
      'Nobody denies causal loops cross the skull; the real dispute is whether Otto’s ink marks exhibit the specific explanatory kinds and non-derived intentionality that distinguish cognitive science from general cybernetics.',
    classicObjection:
      'Andy Clark (*Supersizing the Mind*, 2008) argues that demanding *intrinsic* non-derived content inside every sub-part commits a fallacy of division (individual neurons don’t carry intrinsic person-level beliefs either) and begs the question against functionalism and Second-Wave complementarity.',
    counterReply:
      'Adams & Aizawa rejoin that *some* intracranial neural subsystem must ground non-derived content before ink marks can mean anything at all—keeping the explanatory core firmly inside the skull.',
    seminarDebateMove:
      'Ask extended-mind defenders: "If a thermostat expands via furnace heat in a causal feedback loop, is the furnace *inside* the thermostat? Now explain why Otto’s pen doesn’t fail the exact same test!"',
    teachingAnalogy:
      'A violinist’s bow and strings form an inseparable acoustic feedback loop with her fingers, yet the wooden bow does not suddenly become living muscle tissue.',
  },
  {
    id: 'cogsci-arg-rec',
    title: 'Hutto & Myin’s Hard Problem of Content for Radical Enactivism',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    proponent: 'Daniel D. Hutto & Erik Myin',
    sourceWork: 'Radicalizing Enactivism: Basic Minds Without Content (2013)',
    premises: [
      'A state possesses genuine representational content only if it specifies truth or accuracy conditions (capable of being true or false about the world).',
      'Physical causal covariance and Shannon information (e.g., smoke covarying with fire, photoreceptor spikes covarying with luminance) describe purely statistical dependencies without intrinsic semantic truth conditions.',
      'Neither standard informational semantics nor teleosemantics successfully bridges bare physical covariance to truth-evaluable content without invoking social linguistic norms ("Hard Problem of Content").',
    ],
    bridgeRule:
      'Covariance-Content Gap: statistical information-carrying alone never entails semantic accuracy conditions.',
    conclusion:
      'Therefore, basic pre-linguistic biological cognition (perception, navigation, sensorimotor skill) is strictly non-representational and non-contentful; content arrives only through socio-linguistic practices.',
    steelmanVersion:
      'REC does not deny intelligent adaptation or biological teleology ("ur-intentionality" directedness); it denies only that basic organisms manipulate truth-conditional inner propositions.',
    classicObjection:
      'Andy Clark (2015) and Nicholas Shea (2018) reply that predictive generative models and structural brain maps (*S-representations*) satisfy Ramsey’s criteria via exploitable structural isomorphism and biological accuracy functions without needing human spoken language.',
    counterReply:
      'Hutto & Myin respond that structural isomorphism and biological success norms explain *directed adaptive attunement* without yet demonstrating genuine *truth-evaluable semantic propositions*.',
    seminarDebateMove:
      'Clarify the exact battle line: REC concedes *biological directedness* ("ur-intentionality") while attacking *truth-conditional representation*—don’t accuse REC of reducing frogs to dead rocks!',
    teachingAnalogy:
      'A river carves an accurate canyon matching hillside slope without ever writing a map saying "Slope = 14 degrees"; biological sensors similarly attune without speaking truth.',
  },
  {
    id: 'cogsci-arg-markov-veil',
    title: 'Hohwy’s Cranial Isolation Argument from Markov Blankets',
    subfield: 'Predictive Processing, Bayesian Mind & Free Energy',
    proponent: 'Jakob Hohwy',
    sourceWork: 'The Predictive Mind (2013); "The Self-Evidencing Brain" (Noûs, 2016)',
    premises: [
      'Under the Free Energy Principle, an organism persists by maintaining a statistical Markov blanket (sensory receptors + motor effectors) separating internal neural states from hidden external causes.',
      'By definition of a Markov blanket, external world states are conditionally independent of internal states given the sensory-active blanket states; the brain has no direct epistemic access to distal causes except through sensory error signals at the boundary.',
      'To minimize long-run prediction error accurately, the brain must infer hidden distal causes solely by refining internal hierarchical generative models behind the sensory veil.',
    ],
    bridgeRule:
      'Inferential Seclusion Principle: whatever sits strictly inside the sensory-active Markov blanket conducts secluded abduction, leaving external tools on the distal side of the causal boundary.',
    conclusion:
      'Therefore, predictive processing vindicates internalist, skull-bound Helmholtzian representationalism ("explanatory veil") rather than extended or radical enactive mind.',
    steelmanVersion:
      'Hohwy acknowledges motor action closes the loop externally, yet stresses that *knowing* whether a hand actually moved still arrives only via sensory prediction error at the skin/retinal blanket.',
    classicObjection:
      'Andy Clark (2017) and Michael Kirchhoff et al. (2018) counter that biological systems comprise nested multi-scale Markov blankets; when an agent tightly couples with a cane or notebook, the relevant action-perception Markov blanket dynamically shifts *outward* to enclose the coupled system.',
    counterReply:
      'Hohwy rejoins that nesting blankets mathematically does not erase the biological boundary where homeostasis and variational free-energy minimization are anchored—the central nervous system.',
    seminarDebateMove:
      'Point out the irony in class: Hohwy and Clark cite the *identical Friston equations* yet arrive at opposite philosophies of mind depending on whether the Markov blanket is fixed at the sensory epithelia or dynamically redrawn!',
    teachingAnalogy:
      'Like arguing whether a deep-sea diver’s "boundary" ends at her skin inside the suit or stretches to the sonar tip of her handheld probe.',
  },
  {
    id: 'cogsci-arg-teleosemantics',
    title: 'Millikan’s Consumer-Based Proper Function Argument for Content',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    proponent: 'Ruth Garrett Millikan',
    sourceWork: 'Language, Thought, and Other Biological Categories (1984); Biosemantics (1989)',
    premises: [
      'A purely causal-informational theory of representation cannot fix a unique semantic content because any inner state covaries with countless proximal, intermediate, and disjunctive causes (including false-alarm triggers).',
      'Biological representational systems evolve as coupled producer-consumer pairs, where consumer mechanisms rely on an inner sign mapping stably onto specific distal conditions in order to perform their selected Proper Function.',
      'The distal world condition required for the *consumer* to fulfill its evolutionary Proper Function uniquely picks out the representation’s truth condition—explaining how false alarms misrepresent.',
    ],
    bridgeRule:
      'Teleological Normativity Bridge: biological Proper Functions supply the non-arbitrary distinction between normal truth-tracking operation and functional failure (misrepresentation).',
    conclusion:
      'Therefore, intentional mental content is naturalized via the evolutionary success conditions of consumer mechanisms rather than bare causal triggers.',
    steelmanVersion:
      'Focusing on consumers explains why a frog’s neural signal represents *nutritious small flying insect* rather than *black retinal blob*, because digestion—not retinal silhouette—accounted for past evolutionary selection.',
    classicObjection:
      'Donald Davidson’s Swampman thought experiment asks: if lightning struck a swamp and assembled a molecule-for-molecule duplicate of you lacking *any* evolutionary history, wouldn’t Swampman still have real thoughts despite lacking historical Proper Functions? Meanwhile Jerry Fodor objects to indeterminacy ("fly" vs. "black moving dot").',
    counterReply:
      'Millikan bites the bullet on Swampman ("thought" is a historical-functional kind like "heart" or "photograph," not an ahistorical intrinsic particle property), while Karen Neander refines low-church perceptual teleosemantics to resolve content indeterminacy.',
    seminarDebateMove:
      'Always flip students from *what causes the neuron to fire* to *why the rest of the body evolved to listen to that neuron*—that consumer pivot is Millikan’s signature move.',
    teachingAnalogy:
      'A fuel gauge reading "Empty" means "tank lacks gasoline" not because wiring can’t break and read Empty when full, but because the driver-plus-dashboard system was designed to refuel when that dial hits E.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'cogsci-prot-penetration',
    title: 'Top-Down Perception & Cognitive Penetrability Audit Protocol',
    subfield: 'Modularity & Cognitive Architecture',
    purpose:
      'Rigorously test any claim that higher-level beliefs, desires, emotions, or language directly alter early perceptual experience rather than shifting attention or biasing post-perceptual report.',
    steps: [
      {
        phase: '1. Construct & Stage Isolation',
        operation:
          'Specify the exact early perceptual feature allegedly altered (luminance, spatial slant, hue, pitch) and separate it from downstream cognitive categorization or memory judgment.',
        edgeCaseFailure:
          'Equating faster verbal classification ("that’s a banana") with an actual low-level change in conscious visual appearance.',
      },
      {
        phase: '2. Peripheral Attentional Gate Check',
        operation:
          'Verify whether eye fixations, spatial spotlighting, or covert sensory orientation changed *which* retinal inputs entered early vision rather than changing how early vision processes fixed input.',
        edgeCaseFailure:
          'Mistaking looking toward scary spiders sooner for cognitive penetration inside primary visual cortex (Pylyshyn’s pre-perceptual attention confound).',
      },
      {
        phase: '3. Response-Bias & Demand Audit',
        operation:
          'Check whether subjects simply inferred what the experimenter wanted ("demand characteristics") or shifted decision thresholds on ambiguous verbal/matching tasks.',
        edgeCaseFailure:
          'Reporting that wearing a heavy backpack makes hills *look* steeper when subjects merely adjust verbal slope estimates out of implicit compliance.',
      },
      {
        phase: '4. Low-Level Stimulus Feature Match',
        operation:
          'Ensure matched control stimuli eliminate low-level spatial frequency, contrast, or edge-energy differences mimicking high-level semantic categories.',
        edgeCaseFailure:
          'Claiming racial categorization alters perceived brightness when face stimuli naturally differ in average pixel luminance.',
      },
      {
        phase: '5. Precision vs. Encapsulation Arbitration',
        operation:
          'Determine whether residual effects survive all confound filters—and if so, distinguish deeply entrenched structural priors (like light-from-above) from labile semantic beliefs.',
        edgeCaseFailure:
          'Treating hardwired evolutionary visual priors (convex faces) as proof that conscious beliefs rewrite visual perception at will.',
      },
    ],
    workedCase: {
      scenario:
        'Participants wearing a heavy backpack estimate an outdoor hill’s slope at 35 degrees instead of 25 degrees, cited as proof that bodily fatigue cognitively penetrates visual geometry.',
      diagnosis:
        'Applying Firestone & Scholl’s protocol (Durgin et al., 2009): when participants were given a convincing cover story explaining the backpack carried heavy EMG sensors, the slope-overestimation vanished—exposing Phase 3 experimental demand characteristics rather than genuine cognitive penetration of visual perception.',
    },
    applyInDebateOrTeaching:
      'Use the Durgin/Firestone-Scholl backpack-slope reversal whenever someone cites embodied "mood shapes vision" studies; require pre-perceptual and post-perceptual controls before conceding encapsulation.',
  },
  {
    id: 'cogsci-prot-extended',
    title: 'Extended vs. Embedded vs. Scaffolded Boundary Audit',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    purpose:
      'Classify any brain-body-artifact coupling precisely along the spectrum from casual tool use to embedded scaffolding to literal extended cognitive constitution.',
    steps: [
      {
        phase: '1. Functional Role Specification',
        operation:
          'Identify the exact cognitive task (dispositional memory, spatial rotation, arithmetic calculation) and ask what functional work the external resource performs.',
        edgeCaseFailure:
          'Lumping passive sensory backdrops (bright room lights) together with active representational memory props.',
      },
      {
        phase: '2. Trust-and-Glue Criteria Test',
        operation:
          'Test Clark & Chalmers’s markers: Is the resource reliably present when needed, automatically endorsed without skeptical scrutiny, and effortlessly accessible?',
        edgeCaseFailure:
          'Treating an unread Wikipedia article or rarely opened library book as extended belief (Cognitive Bloat).',
      },
      {
        phase: '3. Coupling-Constitution Screening',
        operation:
          'Evaluate Adams & Aizawa’s challenge: Is the artifact merely causally triggering internal processes, or does the brain-artifact loop exhibit irreducible hybrid computational dynamics?',
        edgeCaseFailure:
          'Assuming every tightly coupled loop (like oxygen fueling neurons) counts as a cognitive constituent.',
      },
      {
        phase: '4. Second-Wave Complementarity Check',
        operation:
          'Ask whether the external artifact amplifies cognition precisely *because* its physical properties complement neural weakness (stability of paper vs. associative fluidity of neurons).',
        edgeCaseFailure:
          'Rejecting extension simply because ink marks fail to display biological primacy/recency decay curves.',
      },
      {
        phase: '5. Niche vs. Individual Ownership Score',
        operation:
          'Apply Sterelny’s scaffolding axes (trust, individualization, communal entrenchment) to distinguish private extended loops from shared cultural cognitive niches.',
        edgeCaseFailure:
          'Forcing complex collective tools (public transit maps, scientific instrumentation) into a binary extended-vs-internal verdict.',
      },
    ],
    workedCase: {
      scenario:
        'A blind pedestrian navigates unfamiliar crowded sidewalks fluently using a long white cane, feeling obstacles directly at the cane’s tip rather than as vibrations in the palm.',
      diagnosis:
        'Through Phase 1–4 audit: the cane provides reliable, continuous, automatically endorsed sensorimotor feedback mediating active perception (Merleau-Ponty, Clark). While Adams & Aizawa classify the wooden cane strictly as a causal transducer feeding internal tactile cortex (*embedded*), Second-Wave and sensorimotor enactive theorists highlight how brain-hand-cane couplings dynamically extend tactile exploratory loops—yet note it constitutes extended *perceptual exploration* rather than a standing propositional belief like Otto’s notebook.',
    },
    applyInDebateOrTeaching:
      'Never grant "everything we touch is extended mind"; run the 5-step sieve on smartphones vs. Otto’s notebook vs. scientific calculators to show exact boundary lines.',
  },
  {
    id: 'cogsci-prot-representation',
    title: 'Ramsey Representation & Job-Description Screening Protocol',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    purpose:
      'Audit whether an internal neural or artificial state legitimately earns explanatory status as a "mental representation" rather than a mere physical relay or correlation.',
    steps: [
      {
        phase: '1. Causal Covariance Baseline',
        operation:
          'Document what distal features reliably correlate with or trigger activation in the target internal state (information-carrying baseline).',
        edgeCaseFailure:
          'Stopping at Step 1 and declaring every stimulus-correlated neuron a genuine mental representation ("receptor fallacy").',
      },
      {
        phase: '2. Misrepresentation & Disjunction Check',
        operation:
          'Test whether there is a non-arbitrary criterion distinguishing correct signaling from false-positive misrepresentation (e.g., Millikan’s consumer Proper Function or Fodor’s asymmetric dependence).',
        edgeCaseFailure:
          'Collapsing errors into disjunctive concepts where the system is magically never wrong.',
      },
      {
        phase: '3. Consumer Exploitation Verification',
        operation:
          'Verify how downstream decision or motor consumer systems actually *use* the state to guide adaptive behavior, especially offline or across novel detours.',
        edgeCaseFailure:
          'Pointing to decoding accuracy achieved solely by an external neuroscientist’s fMRI classifier that no downstream brain circuit reads.',
      },
      {
        phase: '4. Structural Isomorphism (S-Representation) Audit',
        operation:
          'Apply Ramsey’s and Shea’s standard: Do mathematical/relational transitions among internal states mirror domain relations in ways exploited for simulation or planning?',
        edgeCaseFailure:
          'Calling a single reflex firing pin or Watt governor flyball an S-representation when it performs no structural modeling role.',
      },
      {
        phase: '5. Radical Enactive Null Hypothesis',
        operation:
          'Ask Hutto & Myin’s question: Can dynamical sensorimotor covariance plus biological attunement fully explain the behavior without positing truth-evaluable content?',
        edgeCaseFailure:
          'Multiplying semantic posits unnecessarily where continuous closed-loop control already explains the phenomenon cleanly.',
      },
    ],
    workedCase: {
      scenario:
        'Hippocampal place cells in a resting rat fire sequentially in rapid forward and reverse "replay" bursts tracing novel shortcut routes through a spatial maze before the rat runs.',
      diagnosis:
        'Applying the 5-step audit: (1) Place cells correlate with spatial coordinates; (2) Misalignment during cue rotation alters navigation errors; (3) Downstream prefrontal/striatal decision circuits exploit replay bursts offline to select shortcuts; (4) Firing sequence preserves topological maze adjacency relations (classic S-representation!); (5) Because replay guides offline detour planning *absent* current external sensory triggers, purely online dynamical coupling fails—passing Ramsey’s Job Description Challenge cleanly.',
    },
    applyInDebateOrTeaching:
      'Contrast hippocampal offline replay (passes S-representation test!) with a frog’s simple optic tectum bug-detector (borderline receptor/teleosemantic case) to show Ramsey’s razor in action.',
  },
  {
    id: 'cogsci-prot-concepts',
    title: 'Conceptual Format & Compositionality Diagnostic',
    subfield: 'Concepts, Categorization & Core Knowledge',
    purpose:
      'Test any proposed cognitive theory of concepts against the twin benchmarks of empirical categorization behavior and combinatorial semantic productivity.',
    steps: [
      {
        phase: '1. Typicality & Basic-Level Check',
        operation:
          'Check whether the model accounts for graded categorization reaction times, fuzzy borderline cases, and basic-level primacy (Rosch).',
        edgeCaseFailure:
          'Rigid classical definitions predicting equal verification speed for robins and ostriches.',
      },
      {
        phase: '2. Combinatorial Intersection Test (PET FISH)',
        operation:
          'Test how the format combines two concepts into novel adjective-noun or noun-noun compounds whose emergent features aren’t averages of components.',
        edgeCaseFailure:
          'Weighted-feature prototype intersections predicting a PET FISH is a furry trout.',
      },
      {
        phase: '3. Essentialist Transformation Test',
        operation:
          'Check behavior when superficial appearance diverges from causal origin or internal microstructure (Keil’s skunk-turned-raccoon, 3-inch pizza vs. quarter).',
        edgeCaseFailure:
          'Pure perceptual similarity models misclassifying superficially painted natural kinds.',
      },
      {
        phase: '4. Abstract & Counterfactual Grounding Check',
        operation:
          'Test how the model represents non-sensory, negative, or abstract concepts (DEMOCRACY, PRIME NUMBER, UNICORN, NOT-A-CAT).',
        edgeCaseFailure:
          'Embodied sensorimotor models failing to specify how motor simulation captures logical negation or mathematical infinity.',
      },
      {
        phase: '5. Acquisition & Bootstrapping Viability',
        operation:
          'Determine whether the theory allows genuine developmental enrichment (Carey’s bootstrapping) or forces implausible extreme nativism (Fodor’s atomism) or holism.',
        edgeCaseFailure:
          'Ignoring Fodor’s paradox by assuming hypothesis testing creates brand-new primitives out of thin air.',
      },
    ],
    workedCase: {
      scenario:
        'A cognitive architecture represents concepts solely as dense statistical centroid vectors learned from image embeddings.',
      diagnosis:
        'The model passes Phase 1 (typicality gradients and rapid visual matching) easily, yet stalls on Phase 2 (combining STRIPED + APPLE or PET + FISH without retraining on joint examples), collapses on Phase 3 (treating a painted raccoon as a genuine biological skunk), and cannot capture Phase 4 abstract normative concepts (JUSTICE, INVALIDITY)—illustrating why hybrid or dual-format conceptual architectures (Machery/Carey) outperform pure prototype embeddings.',
    },
    applyInDebateOrTeaching:
      'Run the "PET FISH + Skunk-Raccoon + Prime Number" triple test on any theory of concepts in under two minutes to pinpoint its exact structural blind spot.',
  },
  {
    id: 'cogsci-prot-predictive',
    title: 'Predictive Processing vs. Classical/Ecological Arbitration Protocol',
    subfield: 'Predictive Processing, Bayesian Mind & Free Energy',
    purpose:
      'Diagnose whether a predictive-processing explanation adds genuine testable mechanistic constraint or acts as an unfalsifiable post-hoc Bayesian wrapper.',
    steps: [
      {
        phase: '1. Generative Model & Prior Specification',
        operation:
          'Identify the explicit hierarchical priors and likelihood mappings before fitting behavior, checking they aren’t invented solely to accommodate anomalies post hoc.',
        edgeCaseFailure:
          'Jones & Love’s "just-so Bayesianism": inventing arbitrary hyperpriors so any strange choice looks optimal.',
      },
      {
        phase: '2. Prediction-Error vs. Raw Feature Separation',
        operation:
          'Check for empirical signatures of "explaining away"—expected stimuli suppressing bottom-up neural responses while unexpected omissions trigger error bursts.',
        edgeCaseFailure:
          'Relabeling standard feedforward sensory activation as "prediction error" without testing omission responses.',
      },
      {
        phase: '3. Precision Gain & Attention Manipulation',
        operation:
          'Verify whether changing sensory reliability (noise/fog vs. high contrast) or attention modulates neural gain orthogonally to mean expectation.',
        edgeCaseFailure:
          'Conflating *what* is expected (prediction mean) with *how confident* the system is in the channel (precision weight).',
      },
      {
        phase: '4. Action & Dark-Room Check',
        operation:
          'Assess how expected free energy drives exploratory epistemic foraging alongside pragmatic goal fulfillment without regressing into trivial tautologies.',
        edgeCaseFailure:
          'Explaining exploratory behavior merely by hardcoding "prefer novelty" into priors without mechanistic grounding.',
      },
      {
        phase: '5. Blanket Boundary Interpretation',
        operation:
          'Determine whether the task supports Hohwy’s skull-bound inferential veil or Clark/Kirchhoff’s action-coupled extended boundaries.',
        edgeCaseFailure:
          'Conflating statistical Markov independence across variables with literal physical isolation of the organism.',
      },
    ],
    workedCase: {
      scenario:
        'Subjects listening to predictable rhythmic tones show suppressed auditory cortex N1 potentials on expected beats, yet emit an early mismatch negativity (MMN) spike precisely when an expected tone is *omitted* in total silence.',
      diagnosis:
        'A pure feedforward sensory-feature model fails Phase 2—silence supplies zero physical acoustic input, so a passive detector cannot fire! Under hierarchical predictive coding, top-down expectations arrive without incoming sensory cancellation, generating an unattenuated mismatch error signal precisely at the omitted beat, with MMN amplitude scaling cleanly with prior precision.',
    },
    applyInDebateOrTeaching:
      'Use *omission responses* (firing at unexpected silence!) as the decisive empirical smoking gun distinguishing predictive error architectures from simple feedforward feature cascades.',
  },
];

export const addedWisdom: string[] = [
  'Mentalese is not inner English: Fodor’s Language of Thought explains how pre-linguistic infants and animals reason before acquiring natural speech.',
  'Newell & Simon’s Physical Symbol System Hypothesis grounded GOFAI in discrete rule-search, yet faltered on the Frame Problem and real-time embodied scaling.',
  'Chomsky’s competence-performance split guards grammar theories against working-memory blips—until abused as an unfalsifiable escape hatch.',
  'Poverty of the stimulus hinges on structural rules children *never* falsely try, not on raw vocabulary size.',
  'Firestone & Scholl’s six confound traps show most alleged "cognitive penetration" reflects eye movements or response bias rather than top-down rewriting of early vision.',
  'Fodor championed modularity to rescue *some* cognitive science—warning in his First Law that isotropic, Quinean central cognition resists local computation.',
  'Massive modularity swaps strict sensory encapsulation for evolutionary frugality, yet runs headlong into Fodor’s routing paradox.',
  'Michael Anderson’s Neural Reuse shows evolution recycles ancient circuits into shifting task coalitions rather than building single-use brain boxes.',
  'Smolensky’s tensor products answer Fodor & Pylyshyn by weaving role-filler trees inside continuous vectors—yet Gary Marcus shows standard MLPs still stumble outside training hulls.',
  'Van Gelder’s Watt governor shifts cognitive science from discrete Turing clock-ticks to continuous coupled differential equations.',
  'Rosch’s typicality gradients defeated classical definitions, yet PET FISH destroyed prototype intersection rules—opening the door to theory-theory and atomism.',
  'Susan Carey’s Quinean bootstrapping demonstrates how external linguistic placeholders help children construct genuinely new concepts beyond innate Core Cognition.',
  'Edouard Machery argues "concept" fractures into prototypes, exemplars, and causal theories—mirroring eliminativism inside conceptual psychology.',
  'Kirsh & Maglio’s epistemic action proves we physically reshape workspaces (like Tetris tiles) to think faster rather than purely to execute physical goals.',
  'Adams & Aizawa’s coupling-constitution critique forces Extended Mind theorists beyond "tight feedback loops" toward substantive marks of cognition and Second-Wave complementarity.',
  'Hutto & Myin’s Radical Enactivism grants organisms biological directedness while challenging representationalists to bridge the Hard Problem of Content.',
  'Bayesian rational analysis lives at Marr Level 1 (computational optimality); Gigerenzer’s fast-and-frugal heuristics answer Marr Level 2 tractability in large uncertain worlds.',
  'In predictive processing, precision weighting is the volume knob of attention—and unexpected *silence* triggering omission signals proves error propagation.',
  'Hohwy and Clark read the exact same Markov-blanket equations in opposite directions: an inferential cranial veil versus nested embodied coupling.',
  'Ramsey’s Job Description Challenge bans cheap pan-representationalism: an internal state represents only if downstream consumers exploit it as a stand-in or structural model, not a bare relay.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'cogsci-script-lot',
    topic: 'Language of Thought & The Frame Problem',
    subfield: 'Computationalism & Language of Thought',
    noviceExplanation:
      'Think of your mind as running an internal coding language called "Mentalese" built from reusable mental words and grammar rules. Because you can recombine those mental words like Lego bricks ("dog chases cat" vs. "cat chases dog"), finite brain cells can think infinitely many structured thoughts. The catch? Pure logical rules choke on common sense—called the Frame Problem—because a purely logical robot has to waste forever checking which million trivial facts *didn’t* change when it moves one cup.',
    expertDefense:
      'RTM underwrites systematicity and productivity through structure-sensitive syntactic transitions mirroring semantic entailment, cleanly separating competence from memory-limited performance. Yet Fodor’s own *Modularity of Mind* concedes that central belief fixation is isotropic and Quinean, making global relevance computationally intractable without domain-specific heuristics, bounded rationality, or probabilistic approximation.',
    socraticSequence: [
      'If thinking just meant hearing silent English sentences in your head, how could a 10-month-old baby or chimpanzee form structured expectations about hidden objects before speaking words?',
      'Notice that anyone who can think "The blue circle is above the red square" can automatically think "The red square is above the blue circle." What architectural feature forces those two thoughts to travel together?',
      'Now suppose a purely logical robot knows moving a wagon moves the battery on top—how many unrelated facts in its memory could potentially depend on moving that wagon, and how does it decide which ones to skip checking?',
    ],
    memorableAnalogy:
      'Mentalese is a mental Lego kit with infinite grammatical combinations; the Frame Problem is getting stuck reading the fine print on every unrelated box in the warehouse before picking up a single brick.',
    commonAudienceTrap:
      'Assuming "Language of Thought" means thinking consciously in spoken English or French rather than an innate, subpersonal combinatorial code.',
  },
  {
    id: 'cogsci-script-modularity',
    topic: 'Encapsulation vs. Cognitive Penetrability',
    subfield: 'Modularity & Cognitive Architecture',
    noviceExplanation:
      'Why do the two Müller-Lyer lines still look unequal *after* you measure them yourself with a ruler? Jerry Fodor argues early vision works like an isolated specialist locked in a soundproof booth: it processes raw edges lightning-fast without letting your conscious beliefs barge in to edit the picture. Critics say expectations tint perception all the time, while skeptics Firestone & Scholl warn most alleged "top-down" illusions just come from looking at different spots or guessing differently.',
    expertDefense:
      'Informational encapsulation—not mere domain specificity—is Fodor’s defining architectural boundary separating fast, mandatory peripheral input analyzers from holistic central cognition. Apparent top-down effects typically collapse under Firestone & Scholl’s methodological audit (covert attentional gating, post-perceptual response bias, demand effects, or low-level stimulus confounds), though deeply entrenched evolutionary structural priors remain live inside hierarchical predictive coding.',
    socraticSequence: [
      'After you measure the Müller-Lyer arrows with a ruler and *know* they are identical, why doesn’t your belief instantaneously fix how they look?',
      'Suppose someone who wants a snack spots a chocolate bar faster across a crowded shelf—did hunger rewrite their primary visual cortex, or did it just steer where their eyes pointed first?',
      'How would you design an experiment distinguishing a person genuinely *seeing* a hill as steeper when exhausted from merely adjusting their verbal degree guess to please the researcher?',
    ],
    memorableAnalogy:
      'An encapsulated visual module is like an automated spellchecker set on strict dictionary rules: even if you shout that an experimental poem breaks spelling intentionally, the red squiggle keeps popping up.',
    commonAudienceTrap:
      'Confusing domain specificity ("only processes faces") with informational encapsulation ("cannot consult outside beliefs while running").',
  },
  {
    id: 'cogsci-script-connectionism',
    topic: 'Systematicity, Tensor Products & Dynamical Systems',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    noviceExplanation:
      'Classical AI builds minds out of crisp symbolic lists, while neural networks learn fuzzy patterns across millions of weighted connections—degrading gracefully like a scratched hologram instead of crashing like broken code. Fodor warned that messy weighted patterns fail to recombine thoughts systematically unless they build symbols secretly; Smolensky replied with "tensor products" weaving structure right into vectors, while van Gelder argued minds might flow continuously like a spinning steam-engine governor without symbols at all.',
    expertDefense:
      'While PDP gracefully models prototype extraction and soft constraint satisfaction, Fodor & Pylyshyn (1988) and Marcus (2001) proved unstructured MLPs struggle with algebraic out-of-distribution variable binding. Smolensky’s ICS bridges the divide via outer tensor role-filler algebra, whereas van Gelder’s dynamical hypothesis challenges computationalism itself—leaving contemporary cognitive architecture balancing vector interpolation, variable-routing attention, and continuous embodied trajectories.',
    socraticSequence: [
      'If a network learns "dog chases cat" purely as overlapping statistical associations, why might it fail to immediately parse "cat chases dog" unless roles and fillers are structurally bound?',
      'Does a mechanical Watt centrifugal governor calculate engine speed with numbers and rules inside its iron arms, or does continuous physical coupling solve the control problem directly?',
      'When an infant learns "wo-fe-wo" after hearing three examples and immediately recognizes an unseen rule on "da-ba-da," is that interpolation inside training points or algebraic variable generalization?',
    ],
    memorableAnalogy:
      'A symbolic program is a train running on discrete switches; a connectionist network is an orchestra tuning continuous chord harmonics; a dynamical system is two ice-skaters balancing continuously through shared physical momentum.',
    commonAudienceTrap:
      'Treating connectionism and computationalism as automatically anti-realist, or forgetting that Smolensky’s tensor products answer Fodor from *inside* vector math.',
  },
  {
    id: 'cogsci-script-concepts',
    topic: 'Prototypes, Essentialism & Quinean Bootstrapping',
    subfield: 'Concepts, Categorization & Core Knowledge',
    noviceExplanation:
      'What’s inside your concept of BIRD? Not a strict legal checklist—otherwise a penguin and a robin would feel equally "birdy." Rosch showed we organize concepts around typical prototypes, yet prototypes break horribly when combined ("pet fish" is tiny and bright, neither a typical pet nor typical fish!). Meanwhile, kids insist a raccoon-painted skunk is still a skunk inside (essentialism), and Susan Carey showed kids build advanced ideas like exact whole numbers by anchoring words onto tiny innate number instincts.',
    expertDefense:
      'The conceptual literature navigates an impossible-looking triad: prototype/exemplar similarity explains typicality effects yet fails Osherson-Smith compositionality; Fodorian informational atomism preserves compositionality at the unacceptable price of denying inductive concept learning; Carey’s Quinean bootstrapping resolves the acquisition paradox empirically by showing how placeholder symbol strings aligned via analogy with Core Cognition yield genuine expressive leaps.',
    socraticSequence: [
      'If BIRD simply means "feathered animal that flies and sings," why do people verify "a robin is a bird" measurably faster than "an ostrich is a bird"?',
      'What happens when you try to compute the "average prototype" of PET (dog/cat) mixed with FISH (salmon/trout)—does averaging predict a goldfish?',
      'How can a three-year-old learn "five" if they don’t already know exact counting—and why does Jerry Fodor insist you can’t learn any genuinely new primitive concept at all?',
    ],
    memorableAnalogy:
      'Learning exact numbers via Quinean bootstrapping is like stringing empty labeled coat hooks along a hallway ("one, two, three, four...") and then mapping them onto your innate sense of 1, 2, and 3 objects until the infinite pattern clicks.',
    commonAudienceTrap:
      'Thinking prototype theory is the undisputed winner in psychology while overlooking why philosophers (Fodor, Carey, Machery) pushed past similarity models.',
  },
  {
    id: 'cogsci-script-4e',
    topic: 'Extended Mind vs. Coupling-Constitution & Radical Enactivism',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    noviceExplanation:
      'Does your mind stop inside your skull? Clark & Chalmers say no: if Otto relies automatically and reliably on his notebook everywhere just like Inga relies on biological memory, that notebook literally forms part of Otto’s mind! Critics Adams & Aizawa fire back: leaning on a tool causally doesn’t make the tool *part* of your mind any more than leaning on a walking stick makes wood part of your leg. Meanwhile, Radical Enactivists go even further—saying basic perception doesn’t carry truth-evaluable inner pictures at all!',
    expertDefense:
      '4E encompasses distinct metaphysical commitments: embedded scaffolding claims causal dependence (epistemic action, Hutchins’s socio-technical networks); First-Wave Parity extended functionalism asserts constitutive mind-extension under trust-and-glue constraints, refined by Second-Wave complementarity (Menary/Sutton) to avoid Adams & Aizawa’s substrate-law mismatch; meanwhile Hutto & Myin’s REC breaks with functional representationalism altogether via the Hard Problem of Content.',
    socraticSequence: [
      'Compare Otto checking his ever-present notebook to Inga recalling MoMA from her hippocampus—if we deny Otto’s notebook is part of his belief solely because it’s paper outside skin, aren’t we privileging location over function?',
      'Wait: oxygen enters your brain every second and keeps neurons firing—why shouldn’t causal reliance make the ambient air part of your mind too? Where do you draw the line?',
      'Can a bee or frog navigate obstacles skillfully through continuous sensorimotor resonance without storing internal sentences that could be "true" or "false"?',
    ],
    memorableAnalogy:
      'Embedded cognition says a blind person’s cane is an indispensable tool helping the brain navigate; Extended Mind says once brain, hand, and cane lock tightly together, the cognitive loop reaches all the way to the cane tip.',
    commonAudienceTrap:
      'Lumping all 4E thinkers together—missing that Hutto & Myin’s Radical Enactivism clashes sharply with Clark’s representational extended functionalism.',
  },
  {
    id: 'cogsci-script-predictive',
    topic: 'Predictive Processing, Precision & The Markov Blanket Split',
    subfield: 'Predictive Processing, Bayesian Mind & Free Energy',
    noviceExplanation:
      'Old textbooks claim vision starts at your eyeballs and climbs step-by-step up to your brain. Predictive Processing flips the arrow: your brain constantly broadcasts top-down guesses about what’s out there, and only the *surprises*—prediction errors—travel upward! "Precision" turns the volume up on reliable surprises (daylight) and down on noisy ones (fog). Even wilder: Hohwy and Clark look at the exact same math ("Markov blankets") and fight over whether it traps your mind behind a skull-bound curtain or stretches it out into the world!',
    expertDefense:
      'Hierarchical predictive coding approximates variational Bayesian inference by passing precision-weighted residual errors ascending against descending generative predictions, unifying sensory suppression, MMN omission spikes, and attentional gain modulation. Under Friston’s Free Energy Principle, active inference answers the Dark Room objection via hardwired homeostatic and epistemic-foraging hyperpriors—while Hohwy’s neo-Cartesian inferential seclusion collides with Clark & Kirchhoff’s multi-scale nested extended blankets.',
    socraticSequence: [
      'If visual neurons simply pass raw pixel energy upward, why does omitting an expected drumbeat in total silence trigger a sharp cortical spike?',
      'When you walk into a pitch-dark room where everything is totally predictable, why don’t you sit there forever to minimize sensory surprise?',
      'If a Markov blanket separates inner states from outer world causes across your sensory receptors, does that mathematically trap you inside your skull—or can tools temporarily expand the blanket?',
    ],
    memorableAnalogy:
      'Your cortex is an impatient movie director shouting predicted scenes down to the camera crew; only unexpected plot twists ("prediction errors") get radioed back upstairs, and precision acts as the mic volume knob.',
    commonAudienceTrap:
      'Reading "prediction" as conscious guessing ("I bet a cat is there") rather than fast, subpersonal hierarchical signal cancellation.',
  },
  {
    id: 'cogsci-script-psychosemantics',
    topic: 'The Disjunction Problem, Teleosemantics & Ramsey’s Razor',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    noviceExplanation:
      'How does a clump of brain cells come to be *about* horses—and how can it get things *wrong*? If spotting a distant cow on a dark night triggers the same brain signal as spotting a horse, why does the signal mean HORSE (a mistake) instead of HORSE-OR-COW-AT-NIGHT (never wrong)? Ruth Millikan answers with evolution: look at what downstream body parts evolved to *do* with the signal! And William Ramsey adds a strict filter: don’t call a brain blip a "representation" unless it’s genuinely used like a map, not just triggered like a doorbell.',
    expertDefense:
      'Purely nomological covariance collapses intentionality into Fodor’s Disjunction Problem; Fodor’s asymmetric causal dependence struggles with persistent ecological illusions and causal preemption, motivating Millikan’s consumer-based teleosemantics grounded in evolutionary Proper Functions. Simultaneously, Ramsey’s Job Description Challenge disqualifies passive receptor relays in favor of structurally isomorphic S-representations (Shea), while Carruthers extends interpretive inference inward to dissolve Cartesian introspective transparency.',
    socraticSequence: [
      'If a smoke alarm rings identically for house fires and burnt sourdough toast, on what purely physical basis can we say the sourdough triggered a *false* alarm rather than true detection of "fire-or-burnt-toast"?',
      'Why does Ruth Millikan insist the real secret to mental meaning lies in what the *downstream user* of a bee dance or frog signal needs, rather than what triggered it?',
      'Suppose neuroscientists decode visual orientation from V1 electrodes, yet downstream motor circuits use a continuous reflex loop—does V1 count as a genuine representation on Ramsey’s test?',
    ],
    memorableAnalogy:
      'Causal correlation is like tree rings counting rainy years; genuine representation is a subway map whose internal spatial layout is actually consulted by passengers to pick detour routes.',
    commonAudienceTrap:
      'Conflating "carries Shannon statistical information about X" with "represents X with truth/accuracy conditions."',
  },
];
