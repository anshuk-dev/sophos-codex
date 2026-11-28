import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Competence-Performance Escape Hatch',
    subfield: 'Computationalism & Language of Thought',
    mechanics:
      'Formalist theories shield clean generative rules by attributing messy empirical failures to memory bounds or performance noise—which becomes scientifically dangerous if left unconstrained without independent process limits.',
    canonicalExamples: [
      'Chomsky’s recursive center-embedding syntax vs. working-memory parser breakdowns',
      'Fodorian LOT rationality vs. finite-resource reasoning slips',
    ],
    recognitionCue:
      'Watch for theorists preserving an idealized formal competence model whenever real subjects stumble on complex inputs.',
    teachingHook:
      'Ask students: what independent capacity test keeps "performance limit" from becoming an unfalsifiable excuse?',
    linkedConceptIds: ['cogsci-competence-performance', 'cogsci-lot'],
  },
  {
    name: 'Syntax-Mirrors-Semantics Bridge',
    subfield: 'Computationalism & Language of Thought',
    mechanics:
      'Physical machines lack direct sensitivity to abstract truth or meaning, so classical cognitive science engineers formal syntactic shape to track semantic validity mechanically.',
    canonicalExamples: [
      'Turing machine tape transitions mirroring logical entailment',
      'Fodor’s Representational Theory of Mind causal-syntactic engine',
    ],
    recognitionCue:
      'Whenever an explanation bridges physical causation and rational inference via formal symbol rules.',
    teachingHook:
      'Quote Haugeland’s rule: "Take care of the syntax, and the semantics will take care of itself"—then test it with Searle’s Chinese Room!',
    linkedConceptIds: ['cogsci-turing-rtm', 'cogsci-pss-hypothesis'],
  },
  {
    name: 'Combinatorial Explosion & Relevance Bottleneck',
    subfield: 'Computationalism & Language of Thought',
    mechanics:
      'General-purpose logical axiomatizations explode exponentially as world databases grow unless constrained by heuristics, encapsulation, or attentional precision.',
    canonicalExamples: [
      'Dennett’s bomb-on-the-wagon robot stalling on irrelevant deductions',
      'Fodor’s central isotropy defeating purely local deductive updating',
    ],
    recognitionCue:
      'Look for debates where generality of search collides fatally with real-time decision speed.',
    teachingHook:
      'Show why knowing *more* facts makes an unconstrained logic engine *slower* unless relevance filtering intervenes.',
    linkedConceptIds: ['cogsci-frame-problem', 'cogsci-isotropy-quineanism'],
  },
  {
    name: 'Marr-Level Crosstalk & Misattribution',
    subfield: 'Computationalism & Language of Thought',
    mechanics:
      'Scholars routinely attack a Level-1 computational theory using Level-3 hardware facts (or vice versa), forgetting that multiple algorithms can compute the same function and multiple hardwares can realize an algorithm.',
    canonicalExamples: [
      'Dismissing Bayesian rational analysis solely because neurons don’t solve integrals directly',
      'Treating parallel neural spikes as automatically refuting algorithmic symbolic structure',
    ],
    recognitionCue:
      'Spot anytime "how the brain is wired" is offered as an instant refutation of "what function it computes."',
    teachingHook:
      'Have students label every premise in a debate "L1 (Goal), L2 (Code), or L3 (Hardware)" before letting them argue!',
    linkedConceptIds: ['cogsci-marr-tri-level', 'cogsci-marr-mechanistic'],
  },
  {
    name: 'Pre-Perceptual vs. Post-Perceptual Confound',
    subfield: 'Modularity & Cognitive Architecture',
    mechanics:
      'Putative top-down cognitive penetration of perception often turns out to operate either upstream (steering where gaze/attention points) or downstream (biasing memory or verbal judgment).',
    canonicalExamples: [
      'Firestone & Scholl’s critique of backpack-hill slope overestimation',
      'Visual search speed-ups driven by covert attentional spotlighting rather than V1 rewriting',
    ],
    recognitionCue:
      'Check if an experiment controlled eye fixation and forced perceptual matching rather than retrospective verbal estimates.',
    teachingHook:
      'Draw three boxes: Attention Gate -> Early Perception -> Judgment Report; ask which arrow the study actually changed.',
    linkedConceptIds: ['cogsci-cog-penetrability', 'cogsci-fodor-nine-criteria'],
  },
  {
    name: 'Routing Paradox in Massive Modularity',
    subfield: 'Modularity & Cognitive Architecture',
    mechanics:
      'Replacing all central intelligence with isolated Darwinian modules immediately begs the question of what overarching system identifies novel contexts and dispatches inputs to the right module.',
    canonicalExamples: [
      'Fodor’s critique of Cosmides & Tooby’s Darwinian modules',
      'Carruthers’s appeal to broadcast workspaces and inner speech to coordinate frugal modules',
    ],
    recognitionCue:
      'Notice whenever a purely modular theory sneaks an unacknowledged central dispatcher into the background.',
    teachingHook:
      'Ask: "If the mind is 100 specialist contractors, who picks up the ringing phone at the front desk?"',
    linkedConceptIds: ['cogsci-massive-modularity', 'cogsci-global-workspace-arch'],
  },
  {
    name: 'Reuse vs. Single-Function Mapping',
    subfield: 'Modularity & Cognitive Architecture',
    mechanics:
      'Brain evolution conserves energy by redeploying overlapping circuits across disparate cognitive tasks rather than growing anatomically walled single-purpose organs.',
    canonicalExamples: [
      'Anderson’s Massive Redeployment meta-analyses across Broca’s area and motor cortex',
      'Reverse-inference failures when one cortical hub supports language, music, and tool sequencing',
    ],
    recognitionCue:
      'Spot claims equating anatomical brain overlap with cognitive identity or strict modularity.',
    teachingHook:
      'Show why recycling existing neural hardware makes strict anatomical modularity an evolutionary exception, not the rule.',
    linkedConceptIds: ['cogsci-neural-reuse-modularity', 'cogsci-fodor-nine-criteria'],
  },
  {
    name: 'Implementation vs. Paradigm-Shift Dilemma',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    mechanics:
      'Subsymbolic or dynamical models must prove they offer genuinely autonomous cognitive laws rather than merely serving as lower-level hardware implementing classical rules.',
    canonicalExamples: [
      'Fodor & Pylyshyn’s dilemma against PDP connectionism',
      'Smolensky’s ICS tensor algebra encoding hierarchical trees inside vectors',
    ],
    recognitionCue:
      'Watch for classicists saying "your neural net only works because it secretly implements a symbol system."',
    teachingHook:
      'Contrast *approximating* a rule statistically with *explicitly tokening* discrete syntactic constituents.',
    linkedConceptIds: ['cogsci-systematicity', 'cogsci-smolensky-ics'],
  },
  {
    name: 'Interpolation vs. Extrapolation Cliff',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    mechanics:
      'Statistical curve-fitters perform brilliantly inside the convex hull of seen examples yet crash on simple algebraic identity rules when inputs move to novel orthogonal tokens.',
    canonicalExamples: [
      'Marcus’s ABA syllable generalization vs. MLP failure on orthogonal bit vectors',
      'Lake & Baroni’s SCAN compositional generalization failures',
    ],
    recognitionCue:
      'Check whether benchmark test items share training features or require out-of-distribution variable binding.',
    teachingHook:
      'Always test a learning model on *brand-new symbols* it never saw during training.',
    linkedConceptIds: ['cogsci-marcus-algebraic', 'cogsci-pdp-distributed'],
  },
  {
    name: 'Continuous Coupling vs. Offline Representation-Hunger',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    mechanics:
      'Non-representational dynamical models shine on real-time sensorimotor coordination yet struggle once tasks become "representation-hungry" (absent objects, distal counterfactuals, abstract mathematics).',
    canonicalExamples: [
      'Outfielder Optical Acceleration Cancellation (Chemero) vs. planning next year’s mortgage',
      'Watt governor throttle feedback vs. offline hippocampal maze replay',
    ],
    recognitionCue:
      'Test whether the target object is physically present to drive continuous sensory feedback—or absent and abstract.',
    teachingHook:
      'Use Clark & Toribio’s "representation-hungry" divider as the decisive test for radical dynamicism.',
    linkedConceptIds: ['cogsci-dynamical-systems', 'cogsci-radical-embodied-dyn'],
  },
  {
    name: 'Typicality vs. Compositionality Trade-Off',
    subfield: 'Concepts, Categorization & Core Knowledge',
    mechanics:
      'Models designed to capture graded empirical typicality (prototypes, exemplars) systematically break under compositional combination, whereas strictly compositional atomic models fail to capture graded conceptual structure.',
    canonicalExamples: [
      'Osherson & Smith’s PET FISH / GUPPY failure for fuzzy prototypes',
      'Fodor’s compositional defense of unstructured concept atomism',
    ],
    recognitionCue:
      'Look for theories handling single nouns well that suddenly implode on adjective-noun or noun-noun combinations.',
    teachingHook:
      'Keep "PET FISH" and "STRIPED APPLE" ready as instant acid tests for conceptual representation theories.',
    linkedConceptIds: ['cogsci-prototype-exemplar', 'cogsci-fodor-atomism'],
  },
  {
    name: 'Causal Essence Overriding Surface Similarity',
    subfield: 'Concepts, Categorization & Core Knowledge',
    mechanics:
      'When perceptual resemblance conflicts with invisible internal causal structure or developmental origin, human categorizers consistently privilege underlying causal essence.',
    canonicalExamples: [
      'Keil’s skunk surgically altered to look and smell like a raccoon',
      'Rips’s 3-inch pizza vs. 3-inch quarter judgment asymmetry',
    ],
    recognitionCue:
      'Look for thought experiments pitting outer sensory features directly against origin, DNA, or intentional history.',
    teachingHook:
      'Ask students: "If scientists turn a tiger into a striped lion outside without changing its genome, what is it?"',
    linkedConceptIds: ['cogsci-theory-theory', 'cogsci-core-cognition'],
  },
  {
    name: 'Conceptual Continuity vs. Bootstrapping Leap',
    subfield: 'Concepts, Categorization & Core Knowledge',
    mechanics:
      'Explaining genuine conceptual enrichment avoids Fodor’s learning paradox by pairing innate Core Cognition priors with culturally scaffolded linguistic placeholders that bridge qualitative jumps.',
    canonicalExamples: [
      'Carey’s toddler progression from 1-2-3-knower to Cardinal Principle induction',
      'Historical shift from phlogiston/weight to oxygen/mass stoichiometry',
    ],
    recognitionCue:
      'Look for cases where a learner uses memorized external symbols temporarily before grounding their full conceptual inference rules.',
    teachingHook:
      'Contrast continuous quantitative tuning with discontinuous Quinean placeholder bootstrapping.',
    linkedConceptIds: ['cogsci-core-cognition', 'cogsci-fodor-atomism'],
  },
  {
    name: 'Causal Coupling vs. Ontological Constitution Shift',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    mechanics:
      'Empirical demonstrations that tools radically boost performance settle *embedded* offloading, yet leap into philosophical controversy when recast as *constitutive* boundary expansion.',
    canonicalExamples: [
      'Kirsh & Maglio Tetris rotation (embedded epistemic action) vs. Otto’s notebook (extended belief)',
      'Adams & Aizawa’s furnace-thermostat counterexample',
    ],
    recognitionCue:
      'Catch the subtle slide from "depends heavily on X" to "is literally composed of X."',
    teachingHook:
      'Have students underline every occurrence of "supports," "enables," and "constitutes" in 4E arguments.',
    linkedConceptIds: ['cogsci-epistemic-action', 'cogsci-coupling-constitution'],
  },
  {
    name: 'Three-Wave Shifting of Extension Criteria',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    mechanics:
      'Every time critics expose a mismatch between external tools and biological neurons, extended-mind defenders evolve from functional similarity (Wave 1) to functional complementarity (Wave 2) to fluid predictive assemblies (Wave 3).',
    canonicalExamples: [
      'Clark & Chalmers (1998) Parity -> Sutton/Menary (2007/2010) Complementarity -> Kirchhoff (2012) Markov ensembles',
    ],
    recognitionCue:
      'Spot whether an author argues "tools work *like* brains" or "tools work *differently* to complete brains."',
    teachingHook:
      'Map any extended-mind critique onto the 3 waves: attacking Parity misses Second-Wave Complementarity entirely.',
    linkedConceptIds: ['cogsci-extended-mind', 'cogsci-second-third-wave'],
  },
  {
    name: 'Explaining-Away & Surprise Propagation',
    subfield: 'Predictive Processing, Bayesian Mind & Free Energy',
    mechanics:
      'Instead of forwarding every sensory photon upward identically, hierarchical predictive systems silence predictable inputs via descending predictions and propagate only precision-weighted residual errors.',
    canonicalExamples: [
      'MMN cortical spikes during unexpected *omission* of an anticipated tone',
      'Hollow-mask illusion overriding weak stereo cues via strong facial-convexity priors',
    ],
    recognitionCue:
      'Notice inverse neural firing patterns: expected events quiet early sensory error units while surprises spike them.',
    teachingHook:
      'Use unexpected silence triggering brain spikes to shatter the passive "camera sensor" view of cortex.',
    linkedConceptIds: ['cogsci-predictive-processing', 'cogsci-precision-attention'],
  },
  {
    name: 'Formal Equivalence, Opposite Ontology (Blanket Split)',
    subfield: 'Predictive Processing, Bayesian Mind & Free Energy',
    mechanics:
      'Identical mathematical formalisms (Markov blankets, variational free energy) underdetermine philosophical interpretation—supporting internalist cranial seclusion for Hohwy and extended enactive loops for Clark.',
    canonicalExamples: [
      'Hohwy’s inferential veil (2013/2016) vs. Clark & Kirchhoff’s nested extended blankets (2017/2018)',
      'Bruineberg et al.’s distinction between Pearl statistical blankets and Friston metaphysical boundaries',
    ],
    recognitionCue:
      'Whenever two camps endorse the exact same Friston equations while drawing incompatible conclusions about skull boundaries.',
    teachingHook:
      'Warn learners never to cite Markov blanket math as settling internalism vs. externalism on its own.',
    linkedConceptIds: ['cogsci-markov-blankets', 'cogsci-dark-room'],
  },
  {
    name: 'Covariance Collapse into Disjunctive Error-Blindness',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    mechanics:
      'Purely physical, non-normative theories of meaning struggle to explain false beliefs because every mis-trigger shares a physical causal chain with the resulting internal token.',
    canonicalExamples: [
      'Fodor’s horse vs. dark-night cow Disjunction Problem',
      'Frog snapping at lead pellets vs. flying insects under teleosemantics',
    ],
    recognitionCue:
      'Test any naturalized semantics by asking: "Could this system *ever* make a mistake on your formula, or did it just refer to a bigger disjunction?"',
    teachingHook:
      'Make misrepresentation—not accurate correlation—your primary grading metric for semantic theories.',
    linkedConceptIds: ['cogsci-disjunction-problem', 'cogsci-teleosemantics'],
  },
  {
    name: 'Inward Turn of Mindreading & Decoupled Self-Scrutiny',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    mechanics:
      'Rather than inspecting beliefs via an infallible private Cartesian mirror, metacognitive awareness often interprets behavioral cues, imagery, and inner speech through the same inferential tools used on other agents.',
    canonicalExamples: [
      'Carruthers’s Interpretive Sensory-Access account of self-knowledge',
      'Split-brain confabulation and dual-process post-hoc Type 2 rationalization',
    ],
    recognitionCue:
      'Look for asymmetries between privileged sensory experience and fallible interpretive beliefs about *why* we chose or believe something.',
    teachingHook:
      'Remind students that Type 2 working memory is often deployed to invent clever defenses for Type 1 gut verdicts rather than discovering truth.',
    linkedConceptIds: ['cogsci-tom-simulation', 'cogsci-dual-process'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'consciousness-studies',
    targetSuiteTitle: 'Consciousness Studies',
    bridgeConcept: 'Global Neuronal Workspace & Predictive Qualia',
    structuralParallel:
      'Baars and Dehaene’s Global Workspace directly links cognitive architectural broadcasting to phenomenal access and conscious reportability debates.',
    keyContrast:
      'Cognitive science investigates computational ignition and functional availability, whereas consciousness studies asks whether global access closes the Explanatory Gap for subjective qualia.',
    teachingBridge:
      'Use Global Workspace as the concrete architectural bridge between Fodor’s central integration puzzle and Block’s access-vs-phenomenal consciousness split.',
  },
  {
    targetSuiteId: 'philosophy-of-science',
    targetSuiteTitle: 'Philosophy of Science',
    bridgeConcept: 'Marr’s Levels, Rational Analysis & Modeling Idealization',
    structuralParallel:
      'Confirmational holism (Quine/Duhem) informs Fodor’s account of central belief fixation, while Bayesian cognitive models mirror Bayesian confirmation theory and idealization debates.',
    keyContrast:
      'Philosophy of science evaluates normative theory choice across physics and biology, whereas cognitive science models subpersonal mental mechanisms executing inference.',
    teachingBridge:
      'Highlight how Fodor literally named central cognition’s holism "Quinean" after Quine’s Two Dogmas web of belief.',
  },
  {
    targetSuiteId: 'epistemology',
    targetSuiteTitle: 'Epistemology',
    bridgeConcept: 'Bayesian Updating, Bounded Rationality & Nativism',
    structuralParallel:
      'Chomsky’s poverty of the stimulus revives rationalist innate structure against empiricist association, while dual-process decoupling informs epistemic rationality and cognitive bias.',
    keyContrast:
      'Epistemology asks what *justifies* a belief normatively; cognitive science investigates what *computational priors and heuristics* physically produce inferences under time limits.',
    teachingBridge:
      'Connect Gigerenzer’s ecological rationality to reliabilist epistemology: heuristics earn warrant relative to environmental cue structures.',
  },
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Combinatorial Syntax, Frame Axioms & Non-Monotonic Reasoning',
    structuralParallel:
      'GOFAI’s Physical Symbol System and the Frame Problem emerged directly from translating first-order logic and non-monotonic default reasoning into real-time planning agents.',
    keyContrast:
      'Deductive logic prizes monotonic truth preservation independent of time bounds, whereas cognitive agents require defeasible, time-bounded relevance filtering.',
    teachingBridge:
      'Show how McCarthy & Hayes’s logical Frame Problem birthed Fodor’s and Dennett’s wider cognitive architecture crises.',
  },
  {
    targetSuiteId: 'philosophy-of-technology',
    targetSuiteTitle: 'Philosophy of Technology',
    bridgeConcept: 'Cognitive Artifacts, Scaffolding & Technological Mediation',
    structuralParallel:
      'Hutchins’s distributed navigation tools, Clark’s extended notebooks, and Sterelny’s niche construction converge directly with Ihde and Verbeek’s postphenomenological human-technology mediation.',
    keyContrast:
      'Philosophy of technology examines socio-political scripts and hermeneutic mediation of artifacts, whereas 4E cognitive science audits functional boundaries and epistemic offloading.',
    teachingBridge:
      'Pair Hutchins’s ship alidade and chart with Don Ihde’s hermeneutic technological mediation.',
  },
  {
    targetSuiteId: 'ai-ethics',
    targetSuiteTitle: 'AI Ethics & Alignment',
    bridgeConcept: 'Value Alignment, Opacity & Extended Cognitive Dependence',
    structuralParallel:
      'Subsymbolic PDP opacity and dual-process bias parallel algorithmic opacity and alignment risks, while trusting predictive AI assistants raises extended-mind epistemic vulnerability.',
    keyContrast:
      'Cognitive science studies natural/computational mechanisms of understanding and cognitive offloading, whereas AI ethics assesses moral accountability and deceptive hostile scaffolds.',
    teachingBridge:
      'Apply Sterelny’s "hostile epistemic niche" warning to algorithmic recommendation engines embedded inside human extended loops.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Quinean Holism, Fodorian Naturalized Semantics & Rule-Following',
    structuralParallel:
      'Kripke’s Wittgensteinian rule-following skepticism challenges pure dispositional semantics in the exact structural neighborhood of Fodor’s Disjunction Problem and Millikan’s teleosemantics.',
    keyContrast:
      'Recent analytic philosophy tackles rule-following via normative social practice, whereas cognitive science naturalizes content via asymmetric causal dependence or Proper Functions.',
    teachingBridge:
      'Compare Kripke’s "plus vs. quus" skepticism with Fodor’s "horse vs. horse-or-cow" Disjunction Problem side by side.',
  },
  {
    targetSuiteId: 'emerging-philosophy',
    targetSuiteTitle: 'Emerging Fields',
    bridgeConcept: 'Cognitive Penetration, X-Phi & Philosophy of Information',
    structuralParallel:
      'Floridi’s semantic information hierarchies and Nguyen’s hostile epistemic environments directly intersect with psychosemantics, distributed cognition, and predictive error models.',
    keyContrast:
      'Emerging fields analyze macroscopic infospheres and empirical intuition variation, whereas cognitive science specifies algorithmic and sensorimotor processing architectures.',
    teachingBridge:
      'Show how predictive precision bias explains epistemic echo chambers and overconfident belief updating.',
  },
  {
    targetSuiteId: 'indian-philosophy',
    targetSuiteTitle: 'Indian Philosophy',
    bridgeConcept: 'Varela’s Enactive Synthesis & Abhidharma Momentary Perception',
    structuralParallel:
      'Varela, Thompson & Rosch’s *The Embodied Mind* explicitly engaged Buddhist Abhidharma and Madhyamaka non-substantialism to critique Cartesian inner homunculi and ground co-dependent enactive sense-making.',
    keyContrast:
      'Classical Abhidharma/Yogacara seeks liberation from cognitive proliferation (*prapanca*) via contemplative phenomenology, whereas enactive cognitive science builds dynamical sensorimotor models.',
    teachingBridge:
      'Explain why *The Embodied Mind* (1991) weaves Merleau-Ponty alongside Madhyamaka emptiness to dismantle both naive objectivism and inner representational solipsism.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'cogsci-dist-mentalese-english',
    trapName: 'Mentalese as Inner Monologue',
    subfield: 'Computationalism & Language of Thought',
    severity: 'Classic',
    confusedPair: 'Language of Thought (Mentalese) vs. Subvocal Natural Speech',
    whySmartLearnersFallForIt:
      'Introspecting on deliberate thought often produces audible-feeling inner English or native speech.',
    exactDistinction:
      'Mentalese is an innate, non-natural, subpersonal computational code needed *to explain* how infants and animals think and how humans learn natural languages in the first place.',
    primarySourceDisproof:
      'Jerry Fodor, The Language of Thought (1975), Ch. 2: learning a natural language presupposes an unlearned representational medium to formulate semantic hypotheses.',
    quickDiagnosticTest:
      'Ask: "Can a non-speaking pre-linguistic infant reason? If yes, that medium cannot be spoken English."',
    argueToExposeIt:
      'Challenge anyone equating thought with natural language to explain how you learn your *very first* word’s truth conditions without circularity.',
  },
  {
    id: 'cogsci-dist-competence-perf',
    trapName: 'Error-Implies-No-Rule Fallacy',
    subfield: 'Computationalism & Language of Thought',
    severity: 'Classic',
    confusedPair: 'Grammatical Competence vs. Real-Time Performance',
    whySmartLearnersFallForIt:
      'Speakers stumble on complex triply center-embedded sentences and make speech slips constantly.',
    exactDistinction:
      'Competence characterizes the speaker’s internalized recursive rule grammar; performance reflects actual parsing constrained by finite working-memory buffers and attention.',
    primarySourceDisproof:
      'Noam Chomsky, Aspects of the Theory of Syntax (1965), Ch. 1 §1.',
    quickDiagnosticTest:
      'Write the confusing center-embedded sentence down on paper with brackets—if the speaker now judges it grammatical, the bottleneck was working-memory performance, not missing competence.',
    argueToExposeIt:
      'Analogize to arithmetic: forgetting a carry digit doing 6-digit multiplication mentally doesn’t erase your competence in multiplication rules.',
  },
  {
    id: 'cogsci-dist-frame-technical',
    trapName: 'Narrow vs. Epistemological Frame Problem',
    subfield: 'Computationalism & Language of Thought',
    severity: 'Lethal',
    confusedPair: 'McCarthy-Hayes Logical Frame Axioms vs. Dennett/Fodor Relevance Problem',
    whySmartLearnersFallForIt:
      'Both bear the exact name "Frame Problem" in AI and cognitive science.',
    exactDistinction:
      'The technical frame problem asks how formal planning logic specifies non-effects of an action concisely; Fodor/Dennett’s epistemological frame problem asks how holistic central cognition determines *which* beliefs across an unbounded web are relevant to update in real time.',
    primarySourceDisproof:
      'Daniel Dennett, "Cognitive Wheels" (1984); Murray Shanahan, Solving the Frame Problem (1997).',
    quickDiagnosticTest:
      'Check whether the problem disappears with non-monotonic inertia axioms (narrow planning) or persists whenever unbounded background beliefs could become evidentially relevant (epistemological).',
    argueToExposeIt:
      'Remind formal AI engineers that solving inertia axioms in blocks-world still leaves Fodor’s open-world abduction untouched.',
  },
  {
    id: 'cogsci-dist-marr-comp-alg',
    trapName: 'Computational Theory vs. Specific Algorithm',
    subfield: 'Computationalism & Language of Thought',
    severity: 'Classic',
    confusedPair: 'Marr Level 1 (What/Why Function) vs. Level 2 (Representation & Algorithm)',
    whySmartLearnersFallForIt:
      'Both levels are abstract and non-biological compared to physical neurons.',
    exactDistinction:
      'Level 1 specifies the abstract input-output mapping and ecological rationale (e.g., cash-register addition properties: commutativity, zero identity); Level 2 chooses specific symbolic formats (Arabic vs. binary numerals) and step-by-step procedures.',
    primarySourceDisproof:
      'David Marr, Vision (1982), Ch. 1 (cash register illustration).',
    quickDiagnosticTest:
      'Ask: "Would switching from Arabic base-10 arithmetic to binary base-2 arithmetic change this specification?" If yes, you are at Level 2 (algorithm/representation), not Level 1.',
    argueToExposeIt:
      'Point out Marr’s own cash-register example: the laws of addition hold at Level 1 identically regardless of whether Level 2 runs Arabic, Roman, or binary code.',
  },
  {
    id: 'cogsci-dist-massive-fodor',
    trapName: 'Fodor as a Massive Modularist',
    subfield: 'Modularity & Cognitive Architecture',
    severity: 'Lethal',
    confusedPair: 'Fodor’s Input Modularity vs. Cosmides-Tooby / Carruthers Massive Modularity',
    whySmartLearnersFallForIt:
      'Jerry Fodor wrote the Bible of modularity (*The Modularity of Mind*), so students assume he champions modularity everywhere.',
    exactDistinction:
      'Fodor restricted modularity strictly to peripheral perceptual and language *input* analyzers, arguing central belief fixation is fundamentally non-modular, isotropic, and Quinean—and authored *The Mind Doesn’t Work That Way* specifically to attack Massive Modularity.',
    primarySourceDisproof:
      'Jerry Fodor, The Modularity of Mind (1983), Part IV; The Mind Doesn’t Work That Way (2000).',
    quickDiagnosticTest:
      'Check if the theory applies modularity to *higher reasoning and social inference*—if so, it is Cosmides/Tooby/Sperber/Carruthers, the exact target of Fodor’s attack.',
    argueToExposeIt:
      'Quote Fodor’s First Law directly: if Fodor believed the central mind were massively modular, he wouldn’t have despaired of explaining central cognition!',
  },
  {
    id: 'cogsci-dist-penetration-attention',
    trapName: 'Covert Attention Mistaken for Penetration',
    subfield: 'Modularity & Cognitive Architecture',
    severity: 'Subtle',
    confusedPair: 'Pre-Perceptual Attentional Selection vs. Genuine Cognitive Penetration',
    whySmartLearnersFallForIt:
      'Attention changes what you notice and report seeing, making perception appear guided by beliefs.',
    exactDistinction:
      'Directing spatial attention acts like aiming a camera at a different input before early vision runs; true cognitive penetration requires holding fixed attended retinal input while beliefs directly alter internal perceptual computation.',
    primarySourceDisproof:
      'Zenon Pylyshyn (1999); Firestone & Scholl, BBS (2016), Confound #5.',
    quickDiagnosticTest:
      'Ask: "If we equate gaze/spotlight fixation, does the perceptual appearance change disappear?" If yes, it was attentional gating, not penetration.',
    argueToExposeIt:
      'Point out that putting on sunglasses or turning your head isn’t cognitive penetration—neither is shifting covert attention.',
  },
  {
    id: 'cogsci-dist-neural-reuse-anti-func',
    trapName: 'Neural Reuse ≠ Anti-Functionalism',
    subfield: 'Modularity & Cognitive Architecture',
    severity: 'Subtle',
    confusedPair: 'Anatomical Modularity Rejection vs. Complete Functional Undifferentiation',
    whySmartLearnersFallForIt:
      'Seeing single areas active in ten tasks makes learners jump back to equipotential "blank mush" holism.',
    exactDistinction:
      'Michael Anderson’s Neural Reuse denies one-to-one localized anatomical boxes while affirming stable low-level micro-circuit biases that recombine into distinct *functional* coalitions.',
    primarySourceDisproof:
      'Michael L. Anderson, "Neural Reuse" (BBS, 2010); After Phrenology (2014).',
    quickDiagnosticTest:
      'Check whether the claim treats cortex as completely homogeneous (Lashley equipotentiality) vs. specialized micro-circuits combinatorially redeployed.',
    argueToExposeIt:
      'Compare circuits to machine tools on a factory floor: a single lathe performs specialized cuts across ten different products without being an undifferentiated blob.',
  },
  {
    id: 'cogsci-dist-pdp-localist',
    trapName: 'Distributed vs. Localist Connectionism',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    severity: 'Classic',
    confusedPair: 'Distributed PDP Representations vs. Localist Semantic Nodes',
    whySmartLearnersFallForIt:
      'Both draw node-and-arrow graph diagrams representing activation spreading.',
    exactDistinction:
      'Localist networks assign one identifiable node per concept ("grandmother unit"); PDP networks distribute each concept across overlapping patterns of weighted activation over shared sub-conceptual units.',
    primarySourceDisproof:
      'Hinton, McClelland & Rumelhart, PDP Vol. 1 (1986), Ch. 3.',
    quickDiagnosticTest:
      'Delete 10% of random hidden units: a localist network loses specific isolated concepts cleanly; a PDP network exhibits graceful degradation across all concepts.',
    argueToExposeIt:
      'Highlight why graceful degradation and automatic generalization require *overlapping distributed* patterns rather than one-node-one-word localism.',
  },
  {
    id: 'cogsci-dist-smolensky-impl',
    trapName: 'Smolensky’s ICS ≠ Crude Associationism',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    severity: 'Subtle',
    confusedPair: 'Smolensky Tensor-Product ICS vs. Unstructured Behaviorist Association',
    whySmartLearnersFallForIt:
      'Critics routinely paint all connectionist networks as unstructured association tables.',
    exactDistinction:
      'Smolensky’s ICS explicitly constructs mathematical tensor-product role-filler bindings inside continuous vector spaces so subsymbolic neural dynamics exhibit genuine hierarchical compositionality.',
    primarySourceDisproof:
      'Paul Smolensky, "Tensor Product Variable Binding" (AI, 1990); Smolensky & Legendre, The Harmonic Mind (2006).',
    quickDiagnosticTest:
      'Check whether the network separates structural *role vectors* from *filler vectors* via outer products or relies solely on flat feature co-occurrence.',
    argueToExposeIt:
      'Show Fodor’s dilemma actually targeted flat associationists—forcing Fodor & McLaughlin (1990) into a much subtler technical reply against Smolensky’s tensor algebra.',
  },
  {
    id: 'cogsci-dist-dyn-computable',
    trapName: 'Simulated on a PC ≠ Is a PC',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    severity: 'Lethal',
    confusedPair: 'Simulability by a Turing Machine vs. Being a Computational Cognitive Architecture',
    whySmartLearnersFallForIt:
      'Any differential equation (like weather or the Watt governor) can be numerically approximated on a digital laptop.',
    exactDistinction:
      'Van Gelder notes that simulating hurricanes on a supercomputer does not make hurricanes symbol-manipulating computers; the Dynamical Hypothesis concerns the actual continuous causal organization of cognition, not Turing simulability.',
    primarySourceDisproof:
      'Tim van Gelder, "What Might Cognition Be, If Not Computation?" (1995), §4.',
    quickDiagnosticTest:
      'Ask: "Does explaining how the real system physically works appeal to discrete symbolic representations and rules, or continuous coupled differential variables?"',
    argueToExposeIt:
      'Point out the solar system can be simulated in Python too—nobody claims Jupiter manipulates Python floats to keep its orbit!',
  },
  {
    id: 'cogsci-dist-proto-exemplar',
    trapName: 'Prototype vs. Exemplar Retrieval',
    subfield: 'Concepts, Categorization & Core Knowledge',
    severity: 'Classic',
    confusedPair: 'Prototype Summary Abstraction vs. Exemplar Memory Cloud',
    whySmartLearnersFallForIt:
      'Both reject classical definitions, rely on similarity gradients, and explain typicality effects.',
    exactDistinction:
      'Prototype theory abstracts a single average/modal summary representation (discarding individual instances); exemplar theory stores individual remembered instances and preserves correlated feature combinations.',
    primarySourceDisproof:
      'Douglas Medin & Marguerite Schaffer (1978), Context Model of Classification.',
    quickDiagnosticTest:
      'Check sensitivity to *feature correlations* within subcategories (e.g., remembering that small birds sing while large birds don’t): prototypes wash out correlations unless sub-typed, whereas exemplars preserve them automatically.',
    argueToExposeIt:
      'Test with bimodal distributions (e.g., tiny chihuahuas and huge mastiffs): the averaged prototype sits right in the empty middle where few dogs actually exist!',
  },
  {
    id: 'cogsci-dist-fodor-atom-nativism',
    trapName: 'Fodorian Atomism vs. Definitional Concepts',
    subfield: 'Concepts, Categorization & Core Knowledge',
    severity: 'Subtle',
    confusedPair: 'Complex Semantic Primitives vs. Unstructured Atomic Locking',
    whySmartLearnersFallForIt:
      'Since Fodor insists concepts compose systematically ("brown cow"), learners assume individual words like DOORKNOB must also be built from definitions.',
    exactDistinction:
      'Fodor restricts compositionality strictly to *complex phrasal concepts* built out of *lexical atoms*: BROWN COW decomposes into BROWN + COW, whereas lexical atoms themselves (DOG, DOORKNOB) have zero internal structure.',
    primarySourceDisproof:
      'Jerry Fodor, Concepts (1998), Ch. 3 & 5.',
    quickDiagnosticTest:
      'Ask: "Does Fodor analyze BACHELOR internally into UNMARRIED + MAN?" No! Even BACHELOR is an unstructured atom for Fodor to dodge analyticity and holism.',
    argueToExposeIt:
      'Remind students Fodor famously claimed even "DOORKNOB" and "BACHELOR" have no internal conceptual parts—that shock reveals the price of atomism.',
  },
  {
    id: 'cogsci-dist-barsalou-photos',
    trapName: 'Perceptual Symbols ≠ Mental Photographs',
    subfield: 'Concepts, Categorization & Core Knowledge',
    severity: 'Classic',
    confusedPair: 'Barsalou’s Schematic Simulators vs. Humean Static Pictures',
    whySmartLearnersFallForIt:
      'Critics routinely caricature perceptual theories as claiming you hallucinate a full vivid movie inside your skull every time you read a word.',
    exactDistinction:
      'Barsalou’s perceptual symbols are *unconscious, schematic, selective, multimodal* neural patterns ("simulators") extracted across sensory-motor maps—supporting productivity and propositions without conscious picture-viewing.',
    primarySourceDisproof:
      'Lawrence Barsalou, "Perceptual Symbol Systems" (BBS, 1999), §2.2.',
    quickDiagnosticTest:
      'Check if the objection attacks holistic non-compositional snapshots; Barsalou explicitly builds schematic attentional extraction to escape photographic holism.',
    argueToExposeIt:
      'Ask: can you imagine "an animal with fur" without locking onto one exact photographic breed? Schematic selective attention explains why.',
  },
  {
    id: 'cogsci-dist-extended-embodied',
    trapName: 'Embodied vs. Embedded vs. Extended',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    severity: 'Classic',
    confusedPair: 'Bodily Shaping / External Scaffolding vs. Ontological Extension',
    whySmartLearnersFallForIt:
      'All four "E" camps emphasize bodies, actions, and world interactions against disembodied GOFAI.',
    exactDistinction:
      'Embodied stresses bodily morphology/sensorimotor roles; Embedded stresses causal support by external structures; Extended asserts tightly coupled external objects *literally constitute* cognitive states beyond skin and skull.',
    primarySourceDisproof:
      'Andy Clark, Supersizing the Mind (2008); Mark Rowlands, The New Science of the Mind (2010).',
    quickDiagnosticTest:
      'Ask: "If the external notebook is destroyed, did the agent lose an external *tool* (embedded) or a constitutive piece of their *memory/mind* (extended)?"',
    argueToExposeIt:
      'Point out that Rupert and Adams & Aizawa happily endorse *embodied and embedded* cognition while furiously rejecting *extended* cognition.',
  },
  {
    id: 'cogsci-dist-rec-enactivism',
    trapName: 'Autopoietic vs. Sensorimotor vs. Radical Enactivism',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    severity: 'Lethal',
    confusedPair: 'Clarkian Minimal Enaction vs. Hutto & Myin’s Radical Enactivism (REC)',
    whySmartLearnersFallForIt:
      'All reject passive "camera-snapshot" internal representation.',
    exactDistinction:
      'Moderate/action-oriented theorists (Clark) retain frugal internal action-oriented representations, whereas Hutto & Myin’s REC denies that basic biological cognition involves *any* truth-evaluable semantic content prior to public language.',
    primarySourceDisproof:
      'Hutto & Myin, Radicalizing Enactivism (2013), Ch. 1–2.',
    quickDiagnosticTest:
      'Ask: "Does a pre-linguistic cat possess truth-conditional mental representations?" Moderate enactivists/predictive theorists often say yes; REC says flatly no.',
    argueToExposeIt:
      'Highlight the "Hard Problem of Content": REC doesn’t merely shrink inner representations—it bans content entirely from basic minds.',
  },
  {
    id: 'cogsci-dist-coupling-parity',
    trapName: 'Trust & Glue ≠ Unbounded Bloat',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    severity: 'Subtle',
    confusedPair: 'Clark & Chalmers’s Coupled Belief vs. Casual Internet Consultation',
    whySmartLearnersFallForIt:
      'Quick readers treat "the extended mind" as claiming Google or your phone’s unread apps are part of your mind.',
    exactDistinction:
      'Clark & Chalmers explicitly require reliability/constant availability, automatic uncritical endorsement upon retrieval, and easy accessibility—criteria met by Otto’s pocket notebook yet failed by unfamiliar internet searches.',
    primarySourceDisproof:
      'Clark & Chalmers, "The Extended Mind" (1998), p. 17 ("trust and glue" conditions).',
    quickDiagnosticTest:
      'Test automatic endorsement: when you Google a random blog post, do you automatically endorse it before checking? If you pause skeptically, it fails extended belief.',
    argueToExposeIt:
      'Use Otto vs. Wikipedia: if trusting Google blindly violates your epistemic scrutiny filter, Clark & Chalmers themselves exclude it!',
  },
  {
    id: 'cogsci-dist-bayesian-level',
    trapName: 'Bayesian Optimality ≠ Conscious Calculation',
    subfield: 'Predictive Processing, Bayesian Mind & Free Energy',
    severity: 'Classic',
    confusedPair: 'Marr Level-1 Bayesian Idealization vs. Level-2 Mental Calculus',
    whySmartLearnersFallForIt:
      'Critics mock Bayesian cognitive science by observing toddlers don’t compute Bayes’ theorem integrals consciously.',
    exactDistinction:
      'Bayesian rational analysis describes the *computational problem* (Level 1) nature solves approximately via fast heuristics, Monte Carlo particle sampling, or predictive neural circuits (Level 2/3)—not conscious algebra.',
    primarySourceDisproof:
      'Griffiths, Chater & Tenenbaum, Trends in Cognitive Sciences (2008).',
    quickDiagnosticTest:
      'Ask: "Does saying a planetary orbit obeys Kepler’s ellipse equations claim planets carry pocket calculators?" Same confusion for Level-1 Bayesian models.',
    argueToExposeIt:
      'Clarify Marr Level 1 vs. Level 2 immediately—never attack an ideal observer model simply because people can’t recite Bayes’ rule!',
  },
  {
    id: 'cogsci-dist-pp-prediction-guess',
    trapName: 'Prediction Error ≠ Conscious Surprise',
    subfield: 'Predictive Processing, Bayesian Mind & Free Energy',
    severity: 'Subtle',
    confusedPair: 'Subpersonal Precision-Weighted Residual Signal vs. Conscious Expectation',
    whySmartLearnersFallForIt:
      'Everyday English uses "prediction" for explicit conscious wagers about tomorrow’s weather.',
    exactDistinction:
      'In predictive coding, "prediction" denotes rapid, automatic, subpersonal descending neural activity cancelling predictable sensory features—which runs independently of conscious propositional beliefs (as in visual illusions).',
    primarySourceDisproof:
      'Andy Clark, Surfing Uncertainty (2016), Ch. 1–2; Jakob Hohwy (2013).',
    quickDiagnosticTest:
      'Remember the Hollow-Mask Illusion: your conscious propositional belief predicts a *concave* mask, yet subpersonal mid-level visual priors force a *convex* face percept.',
    argueToExposeIt:
      'Point out the paradox: if predictive coding used conscious beliefs, knowing an illusion wouldn’t keep failing!',
  },
  {
    id: 'cogsci-dist-dark-room-trivial',
    trapName: 'Dark Room Answer ≠ Pure Food-Seeking',
    subfield: 'Predictive Processing, Bayesian Mind & Free Energy',
    severity: 'Lethal',
    confusedPair: 'Homeostatic/Epistemic Hyperpriors vs. Naive "Dark Rooms Have No Snacks"',
    whySmartLearnersFallForIt:
      'Beginners answer the Dark Room objection casually by saying "eventually you get hungry."',
    exactDistinction:
      'Friston & Clark answer with *embodied evolutionary hyperpriors* including both interoceptive metabolic bounds *and* expected free-energy minimization driving epistemic foraging (sampling to resolve uncertainty)—which forces exploration long before starvation hits, yet prompts Klein’s falsifiability worry.',
    primarySourceDisproof:
      'Friston, Thornton & Clark, Frontiers in Psychology (2012); Colin Klein (2018).',
    quickDiagnosticTest:
      'Ask: "Why do full, well-fed rats explore mazes curiously instead of sitting still in dark corners?" Epistemic information-gain terms inside expected free energy explain curiosity.',
    argueToExposeIt:
      'Give the full two-part reply (homeostatic priors + epistemic foraging), then sharpen the debate by asking whether elastic hyperpriors risk making FEP unfalsifiable.',
  },
  {
    id: 'cogsci-dist-dretske-teleo',
    trapName: 'Producer Trigger vs. Consumer Proper Function',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    severity: 'Lethal',
    confusedPair: 'Causal Trigger Semantics (Dretske/Fodor) vs. Consumer Teleosemantics (Millikan)',
    whySmartLearnersFallForIt:
      'Both aim to naturalize intentionality inside biology and physics.',
    exactDistinction:
      'Causal-informational accounts look backward at what stimulus reliably *produces* the mental token; Millikan’s consumer teleosemantics looks forward at what world condition downstream *consumers* historically needed for adaptive success.',
    primarySourceDisproof:
      'Ruth Millikan, "Biosemantics" (Journal of Philosophy, 1989).',
    quickDiagnosticTest:
      'Ask: "If a frog’s retina fires identically for small moving black specks and flies, what breaks the tie between BLACK-DOT and NUTRITIOUS-FLY?" Only downstream digestive selection breaks the tie toward FLY (though Neander debates low-church alternatives).',
    argueToExposeIt:
      'Contrast "why did the alarm ring?" (producer) with "why did evolution build ears to flee when it rings?" (consumer).',
  },
  {
    id: 'cogsci-dist-ramsey-srep',
    trapName: 'Receptor Covariance vs. S-Representation',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    severity: 'Subtle',
    confusedPair: 'Simple Feature Detector vs. Exploitable Structural Representation',
    whySmartLearnersFallForIt:
      'Neuroscientists routinely call any stimulus-tuned neuron a "neural representation of edge/face/color."',
    exactDistinction:
      'Ramsey shows causal detector relays carry statistical information without playing a genuinely representational role, whereas genuine S-representations encode relational isomorphism (maps, models) exploited by consumers for planning or detours.',
    primarySourceDisproof:
      'William Ramsey, Representation Reconsidered (2007), Ch. 3–4; Nicholas Shea (2018).',
    quickDiagnosticTest:
      'Ask: "Do downstream circuits exploit *relational patterns* between states (e.g., distance ratios on a map) even offline, or simply react monotonically to firing intensity?"',
    argueToExposeIt:
      'Analogize to a mercury thermometer vs. an architectural blueprint: only the blueprint earns representational work under Ramsey’s job description.',
  },
  {
    id: 'cogsci-dist-dual-process-myth',
    trapName: 'Type 1 = Error / Type 2 = Truth Myth',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    severity: 'Classic',
    confusedPair: 'Normative Accuracy vs. Working-Memory Decoupling Architecture',
    whySmartLearnersFallForIt:
      'Pop presentations contrast "dumb biased System 1" against "wise rational System 2."',
    exactDistinction:
      'Evans & Stanovich define Type 1 purely by autonomous execution without working-memory load, and Type 2 by working-memory-dependent cognitive decoupling—explicitly noting Type 1 drives expert intuition while Type 2 often executes elaborate myside rationalization.',
    primarySourceDisproof:
      'Jonathan Evans & Keith Stanovich, Perspectives on Psychological Science (2013).',
    quickDiagnosticTest:
      'Check if a slow deliberative Type 2 step can still yield biased confabulation (Stanovich’s myside bias); if yes, Type 2 cannot mean "always rational."',
    argueToExposeIt:
      'Ask why clever debaters often use *more* Type 2 working memory not to find truth, but to rationalize an intuitive bias more articulately!',
  },
];
