import type { PhilosophySuite } from '../../types/philosophy';

const philosophyOfScienceSuite: PhilosophySuite = {
  id: 'philosophy-of-science',
  code: '15',
  title: 'Philosophy of Science',
  subtitle: 'Demarcation, Paradigms, Realism & Underdetermination',
  group: 'Science, Tech & AI',
  guideWords: 'FALSIFICATION — STRUCTURALISM',
  summary:
    'Philosophy of science examines what distinguishes science from pseudoscience, how theories receive confirmation or face underdetermination by evidence, how scientific revolutions transform paradigms, what makes an explanation genuinely causal or covering-law, and whether successful theories capture unobservable reality or only mathematical structure and empirical adequacy.',
  primarySources: [
    'Pierre Duhem, The Aim and Structure of Physical Theory (1906)',
    'Karl Popper, The Logic of Scientific Discovery (1934/1959)',
    'Carl Hempel, "Studies in the Logic of Confirmation" (1945) & Aspects of Scientific Explanation (1965)',
    'W. V. O. Quine, "Two Dogmas of Empiricism" (1951)',
    'Nelson Goodman, Fact, Fiction, and Forecast (1955)',
    'Thomas S. Kuhn, The Structure of Scientific Revolutions (1962)',
    'Imre Lakatos, "Falsification and the Methodology of Scientific Research Programmes" (1970)',
    'Paul Feyerabend, Against Method (1975)',
    'Bas van Fraassen, The Scientific Image (1980)',
    'Larry Laudan, "A Confutation of Convergent Realism" (1981)',
    'Nancy Cartwright, How the Laws of Physics Lie (1983)',
    'John Worrall, "Structural Realism: The Best of Both Worlds?" (1989)',
    'Helen Longino, Science as Social Knowledge (1990)',
    'James Ladyman & Don Ross, Every Thing Must Go (2007)',
  ],
  etymologyLexicon: [
    {
      term: 'Falsifiability',
      tradition: 'Critical Rationalism (Popper)',
      meaning:
        'The logical property of an empirical statement or theory whereby it forbids certain observable states of affairs, making it capable in principle of refutation by a basic observation statement via modus tollens.',
      source: 'Karl Popper, The Logic of Scientific Discovery (1934/1959)',
    },
    {
      term: 'Incommensurability',
      tradition: 'Historical Philosophy of Science (Kuhn / Feyerabend)',
      meaning:
        'The absence of a shared, neutral, theory-independent standard or translation algorithm across competing paradigms—spanning meaning/taxonomic shifts, methodological standards, and theory-laden perception.',
      source: 'Thomas Kuhn, The Structure of Scientific Revolutions (1962)',
    },
    {
      term: 'Empirical Adequacy',
      tradition: 'Constructive Empiricism (van Fraassen)',
      meaning:
        'A theory is empirically adequate if everything it says about observable phenomena (past, present, and future) is true, regardless of whether its claims about unobservable entities are true.',
      source: 'Bas van Fraassen, The Scientific Image (1980)',
    },
    {
      term: 'Protective Belt & Hard Core',
      tradition: 'Methodology of Scientific Research Programmes (Lakatos)',
      meaning:
        'A research programme shields its central irrefutable assumptions (hard core) via a modifiable buffer of auxiliary hypotheses and initial conditions (protective belt) that absorb anomalies.',
      source: 'Imre Lakatos, Criticism and the Growth of Knowledge (1970)',
    },
    {
      term: 'Verisimilitude',
      transliteration: 'verum (truth) + similis (similar)',
      tradition: 'Critical Rationalism',
      meaning:
        'Truth-likeness: the degree to which one false theory contains more truth content and less falsity content than a rival theory.',
      source: 'Karl Popper, Conjectures and Refutations (1963)',
    },
    {
      term: 'Ontic Structural Realism (OSR)',
      tradition: 'Metaphysics of Physics / Philosophy of Science',
      meaning:
        'The metaphysical thesis that modal relational structures are ontologically fundamental, whereas individual objects are reconceptualized as secondary nodes or patterns within relations.',
      source: 'James Ladyman (1998); Ladyman & Ross, Every Thing Must Go (2007)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Demarcation, Confirmation Paradoxes & Covering-Law Explanation',
      competency:
        'Contrast Popperian falsifiability with logical positivist verificationism, explain Hempel’s D-N model and its symmetry flaws, and diagnose Goodman’s "grue" and Hempel’s raven paradoxes.',
      diagnosticCheck:
        'Can you explain why Popper grounds science in deductive *modus tollens* rather than inductive accumulation, and why flagpole shadows defeat Hempel’s D-N sufficiency?',
    },
    {
      tier: 'Intermediate',
      focus: 'Underdetermination, Paradigms & Research Programmes',
      competency:
        'Apply the Duhem-Quine thesis against naive falsification, differentiate Kuhn’s normal science from paradigm shifts, and evaluate Lakatos’s progressive vs. degenerating problemshifts and Feyerabend’s counter-induction.',
      diagnosticCheck:
        'Can you contrast how Popper, Kuhn, and Lakatos interpret an apparent anomaly like Uranus’s orbital perturbation prior to the discovery of Neptune?',
    },
    {
      tier: 'Advanced',
      focus: 'Scientific Realism, Anti-Realism & Social Epistemology',
      competency:
        'Balance Putnam’s No-Miracles Argument against Laudan’s Pessimistic Meta-Induction, van Fraassen’s Constructive Empiricism, Cartwright’s dappled laws, Hacking’s entity realism, and Longino’s/Douglas’s social/value arguments.',
      diagnosticCheck:
        'Can you explain how van Fraassen separates *accepting* a theory as empirically adequate from *believing* it is literally true about unobservables?',
    },
    {
      tier: 'Expert',
      focus: 'Epistemic vs. Ontic Structural Realism & Interventionism',
      competency:
        'Distinguish Worrall’s Epistemic Structural Realism from Ladyman & French’s Ontic Structural Realism (plus Newman’s objection), and evaluate Woodward’s interventionist causation against Humean regularity.',
      diagnosticCheck:
        'Can you reconstruct Maxwell’s Newman Objection against purely structural realism and explain how ESR/OSR responds via modal/physical structure?',
    },
  ],
  coreConcepts: [
    {
      id: 'pos-falsification',
      name: 'Popperian Falsificationism & Demarcation',
      tier: 'Basic',
      definition:
        'Scientific theories are demarcated from metaphysics and pseudoscience not by empirical verifiability or inductive probability, but by risking empirical refutation through bold, falsifiable predictions.',
      mechanism:
        'Because universal statements ("All swans are white") cannot be verified by finite observations yet can be deduced false by one counter-instance via modus tollens, science progresses by conjectures and refutations.',
      primarySource: 'Karl Popper, The Logic of Scientific Discovery (1934/1959)',
      recallAnchor: 'Asymmetry of induction: a million white swans cannot verify, one black swan falsifies.',
    },
    {
      id: 'pos-duhem-quine',
      name: 'Duhem-Quine Confirmational Holism',
      tier: 'Intermediate',
      definition:
        'No single theoretical hypothesis faces the tribunal of sensory experience in isolation; predictions follow only from a conjunction of the core theory plus auxiliary assumptions, instrumentation theories, and initial conditions.',
      mechanism:
        'When an empirical prediction fails, logic alone does not dictate whether to abandon the core hypothesis or revise an auxiliary assumption—creating holistic underdetermination.',
      primarySource: 'Pierre Duhem (1906); W. V. O. Quine, "Two Dogmas of Empiricism" (1951)',
      recallAnchor: 'Falsification hits a *web* of beliefs, never a naked isolated sentence.',
    },
    {
      id: 'pos-kuhn-paradigm',
      name: 'Kuhnian Paradigms & Incommensurability',
      tier: 'Intermediate',
      definition:
        'Science alternates between stable periods of "normal science" puzzle-solving under a shared paradigm and crisis-driven "scientific revolutions" replacing one paradigm with an incommensurable successor.',
      mechanism:
        'Normal science suppresses fundamental questioning to articulate the paradigm; persistent anomalies trigger crisis and gestalt-like paradigm conversion lacking a neutral algorithmic metric.',
      primarySource: 'Thomas S. Kuhn, The Structure of Scientific Revolutions (1962)',
      recallAnchor: 'Normal science = puzzle-solving; Revolution = paradigm shift + partial incommensurability.',
    },
    {
      id: 'pos-lakatos',
      name: 'Lakatosian Research Programmes',
      tier: 'Intermediate',
      definition:
        'Science evaluates longitudinal series of theories ("research programmes") composed of a protected hard core and a tunable protective belt, judged by whether shifts remain progressive or degenerate.',
      mechanism:
        'A programme is theoretically progressive if modifications predict *novel* unexpected facts, empirically progressive if some novel predictions are corroborated, and degenerating if it offers only post-hoc ad hoc patches.',
      primarySource: 'Imre Lakatos, "Falsification and the Methodology of Scientific Research Programmes" (1970)',
      recallAnchor: 'Protect the core, adjust the belt—win by predicting *novel* facts, not just patching anomalies.',
    },
    {
      id: 'pos-hempel-dn',
      name: 'Deductive-Nomological (D-N) & Causal Explanation',
      tier: 'Basic',
      definition:
        'Hempel’s covering-law model treats explanation as a deductive argument from universal laws plus initial conditions to the explanandum, whereas causal-interventionist accounts require tracing asymmetrical causal difference-makers.',
      mechanism:
        'D-N symmetry allows deducing flagpole height from shadow length just as easily as shadow from height, proving logical subsumption lacks causal directionality.',
      primarySource: 'Carl Hempel (1965); Wesley Salmon (1984); James Woodward (2003)',
      recallAnchor: 'Flagpole shadow symmetry shows deduction ≠ explanation.',
    },
    {
      id: 'pos-constructive-emp',
      name: 'Constructive Empiricism vs. Scientific Realism',
      tier: 'Advanced',
      definition:
        'Scientific realism holds mature theories approximate truth about both observables and unobservables (Putnam’s No-Miracles), whereas van Fraassen’s Constructive Empiricism holds science aims only at *empirical adequacy* regarding observables.',
      mechanism:
        'Accepting a theory as empirically adequate commits one to belief only about observable phenomena while remaining agnostic about unobservable posits (electrons, quarks).',
      primarySource: 'Bas van Fraassen, The Scientific Image (1980); Hilary Putnam (1975)',
      recallAnchor: 'Realism: "belief in truth"; Constructive Empiricism: "belief in empirical adequacy, agnostic on unobservables."',
    },
    {
      id: 'pos-structural-realism',
      name: 'Epistemic vs. Ontic Structural Realism',
      tier: 'Expert',
      definition:
        'Structural realism preserves scientific continuity across theory change by locating knowledge (ESR) or fundamental reality (OSR) in relational mathematical-modal structures rather than intrinsic unobservable objects.',
      mechanism:
        'Worrall’s ESR notes Fresnel’s optical equations survived inside Maxwell’s electromagnetism even after luminiferous ether vanished; Ladyman & Ross’s OSR drops object-first metaphysics altogether.',
      primarySource: 'John Worrall (1989); James Ladyman (1998); Ladyman & Ross (2007)',
      recallAnchor: 'Ontologies die (ether, caloric); differential equations and relational structures survive.',
    },
  ],
  conceptualChains: [
    {
      id: 'pos-chain-method',
      title: 'From Logical Positivism to Anarchy and Research Programmes',
      arcSummary:
        'Follows the 20th-century collapse of naive verificationism and rigid demarcation into historical and holistic models of theory change.',
      steps: [
        {
          stepNumber: 1,
          label: 'Verificationism & Falsificationism',
          thinkerOrText: 'Vienna Circle (1920s–30s) -> Karl Popper (1934)',
          claim: 'Positivists demarcated science by empirical verifiability; Popper inverted this to deductive falsifiability because universal laws cannot be verified.',
          transitionWhy: 'Duhem and Quine showed isolated hypotheses never meet observation alone without auxiliary assumptions.',
        },
        {
          stepNumber: 2,
          label: 'Paradigms & Historicism',
          thinkerOrText: 'Thomas Kuhn (1962)',
          claim: 'Actual scientists protect core paradigms against anomalies during normal science and shift paradigms via non-algorithmic crises and revolutions.',
          transitionWhy: 'Critics worried Kuhn reduced theory choice to irrational mob psychology, prompting Lakatos and Feyerabend’s split.',
        },
        {
          stepNumber: 3,
          label: 'Progressive Programmes vs. Epistemological Anarchism',
          thinkerOrText: 'Imre Lakatos (1970) vs. Paul Feyerabend (1975)',
          claim: 'Lakatos rescued rational appraisal via progressive novel predictions across theory series; Feyerabend argued historical breakthroughs like Galileo required breaking fixed methodological rules ("anything goes").',
          transitionWhy: 'Replaced single-theory snapshots with longitudinal, social, and pluralistic accounts of scientific rationality.',
        },
      ],
    },
    {
      id: 'pos-chain-realism',
      title: 'The Scientific Realism Dialectic: Miracles, History & Structure',
      arcSummary:
        'Traces the alternating thrusts between realists explaining scientific success and anti-realists exploiting historical theory turnover.',
      steps: [
        {
          stepNumber: 1,
          label: 'No-Miracles Argument',
          thinkerOrText: 'Hilary Putnam (1975); Richard Boyd (1983)',
          claim: 'It would be an inexplicable miracle if mature scientific theories yielded precise novel predictions unless their theoretical terms genuinely referred to approximate reality.',
          transitionWhy: 'Invited historical scrutiny: have past successful theories also gotten their central entities right?',
        },
        {
          stepNumber: 2,
          label: 'Pessimistic Meta-Induction & Constructive Empiricism',
          thinkerOrText: 'Larry Laudan (1981); Bas van Fraassen (1980)',
          claim: 'Laudan listed empirically successful past theories (caloric, ether, phlogiston) whose central terms did not refer; van Fraassen urged settling for empirical adequacy.',
          transitionWhy: 'Realists needed a selective strategy explaining why predictive equations persisted even when old entities perished.',
        },
        {
          stepNumber: 3,
          label: 'Structural Realism & Entity Realism',
          thinkerOrText: 'John Worrall (1989); Ian Hacking (1983); James Ladyman (1998)',
          claim: 'Worrall preserved mathematical structure across Fresnel-to-Maxwell (ESR); Ladyman elevated relational structure to ontology (OSR); Hacking/Cartwright grounded realism in experimental manipulation.',
          transitionWhy: 'Reconfigured realism away from naive literal pictures of hidden billiard balls toward structural and interventional commitments.',
        },
      ],
    },
    {
      id: 'pos-chain-explanation',
      title: 'From Covering Laws to Mechanistic and Interventionist Causation',
      arcSummary:
        'Explains how philosophy moved beyond formal deductive arguments to causal difference-making in science.',
      steps: [
        {
          stepNumber: 1,
          label: 'Deductive-Nomological Covering Law',
          thinkerOrText: 'Carl Hempel & Paul Oppenheim (1948); Hempel (1965)',
          claim: 'Scientific explanation is a sound deductive inference deriving the event from universal natural laws and antecedent conditions.',
          transitionWhy: 'Faced fatal asymmetry and irrelevance counterexamples (flagpole shadows, hexed salt, birth control pills for men).',
        },
        {
          stepNumber: 2,
          label: 'Statistical Relevance & Unification',
          thinkerOrText: 'Wesley Salmon (1971, 1984); Philip Kitcher (1989)',
          claim: 'Salmon tracked causal processes and mark-transmission; Kitcher sought global explanatory unification via minimal argument schemas.',
          transitionWhy: 'Special sciences like biology and neuroscience rarely use exceptionless universal physical laws or clean mark-transmission.',
        },
        {
          stepNumber: 3,
          label: 'Interventionism & Mechanisms',
          thinkerOrText: 'James Woodward (2003); Machamer, Darden & Craver (2000)',
          claim: 'X explains Y if an ideal surgical intervention on X systematically changes Y under invariant generalizations ("what-if-things-had-been-different" questions).',
          transitionWhy: 'Unified causal explanation across physics, biology, neuroscience, and social sciences without requiring exceptionless laws.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'pos-arg-duhem-quine',
      title: 'The Duhem-Quine Underdetermination Argument Against Crucial Experiments',
      proponent: 'Pierre Duhem & W. V. O. Quine',
      sourceWork: 'Duhem, The Aim and Structure of Physical Theory (1906); Quine, "Two Dogmas of Empiricism" (1951)',
      premises: [
        'A core theoretical hypothesis $H$ implies an observable prediction $O$ only in conjunction with a cluster of auxiliary hypotheses $A_1, A_2, \\dots, A_n$ (instrument calibrations, background physics, initial conditions).',
        'Suppose empirical observation establishes $\\neg O$. By modus tollens, only the conjunction $\\neg(H \\land A_1 \\land \\dots \\land A_n)$ is deduced.',
        'Deduction cannot isolate whether $H$ is false or one of the auxiliary hypotheses $A_i$ is false.',
      ],
      conclusion:
        'Therefore, no decisive empirical observation can strictly falsify an isolated hypothesis ("no crucial experiments" in physics), and theories remain underdetermined by observable evidence.',
      classicObjection:
        'Karl Popper and Imre Lakatos argue that scientists can adopt methodological rules (background knowledge decisions or progressive-vs-ad-hoc criteria) to avoid degenerating auxiliary rescues—e.g., Uranus’s orbit *discovered* Neptune rather than endlessly patching Newtonian gravity.',
      counterReply:
        'Holists note that even methodological decisions rely on pragmatic conservatism and simplicity rather than pure deductive logic—confirming that logic alone never forces rejection of $H$ (e.g., Mercury’s perihelion eventually required replacing Newton with Einstein, not inventing Vulcan).',
    },
    {
      id: 'pos-arg-pmi',
      title: 'The Pessimistic Meta-Induction Against Convergent Realism',
      proponent: 'Larry Laudan',
      sourceWork: '"A Confutation of Convergent Realism" (Philosophy of Science 48, 1981)',
      premises: [
        'Scientific realists claim that genuine empirical and explanatory success warrants believing that a theory’s central theoretical terms refer and its claims are approximately true (Putnam’s No-Miracles inference).',
        'The history of science contains numerous once-dominant, empirically successful theories (e.g., caloric heat theory, phlogiston chemistry, luminiferous ether optics, humoral medicine) whose central theoretical terms we now know do not refer.',
        'By induction over the historical record of scientific turnover, our own currently successful theories will likely suffer ontological replacement as well.',
      ],
      conclusion:
        'Therefore, empirical success is not a reliable indicator that a theory’s central unobservable posits genuinely refer or are approximately true.',
      classicObjection:
        'Selective realists (Psillos 1999; Kitcher 1993) and structural realists (Worrall 1989) reply that Laudan’s list uses weak criteria of success: once we restrict attention to *novel predictive success* and isolate the *working posits* actually driving those predictions (e.g., Fresnel’s equations, not ether’s mechanical ontology), continuity holds.',
      counterReply:
        'Anti-realists (Stanford 2006, *Exceeding Our Grasp*) counter with the "Problem of Unconceived Alternatives": even restricting to novel predictions, past scientists repeatedly failed to conceive fundamentally different theoretical frameworks lying outside their contemporary conceptual horizon.',
    },
    {
      id: 'pos-arg-grue',
      title: 'Goodman’s New Riddle of Induction ("Grue")',
      proponent: 'Nelson Goodman',
      sourceWork: 'Fact, Fiction, and Forecast (1955), Ch. 3',
      premises: [
        'Define the predicate "grue" as applying to all things examined before future time $t$ just in case they are green, and to other things just in case they are blue.',
        'Every green emerald observed before time $t$ simultaneously confirms both Hypothesis $H_1$ ("All emeralds are green") and Hypothesis $H_2$ ("All emeralds are grue") under purely syntactic confirmation rules.',
        'Yet $H_1$ and $H_2$ yield contradictory predictions for emeralds first examined after time $t$ (green vs. blue).',
      ],
      conclusion:
        'Therefore, purely formal syntactic logic cannot distinguish lawlike projectible generalizations from non-projectible gerrymandered predicates; confirmation depends on historical predicate entrenchment or natural-kind metaphysics.',
      classicObjection:
        'Critics object that "grue" implicitly references a specific calendar time $t$, making it positional/non-qualitative unlike "green."',
      counterReply:
        'Goodman shows positional asymmetry is language-relative: if we start with "grue" and "bleen" as primitive predicates, then "green" itself requires an explicit temporal definition ("grue before $t$ and bleen after $t$")—forcing appeal to *entrenchment* in linguistic practice or real causal natural kinds.',
    },
  ],
  operationalAnalysis: {
    title: 'Methodological & Epistemic Diagnostic Protocol for Scientific Controversies',
    purpose:
      'Evaluate competing scientific theories, anomalies, and realism disputes with precision rather than falling into pop-Popperian or naive relativist slogans.',
    steps: [
      {
        phase: '1. Demarcation & Auxiliaries Audit',
        operation:
          'Separate the core theoretical claim from auxiliary calibration assumptions, ceteris paribus clauses, and statistical models before claiming a theory is "falsified" or "unfalsifiable."',
        edgeCaseFailure:
          'Dismissing evolutionary biology or cosmology as "unfalsifiable" merely because single predictions depend on historical boundary conditions and complex auxiliary models.',
      },
      {
        phase: '2. Problemshift & Novel-Prediction Check',
        operation:
          'Apply Lakatos’s test: when a theory is modified to absorb an anomaly, check whether the modification predicts independent *novel* testable phenomena or merely patches the anomaly ad hoc.',
        edgeCaseFailure:
          'Confusing healthy protective-belt refinement (e.g., predicting Neptune) with degenerating ad hoc excuses (e.g., endlessly tuning epicycles without independent novel confirmations).',
      },
      {
        phase: '3. Explanatory Asymmetry & Intervention Check',
        operation:
          'Test whether the explanation tracks genuine causal difference-makers (Woodward’s interventions) rather than purely deductive symmetry (flagpole shadow) or spurious statistical correlation.',
        edgeCaseFailure:
          'Mistaking high predictive accuracy from a purely correlational indicator (barometer drop predicting a storm) for a causal explanation of the storm.',
      },
      {
        phase: '4. Realist Commitment Calibration',
        operation:
          'Determine which parts of the theory earn realist commitment: observable adequacy (van Fraassen), manipulable entities (Hacking), working mathematical structure (Worrall), or full literal truth.',
        edgeCaseFailure:
          'Pushing an all-or-nothing choice between naive textbook literalism and wholesale postmodern relativism.',
      },
    ],
    workedCase: {
      scenario:
        'In the 19th century, astronomers noticed Mercury’s perihelion precessed slightly faster than Newtonian mechanics plus known planetary perturbations predicted. Urbain Le Verrier proposed an unseen inner planet "Vulcan" (mirroring his earlier success predicting Neptune from Uranus’s orbit).',
      diagnosis:
        'Duhem-Quine holism explains why Mercury’s anomaly did not immediately "falsify" Newton’s laws: astronomers could test an auxiliary hypothesis (planet Vulcan). Applying Lakatos’s criterion settles the rational transition: the Vulcan hypothesis failed repeatedly to yield corroborated novel detections (becoming degenerating), whereas Einstein’s General Relativity—built independently from equivalence principles without tuning for Mercury—automatically predicted the exact 43 arcseconds/century anomaly as a stunning *novel empirical corroboration* alongside light-bending.',
    },
  },
  wisdomOutline: [
    'Popper replaced verification with falsifiability to solve induction, yet Duhem-Quine holism shows logic alone never isolates which belief in a bundle failed.',
    'Kuhn revealed that puzzle-solving dogmatism in normal science is productive—without paradigm commitment, scientists would never push measurements to anomaly-detecting precision.',
    'Lakatos salvaged rational appraisal from Kuhnian crisis by distinguishing progressive research programmes (novel predictions) from degenerating ones (post-hoc patching).',
    'Hempel’s D-N model taught philosophy of science a crucial lesson through failure: logical derivation cannot capture causal direction (flagpole shadows) or explanatory relevance (hexed salt).',
    'Constructive empiricism asks a razor-sharp question: if empirical adequacy is all observation can ever check, why does accepting a theory require believing its unobservables literally exist?',
    'Structural realism ("best of both worlds") reconciles Putnam’s No-Miracles intuition with Laudan’s historical failures by showing mathematical relations survive ontological revolutions.',
    'Nancy Cartwright’s *Dappled World* and Helen Longino’s social empiricism remind us that clean laws live inside engineered "nomological machines" and objectivity depends on diverse public criticism.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Holism vs. Atomism in Evidence',
        mechanics:
          'Duhem-Quine holism, Kuhnian paradigms, and Lakatosian research programmes all reject atomistic sentence-by-sentence testing in favor of evaluating whole theoretical networks over time.',
      },
      {
        name: 'The Observability & Access Divide',
        mechanics:
          'Logical positivism, constructive empiricism, and structural realism repeatedly negotiate where epistemic justification stops: sensory data, observable macro-objects, experimental manipulation, or mathematical structure.',
      },
      {
        name: 'Descriptive History vs. Normative Method',
        mechanics:
          'Popper prescribes what scientists *ought* to do; Kuhn, Feyerabend, and Longino check actual history and social institutions to ask whether idealized methods help or hinder discovery.',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'epistemology',
        targetSuiteTitle: 'Epistemology',
        bridgeConcept: 'Problem of Induction & Underdetermination',
        structuralParallel:
          'Popper’s critical rationalism, Goodman’s "grue," and Duhem-Quine holism are direct extensions of Humean skepticism and epistemic justification debates.',
      },
      {
        targetSuiteId: 'neurophilosophy',
        targetSuiteTitle: 'Neurophilosophy',
        bridgeConcept: 'Intertheoretic Reduction & Mechanistic Explanation',
        structuralParallel:
          'Nagel’s covering-law reduction vs. Craver’s mechanistic mosaic unity in neurobiology directly instantiate general philosophy of science shifts away from Hempel.',
      },
      {
        targetSuiteId: 'recent-philosophy',
        targetSuiteTitle: 'Recent Philosophy',
        bridgeConcept: 'Quinean Naturalism & Two Dogmas',
        structuralParallel:
          'Quine’s 1951 dismantling of the analytic/synthetic distinction and reductionism directly generated confirmational holism and naturalized philosophy of science.',
      },
      {
        targetSuiteId: 'philosophy-of-technology',
        targetSuiteTitle: 'Philosophy of Technology',
        bridgeConcept: 'Experimental Apparatus & Nomological Machines',
        structuralParallel:
          'Hacking’s experimental interventionism, Cartwright’s engineered nomological machines, and Ihde’s hermeneutic instruments show science relies constitutively on technological mediation.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'pos-dist-pop-positivism',
      trapName: 'Popper as a Logical Positivist',
      confusedPair: 'Karl Popper’s Falsificationism vs. Vienna Circle Verificationism',
      whySmartLearnersFallForIt:
        'Both lived in interwar Vienna, prized physics, and fought metaphysics/pseudoscience.',
      exactDistinction:
        'Positivists held that unverifiable statements are *cognitively meaningless* and sought inductive confirmation; Popper held that unfalsifiable metaphysics can be perfectly *meaningful* (even heuristically helpful to science), and rejected inductive probability completely.',
    },
    {
      id: 'pos-dist-const-emp',
      trapName: 'Constructive Empiricism ≠ Instrumentalism',
      confusedPair: 'Van Fraassen’s Constructive Empiricism vs. Semantic Instrumentalism',
      whySmartLearnersFallForIt:
        'Both refuse belief in unobservable theoretical entities like quarks.',
      exactDistinction:
        'Instrumentalists claim theoretical claims about unobservables are *neither true nor false* (mere calculation tools); van Fraassen insists theoretical claims are *literally truth-evaluable* (electrons really do or don’t exist), yet science only requires accepting empirical adequacy rather than believing literal truth.',
    },
    {
      id: 'pos-dist-kuhn-irrational',
      trapName: 'Incommensurability ≠ Total Non-Comparability',
      confusedPair: 'Kuhnian Incommensurability vs. Radical Relativism',
      whySmartLearnersFallForIt:
        'Critics accused Kuhn of reducing paradigm shifts to irrational "mob psychology."',
      exactDistinction:
        'Incommensurability means lacking a *neutral, point-by-point common translation or decision algorithm*—Kuhn explicitly stressed in his 1969 Postscript and "Objectivity, Value Judgment, and Theory Choice" that paradigms remain rationally *comparable* via shared epistemic values (accuracy, consistency, scope, simplicity, fruitfulness).',
    },
    {
      id: 'pos-dist-esr-osr',
      trapName: 'Epistemic vs. Ontic Structural Realism',
      confusedPair: 'Worrall’s ESR vs. Ladyman’s OSR',
      whySmartLearnersFallForIt:
        'Both respond to Laudan’s Pessimistic Meta-Induction by emphasizing mathematical structure.',
      exactDistinction:
        'Epistemic SR (Worrall) is modest: unobservable intrinsic natures of objects may exist, we just only *know* relational structure; Ontic SR (Ladyman & French) makes the radical metaphysical claim that relational structure is all there fundamentally is (or objects are derivative).',
    },
    {
      id: 'pos-dist-raven',
      trapName: 'Equivalence Condition + Nicod’s Criterion',
      confusedPair: 'Hempel’s Raven Paradox Diagnosis',
      whySmartLearnersFallForIt:
        'Seeing a white shoe confirming "All ravens are black" feels like a logical trick or denial of contraposition.',
      exactDistinction:
        'The paradox arises from combining two plausible principles (Nicod’s criterion + Equivalence condition); standard Bayesian resolutions grant a white shoe provides *infinitesimally tiny* confirmation because non-black objects vastly outnumber ravens.',
    },
  ],
  questions: [
    // BASIC (Q1 - Q12)
    {
      id: 'pos-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Popper’s Demarcation Criterion',
      sourceAnchor: 'Karl Popper, Conjectures and Refutations (1963)',
      stem: 'According to Karl Popper, what criterion demarcates genuine empirical science from non-science or pseudoscience?',
      options: [
        'Inductive probability derived from millions of confirming anecdotes',
        'Falsifiability—the capacity of a theory to forbid observable outcomes and risk refutation via risky predictions',
        'Consensus agreement among senior university faculty',
        'Linguistic verification of every theoretical term in sense-data',
      ],
      correctIndex: 1,
      correctExplanation:
        'Popper proposed falsifiability as the demarcation criterion: genuine scientific theories stick their necks out with bold, forbidden predictions (like Einstein’s light bending), whereas pseudoscientific theories explain away every conceivable outcome.',
      distractorAnalysis: {
        0: {
          trapName: 'Inductivist Confutation',
          whyTempting: 'Confirmation via accumulating cases is standard intuition.',
          refutation: 'Popper argued pseudo-sciences (like astrology or vulgar Marxism/psychoanalysis as he viewed them) overflow with apparent "confirmations" precisely because they disallow nothing.',
        },
        2: {
          trapName: 'Sociological Consensus',
          whyTempting: 'Kuhn emphasized scientific communities.',
          refutation: 'Popper insisted on logical/methodological falsifiability independent of social consensus.',
        },
        3: {
          trapName: 'Positivist Verificationism',
          whyTempting: 'Often confused with Popper.',
          refutation: 'Verificationism was the Vienna Circle criterion of *meaningfulness*, which Popper explicitly rejected.',
        },
      },
    },
    {
      id: 'pos-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Deductive Asymmetry of Falsification',
      sourceAnchor: 'Karl Popper, The Logic of Scientific Discovery (1934/1959)',
      stem: 'Which logical rule of inference underwrites Popper’s claim that a single counter-observation can refute a universal law while infinitely many positive instances cannot prove it?',
      options: [
        'Affirming the consequent',
        'Disjunctive syllogism over unobserved possible worlds',
        'Circular begging of the question',
        'Modus tollens ($\\forall x (Fx \\to Gx), \\exists x (Fx \\land \\neg Gx) \\vdash \\neg \\forall x (Fx \\to Gx)$)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Confirming a prediction ($T \\to O$, observing $O$) is the deductive fallacy of affirming the consequent; refuting a prediction ($T \\to O$, observing $\\neg O$) deductively entails $\\neg T$ by valid modus tollens.',
      distractorAnalysis: {
        0: {
          trapName: 'Confirmation Fallacy',
          whyTempting: 'Testing predictions uses $T \\to O$.',
          refutation: 'Affirming the consequent is *invalid*—which is precisely why confirmation cannot prove $T$, whereas modus tollens is valid for falsification.',
        },
        1: {
          trapName: 'Modal Irrelevance',
          whyTempting: 'Universal laws carry modal force.',
          refutation: 'Popper’s asymmetry relies on straightforward first-order quantification and modus tollens.',
        },
        2: {
          trapName: 'Inductive Circularity',
          whyTempting: 'Hume showed justifying induction relies on induction circularly.',
          refutation: 'Hume’s problem motivates Popper’s turn to *deductive* modus tollens rather than circular justification.',
        },
      },
    },
    {
      id: 'pos-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Popper vs. Logical Positivism',
      sourceAnchor: 'Karl Popper, The Logic of Scientific Discovery (1934/1959), Ch. 1',
      stem: 'How did Karl Popper’s view of metaphysical statements differ from the Vienna Circle’s logical positivism?',
      options: [
        'Popper agreed metaphysics is strictly meaningless gibberish',
        'Popper treated demarcation as separating empirical science from non-science rather than separating sense from nonsense, noting unfalsifiable metaphysics can be meaningful and inspire science',
        'Popper claimed only metaphysical statements are empirically falsifiable',
        'Logical positivists worshipped Aristotle’s metaphysics as the foundation of physics',
      ],
      correctIndex: 1,
      correctExplanation:
        'Popper explicitly rejected the Vienna Circle’s verifiability theory of *meaning*: historical atomism began as unfalsifiable metaphysics yet remained meaningful and matured into falsifiable atomic physics.',
      distractorAnalysis: {
        0: {
          trapName: 'Positivist Assimilation',
          whyTempting: 'Both Popper and Vienna Circle met in Vienna and prized science.',
          refutation: 'Popper explicitly distanced himself from Schlick and Carnap on meaning vs. demarcation.',
        },
        2: {
          trapName: 'Term Inversion',
          whyTempting: 'Quick misreading of terms.',
          refutation: 'Falsifiability defines *empirical science*, not metaphysics.',
        },
        3: {
          trapName: 'Historical Absurdity',
          whyTempting: 'None.',
          refutation: 'Vienna Circle logical positivists famously sought the *elimination* of metaphysics via logical analysis.',
        },
      },
    },
    {
      id: 'pos-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Hempel’s Deductive-Nomological Model',
      sourceAnchor: 'Carl Hempel, Aspects of Scientific Explanation (1965)',
      stem: 'In Carl Hempel’s Deductive-Nomological (D-N) model, what are the two essential components of the *explanans* needed to explain a particular event?',
      options: [
        'A personal diary entry and a statistical guess',
        'An unfalsifiable axiom and a social consensus poll',
        'A teleological purpose and an aesthetic metaphor',
        'At least one universal natural law and a set of antecedent initial conditions from which the event deductively follows',
      ],
      correctIndex: 3,
      correctExplanation:
        'Hempel’s D-N schema requires that the explanandum sentence be logically deduced from an explanans containing antecedent conditions ($C_1, \\dots, C_k$) and essential general laws ($L_1, \\dots, L_r$) with empirical content.',
      distractorAnalysis: {
        0: {
          trapName: 'Subjectivist Distortion',
          whyTempting: 'Empathy/Verstehen is discussed in philosophy of social science.',
          refutation: 'Hempel championed objective covering-law deduction across natural and social sciences.',
        },
        1: {
          trapName: 'Non-Empirical Shift',
          whyTempting: 'Axiomatic deduction sounds formal.',
          refutation: 'Hempel explicitly required the covering laws to have empirical content and be true.',
        },
        2: {
          trapName: 'Aristotelian Regression',
          whyTempting: 'Final causes appear in ancient science.',
          refutation: 'Hempel sought to eliminate mysterious teleology in favor of nomological deduction.',
        },
      },
    },
    {
      id: 'pos-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Hempel’s Raven Paradox',
      sourceAnchor: 'Carl Hempel, "Studies in the Logic of Confirmation" (Mind, 1945)',
      stem: 'Why does observing a white shoe paradoxically appear to confirm "All ravens are black" under Hempel’s Raven Paradox?',
      options: [
        'Because shoes are biologically related to birds',
        'Because Popper banned ornithology from philosophy',
        'Because white light contains black photons',
        'Because by Nicod’s criterion a white shoe confirms "All non-black things are non-ravens," which is logically equivalent to "All ravens are black" (Equivalence Condition)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Combining Nicod’s criterion (instances $Fa \\land Ga$ confirm $\\forall x(Fx \\to Gx)$) with the Equivalence Condition (whatever confirms $H$ confirms any logically equivalent $H’$) makes any non-black non-raven confirm "All ravens are black."',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Nonsense',
          whyTempting: 'None.',
          refutation: 'The paradox arises strictly from formal confirmation logic, not zoology.',
        },
        1: {
          trapName: 'Author Confusion',
          whyTempting: 'Popper also wrote on confirmation.',
          refutation: 'Carl Hempel formulated the Raven Paradox in 1945.',
        },
        2: {
          trapName: 'Optics Distractor',
          whyTempting: 'Color names appear in the puzzle.',
          refutation: 'The puzzle turns on contraposition ($\\forall x(Rx \\to Bx) \\equiv \\forall x(\\neg Bx \\to \\neg Rx)$), not optical spectra.',
        },
      },
    },
    {
      id: 'pos-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Kuhn’s Normal Science',
      sourceAnchor: 'Thomas Kuhn, The Structure of Scientific Revolutions (1962), Chs. 3–4',
      stem: 'How does Thomas Kuhn characterize scientific activity during periods of "normal science"?',
      options: [
        'Scientists engage in "puzzle-solving" within an unchallenged paradigm, refining measurements and extending scope while treating failures as tests of the researcher rather than the paradigm',
        'Scientists spend every day trying to overthrow their foundational textbook theories',
        'No experimental instruments or mathematical calculations are permitted',
        'Every scientist invents a completely private language incompatible with colleagues',
      ],
      correctIndex: 0,
      correctExplanation:
        'During normal science, a shared paradigm supplies exemplars, standards, and puzzles; unlike Popper’s permanent revolution, normal scientists do not try to falsify the paradigm but solve puzzles within it.',
      distractorAnalysis: {
        1: {
          trapName: 'Popperian Projection',
          whyTempting: 'Popper urged perpetual critical questioning of foundations.',
          refutation: 'Kuhn explicitly contrasted normal science *against* Popper: foundational dogmatism enables deep cumulative puzzle-solving.',
        },
        2: {
          trapName: 'Pre-Paradigm/Anti-Method Confusion',
          whyTempting: 'Revolutionary shifts alter standards.',
          refutation: 'Normal science is extraordinarily technical, precise, and instrument-intensive.',
        },
        3: {
          trapName: 'Incommensurability Misplacement',
          whyTempting: 'Kuhn discusses communication breakdown.',
          refutation: 'Communication breakdown happens *across rival paradigms* during revolutions, whereas normal science features tight community consensus.',
        },
      },
    },
    {
      id: 'pos-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Scientific Revolutions',
      sourceAnchor: 'Thomas Kuhn, The Structure of Scientific Revolutions (1962)',
      stem: 'In Kuhn’s model of scientific change, what triggers a transition from "normal science" into a "crisis" and potential "scientific revolution"?',
      options: [
        'A single minor arithmetic mistake in a freshman textbook',
        'Complete absence of any empirical observations',
        'Persistent, stubborn anomalies that resist repeated puzzle-solving attempts and strike at the core commitments of the reigning paradigm',
        'Government legislation outlawing experiments',
      ],
      correctIndex: 2,
      correctExplanation:
        'Minor anomalies always exist; crisis occurs when a critical or prolonged anomaly undermines confidence in the paradigm’s fundamental rules, inviting proliferation of rival candidate paradigms and eventual revolution.',
      distractorAnalysis: {
        0: {
          trapName: 'Naive Falsification Trigger',
          whyTempting: 'Naive falsificationists drop theories on one discrepancy.',
          refutation: 'Kuhn emphasized normal science tolerates ordinary discrepancies as unsolved puzzles until deep anomalies accumulate.',
        },
        1: {
          trapName: 'Armchair Isolation',
          whyTempting: 'Crises involve philosophical reflection.',
          refutation: 'Crises arise precisely from stubborn *empirical* and technical anomalies discovered through precise paradigm-guided observation.',
        },
        3: {
          trapName: 'Externalist Reduction',
          whyTempting: 'Kuhn acknowledges external social context.',
          refutation: 'Kuhn’s primary driver of crisis is internal puzzle-solving breakdown within the scientific community.',
        },
      },
    },
    {
      id: 'pos-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Theory-Ladenness of Observation',
      sourceAnchor: 'Norwood Russell Hanson (1958); Thomas Kuhn (1962)',
      stem: 'What does the thesis of "theory-ladenness of observation" (Hanson, Kuhn) assert?',
      options: [
        'Scientists fabricate all experimental numbers intentionally',
        'Microscopes and telescopes cannot magnify physical objects',
        'What observers notice, classify, and report as observational data is shaped by their prior conceptual frameworks, training, and theoretical expectations',
        'Pure sense-data determine one unique scientific theory deductively',
      ],
      correctIndex: 2,
      correctExplanation:
        'Hanson ("seeing-as" and "seeing-that": Tycho vs. Kepler watching dawn) and Kuhn argued there is no pure neutral observation language free of theoretical assumptions.',
      distractorAnalysis: {
        0: {
          trapName: 'Fraud Reduction',
          whyTempting: 'Bias sounds like dishonesty.',
          refutation: 'Theory-ladenness is a structural cognitive/conceptual feature of perception and instrumentation, not scientific fraud.',
        },
        1: {
          trapName: 'Instrument Skepticism',
          whyTempting: 'Instruments presuppose optical theory.',
          refutation: 'Instruments work reliably; the point is that interpreting instrument readouts presupposes auxiliary theories.',
        },
        3: {
          trapName: 'Foundationalist Inversion',
          whyTempting: 'Early logical positivism sought pure protocol sentences.',
          refutation: 'Theory-ladenness directly refutes pure theory-neutral sense-data foundationalism.',
        },
      },
    },
    {
      id: 'pos-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Putnam’s No-Miracles Argument',
      sourceAnchor: 'Hilary Putnam, Mathematics, Matter and Method (1975)',
      stem: 'What is the core intuition behind Hilary Putnam’s "No-Miracles Argument" for scientific realism?',
      options: [
        'Supernatural miracles confirm religious scriptures in physics labs',
        'Unobservable particles cannot play causal roles in experiments',
        'Every scientific theory ever proposed has been 100% true',
        'Scientific realism is the only philosophy that does not make the extraordinary predictive and technological success of mature science an inexplicable miracle',
      ],
      correctIndex: 3,
      correctExplanation:
        'Putnam argued that if terms like "electron" or "DNA" did not roughly refer and laws were not approximately true, the stunning empirical accuracy and novel predictive success of mature sciences would be a cosmic coincidence.',
      distractorAnalysis: {
        0: {
          trapName: 'Theological Literalism',
          whyTempting: 'Contains the word "miracles."',
          refutation: 'Putnam uses "miracle" rhetorically for an unexplained probabilistic improbability, arguing *for* natural scientific realism.',
        },
        1: {
          trapName: 'Anti-Realist Inversion',
          whyTempting: 'Empiricists doubt unobservables.',
          refutation: 'Putnam’s argument supports believing in unobservable posits via Inference to the Best Explanation.',
        },
        2: {
          trapName: 'Infallibilist Strawman',
          whyTempting: 'Realists defend truth.',
          refutation: 'Realists claim only *mature* theories are *approximately* true, acknowledging past false theories.',
        },
      },
    },
    {
      id: 'pos-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Feyerabend’s Epistemological Anarchism',
      sourceAnchor: 'Paul Feyerabend, Against Method (1975)',
      stem: 'What did Paul Feyerabend intend by his famous slogan "anything goes" in *Against Method*?',
      options: [
        'That astrologers and flat-earthers should run hospital operating rooms',
        'That mathematical consistency is forbidden in physics',
        'That Galileo had zero empirical arguments for heliocentrism',
        'A polemical reductio against rationalists seeking one universal, ahistorical rule of scientific method: if you insist on a single exceptionless rule that fits all actual scientific progress, the only rule left is "anything goes"',
      ],
      correctIndex: 3,
      correctExplanation:
        'Feyerabend examined historical breakthroughs like Galileo’s defense of Copernicanism to argue every rigid methodological rule (including falsificationism or strict consistency) was productively violated—making "anything goes" the rationalist’s own unintended residual rule.',
      distractorAnalysis: {
        0: {
          trapName: 'Pop-Relativist Caricature',
          whyTempting: '"Anything goes" sounds like total epistemic nihilism.',
          refutation: 'Feyerabend repeatedly clarified in later prefaces that he was mocking universalist method-fetishism, not endorsing abandoning all localized standards.',
        },
        1: {
          trapName: 'Absurd Prohibition',
          whyTempting: 'Pluralism tolerates temporary inconsistency.',
          refutation: 'Feyerabend advocated theoretical proliferation alongside standard tools, not banning mathematics.',
        },
        2: {
          trapName: 'Galileo Misreading',
          whyTempting: 'Feyerabend calls Galileo a propagandist.',
          refutation: 'Feyerabend admired Galileo’s creative *counter-inductive* heuristics (like reframing tower-fall kinematics) alongside telescopic observations.',
        },
      },
    },
    {
      id: 'pos-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Entity Realism ("If You Can Spray Them")',
      sourceAnchor: 'Ian Hacking, Representing and Intervening (1983)',
      stem: 'Why did Ian Hacking famously declare regarding electrons or positrons sprayed from an electron gun onto a niobium ball: "So far as I’m concerned, if you can spray them, then they are real"?',
      options: [
        'Because he thought paint sprayers prove color realism',
        'To claim only macroscopic observable objects exist',
        'To endorse van Fraassen’s agnosticism about electrons',
        'To ground *entity realism* in causal experimental manipulation (intervening) rather than believing abstract high-level theories are literally true',
      ],
      correctIndex: 3,
      correctExplanation:
        'Hacking separated realism about *entities* (electrons used routinely as reliable causal tools to probe other phenomena) from realism about *theories* (which constantly get revised).',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Paint Confusion',
          whyTempting: 'Everyday meaning of "spray."',
          refutation: 'Hacking’s example comes directly from Francis Fairbank’s Stanford superconducting-sphere quark-search apparatus spraying electrons/positrons.',
        },
        1: {
          trapName: 'Observability Restriction',
          whyTempting: 'Electrons are unobservable.',
          refutation: 'Hacking specifically uses experimental causal intervention to extend realism beyond naked-eye observability.',
        },
        2: {
          trapName: 'Anti-Realist Inversion',
          whyTempting: 'Both Hacking and van Fraassen distrust high-theory metaphysics.',
          refutation: 'Hacking defends *realism* about manipulated unobservable entities like electrons, opposing van Fraassen’s agnosticism.',
        },
      },
    },
    {
      id: 'pos-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Goodman’s "Grue" Predicate',
      sourceAnchor: 'Nelson Goodman, Fact, Fiction, and Forecast (1955)',
      stem: 'What philosophical problem does Nelson Goodman’s predicate "grue" (green if examined before time $t$, otherwise blue) expose?',
      options: [
        'Color blindness in laboratory assistants',
        'Deductive modus ponens is invalid',
        'Emeralds spontaneously turn blue at midnight everywhere in the universe',
        'Purely syntactic confirmation rules cannot tell why observed green emeralds project "all emeralds are green" rather than "all emeralds are grue"',
      ],
      correctIndex: 3,
      correctExplanation:
        'Both "All emeralds are green" and "All emeralds are grue" equally entail all pre-$t$ green emerald observations, proving induction needs a substantive distinction between projectible natural predicates and artificial gerrymandered ones.',
      distractorAnalysis: {
        0: {
          trapName: 'Perceptual Psychology Detour',
          whyTempting: 'Uses color words.',
          refutation: 'Grue is a formal logical-epistemological puzzle about inductive projection, not human vision.',
        },
        1: {
          trapName: 'Deduction Confusion',
          whyTempting: 'Both deal with inference.',
          refutation: 'Goodman’s "New Riddle of Induction" targets *ampliative induction*, leaving deductive logic intact.',
        },
        2: {
          trapName: 'Physical Change Misreading',
          whyTempting: 'Sounds like a gemstone changes color at $t$.',
          refutation: 'In "grue," no emerald changes color! Unexamined emeralds after $t$ would simply *be* blue.',
        },
      },
    },

    // INTERMEDIATE (Q13 - Q25)
    {
      id: 'pos-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'D-N Model Counterexamples',
      sourceAnchor: 'Sylvan Bromberger (1966); Wesley Salmon (1971)',
      stem: 'What flaw in Hempel’s Deductive-Nomological (D-N) model do Bromberger’s "flagpole and shadow" and Salmon’s "hexed table salt" counterexamples expose?',
      options: [
        'Trigonometric optics and chemistry lack universal laws',
        'Hempel forgot to include mathematical premises in physics',
        'Shadows physically cause flagpoles to grow taller',
        'Sound deductive derivation from true laws fails to guarantee *explanatory asymmetry* (direction of causation) and *explanatory relevance*',
      ],
      correctIndex: 3,
      correctExplanation:
        'You can deductively derive the flagpole’s height from its shadow’s length + sun angle (violating causal asymmetry), and derive that "hexed salt dissolves in water" using an irrelevant hexing premise (violating relevance)—proving D-N conditions are insufficient for explanation.',
      distractorAnalysis: {
        0: {
          trapName: 'Law Denial',
          whyTempting: 'Both involve simple laws.',
          refutation: 'Optics and solubility laws hold perfectly; the failure lies in D-N logic treating symmetric or irrelevant derivations as explanatory.',
        },
        1: {
          trapName: 'Formal Omission Myth',
          whyTempting: 'Trigonometry uses math.',
          refutation: 'The D-N derivation includes trigonometry flawlessly—yet still fails as an explanation.',
        },
        2: {
          trapName: 'Causal Inversion',
          whyTempting: 'Deduction works in reverse.',
          refutation: 'That shadows *do not* cause flagpole height is the exact common-sense asymmetry the D-N model misses.',
        },
      },
    },
    {
      id: 'pos-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Duhem vs. Quine Holism',
      sourceAnchor: 'Pierre Duhem (1906); W. V. O. Quine (1951)',
      stem: 'How does Quine’s holism in "Two Dogmas of Empiricism" extend Pierre Duhem’s earlier underdetermination thesis?',
      options: [
        'Quine limits holism strictly to nineteenth-century laboratory physics while exempting logic and mathematics',
        'Duhem defended strict verificationism while Quine championed astrology',
        'Whereas Duhem restricted confirmational holism to theoretical physics (excluding pure mathematics and common sense), Quine extended the web of belief to include logic, mathematics, and analytic truths themselves',
        'Quine proved every single sentence has its own isolated sensory meaning',
      ],
      correctIndex: 2,
      correctExplanation:
        'Duhem argued physics differs from mathematics/common sense by needing auxiliary hypotheses; Quine radicalized holism so *all* our beliefs—including logic and mathematics—face experience as one interconnected corporate body.',
      distractorAnalysis: {
        0: {
          trapName: 'Author Reversal',
          whyTempting: 'Both names are paired as "Duhem-Quine."',
          refutation: '*Duhem* limited holism to physics; *Quine* broadened it across logic and mathematics.',
        },
        1: {
          trapName: 'Caricature',
          whyTempting: 'None.',
          refutation: 'Both are rigorous analytic/historical philosophers of science.',
        },
        3: {
          trapName: 'Reductionism Inversion',
          whyTempting: 'Quine attacked the "second dogma" (reductionism).',
          refutation: 'Quine *refuted* sentence-by-sentence sensory reductionism in favor of holism.',
        },
      },
    },
    {
      id: 'pos-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Lakatos: Progressive vs. Degenerating Programmes',
      sourceAnchor: 'Imre Lakatos, Methodology of Scientific Research Programmes (1970)',
      stem: 'Under Imre Lakatos’s methodology, when does a modification to a research programme’s "protective belt" count as *empirically progressive* rather than merely ad hoc?',
      options: [
        'Whenever the senior professor insists the hard core is sacred',
        'Whenever it eliminates all mathematical equations',
        'When the modified theory not only accommodates past anomalies, but predicts *novel, previously unexpected facts*—at least some of which are subsequently corroborated by observation',
        'Only when zero anomalies remain anywhere in the discipline',
      ],
      correctIndex: 2,
      correctExplanation:
        'Lakatos distinguishes *theoretically progressive* (predicts novel facts) and *empirically progressive* (corroborates some novel predictions) shifts from *degenerating* programmes that only invent retrospective excuses after facts are already known.',
      distractorAnalysis: {
        0: {
          trapName: 'Dogmatic Protection Error',
          whyTempting: 'Hard cores are protected by convention.',
          refutation: 'Protecting the hard core is standard for *all* programmes (good and bad); what separates progressive ones is novel predictive fertility.',
        },
        1: {
          trapName: 'Anti-Formalist Error',
          whyTempting: 'Over-parameterized math can be ad hoc.',
          refutation: 'Lakatos modeled his criteria on Newton’s and Einstein’s mathematically rich physics.',
        },
        3: {
          trapName: 'Zero-Anomaly Utopia',
          whyTempting: 'Matches naive falsification.',
          refutation: 'Lakatos explicitly said every research programme is "born in an ocean of anomalies."',
        },
      },
    },
    {
      id: 'pos-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Three Dimensions of Kuhnian Incommensurability',
      sourceAnchor: 'Thomas Kuhn, The Structure of Scientific Revolutions (1962), Ch. 10 & Postscript',
      stem: 'Which three dimensions characterize Thomas Kuhn’s concept of *incommensurability* between pre- and post-revolutionary paradigms?',
      options: [
        'Funding disparities, journal page limits, and laboratory room size',
        'Methodological/problem-field shifts (standards of good science), semantic/taxonomic shifts (terms like "planet" or "mass" alter extension/meaning), and perceptual/world-experience shifts',
        'Linguistic translation across French, German, and English dictionaries only',
        'Total refusal of all scientists ever to read rival papers',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kuhn identified three intertwined facets: different problems and standards of evaluation, altered conceptual taxonomies ("mass" in Newton vs. Einstein), and trained perceptual differences ("the scientist lives in a different world").',
      distractorAnalysis: {
        0: {
          trapName: 'Institutional Trivia',
          whyTempting: 'Sociology of science tracks funding.',
          refutation: 'Incommensurability is a semantic, methodological, and perceptual thesis about paradigms.',
        },
        2: {
          trapName: 'Natural-Language Translation Error',
          whyTempting: 'Later Kuhn compared translation and bilingualism.',
          refutation: 'Incommensurability holds between paradigms *within the same natural language* (e.g., Newtonian vs. relativistic English physics).',
        },
        3: {
          trapName: 'Total Incommunicability Myth',
          whyTempting: 'Critics read "incommensurable" as "cannot communicate at all."',
          refutation: 'Kuhn stressed scientists *can* learn each other’s paradigm like a second language, even without a neutral universal translation manual.',
        },
      },
    },
    {
      id: 'pos-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Constructive Empiricism: Acceptance vs. Belief',
      sourceAnchor: 'Bas van Fraassen, The Scientific Image (1980), Ch. 1–2',
      stem: 'In Bas van Fraassen’s Constructive Empiricism, what attitude does a scientist take when *accepting* a successful theory containing unobservable posits like quarks?',
      options: [
        'Belief that the theory is literally true in every detail, including unobservables',
        'Belief that the theory is *empirically adequate* (true about all observable phenomena), coupled with pragmatic commitment to use its conceptual framework without committing to belief in unobservable entities',
        'Rejection of the theory’s observable predictions as mere illusions',
        'Claiming statements about quarks are syntactically meaningless',
      ],
      correctIndex: 1,
      correctExplanation:
        'Van Fraassen takes theoretical assertions literally (unlike instrumentalists) yet holds scientific *acceptance* requires believing only empirical adequacy—allowing pragmatic use of unobservable models while staying epistemically agnostic about unobservables.',
      distractorAnalysis: {
        0: {
          trapName: 'Scientific Realism',
          whyTempting: 'Acceptance sounds like believing true.',
          refutation: 'That is *scientific realism*, the very view Constructive Empiricism opposes.',
        },
        2: {
          trapName: 'Skeptical Overreach',
          whyTempting: 'Anti-realism sounds skeptical of everything.',
          refutation: 'Constructive empiricists robustly believe claims about *observable* objects and phenomena.',
        },
        3: {
          trapName: 'Positivist Instrumentalism',
          whyTempting: 'Vienna Circle called unobservable talk non-literal.',
          refutation: 'Van Fraassen insists sentences about electrons have literal truth-values—we simply withhold epistemic belief beyond observables.',
        },
      },
    },
    {
      id: 'pos-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Van Fraassen on Observability',
      sourceAnchor: 'Bas van Fraassen, The Scientific Image (1980), Ch. 2; Grover Maxwell (1962)',
      stem: 'How does Bas van Fraassen define "observable" against Grover Maxwell’s claim that observability is a vague, instrument-dependent continuum?',
      options: [
        'Anything detected via a high-energy particle collider counts as directly observable',
        'Only objects currently touching the human retina are observable',
        'X is observable if there are circumstances such that, if X is present to us (human epistemic community), we can observe it with our unaided biological senses—arguing that a vague boundary still leaves clear cases like moons vs. electrons',
        'Observable means mathematically calculable',
      ],
      correctIndex: 2,
      correctExplanation:
        'Accepting that "observable" is anthropomorphic and somewhat vague (unaided human senses—so Jupiter’s moons count because astronauts could fly close enough, whereas electrons do not), van Fraassen argues vagueness does not erase clear paradigm contrasts.',
      distractorAnalysis: {
        0: {
          trapName: 'Instrument-Extended Observation',
          whyTempting: 'Physicists say they "observe" Higgs bosons in colliders.',
          refutation: 'Van Fraassen treats particle tracks and microscopes as *detection/inference*, distinct from unaided sensory observation.',
        },
        1: {
          trapName: 'Present-Tense Actualism',
          whyTempting: 'We cannot see dinosaurs or distant moons right here.',
          refutation: 'Van Fraassen defines observable modally ("observable *in principle*" to human senses if present), not "actually observed right now."',
        },
        3: {
          trapName: 'Formalist Misdefinition',
          whyTempting: 'Quantum mechanics speaks of Hermitian "observables."',
          refutation: 'Van Fraassen’s epistemic distinction concerns perceptual human observation, not linear operators.',
        },
      },
    },
    {
      id: 'pos-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Cartwright on Fundamental Laws & Idealization',
      sourceAnchor: 'Nancy Cartwright, How the Laws of Physics Lie (1983)',
      stem: 'What provocative thesis does Nancy Cartwright defend in *How the Laws of Physics Lie*?',
      options: [
        'Physicists deliberately fabricate Nobel Prize data',
        'High-level fundamental explanatory laws (like Newton’s law of universal gravitation alone) are strictly false of messy real-world situations because they hold only under idealized *ceteris paribus* conditions, whereas localized phenomenological models describe real phenomena accurately',
        'Quantum mechanics has zero empirical applications',
        'Only sociology possesses true universal laws',
      ],
      correctIndex: 1,
      correctExplanation:
        'Cartwright argues there is a trade-off between explanatory generality and factual truth: fundamental laws isolate single causal capacities in artificial "nomological machines" (vacuum + single force), whereas real falling banknotes obey complex combined phenomenological equations.',
      distractorAnalysis: {
        0: {
          trapName: 'Moralizing Misreading',
          whyTempting: 'The word "lie" sounds ethical.',
          refutation: 'Cartwright means *literal descriptive falsity* outside idealized conditions, not scientist dishonesty.',
        },
        2: {
          trapName: 'Anti-Physics Distortion',
          whyTempting: 'Critique of fundamental laws sounds anti-physics.',
          refutation: 'Cartwright champions physics’s *phenomenological models* and *causal capacities* (entity realism), not rejecting physics.',
        },
        3: {
          trapName: 'Disciplinary Inversion',
          whyTempting: 'Cartwright later wrote on economics and social policy.',
          refutation: 'Cartwright defends a "dappled world" of patchwork models across *all* sciences, not universal sociological laws.',
        },
      },
    },
    {
      id: 'pos-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Longino’s Contextual Empiricism',
      sourceAnchor: 'Helen Longino, Science as Social Knowledge (1990)',
      stem: 'According to Helen Longino’s "contextual empiricism," what makes scientific knowledge objective despite the unavoidable role of background assumptions in bridging evidence and hypotheses?',
      options: [
        'Individual scientists stripping away every social or personal background belief in solitude',
        'Social-epistemic norms enabling *transformative criticism*: recognized venues for critique, uptake of criticism, public shared standards, and tempered equality of intellectual authority across diverse perspectives',
        'Banning peer review to protect lone geniuses',
        'Assuming all cultural myths are equally empirically accurate',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because background assumptions always mediate evidential reasoning, individual neutrality is impossible; objectivity emerges *socially* through structured institutional mechanisms that expose hidden biases to diverse critical scrutiny.',
      distractorAnalysis: {
        0: {
          trapName: 'Individualist Neutrality Myth',
          whyTempting: 'Classical empiricism prized the solitary unbiased observer.',
          refutation: 'Longino explicitly shifts objectivity from the solitary individual to the *scientific community*.',
        },
        2: {
          trapName: 'Anti-Institutional Reversal',
          whyTempting: 'Kuhn noted communities suppress novelty.',
          refutation: 'Longino’s four criteria directly institutionalize open critical peer engagement.',
        },
        3: {
          trapName: 'Flat Relativism',
          whyTempting: 'Acknowledging values sounds relativistic.',
          refutation: 'Longino remains an *empiricist* bound by empirical evidence and shared public standards.',
        },
      },
    },
    {
      id: 'pos-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Inductive Risk & Non-Epistemic Values',
      sourceAnchor: 'Richard Rudner (1953); Heather Douglas, Science, Policy, and the Value-Free Ideal (2009)',
      stem: 'What is the "argument from inductive risk" against the value-free ideal in science (Rudner, Douglas)?',
      options: [
        'Scientists should ignore empirical data whenever political leaders disagree',
        'Because empirical evidence never reduces uncertainty to zero, deciding *how much* evidence suffices to accept or reject a hypothesis (e.g., whether a chemical is toxic) inevitably requires non-epistemic ethical judgments weighing the asymmetric consequences of false positives vs. false negatives',
        'Deductive mathematical proofs require moral value judgments',
        'All scientific journals should eliminate statistical error bars',
      ],
      correctIndex: 1,
      correctExplanation:
        'Douglas expands Rudner’s insight: ethical/social values must not dictate data or replace evidence directly, yet they legitimately play an *indirect* role in setting evidentiary thresholds whenever errors carry societal harm.',
      distractorAnalysis: {
        0: {
          trapName: 'Direct-Role Distortion',
          whyTempting: 'Values in science sounds like wishful thinking.',
          refutation: 'Douglas strictly forbids values acting in a *direct* role as reasons to accept a favored claim regardless of evidence.',
        },
        2: {
          trapName: 'Scope Confusion',
          whyTempting: 'Logic is foundational.',
          refutation: 'Inductive risk specifically concerns *inductive/statistical* acceptance under empirical uncertainty, not deductive math.',
        },
        3: {
          trapName: 'Anti-Statistical Inversion',
          whyTempting: 'Mentions uncertainty.',
          refutation: 'Explicit error reporting makes inductive risk transparent rather than hiding it.',
        },
      },
    },
    {
      id: 'pos-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Kitcher’s Unificationist Model',
      sourceAnchor: 'Philip Kitcher, "Explanatory Unification and the Causal Structure of the World" (1989)',
      stem: 'How does Philip Kitcher define scientific explanation under his "unificationist" account?',
      options: [
        'Listing every unique microscopic detail of one isolated event',
        'Demanding a distinct new ad hoc law for every single experiment',
        'Replacing physics with purely qualitative literary stories',
        'Deriving the widest range of diverse phenomena from the smallest, most stringent repertoire of recurring argument patterns',
      ],
      correctIndex: 3,
      correctExplanation:
        'Following Michael Friedman, Kitcher treats explanation as systematizing our beliefs: Newton unified terrestrial falling apples, tides, and planetary orbits using one compact mathematical schema.',
      distractorAnalysis: {
        0: {
          trapName: 'Particularist Description',
          whyTempting: 'Causal mechanical tracing checks micro-details.',
          refutation: 'Pure micro-cataloguing without general schemas fails to unify.',
        },
        1: {
          trapName: 'Fragmentation Reversal',
          whyTempting: 'Opposite of unification.',
          refutation: 'Inventing a new law per phenomenon maximizes disunity and minimizes explanatory power.',
        },
        2: {
          trapName: 'Anti-Formalist Error',
          whyTempting: 'Narratives unify plots.',
          refutation: 'Kitcher formalizes argument patterns explicitly via schematic deductive structures.',
        },
      },
    },
    {
      id: 'pos-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Bayesian Confirmation Theory & Old Evidence',
      sourceAnchor: 'Clark Glymour (1980); Colin Howson & Peter Urbach (1993)',
      stem: 'What is the "Problem of Old Evidence" in Bayesian confirmation theory (raised by Clark Glymour)?',
      options: [
        'If evidence $E$ (such as Mercury’s anomalous perihelion precession) was already known with probability $P(E) = 1$ before theory $T$ was invented, Bayes’ theorem $P(T|E) = P(T)\\cdot P(E|T)/P(E)$ yields zero confirmation boost ($P(T|E)=P(T)$)',
        'Fossils older than 10,000 years decay beyond measurement',
        'Bayesians refuse to update beliefs on new experiments',
        'Prior probabilities must always sum to zero',
      ],
      correctIndex: 0,
      correctExplanation:
        'When $P(E)=1$ already, $P(E|T)$ is also $1$, so $P(T|E) = P(T)\\cdot 1/1 = P(T)$—paradoxically implying General Relativity received no Bayesian confirmation from explaining the already-known anomaly of Mercury’s orbit.',
      distractorAnalysis: {
        1: {
          trapName: 'Literal Age Misreading',
          whyTempting: '"Old evidence" sounds chronological.',
          refutation: '"Old" means *already known prior to formulating the theory*, regardless of physical age.',
        },
        2: {
          trapName: 'Anti-Bayesian Inversion',
          whyTempting: 'Bayesianism struggles with old evidence.',
          refutation: 'Bayesians handle *new* evidence smoothly; old already-certain evidence creates the algebraic freeze.',
        },
        3: {
          trapName: 'Probability Axiom Error',
          whyTempting: 'Involves priors.',
          refutation: 'By Kolmogorov’s axioms, probabilities over exhaustive mutually exclusive hypotheses sum to $1$, never $0$.',
        },
      },
    },
    {
      id: 'pos-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Counter-Induction in Feyerabend',
      sourceAnchor: 'Paul Feyerabend, Against Method (1975), Chs. 6–8',
      stem: 'Why does Feyerabend argue Galileo’s defense of the moving Earth relied on "counter-induction" rather than naive adherence to everyday sense experience?',
      options: [
        'Because raw terrestrial experience (dropped stones falling straight down at a tower’s base) directly contradicted a moving Earth, forcing Galileo to reinterpret natural observation using a new relativistic kinematics and controversial telescopic optics',
        'Because Galileo rejected telescopes completely',
        'Because Galileo proved Aristotle’s physics using deductive theology',
        'Because Aristotelians refused to look at falling stones',
      ],
      correctIndex: 0,
      correctExplanation:
        'Standard "observation" favored a stationary Earth. Feyerabend shows Galileo succeeded by *counter-inductively* introducing an alternative hypothesis (shared circular inertia) that exposed the hidden theoretical assumptions inside ordinary "tower-argument" observation.',
      distractorAnalysis: {
        1: {
          trapName: 'Instrument Inversion',
          whyTempting: 'Feyerabend discusses telescopic artifacts.',
          refutation: 'Galileo championed the telescope even before possessing a fully validated theoretical optics explaining why its celestial images weren’t artifacts.',
        },
        2: {
          trapName: 'Scholastic Inversion',
          whyTempting: 'Galileo navigated Church theology.',
          refutation: 'Galileo fought *against* Aristotelian scholastic kinematics.',
        },
        3: {
          trapName: 'Empirical Bias Myth',
          whyTempting: 'Cartoon histories portray Aristotelians as blind.',
          refutation: 'Aristotelians relied heavily on everyday macroscopic empirical observation (heavy bodies fall down, no wind blows from Earth’s spin).',
        },
      },
    },
    {
      id: 'pos-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Popper’s Verisimilitude',
      sourceAnchor: 'Karl Popper, Conjectures and Refutations (1963); David Miller & Pavel Tichý (1974)',
      stem: 'Why did Karl Popper introduce the concept of *verisimilitude* (truth-likeness), and what formal snag did Miller and Tichý uncover in his 1963 definition?',
      options: [
        'To argue that Newton’s physics is 100% infallible',
        'To rank false theories by proximity to truth (e.g., Einstein closer than Newton); Miller and Tichý proved Popper’s original comparative definition makes it impossible for any *false* theory to have higher verisimilitude than another false theory',
        'To prove truth and falsity are identical',
        'To replace logic with Bayesian subjectivism',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because Popper admits virtually all deep theories are strictly false, he needed a measure showing Newton > Aristotle. In 1974 Miller and Tichý proved that under Popper’s truth-content/falsity-content subset definition, no false theory can ever be strictly closer to truth than another false theory.',
      distractorAnalysis: {
        0: {
          trapName: 'Infallibilist Reversal',
          whyTempting: 'Popper admired Newton.',
          refutation: 'Popper treated Newton as refuted by Einstein, which is *why* he needed a metric comparing two strictly false theories.',
        },
        2: {
          trapName: 'Triviality Collapse',
          whyTempting: 'Verisimilitude mixes truth and falsity.',
          refutation: 'Popper staunchly upheld Tarskian correspondence truth as a regulative ideal distinct from falsity.',
        },
        3: {
          trapName: 'Bayesian Misalignment',
          whyTempting: 'Bayesians rank credences.',
          refutation: 'Popper famously loathed Bayesian inductive probability ("confirmationism").',
        },
      },
    },

    // ADVANCED (Q26 - Q38)
    {
      id: 'pos-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Worrall’s Epistemic Structural Realism',
      sourceAnchor: 'John Worrall, "Structural Realism: The Best of Both Worlds?" (Dialectica, 1989)',
      stem: 'Why did John Worrall cite the historical transition from Augustin-Jean Fresnel’s wave theory of light to James Clerk Maxwell’s electromagnetic theory as his flagship case for Structural Realism?',
      options: [
        'Because Maxwell retained Fresnel’s mechanical elastic-solid ether intact',
        'Because neither Fresnel nor Maxwell made testable optical predictions',
        'Because Fresnel rejected mathematics in favor of Newtonian corpuscles',
        'Because while Fresnel’s ontological commitment to a mechanical luminiferous ether was abandoned, his mathematical wave-intensity equations (e.g., Fresnel’s reflection/refraction laws) re-emerged structurally intact inside Maxwell’s electromagnetism',
      ],
      correctIndex: 3,
      correctExplanation:
        'Worrall argues ESR captures "the best of both worlds": it honors Laudan’s historical warning (entities like ether can perish) while satisfying Putnam’s No-Miracles intuition (the surviving mathematical structure explains Fresnel’s astonishing predictive successes like Poisson’s white spot).',
      distractorAnalysis: {
        0: {
          trapName: 'Ontological Continuity Error',
          whyTempting: 'Both theories predict interference.',
          refutation: 'Maxwell’s electromagnetic displacement replaced Fresnel’s vibrating elastic solid ether—which is precisely why naive entity realism stumbled.',
        },
        1: {
          trapName: 'Predictive Denial',
          whyTempting: 'None.',
          refutation: 'Fresnel’s prediction of the bright spot at the center of a circular disk’s shadow (Arago/Poisson spot) is one of history’s most famous novel predictions.',
        },
        2: {
          trapName: 'Corpuscular Inversion',
          whyTempting: 'Poisson defended Newtonian corpuscles.',
          refutation: 'Fresnel championed the mathematical *wave* theory against Newtonian corpuscular optics.',
        },
      },
    },
    {
      id: 'pos-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Bad Lot Argument Against IBE',
      sourceAnchor: 'Bas van Fraassen, Laws and Symmetry (1989), Ch. 6',
      stem: 'What is Bas van Fraassen’s "Argument from the Bad Lot" against Inference to the Best Explanation (IBE) as a defense of scientific realism?',
      options: [
        'Even if we pick the best explanation among our *currently formulated* rival theories, we have no non-question-begging guarantee that the true theory isn’t an unconceived alternative outside our current "lot"',
        'Scientists deliberately test broken laboratory glassware',
        'Explanatory simplicity always guarantees literal truth',
        'Bayesian priors cannot be updated by conditionalization',
      ],
      correctIndex: 0,
      correctExplanation:
        'IBE only ranks theories *we have thought of so far*; to infer that the winner is *true* (rather than merely the best of a bad lot), the realist must already assume we are naturally predisposed to hit upon truth—begging the question against empiricism.',
      distractorAnalysis: {
        1: {
          trapName: 'Literal Lab Ware',
          whyTempting: 'Industrial "bad lot" means defective batch.',
          refutation: 'In philosophy of science, the "lot" is the pool of candidate explanatory hypotheses.',
        },
        2: {
          trapName: 'Realist Assumption',
          whyTempting: 'Realists treat explanatory virtues as truth-tropic.',
          refutation: 'Van Fraassen argues simplicity and elegance are pragmatic virtues, not truth-guarantees.',
        },
        3: {
          trapName: 'Bayesian Misreading',
          whyTempting: 'Van Fraassen discusses Bayes in *Laws and Symmetry*.',
          refutation: 'Van Fraassen endorses coherent Bayesian conditionalization while arguing IBE adds an illegitimate extra truth-rule.',
        },
      },
    },
    {
      id: 'pos-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Stanford’s Problem of Unconceived Alternatives',
      sourceAnchor: 'P. Kyle Stanford, Exceeding Our Grasp (2006)',
      stem: 'How does Kyle Stanford’s "Problem of Unconceived Alternatives" refine Laudan’s Pessimistic Meta-Induction against selective scientific realism?',
      options: [
        'It shows empirically across historical physics, biology, and chemistry that even our best past scientists repeatedly failed to conceive equally or more empirically successful theoretical alternatives that were later discovered—giving us inductive reason to expect unimagined alternatives today',
        'It proves scientists lack imagination completely',
        'It denies that Einstein’s General Relativity improved on Newton',
        'It defends Kuhn’s normal science as infallible',
      ],
      correctIndex: 0,
      correctExplanation:
        'Stanford argues the issue isn’t just that old theories failed, but *why*: human investigators face cognitive limitations that leave vast swathes of theoretical possibility space unconceived, undermining claims that current best theories uniquely capture reality.',
      distractorAnalysis: {
        1: {
          trapName: 'Psychological Insult',
          whyTempting: 'Focuses on scientist limits.',
          refutation: 'Stanford studies brilliant figures (Newton, Darwin, Maxwell) to show even top intellects miss radically different conceptual spaces.',
        },
        2: {
          trapName: 'Progress Denial',
          whyTempting: 'Anti-realists challenge truth.',
          refutation: 'Stanford explicitly affirms massive *empirical and predictive progress* (Einstein vastly exceeded Newton’s grasp).',
        },
        3: {
          trapName: 'Infallibilism',
          whyTempting: 'None.',
          refutation: 'Stanford’s historical induction emphasizes the fallibility of settled scientific consensus.',
        },
      },
    },
    {
      id: 'pos-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Woodward’s Interventionist Account of Causation',
      sourceAnchor: 'James Woodward, Making Things Happen (2003)',
      stem: 'In James Woodward’s interventionist theory, what makes a generalization $Y = f(X)$ genuinely *causal/explanatory* rather than a mere accidental correlation?',
      options: [
        'It remains *invariant* under an ideal surgical intervention changing $X$, such that manipulating $X$ (and nothing else except through $X$) reliably changes $Y$',
        'It must be a fundamental, exceptionless law of quantum gravity',
        'It appears in at least three nineteenth-century textbooks',
        'Changing $Y$ also alters $X$ symmetrically',
      ],
      correctIndex: 0,
      correctExplanation:
        'Woodward replaces Hempel’s exceptionless universal laws with *invariance under interventions*: special-science generalizations with narrow scopes can be robustly explanatory provided they answer "what-if-things-had-been-different" intervention questions.',
      distractorAnalysis: {
        1: {
          trapName: 'Fundamentalist Physics Trap',
          whyTempting: 'Hempel demanded universal exceptionless laws.',
          refutation: 'Woodward explicitly developed interventionism so biology, economics, and neuroscience count as genuinely causal without fundamental physics laws.',
        },
        2: {
          trapName: 'Authority Fallacy',
          whyTempting: 'None.',
          refutation: 'Textbook frequency has nothing to do with intervention invariance.',
        },
        3: {
          trapName: 'Symmetry Error',
          whyTempting: 'Correlations are symmetric.',
          refutation: 'Causal interventions are strictly *asymmetric*: intervening on a storm drops a barometer, whereas smashing a barometer needle does not summon a storm.',
        },
      },
    },
    {
      id: 'pos-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Selective Realism (Psillos’s Divide et Impera)',
      sourceAnchor: 'Stathis Psillos, Scientific Realism: How Science Tracks Truth (1999)',
      stem: 'How does Stathis Psillos’s *divide et impera* ("divide and conquer") strategy defend realism against Laudan’s Pessimistic Meta-Induction?',
      options: [
        'By claiming every rejected historical entity (like phlogiston) still secretly exists',
        'By abandoning belief in all unobservable entities',
        'By distinguishing *essential/working posits* that genuinely powered a past theory’s novel predictive success from *idle/auxiliary posits* (like caloric’s fluid substance) that were never strictly needed for those derivations',
        'By insisting no scientific revolution ever occurred',
      ],
      correctIndex: 2,
      correctExplanation:
        'Psillos examines cases like caloric heat theory (Carnot/Laplace) to show the mathematically working assumptions (energy conservation/adiabatic relations) survived into thermodynamics, whereas the idle ontology of caloric fluid was dispensable.',
      distractorAnalysis: {
        0: {
          trapName: 'Blanket Resurrection',
          whyTempting: 'Realists defend continuity.',
          refutation: 'Psillos freely agrees phlogiston and caloric fluid do *not* exist—his point is to separate the wheat from the chaff.',
        },
        1: {
          trapName: 'Constructive Empiricist Surrender',
          whyTempting: 'Dropping caloric sounds cautious.',
          refutation: 'Psillos defends full *entity and truth realism* for working unobservable posits (like atoms, electrons, DNA).',
        },
        3: {
          trapName: 'Static History Myth',
          whyTempting: 'None.',
          refutation: 'Selective realism presupposes real historical theory changes.',
        },
      },
    },
    {
      id: 'pos-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Cartwright’s Nomological Machines',
      sourceAnchor: 'Nancy Cartwright, The Dappled World (1999)',
      stem: 'What does Nancy Cartwright mean by a "nomological machine" in her philosophy of science?',
      options: [
        'A sufficiently stable, shielded arrangement of components with stable *capacities* (such as a planetary system, shielded pendulum, or laser cavity) whose repeated operation gives rise to an empirical regularity or law',
        'A supercomputer that automatically proves mathematical theorems',
        'An algorithm that replaces laboratory experiments with pure speculation',
        'A divine decree governing all corners of an unstructured universe',
      ],
      correctIndex: 0,
      correctExplanation:
        'For Cartwright, universal regularities don’t float freely everywhere; laws emerge only inside stable, often artificially engineered *nomological machines* where disturbing factors are shielded so causal capacities act cleanly.',
      distractorAnalysis: {
        1: {
          trapName: 'AI Literalism',
          whyTempting: '"Machine" evokes software.',
          refutation: 'A nomological machine is any physical setup (natural like the solar system or engineered like a circuit) producing stable regularities.',
        },
        2: {
          trapName: 'Rationalist Reversal',
          whyTempting: 'None.',
          refutation: 'Cartwright stresses concrete laboratory shielding and physical capacities over armchair abstraction.',
        },
        3: {
          trapName: 'Universalist Fundamentalism',
          whyTempting: 'Classical physics treats laws as ubiquitous decrees.',
          refutation: 'Cartwright’s *Dappled World* opposes ubiquitous fundamentalism in favor of patchwork localized capacities.',
        },
      },
    },
    {
      id: 'pos-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Stanford / Duhem Contrastive Underdetermination',
      sourceAnchor: 'W. V. O. Quine (1975); Larry Laudan (1990)',
      stem: 'What distinguishes *contrastive* (weak) underdetermination from *holistic* (Duhem-Quine) underdetermination?',
      options: [
        'Contrastive underdetermination holds that any single hypothesis can be saved by tweaking auxiliaries, while holistic underdetermination holds two distinct theories predict identical observations',
        'They are two identical names for Popperian falsification',
        'Contrastive underdetermination applies only to ethics',
        'Contrastive underdetermination asserts that for any theory $T$, there exist empirically equivalent rival theories $T’$ sharing all observational consequences; holistic underdetermination asserts that a failed prediction alone does not dictate *which* belief in a theoretical bundle to revise',
      ],
      correctIndex: 3,
      correctExplanation:
        'Holistic underdetermination (Duhem-Quine) concerns *how* to respond to an empirical mismatch within one theory+auxiliaries bundle; contrastive underdetermination concerns whether *all possible evidence* fails to decide between empirically equivalent rival theories.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Definition Swap',
          whyTempting: 'Both use the term "underdetermination."',
          refutation: 'Swaps the definitions of contrastive (empirically equivalent rivals) and holistic (bundle revision).',
        },
        1: {
          trapName: 'Popperian Confusion',
          whyTempting: 'Underdetermination challenges Popper.',
          refutation: 'Both underdetermination arguments pose serious obstacles *to* naive Popperian falsification.',
        },
        2: {
          trapName: 'Domain Misplacement',
          whyTempting: 'Value judgments can be underdetermined.',
          refutation: 'Both underdetermination theses are core epistemological doctrines in philosophy of science.',
        },
      },
    },
    {
      id: 'pos-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Kuhn on Epistemic Values vs. Rules',
      sourceAnchor: 'Thomas Kuhn, "Objectivity, Value Judgment, and Theory Choice" (1977)',
      stem: 'How did Thomas Kuhn respond in 1977 to critics who accused *The Structure of Scientific Revolutions* of making paradigm choice subjective and irrational?',
      options: [
        'By identifying five shared canonical *epistemic values* (accuracy, consistency, scope, simplicity, fruitfulness) that guide rational theory choice while functioning as flexible *values* rather than rigid algorithmic rules',
        'By claiming paradigm choice is decided solely by astrological horoscopes',
        'By conceding that a single universal mathematical formula decides every scientific debate automatically',
        'By retracting the concept of paradigms entirely',
      ],
      correctIndex: 0,
      correctExplanation:
        'Kuhn explained that scientists share five core criteria—accuracy, internal/external consistency, broad scope, simplicity, and fruitfulness—yet reasonable scientists weigh and interpret them differently during crises, explaining disagreement without irrationality.',
      distractorAnalysis: {
        1: {
          trapName: 'Irrationalist Caricature',
          whyTempting: 'Critics like Lakatos charged Kuhn with "mob psychology."',
          refutation: 'Kuhn explicitly wrote his 1977 essay to rebut charges of irrationalism.',
        },
        2: {
          trapName: 'Algorithmic Retreat',
          whyTempting: 'Rules guarantee consensus.',
          refutation: 'Kuhn’s key insight is the distinction between *rules* (deterministic) and *values* (shared yet admitting reasoned divergence in weighting).',
        },
        3: {
          trapName: 'Self-Erasure Myth',
          whyTempting: 'Kuhn later refined "paradigm" into "disciplinary matrix" and "exemplar."',
          refutation: 'Refining terminology clarified paradigms rather than retracting his account of theory choice.',
        },
      },
    },
    {
      id: 'pos-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Salmon’s Causal-Mechanical Model',
      sourceAnchor: 'Wesley Salmon, Scientific Explanation and the Causal Structure of the World (1984)',
      stem: 'How did Wesley Salmon distinguish a genuine *causal process* (like a moving baseball) from a *pseudo-process* (like a spot of light sweeping across a distant wall)?',
      options: [
        'Genuine causal processes always move faster than the speed of light',
        'Pseudo-processes violate thermodynamics',
        'Genuine causal processes can transmit a local modification ("mark transmission") along their spacetime trajectory without ongoing external intervention, whereas pseudo-processes cannot',
        'Only microscopic subatomic particles count as causal processes',
      ],
      correctIndex: 2,
      correctExplanation:
        'Drawing on Reichenbach, Salmon used the "mark criterion" (later refined via conserved-quantity transfer with Phil Dowe): scuffed chalk on a baseball travels with the ball, whereas placing red cellophane at one point on a wall does not keep the sweeping light spot red farther along.',
      distractorAnalysis: {
        0: {
          trapName: 'Relativity Violation',
          whyTempting: 'A sweeping spotlight spot *can* exceed $c$ across a distant wall—that’s why it’s a pseudo-process!',
          refutation: 'The ability of a spot to sweep faster than $c$ proves it transmits no causal mark or conserved energy; real causal processes obey relativistic limits.',
        },
        1: {
          trapName: 'Thermodynamic Confusion',
          whyTempting: 'Energy conservation relates to Dowe’s later revision.',
          refutation: 'A sweeping spotlight obeys thermodynamics completely; it simply isn’t a single causal entity transmitting marks.',
        },
        3: {
          trapName: 'Micro-Only Bias',
          whyTempting: 'Fundamental physics is microscopic.',
          refutation: 'Salmon’s canonical example is literally a macroscopic baseball and a shadow/spotlight.',
        },
      },
    },
    {
      id: 'pos-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Standpoint Epistemology in Science',
      sourceAnchor: 'Sandra Harding, Whose Science? Whose Knowledge? (1991); Alison Wylie (2003)',
      stem: 'What does Sandra Harding’s concept of "strong objectivity" propose in feminist philosophy of science?',
      options: [
        'Abandoning empirical testing altogether',
        'Broadening scientific inquiry to scrutinize the hidden background assumptions of dominant communities by integrating insights from socially marginalized epistemic standpoints ("starting from marginalized lives")',
        'Restricting physics laboratories exclusively to one demographic group',
        'Replacing biology with pure deductive logic',
      ],
      correctIndex: 1,
      correctExplanation:
        'Harding argues conventional "weak objectivity" leaves unexamined the culturally shared biases of homogeneous research communities; "strong objectivity" strengthens empirical rigor by reflexively examining background assumptions through diverse situated perspectives.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Empiricist Strawman',
          whyTempting: 'Standpoint theory critiques traditional objectivity.',
          refutation: 'Standpoint theorists seek *stronger* empirical accountability by exposing blind spots (e.g., in primatology or clinical medicine).',
        },
        2: {
          trapName: 'Exclusionary Inversion',
          whyTempting: '"Standpoint" sounds tied to identity quotas.',
          refutation: 'Epistemic standpoints are achieved critical perspectives grounded in social location, meant to *expand* critical scrutiny rather than enforce monopoly exclusion.',
        },
        3: {
          trapName: 'Rationalist Drift',
          whyTempting: 'None.',
          refutation: 'Harding’s project is firmly situated in empirical social and biological sciences.',
        },
      },
    },
    {
      id: 'pos-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Semantic vs. Syntactic View of Theories',
      sourceAnchor: 'Patrick Suppes (1960); Bas van Fraassen (1980); Ronald Giere (1988)',
      stem: 'How does the "semantic view" of scientific theories differ from the older logical-empiricist "syntactic (received) view"?',
      options: [
        'The semantic view claims theories have no empirical content',
        'The syntactic view forbids using first-order predicate logic',
        'The semantic view reduces physics to English grammar rules',
        'Instead of identifying a theory with an axiomatic set of linguistic sentences plus correspondence rules, the semantic view identifies a theory with a family of non-linguistic *models* (state-space structures) that map onto real-world systems by similarity or isomorphism',
      ],
      correctIndex: 3,
      correctExplanation:
        'Suppes, van Fraassen, and Giere argued that Newton’s mechanics is the same theory whether written in English, French, Cartesian, or Hamiltonian coordinates—best represented directly as a class of mathematical models rather than language-bound axioms.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Empirical Distortion',
          whyTempting: 'Focuses on abstract models.',
          refutation: 'Models connect directly to empirical phenomena via structural embedding or similarity.',
        },
        1: {
          trapName: 'Syntactic Reversal',
          whyTempting: 'Both sound technical.',
          refutation: 'The syntactic view *relied* centrally on axiomatization in first-order predicate logic.',
        },
        2: {
          trapName: 'Terminology Trap',
          whyTempting: '"Semantic" usually means linguistic meaning.',
          refutation: 'In model theory (Tarski/Suppes), "semantics" refers to *models/structures* satisfying axioms, freeing theories from particular linguistic syntax.',
        },
      },
    },
    {
      id: 'pos-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Naturalized Philosophy of Science & Induction',
      sourceAnchor: 'W. V. O. Quine, "Epistemology Naturalized" (1969); Penelope Maddy (2007)',
      stem: 'What methodological shift does Quine’s "Epistemology Naturalized" demand for philosophy of science?',
      options: [
        'A return to Cartesian clear and distinct innate foundations prior to all science',
        'Treating philosophy of science as continuous with empirical science itself—studying from *within* our best psychology, linguistics, and physics how human organisms project theories from sensory stimulation rather than seeking an external "first philosophy"',
        'Replacing physics with evolutionary ethics',
        'Banning empirical experiments in psychology',
      ],
      correctIndex: 1,
      correctExplanation:
        'Recognizing Carnap’s rational-reconstruction program could not deduce science from pure sense-data, Quine placed epistemology inside empirical science ("Neurath’s boat"): we use science to understand how science succeeds.',
      distractorAnalysis: {
        0: {
          trapName: 'Foundationalist Reversal',
          whyTempting: 'Traditional epistemology sought a priori foundations.',
          refutation: 'Quine explicitly *rejected* Cartesian/Carnapian first-philosophy foundations.',
        },
        2: {
          trapName: 'Domain Confusion',
          whyTempting: '"Naturalized" sounds like biological evolution.',
          refutation: 'Quine naturalizes *epistemology* into cognitive/sensory psychology and linguistics, not physics into ethics.',
        },
        3: {
          trapName: 'Anti-Empirical Contradiction',
          whyTempting: 'None.',
          refutation: 'Quine makes empirical psychology central to naturalized epistemology.',
        },
      },
    },
    {
      id: 'pos-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Mechanistic vs. Covering-Law Biology',
      sourceAnchor: 'John Beatty (1995); Elliott Sober (1993); Machamer, Darden & Craver (2000)',
      stem: 'What does John Beatty’s "Evolutionary Contingency Thesis" claim about putative biological laws (such as Mendel’s First Law of segregation)?',
      options: [
        'Biological laws hold with identical physical necessity everywhere in every universe',
        'Distinctively biological generalizations are either mathematical/statistical tautologies or *evolutionarily contingent* outcomes of historical selection (with exceptions like meiotic drive) rather than exceptionless universal laws of nature',
        'Genetics is completely independent of chemistry',
        'Darwinian evolution violates mathematics',
      ],
      correctIndex: 1,
      correctExplanation:
        'Beatty points out that even Mendel’s 50:50 segregation ratio evolved contingently and can be broken by evolutionary "segregation distorters" (meiotic drive)—explaining why biology relies on historical mechanisms and models rather than universal exceptionless Hempel-style laws.',
      distractorAnalysis: {
        0: {
          trapName: 'Physical-Law Assimilation',
          whyTempting: 'Classical unity-of-science views expected strict laws in every domain.',
          refutation: 'Beatty specifically explains why biology lacks exceptionless laws akin to physics.',
        },
        2: {
          trapName: 'Vitalist Leap',
          whyTempting: 'Biology is autonomous from physics laws.',
          refutation: 'Biological contingency stems from *history* within physical constraints, not chemical independence.',
        },
        3: {
          trapName: 'Formal Nonsense',
          whyTempting: 'None.',
          refutation: 'Population genetics is deeply mathematical; Beatty distinguishes mathematical theorems from contingent empirical generalizations.',
        },
      },
    },

    // EXPERT (Q39 - Q50)
    {
      id: 'pos-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Newman’s Objection to Pure Structural Realism',
      sourceAnchor: 'M. H. A. Newman (1928); John Worrall & Elie Zahar (2001); James Ladyman (1998)',
      stem: 'What fatal triviality problem did mathematician M. H. A. Newman (1928) raise against Bertrand Russell’s purely structuralist epistemology—which contemporary Structural Realists must overcome?',
      options: [
        'That mathematics contains zero infinite sets',
        'Given any collection of objects of cardinality $N$, set theory guarantees *there trivially exists* some abstract relation instantiating *any* compatible mathematical structure—reducing purely formal Ramsey-sentence structuralism to an empty claim about cardinality unless relations are constrained as physical/causal/modal',
        'That Ramsey sentences cannot express universal quantifiers',
        'That Maxwell’s equations contain division by zero',
      ],
      correctIndex: 1,
      correctExplanation:
        'Newman showed against Russell’s *Analysis of Matter* that saying "the unobservable world has relational structure $W$ (for some existentially quantified relation $R$)" is automatically satisfied by *any* set of the right cardinality—forcing modern ESR/OSR to restrict quantification to *natural/physical/modal* relations (Worrall/Zahar, Ladyman).',
      distractorAnalysis: {
        0: {
          trapName: 'Set-Theory Falsehood',
          whyTempting: 'Newman’s proof uses set theory and cardinality.',
          refutation: 'Set theory abundantly has infinite sets; that abundance of arbitrary relations is precisely what generates Newman’s triviality.',
        },
        2: {
          trapName: 'Logical Misreading',
          whyTempting: 'Ramsey sentences replace theoretical predicates with *existential* second-order quantifiers.',
          refutation: 'Ramsey sentences handle quantifiers cleanly; the triviality comes from unconstrained existential quantification over arbitrary set-theoretic extensions.',
        },
        3: {
          trapName: 'Physics Nonsense',
          whyTempting: 'Worrall invokes Maxwell’s equations.',
          refutation: 'Newman’s objection is a purely logical/model-theoretic proof from 1928.',
        },
      },
    },
    {
      id: 'pos-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Ontic Structural Realism & Quantum Entanglement',
      sourceAnchor: 'James Ladyman (1998); Steven French & James Ladyman (2003); Ladyman & Ross (2007)',
      stem: 'Why do Ontic Structural Realists (Ladyman, French, Ross) invoke quantum mechanics—specifically permutation invariance for indistinguishable bosons/fermions and EPR entanglement—to argue against traditional "object-first" metaphysics?',
      options: [
        'Because quantum statistics (Bose-Einstein / Fermi-Dirac) and entangled singlet states undermine classical haecceitism and intrinsic individual properties—showing relational entanglement structure is more fundamental than self-standing individual objects',
        'Because quantum particles have tiny painted name-tags',
        'Because quantum physics proves reality has zero mathematical structure',
        'Because Niels Bohr proved Newtonian corpuscles are fundamental',
      ],
      correctIndex: 0,
      correctExplanation:
        'In entangled states (like an antisymmetric spin-singlet), individual particles lack definite intrinsic spin properties prior to joint relational structure, and permutation symmetry strips indistinguishable particles of classical individuality ("particles as individuals" vs. OSR).',
      distractorAnalysis: {
        1: {
          trapName: 'Classical Individuality Projection',
          whyTempting: 'Classical Boltzmann particles are distinguishable.',
          refutation: 'Quantum statistics explicitly refute classical label-distinct individuality.',
        },
        2: {
          trapName: 'Anti-Structural Inversion',
          whyTempting: 'Quantum uncertainty limits classical trajectories.',
          refutation: 'OSR argues *relational structure* is ontologically supreme, the exact opposite of lacking structure.',
        },
        3: {
          trapName: 'Historical Absurdity',
          whyTempting: 'Bohr debated Einstein on quantum mechanics.',
          refutation: 'Bohr’s complementarity rejected classical particle trajectories, never asserting Newtonian corpuscles were fundamental.',
        },
      },
    },
    {
      id: 'pos-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Epistemic vs. Ontic SR Objections (Chakravartty)',
      sourceAnchor: 'Anjan Chakravartty (2007); Stathis Psillos (2001)',
      stem: 'What core conceptual objection do critics like Anjan Chakravartty and Stathis Psillos press against radical Ontic Structural Realism’s claim that "there are relations without relata"?',
      options: [
        'That relata are always immaterial mental spirits',
        'That physicists never write equations with two variables',
        'That relations without relata are logically impossible or unintelligible unless softened into moderate structuralism where relata and relations are ontologically co-primary without intrinsic non-relational essences',
        'That structural realism denies Fresnel’s optical equations',
      ],
      correctIndex: 2,
      correctExplanation:
        'Critics object that "relations without relata" sounds incoherent ("a grin without a Cheshire cat"); in response, moderate OSR (Esfeld & Lam) grants thin relata lacking *intrinsic* properties, while radical OSR treats individuals strictly as heuristic abstractions.',
      distractorAnalysis: {
        0: {
          trapName: 'Berkeleyan Idealism Intrusion',
          whyTempting: 'Critics of matter invoke spirits.',
          refutation: 'Psillos and Chakravartty are materialist scientific realists arguing for physical entities/properties.',
        },
        1: {
          trapName: 'Algebraic Falsehood',
          whyTempting: 'Relations map variables.',
          refutation: 'Equations routinely relate variables; the debate is metaphysical—whether physical relations require underlying entities.',
        },
        3: {
          trapName: 'Historical Reversal',
          whyTempting: 'None.',
          refutation: 'Fresnel’s equations are the founding pillar of structural realism.',
        },
      },
    },
    {
      id: 'pos-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Quine-Duhem vs. Glymour’s Bootstrapping',
      sourceAnchor: 'Clark Glymour, Theory and Evidence (1980)',
      stem: 'How does Clark Glymour’s "bootstrap confirmation" attempt to circumvent both pure hypothetico-deductive confirmation and radical Quinean holism?',
      options: [
        'By rejecting all auxiliary hypotheses in physics',
        'By asserting scientists literally pull themselves up by leather shoes',
        'By using *parts* of a theory (auxiliary hypotheses) to compute values for theoretical quantities from observed data and feeding those values back to test *distinct* target hypotheses inside the theory—avoiding indiscriminate holism',
        'By adopting Popper’s ban on positive confirmation',
      ],
      correctIndex: 2,
      correctExplanation:
        'Glymour showed that even within one theory (e.g., Newtonian gravitation or ideal gas law), distinct sub-hypotheses can be selectively tested against observations using independent sub-parts of the theory to determine theoretical quantities, blocking "everything confirms everything" holism.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Auxiliary Error',
          whyTempting: 'Glymour wants localized testing.',
          refutation: 'Bootstrapping actively *uses* auxiliary hypotheses strategically rather than rejecting them.',
        },
        1: {
          trapName: 'Literal Idiom Joke',
          whyTempting: 'Münchhausen trilemma uses the boot metaphor.',
          refutation: 'Glymour’s bootstrapping is a precise formal theory of relative confirmation.',
        },
        3: {
          trapName: 'Popperian Confusion',
          whyTempting: 'Both refine testing.',
          refutation: 'Glymour is building a positive *confirmation* theory, directly opposed to Popper’s anti-inductivism.',
        },
      },
    },
    {
      id: 'pos-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Miller-Tichý Theorem & Truthlikeness',
      sourceAnchor: 'Pavel Tichý (1974); David Miller (1974); Ilkka Niiniluoto (1987)',
      stem: 'How did post-1974 philosophers of science (such as Ilkka Niiniluoto and Pavel Tichý) repair Popper’s theory of verisimilitude after the Miller-Tichý refutation?',
      options: [
        'By declaring truth impossible to define mathematically',
        'By proving every false theory has zero truth content',
        'By shifting from Popper’s set-theoretic consequence comparison to *similarity/distance metrics* over Hintikka constituents or possible-world state descriptions (measuring closeness to the true complete world-description)',
        'By adopting Kuhn’s complete rejection of truth',
      ],
      correctIndex: 2,
      correctExplanation:
        'Tichý and Niiniluoto developed the "likeness/similarity approach" using Hintikka’s distributive normal forms (constituents): even a false theory can lie measurably closer in state-space distance to the true constituent than a rival false theory.',
      distractorAnalysis: {
        0: {
          trapName: 'Defeatist Surrender',
          whyTempting: 'Miller-Tichý crushed Popper’s 1963 formula.',
          refutation: 'Tichý himself pioneered the formal similarity-based rescue right alongside his refutation.',
        },
        1: {
          trapName: 'Logical Falsehood',
          whyTempting: 'False conjunctions contain error.',
          refutation: 'Every false theory has infinitely many true deductive consequences (e.g., "Earth orbits Sun" inside a flawed model).',
        },
        3: {
          trapName: 'Anti-Realist Flight',
          whyTempting: 'Kuhn doubted convergence to truth.',
          refutation: 'Niiniluoto’s truthlikeness framework is a flagship defense of *critical scientific realism*.',
        },
      },
    },
    {
      id: 'pos-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Humean Supervenience vs. Dispositional Essentialism',
      sourceAnchor: 'David Lewis (1994); Alexander Bird, Nature’s Metaphysics (2007)',
      stem: 'What fundamental debate divides David Lewis’s "Best Systems" (Mill-Ramsey-Lewis) account of laws of nature from Alexander Bird’s Dispositional Essentialism?',
      options: [
        'Whether laws are *descriptive summaries* supervening passively on a mosaic of categorical Humean facts (maximizing simplicity and strength) or *metaphysically necessary relations* grounded in essentially dispositional/causal properties',
        'Whether laws of nature are written in Latin or Greek',
        'Whether physics uses differential calculus',
        'Whether counterfactuals are completely meaningless in English',
      ],
      correctIndex: 0,
      correctExplanation:
        'For Lewis, laws have no governing power over the Humean mosaic—they are merely the axioms of the best (simplest + strongest) deductive systematization of actual events; for Bird, fundamental properties like electric charge *essentially* confer causal powers, making laws metaphysically necessary.',
      distractorAnalysis: {
        1: {
          trapName: 'Linguistic Trivia',
          whyTempting: 'None.',
          refutation: 'The dispute is metaphysical: Humean contingency vs. dispositional necessity.',
        },
        2: {
          trapName: 'Formal Irrelevance',
          whyTempting: 'Best Systems systematize physics equations.',
          refutation: 'Both sides accept physical mathematics; they dispute what makes laws *laws*.',
        },
        3: {
          trapName: 'Counterfactual Misreading',
          whyTempting: 'Laws support counterfactuals.',
          refutation: 'David Lewis famously built possible-worlds semantics *to make* counterfactuals rigorous.',
        },
      },
    },
    {
      id: 'pos-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Van Fraassen’s Voluntarism & Constructive Empiricism',
      sourceAnchor: 'Bas van Fraassen, The Empirical Stance (2002)',
      stem: 'In *The Empirical Stance* (2002), why did Bas van Fraassen reframe empiricism as a philosophical *stance* rather than a propositional doctrine like "All knowledge comes from experience"?',
      options: [
        'Because any foundational doctrinal statement of empiricism (e.g., "empiricism is true and metaphysics is false") fails to be self-supporting under empiricist standards—making empiricism an attitude/commitment of epistemic modesty and rebellion against metaphysical excess',
        'Because he discovered that Cartesian innate ideas are literally true',
        'Because he abandoned Constructive Empiricism for naive realism',
        'Because stances cannot be criticized rationally',
      ],
      correctIndex: 0,
      correctExplanation:
        'Van Fraassen points out that "empiricism alone gives knowledge" is not itself an empirical discovery; treating empiricism as a *stance* (a cluster of values, policies, and commitments) avoids self-refutation while preserving constructive empiricism.',
      distractorAnalysis: {
        1: {
          trapName: 'Rationalist Capitulation',
          whyTempting: 'Critiquing empiricist slogans sounds pro-rationalist.',
          refutation: 'Van Fraassen’s stance-empiricism defends empiricism against analytic metaphysics.',
        },
        2: {
          trapName: 'Realist Inversion',
          whyTempting: 'Late-career shifts happen.',
          refutation: 'Van Fraassen remained an unflinching Constructive Empiricist.',
        },
        3: {
          trapName: 'Irrationalist Error',
          whyTempting: 'Attitudes sound subjective.',
          refutation: 'Van Fraassen argues stances are rationally evaluable for coherence, pragmatics, and avoidance of epistemic sabotage.',
        },
      },
    },
    {
      id: 'pos-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Pleistocene/Stanford vs. Chakravartty Semirealism',
      sourceAnchor: 'Anjan Chakravartty, A Metaphysics for Scientific Realism (2007)',
      stem: 'How does Anjan Chakravartty’s "Semirealism" synthesize Entity Realism (Hacking) and Structural Realism (Worrall)?',
      options: [
        'By rejecting both causation and mathematical structure',
        'By claiming half of every physics textbook is fictional poetry',
        'By distinguishing *detection properties* (causal properties we reliably interact with and track via concrete equations, which merit realist belief) from *auxiliary properties* (speculative unconfirmed theoretical ornament), unifying causal properties with structural relations',
        'By endorsing Ladyman’s elimination of all objects',
      ],
      correctIndex: 2,
      correctExplanation:
        'Chakravartty notes that Hacking’s entity realism needs some theoretical description to identify what we manipulate, while Worrall’s structuralism needs physical causal content to beat Newman’s objection; Semirealism anchors structural equations directly in *detection properties* we causally detect.',
      distractorAnalysis: {
        0: {
          trapName: 'Nihilist Misreading',
          whyTempting: 'None.',
          refutation: 'Semirealism embraces *both* causal detection and mathematical structure.',
        },
        1: {
          trapName: 'Literal "Semi" Joke',
          whyTempting: 'Prefix "semi-" sounds half-and-half.',
          refutation: 'Semirealism is principled selective realism grounded in minimal causal-detection criteria, not 50% fiction.',
        },
        3: {
          trapName: 'Radical OSR Assimilation',
          whyTempting: 'Both discuss structure.',
          refutation: 'Chakravartty explicitly critiques radical OSR’s "relations without relata" and preserves causal property-bearers.',
        },
      },
    },
    {
      id: 'pos-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Models as Mediators & Fictions',
      sourceAnchor: 'Mary Morgan & Margaret Morrison (1999); Roman Frigg (2010)',
      stem: 'In Mary Morgan and Margaret Morrison’s "Models as Mediators" framework, why are scientific models regarded as partially *autonomous* from both high-level theory and raw empirical data?',
      options: [
        'Because models never relate to real experiments',
        'Because models are constructed partly from theory, partly from data, and partly from extra approximations, idealizations, and local constraints—allowing them to mediate creatively and teach us new things neither pure theory nor raw data reveals alone',
        'Because models are guaranteed to be exact 1:1 replicas of the universe',
        'Because only computer simulations count as models',
      ],
      correctIndex: 1,
      correctExplanation:
        'Against viewing models as simple deductive deductions from top-down theory, Morgan and Morrison show models (like Prandtl’s boundary-layer model or the Phillips hydraulic economy machine) function as semi-autonomous instruments of investigation bridging theory and world.',
      distractorAnalysis: {
        0: {
          trapName: 'Isolation Fallacy',
          whyTempting: '"Autonomous" sounds disconnected.',
          refutation: 'Partial autonomy enables models to *mediate* effectively *between* theory and real-world data.',
        },
        2: {
          trapName: '1:1 Map Fallacy',
          whyTempting: 'Idealization reduces accuracy.',
          refutation: 'Idealizations and deliberate distortions are precisely what make models tractable and informative.',
        },
        3: {
          trapName: 'Digital Narrowing',
          whyTempting: 'Modern science relies on software sims.',
          refutation: 'Morgan and Morrison cover mathematical equations, physical scale models, and computational models alike.',
        },
      },
    },
    {
      id: 'pos-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Kuhn vs. Logical Empiricism on Scientific Progress',
      sourceAnchor: 'Thomas Kuhn (1962), Ch. 13; Michael Friedman (2001)',
      stem: 'How does Thomas Kuhn characterize "scientific progress" across revolutions if later paradigms do *not* converge asymptotically toward one final mind-independent metaphysical truth?',
      options: [
        'In Darwinian evolutionary terms: progress *away from* primitive beginnings—measured by increasing puzzle-solving precision, specialization, and predictive scope—rather than progress *toward* a predetermined teleological goal of Truth',
        'As complete illusion with zero improvement in puzzle-solving',
        'As steady return to Aristotelian physics',
        'As purely linguistic refinement of Vienna Circle protocol sentences',
      ],
      correctIndex: 0,
      correctExplanation:
        'In his closing chapter, Kuhn draws an explicit analogy to Darwinian evolution: science evolves from earlier stages toward greater problem-solving fitness and niche specialization without needing a final pre-set metaphysical Truth endpoint.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Progress Caricature',
          whyTempting: 'Denying teleological truth sounds like denying progress.',
          refutation: 'Kuhn forcefully affirmed unmistakable cumulative growth in *puzzle-solving power* across revolutions.',
        },
        2: {
          trapName: 'Regression Absurdity',
          whyTempting: 'Kuhn famously described suddenly "understanding" Aristotle’s physics.',
          refutation: 'Understanding Aristotle’s coherence historically does not mean science regresses to it.',
        },
        3: {
          trapName: 'Positivist Assimilation',
          whyTempting: 'Friedman connects Kuhn back to neo-Kantian relativized a priori.',
          refutation: 'Kuhn broke decisively with Vienna Circle protocol-sentence reductionism.',
        },
      },
    },
    {
      id: 'pos-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Chang’s Epistemic Iteration & Pluralism',
      sourceAnchor: 'Hasok Chang, Inventing Temperature (2004) & Is Water H2O? (2012)',
      stem: 'How does Hasok Chang’s "epistemic iteration" explain how scientists measure physical quantities (like temperature) accurately without falling into circularity when no infallible foundational standard exists?',
      options: [
        'By starting from an imperfect provisional standard (e.g., bodily sensation or mercury expansion) and iteratively using successive empirical findings to refine, correct, and cross-validate the very instruments and concepts used to measure it',
        'By declaring measurement impossible in empirical physics',
        'By relying purely on a priori Platonic geometry',
        'By outlawing competing measurement traditions simultaneously',
      ],
      correctIndex: 0,
      correctExplanation:
        'Chang traces thermometry’s history to show how coherence-building *epistemic iteration* bootstraps progressive self-correction out of initially fallible conventions, coupled with "active normative epistemic pluralism" keeping multiple research avenues alive.',
      distractorAnalysis: {
        1: {
          trapName: 'Skeptical Dead-End',
          whyTempting: 'Circularity problems often motivate skepticism.',
          refutation: 'Chang’s entire project explains how progressive precision *actually succeeds* despite lack of foundational certainty.',
        },
        2: {
          trapName: 'Rationalist Flight',
          whyTempting: 'Avoids messy circularity.',
          refutation: 'Thermometry required messy experimental engineering with gases, freezing points, and thermodynamics.',
        },
        3: {
          trapName: 'Monist Inversion',
          whyTempting: 'Kuhn stressed paradigm monopoly.',
          refutation: 'Chang famously champions *scientific pluralism* ("complementary science"), opposing monistic monopolies.',
        },
      },
    },
    {
      id: 'pos-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Predictive Power vs. Explanatory Accommodation (Lakatos/Zahar/Hitchcock-Sober)',
      sourceAnchor: 'Elie Zahar (1973); Christopher Hitchcock & Elliott Sober (2004)',
      stem: 'In debates over *predictivism* (why novel predictions confirm theories better than fitting already-known data), how do Hitchcock and Sober (2004) diagnose the advantage of novel prediction using Akaike Information Criterion (AIC) model selection?',
      options: [
        'Novel predictions possess mystical temporal magic unavailable to old data',
        'Known data should always be deleted from scientific papers',
        'Fitting already-known data invites *overfitting* free parameters to random noise, whereas predicting novel out-of-sample data provides an epistemically honest guard against overfitting',
        'Temporal order of discovery alters mathematical probability axioms directly',
      ],
      correctIndex: 2,
      correctExplanation:
        'Hitchcock and Sober demystify predictivism statistically: when a theory is tuned after seeing data $D$, free parameters easily absorb noise (overfitting); genuine novel prediction ("use-novelty") rules out post-hoc parameter-fudging, signaling genuine signal capture.',
      distractorAnalysis: {
        0: {
          trapName: 'Temporal Mysticism',
          whyTempting: 'Strict Bayesians argue temporal order shouldn’t matter logically.',
          refutation: 'Hitchcock & Sober explain why predictivism is an *epistemic proxy against overfitting*, not temporal magic.',
        },
        1: {
          trapName: 'Data Deletion Absurdity',
          whyTempting: 'Novel data gets privileged.',
          refutation: 'Existing data remains indispensable; the issue is avoiding post-hoc over-parameterization.',
        },
        3: {
          trapName: 'Logical Non-Sequitur',
          whyTempting: 'Old evidence challenges Bayes.',
          refutation: 'Probability axioms do not change with calendar time; overfitting risk reflects how hypotheses were selected.',
        },
      },
    },
  ],
};

export default philosophyOfScienceSuite;
