import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy';
import { SF } from './concepts.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'pos-chain-confirmation-arc',
    title: 'From Nicod and Grue to Bayesian Conditioning and Bootstrapping',
    subfield: SF.demarcation,
    arcSummary:
      'Traces how formal attempts to define confirmation syntactically collapsed under ravens and grue, driving philosophy toward Bayesian likelihoods, bootstrapping, and AIC predictivism.',
    synthesisTakeaway:
      'Pure syntax cannot distinguish projectible natural predicates or guard against post-hoc parameter fitting; evidential confirmation requires substantive background probabilities, local measurement bootstrapping, and anti-overfitting discipline.',
    linkedConceptIds: [
      'pos-hempel-raven-nicod',
      'pos-goodman-grue-entrenchment',
      'pos-bayesian-confirmation',
      'pos-glymour-bootstrapping',
      'pos-predictivism-overfitting',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Syntactic Instances & the Raven Paradox',
        thinkerOrText: 'Carl Hempel, "Studies in the Logic of Confirmation" (1945)',
        claim:
          'Combining Nicod’s instance confirmation with the Equivalence Condition implies that non-black non-ravens (white shoes) formally confirm "All ravens are black."',
        transitionWhy:
          'Revealed that qualitative syntactic instance-matching ignores sample sizes and prior background knowledge.',
      },
      {
        stepNumber: 2,
        label: 'Grue & the Breakdown of Syntactic Projection',
        thinkerOrText: 'Nelson Goodman, Fact, Fiction, and Forecast (1955)',
        claim:
          'Every pre-t green emerald equally confirms "All emeralds are green" and "All emeralds are grue," proving formal confirmation rules cannot distinguish genuine natural projectibility from gerrymandered predicates.',
        transitionWhy:
          'Forced confirmation theory to appeal to predicate entrenchment, natural kinds, or subjective Bayesian priors.',
      },
      {
        stepNumber: 3,
        label: 'Popperian Corroboration Without Induction',
        thinkerOrText: 'Karl Popper, The Logic of Scientific Discovery (1934/1959) & (1963)',
        claim:
          'Popper bypassed inductive probability entirely, ranking theories solely by severity of survived falsification attempts (corroboration).',
        transitionWhy:
          'Critics objected that rational reliance on corroborated theories for engineering action secretly presupposes inductive confidence, reviving Bayesianism.',
      },
      {
        stepNumber: 4,
        label: 'Bayesian Updating & the Problem of Old Evidence',
        thinkerOrText: 'Clark Glymour, Theory and Evidence (1980); John Earman (1992)',
        claim:
          'Bayesianism accounts smoothly for ravens via uneven base rates, yet freezes at zero confirmation boost when already-certain evidence (P(E)=1, like Mercury’s orbit) is explained by a new theory.',
        transitionWhy:
          'Motivated both logical-entailment updates in Bayesianism and Glymour’s non-holistic local bootstrap confirmation.',
      },
      {
        stepNumber: 5,
        label: 'Bootstrap Local Testing Inside Theories',
        thinkerOrText: 'Clark Glymour, Theory and Evidence (1980)',
        claim:
          'Independent subsets of a theory act as measurement bridges allowing observations to confirm or disconfirm distinct target hypotheses locally rather than confirming the entire web indiscriminately.',
        transitionWhy:
          'Left open why out-of-sample novel predictions systematically outscore post-hoc parameter tuning.',
      },
      {
        stepNumber: 6,
        label: 'Predictivism as Anti-Overfitting Discipline',
        thinkerOrText: 'Elie Zahar (1973); Christopher Hitchcock & Elliott Sober (2004)',
        claim:
          'Use-novel predictions provide stronger confirmation than accommodated facts not through temporal mysticism, but because they block overfitting free parameters to noise (quantified via AIC).',
        transitionWhy:
          'Unified classical confirmation theory with modern statistical model selection.',
      },
    ],
  },
  {
    id: 'pos-chain-holism-pluralism',
    title: 'From Crucial Experiments to Holistic Webs, Values, and Anarchism',
    subfield: SF.holism,
    arcSummary:
      'Follows the dismantling of clean single-hypothesis falsification from Duhem’s physics holism through Hanson, Kuhn, Lakatos, and Feyerabend.',
    synthesisTakeaway:
      'Because empirical failures confront theory-plus-auxiliary bundles and paradigm shifts alter conceptual taxonomies, scientific rationality resides in longitudinal problemshifts and flexibly weighted epistemic values rather than rigid algorithms.',
    linkedConceptIds: [
      'pos-duhem-quine',
      'pos-theory-ladenness',
      'pos-normal-science-crisis',
      'pos-kuhn-epistemic-values',
      'pos-feyerabend-counterinduction',
      'pos-lakatos',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Physical Holism & No Crucial Experiments',
        thinkerOrText: 'Pierre Duhem, The Aim and Structure of Physical Theory (1906)',
        claim:
          'A failed laboratory prediction refutes only the conjunction of theoretical hypothesis plus instruments and auxiliary assumptions, making isolated crucial experiments logically impossible in physics.',
        transitionWhy:
          'Duhem confined holism to physics; Quine extended the web across logic and all empirical language.',
      },
      {
        stepNumber: 2,
        label: 'Radical Web of Belief & Attack on Dogmas',
        thinkerOrText: 'W. V. O. Quine, "Two Dogmas of Empiricism" (1951)',
        claim:
          'All statements—from sensory reports to mathematics and logic—face experience as an interconnected whole, permitting holistic redistribution of truth values under recalcitrant data.',
        transitionWhy:
          'Undermined positivist neutral observation sentences, inviting Hanson’s perceptual turn.',
      },
      {
        stepNumber: 3,
        label: 'Theory-Ladenness of Perceptual Observation',
        thinkerOrText: 'N. R. Hanson (1958); Thomas Kuhn (1962)',
        claim:
          'Seeing-that depends on prior theoretical training and conceptual schemas, meaning Tycho and Kepler draw incompatible observational interpretations from the same sky.',
        transitionWhy:
          'Explained why rival paradigms clash over what counts as an anomaly or clean observation.',
      },
      {
        stepNumber: 4,
        label: 'Normal Science & Shared Epistemic Values',
        thinkerOrText: 'Thomas Kuhn (1962) & "Objectivity, Value Judgment, and Theory Choice" (1977)',
        claim:
          'Scientists spend most careers puzzle-solving inside paradigms until deep anomalies trigger crisis; paradigm choice relies on five shared values (accuracy, consistency, scope, simplicity, fruitfulness) rather than rigid rules.',
        transitionWhy:
          'Critics feared value-weighting still sounded subjective, splitting Lakatos and Feyerabend.',
      },
      {
        stepNumber: 5,
        label: 'Lakatosian Progressive Problemshifts',
        thinkerOrText: 'Imre Lakatos, Methodology of Scientific Research Programmes (1970)',
        claim:
          'Rationality appraises historical sequences of theories ("hard core" + "protective belt") by whether modifications predict and corroborate novel facts rather than degenerating into ad hoc patches.',
        transitionWhy:
          'Feyerabend objected that even progressive rules lag behind actual historical practice and suppress fertile misfits.',
      },
      {
        stepNumber: 6,
        label: 'Counter-Induction & Proliferation',
        thinkerOrText: 'Paul Feyerabend, Against Method (1975)',
        claim:
          'No ahistorical rule survives every genuine breakthrough; scientists must deploy counter-induction and theoretical proliferation to expose disguised biases in established "facts."',
        transitionWhy:
          'Paved the way for contemporary scientific pluralism and social epistemology.',
      },
    ],
  },
  {
    id: 'pos-chain-realism-synthesis',
    title: 'Selective Realism, Experimental Manipulation, and Semirealism',
    subfield: SF.realism,
    arcSummary:
      'Traces how scientific realism evolved past naive literalism under pressure from constructive empiricism, historical meta-induction, and unconceived alternatives into selective, entity, structural, and semirealist positions.',
    synthesisTakeaway:
      'Modern sophisticated realism abandons blanket literalism over entire theories, anchoring epistemic commitment in causal detection properties and surviving mathematical relations.',
    linkedConceptIds: [
      'pos-no-miracles-ibe',
      'pos-constructive-emp',
      'pos-pessimistic-meta-induction',
      'pos-entity-realism-hacking',
      'pos-selective-realism-psillos',
      'pos-stanford-unconceived',
      'pos-semirealism-newman',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'No-Miracles Abduction',
        thinkerOrText: 'Hilary Putnam (1975); Richard Boyd (1983)',
        claim:
          'Mature science’s predictive and instrumental success would be miraculous unless its central theoretical terms referred and laws were approximately true.',
        transitionWhy:
          'Van Fraassen questioned why empirical adequacy wouldn’t explain success just as well.',
      },
      {
        stepNumber: 2,
        label: 'Constructive Empiricism & the Bad Lot',
        thinkerOrText: 'Bas van Fraassen (1980, 1989)',
        claim:
          'Science aims only at empirical adequacy regarding observables; choosing the best among currently conceived theories via IBE may merely select the best of a bad lot.',
        transitionWhy:
          'Laudan reinforced this skepticism with concrete historical cases of successful yet non-referring theories.',
      },
      {
        stepNumber: 3,
        label: 'Pessimistic Meta-Induction & Unconceived Alternatives',
        thinkerOrText: 'Larry Laudan (1981); P. Kyle Stanford (2006)',
        claim:
          'Historically successful frameworks (caloric, ether, pangenesis) failed to refer, and brilliant researchers repeatedly failed to conceive superior alternatives later discovered.',
        transitionWhy:
          'Drove realists to narrow their commitments to experimentally manipulated entities or essential working equations.',
      },
      {
        stepNumber: 4,
        label: 'Experimental Entity Realism',
        thinkerOrText: 'Ian Hacking, Representing and Intervening (1983)',
        claim:
          'Even if grand high-level theories shift, entities routinely used as causal tools to manipulate other phenomena ("if you can spray them") deserve realist commitment.',
        transitionWhy:
          'Critics noted manipulation still depends on low-level theoretical descriptions of properties.',
      },
      {
        stepNumber: 5,
        label: 'Divide et Impera & Structural Realism',
        thinkerOrText: 'John Worrall (1989); Stathis Psillos (1999)',
        claim:
          'Only the working posits or differential equations genuinely driving novel predictions—never idle ontologies like ether—earn realist commitment across theory change.',
        transitionWhy:
          'Newman’s objection showed pure mathematical structure needs physical causal grounding.',
      },
      {
        stepNumber: 6,
        label: 'Semirealism: Detection Properties + Structure',
        thinkerOrText: 'Anjan Chakravartty, A Metaphysics for Scientific Realism (2007)',
        claim:
          'Synthesizes Hacking and Worrall by committing realism strictly to causally detected properties structured by mathematical relations, while suspending belief over speculative auxiliary ornament.',
        transitionWhy:
          'Marked contemporary realism’s mature synthesis against both naive literalism and Newman triviality.',
      },
    ],
  },
  {
    id: 'pos-chain-laws-modality',
    title: 'Humean Mosaics, Governing Universals, and Dispositional Powers',
    subfield: SF.laws,
    arcSummary:
      'Explores the deep metaphysical divide over what makes a generalization a genuine law of nature capable of grounding counterfactuals and causal explanations.',
    synthesisTakeaway:
      'Philosophers face a foundational trilemma: keep laws metaphysically lightweight via Humean Best Systems (risking anti-explanatory circularity), add contingent second-order universals (Armstrong), or ground laws necessarily in dispositional essences (Bird).',
    linkedConceptIds: [
      'pos-hempel-dn',
      'pos-humean-best-systems',
      'pos-armstrong-bird-laws',
      'pos-woodward-interventionism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Lawhood Problem Inside Hempel’s D-N',
        thinkerOrText: 'Carl Hempel (1965); Nelson Goodman (1955)',
        claim:
          '"All solid gold spheres are under 10 miles across" and "All solid uranium-235 spheres are under 10 miles across" are both true universals, yet only the latter supports counterfactuals as a genuine law.',
        transitionWhy:
          'Forced metaphysics of science to separate genuine nomological necessity from cosmic accidents.',
      },
      {
        stepNumber: 2,
        label: 'Mill-Ramsey-Lewis Best Systems Analysis',
        thinkerOrText: 'David Lewis, Counterfactuals (1973) & (1994)',
        claim:
          'Laws are simply the axioms of the deductive summary of the entire Humean mosaic of categorical events that achieves the optimal tradeoff of simplicity and strength.',
        transitionWhy:
          'Anti-Humeans objected that summaries describe regularities after the fact rather than *governing* or explaining why events occur.',
      },
      {
        stepNumber: 3,
        label: 'Contingent Necessitation Between Universals',
        thinkerOrText: 'D. M. Armstrong, What Is a Law of Nature? (1983)',
        claim:
          'A law consists in a non-reductive, contingent second-order relation of nomic necessitation N(F, G) holding between natural universals F and G.',
        transitionWhy:
          'Lewis and Bird pressed the "inference problem": how does an abstract tie N(F, G) logically guarantee concrete F-things are G?',
      },
      {
        stepNumber: 4,
        label: 'Intervention Invariance Without Universal Metaphysics',
        thinkerOrText: 'James Woodward, Making Things Happen (2003)',
        claim:
          'Practical scientific causation needs generalizations invariant under surgical interventions rather than exceptionless cosmic laws.',
        transitionWhy:
          'Still left open the fundamental metaphysical grounding of causal powers in physics.',
      },
      {
        stepNumber: 5,
        label: 'Dispositional Essentialism & Necessary Laws',
        thinkerOrText: 'Alexander Bird, Nature’s Metaphysics (2007)',
        claim:
          'Fundamental properties (mass, electric charge) are essentially dispositional powers; laws follow with metaphysical necessity from what those properties essentially do.',
        transitionWhy:
          'Resolved Armstrong’s inference problem at the cost of abandoning Humean modal contingency.',
      },
    ],
  },
  {
    id: 'pos-chain-models-measurement',
    title: 'From Axiomatic Sentences to Autonomous Mediators and Epistemic Iteration',
    subfield: SF.models,
    arcSummary:
      'Tracks the shift in philosophy of science away from linguistic syntax toward mathematical models, deliberate false idealizations, shielded capacities, and iterative calibration.',
    synthesisTakeaway:
      'Science achieves exact empirical traction not by writing one complete linguistic theory of everything, but through semi-autonomous models, cross-checked idealizations, and iterative measurement standards.',
    linkedConceptIds: [
      'pos-syntactic-vs-semantic',
      'pos-models-as-mediators',
      'pos-cartwright-dappled-laws',
      'pos-weisberg-idealization',
      'pos-chang-epistemic-iteration',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Syntactic Received View',
        thinkerOrText: 'Rudolf Carnap & Carl Hempel (1930s–50s)',
        claim:
          'A scientific theory is a formal axiomatic calculus in predicate logic linked to observation vocabulary via bridge correspondence rules.',
        transitionWhy:
          'Proved language-dependent and divorced from how physicists actually work across Hamiltonian, Lagrangian, and geometric formulations.',
      },
      {
        stepNumber: 2,
        label: 'The Semantic Model-Based Turn',
        thinkerOrText: 'Patrick Suppes (1960); Bas van Fraassen (1980); Ronald Giere (1988)',
        claim:
          'Theories are families of mathematical state-space models related to target real-world systems by isomorphism or partial similarity.',
        transitionWhy:
          'Assumed models flowed cleanly down from theory, overlooking messy approximations built from scratch.',
      },
      {
        stepNumber: 3,
        label: 'Models as Autonomous Mediators',
        thinkerOrText: 'Mary S. Morgan & Margaret Morrison (1999)',
        claim:
          'Models are constructed partly from theory, partly from data, and partly from external idealizations, functioning as independent tools bridging abstract laws and experiments.',
        transitionWhy:
          'Invited systematic taxonomy of how deliberate falsehoods help rather than hurt modeling.',
      },
      {
        stepNumber: 4,
        label: 'Idealization, Robustness & Nomological Machines',
        thinkerOrText: 'Nancy Cartwright (1999); Michael Weisberg (2013)',
        claim:
          'Shielded nomological machines yield clean regularities, while Galilean, minimalist, and multiple-models idealizations permit robustness checks separating true causal cores from modeling artifacts.',
        transitionWhy:
          'Raised the operational puzzle of how raw experimental measurements themselves get calibrated without circularity.',
      },
      {
        stepNumber: 5,
        label: 'Epistemic Iteration in Measurement',
        thinkerOrText: 'Hasok Chang, Inventing Temperature (2004)',
        claim:
          'Scientists start from fallible provisional standards and refine instruments, scales, and theory mutually through progressive empirical iteration.',
        transitionWhy:
          'Showed how experimental measurement attains increasing objectivity without needing infallible Cartesian foundations.',
      },
    ],
  },
  {
    id: 'pos-chain-values-objectivity',
    title: 'Demolishing the Value-Free Ideal: Inductive Risk, Standpoint, and Social Critique',
    subfield: SF.social,
    arcSummary:
      'Follows the maturation of feminist and social epistemology of science from Rudner’s risk insight to rigorous non-relativistic accounts of community objectivity and democratic agenda-setting.',
    synthesisTakeaway:
      'Rejecting the Value-Free Ideal does not politicize facts; instead, structured transformative criticism, diverse epistemic standpoints, and transparent management of inductive risk make science *more* objective and socially accountable.',
    linkedConceptIds: [
      'pos-longino-contextual-emp',
      'pos-harding-strong-objectivity',
      'pos-douglas-inductive-risk',
      'pos-kitcher-well-ordered-science',
      'pos-chang-scientific-pluralism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Rudner’s Inductive Risk Thesis',
        thinkerOrText: 'Richard Rudner, "The Scientist Qua Scientist Makes Value Judgments" (1953)',
        claim:
          'Because no empirical hypothesis is verified with certainty, accepting or rejecting any hypothesis requires judging whether remaining error risk is ethically acceptable.',
        transitionWhy:
          'Jeffrey countered that scientists merely assign probabilities without accepting claims; later work showed values already pervade measurement classification.',
      },
      {
        stepNumber: 2,
        label: 'Contextual Empiricism & Social Norms',
        thinkerOrText: 'Helen Longino, Science as Social Knowledge (1990)',
        claim:
          'Since background assumptions mediate evidential relevance, objectivity arises from communal norms—recognized venues, uptake of criticism, public standards, and tempered equality.',
        transitionWhy:
          'Clarified the institutional structure needed for critique, leaving open whose social locations detect shared blind spots.',
      },
      {
        stepNumber: 3,
        label: 'Standpoint Theory & Strong Objectivity',
        thinkerOrText: 'Sandra Harding, Whose Science? Whose Knowledge? (1991)',
        claim:
          'Homogeneous scientific elites miss culturally shared biases inside problem framing; strong objectivity interrogates background assumptions by engaging marginalized standpoints.',
        transitionWhy:
          'Reinforced why diversity is an epistemic resource, not mere political courtesy.',
      },
      {
        stepNumber: 4,
        label: 'Well-Ordered Science & Significance',
        thinkerOrText: 'Philip Kitcher, Science, Truth, and Democracy (2001)',
        claim:
          'Because scientific significance depends on human values, public democratic deliberation should guide research agendas while leaving empirical testing to experts.',
        transitionWhy:
          'Focused attention on the upstream social prioritization of inquiry.',
      },
      {
        stepNumber: 5,
        label: 'Direct vs. Indirect Value Roles',
        thinkerOrText: 'Heather Douglas, Science, Policy, and the Value-Free Ideal (2009)',
        claim:
          'Ethical values are strictly illegitimate when acting directly as reasons for factual claims, yet indispensable indirectly when weighing false-positive vs. false-negative risks in methodology and sufficiency.',
        transitionWhy:
          'Provided the decisive firewall distinguishing legitimate value-guided judgment from biased wishful thinking.',
      },
    ],
  },
  {
    id: 'pos-chain-special-sciences',
    title: 'Physics, Arrow of Time, and Evolutionary Autonomy in the Special Sciences',
    subfield: SF.special,
    arcSummary:
      'Connects foundational problems in quantum physics and statistical mechanics with evolutionary biology’s distinctive causal, ontological, and explanatory architecture.',
    synthesisTakeaway:
      'Modern physics itself breaks classical expectations of local separable objects and symmetric laws without boundary conditions, while biology cements autonomy via proximate/ultimate levels, historical species individuals, evolutionary contingency, and multilevel selection.',
    linkedConceptIds: [
      'pos-mayr-proximate-ultimate',
      'pos-bell-nonlocality',
      'pos-hull-species-individuals',
      'pos-beatty-contingency-biology',
      'pos-sober-wilson-selection',
      'pos-albert-past-hypothesis',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Proximate vs. Ultimate Causation in Biology',
        thinkerOrText: 'Ernst Mayr, "Cause and Effect in Biology" (1961)',
        claim:
          'Biological traits require both proximate physiological explanations ("how") and ultimate historical evolutionary explanations ("why"), blocking naive physical reductionism.',
        transitionWhy:
          'Established explanatory autonomy while physics simultaneously revealed deep foundational puzzles.',
      },
      {
        stepNumber: 2,
        label: 'Bell Nonlocality Shatters Local Realism',
        thinkerOrText: 'John S. Bell, "On the Einstein Podolsky Rosen Paradox" (1964)',
        claim:
          'No locally causal hidden-variable theory obeying measurement independence can match quantum singlet correlations, forcing physics beyond classical separable locality.',
        transitionWhy:
          'Reinforced structural and relational ontologies while statistical mechanics faced its own asymmetry puzzle.',
      },
      {
        stepNumber: 3,
        label: 'Species as Historical Individuals',
        thinkerOrText: 'Michael Ghiselin (1974); David L. Hull (1978)',
        claim:
          'Darwinian species are spatiotemporally bounded genealogical lineages (individuals) whose organisms are parts, rather than timeless intrinsic natural kinds.',
        transitionWhy:
          'Highlighted how evolutionary history alters basic scientific ontology and lawfulness.',
      },
      {
        stepNumber: 4,
        label: 'Evolutionary Contingency Against Covering Laws',
        thinkerOrText: 'John Beatty, "The Evolutionary Contingency Thesis" (1995)',
        claim:
          'Biological generalizations (even Mendelian ratios broken by meiotic drive) reflect contingent historical outcomes rather than physically necessary universal laws.',
        transitionWhy:
          'Focused evolutionary theory on mathematical fitness models and hierarchical selection.',
      },
      {
        stepNumber: 5,
        label: 'Multilevel Selection & Simpson’s Paradox',
        thinkerOrText: 'Elliott Sober & David Sloan Wilson, Unto Others (1998)',
        claim:
          'Natural selection acts simultaneously at gene, organism, and group levels, enabling between-group advantages to propagate altruism even when selfishness wins inside every group.',
        transitionWhy:
          'Showed special sciences deploy statistical-causal decompositions invisible at microphysical scales.',
      },
      {
        stepNumber: 6,
        label: 'Thermodynamic Arrow & the Past Hypothesis',
        thinkerOrText: 'David Z. Albert, Time and Chance (2000)',
        claim:
          'Even physics requires a historical cosmological boundary condition—an ultra-low-entropy Big Bang Past Hypothesis—to turn time-symmetric microdynamics into an asymmetric thermodynamic arrow.',
        transitionWhy:
          'Demonstrated that even fundamental physics relies on contingent cosmic initial conditions alongside laws.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'pos-arg-falsification-asymmetry',
    title: 'Popper’s Logical Asymmetry Against Inductive Verification',
    subfield: SF.demarcation,
    proponent: 'Karl Popper',
    sourceWork: 'The Logic of Scientific Discovery (1934/1959), Chs. 1 & 4',
    premises: [
      'A universal scientific law takes the unrestricted quantified form $\\forall x (Fx \\to Gx)$ over an indefinitely large or infinite domain.',
      'No finite conjunction of true singular observation statements $(Fa_1 \\land Ga_1) \\land \\dots \\land (Fa_n \\land Ga_n)$ deductively entails $\\forall x (Fx \\to Gx)$, nor can inductive probability escape Hume’s regress without an unprovable principle of induction.',
      'By contrast, a single accepted basic observation statement $\\exists x (Fx \\land \\neg Gx)$ deductively entails $\\neg \\forall x (Fx \\to Gx)$ via valid modus tollens.',
    ],
    bridgeRule:
      'Deductive logical asymmetry (modus tollens validity vs. fallacy of affirming the consequent) separates testable empirical science from immunizable pseudoscience.',
    conclusion:
      'Therefore, empirical science is demarcated not by verifiability or inductive confirmation, but by falsifiability through risky predictions.',
    steelmanVersion:
      'Even granting Duhem-Quine complications, Popper treats falsifiability as a *methodological* commitment prohibiting ad hoc immunizing stratagems rather than claiming raw sense-data instantaneously kill theories.',
    classicObjection:
      'Lakatos and Putnam note that pure science routinely *accepts* well-corroborated predictions as positive grounds for practical engineering (building bridges), and universal existential statements ("black holes exist") or probabilistic claims resist strict one-shot modus tollens.',
    counterReply:
      'Popperians answer that pragmatic action relies on *preferring* the best-tested (most severely corroborated) surviving theory over refuted rivals without claiming inductive truth-probability, and statistical tests adopt conventional rejection thresholds.',
    seminarDebateMove:
      'Press your opponent: "Ask yourself why Popper rejected calling astrology falsifiable—not because astrologers never make statements, but because every failed forecast gets rescued by post-hoc excuses."',
    teachingAnalogy:
      'A million green apples never prove "no red apple exists anywhere," whereas one red apple in your basket immediately settles it.',
  },
  {
    id: 'pos-arg-raven-paradox',
    title: 'Hempel’s Raven Paradox of Syntactic Confirmation',
    subfield: SF.demarcation,
    proponent: 'Carl Hempel',
    sourceWork: '"Studies in the Logic of Confirmation" (Mind, 1945)',
    premises: [
      '(Nicod’s Criterion) For any universal conditional $\\forall x (Fx \\to Gx)$, an instance $a$ satisfying $Fa \\land Ga$ confirms the hypothesis.',
      'A white shoe $s$ satisfies $\\neg Bs \\land \\neg Rs$, which by Nicod’s Criterion confirms the universal conditional $\\forall x (\\neg Bx \\to \\neg Rx)$ ("All non-black things are non-ravens").',
      '(Equivalence Condition) If observation $E$ confirms hypothesis $H$, and $H$ is logically equivalent to $H’$, then $E$ equally confirms $H’$.',
      '$\\forall x (Rx \\to Bx)$ ("All ravens are black") is logically equivalent by contraposition to $\\forall x (\\neg Bx \\to \\neg Rx)$.',
    ],
    bridgeRule:
      'Joint acceptance of Nicod’s Criterion and the Equivalence Condition transmits confirmation across logical contraposition.',
    conclusion:
      'Therefore, observing a white shoe confirms the ornithological hypothesis "All ravens are black."',
    steelmanVersion:
      'Hempel himself insisted the paradox is merely *psychological*: strictly speaking, finding a non-black object that isn’t a raven rules out one potential falsifier in the universe, though practically ravens are far fewer than non-black objects.',
    classicObjection:
      'Bayesian confirmation theorists (Good, Mackie, Horwich) show that because background knowledge tells us the class of non-black things vastly dwarfs the class of ravens, checking a random raven gives enormously more likelihood-ratio confirmation than checking a white shoe.',
    counterReply:
      'Confirmation theorists note that Bayesian resolution relies on non-syntactic background priors about class cardinalities—confirming Hempel’s deeper lesson that pure syntactic logic cannot model confirmation cleanly.',
    seminarDebateMove:
      'Trap anyone who claims "the Raven Paradox proves contraposition fails": remind them contraposition is tautologically valid, and ask why Bayesians grant the white shoe a tiny >0 boost rather than zero.',
    teachingAnalogy:
      'Looking for your lost phone by checking the fridge (not a phone, not in pocket) eliminates one cubic foot of universe—technically informative, absurdly inefficient.',
  },
  {
    id: 'pos-arg-bad-lot',
    title: 'Van Fraassen’s Argument from the Bad Lot Against IBE',
    subfield: SF.realism,
    proponent: 'Bas van Fraassen',
    sourceWork: 'Laws and Symmetry (1989), Ch. 6',
    premises: [
      'Realist defenses of Inference to the Best Explanation (IBE) infer that whichever theory in our currently formulated candidate set $T_1, \\dots, T_n$ best explains the data is likely true (or approximately true).',
      'At any historical stage, $T_1, \\dots, T_n$ exhaust only the theories human scientists have actually conceived so far—not the vast space of all logically possible theories consistent with the data.',
      'To infer that the best of $T_1, \\dots, T_n$ is true rather than merely the best of a "bad lot," we would need prior assurance that the true theory is already inside our current shortlist.',
      'Claiming humans naturally hit upon true unobservable theories by pre-established epistemic privilege begs the very question at issue against empiricism.',
    ],
    bridgeRule:
      'Relative comparative ranking inside an incomplete hypothesis pool cannot support absolute probability of truth without an independent base-rate guarantee.',
    conclusion:
      'Therefore, IBE does not rationally compel belief in the literal truth of unobservable posits over agnostic empirical adequacy.',
    steelmanVersion:
      'Van Fraassen doesn’t deny scientists use explanatory virtues pragmatically; he denies that comparative elegance or simplicity tracks objective unobservable truth over unconceived alternatives.',
    classicObjection:
      'Realists (Psillos, Lipton) argue that background knowledge actively shapes which hypotheses enter the shortlist, making our candidate pool far from a blind random draw, and noting that choosing *empirical adequacy* faces an identical "bad lot" problem across all unobserved phenomena.',
    counterReply:
      'Van Fraassen concedes believing a theory empirically adequate still involves epistemic risk—which is precisely why constructive empiricism refuses to take on *extra*, unnecessary risk concerning unobservables.',
    seminarDebateMove:
      'Ask the realist: "Does winning a four-runner local sprint prove the winner is the fastest human alive if 99% of continents never sent runners?"',
    teachingAnalogy:
      'Picking the tastiest dish from a diner’s five-item Tuesday menu does not prove it is the finest culinary achievement in human history.',
  },
  {
    id: 'pos-arg-unconceived',
    title: 'Stanford’s New Induction from Unconceived Alternatives',
    subfield: SF.realism,
    proponent: 'P. Kyle Stanford',
    sourceWork: 'Exceeding Our Grasp: Science, History, and the Problem of Unconceived Alternatives (2006)',
    premises: [
      'Repeatedly across the history of physics, chemistry, and biology (from Aristotelian mechanics and Darwinian pangenesis to 19th-century ether electrodynamics), the leading scientists of an era embraced their best theory because no conceivable rival matched the evidence equally well.',
      'In case after case, later communities discovered fundamentally different theoretical frameworks that matched or surpassed all earlier evidence while remaining completely unconceived by earlier elites.',
      'Contemporary scientists rely on the same bounded human cognitive, conceptual, and institutional faculties as their historical predecessors.',
    ],
    bridgeRule:
      'Inductive projection from persistent past cognitive blind spots to current theoretical horizons undermines eliminative confidence.',
    conclusion:
      'Therefore, we have strong historical-inductive grounds to suspect there exist equally or more successful unconceived alternatives to our best current theories, blocking realist belief in their literal ontology.',
    steelmanVersion:
      'Stanford grants massive *instrumental and predictive* progress while avoiding Laudan’s easy target of sloppy past theories: even our sharpest historical geniuses failed to conceive today’s theories.',
    classicObjection:
      'Realists (Chakravartty, Godfrey-Smith, Devlin) reply that contemporary science uses unprecedented global specialization, computational searches, and radically denser empirical constraints (CERN, cryo-EM, gravitational waves) that shrink the space of viable unconceived alternatives.',
    counterReply:
      'Stanford notes 19th-century physicists likewise believed their mechanics and Maxwellian electrodynamics had exhausted physical possibility space shortly before relativity and quantum mechanics shattered both.',
    seminarDebateMove:
      'Distinguish Stanford from Laudan cleanly: Laudan says "old winners turned out false"; Stanford says "our best minds couldn’t even *imagine* what replaced them."',
    teachingAnalogy:
      'Nineteenth-century biologists debated Darwin’s gemmules vs. Galton’s blood transfusions without any capacity to conceive double-helix base-pair replication.',
  },
  {
    id: 'pos-arg-newman',
    title: 'Newman’s Triviality Objection Against Pure Structuralism',
    subfield: SF.realism,
    proponent: 'M. H. A. Newman (applied to Worrall & Russell)',
    sourceWork: 'M. H. A. Newman, "Mr. Russell’s Causal Theory of Perception" (Mind, 1928); Worrall & Zahar (2001)',
    premises: [
      'Pure Epistemic Structural Realism (or Ramsey-sentence structuralism) asserts that all we know of unobservable reality is that there exist *some* properties and relations satisfying a given mathematical structure $W$.',
      'By elementary set theory (and model theory), given any domain of objects of cardinality $N$, there automatically exists a set-theoretic relation $R$ on that domain isomorphic to *any* consistent relational structure $W$ compatible with $N$.',
      'If existential quantification over unobservable relations is unconstrained, then asserting the world instantiates structure $W$ asserts nothing beyond the world’s cardinality.',
    ],
    bridgeRule:
      'Unrestricted set-theoretic relations exist trivially for every consistent abstract structure of matching size.',
    conclusion:
      'Therefore, pure structural realism collapses into a trivial claim about object cardinality unless it commits to genuinely physical, natural, or modal constraints on relations.',
    steelmanVersion:
      'Newman wasn’t denying mathematical physics has empirical content; he proved that stripping *all* non-structural content out of theoretical predicates inside a pure Ramsey sentence empties the structural claim of substantive discrimination.',
    classicObjection:
      'Worrall & Zahar (2001) argue genuine Ramsey sentences leave *observational predicates* un-Ramsified (preserving concrete empirical links), while Ladyman & French adopt primitive *physical modality* (OSR) and Chakravartty anchors equations in *causal detection properties*.',
    counterReply:
      'Critics note that once you admit primitive physical modality, naturalness, or causal detection properties to block Newman, you are no longer a *pure* structuralist—you have imported rich realist metaphysics.',
    seminarDebateMove:
      'Explain Newman’s punchline in one sentence: "In pure set theory, any room of 50 people trivially contains every 50-vertex graph—so a realist *must* specify physical causal relations, not bare graph topology."',
    teachingAnalogy:
      'Saying "somewhere among these 100 strangers there exists a way of grouping pairs into a ring" is mathematically guaranteed for every 100 people regardless of who actually knows whom.',
  },
  {
    id: 'pos-arg-inductive-risk',
    title: 'The Rudner-Douglas Argument from Inductive Risk',
    subfield: SF.social,
    proponent: 'Richard Rudner & Heather Douglas',
    sourceWork: 'Rudner (Philosophy of Science, 1953); Douglas, Science, Policy, and the Value-Free Ideal (2009)',
    premises: [
      'Empirical evidence never proves an empirical scientific hypothesis with absolute deductive certainty; nonzero epistemic risk of error always remains.',
      'In accepting or rejecting a hypothesis (and earlier when selecting statistical error thresholds, classifying borderline pathology samples, or choosing animal models), scientists implicitly set the tradeoff between false positives and false negatives.',
      'The human, ecological, and ethical costs of false positives vs. false negatives differ drastically across contexts (e.g., declaring a toxic carcinogen safe vs. flagging a benign compound).',
    ],
    bridgeRule:
      'Decisions weighing asymmetric non-epistemic consequences of error necessarily depend on ethical and social value judgments.',
    conclusion:
      'Therefore, non-epistemic values legitimately play an *indirect* role throughout scientific methodology and evidentiary thresholds, refuting the Value-Free Ideal.',
    steelmanVersion:
      'Douglas safeguards objectivity with a bright firewall: ethical values may *indirectly* modulate how much evidence is enough, yet may *never* act *directly* as reasons to fudge observations or override counter-evidence.',
    classicObjection:
      'Richard Jeffrey (1956) and Gregor Betz (2013) contend scientists can remain value-free simply by declining to accept/reject claims and reporting purely hedged probabilistic confidence intervals to policymakers.',
    counterReply:
      'Douglas demonstrates that value-laden inductive risks already infiltrate *upstream* choices long before final conclusions—deciding which rat liver lesions count as ambiguous vs. malignant or choosing assay sensitivity thresholds cannot be deferred downstream.',
    seminarDebateMove:
      'Never concede that Douglas lets politics pick scientific facts: immediately state her *direct vs. indirect role* distinction to disarm the "relativism" charge.',
    teachingAnalogy:
      'A criminal court’s "beyond reasonable doubt" vs. civil court’s "preponderance of evidence" changes zero facts on the ground, yet reflects ethical judgment over whether wrongful imprisonment is worse than an unpaid fine.',
  },
  {
    id: 'pos-arg-cartwright-laws',
    title: 'Cartwright’s Argument That Fundamental Laws Lie Without Ceteris Paribus Shielding',
    subfield: SF.models,
    proponent: 'Nancy Cartwright',
    sourceWork: 'How the Laws of Physics Lie (1983); The Dappled World (1999)',
    premises: [
      'Fundamental explanatory laws (such as Newton’s law of universal gravitation $F = Gm_1m_2/r^2$ or Coulomb’s electrostatic law) describe only what a single force or causal factor contributes in isolation.',
      'In messy real-world settings outside shielded laboratories, multiple heterogeneous factors (aerodynamics, friction, magnetic fields) act simultaneously, so objects rarely obey any single fundamental law taken literally.',
      'To preserve literal truth, realists must either prepend implicit *ceteris paribus* ("other things equal") caveats—making the law true only inside artificial "nomological machines"—or shift to patched phenomenological models.',
    ],
    bridgeRule:
      'Explanatory generality and literal factual accuracy trade off inversely outside idealized shielding.',
    conclusion:
      'Therefore, fundamental explanatory laws are literally false of unshielded empirical reality, whereas localized causal capacities and phenomenological models accurately describe the dappled world.',
    steelmanVersion:
      'Cartwright is not criticizing physics or engineering; she defends causal *capacity realism* ("aspirin has the capacity to relieve headaches") and phenomenological models against fundamentalist pyramid reductionism.',
    classicObjection:
      'John Earman and John Roberts argue fundamental physics uses vector superposition ($F_{net} = \\sum F_i$) precisely to combine component laws, meaning component force laws describe real partial contributions cleanly without "lying."',
    counterReply:
      'Cartwright responds that no general superposition law covers all messy cross-domain interactions (turbulent aerodynamics + electrochemistry + biology) without bespoke phenomenological modeling bridging the gap.',
    seminarDebateMove:
      'Quote Cartwright’s dollar bill: "Newton’s law tells you nothing alone about where a $1000 bill blown in St. Stephen’s Square will land—you need fluid dynamics and boundary models."',
    teachingAnalogy:
      'A textbook recipe stating "sugar dissolves completely in 10 seconds" holds only in a stirred, heated beaker—not inside cold thick honey.',
  },
  {
    id: 'pos-arg-bell-inequality',
    title: 'Bell’s Theorem Against Local Hidden-Variable Theories',
    subfield: SF.special,
    proponent: 'John Stewart Bell',
    sourceWork: '"On the Einstein Podolsky Rosen Paradox" (Physics Physique Fizika, 1964)',
    premises: [
      '(Local Causality) Given complete specification of variables $\\lambda$ in the past light cone of two spacelike-separated measurements $A$ and $B$, the joint probability factorizes: $P(A,B|a,b,\\lambda) = P(A|a,\\lambda)P(B|b,\\lambda)$.',
      '(Measurement Independence / Free Choice) Detector settings $(a, b)$ are statistically independent of the source’s hidden variables $\\lambda$: $P(\\lambda|a,b) = P(\\lambda)$.',
      'Any theory obeying both premises mathematically satisfies Bell/CHSH bounds ($|S| \\le 2$) on spin correlations.',
      'Quantum mechanics predicts—and loophole-free experiments confirm—entangled singlet correlations reaching $|S| = 2\\sqrt{2} \\approx 2.828 > 2$.',
    ],
    bridgeRule:
      'Experimental violation of an upper mathematical bound derived from joint assumptions forces at least one assumption to fail.',
    conclusion:
      'Therefore, no locally causal hidden-variable theory obeying measurement independence can reproduce the empirical predictions of quantum physics.',
    steelmanVersion:
      'Bell’s result is an *empirical-mathematical theorem* independent of specific Copenhagen philosophy: it proves nature itself cannot be modeled by local pre-programmed instruction sets without rejecting locality, measurement independence, or single outcomes.',
    classicObjection:
      'Superdeterminists argue $\\lambda$ and detector choices $(a, b)$ share common cosmological correlations violating measurement independence, while many-worlds theorists reject single definite outcomes.',
    counterReply:
      'Physicists note superdeterminism threatens standard experimental randomization assumptions across all of science, making nonlocality (or non-separable relational/Everettian structure) the dominant philosophical lesson.',
    seminarDebateMove:
      'Correct the widespread myth immediately: "Bell didn’t rule out hidden variables—Bohm’s pilot-wave theory *has* hidden variables! Bell ruled out *local* causal theories."',
    teachingAnalogy:
      'Two sealed envelopes mailed to opposite galaxies cannot pre-coordinate matching answers across randomly chosen new questions faster than light unless their correlation structure violates local separability.',
  },
  {
    id: 'pos-arg-species-individuals',
    title: 'Hull’s Argument That Biological Species Are Historical Individuals, Not Natural Kinds',
    subfield: SF.special,
    proponent: 'David L. Hull & Michael Ghiselin',
    sourceWork: 'Hull, "A Matter of Individuality" (Philosophy of Science, 1978); Ghiselin (1974)',
    premises: [
      'Traditional natural kinds (like gold, atomic number 79) are spatiotemporally unrestricted classes defined by shared intrinsic essential properties; any atom anywhere with 79 protons belongs to gold regardless of history.',
      'Under Darwinian evolution, biological species gradually change gene frequencies, split via speciation, and lack any universal intrinsic genetic or phenotypic essence shared necessarily by every member across time.',
      'What unifies a biological species is historical genealogical continuity, reproductive cohesion, and common evolutionary descent—making a species localized in space and time with a finite birth (speciation) and permanent death (extinction).',
    ],
    bridgeRule:
      'Entities unified by spatiotemporal continuity, causal-historical cohesion, and part-whole membership rather than timeless intrinsic essences are ontological *individuals*, not *classes/kinds*.',
    conclusion:
      'Therefore, biological species are historical individuals (lineages), and individual organisms stand to their species as parts to a whole rather than instances to a kind.',
    steelmanVersion:
      'Even if an asteroid wiped out *Panthera tigris* and aliens synthetically printed an identical tiger genome on Mars, Hull’s view explains why biological taxonomy classifies Earth species by *phylogenetic ancestry* rather than accidental chemical lookalikes.',
    classicObjection:
      'Richard Boyd and Paul Griffiths defend Homeostatic Property Cluster (HPC) natural kinds, arguing that biological species possess causally maintained clusters of traits supporting inductive generalization ("all tigers have stripes/four chambers") better captured as flexible kinds than pure individuals.',
    counterReply:
      'Hullians respond that individual organisms (like you or Napoleon) also support inductive generalizations across their body parts without ceasing to be historical individuals—and phylogeny remains the ultimate arbiter of species boundaries.',
    seminarDebateMove:
      'Invoke the "extraterrestrial duplicate tiger" thought experiment to make students feel the sharp difference between atomic natural kinds (gold) and Darwinian historical lineages (species).',
    teachingAnalogy:
      'The Roman Empire or the Amazon River has a beginning, changing components, and an end—you are a member-part of a historical lineage just as Rome’s provinces were parts of Rome, not timeless copies of an abstract essence.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'pos-proto-bayesian-evidence',
    title: 'Bayesian Likelihood & Old-Evidence Audit',
    subfield: SF.demarcation,
    purpose:
      'Evaluate how strongly empirical data confirms competing theories without falling into base-rate neglect, old-evidence freezes, or post-hoc overfitting.',
    steps: [
      {
        phase: '1. Prior & Contrastive Framing',
        operation:
          'Write down at least two mutually exclusive rival hypotheses ($H_1$ vs. $H_2$) and inspect their prior plausibility rather than evaluating $H_1$ in isolation.',
        edgeCaseFailure:
          'Judging evidence against $H_1$ alone without noticing $H_2$ predicts the same data equally well (or ignoring astronomical rarity priors as in base-rate fallacy).',
      },
      {
        phase: '2. Likelihood Ratio Computation',
        operation:
          'Compare $P(E|H_1)$ vs. $P(E|H_2)$ (Bayes Factor): does $H_1$ genuinely expect $E$ much more sharply than $H_2$, as Eddington’s 1.75-arcsecond deflection beat Newton’s 0.87?',
        edgeCaseFailure:
          'Conflating $P(E|H)$ with $P(H|E)$ (transposed conditional fallacy) or treating frequentist $p$-values as posterior theory probabilities.',
      },
      {
        phase: '3. Use-Novelty & Overfitting Screen',
        operation:
          'Check whether $E$ was used to tune free parameters in $H_1$ after the fact, or whether $H_1$ predicts $E$ naturally without post-hoc adjustment (AIC/use-novelty).',
        edgeCaseFailure:
          'Giving high confirmation credit to an over-parameterized polynomial curve fitted post-hoc to noise in the training dataset.',
      },
      {
        phase: '4. Old-Evidence Unfreezing',
        operation:
          'If $E$ was already known with $P(E) \\approx 1$ before $H_1$ existed, shift the update target from learning $E$ to learning the *logical discovery* that $H_1 \\vdash E$ (Garber) or historical counterfactual priors.',
        edgeCaseFailure:
          'Mechanically plugging $P(E)=1$ into naive conditionalization and declaring General Relativity gained zero support from Mercury’s orbit.',
      },
      {
        phase: '5. Sensitivity & Convergence Check',
        operation:
          'Verify whether accumulating independent evidence lines ("washing out of priors") drives divergent reasonable priors toward consensus.',
        edgeCaseFailure:
          'Setting rigid dogmatic priors $P(H)=0$ or $1$, which mathematically blocks Bayes’ theorem from ever learning from future evidence (Cromwell’s Rule violation).',
      },
    ],
    workedCase: {
      scenario:
        'In 1915, Einstein derived Mercury’s anomalous 43 arcseconds/century perihelion precession—an anomaly already firmly known to astronomers since Le Verrier in 1859 ($P(E)=1$)—and in 1919 Eddington measured solar starlight bending near 1.75 arcseconds.',
      diagnosis:
        'Naive Bayesianism freezes on Mercury ($P(E)=1 \\implies P(H|E)=P(H)$), missing why physicists found it electrifying. Applying Garber’s logical-learning repair plus Zahar’s use-novelty audit explains both: Einstein did *not* tune free parameters to Mercury (zero overfitting), and discovering the mathematical entailment $GR \\vdash E$ alongside Eddington’s genuinely novel 1.75" prediction created an overwhelming likelihood ratio over Newtonian mechanics.',
    },
    applyInDebateOrTeaching:
      'Walk students through Mercury vs. Eddington side-by-side to contrast old-evidence entailment updates with classic prospective prediction.',
  },
  {
    id: 'pos-proto-model-idealization',
    title: 'Model-Mediation, Idealization & Robustness Analysis Protocol',
    subfield: SF.models,
    purpose:
      'Audit whether a scientific model’s simplifications illuminate genuine causal structure or manufacture fragile mathematical artifacts.',
    steps: [
      {
        phase: '1. Target & Autonomy Mapping',
        operation:
          'Identify what comes from top-level theory, what comes from empirical calibration data, and what extra approximations make the model an autonomous mediator (Morgan & Morrison).',
        edgeCaseFailure:
          'Assuming models are mere deductive translations of fundamental equations or rejecting a useful model simply because it omits micro-details.',
      },
      {
        phase: '2. Idealization Taxonomy Check',
        operation:
          'Classify the model’s deliberate falsehoods under Weisberg’s categories: Galilean (temporary computational tractability), minimalist (isolating core causal drivers), or multiple-models ensembles.',
        edgeCaseFailure:
          'Demanding that a minimalist model like Schelling’s segregation grid include housing mortgage taxes before counting as explanatory.',
      },
      {
        phase: '3. De-Idealization & Sensitivity Probe',
        operation:
          'Relax each idealized assumption step by step (adding friction, finite population size, noise) to see whether the core qualitative theorem survives or collapses.',
        edgeCaseFailure:
          'Treating a knife-edge mathematical instability that vanishes under 1% friction as a robust empirical discovery.',
      },
      {
        phase: '4. Cross-Model Robustness Audit',
        operation:
          'Vary structural equations across multiple rival model architectures (Weisberg’s robustness analysis) to isolate theorems invariant across differing idealizations.',
        edgeCaseFailure:
          'Mistaking ensemble consensus across models that all hard-coded the same shared false assumption for independent empirical proof (Orzack & Sober critique).',
      },
      {
        phase: '5. Calibration & Nomological Shielding Check',
        operation:
          'Inspect whether real-world deployment reproduces the shielded laboratory conditions ("nomological machine" per Cartwright) presupposed by the model.',
        edgeCaseFailure:
          'Extrapolating an idealized vacuum or rational-agent model straight into turbulent unshielded policy markets without boundary correction.',
      },
    ],
    workedCase: {
      scenario:
        'Vito Volterra’s 1926 predator-prey differential equations predicted that non-selective wartime fishing reduction should increase predator shark populations relative to prey fish—relying on absurdly idealized assumptions of infinite identical fish, instant spatial mixing, and linear predation rates.',
      diagnosis:
        'Following Weisberg’s robustness analysis, ecologists rewrote the equations with saturating predation, spatial patchiness, and stochastic variation: across all realistic variations, the core "Volterra Principle" (general biocide disproportionately harms predators) survived! Thus Volterra’s minimalist idealization uncovered a genuine causal pattern, though deployment still requires empirical confirmation against shared modeling assumptions.',
    },
    applyInDebateOrTeaching:
      'Use Volterra’s sharks and Schelling’s checkerboard side-by-side to teach why "all models are wrong, yet some uncover robust causal truths."',
  },
  {
    id: 'pos-proto-causal-intervention',
    title: 'Causal vs. Covering-Law & Spurious-Correlation Diagnostic',
    subfield: SF.laws,
    purpose:
      'Separate genuine causal difference-makers from symmetrical covering-law derivations, irrelevant nomic premises, and confounded correlations.',
    steps: [
      {
        phase: '1. Deduction vs. Asymmetry Screen',
        operation:
          'Test whether reversing the target derivation yields an equally valid D-N argument (flagpole height from shadow length); if yes, Hempel’s conditions fail causal directionality.',
        edgeCaseFailure:
          'Accepting any logically valid deduction from true laws as a genuine scientific explanation.',
      },
      {
        phase: '2. Explanatory Relevance Filter',
        operation:
          'Strip out candidate factors (hexed salt, men taking birth-control pills) and check whether the outcome probability or counterfactual dependence changes at all.',
        edgeCaseFailure:
          'Allowing redundant or screened-off correlates inside the explanans simply because they form true universal conditionals.',
      },
      {
        phase: '3. Ideal Surgical Intervention Test',
        operation:
          'Apply Woodward’s test: imagine an unconfounded surgical intervention changing only $X$; ask if $Y$ systematically shifts under an invariant range of manipulations.',
        edgeCaseFailure:
          'Treating correlated indicators of a common cause (barometer needle dropping before a storm; yellow fingers and lung cancer) as causal levers over each other.',
      },
      {
        phase: '4. Mark Transmission / Omission Check',
        operation:
          'Verify whether energy/momentum flows directly along causal processes (Salmon/Dowe) or whether the case involves causal *absence/omission* (missing insulin) better handled by counterfactual interventions.',
        edgeCaseFailure:
          'Denying that withholding life-saving water kills a plant merely because zero conserved energy transferred from absence.',
      },
      {
        phase: '5. Stability & Scope Calibration',
        operation:
          'Check over what domain of background conditions the causal generalization stays invariant—recognizing special-science laws stay genuinely explanatory without cosmic exceptionlessness.',
        edgeCaseFailure:
          'Dismissing clinical pharmacology or economics as "non-causal" merely because their generalizations hold ceteris paribus rather than universally like conservation of energy.',
      },
    ],
    workedCase: {
      scenario:
        'A hospital predictive dashboard achieves 94% accuracy predicting asthma mortality by noticing that admitted patients who receive nebulized albuterol immediately have higher complication rates, and meanwhile a classic barometer drops reliably before coastal hurricanes.',
      diagnosis:
        'Applying Woodward’s surgical intervention audit instantly exposes both traps: intervening to withhold albuterol increases mortality (confounded by underlying attack severity as common cause), whereas moving a barometer needle manually affects zero storms. Genuine causal explanation tracks only variables whose exogenous manipulation alters downstream outcomes.',
    },
    applyInDebateOrTeaching:
      'Challenge learners to break any AI predictive correlation by asking Woodward’s question: "If I surgically wiggle this feature in the clinic, does the health outcome wiggle?"',
  },
  {
    id: 'pos-proto-values-inductive-risk',
    title: 'Inductive Risk & Direct/Indirect Value Audit for Policy Science',
    subfield: SF.social,
    purpose:
      'Audit whether non-epistemic values in applied research are functioning legitimately as indirect risk-calibrators or illegitimately biasing factual claims.',
    steps: [
      {
        phase: '1. Uncertainty & Error-Asymmetry Mapping',
        operation:
          'Identify empirical uncertainty gaps and quantify the asymmetric harms of Type I false positives (banning a safe drug) vs. Type II false negatives (approving a lethal carcinogen).',
        edgeCaseFailure:
          'Pretending statistical defaults like $p < 0.05$ are morally neutral cosmic constants rather than risk-allocation conventions.',
      },
      {
        phase: '2. Direct vs. Indirect Role Firewall',
        operation:
          'Apply Douglas’s test: check whether ethical/political preferences act *directly* as grounds to accept or reject a claim, or strictly *indirectly* to set required evidential stringency.',
        edgeCaseFailure:
          'Dismissing all value-informed science as corrupt wishful thinking—or conversely letting activist wishes suppress adverse experimental results.',
      },
      {
        phase: '3. Upstream Methodology & Classification Check',
        operation:
          'Audit ambiguity inside sample definitions, borderline pathology scoring, and choice of proxy endpoints where inductive risk enters prior to final statistical calculation.',
        edgeCaseFailure:
          'Assuming values only enter at the final policy press release while leaving lab classification criteria unexamined.',
      },
      {
        phase: '4. Longino Communal Uptake Verification',
        operation:
          'Check Longino’s four social-epistemic benchmarks: open critique venues, documented community uptake, transparent shared standards, and tempered equality of authority across diverse standpoints.',
        edgeCaseFailure:
          'Allowing homogeneous funding cliques or industry gatekeepers to monopolize review and bury dissenting replications.',
      },
      {
        phase: '5. Pluralism & Agenda Transparency',
        operation:
          'Assess under Kitcher’s well-ordered science and Chang’s pluralism whether rival investigative programs remain alive and research priorities reflect transparent public deliberation.',
        edgeCaseFailure:
          'Conflating public democratic funding priorities with letting non-experts vote on empirical truth values.',
      },
    ],
    workedCase: {
      scenario:
        'Toxicologists evaluating trace dioxin exposure in rodents encounter ambiguous borderline liver slides and face a corporate funder urging high statistical burden before classifying slides as neoplastic, while public-health advocates urge cautious classification.',
      diagnosis:
        'Following Douglas (2009), neither side may fabricate slide counts (illicit *direct* role). However, deciding how conservatively to classify ambiguous lesions and whether to prioritize avoiding false negatives in human cancer risk over false positives in industrial regulation is an inescapable *indirect* ethical judgment—one that must be declared transparently and scrutinized under Longino’s diverse peer critique.',
    },
    applyInDebateOrTeaching:
      'Use Douglas’s dioxin slide example whenever someone claims "science deals purely in facts, never values."',
  },
  {
    id: 'pos-proto-special-science',
    title: 'Multi-Level Explanation & Contingency Audit in Physics and Biology',
    subfield: SF.special,
    purpose:
      'Prevent false reductionism and level-confusion when analyzing physical symmetry/nonlocality or biological evolution, species, and selection.',
    steps: [
      {
        phase: '1. Proximate vs. Ultimate Level Separation',
        operation:
          'In biological phenomena, state separately the immediate physiological/developmental mechanism (Mayr’s proximate) and the historical selective ancestry (ultimate) before pitting them as rivals.',
        edgeCaseFailure:
          'Claiming evolutionary selection explains away biochemical hormones or vice versa.',
      },
      {
        phase: '2. Boundary Condition vs. Law Audit (Physics)',
        operation:
          'Check whether an observed temporal or statistical asymmetry stems from dynamical laws themselves or from cosmological boundary conditions like Albert’s low-entropy Past Hypothesis.',
        edgeCaseFailure:
          'Trying to derive the arrow of time from time-symmetric Newtonian or Schrödinger dynamics alone without initial constraints.',
      },
      {
        phase: '3. Locality & Entanglement Separation (Quantum)',
        operation:
          'Separate ontological hidden variables from *local* causal separability (Bell): verify whether apparent paradoxes reflect nonlocality, non-separability, or measurement dependence.',
        edgeCaseFailure:
          'Claiming Bell’s theorem bans all hidden variables (forgetting non-local Bohmian mechanics) or allows faster-than-light telegraphing.',
      },
      {
        phase: '4. Contingency & Lineage Check (Biology)',
        operation:
          'Test whether putative biological generalizations admit evolved exceptions (Beatty’s meiotic drive) and whether taxa track phylogenetic lineages (Hull’s species-individuals) rather than eternal essences.',
        edgeCaseFailure:
          'Expecting species boundaries to behave like atomic numbers ($Z=79$) or dismissing biology for lacking universal exceptionless laws.',
      },
      {
        phase: '5. Multilevel Variance Decomposition',
        operation:
          'Separate within-group from between-group fitness covariances (Price’s equation / Sober & Wilson) to detect Simpson’s-paradox altruism hidden by naive single-level averaging.',
        edgeCaseFailure:
          'Inferring from "selfish individuals beat altruists inside every single group" that altruism can never increase across the global meta-population.',
      },
    ],
    workedCase: {
      scenario:
        'A team studying altruistic alarm-calling birds observes that within every single flock, non-calling selfish birds survive slightly better than callers—and simultaneously wonders why Mendelian inheritance in a separate mouse population deviates 85:15 instead of 50:50.',
      diagnosis:
        'Applying multilevel selection (Sober & Wilson) shows that if flocks containing higher proportions of alarm callers survive predator raids much better than selfish flocks, global caller frequency rises via between-group selection (Simpson’s paradox). Meanwhile, applying Beatty’s Evolutionary Contingency Thesis reveals the 85:15 mouse ratio isn’t a supernatural violation of biological law—it is a contingent meiotic-drive allele ("t-haplotype") overriding an evolved Mendelian rule.',
    },
    applyInDebateOrTeaching:
      'Use Simpson’s paradox across two bird flocks plus t-haplotype mice to shatter naive genic reductionism and naive covering-law biology in one stroke.',
  },
];

export const addedWisdom: string[] = [
  'Popper separated science from pseudoscience via falsifiability without branding metaphysics meaningless, yet Popperian corroboration remains strictly a backward record of survived tests rather than an inductive forecast.',
  'Hempel’s Raven Paradox does not break classical contraposition; Bayesian priors explain why inspecting ravens dwarfs checking white shoes by orders of magnitude.',
  'Goodman’s "grue" does not mean emeralds physically flip color at time t; it exposes how purely syntactic confirmation rules cannot identify natural projectible kinds.',
  'Glymour’s Problem of Old Evidence freezes naive Bayes when P(E)=1, compelling updates on discovering logical entailment (H ⊢ E) or counterfactual priors.',
  'Hitchcock and Sober demystify predictivism via AIC: novel out-of-sample tests guard against overfitting free parameters to random noise.',
  'Theory-ladenness means observation reports carry conceptual background—not that researchers hallucinate or cannot have expectations violently refuted by instruments.',
  'Holistic underdetermination asks which strand inside one theory-and-auxiliary web snapped; contrastive underdetermination asks whether rival total theories yield identical data forever.',
  'Kuhn’s 1977 response rescued paradigm choice from mob psychology by showing shared epistemic values—accuracy, consistency, scope, simplicity, fruitfulness—guide rational yet non-algorithmic judgment.',
  'Feyerabend’s counter-induction wasn’t anti-science vandalism; Galileo had to posit non-standard kinematics to expose hidden assumptions masquerading as bare sense-data.',
  'Putnam’s No-Miracles argument uses IBE to explain scientific success, yet anti-realists immediately counter with van Fraassen’s Bad Lot and Stanford’s Unconceived Alternatives.',
  'Hacking’s entity realism separates trusting electrons sprayed from guns from trusting grand mathematical frameworks—though Chakravartty shows causal manipulation still relies on low-level detection properties.',
  'Psillos’s divide et impera keeps past theories’ working posits while tossing idle ontologies like caloric fluid, yet faces Stanford’s warning against retroactive hindsight.',
  'Newman’s 1928 theorem proved pure set-theoretic structuralism collapses into trivial cardinality claims unless relations are grounded as physical, causal, or modal.',
  'Woodward’s interventionism turns special-science generalizations into genuine causal explanations whenever surgical manipulation yields invariant difference-making.',
  'Lewis’s Best Systems Analysis treats laws as sleek summaries of actual events; Armstrong adds contingent governing ties, and Bird builds laws into dispositional essences.',
  'Morgan and Morrison’s models mediate independently between top-down equations and raw data, while Weisberg’s robustness checks isolate causal truths across distinct idealizations.',
  'Chang’s epistemic iteration proves measurement avoids Cartesian circularity through progressive self-correction, while active pluralism keeps fertile rival frameworks alive.',
  'Douglas’s firewall solves the values-in-science panic: ethical judgment never acts directly as evidence, yet indirectly sets inductive risk thresholds under uncertainty.',
  'Bell proved nature violates local causality (not hidden variables per se), while Albert’s Past Hypothesis shows even physics needs cosmic history alongside symmetric laws.',
  'Mayr’s proximate/ultimate split, Hull’s historical species-individuals, Beatty’s evolutionary contingency, and Sober-Wilson multilevel selection show biology is no mere reduced branch of physics.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'pos-script-demarcation',
    topic: 'Why Falsification Alone Cannot Carry Science (From Popper to Bayes & Overfitting)',
    subfield: SF.demarcation,
    noviceExplanation:
      'People often say "science just proves things false." That gets Karl Popper’s core insight right—no amount of positive examples proves a universal rule forever, whereas one genuine counterexample refutes it. But in real labs, when an experiment fails, you don’t immediately throw away gravity; you first check whether your telescope lens was smudged or an unseen planet tugged the orbit.',
    expertDefense:
      'Popper demarcated science from non-science by methodological resistance to immunizing stratagems rather than claiming sense-data automatically falsify isolated hypotheses; yet because his anti-inductivism leaves corroboration purely backward-looking and struggles with probabilistic testing and Duhem-Quine auxiliaries, modern confirmation theory pairs Bayesian likelihood ratios with Glymour’s local bootstrapping and Hitchcock-Sober’s AIC anti-overfitting account of predictivism.',
    socraticSequence: [
      'If a meteorologist predicts rain whenever pressure drops and it stays sunny, why can’t modus tollens alone tell us whether the barometer broke or atmospheric physics is wrong?',
      'Suppose I draw a 10-parameter squiggle matching every historical stock tick since 1990—did my formula confirm a law of finance, or overfit noise?',
      'Why does predicting an unexpected out-of-sample eclipse give stronger confirmation than adjusting parameters afterward to fit yesterday’s data?',
    ],
    memorableAnalogy:
      'Falsification is an unsparing referee blowing the whistle on a foul, yet Duhem-Quine reminds us you must check whether the player fouled or the instant-replay camera glitched, and AIC predictivism checks whether the playbook was written *before* the game.',
    commonAudienceTrap:
      'Equating Popper with logical positivism (claiming Popper called metaphysics meaningless) or treating Duhem-Quine holism as proof that anything goes and evidence never constrains belief.',
  },
  {
    id: 'pos-script-holism-kuhn',
    topic: 'Paradigms, Incommensurability & Rational Theory Choice Without Algorithms',
    subfield: SF.holism,
    noviceExplanation:
      'Thomas Kuhn noticed scientists don’t spend Monday morning trying to disprove textbooks; they spend years solving tough puzzles inside a shared framework ("normal science"). When stubborn anomalies pile into a crisis, science shifts paradigms—like moving from Ptolemy’s earth-centered orbits to Copernicus and Newton. That shift changes concepts and standards, yet scientists still compare rivals using shared virtues like accuracy, simplicity, and scope.',
    expertDefense:
      'Kuhn’s incommensurability spans taxonomic-semantic shifts ("mass" in Newton vs. Einstein), problem-field standards, and trained perceptual Gestalts, never total incommunicability. In his 1977 essay, Kuhn preempted Lakatos’s "mob psychology" charge by showing epistemic values (accuracy, consistency, scope, simplicity, fruitfulness) operate as non-algorithmic criteria permitting rational divergence in weighting, while Lakatos offered retrospective appraisal via progressive novel-fact predictions.',
    socraticSequence: [
      'If astronomers dropped Newtonian gravity the very first morning Uranus wobbled off track, would anyone ever have discovered Neptune?',
      'When Einstein defines relativistic mass while Newton treats mass as invariant, can a single dictionary translate Newtonian sentences into Einsteinian ones without remainder?',
      'If two art or diving judges share the exact same five evaluation criteria yet weight difficulty slightly differently from precision, are their judgments irrational?',
    ],
    memorableAnalogy:
      'Two experienced doctors using shared diagnostic values—diagnostic accuracy, side-effect simplicity, treatment scope—can rationally disagree early in an outbreak before clinical trials accumulate, without abandoning objectivity.',
    commonAudienceTrap:
      'Assuming "incommensurable" means "totally incomparable or untranslatable" and concluding Kuhn thought scientific revolutions are determined purely by politics or crowd hysteria.',
  },
  {
    id: 'pos-script-realism-structuralism',
    topic: 'Between Cosmic Miracles and Discarded Posits: Selective, Entity & Structural Realism',
    subfield: SF.realism,
    noviceExplanation:
      'Can we trust that electrons and quarks really exist? Realists say yes—otherwise modern lasers and microchips working down to ten decimal places would be a sheer miracle. Anti-realists point out past scientists felt equally confident about "caloric heat fluid" and "luminiferous ether" before both vanished. Structural and semirealists thread the needle: old physical stories die, yet the surviving math and causal knobs we manipulate carry real truth.',
    expertDefense:
      'Against Putnam’s No-Miracles IBE, van Fraassen’s Constructive Empiricism limits belief to observable empirical adequacy (plus the Bad Lot charge), while Laudan’s Pessimistic Meta-Induction and Stanford’s Unconceived Alternatives weaponize historical turnover. Sophisticated realism answers via Hacking’s experimental manipulation, Psillos’s *divide et impera* isolation of working posits, Worrall’s ESR (Fresnel-to-Maxwell structural continuity), and Chakravartty’s Semirealism—which defeats Newman’s 1928 cardinality objection by grounding structure in causally detected properties.',
    socraticSequence: [
      'Why does van Fraassen insist statements about quarks have literal truth values even while refusing to believe quarks exist?',
      'Fresnel derived stunning optical predictions using mechanical ether waves—when Maxwell eliminated the ether, what survived unchanged inside Maxwell’s theory?',
      'If set theory trivially guarantees *some* abstract graph structure exists for any collection of 100 objects (Newman’s theorem), what extra constraint must a structural realist add?',
    ],
    memorableAnalogy:
      'Old theories are like Victorian maps showing sea monsters alongside exact coastline coordinates: discard the monsters (idle posits like ether), keep the calibrated shoreline bearings and compass forces (working structure and causal detection properties).',
    commonAudienceTrap:
      'Conflating Constructive Empiricism with semantic instrumentalism ("electron talk is meaningless") or confusing Worrall’s modest Epistemic Structural Realism with Ladyman’s radical Ontic Structural Realism.',
  },
  {
    id: 'pos-script-laws-causation',
    topic: 'Why Logic Never Explains a Flagpole Shadow: Causation, Interventions & Laws',
    subfield: SF.laws,
    noviceExplanation:
      'If you know the sun’s angle and a flagpole’s height, trigonometry derives the shadow’s length. Weirdly, the exact same math lets you derive the flagpole’s height from the shadow! That proves scientific explanation isn’t just valid mathematical deduction—it has to follow causal direction. Today, philosophers test causation by asking what changes when you actually intervene on a lever.',
    expertDefense:
      'Hempel’s D-N model fails both asymmetry (Bromberger’s flagpole) and relevance (Salmon’s hexed salt), prompting Salmon’s ontic mark-transmission/conserved-quantity processes, Kitcher’s global unification schemas, and Woodward’s counterfactual interventionism—where invariant difference-making under ideal surgical interventions unlocks causal explanation across special sciences lacking exceptionless laws. Meanwhile, Lewis’s Humean Best Systems competes against Armstrong’s contingent universals and Bird’s dispositional essentialism over the metaphysics of lawhood itself.',
    socraticSequence: [
      'Why does sawing the flagpole in half shorten the shadow, whereas painting over the shadow leaves the flagpole untouched—even though trigonometry derives both ways equally?',
      'If you see a barometer needle drop before every storm, why doesn’t gluing the needle upright prevent the hurricane?',
      'Under David Lewis’s Best Systems view, do laws *force* particles to move, or do particle trajectories across cosmic history earn the title of "laws" retrospectively?',
    ],
    memorableAnalogy:
      'Covering-law deduction is like reading a recipe backward from baked cake to flour weight; causal interventionism finds the oven dial you can actually turn to change the cake.',
    commonAudienceTrap:
      'Thinking special sciences lack genuine causal explanations unless they possess universal exceptionless laws like general relativity, or thinking Salmon’s conserved-quantity theory handles causal omissions easily.',
  },
  {
    id: 'pos-script-models-measurement',
    topic: 'How Deliberately False Models and Circular Thermometers Reveal Real Truth',
    subfield: SF.models,
    noviceExplanation:
      'Scientists constantly pretend planets are point masses, gases have zero volume, and predators hunt in infinite uniform oceans. Are they being sloppy? No! Stripping away clutter lets minimalist models isolate key causal drivers, and checking whether the same result appears across multiple differently distorted models proves it isn’t a math fluke. Even measuring temperature started from imperfect guesses that progressively corrected themselves.',
    expertDefense:
      'Replacing the syntactic received view, semantic model theorists and Morgan & Morrison’s "Models as Mediators" highlight models’ partial autonomy from both grand theory and raw data. Cartwright locates clean regularities inside shielded nomological machines; Weisberg formalizes Galilean, minimalist, and multiple-models idealization paired with robustness analysis; and Chang’s epistemic iteration resolves measurement foundationalism by tracing how provisional standards (e.g., Regnault’s thermometry) bootstrap self-correcting coherence.',
    socraticSequence: [
      'To test a new thermometer accurately before knowing the true physical scale of temperature, how can experimentalists avoid circularity without assuming infallible axioms?',
      'Why would climate scientists intentionally run twenty *incompatible* climate models rather than trusting one maximally complex simulation?',
      'When a mathematical result persists across three differently idealized predator-prey models, what further test must still guard against shared hidden assumptions?',
    ],
    memorableAnalogy:
      'You don’t inspect a city’s subway routes using a 1:1 literal satellite photo showing every parked bicycle—you distort geography deliberately on a transit diagram so the genuine structural connections pop out clearly.',
    commonAudienceTrap:
      'Assuming Nancy Cartwright calls physicists liars or believing idealizations weaken science instead of recognizing them as deliberate abstraction tools checked via robustness.',
  },
  {
    id: 'pos-script-values-social',
    topic: 'Values Without Wishful Thinking: Objectivity as Social Critique & Risk Calibration',
    subfield: SF.social,
    noviceExplanation:
      'Hearing that "science involves values" makes many people panic that politics dictates truth. Actually, values never make a false lab result true—that’s fraud! Instead, whenever data still carry uncertainty—like deciding whether trace chemicals cause rare cancers—scientists must decide how cautious an error threshold to pick. Plus, opening labs to critics from diverse backgrounds exposes blind spots one uniform group never notices.',
    expertDefense:
      'Against the Value-Free Ideal, Rudner and Douglas prove inductive risk forces ethical weightings between false positives and false negatives in methodology, classification, and sufficiency—strictly enforcing an *indirect* role firewall prohibiting values from directly overriding empirical evidence. Longino grounds objectivity socially in four institutional criteria for transformative criticism, Harding’s strong objectivity recruits marginalized standpoints to interrogate discovery framing, Kitcher democratizes significance agendas, and Chang champions active normative pluralism.',
    socraticSequence: [
      'Does choosing a strict 99% vs. looser 90% confidence threshold before flagging a pediatric drug’s side effect alter the chemical biology, or weigh human risk?',
      'If every reviewer at a prestigious journal shares the exact same blind cultural assumption about primates or heart disease symptoms, why does peer review alone fail to catch it?',
      'What exact line separates Heather Douglas’s legitimate *indirect* value role from corrupt wishful thinking?',
    ],
    memorableAnalogy:
      'An umpire’s strike zone requires clear empirical sight of the ball (no cheating for your favorite team), yet society decides beforehand whether close ties go to the batter or pitcher depending on what kind of game error hurts most.',
    commonAudienceTrap:
      'Conflating Sandra Harding’s "strong objectivity" or Helen Longino’s contextual empiricism with postmodern relativism claiming all beliefs are equally factual.',
  },
  {
    id: 'pos-script-special-sciences',
    topic: 'Why Quantum Entanglement & Evolutionary Biology Break Classical Physics Dogmas',
    subfield: SF.special,
    noviceExplanation:
      'We often picture the universe as tiny separate billiard balls pushed by timeless universal laws—and expect biology to boil down to those same simple laws. Modern physics and biology both smash that picture: entangled quantum particles violate classical locality (Bell’s theorem), time’s arrow needs a low-entropy cosmic Big Bang boundary (Past Hypothesis), species act like sprawling family trees rather than chemical elements, and group selection can boost altruism even when selfishness wins inside every pack.',
    expertDefense:
      'Bell’s 1964 inequality rules out *local* hidden-variable completions obeying measurement independence, while Albert’s Past Hypothesis solves Loschmidt’s reversibility paradox for time-symmetric microdynamics. In philosophy of biology, Mayr separates proximate physiological causes from ultimate selective histories; Hull and Ghiselin reconceptualize species as spatiotemporally bounded historical individuals; Beatty shows biological generalizations (even Mendel’s ratios under meiotic drive) are evolutionarily contingent; and Sober & Wilson reconcile altruism via Price’s multilevel covariance equation.',
    socraticSequence: [
      'Why didn’t John Bell disprove Bohmian hidden-variable mechanics—what crucial adjective distinguishes the hidden-variable theories Bell *did* rule out?',
      'If you apply Boltzmann statistical probabilities around today’s lukewarm tea without assuming an ultra-low-entropy Big Bang, what absurd prediction follows about five minutes ago?',
      'How can the total fraction of altruistic birds in a meta-population go *up* even when selfish birds out-reproduce altruists inside *every single flock*?',
    ],
    memorableAnalogy:
      'Multilevel selection works like varsity sports conferences: ball-hogs might score more individual points inside every single mediocre team, yet unselfish passing teams dominate the championship standings and fill the league.',
    commonAudienceTrap:
      'Claiming Bell proved faster-than-light communication or no hidden variables exist, treating biological species like periodic-table elements, or conflating Mayr’s proximate and ultimate causes as competing answers.',
  },
];
