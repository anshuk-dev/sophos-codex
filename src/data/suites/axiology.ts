import type { PhilosophySuite } from '../../types/philosophy';

const suite: PhilosophySuite = {
  id: 'axiology',
  code: '06',
  title: 'Axiology',
  subtitle: 'Intrinsic vs. Instrumental Value, Fitting Attitudes & Incommensurability',
  group: 'Core Foundations',
  guideWords: 'SUMMUM BONUM — PARITY',
  summary:
    'Axiology is the systematic philosophical study of value—what makes states of affairs, lives, objects, and attitudes good, bad, better, or on a par. Spanning Aristotle’s inquiry into the summum bonum, Stoic distinctions between the noble and preferred indifferents, G. E. Moore’s non-naturalism and Principle of Organic Unities, Brentano and Scanlon on fitting-attitude and buck-passing analyses, Max Scheler’s material value hierarchy, Derek Parfit’s population paradoxes, and Ruth Chang’s theory of parity, axiology supplies the formal architecture underlying ethics, aesthetics, and rational choice.',
  primarySources: [
    'Plato — Republic VI & Philebus',
    'Aristotle — Nicomachean Ethics Book I',
    'Epicurus — Letter to Menoeceus & Principal Doctrines',
    'Cicero — De Finibus Bonorum et Malorum, Book III (Stoic Value Theory)',
    'Franz Brentano — The Origin of Our Knowledge of Right and Wrong (1889)',
    'G. E. Moore — Principia Ethica (1903) & "The Conception of Intrinsic Value" (1922)',
    'Max Scheler — Formalism in Ethics and Non-Formal Ethics of Values (1913/1916)',
    'W. D. Ross — The Right and the Good (1930)',
    'Peter Geach — "Good and Evil" (1956)',
    'Robert Nozick — Anarchy, State, and Utopia (1974) [Experience Machine]',
    'Christine Korsgaard — "Two Distinctions in Goodness" (1983)',
    'Derek Parfit — Reasons and Persons (1984), Part IV',
    'Elizabeth Anderson — Value in Ethics and Economics (1993)',
    'T. M. Scanlon — What We Owe to Each Other (1998), Ch. 2',
    'Shelly Kagan — "Rethinking Intrinsic Value" (1998)',
    'Wlodek Rabinowicz & Toni Rønnow-Rasmussen — "A Distinction in Value" (2000) & "The Strike of the Demon" (2004)',
    'Ruth Chang — "The Possibility of Parity" (2002)',
    'Larry Temkin — Rethinking the Good (2012)',
  ],
  etymologyLexicon: [
    {
      term: 'Axia',
      transliteration: 'ἀξία',
      tradition: 'Ancient Greek / Stoic',
      meaning:
        'Worth, price, or value; coined into "axiology" (axiologie) in early 20th-century value theory (Paul Lapie, Eduard von Hartmann).',
      source: 'Aristotle, Nicomachean Ethics IV.3; Stobaeus, Eclogae II',
    },
    {
      term: 'Summum Bonum',
      transliteration: 'summum bonum',
      tradition: 'Classical / Latin Scholasticism',
      meaning:
        'The highest good—an end sought strictly for itself and never for the sake of anything further, organizing all subordinate goods.',
      source: 'Aristotle, Nicomachean Ethics I.1–7; Cicero, De Finibus',
    },
    {
      term: 'Adiaphora & Proēgmena',
      transliteration: 'ἀδιάφορα / προηγμένα',
      tradition: 'Stoic Axiology',
      meaning:
        'Things morally indifferent regarding eudaimonia (wealth, health, life) yet ranked as "preferred" (proēgmena) or "dispreferred" (apoproēgmena) by natural selection.',
      source: 'Cicero, De Finibus III.50–54; Diogenes Laertius VII.102–107',
    },
    {
      term: 'Organic Unity',
      transliteration: 'Principle of Organic Unities',
      tradition: 'Moorean Axiology',
      meaning:
        'The thesis that the intrinsic value of a whole bears no regular proportion to the sum of the intrinsic values of its isolated parts.',
      source: 'G. E. Moore, Principia Ethica §18',
    },
    {
      term: 'Wertfühlen / Ordo Amoris',
      transliteration: 'Wertfühlen / Ordo Amoris',
      tradition: 'Phenomenological Value Ethics',
      meaning:
        'Intentional feeling-apprehension of objective material values and the ordered hierarchy of love governing moral character.',
      source: 'Max Scheler, Formalism in Ethics (1913); Ordo Amoris (1916)',
    },
    {
      term: 'Parity',
      transliteration: 'Comparative Parity',
      tradition: 'Contemporary Value Theory',
      meaning:
        'A fourth sui generis comparative value relation alongside better-than, worse-than, and equally-good, holding when two items are comparable yet neither is better nor equal.',
      source: 'Ruth Chang, "The Possibility of Parity" (2002)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Core taxonomic distinctions: final vs. instrumental, intrinsic vs. extrinsic, and well-being.',
      competency:
        'Separate Korsgaard’s two cross-cutting value distinctions, apply Moore’s Open Question Argument and Isolation Test, and contrast hedonism, desire-satisfaction, and objective-list theories.',
      diagnosticCheck:
        'Can you explain why Nozick’s Experience Machine threatens mental-state hedonism and why Aristotle’s summum bonum must be both final and self-sufficient?',
    },
    {
      tier: 'Intermediate',
      focus: 'Structural value theories: organic unities, fitting attitudes, buck-passing, and parity.',
      competency:
        'Analyze Moorean organic unities, trace Scanlon’s buck-passing reduction of value to reasons, formulate Parfit’s Repugnant Conclusion, and distinguish parity from equality via the Small Improvement Argument.',
      diagnosticCheck:
        'Can you run the Small Improvement Argument to show why two careers can be comparable yet neither better than the other nor strictly equal?',
    },
    {
      tier: 'Advanced',
      focus: 'Formal puzzles: Wrong Kind of Reasons, conditional final value, attributive good, and intransitivity.',
      competency:
        'Diagnose the Wrong Kind of Reasons (Evil Demon) challenge to fitting-attitude theories, evaluate Geach/Thomson on attributive vs. predicative goodness, and reconstruct Temkin’s Spectrum Arguments against transitivity.',
      diagnosticCheck:
        'Can you explain why an Evil Demon’s threat gives you a reason of the wrong kind to admire a saucer of mud, and how that differs from D’Arms & Jacobson’s moralistic fallacy?',
    },
    {
      tier: 'Expert',
      focus: 'Population impossibility theorems, formal parity models, and voluntarist comparability.',
      competency:
        'Assess Arrhenius’s impossibility results in population axiology, model parity via sets of admissible precision rankings (Rabinowicz), and critique Chang’s hybrid/voluntarist account of will-based reasons.',
      diagnosticCheck:
        'Can you explain why Broome’s neutrality intuition conflicts with asymmetry in adding lives, and how Hurka’s recursive account models higher-order attitudes?',
    },
  ],
  coreConcepts: [
    {
      id: 'korsgaard-two-distinctions',
      name: 'Korsgaard’s Two Distinctions in Goodness',
      tier: 'Basic',
      definition:
        'The orthogonal distinction between intrinsic/extrinsic (source of goodness) and final/instrumental (way we value a thing).',
      mechanism:
        'Intrinsic goods have value solely from their internal, non-relational nature; extrinsic goods derive value relationally. Final goods are valued for their own sake; instrumental goods are valued as means. Hence an item (like a historic heirloom or ceremonial dress) can be extrinsically yet finally valuable.',
      primarySource: 'Christine Korsgaard, "Two Distinctions in Goodness" (1983)',
      recallAnchor: 'Source = Intrinsic/Extrinsic; Mode of valuing = Final/Instrumental.',
    },
    {
      id: 'moore-organic-unities',
      name: 'Moore’s Isolation Test & Organic Unities',
      tier: 'Intermediate',
      definition:
        'Intrinsic value must be tested by imagining a thing existing alone in an otherwise empty universe, yet wholes can possess value disproportionate to the sum of their parts.',
      mechanism:
        'Because consciousness of a beautiful object yields far greater value than the isolated sum of bare beauty + bare neutral awareness, axiology cannot be purely additive.',
      primarySource: 'G. E. Moore, Principia Ethica (1903), §§18, 55, 112',
      recallAnchor: 'Whole’s value != sum of parts; test isolated intrinsic properties in empty world.',
    },
    {
      id: 'fitting-attitude-buck-passing',
      name: 'Fitting Attitude (FA) & Buck-Passing Accounts',
      tier: 'Intermediate',
      definition:
        'Value is analyzed in terms of normative attitudes or reasons: to be good is to be a fitting object of pro-attitudes (Brentano) or to possess properties giving reasons for favoring (Scanlon).',
      mechanism:
        'Rather than treating "good" as a sui generis non-natural property (Moore), FA/Buck-Passing theories explain goodness via the deontic/normative fit of love, admiration, or choice.',
      primarySource: 'Franz Brentano (1889); T. M. Scanlon, What We Owe to Each Other (1998)',
      recallAnchor: 'Brentano: right to love; Scanlon: first-order features give reasons to favor.',
    },
    {
      id: 'wrong-kind-of-reasons',
      name: 'The Wrong Kind of Reasons (WKR) Problem',
      tier: 'Advanced',
      definition:
        'A threat or bribe can give you a pragmatic reason to adopt an attitude toward a worthless object without making that object valuable.',
      mechanism:
        'Rabinowicz & Rønnow-Rasmussen’s Evil Demon threatens torture unless you admire a saucer of mud: you have a reason to admire it, yet the mud is not admirable—forcing FA theorists to separate object-given (fit) from state-given (incentive) reasons.',
      primarySource: 'W. Rabinowicz & T. Rønnow-Rasmussen, "The Strike of the Demon" (2004)',
      recallAnchor: 'Demon threat -> reason to admire mud, but mud != admirable.',
    },
    {
      id: 'chang-parity',
      name: 'Incommensurability & Comparative Parity',
      tier: 'Intermediate',
      definition:
        'Two items are on a par when they are genuinely comparable yet neither is better than the other nor are they strictly equal.',
      mechanism:
        'By the Small Improvement Argument, adding a tiny bonus ($1,000) to Career A does not make it clearly better than Career B, proving A and B were never strictly equal—yet neither is superior to the other.',
      primarySource: 'Ruth Chang, "The Possibility of Parity" (2002)',
      recallAnchor: 'Trichotomy fails: Small Improvement proves A and B are on a par, not equal.',
    },
    {
      id: 'parfit-population-axiology',
      name: 'Population Axiology & Repugnant Conclusion',
      tier: 'Intermediate',
      definition:
        'Total-sum aggregation implies that for any population of very high well-being, there is a vastly larger population whose lives are barely worth living that ranks as better.',
      mechanism:
        'Each step of Mere Addition + Inequality Aversion lowers average quality while increasing total utility until high-flourishing Population A yields to huge, barely-worth-living Population Z.',
      primarySource: 'Derek Parfit, Reasons and Persons (1984), Chs. 17–19',
      recallAnchor: 'Total utilitarianism: high-quality A < huge barely-worth-living Z.',
    },
    {
      id: 'scheler-material-values',
      name: 'Scheler’s Material Value Hierarchy',
      tier: 'Advanced',
      definition:
        'Values are objective, non-formal essences apprehended via intentional feeling (Wertfühlen) and stratified into four ranked modalities.',
      mechanism:
        'From lowest to highest: (1) sensible values (agreeable/disagreeable), (2) vital values (noble/vulgar, health), (3) spiritual values (beauty, truth, justice), and (4) values of the holy/unholy.',
      primarySource: 'Max Scheler, Formalism in Ethics and Non-Formal Ethics of Values (1913/1916)',
      recallAnchor: 'Sensible < Vital < Spiritual < Holy, grasped through Wertfühlen.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-classical-to-moore',
      title: 'From Classical Summum Bonum to Moorean Non-Naturalism',
      arcSummary:
        'Follows how ancient teleological rankings of the highest good evolved into modern conceptual isolation of intrinsic value.',
      steps: [
        {
          stepNumber: 1,
          label: 'The Architectonic Highest Good',
          thinkerOrText: 'Aristotle, Nicomachean Ethics I.1–7',
          claim: 'Eudaimonia is the summum bonum because it is pursued strictly for itself (teleion) and lacks nothing (autarkes).',
          transitionWhy: 'Ties goodness tightly to human functional flourishing rather than an isolated abstract property.',
        },
        {
          stepNumber: 2,
          label: 'The Noble vs. Preferred Indifferents',
          thinkerOrText: 'Stoics (Cicero, De Finibus III)',
          claim: 'Only moral virtue (kalon) is truly good; health and wealth are merely preferred indifferents (proēgmena), creating a lexical discontinuity in value.',
          transitionWhy: 'Sharpens the split between absolute moral worth and conditional natural advantages.',
        },
        {
          stepNumber: 3,
          label: 'The Open Question Argument',
          thinkerOrText: 'G. E. Moore, Principia Ethica §§10–14',
          claim: 'For any natural property N ("pleasant," "desired"), asking "Is N good?" remains open, proving "good" is simple and indefinable.',
          transitionWhy: 'Severs intrinsic value from naturalistic psychology and launches analytic meta-axiology.',
        },
        {
          stepNumber: 4,
          label: 'Orthogonalizing Value Distinctions',
          thinkerOrText: 'Korsgaard (1983) & Kagan (1998)',
          claim: 'Separates intrinsic/extrinsic (ground of value) from final/instrumental (way valued), showing non-intrinsic things can still be valued for their own sake.',
          transitionWhy: 'Dissolves Moore’s conflation of finality with non-relational supervenience.',
        },
      ],
    },
    {
      id: 'chain-fa-buck-passing',
      title: 'The Fitting-Attitude & Buck-Passing Program',
      arcSummary:
        'Traces the normativist alternative to Moorean realism and the Wrong Kind of Reasons crisis it provoked.',
      steps: [
        {
          stepNumber: 1,
          label: 'Correct Love as Ground of the Good',
          thinkerOrText: 'Franz Brentano, Origin of Our Knowledge of Right and Wrong (1889)',
          claim: 'Something is good iff it is correct/fitting to love it with a love characterized as right.',
          transitionWhy: 'Avoids mysterious non-natural properties by grounding value in warranted intentional emotion.',
        },
        {
          stepNumber: 2,
          label: 'The Buck-Passing Account',
          thinkerOrText: 'T. M. Scanlon, What We Owe to Each Other (1998)',
          claim: 'Being good is not itself a reason-giving property; it is the second-order property of having other properties that provide reasons to favor.',
          transitionWhy: 'Makes reasons prior to value across ethics, aesthetics, and prudence.',
        },
        {
          stepNumber: 3,
          label: 'The Strike of the Demon (WKR)',
          thinkerOrText: 'Rabinowicz & Rønnow-Rasmussen (2004)',
          claim: 'An evil demon threatens pain unless you admire a mud saucer: you have a reason to admire it, yet it is not admirable.',
          transitionWhy: 'Forces FA theorists to distinguish object-given fittingness from state-given pragmatic incentives.',
        },
      ],
    },
    {
      id: 'chain-comparative-collapse',
      title: 'Crisis of Aggregation: Parity & Intransitivity',
      arcSummary:
        'Shows how formal axiology’s standard ordering assumptions (trichotomy and transitivity) break down under hard comparisons.',
      steps: [
        {
          stepNumber: 1,
          label: 'Standard Trichotomy & Total Aggregation',
          thinkerOrText: 'Classical Utilitarianism / Bentham',
          claim: 'Every two outcomes stand in one of three relations (better, worse, equal), and value is cardinally measurable and transitive.',
          transitionWhy: 'Generates severe counterexamples when comparing diverse goods and varying population sizes.',
        },
        {
          stepNumber: 2,
          label: 'The Repugnant Conclusion & Mere Addition',
          thinkerOrText: 'Derek Parfit, Reasons and Persons (1984)',
          claim: 'Combining seemingly benign aggregation intuitions forces preference for a massive barely-worth-living population (Z) over a flourishing one (A).',
          transitionWhy: 'Exposes hidden tensions between total, average, and person-affecting axioms.',
        },
        {
          stepNumber: 3,
          label: 'Parity Beyond Trichotomy',
          thinkerOrText: 'Ruth Chang, "The Possibility of Parity" (2002)',
          claim: 'Via the Small Improvement Argument, two diverse goods (Mozart vs. Michelangelo, law vs. philosophy) can be on a par—comparable yet non-trichtomous.',
          transitionWhy: 'Replaces single-scale cardinality with multi-dimensional qualitative comparison.',
        },
        {
          stepNumber: 4,
          label: 'Spectrum Intransitivity',
          thinkerOrText: 'Larry Temkin, Rethinking the Good (2012)',
          claim: 'Across broad quality-vs.-quantity spectra, "all-things-considered better than" can violate transitivity because different value ideals apply at different scales.',
          transitionWhy: 'Challenges the foundational axiom that goodness forms a coherent complete ordering.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-open-question',
      title: 'Moore’s Open Question Argument Against Naturalism',
      proponent: 'G. E. Moore',
      sourceWork: 'Principia Ethica (1903), §13',
      premises: [
        'P1: If "good" were analytically identical in meaning to any natural or metaphysical property N (e.g., "what we desire to desire" or "pleasant"), then the question "Is what is N good?" would be trivial and closed, like "Is a bachelor an unmarried man?"',
        'P2: For any proposed natural or metaphysical property N, a competent speaker can intelligibly and non-trivially ask "Is X, which is N, really good?"—the question remains open.',
      ],
      conclusion: 'Therefore, "good" is not identical in meaning to any natural or metaphysical property; it denotes a simple, unanalyzable, non-natural property.',
      classicObjection:
        'Analytic naturalists (after Putnam/Kripke on water = H2O) object that Moore only tests conceptual/semantic synonymy: two predicates can refer to the exact same natural property synthetically without being synonymous.',
      counterReply:
        'Defenders of Moore (e.g., Darwall, Gibbard, Railton or contemporary non-naturalists) note that even if conceptual identity fails, normative force ("being good" settles what to favor) resists reductive identity with non-normative descriptive facts.',
    },
    {
      id: 'arg-small-improvement',
      title: 'The Small Improvement Argument for Parity',
      proponent: 'Joseph Raz / Ruth Chang',
      sourceWork: 'Ruth Chang, "The Possibility of Parity" (2002)',
      premises: [
        'P1: Suppose neither Career A (artist) nor Career B (lawyer) is better than the other.',
        'P2: Suppose A+ is Career A improved slightly (e.g., $1,000 higher annual stipend), so A+ is strictly better than A.',
        'P3: If A and B were strictly equal in value, then A+ (being strictly better than A) would necessarily be strictly better than B.',
        'P4: Yet intuitively A+ is still not strictly better than B (B can still rationally be chosen over A+).',
      ],
      conclusion: 'Therefore, A and B were neither better/worse nor strictly equal; if they are comparable at all, they stand in a fourth relation: parity.',
      classicObjection:
        'Epistemicists (e.g., Regan) argue that A and B really are strictly ranked (or equal), and our failure to see A+ > B merely reflects epistemic vagueness or ignorance of exact weights.',
      counterReply:
        'Chang replies that no hidden precision can exist for qualitative trade-offs where value-bearing dimensions lack a common cardinal unit; parity is structural, not mere ignorance.',
    },
    {
      id: 'arg-experience-machine',
      title: 'Nozick’s Experience Machine Argument Against Hedonism',
      proponent: 'Robert Nozick',
      sourceWork: 'Anarchy, State, and Utopia (1974), pp. 42–45',
      premises: [
        'P1: Suppose neuropsychologists offer a machine that gives you any desirable, pleasurable experiences for life, indistinguishable from reality while plugged in.',
        'P2: If felt pleasurable mental states (hedonic quality) were the sole intrinsic/final component of well-being, plugging in for life would be overwhelmingly rational.',
        'P3: Yet most people have strong reasons not to plug in: we want to actually do certain things (not just feel like doing them), be a certain kind of person, and stay in contact with deeper reality.',
      ],
      conclusion: 'Therefore, mental-state hedonism (and any purely internal-experience theory of well-being) is false.',
      classicObjection:
        'Hedonists (e.g., Feldman, Crisp, De Brigard) reply that reluctance reflects status-quo bias, fear of machine malfunction, or residual attachment to loved ones outside—not intrinsic non-hedonic value.',
      counterReply:
        'Nozickians reformulate the choice symmetrically ("you are already in a machine—would you unplug?") or stipulate guaranteed reliability, maintaining that agency and truth still matter independently of feeling.',
    },
    {
      id: 'arg-mere-addition',
      title: 'Parfit’s Mere Addition Paradox',
      proponent: 'Derek Parfit',
      sourceWork: 'Reasons and Persons (1984), Ch. 19',
      premises: [
        'P1: Population A has high quality of life; Population A+ adds a group with lives well worth living without harming A.',
        'P2 (Mere Addition): Adding people with lives worth living who affect no one else does not make the outcome worse (A+ is not worse than A).',
        'P3: Divided Population B has the same size as A+, equalized so its average quality is slightly higher than A+’s overall average and far more equal, making B strictly better than A+.',
        'P4: If A+ is not worse than A, and B is better than A+, then by transitivity, B is not worse than A (and iterating steps reaches Repugnant Z).',
      ],
      conclusion: 'Standard intuitions about non-harmful addition, equality/average improvement, and transitivity cannot all be jointly preserved.',
      classicObjection:
        'Critical-level utilitarians (Blackorby et al.) reject P2 when added lives fall below a positive critical level; Larry Temkin questions P4 by rejecting transitivity of "better than."',
      counterReply:
        'Parfit notes that rejecting P2 implies that adding genuinely happy lives makes the world worse—which seems nearly as counterintuitive as the Repugnant Conclusion itself.',
    },
  ],
  operationalAnalysis: {
    title: 'Four-Step Axiological Diagnostic Protocol',
    purpose:
      'A structured framework for dissecting value claims, resolving false dilemmas between intrinsic and instrumental worth, and checking aggregation and comparability assumptions.',
    steps: [
      {
        phase: '1. Orthogonal Classification (Korsgaard Matrix)',
        operation:
          'Determine separately whether the item’s value is intrinsic or extrinsic (grounding source) and whether it is valued as final or instrumental (role in deliberation).',
        edgeCaseFailure:
          'Assuming that because an heirloom’s value depends relationally on history (extrinsic), it can only be valued as a tool (instrumental).',
      },
      {
        phase: '2. Composition & Organic Unity Audit',
        operation:
          'Apply Moore’s Isolation Test to candidate parts, then test whether combining parts creates an organic unity (e.g., appreciation of beauty, deserved punishment, or tragic solidarity).',
        edgeCaseFailure:
          'Summing part-values linearly when the whole’s relational structure amplifies or defeats the value of its parts.',
      },
      {
        phase: '3. Reason-Fittingness & WKR Filter',
        operation:
          'If analyzing value via fitting attitudes or buck-passing, separate object-given reasons (meriting admiration/desire) from state-given reasons (bribes, threats, therapeutic benefits).',
        edgeCaseFailure:
          'Concluding a saucer of mud is valuable because a demon pays you to admire it, or committing the Moralistic Fallacy by denying a joke is funny because it is offensive.',
      },
      {
        phase: '4. Comparability & Aggregation Stress-Test',
        operation:
          'Check whether competing goods admit cardinal comparison, ordinal ranking, or parity (via Small Improvement), and test population/scale shifts against transitivity and Repugnant Conclusion traps.',
        edgeCaseFailure:
          'Forcing incommensurable life-projects onto a single monetary or hedonic scale, or assuming equal value whenever neither option is better.',
      },
    ],
    workedCase: {
      scenario:
        'A city council debates demolishing an ancient neighborhood forest to build a transit hub. Economists assign a dollar shadow-price to the forest’s recreational hours and conclude the hub "has strictly greater total value," while residents insist the forest’s ancient ecological heritage cannot be traded off cleanly.',
      diagnosis:
        'Step 1 shows the forest carries extrinsic-yet-final value (relational ecological history valued for its own sake), not merely instrumental recreation. Step 2 flags organic unity between community identity and ecosystem continuity. Step 4 reveals that if a modest transit budget increase does not resolve the choice, the options may be on a par or incommensurable rather than strictly equal—rendering simple scalar pricing an illicit reduction (Anderson).',
    },
  },
  wisdomOutline: [
    'Korsgaard splits Moore’s monolith: Intrinsic/Extrinsic tracks *where* value comes from; Final/Instrumental tracks *how* we value it.',
    'Moore’s Principle of Organic Unities breaks arithmetic additivity: consciousness of a beautiful thing has vastly more value than beauty + bare awareness summed apart.',
    'Scanlon’s Buck-Passing Account passes the normative buck from "goodness" down to the natural properties that give us reasons to favor.',
    'The Wrong Kind of Reasons (Evil Demon) shows fitting-attitude theories must distinguish object-given fit from state-given incentives.',
    'Ruth Chang’s Small Improvement Argument refutes trichotomy: A and B can be comparable yet neither better nor equal—on a par.',
    'Parfit’s Mere Addition Paradox exposes a structural collision between benign population growth, inequality aversion, and transitivity.',
    'Geach and Thomson challenge "good simpliciter": "good" behaves attributively ("good knife," "good for X"), though Mooreans defend absolute state-of-affairs goodness.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Non-Additivity of Value Wholes',
        mechanics:
          'Moore’s organic unities, Chisholm’s defeat/intensification, and Gestalt hierarchies (Scheler) all show that combining goods alters total value holistically rather than linearly.',
      },
      {
        name: 'Object-Given vs. State-Given Normativity',
        mechanics:
          'Whether in Brentano’s fitting love, Scanlon’s buck-passing, or D’Arms & Jacobson’s emotion theory, coherent axiology depends on isolating merits of the object from benefits of holding the attitude.',
      },
      {
        name: 'Aggregation vs. Structure Collisions',
        mechanics:
          'Parfit’s Repugnant Conclusion, Temkin’s Spectrum Arguments, and Anderson’s expressive pluralism show that pure maximization collides with qualitative boundaries and scale shifts.',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'ethics',
        targetSuiteTitle: 'Ethics & Metaethics',
        bridgeConcept: 'Teleology, Consequentialism & Non-Naturalism',
        structuralParallel:
          'Consequentialism defines the right in terms of maximizing axiological good, while Moore’s Open Question Argument and Scanlon’s Buck-Passing shape contemporary metaethics.',
      },
      {
        targetSuiteId: 'aesthetics',
        targetSuiteTitle: 'Aesthetics',
        bridgeConcept: 'Disinterested Favoring & Aesthetic Value',
        structuralParallel:
          'Lopes’s buck-passing account of aesthetic value and Kant’s distinction between the Agreeable, Good, and Beautiful directly mirror axiology’s taxonomy of final value.',
      },
      {
        targetSuiteId: 'recent-philosophy',
        targetSuiteTitle: 'Recent Philosophy',
        bridgeConcept: 'Parfit’s Non-Identity Problem & Future Generations',
        structuralParallel:
          'Parfit’s population axiology and wide person-affecting principles extend directly into contemporary ethics of future generations and existential risk.',
      },
      {
        targetSuiteId: 'political-philosophy',
        targetSuiteTitle: 'Political Philosophy',
        bridgeConcept: 'Capabilities Approach vs. Utilitarian Welfare',
        structuralParallel:
          'Sen and Nussbaum’s plural, non-commensurable capabilities critique single-metric welfarist axiology in distributive justice.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-intrinsic-final-conflation',
      trapName: 'Intrinsic = Final Conflation',
      confusedPair: 'Intrinsic value (non-relational grounding) vs. Final value (valued for its own sake)',
      whySmartLearnersFallForIt:
        'Moore used "intrinsic value" as an umbrella term for both non-relational supervenience and non-instrumental worth.',
      exactDistinction:
        'Korsgaard (1983) and Rabinowicz/Rønnow-Rasmussen (2000) prove they cross-cut: Napoleon’s hat or a wilderness grove can have extrinsic (relationally grounded) yet final value.',
    },
    {
      id: 'dist-parity-tie-ignorance',
      trapName: 'Parity as Tie or Vagueness',
      confusedPair: 'Chang’s parity vs. exact equality or mere epistemic ignorance',
      whySmartLearnersFallForIt:
        'When neither A nor B is better, trichotomists assume they must either be equal or one is secretly better.',
      exactDistinction:
        'Parity is insensitive to small improvements (unlike equality, where any +ε breaks the tie) and reflects structural multi-dimensional comparability rather than missing data.',
    },
    {
      id: 'dist-buck-passing-nihilism',
      trapName: 'Buck-Passing as Value Nihilism',
      confusedPair: 'Scanlon’s Buck-Passing Account vs. Mackie’s Error Theory',
      whySmartLearnersFallForIt:
        'Denying that "being good" adds an extra reason-giving property sounds like denying goodness exists.',
      exactDistinction:
        'Buck-passing is a realist reduction of value to first-order reasons—saying goodness is real, just constituted by lower-level reason-giving properties.',
    },
    {
      id: 'dist-stochastic-adiaphora',
      trapName: 'Stoic Indifference as Equal Worthlessness',
      confusedPair: 'Stoic adiaphora (moral indifferents) vs. having no practical selection value',
      whySmartLearnersFallForIt:
        'Calling health and wealth "indifferent" sounds like Stoics think sickness and health are equally choiceworthy.',
      exactDistinction:
        'Stoics distinguish absolute moral goodness (virtue alone) from natural selective value (axia), classifying health as a preferred indifferent (proēgmenon) rational to pursue, ceteris paribus.',
    },
    {
      id: 'dist-moore-naturalistic-fallacy',
      trapName: 'Naturalistic Fallacy as Hume’s Is-Ought',
      confusedPair: 'Moore’s Naturalistic Fallacy vs. Hume’s Is-Ought Guillotine',
      whySmartLearnersFallForIt:
        'Both criticize illicit transitions between descriptive facts and normative/evaluative claims.',
      exactDistinction:
        'Hume targets logically deriving an "ought" conclusion solely from "is" premises; Moore targets defining the simple non-natural property "good" in terms of any natural or metaphysical property (even a supernatural one like "commanded by God").',
    },
  ],
  questions: [
    // ================= BASIC (Q1 - Q12) =================
    {
      id: 'ax-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Aristotle’s Summum Bonum',
      sourceAnchor: 'Aristotle, Nicomachean Ethics I.7 (1097a15–1097b21)',
      stem: 'What two formal criteria does Aristotle identify in Nicomachean Ethics I.7 as characterizing the supreme human good (eudaimonia)?',
      options: [
        'It must be infinitely quantifiable and instantaneously pleasurable.',
        'It must be achievable without habituation or practical wisdom.',
        'It must be strictly private and detached from friendship or civic life.',
        'It must be most final/complete (teleion) and self-sufficient (autarkes).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Aristotle argues the supreme good must be unconditionally final (chosen always for itself and never for another) and self-sufficient (leaving life lacking in nothing).',
      distractorAnalysis: {
        0: {
          trapName: 'Benthamite Projection',
          whyTempting: 'Utilitarianism maximizes quantifiable pleasure.',
          refutation: 'Aristotle explicitly rejects pleasure as the highest good and defines eudaimonia as activity of the soul in accordance with virtue.',
        },
        1: {
          trapName: 'Innateness Myth',
          whyTempting: 'Good fortune plays a minor supportive role.',
          refutation: 'Aristotle devotes Books II–VI to showing virtue requires habituation and phronēsis.',
        },
        2: {
          trapName: 'Solitary Asceticism Error',
          whyTempting: '"Self-sufficient" (autarkes) sounds solitary.',
          refutation: 'Aristotle expressly clarifies that self-sufficiency includes family, friends, and fellow citizens since humans are political animals.',
        },
      },
    },
    {
      id: 'ax-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Korsgaard’s Two Distinctions',
      sourceAnchor: 'Christine Korsgaard, "Two Distinctions in Goodness" (1983)',
      stem: 'According to Christine Korsgaard, which pair of contrasts gets falsely collapsed when philosophers treat "intrinsic value" as the sole opposite of "instrumental value"?',
      options: [
        'Moral vs. aesthetic goodness',
        'Intrinsic vs. extrinsic (the source/ground of value) and final vs. instrumental (whether something is valued for its own sake or as a means)',
        'Subjective vs. objective value',
        'Positive vs. negative utility',
      ],
      correctIndex: 1,
      correctExplanation:
        'Korsgaard shows there are two cross-cutting distinctions: intrinsic vs. extrinsic (whether value resides in the thing’s own non-relational nature or depends on context) and final vs. instrumental (valued as an end vs. as a means).',
      distractorAnalysis: {
        0: {
          trapName: 'Domain Partition Confusion',
          whyTempting: 'Moral and aesthetic goods are distinct domains.',
          refutation: 'Korsgaard’s distinctions operate structurally across all domains of goodness.',
        },
        2: {
          trapName: 'Metaethical Realism Swap',
          whyTempting: 'Intrinsic often gets paired with objective.',
          refutation: 'Relational/extrinsic values can still be fully objective.',
        },
        3: {
          trapName: 'Valence Polarity Error',
          whyTempting: 'Positive and negative are basic value polarities.',
          refutation: 'Both final and instrumental goods can be positive (good) or negative (bad).',
        },
      },
    },
    {
      id: 'ax-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Moore’s Naturalistic Fallacy',
      sourceAnchor: 'G. E. Moore, Principia Ethica (1903), §§10–14',
      stem: 'In G. E. Moore’s Principia Ethica, what constitutes committing the "Naturalistic Fallacy"?',
      options: [
        'Appreciating natural wilderness landscapes more than urban architecture.',
        'Attempting to define the simple, unanalyzable property "good" as identical with some natural or metaphysical property (such as "pleasant" or "commanded by God").',
        'Claiming that empirical biology is useful for medicine.',
        'Rejecting utilitarian consequences in moral deliberation.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Moore defines the naturalistic fallacy as confusing "good" with any other property—natural (like pleasure, evolutionary fitness) or metaphysical/supernatural (like divine will)—rather than recognizing "good" as simple and indefinable like "yellow."',
      distractorAnalysis: {
        0: {
          trapName: 'Wordplay Literalism',
          whyTempting: 'The label contains "natural."',
          refutation: 'Moore’s "naturalistic" refers to philosophical naturalism (plus metaphysical equivalents), not environmental nature.',
        },
        2: {
          trapName: 'Anti-Science Strawman',
          whyTempting: 'Moore separates ethics from empirical science.',
          refutation: 'Moore never disparages empirical science for factual questions, only for defining intrinsic goodness.',
        },
        3: {
          trapName: 'Deontological Swap',
          whyTempting: 'Moore was a consequentialist ("ideal utilitarian").',
          refutation: 'Moore actually endorses consequentialism about right action while defending non-naturalism about goodness.',
        },
      },
    },
    {
      id: 'ax-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Moore’s Isolation Test',
      sourceAnchor: 'G. E. Moore, Principia Ethica (1903), §55, §112',
      stem: 'How does Moore’s "method of absolute isolation" test whether something has intrinsic value?',
      options: [
        'By measuring a person’s brain waves inside a sensory deprivation tank.',
        'By asking whether the thing’s existence alone—in an otherwise completely empty universe—would still be good.',
        'By polling isolated individuals who have never discussed ethics.',
        'By stripping away all conscious beings and keeping only inorganic matter.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Moore’s isolation test asks us to imagine what things are such that, if they existed by themselves in absolute isolation, we would judge their existence to be good (or better than nothingness).',
      distractorAnalysis: {
        0: {
          trapName: 'Neuroscience Literalism',
          whyTempting: '"Isolation" evokes laboratory conditions.',
          refutation: 'Moore’s test is a philosophical thought experiment, not an empirical lab protocol.',
        },
        2: {
          trapName: 'Rawlsian Veil Confusion',
          whyTempting: 'Rawls’s Original Position uses epistemic isolation.',
          refutation: 'Moore isolates the object of value in an imaginary cosmos, not deliberators behind a veil of ignorance.',
        },
        3: {
          trapName: 'Inorganic Inversion',
          whyTempting: 'Moore imagines a purely beautiful world vs. an ugly world without observers.',
          refutation: 'While Moore thinks a beautiful world is slightly better than an ugly one, he argues that the greatest intrinsic goods involve conscious states (personal affection and aesthetic enjoyment).',
        },
      },
    },
    {
      id: 'ax-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Nozick’s Experience Machine',
      sourceAnchor: 'Robert Nozick, Anarchy, State, and Utopia (1974), pp. 42–45',
      stem: 'What axiological theory is Robert Nozick’s "Experience Machine" thought experiment specifically designed to refute?',
      options: [
        'Kantian deontology',
        'Aristotelian politics',
        'Divine command theory',
        'Mental-state hedonism (and any theory claiming only inner felt experiences matter intrinsically for human well-being)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Nozick argues that our reluctance to plug permanently into a pleasure-generating simulator shows we value actual agency, character, and contact with reality—not merely how things feel from the inside.',
      distractorAnalysis: {
        0: {
          trapName: 'Deontological Distractor',
          whyTempting: 'Nozick holds broadly rights-based libertarian views.',
          refutation: 'The Experience Machine specifically targets internalist/hedonic theories of well-being (prudential value).',
        },
        1: {
          trapName: 'Civic Confusion',
          whyTempting: 'Aristotle ties flourishing to active living.',
          refutation: 'Nozick’s thought experiment actually aligns with Aristotelian active living against hedonism.',
        },
        2: {
          trapName: 'Theological Swap',
          whyTempting: 'Divine command theory is another classic metaethical foil.',
          refutation: 'The machine tests whether felt experience exhausts human good, unrelated to divine commands.',
        },
      },
    },
    {
      id: 'ax-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Parfit’s Three Theories of Self-Interest / Well-Being',
      sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Appendix I',
      stem: 'Which triad constitutes Derek Parfit’s standard taxonomy of theories of individual well-being (what makes someone’s life go best)?',
      options: [
        'Egoism, Altruism, and Nihilism',
        'Hedonistic Theories, Desire-Fulfillment Theories, and Objective List Theories',
        'Virtue Ethics, Contractualism, and Consequentialism',
        'Naturalism, Intuitionism, and Expressivism',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Appendix I of Reasons and Persons, Parfit classifies theories of self-interest/well-being into Hedonistic (happiness/pleasure), Desire-Fulfillment (getting what one desires), and Objective List (goods valuable regardless of desire, e.g., knowledge, friendship).',
      distractorAnalysis: {
        0: {
          trapName: 'Motivation-Scope Swap',
          whyTempting: 'Egoism and altruism concern whose good matters.',
          refutation: 'Parfit’s triad concerns what *constitutes* a person’s own well-being.',
        },
        2: {
          trapName: 'Normative Ethics Confusion',
          whyTempting: 'Those are the big three normative theories of right action.',
          refutation: 'Theories of right action differ from axiological theories of prudential well-being.',
        },
        3: {
          trapName: 'Metaethical Taxonomy Mix-up',
          whyTempting: 'Those classify moral semantics/ontology.',
          refutation: 'Hedonism, desire-fulfillment, and objective list theories concern substantive prudential value.',
        },
      },
    },
    {
      id: 'ax-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Stoic Axiology: Virtue & Adiaphora',
      sourceAnchor: 'Cicero, De Finibus III; Diogenes Laertius VII.101–107',
      stem: 'In Stoic axiology, how are health, wealth, and life classified relative to moral virtue (aretē)?',
      options: [
        'As indispensable components of intrinsic goodness equal to virtue.',
        'As intrinsic evils that a wise sage must actively destroy.',
        'As morally indifferent (adiaphora) regarding eudaimonia, yet "preferred indifferents" (proēgmena) carrying natural selective value (axia).',
        'As the ultimate summum bonum to which virtue is merely a tool.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Stoics hold that only virtue is good and only vice is bad; external things like health and wealth are adiaphora (indifferent to true happiness), though health is a preferred indifferent (proēgmenon) rational to choose when it does not conflict with virtue.',
      distractorAnalysis: {
        0: {
          trapName: 'Peripatetic (Aristotelian) Hybrid',
          whyTempting: 'Aristotle counted bodily and external goods as necessary for full eudaimonia.',
          refutation: 'Stoics famously broke with Aristotelians precisely by denying external goods add to moral happiness.',
        },
        1: {
          trapName: 'Cynic Radicalization',
          whyTempting: 'Early Stoicism grew out of Cynicism.',
          refutation: 'Unlike extreme Cynics, orthodox Stoics (Zeno, Chrysippus) recognized preferred indifferents.',
        },
        3: {
          trapName: 'Instrumentalist Inversion',
          whyTempting: 'Common sense treats virtue as useful for prosperity.',
          refutation: 'Stoicism strictly insists virtue is the sole good, never a mere means to health or wealth.',
        },
      },
    },
    {
      id: 'ax-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Epicurean Katastematic vs. Kinetic Pleasure',
      sourceAnchor: 'Epicurus, Letter to Menoeceus 128–132; Principal Doctrines 3, 18',
      stem: 'What does Epicurus identify as the highest ceiling of pleasure (summum bonum) in his hedonistic axiology?',
      options: [
        'Continuous sensory stimulation and luxurious banquets.',
        'Total suppression of all desires including survival.',
        'Political fame and military conquest.',
        'Katastematic (static) pleasure: the absence of bodily pain (aponia) and mental turmoil (ataraxia).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Epicurus distinguishes kinetic pleasure (pleasure in motion/stimulation) from katastematic pleasure (stable equilibrium), defining the highest good as aponia (absence of bodily pain) and ataraxia (tranquility of soul).',
      distractorAnalysis: {
        0: {
          trapName: 'Cyrenaic / Popular Caricature',
          whyTempting: '"Epicurean" in modern English suggests gourmet luxury.',
          refutation: 'In Letter to Menoeceus, Epicurus explicitly rejects profligate revelry as breeding anxiety and pain, praising bread and water.',
        },
        1: {
          trapName: 'Ascetic Overstatement',
          whyTempting: 'Epicurus recommends eliminating empty desires.',
          refutation: 'He explicitly affirms natural and necessary desires (food, shelter, friendship, philosophy).',
        },
        2: {
          trapName: 'Vain Desire Trap',
          whyTempting: 'Fame is widely pursued as a good.',
          refutation: 'Epicurus classifies fame and wealth as unnatural and unnecessary ("empty") desires.',
        },
      },
    },
    {
      id: 'ax-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Brentano’s Fitting-Attitude Theory',
      sourceAnchor: 'Franz Brentano, The Origin of Our Knowledge of Right and Wrong (1889)',
      stem: 'How does Franz Brentano define what it means for something to be "good" in his pioneering fitting-attitude theory of value?',
      options: [
        'Something is good iff it is worthy of being loved—that is, iff loving it is characterized as "right" or "correct."',
        'Something is good iff the majority of citizens vote for it.',
        'Something is good iff it reduces entropy in a physical system.',
        'Something is good iff it is commanded by an absolute monarch.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Brentano anticipates modern fitting-attitude theories by analyzing "good" as "that which is worthy of love" (when loving it is experienced as objectively right/fitting, analogous to evident judgment in logic).',
      distractorAnalysis: {
        1: {
          trapName: 'Relativist Subjectivism',
          whyTempting: 'Attitude theories are often mistaken for psychological polling.',
          refutation: 'Brentano stresses *correct* (richtig) love, not mere empirical liking.',
        },
        2: {
          trapName: 'Thermodynamic Naturalism',
          whyTempting: 'Order and equilibrium sound attractive.',
          refutation: 'Brentano’s psychology is intentional and phenomenological, not thermodynamic.',
        },
        3: {
          trapName: 'Hobbesian Positivism',
          whyTempting: 'Legal right can stem from sovereign decree.',
          refutation: 'Brentano explicitly rejects heteronomous command theories in favor of inner evidence of right emotion.',
        },
      },
    },
    {
      id: 'ax-q10',
      number: 10,
      tier: 'Basic',
      topic: 'W. D. Ross’s Pluralistic Intrinsic Goods',
      sourceAnchor: 'W. D. Ross, The Right and the Good (1930), Ch. V',
      stem: 'Which four items constitute W. D. Ross’s classic pluralistic list of intrinsic goods in The Right and the Good?',
      options: [
        'Virtue, knowledge (and right opinion), pleasure, and the just allocation of pleasure to the virtuous',
        'Wealth, power, longevity, and physical beauty',
        'Hedonic intensity, duration, certainty, and propinquity',
        'Liberty, equality, fraternity, and property',
      ],
      correctIndex: 0,
      correctExplanation:
        'In Chapter V ("What Things Are Good?"), Ross defends four fundamental intrinsic goods: virtue (good disposition/action), knowledge, pleasure, and a relational organic good—the proportionment of happiness/pleasure to virtue.',
      distractorAnalysis: {
        1: {
          trapName: 'External-Goods Trap',
          whyTempting: 'Aristotle mentions external goods as instruments.',
          refutation: 'Ross treats wealth and power as purely instrumental, not intrinsically good.',
        },
        2: {
          trapName: 'Bentham’s Hedonic Calculus Swap',
          whyTempting: 'Those are classic quantitative value dimensions.',
          refutation: 'Those belong to Bentham’s felicific calculus, whereas Ross rejects monistic hedonism.',
        },
        3: {
          trapName: 'Political Slogan Confusion',
          whyTempting: 'Those are canonical political values.',
          refutation: 'Ross’s Chapter V enumerates personal/relational intrinsic goods, not French Revolutionary ideals.',
        },
      },
    },
    {
      id: 'ax-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Mill’s Qualitative Pleasures',
      sourceAnchor: 'John Stuart Mill, Utilitarianism (1861), Ch. 2',
      stem: 'How does J. S. Mill revise Bentham’s purely quantitative hedonism when comparing different kinds of pleasure?',
      options: [
        'He denies that pleasure has any value and adopts Kantian duty.',
        'He introduces a qualitative hierarchy: intellectual/moral ("higher") pleasures are intrinsically more valuable than bodily ("lower") pleasures, as attested by "competent judges" acquainted with both.',
        'He claims only ancient Greek poetry counts as pleasure.',
        'He argues pain is intrinsically superior to pleasure.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Mill famously declares "better to be Socrates dissatisfied than a fool satisfied," holding that pleasures differ in quality as well as quantity, adjudicated by the decided preference of competent judges who have experienced both.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Utilitarian Misreading',
          whyTempting: 'Critics accuse Mill of abandoning pure hedonism.',
          refutation: 'Mill maintains he is still a utilitarian hedonist, arguing quality is an authentic dimension of pleasure itself.',
        },
        2: {
          trapName: 'Narrow Cultural Caricature',
          whyTempting: 'Mill prized classical education.',
          refutation: 'Higher pleasures encompass all exercises of higher intellectual, imaginative, and moral faculties.',
        },
        3: {
          trapName: 'Ascetic Inversion',
          whyTempting: 'Socrates "dissatisfied" sounds pro-pain.',
          refutation: 'Mill says Socrates has higher quality pleasures despite dissatisfaction, not that dissatisfaction itself is good.',
        },
      },
    },
    {
      id: 'ax-q12',
      number: 12,
      tier: 'Basic',
      topic: 'C. I. Lewis on Inherent, Instrumental, and Contributory Value',
      sourceAnchor: 'C. I. Lewis, An Analysis of Knowledge and Valuation (1946), Ch. XIII',
      stem: 'In C. I. Lewis’s axiology, how does "contributory value" differ from ordinary "instrumental value"?',
      options: [
        'Instrumental value belongs to an external means producing a separate good effect, whereas contributory value belongs to a part or ingredient inside a larger experienced whole whose value it enhances.',
        'Contributory value applies only to monetary donations to charity.',
        'Contributory value is exclusively negative, whereas instrumental value is positive.',
        'There is no difference; C. I. Lewis used them interchangeably.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Lewis distinguishes intrinsic value (held by direct experience), inherent value (object’s capacity to produce valuable experience upon presentation), instrumental value (producing something else valuable), and contributory value (parts contributing to an encompassing experiential whole, like a single movement within a symphony).',
      distractorAnalysis: {
        1: {
          trapName: 'Colloquial Finance Trap',
          whyTempting: '"Contribution" sounds charitable.',
          refutation: 'In Lewis’s value theory, it is a mereological concept (part-to-whole enhancement).',
        },
        2: {
          trapName: 'Valence Error',
          whyTempting: 'Parts can sometimes mar wholes.',
          refutation: 'Contributory value is typically positive enhancement of a whole.',
        },
        3: {
          trapName: 'Synonymy Collapse',
          whyTempting: 'Both are non-isolated relational roles.',
          refutation: 'Lewis explicitly distinguishes causal means (instrumental) from constitutive ingredients (contributory).',
        },
      },
    },

    // ================= INTERMEDIATE (Q13 - Q25) =================
    {
      id: 'ax-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Extrinsic Final Value (Korsgaard)',
      sourceAnchor: 'Christine Korsgaard, "Two Distinctions in Goodness" (1983)',
      stem: 'Which example best illustrates Christine Korsgaard’s category of an "extrinsic yet final" good?',
      options: [
        'A screwdriver kept solely to tighten loose hinges.',
        'Paper currency kept only for buying groceries.',
        'A basic experience of pure sensory joy existing in a vacuum.',
        'A gorgeous mink coat or historical ceremonial dress valued for its own sake—even though its value depends relationally on human sensibility, history, or context.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Korsgaard argues that a gorgeously crafted coat or historical heirloom (e.g., Princess Diana’s wedding dress in later literature) can be valued for its own sake (final) even though its value depends on external relations (extrinsic) such as human life, rarity, or historical association.',
      distractorAnalysis: {
        0: {
          trapName: 'Purely Instrumental Example',
          whyTempting: 'A screwdriver is clearly extrinsic.',
          refutation: 'It is valued only as a means (instrumental), not for its own sake (final).',
        },
        1: {
          trapName: 'Paradigm Instrumental Token',
          whyTempting: 'Money’s value is wholly extrinsic.',
          refutation: 'Ordinary currency is the textbook case of extrinsic *instrumental* value.',
        },
        2: {
          trapName: 'Intrinsic Final Example',
          whyTempting: 'Pure joy is a classic final good.',
          refutation: 'Pure sensory joy in a vacuum would be *intrinsic* and final, not extrinsic.',
        },
      },
    },
    {
      id: 'ax-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Moore’s Principle of Organic Unities',
      sourceAnchor: 'G. E. Moore, Principia Ethica (1903), §§18, 113–122',
      stem: 'Which example does Moore himself use to illustrate his Principle of Organic Unities?',
      options: [
        'Two identical apples always having twice the value of one apple.',
        'Money gaining compound interest in a bank.',
        'A clockwork watch working only when wound.',
        'Consciousness of a beautiful object having far greater intrinsic value than the sum of the isolated values of bare consciousness (neutral) and an unperceived beautiful object (slight).',
      ],
      correctIndex: 3,
      correctExplanation:
        'In Principia Ethica §§18 and 113, Moore shows that bare consciousness without an object has zero/negligible value and an unperceived beautiful world has very small value, yet the organic whole "consciously admiring beauty" has immense intrinsic value.',
      distractorAnalysis: {
        0: {
          trapName: 'Additive Linearity Trap',
          whyTempting: 'Simple goods often appear additive.',
          refutation: 'Additive doubling is the exact opposite of an organic unity.',
        },
        1: {
          trapName: 'Economic Compounding Error',
          whyTempting: 'Compound interest grows non-linearly.',
          refutation: 'Interest concerns instrumental monetary accumulation over time, not intrinsic value of parts vs. whole.',
        },
        2: {
          trapName: 'Mechanical Metaphor Trap',
          whyTempting: '"Organic" vs. "mechanical" is a common contrast.',
          refutation: 'Moore means axiological non-additivity of value wholes, not biological organisms or watches.',
        },
      },
    },
    {
      id: 'ax-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Scheler’s Hierarchy of Material Values',
      sourceAnchor: 'Max Scheler, Formalism in Ethics and Non-Formal Ethics of Values (1913/1916)',
      stem: 'What is the correct ascending order of Max Scheler’s four objective value-modalities?',
      options: [
        'Vital -> Sensible -> Holy -> Spiritual',
        'Economic -> Political -> Moral -> Hedonic',
        'Sensible (agreeable/disagreeable) -> Vital (noble/vulgar) -> Spiritual (aesthetic, epistemic, juridical) -> Holy/Unholy',
        'Instrumental -> Intrinsic -> Categorical -> Hypothetical',
      ],
      correctIndex: 2,
      correctExplanation:
        'Scheler ranks his four material value modalities from lowest to highest: (1) sensible/hedonic values, (2) vital values (health, nobility), (3) spiritual values (beauty, truth, justice), and (4) religious values of the holy and unholy.',
      distractorAnalysis: {
        0: {
          trapName: 'Order Scramble',
          whyTempting: 'All four terms are genuine Schelerian categories.',
          refutation: 'Sensible is strictly below vital, and spiritual is strictly below the holy.',
        },
        1: {
          trapName: 'Sociological Categories Swap',
          whyTempting: 'Economics and politics are common value domains.',
          refutation: 'Scheler subordinates utilitarian/economic utility as derivative of sensible and vital values.',
        },
        3: {
          trapName: 'Kantian-Moorean Hybridization',
          whyTempting: 'Scheler develops his system in explicit polemic against Kant.',
          refutation: 'Those are formal analytic/Kantian labels, not Scheler’s phenomenological modalities.',
        },
      },
    },
    {
      id: 'ax-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Scanlon’s Buck-Passing Account',
      sourceAnchor: 'T. M. Scanlon, What We Owe to Each Other (1998), Ch. 2',
      stem: 'In T. M. Scanlon’s Buck-Passing Account of Value, why does calling a resort "good" or "valuable" NOT cite an extra reason to visit it beyond its natural features?',
      options: [
        'Because words like "good" are meaningless emotional grunts.',
        'Because reasons only exist in mathematics, not in practical life.',
        'Because all resorts are equally worthless.',
        'Because goodness is a purely formal, higher-order property: being valuable simply consists in having other (natural/lower-order) properties that provide reasons to favor or choose it.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Scanlon’s buck-passing thesis denies Moore’s view that "goodness" is itself a first-order reason-giving property. Rather, goodness "passes the buck" to features like scenic beaches or safety, which are what actually provide reasons.',
      distractorAnalysis: {
        0: {
          trapName: 'Ayer Emotivism Confusion',
          whyTempting: 'Denying goodness adds an extra reason looks anti-cognitivist.',
          refutation: 'Scanlon is a strict cognitivist and realist about reasons; calling something good expresses a true second-order judgment about reasons.',
        },
        1: {
          trapName: 'Epistemic-Only Restriction',
          whyTempting: 'Scanlon stresses reasons across domains.',
          refutation: 'Scanlon’s entire book defends practical moral and prudential reasons.',
        },
        2: {
          trapName: 'Nihilistic Misreading',
          whyTempting: 'Saying goodness gives no new reason sounds dismissive.',
          refutation: 'The resort really is valuable—its value just supervenes on the reason-giving features themselves.',
        },
      },
    },
    {
      id: 'ax-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Parfit’s Repugnant Conclusion',
      sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 17',
      stem: 'What exactly does Derek Parfit’s "Repugnant Conclusion" state for impersonal total-sum population theories?',
      options: [
        'That having any children at all is always morally wrong.',
        'That for any possible population of at least ten billion people, all with a very high quality of life, there must be some much larger imaginable population whose existence—if other things are equal—would be better, even though its members have lives that are barely worth living.',
        'That smaller populations are always superior to larger ones.',
        'That future people cannot be harmed by present environmental pollution.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Under total utilitarianism, quantity can always outweigh quality so long as individual lives remain slightly net-positive; thus a vast Population Z of drab lives barely worth living outscores blissful Population A.',
      distractorAnalysis: {
        0: {
          trapName: 'Benatar Anti-Natalism Swap',
          whyTempting: 'Population ethics includes anti-natalism.',
          refutation: 'The Repugnant Conclusion comes from totalist pro-addition aggregation, not anti-natalism.',
        },
        2: {
          trapName: 'Average Utilitarianism Flip',
          whyTempting: 'Average utilitarianism avoids the Repugnant Conclusion.',
          refutation: 'Average utilitarianism has its own paradoxes (e.g., opposing adding very happy people who happen to fall just below a cosmic elite average).',
        },
        3: {
          trapName: 'Non-Identity Problem Confusion',
          whyTempting: 'Parfit also introduces the Non-Identity Problem in Ch. 16.',
          refutation: 'That is a distinct puzzle about identity-fixing choices, whereas the Repugnant Conclusion concerns Ch. 17 total aggregation.',
        },
      },
    },
    {
      id: 'ax-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Ruth Chang’s Parity',
      sourceAnchor: 'Ruth Chang, "The Possibility of Parity" (2002)',
      stem: 'In Ruth Chang’s comparative axiology, when are two items A and B "on a par"?',
      options: [
        'When A and B are completely incomparable, like the color blue and the number seven.',
        'When A and B are genuinely comparable, yet neither is better than the other nor are they strictly equal—as revealed when a small improvement to one does not render it strictly better than the other.',
        'When A and B have the exact same cardinal utility score to three decimal places.',
        'When an agent flips a coin out of sheer laziness without weighing reasons.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Chang introduces parity as a fourth positive value relation alongside better-than, worse-than, and equally-good: two comparable choices (e.g., Mozart vs. Michelangelo) are on a par when neither beats the other, yet small improvements do not tip the balance as they would for strict equality.',
      distractorAnalysis: {
        0: {
          trapName: 'Incomparability Conflation',
          whyTempting: 'Non-trichotomous choices often get loosely labeled "incomparable."',
          refutation: 'Chang explicitly distinguishes parity (a positive relation of comparability) from bare incomparability.',
        },
        2: {
          trapName: 'Equality Reduction',
          whyTempting: '"On a par" colloquially means "equal."',
          refutation: 'Chang’s entire thesis is that parity is *not* equality, proven by the Small Improvement Argument.',
        },
        3: {
          trapName: 'Buridan’s Ass Misreading',
          whyTempting: 'Buridan’s Ass faces two identical haystacks.',
          refutation: 'Identical haystacks are strictly equal (so adding one straw breaks the tie); parity covers richly different, non-equal options.',
        },
      },
    },
    {
      id: 'ax-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Intrinsic vs. Final Value (Rabinowicz & Rønnow-Rasmussen)',
      sourceAnchor: 'W. Rabinowicz & T. Rønnow-Rasmussen, "A Distinction in Value: Intrinsic and For Its Own Sake" (2000)',
      stem: 'Why do Rabinowicz and Rønnow-Rasmussen cite items like "Napoleon’s hat" or "a rare stamp" against G. E. Moore’s equivalence between intrinsic value and final value?',
      options: [
        'Because such items can be valued "for their own sake" (final value) precisely in virtue of relational historical properties (extrinsic), proving final value need not supervene solely on internal properties.',
        'Because historical artifacts are useful only for museum ticket sales.',
        'Because Moore claimed hats cannot exist in isolation.',
        'Because final value is impossible in physical objects.',
      ],
      correctIndex: 0,
      correctExplanation:
        'If final value meant purely Moorean intrinsic value (supervening only on non-relational internal properties), Napoleon’s hat would have no more final value than a duplicate hat. Because we rationally value the authentic hat for its own sake due to its external causal-historical relation, final value can be extrinsic.',
      distractorAnalysis: {
        1: {
          trapName: 'Instrumentalist Reduction',
          whyTempting: 'Museums do sell tickets.',
          refutation: 'The point is that collectors/admirers value historical relics non-instrumentally for their own sake.',
        },
        2: {
          trapName: 'Metaphysical Misreading',
          whyTempting: 'Moore uses an isolation test.',
          refutation: 'Artifacts can exist alone conceptually, yet their relational historical properties vanish in isolation.',
        },
        3: {
          trapName: 'Mentalism Bias',
          whyTempting: 'Hedonists restrict final value to experiences.',
          refutation: 'Rabinowicz & Rønnow-Rasmussen show physical objects themselves can be bearers of final value.',
        },
      },
    },
    {
      id: 'ax-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Plato’s Philebus on the Mixed Life',
      sourceAnchor: 'Plato, Philebus (20b–22d, 61a–65a)',
      stem: 'In Plato’s Philebus, what conclusion does Socrates reach in the contest between Pleasure (Philebus/Protarchus) and Reason/Intellect for the title of the human good?',
      options: [
        'Pure unreflective pleasure wins first prize outright.',
        'Neither unmixed pleasure nor emotionless intellect alone suffices; the best human life is a "mixed life" combining intellect (phronēsis/nous) and pure, truth-measured pleasures, with intellect ranking closer to the Good.',
        'Neither pleasure nor intellect has any share in the Good.',
        'Bodily pain is identical to wisdom.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Socrates refutes both extreme hedonism (a pleasant life without memory or reason would be like a mollusk’s) and pure dry intellect without any pleasure; the good human life is a measured mixture in which reason/measure holds higher rank than pleasure.',
      distractorAnalysis: {
        0: {
          trapName: 'Philebus’s Thesis Error',
          whyTempting: 'Philebus opens the dialogue defending pleasure.',
          refutation: 'Socrates decisively refutes Philebus’s claim that pleasure alone is the Good.',
        },
        2: {
          trapName: 'Skeptical Rejection',
          whyTempting: 'Both pure contenders lose first place.',
          refutation: 'The mixed life wins first prize, with measure/intellect placed far ahead of pleasure in the final ranking.',
        },
        3: {
          trapName: 'Antisthenes Cynicism Confusion',
          whyTempting: 'Some extreme rigorists scorned pleasure.',
          refutation: 'Plato expressly retains pure, painless pleasures (like geometry, pure colors, and scents) in the mixed life.',
        },
      },
    },
    {
      id: 'ax-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Brentano on Bonum Progressionis',
      sourceAnchor: 'Franz Brentano, The Origin of Our Knowledge of Right and Wrong (1889) / Lectures on Ethics',
      stem: 'What axiological asymmetry does Franz Brentano capture with the principle of "bonum progressionis" (the good of progress)?',
      options: [
        'Of two lives containing the same total pleasure and pain, an upward trajectory (from worse to better) has greater overall value than a downward trajectory (from better to worse).',
        'Any two lives containing the same total sum of pleasure are equally good regardless of temporal order.',
        'Progress only occurs in industrial economics, not in personal well-being.',
        'Earlier pleasures always outweigh later pleasures due to time-discounting.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Anticipating Michael Slote and J. David Velleman on narrative shape of a life, Brentano argues that bonum progressionis makes an ascending arc (hardship culminating in flourishing) organically better than a descending arc with identical momentary sums.',
      distractorAnalysis: {
        1: {
          trapName: 'Additive Time-Neutrality Error',
          whyTempting: 'Simple Benthamite summation is order-blind.',
          refutation: 'Brentano invokes bonum progressionis precisely as an organic-whole counterexample to order-blind summation.',
        },
        2: {
          trapName: 'Historical Determinism Misreading',
          whyTempting: '"Progress" sounds socio-historical.',
          refutation: 'Brentano applies the principle to temporal sequences of value within individual lives and worlds.',
        },
        3: {
          trapName: 'Pure Time Preference Swap',
          whyTempting: 'Economists use temporal discounting.',
          refutation: 'Bonum progressionis actually favors *later* goods topping off an ascending trajectory.',
        },
      },
    },
    {
      id: 'ax-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Sumner on Authentic Happiness',
      sourceAnchor: 'L. W. Sumner, Welfare, Happiness, and Ethics (1996)',
      stem: 'According to L. W. Sumner’s "authentic happiness" theory of welfare, when does a subject’s life-satisfaction count as genuinely constituent of her well-being?',
      options: [
        'Whenever she feels fleeting euphoria, even under severe brainwashing or ignorance.',
        'Only when an objective list committee approves her career.',
        'When her life-satisfaction is both informed (not based on pervasive deception) and autonomous (not coerced or manipulated by adaptive indoctrination).',
        'Only when her income exceeds the national median.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Sumner defends a subjective-hybrid theory: welfare consists in authentic happiness, where "authentic" requires cognitive reliability (informedness) and autonomy (freedom from manipulative social conditioning).',
      distractorAnalysis: {
        0: {
          trapName: 'Unfiltered Subjectivism',
          whyTempting: 'Sumner is a subjectivist about welfare.',
          refutation: 'Sumner introduces the authenticity filter specifically to escape adaptive-preference and deception counterexamples.',
        },
        1: {
          trapName: 'Pure Objective List Swap',
          whyTempting: 'Requiring truth and autonomy looks somewhat objective.',
          refutation: 'Sumner insists value remains fundamentally subjective—no item improves welfare unless endorsed by the agent’s own authentic satisfaction.',
        },
        3: {
          trapName: 'Resource-Metric Reduction',
          whyTempting: 'Empirical welfare studies track income.',
          refutation: 'Sumner rejects resourcism in favor of subjective endorsement.',
        },
      },
    },
    {
      id: 'ax-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Kagan on Conditional Final Value',
      sourceAnchor: 'Shelly Kagan, "Rethinking Intrinsic Value" (1998)',
      stem: 'What example does Shelly Kagan use in "Rethinking Intrinsic Value" to argue that even "means" or skills can possess final value conditionally?',
      options: [
        'A plastic fork thrown away after one meal.',
        'Pure physical pain divorced from punishment.',
        'An isolated cube of pure gold floating in void.',
        'Culinary skill (valued for its own sake *given* the presence of delicious food), or a racing car valued for its own sake when actually driven skillfully on a track.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Kagan argues against identifying "valued as an end" with "unconditionally valuable": culinary skill or a fine racing car may be valued for its own sake (finally) only conditionally upon the presence of its proper context or end.',
      distractorAnalysis: {
        0: {
          trapName: 'Disposable Instrumentality',
          whyTempting: 'A fork is a culinary item.',
          refutation: 'A disposable fork is purely instrumental, lacking the excellence of culinary craft.',
        },
        1: {
          trapName: 'Intrinsic Evil Trap',
          whyTempting: 'Pain is a classic Moorean example.',
          refutation: 'Pain is intrinsically bad, not a conditional final positive good.',
        },
        2: {
          trapName: 'Moorean Isolation Paradigm',
          whyTempting: 'Gold in isolation tests unconditional non-relational value.',
          refutation: 'Kagan’s entire point is to decouple final value from Moorean unconditional/isolation-proof value.',
        },
      },
    },
    {
      id: 'ax-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Sidgwick’s Dualism of Practical Reason',
      sourceAnchor: 'Henry Sidgwick, The Methods of Ethics (1907, 7th ed.), Concluding Chapter',
      stem: 'What fundamental conflict constitutes Henry Sidgwick’s "Dualism of Practical Reason" at the end of The Methods of Ethics?',
      options: [
        'A clash between deductive logic and empirical chemistry.',
        'An irreconcilable rational deadlock between Egoism (maximizing one’s own good) and Universalistic Hedonism/Utilitarianism (maximizing the universal good) in the absence of theological harmony.',
        'A dispute between Aristotelian virtue and Stoic logic.',
        'A conflict between aesthetics and mathematics.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sidgwick shows that both the Egoistic maxim ("my own greatest happiness") and the Utilitarian maxim ("the greatest universal happiness") appear rationally self-evident, leaving practical reason divided against itself when private and universal good diverge.',
      distractorAnalysis: {
        0: {
          trapName: 'Theoretical vs. Empirical Swap',
          whyTempting: '"Dualism" can describe mind-body or fact-value.',
          refutation: 'Sidgwick’s dualism is strictly between two rival axioms of practical reason.',
        },
        2: {
          trapName: 'Ancient-School Misattribution',
          whyTempting: 'Sidgwick discusses ancient ethics in Book I.',
          refutation: 'The Concluding Chapter’s famous Dualism pits Rational Egoism against Utilitarianism.',
        },
        3: {
          trapName: 'Domain Misplacement',
          whyTempting: 'Both involve norms.',
          refutation: 'Sidgwick’s Methods focuses on prudential vs. impartial practical action.',
        },
      },
    },
    {
      id: 'ax-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Brentano vs. Chisholm on Indifference of Degree',
      sourceAnchor: 'Franz Brentano (1889); Roderick Chisholm, Brentano and Intrinsic Value (1986)',
      stem: 'Why did Franz Brentano hesitate to speak of measurable numerical degrees of intrinsic goodness, and how did Roderick Chisholm formalize Brentano’s comparative axiology?',
      options: [
        'Brentano grounded superiority in acts of "correct preference" (Vorziehen) rather than cardinal quantities; Chisholm reconstructed Brentanian value relations rigorously via preference logic, organic unity, and defeat/intensification.',
        'Brentano denied any good is ever better than another; Chisholm introduced cardinal dollars.',
        'Brentano believed only evil exists; Chisholm proved only pleasure exists.',
        'Both rejected all comparative judgments between goods.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Brentano held that while we cannot assign exact numerical units of intrinsic value, we possess direct evident acts of "correct preference" (e.g., preferring joy to sorrow, or knowledge + joy to knowledge alone); Chisholm formalized this into an exact logic of intrinsic value.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Comparative Distortion',
          whyTempting: 'Rejecting numerical units sounds like rejecting comparisons.',
          refutation: 'Brentano explicitly affirms ordinal comparisons via correct preference (Vorziehen).',
        },
        2: {
          trapName: 'Pessimistic Inversion',
          whyTempting: 'Schopenhauer was a famous pessimist.',
          refutation: 'Brentano affirms positive goods (knowledge, joy, right love) and is no Schopenhauerian pessimist.',
        },
        3: {
          trapName: 'Incomparability Overreach',
          whyTempting: 'Skepticism about cardinal measurement is prominent.',
          refutation: 'Ordinal comparative judgments are the very backbone of Brentanian axiology.',
        },
      },
    },

    // ================= ADVANCED (Q26 - Q38) =================
    {
      id: 'ax-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Wrong Kind of Reasons vs. Moralistic Fallacy',
      sourceAnchor: 'Justin D’Arms & Daniel Jacobson, "The Moralistic Fallacy" (2000); Rabinowicz & Rønnow-Rasmussen (2004)',
      stem: 'How do Justin D’Arms and Daniel Jacobson distinguish the "Moralistic Fallacy" from ordinary fitting-attitude evaluation of emotions like amusement or envy?',
      options: [
        'They claim morality is always irrelevant to all human conduct.',
        'They argue offensive jokes are always funnier than clean jokes.',
        'They argue that concluding a joke is *not funny* merely because laughing at it is *morally wrong* conflates moral/prudential reasons against feeling an emotion with reasons bearing on the emotion’s fittingness (size and shape).',
        'They reduce all emotions to evolutionary reflexes lacking intentional objects.',
      ],
      correctIndex: 2,
      correctExplanation:
        'D’Arms & Jacobson define the Moralistic Fallacy as inferring from "it is morally bad to feel emotion E" to "E is unfitting to its object." Just as an evil demon’s bribe is the wrong kind of reason for value, moral impropriety is the wrong kind of reason for whether a joke is genuinely amusing or a danger genuinely fearsome.',
      distractorAnalysis: {
        0: {
          trapName: 'Amoralism Strawman',
          whyTempting: 'Separating moral judgment from amusement sounds anti-moral.',
          refutation: 'They fully grant you ought not laugh at an immoral joke; their point is conceptual separation of moral impropriety from comedic fittingness.',
        },
        1: {
          trapName: 'Inversion Error',
          whyTempting: 'Defending separation can look like endorsing edginess.',
          refutation: 'They take no stance boosting offensive humor; they analyze the distinction between fittingness and moral all-things-considered reasons.',
        },
        3: {
          trapName: 'Non-Cognitivist Drift',
          whyTempting: 'Emotions feel visceral.',
          refutation: 'Fittingness ("shape" and "size") presupposes that emotions have cognitive-evaluative representational contents.',
        },
      },
    },
    {
      id: 'ax-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Geach’s Attributive "Good"',
      sourceAnchor: 'Peter Geach, "Good and Evil" (1956); Judith Jarvis Thomson, Normativity (2008)',
      stem: 'What semantic claim does Peter Geach advance when he classifies "good" as a logically "attributive" adjective rather than a "predicative" adjective?',
      options: [
        'That "good" always means "pleasant to the speaker."',
        'That every moral judgment attributes goodness to physical atoms.',
        'That "good" can never be used in true sentences.',
        'That "X is a good F" cannot be split into "X is an F and X is good" (unlike "X is a red car"), because the standards of goodness depend essentially on the noun kind F.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Geach contrasts predicative adjectives ("red car" -> red AND car) with attributive adjectives ("big flea" != big simpliciter; "good burglar" != good person). Because "good" is attributive, Geach and Judith Jarvis Thomson argue there is no Moorean property of being "good simpliciter" (good full stop).',
      distractorAnalysis: {
        0: {
          trapName: 'Subjectivist Confusion',
          whyTempting: 'Contextual variation looks subjective.',
          refutation: 'For Geach, whether something is a good knife or good eye is thoroughly objective once the functional kind is fixed.',
        },
        1: {
          trapName: 'Physicalist Misreading',
          whyTempting: '"Attributive" sounds like property attribution.',
          refutation: 'It is a logical-grammatical category introduced by Geach regarding adjective inference behavior.',
        },
        2: {
          trapName: 'Error-Theory Conflation',
          whyTempting: 'Rejecting "good simpliciter" threatens Moorean realism.',
          refutation: 'Geach and Thomson hold countless "good F" and "good for X" sentences are straightforwardly true.',
        },
      },
    },
    {
      id: 'ax-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Anderson’s Expressive Theory of Value',
      sourceAnchor: 'Elizabeth Anderson, Value in Ethics and Economics (1993)',
      stem: 'Why does Elizabeth Anderson’s "Expressive Theory of Rational Action" reject standard consequentialist maximization as an adequate general account of value?',
      options: [
        'Because consequences never matter in public policy.',
        'Because different kinds of value (love, reverence, civic solidarity, commodity use) call for qualitatively distinct modes of valuation—and treating sacred, intimate, or civic goods as scalar items to be maximized/monetized corrupts their expressive meaning.',
        'Because rationality forbids caring about other people.',
        'Because market prices automatically measure intrinsic moral dignity.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Anderson argues that valuing is pluralistic and relational: we care for goods appropriately by expressing the right attitude (respect for persons, love for friends, use for commodities). Consequentialist maximization flattens all value into "bring about more X," misrepresenting non-commodity goods.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Consequence Hyperbole',
          whyTempting: 'Opposing consequentialism sounds like ignoring outcomes.',
          refutation: 'Anderson emphasizes consequences matter *within* expressive norms (caring for a friend requires promoting their good), just not as an overarching monistic maximand.',
        },
        2: {
          trapName: 'Egoist Misreading',
          whyTempting: 'Expressivism sounds self-focused.',
          refutation: 'Anderson’s expressive rationality centers on shared social practices and care for others.',
        },
        3: {
          trapName: 'Commodification Inversion',
          whyTempting: 'Economics uses willingness-to-pay.',
          refutation: 'Anderson’s entire critique of cost-benefit monetization targets precisely the market reduction of non-commodity values.',
        },
      },
    },
    {
      id: 'ax-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Temkin’s Spectrum Arguments & Intransitivity',
      sourceAnchor: 'Larry Temkin, Rethinking the Good (2012)',
      stem: 'What shocking structural conclusion do Larry Temkin’s "Spectrum Arguments" (e.g., trading intense torture for vastly more mild discomfort like mosquito bites) motivate?',
      options: [
        'That one mosquito bite is worse than torture.',
        'That transitivity holds universally in every rational preference ordering.',
        'That the relation "all-things-considered better than" may fail to be transitive when comparing outcomes across vast shifts in scale and competing moral-axiological ideals.',
        'That mild annoyances should be summed indefinitely without any lexical threshold.',
      ],
      correctIndex: 2,
      correctExplanation:
        'In Temkin’s Spectrum Argument, stepping across gradual pairwise trade-offs (100 mild aches slightly worse than 1 moderate pain, etc.) leads from severe torture to a vast number of trivial hangnails/mosquito bites; rather than accept the absurd conclusion, Temkin argues "better than" can be intransitive because the relevant comparative factors vary across contexts ("Essentially Comparative View").',
      distractorAnalysis: {
        0: {
          trapName: 'Single-Step Absurdity',
          whyTempting: 'The conclusion contrasts torture and bites.',
          refutation: 'The puzzle arises only across huge population/quantity scales, not 1-to-1.',
        },
        1: {
          trapName: 'Orthodox Axiom Defense',
          whyTempting: 'Economists treat transitivity as sacred.',
          refutation: 'Temkin’s central, controversial thesis in Rethinking the Good is precisely to challenge universal transitivity of "better than."',
        },
        3: {
          trapName: 'Totalist Capitulation',
          whyTempting: 'Alastair Norcross bites the bullet on unbounded aggregation.',
          refutation: 'Norcross accepts transitivity + aggregation; Temkin rejects aggregation across extremes by sacrificing transitivity.',
        },
      },
    },
    {
      id: 'ax-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Parfit’s Non-Identity Problem',
      sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 16',
      stem: 'Why does Derek Parfit’s "Depletion" or "14-Year-Old Girl" Non-Identity case create a deep problem for purely "person-affecting" ("worse only if worse for someone") theories of value?',
      options: [
        'Because future individuals cannot experience pain or pleasure.',
        'Because choosing the short-sighted/depleting policy changes *which* specific future people are conceived, so the resulting people owe their very existence to the reckless policy and are not made worse off than they otherwise would have been.',
        'Because person-affecting theories already endorse the Repugnant Conclusion.',
        'Because personal identity depends strictly on legal birth certificates.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Non-Identity cases, our policy choice determines when and with whom people conceive, altering the numerical identity of future offspring. Since a future person’s life is still worth living, the reckless policy does not make *her* worse off—forcing Parfit to appeal to an impersonal or "no-difference" principle (the outcome is worse even if worse for no specific person).',
      distractorAnalysis: {
        0: {
          trapName: 'Epistemic Future-Discounting',
          whyTempting: 'Future people don’t exist yet.',
          refutation: 'They will clearly experience future pleasures and harms once born; the issue is counterfactual identity comparison.',
        },
        2: {
          trapName: 'Polar Inversion',
          whyTempting: 'Both puzzles appear in Part IV of Reasons and Persons.',
          refutation: 'Person-affecting restrictions are usually proposed to *block* the Repugnant Conclusion, yet founder on Non-Identity.',
        },
        3: {
          trapName: 'Legalistic Reduction',
          whyTempting: '"Identity" has administrative uses.',
          refutation: 'Parfit relies on the biological/gamete Time-Dependence Claim of personal existence.',
        },
      },
    },
    {
      id: 'ax-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Feldman’s Desert-Adjusted Hedonism',
      sourceAnchor: 'Fred Feldman, Pleasure and the Good Life (2004)',
      stem: 'How does Fred Feldman’s "Desert-Adjusted Attitudinal Hedonism" defend hedonism against Moorean counterexamples involving vicious pleasures (e.g., a sadist enjoying torture)?',
      options: [
        'By distinguishing propositional attitudinal pleasure from sensory pleasure and weighting its intrinsic value by whether the object is deserved/appropriate—so undeserved pleasure in evil carries reduced or negative value.',
        'By denying that sadists feel pleasure.',
        'By abandoning pleasure completely in favor of Kantian autonomy.',
        'By claiming all pleasures have equal positive value regardless of moral desert.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Feldman modifies traditional hedonism in two ways: he centers attitudinal pleasure ("taking pleasure in the fact that p") and adjusts its axiological contribution by desert (pleasure in what is worthy/deserved adds value; pleasure in the cruel/undeserved is deflated or even negative).',
      distractorAnalysis: {
        1: {
          trapName: 'Empirical Denial Error',
          whyTempting: 'It is tempting to call cruel pleasure "false."',
          refutation: 'Feldman grants the sadist genuinely experiences attitudinal pleasure.',
        },
        2: {
          trapName: 'System Abandonment Misreading',
          whyTempting: 'Bringing in desert looks non-hedonic.',
          refutation: 'Feldman insists pleasure remains the sole *bearer* of basic intrinsic value, with desert acting as a modifier rather than a separate value-bearer.',
        },
        3: {
          trapName: 'Unmodified Benthamism',
          whyTempting: 'Pure hedonism treats equal pleasures identically.',
          refutation: 'That is the exact unadjusted theory Feldman rejects.',
        },
      },
    },
    {
      id: 'ax-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Frankfurt on Caring, Love, and Value',
      sourceAnchor: 'Harry Frankfurt, The Importance of What We Care About (1988); The Reasons of Love (2004)',
      stem: 'What inversion of standard objectivist axiology does Harry Frankfurt defend regarding love and what we care about?',
      options: [
        'That love is an irrational evolutionary error to be eliminated.',
        'That only universal abstract Forms are worthy of love.',
        'That caring about anything destroys moral impartiality.',
        'That we do not love our children or beloved projects merely because we first judge them objectively valuable; rather, caring/loving itself often constitutes and creates reasons and value for the lover.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Against purely value-tracking realism ("I love X because X has high antecedent value"), Frankfurt argues in The Reasons of Love that love is volitional and partly constitutive of value: loving someone makes them deeply valuable and reason-giving to us.',
      distractorAnalysis: {
        0: {
          trapName: 'Stoic/Intellectualist Elimination',
          whyTempting: 'Philosophers often distrust partiality.',
          refutation: 'Frankfurt treats love and caring as the deepest source of human meaning and practical identity.',
        },
        1: {
          trapName: 'Platonic Ascent Confusion',
          whyTempting: 'Symposium moves from particular loves to the Form of Beauty.',
          refutation: 'Frankfurt expressly emphasizes particular, non-fungible love for specific individuals (like one’s own child).',
        },
        2: {
          trapName: 'Impartialist Critique Attribution',
          whyTempting: 'Impartialists worry about nepotism.',
          refutation: 'That is an external objection to Frankfurt, not his own thesis.',
        },
      },
    },
    {
      id: 'ax-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Chisholm’s Defeat and Intensification',
      sourceAnchor: 'Roderick Chisholm, Brentano and Intrinsic Value (1986)',
      stem: 'In Roderick Chisholm’s formalization of organic unities, what is the difference between "enhancement/intensification" and "defeat" of intrinsic value?',
      options: [
        'In enhancement, adding a part boosts a whole’s value beyond simple addition (e.g., beauty + appreciation); in defeat, an intrinsically good part (e.g., pleasure) becomes part of a whole (pleasure in someone’s undeserved pain) whose overall value is worse than without that pleasure.',
        'Enhancement occurs when two bads cancel out; defeat occurs when two goods sum.',
        'Enhancement applies to money; defeat applies only to legal contracts.',
        'There is no distinction; both denote arithmetic subtraction.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Chisholm rigorously separates enhancement/transvaluation from defeat: in defeat, a part that is good in isolation (like a person’s feeling of pleasure) actually makes the encompassing state of affairs ("malicious pleasure in innocent suffering") intrinsically *worse* than if the sadist felt no pleasure.',
      distractorAnalysis: {
        1: {
          trapName: 'Polarity Swap',
          whyTempting: 'Both involve non-additive combinations.',
          refutation: 'Two bads canceling (like pain + deserved punishment) would be balancing/defeat of negative value, not standard positive enhancement.',
        },
        2: {
          trapName: 'Legal-Financial Literalism',
          whyTempting: '"Defeat" appears in property law ("defeasible").',
          refutation: 'Chisholm uses "defeat" as a strict axiological term for intrinsic value inversion within a state of affairs.',
        },
        3: {
          trapName: 'Additive Collapse',
          whyTempting: 'Numerical examples sometimes illustrate them.',
          refutation: 'Both concepts exist precisely to mark failures of linear arithmetic additivity.',
        },
      },
    },
    {
      id: 'ax-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Hurka’s Recursive Theory of Virtue',
      sourceAnchor: 'Thomas Hurka, Virtue, Vice, and Value (2001)',
      stem: 'How does Thomas Hurka’s "recursive account" generate higher-level intrinsic values of virtue and vice from base-level goods and evils?',
      options: [
        'By defining virtue strictly as conformity to social etiquette.',
        'By iterating infinite utilitarian calculations across universes.',
        'By claiming only base-level physical pleasure has intrinsic value.',
        'By positing recursive rules: loving/promoting what is intrinsically good (or hating what is bad) is itself an intrinsic good (virtue), while loving what is bad (or hating what is good) is itself an intrinsic evil (vice).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Drawing on Moore, Brentano, and Ross, Hurka constructs a recursive axiology: given base goods (pleasure, knowledge, achievement) and evils (pain, error, failure), positive orientation toward a good (virtue) adds a new higher-order intrinsic good, and positive orientation toward an evil (sadistic vice) adds a higher-order evil.',
      distractorAnalysis: {
        0: {
          trapName: 'Conventionalist Reduction',
          whyTempting: 'Virtues appear in cultural norms.',
          refutation: 'Hurka’s recursive account is realist and objective, anchored to base-level intrinsic goods.',
        },
        1: {
          trapName: 'Mathematical Recursion Misreading',
          whyTempting: '"Recursive" suggests computational loops.',
          refutation: 'Here recursion is structural-axiological (higher-order attitudes toward lower-order values, including loving virtue itself).',
        },
        2: {
          trapName: 'Base-Only Hedonism',
          whyTempting: 'Recursive systems start from a base clause.',
          refutation: 'The recursion explicitly creates *new* intrinsic value in virtuous attitudes themselves, rejecting hedonism.',
        },
      },
    },
    {
      id: 'ax-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Rabinowicz & Rønnow-Rasmussen on Fittingness vs. Incentives',
      sourceAnchor: 'W. Rabinowicz & T. Rønnow-Rasmussen, "The Strike of the Demon" (2004)',
      stem: 'How do fitting-attitude theorists try to solve the Evil Demon (Wrong Kind of Reasons) objection?',
      options: [
        'By admitting that an evil demon truly makes a saucer of mud intrinsically magnificent.',
        'By abandoning all mention of reasons and returning to Bentham.',
        'By distinguishing "right-kind" (object-given) reasons grounded in the object’s intrinsic/relevant features from "wrong-kind" (attitude-given / state-given) reasons arising from consequences of holding the attitude.',
        'By claiming demons cannot offer credible threats.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Most FA defenders (like Parfit, Hieronymi, Schroeder, and Rabinowicz & Rønnow-Rasmussen) distinguish object-given/content-related reasons (why the object merits admiration) from state-given/incentive reasons (why *having* the state of admiration avoids torture), restricting FA analysis strictly to the right kind of reasons.',
      distractorAnalysis: {
        0: {
          trapName: 'Bullet-Biting Absurdity',
          whyTempting: 'One could insist any reason creates value.',
          refutation: 'Nobody seriously accepts that a mud saucer gains artistic greatness because a demon threatens you.',
        },
        1: {
          trapName: 'Program Abandonment',
          whyTempting: 'WKR is a major challenge to FA.',
          refutation: 'The standard response is refining the "right kind of reason" filter, not capitulating to unadjusted hedonism.',
        },
        3: {
          trapName: 'Thought-Experiment Rejection',
          whyTempting: 'Demons don’t exist.',
          refutation: 'Everyday bribes, medical placebos, and social rewards recreate the exact WKR structure without demons.',
        },
      },
    },
    {
      id: 'ax-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Moorean Indefinability vs. Supervenience',
      sourceAnchor: 'G. E. Moore, "The Conception of Intrinsic Value" (1922)',
      stem: 'In his 1922 essay "The Conception of Intrinsic Value," how does G. E. Moore refine his claim that intrinsic value depends *only* on the "intrinsic nature" of a thing?',
      options: [
        'He retracts non-naturalism and declares value to be a chemical property.',
        'He identifies intrinsic value with monetary price.',
        'He claims intrinsic value can change randomly from Tuesday to Wednesday without internal change.',
        'He formulates what we now call strong supervenience: if X possesses intrinsic value V, it is *unconditionally necessary* (not merely empirically lawful) that anything with the exact same intrinsic nature must possess V to the exact same degree.',
      ],
      correctIndex: 3,
      correctExplanation:
        'In 1922, Moore clarifies that although intrinsic value is *not* an "intrinsic property" (in the sense of describing *what* the thing is, like yellow or round), it supervenes with unconditional necessity strictly on the thing’s intrinsic nature.',
      distractorAnalysis: {
        0: {
          trapName: 'Naturalist Recantation Myth',
          whyTempting: 'Moore refined his Principia views several times.',
          refutation: 'In 1922 he still rejects reducing value to descriptive intrinsic properties.',
        },
        1: {
          trapName: 'Market-Value Conflation',
          whyTempting: 'Economics talks of "intrinsic value" of stocks.',
          refutation: 'Philosophical intrinsic value is non-monetary.',
        },
        2: {
          trapName: 'Supervenience Denial',
          whyTempting: 'Variability occurs in extrinsic value.',
          refutation: 'Moore explicitly insists intrinsic value cannot vary without a difference in intrinsic nature.',
        },
      },
    },
    {
      id: 'ax-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Sen & Nussbaum’s Capabilities Axiology',
      sourceAnchor: 'Amartya Sen, Commodities and Capabilities (1985); Martha Nussbaum, Creating Capabilities (2011)',
      stem: 'How does the Capabilities Approach (Sen and Nussbaum) critique both utilitarian welfare-metrics and Rawlsian primary-goods resourcism?',
      options: [
        'By valuing only GDP per capita.',
        'By claiming physical disability does not affect how resources convert into well-being.',
        'By focusing on what people are genuinely able to *do and be* (substantive freedoms/capabilities), recognizing both interpersonal conversion differences (against resourcism) and plural non-commensurable functionings (against utilitarianism).',
        'By eliminating individual choice in favor of forced functionings.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Sen notes two people with equal income (resources) achieve unequal well-being if one has a chronic illness or pregnancy (conversion differences), while mental-state utilitarianism masks adapted oppression ("happy slaves"); capabilities capture real substantive freedom across plural dimensions.',
      distractorAnalysis: {
        0: {
          trapName: 'GDP-Growth Foil',
          whyTempting: 'Development economics often uses GDP.',
          refutation: 'The Human Development Index (inspired by Sen) was expressly created to dethrone GDP.',
        },
        1: {
          trapName: 'Conversion Blindness Error',
          whyTempting: 'Equal resources look egalitarian.',
          refutation: 'Sen’s disability/metabolism example is his signature refutation of pure resource equality.',
        },
        3: {
          trapName: 'Paternalism Confusion',
          whyTempting: 'Aristotelian flourishing can sound prescriptive.',
          refutation: 'Nussbaum and Sen deliberately elevate *capability* (freedom to choose, e.g., fasting vs. starving) over forced *functioning*.',
        },
      },
    },
    {
      id: 'ax-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Hedonic Tone vs. Attitudinal Hedonism',
      sourceAnchor: 'Fred Feldman (2004); Roger Crisp, Reasons and the Good (2006)',
      stem: 'What classic objection to Benthamite sensory hedonism ("felt sensation" view) motivates Crisp’s "hedonic tone" and Feldman’s "attitudinal" accounts?',
      options: [
        'The Heterogeneity Problem: vastly different enjoyable experiences (solving a proof, eating a peach, listening to Bach) share no single uniform phenomenological sensation like a tingle or itch.',
        'The claim that humans possess no nerve endings.',
        'The claim that bodily sensations are infinitely fast.',
        'The observation that pain is always pleasant.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Under the Heterogeneity Problem (noted by Sidgwick and Duncker), there is no single raw "pleasure sensation" common to intellectual delight, warm sunlight, and tragic music—leading Crisp to posit a common evaluative "hedonic tone" (feeling good) and Feldman to center propositional attitudes ("being pleased that p").',
      distractorAnalysis: {
        1: {
          trapName: 'Physiological Absurdity',
          whyTempting: 'Sensory issues sound biological.',
          refutation: 'The objection is phenomenological, not anatomical.',
        },
        2: {
          trapName: 'Temporal Distortion',
          whyTempting: 'Duration matters in Bentham.',
          refutation: 'Speed of neural transmission is irrelevant to heterogeneity of experience.',
        },
        3: {
          trapName: 'Masochism Inversion',
          whyTempting: 'Mixed emotions complicate hedonism.',
          refutation: 'Heterogeneity concerns the diversity among *pleasures* themselves, not pain being pleasant.',
        },
      },
    },

    // ================= EXPERT (Q39 - Q50) =================
    {
      id: 'ax-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Broome’s Neutrality Intuition & Asymmetry',
      sourceAnchor: 'John Broome, Weighing Lives (2004), Chs. 10–12',
      stem: 'In John Broome’s Weighing Lives, why does the widely held "Neutrality Intuition" (adding a life within a neutral range neither improves nor worsens the world) collapse mathematically if combined with the Asymmetry (wrong to create a miserable life, no obligation to create a happy one)?',
      options: [
        'Because neutrality implies an intransitive "equally good" zone: if A with added happy life B1 is equally good as A, and A with added slightly-less-happy life B2 is also equally good as A, transitivity forces B1 and B2 to be equally good—contradicting dominance ("better off is better").',
        'Because Broome assumes every human life has negative net utility.',
        'Because mathematics forbids adding zero to finite integers.',
        'Because neutrality applies only to non-human animals.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Broome’s "Greediness of Neutrality" theorem shows that if a broad neutral range of lives leaves total value *equally good* as before, then adding two distinct lives L1 (happiness 100) and L2 (happiness 10) to the same baseline yields two worlds both equally good as the baseline—forcing L1 = L2 by transitivity, violating the Pareto/dominance principle.',
      distractorAnalysis: {
        1: {
          trapName: 'Schopenhauerian Assumption',
          whyTempting: 'Asymmetry worries about misery.',
          refutation: 'Broome analyzes positive, neutral, and negative welfare levels sympathetically without assuming pessimism.',
        },
        2: {
          trapName: 'Arithmetic Triviality',
          whyTempting: '"Neutral" sounds like zero.',
          refutation: 'A single point-zero avoids the paradox; the paradox hits precisely because intuition treats a *wide range* of happy lives as neutral.',
        },
        3: {
          trapName: 'Species Restriction Error',
          whyTempting: 'Population ethics sometimes discusses animals.',
          refutation: 'Broome’s Weighing Lives explicitly addresses human population ethics.',
        },
      },
    },
    {
      id: 'ax-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Arrhenius’s Impossibility Theorems',
      sourceAnchor: 'Gustaf Arrhenius, Population Ethics: The Challenge of Future Generations (2000/2026)',
      stem: 'What overarching result do Gustaf Arrhenius’s impossibility theorems establish for formal population axiology?',
      options: [
        'That total utilitarianism satisfies every intuitive adequacy condition effortlessly.',
        'That average utilitarianism avoids all counterexamples.',
        'That population sizes should always be capped at one billion.',
        'That no consistent population axiology can simultaneously satisfy a small set of seemingly weak, compelling adequacy conditions (avoiding the Repugnant Conclusion, Sadistic Conclusion, Anti-Egalitarianism, and Dominance violations).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Analogous to Arrow’s Impossibility Theorem in social choice, Arrhenius proves mathematically that minimal axioms—such as Egalitarian Dominance, Quality, Non-Anti-Egalitarianism, Avoidance of Repugnant and Sadistic Conclusions—are jointly inconsistent.',
      distractorAnalysis: {
        0: {
          trapName: 'Totalist Optimism',
          whyTempting: 'Total utilitarianism is mathematically simple.',
          refutation: 'Total utilitarianism famously violates Avoidance of the Repugnant Conclusion.',
        },
        1: {
          trapName: 'Averagist Refuge Error',
          whyTempting: 'Average utilitarianism dodges the Repugnant Conclusion.',
          refutation: 'Average and critical-level theories fall prey to Sadistic Conclusions (preferring adding suffering lives over slightly-below-average happy lives).',
        },
        2: {
          trapName: 'Policy-Cap Invention',
          whyTempting: 'Optimal population policy sounds numeric.',
          refutation: 'Arrhenius proves a formal axiomatic impossibility, not an empirical demographic cap.',
        },
      },
    },
    {
      id: 'ax-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Rabinowicz’s Interval/Fitting-Attitude Model of Parity',
      sourceAnchor: 'Wlodek Rabinowicz, "Value Relations" (2008, Theoria)',
      stem: 'How does Wlodek Rabinowicz formally model Ruth Chang’s relation of "parity" within a fitting-attitude framework?',
      options: [
        'By deleting preference orderings entirely.',
        'By forcing every agent to assign identical utility weights.',
        'By representing parity via a non-singleton set K of admissible preference orderings (or weighings of dimensions): A is better than B iff A > B in *every* admissible ordering, whereas A and B are on a par iff A > B in some admissible orderings and B > A in others.',
        'By claiming A is on a par with B iff A is both better and worse than B in the same ordering.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Using supervaluation-like sets of permissible preference orderings, Rabinowicz defines "better than" as universal preference across all admissible orderings K, "equally good" as indifference across all K, "on a par" as strict preference flipping across different members of K, and "incomparable" as persistent gaps.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Formalist Misreading',
          whyTempting: 'Incommensurability resists numbers.',
          refutation: 'Rabinowicz specifically constructs a rigorous deontic/fitting-attitude formalization of parity.',
        },
        1: {
          trapName: 'Single-Scale Reduction',
          whyTempting: 'Uniform weights simplify choice.',
          refutation: 'Collapsing K to a singleton reduces parity back to standard trichotomy.',
        },
        3: {
          trapName: 'Dialetheic Contradiction',
          whyTempting: 'Flipping rankings sounds contradictory.',
          refutation: 'Each admissible ordering in K remains internally consistent and asymmetric; parity arises across the *set* of permissible orderings.',
        },
      },
    },
    {
      id: 'ax-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Scheler on Ressentiment & Value-Illusion',
      sourceAnchor: 'Max Scheler, Ressentiment (1912/1915); Ordo Amoris',
      stem: 'How does Max Scheler’s axiological diagnosis of "ressentiment" differ from Nietzsche’s genealogical account in On the Genealogy of Morality?',
      options: [
        'Scheler treats ressentiment as an admirable virtue.',
        'Scheler denies ressentiment ever alters anyone’s judgments.',
        'While adopting Nietzsche’s psychological insight into impotent vengefulness inverting values, Scheler holds that values themselves remain objective—so ressentiment is a *value-blindness* and distortion of the objective ordo amoris, not the original source of Christian agape.',
        'Scheler attributes ressentiment exclusively to ancient Greek athletes.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Scheler credits Nietzsche with uncovering ressentiment’s mechanism (sour-grapes devaluation of unattainable higher vital/spiritual goods) but counters that objective values exist independently of psychology—and argues authentic Christian love overflows from abundance rather than ressentiment, whereas modern humanitarianism often reflects ressentiment.',
      distractorAnalysis: {
        0: {
          trapName: 'Value-Inversion Approval',
          whyTempting: 'Scheler wrote a whole book titled Ressentiment.',
          refutation: 'Both Nietzsche and Scheler diagnose ressentiment as a pathology, though disagreeing on its relation to Christianity.',
        },
        1: {
          trapName: 'Cognitive Immunity Trap',
          whyTempting: 'Realists emphasize objective truth.',
          refutation: 'Scheler insists psychological pathologies can genuinely blind us to higher value strata (Werttäuschung).',
        },
        3: {
          trapName: 'Historical Misplacement',
          whyTempting: 'Nietzsche compares master/slave moralities in antiquity.',
          refutation: 'Scheler’s sharpest critique targets modern bourgeois/egalitarian envy and utilitarian leveling.',
        },
      },
    },
    {
      id: 'ax-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Thomson vs. Zimmerman on "Good Simpliciter"',
      sourceAnchor: 'Judith Jarvis Thomson, Normativity (2008); Michael J. Zimmerman, The Nature of Intrinsic Value (2001)',
      stem: 'How does Michael J. Zimmerman defend Moorean "good simpliciter" (or "ethically good") against Peter Geach and Judith Jarvis Thomson’s attributivist claim that "good" makes sense only relative to a kind or "good for"?',
      options: [
        'By arguing that fitting-attitude/ethical goodness ("worthy of being favored for its own sake") is univocal and non-attributive—applying cleanly to states of affairs and worlds without collapsing into "good knife" or "good for someone."',
        'By agreeing that states of affairs can never be good.',
        'By claiming "good" is a physical mass measured in kilograms.',
        'By rejecting all talk of fittingness or appropriateness.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Thomson claims "all goodness is goodness-in-a-way" (attributive or beneficial). Zimmerman (along with Crisp and Scanlon in modified form) replies that *ethically* or *intrinsically* good states ("pleasure in beauty is good") express that a state is worthy of favoring for its own sake—a univocal, non-kind-relative normative status.',
      distractorAnalysis: {
        1: {
          trapName: 'Capitulation to Thomson',
          whyTempting: 'Thomson’s argument is famously forceful.',
          refutation: 'Zimmerman is one of the foremost contemporary defenders of intrinsic goodness of states of affairs.',
        },
        2: {
          trapName: 'Naturalistic Absurdity',
          whyTempting: 'Non-attributive looks like a simple property.',
          refutation: 'Zimmerman defends a Brentanian/non-naturalist normative account, not physical mass.',
        },
        3: {
          trapName: 'Anti-Brentanian Misattribution',
          whyTempting: 'Zimmerman defends Moorean intrinsic value.',
          refutation: 'Zimmerman’s The Nature of Intrinsic Value explicitly synthesizes Moorean intrinsic value *with* Brentanian fittingness (correctness of favoring).',
        },
      },
    },
    {
      id: 'ax-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Bykvist & Carlson on State-of-the-World vs. Object FA',
      sourceAnchor: 'Krister Bykvist, "No Good Fit" (2009); Erik Carlson',
      stem: 'What problem does Krister Bykvist’s "No Good Fit" puzzle pose for fitting-attitude theories of value when applied to *non-existent* or *impossibly self-defeating* states of affairs (like "there are no conscious beings")?',
      options: [
        'If it is good that no evil demons exist, nobody can feel joy.',
        'If a state of affairs S (e.g., "nobody exists to have attitudes") cannot obtain simultaneously with someone admiring or favoring S, then if fittingness requires the attitude to co-exist coherently with S, FA gets the value of S wrong.',
        'That states of affairs have no logical structure.',
        'That only living animals can admire paintings.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Bykvist shows that some states (like "there are no valuers," or "I am completely forgotten") make the very existence of a fitting pro-attitude in that world impossible—forcing FA theorists to refine whether fittingness is evaluated from *outside* the state (for an impartial observer considering S) rather than *inside* S.',
      distractorAnalysis: {
        0: {
          trapName: 'Demon Confusion',
          whyTempting: 'Rabinowicz’s demon is the famous FA puzzle.',
          refutation: 'Bykvist’s "No Good Fit" targets self-undermining states like "no attitudes exist," distinct from the Evil Demon WKR.',
        },
        2: {
          trapName: 'Ontological Rejection',
          whyTempting: 'Non-existent states sound weird.',
          refutation: 'Value theory routinely evaluates counterfactual states of affairs.',
        },
        3: {
          trapName: 'Trivial Observation',
          whyTempting: 'Valuers are conscious.',
          refutation: 'The puzzle is specifically the formal *modal collision* between the content of S and the existence of a fitting attitude toward S.',
        },
      },
    },
    {
      id: 'ax-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Chang’s Hybrid Voluntarism',
      sourceAnchor: 'Ruth Chang, "Grounding Practical Normativity: Going Hybrid" (2013)',
      stem: 'How does Ruth Chang’s "hybrid voluntarism" resolve rational choice when "given reasons" leave two momentous life options on a par?',
      options: [
        'By claiming rational choice is impossible and agents must remain paralyzed like Buridan’s Ass.',
        'By claiming will-based reasons can make pure torture better than flourishing.',
        'By arguing that while objective "given reasons" settle parity, the agent can exercise normative agency by *committing* (creating "will-based reasons") to one option, making it all-things-considered best for her.',
        'By reducing all practical reasons to unconscious genetic instincts.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Chang argues we are not merely passive detectors of "given reasons" (realism) nor arbitrary creators of all value (pure voluntarism). When given reasons run out in parity (e.g., law vs. philosophy), we exercise agency by staking ourselves on one option, generating will-based reasons that break the parity.',
      distractorAnalysis: {
        0: {
          trapName: 'Paralysis Trap',
          whyTempting: 'Parity lacks a prior decisive winner.',
          refutation: 'Chang explicitly celebrates parity as the arena of self-making agency rather than paralysis.',
        },
        1: {
          trapName: 'Unconstrained Voluntarism Strawman',
          whyTempting: 'Saying will creates reasons sounds like Sartre/existentialist arbitrariness.',
          refutation: 'Chang calls her view *hybrid* precisely because will-based reasons can operate only within the space left open by objective given reasons—never overriding clear superiority.',
        },
        3: {
          trapName: 'Biological Determinism Error',
          whyTempting: 'Instincts drive behavior.',
          refutation: 'Chang’s will-based reasons are conscious normative commitments.',
        },
      },
    },
    {
      id: 'ax-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Critical-Level Utilitarianism',
      sourceAnchor: 'Charles Blackorby, Walter Bossert, & David Donaldson, Population Issues in Social Choice Theory (2005)',
      stem: 'How does Critical-Level Generalized Utilitarianism attempt to avoid Parfit’s Repugnant Conclusion, and what counterintuitive "Sadistic Conclusion" does it risk instead?',
      options: [
        'It sets a positive utility threshold c > 0 so lives below c subtract from social value—avoiding Population Z—but thereby implies that adding a small number of suffering lives can be ranked better than adding a massive number of positive lives slightly below c.',
        'It multiplies all utilities by zero.',
        'It assigns infinite value to every person regardless of suffering.',
        'It denies anyone below the median income counts morally.',
      ],
      correctIndex: 0,
      correctExplanation:
        'By subtracting a positive critical level c from every added person’s lifetime utility (sum of (u_i - c)), barely-worth-living lives (0 < u < c) count negatively, blocking the Repugnant Conclusion—yet as Arrhenius showed, this invites the Sadistic Conclusion: adding one negative-utility life (say -2 - c) can score higher than adding a million positive lives at (+1 - c)!',
      distractorAnalysis: {
        1: {
          trapName: 'Zero-Multiplier Absurdity',
          whyTempting: 'Subtracting a constant alters scores.',
          refutation: 'Critical-level summation subtracts c, not multiplies by zero.',
        },
        2: {
          trapName: 'Infinite Egalitarianism',
          whyTempting: 'Absolute human dignity sounds infinite.',
          refutation: 'Critical-level utilitarianism is finite and consequentialist.',
        },
        3: {
          trapName: 'Economic Threshold Confusion',
          whyTempting: '"Critical level" sounds like a poverty line.',
          refutation: 'In Blackorby et al., c is a lifetime well-being (utility) neutrality threshold, not a monetary median.',
        },
      },
    },
    {
      id: 'ax-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Oddie’s Value Realism & Experiential Sensitivity',
      sourceAnchor: 'Graham Oddie, Value, Reality, and Desire (2005)',
      stem: 'In Graham Oddie’s Value, Reality, and Desire, how does he rehabilitate desires against the charge that mere subjective wanting cannot track objective value?',
      options: [
        'By claiming every impulse (including addiction) accurately measures moral truth.',
        'By modeling desires as *experiences* of the apparent goodness of their objects—analogous to perceptual appearances—that provide fallible yet genuine epistemic access to real value.',
        'By reducing value entirely to neural dopamine counts.',
        'By denying desires play any cognitive role whatsoever.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Drawing on the "guise of the good" and perceptual epistemology, Oddie argues that valuing/desiring presents an object *as* good just as visual perception presents a surface *as* red, giving robust value realism an empirical/experiential epistemology.',
      distractorAnalysis: {
        0: {
          trapName: 'Infallibility Strawman',
          whyTempting: 'Comparing desire to perception sounds strong.',
          refutation: 'Just as perceptual illusions exist, Oddie emphasizes desires are fallible appearances of goodness.',
        },
        2: {
          trapName: 'Neuro-Reductionism',
          whyTempting: 'Dopamine correlates with wanting.',
          refutation: 'Oddie is a staunch non-naturalist / robust value realist, not a neuro-reductionist.',
        },
        3: {
          trapName: 'Humean Dichotomy',
          whyTempting: 'Hume separates reason from blind passion.',
          refutation: 'Oddie explicitly challenges the Humean view of desire as non-representational push.',
        },
      },
    },
    {
      id: 'ax-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Velleman on Narrative Shape & Well-Being',
      sourceAnchor: 'J. David Velleman, "Well-Being and Time" (1991)',
      stem: 'What does J. David Velleman’s "Well-Being and Time" demonstrate about the relation between momentary well-being and the lifetime value of a life?',
      options: [
        'That a life’s overall value is strictly the arithmetic integral of momentary well-being slices.',
        'That childhood happiness has zero effect on life quality.',
        'That a life’s overall well-being depends on its *narrative relations* (whether earlier struggles are redeemed by later achievements, or early successes squandered), so lifetime value is non-additive across moments.',
        'That only the final ten minutes of life determine its worth.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Echoing Brentano’s bonum progressionis, Velleman argues that two lives with identical momentary pleasures can differ in overall lifetime well-being because an ascending arc (learning from failure -> mastery) confers retrospective meaning that a declining arc lacks.',
      distractorAnalysis: {
        0: {
          trapName: 'Additive Moment-Summation',
          whyTempting: 'Standard welfarism integrates momentary utility.',
          refutation: 'Velleman’s signature thesis is the refutation of additive moment-summation.',
        },
        1: {
          trapName: 'Anti-Childhood Exaggeration',
          whyTempting: 'Ascending arcs favor late peaks.',
          refutation: 'Velleman holds early years clearly matter—they just interact narratively with later years.',
        },
        3: {
          trapName: 'Peak-End Heuristic Confusion',
          whyTempting: 'Kahneman’s psychological peak-end rule stresses endings.',
          refutation: 'Velleman proposes an objective/narrative axiological structure across the *whole* trajectory, not a memory bias about the last ten minutes.',
        },
      },
    },
    {
      id: 'ax-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Kamm’s Sought-After vs. Irrelevant Goods (Principle of Irrelevant Utilities)',
      sourceAnchor: 'F. M. Kamm, Morality, Mortality Vol. I (1993)',
      stem: 'In distributive axiology and rescue cases, what does Frances Kamm’s "Principle of Irrelevant Goods/Utilities" assert when choosing between saving one person’s life versus saving another person’s life *plus* curing a third person’s mild headache?',
      options: [
        'That the mild headache should always break the tie decisively.',
        'That saving two lives is worse than saving one life.',
        'That relative to the monumental stake of human life, a trivial collateral good (like curing a mild headache or sore throat) is an *irrelevant utility* that should not outweigh giving the other person an equal chance (e.g., via coin flip).',
        'That headaches are worse than death.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Kamm challenges pure aggregative tie-breaking: when two people each stand to lose their lives, adding a trivial utility (curing a sore throat) to one side is morally/axiologically eclipsed by the life-death stakes, preserving each person’s claim to a fair lottery.',
      distractorAnalysis: {
        0: {
          trapName: 'Consequentialist Tie-Breaking Orthodoxy',
          whyTempting: 'Scanlon initially wondered if a sore throat breaks ties, and totalists say yes.',
          refutation: 'Kamm introduces the Principle of Irrelevant Utilities precisely to reject trivial tie-breaking.',
        },
        1: {
          trapName: 'Number-Skepticism Confusion',
          whyTempting: 'Taurek argued against summing lives.',
          refutation: 'Kamm strongly endorses saving the greater number of *lives* (unlike Taurek); she rejects only *trivial* goods competing with equal fairness for life.',
        },
        3: {
          trapName: 'Magnitude Inversion',
          whyTempting: 'Headaches play a central role in the case.',
          refutation: 'The principle depends explicitly on headaches being vastly trivial compared to life.',
        },
      },
    },
    {
      id: 'ax-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Cross-Tradition Axiology: Puruṣārthas & Aristotle’s Ends',
      sourceAnchor: 'Hindu Dharmaśāstra/Mokṣaśāstra (Caturvarga: Dharma, Artha, Kāma, Mokṣa); Aristotle, EN I',
      stem: 'Comparing classical Indian puruṣārtha axiology (artha, kāma, dharma, mokṣa) with Aristotelian and Korsgaardian value categories, which structural claim holds accurately?',
      options: [
        'Artha functions primarily as an instrumental value supporting kāma (desire/pleasure) and dharma (moral/cosmic order), while mokṣa (liberation) is posited by mokṣa-centered schools as the supreme, unconditional final good (parama-puruṣārtha).',
        'Artha (material wealth/power) is classified as the highest final end (parama-puruṣārtha).',
        'Dharma and mokṣa are strictly identical across all Indian schools.',
        'Kāma excludes all aesthetic experience.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In classical Indian axiology (caturvarga), artha (wealth/political means) is instrumental; kāma (pleasure/aesthetic enjoyment) and dharma (righteousness) organize worldly life (trivarga); and mokṣa (liberation) stands as the supreme unconditional end (parama-puruṣārtha) in Advaita, Sāṃkhya-Yoga, and Nyāya.',
      distractorAnalysis: {
        1: {
          trapName: 'Kauṭilyan Exaggeration',
          whyTempting: 'Kauṭilya’s Arthaśāstra stresses artha as foundational for statecraft.',
          refutation: 'Even in Kauṭilya, artha enables dharma and kāma; philosophical traditions never treat material wealth as parama-puruṣārtha.',
        },
        2: {
          trapName: 'Mīmāṃsā-Vedānta Collapse',
          whyTempting: 'Both are normative ideals.',
          refutation: 'Early Pūrva Mīmāṃsā prioritized dharma/svarga, whereas Vedānta and Sāṃkhya sharply subordinated ritual dharma to jñāna-grounded mokṣa.',
        },
        3: {
          trapName: 'Hedonic Narrowing',
          whyTempting: 'Kāma is often translated narrowly as sexual desire.',
          refutation: 'In Sanskrit literature (e.g., Kāmasūtra, Alaṅkāraśāstra), kāma encompasses refined sensory, artistic, and aesthetic delight.',
        },
      },
    },
  ],
};

export default suite;
