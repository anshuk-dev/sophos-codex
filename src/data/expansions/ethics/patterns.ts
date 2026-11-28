import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Semantic Openness vs. Synthetic Identity Pivot',
    subfield: SF.metaethics,
    mechanics:
      'Whenever an anti-naturalist uses conceptual open-question tests ("Is X really good?") to prove property non-identity, naturalists reply with Kripke/Putnam synthetic a posteriori identity ("water = H2O")—which anti-naturalists then counter via Moral Twin Earth to show reference isn’t merely causal.',
    canonicalExamples: [
      'G. E. Moore’s Open Question Argument (1903)',
      'Richard Boyd’s Cornell Homeostatic Cluster Naturalism (1988)',
      'Horgan & Timmons’s Moral Twin Earth (1992)',
    ],
    recognitionCue:
      'Watch for "water = H2O" or "heat = mean molecular kinetic energy" appearing inside a metaethical argument.',
    teachingHook:
      'Ask: "Can two planets share all practical deliberation rules, differ on H2O vs. XYZ, yet disagree—or only talk past each other?"',
    linkedConceptIds: ['moore-open-question', 'eth-cornell-naturalism', 'eth-moral-twin-earth'],
  },
  {
    name: 'Unasserted Embedding Trap (Frege-Geach Pattern)',
    subfield: SF.metaethics,
    mechanics:
      'Any theory translating declarative normative sentences into non-truth-apt speech acts (cheers, commands, promises, fictional make-believe) struggles to preserve uniform logical contribution inside conditionals, negations, and disjunctions.',
    canonicalExamples: [
      'Peter Geach’s "Assertion" modus ponens (1965)',
      'Mark Schroeder’s Negation Problem ("not thinking X is wrong" vs. "thinking X is not wrong")',
      'Allan Gibbard’s hyperstate consistency response (2003)',
    ],
    recognitionCue:
      'Look for moral claims appearing inside "If... then...", "Not...", "Or...", or epistemic uncertainty ("I wonder whether...").',
    teachingHook:
      'Write a simple modus ponens using "Boo!" and let students discover why "If Boo lying, then..." collapses without semantic uniformity.',
    linkedConceptIds: ['frege-geach-problem', 'eth-cognitivism-expressivism', 'eth-moral-fictionalism'],
  },
  {
    name: 'Normative Self-Defeat (Companions in Guilt)',
    subfield: SF.metaethics,
    mechanics:
      'Skeptical arguments attacking categorical moral reasons (queerness, Darwinian debunking, schmagency) frequently generalize to categorical epistemic or prudential reasons—undercutting the skeptic’s own claim that we *ought* to accept their argument.',
    canonicalExamples: [
      'Terence Cuneo’s Normative Web (2007) against Mackie’s Queerness',
      'Responses to Sharon Street’s Darwinian Dilemma pointing to evolved mathematical/epistemic faculties',
      'Jonas Olson & Christopher Cowie’s instrumentalist replies for epistemic reasons',
    ],
    recognitionCue:
      'Whenever an argument attacks "irreducible normative oughts" broadly, immediately ask whether "evidence ought to guide belief" survives.',
    teachingHook:
      'Hand the skeptic a mirror: "What epistemic reason gives me an *ought* to trust your debunking argument?"',
    linkedConceptIds: ['mackie-queerness', 'eth-darwinian-debunking', 'eth-companions-in-guilt'],
  },
  {
    name: 'Instability / Collapse Dilemma on Indirect Rules',
    subfield: SF.consequentialism,
    mechanics:
      'Two-level or rule-mediated teleological theories (Rule Utilitarianism, Indirect Consequentialism) face Smart’s dilemma: either allow exceptions whenever breaking the rule improves outcomes (collapsing to Act Consequentialism) or refuse exceptions (irrational rule-worship).',
    canonicalExamples: [
      'J. J. C. Smart’s "Extreme and Restricted Utilitarianism" (1956)',
      'Brad Hooker’s Ideal-Code internalization-cost reply (2000)',
      'R. M. Hare’s intuitive vs. critical moral thinking split (1981)',
    ],
    recognitionCue:
      'Notice scenarios featuring a secret rule-violation where nobody finds out and trust isn’t damaged.',
    teachingHook:
      'Ask: "If the rule exists solely to maximize welfare, why keep obeying it when breaking it secretly creates strictly more welfare?"',
    linkedConceptIds: ['eth-act-rule-collapse', 'eth-satisficing-scalar', 'eth-consequentializing'],
  },
  {
    name: 'Extensional Equivalence vs. Explanatory Priority',
    subfield: SF.consequentialism,
    mechanics:
      'Consequentializers and ideal-code theorists often match deontology’s exact action verdicts ("don’t harvest organs") by packing act-properties into outcome rankings—forcing critics to pivot from verdict disagreement to *what explains what*.',
    canonicalExamples: [
      'Jamie Dreier & Douglas Portmore on Consequentializing (1993, 2011)',
      'Mark Schroeder & Paul Hurley on direction of explanation ("wrong because bad" vs. "bad because wrongs victim")',
      'Euthyphro priority reversals in virtue and divine command ethics',
    ],
    recognitionCue:
      'Any claim that "Theory A and Theory B prescribe the exact same actions, so they are identical theories."',
    teachingHook:
      'Remind students: two thermometers always reading the exact same temperature doesn’t tell you whether heat causes mercury expansion or mercury expansion causes heat!',
    linkedConceptIds: ['eth-consequentializing', 'eth-double-effect-closeness', 'scanlon-contractualism'],
  },
  {
    name: 'Causal Means vs. Foreseen Side-Effect (Closeness Pressure)',
    subfield: SF.consequentialism,
    mechanics:
      'Action-structure theories insulate harmful side effects from forbidden instrumental harm using intention, yet physically inseparable harms (crushing a skull, obliterating a blocking body) stretch "merely foreseen" to breaking point.',
    canonicalExamples: [
      'Aquinas’s self-defense Double Effect (ST IIa-IIae q. 64 a. 7)',
      'Philippa Foot’s Craniotomy vs. Hysterectomy and Fat Man in Cave (1967)',
      'Warren Quinn’s Direct vs. Indirect Agency (1989)',
    ],
    recognitionCue:
      'Ask the Counterfactual Elimination Test: if the bad effect miraculously didn’t occur, would the rescue plan still work?',
    teachingHook:
      'In Terror Bomber, civilians surviving ruins coercion; in Strategic Bomber, civilians surviving helps the mission.',
    linkedConceptIds: ['eth-double-effect-closeness', 'eth-doing-vs-allowing', 'kant-categorical-imperative'],
  },
  {
    name: 'Contractual Justification vs. Egoistic Bargaining Split',
    subfield: SF.deontology,
    mechanics:
      'Appealing to a "social contract" masks an enormous divide between prudential bargaining among self-interested powers (excluding the weak) and reciprocal moral justification among recognized equals.',
    canonicalExamples: [
      'Thomas Hobbes (Leviathan) & David Gauthier (Morals by Agreement)',
      'John Rawls (Original Position) & T. M. Scanlon (What We Owe to Each Other)',
      'Eva Feder Kittay’s dependency critique of symmetrical reciprocity (1999)',
    ],
    recognitionCue:
      'Identify whether contractors inside the theory already recognize moral constraints or start purely self-interested.',
    teachingHook:
      'Test any contract theory on infants, severely disabled adults, and future generations: bargainers drop them, contractualists protect them.',
    linkedConceptIds: ['scanlon-contractualism', 'eth-contractarianism-vs-contractualism', 'eth-care-ethics-dependency'],
  },
  {
    name: 'Interpersonal Aggregation vs. Individual Complaint Thresholds',
    subfield: SF.deontology,
    mechanics:
      'Normative ethics repeatedly pits additive balance-sheets (allowing one severe agony to be outweighed by millions of trivial gains) against pairwise complaint comparison, leading to Taurek’s coin-flip puzzle.',
    canonicalExamples: [
      'John Rawls’s "separateness of persons" critique of utilitarianism (1971)',
      'Scanlon’s Transmitter Room case (1998, Ch. 5)',
      'John Taurek’s "Should the Numbers Count?" (1977) vs. Scanlon’s tie-breaker',
    ],
    recognitionCue:
      'Scenarios pitting one catastrophic harm against millions of tiny inconveniences—or 1 life vs. 5 lives.',
    teachingHook:
      'Run Scanlon’s World Cup broadcast booth case: would you electrocute one suffering technician to avoid cutting off a billion viewers for 15 minutes?',
    linkedConceptIds: ['scanlon-contractualism', 'eth-taurek-numbers-aggregation', 'eth-threshold-deontology'],
  },
  {
    name: 'Holistic Valence Shift & Background Enablers',
    subfield: SF.deontology,
    mechanics:
      'Contrary to moral atomism, a consideration that counts heavily for an action in ordinary contexts can become inert or count against it once background enablers/disablers shift.',
    canonicalExamples: [
      'W. D. Ross’s prima facie conflict pluralism (1930)',
      'Jonathan Dancy’s sadistic pleasure / game-lying cases (2004)',
      'Bernard Williams’s thick-concept world-guided shapelessness (1985)',
    ],
    recognitionCue:
      'Cases where "truth-telling," "pleasure," or "keeping a promise" flips polarity because the partner is a murderer, sadist, or coerced agent.',
    teachingHook:
      'Use Dancy’s borrowing-a-book analogy: "I promised to return it" counts for returning it—except if the owner stole it, which *disables* the reason rather than overriding it.',
    linkedConceptIds: ['eth-ross-prima-facie', 'eth-moral-particularism', 'eth-thick-thin-concepts'],
  },
  {
    name: 'Continence vs. Harmony (Internal Friction Diagnostic)',
    subfield: SF.virtue,
    mechanics:
      'Virtue frameworks sharply distinguish doing the right outer act despite inner rebellion (Aristotle’s *enkrateia* / Kant’s bare duty) from genuine character excellence where desire and reflection concur smoothly.',
    canonicalExamples: [
      'Aristotle’s *enkratēs* vs. *sōphrōn* (NE VII.1–9)',
      'Kant’s reluctant philanthropist vs. Schiller’s "Grace and Dignity" critique',
      'Confucian joyful alignment at age seventy (Analects 2.4)',
    ],
    recognitionCue:
      'Watch for someone gritting their teeth to avoid temptation vs. someone effortlessly delighted to act generously.',
    teachingHook:
      'Contrast Kant (struggling against selfish inclination makes duty shine brightest) with Aristotle (struggle shows character training isn’t complete yet!).',
    linkedConceptIds: ['aristotle-ergon-mean', 'eth-confucian-ren-li', 'eth-socratic-akrasia-aristotle'],
  },
  {
    name: 'Expanding Circles vs. Graded Relational Partiality',
    subfield: SF.virtue,
    mechanics:
      'Cosmopolitan traditions seek to erase concentric boundaries around ego and kin, while relational traditions argue intimate partiality is the indispensable foundation and proper structure of human virtue.',
    canonicalExamples: [
      'Hierocles’s concentric Stoic circles (*oikeiōsis*)',
      'Mohist impartial *jian ai* vs. Confucian graded filial love (*Mengzi* 3A5)',
      'Śāntideva’s ownerless compassion (*Bodhicaryāvatāra* 8) vs. Bernard Williams’s "one thought too many"',
    ],
    recognitionCue:
      'Debates asking whether rescuing one’s parent or spouse ahead of a stranger requires impartial utilitarian justification.',
    teachingHook:
      'Place Mengzi and Williams in one corner defending thick personal attachments, and Mozi, Singer, and Śāntideva in the other dissolving arbitrary boundaries.',
    linkedConceptIds: ['eth-stoic-oikeiosis', 'eth-confucian-ren-li', 'eth-shantideva-bodhicitta'],
  },
  {
    name: 'Rare Mastery vs. Statistical Baseline (Anti-Situationism Pattern)',
    subfield: SF.virtue,
    mechanics:
      'Empirical critics refute virtue ethics by testing untrained random cohorts in stressful micro-tricks, while virtue ethicists distinguish rare educated *phronēsis* and situational construal from automatic behavioral reflexes.',
    canonicalExamples: [
      'Darley & Batson’s Good Samaritan rush study (1973)',
      'Isen & Levin’s phone-booth dime experiment (1972)',
      'Rachana Kamtekar (2004) & Christian Miller’s Mixed Traits theory',
    ],
    recognitionCue:
      'Psychological lab results showing tiny contextual nudges dramatically shift helping or obedience rates.',
    teachingHook:
      'Ask: "Does showing 80% of untrained people fail a marathon prove human endurance is impossible—or that training matters?"',
    linkedConceptIds: ['eth-situationism-character', 'eth-exemplarism-hursthouse', 'aristotle-ergon-mean'],
  },
  {
    name: 'Conditioning vs. Unconditional Practical Verdict Split',
    subfield: SF.psychology,
    mechanics:
      'Akrasia analyses resolve the apparent contradiction of acting against better judgment by distinguishing general or evidence-conditioned verdicts from immediate action-guiding verdicts.',
    canonicalExamples: [
      'Aristotle’s universal vs. particular practical syllogism (NE VII.3)',
      'Donald Davidson’s `pf(x > y, r)` vs. `sans phrase` unconditional judgment (1970)',
      'George Ainslie’s hyperbolic temporal discounting',
    ],
    recognitionCue:
      'Any puzzle asking "How can someone sincerely declare A better than B and yet intentionally choose B?"',
    teachingHook:
      'Show the difference between judging "relative to long-term health" and firing the immediate "do-this-now" motor command.',
    linkedConceptIds: ['eth-socratic-akrasia-aristotle', 'eth-davidson-weakness-will', 'eth-frankfurt-second-order'],
  },
  {
    name: 'Directions-of-Fit & Trilemma Pressure (The Moral Problem)',
    subfield: SF.psychology,
    mechanics:
      'Philosophical psychology separates states with mind-to-world fit (beliefs representing facts) from world-to-mind fit (desires steering action), creating structural tension whenever moral judgment is asked to be *both* objective fact-tracking and inherently motivating.',
    canonicalExamples: [
      'G. E. M. Anscombe’s detective vs. grocery-list analogy (Intention, 1957)',
      'Michael Smith’s Moral Problem Trilemma (1994)',
      'J. E. J. Altham’s "besire" (hybrid belief-desire) proposal',
    ],
    recognitionCue:
      'Look for claims about "direction of fit," "beliefs are inert," or "necessarily motivating moral judgments."',
    teachingHook:
      'Ask if one mental state can play detective (updating to match reality) and shopper (changing reality to match the list) at once.',
    linkedConceptIds: ['eth-is-ought-hume', 'eth-smith-moral-problem', 'eth-williams-internal-reasons'],
  },
  {
    name: 'Inverse Akrasia & Non-Principled Responsiveness',
    subfield: SF.psychology,
    mechanics:
      'Challenging overly intellectualist ethics (which restricts moral worth to acting from conscious duty-maxims), cases like Huckleberry Finn show agents can act morally *against* their corrupt explicit principles through direct emotional attunement to reasons.',
    canonicalExamples: [
      'Mark Twain’s Huckleberry Finn (analyzed by Jonathan Bennett 1974 & Nomy Arpaly 2003)',
      'Kantian vs. Aristotelian debates on sympathetic inclination',
      'Jonathan Haidt’s moral dumbfounding vs. dual-process intuitionism',
    ],
    recognitionCue:
      'Scenarios where someone feels guilty for "failing" a misguided duty while actually acting compassionately.',
    teachingHook:
      'Ask: "Who is more praiseworthy—Huck overriding racist guilt out of sympathy for Jim, or a fanatic dutifully turning Jim in?"',
    linkedConceptIds: ['eth-smith-moral-problem', 'eth-davidson-weakness-will', 'kant-categorical-imperative'],
  },
  {
    name: 'Control Erosion vs. Reactive Engagement (Luck Pattern)',
    subfield: SF.luck,
    mechanics:
      'Rigorous application of "no blame without total control" relentlessly shrinks moral agency down to zero across outcomes, tests, genetics, and causes—provoking naturalist pivots to interpersonal attitudes or compatibilist guidance control.',
    canonicalExamples: [
      'Thomas Nagel’s shrinking agency under 4-fold luck (1979)',
      'P. F. Strawson’s participant vs. objective attitude (1962)',
      'Derk Pereboom’s Four-Case Manipulation downward slope (2001)',
    ],
    recognitionCue:
      'Comparisons between twin agents sharing identical intentions who diverge purely via wind, traffic, upbringing, or neuroscientists.',
    teachingHook:
      'Trace the four shrink-steps: remove outcome luck -> remove test luck -> remove temperament luck -> remove causal antecedents: what’s left?',
    linkedConceptIds: ['eth-moral-luck-fourfold', 'eth-strawson-reactive-attitudes', 'eth-frankfurt-pap-manipulation'],
  },
  {
    name: 'Three-Tier Blame Decoupling (Act, Agent, Speaker)',
    subfield: SF.luck,
    mechanics:
      'Rigorous responsibility analysis cleanly decouples (1) objective wrongness of an act, (2) agential blameworthiness (epistemic + control conditions), and (3) a third party’s conversational standing to rebuke (hypocrisy / meddling).',
    canonicalExamples: [
      'Gideon Rosen’s benighting-act skepticism about culpable ignorance (2004)',
      'G. A. Cohen’s "Casting the First Stone" on tu quoque hypocrisy (2006)',
      'Patrick Todd’s commitment account of standing to blame (2019)',
    ],
    recognitionCue:
      'Arguments saying "He didn’t know it was harmful!" or "Who are *you* to judge when you do worse?"',
    teachingHook:
      'Point out the classic fallacy: proving the *accuser* is a shameless hypocrite destroys their standing to lecture—NOT the truth of the guilt!',
    linkedConceptIds: ['eth-culpable-ignorance-standing', 'eth-strawson-reactive-attitudes', 'eth-moral-luck-fourfold'],
  },
  {
    name: 'Variable-Population Impossibility Triangles',
    subfield: SF.population,
    mechanics:
      'Whenever total population size varies, three or more individually irresistible axioms—Non-Repugnance, Mere Addition/Non-Sadism, Quality, and Transitivity—form a mathematical impossibility triangle.',
    canonicalExamples: [
      'Derek Parfit’s Mere Addition Paradox (1984, Ch. 19)',
      'John Broome’s Neutrality vs. Asymmetry collapse (2004)',
      'Gustaf Arrhenius’s impossibility theorems & Larry Temkin’s Spectrum Arguments',
    ],
    recognitionCue:
      'Look for chains of population steps A -> A+ -> B -> ... -> Z where each single step looks harmless or improving.',
    teachingHook:
      'Compare Total, Average, and Critical-Level on three tests: Repugnant Z, Egyptology Hermit, and Sadistic Torture—every formula fails one!',
    linkedConceptIds: ['parfit-repugnant-nonidentity', 'eth-arrhenius-procreative-asymmetry', 'eth-climate-future-discounting'],
  },
  {
    name: 'Threshold Expected-Impact vs. Perceptible-Difference Fallacy',
    subfield: SF.population,
    mechanics:
      'Individual choices in giant markets or climate emissions appear causally impotent when examined singly, yet expected-value reasoning over discrete supply/political thresholds preserves huge moral stakes.',
    canonicalExamples: [
      'Derek Parfit’s "Harmless Torturers" & "Five Mistakes in Moral Mathematics" (1984, Ch. 3)',
      'Shelly Kagan’s "Do I Make a Difference?" chicken-threshold proof (2011)',
      'Walter Sinnott-Armstrong’s Sunday Joyride vs. John Broome/Avram Hiller climate replies',
    ],
    recognitionCue:
      'Excuses claiming "One vote / one steak / one Sunday drive makes zero perceptible difference to the world."',
    teachingHook:
      'Run Kagan’s math: if buying 1 chicken triggers a new shipment 1-in-10,000 times that spares 10,000 chickens from battery cages, expected impact equals 1 whole chicken!',
    linkedConceptIds: ['eth-moral-patienthood-animals', 'eth-climate-future-discounting', 'parfit-repugnant-nonidentity'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'metaphysics',
    targetSuiteTitle: 'Metaphysics',
    bridgeConcept: 'Grounding, Supervenience & Free Will Metaphysics',
    structuralParallel:
      'Moral supervenience debates mirror metaphysical grounding and Hume’s Dictum against necessary connections between distinct realms, while Frankfurt/Pereboom responsibility disputes hinge directly on determinism and event- vs. agent-causation.',
    keyContrast:
      'Metaphysics asks what *exists* and how modal grounding works generally; ethics asks whether irreducible *normative authority* can survive inside or alongside physical ontology.',
    teachingBridge:
      'Show students how Tristram McPherson’s supervenience argument against moral non-naturalism directly deploys David Lewis’s metaphysical ban on brute modal necessities.',
  },
  {
    targetSuiteId: 'logic',
    targetSuiteTitle: 'Logic & Hetuvidya',
    bridgeConcept: 'Deontic Logic, Frege-Geach Validity & Mīmāṃsā Vidhi',
    structuralParallel:
      'Moral dilemmas test deontic agglomeration (`OA & OB -> O(A & B)` vs. `O(A) & O(~A)`), the Frege-Geach problem tests compositional preservation of validity inside unasserted embeddings, and Mīmāṃsā formalizes scriptural injunctions (*vidhi*).',
    keyContrast:
      'Formal logic studies validity preservation across abstract operators; ethics probes whether real moral conflicts produce tragic "moral residue" even when formal deontic logic rejects contradictions.',
    teachingBridge:
      'Use Ross’s conflicting promises (`OA` and `OB` when both cannot be kept) to explain why deontic logic restricts standard agglomeration (`O(A & B)`).',
  },
  {
    targetSuiteId: 'aesthetics',
    targetSuiteTitle: 'Aesthetics',
    bridgeConcept: 'Thick Evaluative Concepts, Ethicism vs. Autonomism & Kalon',
    structuralParallel:
      'Debates over whether moral defects in an artwork count as aesthetic defects (Berys Gaut’s Ethicism vs. Autonomism) echo ethics’ thick-concept entanglement, while Greek *kalon* unites moral nobility and beauty.',
    keyContrast:
      'Kantian aesthetics isolates *disinterested* purposiveness without practical moral interest, whereas ethics demands categorical action and practical commitment.',
    teachingBridge:
      'Pair Berys Gaut’s argument against moralistic/autonomist extremes with Justin D’Arms & Daniel Jacobson’s warning against the Moralistic Fallacy.',
  },
  {
    targetSuiteId: 'indian-philosophy',
    targetSuiteTitle: 'Indian Philosophy',
    bridgeConcept: 'Niṣkāma Karma, Śāntideva’s Anātman Compassion & Puruṣārthas',
    structuralParallel:
      'Indian darśanas integrate ethics directly with metaphysics of selfhood: Bhagavad Gītā anchors *svadharma* and *lokasaṅgraha* in karmic detachment, while Śāntideva derives radical impartiality directly from Madhyamaka *śūnyatā* and *anātman*.',
    keyContrast:
      'While classical Western normative theory often separates ethics from soteriology, Indian traditions treat moral purification (*yama/niyama*, *śīla*, *dharma*) as foundational to liberating knowledge (*mokṣa/nirvāṇa*).',
    teachingBridge:
      'Juxtapose Śāntideva’s *Bodhicaryāvatāra* Ch. 8 with Derek Parfit’s *Reasons and Persons* Part III on how reductionism about personal identity transforms egoism.',
  },
  {
    targetSuiteId: 'philosophical-schools',
    targetSuiteTitle: 'Philosophical Schools',
    bridgeConcept: 'Stoic Oikeiōsis, Epicurean Ataraxia & Existential Authenticity',
    structuralParallel:
      'Hellenistic and existential schools turn ethics into an art of living (*technē biou*): Stoic *oikeiōsis* widens rational citizenship, Epicureanism bounds desire via *ataraxia*, and Sartre/Beauvoir critique bad faith as fleeing radical freedom.',
    keyContrast:
      'Analytic ethics isolates theoretical right-making properties and trolley rules; Hellenistic and existential schools test theories through therapeutic transformation of fear, grief, and responsibility.',
    teachingBridge:
      'Contrast Stoic *proēgmena* (preferred indifferents under fate) with Sartre’s radical responsibility ("condemned to be free") and Confucian cultivated ritual (*li*).',
  },
  {
    targetSuiteId: 'philosophy-of-mind',
    targetSuiteTitle: 'Philosophy of Mind',
    bridgeConcept: 'Practical Reasoning, Weakness of Will & Hierarchical Volitions',
    structuralParallel:
      'Davidson’s anomalous monism and action theory directly underpin his account of *akrasia*, while Anscombe’s directions-of-fit and Frankfurt’s second-order volitions bridge philosophy of mind with moral psychology.',
    keyContrast:
      'Philosophy of mind analyzes mental causation and intentionality neutrally; moral psychology investigates normative authority, self-governance, and culpable failures of rational agency.',
    teachingBridge:
      'Link Davidson’s belief-desire causalism ("Actions, Reasons, and Causes") straight to "How Is Weakness of the Will Possible?" and Michael Smith’s Moral Problem.',
  },
  {
    targetSuiteId: 'cognitive-science',
    targetSuiteTitle: 'Cognitive Science',
    bridgeConcept: 'Dual-Process Moral Judgment, Moral Dumbfounding & Situationism',
    structuralParallel:
      'Joshua Greene’s fMRI trolley research (System 1 affective Footbridge vs. System 2 utilitarian Switch) and Jonathan Haidt’s social intuitionism feed directly into evolutionary debunking and Doris’s situationist critique.',
    keyContrast:
      'Empirical cognitive science describes *how* humans causally form moral intuitions; normative ethics and metaethics evaluate whether evolutionary/affective origins *debunk* or *vindicate* those norms.',
    teachingBridge:
      'Analyze Greene’s claim that "deontological intuitions come from fast emotional heuristics"—asking whether knowing an intuition’s neural circuit settles its normative truth!',
  },
  {
    targetSuiteId: 'social-philosophy',
    targetSuiteTitle: 'Social Philosophy',
    bridgeConcept: 'Epistemic Injustice, Strawsonian Communities & Recognition',
    structuralParallel:
      'Miranda Fricker’s testimonial and hermeneutical injustice expose distinctly *ethical* harms embedded in credibility and meaning-making, while Strawson’s reactive attitudes anchor responsibility in shared social practices.',
    keyContrast:
      'Ethics often abstracts to idealized individual dyads; social philosophy uncovers how structural power, habits, and institutional norms shape who gets heard, blamed, or cared for.',
    teachingBridge:
      'Connect Fricker’s *Testimonial Injustice* directly to culpable ignorance and standing-to-blame debates: when are social blind spots morally excusable vs. blameworthy?',
  },
  {
    targetSuiteId: 'applied-philosophy',
    targetSuiteTitle: 'Applied Philosophy',
    bridgeConcept: 'Bioethics, Animal Rights, Climate Justice & Just War Constraints',
    structuralParallel:
      'Doctrine of Double Effect governs clinical palliative sedation and collateral war casualties; Non-Identity reshapes genetic screening and climate reparations; Singer/Regan/Korsgaard anchor animal liberation.',
    keyContrast:
      'Normative ethics tests structural principles against stylized trolley or desert-island puzzles; applied philosophy confronts institutional scarcity, legal coercion, and empirical uncertainty.',
    teachingBridge:
      'Show how Foot’s Double Effect and Thomson’s self-defense arguments operate live inside end-of-life medical triage and Walzer’s *Just and Unjust Wars*.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Parfit’s Convergence, Williams’s Anti-Theory & Scanlonian Reasons',
    structuralParallel:
      'Nearly half of modern moral philosophy runs through recent landmark texts: Williams’s thick concepts and integrity critique, Frankfurt’s volitions, Strawson’s resentment, Parfit’s Triple Theory, and Scanlon’s contractualism.',
    keyContrast:
      'Recent philosophy situates ethics amid post-Quinean semantics, Kripkean necessity, and secular reductionism about personal identity.',
    teachingBridge:
      'Use Parfit’s *On What Matters* (Triple Theory uniting Rule Consequentialism, Kantianism, and Contractualism) to map the landscape of 21st-century normative synthesis.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-eth-naturalistic-is-ought',
    trapName: 'Moore = Hume Collapse',
    subfield: SF.metaethics,
    severity: 'Subtle',
    confusedPair: 'Moore’s Naturalistic Fallacy vs. Hume’s Is-Ought Guillotine',
    whySmartLearnersFallForIt:
      'Both are iconic British arguments guarding ethics against crude empirical reduction.',
    exactDistinction:
      'Hume’s Guillotine is *logical/inferential* (no deductive "ought" solely from descriptive "is" premises). Moore’s Naturalistic Fallacy is *definitional/semantic-metaphysical* (identifying simple non-natural "good" with *any* other property—even supernatural properties like "willed by God").',
    primarySourceDisproof:
      'G. E. Moore, Principia Ethica §§10–14 explicitly charges theological and metaphysical ethicists (not just empirical naturalists) with committing the "naturalistic fallacy."',
    quickDiagnosticTest:
      'Ask: Does the error involve invalid *deduction* from bare facts (Hume), or *defining* goodness as identical to pleasure/divine command (Moore)?',
    argueToExposeIt:
      '"Even a supernaturalist who defines good as God’s will commits Moore’s naturalistic fallacy—whereas Hume’s gap permits deducing oughts if you include one normative premise."',
  },
  {
    id: 'dist-eth-open-question-synthetic',
    trapName: 'Semantic Synonymy Trap',
    subfield: SF.metaethics,
    severity: 'Lethal',
    confusedPair: 'Analytic Definition vs. Synthetic Property Identity (Cornell Realism)',
    whySmartLearnersFallForIt:
      'Moore’s Open Question test feels devastating until Kripkean semantics distinguishes meaning from reference.',
    exactDistinction:
      'Asking "Is water H2O?" sounded meaningfully open in 1700 even though water IS H2O; Cornell naturalists argue moral terms similarly refer *a posteriori* to natural homeostatic clusters without being dictionary-synonymous.',
    primarySourceDisproof:
      'Richard Boyd ("How to Be a Moral Realist," 1988) and David Brink (1989) directly rebut Moore’s semantic inference; Horgan & Timmons then answer Boyd using Moral Twin Earth.',
    quickDiagnosticTest:
      'Check whether the debate hinges on dictionary synonymy (Open Question) or causal reference preservation across twin planets (Moral Twin Earth).',
    argueToExposeIt:
      '"Moore only shows \'good\' doesn’t *mean* the same as \'pleasant\'—to refute Cornell naturalists who cite \'water = H2O,\' you need Horgan & Timmons’s Moral Twin Earth!"',
  },
  {
    id: 'dist-eth-supervenience-realism-flip',
    trapName: 'Supervenience-Proves-Realism Inversion',
    subfield: SF.metaethics,
    severity: 'Lethal',
    confusedPair: 'Accepting Moral Supervenience vs. Proving Moral Realism',
    whySmartLearnersFallForIt:
      'Saying "moral properties supervene on natural properties" sounds like asserting moral properties exist robustly.',
    exactDistinction:
      'Both expressivists (Blackburn) and realists accept supervenience ("no moral difference without natural difference"); Blackburn and McPherson actually deploy supervenience as a *weapon against* non-naturalism, asking why distinct non-natural facts must covary necessarily with natural facts.',
    primarySourceDisproof:
      'Simon Blackburn, "Supervenience Revisited" (1985) and Tristram McPherson (2012) turn supervenience into an anti-realist explanatory challenge.',
    quickDiagnosticTest:
      'Check who has the *easier* time explaining why identical worlds must have identical moral verdicts: expressivists (practical consistency rule) or non-naturalists (brute bridge laws?).',
    argueToExposeIt:
      '"Blackburn isn’t conceding realism by endorsing supervenience—he’s daring non-naturalists to explain why wholly non-natural properties cannot vary freely across identical natural worlds!"',
  },
  {
    id: 'dist-eth-darwin-constructivism',
    trapName: 'Debunking Scope Overreach',
    subfield: SF.metaethics,
    severity: 'Subtle',
    confusedPair: 'Debunking Mind-Independent Realism vs. Refuting All Normativity (Constructivism)',
    whySmartLearnersFallForIt:
      'Students hear "evolution shaped morality" and assume *every* moral framework collapses.',
    exactDistinction:
      'Sharon Street’s Darwinian Dilemma targets *mind-independent* realism (truths wholly independent of evaluative attitudes). Street herself endorses Humean Constructivism, where normative truth is constructed *out of* evolved attitudes via reflective coherence.',
    primarySourceDisproof:
      'Sharon Street, "A Darwinian Dilemma for Realist Theories of Value" (2006) explicitly contrasts realist vulnerability with constructivist immunity.',
    quickDiagnosticTest:
      'Ask: Does the theory claim normative truths exist *independently* of our evaluative standpoint, or *constructed within* reflective agency?',
    argueToExposeIt:
      '"Street isn’t an error theorist—she uses evolution specifically to defeat *mind-independent* realism in favor of constructivism!"',
  },
  {
    id: 'dist-eth-quasi-vs-quietist',
    trapName: 'Quasi-Realism vs. Quietist Realism Blur',
    subfield: SF.metaethics,
    severity: 'Lethal',
    confusedPair: 'Blackburn’s Quasi-Realism vs. Parfit/Scanlon’s Quietist Non-Naturalism',
    whySmartLearnersFallForIt:
      'Both speak comfortably of "moral truth," "moral facts," and "moral objectivity" while denying spooky metaphysical realms.',
    exactDistinction:
      'Quasi-realism builds truth-talk *from the bottom up* out of non-cognitive attitudes/endorsements (explanatory anti-realism); quietist/relaxed realism holds irreducibly normative truths exist genuinely in a non-ontological sense, refusing expressivist psychologizing.',
    primarySourceDisproof:
      'Jamie Dreier’s "Metaethics and the Problem of Creeping Minimalism" (2004) frames precisely how to distinguish Blackburn from Parfit/Scanlon.',
    quickDiagnosticTest:
      'Apply Dreier’s "Explanation Test": in the explanation of *why* X is true, do you invoke only psychological attitudes (quasi-realism) or first-order normative reasons directly?',
    argueToExposeIt:
      '"Both reject platonic ghosts, yet Blackburn explains moral judgment via attitudes all the way down, whereas Parfit takes reasons as irreducible bedrock."',
  },
  {
    id: 'dist-eth-fictionalism-types',
    trapName: 'Hermeneutic vs. Revolutionary Fictionalism Swap',
    subfield: SF.metaethics,
    severity: 'Subtle',
    confusedPair: 'Hermeneutic Fictionalism (Kalderon) vs. Revolutionary Fictionalism (Joyce)',
    whySmartLearnersFallForIt:
      'Both pair moral discourse with make-believe or fiction.',
    exactDistinction:
      'Hermeneutic fictionalism is *descriptive* about current speakers (ordinary people already only quasi-assert moral claims without literal belief). Revolutionary fictionalism accepts Mackie’s Error Theory (we currently hold false literal moral beliefs) and *prescribes* replacing belief with deliberate fiction.',
    primarySourceDisproof:
      'Mark Kalderon, Moral Fictionalism (2005) defends hermeneutic; Richard Joyce, The Myth of Morality (2001) defends revolutionary.',
    quickDiagnosticTest:
      'Ask: Are we describing what speakers *already unconsciously do* (hermeneutic) or recommending a *reform* after realizing Error Theory is true (revolutionary)?',
    argueToExposeIt:
      '"Joyce agrees with Mackie that current moral beliefs are literally false; Kalderon denies ordinary moral speakers even hold false beliefs in the first place!"',
  },
  {
    id: 'dist-eth-rule-thumb-ideal-code',
    trapName: 'Heuristic Rule vs. Rule Consequentialism Mix-Up',
    subfield: SF.consequentialism,
    severity: 'Classic',
    confusedPair: 'Act-Utilitarian Rules of Thumb vs. Ideal-Code Rule Consequentialism',
    whySmartLearnersFallForIt:
      'Act utilitarians like Smart and Hare also advocate following simple daily rules when rushed.',
    exactDistinction:
      'For Act Utilitarianism, rules are mere *disposable heuristics* overridden whenever breaking them boosts net utility. For Hooker’s Rule Consequentialism, an act is right *iff permitted by the code whose general internalization yields greatest expected value*, even when breaking it in secret produces higher utility.',
    primarySourceDisproof:
      'Brad Hooker, Ideal Code, Real World (2000, Ch. 1–4) explicitly contrasts "rules of thumb" with rule-consequentialist criteria of rightness.',
    quickDiagnosticTest:
      'Check the verdict in a secret harmless breach where zero calculation mistake occurs: heuristic Act Utilitarianism says breach; Rule Consequentialism sticks to the ideal code.',
    argueToExposeIt:
      '"Even Bentham uses practical rules of thumb! True Rule Consequentialism evaluates the *general acceptance cost* of the code, not the act’s immediate payoff."',
  },
  {
    id: 'dist-eth-satisficing-scalar',
    trapName: 'Satisficing vs. Scalar Consequentialism',
    subfield: SF.consequentialism,
    severity: 'Subtle',
    confusedPair: 'Michael Slote’s Satisficing vs. Alastair Norcross’s Scalar Consequentialism',
    whySmartLearnersFallForIt:
      'Both rescue consequentialists from extreme perfectionist guilt.',
    exactDistinction:
      'Satisficing keeps the binary category of *permissible/right* and lowers the threshold from "best" to "good enough." Scalar consequentialism *eliminates* right/wrong thresholds entirely, ranking acts strictly by comparative degrees of better/worse.',
    primarySourceDisproof:
      'Michael Slote (1985) defends "good enough" permissibility; Alastair Norcross ("Reasons Without Demands," 2006) rejects binary rightness completely.',
    quickDiagnosticTest:
      'Ask: Does the theory say "saving 80 instead of 100 is *permissible*" (Satisficing) or refuse the word "permissible" in favor of "saving 80 is worse than 100, better than 50" (Scalar)?',
    argueToExposeIt:
      '"Satisficing preserves right vs. wrong with a lower bar; Scalar Consequentialism throws out the binary line altogether!"',
  },
  {
    id: 'dist-eth-prerogative-constraint',
    trapName: 'Prerogatives vs. Constraints Confusion',
    subfield: SF.consequentialism,
    severity: 'Lethal',
    confusedPair: 'Agent-Centered Prerogatives (Permissions) vs. Agent-Centered Constraints (Prohibitions)',
    whySmartLearnersFallForIt:
      'Both reject strict impartial maximization in Samuel Scheffler’s work.',
    exactDistinction:
      'An agent-centered *prerogative* permits you to favor your own projects rather than endlessly maximizing impartial utility. An agent-centered *constraint* (side-constraint) forbids you from violating someone’s right even to minimize *more* rights violations overall (killing 1 to stop 5 murders).',
    primarySourceDisproof:
      'Samuel Scheffler, The Rejection of Consequentialism (1982) famously defends prerogatives while arguing constraints look paradoxical ("why forbid minimizing my kind of bad?").',
    quickDiagnosticTest:
      'Ask: Is the agent asking to spare *herself* extreme sacrifice (prerogative), or barred from *harming an innocent* to save more innocents (constraint)?',
    argueToExposeIt:
      '"Scheffler grants you permission to prioritize your family over impartial maximization—yet rejects deontological side-constraints as irrational!"',
  },
  {
    id: 'dist-eth-thomson-1985-2008',
    trapName: 'Thomson Trolley Reversal Blindspot',
    subfield: SF.consequentialism,
    severity: 'Lethal',
    confusedPair: 'Thomson (1985) Bystander Permissibility vs. Thomson (2008) Bystander Impermissibility',
    whySmartLearnersFallForIt:
      'Textbooks routinely teach Thomson’s 1985 defense of pulling the switch as her final word.',
    exactDistinction:
      'In 1985 ("The Trolley Problem"), Thomson argued Bystander at the Switch may permissibly turn the trolley onto 1 because turning merely diverts an existing threat without infringing a non-means-using boundary. In 2008 ("Turning the Trolley"), she reversed herself: a bystander has NO right to kill 1 unconsenting person to save 5—only the 5 themselves or an authorized driver might.',
    primarySourceDisproof:
      'Judith Jarvis Thomson, "Turning the Trolley" (Philosophy & Public Affairs, 2008) explicitly repudiates her 1985 Bystander verdict.',
    quickDiagnosticTest:
      'Check whether the prompt specifies Thomson’s 1985 threat-diversion analysis or her 2008 "Three Options" consent/rescue-authority reversal.',
    argueToExposeIt:
      '"In 2008 Thomson shocked ethicists by concluding even pulling the Bystander switch is wrong unless the 1 person would willingly sacrifice himself for the 5!"',
  },
  {
    id: 'dist-eth-consequentializing-agreement',
    trapName: 'Consequentializing = Conversion Myth',
    subfield: SF.consequentialism,
    severity: 'Subtle',
    confusedPair: 'Extensional Consequentializing vs. Normative Capitulation to Consequentialism',
    whySmartLearnersFallForIt:
      'Saying "every moral theory can be written in consequentialist form" sounds like proving consequentialism wins.',
    exactDistinction:
      'Consequentializing is a formal mathematical representation showing any complete deontic ordering can match an evaluator-relative value function—which leaves *explanatory priority* untouched (whether acts are wrong because outcomes are worse, or vice versa).',
    primarySourceDisproof:
      'Jamie Dreier (1993) and Douglas Portmore (2011) emphasize representational equivalence, while Mark Schroeder (2007) presses the explanatory-direction critique.',
    quickDiagnosticTest:
      'Check if the transformation settles *any* substantive dispute over Footbridge or promising, or simply translates deontic verdicts into indexed world-rankings.',
    argueToExposeIt:
      '"Translating Kant into consequentialist notation doesn’t prove consequentialism any more than writing English in binary makes English a programming language!"',
  },
  {
    id: 'dist-eth-ross-apparent',
    trapName: '"Prima Facie" as "Merely Apparent"',
    subfield: SF.deontology,
    severity: 'Classic',
    confusedPair: 'Rossian Prima Facie Duty (Real Moral Weight) vs. Epistemic "At First Glance" Illusion',
    whySmartLearnersFallForIt:
      'In law and ordinary Latin, *prima facie* literally means "at first appearance, before closer inspection."',
    exactDistinction:
      'Ross expressly apologizes for the Latin term: a *prima facie* duty is NOT an illusion that evaporates under scrutiny; it is a real, objective moral tendency ("pro tanto duty") that continues exerting normative force and leaves obligations of apology or reparation even when overridden.',
    primarySourceDisproof:
      'W. D. Ross, The Right and the Good (1930, p. 20) clarifies prima facie duty is an intrinsic objective feature, not merely subjective appearance.',
    quickDiagnosticTest:
      'Ask: When you break a promise to rush an injured stranger to the ER, does your obligation to the promisee simply disappear, or do you owe reparation/explanation?',
    argueToExposeIt:
      '"Calling Ross’s fidelity duty \'merely apparent\' misses why he requires moral residue and reparation—Shelly Kagan prefers \'pro tanto\' precisely to prevent this error!"',
  },
  {
    id: 'dist-eth-particularism-relativism',
    trapName: 'Particularism = Subjectivism Error',
    subfield: SF.deontology,
    severity: 'Subtle',
    confusedPair: 'Dancy’s Objective Moral Particularism vs. Relativism / "Anything Goes"',
    whySmartLearnersFallForIt:
      'Rejecting universal moral principles sounds superficially like rejecting objective moral facts.',
    exactDistinction:
      'Jonathan Dancy is an *objectivist moral realist*! He holds that in every concrete situation, objective holistic facts fix genuine normative reasons—only denying that those reasons operate via invariant, context-free general rules.',
    primarySourceDisproof:
      'Jonathan Dancy, Ethics Without Principles (2004, Ch. 1 & 7) defends particularism alongside robust realist objectivity of reasons.',
    quickDiagnosticTest:
      'Check whether context-sensitivity is attributed to *speaker preference* (relativism) or to *objective non-moral features interacting holistically* (particularism).',
    argueToExposeIt:
      '"Dancy isn’t saying moral truth depends on personal whim—he says objective reality is too nuanced to fit exceptionless mechanical rules!"',
  },
  {
    id: 'dist-eth-contractarianism-contractualism',
    trapName: 'Contractarian-Contractualist Merger',
    subfield: SF.deontology,
    severity: 'Classic',
    confusedPair: 'Hobbesian-Gauthier Contractarianism vs. Kantian-Scanlonian Contractualism',
    whySmartLearnersFallForIt:
      'Both derive moral rules from an idealized agreement ("contract").',
    exactDistinction:
      'Contractarianism builds morality out of rational *self-interest* and bargaining power (Gauthier); Contractualism builds morality out of *equal moral standing* and mutual justifiability among equals (Scanlon).',
    primarySourceDisproof:
      'T. M. Scanlon, "Contractualism and Utilitarianism" (1982) and What We Owe to Each Other (1998) explicitly contrast his view with mutual-advantage bargaining.',
    quickDiagnosticTest:
      'Test what happens to a totally helpless agent who brings zero bargaining advantage: Hobbesian contractarians lack direct protections, while Scanlonians grant full veto weight.',
    argueToExposeIt:
      '"In Gauthier, you obey morality because mutual restraint pays *you*; in Scanlon, you obey because you couldn’t justify exploiting someone to their face!"',
  },
  {
    id: 'dist-eth-care-sentimentalism',
    trapName: 'Care Ethics = Soft Emotion Reduction',
    subfield: SF.deontology,
    severity: 'Subtle',
    confusedPair: 'Relational Care Ethics (Noddings/Held/Kittay) vs. Uncritical Altruistic Sentiment',
    whySmartLearnersFallForIt:
      'Critics often reduce care ethics to "be nice and warm" rather than a rigorous normative framework.',
    exactDistinction:
      'Care ethics analyzes concrete *practices of attentiveness, competence, responsiveness, and dependency work*—warning expressly against self-erasing burnout and unjust exploitation of caregivers, while critiquing Rawlsian justice for hiding dependency.',
    primarySourceDisproof:
      'Eva Feder Kittay, Love’s Labor (1999) and Virginia Held, The Ethics of Care (2006) develop structural principles of public dependency justice ("doulia").',
    quickDiagnosticTest:
      'Check if care is defined as passive sweet feeling (caricature) or disciplined moral/political labor sustaining vulnerable lives (Care Ethics).',
    argueToExposeIt:
      '"Kittay’s concept of *doulia*—publicly supporting those who care for dependents—is a rigorous theory of political justice, not mere warm sentiment!"',
  },
  {
    id: 'dist-eth-confucian-mohist',
    trapName: 'Confucian Graded Love vs. Mohist Impartial Care',
    subfield: SF.virtue,
    severity: 'Classic',
    confusedPair: 'Confucian Ren/Xiao (Graded Filial Concern) vs. Mohist Jian Ai (Impartial Inclusive Care)',
    whySmartLearnersFallForIt:
      'Both ancient Chinese traditions preach benevolence and peace against Legalist cruelty.',
    exactDistinction:
      'Mohists preach *jian ai* (universal equal care for stranger’s parent and one’s own parent without distinction). Confucians argue love begins deeply inside family roles (*xiao*) and radiates outward in graded degrees, condemning indiscriminate impartiality as unnatural.',
    primarySourceDisproof:
      'Mengzi 3A5 ("Yi Zhi") and 3B9 explicitly attack Mozi’s equal love as "having two roots" and erasing filial duty.',
    quickDiagnosticTest:
      'Ask: Should you treat your starving neighbor’s father identically to your own starving father? Mozi says yes; Mengzi says graded loyalty comes first.',
    argueToExposeIt:
      '"Confucius and Mozi fought China’s earliest great debate precisely over whether benevolence is *graded* by family ties or *impartial*!"',
  },
  {
    id: 'dist-eth-gita-apathy',
    trapName: 'Niṣkāma Karma as Passive Fatalism',
    subfield: SF.virtue,
    severity: 'Classic',
    confusedPair: 'Gītā’s Unattached Action for Lokasaṅgraha vs. Indifferent Fatalistic Inaction',
    whySmartLearnersFallForIt:
      'Translating *niṣkāma* as "desireless" misleads readers into thinking an agent shouldn’t care whether justice succeeds.',
    exactDistinction:
      'Krishna commands Arjuna to renounce *possessive egoistic craving for personal reward* (phalāsaṅga), NOT moral diligence or purpose—directing every skillful act toward *lokasaṅgraha* (maintaining cosmic and social welfare).',
    primarySourceDisproof:
      'Bhagavad Gītā 2.47–50 ("yogaḥ karmasu kauśalam"—yoga is skill in action) and 3.20–25 (acting for *lokasaṅgraha*).',
    quickDiagnosticTest:
      'Test whether the Gītā tells Arjuna to lay down his bow (inaction—explicitly rejected!) or fight skillfully without egoistic reward-anxiety.',
    argueToExposeIt:
      '"The whole Gītā opens because Arjuna tried to *quit* acting out of despair—and Krishna forces him back into dedicated, skillful action for *lokasaṅgraha*!"',
  },
  {
    id: 'dist-eth-akrasia-akolasia',
    trapName: 'Akrasia vs. Akolasia (Self-Indulgence)',
    subfield: SF.psychology,
    severity: 'Subtle',
    confusedPair: 'Aristotelian Akrasia (Conflicted Weakness) vs. Akolasia (Principled Vice)',
    whySmartLearnersFallForIt:
      'Both the akratic and self-indulgent person end up eating the extra cake or chasing illicit pleasure.',
    exactDistinction:
      'The *akratic* acts against his own right rational choice and feels regret afterwards; the *akolastos* (vicious/self-indulgent person) has corrupted his very principle, genuinely *believing* pursuing bodily excess is good—making him harder to cure!',
    primarySourceDisproof:
      'Aristotle, Nicomachean Ethics VII.7–8 (1150b29–1151a28) compares akrasia to episodic epilepsy and akolasia to chronic dropsy.',
    quickDiagnosticTest:
      'Check the agent’s *decision* and *aftermath*: conflicted struggle + regret (akrasia), or wholehearted wicked conviction without regret (akolasia)?',
    argueToExposeIt:
      '"Aristotle calls the akratic half-good because his reason still points north—unlike the vicious *akolastos*, whose compass itself is broken!"',
  },
  {
    id: 'dist-eth-frankfurt-libertarian',
    trapName: 'Frankfurt Cases = Libertarianism Myth',
    subfield: SF.luck,
    severity: 'Lethal',
    confusedPair: 'Frankfurt Counterexamples (Attacking PAP) vs. Libertarian Alternate-Possibility Freedom',
    whySmartLearnersFallForIt:
      'Seeing "free will and moral responsibility" in a famous thought experiment misleads learners into thinking Frankfurt defends free choice of alternate paths.',
    exactDistinction:
      'Frankfurt’s neurosurgeon case *attacks* the Principle of Alternate Possibilities (PAP), proving moral responsibility does NOT require the ability to do otherwise—making Frankfurt’s argument a weapon *for compatibilists/semi-compatibilists* against classic leeway libertarians!',
    primarySourceDisproof:
      'Harry Frankfurt, "Alternate Possibilities and Moral Responsibility" (Journal of Philosophy, 1969) expressly aims to topple PAP.',
    quickDiagnosticTest:
      'Ask: Does Jones have any alternative path in Frankfurt’s scenario? No! Yet he IS blameworthy—refuting PAP.',
    argueToExposeIt:
      '"If you think Frankfurt defends leeway to choose otherwise, look at Black’s chip: Black literally removes Jones’s ability to do otherwise, yet Jones stays guilty!"',
  },
  {
    id: 'dist-eth-strawson-excuse-exemption',
    trapName: 'Excuse vs. Exemption Collapse',
    subfield: SF.luck,
    severity: 'Subtle',
    confusedPair: 'Strawsonian Type-1 Excuses vs. Type-2 Exemptions (Objective Stance)',
    whySmartLearnersFallForIt:
      'Both pleas suspend resentment or blame toward an action.',
    exactDistinction:
      'A Type-1 *excuse* ("I slipped on ice," "I was pushed") keeps the agent inside normal moral partnership, denying only that *this* act showed ill will. A Type-2 *exemption* (infancy, severe psychosis) suspends participant reactive attitudes globally, shifting temporarily into the detached *objective attitude* of management or therapy.',
    primarySourceDisproof:
      'P. F. Strawson, "Freedom and Resentment" (1962, §IV) strictly partitions Type 1 pleas (local lack of ill will) from Type 2 pleas (incapacity for participant interaction).',
    quickDiagnosticTest:
      'Ask: Do we still address the person as an equal moral partner who simply tripped ("excuse"), or step back into clinical/protective management ("exemption")?',
    argueToExposeIt:
      '"Apologizing \'I didn’t see your foot\' invites immediate normal friendship; claiming total incapacity triggers the objective stance!"',
  },
  {
    id: 'dist-eth-discounting-conflation',
    trapName: 'Pure Time Preference vs. Growth Discounting',
    subfield: SF.population,
    severity: 'Subtle',
    confusedPair: 'Ramsey Pure Utility Discount Rate (δ) vs. Economic Consumption Discounting (ηg)',
    whySmartLearnersFallForIt:
      'Climate debates routinely demonize *all* "discounting the future" as hating unborn grandchildren.',
    exactDistinction:
      'In the Ramsey equation `r = δ + ηg`, `ηg` legitimately adjusts marginal dollar utility assuming future people are richer (`g > 0`), whereas `δ > 0` discounts future well-being *itself* purely because it happens later in calendar time—which Ramsey, Parfit, and Broome condemn (except tiny extinction-hazard weights).',
    primarySourceDisproof:
      'Frank Ramsey (1928) called pure time discounting "ethically indefensible," echoed by Parfit (1984, Appendix F) and Stern Review vs. Nordhaus.',
    quickDiagnosticTest:
      'Ask: Would the discount rate vanish if future growth `g = 0`? If yes, it’s growth discounting (`ηg`); if a positive rate remains, that’s pure time preference (`δ`).',
    argueToExposeIt:
      '"You can favor growth-adjusting dollars (`ηg`) while insisting with Ramsey and Parfit that future human agony equals present agony (`δ ≈ 0`)!"',
  },
  {
    id: 'dist-eth-average-fix',
    trapName: 'Average Utilitarianism Cure Illusion',
    subfield: SF.population,
    severity: 'Lethal',
    confusedPair: 'Average Utilitarianism Avoiding Repugnant Z vs. Its Own Fatal Paradoxes',
    whySmartLearnersFallForIt:
      'Moving from Total to Average happiness instantly defeats Parfit’s Repugnant Conclusion.',
    exactDistinction:
      'Average Utilitarianism trades one paradox for worse ones: (1) *Egyptology* (if ancient worlds were miserable or an isolated galaxy holds ecstatic saints, adding a flourishing normal city lowers the universal average and counts as wrong!), and (2) *Sadistic Addition* (if everyone currently suffers at -10, adding new tortured lives at -5 *raises* the average!).',
    primarySourceDisproof:
      'Derek Parfit, Reasons and Persons (1984, Ch. 17, §143) demonstrates the Egyptology and Hell/Tortured-World reversals against Average Utilitarianism.',
    quickDiagnosticTest:
      'Test Average Utilitarianism on a miserable baseline (-10) plus adding a new person at -5: average rises from -10 to -7.5—absurdly endorsing creating misery!',
    argueToExposeIt:
      '"Average Utilitarianism solves the Repugnant Conclusion only by recommending creating miserable lives whenever existing lives are slightly more miserable!"',
  },
];
