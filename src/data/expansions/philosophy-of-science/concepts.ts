import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const SF = {
  demarcation: 'Demarcation, Confirmation & Induction',
  holism: 'Holism, Underdetermination & Theory Change',
  realism: 'Scientific Realism, Anti-Realism & Structuralism',
  laws: 'Laws, Causation & Scientific Explanation',
  models: 'Models, Idealization & Measurement',
  social: 'Social Epistemology, Values & Pluralism',
  special: 'Philosophy of Physics, Biology & Special Sciences',
} as const;

export const addedPrimarySources: string[] = [
  'Karl Popper, Conjectures and Refutations: The Growth of Scientific Knowledge (1963)',
  'Thomas S. Kuhn, "Postscript—1969" in The Structure of Scientific Revolutions (1970) & "Objectivity, Value Judgment, and Theory Choice" (1977)',
  'Hilary Putnam, Mathematics, Matter and Method: Philosophical Papers, Vol. 1 (1975)',
  'Bas van Fraassen, Laws and Symmetry (1989)',
  'Ian Hacking, Representing and Intervening: Introductory Topics in the Philosophy of Natural Science (1983)',
  'Nancy Cartwright, The Dappled World: A Study of the Boundaries of Science (1999)',
  'James Ladyman, "What Is Structural Realism?" (Studies in History and Philosophy of Science, 1998)',
  'Stathis Psillos, Scientific Realism: How Science Tracks Truth (1999)',
  'Anjan Chakravartty, A Metaphysics for Scientific Realism: Knowing the Unobservable (2007)',
  'P. Kyle Stanford, Exceeding Our Grasp: Science, History, and the Problem of Unconceived Alternatives (2006)',
  'Wesley C. Salmon, Statistical Explanation and Statistical Relevance (1971) & Scientific Explanation and the Causal Structure of the World (1984)',
  'Philip Kitcher, "Explanatory Unification and the Causal Structure of the World" (1989) & Science, Truth, and Democracy (2001)',
  'James Woodward, Making Things Happen: A Theory of Causal Explanation (2003)',
  'David Lewis, Counterfactuals (1973) & "Humean Supervenience Debugged" (Mind, 1994)',
  'D. M. Armstrong, What Is a Law of Nature? (1983)',
  'Alexander Bird, Nature’s Metaphysics: Laws and Properties (2007)',
  'Heather E. Douglas, Science, Policy, and the Value-Free Ideal (2009)',
  'Sandra Harding, Whose Science? Whose Knowledge? Thinking from Women’s Lives (1991)',
  'Hasok Chang, Inventing Temperature: Measurement and Scientific Progress (2004) & Is Water H2O? Evidence, Realism and Pluralism (2012)',
  'Mary S. Morgan & Margaret Morrison (eds.), Models as Mediators: Perspectives on Natural and Social Science (1999)',
  'Michael Weisberg, Simulation and Similarity: Using Models to Understand the World (2013)',
  'Clark Glymour, Theory and Evidence (1980)',
  'John Earman, Bayes or Bust? A Critical Examination of Bayesian Confirmation Theory (1992)',
  'John S. Bell, "On the Einstein Podolsky Rosen Paradox" (Physics Physique Fizika, 1964)',
  'David Z. Albert, Time and Chance (2000)',
  'David L. Hull, "A Matter of Individuality" (Philosophy of Science, 1978)',
  'Elliott Sober & David Sloan Wilson, Unto Others: The Evolution and Psychology of Unselfish Behavior (1998)',
  'Ernst Mayr, "Cause and Effect in Biology" (Science, 1961)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'pos-sf-demarcation-confirmation',
    name: SF.demarcation,
    summary:
      'Investigates what separates empirical science from pseudoscience and metaphysics, how observations confirm or corroborate hypotheses, and why formal induction puzzles resist purely syntactic rules.',
    coreTension:
      'Pure deduction can refute isolated conditionals via modus tollens yet never confirm generalizations, whereas inductive confirmation theory struggles against Hempel’s ravens, Goodman’s grue, and Bayesian old evidence.',
    whyOftenOverlooked:
      'Textbook summaries treat Popper’s falsificationism as the final word on scientific method while glossing over the inductive puzzles and Bayesian subtleties that forced Popperians and confirmation theorists alike to refine testing.',
  },
  {
    id: 'pos-sf-holism-theory-change',
    name: SF.holism,
    summary:
      'Analyzes why empirical tests confront interconnected webs of theory and auxiliaries rather than naked hypotheses, and how science navigates paradigm crises, methodological plurality, and conceptual shifts.',
    coreTension:
      'If logic alone cannot isolate which belief failed an experiment and paradigm shifts alter meanings and standards, how does theory choice avoid arbitrary relativism without faking a rigid algorithm?',
    whyOftenOverlooked:
      'Popular debates split into cartoon Popperian absolutism versus cartoon Kuhnian "anything goes" relativism, missing Lakatos’s problemshifts and Kuhn’s 1977 epistemic-value framework.',
  },
  {
    id: 'pos-sf-realism-structuralism',
    name: SF.realism,
    summary:
      'Debates whether mature scientific theories warrant belief in unobservable entities like quarks and fields, or only empirical adequacy, experimental manipulation, selective working posits, or mathematical-modal structures.',
    coreTension:
      'Balancing Putnam’s No-Miracles intuition that predictive success cannot be luck against Laudan’s historical graveyard of discarded posits and Stanford’s unconceived alternatives.',
    whyOftenOverlooked:
      'Novices assume "realism vs. anti-realism" is a crude fight over whether tables exist, overlooking subtle intermediate positions like entity realism, constructive empiricism, ESR, OSR, and semirealism.',
  },
  {
    id: 'pos-sf-laws-causation-explanation',
    name: SF.laws,
    summary:
      'Examines what distinguishes genuine laws of nature from accidental cosmic generalizations, how causal relations work, and what transforms a true description or deduction into a scientific explanation.',
    coreTension:
      'Whether laws and causation reduce to tidy summaries of actual categorical events (Humean Best Systems) or depend on governing universals, dispositional essences, and asymmetric interventions.',
    whyOftenOverlooked:
      'Working scientists use laws and causal diagrams effortlessly without noticing that logical derivation fails directional asymmetry (flagpole shadows) and that statistical correlation fails manipulability.',
  },
  {
    id: 'pos-sf-models-idealization-measurement',
    name: SF.models,
    summary:
      'Shifts focus from axiomatic sentence-sets to semi-autonomous scientific models, deliberate false idealizations, engineered nomological machines, and self-correcting measurement iteration.',
    coreTension:
      'How deliberately distorted, stripped-down models (frictionless planes, infinite populations) and initially circular measurement conventions yield genuine empirical knowledge of messy real systems.',
    whyOftenOverlooked:
      '20th-century analytic philosophy over-indexed on formal axiomatized theories, treating models and laboratory instruments as mere pedagogical illustrations rather than autonomous epistemic engines.',
  },
  {
    id: 'pos-sf-social-values-pluralism',
    name: SF.social,
    summary:
      'Explores how community critical norms, epistemic diversity, inductive risk in uncertain policy choices, and pluralistic research traditions sustain objectivity instead of undermining it.',
    coreTension:
      'Integrating unavoidable ethical value judgments at evidentiary thresholds and diverse social standpoints without letting political wishes directly dictate empirical conclusions.',
    whyOftenOverlooked:
      'The myth of the solitary, value-free genius conflates individual impartiality with social objectivity and misreads any mention of values in science as anti-scientific relativism.',
  },
  {
    id: 'pos-sf-physics-biology-special',
    name: SF.special,
    summary:
      'Tests general philosophy of science against live foundational puzzles in quantum nonlocality, thermodynamic time asymmetry, biological species ontology, evolutionary contingency, and multilevel selection.',
    coreTension:
      'Whether special sciences like biology reduce cleanly to universal physical laws or exhibit historical contingency, emergent individuals, and domain-specific causal levels.',
    whyOftenOverlooked:
      'General methodology courses often draw every example from Newtonian mechanics, missing how quantum entanglement and Darwinian contingency break classical assumptions about objects and laws.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Corroboration',
    tradition: 'Critical Rationalism (Popper)',
    meaning:
      'A purely negative-historical appraisal of how severely a hypothesis has been tested and survived attempts at refutation so far, carrying zero inductive probability that it will survive future tests.',
    source: 'Karl Popper, The Logic of Scientific Discovery (1934/1959)',
    contrastTerm: 'Inductive Confirmation',
    teachingCue:
      'Warn learners never to translate Popper’s "corroborated" as "probabilistically confirmed"—it is a track record of survived battles, not an inductive safety guarantee.',
  },
  {
    term: 'Projectibility',
    tradition: 'Confirmation Theory (Goodman)',
    meaning:
      'The suitability of a predicate or hypothesis to be legitimately extrapolated from observed instances to unobserved future cases, distinguishing natural kinds ("green") from gerrymandered predicates ("grue").',
    source: 'Nelson Goodman, Fact, Fiction, and Forecast (1955)',
    contrastTerm: 'Positional / Gerrymandered Predicate',
    teachingCue:
      'Ask: why do fifty green emeralds make you expect the fifty-first is green rather than blue, even though both match "all emeralds are grue"?',
  },
  {
    term: 'Likelihood Ratio (Bayes Factor)',
    tradition: 'Bayesian Confirmation Theory',
    meaning:
      'The ratio P(E|H1)/P(E|H2) measuring how much better hypothesis H1 predicts observed evidence E than rival H2, governing belief updating independently of prior plausibility.',
    source: 'John Earman, Bayes or Bust? (1992)',
    contrastTerm: 'Frequentist p-Value',
    teachingCue:
      'Contrast P(E|H) against P(H|E): a p-value assumes the null and never compares rival hypotheses directly.',
  },
  {
    term: 'Theory-Ladenness of Observation',
    tradition: 'Historical Philosophy of Science (Hanson / Kuhn)',
    meaning:
      'The thesis that perceptual observation, classification, and instrument interpretation are shaped by prior concepts, training, and theoretical commitments rather than raw theory-free sense-data.',
    source: 'N. R. Hanson (1958); Thomas Kuhn, The Structure of Scientific Revolutions (1962)',
    contrastTerm: 'Theory-Neutral Protocol Sentence',
    teachingCue:
      'Contrast Tycho Brahe and Johannes Kepler watching sunrise: same retinal light, radically different astronomical observations.',
  },
  {
    term: 'Contrastive Underdetermination',
    tradition: 'Epistemology of Science (Quine / Laudan / Stanford)',
    meaning:
      'The claim that for any theory there exist distinct rival theories sharing identical observational consequences across all possible evidence, leaving empirical data unable to uniquely pick one.',
    source: 'W. V. O. Quine (1975); Larry Laudan (1990); P. Kyle Stanford (2006)',
    contrastTerm: 'Holistic (Duhem-Quine) Underdetermination',
    teachingCue:
      'Separate two questions: "Which piece of my bundle broke?" (holistic) vs. "Could an invisible twin theory match every single test?" (contrastive).',
  },
  {
    term: 'Epistemic Values vs. Algorithmic Rules',
    tradition: 'Post-Kuhnian Theory Choice (Kuhn)',
    meaning:
      'Kuhn’s distinction between shared criteria of theory choice (accuracy, consistency, scope, simplicity, fruitfulness) functioning as flexibly weighted values rather than mechanical decision rules.',
    source: 'Thomas Kuhn, "Objectivity, Value Judgment, and Theory Choice" (1977)',
    contrastTerm: 'Algorithmic Decision Calculus',
    teachingCue:
      'Show how two rational scientists can both prize simplicity and accuracy yet rank Copernican vs. Ptolemaic orbits differently early on.',
  },
  {
    term: 'No-Miracles Argument (NMA)',
    tradition: 'Scientific Realism (Putnam / Boyd)',
    meaning:
      'The abductive inference that scientific realism is the only philosophy that avoids treating the extraordinary novel predictive and technological success of mature science as an inexplicable miracle.',
    source: 'Hilary Putnam, Mathematics, Matter and Method (1975)',
    contrastTerm: 'Pessimistic Meta-Induction (PMI)',
    teachingCue:
      'Frame NMA as an Inference to the Best Explanation applied to science’s own track record—then immediately note anti-realists charge circularity.',
  },
  {
    term: 'Entity Realism',
    tradition: 'Experimental Philosophy of Science (Hacking / Cartwright)',
    meaning:
      'Realism grounded in our causal ability to manipulate unobservable entities (like spraying electrons) as reliable experimental tools, even while remaining skeptical of grand unified theories.',
    source: 'Ian Hacking, Representing and Intervening (1983)',
    contrastTerm: 'Theory Realism',
    teachingCue:
      'Quote Hacking’s Stanford niobium-sphere example: "If you can spray them, then they are real."',
  },
  {
    term: 'Epistemic Structural Realism (ESR)',
    tradition: 'Structural Realism (Worrall)',
    meaning:
      'The thesis that while intrinsic natures of unobservable objects may remain forever unknown, scientific theories capture genuine knowledge of the mathematical-relational structure of reality across theory change.',
    source: 'John Worrall, "Structural Realism: The Best of Both Worlds?" (1989)',
    contrastTerm: 'Ontic Structural Realism (OSR)',
    teachingCue:
      'Remember Worrall’s motto: Fresnel was wrong about elastic ether, right about the optical differential equations.',
  },
  {
    term: 'Problem of Unconceived Alternatives',
    tradition: 'Historicist Anti-Realism (Stanford)',
    meaning:
      'Kyle Stanford’s historical induction showing past scientists repeatedly failed to imagine fundamentally different, equally well-confirmed theories lying outside their conceptual horizon.',
    source: 'P. Kyle Stanford, Exceeding Our Grasp (2006)',
    contrastTerm: 'Eliminative Inference to the Best Explanation',
    teachingCue:
      'Point out that beating every rival *on your current shortlist* says little if the true theory hasn’t even been imagined yet.',
  },
  {
    term: 'Explanans & Explanandum',
    transliteration: 'Latin: "that which explains" & "that which is to be explained"',
    tradition: 'Logical Empiricist Philosophy of Science (Hempel)',
    meaning:
      'The structural division in an explanation between the explaining premises (laws plus initial conditions: explanans) and the statement describing the target phenomenon explained (explanandum).',
    source: 'Carl Hempel, Aspects of Scientific Explanation (1965)',
    contrastTerm: 'Unexplained Empirical Description',
    teachingCue:
      'Keep the suffixes straight: "-ans" = active explainer (premises); "-andum" = passive target needing explanation.',
  },
  {
    term: 'Intervention Invariance',
    tradition: 'Interventionist Philosophy of Causation (Woodward)',
    meaning:
      'A generalization counts as causally explanatory when it remains stable under ideal surgical interventions manipulating the putative cause variable without directly touching the effect.',
    source: 'James Woodward, Making Things Happen (2003)',
    contrastTerm: 'Exceptionless Universal Law',
    teachingCue:
      'Test any law with Woodward’s "what-if-things-had-been-different" question: smashing the barometer needle won’t stop the hurricane.',
  },
  {
    term: 'Best Systems Analysis (BSA)',
    tradition: 'Humean Metaphysics of Laws (Mill / Ramsey / Lewis)',
    meaning:
      'David Lewis’s view that laws of nature are nothing over and above the axioms of the deductive system describing the Humean mosaic of actual facts that achieves the best balance of simplicity and strength.',
    source: 'David Lewis, Counterfactuals (1973); "Humean Supervenience Debugged" (1994)',
    contrastTerm: 'Nomological Necessitation / Dispositional Essentialism',
    teachingCue:
      'Describe Lewis’s cosmos as a giant pointillist mosaic with no invisible cosmic policeman enforcing laws from above.',
  },
  {
    term: 'Nomological Machine',
    tradition: 'Causal Pluralism & Capacity Realism (Cartwright)',
    meaning:
      'A fixed, sufficiently shielded arrangement of components possessing stable causal capacities whose repeated operation generates an observable regularity or phenomenological law.',
    source: 'Nancy Cartwright, The Dappled World (1999)',
    contrastTerm: 'Unrestricted Fundamental Law',
    teachingCue:
      'Compare a laser cavity or shielded clockwork pendulum to a crumpled banknote blowing in the wind.',
  },
  {
    term: 'Galilean vs. Minimalist Idealization',
    tradition: 'Philosophy of Modeling (McMullin / Weisberg)',
    meaning:
      'Galilean idealization introduces temporary mathematical distortions to make complex systems tractable with the aim of de-idealizing later, whereas minimalist idealization strips everything away except the core causal factors.',
    source: 'Michael Weisberg, Simulation and Similarity (2013)',
    contrastTerm: 'Multiple-Models Idealization',
    teachingCue:
      'Ask: are we ignoring air resistance only until our computer gets faster (Galilean), or isolating the pure core causal mechanism (minimalist)?',
  },
  {
    term: 'Epistemic Iteration',
    tradition: 'Historical Epistemology of Measurement (Chang)',
    meaning:
      'A non-vicious, self-correcting process in which an initially fallible measurement standard is adopted provisionally and then refined through successive empirical cycles that improve both instruments and concepts.',
    source: 'Hasok Chang, Inventing Temperature (2004)',
    contrastTerm: 'Vicious Foundational Circularity',
    teachingCue:
      'Ask how thermometers could ever be calibrated before anyone knew the true scale of temperature—Chang’s answer is iterative bootstrapping.',
  },
  {
    term: 'Inductive Risk',
    tradition: 'Values in Science (Rudner / Douglas)',
    meaning:
      'The epistemic and ethical risk of wrongly accepting a false hypothesis or rejecting a true one under uncertainty, requiring non-epistemic value judgments to set appropriate evidentiary thresholds.',
    source: 'Richard Rudner (1953); Heather Douglas, Science, Policy, and the Value-Free Ideal (2009)',
    contrastTerm: 'Value-Free Ideal',
    teachingCue:
      'Distinguish acceptable *indirect* value roles (setting toxicology error thresholds) from illicit *direct* roles (fudging data to please a donor).',
  },
  {
    term: 'Transformative Criticism',
    tradition: 'Social Empiricism (Longino)',
    meaning:
      'Communal scientific critique mediated by recognized venues, uptake of criticism, shared public standards, and tempered equality of intellectual authority that converts individual bias into communal objectivity.',
    source: 'Helen Longino, Science as Social Knowledge (1990)',
    contrastTerm: 'Solitary Value-Neutrality',
    teachingCue:
      'Show why peer review only fosters objectivity if dissenters actually get uptake and intellectual authority isn’t monopolized.',
  },
  {
    term: 'Proximate vs. Ultimate Causation',
    tradition: 'Philosophy of Biology (Mayr)',
    meaning:
      'Ernst Mayr’s distinction between immediate physiological/developmental mechanisms explaining *how* a trait operates within an organism (proximate) and evolutionary selection histories explaining *why* it persists (ultimate).',
    source: 'Ernst Mayr, "Cause and Effect in Biology" (1961)',
    contrastTerm: 'Single-Level Mechanism',
    teachingCue:
      'Use bird migration: day-length hormones trigger flight (proximate), while seasonal food scarcity over generations shaped the trait (ultimate).',
  },
  {
    term: 'Past Hypothesis',
    tradition: 'Philosophy of Physics & Statistical Mechanics (Albert)',
    meaning:
      'The cosmological boundary condition positing that the universe began in an extraordinarily low-entropy macrostate, needed to derive the asymmetric Second Law of Thermodynamics from time-symmetric micro-laws.',
    source: 'David Z. Albert, Time and Chance (2000)',
    contrastTerm: 'Time-Symmetric Microdynamics',
    teachingCue:
      'Show why Newton’s or Schrödinger’s equations run backwards just fine—entropy increases only because the Big Bang started ridiculously ordered.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // ============================================================================
  // SUBFIELD 1: Demarcation, Confirmation & Induction (6 concepts)
  // ============================================================================
  {
    id: 'pos-verification-vs-falsification',
    name: 'Verificationism, Confirmation & Popperian Corroboration',
    tier: 'Basic',
    subfield: SF.demarcation,
    definition:
      'Logical positivists demarcated cognitively meaningful claims by empirical verifiability, whereas Popper demarcated empirical science from non-science by falsifiability and replaced inductive confirmation with strictly backward-looking corroboration.',
    intuitiveAnalogy:
      'Verification checks whether every seat in a stadium is occupied; falsification keeps one empty seat on the pitch waiting to prove a "fully booked" claim false.',
    mechanism:
      'Because universal generalizations apply across infinitely many instances, no finite set of observation reports verifies them or raises their inductive probability above zero in infinite domains; bold theories instead earn corroboration strictly by surviving severe, risky refutation attempts.',
    nuanceAndEdgeCases:
      'Popper did not brand unfalsifiable claims "meaningless" (unlike Carnap’s early verificationism), recognizing that metaphysical atomism can inspire future physics; furthermore, purely existential statements ("there exists a unicorn somewhere") are verifiable if spotted yet unfalsifiable.',
    argueAndTeachPlaybook:
      'Expose the common error of calling Popper a positivist: ask whether Popper thought metaphysics is meaningless gibberish (no) and whether "corroborated" means "probably true in the future" (no—strictly past test survival).',
    linkedConceptIds: [
      'pos-falsification',
      'pos-hempel-raven-nicod',
      'pos-verisimilitude-miller-tichy',
    ],
    linkedSuiteIds: ['epistemology', 'logic', 'recent-philosophy'],
    primarySource: 'Karl Popper, The Logic of Scientific Discovery (1934/1959), Chs. 1, 4, 10',
    recallAnchor:
      'Positivists drew the line between sense and nonsense (verification); Popper drew the line between science and non-science (falsification).',
  },
  {
    id: 'pos-hempel-raven-nicod',
    name: 'Nicod’s Criterion, Equivalence Condition & Raven Paradox',
    tier: 'Basic',
    subfield: SF.demarcation,
    definition:
      'Hempel’s confirmation paradox arises because combining Nicod’s Criterion (observing an F that is G confirms "All Fs are G") with the Equivalence Condition (confirming H confirms any logically equivalent H′) forces white shoes to confirm "All ravens are black."',
    intuitiveAnalogy:
      'Trying to prove every suspect in a small room is wearing a coat by inspecting millions of coatless mannequins in department stores across the globe.',
    mechanism:
      'Since "All ravens are black" is logically equivalent to its contrapositive "All non-black things are non-ravens," a white shoe satisfies non-black and non-raven, confirming the contrapositive by Nicod’s criterion and thus confirming the original universal claim via logical equivalence.',
    nuanceAndEdgeCases:
      'Goodman noted "indoor ornithology" works only by absurdly disproportionate priors; Bayesian solutions show a white shoe technically provides a non-zero yet astronomically tiny confirmation boost compared to finding a raven and checking its feathers, because non-black items vastly outnumber ravens.',
    argueAndTeachPlaybook:
      'Do not say contraposition fails in classical logic! Grant logical equivalence, then ask students whether Bayesian priors explain why searching white shoes is an epistemic waste compared to sampling ravens.',
    linkedConceptIds: [
      'pos-verification-vs-falsification',
      'pos-goodman-grue-entrenchment',
      'pos-bayesian-confirmation',
    ],
    linkedSuiteIds: ['logic', 'epistemology'],
    primarySource: 'Carl Hempel, "Studies in the Logic of Confirmation" (Mind, 1945)',
    recallAnchor:
      'Nicod + Equivalence = Indoor Ornithology; Bayes explains why the confirmation of a white shoe is real yet near zero.',
  },
  {
    id: 'pos-goodman-grue-entrenchment',
    name: 'Goodman’s New Riddle of Induction & Entrenchment',
    tier: 'Intermediate',
    subfield: SF.demarcation,
    definition:
      'Goodman demonstrated that purely syntactic rules of confirmation cannot explain why observed green emeralds confirm "All emeralds are green" rather than "All emeralds are grue" (green if examined before t, else blue), proposing linguistic entrenchment as the criterion of projectibility.',
    intuitiveAnalogy:
      'Two train lines run on identical tracks up to noon, then abruptly fork north and south; riding the shared morning segment cannot tell you which branch the train will take after lunch.',
    mechanism:
      'Before time t, every green emerald satisfies both "green" and "grue," generating equally sound formal confirmations yet opposite predictions after t; dismissing "grue" as temporally defined fails because in a grue/bleen primitive vocabulary, "green" itself requires a temporal definition.',
    nuanceAndEdgeCases:
      'Quine later grounded projectibility in innate evolutionary similarity spaces and natural kinds rather than mere linguistic habit ("entrenchment"), arguing that natural kinds carve causal joints that artificial time-indexed predicates miss.',
    argueAndTeachPlaybook:
      'Spring the standard mistake cleanly: clarify that "grue" does *not* describe emeralds changing color at time t—unexamined post-t emeralds simply *are* blue under the grue hypothesis.',
    linkedConceptIds: [
      'pos-hempel-raven-nicod',
      'pos-bayesian-confirmation',
      'pos-armstrong-bird-laws',
    ],
    linkedSuiteIds: ['epistemology', 'metaphysics', 'recent-philosophy'],
    primarySource: 'Nelson Goodman, Fact, Fiction, and Forecast (1955), Chs. 3–4',
    recallAnchor:
      'Grue doesn’t turn emeralds blue at midnight; it shows formal syntax is blind to which predicates project into the future.',
  },
  {
    id: 'pos-bayesian-confirmation',
    name: 'Bayesian Confirmation & the Problem of Old Evidence',
    tier: 'Advanced',
    subfield: SF.demarcation,
    definition:
      'Bayesianism models scientific confirmation as updating subjective or objective prior credences P(H) via Bayes’ theorem upon learning evidence E, yet runs into Glymour’s Problem of Old Evidence when E is already known with certainty before H is proposed.',
    intuitiveAnalogy:
      'Trying to measure how impressed a detective should be that a new suspect’s boots fit muddy footprints discovered a century earlier when the detective already assigns probability 1 to those footprints existing.',
    mechanism:
      'Under strict conditionalization, P(H|E) = P(H) * P(E|H) / P(E); if Mercury’s perihelion anomaly E was already known with P(E) = 1 before General Relativity (H) was formulated, then P(E|H) = 1 too, forcing P(H|E) = P(H) and yielding zero confirmation boost.',
    nuanceAndEdgeCases:
      'Bayesians respond either via counterfactual priors (what P(E) *would* have been before learning E, criticized by Earman as arbitrary) or via Garber’s logical-learning move: what newly gets confirmed is the logical discovery that H *entails* E, whose probability wasn’t yet 1.',
    argueAndTeachPlaybook:
      'Highlight why Einstein’s explanation of Mercury’s already-known orbit convinced physicists deeply even though naive Bayesian algebra freezes when P(E)=1.',
    linkedConceptIds: [
      'pos-hempel-raven-nicod',
      'pos-glymour-bootstrapping',
      'pos-predictivism-overfitting',
    ],
    linkedSuiteIds: ['epistemology', 'logic', 'cognitive-science'],
    primarySource: 'Clark Glymour, Theory and Evidence (1980), Ch. 3; John Earman, Bayes or Bust? (1992)',
    recallAnchor:
      'If P(E) = 1 already, Bayes freezes at zero boost—unless you update on discovering the logical entailment H ⊢ E.',
  },
  {
    id: 'pos-glymour-bootstrapping',
    name: 'Glymour’s Bootstrap Confirmation',
    tier: 'Expert',
    subfield: SF.demarcation,
    definition:
      'Glymour’s local-testing model shows how parts of a theory (auxiliary hypotheses) can be combined with observational data to compute values of theoretical quantities that selectively test distinct target hypotheses inside the same theory.',
    intuitiveAnalogy:
      'Using calibrated gas thermometers and pressure gauges—each relying on partial gas laws—to check whether a third relation (Boyle’s or Charles’s law) holds without assuming the entire theory all at once.',
    mechanism:
      'Rather than testing a whole theory holistically against bare observation or confronting global Bayes nets, bootstrapping maps observed quantities via subset hypotheses H_aux to yield theoretical values that either satisfy or refute target sub-hypothesis H_target.',
    nuanceAndEdgeCases:
      'Bootstrapping blocks Quine’s undifferentiated "everything faces experience as a corporate whole" by showing differential credit and blame inside physics, though critics note circularity worries if the auxiliary subset itself presupposes the contested claim.',
    argueAndTeachPlaybook:
      'Use Glymour to show students that Quinean holism is too blunt: physicists routinely pinpoint faulty sub-equations by routing data through independent auxiliary subsets.',
    linkedConceptIds: [
      'pos-duhem-quine',
      'pos-bayesian-confirmation',
      'pos-chang-epistemic-iteration',
    ],
    linkedSuiteIds: ['epistemology', 'logic'],
    primarySource: 'Clark Glymour, Theory and Evidence (1980), Ch. 5',
    recallAnchor:
      'Borrow part of the theory to calculate a theoretical number, then test a different part of the theory against it.',
  },
  {
    id: 'pos-predictivism-overfitting',
    name: 'Predictivism, Use-Novelty & Overfitting Prevention',
    tier: 'Advanced',
    subfield: SF.demarcation,
    definition:
      'Predictivism examines why predicting novel facts carries greater evidential weight than post-hoc accommodation; Hitchcock and Sober demystify this advantage statistically via model-selection guards against overfitting noise.',
    intuitiveAnalogy:
      'A high-degree polynomial curve can wiggle through every single past stock price point perfectly yet crash wildly tomorrow, whereas a clean trendline predicts tomorrow’s point accurately.',
    mechanism:
      'When parameters are tuned after observing dataset D, free parameters easily absorb random noise alongside signal (overfitting); under "use-novelty" (Worrall/Zahar) and AIC model selection (Hitchcock & Sober), predicting out-of-sample data rules out post-hoc parameter fudging.',
    nuanceAndEdgeCases:
      'Strict Bayesians argue temporal discovery order shouldn’t alter logical confirmation P(H|E); Hitchcock and Sober agree time itself isn’t magical, explaining that novel prediction acts as an *epistemic indicator* that the theorist didn’t overfit parameters to D.',
    argueAndTeachPlaybook:
      'Connect Zahar’s "use-novelty" (data not used to construct the theory) with machine-learning train/test splits so learners see predictivism as anti-overfitting discipline.',
    linkedConceptIds: [
      'pos-lakatos',
      'pos-bayesian-confirmation',
      'pos-weisberg-idealization',
    ],
    linkedSuiteIds: ['epistemology', 'philosophy-of-ai', 'emerging-philosophy'],
    primarySource: 'Elie Zahar (1973); Christopher Hitchcock & Elliott Sober (2004)',
    recallAnchor:
      'Novel prediction isn’t temporal magic—it is an anti-overfitting audit proving you captured signal rather than tuning noise.',
  },

  // ============================================================================
  // SUBFIELD 2: Holism, Underdetermination & Theory Change (6 concepts)
  // ============================================================================
  {
    id: 'pos-theory-ladenness',
    name: 'Theory-Ladenness of Observation & Conceptual Schemas',
    tier: 'Basic',
    subfield: SF.holism,
    definition:
      'Observation reports in science are never raw, theory-neutral sense-data; what researchers notice, categorize, and read off instruments is shaped by background concepts, expectations, and perceptual training.',
    intuitiveAnalogy:
      'Where a novice sees fuzzy grey blobs on an ultrasound or cloud-chamber photo, a trained radiologist or particle physicist immediately sees a mitral valve or pion decay track.',
    mechanism:
      'Hanson distinguished raw optical reception ("seeing") from epistemic recognition ("seeing-that"), while Kuhn integrated Gestalt psychology to argue that rival paradigms parse phenomenal arrays through incompatible conceptual taxonomies.',
    nuanceAndEdgeCases:
      'Theory-ladenness does not render observation hopelessly biased or incapable of refuting a theory: Fodor stressed encapsulated low-level vision (Müller-Lyer illusion persists despite knowledge), and experimental outputs regularly surprise the very theory used to build the instrument.',
    argueAndTeachPlaybook:
      'Check if a student conflates theory-ladenness with fabricating data: clarify that even if an electron microscope presupposes electron optics, a crystal lattice pattern can still violently overthrow your chemical hypothesis.',
    linkedConceptIds: [
      'pos-kuhn-paradigm',
      'pos-duhem-quine',
      'pos-feyerabend-counterinduction',
    ],
    linkedSuiteIds: ['epistemology', 'cognitive-science', 'phenomenology'],
    primarySource: 'N. R. Hanson, Patterns of Discovery (1958); Thomas Kuhn (1962), Ch. 10',
    recallAnchor:
      'Tycho and Kepler have the same eyes at dawn, yet one sees a rising sun and the other sees a rotating horizon.',
  },
  {
    id: 'pos-contrastive-underdetermination',
    name: 'Contrastive vs. Holistic Underdetermination',
    tier: 'Intermediate',
    subfield: SF.holism,
    definition:
      'Holistic (Duhem-Quine) underdetermination concerns which element inside a single theory-plus-auxiliaries bundle to revise after a failed test, whereas contrastive underdetermination claims empirically equivalent rival theories share identical observational consequences across all data.',
    intuitiveAnalogy:
      'Holistic: your car won’t start and you don’t know whether to replace the battery or the starter. Contrastive: two entirely different hidden engine blueprints produce identical dashboard readings forever.',
    mechanism:
      'Poincaré’s Euclidean-geometry-plus-universal-forces vs. non-Euclidean spacetime, or Newton with absolute rest velocity v = 0 vs. v = 100 km/s, illustrate how empirically equivalent competitors make identical observable predictions yet disagree on unobservable ontology.',
    nuanceAndEdgeCases:
      'Laudan and Leplin (1991) countered that empirical equivalence is theory-relative and temporary: auxiliary science advances (e.g., new microscopy or gravitational lensing) split previously equivalent rivals, and two empirically equivalent rivals needn’t enjoy equal explanatory confirmation.',
    argueAndTeachPlaybook:
      'Always ask which version of underdetermination an opponent means: Duhem-Quine holism is about *anomaly blame assignment*, while contrastive underdetermination is about *empirically indistinguishable total rivals*.',
    linkedConceptIds: [
      'pos-duhem-quine',
      'pos-stanford-unconceived',
      'pos-constructive-emp',
    ],
    linkedSuiteIds: ['epistemology', 'recent-philosophy', 'metaphysics'],
    primarySource: 'W. V. O. Quine (1975); Larry Laudan & Jarrett Leplin (1991)',
    recallAnchor:
      'Holistic = blame-assignment inside one web; Contrastive = choosing between observationally identical twin theories.',
  },
  {
    id: 'pos-normal-science-crisis',
    name: 'Normal Science, Anomaly Accumulation & Paradigm Crisis',
    tier: 'Basic',
    subfield: SF.holism,
    definition:
      'Kuhn argued that mature science depends on puzzle-solving consensus ("normal science") that resists hasty refutation until deep, stubborn anomalies accumulate into a crisis enabling paradigm replacement.',
    intuitiveAnalogy:
      'A chess grandmaster does not tear up the rulebook every time a tricky middle-game position stalls; only if the board geometry itself proves contradictory do players invent a new game.',
    mechanism:
      'A paradigm functions as a disciplinary matrix plus concrete problem-solving exemplars; normal scientists treat failures as challenges to their own ingenuity, which paradoxically yields the extreme experimental precision needed to detect anomalies too deep to absorb.',
    nuanceAndEdgeCases:
      'Kuhn denied that anomalies ever mathematically force a revolution; crisis involves proliferation of competing speculative variants, generational turnover, and shifting epistemic commitments, while normal science itself can later appear dogmatically conservative.',
    argueAndTeachPlaybook:
      'Explain Kuhn’s productive irony: Popper wanted permanent revolution, yet Kuhn showed *only* deep normal-science commitment builds detectors sensitive enough to uncover quantum or relativistic anomalies.',
    linkedConceptIds: [
      'pos-kuhn-paradigm',
      'pos-kuhn-epistemic-values',
      'pos-lakatos',
    ],
    linkedSuiteIds: ['epistemology', 'social-philosophy', 'recent-philosophy'],
    primarySource: 'Thomas S. Kuhn, The Structure of Scientific Revolutions (1962), Chs. 2–8',
    recallAnchor:
      'Dogmatic precision in normal science manufactures the anomalies that eventually break the paradigm.',
  },
  {
    id: 'pos-kuhn-epistemic-values',
    name: 'Kuhn’s Five Epistemic Values vs. Algorithmic Rules',
    tier: 'Intermediate',
    subfield: SF.holism,
    definition:
      'To rebut charges of irrationalism, Kuhn specified five shared epistemic values—accuracy, internal/external consistency, scope, simplicity, and fruitfulness—arguing they function as flexible values permitting rational disagreement rather than deterministic algorithms.',
    intuitiveAnalogy:
      'Two judges evaluating a diver agree on the official criteria—form, entry splash, and difficulty—yet diverge rationally when one weights difficulty slightly above splash.',
    mechanism:
      'During paradigm choice, values conflict (early Copernicus was simpler geometrically than Ptolemaic equants yet initially no more accurate, and inconsistent with Aristotelian physics), and individual weighting differences distribute scientific risk across the community until evidence settles.',
    nuanceAndEdgeCases:
      'Far from collapsing science into mob psychology, distributed disagreement over value weights prevents premature lock-in on a flawed newcomer or sterile attachment to an exhausted incumbent.',
    argueAndTeachPlaybook:
      'Distinguish *value* from *algorithm*: when an adversary claims Kuhn reduced science to pure politics, cite the 1977 five epistemic values essay explicitly.',
    linkedConceptIds: [
      'pos-kuhn-paradigm',
      'pos-normal-science-crisis',
      'pos-longino-contextual-emp',
    ],
    linkedSuiteIds: ['epistemology', 'axiology', 'social-philosophy'],
    primarySource: 'Thomas S. Kuhn, "Objectivity, Value Judgment, and Theory Choice" (1977)',
    recallAnchor:
      'Accuracy, Consistency, Scope, Simplicity, Fruitfulness: shared values guide choice without forcing identical tallies.',
  },
  {
    id: 'pos-feyerabend-counterinduction',
    name: 'Feyerabend’s Epistemological Anarchism & Counter-Induction',
    tier: 'Intermediate',
    subfield: SF.holism,
    definition:
      'Feyerabend argued that no single methodological rule governs all progressive science; breakthroughs often require "counter-induction"—inventing theories inconsistent with accepted facts or theories to expose hidden perceptual prejudices.',
    intuitiveAnalogy:
      'To test whether your prescription glasses distort straight lines, staring harder through the same glasses fails—you must temporarily put on an opposite lens to notice the distortion.',
    mechanism:
      'In his reconstruction of Galileo’s telescope and tower arguments, Feyerabend showed that accepted everyday facts (stones dropping straight down) actually refuted heliocentrism until Galileo introduced counter-inductive kinematical hypotheses ("natural interpretations") and imperfect optical instruments.',
    nuanceAndEdgeCases:
      'Feyerabend’s "anything goes" was a sarcastic *reductio* aimed at universalist methodologists, not an endorsement of medical malpractice; he advocated *methodological pluralism* ("proliferation of theories") alongside democratic oversight of science.',
    argueAndTeachPlaybook:
      'Never caricature Feyerabend as anti-reason: show his genuine epistemological insight that you sometimes cannot discover the hidden flaws of a dominant theory without building an inconsistent rival.',
    linkedConceptIds: [
      'pos-theory-ladenness',
      'pos-kuhn-paradigm',
      'pos-chang-scientific-pluralism',
    ],
    linkedSuiteIds: ['epistemology', 'political-philosophy', 'social-philosophy'],
    primarySource: 'Paul Feyerabend, Against Method (1975), Chs. 1–7',
    recallAnchor:
      'Counter-induction: invent a rival that clashes with "accepted facts" to uncover the hidden theory inside those facts.',
  },
  {
    id: 'pos-verisimilitude-miller-tichy',
    name: 'Popperian Verisimilitude & the Miller-Tichý Collapse',
    tier: 'Expert',
    subfield: SF.holism,
    definition:
      'Popper defined verisimilitude (truth-likeness) via subset comparisons of true and false deductive consequences, until Miller and Tichý proved in 1974 that no strictly false theory can ever be closer to the truth than another under that definition.',
    intuitiveAnalogy:
      'Comparing two slightly wrong maps by demanding the better map share every true road of the worse map plus more, and every error of the better map be included in the worse—whenever one fixes an error, it introduces a new false consequence alongside.',
    mechanism:
      'If theory B is false, it entails some falsehood f; if B adds a new truth t not in false theory A, then the conjunction t ∧ f (or ¬t → f-like combinations) produces a falsehood not in A, violating Popper’s requirement that B’s falsity content be a strict subset of A’s falsity content.',
    nuanceAndEdgeCases:
      'Tichý and Ilkka Niiniluoto repaired verisimilitude using Hintikka’s constituent state-descriptions and distance metrics over possible worlds: a false claim ("there are 7 planets" when there are 8) is measurably closer in world-distance to truth than "there are 100 planets."',
    argueAndTeachPlaybook:
      'Walk through a concrete conjunction trick (if B gets temperature 20°C closer than A yet predicts both temp and pressure slightly off, logical closure couples true claims with false ones) to make the 1974 theorem intuitive.',
    linkedConceptIds: [
      'pos-falsification',
      'pos-verification-vs-falsification',
      'pos-selective-realism-psillos',
    ],
    linkedSuiteIds: ['logic', 'epistemology', 'metaphysics'],
    primarySource: 'Karl Popper (1963); David Miller (1974); Pavel Tichý (1974); Ilkka Niiniluoto (1987)',
    recallAnchor:
      'Popper’s subset rule collapsed for any two false theories; Tichý & Niiniluoto rescued truth-likeness via state-space distance.',
  },

  // ============================================================================
  // SUBFIELD 3: Scientific Realism, Anti-Realism & Structuralism (6 concepts)
  // ============================================================================
  {
    id: 'pos-no-miracles-ibe',
    name: 'Putnam’s No-Miracles Argument & Inference to the Best Explanation',
    tier: 'Basic',
    subfield: SF.realism,
    definition:
      'Putnam and Boyd defend scientific realism via Inference to the Best Explanation (IBE): the approximate truth and genuine reference of mature theoretical terms is the best—indeed only non-miraculous—explanation for science’s novel predictive and technological success.',
    intuitiveAnalogy:
      'If a master key opens fifty intricate locked safes designed independently, inferring the key genuinely matches the internal tumblers beats claiming it succeeded by pure cosmic coincidence.',
    mechanism:
      'Rather than justifying realism by one isolated experiment, Boyd and Putnam treat scientific realism itself as an empirical-abductive hypothesis explaining why theory-guided methodology reliably generates true predictions and experimental control.',
    nuanceAndEdgeCases:
      'Laudan and Fine object that using IBE to defend realism begs the question against anti-realists who reject IBE for unobservables in the first place, while Howson notes NMA commits the base-rate fallacy unless prior probabilities for true theories aren’t tiny.',
    argueAndTeachPlaybook:
      'Make students test the circularity charge directly: why does van Fraassen call No-Miracles circular while Boyd sees legitimate naturalistic self-support?',
    linkedConceptIds: [
      'pos-constructive-emp',
      'pos-pessimistic-meta-induction',
      'pos-selective-realism-psillos',
    ],
    linkedSuiteIds: ['epistemology', 'metaphysics'],
    primarySource: 'Hilary Putnam, Mathematics, Matter and Method (1975); Richard Boyd (1983)',
    recallAnchor:
      'NMA = IBE applied to science itself: approximate truth explains empirical success without invoking cosmic miracles.',
  },
  {
    id: 'pos-pessimistic-meta-induction',
    name: 'Laudan’s Pessimistic Meta-Induction',
    tier: 'Intermediate',
    subfield: SF.realism,
    definition:
      'Larry Laudan attacked convergent realism by assembling a historical roster of once-successful theories (caloric, phlogiston, luminiferous ether, humoral medicine) whose central theoretical entities we now judge nonexistent, inferring our current theories likely fail similarly.',
    intuitiveAnalogy:
      'If ten consecutive tenants who insisted their compass pointed to hidden gold were all chasing iron pyrite, you shouldn’t bet the house that the eleventh tenant’s compass finally points to real gold.',
    mechanism:
      'Realists claim success reliably indicates reference and approximate truth; Laudan counters with historical counterexamples of non-referring successful theories to break the empirical link between predictive utility and ontological reference.',
    nuanceAndEdgeCases:
      'Realists challenge Laudan on three fronts: (1) tightening "success" to *novel predictive* success knocks out humoral medicine and crystalline spheres; (2) selective realists preserve *working posits*; (3) sampling past failed theories may distort base rates relative to today’s exponentially larger evidence.',
    argueAndTeachPlaybook:
      'Never reduce PMI to "scientists were wrong sometimes": insist it specifically targets *empirically successful* past theories whose *central terms failed to refer*.',
    linkedConceptIds: [
      'pos-no-miracles-ibe',
      'pos-selective-realism-psillos',
      'pos-stanford-unconceived',
    ],
    linkedSuiteIds: ['epistemology', 'recent-philosophy'],
    primarySource: 'Larry Laudan, "A Confutation of Convergent Realism" (Philosophy of Science, 1981)',
    recallAnchor:
      'Laudan’s weapon isn’t mere past error—it’s past *empirical success* paired with *non-referring entities*.',
  },
  {
    id: 'pos-selective-realism-psillos',
    name: 'Psillos’s Divide et Impera Selective Realism',
    tier: 'Advanced',
    subfield: SF.realism,
    definition:
      'Stathis Psillos counters Laudan’s Pessimistic Meta-Induction by dividing a past theory’s posits into *working posits* genuinely essential to its novel predictive success and *idle posits* dispensable to those derivations.',
    intuitiveAnalogy:
      'An antique mechanical clock kept accurate time because of its escapement gear ratios, even though the clockmaker carved decorative angels believing angels pushed the hands—discarding the angels preserves the gears.',
    mechanism:
      'Examining caloric heat theory (Laplace’s prediction of the speed of sound in air; Carnot’s cycle), Psillos argues the working mathematical and thermodynamic principles survived into modern physics while the ontological picture of caloric as an indestructible fluid was never genuinely required for those predictions.',
    nuanceAndEdgeCases:
      'Stanford objects that Psillos uses unfair hindsight: historical physicists couldn’t reliably separate working from idle posits in real time without already knowing which theory succeeded later.',
    argueAndTeachPlaybook:
      'Press Stanford’s hindsight objection in debate: ask whether *divide et impera* protects today’s Standard Model or only lets us curate yesterday’s corpses retroactively.',
    linkedConceptIds: [
      'pos-pessimistic-meta-induction',
      'pos-structural-realism',
      'pos-stanford-unconceived',
    ],
    linkedSuiteIds: ['epistemology', 'metaphysics'],
    primarySource: 'Stathis Psillos, Scientific Realism: How Science Tracks Truth (1999), Chs. 5–6',
    recallAnchor:
      'Divide and conquer past theories: only commit realist belief to the *working posits* that actually pulled the predictive weight.',
  },
  {
    id: 'pos-entity-realism-hacking',
    name: 'Hacking’s Experimental Entity Realism',
    tier: 'Basic',
    subfield: SF.realism,
    definition:
      'Ian Hacking argues we should be realists about unobservable entities we routinely manipulate as reliable laboratory tools ("if you can spray them, then they are real") even while staying agnostic or skeptical about overarching abstract theories.',
    intuitiveAnalogy:
      'You may not trust any high-level automotive thermodynamics textbook to be literally final, yet when you steer a car by turning the steering column, you know the steering linkage is real.',
    mechanism:
      'Using Fairbank’s superconducting niobium sphere experiment that sprayed positrons and electrons to alter electric charge, Hacking grounds ontology in causal intervention ("intervening") rather than detached representational truth ("representing").',
    nuanceAndEdgeCases:
      'Critics (Resnik, Chakravartty) point out you cannot know *what* you are spraying (an electron vs. a misidentified ion) without relying on low-level theoretical causal properties, eroding a clean divorce between entities and theories.',
    argueAndTeachPlaybook:
      'Contrast Hacking with van Fraassen: both distrust sweeping theoretical metaphysics, yet Hacking breaks past the naked-eye boundary whenever experimentalists harness an unobservable entity as a tool.',
    linkedConceptIds: [
      'pos-constructive-emp',
      'pos-semirealism-newman',
      'pos-cartwright-dappled-laws',
    ],
    linkedSuiteIds: ['philosophy-of-technology', 'epistemology', 'metaphysics'],
    primarySource: 'Ian Hacking, Representing and Intervening (1983), Ch. 16',
    recallAnchor:
      'Don’t trust grand equations to last forever; trust the electrons you aim like a paintbrush to manipulate other targets.',
  },
  {
    id: 'pos-stanford-unconceived',
    name: 'Stanford’s Problem of Unconceived Alternatives & Bad Lot',
    tier: 'Advanced',
    subfield: SF.realism,
    definition:
      'Van Fraassen’s Bad Lot argument challenges IBE for lacking assurance that truth sits inside our current menu of theories; Kyle Stanford bolsters this with historical evidence that even brilliant past scientists repeatedly overlooked superior unconceived alternatives.',
    intuitiveAnalogy:
      'Picking the tallest person in a single tiny village doesn’t mean you’ve found the tallest person on Earth if entire continents remain unexplored.',
    mechanism:
      'Tracking evolutionary inheritance (Darwin’s pangenesis, Galton, Weismann) and physics, Stanford shows historical communities repeatedly had well-confirmed best available theories while missing radically different alternatives matching or exceeding the same data—giving us inductive grounds to expect unconceived rivals today.',
    nuanceAndEdgeCases:
      'Stanford proposes "epistemic instrumentalism" rather than semantic anti-realism: use best theories pragmatically without believing their ontologies capture final reality; realists reply that modern collaborative science explores theory-space far more exhaustively than 19th-century solo naturalists.',
    argueAndTeachPlaybook:
      'Highlight how Stanford updates Laudan: even if Psillos saves old equations, *unconceived alternatives* still defeat the eliminative step from "best we thought of" to "literally true."',
    linkedConceptIds: [
      'pos-constructive-emp',
      'pos-pessimistic-meta-induction',
      'pos-contrastive-underdetermination',
    ],
    linkedSuiteIds: ['epistemology', 'recent-philosophy'],
    primarySource: 'Bas van Fraassen, Laws and Symmetry (1989); P. Kyle Stanford, Exceeding Our Grasp (2006)',
    recallAnchor:
      'Winning a beauty contest among theories we happened to think of proves nothing if the real winner wasn’t in the room.',
  },
  {
    id: 'pos-semirealism-newman',
    name: 'Chakravartty’s Semirealism & Newman’s Triviality Objection',
    tier: 'Expert',
    subfield: SF.realism,
    definition:
      'Newman’s objection proves that purely formal structuralism collapses into a trivial claim about set cardinality, prompting structural realists to add modal/causal constraints and Chakravartty’s Semirealism to anchor structural relations in causally detected properties.',
    intuitiveAnalogy:
      'Saying "somewhere in this town there exists a friendship graph matching this pattern" says nothing substantive if any random set of 100 people mathematically admits that abstract graph—you must specify *physical causal* relations.',
    mechanism:
      'When Bertrand Russell (and later Ramsey-sentence ESR) claimed we know only the abstract relational structure of the unobservable world, M. H. A. Newman proved in 1928 that for *any* set of the right cardinality, pure set theory guarantees some relation realizes the structure; Chakravartty solves both entity-theory tensions and Newman’s triviality by committing to *detection properties* (causal properties linked in mathematical equations) while leaving *auxiliary properties* open.',
    nuanceAndEdgeCases:
      'Worrall and Zahar (2001) resist Newman’s objection by insisting observational predicates remain un-Ramsified and theoretical relations are restricted to *physical/natural* relations; OSR invokes primitive physical *modal* structure instead of set-theoretic extensions.',
    argueAndTeachPlaybook:
      'Show how Semirealism sits cleanly at the intersection of Hacking (causal detection) and Worrall (mathematical equations), beating Newman’s cardinality triviality without bloated metaphysics.',
    linkedConceptIds: [
      'pos-structural-realism',
      'pos-entity-realism-hacking',
      'pos-selective-realism-psillos',
    ],
    linkedSuiteIds: ['metaphysics', 'logic', 'epistemology'],
    primarySource: 'M. H. A. Newman (1928); Anjan Chakravartty, A Metaphysics for Scientific Realism (2007)',
    recallAnchor:
      'Pure set-theoretic structure is trivially free for any cardinality; anchor equations in physical causal detection properties.',
  },

  // ============================================================================
  // SUBFIELD 4: Laws, Causation & Scientific Explanation (6 concepts)
  // ============================================================================
  {
    id: 'pos-dn-asymmetry-relevance',
    name: 'D-N Counterexamples: Causal Asymmetry & Relevance',
    tier: 'Basic',
    subfield: SF.laws,
    definition:
      'Counterexamples like Bromberger’s flagpole shadow and Salmon’s hexed table salt show Hempel’s Deductive-Nomological conditions are insufficient for genuine explanation because valid law-based deductions ignore causal direction and explanatory relevance.',
    intuitiveAnalogy:
      'Reversing a movie of a falling vase obeys mechanics equations backwards, yet the shards on the floor don’t explain why the intact vase sat on the shelf.',
    mechanism:
      'From shadow length, solar elevation, and rectilinear optics, one can deductively derive a flagpole’s height just as soundly as deriving shadow length from height—yet only height + sun explains the shadow; similarly, deriving that "hexed salt dissolves" from a true universal premise violates explanatory relevance.',
    nuanceAndEdgeCases:
      'Hempel’s Inductive-Statistical (I-S) model for probabilistic phenomena faces parallel relevance flaws (explaining syphilis paresis with low probability) and requires the Requirement of Maximal Specificity.',
    argueAndTeachPlaybook:
      'Always pair the flagpole (asymmetry) with hexed salt or male birth-control pills (irrelevance) so students see D-N fails two *distinct* criteria.',
    linkedConceptIds: [
      'pos-hempel-dn',
      'pos-salmon-causal-mechanical',
      'pos-woodward-interventionism',
    ],
    linkedSuiteIds: ['logic', 'epistemology', 'metaphysics'],
    primarySource: 'Carl Hempel (1965); Sylvan Bromberger (1966); Wesley Salmon (1971)',
    recallAnchor:
      'Deduction runs both ways (flagpole ↔ shadow) and drags along irrelevant baggage (hexed salt); causal explanation runs one relevant way.',
  },
  {
    id: 'pos-salmon-causal-mechanical',
    name: 'Salmon’s Causal-Mechanical & Mark-Transmission Model',
    tier: 'Intermediate',
    subfield: SF.laws,
    definition:
      'Wesley Salmon replaced Hempel’s inferential account with an ontic causal-mechanical model that explains phenomena by tracing real spatiotemporal causal processes (capable of transmitting marks or conserved quantities) and their causal interactions.',
    intuitiveAnalogy:
      'Scuffing chalk onto a billiard ball stays with the ball down the table (causal process), whereas placing red cellophane over one spot on a wall doesn’t keep a sweeping spotlight red ten feet farther along (pseudo-process).',
    mechanism:
      'Building on Reichenbach’s mark method and later Phil Dowe’s Conserved Quantity (CQ) theory, Salmon defines genuine causal interactions as intersections of worldlines that exchange conserved physical quantities (momentum, energy, charge), neatly ruling out shadows and sweeping light spots.',
    nuanceAndEdgeCases:
      'Critics object that Dowe/Salmon’s physics-level conserved quantities struggle with causation by *omission/absence* (failing to water a plant kills it without transferring energy) and high-level macro-explanations where tracking individual micro-worldlines obscures the causal pattern.',
    argueAndTeachPlaybook:
      'Contrast Salmon’s mark-transmission/CQ theory with Woodward’s interventionism on causation by omission (absence of insulin causing hyperglycemia).',
    linkedConceptIds: [
      'pos-dn-asymmetry-relevance',
      'pos-woodward-interventionism',
      'pos-kitcher-unification',
    ],
    linkedSuiteIds: ['metaphysics', 'neurophilosophy', 'cognitive-science'],
    primarySource: 'Wesley C. Salmon, Scientific Explanation and the Causal Structure of the World (1984); Phil Dowe (2000)',
    recallAnchor:
      'Baseballs transmit chalk marks and momentum; sweeping shadows are fast pseudo-processes transferring nothing.',
  },
  {
    id: 'pos-kitcher-unification',
    name: 'Kitcher’s Explanatory Unification & Argument Patterns',
    tier: 'Intermediate',
    subfield: SF.laws,
    definition:
      'Philip Kitcher models scientific explanation globally rather than event-by-event: an explanation succeeds by embedding diverse phenomena inside a maximally unified "explanatory store" built from the smallest number of stringent argument patterns.',
    intuitiveAnalogy:
      'Instead of memorizing separate recipes for falling apples, ocean tides, comet paths, and planetary ellipses, Newton derives all four from a single gravitational schema.',
    mechanism:
      'Following Michael Friedman, Kitcher formalizes schematic argument structures with filling instructions; science maximizes unification by minimizing the number of independent schematic patterns needed to derive the largest number of empirical conclusions.',
    nuanceAndEdgeCases:
      'Critics note unification still struggles with explanatory asymmetry unless causal constraints are smuggled in, since one could in principle unify optics backwards from shadow lengths to heights without increasing schema count.',
    argueAndTeachPlaybook:
      'Use the causal vs. unification debate to show that explanation has two deep ideals—local mechanistic difference-making (Salmon/Woodward) and global theoretical compression (Kitcher).',
    linkedConceptIds: [
      'pos-hempel-dn',
      'pos-salmon-causal-mechanical',
      'pos-kitcher-well-ordered-science',
    ],
    linkedSuiteIds: ['logic', 'epistemology'],
    primarySource: 'Philip Kitcher, "Explanatory Unification and the Causal Structure of the World" (1989)',
    recallAnchor:
      'Explanation is global cognitive compression: derive the maximum phenomena from the fewest stringent argument patterns.',
  },
  {
    id: 'pos-woodward-interventionism',
    name: 'Woodward’s Interventionist Causation & Invariance',
    tier: 'Advanced',
    subfield: SF.laws,
    definition:
      'James Woodward analyzes causation and explanation via counterfactual manipulability: X causally explains Y iff an ideal, surgical intervention on X systematically changes Y under a generalization invariant across some range of interventions.',
    intuitiveAnalogy:
      'A thermostat wire is a causal lever for room temperature if clipping or adjusting only the thermostat changes room temperature, whereas painting a mercury thermometer at 90°F leaves the room cold.',
    mechanism:
      'An ideal intervention I acts as an unconfounded exogenous switch setting X’s value cleanly without directly influencing Y or any third common cause; explanatory generalizations need not be universal exceptionless laws—they only need localized *invariance* supporting "what-if-things-had-been-different" answers.',
    nuanceAndEdgeCases:
      'Critics note interventionism uses causal notions ("intervention") in its definition, making it non-reductive (circular if meant as reductive metaphysics, though illuminating conceptually), and struggles with cosmological systems where interventions are physically impossible.',
    argueAndTeachPlaybook:
      'Show why special sciences (neuroscience, economics, ecology) love Woodward: you don’t need exceptionless fundamental laws to have rock-solid causal explanations—you need invariant intervention handles.',
    linkedConceptIds: [
      'pos-dn-asymmetry-relevance',
      'pos-salmon-causal-mechanical',
      'pos-beatty-contingency-biology',
    ],
    linkedSuiteIds: ['neurophilosophy', 'cognitive-science', 'metaphysics'],
    primarySource: 'James Woodward, Making Things Happen: A Theory of Causal Explanation (2003)',
    recallAnchor:
      'Causation = handle for surgical intervention; explanation = answering what-if-things-had-been-different via invariant links.',
  },
  {
    id: 'pos-humean-best-systems',
    name: 'Lewis’s Mill-Ramsey-Lewis Best Systems Account of Laws',
    tier: 'Expert',
    subfield: SF.laws,
    definition:
      'David Lewis’s Humean Supervenience reduces laws of nature to the axioms of the deductive systematization of all actual local matters of fact that best balances simplicity against informational strength.',
    intuitiveAnalogy:
      'Laws aren’t cosmic traffic cops forcing cars to obey; they are the sleekest executive summary written by an omniscient statistician reviewing the entire completed filmstrip of history.',
    mechanism:
      'Building on Mill and Ramsey, Lewis treats the universe as a vast mosaic of intrinsic categorical local properties across spacetime; competing true axiomatic summaries trade simplicity (short axioms) against strength (ruling out unactualized worlds), and nature’s laws are simply the theorems of the winning Best System.',
    nuanceAndEdgeCases:
      'Critics (Armstrong, Carroll, Maudlin) charge BSA with inverting explanation—in physics, laws explain why regularities occur rather than merely summarizing them—and with making lawhood depend arbitrarily on human standards of simplicity unless restricted to perfectly natural predicates.',
    argueAndTeachPlaybook:
      'Ask students: "If the entire universe held just one solitary particle moving inertially forever, could Newton’s First Law still differ from an arbitrary trajectory law?" (Carroll’s mirror-universe objection against Humeanism).',
    linkedConceptIds: [
      'pos-armstrong-bird-laws',
      'pos-woodward-interventionism',
      'pos-goodman-grue-entrenchment',
    ],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy', 'logic'],
    primarySource: 'David Lewis, Counterfactuals (1973), §3.3; "Humean Supervenience Debugged" (1994)',
    recallAnchor:
      'No governing cosmic glue: laws are just the simplest, strongest summary axioms of the actual Humean mosaic.',
  },
  {
    id: 'pos-armstrong-bird-laws',
    name: 'Armstrong’s Universals vs. Bird’s Dispositional Essentialism',
    tier: 'Expert',
    subfield: SF.laws,
    definition:
      'Anti-Humean accounts treat laws as non-reductive metaphysical realities—either contingent second-order necessitation relations between universals (Armstrong) or metaphysically necessary consequences of essentially dispositional properties (Bird).',
    intuitiveAnalogy:
      'For Armstrong, two inert properties F and G get married by an external contingent law-tie N(F,G); for Bird, electric charge inherently *contains* its repulsive power like a key’s shape inherently fits its lock.',
    mechanism:
      'Armstrong’s N(F,G) grounds *governing* power and supports counterfactuals while keeping laws metaphysically contingent; Bird objects that N(F,G) leaves unexplained *how* an abstract relation forces concrete particulars ("the inference problem"), arguing instead that fundamental properties have dispositional essences making laws metaphysically necessary across all worlds containing those properties.',
    nuanceAndEdgeCases:
      'Bird’s Dispositional Essentialism faces challenges with structural conservation laws (energy conservation, least action) and pure symmetries (Lorentz invariance) that do not seem to be local dispositional powers of particles.',
    argueAndTeachPlaybook:
      'Compare the three-way triangle on modality of laws: Lewis (reductive, contingent), Armstrong (governing universal, contingent), Bird (dispositional essence, metaphysically necessary).',
    linkedConceptIds: [
      'pos-humean-best-systems',
      'pos-semirealism-newman',
      'pos-cartwright-dappled-laws',
    ],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy'],
    primarySource: 'D. M. Armstrong, What Is a Law of Nature? (1983); Alexander Bird, Nature’s Metaphysics (2007)',
    recallAnchor:
      'Armstrong adds contingent governing ties between categorical properties; Bird builds laws directly into dispositional essences.',
  },

  // ============================================================================
  // SUBFIELD 5: Models, Idealization & Measurement (5 concepts)
  // ============================================================================
  {
    id: 'pos-syntactic-vs-semantic',
    name: 'Syntactic Received View vs. Semantic Model-Based Theories',
    tier: 'Intermediate',
    subfield: SF.models,
    definition:
      'Logical empiricism’s syntactic view equated scientific theories with axiomatic sentences in first-order logic tied to observation via correspondence rules, whereas the semantic view identifies theories with families of non-linguistic mathematical models.',
    intuitiveAnalogy:
      'The syntactic view treats a building as a specific English blueprint written in prose; the semantic view treats it as the geometric 3D architecture itself regardless of whether the blueprint is drawn in French or vector math.',
    mechanism:
      'Suppes, van Fraassen, and Giere showed that Newtonian mechanics remains identical across Cartesian, Lagrangian, or Hamiltonian formulations because all express the same class of state-space trajectories (models) mapped to real systems via isomorphism or similarity.',
    nuanceAndEdgeCases:
      'Pragmatic critics (Winther, Halvorson) note pure set-theoretic structures still require linguistic interpretation to specify what physical parameters the axes represent, motivating hybrid model-and-language views.',
    argueAndTeachPlaybook:
      'Defuse the terminology trap upfront: in philosophy of science, "semantic" comes from Tarskian *model theory* (structures satisfying axioms), NOT natural-language word definitions.',
    linkedConceptIds: [
      'pos-models-as-mediators',
      'pos-constructive-emp',
      'pos-weisberg-idealization',
    ],
    linkedSuiteIds: ['logic', 'metaphysics', 'cognitive-science'],
    primarySource: 'Patrick Suppes (1960); Bas van Fraassen (1980), Ch. 3; Ronald Giere (1988)',
    recallAnchor:
      'The syntactic view asks what sentences you write; the semantic view asks what state-space models the theory defines.',
  },
  {
    id: 'pos-models-as-mediators',
    name: 'Models as Autonomous Mediators (Morgan & Morrison)',
    tier: 'Intermediate',
    subfield: SF.models,
    definition:
      'Against seeing models as mere deductive consequences of high theory, Morgan and Morrison show that scientific models are built partly from theory, partly from data, and partly from extra approximations—acting as autonomous investigative instruments.',
    intuitiveAnalogy:
      'A wind-tunnel wing prototype isn’t just an illustration of Navier-Stokes equations nor a raw photograph of an airplane; you actively manipulate the prototype to learn things neither pure equations nor full planes reveal alone.',
    mechanism:
      'Because constructing models (like Prandtl’s boundary-layer model or the Phillips hydraulic economic machine) requires outside stories, approximations, and local boundary tricks not contained in fundamental theory, researchers learn *by constructing and manipulating* the model itself.',
    nuanceAndEdgeCases:
      'Debates continue over whether targetless or fictional models (Frigg’s fictionalism vs. Giere’s similarity) genuinely represent the world or serve primarily as inferential props in the scientist’s imagination.',
    argueAndTeachPlaybook:
      'Remind students that high theory rarely applies to concrete bridges or economies without a custom-engineered mediating model bridging the gap.',
    linkedConceptIds: [
      'pos-syntactic-vs-semantic',
      'pos-cartwright-dappled-laws',
      'pos-weisberg-idealization',
    ],
    linkedSuiteIds: ['philosophy-of-technology', 'cognitive-science'],
    primarySource: 'Mary S. Morgan & Margaret Morrison (eds.), Models as Mediators (1999)',
    recallAnchor:
      'Models aren’t passive derivations from theory—they are semi-autonomous tools we build and probe to bridge theory and data.',
  },
  {
    id: 'pos-cartwright-dappled-laws',
    name: 'Cartwright’s Nomological Machines & Dappled World',
    tier: 'Advanced',
    subfield: SF.models,
    definition:
      'Nancy Cartwright argues that fundamental physics laws are strictly false of unshielded reality ("the laws of physics lie"); universal regularities appear only inside shielded "nomological machines" powered by patchwork causal capacities.',
    intuitiveAnalogy:
      'Newton’s law of universal gravitation predicts clean ellipses in space, yet cannot by itself predict the erratic flutter of a $1000 bill dropped from St. Stephen’s tower.',
    mechanism:
      'Separating theoretical generality from factual truth, Cartwright holds that fundamental equations describe isolated causal capacities (what gravity *would* do alone) that hold literally only inside engineered or naturally shielded setups (nomological machines like lasers or orbital pairs), yielding a "dappled" patchwork world rather than a single pyramidal rulebook.',
    nuanceAndEdgeCases:
      'Realist critics (Earman, Roberts) argue Cartwright conflates *individual force laws* with *total resultant vector laws* or forgets that combining fundamental laws explains complex messy systems without making the component laws "lies."',
    argueAndTeachPlaybook:
      'Clarify that Cartwright is *not* anti-science or accusing physicists of fraud: she is a realist about causal *capacities* and localized *phenomenological models* while doubting universal fundamentalist coverage.',
    linkedConceptIds: [
      'pos-entity-realism-hacking',
      'pos-models-as-mediators',
      'pos-armstrong-bird-laws',
    ],
    linkedSuiteIds: ['philosophy-of-technology', 'metaphysics'],
    primarySource: 'Nancy Cartwright, How the Laws of Physics Lie (1983); The Dappled World (1999)',
    recallAnchor:
      'Clean universal laws live inside shielded nomological machines; outside the lab, we navigate a dappled patchwork of capacities.',
  },
  {
    id: 'pos-weisberg-idealization',
    name: 'Weisberg’s Taxonomy of Idealization & Model Robustness',
    tier: 'Advanced',
    subfield: SF.models,
    definition:
      'Michael Weisberg distinguishes Galilean, minimalist, and multiple-models idealization, showing how deliberate false assumptions simplify tracking and how robustness analysis detects true causal signals surviving across rival idealizations.',
    intuitiveAnalogy:
      'If three maps made by different cartographers using completely different projection distortions all show the same mountain pass, that pass is a real feature rather than a drawing artifact.',
    mechanism:
      'Because no single model can simultaneously maximize generality, realism, and precision (Levins’s tradeoff), scientists deploy *multiple-models idealization* (climate ensembles) and run *robustness analysis* (checking whether Volterra’s ecological predation principle holds across varied functional assumptions).',
    nuanceAndEdgeCases:
      'Orzack and Sober warned that robustness across a shared family of flawed models proves little if all tested models inherit the same hidden false assumption—forcing robustness checks to be paired with independent empirical testing.',
    argueAndTeachPlaybook:
      'Pair Weisberg’s three idealizations with climate-ensemble modeling so learners see why having *multiple incompatible models* is a strength, not a failure.',
    linkedConceptIds: [
      'pos-models-as-mediators',
      'pos-syntactic-vs-semantic',
      'pos-predictivism-overfitting',
    ],
    linkedSuiteIds: ['philosophy-of-ai', 'emerging-philosophy'],
    primarySource: 'Michael Weisberg, Simulation and Similarity (2013), Chs. 6–9',
    recallAnchor:
      'False assumptions aren’t sloppy science; robustness across distinct idealizations isolates real causal cores from model artifacts.',
  },
  {
    id: 'pos-chang-epistemic-iteration',
    name: 'Chang’s Epistemic Iteration & Coherence in Measurement',
    tier: 'Expert',
    subfield: SF.models,
    definition:
      'Hasok Chang solves the circularity paradox of measurement ("how validate a thermometer without already knowing true temperature?") through epistemic iteration—progressive self-correction starting from fallible provisional conventions.',
    intuitiveAnalogy:
      'Rebuilding a wooden boat plank by plank while already out at sea ("Neurath’s boat"): each repaired plank supports replacing the next rotten plank more accurately.',
    mechanism:
      'Using 18th–19th-century thermometry (fixed boiling points, mercury vs. air expansion, Regnault’s comparability experiments, and Kelvin’s absolute scale), Chang shows how scientists affirm provisional standards, generate empirical inconsistencies, and use coherent iterative cycles to revise both instruments and theoretical concepts simultaneously.',
    nuanceAndEdgeCases:
      'Epistemic iteration rejects Cartesian infallibility without lapsing into coherentist detachment from reality, because material experimental resistances constantly constrain which iterative refinements preserve operational coherence.',
    argueAndTeachPlaybook:
      'Ask how Regnault broke circularity in mercury thermometry without circular metaphysics: by checking whether *different* thermometer designs agreed with each other across temperatures ("comparability").',
    linkedConceptIds: [
      'pos-glymour-bootstrapping',
      'pos-chang-scientific-pluralism',
      'pos-models-as-mediators',
    ],
    linkedSuiteIds: ['epistemology', 'philosophy-of-technology'],
    primarySource: 'Hasok Chang, Inventing Temperature: Measurement and Scientific Progress (2004)',
    recallAnchor:
      'Start with a fallible provisional rule, test material consistency, and iterate upward toward precision without circular foundations.',
  },

  // ============================================================================
  // SUBFIELD 6: Social Epistemology, Values & Pluralism (5 concepts)
  // ============================================================================
  {
    id: 'pos-longino-contextual-emp',
    name: 'Longino’s Contextual Empiricism & Transformative Criticism',
    tier: 'Intermediate',
    subfield: SF.social,
    definition:
      'Helen Longino argues that because background assumptions always mediate between raw data and theory confirmation, scientific objectivity depends not on solitary unbiased minds but on community-level norms of transformative criticism.',
    intuitiveAnalogy:
      'One proofreader misses her own typos; four proofreaders from different backgrounds catch each other’s blind spots and turn subjective drafts into reliable public prose.',
    mechanism:
      'Longino specifies four institutional criteria for objective inquiry: (1) publicly recognized venues for criticism, (2) uptake of criticism (the community actually modifies beliefs in response), (3) publicly shared evaluative standards, and (4) tempered equality of intellectual authority.',
    nuanceAndEdgeCases:
      'Longino stresses *contextual* empiricism: evidence remains indispensable and shared standards constrain outcomes, distinguishing her from radical social constructivists who treat facts as pure power negotiations.',
    argueAndTeachPlaybook:
      'Highlight condition #2 (*uptake*) and #4 (*tempered equality*): having journals isn’t enough if dissenting findings are systematically ignored or marginalized voices lack epistemic standing.',
    linkedConceptIds: [
      'pos-duhem-quine',
      'pos-kuhn-epistemic-values',
      'pos-harding-strong-objectivity',
    ],
    linkedSuiteIds: ['social-philosophy', 'epistemology'],
    primarySource: 'Helen Longino, Science as Social Knowledge (1990), Ch. 4',
    recallAnchor:
      'Individual minds carry hidden assumptions; structured *social criticism* manufactures scientific objectivity.',
  },
  {
    id: 'pos-douglas-inductive-risk',
    name: 'Inductive Risk & Direct vs. Indirect Roles of Values',
    tier: 'Advanced',
    subfield: SF.social,
    definition:
      'Heather Douglas dismantles the Value-Free Ideal by distinguishing illicit *direct* roles for ethical/social values (treating wishes as evidence) from legitimate *indirect* roles in managing inductive risk when setting error thresholds under uncertainty.',
    intuitiveAnalogy:
      'A judge cannot invent fingerprint evidence because she dislikes a crime (direct role), yet society rightly sets a higher proof standard ("beyond reasonable doubt") for criminal prison than civil fines (indirect role).',
    mechanism:
      'Whenever empirical data leave nonzero uncertainty (e.g., whether a trace carcinogen harms humans), scientists face a tradeoff between false positives and false negatives; Douglas insists non-epistemic ethical values must weigh those error consequences at methodology, categorization, and sufficiency stages.',
    nuanceAndEdgeCases:
      'Critics (Betz) argue scientists could avoid value choices by reporting strictly probabilistic uncertainty intervals to policymakers; Douglas counters that value choices already enter earlier when defining pathology categories, choosing sample protocols, and interpreting ambiguous slides.',
    argueAndTeachPlaybook:
      'Use Douglas’s dioxin-rat-liver pathology example: deciding whether borderline ambiguous cells count as benign or malignant directly sets false-negative vs. false-positive risks.',
    linkedConceptIds: [
      'pos-longino-contextual-emp',
      'pos-kitcher-well-ordered-science',
      'pos-bayesian-confirmation',
    ],
    linkedSuiteIds: ['applied-philosophy', 'ai-ethics', 'ethics'],
    primarySource: 'Heather E. Douglas, Science, Policy, and the Value-Free Ideal (2009), Ch. 5',
    recallAnchor:
      'Values never count *as* evidence (direct role), yet ethical judgment *must* calibrate how much uncertainty we risk (indirect role).',
  },
  {
    id: 'pos-harding-strong-objectivity',
    name: 'Harding’s Feminist Standpoint Epistemology & Strong Objectivity',
    tier: 'Advanced',
    subfield: SF.social,
    definition:
      'Sandra Harding argues that traditional "weak objectivity" leaves unexamined the culturally shared background assumptions of homogeneous elite communities, whereas "strong objectivity" extends scientific scrutiny into the context of discovery via marginalized standpoints.',
    intuitiveAnalogy:
      'Fish rarely notice the water they swim in; someone observing from the shoreline immediately spots currents invisible to insiders.',
    mechanism:
      'Drawing on standpoint theory (Hartsock, Smith, Wylie), Harding explains that marginalized social positions often motivate critical scrutiny of dominant research framing (e.g., evolutionary theories ignoring female primates or clinical trials omitting women’s physiology), strengthening empirical adequacy.',
    nuanceAndEdgeCases:
      'A standpoint is *achieved* through critical reflection and empirical engagement rather than automatically conferred by biology or identity; standpoint epistemology denies that all perspectives are equally valid, claiming specific critical standpoints earn epistemic advantage on specific blind spots.',
    argueAndTeachPlaybook:
      'Refute the strawman fast: "strong objectivity" demands *more* rigorous empirical critique, not less—using outsider perspectives to expose hidden sexist or elitist background assumptions.',
    linkedConceptIds: [
      'pos-longino-contextual-emp',
      'pos-theory-ladenness',
      'pos-douglas-inductive-risk',
    ],
    linkedSuiteIds: ['social-philosophy', 'epistemology', 'political-philosophy'],
    primarySource: 'Sandra Harding, Whose Science? Whose Knowledge? (1991), Ch. 6',
    recallAnchor:
      'Weak objectivity stops at the lab door; strong objectivity interrogates whose questions and blind spots built the lab.',
  },
  {
    id: 'pos-chang-scientific-pluralism',
    name: 'Chang’s Active Normative Epistemic Pluralism',
    tier: 'Expert',
    subfield: SF.social,
    definition:
      'In *Is Water H2O?*, Hasok Chang advocates preserving and cultivating multiple competing "systems of practice" simultaneously, arguing scientific plurality yields deeper empirical coverage, resilience, and complementary insights than premature monism.',
    intuitiveAnalogy:
      'Maintaining both wave optics and ray optics—or multiple battery chemistries—simultaneously rather than outlawing one whenever the other scores a win.',
    mechanism:
      'Re-examining the Chemical Revolution, Chang shows Lavoisier’s oxygen victory prematurely extinguished productive phlogiston questions (e.g., electrochemical reactivity/energy transfer) and argues even today "water" involves overlapping chemical contexts beyond simplified H2O molecules; pluralism acts as epistemic hedging and cross-fertilization.',
    nuanceAndEdgeCases:
      'Chang’s pluralism is *not* relativistic "everything is equally good"; systems must maintain genuine empirical coherence and operational success—badly incoherent or empirically sterile systems are pruned while fertile rivals coexist.',
    argueAndTeachPlaybook:
      'Use Chang’s contrast between *tolerant* pluralism (letting weird ideas sit quietly) and *active normative* pluralism (deliberately investing in diverse systems of practice for complementary science).',
    linkedConceptIds: [
      'pos-chang-epistemic-iteration',
      'pos-feyerabend-counterinduction',
      'pos-kuhn-paradigm',
    ],
    linkedSuiteIds: ['epistemology', 'social-philosophy', 'recent-philosophy'],
    primarySource: 'Hasok Chang, Is Water H2O? Evidence, Realism and Pluralism (2012), Ch. 5',
    recallAnchor:
      'Don’t throw away working rival frameworks at the first paradigm win—plural systems hedge risk and uncover complementary facts.',
  },
  {
    id: 'pos-kitcher-well-ordered-science',
    name: 'Kitcher’s Well-Ordered Science & Democratic Inquiry',
    tier: 'Expert',
    subfield: SF.social,
    definition:
      'Philip Kitcher argues that because scientific truth is vast and resources scarce, the direction of inquiry must target *significant* truths guided by an ideal deliberative-democratic process ("well-ordered science") balancing expert judgment with tutored public values.',
    intuitiveAnalogy:
      'Mapping every grain of sand in a desert is literally true yet scientifically trivial; society must deliberate democratically over whether funding should prioritize pediatric vaccines or ornamental particle colliders.',
    mechanism:
      'Kitcher rejects "pure science" neutrality by noting that significance graphs depend on practical and epistemic human interests; well-ordered science imagines idealized, mutually informed representatives setting research agendas, constraints on permissible methods, and applications transparently.',
    nuanceAndEdgeCases:
      'Well-ordered science does *not* let popular majorities vote on whether evolution is true or fake p-values; citizens deliberate on *agenda priorities and ethical boundaries*, while scientific communities judge internal evidential validity.',
    argueAndTeachPlaybook:
      'Separate *agenda significance* (where public democratic values rightly govern funding) from *epistemic truth-value* (where empirical standards govern).',
    linkedConceptIds: [
      'pos-douglas-inductive-risk',
      'pos-longino-contextual-emp',
      'pos-kitcher-unification',
    ],
    linkedSuiteIds: ['political-philosophy', 'social-philosophy', 'applied-philosophy'],
    primarySource: 'Philip Kitcher, Science, Truth, and Democracy (2001), Chs. 6, 10',
    recallAnchor:
      'Science seeks *significant* truth, not random trivia—and public democratic deliberation helps decide what counts as significant.',
  },

  // ============================================================================
  // SUBFIELD 7: Philosophy of Physics, Biology & Special Sciences (6 concepts)
  // ============================================================================
  {
    id: 'pos-bell-nonlocality',
    name: 'Bell’s Theorem, Local Causality & Quantum Nonlocality',
    tier: 'Advanced',
    subfield: SF.special,
    definition:
      'John Bell proved mathematically that no theory obeying local causality (factorizability given past light-cone variables) and measurement independence can reproduce all quantum mechanical correlations for entangled particles—verified experimentally via Bell-inequality violations.',
    intuitiveAnalogy:
      'Two separated dice rolled simultaneously light-years apart match outcomes in statistical patterns impossible to pre-program inside hidden instruction slips before they left the factory.',
    mechanism:
      'Assuming local hidden variables λ determine outcome probabilities locally at each wing independently of the distant detector setting (Bell’s local causality + statistical independence), correlation averages must obey the Bell/CHSH inequality (|S| ≤ 2); entangled singlet states predict |S| = 2√2, confirmed in Aspect’s and loophole-free Bell tests.',
    nuanceAndEdgeCases:
      'Bell’s theorem does not prove classical *superluminal signaling* is possible (no-signaling theorem holds); rather, any realist completion of quantum theory must reject either locality (Bohmian mechanics), single outcomes (Everett), or measurement independence (superdeterminism).',
    argueAndTeachPlaybook:
      'Correct the textbook myth immediately: Bell’s theorem does *not* refute all hidden-variable theories (Bohmian mechanics is a non-local hidden-variable theory); it refutes *local* hidden-variable theories.',
    linkedConceptIds: [
      'pos-structural-realism',
      'pos-duhem-quine',
      'pos-albert-past-hypothesis',
    ],
    linkedSuiteIds: ['metaphysics', 'emerging-philosophy', 'logic'],
    primarySource: 'John S. Bell, "On the Einstein Podolsky Rosen Paradox" (1964)',
    recallAnchor:
      'Bell proves nature violates *local* causality—you can keep hidden variables (Bohm) only if you accept nonlocality.',
  },
  {
    id: 'pos-albert-past-hypothesis',
    name: 'Thermodynamic Arrow of Time & Albert’s Past Hypothesis',
    tier: 'Expert',
    subfield: SF.special,
    definition:
      'Because fundamental microphysical laws (classical and non-collapse quantum) are time-reversal symmetric, deriving the Second Law’s arrow of entropy increase requires positing a cosmological low-entropy initial state—David Albert’s "Past Hypothesis."',
    intuitiveAnalogy:
      'Shuffling an ordered deck of cards almost always produces disorder forward in time; without knowing it *started* sorted, statistical mechanics would equally predict the deck was just as disordered five minutes ago.',
    mechanism:
      'Without a low-entropy boundary constraint in the past, Loschmidt’s reversibility objection entails that applying statistical typicality uniformly around a current non-equilibrium state (like a lukewarm drink with ice) makes it overwhelmingly probable the ice *spontaneously formed* from warm water rather than melting from a colder block.',
    nuanceAndEdgeCases:
      'Albert pairs the Past Hypothesis + Statistical Postulate + microdynamics ("Mentaculus") as a unified physical basis for thermodynamics, memories, and asymmetric counterfactual records, though cosmologists debate whether an initial low-entropy state itself needs deeper dynamical explanation.',
    argueAndTeachPlaybook:
      'Spring Loschmidt’s reversibility trap on students: show why statistical probability *without* the Past Hypothesis predicts entropy grew in *both* temporal directions from right now!',
    linkedConceptIds: [
      'pos-humean-best-systems',
      'pos-bell-nonlocality',
      'pos-dn-asymmetry-relevance',
    ],
    linkedSuiteIds: ['metaphysics', 'emerging-philosophy'],
    primarySource: 'David Z. Albert, Time and Chance (2000), Chs. 3–4',
    recallAnchor:
      'Time-symmetric micro-laws + probability alone predict disorder in the past too; only the Big Bang Past Hypothesis gives time an arrow.',
  },
  {
    id: 'pos-mayr-proximate-ultimate',
    name: 'Mayr’s Proximate vs. Ultimate Biological Explanations',
    tier: 'Basic',
    subfield: SF.special,
    definition:
      'Ernst Mayr divided biological causation into *proximate* explanations (how internal physiological, genetic, and environmental triggers operate during an organism’s lifetime) and *ultimate* explanations (why natural selection shaped those traits over evolutionary history).',
    intuitiveAnalogy:
      'Explaining why a smoke alarm rings by tracing its electrical photo-sensor circuit (proximate) versus explaining why an engineer wired it to detect smoke in the first place (ultimate).',
    mechanism:
      'Mayr sought to defend biology’s autonomy from naive physical reductionism: two organisms can share identical immediate neuro-hormonal triggers yet require distinct evolutionary histories to explain why those responses exist; conflating levels creates false conflicts between physiology and Darwinism.',
    nuanceAndEdgeCases:
      'Laland and developmental-systems theorists note reciprocal causation (evo-devo and niche construction) blurs a rigid boundary between proximate development and ultimate evolutionary feedback.',
    argueAndTeachPlaybook:
      'Show students that asking "Do birds migrate because of falling photoperiod hormones or to find winter food?" is a false dichotomy—one answers *how* (proximate), the other *why* (ultimate).',
    linkedConceptIds: [
      'pos-hull-species-individuals',
      'pos-beatty-contingency-biology',
      'pos-woodward-interventionism',
    ],
    linkedSuiteIds: ['cognitive-science', 'neurophilosophy'],
    primarySource: 'Ernst Mayr, "Cause and Effect in Biology" (Science, 1961)',
    recallAnchor:
      'Proximate = physiological mechanism right now; Ultimate = evolutionary history explaining why that mechanism evolved.',
  },
  {
    id: 'pos-hull-species-individuals',
    name: 'Hull’s Species-as-Individuals Thesis & Historical Taxa',
    tier: 'Intermediate',
    subfield: SF.special,
    definition:
      'Michael Ghiselin and David Hull argued that biological species are not timeless natural-kind classes sharing a fixed intrinsic essence, but spatiotemporally localized historical *individuals* whose organisms are parts rather than instances.',
    intuitiveAnalogy:
      'Being *Homo sapiens* is less like being a gold atom (sharing atomic number 79 anywhere in the universe) and more like being a cell in one continuous branching family tree or citizen of one historical nation.',
    mechanism:
      'Because Darwinian evolution requires variation and descent, no intrinsic genetic or phenotypic trait is necessary and sufficient for every member of a species across all time; viewing species as cohesive genealogical lineages (individuals) explains why species evolve, speciate, and go extinct permanently.',
    nuanceAndEdgeCases:
      'If a genetically identical organism were synthesized independently on Mars from scratch, it wouldn’t belong to Earth’s *Panthera leo* lineage under Hull’s view; critics like Boyd counter with Homeostatic Property Cluster (HPC) natural kinds that preserve causal-similarity flexibility without discarding kinds.',
    argueAndTeachPlaybook:
      'Ask: "If aliens assembled an atom-for-atom replica of a tiger in another galaxy, would it be *Panthera tigris*?" Hull says no—species require shared historical genealogy.',
    linkedConceptIds: [
      'pos-mayr-proximate-ultimate',
      'pos-beatty-contingency-biology',
      'pos-sober-wilson-selection',
    ],
    linkedSuiteIds: ['metaphysics', 'applied-philosophy'],
    primarySource: 'David L. Hull, "A Matter of Individuality" (Philosophy of Science, 1978); Michael Ghiselin (1974)',
    recallAnchor:
      'Species aren’t eternal Platonic classes like gold (Z=79); they are localized historical lineages with birth, mutation, and death.',
  },
  {
    id: 'pos-beatty-contingency-biology',
    name: 'Evolutionary Contingency & Special-Science Autonomy',
    tier: 'Advanced',
    subfield: SF.special,
    definition:
      'John Beatty’s Evolutionary Contingency Thesis holds that distinctively biological generalizations are either mathematical consequences or historically contingent evolutionary outcomes rather than exceptionless, physically necessary laws of nature.',
    intuitiveAnalogy:
      'Standard keyboard QWERTY layouts aren’t dictated by universal laws of physics; they became locked in by historical accidents that could be overturned by different historical trajectories.',
    mechanism:
      'Even canonical textbook rules like Mendel’s 50:50 First Law of segregation are evolved adaptations that can break down via evolutionary cheats (meiotic drive / segregation distorters); consequently, biology prioritizes localized models and case studies over universal Hempel-style covering laws.',
    nuanceAndEdgeCases:
      'Sober responds that even if empirical initial-condition traits are contingent, source laws of evolutionary dynamics (mathematical fitness equations of selection and drift) remain general and non-contingent conditional truths.',
    argueAndTeachPlaybook:
      'Use Beatty to resolve "physics envy" in philosophy of science: biology lacks universal exceptionless laws *not* because it is immature, but because its subject matter is shaped by contingent evolutionary history.',
    linkedConceptIds: [
      'pos-mayr-proximate-ultimate',
      'pos-hull-species-individuals',
      'pos-woodward-interventionism',
    ],
    linkedSuiteIds: ['metaphysics', 'neurophilosophy'],
    primarySource: 'John Beatty, "The Evolutionary Contingency Thesis" (1995); Elliott Sober (1993)',
    recallAnchor:
      'Even Mendel’s 50:50 ratio is a contingent product of selection that meiotic-drive genes can break.',
  },
  {
    id: 'pos-sober-wilson-selection',
    name: 'Units of Selection & Sober-Wilson Multilevel Selection',
    tier: 'Expert',
    subfield: SF.special,
    definition:
      'Against strict genic reductionism (Dawkins’s "selfish gene"), Sober and Wilson’s multilevel selection theory argues natural selection simultaneously operates at gene, organism, and group levels whenever group fitness differences outweigh within-group selfish advantage.',
    intuitiveAnalogy:
      'Altruists lose to selfish free-riders *inside* every single rowing boat, yet boats stocked with coordinated altruists out-row selfish boats across the lake—generating net population growth of altruists (Simpson’s paradox).',
    mechanism:
      'Modeling trait groups via Price’s covariance equation, Sober and Wilson separate within-group selection (favoring selfishness) from between-group selection (favoring cooperative groups); even if every group’s share of altruists drops internally, assortative grouping ensures total global altruism rises.',
    nuanceAndEdgeCases:
      'Kerr, Godfrey-Smith, and Okasha debate whether multilevel selection and inclusive fitness (Hamilton’s kin selection) are mathematically equivalent bookkeeping frameworks or make distinct causal-decomposition claims about units of selection.',
    argueAndTeachPlaybook:
      'Draw a two-group Simpson’s paradox table on the board so learners *watch* overall altruist frequency climb even while altruist percentage drops inside each individual group!',
    linkedConceptIds: [
      'pos-hull-species-individuals',
      'pos-beatty-contingency-biology',
      'pos-woodward-interventionism',
    ],
    linkedSuiteIds: ['ethics', 'social-philosophy', 'cognitive-science'],
    primarySource: 'Elliott Sober & David Sloan Wilson, Unto Others (1998); David L. Hull (1980)',
    recallAnchor:
      'Selfishness wins within groups; altruism can win *between* groups—let Price’s equation track both levels simultaneously.',
  },
];
