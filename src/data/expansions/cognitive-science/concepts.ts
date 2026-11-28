import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const addedPrimarySources: string[] = [
  'Noam Chomsky, Aspects of the Theory of Syntax (1965)',
  'Allen Newell & Herbert A. Simon, "Computer Science as Empirical Inquiry: Symbols and Search" (Communications of the ACM, 1976)',
  'Zenon Pylyshyn, Computation and Cognition: Toward a Foundation for Cognitive Science (1984)',
  'Eleanor Rosch, "Cognitive Representations of Semantic Categories" (Journal of Experimental Psychology: General, 1975)',
  'Ruth Garrett Millikan, Language, Thought, and Other Biological Categories (1984)',
  'Fred Dretske, Knowledge and the Flow of Information (1981)',
  'Paul Smolensky, "On the Proper Treatment of Connectionism" (Behavioral and Brain Sciences, 1988)',
  'Tim van Gelder, "What Might Cognition Be, If Not Computation?" (Journal of Philosophy, 1995)',
  'Jerry Fodor, Concepts: Where Cognitive Science Went Wrong (1998)',
  'Lawrence W. Barsalou, "Perceptual Symbol Systems" (Behavioral and Brain Sciences, 1999)',
  'Fred Adams & Kenneth Aizawa, "The Bounds of Cognition" (Philosophical Psychology, 2001)',
  'Peter Carruthers, The Architecture of the Mind (2006)',
  'Andy Clark, Supersizing the Mind: Embodiment, Action, and Cognitive Extension (2008)',
  'Susan Carey, The Origin of Concepts (2009)',
  'Daniel D. Hutto & Erik Myin, Radicalizing Enactivism: Basic Minds Without Content (2013)',
  'Jakob Hohwy, The Predictive Mind (2013)',
  'Andy Clark, Surfing Uncertainty: Prediction, Action, and the Embodied Mind (2016)',
  'Chaz Firestone & Brian J. Scholl, "Cognition Does Not Affect Perception: Evaluating the Evidence for \'Top-Down\' Effects" (Behavioral and Brain Sciences, 2016)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'computationalism-lot',
    name: 'Computationalism & Language of Thought',
    summary:
      'Classical cognitive architecture modeling thought as rule-governed manipulation of syntactically structured mental symbols inside an internal Language of Thought.',
    coreTension:
      'How purely formal syntactic transitions in physical hardware track semantic truth and ecological relevance without triggering the Frame Problem or circular homunculi.',
    whyOftenOverlooked:
      'Beginners routinely confuse inner natural-language monologue with subpersonal Mentalese or conflate Marr’s algorithmic code with neural implementation.',
  },
  {
    id: 'modularity-architecture',
    name: 'Modularity & Cognitive Architecture',
    summary:
      'Architectural division of the mind between fast, domain-specific, informationally encapsulated input systems and holistic central belief fixation, plus debates over massive modularity.',
    coreTension:
      'Whether human cognitive efficiency requires many evolutionarily sculpted, encapsulated Darwinian modules or flexible top-down penetrability and global relevance realization.',
    whyOftenOverlooked:
      'Even advanced students frequently conflate domain specificity (what inputs a system takes) with informational encapsulation (what stored beliefs it can consult).',
  },
  {
    id: 'connectionism-dynamics',
    name: 'Connectionism, Neural Networks & Dynamical Systems',
    summary:
      'Subsymbolic parallel distributed processing (PDP), tensor-product compositional binding, and continuous coupled differential-equation models that challenge discrete symbol crunching.',
    coreTension:
      'Whether distributed weights and continuous state-space trajectories offer a genuinely non-classical cognitive paradigm or remain mere hardware implementations of symbolic computation.',
    whyOftenOverlooked:
      'Discussions often caricature connectionism as pure associationism while overlooking Smolensky’s ICS tensor-product response and van Gelder’s non-representational dynamicism.',
  },
  {
    id: 'concepts-development',
    name: 'Concepts, Categorization & Core Knowledge',
    summary:
      'Competing theories of conceptual structure—classical definitions, prototypes, exemplars, theory-theory, essentialism, Fodorian atomism, perceptual simulators, and developmental core cognition.',
    coreTension:
      'No single format effortlessly satisfies both empirical typicality effects in categorization and the strict compositional productivity of complex concepts like PET FISH.',
    whyOftenOverlooked:
      'Philosophers focus on compositionality and atomism while psychologists focus on typicality gradients and conceptual change, leaving the empirical-philosophical bridge unexamined.',
  },
  {
    id: '4e-cognition',
    name: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    summary:
      'Accounts treating cognition as constitutively shaped by bodily morphology, environmental scaffolding, sensorimotor loops, and tightly coupled external artifacts.',
    coreTension:
      'Separating trivial causal dependence on external props ("coupling-constitution fallacy") from genuine constitutive cognitive extension and non-representational enactive sense-making.',
    whyOftenOverlooked:
      '4E is frequently lumped into a single slogan, erasing sharp splits between Clark’s extended functionalism and Hutto & Myin’s radical anti-representational enactivism.',
  },
  {
    id: 'predictive-bayesian',
    name: 'Predictive Processing, Bayesian Mind & Free Energy',
    summary:
      'Probabilistic rational analysis, hierarchical predictive coding, precision-weighted gain control, and Friston’s Free Energy Principle unifying perception and active inference.',
    coreTension:
      'Whether Markov blankets isolate an inferential brain locked behind a sensory veil (Hohwy) or seamlessly couple brain, body, and world into active-inference loops (Clark & Kirchhoff).',
    whyOftenOverlooked:
      'Subpersonal Bayesian error signals are often misread as conscious propositional guesses, and the Dark Room Problem is frequently misunderstood outside evolutionary priors.',
  },
  {
    id: 'psychosemantics-metacognition',
    name: 'Psychosemantics, Teleosemantics & Metacognition',
    summary:
      'Naturalistic theories of how internal states acquire intentional content—informational, asymmetric causal dependence, teleosemantic—alongside Ramsey’s challenge and mindreading/metacognition debates.',
    coreTension:
      'Explaining how physical neural states can *misrepresent* (the disjunction problem) without smuggling in normative semantics or stretching "representation" to trivial causal covariance.',
    whyOftenOverlooked:
      'Introductory cognitive science courses teach computational representations while skipping the foundational psychosemantic puzzle of how symbols get meaning in the first place.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Physical Symbol System',
    tradition: 'Classical AI & Cognitive Architecture',
    meaning:
      'A physical system comprising manipulable symbol patterns combined into complex expressions by structural rules, hypothesized by Newell and Simon to be necessary and sufficient for general intelligent action.',
    source: 'Allen Newell & Herbert A. Simon, "Computer Science as Empirical Inquiry" (1976)',
    contrastTerm: 'Subsymbolic Distributed Activation',
    teachingCue:
      'Ask students: why did Newell & Simon tie general intelligence specifically to *physical* symbol manipulation rather than disembodied logic?',
  },
  {
    term: 'Frame Problem',
    tradition: 'Classical AI / Philosophy of Cognitive Science',
    meaning:
      'Originally the logical puzzle of representing which facts remain unchanged after an action without explicitly listing every non-effect; broadened by Dennett and Fodor into determining which beliefs are relevant to update in real time.',
    source: 'John McCarthy & Patrick Hayes (1969); Daniel Dennett (1984); Jerry Fodor (1983)',
    contrastTerm: 'Domain-Specific Heuristic Filtering',
    teachingCue:
      'Use Dennett’s bomb-on-the-wagon robot parable to show why checking irrelevant consequences paralyzes purely logical inference.',
  },
  {
    term: 'Cognitive Penetrability',
    tradition: 'Perception & Modularity Theory',
    meaning:
      'The hypothesis that high-level beliefs, desires, expectations, or concepts directly alter the internal computational processing and phenomenological output of early perception.',
    source: 'Zenon Pylyshyn, Computation and Cognition (1984); "Is Vision Continuous with Cognition?" (1999)',
    contrastTerm: 'Informational Encapsulation',
    teachingCue:
      'Contrast genuine perceptual alteration with pre-perceptual eye-movement shifts and post-perceptual judgment bias.',
  },
  {
    term: 'Massive Modularity',
    tradition: 'Evolutionary Psychology & Cognitive Architecture',
    meaning:
      'The thesis that not merely peripheral sensory/language systems, but virtually the entire human mind—including reasoning, social exchange, and mindreading—consists of evolved domain-specific Darwinian modules.',
    source: 'Dan Sperber (1994); Leda Cosmides & John Tooby (1994); Peter Carruthers (2006)',
    contrastTerm: 'Fodorian Peripheral-Only Modularity',
    teachingCue:
      'Point out the irony: Fodor championed modularity for perception yet fiercely attacked massive modularity for central thought.',
  },
  {
    term: 'Tensor Product Representation',
    tradition: 'Integrated Connectionist/Symbolic (ICS) Architecture',
    meaning:
      'A distributed vector representation formed by taking outer tensor products of role vectors and filler vectors, allowing continuous neural networks to encode structured role-filler bindings without discrete symbol strings.',
    source: 'Paul Smolensky, "Tensor Product Variable Binding" (Artificial Intelligence, 1990)',
    contrastTerm: 'Classical Symbolic Concatenation',
    teachingCue:
      'Describe tensor binding as superimposing orthogonal structural roles and conceptual fillers inside one high-dimensional activation vector.',
  },
  {
    term: 'Graceful Degradation',
    tradition: 'Parallel Distributed Processing (PDP)',
    meaning:
      'The property of distributed neural networks whereby partial damage, noise, or missing inputs produce gradual, proportional accuracy decline rather than sudden catastrophic failure.',
    source: 'Rumelhart & McClelland, Parallel Distributed Processing (1986)',
    contrastTerm: 'Brittle Symbolic Failure',
    teachingCue:
      'Compare tearing a page from a lookup table (catastrophic loss) to blurring a hologram (graceful degradation).',
  },
  {
    term: 'Dynamical Hypothesis',
    tradition: 'Dynamical Cognitive Science',
    meaning:
      'The claim that cognitive agents are best modeled not as digital symbol-manipulating computers, but as continuous, coupled, time-dependent dynamical systems governed by differential equations.',
    source: 'Tim van Gelder, "What Might Cognition Be, If Not Computation?" (1995)',
    contrastTerm: 'Discrete Algorithmic Computation',
    teachingCue:
      'Use the Watt centrifugal governor to show smooth real-time control without internal representation, decoding, or discrete clock cycles.',
  },
  {
    term: 'Basic-Level Category',
    tradition: 'Prototype & Categorization Psychology',
    meaning:
      'The intermediate level of taxonomic abstraction (e.g., DOG or CHAIR, between superordinate ANIMAL/FURNITURE and subordinate POODLE/ROCKER) that maximizes cue validity, fastest naming, and shared motor/visual gestalt.',
    source: 'Eleanor Rosch et al., "Basic Objects in Natural Categories" (Cognitive Psychology, 1976)',
    contrastTerm: 'Superordinate & Subordinate Taxa',
    teachingCue:
      'Test the class: asked what they are sitting on, people spontaneously say "chair," rarely "furniture" or "ergonomic mesh task-seat."',
  },
  {
    term: 'Psychological Essentialism',
    tradition: 'Theory-Theory & Developmental Concept Research',
    meaning:
      'The cognitive bias to treat natural-kind categories as governed by a hidden, unchanging causal essence (e.g., internal DNA or microstructure) that persists beneath superficial perceptual transformations.',
    source: 'Douglas Medin & Andrew Ortony (1989); Susan Gelman, The Essential Child (2003)',
    contrastTerm: 'Similarity-Based Prototype Categorization',
    teachingCue:
      'Recall Frank Keil’s skunk-painted-like-a-raccoon experiment: young older children judge the creature remains a skunk because of its insides.',
  },
  {
    term: 'Perceptual Symbol Systems',
    tradition: 'Grounded / Embodied Concept Theory',
    meaning:
      'Barsalou’s framework replacing amodal arbitrary symbols with modal neural reactivation across sensory-motor areas ("simulators") extracted selectively from perceptual experience.',
    source: 'Lawrence W. Barsalou, "Perceptual Symbol Systems" (1999)',
    contrastTerm: 'Amodal Arbitrary Symbols (Mentalese)',
    teachingCue:
      'Notice that perceptual symbols are *schematic* multimodal simulations, not static photographic snapshots.',
  },
  {
    term: 'Epistemic Action',
    tradition: 'Situated & Scaffolded Cognition',
    meaning:
      'Physical actions performed on the external environment whose primary function is to simplify internal computation—reducing memory load, search time, or error—rather than directly advancing a pragmatic physical goal.',
    source: 'David Kirsh & Paul Maglio, "On Distinguishing Epistemic from Pragmatic Action" (Cognitive Science, 1994)',
    contrastTerm: 'Pragmatic Goal-Directed Action',
    teachingCue:
      'Tetris players rotating falling blocks on screen instead of mentally rotating them perform computation directly in sensorimotor space.',
  },
  {
    term: 'Coupling-Constitution Fallacy',
    tradition: 'Critique of Extended Cognition',
    meaning:
      'The alleged error of inferring from the fact that an internal process is causally coupled to an external object (e.g., a notebook or smartphone) that the external object is a literal constituent of the cognitive process.',
    source: 'Fred Adams & Kenneth Aizawa, "The Bounds of Cognition" (2001)',
    contrastTerm: 'Parity Principle Active Externalism',
    teachingCue:
      'Use Adams & Aizawa’s bimetallic thermostat analogy: heating expands a strip via causal coupling, yet the furnace is not *part* of the thermostat’s internal expansion.',
  },
  {
    term: 'Cognitive Bloat',
    tradition: 'Extended Mind Debates',
    meaning:
      'The worry that relaxing intracranial boundaries admits too much into an agent’s mind—making unread encyclopedias, web search engines, or casual phone directories count as part of one’s standing beliefs.',
    source: 'Andy Clark & David Chalmers (1998); Robert Rupert (2004)',
    contrastTerm: 'Trust-and-Glue Integration Criteria',
    teachingCue:
      'Show how Clark & Chalmers’s three "glue and trust" constraints specifically block the entire internet from counting as your beliefs.',
  },
  {
    term: 'Radical Enactivism (REC)',
    tradition: 'Non-Representational Cognitive Science',
    meaning:
      'Hutto and Myin’s position that basic biological cognition consists purely of contentless, dynamically unfolding organism-environment interactions, reserving truth-evaluable semantic content strictly for linguistically scaffolded human thought.',
    source: 'Daniel D. Hutto & Erik Myin, Radicalizing Enactivism (2013)',
    contrastTerm: 'Action-Oriented Representationalism',
    teachingCue:
      'Highlight the "Hard Problem of Content": REC asks how bare physical covariance can yield semantic truth conditions before public language.',
  },
  {
    term: 'Precision Weighting',
    tradition: 'Predictive Processing / Computational Neuroscience',
    meaning:
      'The adaptive estimation of the inverse variance (reliability/signal-to-noise ratio) of prediction errors, functioning neurobiologically as synaptic gain modulation and psychologically as attention.',
    source: 'Harriet Feldman & Karl Friston (2010); Andy Clark, Surfing Uncertainty (2016)',
    contrastTerm: 'Unweighted Prediction-Error Propagation',
    teachingCue:
      'Describe precision as a volume knob: turn up error gain in bright daylight (trust eyes), turn it down in thick fog (trust priors).',
  },
  {
    term: 'Markov Blanket',
    tradition: 'Bayesian Networks & Active Inference',
    meaning:
      'A statistical boundary of sensory and active states that renders an organism’s internal states conditionally independent of external world states given the blanket states.',
    source: 'Judea Pearl (1988); Karl Friston (2013); Jakob Hohwy (2016)',
    contrastTerm: 'Unbounded Ecological Continuity',
    teachingCue:
      'Clarify both readings: Hohwy sees a skull-bound veil isolating internal inference; Clark/Kirchhoff see nested, shifting blankets across tools and bodies.',
  },
  {
    term: 'Disjunction Problem',
    tradition: 'Naturalized Psychosemantics',
    meaning:
      'The challenge for causal-informational theories of mental content: if tokening the symbol HORSE can be caused by both horses and distant cows on dark nights, why does the symbol mean HORSE rather than HORSE-OR-COW-ON-A-DARK-NIGHT?',
    source: 'Jerry Fodor, Psychosemantics (1987); A Theory of Content (1990)',
    contrastTerm: 'Asymmetric Causal Dependence',
    teachingCue:
      'Ask: if misrepresentation is causally produced just like true representation, how does nature distinguish an error from a disjunctive concept?',
  },
  {
    term: 'Teleosemantics (Biosemantics)',
    tradition: 'Evolutionary Psychosemantics',
    meaning:
      'Ruth Millikan’s theory grounding intentional mental content and truth-conditions in evolutionary Proper Functions—the biological mapping conditions under which consumer mechanisms historically succeeded.',
    source: 'Ruth Garrett Millikan, Language, Thought, and Other Biological Categories (1984)',
    contrastTerm: 'Purely Informational Covariance Semantics',
    teachingCue:
      'Notice the receiver twist: Millikan grounds content in what the *consumer* mechanism needs the sign to indicate, not merely what fires the *producer*.',
  },
  {
    term: 'Core Cognition',
    tradition: 'Developmental Cognitive Science',
    meaning:
      'Domain-specific, evolutionarily ancient, early-developing perceptual-conceptual systems—tracking bounded physical objects, approximate number, intentional agents, and basic geometry—that support later conceptual bootstrapping.',
    source: 'Elizabeth Spelke (2000); Susan Carey, The Origin of Concepts (2009)',
    contrastTerm: 'Blank-Slate Domain-General Association',
    teachingCue:
      'Show how infants’ violation-of-expectation looking times reveal pre-linguistic object permanence and approximate numerosity.',
  },
  {
    term: 'Dual-Process Architecture (Type 1 vs. Type 2)',
    tradition: 'Reasoning & Decision Cognitive Science',
    meaning:
      'The division between fast, autonomous, working-memory-light Type 1 heuristics and slow, working-memory-demanding Type 2 reflective simulation and decoupling.',
    source: 'Jonathan St. B. T. Evans & Keith E. Stanovich (2013); Daniel Kahneman (2011)',
    contrastTerm: 'Unitary Single-Process Rationality',
    teachingCue:
      'Warn against the myth that Type 1 = always wrong and Type 2 = infallible: expert chess intuition is Type 1, and Type 2 often merely rationalizes.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // Subfield 1: Computationalism & Language of Thought (6 concepts)
  {
    id: 'cogsci-pss-hypothesis',
    name: 'Physical Symbol System Hypothesis',
    tier: 'Basic',
    subfield: 'Computationalism & Language of Thought',
    definition:
      'Newell and Simon’s foundational claim that a physical symbol system—discrete physical patterns combined into expressions and transformed by syntactic rules—possesses the necessary and sufficient means for general intelligent action.',
    intuitiveAnalogy:
      'Just as physical billiard balls can be arranged into mechanical counters, physical voltage patterns in silicon or neural spikes can physically instantiate logical symbols whose collisions enact intelligent reasoning.',
    mechanism:
      'Symbols designate external objects or internal expressions; heuristic search explores problem spaces by applying operators to symbol structures under means-ends analysis.',
    nuanceAndEdgeCases:
      'Critics challenge both necessity (dynamical robots and neural networks act intelligently without explicit discrete symbol search) and sufficiency (Searle’s Chinese Room argues syntax alone misses semantic understanding).',
    argueAndTeachPlaybook:
      'When defending GOFAI’s historical importance, highlight how Newell & Simon bridged abstract Turing computation and empirical problem-solving protocols; when critiquing it, introduce real-time perceptual-motor scaling bottlenecks.',
    linkedConceptIds: ['cogsci-lot', 'cogsci-marr-tri-level', 'cogsci-frame-problem'],
    linkedSuiteIds: ['philosophy-of-ai', 'philosophy-of-mind'],
    primarySource: 'Allen Newell & Herbert A. Simon, Communications of the ACM (1976)',
    recallAnchor: 'PSSH: Physical symbol manipulation is both necessary and sufficient for general intelligence.',
  },
  {
    id: 'cogsci-competence-performance',
    name: 'Competence vs. Performance Distinction',
    tier: 'Basic',
    subfield: 'Computationalism & Language of Thought',
    definition:
      'Chomsky’s methodological separation between an agent’s idealized internalized generative rule system (competence) and actual real-time behavioral output constrained by memory, fatigue, and attention (performance).',
    intuitiveAnalogy:
      'A master pianist’s theoretical knowledge of a sonata (competence) remains intact even when trembling fingers or a broken piano key cause stumbled notes during a live concert (performance).',
    mechanism:
      'Center-embedded sentences like "The rat the cat the dog chased bit died" are licensed by recursive competence yet overwhelm finite working-memory buffers in real-time performance.',
    nuanceAndEdgeCases:
      'Connectionists and usage-based linguists argue over-relying on competence renders theories unfalsifiable by labeling every disconfirming behavior a mere "performance error."',
    argueAndTeachPlaybook:
      'Use doubly center-embedded sentences in class to prove students understand the grammatical rule once written on paper even though their live parser chokes.',
    linkedConceptIds: ['cogsci-lot', 'cogsci-poverty-stimulus', 'cogsci-marr-tri-level'],
    linkedSuiteIds: ['philosophy-of-mind', 'recent-philosophy'],
    primarySource: 'Noam Chomsky, Aspects of the Theory of Syntax (1965), Ch. 1',
    recallAnchor: 'Competence = idealized recursive rule system; Performance = real-time output under finite memory limits.',
  },
  {
    id: 'cogsci-poverty-stimulus',
    name: 'Poverty of the Stimulus & Linguistic Nativism',
    tier: 'Basic',
    subfield: 'Computationalism & Language of Thought',
    definition:
      'Chomsky’s argument that the finite, noisy, largely positive linguistic input children hear underdetermines mature hierarchical syntactic competence, implicating innate domain-specific constraints (Universal Grammar).',
    intuitiveAnalogy:
      'Receiving twenty scattered photographs of a bridge without blueprints does not specify its hidden load-bearing trusses unless an engineer already brings structural architectural constraints to the reconstruction.',
    mechanism:
      'Children automatically prefer structure-dependent syntactic rules (fronting the main-clause auxiliary rather than the linearly first auxiliary in "The man who is tall is happy" -> "Is the man who is tall happy?") without explicit negative error training.',
    nuanceAndEdgeCases:
      'Bayesian language acquisition models (Perfors, Tenenbaum & Regier, 2011) and modern LLMs debate whether domain-general hierarchical statistical priors (simplicity bias) suffice without innate Universal Grammar parameters.',
    argueAndTeachPlaybook:
      'Always illustrate with auxiliary fronting rather than vocabulary size; the argument turns on *which* hypotheses children never even entertain.',
    linkedConceptIds: ['cogsci-competence-performance', 'cogsci-lot', 'cogsci-bayesian-rational'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-ai'],
    primarySource: 'Noam Chomsky, Aspects of the Theory of Syntax (1965); Rules and Representations (1980)',
    recallAnchor: 'Structure-dependent syntax emerges without negative evidence -> innate inductive constraints.',
  },
  {
    id: 'cogsci-turing-rtm',
    name: 'Syntactic Engine & Representational Theory of Mind (RTM)',
    tier: 'Intermediate',
    subfield: 'Computationalism & Language of Thought',
    definition:
      'Fodor and Pylyshyn’s synthesis identifying propositional attitudes (believing P, desiring Q) as computational relations to internal mental representations manipulated by structure-sensitive syntactic operations.',
    intuitiveAnalogy:
      'An automated bank ledger moves physical ink marks strictly by numerical formatting rules, yet because the formatting tracks monetary deposits, purely physical syntax preserves financial truth.',
    mechanism:
      'Physical causal mechanisms read formal geometric/syntactic shape (not ghostly meaning directly); because syntactic derivations mirror logical entailment, physical causation executes rational inference.',
    nuanceAndEdgeCases:
      'Requires solving how symbols acquire semantic content (psychosemantics) and leaves open whether non-propositional mental states like moods or perceptual images fit RTM.',
    argueAndTeachPlaybook:
      'Show that RTM turns Descartes’s mystery of how meanings push muscles into Turing’s solved problem of how syntax mirrors semantics.',
    linkedConceptIds: ['cogsci-lot', 'cogsci-pss-hypothesis', 'cogsci-disjunction-problem'],
    linkedSuiteIds: ['philosophy-of-mind', 'logic'],
    primarySource: 'Jerry Fodor, Psychosemantics (1987); Zenon Pylyshyn, Computation and Cognition (1984)',
    recallAnchor: 'Take care of the syntax, and the semantics will take care of itself (Haugeland’s motto).',
  },
  {
    id: 'cogsci-frame-problem',
    name: 'The Frame Problem & Relevance Realization',
    tier: 'Advanced',
    subfield: 'Computationalism & Language of Thought',
    definition:
      'The computational intractability of deciding which facts change and which stored beliefs remain relevant to update after an action without exhaustively scanning one’s entire knowledge base.',
    intuitiveAnalogy:
      'A robot programmed to fetch a battery off a wagon with a ticking bomb calculates that pulling the wagon moves the battery, then stalls indefinitely verifying whether pulling the wagon changed the color of the walls or the Prime Minister’s birthday.',
    mechanism:
      'In classical logic, updating knowledge requires frame axioms specifying non-effects; in holistic central belief fixation, checking every potentially relevant belief scales combinatorially.',
    nuanceAndEdgeCases:
      'Narrow technical frame axioms in planning logic (Shanahan) differ from Fodor’s and Dennett’s generalized epistemological relevance problem—for which Fodor famously drew a pessimistic boundary around cognitive science.',
    argueAndTeachPlaybook:
      'Use Dennett’s R1, R1D1, and R2D1 robot vignette to make combinatorial explosion visceral before connecting it to Fodor’s Isotropy.',
    linkedConceptIds: ['cogsci-pss-hypothesis', 'cogsci-isotropy-quineanism', 'cogsci-modularity'],
    linkedSuiteIds: ['philosophy-of-ai', 'epistemology'],
    primarySource: 'Daniel Dennett, "Cognitive Wheels" (1984); Jerry Fodor, The Modularity of Mind (1983)',
    recallAnchor: 'Ignoring irrelevant truths fast enough to act in real time is the core puzzle of central intelligence.',
  },
  {
    id: 'cogsci-marr-mechanistic',
    name: 'Marr’s Levels & Multilevel Mechanistic Revision',
    tier: 'Expert',
    subfield: 'Computationalism & Language of Thought',
    definition:
      'Contemporary evaluation of Marr’s top-down tri-level autonomy alongside mechanistic neuroscience, asking whether algorithms are Substrate-neutral or tightly constrained by biological circuit organization.',
    intuitiveAnalogy:
      'Software designers once treated CPU hardware as irrelevant, yet GPU parallel matrix hardware completely reshaped which machine-learning algorithms became feasible—showing implementation constrains algorithm selection.',
    mechanism:
      'While Marr prioritized deriving the computational problem before searching for algorithms, multilevel mechanists (Bechtel, Craver, Shagrir) show bottom-up circuit constraints reciprocally revise computational and algorithmic posits.',
    nuanceAndEdgeCases:
      'Bechtel and Shagrir emphasize that Marr’s computational level itself contains an external ecological "why" (mapping world physics like smooth surfaces) alongside an internal input-output specification.',
    argueAndTeachPlaybook:
      'Correct the textbook caricature of Marr as strict top-down autonomy: Marr explicitly demanded neurophysiological realism on the implementational side of stereo vision.',
    linkedConceptIds: ['cogsci-marr-tri-level', 'cogsci-systematicity', 'cogsci-predictive-processing'],
    linkedSuiteIds: ['neurophilosophy', 'philosophy-of-science'],
    primarySource: 'David Marr, Vision (1982); Oron Shagrir (2010); Carl Craver (2007)',
    recallAnchor: 'Marr’s computational level answers both internal math (what) and external ecology (why), constrained reciprocally by circuits.',
  },

  // Subfield 2: Modularity & Cognitive Architecture (6 concepts)
  {
    id: 'cogsci-fodor-nine-criteria',
    name: 'Fodor’s Nine Criteria of Input Modularity',
    tier: 'Intermediate',
    subfield: 'Modularity & Cognitive Architecture',
    definition:
      'Fodor’s diagnostic cluster characterizing perceptual and linguistic input analyzers: domain specificity, mandatory operation, limited central access, speed, informational encapsulation, shallow outputs, fixed neural architecture, characteristic breakdown, and ontogenetic regularity.',
    intuitiveAnalogy:
      'An airport X-ray scanner cannot look up passenger itineraries or reconsider whether luggage rules make political sense; it automatically outputs an image of dense objects every time a bag enters.',
    mechanism:
      'Input systems trade flexibility for speed by hardwiring narrow computational heuristics over fixed proprietary databases, handing "shallow" representations (e.g., 2.5D sketches, basic categories) upward to central systems.',
    nuanceAndEdgeCases:
      'Fodor stressed modularity comes in degrees ("more or less modular") and singled out informational encapsulation—not domain specificity—as the indispensable theoretical core.',
    argueAndTeachPlaybook:
      'When auditing putative modules (like a "reading module"), check whether it meets encapsulation and innate fixed architecture rather than mere acquired automaticity.',
    linkedConceptIds: ['cogsci-modularity', 'cogsci-cog-penetrability', 'cogsci-massive-modularity'],
    linkedSuiteIds: ['neurophilosophy', 'philosophy-of-mind'],
    primarySource: 'Jerry Fodor, The Modularity of Mind (1983), Part III',
    recallAnchor: 'Nine traits cluster in input analyzers; encapsulation + mandatory speed anchor the syndrome.',
  },
  {
    id: 'cogsci-cog-penetrability',
    name: 'Cognitive Penetrability & The Firestone-Scholl Critique',
    tier: 'Intermediate',
    subfield: 'Modularity & Cognitive Architecture',
    definition:
      'The debate over whether beliefs, desires, and linguistic concepts directly alter early perceptual processing, sharpened by Firestone & Scholl’s systematic methodological critique of putative top-down perceptual effects.',
    intuitiveAnalogy:
      'Wearing glasses tinted by your wishes would be cognitive penetration; merely turning your head toward chocolate when hungry or guessing ambiguously on a survey is not.',
    mechanism:
      'Firestone & Scholl identify six recurring confounds—overly confirmatory predictions, judgment vs. perception confusion, demand characteristics, low-level feature differences, peripheral attentional shifts, and memory/recognition effects.',
    nuanceAndEdgeCases:
      'Even if attention redirects gaze (changing retinal input), Pylyshyn distinguishes attentional gating *prior* to early vision from genuine semantic penetration *inside* early visual computations.',
    argueAndTeachPlaybook:
      'Teach the six Firestone-Scholl pitfalls as a checklist whenever a paper claims "mood makes hills look steeper" or "race primes alter lightness perception."',
    linkedConceptIds: ['cogsci-modularity', 'cogsci-fodor-nine-criteria', 'cogsci-pp-penetration'],
    linkedSuiteIds: ['philosophy-of-science', 'philosophy-of-mind'],
    primarySource: 'Zenon Pylyshyn (1999); Chaz Firestone & Brian J. Scholl, BBS (2016)',
    recallAnchor: 'Before declaring perception penetrated, rule out attention shifts and post-perceptual response bias.',
  },
  {
    id: 'cogsci-isotropy-quineanism',
    name: 'Central Cognition: Isotropy, Quineanism & Fodor’s First Law',
    tier: 'Advanced',
    subfield: 'Modularity & Cognitive Architecture',
    definition:
      'Fodor’s characterization of central belief fixation as globally interconnected (any fact can confirm any hypothesis) and holistic (confirmation depends on overall simplicity/coherence), leading to his pessimistic "First Law of the Nonexistence of Cognitive Science."',
    intuitiveAnalogy:
      'In scientific detective work, a botanical clue on a shoe might overturn an astronomical hypothesis—there is no pre-fenced boundary telling central thought which database drawers to lock.',
    mechanism:
      'Because central reasoning is both isotropic (unbounded evidential relevance) and Quinean (sensitive to global simplicity across the entire belief web), local computational heuristics fail to isolate relevant premises without losing rationality.',
    nuanceAndEdgeCases:
      'Fodor’s pessimism targets *classical computational* explanations of central thought; defenders of Bayesian networks, heuristic bounded rationality, and predictive processing reject his conclusion that global relevance cannot be approximated.',
    argueAndTeachPlaybook:
      'Contrast Fodor’s triumphalism about peripheral vision/syntax with his humbling warning that the closer a process gets to global common sense, the less we know how to formalize it.',
    linkedConceptIds: ['cogsci-frame-problem', 'cogsci-modularity', 'cogsci-massive-modularity'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-science'],
    primarySource: 'Jerry Fodor, The Modularity of Mind (1983), Part IV; The Mind Doesn’t Work That Way (2000)',
    recallAnchor: 'Fodor’s First Law: the more global (isotropic/Quinean) a cognitive process, the less anybody understands it.',
  },
  {
    id: 'cogsci-massive-modularity',
    name: 'Massive Modularity Hypothesis (Cosmides/Tooby & Carruthers)',
    tier: 'Advanced',
    subfield: 'Modularity & Cognitive Architecture',
    definition:
      'Evolutionary psychologists’ and Carruthers’s thesis that natural selection solves combinatorial tractability by building the entire mind—including social reasoning, cheater detection, and theory of mind—out of specialized functional modules.',
    intuitiveAnalogy:
      'Rather than one slow, general-purpose pocket knife trying to chop wood, open cans, and perform surgery, natural selection packs a Swiss Army knife full of task-optimized blades.',
    mechanism:
      'In Carruthers’s weakened modularity, central modules are *frugal* (consulting narrow local databases under resource bounds) rather than strictly Fodorian encapsulated, integrated flexibly via natural-language mental rehearsal.',
    nuanceAndEdgeCases:
      'Fodor (*The Mind Doesn’t Work That Way*, 2000) poses the Input/Routing Paradox: if central cognition consists solely of modules, what non-modular system routes incoming inputs to the right module?',
    argueAndTeachPlaybook:
      'Always distinguish Fodor’s strict peripheral modularity (encapsulated input analyzers) from Carruthers’s Darwinian frugality modules.',
    linkedConceptIds: ['cogsci-modularity', 'cogsci-fodor-nine-criteria', 'cogsci-isotropy-quineanism'],
    linkedSuiteIds: ['neurophilosophy', 'emerging-philosophy'],
    primarySource: 'Leda Cosmides & John Tooby (1994); Peter Carruthers, The Architecture of the Mind (2006)',
    recallAnchor: 'Massive modularity swaps strict sensory encapsulation for frugal computational tractability—yet faces Fodor’s routing paradox.',
  },
  {
    id: 'cogsci-neural-reuse-modularity',
    name: 'Neural Reuse & Massive Redeployment vs. Anatomical Modularity',
    tier: 'Expert',
    subfield: 'Modularity & Cognitive Architecture',
    definition:
      'Michael Anderson’s empirical challenge to rigid anatomical modularity, showing single neural circuits are repeatedly co-opted across diverse cognitive domains (language, arithmetic, motor control) through shifting functional coalitions.',
    intuitiveAnalogy:
      'Rather than building a brand-new factory for each product, evolution rewires existing specialized machine tools into different assembly pipelines depending on the task.',
    mechanism:
      'Functional neuroimaging meta-analyses reveal low neural selectivity across Brodmann areas: evolutionary conservation favors recombining ancient sensorimotor circuits into novel cognitive networks.',
    nuanceAndEdgeCases:
      'Neural reuse undermines Fodor’s "fixed neural architecture" criterion for specialized organs, yet leaves room for transient, task-assembled *functional* encapsulation.',
    argueAndTeachPlaybook:
      'Connect neural reuse directly to reverse-inference failure in neurophilosophy: because regions are multi-tasked, lighting up Broca’s area does not prove syntax alone is running.',
    linkedConceptIds: ['cogsci-fodor-nine-criteria', 'cogsci-massive-modularity', 'cogsci-marr-mechanistic'],
    linkedSuiteIds: ['neurophilosophy', 'philosophy-of-science'],
    primarySource: 'Michael L. Anderson, "Neural Reuse: A Fundamental Organizational Principle of the Brain" (BBS, 2010)',
    recallAnchor: 'Evolution recycles existing circuits into new functional coalitions rather than carving single-purpose brain boxes.',
  },
  {
    id: 'cogsci-global-workspace-arch',
    name: 'Global Neuronal Workspace as Central Architecture',
    tier: 'Expert',
    subfield: 'Modularity & Cognitive Architecture',
    definition:
      'Baars and Dehaene’s architectural bridge resolving Fodor’s central-system puzzle by positing specialized non-conscious processors competing to broadcast information globally across long-range frontoparietal hubs.',
    intuitiveAnalogy:
      'Dozens of backstage specialists whisper in isolated booths (modules) until one urgent memo wins the spotlight on a central theater stage visible to every department simultaneously.',
    mechanism:
      'Non-linear "ignition" across prefrontal-parietal pyramidal axons sustains metastable recurrent firing, making selected content globally available for report, planning, and cross-module synthesis.',
    nuanceAndEdgeCases:
      'Provides a concrete neural mechanism for Fodor’s *informationally unencapsulated* central exchange while demonstrating that most local processing remains parallel, unconscious, and semi-encapsulated.',
    argueAndTeachPlaybook:
      'Use Global Workspace to show how modern cognitive neuroscience preserves modular division of labor *and* flexible central integration without homunculi.',
    linkedConceptIds: ['cogsci-modularity', 'cogsci-isotropy-quineanism', 'cogsci-dual-process'],
    linkedSuiteIds: ['consciousness-studies', 'neurophilosophy'],
    primarySource: 'Bernard Baars, A Cognitive Theory of Consciousness (1988); Stanislas Dehaene et al. (2011)',
    recallAnchor: 'Specialized local processors + global frontoparietal broadcast = central integration without magic.',
  },

  // Subfield 3: Connectionism, Neural Networks & Dynamical Systems (6 concepts)
  {
    id: 'cogsci-pdp-distributed',
    name: 'Parallel Distributed Processing & Graceful Degradation',
    tier: 'Basic',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    definition:
      'Cognitive models in which representations consist of overlapping activation patterns across many simple processing units and long-term knowledge resides in continuous synaptic connection weights.',
    intuitiveAnalogy:
      'Instead of storing a photograph in a single numbered file folder, an interference hologram encodes every portion of the scene across the whole glass plate—scratch a corner and the entire image only dims slightly.',
    mechanism:
      'Input vectors propagate in parallel through weighted hidden layers; learning algorithms (backpropagation, Hebbian plasticity) adjust weights incrementally to minimize output error over statistical ensembles.',
    nuanceAndEdgeCases:
      'PDP networks excel at constraint satisfaction, pattern completion, and content-addressable memory, yet standard feed-forward models struggle with catastrophic forgetting and systematic variable binding.',
    argueAndTeachPlaybook:
      'Contrast localist lookup tables against distributed weight matrices to explain why brain lesions degrade memory proportionally rather than deleting single words cleanly.',
    linkedConceptIds: ['cogsci-systematicity', 'cogsci-smolensky-ics', 'cogsci-marcus-algebraic'],
    linkedSuiteIds: ['philosophy-of-ai', 'neurophilosophy'],
    primarySource: 'David Rumelhart, James McClelland & PDP Research Group (1986)',
    recallAnchor: 'Knowledge lives in weights, representations in activation vectors -> soft constraint satisfaction & graceful degradation.',
  },
  {
    id: 'cogsci-smolensky-ics',
    name: 'Smolensky’s ICS & Tensor Product Variable Binding',
    tier: 'Intermediate',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    definition:
      'Paul Smolensky’s Integrated Connectionist/Symbolic (ICS) framework resolving Fodor & Pylyshyn’s systematicity dilemma by binding structured roles and fillers via tensor products inside continuous activation space.',
    intuitiveAnalogy:
      'Rather than writing "LOVES(JOHN, MARY)" as separate magnetic fridge letters, tensor multiplication weaves the vector for "Agent" into "John" and "Patient" into "Mary" into one composite chord whose mathematical harmonics keep roles distinct.',
    mechanism:
      'By taking outer products of role vectors and filler vectors and summing them, a network encodes hierarchical trees compositionally at the subsymbolic level while computing soft "Harmony" maximization.',
    nuanceAndEdgeCases:
      'Fodor & McLaughlin (1990) objected that unless the exact tensor components act as causally independent tokened symbols, systematic generalization across unseen roles remains accidental rather than structurally guaranteed.',
    argueAndTeachPlaybook:
      'Frame Smolensky as the golden mean between pure eliminative connectionism and classical GOFAI: subsymbolic micro-physics implementing emergent macro-grammar.',
    linkedConceptIds: ['cogsci-systematicity', 'cogsci-pdp-distributed', 'cogsci-marcus-algebraic'],
    linkedSuiteIds: ['philosophy-of-ai', 'logic'],
    primarySource: 'Paul Smolensky, "On the Proper Treatment of Connectionism" (BBS, 1988); AI Journal (1990)',
    recallAnchor: 'Tensor products bind structural roles to conceptual fillers inside continuous vector algebra.',
  },
  {
    id: 'cogsci-marcus-algebraic',
    name: 'Marcus’s Algebraic Rules Critique of Connectionism',
    tier: 'Intermediate',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    definition:
      'Gary Marcus’s demonstration that standard backpropagation networks fail to generalize abstract algebraic relations (like identity $f(x,x)$ or ABA patterns) cleanly outside the exact training input space.',
    intuitiveAnalogy:
      'A student who learns addition only on odd numbers 1–99 via pure curve-fitting over bit-patterns might fail completely on 102 + 102 because they never acquired an abstract variable-binding rule.',
    mechanism:
      'When seven-month-old infants habituated to "ga-ti-ga" immediately generalize to novel syllables "wo-fe-wo" (ABA vs. ABB), classic MLP networks lacking explicit variable slots fail outside the convex hull of training vectors.',
    nuanceAndEdgeCases:
      'Modern attention-based Transformers partially mitigate variable routing via key-query-value bindings, yet debates persist over out-of-distribution compositional generalization (Lake & Baroni).',
    argueAndTeachPlaybook:
      'Pair Marcus (1999/2001) with Fodor & Pylyshyn (1988): Marcus turns an abstract philosophical objection into a sharp experimental benchmark on novel out-of-sample syllables.',
    linkedConceptIds: ['cogsci-systematicity', 'cogsci-smolensky-ics', 'cogsci-pdp-distributed'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science'],
    primarySource: 'Gary F. Marcus, The Algebraic Mind (2001); Science (1999)',
    recallAnchor: 'Interpolation inside training space ≠ algebraic extrapolation over variables outside training space.',
  },
  {
    id: 'cogsci-dynamical-systems',
    name: 'Van Gelder’s Dynamical Hypothesis & The Watt Governor',
    tier: 'Advanced',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    definition:
      'Tim van Gelder’s thesis that cognition is fundamentally continuous, time-coupled state-space evolution governed by differential equations rather than discrete, clock-stepped symbolic representation and computation.',
    intuitiveAnalogy:
      'A mechanical Watt centrifugal governor automatically holds a steam engine at constant speed via spinning flyballs coupled physically to the throttle—measuring speed, computing error, and acting simultaneously without symbols or CPU steps.',
    mechanism:
      'Agent and environment form a single non-linearly coupled dynamical system whose trajectories settle onto attractors, bifurcations, and phase portraits unfolding in continuous real time.',
    nuanceAndEdgeCases:
      'Bechtel (1998) and Eliasmith contend that dynamical equations merely *describe* kinematics and still benefit from representational decomposition—and even the Watt governor’s flyball angle can be interpreted as a non-symbolic analog representation.',
    argueAndTeachPlaybook:
      'Highlight the shift in mathematical toolkit: from discrete Turing state-tables to continuous differential equations and attractor basins.',
    linkedConceptIds: ['cogsci-enactivism', 'cogsci-pdp-distributed', 'cogsci-rad-enactivism'],
    linkedSuiteIds: ['philosophy-of-mind', 'philosophy-of-science'],
    primarySource: 'Tim van Gelder, "What Might Cognition Be, If Not Computation?" (Journal of Philosophy, 1995)',
    recallAnchor: 'Watt Governor: continuous real-time mutual coupling replaces discrete fetch-decode-execute representation.',
  },
  {
    id: 'cogsci-elman-srn',
    name: 'Simple Recurrent Networks & Temporal Trajectory Coding',
    tier: 'Advanced',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    definition:
      'Jeffrey Elman’s recurrent neural architecture incorporating context-unit feedback loops to represent time implicitly in shifting trajectory geometry rather than an explicit spatial buffer of discrete symbols.',
    intuitiveAnalogy:
      'Instead of reading a whole sentence laid out across static dominoes, a listener’s current state of mind carries a decaying echo of previous words that bends how the next word lands.',
    mechanism:
      'Hidden-layer activations at time $t-1$ are copied into context units and fed back alongside input at time $t$, allowing Principal Component Analysis to reveal emergent lexical-syntactic clusters without pre-programmed phrase-structure rules.',
    nuanceAndEdgeCases:
      'While SRNs capture graded syntactic dependencies and center-embedding drop-offs mirroring human performance, critics note vanishing gradients and limited arbitrary-depth recursion compared to stack-augmented machines.',
    argueAndTeachPlaybook:
      'Show how Elman bridges discrete grammar and dynamical state spaces: grammatical categories emerge as geometrically separated attractor regions.',
    linkedConceptIds: ['cogsci-pdp-distributed', 'cogsci-dynamical-systems', 'cogsci-competence-performance'],
    linkedSuiteIds: ['philosophy-of-ai', 'neurophilosophy'],
    primarySource: 'Jeffrey L. Elman, "Finding Structure in Time" (Cognitive Science, 1990)',
    recallAnchor: 'Context-loop feedback encodes temporal grammar as trajectories through hidden activation space.',
  },
  {
    id: 'cogsci-radical-embodied-dyn',
    name: 'Radical Embodied Cognitive Science & Ecological Affordances (Chemero)',
    tier: 'Expert',
    subfield: 'Connectionism, Neural Networks & Dynamical Systems',
    definition:
      'Anthony Chemero’s synthesis uniting James Gibson’s ecological psychology (direct perception of action-possibilities) with dynamical systems theory to explain intelligent behavior without mental representations.',
    intuitiveAnalogy:
      'An outfielder catching a fly ball does not compute parabolic physics trajectories inside their head; they simply run so that the ball’s optical acceleration against the sky remains zero (Optical Acceleration Cancellation).',
    mechanism:
      'Affordances are relational properties between organismic abilities and environmental features; continuous dynamical coupling guides movement directly through perceptual invariants.',
    nuanceAndEdgeCases:
      'Faces the "representation-hungry problem" (Clark & Toribio, 1994): tracking absent, counterfactual, or abstract distal entities—like planning next summer’s taxes—resists purely online ambient coupling.',
    argueAndTeachPlaybook:
      'Use the outfielder Optical Acceleration Cancellation heuristic to make non-representational dynamical control intuitive, then immediately test it against offline counterfactual planning.',
    linkedConceptIds: ['cogsci-dynamical-systems', 'cogsci-rad-enactivism', 'cogsci-enactivism'],
    linkedSuiteIds: ['phenomenology', 'cognitive-science'],
    primarySource: 'Anthony Chemero, Radical Embodied Cognitive Science (2009); J. J. Gibson (1979)',
    recallAnchor: 'Direct perception of relational affordances + dynamical invariants replaces inner trajectory calculators.',
  },

  // Subfield 4: Concepts, Categorization & Core Knowledge (6 concepts)
  {
    id: 'cogsci-prototype-exemplar',
    name: 'Prototype vs. Exemplar Theories of Categorization',
    tier: 'Basic',
    subfield: 'Concepts, Categorization & Core Knowledge',
    definition:
      'Two empirical similarity-based models replacing classical necessary-and-sufficient definitions: prototypes abstract a single summary representation of typical weighted features, whereas exemplar models store specific encountered instances.',
    intuitiveAnalogy:
      'Prototype theory compares a new creature to a single mental composite sketch of an "average bird"; exemplar theory compares it against memories of every actual robin, crow, and penguin you have ever met.',
    mechanism:
      'Both predict typicality gradients, graded membership, and faster verification for central instances (robin > penguin), yet exemplar models natively preserve feature correlations (size with color) that single-summary prototypes wash out.',
    nuanceAndEdgeCases:
      'Both struggle with Fodor & Lepore’s PET FISH compositionality problem: a guppy is neither a prototypical PET (dog/cat) nor a prototypical FISH (trout/salmon), yet is a prototypical PET FISH.',
    argueAndTeachPlaybook:
      'Drill the PET FISH counterexample: students immediately grasp why averaging features fails conceptual combination.',
    linkedConceptIds: ['cogsci-fodor-atomism', 'cogsci-theory-theory', 'cogsci-lot'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-ai'],
    primarySource: 'Eleanor Rosch (1975); Douglas Medin & Marguerite Schaffer (1978); Osherson & Smith (1981)',
    recallAnchor: 'Prototypes store statistical summaries; Exemplars store specific memories; both fail PET FISH compositionality.',
  },
  {
    id: 'cogsci-theory-theory',
    name: 'Theory-Theory of Concepts & Psychological Essentialism',
    tier: 'Intermediate',
    subfield: 'Concepts, Categorization & Core Knowledge',
    definition:
      'The view that concepts are embedded within mini-explanatory causal theories—explaining why category membership follows hidden causal essences rather than superficial perceptual similarity.',
    intuitiveAnalogy:
      'A striped black-and-white animal transformed cosmetically to look and smell like a raccoon is still judged to be a skunk if its "skunk insides" and parentage remain intact.',
    mechanism:
      'Categories operate like nodes in scientific causal-explanatory models; children revise conceptual taxonomies via quasi-scientific hypothesis testing when anomalous evidence overturns prior domain theories (Carey, Gopnik).',
    nuanceAndEdgeCases:
      'Faces two challenges: holism (if a concept’s identity depends on its entire surrounding theory, two people with slightly different beliefs never share the same concept) and explaining how foundational pre-theoretical concepts get started.',
    argueAndTeachPlaybook:
      'Present Keil’s surgical-transformation experiments and Gelman’s essentialism data alongside Rips’s 3-inch-diameter pizza vs. quarter thought experiment.',
    linkedConceptIds: ['cogsci-prototype-exemplar', 'cogsci-core-cognition', 'cogsci-fodor-atomism'],
    linkedSuiteIds: ['philosophy-of-science', 'epistemology'],
    primarySource: 'Gregory Murphy & Douglas Medin (1985); Susan Carey (1985); Susan Gelman (2003)',
    recallAnchor: 'Causal explanatory role trumps surface resemblance: a 3-inch silver disc is still a quarter, not a pizza.',
  },
  {
    id: 'cogsci-fodor-atomism',
    name: 'Fodorian Informational Atomism & Concept Nativism',
    tier: 'Advanced',
    subfield: 'Concepts, Categorization & Core Knowledge',
    definition:
      'Jerry Fodor’s radical thesis that lexical concepts (DOG, CARBURETOR, ELECTRON) are unstructured primitives lacking internal definitions or prototype parts, individuated purely by nomological mind-world locking.',
    intuitiveAnalogy:
      'Like indivisible chemical atoms combining into molecules without themselves containing smaller sentences, DOG has no internal parts—its meaning is simply whatever reliably locks that mental symbol to real dogs.',
    mechanism:
      'Atomism preserves strict compositionality (the content of BROWN COW derives strictly from BROWN + COW, unlike prototypes) and avoids meaning holism—at the startling cost that basic concepts cannot be learned by hypothesis-testing.',
    nuanceAndEdgeCases:
      'Fodor’s infamous "DOORKNOB" conclusion—arguing almost all lexical concepts must be triggered/acquired non-computationally via brute neurological "locking" rather than inductive concept learning—drew intense critique from Carey and Laurence & Margolis.',
    argueAndTeachPlaybook:
      'Show the logical trap Fodor builds: if learning requires forming a hypothesis using simpler primitives, and lexical concepts have no definitions into primitives, then lexical concepts cannot be learned inductively!',
    linkedConceptIds: ['cogsci-lot', 'cogsci-prototype-exemplar', 'cogsci-core-cognition'],
    linkedSuiteIds: ['recent-philosophy', 'philosophy-of-mind'],
    primarySource: 'Jerry Fodor, Concepts: Where Cognitive Science Went Wrong (1998)',
    recallAnchor: 'Atomism saves strict compositionality—but leaves concept acquisition as nomological "mind-world locking."',
  },
  {
    id: 'cogsci-perceptual-symbols',
    name: 'Perceptual Symbol Systems (Barsalou)',
    tier: 'Intermediate',
    subfield: 'Concepts, Categorization & Core Knowledge',
    definition:
      'Lawrence Barsalou’s grounded cognition theory proposing that concepts are dynamic, multimodal neural simulators re-enacting selective traces of perceptual, motor, and introspective states rather than amodal symbols.',
    intuitiveAnalogy:
      'Rather than storing the dictionary entry "APPLE" in abstract binary code, thinking about an apple subtly runs a stripped-down simulation of its crisp crunch, red gloss, and hand grip.',
    mechanism:
      'Selective attention extracts schematic components from sensory-motor maps into conjunctive association neurons; "simulators" run productive, combinatorial mental simulations capable of supporting predication and propositions.',
    nuanceAndEdgeCases:
      'Machery and Mahon & Caramazza ask whether motor/sensory activations observed during language comprehension are merely epiphenomenal downstream spreading activation rather than *constitutive* of abstract concepts like DEMOCRACY or JUSTICE.',
    argueAndTeachPlaybook:
      'Always distinguish Barsalou’s productive *simulators* from naive "mental photograph" empiricism, and raise the challenge of abstract concepts (NEGATION, TRUTH).',
    linkedConceptIds: ['cogsci-lot', 'cogsci-prototype-exemplar', 'cogsci-enactivism'],
    linkedSuiteIds: ['neurophilosophy', 'phenomenology'],
    primarySource: 'Lawrence W. Barsalou, "Perceptual Symbol Systems" (BBS, 1999)',
    recallAnchor: 'Concepts are schematic sensory-motor *simulators*, not amodal arbitrary tokens or static pictures.',
  },
  {
    id: 'cogsci-core-cognition',
    name: 'Core Cognition & Quinean Bootstrapping (Spelke & Carey)',
    tier: 'Advanced',
    subfield: 'Concepts, Categorization & Core Knowledge',
    definition:
      'Developmental cognitive science showing infants start with innate, encapsulated core knowledge systems (objects, agents, approximate number) that human culture later transcends via linguistic "Quinean bootstrapping" to construct genuinely novel concepts like natural numbers.',
    intuitiveAnalogy:
      'First memorize meaningless placeholder chants ("one, two, three, four...") like empty coat hooks, then align them via analogy with innate tracking of 1-to-3 items to unlock the infinite successor rule.',
    mechanism:
      'While Fodor argued conceptual enrichment cannot increase expressive power, Susan Carey shows children use placeholder symbol structures plus analogical modeling and inductive leaps to achieve genuine qualitative conceptual discontinuity.',
    nuanceAndEdgeCases:
      'Directly refutes both pure tabula rasa empiricism (confirming rich core object/agent priors) and Fodor’s claim that genuine conceptual novelty is impossible.',
    argueAndTeachPlaybook:
      'Use Carey’s "knower-level" sequence (1-knower, 2-knower, 3-knower, then Cardinal Principle induction!) as concrete empirical evidence against Fodorian atomistic nativism.',
    linkedConceptIds: ['cogsci-fodor-atomism', 'cogsci-theory-theory', 'cogsci-poverty-stimulus'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-science'],
    primarySource: 'Susan Carey, The Origin of Concepts (2009); Elizabeth Spelke (2000)',
    recallAnchor: 'Core knowledge (objects/number/agents) + placeholder linguistic bootstrapping = genuine conceptual novelty.',
  },
  {
    id: 'cogsci-pluralism-concepts',
    name: 'Conceptual Pluralism & Machery’s Eliminativism About "Concept"',
    tier: 'Expert',
    subfield: 'Concepts, Categorization & Core Knowledge',
    definition:
      'Edouard Machery’s thesis (*Doing Without Concepts*) that cognitive science has found not one unified kind called "concept," but three functionally distinct bodies of default knowledge—prototypes, exemplars, and causal theories—warranting elimination of the umbrella term.',
    intuitiveAnalogy:
      'Calling prototypes, exemplars, and causal theories all "concepts" is like treating a wrench, a calendar, and a thermometer as one natural biological organ just because all three sit in the same desk drawer.',
    mechanism:
      'Different cognitive subsystems retrieve category information via distinct representational formats in parallel or task-dependent contexts (rapid similarity matching vs. causal reasoning), lacking a single natural-kind essence.',
    nuanceAndEdgeCases:
      'Weiskopf (2009) counters with pluralist realism (all three are genuine subspecies of concepts unified by their shared role in higher cognition), while Prinz’s *proxytypes* seeks a unified perceptual-retrieval model.',
    argueAndTeachPlaybook:
      'Ask students whether Machery’s split parallels Paul Churchland’s eliminativism in neurophilosophy or merely calls for subtyping (hybrid models).',
    linkedConceptIds: ['cogsci-prototype-exemplar', 'cogsci-theory-theory', 'cogsci-perceptual-symbols'],
    linkedSuiteIds: ['neurophilosophy', 'philosophy-of-science'],
    primarySource: 'Edouard Machery, Doing Without Concepts (2009); Daniel Weiskopf (2009)',
    recallAnchor: 'Prototypes + Exemplars + Theories = heterogeneous toolbox; Machery says drop "concept" as a natural kind.',
  },

  // Subfield 5: 4E Cognition: Embodied, Embedded, Enacted & Extended (6 concepts)
  {
    id: 'cogsci-epistemic-action',
    name: 'Epistemic Action & Cognitive Offloading',
    tier: 'Basic',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    definition:
      'External physical maneuvers—such as rotating Tetris pieces on screen, counting on fingers, or sorting Scrabble tiles—deployed specifically to speed computation and cut working-memory errors.',
    intuitiveAnalogy:
      'Arranging Scrabble tiles on your rack lets your eyes spot words immediately without straining mental imagery to permute seven letters invisibly.',
    mechanism:
      'Whereas pragmatic action alters the world to accomplish a physical goal, epistemic action alters the informational structure of the workspace to simplify perceptual recognition and internal calculation.',
    nuanceAndEdgeCases:
      'Epistemic action demonstrates *embedded* cognitive offloading without necessarily proving *extended* ontology—critics agree brains exploit physical workspaces while debating whether the tiles are literally cognitive parts.',
    argueAndTeachPlaybook:
      'Use Tetris block-rotation reaction-time data (Kirsh & Maglio, 1994) to show human minds compute faster by manipulating the screen than by rotating images mentally.',
    linkedConceptIds: ['cogsci-extended-mind', 'cogsci-coupling-constitution', 'cogsci-scaffolded-mind'],
    linkedSuiteIds: ['philosophy-of-technology', 'cognitive-science'],
    primarySource: 'David Kirsh & Paul Maglio, Cognitive Science (1994)',
    recallAnchor: 'Pragmatic action moves the world closer to your physical goal; Epistemic action moves the world closer to computational clarity.',
  },
  {
    id: 'cogsci-distributed-cognition',
    name: 'Distributed Cognition & Socio-Technical Propagation',
    tier: 'Basic',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    definition:
      'Edwin Hutchins’s cognitive ethnography shifting the unit of analysis from the single skull to coordinated networks of people, artifacts, charts, and institutional routines.',
    intuitiveAnalogy:
      'A ship enters harbor safely not because the captain holds an omniscient mental map, but because bearing-takers, phone talkers, chart-plotters, and hoey protractors pass representational states along an engineered pipeline.',
    mechanism:
      'Cognitive computation takes place through transformations of external and internal representational states across tools (e.g., mercator charts converting angles to lines) and socially structured roles.',
    nuanceAndEdgeCases:
      'Unlike Otto’s individual extended notebook, distributed cognition encompasses multi-agent systems ("socially extended cognition") whose emergent reliability persists even as individual crew members rotate.',
    argueAndTeachPlaybook:
      'Contrast Hutchins’s real-world ship bridge study with isolated lab experiments to argue that "cognition in the wild" is routinely collective and artifact-mediated.',
    linkedConceptIds: ['cogsci-extended-mind', 'cogsci-epistemic-action', 'cogsci-scaffolded-mind'],
    linkedSuiteIds: ['social-philosophy', 'philosophy-of-technology'],
    primarySource: 'Edwin Hutchins, Cognition in the Wild (1995)',
    recallAnchor: 'Unit of analysis = the entire socio-technical team-plus-tools transforming representational media.',
  },
  {
    id: 'cogsci-coupling-constitution',
    name: 'Coupling-Constitution Fallacy & The Mark of the Cognitive',
    tier: 'Intermediate',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    definition:
      'Adams and Aizawa’s central objection to the Extended Mind, arguing that tightly coupled causal interaction with an external tool does not make that tool a constituent of cognition unless it bears the intrinsic "mark of the cognitive."',
    intuitiveAnalogy:
      'Oxygen steadily feeds your neurons every millisecond, and a cane steadily guides a blind walker—yet oxygen molecules and wooden canes are causal supports for thinking, not literal parts of the mind.',
    mechanism:
      'Adams & Aizawa propose two marks: (1) non-derived (intrinsic) semantic content rather than conventional ink-marks, and (2) operations governed by distinctive cognitive laws (e.g., primacy/recency memory effects).',
    nuanceAndEdgeCases:
      'Clark replies that demanding intracranial non-derived content begs the question against functionalism, and notes *systems* as a whole exhibit cognitive laws even when individual subcomponents (like Otto’s ink) do not.',
    argueAndTeachPlaybook:
      'Frame the dispute cleanly: Extended Mind proponents rely on Parity; critics demand a substantive Mark of the Cognitive before redrawing ontological boundaries.',
    linkedConceptIds: ['cogsci-extended-mind', 'cogsci-scaffolded-mind', 'cogsci-second-third-wave'],
    linkedSuiteIds: ['philosophy-of-mind', 'metaphysics'],
    primarySource: 'Fred Adams & Kenneth Aizawa, Philosophical Psychology (2001); The Bounds of Cognition (2008)',
    recallAnchor: 'Causal coupling ≠ constitutive parthood; external ink carries only derived conventional meaning.',
  },
  {
    id: 'cogsci-scaffolded-mind',
    name: 'Scaffolded Mind & Niche Construction (Sterelny)',
    tier: 'Intermediate',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    definition:
      'Kim Sterelny’s evolutionary framework treating extended cognition as one extreme endpoint along a multi-dimensional continuum of cognitive niche construction and environmental scaffolding.',
    intuitiveAnalogy:
      'Beavers alter river hydrology across generations; humans engineer alphabets, abacuses, classrooms, and legal norms—creating cumulative epistemic environments that upgrade thinking.',
    mechanism:
      'Instead of binary skull-vs-extended battles, Sterelny scores scaffolds along three axes: trust/reliability, individual vs. collective entrenchment, and customization (e.g., an individual notebook vs. shared public maps).',
    nuanceAndEdgeCases:
      'Highlights that high-trust external resources often invite adversarial deception ("hostile epistemic environments")—a selection pressure absent from simple biological neurons.',
    argueAndTeachPlaybook:
      'Use Sterelny’s multi-axis model (trust, entrenchment, individualization) to dissolve tedious yes/no debates over whether a smartphone counts as "extended mind."',
    linkedConceptIds: ['cogsci-extended-mind', 'cogsci-coupling-constitution', 'cogsci-distributed-cognition'],
    linkedSuiteIds: ['social-philosophy', 'emerging-philosophy'],
    primarySource: 'Kim Sterelny, "Minds: Extended or Scaffolded?" (Phenomenology and the Cognitive Sciences, 2010)',
    recallAnchor: 'Cognition lives along axes of epistemic niche construction rather than an all-or-nothing skull border.',
  },
  {
    id: 'cogsci-rad-enactivism',
    name: 'Radical Enactivism (REC) & The Hard Problem of Content',
    tier: 'Advanced',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    definition:
      'Hutto and Myin’s radical break with both classical cognitivism and Clark’s extended functionalism, asserting that basic biological perception and action are strictly non-representational and non-contentful.',
    intuitiveAnalogy:
      'A sunflower tracking daylight or a frog snapping at a darting fly engages in exquisitely tuned responsive covariance without holding a truth-evaluable inner sentence saying "There is a nutritious fly at coordinates X,Y."',
    mechanism:
      'According to REC, information-theoretic covariance cannot conjure semantic truth conditions ("Hard Problem of Content"); true representational content emerges only once organisms enter socio-linguistic norm-governed practices.',
    nuanceAndEdgeCases:
      'Clashes directly with Clark’s minimal "action-oriented representations" and Hohwy’s representational predictive processing; critics worry REC leaves offline planning, dreaming, and mental imagery under-explained.',
    argueAndTeachPlaybook:
      'Separate conservative/moderate enactivism (which retains minimal action-oriented representations) from REC (which bans semantic content entirely from basic minds).',
    linkedConceptIds: ['cogsci-enactivism', 'cogsci-radical-embodied-dyn', 'cogsci-teleosemantics'],
    linkedSuiteIds: ['phenomenology', 'philosophy-of-mind'],
    primarySource: 'Daniel D. Hutto & Erik Myin, Radicalizing Enactivism (2013); Evolving Enactivism (2017)',
    recallAnchor: 'Basic minds interact without content; semantic truth arrives only via public socio-linguistic scaffolding.',
  },
  {
    id: 'cogsci-second-third-wave',
    name: 'Second-Wave Complementarity & Third-Wave Predictive Enactivism',
    tier: 'Expert',
    subfield: '4E Cognition: Embodied, Embedded, Enacted & Extended',
    definition:
      'Evolution of Extended Mind theory beyond First-Wave functional Parity toward Second-Wave Cognitive Integration (Menary/Sutton emphasizing complementary differences between brain and tools) and Third-Wave dynamic/predictive boundaries (Kirchhoff).',
    intuitiveAnalogy:
      'First-wave argues a notebook mimics biological memory (like-for-like parity); Second-wave celebrates that paper *differs* radically from squishy neurons, forming a stronger hybrid team.',
    mechanism:
      'Second-wave cognitive integration shows writing, diagrams, and biological memory play complementary non-identical roles; Third-wave abandons fixed vehicle locations altogether for fluid, scale-free predictive assemblies.',
    nuanceAndEdgeCases:
      'Second-wave avoids Adams & Aizawa’s demand that notebooks obey hippocampal laws—since complementarity explicitly prizes *dissimilarity*—yet risks losing a crisp criterion separating extension from mere embedding.',
    argueAndTeachPlaybook:
      'Map the Three Waves chronologically: Wave 1 (Clark & Chalmers 1998 Parity) -> Wave 2 (Sutton/Menary Complementarity) -> Wave 3 (Kirchhoff/Kiverstein dynamic predictive boundaries).',
    linkedConceptIds: ['cogsci-extended-mind', 'cogsci-coupling-constitution', 'cogsci-markov-blankets'],
    linkedSuiteIds: ['philosophy-of-technology', 'philosophy-of-mind'],
    primarySource: 'Richard Menary (2007); John Sutton (2010); Michael Kirchhoff (2012)',
    recallAnchor: 'Wave 1 = Functional Parity; Wave 2 = Complementary Integration; Wave 3 = Fluid Predictive Enactivism.',
  },

  // Subfield 6: Predictive Processing, Bayesian Mind & Free Energy (5 concepts)
  {
    id: 'cogsci-bayesian-rational',
    name: 'Bayesian Rational Analysis vs. Bounded Heuristics',
    tier: 'Basic',
    subfield: 'Predictive Processing, Bayesian Mind & Free Energy',
    definition:
      'The methodological debate between modeling cognition at Marr’s computational level as optimal Bayesian probabilistic updating over structured priors vs. Gigerenzer’s ecologically adapted fast-and-frugal heuristics.',
    intuitiveAnalogy:
      'A Bayesian meteorologist integrates all prior climate charts with every current barometer reading; a heuristic hiker simply looks at dark clouds over the ridge and grabs a raincoat.',
    mechanism:
      'Bayesian models update hypothesis probabilities via Bayes’ rule $P(H|E) \\propto P(E|H)P(H)$; Gigerenzer argues in real-world uncertainty ("large worlds"), ignoring cues via simple heuristics like "Take the Best" outperforms fragile overfitted optimization.',
    nuanceAndEdgeCases:
      'Griffiths, Chater, and Tenenbaum stress Bayesian models specify ideal *computational* problems (Marr Level 1), compatible with approximate sampling/heuristics at Marr Level 2—whereas Jones & Love warn unconstrained Bayesian priors fit any behavioral data post hoc.',
    argueAndTeachPlaybook:
      'Pinpoint the Marr-level mismatch: Bayesian rationality sits at Level 1 (computational optimality); Gigerenzer’s fast-and-frugal heuristics sit at Level 2 (tractable algorithmic execution).',
    linkedConceptIds: ['cogsci-marr-tri-level', 'cogsci-predictive-processing', 'cogsci-poverty-stimulus'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-science'],
    primarySource: 'John R. Anderson (1990); Griffiths, Chater & Tenenbaum (2008); Gerd Gigerenzer (1999)',
    recallAnchor: 'Optimal Bayesian inference (Level 1) vs. fast-and-frugal ecological heuristics (Level 2) in uncertain worlds.',
  },
  {
    id: 'cogsci-precision-attention',
    name: 'Precision Weighting & Synaptic Gain Control',
    tier: 'Intermediate',
    subfield: 'Predictive Processing, Bayesian Mind & Free Energy',
    definition:
      'In hierarchical predictive processing, precision is the estimated inverse variance (reliability) of prediction error signals, determining whether top-down priors or bottom-up sensory evidence dominates updating.',
    intuitiveAnalogy:
      'Listening to a friend in a quiet library boosts sensory precision (every syllable overrides guesses); navigating a dark smoke-filled hallway cranks down visual error gain and leans heavily on prior layout expectations.',
    mechanism:
      'Modulated by neuromodulators (dopamine, acetylcholine) adjusting postsynaptic gain on superficial pyramidal error units, precision estimation functions computationally as endogenous and exogenous attention.',
    nuanceAndEdgeCases:
      'Aberrant precision weighting anchors predictive-processing accounts of mental disorders: excessively high prior precision or noisy sensory gain is theorized to generate hallucinations and delusions.',
    argueAndTeachPlaybook:
      'Explain why predictive coding without precision weighting cannot account for attention or context-sensitive belief updating.',
    linkedConceptIds: ['cogsci-predictive-processing', 'cogsci-pp-penetration', 'cogsci-markov-blankets'],
    linkedSuiteIds: ['neurophilosophy', 'consciousness-studies'],
    primarySource: 'Harriet Feldman & Karl Friston (2010); Andy Clark, Surfing Uncertainty (2016)',
    recallAnchor: 'Precision = expected signal reliability = volume knob balancing priors against incoming prediction error.',
  },
  {
    id: 'cogsci-dark-room',
    name: 'The Dark Room Problem & Active Inference',
    tier: 'Advanced',
    subfield: 'Predictive Processing, Bayesian Mind & Free Energy',
    definition:
      'An early objection asking why an organism whose sole imperative is minimizing sensory prediction error wouldn’t simply sit immobilized in a pitch-black, silent room where everything is perfectly predictable.',
    intuitiveAnalogy:
      'Closing your eyes and locking yourself in a cellar prevents visual surprises for ten minutes—until dehydration and hunger set off screaming homeostatic alarms.',
    mechanism:
      'Friston et al. (2012) answer that organisms embody evolutionarily sculpted "hyperpriors" expecting physiological homeostasis, foraging, and curiosity-driven epistemic information gain; an empty dark room violates those high-precision survival priors, producing massive interoceptive error.',
    nuanceAndEdgeCases:
      'Philosophers (e.g., Klein, 2018; Sun & Firestone) reply that building "prefer exploration and food" into baseline priors risks making the Free Energy Principle unfalsifiably elastic unless constraints are independently specified.',
    argueAndTeachPlaybook:
      'Never answer Dark Room solely with "hunger"; include *epistemic foraging* (sampling the world to resolve future uncertainty) and ask whether hyperprior elasticity threatens falsifiability.',
    linkedConceptIds: ['cogsci-predictive-processing', 'cogsci-precision-attention', 'cogsci-markov-blankets'],
    linkedSuiteIds: ['philosophy-of-science', 'neurophilosophy'],
    primarySource: 'Karl Friston, Christopher Thornton & Andy Clark, Frontiers in Psychology (2012)',
    recallAnchor: 'Dark rooms minimize visual surprise briefly—but violently clash with hardwired metabolic and epistemic priors.',
  },
  {
    id: 'cogsci-markov-blankets',
    name: 'Markov Blankets: Hohwy’s Cranial Veil vs. Clark’s Embodied Coupling',
    tier: 'Expert',
    subfield: 'Predictive Processing, Bayesian Mind & Free Energy',
    definition:
      'The fierce interpretive split over whether the statistical Markov blanket surrounding a predictive brain isolates an internal Helmholtzian detective (Hohwy) or dynamically weaves brain, body, and external tools (Clark & Kirchhoff).',
    intuitiveAnalogy:
      'Hohwy views the brain like a detective trapped inside a windowless submarine decoding sonar blips on the hull; Clark sees the hull itself constantly re-forming around dive gear, pens, and notebooks.',
    mechanism:
      'Technically, a Markov blanket partitions variables into internal, active, sensory, and external states; while Hohwy fixes the primary inferential blanket at the cranial skull/sensory epithelia, Clark & Kirchhoff argue blankets are nested, multi-scale, and shift with active external coupling.',
    nuanceAndEdgeCases:
      'Bruineberg et al. (2022) warn against conflating Pearl’s abstract statistical separation tool ("Pearl blankets") with literal physical boundaries ("Friston blankets") carving out minds.',
    argueAndTeachPlaybook:
      'Contrast Hohwy’s neo-Cartesian epistemic boundary directly with Clark’s Extended Predictive Mind—two scholars reading the *exact same math* in opposite ontological directions!',
    linkedConceptIds: ['cogsci-predictive-processing', 'cogsci-extended-mind', 'cogsci-second-third-wave'],
    linkedSuiteIds: ['philosophy-of-mind', 'philosophy-of-science'],
    primarySource: 'Jakob Hohwy, The Predictive Mind (2013); Andy Clark (2017); Jelle Bruineberg et al. (2022)',
    recallAnchor: 'Same Markov blanket math: Hohwy sees a skull-bound veil; Clark sees fluid multi-scale extended loops.',
  },
  {
    id: 'cogsci-pp-penetration',
    name: 'Predictive Processing & Cognitive Penetration Debates',
    tier: 'Expert',
    subfield: 'Predictive Processing, Bayesian Mind & Free Energy',
    definition:
      'The tension between hierarchical predictive coding—which passes top-down generative predictions continuously down to V1—and Fodor/Pylyshyn/Firestone-Scholl claims that early vision remains encapsulated from high-level beliefs.',
    intuitiveAnalogy:
      'Knowing intellectually that a hollow face mask is concave does not overturn the visual percept of a protruding face—proving that even in predictive processing, high-level semantic knowledge rarely overrides deeply entrenched visual priors.',
    mechanism:
      'Lupyan (2015) argues language and beliefs systematically tune lower perceptual priors; Clark and Hohwy reply that predictive hierarchies exhibit *functional encapsulation* because intermediate priors (like convex faces) possess overwhelmingly high precision compared to transient verbal beliefs.',
    nuanceAndEdgeCases:
      'Demonstrates that top-down bidirectional message passing does *not* automatically collapse perception into free-form wishful seeing: precision structure explains both illusion persistence and rapid perceptual disambiguation.',
    argueAndTeachPlaybook:
      'Use the Hollow-Mask Illusion to show how predictive coding accounts for *both* top-down priors (turning concave masks convex!) *and* resistance to explicit central knowledge (knowing it’s hollow doesn’t break the illusion).',
    linkedConceptIds: ['cogsci-modularity', 'cogsci-cog-penetrability', 'cogsci-precision-attention'],
    linkedSuiteIds: ['neurophilosophy', 'philosophy-of-mind'],
    primarySource: 'Gary Lupyan (2015); Andy Clark (2016); Jakob Hohwy (2013)',
    recallAnchor: 'Hollow-mask illusion: high-precision structural priors override retinal concavity AND ignore explicit verbal beliefs.',
  },

  // Subfield 7: Psychosemantics, Teleosemantics & Metacognition (5 concepts)
  {
    id: 'cogsci-disjunction-problem',
    name: 'Informational Semantics & The Disjunction Problem',
    tier: 'Intermediate',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    definition:
      'Fodor’s challenge to crude causal/informational theories of mental content (e.g., Dretske): explaining how a mental symbol can misrepresent rather than genuinely denoting the disjunction of all its possible causes.',
    intuitiveAnalogy:
      'If a smoke detector rings for both real fires and burnt toast, purely causal correlation cannot explain why "smoke detector ringing" means FIRE (with false alarms) rather than FIRE-OR-BURNT-TOAST (never false!).',
    mechanism:
      'Dretske tried restricting content to correlations during a privileged "learning period"; Fodor proposed Asymmetric Causal Dependence—cows on dark nights cause HORSE-tokens only *because* horses cause HORSE-tokens, not vice versa.',
    nuanceAndEdgeCases:
      'Critics (Cummins, Adams & Aizawa, Neander) show asymmetric dependence faces counterfactual counterexamples (neurosurgery or chronic illusions) and fails to naturalize biological error as cleanly as teleosemantics.',
    argueAndTeachPlaybook:
      'Frame misrepresentation as the litmus test of any theory of mental representation: if a system can’t be *wrong*, it doesn’t truly represent.',
    linkedConceptIds: ['cogsci-turing-rtm', 'cogsci-teleosemantics', 'cogsci-ramsey-jdc'],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology'],
    primarySource: 'Fred Dretske, Knowledge and the Flow of Information (1981); Jerry Fodor, Psychosemantics (1987)',
    recallAnchor: 'Pure causal covariance dissolves error into disjunction; content needs a principled boundary between truth and mistake.',
  },
  {
    id: 'cogsci-teleosemantics',
    name: 'Millikan’s Teleosemantics & Consumer-Based Content',
    tier: 'Advanced',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    definition:
      'Ruth Millikan’s evolutionary naturalization of representation grounding semantic truth-conditions in the Proper Functions of the biological systems that *consume* (use) internal signals rather than merely what triggers them.',
    intuitiveAnalogy:
      'Honeybee waggle dances mean "nectar lies 200 meters north-east" not because bees never dance falsely near sugar-water traps, but because hive-mates evolved to fly to nectar by decoding that mapping.',
    mechanism:
      'A signal’s intentional content is the normal condition in the world required for the consumer mechanism to perform its evolutionarily selected Proper Function successfully—explaining how a frog’s snap at a black pellet misrepresents FLY.',
    nuanceAndEdgeCases:
      'Neander (high-church vs. low-church teleosemantics) debates whether the frog represents FLY or SMALL-DARK-MOVING-THING, while Swampman thought experiments test whether historical selection is strictly necessary for current mental content.',
    argueAndTeachPlaybook:
      'Highlight Millikan’s brilliant shift from *producer* triggers to *consumer* evolutionary success conditions—and test it with the Swampman counterexample.',
    linkedConceptIds: ['cogsci-disjunction-problem', 'cogsci-ramsey-jdc', 'cogsci-rad-enactivism'],
    linkedSuiteIds: ['philosophy-of-mind', 'philosophy-of-science'],
    primarySource: 'Ruth Garrett Millikan, Language, Thought, and Other Biological Categories (1984); Karen Neander (2017)',
    recallAnchor: 'What makes an inner state represent X is what downstream biological consumers need X to be when it works.',
  },
  {
    id: 'cogsci-ramsey-jdc',
    name: 'Ramsey’s Job Description Challenge & Structural Representation',
    tier: 'Expert',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    definition:
      'William Ramsey’s criterion demanding that for a state inside a cognitive model to earn the label "representation," it must perform a genuine representational job (like cartographic structural isomorphism) rather than functioning as a mere relay causal receptor.',
    intuitiveAnalogy:
      'A firing pin inside a rifle covaries reliably with pulling the trigger, yet calling the firing pin a "representation of trigger-pulling" adds zero explanatory power; a cognitive map used for detour planning genuinely represents spatial layout.',
    mechanism:
      'Ramsey disqualifies "receptor notions" (simple feature detectors like frog bug-detectors or thermostat bimetallic strips) while preserving "IO-representations" and "S-representations" (structural models whose internal relations mirror target domain relations, championed by Shea & O’Brien/Opie).',
    nuanceAndEdgeCases:
      'Sets up a clean diagnostic sieve across cognitive neuroscience and deep learning: does an internal activation pattern actually exploit relational isomorphism during planning, or is it just a causal pass-through?',
    argueAndTeachPlaybook:
      'Use the Job Description Challenge as your sword against "pan-representationalism": force students to prove the inner state is *used as* a stand-in, not just caused by a stimulus.',
    linkedConceptIds: ['cogsci-teleosemantics', 'cogsci-rad-enactivism', 'cogsci-dynamical-systems'],
    linkedSuiteIds: ['neurophilosophy', 'philosophy-of-ai'],
    primarySource: 'William M. Ramsey, Representation Reconsidered (2007); Nicholas Shea (2018)',
    recallAnchor: 'Mere causal detector ≠ genuine representation; S-representation requires exploitable structural isomorphism.',
  },
  {
    id: 'cogsci-tom-simulation',
    name: 'Mindreading: Theory-Theory vs. Simulation Theory & Metacognition',
    tier: 'Intermediate',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    definition:
      'The debate over whether attributing beliefs and desires to others (and oneself) relies on tacit folk-psychological laws (Theory-Theory) or running one’s own decision/emotion engines offline (Simulation Theory)—and how self-knowledge relates to mindreading.',
    intuitiveAnalogy:
      'To predict whether a plane wing will flutter, an engineer either solves aerodynamic equations (Theory-Theory) or puts a physical scale model inside a wind tunnel (Simulation Theory).',
    mechanism:
      'Alvin Goldman champions off-line simulation aided by mirror-system resonance; Gopnik defends theory-revision matching false-belief milestones; Peter Carruthers argues self-knowledge of propositional thoughts relies on the *same* mindreading system turned inward (interpretive sensory-access theory).',
    nuanceAndEdgeCases:
      'Hybrid accounts (Nichols & Stich) combine dedicated belief-box/simulation loops with tacit theoretical rules, while early implicit false-belief tasks (Onishi & Baillargeon, 2005) spark debate over two-system mindreading (Apperly & Butterfill).',
    argueAndTeachPlaybook:
      'Surprise students with Carruthers’s anti-Cartesian thesis: we don’t inspect our own beliefs directly via an infallible inner eye—we often interpret our own speech and imagery just like we interpret others!',
    linkedConceptIds: ['cogsci-theory-theory', 'cogsci-dual-process', 'cogsci-massive-modularity'],
    linkedSuiteIds: ['neurophilosophy', 'philosophy-of-mind'],
    primarySource: 'Alvin Goldman, Simulating Minds (2006); Peter Carruthers, The Opacity of Mind (2011)',
    recallAnchor: 'Tacit folk laws (Theory) vs. offline self-modeling (Simulation)—and Carruthers’s turn of mindreading inward.',
  },
  {
    id: 'cogsci-dual-process',
    name: 'Dual-Process Cognition, Cognitive Decoupling & System 1/2',
    tier: 'Basic',
    subfield: 'Psychosemantics, Teleosemantics & Metacognition',
    definition:
      'Evans and Stanovich’s refinement of dual-process reasoning distinguishing autonomous Type 1 heuristics (requiring no central working memory) from reflective Type 2 processing defined by cognitive decoupling and hypothetical simulation.',
    intuitiveAnalogy:
      'Driving your daily commute on autopilot while daydreaming runs on Type 1; pausing mid-intersection to mentally simulate what an erratic truck might do next runs on Type 2 decoupling.',
    mechanism:
      'Type 2 reasoning loads central working memory to quarantine hypothetical assumptions from actual reality beliefs ("cognitive decoupling") and override heuristic defaults—yet remains constrained by "mindware" gaps and cognitive miserliness.',
    nuanceAndEdgeCases:
      'Crucially, Evans & Stanovich reject aligning Type 1 exclusively with error or evolutionary oldness and Type 2 with truth: Type 1 captures trained mastery while Type 2 often executes biased post-hoc rationalization ("myside bias").',
    argueAndTeachPlaybook:
      'Break the pop-psychology myth of "System 1 bad / System 2 good" using Stanovich’s definition: Type 2 is defined by *working-memory-dependent decoupling*, not infallibility.',
    linkedConceptIds: ['cogsci-global-workspace-arch', 'cogsci-tom-simulation', 'cogsci-bayesian-rational'],
    linkedSuiteIds: ['epistemology', 'neurophilosophy'],
    primarySource: 'Jonathan St. B. T. Evans & Keith E. Stanovich, Perspectives on Psychological Science (2013)',
    recallAnchor: 'Type 1 = autonomous without working memory; Type 2 = working-memory cognitive decoupling (neither is infallible).',
  },
];
