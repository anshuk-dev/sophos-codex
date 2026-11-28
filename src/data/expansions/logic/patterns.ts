import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';
import { LOGIC_SUBFIELD_NAMES } from './concepts.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Expressiveness–Completeness–Decidability Conservation Law',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    mechanics:
      'Gaining expressive power to pin down structures categorically (infinity, standard arithmetic, continuum) forces metalogical sacrifice: either completeness, compactness, or decidability must yield.',
    canonicalExamples: [
      'Propositional logic is complete and decidable, but cannot quantify over individuals',
      'First-Order Logic adds relational quantifiers and stays complete/compact, yet loses decidability (Church–Turing) and finiteness-definability',
      'Full Second-Order Logic captures categorical ℕ and ℝ, yet loses completeness, compactness, and Löwenheim–Skolem (Lindström’s Theorem)',
    ],
    recognitionCue:
      'Whenever a logic claims to uniquely isolate an infinite mathematical structure up to isomorphism, check which metalogical property (completeness, compactness, or effective axiomatizability) disappeared.',
    teachingHook:
      'Draw a triangle with corners Expressiveness, Completeness/Compactness, and Decidability—you can pick at most two!',
    linkedConceptIds: ['lindstroms-theorem', 'second-order-logic-categoricity', 'church-turing-halting-rices-theorem'],
  },
  {
    name: 'Syntactic Objectification via Gödel Coding & Fixed Points',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    mechanics:
      'Once a system can represent finite sequences of symbols as numbers (arithmetization), the Diagonal Lemma converts any predicate about provability or truth into an object-level sentence asserting that predicate of its own code.',
    canonicalExamples: [
      'Gödel’s unprovable sentence G ≡ ¬Bew(⌜G⌝)',
      'Rosser’s consistency-only independent sentence R',
      'Tarski’s undefinability sentence λ ≡ ¬Tr(⌜λ⌝) and Löb’s Henkin-style fixed point L ≡ (Bew(⌜L⌝) → φ)',
    ],
    recognitionCue:
      'Watch for quotes/corner-brackets ⌜φ⌝ turning metalanguage properties ("provable," "true") into arithmetic predicates inside the object theory.',
    teachingHook:
      'Explain that Gödel numbering turns grammar into multiplication tables so numbers can talk about sentences without circular magic.',
    linkedConceptIds: ['godel-tarski-limitatives', 'godel-rosser-incompleteness', 'lobs-theorem-provability-gl'],
  },
  {
    name: 'Correspondence Bridge: Axioms as Structural Graph Constraints',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    mechanics:
      'In relational Kripke semantics, syntactic modal/intuitionistic/relevance axioms translate directly into geometric conditions on accessibility edges R (reflexivity, transitivity, symmetry, Euclidean closure, seriality, well-foundedness).',
    canonicalExamples: [
      'T (□p → p) ↔ Reflexivity; D (□p → ◇p) ↔ Seriality; 4 (□p → □□p) ↔ Transitivity',
      'GL (□(□p → p) → □p) ↔ Transitive + Converse Well-Founded finite trees',
      'Intuitionistic frame monotonicity (w ≤ v) enforces persistent knowledge growth',
    ],
    recognitionCue:
      'To test whether a modal schema holds in a system, forget truth tables and sketch a 2- or 3-node directed graph violating the corresponding edge property.',
    teachingHook:
      'Give students a 3-dot graph kit: draw arrows until one world fails to see itself (kills T) or fails to look back (kills B).',
    linkedConceptIds: ['kripke-modal-semantics', 'normal-modal-axioms-k-d-t-b-s4-s5', 'sahlqvist-correspondence-canonicity'],
  },
  {
    name: 'Scope Collapse Fallacies (De Re / De Dicto & Modal Transfer)',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    mechanics:
      'Slipping an operator (□, ¬, ∀, K) across another operator or across a non-rigid definite description flips an innocent true claim into fatalism, essentialism, or logical omniscience.',
    canonicalExamples: [
      '□(P → Q) and P misused to conclude □Q (Aristotle’s Sea Battle fatalism fallacy)',
      '□∀x(Bx → Ux) confused with ∀x(Bx → □Ux) (bachelor essentialism)',
      'De dicto □(Number of planets > 7) confused with De re ∃x(x = #planets ∧ □(x > 7))',
    ],
    recognitionCue:
      'Ask immediately: Does the box □ sit outside the whole conditional/quantifier (*de dicto* / narrow consequent) or inside next to the object (*de re*)?',
    teachingHook:
      'Remind learners that `Necessarily (If A then B)` NEVER puts necessity inside `B` when `A` is merely contingent.',
    linkedConceptIds: ['quantified-modal-barcan-domains', 'temporal-logic-prior-branching', 'epistemic-logic-hintikka-fitch'],
  },
  {
    name: 'Non-Rigid vs. Rigid Reference Disambiguation',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    mechanics:
      'Substitutivity of identicals fails inside modal and attitude contexts whenever singular expressions are non-rigid definite descriptions or carry distinct Fregean modes of presentation (*Sinne*).',
    canonicalExamples: [
      'Frege’s "Hesperus = Phosphorus" cognitive significance puzzle and indirect belief reference',
      'Russell’s primary vs. secondary scope for "The present King of France is not bald"',
      'Church–Gödel–Davidson Slingshot exploiting description substitution to collapse facts',
    ],
    recognitionCue:
      'Check whether `t₁ = t₂` sits inside `Believes(...)` or `□(...)`, and test whether `t₁` is a rigid name or a contingent description like "the winner of 2024."',
    teachingHook:
      'Ask: "If Superman = Clark Kent, why does Lois want to interview Superman yet not Clark?"—tracking how contexts become opaque.',
    linkedConceptIds: ['frege-sinn-bedeutung-slingshot', 'russell-descriptions-paradox', 'free-logic-empty-domains'],
  },
  {
    name: 'Same Truth Table, Flipped Designation (Gap vs. Glut Duality)',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    mechanics:
      'Strong Kleene K₃ and Priest’s LP use identical 3-valued truth tables for ¬, ∧, ∨; flipping the middle value from undesignated (K₃ truth-value gap) to designated (LP truth-value glut) flips whether Excluded Middle or Explosion survives.',
    canonicalExamples: [
      'K₃ (designated {1}): preserves Disjunctive Syllogism & Explosion, loses tautologies (P ∨ ¬P fails at ½)',
      'LP (designated {1, ½}): preserves all classical tautologies (including P ∨ ¬P and ¬(P ∧ ¬P)), loses Disjunctive Syllogism & Explosion',
      'FDE (Belnap–Dunn four-valued): includes both Gap (∅) and Glut ({T, F}), failing both tautologies and Explosion',
    ],
    recognitionCue:
      'When comparing non-classical logics, check BOTH the connective matrix AND the set D of designated values preserved by ⊢.',
    teachingHook:
      'K₃ and LP are mirror twins: K₃ fears falsehood (tight gate: only 1 passes), LP fears losing truth (wide gate: 1 and ½ pass).',
    linkedConceptIds: ['many-valued-lukasiewicz-kleene', 'fde-belnap-dunn-four-valued', 'paraconsistency-dialetheism'],
  },
  {
    name: 'Substructural Bookkeeping (Rules as Resource Accounting)',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    mechanics:
      'Logic paradoxes and semantic anomalies often hide inside structural rules (Weakening, Contraction, Exchange) rather than connective truth tables; restricting those rules isolates relevance, currying, and resource consumption.',
    canonicalExamples: [
      'Dropping Weakening blocks positive paradoxes of relevance (A ⊢ B → A) and enforces Variable-Sharing',
      'Dropping Contraction blocks Curry’s Paradox (γ ≡ γ → ⊥) without touching negation',
      'Girard’s Linear Logic drops both globally and restores controlled copying via `!A`',
    ],
    recognitionCue:
      'Look at how many times an assumption is used: zero times (Weakening), twice merged into one (Contraction), or out of order (Exchange).',
    teachingHook:
      'Count assumption tickets like subway tokens: Weakening throws tokens away; Contraction clones one token into two rides.',
    linkedConceptIds: ['substructural-linear-logic', 'relevance-logic-routley-meyer', 'currys-paradox-structural'],
  },
  {
    name: 'The Revenge Escalation Cycle',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    mechanics:
      'Introducing an internal classification ("gappy," "ungrounded," "both true and false," "not determinately true") to quarantine a paradox lets a new Strengthened Liar reference that very label, forcing metalanguage ascent or semantic hierarchy.',
    canonicalExamples: [
      'Kripke’s Strong Kleene gap defeated by "This sentence is false or gappy" (exclusion negation)',
      'Priest’s LP glut challenged by "This sentence is strictly false only (not true)"',
      'Supervaluationist "definitely" operator D generating higher-order vagueness Sorites steps',
    ],
    recognitionCue:
      'Ask: "Can I express the predicate *fails to be solely true* inside the object language itself?" If yes, construct its diagonal fixed point.',
    teachingHook:
      'Compare semantic quarantine to whack-a-mole: any label you print on the Liar’s cage becomes ammunition for the next Liar.',
    linkedConceptIds: ['defeasibility-strengthened-liar-revenge', 'kripke-fixed-point-vs-revision-theory', 'vagueness-supervaluationism-epistemicism'],
  },
  {
    name: 'Cut-Elimination & Harmony Equilibrium',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    mechanics:
      'Legitimate deductive constants exhibit symmetry between introduction (entry) and elimination (exit) rules, enabling local reduction of I/E detours and Gentzen Cut-elimination down to subformulas.',
    canonicalExamples: [
      'Conjunction (∧) and Intuitionistic Implication (→) normalize cleanly under Prawitz reductions',
      'Prior’s `tonk` breaks Conservativeness and cannot eliminate its `tonk-I / tonk-E` detour',
      'Gentzen’s Hauptsatz removes Cut lemmas from LK/LJ to guarantee direct subformula proofs and consistency',
    ],
    recognitionCue:
      'Test any proposed connective or proof system by asking: Can an immediate I-then-E detour be collapsed back into the original premises without inventing foreign formulas?',
    teachingHook:
      'Harmony means you can never unpack more groceries out of a logical box than the introduction rule packed inside.',
    linkedConceptIds: ['priors-tonk-proof-theoretic-harmony', 'sequent-calculus-cut-elimination', 'natural-deduction-vs-hilbert'],
  },
  {
    name: 'Curry–Howard Dual Reading (Type = Theorem, Run = Simplify Proof)',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    mechanics:
      'Every constructive logical connective maps structurally to a data/function type constructor, turning proof checking into type checking and proof normalization into deterministic computation.',
    canonicalExamples: [
      'Modus Ponens corresponds to function application `f(x)`',
      'Disjunction introduction corresponds to tagged sum injection `Left(x)` / `Right(y)`',
      'Classical Double Negation Elimination (`¬¬A → A`) corresponds to control-flow continuation `call/cc`',
    ],
    recognitionCue:
      'Whenever an intuitionistic theorem lacks a direct proof without LEM, check whether you can actually write a terminating program returning that output type from its input types.',
    teachingHook:
      'Challenge programmers to write a total function of type `Either A (A -> Void)` (Excluded Middle) for an arbitrary unknown type `A`—it’s impossible!',
    linkedConceptIds: ['curry-howard-isomorphism', 'intuitionistic-bhk-glivenko-kripke', 'sequent-calculus-cut-elimination'],
  },
  {
    name: 'Empty-Class / Non-Denoting Term Stress Test',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    mechanics:
      'Assuming predicates are always non-empty or singular names always denote conceals hidden existential premises; feeding "unicorn," "Pegasus," or "present King of France" into a rule immediately exposes whether existential import is baked in.',
    canonicalExamples: [
      'Aristotelian Subalternation and Darapti failing in Boolean FOL on empty subject classes',
      'Classical Universal Instantiation (∀x Fx → Fa) failing in Free Logic when `a` lacks `E!a`',
      'Russell’s primary vs. secondary negation scope for "The present King of France is not bald"',
    ],
    recognitionCue:
      'Substitute "unicorn" for the subject class or "Vulcan/Pegasus" for an individual constant to see whether a syllogism or quantifier rule silently imports existence.',
    teachingHook:
      'Always keep a "unicorn test" in your pocket: if an inference proves a unicorn exists from universal premises, existential import was smuggled in!',
    linkedConceptIds: ['square-of-opposition-existential-import', 'free-logic-empty-domains', 'russell-descriptions-paradox'],
  },
  {
    name: 'Non-Monotonic Sphere Shifting in Conditionals & Obligation',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    mechanics:
      'Unlike classical material or strict conditionals, counterfactuals and conditional obligations evaluate truth at the *best/closest* worlds satisfying the antecedent; strengthening the antecedent shifts the selection sphere, breaking monotonicity and contraposition.',
    canonicalExamples: [
      'Sobel sequences: "If Sophie had come, it would be fun; if Sophie and her angry rival had come, it wouldn’t"',
      'Lewis’s counterfactual failure of Contraposition ("If it were raining, it wouldn’t be pouring")',
      'Chisholm’s contrary-to-duty obligation paradox breaking monadic SDL and forcing dyadic O(B | A)',
    ],
    recognitionCue:
      'Whenever adding extra true-or-hypothetical information to an "if" clause flips a conditional verdict, suspect closest-world sphere shifting rather than strict implication.',
    teachingHook:
      'Adding details to a counterfactual changes *which* nearby possible world we inspect—just like zooming out to a wider map neighborhood.',
    linkedConceptIds: ['stalnaker-lewis-counterfactuals', 'deontic-logic-chisholm-paradox', 'adams-thesis-lewis-triviality'],
  },
  {
    name: 'Probabilistic Collapse vs. Assertability Split',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    mechanics:
      'Identifying the truth-probability of an indicative conditional `A → B` with `P(B | A)` triggers stochastic independence collapse (Lewis Triviality), separating truth-conditions from epistemic assertability or forcing non-propositional conditionals.',
    canonicalExamples: [
      'Lewis’s 1976 conditionalization triviality theorem against Adams’s Thesis',
      'High probability of material conditional `P(A ⊃ B)` when `P(A)` is tiny even when `P(B | A) = 0`',
      'Gricean conversational implicature rescuing material truth vs. Adams/Edgington suppositionalism',
    ],
    recognitionCue:
      'Test any candidate conditional operator `A ⇒ B` on an unlikely antecedent `A` (`P(A) = 0.01`) whose consequent `B` is disjoint (`P(B | A) = 0`).',
    teachingHook:
      'Ask: "If the dice won’t roll 6, how probable is *If it rolls 6, it lands 1*?" Truth-tables say 5/6; sanity says 0!',
    linkedConceptIds: ['adams-thesis-lewis-triviality', 'stalnaker-lewis-counterfactuals', 'stoic-five-indemonstrables'],
  },
  {
    name: 'Trairūpya & Hetucakra Symmetry-Elimination',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    mechanics:
      'Dignāga’s 9-cell matrix exhaustively crosses whether a reason occurs in all/some/none of *sapakṣa* (positive instances) against all/some/none of *vipakṣa* (negative instances), proving only complete absence from *vipakṣa* alongside partial/total *sapakṣa* presence secures validity.',
    canonicalExamples: [
      'Cell 2 (all sapakṣa, no vipakṣa) and Cell 8 (some sapakṣa, no vipakṣa) are the sole valid cells',
      'Cell 5 (no sapakṣa, no vipakṣa): *asādhāraṇa* ("sound eternal because audible")',
      'Cell 4 & Cell 6 (no sapakṣa, all/some vipakṣa): *viruddha* ("sound eternal because produced")',
    ],
    recognitionCue:
      'To test an Indian inference, immediately inspect the *vipakṣa* (objects lacking the probandum): even a single *hetu* appearance there triggers *savyabhicāra*!',
    teachingHook:
      'Think of *Hetucakra* as a 3×3 contingency matrix: column 3 ("absent from all non-S") is the mandatory filter, excluding middle cell 5 ("absent everywhere else")!',
    linkedConceptIds: ['nyaya-dignaga-trairupya', 'nyaya-hetvabhasa-five-fallacies', 'dharmakirti-trividha-hetu'],
  },
  {
    name: 'Upādhi Extraneous-Condition Triangulation',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    mechanics:
      'To defeat an illicit reversal or conditioned generalization ("All H have S"), identify a third condition U that covers every S (`S → U`) yet misses some H (`∃(H ∧ ¬U)`), pinpointing exact *vipakṣa* counterexamples.',
    canonicalExamples: [
      'Inferring smoke from fire defeated by *wet fuel* (*ārdrendhana-saṃyoga*) on a glowing red-hot iron ball',
      'Inferring violence from ritual sacrifice defeated by scriptural prohibition-limitor debates in Nyāya–Mīmāṃsā',
      'Dharmakīrti’s asymmetry: effect → cause (*kārya*) holds while cause → effect fails due to missing auxiliary conditions',
    ],
    recognitionCue:
      'When two phenomena normally appear together ("fire and smoke") yet reversing them feels suspicious, look for the hidden co-factor required by the target.',
    teachingHook:
      'Upādhi is the diagnostic scalpel that cuts "kitchen co-occurrence" away from unconditional universal pervasion.',
    linkedConceptIds: ['upadhi-and-tarka', 'nyaya-hetvabhasa-five-fallacies', 'dharmakirti-trividha-hetu'],
  },
  {
    name: 'Kevalānvayī Negative-Definition Breakdown & Limitor Precision',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    mechanics:
      'Any extensional definition of inclusion relying on "non-occurrence in loci where the target is absent" breaks down when the target holds universally (*kevalānvayī*), forcing Navya-Nyāya to formulate positive locus-co-occurrence rules indexed by *avacchedaka* limitors.',
    canonicalExamples: [
      'Gaṅgeśa’s *Vyāptipañcaka* failing on "The pot is nameable, because it is knowable"',
      'Gaṅgeśa’s *Siddhāntalakṣaṇa* using absences actually instantiated on the *hetu*’s locus',
      'Intensional *pratiyogitāvacchedaka* distinguishing "pot absent by inherence" from "pot absent by contact"',
    ],
    recognitionCue:
      'Watch out whenever a predicate has empty complement (everything is knowable/nameable/existent): any rule mentioning "non-S loci" becomes vacuously ill-formed in Nyāya realism.',
    teachingHook:
      'Compare *kevalānvayī* directly to Russell’s universal set: defining "subset" via "complements" crashes when the complement doesn’t exist!',
    linkedConceptIds: ['gangesha-vyaptipanchaka-siddhanta', 'navya-nyaya-pratiyogin-avacchedaka', 'upadhi-and-tarka'],
  },
  {
    name: 'Standpoint Modalization vs. Presupposition Negation (South Asian Triad)',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    mechanics:
      'Where classical bivalence forces an unqualified Yes/No choice, South Asian schools deploy three distinct non-bivalent tools: Jaina *syādvāda* (perspective qualification *syāt*), Buddhist *apoha* (double exclusion), and Madhyamaka *prasajya* fourfold cancellation (*catuṣkoṭi*).',
    canonicalExamples: [
      'Jaina *saptabhaṅgī*: 7 combinations of *asti*, *nāsti*, and simultaneous *avaktavya*',
      'Dignāga’s *apoha*: "cow" signifies *non-non-cow* without reifying a Platonic universal',
      'Nāgārjuna’s *catuṣkoṭi*: rejecting all four corners for *svabhāva*-bearing entities',
    ],
    recognitionCue:
      'Ask whether negation implies an alternate positive category (*paryudāsa*), qualifies an ontological aspect (*syāt*), or dissolves the entire presupposition (*prasajya*).',
    teachingHook:
      'Distinguish "not white (therefore another color)" (*paryudāsa*) from "the number 7 is not white" (*prasajya*)—that unlocks both Nāgārjuna and Dignāga!',
    linkedConceptIds: ['jaina-syadvada-buddhist-apoha', 'dharmakirti-trividha-hetu', 'fde-belnap-dunn-four-valued'],
  },
  {
    name: 'Model-Relativity vs. Computational Absoluteness',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    mechanics:
      'First-order theories like PA and ZFC admit bizarre countable and non-standard models via Compactness and Löwenheim–Skolem, yet Tennenbaum’s Theorem draws a sharp computational moat separating standard ℕ from every non-standard impostor.',
    canonicalExamples: [
      'Skolem’s Paradox: a countable model M of ZFC internally satisfies "ℝ^M is uncountable"',
      'Compactness generating infinite non-standard integers `c > 0, 1, 2, ...` inside models of PA',
      'Tennenbaum proving no countable non-standard model of PA has computable `+` or `×`',
    ],
    recognitionCue:
      'Check whether a property is *first-order internal* (easily mimicked by non-standard models) or *computational/second-order* (pinning down standard ℕ uniquely).',
    teachingHook:
      'Non-standard models of PA look identical to ℕ through a first-order telescope, yet crash instantly if you try to compute their addition table on a Turing machine!',
    linkedConceptIds: ['tennenbaums-theorem', 'lowenheim-skolem-paradox', 'compactness-theorem-applications'],
  },
  {
    name: 'Rules vs. Premises Regress (Operational Normativity)',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    mechanics:
      'Turning an inferential rule into an explicit premise leaves the system inert unless an unstated meta-rule actuates the step; valid logic irreducibly pairs declarative truths with active inferential transitions.',
    canonicalExamples: [
      'Lewis Carroll’s Tortoise refusing to draw Z without adding infinitely many conditional premises C, D, E...',
      'Hilbert systems needing Modus Ponens outside all axioms despite axiom abundance',
      'Brandomian inferentialism grounding logical vocabulary as explicitating implicit practical norms',
    ],
    recognitionCue:
      'Whenever someone demands "prove why Modus Ponens is valid before using it," check whether they are collapsing rules of action into object-level statements.',
    teachingHook:
      'Tell students: "A map cannot walk itself across the room; a premise list cannot fire Modus Ponens without an inference rule!"',
    linkedConceptIds: ['carroll-tortoise-logical-consequence', 'natural-deduction-vs-hilbert', 'priors-tonk-proof-theoretic-harmony'],
  },
  {
    name: 'Epistemic vs. Ontological Determinacy Trade-off (Knowability & Vagueness)',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    mechanics:
      'Preserving full classical bivalence in the face of vagueness or anti-realist truth pressures pushes determinacy out of human reach—either leaving exact Sorites cutoffs unknowable (Williamson) or forcing Fitch’s collapse of knowable truths into actually known truths.',
    canonicalExamples: [
      'Williamson’s Epistemicism saving classical logic at the price of unknowable sharp boundaries',
      'Fitch’s Knowability Paradox forcing `∀p(p → ◇Kp) ⊢ ∀p(p → Kp)` under classical K-distribution and factivity',
      'Kripke’s 1975 paracomplete fixed point dropping bivalence to save an untyped truth predicate',
    ],
    recognitionCue:
      'Notice the constant philosophical bargain: either restrict classical logic (intuitionism, supervaluationism, K₃) or accept radical epistemic ignorance / anti-realism revisions.',
    teachingHook:
      'Show students that logic choices are never free: saving classical bivalence on heaps costs epistemic transparency; banning unknown truths costs anti-realist knowability!',
    linkedConceptIds: ['vagueness-supervaluationism-epistemicism', 'epistemic-logic-hintikka-fitch', 'logical-pluralism-anti-exceptionalism'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'philosophy-of-science',
    targetSuiteTitle: 'Philosophy of Science',
    bridgeConcept: 'Anti-Exceptionalism, Counterfactual Laws & Abductive Inference',
    structuralParallel:
      'Lewis–Stalnaker counterfactuals formalize causal laws and dispositions, while anti-exceptionalism treats logical theory choice (classical vs. non-classical) as continuous with scientific abductive confirmation.',
    keyContrast:
      'Scientific laws rely on empirical falsification and confirmation under induction, whereas formal metalogic establishes deductive necessity via proofs and model-theoretic counterexamples.',
    teachingBridge:
      'Show how Goodman’s "grue" and Hempel’s confirmation paradoxes mirror conditional non-monotonicity and *upādhi* extraneous conditions.',
  },
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics & Metaethics',
    bridgeConcept: 'Deontic Logic (KD) & Contrary-to-Duty Dilemmas',
    structuralParallel:
      'Standard Deontic Logic adapts Kripke serial frames to formalize obligation (O) and permission (P), testing moral consistency, "Ought Implies Can," and Chisholm’s contrary-to-duty rescue duties.',
    keyContrast:
      'Alethic necessity obeys T (□p → p), whereas moral obligation drops T because real agents routinely violate genuine obligations.',
    teachingBridge:
      'Use Chisholm’s Paradox to show ethics students why ordinary "if-then" conditional duties shatter monadic `O(p → q)` unless analyzed dyadically.',
  },
  {
    targetSuiteId: 'cognitive-science',
    targetSuiteTitle: 'Cognitive Science',
    bridgeConcept: 'Mental Logic, Reasoning Biases & Bounded Rationality',
    structuralParallel:
      'Wason selection tasks, belief bias in syllogisms, and Bayesian conditional judgments directly probe how human cognition diverges from material implication and logical omniscience.',
    keyContrast:
      'Formal logic defines normative validity across idealized models; cognitive psychology describes heuristic performance under memory and time limits.',
    teachingBridge:
      'Connect Adams’s Thesis (`P(If A then B) = P(B|A)`) to Oaksford & Chater’s probabilistic paradigm in cognitive psychology of reasoning.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Kripkean Rigidity, Paraconsistency, Vagueness & Conceptual Engineering',
    structuralParallel:
      'Late-20th-century analytic philosophy—Quine’s holism, Kripke’s truth/modal semantics, Davidson’s Slingshot, Fine’s supervaluationism, and Williamson’s epistemicism—grew directly out of technical logic.',
    keyContrast:
      'Recent philosophy deploys formal logic as an analytic engine for metaphysics and language, whereas pure mathematical logic studies abstract structures for their own sake.',
    teachingBridge:
      'Trace how "Hesperus = Phosphorus" evolved from Frege’s *Sinn* (1892) to Kripke’s *Naming and Necessity* (1972) rigid designators.',
  },
  {
    targetSuiteId: 'emerging-philosophy',
    targetSuiteTitle: 'Emerging Fields',
    bridgeConcept: 'Logical Pluralism, X-Phi Intuitions & Quantum/Information Logic',
    structuralParallel:
      'Beall–Restall Logical Pluralism and Floridi’s philosophy of information draw on non-classical, substructural, and FDE informational lattices to model distributed reasoning and disagreement.',
    keyContrast:
      'Emerging fields emphasize empirical experimental probes and sociotechnical systems, while formal logic anchors invariant structural guarantees.',
    teachingBridge:
      'Use Belnap’s 4-valued FDE ("how a computer should think about conflicting info") as the cleanest bridge to Philosophy of Information.',
  },
  {
    targetSuiteId: 'ai-ethics',
    targetSuiteTitle: 'AI Ethics & Alignment',
    bridgeConcept: 'Formal Verification, Deontic Alignment & Rice’s Theorem Limits',
    structuralParallel:
      'Safety verification of autonomous systems applies temporal logic (LTL/CTL) and deontic constraints, while Rice’s Theorem and Gödel–Löb limits govern self-verifying aligned agents.',
    keyContrast:
      'AI alignment focuses on normative value specification and empirical robustness, whereas metalogic proves exact undecidability ceilings for semantic properties of arbitrary code.',
    teachingBridge:
      'Explain Löb’s Theorem in MIRI/alignment theory: how a self-referential agent trying to prove its own safety hits Lobian reflection pitfalls!',
  },
  {
    targetSuiteId: 'applied-philosophy',
    targetSuiteTitle: 'Applied Philosophy',
    bridgeConcept: 'Legal Logic, Precedent Defeasibility & Deontic Paradoxes',
    structuralParallel:
      'Jurisprudence and bioethics rely on non-monotonic defeasible reasoning, contrary-to-duty repair norms, and precise scope disambiguation in statutory and contractual conditionals.',
    keyContrast:
      'Legal codes evolve dynamically via institutional authority and burden-of-proof rules, whereas classical deductive validity is monotonic and context-invariant.',
    teachingBridge:
      'Illustrate how Nyāya *hetvābhāsa* and *tarka* resemble cross-examination rules in courtroom evidentiary procedure.',
  },
  {
    targetSuiteId: 'western-philosophy',
    targetSuiteTitle: 'Western Philosophy',
    bridgeConcept: 'Aristotelian Organon through Stoic, Scholastic & Rationalist Calculi',
    structuralParallel:
      'From Aristotle’s *Prior Analytics* and Chrysippus’s indemonstrables through medieval *suppositio*/consequences and Leibniz’s *calculus ratiocinator*, logic drove Western epistemology and metaphysics.',
    keyContrast:
      'Historical systems intertwined grammar, ontology, and rhetoric with deduction before Frege’s 1879 mathematical formalization separated syntax sharply from psychology.',
    teachingBridge:
      'Point out that William of Ockham and Buridan already formulated De Morgan-like rules and future-contingent modal nuances centuries before modern symbolic notation.',
  },
  {
    targetSuiteId: 'philosophical-schools',
    targetSuiteTitle: 'Philosophical Schools',
    bridgeConcept: 'Stoic Logic, Logical Positivism & Neo-Pragmatist Inferentialism',
    structuralParallel:
      'Stoicism fused physics, ethics, and Chrysippean propositional logic; Logical Positivists wielded Frege–Russell syntax to dissolve metaphysics; Brandom’s inferentialism revives Hegelian–Sellarsian pragmatism via Gentzen rules.',
    keyContrast:
      'Schools embed logical doctrines into comprehensive worldviews and practices of life, whereas formal logic abstracts validity schemas across schools.',
    teachingBridge:
      'Compare Carnap’s *Logical Syntax* Tolerance Principle ("no morals in logic") directly against Beall–Restall Logical Pluralism.',
  },
  {
    targetSuiteId: 'social-philosophy',
    targetSuiteTitle: 'Social Philosophy',
    bridgeConcept: 'Deontic Group Agency, Voting Paradoxes & Normative Commitments',
    structuralParallel:
      'Judgment aggregation (doctrinal/discursive dilemma) exposes structural clashes between premise-based and conclusion-based collective rationality formally parallel to multi-agent modal and deontic logic.',
    keyContrast:
      'Social philosophy analyzes institutional power and collective recognition, whereas formal judgment-aggregation theory isolates impossibility theorems over truth-functional propositions.',
    teachingBridge:
      'Show List & Pettit’s Discursive Dilemma (`P, P→Q, Q` across three judges) as a clean propositional logic paradox inside democratic panels!',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-deduction-theorem-modal',
    trapName: 'Unrestricted Deduction Theorem in Modal Logic',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    severity: 'Lethal',
    confusedPair: 'Theoremhood Necessitation (⊢ φ ⇒ ⊢ □φ) vs. Object Implication (φ ⊢ □φ / ⊢ φ → □φ)',
    whySmartLearnersFallForIt:
      'Students internalize the classical Deduction Theorem (if A ⊢ B then ⊢ A → B) and mistakenly apply it across the Necessitation Rule.',
    exactDistinction:
      'Necessitation applies ONLY when φ has ZERO undischarged assumptions (⊢ φ); deriving `⊢ φ → □φ` from `φ ⊢ □φ` triggers total modal collapse (every true proposition becomes necessary).',
    primarySourceDisproof:
      'Hughes & Cresswell, A New Introduction to Modal Logic (1996, Ch. 2); Kripke (1963) two-world countermodel where w₁ ⊨ p, w₁Rw₂, and w₂ ⊨ ¬p.',
    quickDiagnosticTest:
      'Ask: Does the proof of `□φ` from `φ` hold on *contingent* truths? If `p` is true at w₁ and false at accessible w₂, `p → □p` is false at w₁.',
    argueToExposeIt:
      'Grant `p → □p` for one second, apply it to "You are sitting right now," and deduce you are *metaphysically incapable* of ever standing up!',
  },
  {
    id: 'dist-s5-symmetry-b-4',
    trapName: 'Conflating B+4 with S5 Without Reflexivity',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    severity: 'Subtle',
    confusedPair: 'Symmetric + Transitive (KB4) vs. Equivalence Relation (S5 = KT45)',
    whySmartLearnersFallForIt:
      'In elementary discrete math, students hear "symmetric + transitive almost gives reflexive" and forget isolated dead-end points!',
    exactDistinction:
      'Every non-isolated node in a symmetric + transitive graph sees itself (since wRv ⇒ vRw ⇒ wRw), EXCEPT an isolated irreflexive world w with NO outgoing arrows! Thus KB4 validates `□p → □□p` and `p → □◇p`, yet still FAILS Axiom T (`□p → p`).',
    primarySourceDisproof:
      'Standard Kripke frame counterexample: W = {w₀}, R = ∅, V(p) = ∅: symmetric and transitive vacuously, yet □p is true and p is false at w₀!',
    quickDiagnosticTest:
      'Construct a single-world Kripke frame with NO arrows (R = ∅): test Symmetry, Transitivity, and Reflexivity.',
    argueToExposeIt:
      'Draw one lonely dot with zero arrows: Symmetry ("if arrow, then back-arrow") and Transitivity hold vacuously, while Reflexivity (`w₀Rw₀`) crashes immediately!',
  },
  {
    id: 'dist-gl-axiom-t',
    trapName: 'Assuming Provability Logic Satisfies S4/T (□φ → φ)',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    severity: 'Lethal',
    confusedPair: 'Soundness Reflection (⊢ □φ → φ) vs. Alethic Axiom T',
    whySmartLearnersFallForIt:
      'In PA, anything provable *is* true—so learners casually assume `□φ → φ` must be valid in the provability logic of PA!',
    exactDistinction:
      'While PA *is* sound externally, PA CANNOT prove its own soundness schema `□φ → φ`! By Löb’s Theorem, `PA ⊢ (□φ → φ)` holds ONLY when `PA ⊢ φ` already—so `PA ⊬ (□⊥ → ⊥)` (Gödel 2). Hence Provability Logic GL strictly rejects T and validates instead Löb’s axiom `□(□φ → φ) → □φ`.',
    primarySourceDisproof:
      'Martin Löb (1955); Robert Solovay (1976); George Boolos, The Logic of Provability (1993, Ch. 1–4).',
    quickDiagnosticTest:
      'Substitute `φ = ⊥` into `□φ → φ`: you get `□⊥ → ⊥`, which is literally `Con(PA)`—unprovable in consistent PA!',
    argueToExposeIt:
      'Ask: "If `□p → p` held as a schema in PA, what happens when `p` is `0 = 1`?" PA would instantly prove its own consistency, refuting Gödel’s Second Theorem!',
  },
  {
    id: 'dist-cut-elim-decidability',
    trapName: 'Equating Cut-Elimination with FOL Decidability',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    severity: 'Subtle',
    confusedPair: 'Subformula Property (Hauptsatz) vs. Algorithmic Termination of Proof Search',
    whySmartLearnersFallForIt:
      'If every proof needs only subformulas of the conclusion, proof search looks bounded and therefore decidable.',
    exactDistinction:
      'For *propositional* logic, the Subformula Property yields decidability because finitely many subformulas yield bounded sequents. In *First-Order* LK, quantifying rules (`∀L`, `∃R`) + Contraction let you instantiate `∀x P(x)` with infinitely many distinct terms `t₁, t₂, ...` without violating the Subformula Property—leaving FOL undecidable (Church–Turing)!',
    primarySourceDisproof:
      'Gerhard Gentzen (1934–35) vs. Alonzo Church (1936) & Alan Turing (1936); Takeuti, Proof Theory.',
    quickDiagnosticTest:
      'Check whether a term substitution `P(f(f(a)))` counts as a subformula of `∀x P(x)`: in FOL, yes—producing infinite search branches!',
    argueToExposeIt:
      'Point out that Gentzen himself never claimed Cut-elimination solves the Entscheidungsproblem—Church and Turing proved the Entscheidungsproblem is unsolvable two years later!',
  },
  {
    id: 'dist-sol-full-vs-henkin',
    trapName: 'Conflating Full Second-Order Logic with Henkin Semantics',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    severity: 'Lethal',
    confusedPair: 'Standard (Full Power-Set) Second-Order Logic vs. Henkin General Semantics',
    whySmartLearnersFallForIt:
      'Texts say "Henkin proved completeness for higher-order logic (1950)" and simultaneously say "Second-order logic is incomplete."',
    exactDistinction:
      'Under *Full* semantics (second-order quantifiers range over ALL subsets 𝒫(D)), PA₂ is categorical yet incomplete, non-compact, and fails Löwenheim–Skolem. Under *Henkin* semantics (second-order quantifiers range over an admissible collection of subsets 𝒟 ⊆ 𝒫(D)), completeness and compactness return—and non-standard models immediately reappear!',
    primarySourceDisproof:
      'Leon Henkin, "Completeness in the Theory of Types" (JSL, 1950); Stewart Shapiro, Foundations without Foundationalism (1991, Ch. 4).',
    quickDiagnosticTest:
      'Ask: Does the theory have non-standard countable models of arithmetic? Yes = Henkin; No = Full semantics.',
    argueToExposeIt:
      'Show that Henkin semantics literally turns second-order logic into two-sorted *first-order* logic—which explains immediately why Completeness and Skolem models come roaring back!',
  },
  {
    id: 'dist-skolem-contradiction',
    trapName: 'Treating Skolem’s Paradox as a Literal Contradiction in ZFC',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    severity: 'Subtle',
    confusedPair: 'External Countability of Model M vs. Internal Existence of a Bijection Inside M',
    whySmartLearnersFallForIt:
      'Saying "this set is countable and uncountable" sounds like a direct contradiction.',
    exactDistinction:
      'Downward Löwenheim–Skolem gives a model M whose *external* domain has cardinality ℵ₀, yet M satisfies "ℝ^M is uncountable" because M contains NO internal object `f ∈ M` that bijects `ω^M` onto `ℝ^M`. The external bijection lives outside M.',
    primarySourceDisproof:
      'Thoralf Skolem (1922), "Some Remarks on Axiomatized Set Theory"; Timothy Bays, "On Skolem and His Paradox" (2001).',
    quickDiagnosticTest:
      'Ask: Does the bijection witnessing countability of M’s domain belong to M itself? No!',
    argueToExposeIt:
      'Analogy: A closed library might lack any catalog book listing all its shelves, while an external librarian holds the complete index outside the building.',
  },
  {
    id: 'dist-barcan-converse-direction',
    trapName: 'Swapping Barcan Formula vs. Converse Barcan Domain Conditions',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    severity: 'Subtle',
    confusedPair: 'Barcan Formula (Anti-Monotonic/Non-Expanding) vs. Converse Barcan (Monotonic/Non-Shrinking)',
    whySmartLearnersFallForIt:
      'Both connect ∀/∃ with □/◇, and intuition confuses "new things appearing" with "existing things vanishing."',
    exactDistinction:
      'Barcan (`∀x□Fx → □∀xFx`, or `◇∃xFx → ∃x◇Fx`) fails when accessible worlds gain *new alien individuals* absent from the actual world (expanding domains); Converse Barcan (`□∀xFx → ∀x□Fx`, or `∃x◇Fx → ◇∃xFx`) fails when actual individuals *fail to exist* in accessible worlds (shrinking domains, e.g., contingent human beings in negative free modal logic!).',
    primarySourceDisproof:
      'Saul Kripke, "Semantical Considerations on Modal Logic" (1963); James Garson, Modal Logic for Philosophers (Ch. 12–14).',
    quickDiagnosticTest:
      'Test `◇∃xFx → ∃x◇Fx` with "a merely possible twin sister of yours": true on left (new alien exists there), false on right (no actual person here is your twin)!',
    argueToExposeIt:
      'Mnemonic: **B**arcan forbids **B**looming (growing) domains; **C**onverse Barcan forbids **C**ollapsing (shrinking) domains.',
  },
  {
    id: 'dist-k3-vs-lukasiewicz',
    trapName: 'Equating Kleene K₃ with Łukasiewicz Ł₃',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    severity: 'Subtle',
    confusedPair: 'Strong Kleene Conditional (½ → ½ = ½) vs. Łukasiewicz Conditional (½ → ½ = 1)',
    whySmartLearnersFallForIt:
      'Both are 3-valued logics with values {0, ½, 1} sharing identical tables for ¬, ∧, and ∨!',
    exactDistinction:
      'In K₃, `A → B` is defined as `¬A ∨ B`, so `½ → ½ = ½` (undesignated)—yielding ZERO valid formulas in K₃ (not even `P → P`!) while preserving Kleene regularity (monotonicity). In Ł₃, `½ → ½ = 1`, validating `P → P`, Identity, and Contraposition while sacrificing Kleene regularity.',
    primarySourceDisproof:
      'Stephen C. Kleene, Introduction to Metamathematics (1952, §64) vs. Jan Łukasiewicz (1920); Graham Priest, Introduction to Non-Classical Logic (Ch. 7).',
    quickDiagnosticTest:
      'Evaluate `P → P` when `v(P) = ½`: ½ in K₃ (invalid!), 1 in Ł₃ (valid!).',
    argueToExposeIt:
      'Point out why Kripke had to use K₃ (NOT Ł₃!) for his 1975 truth fixed point: Ł₃ lacks information-monotonicity, breaking the fixed-point theorem!',
  },
  {
    id: 'dist-lp-vs-lnc',
    trapName: 'Claiming Paraconsistent Logics Reject the Law of Non-Contradiction',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    severity: 'Lethal',
    confusedPair: 'Rejecting Explosion (A, ¬A ⊬ B) vs. Rejecting LNC (⊬ ¬(A ∧ ¬A))',
    whySmartLearnersFallForIt:
      'Popular accounts say "paraconsistentists allow contradictions, so they throw out Non-Contradiction."',
    exactDistinction:
      'Paraconsistency strictly concerns *consequence* (`A, ¬A ⊬ B`: failure of Explosion). In Priest’s Logic of Paradox (LP), `¬(A ∧ ¬A)` IS a logical theorem (designated at EVERY value: T, F, and Both!)—even though some `A ∧ ¬A` can also be Both (glut)!',
    primarySourceDisproof:
      'Graham Priest, "The Logic of Paradox" (JPL, 1979) & In Contradiction (2006, Ch. 1–4).',
    quickDiagnosticTest:
      'Evaluate `¬(A ∧ ¬A)` in LP at `A = Both`: `A ∧ ¬A = Both`, `¬Both = Both`, which IS in LP’s designated set {T, Both}!',
    argueToExposeIt:
      'Show the LP table for `¬(A ∧ ¬A)` at `Both`: it outputs `Both` (designated!), proving LP actually *validates* the classical Law of Non-Contradiction formula while rejecting Explosion!',
  },
  {
    id: 'dist-intuitionistic-glivenko-fol',
    trapName: 'Extending Glivenko’s Double-Negation Theorem Blindly to FOL',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    severity: 'Subtle',
    confusedPair: 'Propositional Glivenko Theorem (⊢_C φ ⇔ ⊢_I ¬¬φ) vs. Predicate Gödel–Gentzen Translation',
    whySmartLearnersFallForIt:
      'Students learn "Classical logic is just intuitionistic logic under double negation" and assume adding ¬¬ in front works for all FOL formulas.',
    exactDistinction:
      'Glivenko’s simple outer `¬¬φ` theorem holds ONLY for *propositional* formulas! In Intuitionistic Predicate Logic (IQC), `¬¬∀x(Px ∨ ¬Px)` is NOT provable (Kripke countermodel with infinitely growing domain!), requiring the deep Gödel–Gentzen negative translation placing `¬¬` inside ∀ and ∨.',
    primarySourceDisproof:
      'Valery Glivenko (1929); Kurt Gödel (1933); Dirk van Dalen, Logic and Structure (Ch. 5).',
    quickDiagnosticTest:
      'Check `¬¬∀x(Px ∨ ¬Px)` on an infinite intuitionistic Kripke tree where new elements never decide P until higher branches.',
    argueToExposeIt:
      'Note that `∀x ¬¬Px → ¬¬∀x Px` (the Double-Negation Shift schema) is *independent* of Intuitionistic Predicate Logic—the exact reason Glivenko breaks at quantifiers!',
  },
  {
    id: 'dist-kripke-vs-revision-truth',
    trapName: 'Conflating Kripke Fixed-Point Gaps with Revision Theory Oscillation',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    severity: 'Subtle',
    confusedPair: 'Monotone Fixed Points (Kripke 1975) vs. Classical Revision Sequences (Gupta–Belnap 1993)',
    whySmartLearnersFallForIt:
      'Both build truth predicates iteratively across transfinite ordinals.',
    exactDistinction:
      'Kripke uses 3-valued Strong Kleene partial valuations where truth values *never flip* once assigned (monotone growth to fixed points; Liar stays gappy). Revision Theory stays *strictly classical (2-valued)* at every stage, letting the Liar endlessly oscillate True/False/True/False while grounded sentences stabilize across all initial hypotheses.',
    primarySourceDisproof:
      'Saul Kripke (1975) vs. Anil Gupta & Nuel Belnap, The Revision Theory of Truth (1993, Ch. 1 & 5).',
    quickDiagnosticTest:
      'Ask how the Truth-Teller ("This sentence is true") behaves: gappy in Kripke’s minimal fixed point, yet stably true if initialized true and stably false if initialized false in Revision Theory!',
    argueToExposeIt:
      'Explain why Gupta–Belnap doesn’t need a third truth value: instability across classical stages *is* their formal signature of paradox.',
  },
  {
    id: 'dist-liar-vs-curry-mechanism',
    trapName: 'Treating Curry’s Paradox as Just Another Negation-Liar Variant',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    severity: 'Lethal',
    confusedPair: 'Negation-Based Liar/Russell Paradox vs. Negation-Free Curry Paradox',
    whySmartLearnersFallForIt:
      'Both use diagonal self-reference and derive absurdity.',
    exactDistinction:
      'The Liar uses negation (`λ ↔ ¬Tr(⌜λ⌝)`), so paraconsistent logics like LP can absorb `λ ∧ ¬λ` without exploding. Curry’s Paradox (`γ ↔ (Tr(⌜γ⌝) → ⊥)`) uses ZERO negation—proving arbitrary ⊥ using only Modus Ponens and Contraction/Conditional Proof, devastating naive dialetheism unless conditionals are severely weakened.',
    primarySourceDisproof:
      'Haskell Curry (1942); J. C. Beall, "Spandrels of Truth" / Graham Priest (2006, Ch. 16).',
    quickDiagnosticTest:
      'Inspect Curry’s proof for any occurrence of `¬` or Explosion: zero appear!',
    argueToExposeIt:
      'Write `"If this sentence is true, Santa Claus runs the Fed"` on the board and prove Santa runs the Fed in 4 lines with zero negation symbols.',
  },
  {
    id: 'dist-supervaluation-existential',
    trapName: 'Assuming Supertruth Obeys Standard Existential Witnessing',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    severity: 'Subtle',
    confusedPair: 'Truth-Functional Tarskian ∃ vs. Supervaluationist Supertrue ∃',
    whySmartLearnersFallForIt:
      'In classical logic, `∃x Fx` true always guarantees some specific term `a` satisfies `Fa`.',
    exactDistinction:
      'In Kit Fine’s Supervaluationism, `∃n (¬Heap(n) ∧ Heap(n+1))` ("there is a sharp heap cutoff") is *supertrue* (true on every classical sharpening), yet NO particular number `k` is supertruly the cutoff! Similarly, `P ∨ ¬P` is supertrue without either `P` or `¬P` being supertrue.',
    primarySourceDisproof:
      'Kit Fine, "Vagueness, Truth and Logic" (Synthese 30, 1975, §2–3).',
    quickDiagnosticTest:
      'Ask: "Which exact grain number n makes `¬Heap(n) ∧ Heap(n+1)` supertrue?" None—because every sharpening picks a *different* n!',
    argueToExposeIt:
      'Point out the exact structural price Fine pays to keep classical tautologies: *supertruth is non-truth-functional* for both disjunction and existential quantification.',
  },
  {
    id: 'dist-counterfactual-strengthening-contraposition',
    trapName: 'Applying Classical Strengthening & Contraposition to Counterfactuals',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    severity: 'Classic',
    confusedPair: 'Material/Strict Conditional Rules vs. Lewis–Stalnaker Counterfactual (□→)',
    whySmartLearnersFallForIt:
      'Material (`→`) and Strict (`□(A → B)`) conditionals satisfy Antecedent Strengthening, Transitivity, and Contraposition effortlessly.',
    exactDistinction:
      'Because `A □→ C` checks only the *closest* A-worlds, adding `B` moves to possibly *farther* `(A ∧ B)`-worlds, invalidating Antecedent Strengthening, Hypothetical Syllogism (Transitivity), and Contraposition (`R □→ ¬P` true yet `P □→ ¬R` false).',
    primarySourceDisproof:
      'David Lewis, Counterfactuals (1973, §1.8, pp. 31–36).',
    quickDiagnosticTest:
      'Test "If it were raining, it wouldn’t be pouring" (`R □→ ¬P`) vs. its contrapositive "If it were pouring, it wouldn’t be raining" (`P □→ ¬R`).',
    argueToExposeIt:
      'Give a Sobel sequence out loud: "If the US disarmed, Russia would dominate; if the US disarmed and aliens vaporized all weapons, Russia wouldn’t dominate." Instant clarity!',
  },
  {
    id: 'dist-adams-material-probability',
    trapName: 'Confusing P(If A then B) with P(A ⊃ B)',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    severity: 'Lethal',
    confusedPair: 'Probability of Material Conditional P(¬A ∨ B) vs. Conditional Probability P(B | A)',
    whySmartLearnersFallForIt:
      'For decades intro classes taught `If A then B` IS `A ⊃ B`, tempting learners to evaluate its probability via `1 − P(A ∧ ¬B)`.',
    exactDistinction:
      '`P(A ⊃ B) = P(¬A) + P(A ∧ B)` is ALWAYS ≥ `P(B | A)` and approaches `1` whenever `P(A)` is near `0`—even when A makes B *impossible*! E.g., if `P(Roll = 6) = 1/6`, `P(Roll = 6 ⊃ Roll = 1) = 5/6`, whereas `P(Roll = 1 | Roll = 6) = 0`!',
    primarySourceDisproof:
      'Ernest Adams (1965/1975); David Lewis (1976); Dorothy Edgington, "On Conditionals" (Mind, 1995).',
    quickDiagnosticTest:
      'Plug in mutually exclusive A and B where `P(A)` is small: `P(A ⊃ B)` is huge (`1 − P(A)`), while `P(B | A)` is `0`!',
    argueToExposeIt:
      'Use the die-roll test: nobody bets 5/6 odds on "If the die lands 6, it lands 1," proving `P(If A, B)` tracks `P(B | A)`, not `P(A ⊃ B)`—before adding Lewis’s Triviality punchline!',
  },
  {
    id: 'dist-rices-theorem-syntax',
    trapName: 'Misapplying Rice’s Theorem to Syntactic Properties of Code',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    severity: 'Subtle',
    confusedPair: 'Extensional/Semantic Properties of Computed Functions vs. Intensional/Syntactic Properties of Programs',
    whySmartLearnersFallForIt:
      'Popular summaries state "ALL non-trivial properties of Turing machines are undecidable by Rice’s Theorem."',
    exactDistinction:
      'Rice’s Theorem applies strictly to *semantic/behavioral* properties of the partial function φ_M computed (properties invariant across all equivalent programs), NEVER to syntactic properties of the machine/code (`has ≤ 100 states`, `contains a while-loop`, or `halts within 50 steps` ARE completely decidable!).',
    primarySourceDisproof:
      'H. G. Rice (1953); Michael Sipser, Introduction to the Theory of Computation (Theorem 5.28 / Ch. 5).',
    quickDiagnosticTest:
      'Construct two Turing machines computing the *exact same function* `f(x) = x`: if one satisfies property P and the other doesn’t, P is *syntactic* and Rice’s Theorem does NOT apply!',
    argueToExposeIt:
      'Ask: "Can an algorithm decide whether a Python file has fewer than 50 lines?" Obviously yes—disproving the careless phrasing "all program properties are undecidable."',
  },
  {
    id: 'dist-monadic-vs-polyadic-fol',
    trapName: 'Assuming ALL First-Order Logic Is Undecidable (Monadic Exception)',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    severity: 'Subtle',
    confusedPair: 'Monadic FOL (Unary Predicates Only: Decidable) vs. Polyadic/Relational FOL (Undecidable)',
    whySmartLearnersFallForIt:
      'Church–Turing is summarized as "FOL is undecidable," obscuring where undecidability actually begins.',
    exactDistinction:
      'Pure Monadic First-Order Logic (only 1-place predicates `Px, Qx`, no relation symbols `Rxy` or functions) IS completely *decidable* (proved by Löwenheim 1915, via the finite model property!). Undecidability hits the instant a single binary relation symbol `R(x, y)` (without equality even!) enters the language (Kalmár 1936).',
    primarySourceDisproof:
      'Leopold Löwenheim (1915); László Kalmár (1936); Boolos, Burgess & Jeffrey, Computability and Logic (Ch. 21).',
    quickDiagnosticTest:
      'Count the arity of predicates: max arity 1 (no functions) = decidable; arity ≥ 2 = undecidable!',
    argueToExposeIt:
      'Tie this directly back to Aristotle vs. Frege: Aristotelian monadic term logic stayed decidable precisely because it lacked Frege’s multi-place relations `R(x, y)`!',
  },
  {
    id: 'dist-nyaya-viruddha-vs-badhita',
    trapName: 'Confusing Viruddha (Contradictory Hetu) with Bādhita (Sublated Conclusion)',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    severity: 'Classic',
    confusedPair: 'Viruddha (Reason Itself Proves ¬Sādhya) vs. Bādhita (Conclusion Defeated by Stronger Pramāṇa)',
    whySmartLearnersFallForIt:
      'Both end with a false thesis contradicted by reality.',
    exactDistinction:
      'In *Viruddha* ("Sound is eternal, because it is produced"), the *hetu* ("being produced") has actual *vyāpti* with *non-eternality* (¬sādhya)—the reason itself proves the opposite thesis! In *Bādhita* ("Fire is cold, because it is a substance"), "being a substance" does NOT prove "not-cold" (water is a cold substance); rather, the conclusion "fire is cold" is directly refuted by tactile perception (*pratyakṣa*).',
    primarySourceDisproof:
      'Gautama, Nyāya Sūtra 1.2.6–9; Annambhaṭṭa, Tarkasaṃgraha §51 & §55.',
    quickDiagnosticTest:
      'Ask: Does the *hetu itself* strictly entail `¬Sādhya`? Yes = *Viruddha*; No (a stronger *pramāṇa* defeats the thesis directly) = *Bādhita*.',
    argueToExposeIt:
      'Compare "Fire is cold because substance" (*Bādhita*: substancehood entails neither hot nor cold, yet touching fire refutes coldness) against "Sound is eternal because produced" (*Viruddha*: production strictly entails non-eternality).',
  },
  {
    id: 'dist-dharmakirti-karya-direction',
    trapName: 'Reversing Dharmakīrti’s Kārya-Hetu (Cause → Effect vs. Effect → Cause)',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    severity: 'Subtle',
    confusedPair: 'Inferring Necessary Cause from Observed Effect (Valid) vs. Inferring Future Effect from Cause (Fallible)',
    whySmartLearnersFallForIt:
      'Modern causal science focuses heavily on predicting effects from causes.',
    exactDistinction:
      'In Dharmakīrti’s *kārya-hetu*, inferring the cause from its specific effect ("Fire from smoke") is deductively grounded because smoke cannot arise without fire; inferring effect from cause ("Smoke from fire") fails whenever an auxiliary condition (*sahakāri-pratyaya*, like wet fuel or wind-absence) is missing—matching Nyāya’s *upādhi* test!',
    primarySourceDisproof:
      'Dharmakīrti, Nyāyabindu II.13–14 & Hetubindu; Jonardon Ganeri, Indian Logic (2001).',
    quickDiagnosticTest:
      'Check red-hot iron ball or dry-fuel electric heater: cause (fire/heat) exists *without* effect (smoke)!',
    argueToExposeIt:
      'Point out that in Buddhist causal theory, an effect guarantees its complete causal complex has *already* operated, whereas an isolated cause can still be blocked before producing its effect.',
  },
  {
    id: 'dist-catuskoti-vs-syadvada',
    trapName: 'Collapsing Nāgārjuna’s Catuṣkoṭi into Jaina Syādvāda',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    severity: 'Lethal',
    confusedPair: 'Madhyamaka Prasajya Fourfold Negation vs. Jaina Standpoint-Realist Saptabhaṅgī',
    whySmartLearnersFallForIt:
      'Both use non-classical fourfold/multi-fold combinations ("is," "is not," "both," "neither/inexpressible") in Sanskrit dialectics.',
    exactDistinction:
      'Jaina *Syādvāda* is *affirmative perspectival realism*: objects genuinely possess manifold conflicting determinations relative to distinct *nayas* ("exists as clay, doesn’t exist as gold"), yielding 7 valid partial assertions. Nāgārjuna’s *Catuṣkoṭi* (especially MMK 22.11) uses *non-implicative prasajya negation* to reject ALL four positions regarding an intrinsically existent entity (*svabhāva*), dissolving essentialism completely.',
    primarySourceDisproof:
      'Nāgārjuna, Mūlamadhyamakakārikā 22.11 vs. Mallavādin / Kundakunda; B. K. Matilal, Logic, Language and Reality (1985).',
    quickDiagnosticTest:
      'Ask: Does the system affirm that things possess rich intrinsic real properties from multiple angles? Yes = Jaina *Syādvāda*; No (emptiness of *svabhāva*) = Madhyamaka *Catuṣkoṭi*.',
    argueToExposeIt:
      'In classical Indian debates, Jains explicitly criticized Madhyamaka emptiness as one-sided *ekānta*, while Buddhists mocked Jaina *saptabhaṅgī* for reifying conflicting attributes in a single substance!',
  },
  {
    id: 'dist-quine-change-subject-holism',
    trapName: 'Overreading Quine’s "Change of Subject" as Absolute Logical Dogmatism',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    severity: 'Subtle',
    confusedPair: 'Meaning-Constitutive Quine (Philosophy of Logic, 1970) vs. Holistic Quine ("Two Dogmas", 1951)',
    whySmartLearnersFallForIt:
      'Quine’s punchy slogan "change of logic, change of subject" sounds like classical logic is completely untouchable.',
    exactDistinction:
      'Even in *Philosophy of Logic* (Ch. 6) and *Two Dogmas*, Quine remained a holistic *anti-exceptionalist* who explicitly admitted logic sits near the center of our web of belief—revisable in principle (e.g., under quantum mechanics pressure!) if doing so maximized overall theoretical simplicity, though he thought classical logic’s simplicity made deviance unmotivated.',
    primarySourceDisproof:
      'W. V. O. Quine, "Two Dogmas of Empiricism" (1951, §6) & Philosophy of Logic (1970, pp. 80–86); Ole Hjortland (2017).',
    quickDiagnosticTest:
      'Contrast Quine’s semantic charge ("you redefined negation") with his epistemological holism ("no statement, not even excluded middle, is immune from revision").',
    argueToExposeIt:
      'Quote "Two Dogmas": Quine himself literally wrote that "revision even of the logical law of the excluded middle has been proposed as a means of simplifying quantum mechanics"!',
  },
  {
    id: 'dist-gangesha-kevalanvayi-existence',
    trapName: 'Assuming Universal Quantifiers Work Identically in Nyāya and Frege on Empty Negations',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    severity: 'Lethal',
    confusedPair: 'Fregean Boolean `∀x(Kx → Nx)` vs. Navya-Nyāya Absences Requiring Instantiated Counterpositives',
    whySmartLearnersFallForIt:
      'In modern FOL, `∀x(Kx → Nx)` translates cleanly as `¬∃x(Kx ∧ ¬Nx)` even if `¬Nx` is empty.',
    exactDistinction:
      'Navya-Nyāya is a *realist property-locus ontology*, NOT abstract set theory: an absence (*abhāva*) is real ONLY if its counterpositive (*pratiyogin*) is actually instantiated somewhere or its locus of absence exists! Thus defining *vyāpti* via "absence of sādhya" collapses on universally omnipresent (*kevalānvayī*) properties like *knowability*, forcing Gaṅgeśa’s positive *Siddhāntalakṣaṇa*.',
    primarySourceDisproof:
      'Gaṅgeśa, Tattvacintāmaṇi (Vyāptipañcaka & Siddhāntalakṣaṇa); Sibajiban Bhattacharyya (1987).',
    quickDiagnosticTest:
      'Try instantiating "non-knowable thing" inside Nyāya ontology: since every real entity (*padārtha*) is knowable, `prameyatvābhāva` is *aprasiddha* (unexemplified)!',
    argueToExposeIt:
      'Compare Gaṅgeśa’s ban on unexemplified negations to Kant/Russell’s empty-domain worries—both reveal how ontology constrains logical syntax!',
  },
];
