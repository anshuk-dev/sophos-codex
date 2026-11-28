import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Orthogonal Axis Splitting',
    subfield: SF.TAXONOMY,
    mechanics:
      'Resolving chronic philosophical deadlocks by showing two concepts long treated as antonyms (intrinsic vs. instrumental; height vs. strength; fittingness vs. moral permissibility) actually measure orthogonal dimensions.',
    canonicalExamples: [
      'Korsgaard splitting source (intrinsic/extrinsic) from mode of valuing (final/instrumental)',
      'Kagan separating conditionality from finality',
      'Hartmann separating height (merit) from strength (urgency)',
    ],
    recognitionCue:
      'Watch for debates where one camp says "X depends on context!" and the other replies "Then X is merely a tool!"',
    teachingHook:
      'Draw a 2×2 grid on the board whenever two terms look falsely opposed—almost every major leap in axiology fills in the forgotten diagonal box (like *extrinsic + final*).',
    linkedConceptIds: [
      'korsgaard-two-distinctions',
      'kagan-conditional-final-value',
      'hartmann-height-vs-strength-values',
    ],
  },
  {
    name: 'Relational Finality Leakage',
    subfield: SF.TAXONOMY,
    mechanics:
      'Attempting to protect strict internal supervenience of final value forces Mooreans to absorb external histories inside larger states of affairs, blurring the boundary between object-centered and state-centered value.',
    canonicalExamples: [
      'Napoleon’s hat and ancient wilderness groves (Rabinowicz & Rønnow-Rasmussen)',
      'Princess Diana’s wedding dress and family keepsakes',
      'Moore’s 1922 unconditional supervenience vs. Zimmerman’s states of affairs',
    ],
    recognitionCue:
      'Two molecule-for-molecule duplicates evoke radically different non-instrumental reverence solely due to origin or causal history.',
    teachingHook:
      'Ask: "If a forge creates an exact twin of the Mona Lisa or a wedding ring overnight, does all rational non-instrumental attachment transfer cleanly?"',
    linkedConceptIds: [
      'moore-intrinsic-nature-supervenience',
      'kagan-conditional-final-value',
      'lewis-inherent-contributory-value',
    ],
  },
  {
    name: 'Attributive Detachment Failure',
    subfield: SF.TAXONOMY,
    mechanics:
      'Testing whether an evaluative predicate describes an independent cosmic property by attempting logical conjunction detachment ("X is an F and X is good") and seeing nonsense emerge.',
    canonicalExamples: [
      'Geach’s "good burglar" and "big flea" test',
      'Thomson’s "goodness-in-a-way" critique of Moorean good simpliciter',
      'Kraut’s relational "good-for" developmentalism',
    ],
    recognitionCue:
      'Arguments turning on "good *what*?" or exposing absurdity when dropping the noun modifying "good."',
    teachingHook:
      'Run the "good assassin" test before letting any argument treat "good" as a freestanding physical adjective like "yellow."',
    linkedConceptIds: [
      'geach-thomson-attributive-good',
      'kraut-developmentalism-flourishing',
      'zimmerman-basic-intrinsic-value',
    ],
  },
  {
    name: 'State-Individuation Escape Hatch',
    subfield: SF.FORMAL,
    mechanics:
      'Preserving additive aggregation rules in the face of organic unities or egalitarianism by packing relational patterns into re-individuated outcomes or higher-order bearers.',
    canonicalExamples: [
      'Hurka treating virtuous/vicious attitudes as distinct recursive bearers alongside base sensations',
      'Zimmerman packaging organic unities as single basic intrinsic value states',
      'Carlson and Broome re-individuating outcomes to restore separability',
    ],
    recognitionCue:
      'An author insists summation still works *if* we redefine what counts as a basic unit of evaluation.',
    teachingHook:
      'Warn students: adding a new bearer ("unjust-pleasure-whole") saves *formal additivity* only by admitting holistic interaction inside the unit boundaries.',
    linkedConceptIds: [
      'hurka-recursive-virtue-vice',
      'zimmerman-basic-intrinsic-value',
      'carlson-additive-separability-limits',
    ],
  },
  {
    name: 'Valence Defeat & Sign Inversion',
    subfield: SF.FORMAL,
    mechanics:
      'When combining an intrinsically positive element (pleasure, pride) into an unworthy or cruel whole causes the positive element to worsen rather than ameliorate the whole.',
    canonicalExamples: [
      'Chisholm’s sadist taking pleasure in innocent pain',
      'Moore’s mixed evil of admiring ugly cruelty',
      'Feldman’s negative desert-adjustment for malicious pleasure',
    ],
    recognitionCue:
      'Adding something normally good in isolation makes the combined scenario morally/axiologically *worse* than removing it.',
    teachingHook:
      'Ask: "Does adding smug delight to cruelty partially soften the cruelty by +2, or deepen the horror?"',
    linkedConceptIds: [
      'chisholm-defeat-and-intensification',
      'moore-organic-unities',
      'feldman-desert-adjusted-hedonism',
    ],
  },
  {
    name: 'Double-Counting State Explosion',
    subfield: SF.FORMAL,
    mechanics:
      'Naive summation over all true valuable propositions counts the same underlying good infinitely across redundant logical conjunctions unless restricted to minimal basic bearers.',
    canonicalExamples: [
      'Zimmerman’s Basic Intrinsic Value (BIV) restriction',
      'Chisholm’s minimal state-of-affairs ontology',
      'Scanlon’s warning against adding "goodness" as an extra reason alongside good-making features',
    ],
    recognitionCue:
      'Conjoining irrelevant truths ("S is happy" + "S is happy & 2+2=4") threatens to inflate value arbitrarily.',
    teachingHook:
      'Show students that "having two receipts for one $10 dinner doesn’t mean you ate $20"—you must isolate *basic* non-overlapping bearers.',
    linkedConceptIds: [
      'zimmerman-basic-intrinsic-value',
      'hierarchical-buck-passing-critique',
      'carlson-additive-separability-limits',
    ],
  },
  {
    name: 'Attitude-Incentive Equivocation (WKR Loop)',
    subfield: SF.FA,
    mechanics:
      'Whenever an analysis equates "X has value V" with "there is reason to adopt attitude A toward X," external threats, bribes, or therapeutic payoffs create reasons to adopt A toward worthless X.',
    canonicalExamples: [
      'Rabinowicz & Rønnow-Rasmussen’s Evil Demon saucer-of-mud puzzle',
      'Pascal’s Wager / pragmatic reasons to induce belief vs. evidential truth',
      'D’Arms & Jacobson’s Moralistic Fallacy against offensive wit',
    ],
    recognitionCue:
      'A third-party bribe, threat, or moral consequence pressures you to *feel or suppress* an attitude independently of the object’s traits.',
    teachingHook:
      'Contrast "reasons *for* admiring the painting" (brushwork, composition) with "reasons to *cause yourself* to admire it" (avoiding torture).',
    linkedConceptIds: [
      'wrong-kind-of-reasons',
      'object-given-vs-state-given-reasons',
      'darms-jacobson-moralistic-fallacy',
    ],
  },
  {
    name: 'Definitional Circularity Rebound',
    subfield: SF.FA,
    mechanics:
      'Trying to patch fitting-attitude or buck-passing reductions against counterexamples by filtering for "merit-tracking" or "correct" reasons risks smuggling the very concept of value back into the definition.',
    canonicalExamples: [
      'Filtering WKR via "value-making features of the object"',
      'Defining Mill’s "competent judges" as whoever picks the *nobler* pleasure',
      'Evaluating Kraut’s natural capacities by separating flourishing powers from cruel ones',
    ],
    recognitionCue:
      'Look closely at the adjective modifying the reduction base ("*right* kind," "*competent* judge," "*healthy* capacity")—does it quietly presuppose the target norm?',
    teachingHook:
      'Teach students the "X-Ray Circularity Check": replace every adjective inside the proposed definition with the word they claim to analyze and see if it bites its own tail.',
    linkedConceptIds: [
      'object-given-vs-state-given-reasons',
      'mill-crisp-qualitative-hedonic-tone',
      'kraut-developmentalism-flourishing',
    ],
  },
  {
    name: 'Standpoint-Collision in Empty Worlds',
    subfield: SF.FA,
    mechanics:
      'Conditioning value on an attitude held *within* the evaluated state fails when the state’s very content precludes conscious evaluators or attitudes.',
    canonicalExamples: [
      'Bykvist’s "No Good Fit" ("nobody exists to suffer or admire")',
      'Moore’s empty-universe isolation of beauty vs. ugliness',
      'Counterfactual external-observer standpoints in FA repairs',
    ],
    recognitionCue:
      'The state of affairs being evaluated asserts the absence of minds, evaluators, or self-awareness.',
    teachingHook:
      'Ask: "Can an uninhabited, serene cosmos be better than a hellscape if goodness requires someone *inside* it cheering?"',
    linkedConceptIds: [
      'bykvist-no-good-fit-puzzle',
      'fitting-attitude-buck-passing',
      'moore-organic-unities',
    ],
  },
  {
    name: 'Internalist Resonance vs. Deception Tension',
    subfield: SF.WELLBEING,
    mechanics:
      'Subjective well-being theories honor personal alienation worries ("nothing improves my life if it leaves me cold"), yet immediately get hijacked by simulated illusions and adaptive oppression unless filtered externally.',
    canonicalExamples: [
      'Nozick’s Experience Machine vs. Sumner’s resonance constraint',
      'Elster/Sen adaptive preferences ("happy slave") vs. Sumner’s autonomy test',
      'Feldman’s truth-adjustment inside attitudinal hedonism',
    ],
    recognitionCue:
      'A welfare theory swings between "feeling happy inside a vat/prison counts as flourishing" and "objective lists force cold goods on reluctant subjects."',
    teachingHook:
      'Show students the welfare tightrope: lean too subjective -> Experience Machine & Brainwashed Serf; lean too objective -> forced symphony tickets.',
    linkedConceptIds: [
      'nozick-parfit-welfare-triad',
      'sumner-authentic-happiness',
      'feldman-desert-adjusted-hedonism',
    ],
  },
  {
    name: 'Modifier vs. Bearer Architecture',
    subfield: SF.WELLBEING,
    mechanics:
      'Preserving a monistic value theory (like hedonism) against pluralistic counterexamples by demoting rival values (truth, desert, virtue) from independent value-bearers into scalar *modifiers* of the sole bearer.',
    canonicalExamples: [
      'Feldman’s Truth- and Desert-Adjusted Attitudinal Hedonism',
      'Ross’s relational proportionment vs. Feldman’s desert weighting',
      'Crisp’s nobility intensification of enjoyable experiences',
    ],
    recognitionCue:
      'A theorist admits X (e.g., truth or desert) changes total value dramatically while denying X has standalone intrinsic value when unpaired with Y (pleasure).',
    teachingHook:
      'Explain *bearer vs. modifier* like salary vs. tax multiplier: truth and desert alter the coefficient, while pleasure remains the only line item on the payroll.',
    linkedConceptIds: [
      'feldman-desert-adjusted-hedonism',
      'mill-crisp-qualitative-hedonic-tone',
      'ross-pluralistic-intrinsic-goods',
    ],
  },
  {
    name: 'Diachronic Narrative Overriding',
    subfield: SF.WELLBEING,
    mechanics:
      'Temporal sequence and retrospective redemption alter the prudential significance of earlier moments, breaking time-neutral additive integration across a life.',
    canonicalExamples: [
      'Brentano’s *bonum progressionis*',
      'Velleman’s ascending vs. descending life trajectories ("Well-Being and Time")',
      'Michael Slote’s preference for prime-of-life and late-blooming arcs',
    ],
    recognitionCue:
      'Two scenarios share identical momentary sums of pleasure/pain across decades, yet reversing their chronological order flips rational preference.',
    teachingHook:
      'Draw an upward ramp and a downward ramp of equal shaded area: intuition picks the upward ramp every time because stories aren’t static piles of sand.',
    linkedConceptIds: [
      'velleman-narrative-shape-well-being',
      'brentano-richtige-liebe-vorziehen',
      'carlson-additive-separability-limits',
    ],
  },
  {
    name: 'Small-Improvement Trichotomy Break',
    subfield: SF.PARITY,
    mechanics:
      'Refuting exact equality (~) between two unranked options by proving that slightly sweetening one option leaves it non-superior to its rival, exposing a fourth comparative zone.',
    canonicalExamples: [
      'Chang’s artist vs. lawyer career with +$1,000 stipend',
      'Mozart vs. Michelangelo with slightly better phrasing in one minor passage',
      'Rabinowicz’s interval of permissible orderings K',
    ],
    recognitionCue:
      'A != > B and B != > A, yet adding a modest +ε to A leaves A+ still not clearly better than B.',
    teachingHook:
      'Remind learners: *equality* is razor-fragile—even +1 cent breaks an exact tie! Resistance to small sweetening proves *parity*, never equality.',
    linkedConceptIds: [
      'chang-parity',
      'rabinowicz-supervaluation-parity-model',
      'raz-constitutive-incommensurability',
    ],
  },
  {
    name: 'Commodification-Corruption Effect',
    subfield: SF.PARITY,
    mechanics:
      'Applying quantitative market pricing or scalar trade-offs to relational, sacred, or civic commitments doesn’t merely mismeasure their price—it constitutively damages or destroys the good itself.',
    canonicalExamples: [
      'Raz’s constitutive incommensurability of friendship vs. money',
      'Anderson’s critique of organ sales, environmental shadow pricing, and surrogacy markets',
      'Kamm’s Principle of Irrelevant Utilities blocking sore-throat tie-breakers',
    ],
    recognitionCue:
      'Offering money or marginal convenience to settle a sacred/relational commitment undermines the integrity of the practice itself.',
    teachingHook:
      'Ask: "If a friend says \'I’d stay loyal to you up to a $450,000 bribe,\' do you still have a friend even if nobody pays the $450,000?"',
    linkedConceptIds: [
      'raz-constitutive-incommensurability',
      'anderson-expressive-value-pluralism',
      'kamm-irrelevant-utilities-principle',
    ],
  },
  {
    name: 'Spectrum Erosion of Transitivity',
    subfield: SF.PARITY,
    mechanics:
      'Chaining tiny, locally compelling trade-offs across quality and quantity shifts relevant evaluative ideals silently until endpoints clash catastrophically against lexical intuitions.',
    canonicalExamples: [
      'Temkin’s Torture vs. Mosquito-Bite Spectrum',
      'Parfit’s A -> A+ -> B -> ... -> Z Repugnant Conclusion ladder',
      'Quinn’s Self-Torturer puzzle in decision theory',
    ],
    recognitionCue:
      'Every local step looks benign ("trading 1 unit of severity for 10x milder duration"), yet 1,000 steps turn catastrophe preferable to harmlessness.',
    teachingHook:
      'Spectrum arguments force a hard three-way choice: reject a small step, bite the outrageous endpoint (Norcross), or drop universal transitivity (Temkin).',
    linkedConceptIds: [
      'temkin-spectrum-intransitivity',
      'parfit-population-axiology',
      'kamm-irrelevant-utilities-principle',
    ],
  },
  {
    name: 'Identity-Fixing Policy Paradox',
    subfield: SF.POPULATION,
    mechanics:
      'Macro-policies alter when and with whom future children are conceived, ensuring harmed-seeming descendants would never otherwise exist—disarming narrow person-affecting harm claims.',
    canonicalExamples: [
      'Parfit’s Depletion vs. Conservation energy policies',
      'Parfit’s 14-Year-Old Girl delayed-conception case',
      'Climate and risky resource-extraction obligations to distant centuries',
    ],
    recognitionCue:
      'A policy yields burdened future lives worth living while changing *which* biological individuals get born.',
    teachingHook:
      'Ask: "Would the actual 2200 citizen born under Depletion have existed in better health under Conservation?" If no, personal counterfactual harm breaks down.',
    linkedConceptIds: [
      'parfit-non-identity-problem',
      'parfit-population-axiology',
      'benatar-procreative-asymmetry',
    ],
  },
  {
    name: 'Asymmetric Threshold Backfire (Sadism vs. Repugnance)',
    subfield: SF.POPULATION,
    mechanics:
      'Raising the bar on what makes a new life count positively avoids welcoming vast dreary populations (Repugnant Conclusion), yet immediately flips sub-threshold happy lives negative—making minor misery score better than many decent lives.',
    canonicalExamples: [
      'Blackorby, Bossert, & Donaldson’s Critical-Level Utilitarianism vs. Arrhenius’s Sadistic Conclusion',
      'Average Utilitarianism improving hellish populations by adding slightly less miserable lives',
      'Broome’s Greediness of Neutrality collapsing broad neutral ranges',
    ],
    recognitionCue:
      'A theory subtracts a constant *c* > 0 or divides by population size *N* to stop Population Z.',
    teachingHook:
      'Test any anti-Repugnant patch immediately with two tests: (1) adding +90 happy people in a +95 galaxy, and (2) adding one −1 life vs. 1,000 positive lives below *c*.',
    linkedConceptIds: [
      'blackorby-critical-level-utilitarianism',
      'arrhenius-population-impossibility',
      'total-vs-average-utilitarianism',
    ],
  },
  {
    name: 'Transitivity Trap Under Equality',
    subfield: SF.POPULATION,
    mechanics:
      'Using "equally good" (~) as a bridge across distinct options allows small variations inside an indifference/neutral zone to prove unequal items are equal, violating dominance.',
    canonicalExamples: [
      'Broome’s Greediness of Neutrality (A+L1 ~ A and A+L2 ~ A => L1 ~ L2)',
      'Chang’s Small Improvement Argument against strict ties (A ~ B => A+ > B)',
      'Sorites-like indifference chains across adjacent shades of value',
    ],
    recognitionCue:
      'Two unequal worlds both get declared "equally good" as a common third anchor.',
    teachingHook:
      'Equality (~) is mathematically contagious! Anytime you declare an entire range *equally good* as baseline A, you fuse the top and bottom of that range together.',
    linkedConceptIds: [
      'broome-greediness-of-neutrality',
      'chang-parity',
      'arrhenius-population-impossibility',
    ],
  },
  {
    name: 'Height-vs.-Strength Value Polarity',
    subfield: SF.THICK,
    mechanics:
      'Higher spiritual/aesthetic values award greater personal nobility when attained, whereas lower biological/moral thresholds command stricter, non-negotiable protection against violation.',
    canonicalExamples: [
      'Hartmann’s Ethics Vol. II law of inverse Height (*Höhe*) and Strength (*Stärke*)',
      'Scheler’s vital-spiritual stratification vs. basic survival obligations',
      'Comparing murder (violating foundational life) against failing heroic artistic sacrifice',
    ],
    recognitionCue:
      'A hierarchy faces the "fanaticism objection" ("Why not let people starve to build cathedrals?")—resolved by distinguishing *excellence* from *foundational urgency*.',
    teachingHook:
      'Think of a building: the roof spire sits *highest*, yet cracking the concrete basement carries *stronger* urgency because the whole building collapses without it.',
    linkedConceptIds: [
      'hartmann-height-vs-strength-values',
      'scheler-material-values',
      'scheler-ressentiment-value-blindness',
    ],
  },
  {
    name: 'Genealogical Illusion vs. Objective Order',
    subfield: SF.THICK,
    mechanics:
      'When powerless resentment inverts perceived value rankings, subjectivists infer values are merely power projections, while value realists diagnose psychological *value-blindness* (*Wertblindheit*) toward persistent objective strata.',
    canonicalExamples: [
      'Nietzsche’s slave revolt vs. Scheler’s *Ressentiment* and *Werttäuschung*',
      'Williams’s worry that thin theoretical reflection destroys thick ethical knowledge',
      'Oddie’s fallible value-appearances vs. subjective projection',
    ],
    recognitionCue:
      'An account explains *why people hold flawed values* via envy or social conditioning—does it debunk value realism or explain perceptual distortion?',
    teachingHook:
      'Jaundice makes everything look yellow without proving colors aren’t real; Scheler turns Nietzsche’s psychology into a theory of *evaluative jaundice*.',
    linkedConceptIds: [
      'scheler-ressentiment-value-blindness',
      'williams-thick-vs-thin-concepts',
      'oddie-desire-value-realism',
    ],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'metaphysics',
    targetSuiteTitle: 'Metaphysics',
    bridgeConcept: 'Supervenience, States of Affairs & Mereological Wholes',
    structuralParallel:
      'Moore’s unconditional supervenience (1922), Zimmerman’s basic intrinsic-value states, and organic unities directly employ metaphysical grounding, concrete event/state individuation, and non-reductive mereological emergence.',
    keyContrast:
      'Metaphysical holism asks whether wholes are *ontologically* distinct entities over and above parts; axiological organic unities ask whether the whole’s *normative value* equals the arithmetic sum of its parts’ isolated values.',
    teachingBridge:
      'Show students that Chisholm’s defeat and Zimmerman’s padding problem apply Kim-style event/state metaphysics directly to solve axiological double-counting.',
  },
  {
    targetSuiteId: 'epistemology',
    targetSuiteTitle: 'Epistemology',
    bridgeConcept: 'Right Kind of Reasons (WKR) & Value Perception',
    structuralParallel:
      'The WKR Evil Demon challenge to admiring mud mirrors Pascalian pragmatic reasons for belief vs. evidential justification—while Oddie’s perceptual realism about desire mirrors reliabilist/phenomenal-conservatism epistemology.',
    keyContrast:
      'Epistemology settles constitutive fit via a single truth-aim across beliefs; axiology faces plural distinct attitudes (love, admiration, amusement, fear) each carrying distinct shape-and-size fittingness norms.',
    teachingBridge:
      'Use Pascal’s Wager ("reason to try believing") alongside Rabinowicz’s Demon ("reason to try admiring") to illuminate object-given vs. state-given normativity in one stroke.',
  },
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Preference Logic, Transitivity & Formal Impossibility Proofs',
    structuralParallel:
      'Von Wright and Halldén’s formal preference axioms, Rabinowicz’s supervaluationist sets of admissible rankings, and Arrhenius’s constructive contradiction proofs rely directly on modal logic, partial orders, and formal consistency.',
    keyContrast:
      'Classical deductive logic preserves truth unconditionally under transitive chaining; Temkin’s Spectrum Arguments and Broome’s neutrality collapse explore where evaluative *betterness* breaks strict transitivity or completeness.',
    teachingBridge:
      'Demonstrate how Rabinowicz’s K-model translates supervaluationism from philosophical logic of vagueness straight into formal parity axiology.',
  },
  {
    targetSuiteId: 'indian-philosophy',
    targetSuiteTitle: 'Indian Philosophy',
    bridgeConcept: 'Puruṣārtha Caturvarga, Abhyudaya & Niḥśreyasa',
    structuralParallel:
      'Classical Indian rankings of *artha* (instrument), *kāma* (refined desire), *dharma* (normative order), and *mokṣa / niḥśreyasa* (supreme unconditional end) parallel Aristotelian/Korsgaardian taxonomies of instrumental vs. final ends.',
    keyContrast:
      'Whereas Western axiology debates whether subjective pleasure or plural list goods suffice within one mortal span, Nyāya-Vaiśeṣika and Advaita sharply contrast exhaustible karma-bound elevation (*abhyudaya/svarga*) with permanent unconditioned *mokṣa*.',
    teachingBridge:
      'Place Kauṭilya’s *trivarga* next to Aristotle’s *teleiotaton*: both examine how material wealth serves higher flourishing, yet *mokṣa* pushes finality beyond cosmic transience.',
  },
  {
    targetSuiteId: 'western-philosophy',
    targetSuiteTitle: 'Western Philosophy',
    bridgeConcept: 'Plato’s Form of the Good, Aristotle’s Ergon & Sidgwick’s Dualism',
    structuralParallel:
      'The arc from Plato’s *Philebus* mixed life and Aristotle’s *eudaimonia* through Sidgwick’s split between egoism and universal benevolence forms the historical backbone of contemporary value theory.',
    keyContrast:
      'Ancient Western traditions unified personal flourishing (*eudaimonia*) and moral nobility (*kalon*) inside one harmonious cosmos; Sidgwick’s modern Dualism exposes their fracture once impartial utility breaks free of personal flourishing.',
    teachingBridge:
      'Trace *Philebus* -> *EN I* -> *Methods of Ethics* to show how separating prudential welfare from impartial cosmic value created modern axiology’s central crisis.',
  },
  {
    targetSuiteId: 'philosophical-schools',
    targetSuiteTitle: 'Philosophical Schools',
    bridgeConcept: 'Stoic Adiaphora, Epicurean Ataraxia & Pragmatist Valuation',
    structuralParallel:
      'Competing schools operationalize distinct axiologies as ways of life: Stoic lexicality (*kalon* over *proēgmena*), Epicurean static ceiling (*aponia + ataraxia*), and C. I. Lewis’s pragmatic experiential valuation.',
    keyContrast:
      'Schools embed value theory into therapeutic mental exercises (*askēsis*), whereas analytic axiology abstracts formal relations like supervenience, parity, and recursive virtue.',
    teachingBridge:
      'Use Cicero’s *De Finibus III* to show Stoic *axia* (selective value of health) wasn’t dry linguistics—it explained how a sage walks into a clinic without weeping over mortality.',
  },
  {
    targetSuiteId: 'phenomenology',
    targetSuiteTitle: 'Phenomenology',
    bridgeConcept: 'Intentional Wertfühlen, Scheler’s Strata & Hartmann’s Polarity',
    structuralParallel:
      'Brentano’s intentional love/hate (*richtige Liebe*), Scheler’s *Wertfühlen* and *Ordo Amoris*, and Hartmann’s height-vs.-strength laws ground objective values directly in intentional affective phenomenology.',
    keyContrast:
      'Analytic Mooreans posit abstract non-natural properties grasped by cool rational intuition, whereas Continental phenomenologists emphasize embodied intentional feeling (*Fühlen*) and distortive *ressentiment*.',
    teachingBridge:
      'Connect Brentano (who mentored both Husserl and Moore’s contemporary Chisholm!) as the shared trunk uniting Continental phenomenology and analytic value logic.',
  },
  {
    targetSuiteId: 'applied-philosophy',
    targetSuiteTitle: 'Applied Philosophy',
    bridgeConcept: 'Cost-Benefit Pricing, Bioethics & Non-Identity Environmental Policy',
    structuralParallel:
      'Anderson’s anti-commodification critique, Kamm’s irrelevant-utilities triage, and Parfit’s Non-Identity Problem directly govern healthcare allocation, organ markets, and intergenerational climate liability.',
    keyContrast:
      'Applied ethics confronts concrete institutional rules (triage lotteries, carbon discount rates), while axiology isolates the underlying formal structures (parity, non-additivity, critical levels) generating those dilemmas.',
    teachingBridge:
      'Show how Frances Kamm’s sore-throat rescue case resolves real hospital ICU triage disputes between pure QALY maximization and fair equal-chance lotteries.',
  },
  {
    targetSuiteId: 'ai-ethics',
    targetSuiteTitle: 'AI Ethics & Alignment',
    bridgeConcept: 'Value Alignment, Preference Aggregation & Wireheading Machines',
    structuralParallel:
      'Nozick’s Experience Machine anticipates AI reward-hacking/wireheading, Sumner’s adaptive preferences warn against RLHF sycophancy shaping user desires, and Arrhenius/Broome govern multi-agent welfare alignment.',
    keyContrast:
      'AI alignment focuses on engineering computable reward/preference models under misspecification, whereas axiology asks whether human values even admit complete, cardinal, transitive formalization to begin with!',
    teachingBridge:
      'Ask AI-ethics students: "If Ruth Chang proves rational human choices exhibit non-scalar *parity* and Elizabeth Anderson proves expressive norms reject dollar prices, what breaks in single-scalar reward functions?"',
  },
  {
    targetSuiteId: 'emerging-philosophy',
    targetSuiteTitle: 'Emerging Fields',
    bridgeConcept: 'Longtermism, Existential Risk & Virtual-Reality Simulation Value',
    structuralParallel:
      'Longtermist astronomical value calculations depend squarely on resolving Total vs. Critical-Level population axiology (Parfit, Arrhenius, Broome), while Chalmers’s Reality+ debates revisit Nozick’s Experience Machine.',
    keyContrast:
      'Emerging philosophy amplifies stakes to digital minds and trillions of future beings (multiplying small axiological axioms into cosmic imperatives), whereas foundational axiology interrogates the axioms themselves.',
    teachingBridge:
      'Highlight how changing just *one* axiological premise (Total Utilitarianism vs. Person-Affecting Asymmetry) flips trillion-dollar existential-risk priorities overnight.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-korsgaard-unconditional-conflation',
    trapName: 'Conditional Final = Instrumental Collapse',
    subfield: SF.TAXONOMY,
    severity: 'Lethal',
    confusedPair: 'Conditional final value (Kagan) vs. purely instrumental value',
    whySmartLearnersFallForIt:
      'Because conditional final goods lose their value when stripped of external context (like culinary skill in a foodless void), students infer they must be mere instruments.',
    exactDistinction:
      'Instrumental goods are valued solely as causal levers producing something separate; conditional final goods are valued for their own sake *conditioned upon* enabling surroundings.',
    primarySourceDisproof:
      'Shelly Kagan, "Rethinking Intrinsic Value" (1998): culinary craft or a racing car is valued as an end within its proper practice, not merely like a disposable paper fork.',
    quickDiagnosticTest:
      'Ask: "If we kept all outcomes identical while automating the skill effortlessly, would we miss exercising the skill itself?" If yes, its value isn’t purely instrumental.',
    argueToExposeIt:
      'Separate *contextual dependence* ("needs food around to matter") from *means-only role* ("valued solely as a causal spoon").',
  },
  {
    id: 'dist-lewis-intrinsic-inherent-blur',
    trapName: 'Lewis Intrinsic vs. Inherent Swap',
    subfield: SF.TAXONOMY,
    severity: 'Subtle',
    confusedPair: 'C. I. Lewis’s "intrinsic value" vs. "inherent value"',
    whySmartLearnersFallForIt:
      'In ordinary English and Moorean writing, calling a Rembrandt "intrinsically valuable" sounds identical to Lewis’s "inherently valuable."',
    exactDistinction:
      'In Lewis’s strict 1946 taxonomy, *only direct conscious experiences* have intrinsic value; physical objects (paintings, sunsets) possess *inherent* value (objective power to induce good experience upon presentation).',
    primarySourceDisproof:
      'C. I. Lewis, An Analysis of Knowledge and Valuation (1946), Ch. XIII: restricts intrinsic value to experiential realizations while locating inherent value in presented objects.',
    quickDiagnosticTest:
      'Check the bearer: is the item a conscious living experience (intrinsic for Lewis) or a physical object capable of producing one (inherent)?',
    argueToExposeIt:
      'Clarify terminology upfront: "Are we using \'intrinsic\' in Moore’s empty-world sense (can hold of beauty) or Lewis’s strict experiential sense?"',
  },
  {
    id: 'dist-attributive-subjectivist-error',
    trapName: 'Geachian Attributivism as Subjectivism',
    subfield: SF.TAXONOMY,
    severity: 'Classic',
    confusedPair: 'Attributive goodness ("good F") vs. subjective/relativist preference',
    whySmartLearnersFallForIt:
      'Hearing "there is no absolute good simpliciter; goodness depends on the noun F" sounds like cultural relativism ("good just depends on opinion").',
    exactDistinction:
      'Geach and Thomson insist that once the functional kind F is fixed ("good steak knife," "good heart valve"), whether X satisfies F’s excellence standards is completely objective.',
    primarySourceDisproof:
      'Peter Geach, "Good and Evil" (1956) & Philippa Foot, Natural Goodness (2001): functional excellence is mind-independently true or false relative to species/kind.',
    quickDiagnosticTest:
      'Ask: "Can a speaker sincerely think a dull plastic blade is a good surgical scalpel and simply be *objectively wrong*?" Under Geach, unequivocally yes.',
    argueToExposeIt:
      'Distinguish *kind-relativity* (fixed objectively by kind standards) from *attitude-relativity* (fixed by personal taste).',
  },
  {
    id: 'dist-moore-1922-property-trap',
    trapName: 'Moore 1922 "Intrinsic Property" Error',
    subfield: SF.TAXONOMY,
    severity: 'Lethal',
    confusedPair: 'Supervening solely on intrinsic properties vs. *being* an intrinsic descriptive property',
    whySmartLearnersFallForIt:
      'Students remember Moore holds intrinsic value depends strictly on intrinsic nature, so they select "intrinsic value IS an intrinsic property of objects."',
    exactDistinction:
      'In his 1922 essay "The Conception of Intrinsic Value," Moore explicitly denies that intrinsic value is an "intrinsic property" (which describes *what* a thing is made of), holding instead that it supervenes unconditionally on intrinsic nature.',
    primarySourceDisproof:
      'G. E. Moore, "The Conception of Intrinsic Value" (1922): distinguishes intrinsic properties (yellow, circular, pleasant) from evaluative intrinsic value that depends solely on them.',
    quickDiagnosticTest:
      'Ask: "Does listing all descriptive chemical and mental features already mention goodness as an ingredient, or does goodness follow unconditionally from them?"',
    argueToExposeIt:
      'Quote Moore’s 1922 paradox directly: two identical copies cannot differ in value, yet describing an object’s intrinsic nature completely omits mentioning "good."',
  },
  {
    id: 'dist-defeat-vs-balancing',
    trapName: 'Axiological Defeat as Arithmetic Netting',
    subfield: SF.FORMAL,
    severity: 'Lethal',
    confusedPair: 'Chisholmian defeat vs. additive balancing off (or instrumental harm)',
    whySmartLearnersFallForIt:
      'When +2 pleasure occurs alongside −10 suffering, both balancing (−8) and defeat (−15) end up negative overall.',
    exactDistinction:
      'In additive balancing, +2 still *improves* the outcome relative to 0 pleasure (−8 > −10). In genuine *defeat*, adding the +2 pleasure makes the encompassing state *intrinsically worse* than without it (−15 < −10).',
    primarySourceDisproof:
      'Roderick Chisholm, Brentano and Intrinsic Value (1986): defines defeat strictly by comparing W (with good part P) against closely matched W′ (without P), where W < W′.',
    quickDiagnosticTest:
      'Run the deletion test: "If we delete the sadist’s smile while keeping the victim’s identical pain, does the world get slightly *worse* (balancing) or slightly *better* (defeat)?"',
    argueToExposeIt:
      'Never stop at checking whether the final total is negative—compare the total *with* vs. *without* the isolated good part.',
  },
  {
    id: 'dist-hurka-vs-chisholm-signs',
    trapName: 'Hurka Recursion vs. Chisholm Sign-Flipping',
    subfield: SF.FORMAL,
    severity: 'Lethal',
    confusedPair: 'Hurka’s recursive moral vice alongside positive base vs. Moore/Chisholm holistic defeat',
    whySmartLearnersFallForIt:
      'Both Hurka and Chisholm yield a sharp overall drop in world value when someone enjoys innocent suffering.',
    exactDistinction:
      'Chisholm treats it as an organic unity defeating the pleasure’s value; Hurka keeps the base hedonic sensation faintly positive (+2) while assigning a large separate negative intrinsic value (−10) to the recursive vice-attitude of *loving evil*.',
    primarySourceDisproof:
      'Thomas Hurka, Virtue, Vice, and Value (2001), Ch. 1: distinguishes recursive additive bearers of attitude-value from Moorean organic unity sign-inversions.',
    quickDiagnosticTest:
      'Ask whether the theorist posits a *new higher-order attitude bearer* (Hurka) or modifies the value of the *existing part inside the whole* (Chisholm).',
    argueToExposeIt:
      'Draw Hurka’s two-column ledger (Base Goods vs. Attitude Virtues/Vices) beside Chisholm’s single organic whole.',
  },
  {
    id: 'dist-double-counting-basic-states',
    trapName: 'Redundant Conjunction Inflation',
    subfield: SF.FORMAL,
    severity: 'Subtle',
    confusedPair: 'Total world value vs. sum over all true good states of affairs',
    whySmartLearnersFallForIt:
      'If "Bob feels joy" is good, then "Bob feels joy and Mars exists" is also a state of affairs containing Bob’s joy—tempting naive world-summers to count both.',
    exactDistinction:
      'Zimmerman restricts summation strictly to non-overlapping *basic* intrinsic value states containing zero irrelevant conjuncts, preventing infinite logical multiplication.',
    primarySourceDisproof:
      'Michael J. Zimmerman, The Nature of Intrinsic Value (2001), Ch. 3: formulates Basic Intrinsic Value (BIV) precisely to halt redundant-conjunct double counting.',
    quickDiagnosticTest:
      'Conjoin an arbitrary tautology ("2+2=4") to a good fact: does adding true arithmetic change world value?',
    argueToExposeIt:
      'Demand explicit individuation criteria before allowing any state-summation argument to tally truth-bearers.',
  },
  {
    id: 'dist-wkr-circular-patch',
    trapName: 'Circular "Value-Tracking" WKR Fix',
    subfield: SF.FA,
    severity: 'Lethal',
    confusedPair: 'Non-circular object-given reasons (Hieronymi) vs. circularly citing "value-making features"',
    whySmartLearnersFallForIt:
      'Saying "the right kind of reason to admire X tracks X’s admirable/valuable features" sounds completely natural and defeats the Evil Demon superficially.',
    exactDistinction:
      'If FA defines "valuable/admirable" *in terms of* reasons to admire, defining the right reasons via "valuable features" makes the analysis viciously circular! Hieronymi uses constitutive settling-conditions instead.',
    primarySourceDisproof:
      'Pamela Hieronymi, "The Wrong Kind of Reason" (2005); W. Rabinowicz & T. Rønnow-Rasmussen (2004): warn explicitly against circular value-appeals inside FA.',
    quickDiagnosticTest:
      'Check if the proposed distinction between right/wrong reasons uses words like "meritorious," "worthy," or "valuable" to solve the demon.',
    argueToExposeIt:
      'Substitute FA’s own definiens into the circular fix: "admirable = having reasons grounded in what makes it admirable"—instant infinite regress.',
  },
  {
    id: 'dist-moralistic-vs-wkr-polarity',
    trapName: 'Moralistic Fallacy vs. Demon Bribe Swap',
    subfield: SF.FA,
    severity: 'Subtle',
    confusedPair: 'Wrong kind of reason *for* an attitude (Evil Demon) vs. wrong kind of reason *against* fittingness (Moralistic Fallacy)',
    whySmartLearnersFallForIt:
      'Both involve separating object-merit from practical consequences of feeling an emotion, leading students to blur which is which.',
    exactDistinction:
      'The Evil Demon generates a state-given reason *to adopt* an unfitting attitude (admiring mud); the Moralistic Fallacy uses state-given moral impropriety *to deny* that an emotion fits its object (denying an offensive joke is funny).',
    primarySourceDisproof:
      'D’Arms & Jacobson (2000) vs. Rabinowicz & Rønnow-Rasmussen (2004): both target state-given/object-given confusion from opposite directions.',
    quickDiagnosticTest:
      'Check direction: is an outside penalty pushing you *into* admiring worthless mud (Demon WKR), or pushing you *out of* acknowledging real humor/envy (Moralistic Fallacy)?',
    argueToExposeIt:
      'Map both onto the same 2×2 chart: Demon = False Positive WKR; Moralistic Fallacy = False Negative WKR.',
  },
  {
    id: 'dist-bykvist-vs-demon',
    trapName: 'No Good Fit vs. Evil Demon Confusion',
    subfield: SF.FA,
    severity: 'Subtle',
    confusedPair: 'Krister Bykvist’s "No Good Fit" puzzle vs. Rabinowicz’s Evil Demon WKR',
    whySmartLearnersFallForIt:
      'Both are leading 21st-century technical counterexamples against Fitting-Attitude analyses of value.',
    exactDistinction:
      'The Evil Demon supplies an *excess* pragmatic reason to favor something worthless; Bykvist’s "No Good Fit" involves *self-defeating states* (like "no conscious valuers exist") where no attitude can coherently exist *inside* the state at all.',
    primarySourceDisproof:
      'Krister Bykvist, "No Good Fit: On the Fitting-Attitude Analysis of Value" (2009): isolates modal collisions between a state S obtaining and favoring S within S.',
    quickDiagnosticTest:
      'Ask: "Is the puzzle a bribe to love worthless mud (Demon), or a valuer-free world where no admirer can exist inside S (No Good Fit)?"',
    argueToExposeIt:
      'Notice that solving WKR via Hieronymi leaves Bykvist’s standpoint problem wholly untouched—forcing FA to externalize the deliberative judge.',
  },
  {
    id: 'dist-epicurus-cyrenaic-flip',
    trapName: 'Epicureanism as Gourmet Decadence',
    subfield: SF.WELLBEING,
    severity: 'Classic',
    confusedPair: 'Epicurus’s katastematic hedonism vs. Cyrenaic kinetic luxury',
    whySmartLearnersFallForIt:
      'Modern English uses "epicure" for gourmet food lovers, and Epicurus is famously labeled a "hedonist."',
    exactDistinction:
      'Aristippus and the Cyrenaics prized intense active bodily thrills (*kinetic* pleasure), whereas Epicurus capped the highest good at painlessness (*aponia*) and peace of mind (*ataraxia*), advocating bread, water, and pruning empty desires.',
    primarySourceDisproof:
      'Epicurus, Letter to Menoeceus 131–132: explicitly repudiates drinking bouts and lavish banquets in favor of sober reasoning and simple needs.',
    quickDiagnosticTest:
      'Ask: "Does the view believe fine wine raises the upper limit of pleasure beyond slaking natural thirst with plain water?" Cyrenaics say yes; Epicurus says no.',
    argueToExposeIt:
      'Cite Principal Doctrine 18: once pain from lack is gone, pleasure cannot be increased in magnitude, only varied.',
  },
  {
    id: 'dist-velleman-kahneman-peakend',
    trapName: 'Velleman Narrative Shape as Peak-End Bias',
    subfield: SF.WELLBEING,
    severity: 'Lethal',
    confusedPair: 'Velleman’s objective narrative trajectory vs. Kahneman’s psychological peak-end memory illusion',
    whySmartLearnersFallForIt:
      'Both show that an ascending story ending well gets preferred over a declining story with equal summed pain/pleasure.',
    exactDistinction:
      'Kahneman’s peak-end rule is a *descriptive empirical bias* of retrospective memory; Velleman proposes an *objective normative structure* of life meaning where later success genuinely redeems earlier struggle.',
    primarySourceDisproof:
      'J. David Velleman, "Well-Being and Time" (1991): explicitly controls for equal retrospective pleasure totals and full memory accuracy across ascending/descending lives.',
    quickDiagnosticTest:
      'Ask: "Would the asymmetry survive if the agent possessed 100% accurate memory of every early painful hour?" For Kahneman no (bias); for Velleman yes (narrative meaning).',
    argueToExposeIt:
      'Point out Velleman’s explicit contrast with momentary utility—even a short closing redemption transforms the *truth* of what earlier suffering achieved.',
  },
  {
    id: 'dist-feldman-hybrid-mislabel',
    trapName: 'Feldman as Objective-List Pluralist',
    subfield: SF.WELLBEING,
    severity: 'Subtle',
    confusedPair: 'Feldman’s Desert/Truth-Adjusted Hedonism vs. Rossian Objective Pluralism',
    whySmartLearnersFallForIt:
      'Because Feldman lowers sadistic or deluded pleasures and elevates deserved truth-grounded joys, he seems to treat truth and desert as independent intrinsic goods.',
    exactDistinction:
      'Under Objective Pluralism (Ross/Moore), truth or desert has intrinsic value *even when nobody enjoys it*. For Feldman, *only attitudinal pleasure* is a basic intrinsic value bearer; truth and desert act strictly as *modifiers*.',
    primarySourceDisproof:
      'Fred Feldman, Pleasure and the Good Life (2004), Ch. 5: denies unenjoyed desert or truth holds intrinsic value for welfare, retaining monism of value-bearer.',
    quickDiagnosticTest:
      'Test a barren cosmos holding truth or justice with zero attitudinal pleasure: Ross scores it positive; Feldman scores it zero.',
    argueToExposeIt:
      'Separate *sole value-bearer* (pleasure) from *axiological modifier* (truth/desert multiplier).',
  },
  {
    id: 'dist-sumner-vs-objective-list',
    trapName: 'Sumner Authenticity as Objective List',
    subfield: SF.WELLBEING,
    severity: 'Subtle',
    confusedPair: 'Sumner’s informed autonomous satisfaction vs. Objective List perfectionism',
    whySmartLearnersFallForIt:
      'Adding knowledge and autonomy filters looks like sneaking objective goods onto a checklist.',
    exactDistinction:
      'Sumner preserves the *resonance constraint*: no external truth or autonomous capacity improves your welfare *unless you yourself feel satisfied with your life*. Information and autonomy serve strictly as validity checks on subjective endorsement.',
    primarySourceDisproof:
      'L. W. Sumner, Welfare, Happiness, and Ethics (1996), Ch. 6: defends subjective authority against alienated perfectionism via the resonance requirement.',
    quickDiagnosticTest:
      'Ask: "If someone is fully informed and autonomous yet deeply miserable, does their life go well?" Objective Lists can say partly yes; Sumner says strictly no.',
    argueToExposeIt:
      'Show that Sumner’s filters *subtract* counterfeit happiness (delusion/coercion) rather than *adding* unendorsed external goods.',
  },
  {
    id: 'dist-incommensurable-vs-incomparable',
    trapName: 'Incommensurability = Incomparability Collapse',
    subfield: SF.PARITY,
    severity: 'Lethal',
    confusedPair: 'Incommensurability (no common cardinal scale) vs. Incomparability (no comparative relation)',
    whySmartLearnersFallForIt:
      'Earlier writers like Joseph Raz (1986) used "incommensurability" synonymously with "incomparability," blurring two distinct failures.',
    exactDistinction:
      'Following Ruth Chang (1997/2002), *incommensurability* means lacking a shared cardinal unit of measurement (dollars, utils); *incomparability* means neither better, worse, equal, nor on a par holds. Two incommensurable items (Mozart vs. terrible garage band) remain fully comparable!',
    primarySourceDisproof:
      'Ruth Chang, "Introduction" to Incommensurability, Incomparability, and Practical Reason (1997) & "The Possibility of Parity" (2002).',
    quickDiagnosticTest:
      'Compare Shakespeare’s Hamlet with a toddler’s finger-paint scribble: there’s no shared cardinal unit (incommensurable), yet Hamlet is decisively *better* (clearly comparable).',
    argueToExposeIt:
      'Ask: "Just because poetry and science lack a common numerical unit, does that make Shakespeare and a random typo incomparable?"',
  },
  {
    id: 'dist-chang-voluntarism-sartre',
    trapName: 'Chang Hybrid Voluntarism as Arbitrariness',
    subfield: SF.PARITY,
    severity: 'Subtle',
    confusedPair: 'Chang’s hybrid will-based reasons vs. unconstrained existentialist voluntarism',
    whySmartLearnersFallForIt:
      'Saying "your commitment creates new normative reasons" sounds like "willing makes torture or laziness good."',
    exactDistinction:
      'Chang calls her view *hybrid* specifically because objective *given reasons* strictly bound the zone of parity—will-based reasons operate *only* inside parity and can never override clear superiority or endorse evil.',
    primarySourceDisproof:
      'Ruth Chang, "Grounding Practical Normativity: Going Hybrid" (2013): explicitly restricts will-based normativity to gaps left open by given reasons.',
    quickDiagnosticTest:
      'Test whether commitment can justify choosing an objectively *inferior* cruelty option over flourishing: under Chang’s hybrid model, strictly impossible.',
    argueToExposeIt:
      'Picture *given reasons* as the wide valley walls and *will-based commitment* as steering across the flat floor inside the valley.',
  },
  {
    id: 'dist-kamm-vs-taurek',
    trapName: 'Kamm Thresholds as Taurek Number-Skepticism',
    subfield: SF.PARITY,
    severity: 'Lethal',
    confusedPair: 'Frances Kamm’s Principle of Irrelevant Utilities vs. John Taurek’s anti-aggregation',
    whySmartLearnersFallForIt:
      'Both Kamm and Taurek defend using a fair coin flip instead of straightforward utility maximization in rescue dilemmas.',
    exactDistinction:
      'John Taurek (1977) argued we should flip a coin between saving *five* lives vs. saving *one* life (denying interpersonal number aggregation). Frances Kamm insists five lives decisively beat one life—defending lotteries *only* when stakes are tied (1 life vs. 1 life + trivial sore throat).',
    primarySourceDisproof:
      'F. M. Kamm, Morality, Mortality Vol. I (1993) vs. John Taurek, "Should the Numbers Count?" (1977).',
    quickDiagnosticTest:
      'Change the case from "1 vs. 1 + headache" to "1 vs. 5 lives": Taurek still denies 5 beats 1; Kamm requires saving the 5 immediately.',
    argueToExposeIt:
      'Contrast *irrelevance of trivial utilities across equal stakes* (Kamm) with *rejection of saving the greater number* (Taurek).',
  },
  {
    id: 'dist-nonidentity-vs-repugnant',
    trapName: 'Non-Identity vs. Repugnant Conclusion Blur',
    subfield: SF.POPULATION,
    severity: 'Classic',
    confusedPair: 'Parfit’s Non-Identity Problem (Ch. 16) vs. Repugnant Conclusion (Ch. 17)',
    whySmartLearnersFallForIt:
      'Both are signature population paradoxes from Part IV of Derek Parfit’s Reasons and Persons.',
    exactDistinction:
      'Non-Identity fixes population *size* while changing *which* individuals are born (showing risky depletion harms no specific person); the Repugnant Conclusion varies *size* massively to pit quality against vast barely-worth-living numbers.',
    primarySourceDisproof:
      'Derek Parfit, Reasons and Persons (1984): Ch. 16 addresses *same-number* identity-affecting choices; Chs. 17–19 address *different-number* aggregation.',
    quickDiagnosticTest:
      'Check headcount: are the two compared future worlds the *same population size* with different DNA identities (Non-Identity), or 10 billion vs. 10^20 people (Repugnant)?',
    argueToExposeIt:
      'Even if we solved the Repugnant Conclusion cleanly, the Non-Identity Problem still forces revising narrow person-affecting ethics.',
  },
  {
    id: 'dist-averagism-happy-hermit',
    trapName: 'Average Utilitarianism Escape Mirage',
    subfield: SF.POPULATION,
    severity: 'Classic',
    confusedPair: 'Average Utilitarianism as a paradox-free alternative to Total Utilitarianism',
    whySmartLearnersFallForIt:
      'Averagism blocks Parfit’s Repugnant Conclusion immediately, tempting students to treat it as the clean solution.',
    exactDistinction:
      'Maximizing mean utility condemns adding ecstatic +90 lives to an elite +95 cosmos (Hermit Paradox) and celebrates adding miserable −10 lives to a hellish −50 world because −10 raises the mean!',
    primarySourceDisproof:
      'Derek Parfit, Reasons and Persons (1984), Ch. 17 & Gustaf Arrhenius (2000): prove Averagism violates Non-Sadism and Dominance-related quality intuitions.',
    quickDiagnosticTest:
      'Run the hell-world test: if everyone currently suffers at −50, does Average Utilitarianism say creating a tortured person at −10 makes the world *better*?',
    argueToExposeIt:
      'Average utilitarianism isn’t just cautious about low lives—it makes the worth of creating a happy life hostages to remote ancestors’ or aliens’ average score.',
  },
  {
    id: 'dist-critical-level-vs-zero',
    trapName: 'Critical Level (c) vs. Zero Worthwhile Line',
    subfield: SF.POPULATION,
    severity: 'Lethal',
    confusedPair: 'Positive critical level c > 0 (social addition threshold) vs. personal zero-level (life worth living)',
    whySmartLearnersFallForIt:
      'Students assume setting threshold c means lives below c are miserable/not worth living.',
    exactDistinction:
      'In Blackorby, Bossert, and Donaldson’s model, c > 0 sits strictly *above* the personal zero line: lives between 0 and c are genuinely happy for the person living them—which is precisely why penalizing them via (u_i − c < 0) produces the Sadistic Conclusion.',
    primarySourceDisproof:
      'Blackorby, Bossert, & Donaldson (2005) & Arrhenius (2000): explicitly distinguish neutral *existence level* (0) from *critical social level* (c > 0).',
    quickDiagnosticTest:
      'Check if a person living at u = c/2 would be glad to live: yes! Yet CLGU scores their addition negatively.',
    argueToExposeIt:
      'Show that setting c = 0 avoids Sadism—but immediately collapses CLGU right back into Total Utilitarianism and the Repugnant Conclusion!',
  },
  {
    id: 'dist-benatar-vs-narveson',
    trapName: 'Moderate Asymmetry as Benatar Anti-Natalism',
    subfield: SF.POPULATION,
    severity: 'Subtle',
    confusedPair: 'Narveson’s moderate procreative asymmetry vs. Benatar’s anti-natalist asymmetry',
    whySmartLearnersFallForIt:
      'Both affirm an asymmetry between creating suffering and creating happiness.',
    exactDistinction:
      'Narveson (1973) and McMahan hold we lack an *obligation* to create happy people (though happy existence is good/permissible); Benatar (2006) assigns *strict positive value* to the absence of pain even for non-existent persons while denying absent pleasure is bad—concluding coming into existence is always net harm.',
    primarySourceDisproof:
      'Jan Narveson (1973) vs. David Benatar, Better Never to Have Been (2006), Ch. 2.',
    quickDiagnosticTest:
      'Ask: "Does the principle merely say having a happy child is *morally optional*, or that it *always seriously harms* the child?"',
    argueToExposeIt:
      'Pinpoint the exact premise jump: treating *unfelt non-existent absent pain* as "good" while denying *absent pleasure* is "bad."',
  },
  {
    id: 'dist-scheler-height-only-fanaticism',
    trapName: 'Schelerian Height Without Strength Guard',
    subfield: SF.THICK,
    severity: 'Subtle',
    confusedPair: 'Scheler’s ascending height hierarchy vs. Hartmann’s inverse strength law',
    whySmartLearnersFallForIt:
      'Seeing "Spiritual > Vital > Sensible" on a pyramid leads readers to conclude higher values should always crush lower vital survival needs.',
    exactDistinction:
      'Nicolai Hartmann corrects pure vertical elevation with *Stärke* (Strength): higher values confer greater nobility/merit when achieved, while lower elemental values (life, non-harm, reliability) bear greater foundational moral urgency when threatened.',
    primarySourceDisproof:
      'Nicolai Hartmann, Ethics Vol. II (1926): formulates the twin laws of *Höhe* and *Stärke* explicitly to prevent moral fanaticism.',
    quickDiagnosticTest:
      'Ask: "Is failing to write great poetry (missing a high spiritual value) worse than murdering a neighbor (violating a lower vital/juridical floor)?"',
    argueToExposeIt:
      'Remind students of Hartmann’s architectural rule: you build nobility *upward*, yet foundations carry the *heaviest* load.',
  },
  {
    id: 'dist-thick-pragmatic-vs-non-disentangle',
    trapName: 'Thick Concepts as Mere Slurs or Emotive Tags',
    subfield: SF.THICK,
    severity: 'Classic',
    confusedPair: 'Williams/McDowell non-disentanglability vs. Harean descriptive core + thin exclamation',
    whySmartLearnersFallForIt:
      'Looking up "courageous" in a dictionary seems to offer a clean factual definition ("facing danger without fleeing") plus praise.',
    exactDistinction:
      'Facing extreme danger foolishly for a stupid dare counts as *reckless*, not courageous—meaning you cannot group the exact right factual cases using value-free empirical criteria without sharing the evaluative sensibility ("shapelessness thesis").',
    primarySourceDisproof:
      'Bernard Williams, Ethics and the Limits of Philosophy (1985), Ch. 8; John McDowell (1981).',
    quickDiagnosticTest:
      'Try separating *boldness*, *courage*, and *recklessness* purely by heart-rate and physical risk level without judging whether the goal was worth the risk.',
    argueToExposeIt:
      'Show that even distinguishing *courageous* from *rash* already imports evaluative judgment inside the supposed "neutral factual core."',
  },
];
