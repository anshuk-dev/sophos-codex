import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy';
import { SF } from './concepts.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Syntactic Form vs. Substantive Background',
    subfield: SF.demarcation,
    mechanics:
      'Formal syntactic rules (Nicod’s criterion, syntactic H-D, pre-grue rules) repeatedly collapse unless supplemented by substantive causal natural kinds, predicate entrenchment, or probabilistic priors.',
    canonicalExamples: [
      'Hempel’s Raven Paradox requiring Bayesian base rates',
      'Goodman’s "grue" defeating syntactic induction rules',
    ],
    recognitionCue:
      'Whenever an ostensibly purely formal logical test produces paradoxical ornithology or gerrymandered time-indexed colors.',
    teachingHook:
      'Ask: "Can pure symbol manipulation distinguish natural emeralds from artificial grue without knowing anything about the world?"',
    linkedConceptIds: [
      'pos-hempel-raven-nicod',
      'pos-goodman-grue-entrenchment',
      'pos-bayesian-confirmation',
    ],
  },
  {
    name: 'Post-Hoc Accommodation vs. Out-of-Sample Use-Novelty',
    subfield: SF.demarcation,
    mechanics:
      'Tuning free parameters or inventing protective excuses after observing anomalies mimics high empirical fit while actually risking overfitting noise; genuine predictive power arises when independent novel constraints lock predictions beforehand.',
    canonicalExamples: [
      'Einstein deriving Mercury’s perihelion without parameter fitting vs. Le Verrier’s unobserved Vulcan',
      'Hitchcock & Sober’s AIC critique of overfitting vs. use-novelty',
    ],
    recognitionCue:
      'Look for whether data $E$ was already baked into constructing the hypothesis or served as an independent test.',
    teachingHook:
      'Compare fitting a 12-parameter curve to 12 points vs. predicting the 13th point blind.',
    linkedConceptIds: [
      'pos-lakatos',
      'pos-predictivism-overfitting',
      'pos-bayesian-confirmation',
    ],
  },
  {
    name: 'Auxiliary Escape vs. Core Revision',
    subfield: SF.holism,
    mechanics:
      'Because tests hit conjunctions ($H \\land A_1 \\land \\dots \\land A_n$), anomalies never dictate whether to sacrifice the core theory or replace an instrument/boundary auxiliary—turning falsification into strategic problemshift appraisal.',
    canonicalExamples: [
      'Uranus wobble discovering Neptune (auxiliary success) vs. Mercury wobble refuting Newtonian spacetime (core replacement)',
      'Galileo’s counter-inductive defense of telescopic optics against Aristotelian objections',
    ],
    recognitionCue:
      'Whenever a protagonist saves a cherished equation by invoking unseen perturbing planets, calibration flaws, or dark sectors.',
    teachingHook:
      'Pair Uranus (Neptune win!) with Mercury (Vulcan failure!) side-by-side so learners never treat auxiliary rescue as automatically good or automatically bad.',
    linkedConceptIds: [
      'pos-duhem-quine',
      'pos-lakatos',
      'pos-glymour-bootstrapping',
    ],
  },
  {
    name: 'Rules vs. Flexibly Weighted Values',
    subfield: SF.holism,
    mechanics:
      'When deterministic mechanical algorithms fail to resolve scientific disputes in real time (e.g., early Copernican vs. Ptolemaic astronomy), rational inquiry shifts to shared yet differently weighted epistemic values or social norms.',
    canonicalExamples: [
      'Kuhn’s 1977 five epistemic values (accuracy, consistency, scope, simplicity, fruitfulness)',
      'Douglas’s indirect ethical thresholds under inductive risk',
    ],
    recognitionCue:
      'Two competent experts agree on every available data point and criterion yet reach opposite theory rankings.',
    teachingHook:
      'Show why non-algorithmic disagreement distributes risk across competing labs productively.',
    linkedConceptIds: [
      'pos-kuhn-epistemic-values',
      'pos-normal-science-crisis',
      'pos-douglas-inductive-risk',
    ],
  },
  {
    name: 'Local Bootstrapping Inside Global Holism',
    subfield: SF.holism,
    mechanics:
      'Even when total theories face experience holistically, scientists insulate localized sub-hypotheses by routing observations through independently anchored auxiliary subsets.',
    canonicalExamples: [
      'Glymour’s bootstrap testing in planetary astronomy and thermodynamics',
      'Chang’s Regnault comparability checks across mercury and gas thermometers',
    ],
    recognitionCue:
      'Using one part of a framework to calculate hidden quantities and check another equation inside the same framework.',
    teachingHook:
      'Ask: "If holism meant every piece is equally to blame, how did chemists isolate the exact flawed gas coefficient?"',
    linkedConceptIds: [
      'pos-glymour-bootstrapping',
      'pos-duhem-quine',
      'pos-chang-epistemic-iteration',
    ],
  },
  {
    name: 'Retreat to the Survivor: Selective & Structural Realism',
    subfield: SF.realism,
    mechanics:
      'Under pressure from historical turnover (Laudan’s PMI), realists step back from full literalism over whole theories, insulating only the surviving sub-elements—manipulated entities, working posits, or differential equations.',
    canonicalExamples: [
      'Worrall keeping Fresnel’s equations while discarding mechanical ether',
      'Psillos keeping caloric energy ratios while discarding caloric fluid substance',
    ],
    recognitionCue:
      'Realists splitting past theories into an expendable metaphysical husk and a preserved predictive/causal kernel.',
    teachingHook:
      'Challenge students with Stanford’s hindsight counter-question: "Can you identify the working kernel *before* the next revolution arrives?"',
    linkedConceptIds: [
      'pos-pessimistic-meta-induction',
      'pos-selective-realism-psillos',
      'pos-structural-realism',
    ],
  },
  {
    name: 'Shortcut-Pool Vulnerability (Bad Lot & Unconceived Rivals)',
    subfield: SF.realism,
    mechanics:
      'Comparative abductive inference (IBE) only crowns the champion of currently imagined hypotheses; historical blind spots repeatedly show better unimagined rivals lurked outside the shortlist.',
    canonicalExamples: [
      'Van Fraassen’s Bad Lot critique of IBE',
      'Stanford’s analysis of Darwin’s pangenesis and 19th-century inheritance theories',
    ],
    recognitionCue:
      'Inferences leaping from "best explanation we have invented" to "literally true."',
    teachingHook:
      'Ask: "How confident should a 19th-century biologist be that gemmules are literally real just because no alternative looked better in 1868?"',
    linkedConceptIds: [
      'pos-no-miracles-ibe',
      'pos-stanford-unconceived',
      'pos-constructive-emp',
    ],
  },
  {
    name: 'Pure Structure Collapsing Into Triviality',
    subfield: SF.realism,
    mechanics:
      'Stripping away physical, causal, or modal constraints to leave pure mathematical graph structure makes realism trivially satisfied by any universe of matching set cardinality.',
    canonicalExamples: [
      'Newman’s 1928 objection against Russell’s Analysis of Matter',
      'Chakravartty adding causal detection properties; Ladyman adding primitive physical modality',
    ],
    recognitionCue:
      'Ramsey-sentence formulations replacing all theoretical predicates with unconstrained existential quantifiers.',
    teachingHook:
      'Remind learners: abstract math isomorphism is cheap; physical causality and modality are what buy realism.',
    linkedConceptIds: [
      'pos-structural-realism',
      'pos-semirealism-newman',
      'pos-entity-realism-hacking',
    ],
  },
  {
    name: 'Manipulation Over Detached Representation',
    subfield: SF.realism,
    mechanics:
      'Epistemic warrant strengthens dramatically when an unobservable entity shifts from passive explanatory postulate to an active reliable laboratory tool manipulating downstream targets.',
    canonicalExamples: [
      'Hacking’s PEGGY II electron gun spraying polarized electrons onto niobium spheres',
      'Woodward’s surgical interventions testing causal stability',
    ],
    recognitionCue:
      'Arguments contrasting passive astronomical viewing or equation-fitting against active experimental tampering.',
    teachingHook:
      'Echo Hacking’s transition from *representing* the world in notebooks to *intervening* in it with beamlines.',
    linkedConceptIds: [
      'pos-entity-realism-hacking',
      'pos-woodward-interventionism',
      'pos-cartwright-dappled-laws',
    ],
  },
  {
    name: 'Symmetry Blindness of Pure Deduction',
    subfield: SF.laws,
    mechanics:
      'Logical and statistical relations run symmetrically between covariates (height ↔ shadow; barometer ↔ storm), whereas genuine causal explanation tracks strictly asymmetric difference-making.',
    canonicalExamples: [
      'Bromberger’s flagpole shadow counterexample to Hempel’s D-N model',
      'Salmon’s hexed table salt and screened-off barometer readings',
    ],
    recognitionCue:
      'Whenever an equation accurately predicts cause from effect, yet reversing the explanation sounds absurd.',
    teachingHook:
      'Have students invert any textbook law derivation and ask whether the reversed deduction still answers "why?"',
    linkedConceptIds: [
      'pos-hempel-dn',
      'pos-dn-asymmetry-relevance',
      'pos-woodward-interventionism',
    ],
  },
  {
    name: 'Humean Reduction vs. Modal Governing',
    subfield: SF.laws,
    mechanics:
      'Metaphysics of science endlessly toggles between deflationary Humean mosaics (laws merely summarize actual events tidily) and inflationary modal realism (universals or dispositional powers govern or necessitate events).',
    canonicalExamples: [
      'Lewis’s Mill-Ramsey-Lewis Best Systems Analysis vs. Armstrong’s N(F,G) and Bird’s Dispositional Essentialism',
      'Regularity theories of causation vs. Salmon’s physical mark transmission',
    ],
    recognitionCue:
      'Ask whether laws *produce* regularities or *supervene passively* upon the completed mosaic of local matters of fact.',
    teachingHook:
      'Contrast "traffic cop" laws (governing) against "sports stats book" laws (Best Systems summary).',
    linkedConceptIds: [
      'pos-humean-best-systems',
      'pos-armstrong-bird-laws',
      'pos-salmon-causal-mechanical',
    ],
  },
  {
    name: 'Causal Process vs. Pseudo-Process Screening',
    subfield: SF.laws,
    mechanics:
      'Spurious spatiotemporal patterns (shadows, laser sweeps faster than light, screened-off correlations) trace geometric continuity without transmitting conserved physical quantities or marks.',
    canonicalExamples: [
      'Salmon’s baseball chalk mark vs. rotating beacon spot sweeping a distant wall',
      'Reichenbach’s common-cause screening-off (barometer vs. low-pressure front)',
    ],
    recognitionCue:
      'Testing whether tagging an entity mid-trajectory carries the modification downstream without ongoing external interference.',
    teachingHook:
      'Ask why a spotlight sweep can race across the Moon faster than light without breaking Einstein—because it transmits no physical mark.',
    linkedConceptIds: [
      'pos-salmon-causal-mechanical',
      'pos-dn-asymmetry-relevance',
      'pos-bell-nonlocality',
    ],
  },
  {
    name: 'Productive Falsehood: Idealization & Robustness',
    subfield: SF.models,
    mechanics:
      'Deliberate false simplifications (infinite populations, frictionless planes, zero-radius molecules) strip away confounding noise so underlying causal patterns emerge—validated when convergent theorems survive across distinct idealizations.',
    canonicalExamples: [
      'Volterra’s predation principle surviving diverse ecological equations (Weisberg)',
      'Schelling’s checkerboard segregation model isolating threshold dynamics',
    ],
    recognitionCue:
      'Models containing obvious physical impossibilities that nonetheless generate reliable qualitative or robust structural insights.',
    teachingHook:
      'Explain Levins’s three-way tradeoff: no model maximizes generality, realism, and precision simultaneously.',
    linkedConceptIds: [
      'pos-weisberg-idealization',
      'pos-models-as-mediators',
      'pos-syntactic-vs-semantic',
    ],
  },
  {
    name: 'Self-Correcting Coherentism Without Infallible Foundations',
    subfield: SF.models,
    mechanics:
      'Provisional imperfect rules generate material anomalies that iteratively sharpen both measuring instruments and conceptual categories (Neurath’s boat in experimental practice).',
    canonicalExamples: [
      'Chang’s thermometry history from fixed points and Regnault’s comparability to Kelvin’s absolute scale',
      'Quine’s naturalized epistemology revising logic and calibration from inside ongoing science',
    ],
    recognitionCue:
      'Using an uncalibrated rule to build better gauges, then using those gauges to correct the original rule.',
    teachingHook:
      'Contrast *vicious* circularity (going in circles unchanged) with *iterative* spiraling upward in precision.',
    linkedConceptIds: [
      'pos-chang-epistemic-iteration',
      'pos-glymour-bootstrapping',
      'pos-cartwright-dappled-laws',
    ],
  },
  {
    name: 'Shielded Machine vs. Messy Open World',
    subfield: SF.models,
    mechanics:
      'Clean mathematical regularities hold strictly inside engineered or naturally isolated boundary configurations ("nomological machines"), while unshielded reality demands patchy, multi-model synthesis.',
    canonicalExamples: [
      'Cartwright’s shielded planetary orbit vs. falling banknote in St. Stephen’s Square',
      'Laboratory laser cavity stability vs. open atmospheric turbulence',
    ],
    recognitionCue:
      'Checking what explicit or hidden *ceteris paribus* shields make a clean textbook equation work.',
    teachingHook:
      'Ask: "Where outside a shielded laboratory or vacuum track do textbook equations work unadorned?"',
    linkedConceptIds: [
      'pos-cartwright-dappled-laws',
      'pos-models-as-mediators',
      'pos-entity-realism-hacking',
    ],
  },
  {
    name: 'Socializing Objectivity Without Relativism',
    subfield: SF.social,
    mechanics:
      'Instead of purging social location and values from solitary minds, objectivity strengthens when institutional norms expose hidden assumptions via critical diversity and transparent indirect risk calibration.',
    canonicalExamples: [
      'Longino’s four norms of transformative criticism',
      'Harding’s strong objectivity uncovering male-centered bias in primatology and cardiology; Douglas’s indirect inductive risk',
    ],
    recognitionCue:
      'Critiques of individual neutrality that end by *tightening* empirical standards via broader community scrutiny.',
    teachingHook:
      'Distinguish "every opinion is equally true" (relativism) from "diverse critics catch shared blind spots" (contextual empiricism).',
    linkedConceptIds: [
      'pos-longino-contextual-emp',
      'pos-harding-strong-objectivity',
      'pos-douglas-inductive-risk',
    ],
  },
  {
    name: 'Active Pluralism Over Premature Monism',
    subfield: SF.social,
    mechanics:
      'Keeping multiple coherent systems of practice alive hedges against theoretical blind spots, preserves lost explanatory questions, and generates cross-paradigm synthesis.',
    canonicalExamples: [
      'Chang’s rehabilitation of phlogiston-era electrochemical insights alongside oxygen chemistry',
      'Multiple-models idealization ensembles in climate and ecological forecasting',
    ],
    recognitionCue:
      'Arguments showing a defeated historical framework asked real questions the victorious monopoly temporarily forgot.',
    teachingHook:
      'Compare epistemic pluralism to agricultural biodiversity—monocultures yield nicely until an unexpected blight hits.',
    linkedConceptIds: [
      'pos-chang-scientific-pluralism',
      'pos-feyerabend-counterinduction',
      'pos-weisberg-idealization',
    ],
  },
  {
    name: 'Time-Symmetric Dynamics Needing Asymmetric Boundary Conditions',
    subfield: SF.special,
    mechanics:
      'Fundamental equations alone rarely explain temporal or macroscopic asymmetries; they require explicit contingent initial/boundary conditions (such as cosmic low entropy) to prevent symmetric backwards retrodictions.',
    canonicalExamples: [
      'Albert’s Past Hypothesis rescuing the Second Law from Loschmidt’s reversibility paradox',
      'Biology’s contingent evolutionary initial traits feeding general mathematical fitness equations',
    ],
    recognitionCue:
      'When time-reversed solutions of fundamental laws generate absurd backwards thermodynamic predictions.',
    teachingHook:
      'Point out that Schrödinger and Newton run backwards effortlessly—history has to supply the asymmetric starting push.',
    linkedConceptIds: [
      'pos-albert-past-hypothesis',
      'pos-beatty-contingency-biology',
      'pos-humean-best-systems',
    ],
  },
  {
    name: 'Cross-Level Decomposition & Simpson’s Reversals',
    subfield: SF.special,
    mechanics:
      'Aggregating or restricting analysis to one biological scale hides causal dynamics operating simultaneously across proximate/ultimate timescales or within-group/between-group selection levels.',
    canonicalExamples: [
      'Sober & Wilson’s Price-equation decomposition of group vs. individual selection',
      'Mayr’s proximate neuro-hormonal mechanisms vs. ultimate Darwinian adaptive history',
    ],
    recognitionCue:
      'Apparent paradoxes where every subgroup favors trait X while the global meta-population shifts toward trait Y, or "how" fights "why."',
    teachingHook:
      'Show the two-group Simpson’s paradox arithmetic explicitly—nothing breaks intuition faster in evolutionary biology.',
    linkedConceptIds: [
      'pos-sober-wilson-selection',
      'pos-mayr-proximate-ultimate',
      'pos-hull-species-individuals',
    ],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'metaphysics',
    targetSuiteTitle: 'Metaphysics',
    bridgeConcept: 'Laws of Nature, Natural Kinds & Ontic Structural Realism',
    structuralParallel:
      'Lewis’s Best Systems Humeanism, Armstrong’s governing universals, Bird’s dispositional essentialism, and Ladyman & Ross’s OSR sit directly astride philosophy of physics and analytic metaphysics.',
    keyContrast:
      'Metaphysics often debates modality via armchair conceivability, whereas philosophy of science tests metaphysical categories (objects, laws, species) directly against quantum entanglement and evolutionary taxonomy.',
    teachingBridge:
      'Ask students whether quantum permutation invariance refutes classical haecceitism or whether Hull’s species-individuals force metaphysics beyond eternal Aristotelian natural kinds.',
  },
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Modus Tollens, Ramsey Sentences, Probability Axioms & Vyapti',
    structuralParallel:
      'Popper’s deductive asymmetry, Hempel’s contraposition paradox, Newman’s set-theoretic objection to Ramsey sentences, and Nyāya’s vyāpti (invariable concomitance) vs. inductive skepticism share deep logical architecture.',
    keyContrast:
      'Formal deductive logic preserves truth monotonically, whereas inductive confirmation, Bayesian updating, and Popperian corroboration navigate non-monotonic empirical risk.',
    teachingBridge:
      'Compare Hempel’s Raven Paradox over contraposition ($\\forall x(Rx \\to Bx)$) with Nyāya’s negative-instance verification (*vyatireka*) in *Hetuvidyā*.',
  },
  {
    targetSuiteId: 'cognitive-science',
    targetSuiteTitle: 'Cognitive Science',
    bridgeConcept: 'Theory-Laden Perception, Model-Based Reasoning & Bayesian Rationality',
    structuralParallel:
      'Hanson’s and Kuhn’s theory-laden observation directly engages Fodor’s perceptual modularity/penetrability debates, while Bayesian confirmation parallels predictive processing and computational mental models.',
    keyContrast:
      'Cognitive science investigates empirical subpersonal architectures of human minds, whereas philosophy of science evaluates normative justification and communal objectivity.',
    teachingBridge:
      'Test Hanson’s Tycho/Kepler example against Firestone & Scholl’s cognitive penetrability critique: where does encapsulated low-level vision stop and conceptual judgment begin?',
  },
  {
    targetSuiteId: 'philosophy-of-ai',
    targetSuiteTitle: 'Philosophy of AI',
    bridgeConcept: 'Overfitting vs. Predictivism & Black-Box Prediction vs. Causal Explanation',
    structuralParallel:
      'Hitchcock & Sober’s AIC account of predictivism explains machine learning generalization gaps, while Hempel/Woodward debates illuminate why accurate deep neural predictors still fail causal intervention tests.',
    keyContrast:
      'Deep learning optimizes out-of-sample predictive loss over vast correlations, whereas scientific explanation requires invariant intervention handles and mechanistic transparency.',
    teachingBridge:
      'Ask why an AI that accurately predicts pneumonia risk from hospital room codes fails Woodward’s surgical intervention audit just like a barometer predicting a storm.',
  },
  {
    targetSuiteId: 'ai-ethics',
    targetSuiteTitle: 'AI Ethics & Alignment',
    bridgeConcept: 'Inductive Risk & Asymmetric Error Thresholds in High-Stakes Classifiers',
    structuralParallel:
      'Heather Douglas’s analysis of false-positive vs. false-negative tradeoffs in toxicology directly underpins algorithmic fairness tradeoffs (medical triage, recidivism scoring, autonomous braking).',
    keyContrast:
      'Classic philosophy of science focused on scientist-policymaker thresholds; AI ethics embeds those inductive-risk thresholds inside automated decision architectures at scale.',
    teachingBridge:
      'Map Douglas’s *direct vs. indirect value role* directly onto setting classifier decision thresholds in medical screening AI.',
  },
  {
    targetSuiteId: 'social-philosophy',
    targetSuiteTitle: 'Social Philosophy',
    bridgeConcept: 'Longino’s Transformative Criticism & Harding’s Standpoint Epistemology',
    structuralParallel:
      'Longino’s four communal norms (venues, uptake, shared standards, tempered equality) and Harding’s strong objectivity link scientific knowledge directly to social institutions and epistemic injustice.',
    keyContrast:
      'Social ontology explores institutional kinds generally, whereas social epistemology of science tracks how institutional critique converts situated bias into empirical reliability.',
    teachingBridge:
      'Show how testimonial and hermeneutical injustice directly break Longino’s second (uptake) and fourth (tempered equality) conditions for scientific objectivity.',
  },
  {
    targetSuiteId: 'political-philosophy',
    targetSuiteTitle: 'Political Philosophy',
    bridgeConcept: 'Kitcher’s Well-Ordered Science & Democratic Authority Over Expertise',
    structuralParallel:
      'Kitcher’s ideal deliberative framing of scientific significance and Feyerabend’s critique of unaccountable technocracy mirror political philosophy’s tensions between epistemic expertise and democratic legitimacy.',
    keyContrast:
      'Political philosophy debates state legitimacy and justice broadly, while philosophy of science delineates the precise division of labor between democratic agenda-setting and specialist evidential testing.',
    teachingBridge:
      'Debate where citizens have rightful authority (funding allocation, risk tolerance) versus where empirical evidence constrains outcomes (climate physics, vaccine safety).',
  },
  {
    targetSuiteId: 'applied-philosophy',
    targetSuiteTitle: 'Applied Philosophy',
    bridgeConcept: 'Precautionary Risk, Climate Ensembles & Regulatory Toxicology',
    structuralParallel:
      'Weisberg’s multiple-models climate ensembles, Douglas’s dioxin inductive risk, and Cartwright’s dappled policy worlds translate abstract methodology directly into environmental ethics and bioethics.',
    keyContrast:
      'Applied ethics weighs moral obligations directly, while philosophy of science exposes hidden model assumptions, idealization limits, and uncertain error tradeoffs inside the empirical evidence base.',
    teachingBridge:
      'Examine how climate policy relies on Weisberg’s robustness across competing ocean-atmosphere models alongside Douglas’s inductive-risk management.',
  },
  {
    targetSuiteId: 'emerging-philosophy',
    targetSuiteTitle: 'Emerging Fields',
    bridgeConcept: 'Simulation Epistemology, X-Phi of Causation & Quantum Foundations',
    structuralParallel:
      'Agent-based simulations, Weisberg’s computational robustness, Bell’s theorem in quantum information, and experimental-philosophy studies of folk causal intuitions extend classic philosophy of science into computational and quantum frontiers.',
    keyContrast:
      'Traditional philosophy of science privileged analytical closed-form laws, whereas emerging fields tackle opaque computer simulations and non-classical quantum information structures.',
    teachingBridge:
      'Ask whether an agent-based computer simulation counts as an empirical experiment or a numerical Morgan-Morrison mediating model.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'pos-dist-corroboration-confirmation',
    trapName: 'Corroboration = High Inductive Probability',
    subfield: SF.demarcation,
    severity: 'Lethal',
    confusedPair: 'Popperian Corroboration vs. Bayesian Inductive Confirmation',
    whySmartLearnersFallForIt:
      'Both reward theories that survive tough experimental tests, making "well-corroborated" sound synonymous with "highly probable."',
    exactDistinction:
      'Bayesian confirmation raises posterior probability $P(H|E)$ for future predictions; Popper rejected all inductive probability and defined corroboration strictly as a past historical report of survived severity tests, giving zero probabilistic guarantee for tomorrow.',
    primarySourceDisproof:
      'Karl Popper, The Logic of Scientific Discovery (1934/1959), Ch. 10 ("Corroboration, or How a Theory Stands Up to Tests").',
    quickDiagnosticTest:
      'Ask: "Does Popper say a well-corroborated theory is probably true next Tuesday?" If the answer is yes, the trap sprung.',
    argueToExposeIt:
      'Point out that Popper famously assigned every universal empirical law prior and posterior probability zero in an infinite domain—so corroboration cannot be probability.',
  },
  {
    id: 'pos-dist-grue-color-flip',
    trapName: 'Grue Emeralds Physically Change Color at Midnight',
    subfield: SF.demarcation,
    severity: 'Classic',
    confusedPair: 'Goodman’s Static Time-Indexed Predicate "Grue" vs. Physical Color Mutation',
    whySmartLearnersFallForIt:
      'Thinking of an emerald before $t$ as green and after $t$ as blue naturally evokes a gem physically morphing color at time $t$.',
    exactDistinction:
      'In Goodman’s definition, NO emerald ever changes color! "Grue" applies to objects examined before $t$ that are green, or *not* examined before $t$ that are blue—meaning an emerald first dug up after $t$ was simply blue all along.',
    primarySourceDisproof:
      'Nelson Goodman, Fact, Fiction, and Forecast (1955), Ch. 3, §4 ("The New Riddle of Induction").',
    quickDiagnosticTest:
      'Check whether an emerald examined *both* before and after $t$ turns blue under "all emeralds are grue" (false—if examined before $t$ and green, it stays green forever while remaining grue).',
    argueToExposeIt:
      'Clarify: "Grue is a *classification boundary* splitting observed-by-t vs. unobserved-by-t objects, not a chameleon gemstone changing physics."',
  },
  {
    id: 'pos-dist-raven-contraposition-denial',
    trapName: 'Solving the Raven Paradox by Denying Contraposition',
    subfield: SF.demarcation,
    severity: 'Subtle',
    confusedPair: 'Bayesian Prior-Weighting Resolution vs. Rejecting Classical Equivalence',
    whySmartLearnersFallForIt:
      'Because "white shoes confirm black ravens" sounds crazy, learners assume something in the logic ($A \\to B \\equiv \\neg B \\to \\neg A$) must be broken.',
    exactDistinction:
      'Classical contraposition and Hempel’s Equivalence Condition are fully intact; the paradox dissolves quantitatively because there are vastly more non-black things than ravens, making a white shoe’s confirmation gain real yet near-infinitesimal.',
    primarySourceDisproof:
      'Carl Hempel (1945); I. J. Good (1960); J. L. Mackie (1963); John Earman, Bayes or Bust? (1992).',
    quickDiagnosticTest:
      'Ask: "If a room holds strictly 3 objects and you inspect 2 white shoes, does that genuinely raise your odds that all ravens in the room are black?" Yes!',
    argueToExposeIt:
      'Use a tiny toy universe of 10 objects: inspecting non-black items genuinely narrows possibilities; in our huge cosmos it is merely drowned by background base rates.',
  },
  {
    id: 'pos-dist-old-evidence-age',
    trapName: '"Old Evidence" Means Ancient Chronological Age',
    subfield: SF.demarcation,
    severity: 'Classic',
    confusedPair: 'Epistemic Certainty Prior to Theory Formulation vs. Physical Historical Age',
    whySmartLearnersFallForIt:
      'The word "old" sounds like fossils, archaeology, or centuries-old artifacts.',
    exactDistinction:
      'In Glymour’s Problem of Old Evidence, "old" means *already known with certainty ($P(E)=1$)* when the theory is proposed—so yesterday’s lab measurement creates the exact same Bayesian freeze if $P(E)=1$ before writing $H$.',
    primarySourceDisproof:
      'Clark Glymour, Theory and Evidence (1980), Ch. 3 ("Why I Am Not a Bayesian").',
    quickDiagnosticTest:
      'Notice a 10-billion-year-old fossil discovered *after* a theory predicts it is "new evidence," whereas yesterday’s known anomaly is "old evidence."',
    argueToExposeIt:
      'Check Bayes’ formula directly: $P(H|E) = P(H)P(E|H)/P(E)$ freezes whenever $P(E)=1$, regardless of whether $E$ occurred in 1859 or five minutes ago.',
  },
  {
    id: 'pos-dist-duhem-vs-quine-scope',
    trapName: 'Duhem and Quine Held Identical Holistic Scope',
    subfield: SF.holism,
    severity: 'Subtle',
    confusedPair: 'Duhem’s Physics-Restricted Holism vs. Quine’s Radical Semantic Holism',
    whySmartLearnersFallForIt:
      'Everyone refers to them in one hyphenated breath as "the Duhem-Quine thesis."',
    exactDistinction:
      'Duhem argued holism characterizes *theoretical physics* (explicitly exempting mathematics, logic, and common-sense physiology), whereas Quine rejected the analytic/synthetic distinction to pull logic, math, and meaning into one holistic web.',
    primarySourceDisproof:
      'Pierre Duhem, The Aim and Structure of Physical Theory (1906), Part II, Ch. 6; W. V. O. Quine, "Two Dogmas of Empiricism" (1951).',
    quickDiagnosticTest:
      'Ask: "Would Duhem say we can revise the Law of Excluded Middle to save an optics experiment?" Duhem says no; Quine says in principle yes.',
    argueToExposeIt:
      'Separate Duhem’s *epistemological* holism about physical instrumentation from Quine’s *semantic-logical* holism erasing analytic boundaries.',
  },
  {
    id: 'pos-dist-holistic-vs-contrastive',
    trapName: 'Confusing Duhem-Quine Holism with Contrastive Underdetermination',
    subfield: SF.holism,
    severity: 'Lethal',
    confusedPair: 'Holistic Bundle Revision vs. Empirically Equivalent Total Rivals',
    whySmartLearnersFallForIt:
      'Both are routinely called "underdetermination of theory by evidence."',
    exactDistinction:
      'Holistic underdetermination says a *single* failed test doesn’t specify which assumption inside one theory-and-auxiliary bundle to modify; contrastive underdetermination claims *rival total theories* make identical predictions across all possible observations.',
    primarySourceDisproof:
      'W. V. O. Quine, "On Empirically Equivalent Systems of the World" (1975); Larry Laudan (1990).',
    quickDiagnosticTest:
      'Ask: "Are we diagnosing one broken bundle (Neptune vs. Newton), or picking between two observationally identical entire worlds (Newton absolute rest $v=0$ vs. $v=50$)?"',
    argueToExposeIt:
      'Notice Karl Popper faces Duhem-Quine every time a telescope wobbles, whereas van Fraassen relies on empirical equivalence across total theories.',
  },
  {
    id: 'pos-dist-theory-laden-fraud',
    trapName: 'Theory-Ladenness = Fabricating or Confirming Only What You Wish',
    subfield: SF.holism,
    severity: 'Classic',
    confusedPair: 'Conceptual Framing of Observation vs. Hopeless Subjectivity / Fraud',
    whySmartLearnersFallForIt:
      'Hearing "observation depends on prior theory" makes beginners assume researchers can never be surprised by unexpected results.',
    exactDistinction:
      'Theory-ladenness means interpreting instrument readouts (bubble chambers, telescopes) uses background conceptual frameworks—yet instruments routinely produce stubborn anomalies that violently overthrow the very background theory behind the experiment.',
    primarySourceDisproof:
      'N. R. Hanson (1958); Jerry Fodor (1984) on perceptual encapsulation; Thomas Kuhn (1962) on anomaly emergence.',
    quickDiagnosticTest:
      'Ask: "If theory-ladenness forced observations to obey theory, how could Michelson-Morley or blackbody anomalies ever occur?"',
    argueToExposeIt:
      'Point out Kuhn’s irony: only because normal scientists build precision theory-laden equipment can unexpected experimental deviations stand out sharply enough to trigger crisis.',
  },
  {
    id: 'pos-dist-feyerabend-nihilism',
    trapName: 'Feyerabend’s "Anything Goes" Endorses Epistemic Nihilism',
    subfield: SF.holism,
    severity: 'Classic',
    confusedPair: 'Reductio Against Universal Algorithmic Rules vs. Abandoning All Standards',
    whySmartLearnersFallForIt:
      '"Anything goes" sounds like an invitation to burn textbooks and practice astrology.',
    exactDistinction:
      'Feyerabend explicitly framed "anything goes" as an ironic *reductio* directed at methodological absolutists: if you insist on one exceptionless rule covering all scientific progress, the only rule empty enough is "anything goes"—actually championing localized proliferation and counter-induction.',
    primarySourceDisproof:
      'Paul Feyerabend, Against Method (1975), Ch. 1 & Science in a Free Society (1978).',
    quickDiagnosticTest:
      'Check whether Feyerabend actually praised Galileo’s detailed kinematic arguments and telescopic observations (he did!).',
    argueToExposeIt:
      'Remind opponents that Feyerabend wanted *more* competing empirical research programs ("proliferation"), not less empirical scrutiny.',
  },
  {
    id: 'pos-dist-lakatos-hardcore-dogma',
    trapName: 'Protecting the Hard Core Makes a Programme Degenerating',
    subfield: SF.holism,
    severity: 'Subtle',
    confusedPair: 'Shielding the Hard Core (Normal in All Programmes) vs. Ad Hoc Protective Belts',
    whySmartLearnersFallForIt:
      'Beginners read Popper’s hatred of ad hoc defense and assume any refusal to drop the central core is unscientific.',
    exactDistinction:
      'In Lakatos’s framework, *every* research programme—progressive and degenerating alike—treats its hard core as irrefutable by methodological decision; what separates progressive from degenerating is whether protective-belt adjustments predict corroborated *novel* facts.',
    primarySourceDisproof:
      'Imre Lakatos, "Falsification and the Methodology of Scientific Research Programmes" (1970).',
    quickDiagnosticTest:
      'Ask: "Did Newtonians refuse to drop $F=ma$ when Uranus wobbled?" Yes—and that protective-belt rescue predicted Neptune, proving wildly progressive!',
    argueToExposeIt:
      'Compare Le Verrier’s Neptune prediction (hard core protected -> progressive triumph) with his failed Vulcan rescue of Mercury (hard core protected -> degenerating).',
  },
  {
    id: 'pos-dist-nma-no-circularity',
    trapName: 'No-Miracles Argument Is Deductive Proof Free of Abduction',
    subfield: SF.realism,
    severity: 'Subtle',
    confusedPair: 'Abductive Meta-Inference (IBE) vs. Non-Circular Deductive Demonstration',
    whySmartLearnersFallForIt:
      'Putnam’s phrase "only philosophy that doesn’t make science a miracle" sounds ironclad.',
    exactDistinction:
      'NMA is itself an Inference to the Best Explanation (abduction) applied to science’s track record—which is precisely why anti-realists like Laudan and Fine accuse NMA of circularity for using IBE to validate IBE.',
    primarySourceDisproof:
      'Hilary Putnam (1975); Arthur Fine, "The Natural Ontological Attitude" (1984); Larry Laudan (1981).',
    quickDiagnosticTest:
      'Ask: "Would an anti-realist who rejects IBE accept an IBE argument *for* IBE?" Fine calls that circular.',
    argueToExposeIt:
      'Show Boyd’s naturalist reply (reliable methods support themselves empirically) while acknowledging NMA is abductive, never deductive proof.',
  },
  {
    id: 'pos-dist-observability-instruments',
    trapName: 'Van Fraassen Counts Electron Microscopes as Direct Observation',
    subfield: SF.realism,
    severity: 'Classic',
    confusedPair: 'Unaided Human Sensory Observability vs. Instrument-Mediated Detection',
    whySmartLearnersFallForIt:
      'Working physicists casually say they "observe" cells under electron microscopes or Higgs tracks at CERN.',
    exactDistinction:
      'Van Fraassen explicitly draws the line at *unaided human biological senses* (what astronauts could see up close on Jupiter’s moons counts as observable; electrons or bacteria viewed only via theoretical instruments count as unobservable detections).',
    primarySourceDisproof:
      'Bas van Fraassen, The Scientific Image (1980), Ch. 2, §2 ("Observability").',
    quickDiagnosticTest:
      'Ask: "Can an astronaut fly up to a quark and inspect it with the naked eye?" No -> unobservable for van Fraassen.',
    argueToExposeIt:
      'Contrast van Fraassen’s microscope argument (treating microscope images as public creations rather than windows) with Ian Hacking’s defense of microscopes ("Do We See Through a Microscope?", 1981).',
  },
  {
    id: 'pos-dist-stanford-vs-laudan',
    trapName: 'Stanford’s Unconceived Alternatives = Laudan’s Pessimistic Meta-Induction',
    subfield: SF.realism,
    severity: 'Subtle',
    confusedPair: 'Historical Failure of Reference (Laudan) vs. Past Blindness to Unimagined Rivals (Stanford)',
    whySmartLearnersFallForIt:
      'Both marshal historical cases from 19th-century science to defeat scientific realism.',
    exactDistinction:
      'Laudan argues past empirically successful theories turned out false/non-referring; Stanford’s *New Induction* leaves past success aside and argues our best historical minds repeatedly failed to conceive genuinely viable rival theories—giving us reason to expect unconceived rivals to our current theories.',
    primarySourceDisproof:
      'Larry Laudan (1981); P. Kyle Stanford, Exceeding Our Grasp (2006), Chs. 1–2.',
    quickDiagnosticTest:
      'Ask: "Even if Psillos saves Fresnel’s working equations from Laudan, does Stanford’s problem still bite?" Yes—you still haven’t ruled out unconceived future equations.',
    argueToExposeIt:
      'Show how Stanford specifically engineered his argument to bypass Psillos’s *divide et impera* defense against Laudan.',
  },
  {
    id: 'pos-dist-newman-no-math',
    trapName: 'Newman’s Objection Denies Physics Equations Describe Anything',
    subfield: SF.realism,
    severity: 'Subtle',
    confusedPair: 'Pure Set-Theoretic Ramsey Triviality vs. Empirical Failure of Equations',
    whySmartLearnersFallForIt:
      'Hearing "structuralism collapses into triviality" sounds like saying Maxwell’s equations say nothing.',
    exactDistinction:
      'Newman showed that *stripped of physical, observational, and natural/modal constraints*, claiming "the unobservable world has some relation matching abstract structure W" reduces to cardinality—forcing structuralists to keep observational links or natural/modal structure.',
    primarySourceDisproof:
      'M. H. A. Newman (1928); John Worrall & Elie Zahar (2001); James Ladyman (1998).',
    quickDiagnosticTest:
      'Check whether leaving observational terms un-Ramsified (Worrall) or adding primitive physical modality (Ladyman) restores empirical bite.',
    argueToExposeIt:
      'Explain: "Newman attacks pure unconstrained existential quantification in set theory, not the physical content of Maxwell’s curl equations."',
  },
  {
    id: 'pos-dist-dn-probabilistic-is',
    trapName: 'Hempel’s I-S Model Demands High Probability (>0.5) for All Explanations',
    subfield: SF.laws,
    severity: 'Subtle',
    confusedPair: 'Hempel’s Inductive-Statistical High-Probability Rule vs. Salmon’s Statistical Relevance',
    whySmartLearnersFallForIt:
      'Hempel did require high probability in his I-S model, tempting learners to assume *all* probabilistic explanation requires probability > 0.5.',
    exactDistinction:
      'Hempel’s I-S model failed precisely because low-probability events (e.g., paresis occurring in ~25% of untreated syphilis cases) *can* be explained by statistically relevant factors ($P(\\text{paresis}|\\text{syphilis}) \\gg P(\\text{paresis})$), motivating Salmon’s Statistical Relevance model.',
    primarySourceDisproof:
      'Carl Hempel (1965); Wesley Salmon, Statistical Explanation and Statistical Relevance (1971).',
    quickDiagnosticTest:
      'Ask: "Can untreated syphilis explain why a patient developed paresis even though 75% do not?" Salmon says yes; Hempel’s I-S had to deny it.',
    argueToExposeIt:
      'Contrast Hempel’s high-expectation threshold with Salmon’s positive statistical-relevance shift plus causal mechanism.',
  },
  {
    id: 'pos-dist-humean-modal-force',
    trapName: 'Lewis’s Best Systems Laws Govern Particle Motion',
    subfield: SF.laws,
    severity: 'Classic',
    confusedPair: 'Humean Supervenience Summary Axioms vs. Anti-Humean Governing Laws',
    whySmartLearnersFallForIt:
      'Calling something a "law of nature" naturally implies an active rule forcing physical events to obey.',
    exactDistinction:
      'For David Lewis, laws have zero causal or governing power over the Humean mosaic: the mosaic comes first metaphysically, and "laws" are simply the axioms of the optimal deductive summary written after the mosaic is fixed.',
    primarySourceDisproof:
      'David Lewis, "Humean Supervenience Debugged" (Mind, 1994); Tim Maudlin, The Metaphysics Within Physics (2007).',
    quickDiagnosticTest:
      'Ask: "Under Lewis’s BSA, do laws explain the mosaic, or does the mosaic determine the laws?" The mosaic determines the laws.',
    argueToExposeIt:
      'Contrast Lewis with Armstrong and Maudlin explicitly so students grasp why critics accuse BSA of reversing explanatory priority.',
  },
  {
    id: 'pos-dist-semantic-language',
    trapName: 'The "Semantic View" Treats Theories as Word Meanings',
    subfield: SF.models,
    severity: 'Classic',
    confusedPair: 'Tarskian Model-Theoretic Structures ("Semantic") vs. Natural-Language Dictionaries',
    whySmartLearnersFallForIt:
      'In ordinary English and linguistics, "semantics" means linguistic word-meaning.',
    exactDistinction:
      'In Suppes’s and van Fraassen’s "semantic view of theories," "semantic" draws on mathematical logic’s model theory: identifying a theory with non-linguistic *models/state-space structures* rather than written syntactic axioms.',
    primarySourceDisproof:
      'Patrick Suppes (1960); Bas van Fraassen, The Scientific Image (1980), Ch. 3.',
    quickDiagnosticTest:
      'Notice the semantic view specifically tries to *free* Newtonian mechanics from English, French, or specific syntactic notation.',
    argueToExposeIt:
      'Translate "semantic view" immediately to "model-theoretic view" whenever introducing it.',
  },
  {
    id: 'pos-dist-cartwright-dishonesty',
    trapName: 'Cartwright Claims Physics Laws Are Fraudulent or Useless',
    subfield: SF.models,
    severity: 'Classic',
    confusedPair: 'Literal Descriptive Falsity Outside Shielded Contexts vs. Anti-Science Skepticism',
    whySmartLearnersFallForIt:
      'Her provocative title *How the Laws of Physics Lie* sounds like an anti-physics manifesto.',
    exactDistinction:
      'Cartwright affirms causal *capacities* and localized phenomenological laws enthusiastically; she argues high-level fundamental laws literally "lie" only in failing to describe messy unshielded real trajectories without extra boundary models and nomological machines.',
    primarySourceDisproof:
      'Nancy Cartwright, How the Laws of Physics Lie (1983), Introduction; The Dappled World (1999).',
    quickDiagnosticTest:
      'Ask: "Does Cartwright deny electrons or laser engineering?" No—she champions causal capacities and experimental realism alongside Hacking.',
    argueToExposeIt:
      'Quote her own caveat: she rejects *fundamentalism* (one pyramid of true universal equations), not physics’s localized causal mastery.',
  },
  {
    id: 'pos-dist-robustness-proof',
    trapName: 'Robustness Across Models Alone Proves Empirical Truth',
    subfield: SF.models,
    severity: 'Subtle',
    confusedPair: 'Weisberg’s Causal-Core Filtering vs. Independent Empirical Confirmation',
    whySmartLearnersFallForIt:
      'When ten different simulations agree on one number, it feels empirically proven.',
    exactDistinction:
      'As Orzack & Sober warned and Weisberg emphasizes, robustness across varied idealizations only detects theorems independent of *the specific differences among those models*—if all tested models share one hidden false premise, consensus remains an illusion until empirically tested.',
    primarySourceDisproof:
      'Steven Orzack & Elliott Sober (1993); Michael Weisberg, Simulation and Similarity (2013), Ch. 9.',
    quickDiagnosticTest:
      'Ask: "If twenty climate models all share one unexamined ocean-mixing simplification and agree, is that independent confirmation?" No!',
    argueToExposeIt:
      'Distinguish robustness as a tool for finding *candidate robust theorems* from actual empirical testing against observation.',
  },
  {
    id: 'pos-dist-values-direct-bias',
    trapName: 'Rejecting the Value-Free Ideal Permits Wishful Thinking as Evidence',
    subfield: SF.social,
    severity: 'Lethal',
    confusedPair: 'Douglas’s Indirect Inductive Risk vs. Illicit Direct Role of Values',
    whySmartLearnersFallForIt:
      'Critics assume admitting *any* ethical values into science means letting ideology dictate data.',
    exactDistinction:
      'Heather Douglas explicitly bans values from acting in a *direct* role (counting as evidence for/against empirical claims); ethical values act strictly *indirectly* to weigh false-positive vs. false-negative error costs when evidence remains uncertain.',
    primarySourceDisproof:
      'Heather E. Douglas, Science, Policy, and the Value-Free Ideal (2009), Ch. 5.',
    quickDiagnosticTest:
      'Ask: "Can a toxicologist use public-health concern to delete a negative rat study?" Forbidden direct role! "Can she use it to demand a larger sample size or lower threshold?" Mandatory indirect role.',
    argueToExposeIt:
      'Draw Douglas’s direct/indirect boundary sharply on the board—it destroys the value-nihilism caricature instantly.',
  },
  {
    id: 'pos-dist-standpoint-essentialism',
    trapName: 'Standpoint Epistemology Equals Automatic Identity Authority',
    subfield: SF.social,
    severity: 'Subtle',
    confusedPair: 'Achieved Critical Standpoint (Harding / Wylie) vs. Unreflective Identity Essentialism',
    whySmartLearnersFallForIt:
      'Reading "start from marginalized lives" makes critics assume identity automatically confers infallible truth.',
    exactDistinction:
      'Standpoint theorists (Harding, Wylie) insist an epistemic standpoint is an *achieved critical perspective* forged through rigorous analysis and empirical inquiry—marginalized social location offers critical vantage points on dominant blind spots, never automatic infallibility.',
    primarySourceDisproof:
      'Sandra Harding, Whose Science? Whose Knowledge? (1991); Alison Wylie, "Why Standpoint Matters" (2003).',
    quickDiagnosticTest:
      'Ask: "Under Harding’s strong objectivity, are claims from marginalized standpoints immune from Longino-style empirical criticism?" Never.',
    argueToExposeIt:
      'Point out that *strong* objectivity aims to uncover hidden assumptions across *all* research communities to produce tighter empirical accountability.',
  },
  {
    id: 'pos-dist-bell-all-hidden-vars',
    trapName: 'Bell’s Theorem Refuted All Hidden-Variable Theories',
    subfield: SF.special,
    severity: 'Lethal',
    confusedPair: 'Refuting Local Causality vs. Refuting Deterministic Hidden Variables (e.g., Bohm)',
    whySmartLearnersFallForIt:
      'Physics textbooks routinely summarize Bell as killing Einstein’s hidden-variable dream forever.',
    exactDistinction:
      'Bell’s theorem proved no *locally causal* hidden-variable theory obeying measurement independence can match quantum statistics; David Bohm’s pilot-wave mechanics is a famous deterministic hidden-variable theory that reproduces all quantum predictions precisely by being explicitly *non-local*.',
    primarySourceDisproof:
      'John S. Bell, "On the Impossible Pilot Wave" (1982) & "On the Einstein Podolsky Rosen Paradox" (1964).',
    quickDiagnosticTest:
      'Ask: "Does Bohmian mechanics violate Bell’s theorem?" No—Bohm’s theory inspired Bell precisely because it violates *locality*, confirming Bell’s nonlocality theorem.',
    argueToExposeIt:
      'Cite Bell himself defending Bohmian mechanics against von Neumann’s flawed "no hidden variables" proof.',
  },
  {
    id: 'pos-dist-group-selection-simpson',
    trapName: 'Within-Group Altruism Loss Implies Global Altruism Loss',
    subfield: SF.special,
    severity: 'Subtle',
    confusedPair: 'Within-Group Selection Trend vs. Total Multilevel Population Trend (Simpson’s Paradox)',
    whySmartLearnersFallForIt:
      'Intuitively, if trait $A$ loses to trait $S$ inside every single group, $A$ seems mathematically doomed globally.',
    exactDistinction:
      'By Simpson’s Paradox (formalized in Price’s covariance equation by Sober & Wilson), if groups with more altruists grow sufficiently larger than selfish groups, global frequency of altruists increases even while their proportion falls inside every group.',
    primarySourceDisproof:
      'Elliott Sober & David Sloan Wilson, Unto Others (1998), Ch. 1.',
    quickDiagnosticTest:
      'Check a concrete numerical table: Group 1 (80% A, grows 3x) + Group 2 (20% A, grows 1x) -> A drops in both groups yet rises globally!',
    argueToExposeIt:
      'Write out the four-number Simpson’s paradox example—watching the aggregate percentage climb cures the fallacy permanently.',
  },
];
