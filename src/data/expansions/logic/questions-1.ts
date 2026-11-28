import type { ExamQuestion } from '../../../types/philosophy.ts';
import { LOGIC_SUBFIELD_NAMES } from './concepts.ts';

export const questionsPart1: ExamQuestion[] = [
  // =========================================================================
  // SET II: Q51–Q100 (10 Basic, 13 Intermediate, 14 Advanced, 13 Expert)
  // =========================================================================
  // BASIC (Q51–Q60)
  {
    id: 'log-q51',
    number: 51,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Stoic Indemonstrables (Third Schema)',
    sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism II.158; Diogenes Laertius VII.80',
    stem: 'Which inference correctly instantiates Chrysippus’s Third Stoic Indemonstrable (anapodeiktos)?',
    options: [
      'Either it is day or it is night; it is day; therefore it is not night',
      'Not both (it is day and it is night); it is day; therefore it is not night',
      'If it is day, it is light; it is not light; therefore it is not day',
      'Either it is day or it is night; it is not day; therefore it is night',
    ],
    correctIndex: 1,
    correctExplanation:
      'The Third Stoic Indemonstrable negates a conjunction ("Not both P and Q"), affirms the first conjunct ("P"), and concludes the negation of the second ("not-Q")—functioning as Modus Ponendo Tollens from a negated conjunction.',
    teachingTakeaway:
      'Stoic Indemonstrables 1–5 are: (1) MP, (2) MT, (3) ¬(A∧B), A ⊢ ¬B, (4) A⊕B, A ⊢ ¬B, and (5) A⊕B, ¬A ⊢ B.',
    distractorAnalysis: {
      0: {
        trapName: 'Fourth Indemonstrable Swap',
        whyTempting: 'Both conclude ¬Q from affirming P.',
        refutation: 'That uses exclusive disjunction (Fourth Indemonstrable), not negated conjunction (Third).',
      },
      2: {
        trapName: 'Second Indemonstrable Swap',
        whyTempting: 'Uses negation cleanly.',
        refutation: 'Denying the consequent of a conditional is the Second Stoic Indemonstrable (Modus Tollens).',
      },
      3: {
        trapName: 'Fifth Indemonstrable Swap',
        whyTempting: 'Classic Stoic disjunctive syllogism.',
        refutation: 'From exclusive disjunction and ¬P inferring Q is the Fifth Indemonstrable.',
      },
    },
  },
  {
    id: 'log-q52',
    number: 52,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Sheffer Stroke & Functional Completeness',
    sourceAnchor: 'Henry M. Sheffer, "A Set of Five Independent Postulates for Boolean Algebras" (TAMS, 1913)',
    stem: 'Why is the connective set {∧, ∨, →, ↔} NOT truth-functionally complete, whereas the single Sheffer stroke {|} (NAND) IS complete?',
    options: [
      'Because {∧, ∨, →, ↔} omits biconditional transitivity across three variables',
      'Because the Sheffer stroke operates on three truth values rather than two',
      'Because {∧, ∨, →, ↔} can express Disjunctive Normal Form only for even numbers of atoms',
      'Because every formula built from {∧, ∨, →, ↔} evaluates to True when all atomic propositions are assigned True, making ¬P impossible to express, whereas P | P equals ¬P and generates all Boolean functions',
    ],
    correctIndex: 3,
    correctExplanation:
      'Every operator in {∧, ∨, →, ↔} outputs True when all inputs are True (truth-preserving closure under Emil Post’s clone criteria), so no combination can compute ¬P when P = True. By contrast, P | P = ¬(P ∧ P) = ¬P, and (P | Q) | (P | Q) = P ∧ Q, yielding {¬, ∧} and full completeness.',
    teachingTakeaway:
      'Test completeness against True-in/True-out closure in seconds: without negation (or NAND/NOR), you can never output False on an all-True row.',
    distractorAnalysis: {
      0: {
        trapName: 'Algebraic Property Confusion',
        whyTempting: 'Mentions a complex structural property.',
        refutation: 'Biconditional transitivity holds normally in classical logic and doesn’t govern completeness.',
      },
      1: {
        trapName: 'Arity vs. Value Count Mix-up',
        whyTempting: 'Confuses binary Boolean stroke with 3-valued logics.',
        refutation: 'The Sheffer stroke is strictly two-valued Boolean NAND: ¬(P ∧ Q).',
      },
      2: {
        trapName: 'Parity Fabrication',
        whyTempting: 'DNF is genuinely linked to completeness.',
        refutation: 'The failure holds even for a single variable (n = 1): ¬P cannot be built from {∧, ∨, →, ↔}.',
      },
    },
  },
  {
    id: 'log-q53',
    number: 53,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Boolean Square of Opposition',
    sourceAnchor: 'Modern Predicate Logic vs. Boethius’s Square',
    stem: 'Which inference relation on the Traditional Square of Opposition remains unconditionally valid on the Modern Boolean (FOL) Square without assuming non-empty subject classes?',
    options: [
      'Contradictories: A ("All S are P") and O ("Some S are not P") always have opposite truth values, as do E and I',
      'Subalternation: "All S are P" entails "Some S are P"',
      'Contrariety: "All S are P" and "No S are P" can never both be true',
      'Subcontrariety: "Some S are P" and "Some S are not P" can never both be false',
    ],
    correctIndex: 0,
    correctExplanation:
      'In modern FOL, A is ∀x(Sx → Px) and O is ∃x(Sx ∧ ¬Px), which are exact logical negations of one another regardless of whether S is empty! Likewise E (¬∃x(Sx ∧ Px)) and I (∃x(Sx ∧ Px)) remain strict contradictories. All vertical and horizontal relations fail when S is empty.',
    teachingTakeaway:
      'When S = "unicorn," both A and E are vacuously true and both I and O are false—destroying everything on the Square except the two diagonals.',
    distractorAnalysis: {
      1: {
        trapName: 'Existential Import Carryover',
        whyTempting: 'Works for almost every non-empty everyday predicate.',
        refutation: 'If S is empty, "All unicorns fly" is vacuously true while "Some unicorns fly" is false.',
      },
      2: {
        trapName: 'Empty-Class Blindness',
        whyTempting: '"All S are P" and "No S are P" sound mutually exclusive.',
        refutation: 'When zero S exist, both ∀x(Sx → Px) and ∀x(Sx → ¬Px) evaluate vacuously to True!',
      },
      3: {
        trapName: 'Particular Default Trap',
        whyTempting: 'Sounds like one of "some are" or "some aren’t" must hold.',
        refutation: 'Both particular claims assert ∃x Sx, so both become false when S has zero members.',
      },
    },
  },
  {
    id: 'log-q54',
    number: 54,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Categorical Term Distribution',
    sourceAnchor: 'Aristotle, Prior Analytics I.4; Traditional Syllogistic',
    stem: 'Why is the categorical syllogism "All sharks are fish; All salmon are fish; therefore All salmon are sharks" (Figure 2, AAA-2) invalid?',
    options: [
      'Because it violates the rule against drawing a universal conclusion from two universal premises',
      'Because "sharks" is illicitly distributed in the minor premise',
      'Because the middle term ("fish") appears in the predicate of both A-propositions and is therefore undistributed in both premises',
      'Because Aristotelian logic forbids aquatic biological categories',
    ],
    correctIndex: 2,
    correctExplanation:
      'In an A-proposition ("All S are P"), ONLY the subject S is distributed (the predicate P is undistributed). Because "fish" sits in the predicate position of both "All sharks are fish" and "All salmon are fish," it is never distributed—committing the Fallacy of the Undistributed Middle.',
    teachingTakeaway:
      'Check A/E/I/O distribution immediately: A = Subject, E = Both, I = Neither, O = Predicate. Any valid syllogism distributes M at least once.',
    distractorAnalysis: {
      0: {
        trapName: 'Inverted Syllogism Rule',
        whyTempting: 'Barbara (AAA-1) draws a universal conclusion from two universals.',
        refutation: 'Two universal premises CAN yield a valid universal conclusion (Barbara); the ban is on drawing a *particular* conclusion from two universals without existential import.',
      },
      1: {
        trapName: 'Illicit Major / Minor Misidentification',
        whyTempting: 'Illicit Major and Minor are real syllogistic fallacies.',
        refutation: '"Sharks" is the major term (predicate of conclusion) and isn’t even in the minor premise, nor is it distributed in the conclusion.',
      },
      3: {
        trapName: 'Irrelevant Absurdity',
        whyTempting: 'None.',
        refutation: 'Validity turns strictly on categorical structure and distribution, independent of subject matter.',
      },
    },
  },
  {
    id: 'log-q55',
    number: 55,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Carroll’s Tortoise & Inference Rules',
    sourceAnchor: 'Lewis Carroll, "What the Tortoise Said to Achilles" (Mind, 1895)',
    stem: 'Suppose an arguer accepts premises P and (P → Q) yet refuses to accept Q until we write down an extra premise R: "(P ∧ (P → Q)) → Q." What does Lewis Carroll’s dialogue show happens next?',
    options: [
      'Once R is written down, Modus Ponens ceases to exist as a valid rule',
      'Adding R merely creates a longer premise set without supplying the operational rule needed to detach Q, initiating an infinite regress of premises R, S, T...',
      'The argument immediately becomes sound because R is a tautology',
      'The Tortoise is forced to accept Q by De Morgan’s Laws',
    ],
    correctIndex: 1,
    correctExplanation:
      'Writing down a conditional principle as another premise still leaves an unbridged gap between holding premises true and actively drawing the conclusion. Without a primitive rule of inference (Modus Ponens) operating *on* premises rather than sitting *among* them, the regress never ends.',
    teachingTakeaway:
      'Never collapse inference rules into premises: premises state facts, while rules authorize deductive movement.',
    distractorAnalysis: {
      0: {
        trapName: 'Rule Elimination Error',
        whyTempting: 'Sounds like R replaces Modus Ponens.',
        refutation: 'Modus Ponens remains completely valid and indispensable—which is why trying to replace it with R fails.',
      },
      2: {
        trapName: 'Soundness Confusion',
        whyTempting: 'R genuinely IS a classical tautology.',
        refutation: 'Even though R is a tautology, adding tautological premises never forces someone who refuses to apply Modus Ponens to detach Q.',
      },
      3: {
        trapName: 'Rule Swap',
        whyTempting: 'Cites another familiar propositional equivalence.',
        refutation: 'De Morgan’s Laws are likewise useless without an inference rule permitting substitution or detachment.',
      },
    },
  },
  {
    id: 'log-q56',
    number: 56,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Nyāya Hetvābhāsa: Āśrayāsiddha',
    sourceAnchor: 'Annambhaṭṭa, Tarkasaṃgraha §53; Gautama, Nyāya Sūtra 1.2.8',
    stem: 'Which Nyāya fallacy of the reason (*hetvābhāsa*) is illustrated by the stock example: "The sky-lotus (*khapuṣpa*) is fragrant, because it is a lotus, like a lotus in a pond"?',
    options: [
      'Āśrayāsiddha (locus-unestablished): the subject (*pakṣa*, the sky-lotus) itself does not exist, so the reason cannot reside in it',
      'Bādhita (sublated by perception)',
      'Asādhāraṇa savyabhicāra (uncommon/too narrow reason)',
      'Satpratipakṣa (counterbalanced by an equally strong argument)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nyāya divides *asiddha* (unestablished reason) into three sub-types: *āśrayāsiddha* (the subject/substratum itself is unreal, like a sky-lotus or hare’s horn), *svarūpāsiddha* (the subject exists yet the reason is absent from it, e.g., "sound is eternal because visible"), and *vyāpyatvāsiddha* (vitiated concomitance).',
    teachingTakeaway:
      'When the *pakṣa* itself is fictional or non-existent ("sky-lotus"), *pakṣadharmatā* fails right at step one via *āśrayāsiddha*.',
    distractorAnalysis: {
      1: {
        trapName: 'Wrong Hetvābhāsa Family',
        whyTempting: 'Bādhita defeats an empirical impossibility ("fire is cold").',
        refutation: 'In *bādhita* the subject (fire) genuinely exists and is perceived as hot; here the subject (sky-lotus) fails to exist altogether.',
      },
      2: {
        trapName: 'Over-Narrow Error',
        whyTempting: 'Both involve *trairūpya* breakdown.',
        refutation: 'Being a lotus occurs widely in ponds (*sapakṣa*), so it isn’t uniquely narrow (*asādhāraṇa*); the subject simply lacks an existing locus.',
      },
      3: {
        trapName: 'Counterbalance Swap',
        whyTempting: 'Canonical Nyāya fallacy name.',
        refutation: '*Satpratipakṣa* requires a rival valid-looking inference proving the negation of the *sādhya*, not a non-existent subject.',
      },
    },
  },
  {
    id: 'log-q57',
    number: 57,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Nyāya Hetvābhāsa: Viruddha vs. Bādhita',
    sourceAnchor: 'Gautama, Nyāya Sūtra 1.2.6 & 1.2.9; Tarkasaṃgraha §51, §55',
    stem: 'In Nyāya logic, why is "Sound is eternal, because it is produced" classified as *viruddha* (contradictory reason) rather than *bādhita* (sublated conclusion)?',
    options: [
      'Because "being produced" is absent from all pots and cloths',
      'Because tactile perception directly feels sound as temporary',
      'Because the reason ("being produced") has invariable concomitance (*vyāpti*) with the *opposite* of the target property (non-eternality), actively proving ¬sādhya',
      'Because the subject ("sound") does not exist anywhere',
    ],
    correctIndex: 2,
    correctExplanation:
      'A *viruddha* hetu backfires logically: everything produced (pots, cloths, jars) is non-eternal, so the cited reason establishes the exact opposite of what the arguer set out to prove. By contrast, *bādhita* ("Fire is cold, because it is a substance") cites a neutral reason defeated externally by perception.',
    teachingTakeaway:
      '*Viruddha* = your own chosen witness proves the opponent’s case; *Bādhita* = stronger direct evidence (like perception) overrides your thesis.',
    distractorAnalysis: {
      0: {
        trapName: 'Svarūpa Confusion',
        whyTempting: 'Talks about pots and cloths.',
        refutation: 'Pots and cloths ARE produced—that is precisely why production entails non-eternality!',
      },
      1: {
        trapName: 'Sensory Sublation Confusion',
        whyTempting: 'Confuses *viruddha* with *bādhita*.',
        refutation: 'Even if perception didn’t directly touch eternity, the reason "being produced" itself logically proves non-eternality.',
      },
      3: {
        trapName: 'Āśrayāsiddha Swap',
        whyTempting: 'Another fallacy type.',
        refutation: 'Sound exists for both Nyāya and Mīmāṃsā debaters; only the *vyāpti* points the wrong way.',
      },
    },
  },
  {
    id: 'log-q58',
    number: 58,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Disjunctive Normal Form (DNF)',
    sourceAnchor: 'Boolean Algebra & Propositional Syntax',
    stem: 'What does it mean for a classical propositional formula to be in Disjunctive Normal Form (DNF)?',
    options: [
      'It is written using only the conditional → and negation ¬',
      'It is a conjunction of clauses, where each clause is a disjunction of literals',
      'Every variable appears inside an existential quantifier at the front',
      'It is a disjunction of conjunctions of literals (atomic propositions or negated atoms), directly reading off the True rows of its truth table',
    ],
    correctIndex: 3,
    correctExplanation:
      'In DNF (an OR of ANDs, e.g., `(P ∧ ¬Q) ∨ (¬P ∧ Q)` for exclusive OR), each conjunctive term corresponds to a row where the formula evaluates to True, proving constructively that `{¬, ∧, ∨}` expresses every Boolean truth function.',
    teachingTakeaway:
      'DNF = OR of ANDs (True rows); CNF = AND of ORs (False rows via De Morgan negation).',
    distractorAnalysis: {
      0: {
        trapName: 'Implicational Basis Confusion',
        whyTempting: '{¬, →} is indeed functionally complete.',
        refutation: 'Normal forms standardize formulas into layered conjunctions and disjunctions of literals, not conditionals.',
      },
      1: {
        trapName: 'CNF Swap',
        whyTempting: 'CNF and DNF are dual mirror forms.',
        refutation: 'A conjunction of disjunctions is Conjunctive Normal Form (CNF), the exact dual of DNF.',
      },
      2: {
        trapName: 'Prenex Normal Form Mix-up',
        whyTempting: 'Prenex form belongs to First-Order Logic.',
        refutation: 'Propositional logic has no quantifiers; putting quantifiers at the front defines FOL Prenex Normal Form.',
      },
    },
  },
  {
    id: 'log-q59',
    number: 59,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Conditional Equivalence & Biconditional',
    sourceAnchor: 'Classical Propositional Semantics',
    stem: 'Which formula is NOT logically equivalent to the material conditional `P → Q`?',
    options: [
      '`¬P ∨ Q`',
      '`¬Q → ¬P`',
      '`¬P → ¬Q`',
      '`¬(P ∧ ¬Q)`',
    ],
    correctIndex: 2,
    correctExplanation:
      '`¬P → ¬Q` is the *inverse* of `P → Q` (equivalent to the converse `Q → P`), which evaluates to False when `P = False` and `Q = True`—whereas `P → Q` is True on that row! The other three options all preserve the exact truth table of `P → Q`.',
    teachingTakeaway:
      'Contrapositive (`¬Q → ¬P`) preserves equivalence; Inverse (`¬P → ¬Q`) and Converse (`Q → P`) are equivalent to EACH OTHER, not to `P → Q`.',
    distractorAnalysis: {
      0: {
        trapName: 'Disjunctive Definition',
        whyTempting: 'No arrow sign appears.',
        refutation: '`¬P ∨ Q` is literally the standard truth-functional definition of `P → Q`.',
      },
      1: {
        trapName: 'Contrapositive Check',
        whyTempting: 'Contains negations and reversed order.',
        refutation: 'Contraposition (`¬Q → ¬P`) is always classically equivalent to `P → Q`.',
      },
      3: {
        trapName: 'De Morgan Implication',
        whyTempting: 'Looks complex inside negation.',
        refutation: 'By De Morgan, `¬(P ∧ ¬Q)` equals `¬P ∨ Q`, which is identical to `P → Q`.',
      },
    },
  },
  {
    id: 'log-q60',
    number: 60,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Modal Operator Duality',
    sourceAnchor: 'C. I. Lewis; Standard Modal Logic (K)',
    stem: 'In standard modal logic, how are the necessity operator □ ("necessarily") and possibility operator ◇ ("possibly") interdefinable via negation?',
    options: [
      '`◇φ` is equivalent to `¬□¬φ` ("it is not necessary that not-φ"), and `□φ` is equivalent to `¬◇¬φ`',
      '`◇φ` is equivalent to `¬□φ` ("not necessary that φ")',
      '`◇φ` is equivalent to `□¬φ` ("necessarily not-φ")',
      '`□φ` and `◇φ` cannot be expressed in terms of one another',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just like universal (`∀`) and existential (`∃`) quantifiers across worlds, "at least one accessible world has φ" (`◇φ`) holds iff "not every accessible world has ¬φ" (`¬□¬φ`). Likewise `□φ ≡ ¬◇¬φ`.',
    teachingTakeaway:
      'Modal operators behave like hidden quantifiers over worlds: `□` = ∀, `◇` = ∃, so `◇ ≡ ¬□¬` mirrors `∃ ≡ ¬∀¬`.',
    distractorAnalysis: {
      1: {
        trapName: 'Dropped Inner Negation',
        whyTempting: 'Feels like "possible" contrasts with "necessary."',
        refutation: 'If `φ` is necessary, `φ` IS possible (`□φ → ◇φ` in D/T), whereas `¬□φ` is false when `φ` is necessary!',
      },
      2: {
        trapName: 'Impossibility Error',
        whyTempting: 'Places negation inside.',
        refutation: '`□¬φ` means "necessarily not-φ" (`φ` is IMPOSSIBLE: `¬◇φ`), the exact opposite of `◇φ`.',
      },
      3: {
        trapName: 'Independence Assumption',
        whyTempting: 'Some intuitionistic modal logics separate □ and ◇.',
        refutation: 'In standard classical modal logic, □ and ◇ are strictly interdefinable duals via negation.',
      },
    },
  },

  // INTERMEDIATE (Q61–Q73)
  {
    id: 'log-q61',
    number: 61,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Natural Deduction vs. Hilbert Deduction Theorem',
    sourceAnchor: 'Stanisław Jaśkowski (1934); Gerhard Gentzen (1934–35); Hilbert & Ackermann (1928)',
    stem: 'How does proving `⊢ P → P` fundamentally differ between a Hilbert-style axiomatic system and Gentzen’s Natural Deduction?',
    options: [
      'Hilbert systems reject `P → P` as a theorem, whereas Natural Deduction accepts it',
      'Natural Deduction uses three axioms to prove `P → P`, whereas Hilbert systems assume `P` in one step',
      'Both systems prove `P → P` identically in one line using only Modus Ponens',
      'Natural Deduction proves `⊢ P → P` in two lines by temporarily assuming `P` and discharging it via `→`-Introduction, whereas a Hilbert system has no assumption-discharge rule and must derive `P → P` from dense axiom schemas (using the Deduction Theorem only as a metatheorem)',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Natural Deduction, you assume `[P]¹`, immediately apply `→I` to discharge `[P]¹`, and get `P → P`. In a Hilbert system (with axioms like `A → (B → A)` and `(A → (B → C)) → ((A → B) → (A → C))` plus Modus Ponens alone), proving `P → P` takes five intricate substitutions—unless proved externally via the metatheoretic Deduction Theorem.',
    teachingTakeaway:
      'In Hilbert systems, Conditional Proof (`Γ, A ⊢ B ⇒ Γ ⊢ A → B`) is a metatheorem about proofs; in Natural Deduction, it is a primitive rule (`→I`)!',
    distractorAnalysis: {
      0: {
        trapName: 'Theoremhood Error',
        whyTempting: 'Hilbert proofs look roundabout.',
        refutation: 'Every complete Hilbert system for classical propositional logic proves `P → P`.',
      },
      1: {
        trapName: 'Systems Inverted',
        whyTempting: 'Swaps their architectures.',
        refutation: 'Axioms belong to Hilbert systems; temporary assumption discharge belongs to Natural Deduction.',
      },
      2: {
        trapName: 'Rule Overstatement',
        whyTempting: 'MP is shared.',
        refutation: 'Modus Ponens alone without assumptions or axioms cannot prove `P → P` in one line.',
      },
    },
  },
  {
    id: 'log-q62',
    number: 62,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Compactness & Non-Standard Arithmetic',
    sourceAnchor: 'Thoralf Skolem (1934); Kurt Gödel (1930); Boolos, Burgess & Jeffrey',
    stem: 'How is the Compactness Theorem used to prove the existence of *non-standard models* of first-order Peano Arithmetic (PA)?',
    options: [
      'By replacing addition with division inside standard ℕ',
      'By adding a new constant `c` and the infinite set of axioms `{c > 0, c > 1, c > 2, ...}` to PA: every finite subset is satisfied in standard ℕ (picking `c` larger than the finite max), so Compactness guarantees a full model containing an infinite integer `c`',
      'By deleting the induction axioms from PA so models become finite',
      'By proving PA is inconsistent over standard ℕ',
    ],
    correctIndex: 1,
    correctExplanation:
      'Take any finite subset Γ₀ of `PA ∪ {c > n | n ∈ ℕ}`. Γ₀ mentions only finitely many `c > n₁, ..., c > n_k`, so interpreting `c` as `max(n₁, ..., n_k) + 1` satisfies Γ₀ inside ordinary ℕ! By Compactness, the entire infinite set is satisfiable in some model ℳ of PA whose element `c^ℳ` exceeds every standard numeral!',
    teachingTakeaway:
      'This 4-line Compactness proof is the cleanest demonstration that no set of first-order axioms can rule out infinite "non-standard" numbers.',
    distractorAnalysis: {
      0: {
        trapName: 'Signature Alteration Nonsense',
        whyTempting: 'Mentions arithmetic operations.',
        refutation: 'Non-standard models preserve the exact PA signature `{0, S, +, ×}` and satisfy every first-order PA axiom.',
      },
      2: {
        trapName: 'Weakening Error',
        whyTempting: 'Presburger or Q drops axioms.',
        refutation: 'Non-standard models satisfy the ENTIRE infinite first-order induction schema of full PA.',
      },
      3: {
        trapName: 'Inconsistency Error',
        whyTempting: 'None.',
        refutation: 'Compactness assumes ℕ is a consistent model of PA to build non-standard models.',
      },
    },
  },
  {
    id: 'log-q63',
    number: 63,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Elementary Equivalence vs. Isomorphism',
    sourceAnchor: 'Alfred Tarski & Robert Vaught (1957); Georg Cantor',
    stem: 'Consider the strict order of the rational numbers `(ℚ, <)` and the strict order of the real numbers `(ℝ, <)`. Which model-theoretic relation holds between them?',
    options: [
      'They are isomorphic because both satisfy the same first-order sentences',
      'They are neither isomorphic nor elementarily equivalent because ℝ is complete',
      'They are *elementarily equivalent* (`(ℚ, <) ≡ (ℝ, <)`—satisfying the exact same first-order sentences), yet NOT isomorphic because `|ℚ| = ℵ₀ ≠ 2^{ℵ₀} = |ℝ|`',
      'Only `(ℚ, <)` is a dense linear order without endpoints',
    ],
    correctIndex: 2,
    correctExplanation:
      'Cantor proved the first-order theory of Dense Linear Orders without Endpoints (DLO) is ℵ₀-categorical and complete (every two models satisfy the exact same FOL sentences by quantifier elimination / back-and-forth games). Since both `(ℚ, <)` and `(ℝ, <)` are DLOs, they are elementarily equivalent—yet cannot be isomorphic due to different cardinalities!',
    teachingTakeaway:
      'Isomorphism (`≅`) implies Elementary Equivalence (`≡`), never the reverse: FOL cannot see Dedekind completeness or distinguish countable ℚ from uncountable ℝ!',
    distractorAnalysis: {
      0: {
        trapName: 'Cardinality Blindness',
        whyTempting: 'Confuses elementary equivalence with isomorphism.',
        refutation: 'No bijection can map countable ℚ onto uncountable ℝ, so they are strictly non-isomorphic.',
      },
      1: {
        trapName: 'Second-Order Transfer Error',
        whyTempting: 'Dedekind completeness distinguishes ℝ from ℚ in *second-order* logic.',
        refutation: 'Dedekind completeness ("every bounded nonempty subset has a supremum") quantifies over subsets, so it is NOT expressible in first-order logic!',
      },
      3: {
        trapName: 'Order Misunderstanding',
        whyTempting: 'ℚ has "gaps" like √2.',
        refutation: 'Between any two distinct real numbers lies another real number—both ℚ and ℝ are dense linear orders without endpoints.',
      },
    },
  },
  {
    id: 'log-q64',
    number: 64,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Deontic Logic & Seriality (Axiom D)',
    sourceAnchor: 'G. H. von Wright, "Deontic Logic" (Mind, 1951); Saul Kripke (1963)',
    stem: 'Why does Standard Deontic Logic (SDL) replace Axiom T (`□φ → φ`) with Axiom D (`□φ → ◇φ`) on serial Kripke frames?',
    options: [
      'Because what is morally obligatory does NOT always happen in the actual world (rejecting `Oφ → φ` / reflexivity), whereas what is obligatory must at least be *permissible* (`Oφ → Pφ` ≡ `Oφ → ¬O¬φ`, preventing conflicting obligations from trivially making everything forbidden)',
      'Because serial frames force every actual human action to be morally perfect',
      'Because Axiom D entails `φ → Oφ` (everything actual is obligatory)',
      'Because deontic logic drops Axiom K (`O(φ → ψ) → (Oφ → Oψ)`)',
    ],
    correctIndex: 0,
    correctExplanation:
      'In modal ethics, reading `□` as "It is obligatory that" (`O`) immediately falsifies `Oφ → φ` (people break promises!). Replacing reflexivity with *seriality* (`∀w∃v wRv`, every world has at least one ideal deontic alternative) validates Axiom D: `Oφ → ¬O¬φ` ("What is obligatory is permissible / not simultaneously forbidden").',
    teachingTakeaway:
      'D = Seriality (`Oφ → Pφ`): ensures there is always at least one ideal world where all duties are kept—even if our actual world isn’t one of them!',
    distractorAnalysis: {
      1: {
        trapName: 'Utopian Misreading',
        whyTempting: 'Serial frames access ideal worlds.',
        refutation: 'That is Reflexivity (T): seriality says our world looks out to at least one ideal world, NOT that our world *is* ideal.',
      },
      2: {
        trapName: 'Hume’s Is-Ought Collapse',
        whyTempting: 'Reverses `Oφ → φ`.',
        refutation: '`φ → Oφ` commits the extreme Is-Ought collapse (making all actual evils obligatory!).',
      },
      3: {
        trapName: 'Wrong System Property',
        whyTempting: 'Some non-normal deontic logics drop K.',
        refutation: 'Standard Deontic Logic is specifically the normal modal system KD, keeping Axiom K intact.',
      },
    },
  },
  {
    id: 'log-q65',
    number: 65,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Chisholm’s Contrary-to-Duty Paradox',
    sourceAnchor: 'Roderick Chisholm, "Contrary-to-Duty Imperatives and Deontic Logic" (Analysis, 1963)',
    stem: 'What logical problem does Roderick Chisholm’s 1963 Contrary-to-Duty Paradox pose for Standard Deontic Logic (KD)?',
    options: [
      'It proves no human being ever has moral obligations',
      'Four individually consistent commonsense norms—(1) `Oa`, (2) `O(a → t)`, (3) `¬a → O¬t`, and (4) `¬a`—derive both `Ot` and `O¬t` in KD, turning an ordinary broken obligation into deontic contradiction',
      'It shows `O(p ∧ q)` fails to imply `Op` in KD',
      'It proves Axiom D entails `□p → p`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Jones ought to help (`Oa`) and ought to notify if he helps (`O(a → t)`), which by KD Axiom K yields `Ot` ("he ought to notify"). Yet he also has a fallback contrary-to-duty norm: if he doesn’t help (`¬a`), he ought NOT mislead them (`¬a → O¬t`). Since he actually fails to help (`¬a`), MP yields `O¬t`—creating `Ot ∧ O¬t`, inconsistent with Axiom D (`O¬t → ¬Ot`)!',
    teachingTakeaway:
      'Monadic KD collapses primary and fallback duties onto the same ideal worlds—motivating *dyadic* deontic logic `O(B | A)` over ranked world orderings.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Nihilism Overreach',
        whyTempting: 'Sound dramatic.',
        refutation: 'Chisholm shows a *formal defect in monadic KD*, not moral nihilism.',
      },
      2: {
        trapName: 'False Failure Claim',
        whyTempting: 'Other paradoxes (like Good Samaritan) involve conjunction.',
        refutation: '`O(p ∧ q) → Op` IS valid in every normal modal logic KD.',
      },
      3: {
        trapName: 'Axiom Confusion',
        whyTempting: 'Mentions KD axioms.',
        refutation: 'D never entails T; Chisholm’s problem comes from combining K and D with conditional duties.',
      },
    },
  },
  {
    id: 'log-q66',
    number: 66,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Decidable Fragments: Monadic vs. Polyadic FOL',
    sourceAnchor: 'Leopold Löwenheim (1915); Alonzo Church (1936); Boolos, Burgess & Jeffrey',
    stem: 'Which logical fragment IS completely algorithmically decidable—meaning an effective procedure always halts with a YES/NO verdict for validity—contrary to general First-Order Logic?',
    options: [
      'First-Order Peano Arithmetic (with `0, S, +, ×`)',
      'First-Order Logic with a single binary relation symbol `R(x, y)`',
      'Full Second-Order Logic under standard semantics',
      'Monadic First-Order Logic (containing only 1-place unary predicate letters `Px, Qx` and no relation or function symbols)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Löwenheim (1915) proved pure Monadic FOL has the *finite model property* (any satisfiable monadic sentence with `k` predicates is satisfiable in a domain of size at most `2^k`), rendering validity completely decidable! Undecidability arrives as soon as a single binary predicate `R(x, y)` enters (Kalmár 1936).',
    teachingTakeaway:
      'Aristotelian unary term logic stayed inside decidable Monadic FOL; Frege’s binary relations `R(x, y)` unlocked both full mathematics and Church–Turing undecidability!',
    distractorAnalysis: {
      0: {
        trapName: 'Presburger Confusion',
        whyTempting: 'Presburger arithmetic (`+` only) IS decidable.',
        refutation: 'Full PA (`+` and `×`) is undecidable and incomplete (Church/Tarski/Gödel).',
      },
      1: {
        trapName: 'Minimum Undecidable Boundary',
        whyTempting: 'One binary relation looks minimal and tame.',
        refutation: 'Even a single dyadic predicate without identity already suffices to encode Turing machines and render validity undecidable!',
      },
      2: {
        trapName: 'Higher-Order Overreach',
        whyTempting: 'None.',
        refutation: 'Full Second-Order Logic isn’t even recursively enumerable (incomplete), let alone decidable.',
      },
    },
  },
  {
    id: 'log-q67',
    number: 67,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Presburger Arithmetic vs. Robinson Arithmetic Q',
    sourceAnchor: 'Mojżesz Presburger (1929); Tarski, Mostowski & Robinson, Undecidable Theories (1953)',
    stem: 'Why is Presburger Arithmetic (natural numbers with `+`, excluding multiplication `×`) complete and decidable, whereas even weak Robinson Arithmetic Q (which drops induction yet includes both `+` and `×`) is essentially incomplete and undecidable?',
    options: [
      'Because Presburger Arithmetic forbids equality `=`',
      'Because Robinson Q has infinitely many non-computable axioms',
      'Because multiplication alongside addition enables encoding arbitrary finite sequences (via Gödel’s β-function / prime powers) and Diophantine polynomials needed for arithmetization of syntax, whereas `+` alone admits quantifier elimination',
      'Because Presburger Arithmetic has only finitely many natural numbers in its domain',
    ],
    correctIndex: 2,
    correctExplanation:
      'Mojżesz Presburger proved in 1929 that first-order arithmetic with `+` and `0, 1` alone admits quantifier elimination, making it complete, consistent, and decidable. Adding multiplication `×`—even with ZERO induction axioms (the 7 axioms of Robinson Q!)—suffices to represent all recursive functions and trigger Gödel–Rosser incompleteness.',
    teachingTakeaway:
      'Multiplication—not induction!—is the tipping point from decidable arithmetic (Presburger) to essential undecidability (Robinson Q).',
    distractorAnalysis: {
      0: {
        trapName: 'Syntax Misstatement',
        whyTempting: 'Equality adds expressive power in some fragments.',
        refutation: 'Presburger Arithmetic includes full standard identity `=` and `<`.',
      },
      1: {
        trapName: 'Axiom Count Confusion',
        whyTempting: 'PA has an infinite induction schema.',
        refutation: 'Robinson Q is *finitely* axiomatized (only 7 axioms!)—which is precisely why Q proves Church’s undecidability theorem cleanly.',
      },
      3: {
        trapName: 'Domain Error',
        whyTempting: 'Decidable theories sometimes have finite models.',
        refutation: 'Presburger Arithmetic characterizes the infinite additive structure `(ℕ, +)`.',
      },
    },
  },
  {
    id: 'log-q68',
    number: 68,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Intuitionistic Logic: Valid vs. Invalid Schemas',
    sourceAnchor: 'Arend Heyting (1930); Dirk van Dalen, Logic and Structure',
    stem: 'Which of the following formulas is a valid theorem of Intuitionistic Logic (despite Intuitionism’s rejection of Classical Double Negation Elimination)?',
    options: [
      '`P → ¬¬P` (Double Negation Introduction) and `¬¬¬P ↔ ¬P`',
      '`¬¬P → P` (Double Negation Elimination)',
      '`((P → Q) → P) → P` (Peirce’s Law)',
      '`¬(P ∧ Q) → (¬P ∨ ¬Q)` (Constructive De Morgan split)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under BHK, given a proof of `P`, any supposed proof of `¬P` (a method turning `P` into `⊥`) yields `⊥`—so `P → ¬¬P` holds constructively! Similarly `¬¬¬P → ¬P` holds (from `P` get `¬¬P`, contradicting `¬¬¬P`). By contrast, `¬¬P → P`, Peirce’s Law, and `¬(P ∧ Q) → (¬P ∨ ¬Q)` all fail in intuitionistic Kripke models.',
    teachingTakeaway:
      'Three negations always collapse constructively (`¬¬¬P ↔ ¬P`), and `P → ¬¬P` always holds; only dropping two negations (`¬¬P → P`) fails!',
    distractorAnalysis: {
      1: {
        trapName: 'Classical Elimination Trap',
        whyTempting: 'Standard classical equivalence.',
        refutation: 'Refuted on a 2-world Kripke tree `w₀ < w₁` where `P` holds only at `w₁`: `w₀ ⊨ ¬¬P` yet `w₀ ⊭ P`.',
      },
      2: {
        trapName: 'Purely Implicational Classical Axiom',
        whyTempting: 'Peirce’s Law contains no negation signs at all!',
        refutation: 'Wait—remarkably, Peirce’s Law IS classically equivalent to LEM/DNE and fails in intuitionistic logic despite using only `→`!',
      },
      3: {
        trapName: 'De Morgan Asymmetry Trap',
        whyTempting: 'Its converse `(¬P ∨ ¬Q) → ¬(P ∧ Q)` IS intuitionistically valid.',
        refutation: 'Knowing `P ∧ Q` fails doesn’t give a constructive witness deciding *which* of `¬P` or `¬Q` holds.',
      },
    },
  },
  {
    id: 'log-q69',
    number: 69,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Strong Kleene (K₃) vs. Łukasiewicz (Ł₃) Conditional',
    sourceAnchor: 'Jan Łukasiewicz (1920); Stephen C. Kleene (1952)',
    stem: 'How do Strong Kleene logic `K₃` and Łukasiewicz’s 3-valued logic `Ł₃` differ when evaluating `P → P` under the middle indeterminate truth value `P = ½`?',
    options: [
      'Both `K₃` and `Ł₃` evaluate `½ → ½` to `1` (True)',
      'In `K₃`, `½ → ½ = ½` (leaving `K₃` with zero valid tautologies), whereas in `Ł₃`, `½ → ½ = 1` (restoring `P → P` and Contraposition as tautologies)',
      'In `K₃`, `½ → ½ = 1`, whereas in `Ł₃`, `½ → ½ = 0`',
      'Both `K₃` and `Ł₃` designate `{1, ½}` as valid truth values',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because Kleene defines `A → B` identically to `¬A ∨ B` (`max(1−A, B)`), `½ → ½ = max(½, ½) = ½`, so setting all atoms to `½` makes every formula evaluate to `½` (undesignated). Łukasiewicz sets `A →_Ł B = min(1, 1 − A + B)`, yielding `½ →_Ł ½ = 1`, validating `P → P` while still failing `P ∨ ¬P`!',
    teachingTakeaway:
      'Remember `½ → ½`: `½` in K₃ (zero tautologies, preserves regularity); `1` in Ł₃ (saves identity & contraposition, breaks monotonicity).',
    distractorAnalysis: {
      0: {
        trapName: 'Kleene Table Confusion',
        whyTempting: 'Assumes `P → P` holds in every reasonable logic.',
        refutation: 'A famous metalogical theorem of `K₃` is that it has *no valid formulas (tautologies)* at all—only valid inferences like `A ∧ B ⊢ A`!',
      },
      2: {
        trapName: 'Systems Swapped',
        whyTempting: 'Mixes up the two Slavic logicians’ 3-valued tables.',
        refutation: 'Łukasiewicz specifically modified the `(½, ½)` cell to `1` so identity `P → P` would survive.',
      },
      3: {
        trapName: 'LP Designation Confused',
        whyTempting: 'Priest’s LP designates `{1, ½}` on the same Kleene tables.',
        refutation: 'Both `K₃` and `Ł₃` designate strictly `{1}` (True only); designating `{1, ½}` defines LP, not `K₃` or `Ł₃`.',
      },
    },
  },
  {
    id: 'log-q70',
    number: 70,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Truth-Teller vs. Liar Paradox',
    sourceAnchor: 'Saul Kripke (1975); Gupta & Belnap, The Revision Theory of Truth (1993)',
    stem: 'How does the "Truth-Teller" sentence τ ("This very sentence is true") behave differently from the Liar sentence λ ("This very sentence is false")?',
    options: [
      'The Truth-Teller is strictly true in all Kripke fixed points and classical models',
      'The Truth-Teller immediately derives a contradiction `τ ↔ ¬τ` in classical logic',
      'The Truth-Teller is equivalent to Gödel’s consistency sentence `Con(PA)`',
      'The Truth-Teller is *consistent* with being assigned either True or False (generating multiple fixed points in Kripke’s semantics and freezing at whatever initial value is guessed in Revision Theory), yet remains ungrounded/unstable across assignments',
    ],
    correctIndex: 3,
    correctExplanation:
      'Because `τ ↔ Tr(⌜τ⌝)` imposes no contradiction whether τ is True or False, classical logic allows both models! In Kripke’s minimal (grounded) fixed point, τ sits in the gap (neither true nor false, because its truth isn’t grounded in non-semantic facts), while *maximal* fixed points can consistently declare τ True OR consistently declare τ False. In Revision Theory, τ freezes forever at its starting guess `H₀` rather than oscillating like λ.',
    teachingTakeaway:
      'Liar = *inconsistent* (`λ ↔ ¬λ`, zero classical solutions); Truth-Teller = *underdetermined/ungrounded* (`τ ↔ τ`, two classical solutions yet no factual ground).',
    distractorAnalysis: {
      0: {
        trapName: 'Minimal Fixed-Point Oversight',
        whyTempting: 'Calling τ "true" feels harmless.',
        refutation: 'Kripke’s minimal fixed point leaves τ gappy/ungrounded, and another valid fixed point assigns τ False!',
      },
      1: {
        trapName: 'Liar Over-Generalization',
        whyTempting: 'Both are self-referential truth sentences.',
        refutation: 'No negation appears in τ (`τ ↔ τ`), so τ never produces a logical contradiction.',
      },
      2: {
        trapName: 'Henkin vs. Gödel Mix-up',
        whyTempting: 'Henkin’s arithmetic sentence ("I am provable") *is* settled by Löb’s Theorem!',
        refutation: 'Remarkably, arithmetic *provability* ("I am provable") IS uniquely forced true (Löb!), whereas semantic *truth* ("I am true") remains underdetermined!',
      },
    },
  },
  {
    id: 'log-q71',
    number: 71,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Upādhi Formal Criteria',
    sourceAnchor: 'Udayana, Nyāyakusumāñjali; Gaṅgeśa, Tattvacintāmaṇi (Upādhivāda)',
    stem: 'In Nyāya inference testing, what are the two exact logical conditions defining a property U as an *upādhi* (vitiating condition) refuting the purported *vyāpti* "wherever Hetu H, there Sādhya S"?',
    options: [
      'U must pervade the hetu (`∀x(Hx → Ux)`) and fail to pervade the sādhya (`∃x(Sx ∧ ¬Ux)`)',
      'U must be absent from both the hetu and the sādhya completely',
      'U must pervade the sādhya (*sādhyavyāpakatva*: `∀x(Sx → Ux)`) AND fail to pervade the hetu (*sādhanāvyāpakatva*: `∃x(Hx ∧ ¬Ux)`)',
      'U must be identical in extension to the subject (*pakṣa*)',
    ],
    correctIndex: 2,
    correctExplanation:
      'Because `∀x(Sx → Ux)` holds, any counterexample exhibiting H without U (`∃x(Hx ∧ ¬Ux)`) MUST also lack S (by Modus Tollens on `Sx → Ux`)—proving `H` occurs without `S` and invalidating `H → S`! For example, wet fuel (`U`) pervades all smoke (`S`) yet fails to pervade all fire (`H`, e.g., red-hot iron ball).',
    teachingTakeaway:
      'Upādhi = `S → U` (pervades target) + `∃(H ∧ ¬U)` (misses part of reason). Memorize the direction so you never flip S and H!',
    distractorAnalysis: {
      0: {
        trapName: 'Sādhya-Hetu Direction Swap',
        whyTempting: 'Easy to invert *sādhya* and *sādhana* (*hetu*).',
        refutation: 'If `H → U` held and `S → U` failed, there would be instances of `S` without `H` (e.g., all horses are mammals, whales are mammals not horses), which leaves "all horses are mammals" (`H → S`) completely unrefuted!',
      },
      1: {
        trapName: 'Total Separation Error',
        whyTempting: 'Sounds like *vipakṣa*.',
        refutation: 'An *upādhi* must cover *every* instance of the sādhya (e.g., all smoke has wet fuel).',
      },
      3: {
        trapName: 'Pakṣa Identity Error',
        whyTempting: 'None.',
        refutation: 'An *upādhi* is a general conditioning property, not the particular hill or subject.',
      },
    },
  },
  {
    id: 'log-q72',
    number: 72,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Dharmakīrti’s Anupalabdhi Constraint',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu II.16–30',
    stem: 'According to Dharmakīrti, when does *anupalabdhi* (non-perception) validly establish the absence of an object (e.g., "There is no jar on this floor")?',
    options: [
      'Only when the object is *capable of being perceived* under the present observational conditions (*upalabdhi-lakṣaṇa-prāpta*, i.e., bright light, unobstructed sight, functioning senses), so non-apprehension entails non-existence there',
      'Whenever an unseen object lies beyond the horizon or outside sensory range',
      'Only when confirmed by Vedic scripture (*śabda*)',
      'Whenever the speaker closes their eyes and fails to see the room',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmakīrti carefully prevents reckless arguments from ignorance: non-perception proves absence ONLY of a *perceptible* entity whose sufficient observational conditions are satisfied (*dṛśyānupalabdhi*). You cannot use *anupalabdhi* to deny imperceptible objects (*adṛśya*), distant galaxies, or unobservable subatomic entities.',
    teachingTakeaway:
      '*Anupalabdhi* is NOT the informal fallacy of ignorance ("unseen ⇒ non-existent"); it requires counterfactual observability ("if a jar were here under these bright conditions, I would see it!").',
    distractorAnalysis: {
      1: {
        trapName: 'Ad Ignorantiam Fallacy',
        whyTempting: 'Confuses empirical invisibility with absence.',
        refutation: 'Dharmakīrti explicitly excludes *viprakṛṣṭa* (spatially/sensorially inaccessible) objects from *anupalabdhi*.',
      },
      2: {
        trapName: 'Nyāya/Mīmāṃsā Borrowing Error',
        whyTempting: 'Mīmāṃsā invokes *anupalabdhi* as a separate *pramāṇa* (*abhāva*), and defends *śabda*.',
        refutation: 'Dharmakīrti folds *anupalabdhi* into *anumāna* (inference) and rejects Vedic *śabda* as a separate *pramāṇa*!',
      },
      3: {
        trapName: 'Observational Failure',
        whyTempting: 'Literal "not perceiving."',
        refutation: 'Closed eyes violate *upalabdhi-lakṣaṇa-prāpta* (conditions sufficient for perception).',
      },
    },
  },
  {
    id: 'log-q73',
    number: 73,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Indicative vs. Subjunctive Conditionals (Adams Pair)',
    sourceAnchor: 'Ernest Adams, "Subjunctive and Indicative Conditionals" (Foundations of Language, 1970)',
    stem: 'What semantic contrast is illustrated by Ernest Adams’s famous Kennedy/Oswald pair: (I) "If Oswald didn’t kill Kennedy, someone else did" versus (S) "If Oswald hadn’t killed Kennedy, someone else would have"?',
    options: [
      'Both sentences are false in classical logic because Oswald actually killed Kennedy',
      'Sentence (I) is an *indicative* conditional plausibly judged TRUE (holding fixed our knowledge that Kennedy was assassinated), whereas Sentence (S) is a *subjunctive counterfactual* plausibly judged FALSE (evaluating closest worlds where Oswald did not shoot)',
      'Sentence (S) is material implication while (I) is strict implication',
      'Both (I) and (S) evaluate identically across all Lewis similarity spheres',
    ],
    correctIndex: 1,
    correctExplanation:
      'Adams’s minimal pair proves indicatives and subjunctives cannot share the same truth conditions. When assessing the indicative (I), you update your current historical knowledge (Kennedy definitely died by gunfire!) with "not Oswald" and infer a second shooter. When assessing the counterfactual (S), you rewind history to closest worlds without Oswald’s shot—where Kennedy survives unless a backup conspiracy existed!',
    teachingTakeaway:
      'Indicative ("didn’t") keeps actual post-event outcomes fixed; Subjunctive counterfactual ("hadn’t") branches back prior to the antecedent event.',
    distractorAnalysis: {
      0: {
        trapName: 'Vacuous Material Reversal',
        whyTempting: 'Material conditional cares only about truth of ¬O.',
        refutation: 'In material logic, since "Oswald didn’t kill Kennedy" is FALSE, BOTH `¬O ⊃ E` would actually evaluate vacuously to TRUE—missing the stark difference between (I) and (S) completely!',
      },
      2: {
        trapName: 'Operator Swap',
        whyTempting: 'Uses textbook conditional names.',
        refutation: 'Counterfactuals are *variably strict* (Lewis), NOT strict implication, and indicatives are distinct from material implication.',
      },
      3: {
        trapName: 'Spheres Collapse',
        whyTempting: 'Stalnaker tried unifying indicatives and counterfactuals via context.',
        refutation: 'Even Stalnaker distinguishes epistemic context selection for (I) from historical/causal closeness spheres for (S)—their truth verdicts split dramatically here.',
      },
    },
  },

  // ADVANCED (Q74–Q75 start here; Q76–Q87 continue in next append)
  {
    id: 'log-q74',
    number: 74,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Free Logic & Existence Predicate',
    sourceAnchor: 'Karel Lambert, Free Logic (2003); Bas van Fraassen (1966)',
    stem: 'Why does Free Logic reject the classical first-order theorem `∀x Fx → Fa`, and how does it restore a restricted valid form of Universal Instantiation?',
    options: [
      'Because Free Logic eliminates universal quantifiers in favor of infinite conjunctions',
      'Because Free Logic treats every domain as containing infinitely many fictional entities',
      'Because in Free Logic singular constants like `a` ("Pegasus") need not denote any object in the inner domain of existence, so Universal Instantiation requires an explicit existence premise: `(∀x Fx ∧ E!a) → Fa`',
      'Because Free Logic rejects Modus Ponens for atomic formulas',
    ],
    correctIndex: 2,
    correctExplanation:
      'Classical FOL builds existence assumptions directly into its syntax: every constant must refer to something in the domain, making `∃x(x = Pegasus)` a logical theorem! Free logic breaks that link via an existence predicate `E!t` (meaning `∃x(x = t)`), permitting empty domains and non-denoting names by restricting UI to `(∀x Fx ∧ E!a) → Fa` and EG to `(Fa ∧ E!a) → ∃x Fx`.',
    teachingTakeaway:
      'Classical FOL secretly proves `∃x(x = Pegasus)` just from writing `Pegasus = Pegasus`; Free Logic stops that via `(Fa ∧ E!a) → ∃x Fx`.',
    distractorAnalysis: {
      0: {
        trapName: 'Infinitary Logic Mix-up',
        whyTempting: 'Infinite conjunctions exist in `L_{ω₁,ω}`.',
        refutation: 'Free logic retains ordinary finite first-order quantifiers `∀` and `∃`.',
      },
      1: {
        trapName: 'Meinongian Inflation Error',
        whyTempting: 'Positive free logic uses an outer domain.',
        refutation: 'Free logic specifically aims NOT to force Pegasus into the actual existential domain `D`, and universal free logic even allows `D = ∅`!',
      },
      3: {
        trapName: 'Inference Rule Distortion',
        whyTempting: 'None.',
        refutation: 'Free logic leaves propositional rules including Modus Ponens completely untouched.',
      },
    },
  },
  {
    id: 'log-q75',
    number: 75,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'S5 Modal Reduction & KB4 Counterexample',
    sourceAnchor: 'Saul Kripke (1963); Hughes & Cresswell, A New Introduction to Modal Logic (1996)',
    stem: 'Why does adding Axiom B (`φ → □◇φ`, Symmetry) and Axiom 4 (`□φ → □□φ`, Transitivity) to system K (forming KB4) still FAIL to yield system S5?',
    options: [
      'Because S5 rejects Axiom 4 (`□φ → □□φ`)',
      'Because symmetry plus transitivity never imply reflexivity on *any* connected worlds',
      'Because Axiom B corresponds to seriality rather than symmetry',
      'Because a symmetric and transitive frame can still contain an *isolated irreflexive dead-end world* `w₀` (with zero outgoing arrows), making `□p` vacuously true and `p` false at `w₀`—falsifying Axiom T (`□p → p`)!',
    ],
    correctIndex: 3,
    correctExplanation:
      'A classic modal trap! In graph theory, if `w₀` has an arrow `w₀Rw₁`, symmetry gives `w₁Rw₀`, and transitivity gives `w₀Rw₀` (reflexive!). BUT if `w₀` has NO outgoing arrows at all, Symmetry and Transitivity both hold *vacuously*, while Reflexivity fails (`w₀ ⊭ □p → p`)! Adding Axiom D (Seriality) to KB4 guarantees an outgoing arrow, recovering full S5.',
    teachingTakeaway:
      'KB4 ≠ S5! Draw a 1-node empty frame `{w₀}` with `R = ∅`: symmetric + transitive vacuously, yet `□p → p` crashes!',
    distractorAnalysis: {
      0: {
        trapName: 'S5 Axiom Error',
        whyTempting: 'S5 is often written as KT5.',
        refutation: 'Axiom 4 (`□p → □□p`) IS a theorem of S5 (S5 = KT45 = KT4B = KDB4).',
      },
      1: {
        trapName: 'Too Sweeping',
        whyTempting: 'Overstates the failure.',
        refutation: 'On any *connected* cluster with at least one arrow out of every node, symmetry + transitivity DOES force reflexivity.',
      },
      2: {
        trapName: 'Frame Property Swap',
        whyTempting: 'B and D are easily confused.',
        refutation: 'Axiom D (`□φ → ◇φ`) corresponds to seriality; Axiom B (`φ → □◇φ`) corresponds to symmetry.',
      },
    },
  },
  // ADVANCED (Q76–Q87)
  {
    id: 'log-q76',
    number: 76,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Converse Barcan Formula & Shrinking Domains',
    sourceAnchor: 'Saul Kripke (1963); James Garson, Modal Logic for Philosophers (Ch. 13)',
    stem: 'In varying-domain quantified modal logic, which semantic condition on Kripke world domains `D(w)` falsifies the Converse Barcan Formula (`□∀x Fx → ∀x □Fx`, equivalently `∃x ◇Gx → ◇∃x Gx`)?',
    options: [
      '*Shrinking domains*: there exist worlds `w` and `v` with `wRv` where an actual object `a ∈ D(w)` fails to exist in accessible world `v` (`a ∉ D(v)`), allowing `F` to hold for everyone in `v` while failing for `a` at `v`',
      '*Expanding domains*: an accessible world `v` contains a new individual absent from `w`',
      'Constant domains where `D(w) = D(v)` for every `w, v`',
      'Reflexive accessibility (`wRw`) across all worlds',
    ],
    correctIndex: 0,
    correctExplanation:
      'Let `F` be the existence predicate `∃y(y = x)` (or take `G = ¬F`). At `w`, if every accessible world `v` satisfies `∀x (x ∈ D(v) → Fx)` (so `w ⊨ □∀x Fx`), yet an object `a ∈ D(w)` does NOT exist in `v` (`a ∉ D(v)` and `a ∉ F^v`), then `w ⊭ □Fa`, falsifying `∀x □Fx`! Equivalently, `a` actually exists (`w`) and is possibly non-existent (`∃x ◇¬E!x`), without `◇∃x ¬E!x` holding! Thus Converse Barcan enforces *monotonicity* (`wRv ⇒ D(w) ⊆ D(v)`).',
    teachingTakeaway:
      'Barcan forbids *blooming* (expanding) domains; Converse Barcan forbids *collapsing* (shrinking) domains—contingent beings failing to exist in other worlds.',
    distractorAnalysis: {
      1: {
        trapName: 'Barcan Formula Reversal',
        whyTempting: 'Expanding domains break the *unconversed* Barcan Formula.',
        refutation: 'Expanding domains (`D(w) ⊂ D(v)`) preserve Converse Barcan (`□∀x Fx → ∀x □Fx`) while falsifying the forward Barcan Formula (`∀x □Fx → □∀x Fx`).',
      },
      2: {
        trapName: 'Constant-Domain Validation',
        whyTempting: 'Constant domains relate directly to both schemas.',
        refutation: 'Constant domains validate *both* the Barcan Formula and the Converse Barcan Formula.',
      },
      3: {
        trapName: 'Irrelevant Frame Condition',
        whyTempting: 'Reflexivity validates Axiom T.',
        refutation: 'Reflexivity alone imposes zero constraints on whether domains grow or shrink across worlds.',
      },
    },
  },
  {
    id: 'log-q77',
    number: 77,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Fitch’s Knowability Paradox',
    sourceAnchor: 'Frederic B. Fitch, "A Logical Analysis of Some Value Concepts" (JSL, 1963)',
    stem: 'In Frederic Fitch’s Knowability Paradox, substituting which compound truth into the Weak Anti-Realist principle `∀p (p → ◇Kp)` collapses possible knowability into actual omniscience `∀p (p → Kp)`?',
    options: [
      'The disjunctive tautology `(p ∨ ¬p)`',
      'The iterated necessity claim `(Kp → □Kp)`',
      'The Moorean unknown-truth conjunction `(p ∧ ¬Kp)`—because `K(p ∧ ¬Kp)` distributes to `Kp ∧ K¬Kp`, which by factivity yields `Kp ∧ ¬Kp`, contradicting `◇K(p ∧ ¬Kp)`',
      'The counterfactual conditional `(¬p □→ ¬Kp)`',
    ],
    correctIndex: 2,
    correctExplanation:
      'If any truth `p` were actually unknown (`p ∧ ¬Kp`), then `(p ∧ ¬Kp)` would itself be a truth—so Knowability implies `◇K(p ∧ ¬Kp)`. Yet because knowledge distributes over conjunction (`K(A ∧ B) ⊢ KA ∧ KB`) and is factive (`KA ⊢ A`), knowing `p ∧ ¬Kp` entails `Kp ∧ ¬Kp` (impossible!), proving `¬(p ∧ ¬Kp)`, i.e., `p → Kp`.',
    teachingTakeaway:
      'Fitch proves you can never *know* that `p` is an *unknown truth*—making `p ∧ ¬Kp` an unknowable truth if any unknown truth exists!',
    distractorAnalysis: {
      0: {
        trapName: 'Trivial Tautology',
        whyTempting: 'Appears frequently in anti-realist debates over LEM.',
        refutation: '`p ∨ ¬p` is easily knowable whenever `p` is known; it generates no modal contradiction.',
      },
      1: {
        trapName: 'KK Principle Confusion',
        whyTempting: 'Relates to epistemic introspection.',
        refutation: 'Fitch’s proof requires zero introspection axioms (`4` or `5`); it uses only K-conjunction distribution and factivity T!',
      },
      3: {
        trapName: 'Conditional Import',
        whyTempting: 'Sounds relevant to non-actual knowledge.',
        refutation: 'Fitch operates strictly inside standard alethic + epistemic modal logic without counterfactuals.',
      },
    },
  },
  {
    id: 'log-q78',
    number: 78,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Prior’s Tense Logic: Peircean vs. Ockhamist Branching Time',
    sourceAnchor: 'Arthur N. Prior, Past, Present and Future (1967, Ch. 7); Nuel Belnap (2001)',
    stem: 'In branching-time temporal semantics for future contingents ("Tomorrow there will be a sea battle"), how does Ockhamist semantics differ from Peircean semantics?',
    options: [
      'Ockhamism treats time as a single rigid line with no branching possibilities, whereas Peirceanism denies the past is fixed',
      'Peirceanism evaluates future-tense `Fp` as "p holds on ALL future histories" (invalidating `Fp ∨ F¬p`), whereas Ockhamism evaluates truth relative to a moment–history pair `(m, h)` (preserving `Fp ∨ F¬p` along history `h` while reserving `□Fp` for settledness across all branches)',
      'Peirceanism validates `Fp ∨ F¬p` for contingent events, whereas Ockhamism rejects Excluded Middle altogether',
      'Both systems assert that every future truth is already causally necessary today',
    ],
    correctIndex: 1,
    correctExplanation:
      'Prior’s *Peircean* branching-time system packs universal branch-quantification directly into `F` ("will inevitably happen"), making both `Fp` and `F¬p` false when branches diverge. His *Ockhamist* model evaluates `Fp` along an actual thin red line/history `(m, h)` (so `Fp ∨ F¬p` stays true on every branch `h`), while settled necessity `□Fp` requires truth across *all* histories sharing moment `m`.',
    teachingTakeaway:
      'Ockhamism keeps Excluded Middle (`Fp ∨ F¬p`) intact by relativizing `F` to a history `h`, distinguishing plain future truth from historical necessity `□F`.',
    distractorAnalysis: {
      0: {
        trapName: 'Linear vs. Branching Confusion',
        whyTempting: 'Ockhamists talk about a "true future" history.',
        refutation: 'Ockhamist models are full branching trees `(T, <)`—only the semantic evaluation index pairs a moment `m` with a branch `h` passing through `m`.',
      },
      2: {
        trapName: 'Systems Inverted',
        whyTempting: 'Easy to swap Prior’s two labels.',
        refutation: 'It is *Peirceanism* that drops `Fp ∨ F¬p`, while *Ockhamism* preserves `Fp ∨ F¬p`.',
      },
      3: {
        trapName: 'Fatalist Conflation',
        whyTempting: 'Fatalism is the exact puzzle both respond to.',
        refutation: 'Both Peircean and Ockhamist branching-time models were invented explicitly to *avoid* logical fatalism.',
      },
    },
  },
  {
    id: 'log-q79',
    number: 79,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Löwenheim–Skolem & Skolem’s Paradox Diagnosis',
    sourceAnchor: 'Thoralf Skolem (1922); Timothy Bays, "On Skolem and His Paradox" (JPhil, 2001)',
    stem: 'Why does Skolem’s Paradox (that countable first-order models `M` of ZFC internally satisfy "there exist uncountable sets") NOT demonstrate that ZFC is inconsistent?',
    options: [
      'Because Downward Löwenheim–Skolem applies only to finite theories, whereas ZFC is infinite',
      'Because Cantor’s Theorem is false inside every countable model of set theory',
      'Because ZFC contains second-order comprehension axioms barring countable models',
      'Because "uncountable inside `M`" means no bijection between `ω^M` and `ℝ^M` exists *as an element of `M`*, whereas the bijection counting `M`’s elements exists only *externally* in the metatheory',
    ],
    correctIndex: 3,
    correctExplanation:
      'Downward Löwenheim–Skolem applies to *any* countable consistent first-order theory (including infinitely axiomatized ZFC!). Inside the countable model `M`, Cantor’s Theorem holds because `M` contains NO set `f ∈ M` mapping `ω^M` bijectively onto `ℝ^M`. From the external vantage point, `|ℝ^M| = ℵ₀`, yet that external counting map is invisible inside `M`.',
    teachingTakeaway:
      'Relativity of cardinality: "uncountable in M" means "no internal counting map exists inside M," completely consistent with M being externally countable!',
    distractorAnalysis: {
      0: {
        trapName: 'Finiteness Restriction Error',
        whyTempting: 'ZFC has an infinite Replacement schema.',
        refutation: 'Downward Löwenheim–Skolem requires only that the *language* (signature) be countable—the number of axioms can be countably infinite!',
      },
      1: {
        trapName: 'Model Satisfaction Misreading',
        whyTempting: 'Cantor’s theorem talks about uncountability.',
        refutation: 'Since `M` is a model of ZFC, EVERY theorem of ZFC—including Cantor’s Theorem—is true inside `M`!',
      },
      2: {
        trapName: 'First-Order vs. Second-Order ZFC',
        whyTempting: 'Second-order ZFC₂ avoids countable models.',
        refutation: 'Standard ZFC is a *first-order* theory, which is precisely why Skolem’s theorem applies to it.',
      },
    },
  },
  {
    id: 'log-q80',
    number: 80,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Gödel–Rosser Improvement (Dropping ω-Consistency)',
    sourceAnchor: 'J. Barkley Rosser, "Extensions of Some Theorems of Gödel and Church" (JSL, 1936)',
    stem: 'How did J. B. Rosser (1936) strengthen Gödel’s First Incompleteness Theorem to eliminate the stronger hypothesis of *ω-consistency* in favor of simple consistency?',
    options: [
      'By replacing Gödel’s "I am unprovable" with Rosser’s sentence `R`: "If there is a proof of `R`, then there is a *shorter* (smaller Gödel-numbered) proof of `¬R`," so even an ω-inconsistent consistent system can prove neither `R` nor `¬R`',
      'By proving Peano Arithmetic can prove its own consistency inside Robinson Q',
      'By restricting arithmetic solely to addition without multiplication',
      'By redefining truth via three-valued Kleene gaps inside arithmetic',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Gödel’s original 1931 proof, simple consistency proves `T ⊬ G`, yet `T ⊬ ¬G` required *ω-consistency* (to prevent `T` from proving `∃x Proof(x, ⌜G⌝)` while denying `Proof(n, ⌜G⌝)` for every concrete `n`). Rosser’s diagonal sentence `R` checks bounded proof numbers `≤ p`, which Robinson Q/PA decides finitely—ensuring mere simple consistency guarantees both `T ⊬ R` and `T ⊬ ¬R`.',
    teachingTakeaway:
      'Gödel 1931: `T ⊬ G` (consistency), `T ⊬ ¬G` (ω-consistency). Rosser 1936: bounded search beats ω-consistency down to plain consistency!',
    distractorAnalysis: {
      1: {
        trapName: 'Second Theorem Violation',
        whyTempting: 'Mentions Robinson Q.',
        refutation: 'Neither PA nor Q can prove its own consistency (Gödel 2).',
      },
      2: {
        trapName: 'Presburger Confusion',
        whyTempting: 'Presburger drops multiplication.',
        refutation: 'Dropping multiplication makes arithmetic *complete* and decidable—the exact opposite of incompleteness!',
      },
      3: {
        trapName: 'Semantic Truth Shift',
        whyTempting: 'Mixes Kripke 1975 with Rosser 1936.',
        refutation: 'Rosser’s theorem is purely classical proof-theoretic arithmetic without non-classical truth values.',
      },
    },
  },
  {
    id: 'log-q81',
    number: 81,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Rice’s Theorem Boundary Conditions',
    sourceAnchor: 'Henry Gordon Rice (1953); Michael Sipser, Introduction to the Theory of Computation',
    stem: 'Which property of a Turing machine `M` IS algorithmically decidable—escaping Rice’s Theorem—and why?',
    options: [
      'Whether `M` accepts the empty string `""`',
      'Whether `M` has fewer than 25 states or halts within 1,000 steps on input `"abc"`—because these are *syntactic/step-bounded* properties of the machine description rather than non-trivial semantic properties of the computed function',
      'Whether the language accepted by `M` is infinite',
      'Whether two arbitrary Turing machines `M₁` and `M₂` compute the exact same function',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rice’s Theorem applies strictly to *extensional/semantic* properties of the language `L(M)` (or partial function `φ_M`)—properties that hold or fail uniformly for *all* Turing machines computing the same function. Counting `M`’s states or simulating `M` for a fixed bound of 1,000 steps inspects syntax/bounded traces directly and is completely decidable!',
    teachingTakeaway:
      'Rice’s Theorem blocks deciding *what function* a program computes, NOT syntactic properties of the code or bounded step counts!',
    distractorAnalysis: {
      0: {
        trapName: 'Semantic Property',
        whyTempting: 'Empty string looks simple.',
        refutation: 'Whether `"" ∈ L(M)` depends solely on `L(M)` and is non-trivial—strictly undecidable by Rice’s Theorem!',
      },
      2: {
        trapName: 'Language Infiniteness',
        whyTempting: 'None.',
        refutation: 'Being infinite is a classic non-trivial semantic property of `L(M)`—undecidable by Rice’s Theorem.',
      },
      3: {
        trapName: 'Equivalence Problem',
        whyTempting: 'Compares two machines directly.',
        refutation: 'Program equivalence (`L(M₁) = L(M₂)`) is a textbook undecidable problem reducible from Halting.',
      },
    },
  },
  {
    id: 'log-q82',
    number: 82,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Gentzen’s LK vs. LJ Sequent Calculus',
    sourceAnchor: 'Gerhard Gentzen, "Investigations into Logical Deduction" (1934–35)',
    stem: 'What minimal syntactic restriction separates Gerhard Gentzen’s intuitionistic sequent calculus `LJ` from his classical sequent calculus `LK`?',
    options: [
      '`LJ` drops the Cut rule while `LK` requires Cut in every derivation',
      '`LJ` forbids quantification over individuals',
      '`LJ` permits at most one premise formula on the left side `Γ` of `Γ ⊢ Δ`',
      '`LJ` restricts the *succedent* (right side `Δ`) of every sequent `Γ ⊢ Δ` to contain at most *one* formula, blocking classical multiple-conclusion derivations of Excluded Middle and Peirce’s Law',
    ],
    correctIndex: 3,
    correctExplanation:
      'In `LK`, `Γ ⊢ Δ` reads "the conjunction of `Γ` entails the disjunction of `Δ`," letting `⊢ A, ¬A` derive Excluded Middle (`⊢ A ∨ ¬A`) in two lines via right-negation and right-disjunction contraction! By restricting the right side to ≤ 1 formula (`Γ ⊢ B` or `Γ ⊢`), `LJ` blocks multiple-conclusion disjunction assembly—capturing exact intuitionistic logic while keeping full Cut-elimination!',
    teachingTakeaway:
      'Gentzen’s stroke of genius: classical vs. intuitionistic logic differs by ONE rule—allowing multiple alternatives on the right of `⊢` (`LK`) vs. single-conclusion (`LJ`)!',
    distractorAnalysis: {
      0: {
        trapName: 'Cut-Elimination Misreading',
        whyTempting: 'Gentzen’s Hauptsatz features Cut prominently.',
        refutation: 'Gentzen proved Cut-elimination (`Hauptsatz`) for BOTH `LK` and `LJ`!',
      },
      1: {
        trapName: 'Quantifier Error',
        whyTempting: 'None.',
        refutation: 'Both `LK` and `LJ` are full first-order predicate calculi with `∀` and `∃`.',
      },
      2: {
        trapName: 'Antecedent vs. Succedent Flip',
        whyTempting: 'Mixes up left and right sides of `⊢`.',
        refutation: 'In `LJ`, the *antecedent* (left `Γ`) can hold arbitrarily many premises; it is the *succedent* (right `Δ`) that is capped at ≤ 1 formula!',
      },
    },
  },
  {
    id: 'log-q83',
    number: 83,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Routley–Meyer Semantics & Routley Star',
    sourceAnchor: 'Richard Routley & Robert K. Meyer, "The Semantics of Entailment" (1972)',
    stem: 'In Routley–Meyer world semantics for Relevance Logic `R`, why does negation use the Routley Star operation `a*` (`a ⊨ ¬A` iff `a* ⊭ A`) instead of standard classical negation (`a ⊨ ¬A` iff `a ⊭ A`)?',
    options: [
      'Because `a*` allows an inconsistent world `a` (different from `a*`) to make BOTH `A` and `¬A` true (blocking Explosion `A ∧ ¬A ⊢ B`), or an incomplete world to make neither true, while keeping Double Negation (`a** = a`) and Contraposition valid',
      'Because classical negation violates Variable-Sharing only when `a* = a` is enforced everywhere',
      'Because `a*` turns Relevance Logic into Intuitionistic Logic without Double Negation Elimination',
      'Because Routley–Meyer semantics rejects ternary accessibility `Rabc` for conditionals',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under classical `a ⊨ ¬A ⇔ a ⊭ A`, no world can ever satisfy `A ∧ ¬A`, forcing `A ∧ ¬A ⊢ B` vacuously! Introducing the involution `a** = a` lets `a` make `A` true while `a*` makes `A` false—so `a ⊨ A ∧ ¬A` holds cleanly without making `a` satisfy arbitrary `B`, blocking Explosion while preserving `¬¬A ↔ A` and De Morgan laws!',
    teachingTakeaway:
      'Routley Star `a*` decouples `¬A` at world `a` from `A` failing at `a` itself, creating paraconsistent/paracomplete worlds while keeping `¬¬A ↔ A` via `a** = a`.',
    distractorAnalysis: {
      1: {
        trapName: 'Condition Reversed',
        whyTempting: 'Mentions `a* = a`.',
        refutation: 'Enforcing `a* = a` collapses `a ⊨ ¬A` straight back into classical truth-preservation and brings Explosion right back!',
      },
      2: {
        trapName: 'Intuitionistic Collapse',
        whyTempting: 'Intuitionism also revises negation.',
        refutation: 'With the involution postulate `a** = a`, Relevance logic R *validates* Double Negation Elimination (`¬¬A ↔ A`)—unlike Intuitionism!',
      },
      3: {
        trapName: 'Ternary Relation Denial',
        whyTempting: 'None.',
        refutation: 'Ternary `Rabc` is the defining hallmark of Routley–Meyer semantics for relevant implication `→`.',
      },
    },
  },
  {
    id: 'log-q84',
    number: 84,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Yablo’s Paradox Structure',
    sourceAnchor: 'Stephen Yablo, "Paradox without Self-Reference" (Analysis 53, 1993)',
    stem: 'What exact philosophical claim about semantic paradoxes did Stephen Yablo’s 1993 infinite list of sentences (`S_n`: "For every `k > n`, `S_k` is false") directly challenge?',
    options: [
      'The claim that Gödel numbering requires multiplication',
      'The claim that truth tables for classical conjunction are incomplete',
      'The widespread diagnostic assumption that semantic paradoxes require *circular self-reference* (direct or via finite loops), since no `S_n` refers to itself or any earlier sentence `S_m` (`m ≤ n`)',
      'The claim that natural language contains vague predicates like "heap"',
    ],
    correctIndex: 2,
    correctExplanation:
      'Prior to Yablo (1993), many logicians assumed banning direct/cyclic reference ("no sentence may refer to itself or form a loop") sufficed to cure the Liar. Yablo exhibited an acyclic, strictly forward-pointing ω-chain where assuming any `S_n` true forces `S_{n+1}` both false and true—generating paradox without finite cycles.',
    teachingTakeaway:
      'Yablo shows *ungroundedness* (infinite descending dependence chains), not finite circularity alone, already suffices to generate contradiction!',
    distractorAnalysis: {
      0: {
        trapName: 'Metalogic Drift',
        whyTempting: 'Both involve ω-sequences.',
        refutation: 'Yablo’s paradox concerns truth-theoretic semantic paradoxes, not arithmetical coding.',
      },
      1: {
        trapName: 'Propositional Confusion',
        whyTempting: 'None.',
        refutation: 'Yablo uses quantifiers over an infinite list of truth-claims, leaving classical conjunction untouched.',
      },
      3: {
        trapName: 'Vagueness Conflation',
        whyTempting: 'Both are semantic paradoxes.',
        refutation: 'Yablo’s Paradox is a semantic *truth* paradox (Liar family), distinct from Sorites vagueness.',
      },
    },
  },
  {
    id: 'log-q85',
    number: 85,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Proof-Theoretic Harmony & Inversion Principle',
    sourceAnchor: 'Gerhard Gentzen (1934); Michael Dummett (1991); Dag Prawitz (1965)',
    stem: 'In Dummett and Prawitz’s proof-theoretic semantics, what does the "Inversion Principle" (Harmony) require of a logical constant’s introduction and elimination rules?',
    options: [
      'The elimination rule must license inferring *nothing more* (and nothing less) than what is already justified by the canonical introduction rule’s grounds, ensuring every I-then-E detour reduces directly to a proof without the detour',
      'Every logical constant must have an identical number of vertical and horizontal bars',
      'Introduction rules must depend strictly on two-valued truth tables',
      'Elimination rules must allow deriving any arbitrary formula `B` from `A` via `tonk`',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gentzen remarked that introductions define a constant’s meaning while eliminations are their "consequences." Prawitz and Dummett formalized *harmony*: if you introduce `A ∧ B` from `A` and `B`, `∧`-elimination lets you recover `A` or `B` directly (local reduction / normalization). Disharmonious rules like Prior’s `tonk` fail inversion because `tonk-E` extracts `B` when `tonk-I` only required `A`!',
    teachingTakeaway:
      'Harmony = local detour normalization: eliminating a connective right after introducing it must collapse cleanly back to what went in.',
    distractorAnalysis: {
      1: {
        trapName: 'Syntactic Caricature',
        whyTempting: 'None.',
        refutation: 'Harmony concerns proof-theoretic invertibility and conservativeness, not symbol layout.',
      },
      2: {
        trapName: 'Model-Theoretic Reduction',
        whyTempting: 'Truth tables are the rival semantic foundation.',
        refutation: 'Proof-theoretic semantics specifically grounds meaning in inference rules rather than truth tables!',
      },
      3: {
        trapName: 'Tonk Reversal',
        whyTempting: 'Prior’s tonk is the textbook example.',
        refutation: '`tonk` is the exact *counterexample* violating Proof-Theoretic Harmony!',
      },
    },
  },
  {
    id: 'log-q86',
    number: 86,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Counterfactual Failure of Antecedent Strengthening & Contraposition',
    sourceAnchor: 'David Lewis, Counterfactuals (1973, §1.8)',
    stem: 'Why does the counterfactual conditional `A □→ B` in Lewis–Stalnaker semantics invalidate BOTH Antecedent Strengthening (`A □→ C ⊬ (A ∧ B) □→ C`) and Contraposition (`A □→ B ⊬ ¬B □→ ¬A`)?',
    options: [
      'Because `A □→ B` is strictly equivalent to the conjunction `A ∧ B`',
      'Because Stalnaker–Lewis counterfactuals evaluate every possible world uniformly across an equivalence relation',
      'Because counterfactuals obey classical material implication whenever `A` is false',
      'Because shifting from antecedent `A` to `(A ∧ B)` or `¬B` shifts WHICH similarity sphere of *closest* antecedent-worlds is selected—possibly landing in a more distant region where the consequent flips false',
    ],
    correctIndex: 3,
    correctExplanation:
      'While "If I struck this match (`S`), it would light (`L`)" holds in close dry worlds, adding "`and it was soaked (`W`)" forces evaluation out to further worlds where `S ∧ W` holds and the match stays unlit (`(S ∧ W) □→ ¬L`). Similarly, at a dry world "If it were raining (`R`), it wouldn’t be pouring (`¬P`)" holds (closest rain worlds are drizzle), yet its contrapositive "If it were pouring (`P`), it wouldn’t be raining (`¬R`)" is manifestly false!',
    teachingTakeaway:
      'Variable closeness spheres explain all three counterfactual failures at once: Antecedent Strengthening, Transitivity, and Contraposition.',
    distractorAnalysis: {
      0: {
        trapName: 'Conjunction Error',
        whyTempting: 'Lewis’s Weak Centering entails `A ∧ B ⊢ A □→ B`, making the conditional and conjunction look equivalent at true worlds.',
        refutation: '`A □→ B` can easily be true when `A` and `B` are both actually false ("If you dropped that glass, it would break").',
      },
      1: {
        trapName: 'Strict Implication Collapse',
        whyTempting: 'C. I. Lewis’s strict implication uses uniform world quantification.',
        refutation: 'Evaluating across *all* accessible worlds gives strict implication `□(A → B)`, which *validates* Strengthening and Contraposition!',
      },
      2: {
        trapName: 'Material Conditional Error',
        whyTempting: 'Material conditionals are vacuously true when `A` is false.',
        refutation: 'Material conditionals obey both Strengthening and Contraposition; counterfactuals reject material truth-functionality entirely.',
      },
    },
  },
  {
    id: 'log-q87',
    number: 87,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Buddhist Apoha vs. Nyāya Universal Realism',
    sourceAnchor: 'Dignāga, Pramāṇasamuccaya Ch. 5; Dharmakīrti, Pramāṇavārttika I',
    stem: 'How does Dignāga and Dharmakīrti’s Buddhist *apoha* (exclusion) semantics account for general concepts like "cow" without admitting Nyāya–Vaiśeṣika real universals (*sāmānya* / *jāti*)?',
    options: [
      'By claiming "cow" is a meaningless sound with zero inferential utility',
      'By analyzing "cow" conceptually as *atad-vyāvṛtti* (exclusion of non-cows)—treating conceptual generality as a shared negative boundary drawn against everything else, grounded causally by similar practical effects (*arthakriyā*) among distinct momentary particulars',
      'By positing an eternal Platonic form "Cowness" subsisting outside spacetime',
      'By affirming all seven standpoints of Jaina *saptabhaṅgī* simultaneously',
    ],
    correctIndex: 1,
    correctExplanation:
      'To avoid reifying eternal universals (*sāmānya*) inside a Buddhist ontology of unique momentary particulars (*svalakṣaṇa*), Dignāga proposed *anyāpoha* ("exclusion of others"): "cow" applies across distinct cows not by pointing to one positive ghostly universal inhering in each, but via shared exclusion of non-cows (*agovyāvṛtti*), explained by Dharmakīrti through shared causal capacities (*arthakriyā*).',
    teachingTakeaway:
      '*Apoha* = nominalist exclusion semantics ("excluding non-cows") bridging real momentary particulars with linguistic concepts.',
    distractorAnalysis: {
      0: {
        trapName: 'Radical Nihilism Error',
        whyTempting: 'Buddhists treat concepts as constructs (*kalpanā*).',
        refutation: 'Dignāga and Dharmakīrti preserve full conventional truth and successful practical inference (*arthakriyā*) via *apoha*.',
      },
      2: {
        trapName: 'Nyāya Opponent View',
        whyTempting: 'Nyāya *jāti* is very close to universal realism.',
        refutation: '*Apoha* was invented explicitly to *refute* Nyāya–Mīmāṃsā eternal real universals!',
      },
      3: {
        trapName: 'Tradition Mix-up',
        whyTempting: 'Another non-Nyāya Indian semantics.',
        refutation: '*Saptabhaṅgī* belongs to Jaina realism (*anekāntavāda*), whereas *apoha* belongs to Yogācāra–Sautrāntika Buddhist nominalism.',
      },
    },
  },

  // EXPERT (Q88–Q100)
  {
    id: 'log-q88',
    number: 88,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Sahlqvist Theorem & Kripke-Incomplete Modal Logics',
    sourceAnchor: 'Henrik Sahlqvist (1975); Kit Fine, "An Incomplete Logic Containing S4" (Theoria, 1974)',
    stem: 'What major limitation of Kripke relational semantics did Kit Fine (1974) and S. K. Thomason (1974) independently uncover regarding normal modal logics?',
    options: [
      'Every consistent normal modal logic is complete with respect to finite Kripke frames',
      'Sahlqvist’s Theorem proves no normal modal logic corresponds to any first-order frame property',
      'There exist syntactically consistent normal modal logics (even extending S4!) that are *Kripke-incomplete*—no class of Kripke frames validates exactly their theorems, proving algebraic/general-frame semantics is strictly more general than relational Kripke frames',
      'Every normal modal logic extending K validates Axiom T (`□p → p`)',
    ],
    correctIndex: 2,
    correctExplanation:
      'After Kripke (1963) proved completeness for K, T, B, S4, and S5, many assumed *every* normal modal logic was characterized by some class of relational frames `(W, R)`. In 1974, Fine (constructing an extension of S4) and Thomason proved that Kripke-incomplete normal modal logics exist—showing why Sahlqvist’s 1975 completeness/correspondence theorem applies only to a syntactically delineated (though broad) class of modal axioms!',
    teachingTakeaway:
      'Kripke frames don’t capture *all* consistent normal modal logics—Fine and Thomason proved Kripke-incompleteness in 1974, while Sahlqvist (1975) pinned down a broad safe class!',
    distractorAnalysis: {
      0: {
        trapName: 'Pre-1974 Assumption',
        whyTempting: 'Standard systems K, D, T, B, S4, S5 all have the finite model property.',
        refutation: 'Fine (1974) and Thomason (1974) explicitly refuted universal Kripke-completeness (and even GL lacks standard finite-frame reflexivity, though GL is complete for finite irreflexive transitive frames).',
      },
      1: {
        trapName: 'Sahlqvist Inverted',
        whyTempting: 'Garbles Sahlqvist’s result.',
        refutation: 'Sahlqvist proved the exact *positive* result: every Sahlqvist formula *does* have a first-order frame correspondent AND is canonical (Kripke-complete)!',
      },
      3: {
        trapName: 'System Overreach',
        whyTempting: 'None.',
        refutation: 'GL, KD, and KB4 all extend K without validating T.',
      },
    },
  },
  {
    id: 'log-q89',
    number: 89,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Solovay’s Completeness Theorem for Provability Logic GL',
    sourceAnchor: 'Robert Solovay, "Provability Interpretations of Modal Logic" (Israel J. Math, 1976); George Boolos (1993)',
    stem: 'Under Robert Solovay’s (1976) Arithmetical Completeness Theorem for Provability Logic GL (`K + □(□φ → φ) → □φ`), which class of Kripke frames characterizes GL, and why must those frames be *irreflexive*?',
    options: [
      'Finite *transitive and irreflexive* (conversely well-founded) Kripke trees—because a reflexive world `wRw` would allow `□φ → φ` (Axiom T) to hold, whereas in PA proving `□⊥ → ⊥` (consistency!) is impossible by Gödel’s Second Theorem',
      'Universal equivalence frames (reflexive, symmetric, transitive) identical to S5',
      'Infinite non-transitive symmetric graphs',
      'Reflexive, transitive, non-symmetric S4 frames',
    ],
    correctIndex: 0,
    correctExplanation:
      'Solovay proved a modal schema `A` is a theorem of GL iff every arithmetical realization `A*` (interpreting `□` as `Bew_PA`) is a theorem of PA, AND GL is complete with respect to finite *transitive, irreflexive* (equivalently, finite acyclic/tree-like) Kripke frames! Why irreflexive? On any reflexive node, `□⊥ → ⊥` holds vacuously if unbranching or T holds—yet Löb’s axiom `□(□p → p) → □p` fails on ANY frame with an infinite ascending `w₀ R w₁ R w₂ ...` or reflexive cycle `wRw`!',
    teachingTakeaway:
      'GL frames = Finite Transitive Irreflexive Trees (`□` looks strictly forward with no cycles/reflexive loops, blocking Axiom T `□φ → φ`).',
    distractorAnalysis: {
      1: {
        trapName: 'S5 Collapse',
        whyTempting: 'S5 is the best-known modal logic.',
        refutation: 'S5 validates `□φ → φ` (T), which violates Gödel’s Second Theorem (`□⊥ → ⊥`) under provability interpretation.',
      },
      2: {
        trapName: 'Symmetry Trap',
        whyTempting: 'None.',
        refutation: 'Hilbert–Bernays derivability condition D3 (`□φ → □□φ`) makes GL frames strictly *transitive* (not symmetric).',
      },
      3: {
        trapName: 'S4 Conflation',
        whyTempting: 'Both GL and S4 validate Axiom 4 (`□φ → □□φ`).',
        refutation: 'S4 requires *reflexivity* (validating T), whereas GL requires *irreflexivity* (rejecting T in favor of Löb’s axiom)!',
      },
    },
  },
  {
    id: 'log-q90',
    number: 90,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Gentzen’s ε₀ Ordinal Analysis & Goodstein/Hydra Independence',
    sourceAnchor: 'Gerhard Gentzen (1936); Laurie Kirby & Jeff Paris, "Accessible Independence Results for Peano Arithmetic" (BLMS, 1982)',
    stem: 'How did Gerhard Gentzen’s 1936 proof of `Con(PA)` reconcile Gödel’s Second Incompleteness Theorem (`PA ⊬ Con(PA)`), and how do Kirby–Paris Hydra / Goodstein theorems manifest that same boundary?',
    options: [
      'Gentzen disproved Gödel’s Second Theorem by proving `Con(PA)` purely inside first-order PA without extra assumptions',
      'Gentzen proved `Con(PA)` using full second-order ZFC inaccessible cardinals',
      'Gentzen proved PA is inconsistent unless multiplication is removed',
      'Gentzen proved `Con(PA)` in a weak finitary base augmented by quantifier-free *transfinite induction up to the ordinal ε₀*—a principle PA itself cannot prove, matching concrete combinatorial truths (Goodstein’s sequence termination and Kirby–Paris Hydra games) that are true in ℕ yet unprovable in PA',
    ],
    correctIndex: 3,
    correctExplanation:
      'Gentzen assigned ordinals `< ε₀` (the least ordinal satisfying `ω^α = α`) to PA derivations and showed any derivation of a contradiction can be reduced to one with a strictly smaller ordinal. Because well-foundedness below `ε₀` guarantees termination, PA is consistent—confirming Gödel 2 because PA cannot prove `TI(ε₀)`! Kirby & Paris (1982) later exhibited natural finite arithmetic facts (Hydra games, Goodstein sequences) whose termination directly mirrors `TI(ε₀)` and is independent of PA.',
    teachingTakeaway:
      'ε₀ = the exact proof-theoretic ordinal of PA: Gentzen needed `TI(ε₀)` outside PA to prove `Con(PA)`, the same ceiling unprovable in Goodstein/Hydra!',
    distractorAnalysis: {
      0: {
        trapName: 'False Gödel Refutation',
        whyTempting: 'Sounds paradoxical that `Con(PA)` WAS proved.',
        refutation: 'Gentzen explicitly used `TI(ε₀)`, which lies strictly outside PA—confirming rather than contradicting Gödel 2!',
      },
      1: {
        trapName: 'Set-Theoretic Overkill',
        whyTempting: 'Ordinals look like high set theory.',
        refutation: '`ε₀` is a *small countable* ordinal easily coded recursively without ZFC power sets or inaccessible cardinals.',
      },
      2: {
        trapName: 'Inconsistency Error',
        whyTempting: 'None.',
        refutation: 'Gentzen *proved* PA consistent.',
      },
    },
  },
  {
    id: 'log-q91',
    number: 91,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Curry–Howard Isomorphism & Classical Control (`call/cc`)',
    sourceAnchor: 'W. A. Howard (1969/1980); Timothy Griffin, "A Formulae-as-Types Notion of Control" (POPL, 1990)',
    stem: 'Under the Curry–Howard Isomorphism, what computational construct corresponds to extending pure intuitionistic typed λ-calculus to *classical* logic via Peirce’s Law (`((A → B) → A) → A`) or Double Negation Elimination (`((A → ⊥) → ⊥) → A`)?',
    options: [
      'Simple pair tuples `(a, b)` for conjunction',
      'First-class control/continuation operators (like Scheme’s `call/cc`—call-with-current-continuation—which capture an evaluation context so a function can abort and jump back with an `A`)',
      'Disjoint sum types `Either A B` without exceptions',
      'Deleting function application from λ-calculus',
    ],
    correctIndex: 1,
    correctExplanation:
      'In pure simply typed λ-calculus, NO terminating term inhabits `((A → B) → A) → A` (Peirce’s Law) or `((A → ⊥) → ⊥) → A` (DNE), matching their failure in intuitionistic logic! In 1990, Timothy Griffin discovered that adding a continuation-capture operator (`call/cc` in functional programming) has Peirce’s Law as its exact type—extending Curry–Howard from constructive to classical logic!',
    teachingTakeaway:
      'Constructive logic = pure λ-terms; Classical logic (`call/cc`, Peirce’s Law, DNE) = jumping out of continuations / control flow!',
    distractorAnalysis: {
      0: {
        trapName: 'Product Type Confusion',
        whyTempting: 'Core Curry–Howard table item.',
        refutation: 'Product pairs `(a, b)` correspond strictly to *conjunction* `A ∧ B`, which is already constructive.',
      },
      2: {
        trapName: 'Coproduct Type Confusion',
        whyTempting: 'Another standard table item.',
        refutation: 'Tagged sum types `Either A B` correspond to constructive disjunction `A ∨ B`—you still cannot populate `Either A (A → Void)` generally without `call/cc`!',
      },
      3: {
        trapName: 'Rule Elimination Nonsense',
        whyTempting: 'None.',
        refutation: 'Removing function application destroys Modus Ponens altogether.',
      },
    },
  },
  {
    id: 'log-q92',
    number: 92,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Linear Logic: Multiplicative (`⊗`) vs. Additive (`&`) Conjunction',
    sourceAnchor: 'Jean-Yves Girard, "Linear Logic" (Theoretical Computer Science 50, 1987)',
    stem: 'In Jean-Yves Girard’s Linear Logic (which drops Weakening and Contraction globally), what is the exact operational difference between multiplicative tensor `A ⊗ B` and additive with `A & B`?',
    options: [
      'Both `A ⊗ B` and `A & B` permit copying hypotheses infinitely many times',
      '`A ⊗ B` means exclusive disjunction while `A & B` means classical implication',
      '`A ⊗ B` means you hold *both* independent resources simultaneously (spending `$2` yields Coffee AND Tea together), whereas `A & B` means you hold a *menu choice* to extract *either* A *or* B (spending `$1` yields Coffee OR Tea on demand, consuming the `$1`)',
      '`A & B` forces both resources to be produced simultaneously, whereas `A ⊗ B` discards one unused resource',
    ],
    correctIndex: 2,
    correctExplanation:
      'Once Weakening and Contraction are banned, classical conjunction splits cleanly into two distinct operators! Multiplicative `A ⊗ B` joins two disjoint resource contexts (`Γ ⊢ A` and `Δ ⊢ B` give `Γ, Δ ⊢ A ⊗ B`—you get BOTH simultaneously). Additive `A & B` shares a single resource context (`Γ ⊢ A` and `Γ ⊢ B` give `Γ ⊢ A & B`—you may project `A` OR `B`, never both at once!).',
    teachingTakeaway:
      'Linear Logic splits AND: Tensor `A ⊗ B` = "both at once" (costs `A` + `B`); With `A & B` = "your choice of one" (costs shared context `Γ` once!).',
    distractorAnalysis: {
      0: {
        trapName: 'Exponential Ignorance',
        whyTempting: 'Classical AND copies freely.',
        refutation: 'Only formulas marked with the exponential modality `!A` ("of course") regain Contraction and Weakening in Linear Logic.',
      },
      1: {
        trapName: 'Operator Category Error',
        whyTempting: 'Girard uses unfamiliar symbols (`⊗, &, ⅋, ⊕, ⊸`).',
        refutation: 'Both `⊗` and `&` are linear *conjunctions* (linear implication is lollipop `⊸`, additive disjunction is `⊕`, multiplicative disjunction is par `⅋`).',
      },
      3: {
        trapName: 'Tensor vs. With Inverted',
        whyTempting: 'Easy to swap the two new conjunction symbols.',
        refutation: 'Tensor `⊗` combines separate resources to deliver both; With `&` shares one budget to offer a single external choice.',
      },
    },
  },
  {
    id: 'log-q93',
    number: 93,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Belnap–Dunn FDE Bilattice & Dual Lattice Projections',
    sourceAnchor: 'Nuel Belnap (1977); J. Michael Dunn (1976); Graham Priest (2008)',
    stem: 'In Belnap–Dunn’s four-valued First-Degree Entailment (FDE) with values `T = {t}`, `F = {f}`, `Both = {t, f}`, `Neither = ∅`, how do `Both ∧ Neither` and `Both ∨ Neither` evaluate on the *truth lattice*?',
    options: [
      '`Both ∧ Neither = F` and `Both ∨ Neither = T`—because on the truth lattice (`F < Both/Neither < T`), `Both` and `Neither` are incomparable, so their meet (GLB) is `F` and their join (LUB) is `T`!',
      '`Both ∧ Neither = Neither` and `Both ∨ Neither = Both`',
      '`Both ∧ Neither = Both` and `Both ∨ Neither = Neither`',
      '`Both ∧ Neither = T` and `Both ∨ Neither = F`',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think directly via Belnap’s subset definition (`t ∈ v(A ∧ B) ⇔ t ∈ v(A) ∧ t ∈ v(B)` and `f ∈ v(A ∧ B) ⇔ f ∈ v(A) ∨ f ∈ v(B)`): for `Both ({t, f}) ∧ Neither (∅)`, `t` is NOT in both (no `t`), while `f` IS in `Both` (yes `f`), yielding `{f} = F`! Dually for `Both ∨ Neither`, `t` IS in `Both` (yes `t`), while `f` is NOT in both (no `f`), yielding `{t} = T`!',
    teachingTakeaway:
      'Compute FDE cleanly via `{t, f}` subsets: ∧ demands `t` in BOTH and `f` in EITHER; ∨ demands `t` in EITHER and `f` in BOTH—so `Both ∧ Neither = F` and `Both ∨ Neither = T`!',
    distractorAnalysis: {
      1: {
        trapName: 'Information Lattice Confusion',
        whyTempting: 'On the *information* lattice (`Neither < T/F < Both`), Neither sits at the bottom and Both at the top!',
        refutation: 'Logical `∧` and `∨` follow the *truth* lattice (`F < Both/Neither < T`), NOT the information ordering!',
      },
      2: {
        trapName: 'Inverted Information Lattice',
        whyTempting: 'Mixes up meet and join on the second lattice.',
        refutation: 'Both `Both` and `Neither` are incomparable horizontally on the truth diamond, forcing their meet to `F` and join to `T`.',
      },
      3: {
        trapName: 'De Morgan Flip',
        whyTempting: 'Reverses `T` and `F`.',
        refutation: 'Conjunction with a pure falsehood-containing value (`f ∈ Both`) outputs `F`, never `T`.',
      },
    },
  },
  {
    id: 'log-q94',
    number: 94,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Gupta–Belnap Revision Theory vs. Kripke Fixed Points',
    sourceAnchor: 'Anil Gupta & Nuel Belnap, The Revision Theory of Truth (MIT Press, 1993)',
    stem: 'How does Gupta and Belnap’s Revision Theory of Truth diagnose the difference between a *grounded* sentence (`"2+2=4" is true`), the *Liar* (`"This sentence is false"`), and the *Truth-Teller* (`"This sentence is true"`) across classical transfinite revision sequences?',
    options: [
      'Grounded sentences oscillate infinitely; the Liar settles stably True; the Truth-Teller settles stably False',
      'All three sentences receive a third truth-value "Gap" at stage 0 and never change',
      'Revision Theory replaces classical negation with paraconsistent LP negation so the Liar is Both',
      'Grounded sentences become *categorically/stably* true (or false) regardless of initial hypothesis `H₀`; the Liar endlessly flips `T/F/T/F` in every revision sequence; and the Truth-Teller stabilizes *differently* depending on `H₀` (staying True if started True, False if started False)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Keeping strictly two-valued classical valuations at every revision stage, the rule `Tr(⌜φ⌝)` is true at `α + 1` iff `φ` was true under the stage-`α` extension `H_α`. Grounded truths converge to `T` under *every* starting hypothesis `H₀`; the Liar reverses sign at every successor step (`T ↔ F`); the Truth-Teller (`τ ↔ Tr(⌜τ⌝)`) stays fixed at whatever guess `H₀` gave it—failing categorical stability across all `H₀`!',
    teachingTakeaway:
      'Revision Theory stays 100% classical at each step: Grounded = stably convergent for ALL `H₀`; Liar = periodic oscillation; Truth-Teller = initialization-dependent unstable!',
    distractorAnalysis: {
      0: {
        trapName: 'Diagnostic Reversal',
        whyTempting: 'Mixes up stability profiles.',
        refutation: 'Grounded sentences stabilize universally; the Liar never stabilizes in *any* revision sequence.',
      },
      1: {
        trapName: 'Kripke Fixed-Point Swap',
        whyTempting: 'Kripke (1975) uses 3-valued Strong Kleene monotone growth.',
        refutation: 'Gupta–Belnap explicitly keep classical *bivalence* at every revision stage rather than introducing gaps.',
      },
      2: {
        trapName: 'LP Dialetheism Swap',
        whyTempting: 'Belnap also co-developed 4-valued FDE.',
        refutation: 'Revision Theory is *not* dialetheic—no sentence is ever both true and false at any stage.',
      },
    },
  },
  {
    id: 'log-q95',
    number: 95,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Strengthened Liar & Choice vs. Exclusion Negation',
    sourceAnchor: 'Saul Kripke (1975); J. C. Beall (ed.), Revenge of the Liar (2007)',
    stem: 'Why does adding *exclusion negation* `¬_E` ("is NOT true," mapping Gap → True) to a Kripke Strong Kleene truth language resurrect the Strengthened Liar Paradox (`λ* ↔ ¬_E Tr(⌜λ*⌝)`)?',
    options: [
      'Because exclusion negation maps True to True and False to False',
      'Because if `λ*` is gappy (`½`), `Tr(⌜λ*⌝)` is gappy (`½`), so `¬_E Tr(⌜λ*⌝)` becomes **True**—forcing `λ*` to be True (contradicting gappy!), and breaking the Strong Kleene monotonicity required for Kripke’s fixed-point theorem',
      'Because Kripke’s 1975 paper uses intuitionistic Kripke trees rather than Kleene valuations',
      'Because exclusion negation bans all self-referential sentences from syntax',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Strong Kleene `K₃`, ordinary *choice negation* maps `½ ↦ ½`, which preserves monotonicity (extending the truth/falsity sets never flips a previously True/False compound!). Exclusion negation `¬_E` ("is not exclusively true") maps `½ ↦ 1`, which is *non-monotonic* (changing `½` to `1` flips `¬_E(½) = 1` down to `0`!), destroying Knaster–Tarski fixed points and resurrecting Liar contradiction on `λ*`!',
    teachingTakeaway:
      'Monotonicity requires `¬(½) = ½` (choice negation); allowing `¬_E(½) = 1` (exclusion negation) shatters fixed points and unleashes the Strengthened Liar!',
    distractorAnalysis: {
      0: {
        trapName: 'Identity Operator Nonsense',
        whyTempting: 'None.',
        refutation: 'Exclusion negation still flips True → False and False → True; it differs from choice negation specifically on the Gap value `½`.',
      },
      2: {
        trapName: 'Kripke Semantics Mix-up',
        whyTempting: 'Kripke famously designed *both* modal frames (1963), intuitionistic trees (1965), and fixed-point truth (1975)!',
        refutation: 'Kripke’s 1975 truth theory uses 3-valued Strong Kleene / Supervaluation valuations on a single universe, not intuitionistic Kripke trees.',
      },
      3: {
        trapName: 'Syntactic Ban Error',
        whyTempting: 'None.',
        refutation: 'Diagonal Lemma guarantees self-referential fixed points exist whenever arithmetical syntax is expressible.',
      },
    },
  },
  {
    id: 'log-q96',
    number: 96,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Church–Gödel–Davidson Slingshot Argument',
    sourceAnchor: 'Kurt Gödel (1944); Donald Davidson, "Truth and Meaning" (1967); Stephen Neale, Facing Facts (2001)',
    stem: 'How does invoking Bertrand Russell’s Theory of Descriptions block Donald Davidson’s Slingshot Argument from collapsing all true sentences into referring to a single "Great Fact"?',
    options: [
      'Russell’s Theory of Descriptions declares all true sentences meaningless',
      'Russell agrees that definite descriptions like `ιx(x = 0 ∧ p)` refer to `0` just like proper names',
      'Because under Russell’s analysis, `ιx(x = 0 ∧ p)` is an *incomplete quantificational symbol*, NOT a referential singular term—blocking the Slingshot step that substitutes `ιx(x = 0 ∧ p)` for `ιx(x = 0 ∧ q)` *salva veritate* inside fact/sentence-reference contexts',
      'Russell eliminates negation from first-order logic so `p` and `q` cannot share truth values',
    ],
    correctIndex: 2,
    correctExplanation:
      'Davidson’s Slingshot chains: `p` ↔ `(ιx(x = 0 ∧ p) = 0)` → `(ιx(x = 0 ∧ q) = 0)` ↔ `q`, using (1) substitution of logically equivalent components and (2) substitution of co-referential definite descriptions (`0`). Stephen Neale (*Facing Facts*) emphasizes that if definite descriptions are Russellian existential quantifiers `∃x(...)`, Step (2) is illegal because descriptions are NOT referential singular terms!',
    teachingTakeaway:
      'Slingshot relies on treating definite descriptions like Fregean names; Russellian quantifier decomposition breaks the chain at description-substitution!',
    distractorAnalysis: {
      0: {
        trapName: 'Positivist Caricature',
        whyTempting: 'None.',
        refutation: 'Russell’s theory carefully assigns definite truth values to descriptive sentences.',
      },
      1: {
        trapName: 'Fregean Assimilation',
        whyTempting: 'Frege *did* treat descriptions as singular terms (`Bedeutung`), embracing the Slingshot’s conclusion!',
        refutation: 'Frege accepted that all true sentences denote The True; *Russell* explicitly denied descriptions are genuine referring names.',
      },
      3: {
        trapName: 'Syntax Distortion',
        whyTempting: 'None.',
        refutation: 'Russell retains full classical negation throughout *Principia Mathematica*.',
      },
    },
  },
  {
    id: 'log-q97',
    number: 97,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Beall & Restall’s Logical Pluralism (Generalized Tarski’s Thesis)',
    sourceAnchor: 'J. C. Beall & Greg Restall, Logical Pluralism (Oxford University Press, 2006)',
    stem: 'How do J. C. Beall and Greg Restall derive Classical, Intuitionistic, and Relevant logics simultaneously from their "Generalized Tarski’s Thesis" (GTT)?',
    options: [
      'By defining `valid_x` as "truth-preservation across all admissible *cases_x*," where setting `cases` = complete consistent Tarskian models yields Classical logic, `cases` = incomplete constructive stages yields Intuitionistic logic, and `cases` = incomplete/inconsistent situations yields Relevant/Paraconsistent logic',
      'By claiming every formal system with a truth table—including Prior’s `tonk`—counts as equally valid',
      'By proving Gödel’s Incompleteness Theorem holds only in Classical logic',
      'By asserting logic is merely empirical sociology about how undergraduates argue',
    ],
    correctIndex: 0,
    correctExplanation:
      'Beall & Restall argue the core concept of logical consequence is settled by GTT ("An argument is valid_x iff in every case_x in which its premises are true, its conclusion is true") constrained by necessity, normativity, and formality. Because multiple specifications of "case" (Tarskian worlds, intuitionistic constructions, Routley–Meyer situations) legitimately satisfy those constraints, logical pluralism obtains without "anything goes" relativism!',
    teachingTakeaway:
      'GTT pluralism is *constrained* pluralism: varying "cases" across worlds, constructions, and situations yields Classical, Intuitionistic, and Relevant consequence without admitting `tonk`!',
    distractorAnalysis: {
      1: {
        trapName: 'Carnapian "Anything Goes" Misreading',
        whyTempting: 'Confuses Beall–Restall with unrestricted conventionalism.',
        refutation: 'Beall & Restall explicitly require admissible consequence relations to be necessary, formal, and truth-preserving—excluding `tonk` and invalid material rules.',
      },
      2: {
        trapName: 'Metalogic Error',
        whyTempting: 'None.',
        refutation: 'Incompleteness affects any consistent r.e. arithmetic system, including intuitionistic Heyting Arithmetic (HA).',
      },
      3: {
        trapName: 'Psychologism Drift',
        whyTempting: 'None.',
        refutation: 'GTT models objective normative truth-preservation across abstract cases, never psychological surveys.',
      },
    },
  },
  {
    id: 'log-q98',
    number: 98,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Anti-Exceptionalism About Logic',
    sourceAnchor: 'Timothy Williamson (2017); Ole Thomassen Hjortland, "Anti-Exceptionalism about Logic" (Phil. Studies, 2017)',
    stem: 'What central thesis defines contemporary "Anti-Exceptionalism about Logic" (championed in distinct forms by Timothy Williamson, Graham Priest, and Ole Hjortland)?',
    options: [
      'Logical laws are uniquely analytic truths knowable infallibly a priori and completely immune from empirical or theoretical revision',
      'Deductive validity is strictly inferior to inductive enumeration in mathematics',
      'Logic has no normative bearing on belief revision',
      'Logic is NOT epistemically special or purely analytic: competing logical theories (e.g., Classical vs. LP vs. K₃) are evaluated *abductively* using the same holistic criteria as scientific theories—adequacy to data, strength, simplicity, and explanatory fruitfulness',
    ],
    correctIndex: 3,
    correctExplanation:
      'Breaking from Fregean–Carnapian logical exceptionalism ("logic is analytic, certain, and beyond empirical theory choice"), anti-exceptionalists extend Quinean holism: logical principles are general structural claims about the world/truth evaluated *abductively* alongside mathematics and science, trading off simplicity and inferential strength against paradox resistance.',
    teachingTakeaway:
      'Anti-exceptionalism treats Classical vs. Non-Classical logic like choosing between rival scientific frameworks: abductive theory choice, NOT infallible analytic intuition.',
    distractorAnalysis: {
      0: {
        trapName: 'Logical Exceptionalism (Exact Foil)',
        whyTempting: 'Describes the traditional Frege–Carnap orthodoxy.',
        refutation: 'That is literally *exceptionalism*—the exact doctrine anti-exceptionalists reject!',
      },
      1: {
        trapName: 'Inductivist Overstatement',
        whyTempting: 'Mentions abductive/scientific continuity.',
        refutation: 'Anti-exceptionalists use *abductive* meta-evaluation to pick *deductive* logics, without reducing mathematical proof to enumerative induction.',
      },
      2: {
        trapName: 'Normative Denial',
        whyTempting: 'Harman debated logic’s direct bridge principles for belief revision.',
        refutation: 'Anti-exceptionalism concerns *how we justify/revise logical theories*, not denying logic’s normative role.',
      },
    },
  },
  {
    id: 'log-q99',
    number: 99,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Navya-Nyāya Absences: Anyonyābhāva vs. Saṃsargābhāva',
    sourceAnchor: 'Gaṅgeśa, Tattvacintāmaṇi; Annambhaṭṭa, Tarkasaṃgraha §76; B. K. Matilal (1968)',
    stem: 'In Navya-Nyāya’s fourfold taxonomy of absence (*abhāva*), how does *anyonyābhāva* ("mutual absence," e.g., "A pot is not a cloth") differ structurally from *saṃsargābhāva* ("relational absence," e.g., "There is no pot on the floor")?',
    options: [
      '*Anyonyābhāva* denies a pot exists anywhere in spacetime, whereas *saṃsargābhāva* affirms identity',
      '*Anyonyābhāva* denies *identity* (*tādātmya*: the counterpositive’s limiting relation is identity, meaning "X ≠ Y"), whereas *saṃsargābhāva* denies a non-identity *contact/inherence* occurrence relation (subdivided into prior *prāgabhāva*, posterior *pradhvaṃsābhāva*, and absolute *atyantābhāva*)',
      '*Anyonyābhāva* applies strictly to temporal future non-existence prior to production',
      'Navya-Nyāya rejects both categories as illusory mental projections (*vikalpa*)',
    ],
    correctIndex: 1,
    correctExplanation:
      'B. K. Matilal highlighted how cleanly Navya-Nyāya separates two kinds of "not" via the limiting relation of the counterpositive (*pratiyogitāvacchedaka-saṃbandha*): when the denied relation is *identity* (*tādātmya*), we get *anyonyābhāva* ("A pot is not a cloth": non-identity); when the denied relation is spatial contact, inherence, etc. (*saṃsarga*), we get *saṃsargābhāva*—splitting into before-creation (*prāgabhāva*), after-destruction (*pradhvaṃsābhāva*), and timeless impossibility (*atyantābhāva*: "no color in air").',
    teachingTakeaway:
      '*Anyonyābhāva* = `X ≠ Y` (limiting relation: identity); *Saṃsargābhāva* = `¬R(X, Y)` (limiting relation: contact/inherence; prior, posterior, or absolute).',
    distractorAnalysis: {
      0: {
        trapName: 'Definitions Inverted',
        whyTempting: 'Both denote absences.',
        refutation: '*Anyonyābhāva* specifically denies *identity* between two existing kinds ("pot ≠ cloth"); relational absence denies occurrence in a locus.',
      },
      2: {
        trapName: 'Prāgabhāva Confusion',
        whyTempting: '*Prāgabhāva* is indeed prior non-existence.',
        refutation: 'Prior non-existence before production ("pot before the potter throws clay") is *prāgabhāva*, one of the three subtypes of *saṃsargābhāva*, NOT *anyonyābhāva*.',
      },
      3: {
        trapName: 'Prābhākara / Buddhist Attribution',
        whyTempting: 'Buddhists treat negation as conceptual *apoha*; Prābhākaras reject *abhāva* as a separate category.',
        refutation: 'Navya-Nyāya robustly defends *abhāva* as an objective seventh real ontological category (*padārtha*)!',
      },
    },
  },
  {
    id: 'log-q100',
    number: 100,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Gaṅgeśa’s Siddhāntalakṣaṇa for Vyāpti',
    sourceAnchor: 'Gaṅgeśa, Tattvacintāmaṇi (Anumānakhaṇḍa, Siddhāntalakṣaṇa)',
    stem: 'How does Gaṅgeśa’s final positive definition of *vyāpti* (*Siddhāntalakṣaṇa*) successfully validate universally omnipresent (*kevalānvayī*) inferences like "The pot is nameable, because it is knowable" without referring to an uninstantiated "absence of nameability"?',
    options: [
      'By declaring all *kevalānvayī* attributes logically invalid',
      'By adopting four-valued FDE to assign nameability the value "Both"',
      'By defining *vyāpti* as the *hetu*’s co-occurrence with a *sādhya* that is NOT the counterpositive (*pratiyogin*) of any absolute absence actually residing in the *hetu*’s locus—referencing *real* absences (like absence of clothness on the pot) rather than a fictitious absence of nameability',
      'By invoking Dignāga’s *vipakṣa* exclusion rule literally on empty domains',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Vyāptipañcaka*, checking "locus possessing absence of *sādhya*" fails on *kevalānvayī* targets because "absence of nameability" does not exist in Nyāya ontology. Gaṅgeśa pivots brilliantly in *Siddhāntalakṣaṇa*: inspect all absolute absences that *genuinely reside* on the hetu’s locus (every finite pot lacks elephantness, clothness, etc., so real absences DO reside there!), and verify the *sādhya* (nameability, properly delimited by *sādhyatāvacchedaka*) is NOT the counterpositive of any of them!',
    teachingTakeaway:
      'Gaṅgeśa avoids empty complements (`¬Nameable`) by quantifying over *real absences already sitting on the locus* and checking `Sādhya` isn’t among their absent targets!',
    distractorAnalysis: {
      0: {
        trapName: 'Invalidation Misreading',
        whyTempting: 'Early *Vyāptipañcaka* definitions failed on them.',
        refutation: 'Gaṅgeśa rejects the *definitions*, NOT *kevalānvayī* inferences—his entire goal in *Siddhāntalakṣaṇa* is to validate them!',
      },
      1: {
        trapName: 'Modern Logic Import',
        whyTempting: 'None.',
        refutation: 'Gaṅgeśa works strictly within classical Nyāya two-valued realist property-absence ontology.',
      },
      3: {
        trapName: 'Pūrvapakṣa Regression',
        whyTempting: 'Dignāga’s 3rd mark is famous.',
        refutation: 'Dignāga’s *vipakṣa* exclusion is precisely what breaks down when no *vipakṣa* exists anywhere!',
      },
    },
  },
  // =========================================================================
  // SET III: Q101–Q150 (10 Basic, 13 Intermediate, 14 Advanced, 13 Expert)
  // =========================================================================
  // BASIC (Q101–Q110)
  {
    id: 'log-q101',
    number: 101,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Tarski’s Satisfaction Definition & Variable Assignments',
    sourceAnchor: 'Alfred Tarski, "The Concept of Truth in Formalized Languages" (1933/1956)',
    stem: 'Why does Alfred Tarski’s semantic definition of truth for First-Order Logic define *satisfaction* relative to an infinite variable assignment (`M, s ⊨ φ`) before defining *truth in a model* (`M ⊨ σ`)?',
    options: [
      'Because quantifiers (`∀x`, `∃x`) bind variables inside open subformulas (`Fx`, `Rxy`) that have no standalone truth value until an assignment fixes what `x` denotes',
      'Because First-Order Logic lacks atomic sentences without variables',
      'Because satisfaction replaces the need for a domain of discourse `D` in a model',
      'Because every variable in a sentence must be assigned a unique truth value rather than an object',
    ],
    correctIndex: 0,
    correctExplanation:
      'A closed quantified sentence like `∀x(Fx → ∃y Rxy)` has subformulas `Fx → ∃y Rxy` and `Rxy` containing *free variables*. Open formulas are neither true nor false simpliciter—they are *satisfied* or *not satisfied* by an assignment `s: Var → D`. Truth of a closed sentence `σ` is then defined cleanly as being satisfied by *every* (equivalently, any) assignment `s` in `M`.',
    teachingTakeaway:
      'Satisfaction bridges syntax and truth: open formulas have satisfaction conditions under variable assignments; sentences are satisfied by all (or none) of them.',
    distractorAnalysis: {
      1: {
        trapName: 'Constant-Symbol Blindness',
        whyTempting: 'Many textbook examples start with quantifiers.',
        refutation: 'Closed atomic sentences like `Rab` or `P(c)` have no variables at all, yet quantified formulas force recursive descent into open subformulas.',
      },
      2: {
        trapName: 'Domain Erasure',
        whyTempting: 'Assignments supply individuals to variables.',
        refutation: 'A variable assignment `s` is literally a map *into* the model’s domain `D`—it presupposes `D`.',
      },
      3: {
        trapName: 'Propositional Variable Confusion',
        whyTempting: 'In propositional logic, atoms take truth values.',
        refutation: 'Individual variables in FOL range over *objects* in domain `D`, whereas truth values belong to formulas relative to `(M, s)`.',
      },
    },
  },
  {
    id: 'log-q102',
    number: 102,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Prenex Normal Form',
    sourceAnchor: 'Richard Enderton, A Mathematical Introduction to Logic (§2.4); Alonzo Church (1956)',
    stem: 'Which property holds of transforming any first-order formula `φ` into an equivalent formula `φ*` in *Prenex Normal Form* (all quantifiers shifted to the front)?',
    options: [
      'Prenex Normal Form eliminates all existential quantifiers from `φ`',
      'With careful variable renaming (`α`-conversion) so no free variable is captured, every FOL formula has a *logically equivalent* Prenex Normal Form (`⊢ φ ↔ φ*`)',
      'Prenex Normal Form is valid only in Intuitionistic Logic, not Classical FOL',
      'Shifting quantifiers out from under negations preserves the exact quantifier type (`¬∀x Fx` becomes `∀x ¬Fx`)',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Classical FOL (assuming non-empty domains), classical quantifier-negation (`¬∀x φ ↔ ∃x ¬φ`) and quantifier-distribution rules (when `x` is not free in `ψ`, `(∀x φ ∧ ψ) ↔ ∀x(φ ∧ ψ)`, and `(∀x φ → ψ) ↔ ∃x(φ → ψ)`) let every formula be rewritten into an *equivalent* Prenex Normal Form `Q₁x₁…Qₙxₙ M` with quantifier-free matrix `M`.',
    teachingTakeaway:
      'Prenex Normal Form preserves *logical equivalence* (unlike Skolemization, which only preserves *satisfiability*), provided bound variables are renamed first and negation flips `∀↔∃`.',
    distractorAnalysis: {
      0: {
        trapName: 'Skolemization Conflation',
        whyTempting: 'Skolemization does remove existential quantifiers.',
        refutation: 'Removing existential quantifiers in favor of Skolem functions is *Skolemization*, NOT Prenex Normal Form.',
      },
      2: {
        trapName: 'Constructive Reversal',
        whyTempting: 'Intuitionistic logic shares standard syntax.',
        refutation: 'Prenex Normal Form actually *fails* in Intuitionistic FOL because `(∀x Fx → ψ) → ∃x(Fx → ψ)` and `¬∀x Fx → ∃x ¬Fx` are non-constructive!',
      },
      3: {
        trapName: 'Quantifier-Flip Neglect',
        whyTempting: 'Easy mechanical slip when moving quantifiers past `¬` or antecedent `→`.',
        refutation: 'Pulling a quantifier out across `¬` or the antecedent of `→` always flips `∀` to `∃` and `∃` to `∀`.',
      },
    },
  },
  {
    id: 'log-q103',
    number: 103,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Syntactic Turnstile (⊢) vs. Semantic Turnstile (⊨)',
    sourceAnchor: 'Kurt Gödel (1929/1930); Elliott Mendelson, Introduction to Mathematical Logic',
    stem: 'What exact pair of metalogical theorems bridges syntactic provability (`Γ ⊢ φ`) and semantic logical consequence (`Γ ⊨ φ`) in First-Order Logic?',
    options: [
      'Decidability (`Γ ⊢ φ ⇒` halting) and Compactness (`Γ ⊨ φ ⇒` finite)',
      'Cut-Elimination (`⊢ φ ⇒` cut-free) and Craig Interpolation',
      'Soundness (`Γ ⊢ φ ⇒ Γ ⊨ φ`) and Gödel’s Completeness Theorem (`Γ ⊨ φ ⇒ Γ ⊢ φ`)',
      'Löwenheim–Skolem (`⊨ φ ⇒` countable) and Tarski’s Undefinability',
    ],
    correctIndex: 2,
    correctExplanation:
      'The single turnstile `⊢` tracks finite syntactic symbol manipulation via axioms and rules; the double turnstile `⊨` tracks truth across all model-theoretic structures. *Soundness* guarantees our proof system never derives semantic falsehoods (`⊢ ⇒ ⊨`); *Completeness* (Gödel 1929/1930) guarantees our proof system is strong enough to derive every semantic consequence (`⊨ ⇒ ⊢`).',
    teachingTakeaway:
      'Soundness = proofs never lie (`⊢ ⇒ ⊨`); Completeness = proofs miss no logical truth (`⊨ ⇒ ⊢`). Together they make syntactic and semantic consequence coextensive in FOL.',
    distractorAnalysis: {
      0: {
        trapName: 'Decidability–Completeness Trap',
        whyTempting: 'Both sound like ideal proof-system virtues.',
        refutation: 'FOL is complete yet *undecidable* (Church–Turing): there is a complete proof checker, not a halting decision procedure for non-validities.',
      },
      1: {
        trapName: 'Internal Proof-Theory Pairing',
        whyTempting: 'Both are celebrated structural theorems.',
        refutation: 'Cut-Elimination relates two *syntactic* proof formats; it does not equate `⊢` with `⊨`.',
      },
      3: {
        trapName: 'Model Size vs. Truth Confusion',
        whyTempting: 'Both involve `⊨`.',
        refutation: 'Löwenheim–Skolem governs *cardinalities* of models, and Tarski’s theorem blocks internal arithmetic truth definitions.',
      },
    },
  },
  {
    id: 'log-q104',
    number: 104,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Semi-Decidability (RE) of FOL Validity',
    sourceAnchor: 'Alonzo Church (1936); Alan Turing (1936)',
    stem: 'In what precise sense is validity in First-Order Logic (`⊨ φ`) *semi-decidable* (recursively enumerable) despite being *undecidable*?',
    options: [
      'An algorithm can enumerate all valid FOL formulas and eventually halt with "Yes" for any valid `φ`, though no algorithm can always halt with "No" on invalid formulas',
      'An algorithm can decide validity in polynomial time for sentences with at most five quantifiers',
      'An algorithm always halts with "No" on invalid formulas, though it may loop forever on valid ones',
      'Neither validities nor non-validities can be systematically enumerated by any Turing machine',
    ],
    correctIndex: 0,
    correctExplanation:
      'By Gödel’s Completeness Theorem, `⊨ φ` iff `⊢ φ`. Because formal proofs are finite syntactic objects checkable by an algorithm, a Turing machine can dovetail through all proofs and halt whenever it finds a proof of `φ`—making `{φ : ⊨ φ}` *recursively enumerable (RE)*. If `{φ : ⊭ φ}` were *also* RE, FOL validity would be decidable, contradicting Church’s Theorem!',
    teachingTakeaway:
      'Completeness makes FOL validities *RE* (a finder halts on Yes); Church’s Theorem proves non-validities are *not RE* (no general finder halts on No).',
    distractorAnalysis: {
      1: {
        trapName: 'Quantifier-Bound Myth',
        whyTempting: 'Monadic FOL is decidable.',
        refutation: 'With even a single binary relation, `∀∃` prefixes already encode Turing machines and yield undecidability!',
      },
      2: {
        trapName: 'Co-RE Inversion',
        whyTempting: 'Easy to confuse which side is RE.',
        refutation: 'Invalid FOL formulas may only have *infinite* countermodels—you cannot finitely search all infinite models, so non-validity is NOT RE (not co-RE validity).',
      },
      3: {
        trapName: 'Arithmetical-Truth Overreach',
        whyTempting: 'True arithmetic (`Th(ℕ)`) is neither RE nor co-RE!',
        refutation: 'True *arithmetic* is non-RE (by Gödel’s Incompleteness), whereas pure *FOL validity* IS RE (by Gödel’s Completeness)!',
      },
    },
  },
  {
    id: 'log-q105',
    number: 105,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Jaina Saptabhaṅgī & Syādvāda',
    sourceAnchor: 'Mallavādin; Samantabhadra, Āptamīmāṃsā; Vidyānandi; B. K. Matilal (1981)',
    stem: 'In Jaina *Syādvāda* (doctrine of qualified assertion) and *Saptabhaṅgī* (sevenfold predication), what does the operator *syāt* ("in a certain respect / from a standpoint") accomplish in predicates like "syāt a pot exists (`asti`)" and "syāt it does not exist (`nāsti`)"?',
    options: [
      'It endorses unconditional contradiction (`P ∧ ¬P` in the exact same respect) to reject all rational discourse',
      'It indexes truth claims to specific perspectives/parameters (*naya*—substance, place, time, mode), allowing distinct aspects to hold without violating non-contradiction in the *same* respect',
      'It reduces every statement to subjective agnosticism ("maybe yes, maybe no")',
      'It restricts truth exclusively to eternal unchanging substances',
    ],
    correctIndex: 1,
    correctExplanation:
      'As B. K. Matilal stressed, *syāt* in Jaina *anekāntavāda* (many-sidedness of reality) is NOT skeptical doubt ("perhaps"). Rather, it functions like a contextual standpoint index: from the standpoint of its own clay-nature, time, and place, a pot *is*; from the standpoint of gold-nature or another location, it *is not*; when both are stated successively (`syād asti ca nāsti ca`), or simultaneously without sequential qualification (*avaktavya*, inexpressible in a single unitary predicate), all seven *bhaṅgas* combine `{+, -, 0}` coherently.',
    teachingTakeaway:
      'Read *syāt* as *"under parameter P"* (contextual/perspective indexing), NOT *"maybe"*—and *avaktavya* as simultaneous non-separable joint assertion.',
    distractorAnalysis: {
      0: {
        trapName: 'Crude Dialetheic Caricature',
        whyTempting: 'Opponents like Śaṅkara accused Jainism of flat contradiction.',
        refutation: 'Jaina logicians explicitly deny `P ∧ ¬P` in the *exact same* respect, place, time, and mode—indexing removes the contradiction.',
      },
      2: {
        trapName: 'Agnostic Mistranslation of Syāt',
        whyTempting: 'Sanskrit optative *syāt* can mean "it might be" in ordinary prose.',
        refutation: 'In technical Jaina logic, *syāt* is a technical conditional/standpoint particle (*anekānta* qualifier), not probabilistic skepticism.',
      },
      3: {
        trapName: 'Ekāntavāda Reduction',
        whyTempting: 'Advaita or Parmenides privileges unchanging being.',
        refutation: 'Jainism treats reality (*sat*) as *utpāda-vyaya-dhrauvya-yukta*—simultaneously persistence, origination, and cessation—refusing one-sided absolutism (*ekāntavāda*).',
      },
    },
  },
  {
    id: 'log-q106',
    number: 106,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'FDE Four Truth Values: Gap vs. Glut',
    sourceAnchor: 'Nuel Belnap (1977), "A Useful Four-Valued Logic"; J. Michael Dunn (1976)',
    stem: 'In Belnap–Dunn Four-Valued Logic (FDE, `Four = {T, F, N, B}`), how do the two non-classical values `N` (Neither/Gap) and `B` (Both/Glut) differ with respect to *designated* truth values and paracomplete vs. paraconsistent failure?',
    options: [
      'Both `N` and `B` are undesignated, so neither supports truth-preservation',
      '`N` (`∅`) is undesignated—invalidating Law of Excluded Middle `p ∨ ¬p`—whereas `B` (`{T, F}`) IS designated, preserving contradictions while invalidating Explosion (`p, ¬p ⊬ q`)',
      '`N` is designated while `B` is undesignated, validating Explosion',
      'FDE treats `N` as "false" and `B` as "undefined," making it identical to classical logic',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of FDE’s four values as subsets of `{T, F}` representing what a database has been told: `T = {T}` (told true only), `F = {F}` (told false only), `N = ∅` (told neither: gap), and `B = {T, F}` (told both: glut). Designated values (containing `T`) are `{T, B}`: when `p = N`, `p ∨ ¬p = N ∉ {T, B}` (so LEM fails, just like `K₃`); when `p = B` and `q = F`, `p` and `¬p` are both `B ∈ {T, B}` while `q` is `F` (so Explosion fails, just like `LP`).',
    teachingTakeaway:
      'FDE combines `K₃` (no gaps designated → LEM fails) and `LP` (gluts designated → Explosion fails): designated set = `{ {T}, {T,F} }`.',
    distractorAnalysis: {
      0: {
        trapName: 'Paraconsistency Erasure',
        whyTempting: 'In `K₃`, the third value is undesignated.',
        refutation: 'If `B` were undesignated, FDE couldn’t have gluts count as true and would collapse into `K₃` (where Explosion holds vacuously!).',
      },
      2: {
        trapName: 'Value Inversion',
        whyTempting: 'Easy to swap `N` and `B` labels.',
        refutation: 'Being told *nothing* (`N`) does not contain True; being told *both* (`B`) DOES contain True, so `B` is designated and `N` is not.',
      },
      3: {
        trapName: 'Classical Collapse',
        whyTempting: 'Negation in FDE maps `T↔F`, `N→N`, `B→B`.',
        refutation: 'Neither `N` nor `B` reduces to classical bivalence, and FDE validates NO tautologies (`∅ ⊬ φ`)!',
      },
    },
  },
  {
    id: 'log-q107',
    number: 107,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Sorites Paradox & The Tolerance Principle',
    sourceAnchor: 'Eubulides of Miletus (via Diogenes Laertius II.108); Crispin Wright (1975)',
    stem: 'What formal premise in Eubulides’s *Sorites* ("Heap") paradox drives the absurd conclusion that a single grain of sand is already a heap (or that 10,000 grains are not)?',
    options: [
      'A semantic self-reference loop claiming "This grain is not part of a heap"',
      'A *Tolerance Principle* (`∀n (Heap(n) → Heap(n − 1))`): the inductive step claiming a single-grain difference can never turn a heap into a non-heap, which iterates by Modus Ponens across thousands of steps',
      'An assumption that natural numbers lack a least element (failure of well-ordering)',
      'A modal scope confusion between `□Heap(n)` and `Heap(n)`',
    ],
    correctIndex: 1,
    correctExplanation:
      'The Sorites paradox pairs a clear base case (`Heap(10,000)`) with a *Tolerance Principle* (Crispin Wright’s term): vague predicates like *heap*, *bald*, or *red* appear insensitive to imperceptibly small changes (`∀n (Fn → Fn−1)`). Applying Modus Ponens 9,999 times (or Universal Instantiation + Mathematical Induction) forces `Heap(1)`.',
    teachingTakeaway:
      'Every Sorites solution must break the chain somewhere: Epistemicism denies Tolerance (`∃n (Fn ∧ ¬Fn−1)`), Supervaluationism makes Tolerance false without a determinately true witness, and Fuzzy Logic degrades Modus Ponens across degrees.',
    distractorAnalysis: {
      0: {
        trapName: 'Liar–Sorites Conflation',
        whyTempting: 'Both are classic ancient Megarian puzzles by Eubulides.',
        refutation: 'Self-reference generates the *Liar*, whereas *Sorites* needs no self-reference—only a vague predicate and incremental steps.',
      },
      2: {
        trapName: 'Order-Theory Misattribution',
        whyTempting: 'Looks like an induction trick.',
        refutation: 'In fact, the least-number principle is *literally what produces* a sharp cutoff if Tolerance is classically negated (`∃n (Heap(n) ∧ ¬Heap(n−1))`)!',
      },
      3: {
        trapName: 'Modal Operator Distractor',
        whyTempting: 'Supervaluationism sometimes uses modal-style `Determinately` operators.',
        refutation: 'The core Sorites argument runs purely in non-modal predicate logic with base case + tolerance step.',
      },
    },
  },
  {
    id: 'log-q108',
    number: 108,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Grelling–Nelson Heterological Paradox',
    sourceAnchor: 'Kurt Grelling & Leonard Nelson (1908); Frank Ramsey (1925)',
    stem: 'Define an adjective as *heterological* iff it does NOT apply to itself (e.g., "monosyllabic" is heterological because "monosyllabic" has five syllables). Why does asking whether "heterological" is heterological replicate Russell’s Paradox?',
    options: [
      'Because "heterological" applies to itself iff it does NOT apply to itself (`Het("het") ↔ ¬Het("het")`), instantiating the exact diagonal self-non-membership schema of `R ∈ R ↔ R ∉ R`',
      'Because no English adjective can meaningfully describe linguistic strings',
      'Because "autological" and "heterological" are vague Sorites predicates with borderline cases',
      'Because "heterological" contains a hidden quantifier over uncountably many real numbers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Grelling and Nelson (1908) translated Russell’s set-theoretic diagonal (`x ∈ R ↔ x ∉ x`) into pure semantics (`Het(⌜P⌝) ↔ ¬TrueOf(P, ⌜P⌝)`). Substituting `P = "heterological"` yields `"heterological" is heterological iff "heterological" is NOT heterological`. Notice Frank Ramsey’s famous 1925 distinction: Russell’s is a *logical/set-theoretic* paradox (Group A), whereas Grelling’s, Berry’s, and the Liar are *semantic* paradoxes (Group B) relying on meaning/denotation/truth.',
    teachingTakeaway:
      'Grelling’s Paradox is Russell’s Paradox in adjectival clothes—and marks the key boundary in Ramsey’s split between *logical* (set/property) and *semantic* (truth/satisfaction) paradoxes.',
    distractorAnalysis: {
      1: {
        trapName: 'Sweeping Type Ban',
        whyTempting: 'Resembles Carnap/Tarski metalanguage restrictions.',
        refutation: '"English", "polysyllabic", and "short" effortlessly and consistently apply to themselves (*autological*) without paradox.',
      },
      2: {
        trapName: 'Vagueness Misdiagnosis',
        whyTempting: 'Some predicates like "long" are vague.',
        refutation: 'Even with sharp, crystal-clear mathematical predicates (e.g., "written with an even number of letters"), Grelling’s paradox strikes in full force.',
      },
      3: {
        trapName: 'Cantor Cardinality Confusion',
        whyTempting: 'Cantor’s theorem uses the same diagonal skeleton.',
        refutation: 'Grelling’s contradiction requires only finite expressions and one semantic satisfaction predicate—no uncountable infinities.',
      },
    },
  },
  {
    id: 'log-q109',
    number: 109,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Frege’s Sense (Sinn) vs. Reference (Bedeutung)',
    sourceAnchor: 'Gottlob Frege, "Über Sinn und Bedeutung" ("On Sense and Reference", 1892)',
    stem: 'How does Gottlob Frege’s distinction between *Sinn* (sense / mode of presentation) and *Bedeutung* (reference / semantic value) solve "Frege’s Puzzle" about why "Hesperus = Phosphorus" is an informative astronomical discovery whereas "Hesperus = Hesperus" is trivial?',
    options: [
      'Because "Hesperus" and "Phosphorus" refer to two different celestial objects that merely look similar',
      'Because both names share the same *Bedeutung* (the planet Venus, making the identity true), yet express *different Sinne* (evening-star vs. morning-star modes of presentation), giving the two sentences different *Thoughts* (*Gedanken*) and cognitive values',
      'Because identity statements `a = b` express purely metalinguistic relations between ink marks rather than about objects',
      'Because the *Bedeutung* of any declarative sentence is the mental image inside the speaker’s mind',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *On Sense and Reference* (1892), Frege rejects his earlier *Begriffsschrift* metalinguistic view (which failed to explain why `a = b` tells us something substantive about the heavens, not just conventions of naming). Instead, he splits meaning: *Bedeutung* is the designated object (for names, Venus; for sentences, The True or The False), while *Sinn* is the objective, public mode of presentation containing the cognitive content (*Gedanke* / Thought). Because the *Sinne* differ, learning `Hesperus = Phosphorus` extends empirical knowledge.',
    teachingTakeaway:
      'Same *Bedeutung* (Venus) + different *Sinne* (Evening Star vs. Morning Star) = true yet epistemically informative identity!',
    distractorAnalysis: {
      0: {
        trapName: 'Reference Split Error',
        whyTempting: 'Explains why someone might believe one and doubt the other.',
        refutation: 'If their *Bedeutungen* differed, "Hesperus = Phosphorus" would simply be *false*, not an informative truth!',
      },
      2: {
        trapName: '1879 Begriffsschrift Regression',
        whyTempting: 'Frege *himself* held a metalinguistic sign-identity view in 1879.',
        refutation: 'Frege explicitly *abandoned* the metalinguistic account in 1892 because "names are arbitrary signs" makes `a = b` record mere linguistic convention rather than astronomical fact.',
      },
      3: {
        trapName: 'Psychologism (*Vorstellung*) Confusion',
        whyTempting: 'Confuses Fregean *Sinn* with mental ideas.',
        refutation: 'Frege fiercely distinguished subjective private *Vorstellung* (idea/image) from *objective, shareable* *Sinn* AND from *Bedeutung* (truth-value for sentences)!',
      },
    },
  },
  {
    id: 'log-q110',
    number: 110,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Aristotelian First-Figure Perfect Syllogisms',
    sourceAnchor: 'Aristotle, Prior Analytics I.4 (25b32–26b33)',
    stem: 'Why did Aristotle classify the four First-Figure syllogisms—**Barbara** (AAA-1), **Celarent** (EAE-1), **Darii** (AII-1), and **Ferio** (EIO-1)—as *perfect* (*teleios*) syllogisms?',
    options: [
      'Because they are the only valid categorical syllogisms across all four figures',
      'Because they require NO external steps—such as conversion (*antistrophē*) or *reductio ad impossible*—to make the necessity of their conclusion immediately evident from the *dictum de omni et nullo*',
      'Because they remain valid even when all universal premises have empty subject classes',
      'Because their middle term appears as the predicate of both premises',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Prior Analytics* I.1 and I.4, a syllogism is *perfect* when nothing further is needed beyond what is explicitly stated in the premises for the necessity of the conclusion to be transparent (via what later medieval logicians called *dictum de omni et nullo*: what holds of every member of `M` holds of every/some `S` included in `M`). Imperfect syllogisms in Figures II and III are *proven* valid by reducing them to Barbara/Celarent/Darii/Ferio via conversion, subalternation, or *reductio*.',
    teachingTakeaway:
      'Perfect ≠ "solely valid": Figures II and III contain genuinely valid syllogisms (Cesare, Camestres, Darapti, etc.), they are just *imperfect* because they need reduction to Figure I.',
    distractorAnalysis: {
      0: {
        trapName: 'Validity-Perfection Conflation',
        whyTempting: 'Other figures are called "imperfect."',
        refutation: 'Aristotle proves 10 more valid syllogisms in Figures II and III (and 5 indirect/Figure IV forms)—"imperfect" means *needing proof-reduction*, not invalid!',
      },
      2: {
        trapName: 'Boolean Import Projection',
        whyTempting: 'In Figure I, Barbara, Celarent, Darii, Ferio actually *do* happen to remain Boolean-valid!',
        refutation: 'While those four *do* survive empty classes (unlike Darapti/Felapton), that is a modern Boolean feature, NOT Aristotle’s definition of *teleios* ("self-evident without reduction").',
      },
      3: {
        trapName: 'Figure II Swap',
        whyTempting: 'Easy to mix up middle-term positions.',
        refutation: 'Middle term as predicate of both premises (`P–M, S–M`) defines **Figure II**; Figure I puts the middle as subject of the major and predicate of the minor (`M–P, S–M`).',
      },
    },
  },
  // INTERMEDIATE (Q111–Q123)
  {
    id: 'log-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Tennenbaum’s Theorem on Non-Standard Arithmetic',
    sourceAnchor: 'Stanley Tennenbaum (1959); Richard Kaye, Models of Peano Arithmetic (Ch. 11)',
    stem: 'What striking computability barrier does **Tennenbaum’s Theorem** (1959) establish regarding countable non-standard models of Peano Arithmetic (PA)?',
    options: [
      'No non-standard models of PA exist at any infinite cardinality',
      'Every countable non-standard model of PA fails to have computable addition OR computable multiplication—the standard natural numbers `ℕ` are the *only* countable model of PA whose operations are recursive',
      'Every non-standard model of PA has a decidable first-order theory',
      'PA cannot prove the existence of infinite prime numbers in non-standard models',
    ],
    correctIndex: 1,
    correctExplanation:
      'Compactness and Löwenheim–Skolem guarantee countable non-standard models of PA with infinite elements `c > 0, 1, 2, …` exist. Yet Stanley Tennenbaum proved (1959) that if a countable model `M ⊨ PA` has *either* computable addition `+` *or* computable multiplication `×` (on domain `ℕ`), then `M` must be isomorphic to the standard model `ℕ`! Intuitively, any non-standard element `c` can code a non-computable recursively inseparable pair of sets via prime divisibility (`pᵢ | c`), forcing `+` and `×` to encode uncomputable information.',
    teachingTakeaway:
      'First-order PA cannot exclude non-standard models *isomorphically*, yet Tennenbaum shows *computability* pins `ℕ` down uniquely among countable models of PA!',
    distractorAnalysis: {
      0: {
        trapName: 'Compactness Denial',
        whyTempting: 'Wishes PA were categorical.',
        refutation: 'By Compactness + Downward Löwenheim–Skolem, PA has infinitely many non-isomorphic countable non-standard models.',
      },
      2: {
        trapName: 'Decidability Error',
        whyTempting: 'Wait—Presburger Arithmetic (`+` only) IS decidable.',
        refutation: 'Every model of PA satisfies PA + Robinson Q, which makes its complete theory non-computable (undecidable)!',
      },
      3: {
        trapName: 'Theorem-Transfer Failure',
        whyTempting: 'Thinks weird elements break Euclid’s proof.',
        refutation: 'Because non-standard models satisfy *all* theorems of PA, Euclid’s theorem ("for every x there is a prime > x") holds inside every non-standard model too!',
      },
    },
  },
  {
    id: 'log-q112',
    number: 112,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Glivenko’s Theorem & Double-Negation Embedding',
    sourceAnchor: 'Valery Glivenko (1929); Kurt Gödel (1933); Gerhard Gentzen (1933)',
    stem: 'What does **Glivenko’s Theorem** (1929) prove about the relationship between Classical Propositional Logic (CPC) and Intuitionistic Propositional Logic (IPC), and where does it break down?',
    options: [
      'A propositional formula `φ` is classically valid iff `φ` itself is intuitionistically valid',
      'For propositional formulas, `⊢_CPC φ` iff `⊢_IPC ¬¬φ`—yet this direct outer-`¬¬` equivalence *fails* in First-Order Logic (requiring Gödel–Gentzen’s deep `¬¬`-translation inside quantifiers and disjunctions)',
      'Glivenko’s Theorem extends identically to all first-order sentences without modifying `∀` or `∃`',
      'Intuitionistic Propositional Logic cannot prove `¬¬(p ∨ ¬p)`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Glivenko (1929) proved that in *propositional* logic, prefixing a single outer `¬¬` suffices: `⊢_CPC φ ⇔ ⊢_IPC ¬¬φ` (for instance, `⊢_IPC ¬¬(p ∨ ¬p)` IS intuitionistically provable!). However, in First-Order Intuitionistic Logic (IQC), the classical double-negation shift `∀x ¬¬Fx → ¬¬∀x Fx` fails in Kripke models, so `¬¬∀x(Px ∨ ¬Px)` is *unprovable* in IQC! Gödel and Gentzen fixed this by pushing `¬¬` *inside* subformulas (`∃x A` translates to `¬∀x ¬A^N`, `A ∨ B` to `¬(¬A^N ∧ ¬B^N)`).',
    teachingTakeaway:
      'Propositional Glivenko: just put `¬¬` on the *outside* (`⊢_CPC φ ⇔ ⊢_IPC ¬¬φ`). First-Order Gödel–Gentzen: must translate `∨` and `∃` *inside*!',
    distractorAnalysis: {
      0: {
        trapName: 'Identity Collapse',
        whyTempting: 'Forgets the double negation.',
        refutation: '`p ∨ ¬p` and `((p → q) → p) → p` (Peirce’s Law) are classically valid yet fail in IPC.',
      },
      2: {
        trapName: 'Quantifier Over-Extension',
        whyTempting: 'Assumes propositional tricks lift freely to FOL.',
        refutation: 'Double-negation shift (`∀x ¬¬Px → ¬¬∀x Px`) fails in intuitionistic predicate logic, blocking naive Glivenko extension.',
      },
      3: {
        trapName: 'Refutation Illusion',
        whyTempting: 'Since `p ∨ ¬p` fails in IPC, learners assume `¬¬(p ∨ ¬p)` fails too.',
        refutation: 'By IPC axioms, `¬(p ∨ ¬p)` entails both `¬p` and `¬¬p`, contradiction—so `¬¬(p ∨ ¬p)` IS an intuitionistic theorem! Intuitionism never affirms `¬(p ∨ ¬p)`.',
      },
    },
  },
  {
    id: 'log-q113',
    number: 113,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Gentzen’s Cut Rule & Subformula Property',
    sourceAnchor: 'Gerhard Gentzen, "Investigations into Logical Deduction" (1934–35)',
    stem: 'In Gentzen’s Sequent Calculus (`LK`), why is the **Cut-Elimination Theorem (Hauptsatz)**—showing every proof using the Cut rule (`Γ ⊢ Δ, A` and `A, Π ⊢ Λ` yielding `Γ, Π ⊢ Δ, Λ`) can be transformed into a Cut-free proof—so vital for metalogic?',
    options: [
      'Because Cut-free proofs satisfy the *Subformula Property* (every formula appearing anywhere in the proof is a subformula of the final conclusion), immediately yielding consistency (`⊬ ∅`), interpolation, and proof-search control',
      'Because Cut-free proofs are always exponentially shorter than proofs with Cut',
      'Because removing Cut turns First-Order Logic into a decidable propositional calculus',
      'Because Cut is an unsound inference rule that allows deriving contradictions',
    ],
    correctIndex: 0,
    correctExplanation:
      'The Cut rule mirrors using an intermediate lemma `A`—which disappears from the final sequent `Γ, Π ⊢ Δ, Λ`! Without Cut, every rule in `LK` only builds up or moves subformulas of the end-sequent (the *Subformula Property*). Hence an empty sequent `⊢` (contradiction) can NEVER have a Cut-free proof because it has no subformulas to build from—giving a direct consistency proof of pure logic, plus Craig Interpolation and disjunction/existence properties in `LJ`!',
    teachingTakeaway:
      'Cut = introducing a "disappearing lemma" `A`; Cut-Elimination = all steps remain subformulas of the goal—guaranteeing consistency, though proofs can blow up hyper-exponentially in length!',
    distractorAnalysis: {
      1: {
        trapName: 'Proof-Length Inversion',
        whyTempting: 'Simpler structure sounds shorter.',
        refutation: 'Exact opposite! Eliminating Cut (lemmas) causes *super-exponential (tower of 2s)* proof blowup (Statman/Orevkov)!',
      },
      2: {
        trapName: 'Decidability Fallacy',
        whyTempting: 'Subformula property helps backward proof search.',
        refutation: 'In FOL, the `∀R`/`∃L` and contraction rules let quantified instances multiply indefinitely without violating the subformula property—leaving FOL undecidable.',
      },
      3: {
        trapName: 'Soundness Misconception',
        whyTempting: 'Wonders why Gentzen eliminated it.',
        refutation: 'Cut (transitive lemma chaining) is 100% *sound* and indispensable for human-sized proofs; Gentzen proved it *admissible/redundant*, not unsound.',
      },
    },
  },
  {
    id: 'log-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Skolemization: Equisatisfiability vs. Equivalence',
    sourceAnchor: 'Thoralf Skolem (1920); Melvin Fitting, First-Order Logic and Automated Theorem Proving',
    stem: 'When Skolemizing `∀x ∃y R(x, y)` into `∀x R(x, f(x))` by replacing `∃y` with a fresh Skolem function `f(x)`, what exact semantic relationship holds between the two sentences?',
    options: [
      'They are *logically equivalent* in the original vocabulary',
      'They are *equisatisfiable*: `∀x R(x, f(x))` entails `∀x ∃y R(x, y)`, and every model of `∀x ∃y R(x, y)` can be expanded (using Choice) to interpret `f` so it satisfies `∀x R(x, f(x))`',
      '`∀x ∃y R(x, y)` logically entails `∀x R(x, f(x))` in every interpretation of `f`',
      'Skolemization preserves *validity* rather than *satisfiability*, so it is applied directly to the goal formula to be proved',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice the asymmetry! `∀x R(x, f(x)) ⊨ ∀x ∃y R(x, y)` holds in every structure interpreting `f`, whereas `∀x ∃y R(x, y) ⊭ ∀x R(x, f(x))` (an arbitrary function `f` in a model of `∀x∃y R(x,y)` might pick the *wrong* witness!). However, *some* expansion `(M, f^M)` exists whenever `M ⊨ ∀x∃y R(x,y)`, so the two are *equisatisfiable*. That is why automated refutation provers negate the target theorem first (`¬Theorem`), Skolemize `¬Theorem` to test unsatisfiability, and run Resolution/Herbrand.',
    teachingTakeaway:
      'Skolemization preserves **satisfiability** (not equivalence, not validity)! To check validity of `φ`, negate `φ` first, then Skolemize `¬φ` for unsatisfiability.',
    distractorAnalysis: {
      0: {
        trapName: 'Equivalence Overclaim',
        whyTempting: 'Prenex Normal Form preserves equivalence.',
        refutation: 'They don’t even share the same signature (`f` is fresh), and an existing interpretation of `f` need not choose witnesses.',
      },
      2: {
        trapName: 'Witness Guarantee Illusion',
        whyTempting: 'If a witness exists for each `x`, surely `f(x)` names it.',
        refutation: 'An *arbitrary* `M`-interpretation of `f` might map `x` to something not satisfying `R(x, f(x))`; you must *expand* `M` by choosing a *specific* `f^M`.',
      },
      3: {
        trapName: 'Polarity Reversal Error',
        whyTempting: 'Very common error in automated deduction.',
        refutation: 'Skolemizing an unnegated *goal* `∀x∃y R(x,y)` creates `∀x R(x,f(x))` which is *not* valid even if `∀x∃y R(x,y)` is! (`Herbrandization` dualizes `∀` when preserving validity.)',
      },
    },
  },
  {
    id: 'log-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Linear Logic Exponentials (`!A`) & Resource Accounting',
    sourceAnchor: 'Jean-Yves Girard, "Linear Logic" (Theoretical Computer Science, 1987)',
    stem: 'In Girard’s **Linear Logic**, why does removing the structural rules of *Contraction* and *Weakening* make `A ⊸ (A ⊗ A)` invalid in general, and how does the exponential modality `!A` ("of course `A`") restore classical reuse on demand?',
    options: [
      'Without Contraction/Weakening, every linear hypothesis `A` is a consumable resource usable *exactly once*; prefixing `!A` explicitly re-enables unlimited copying (Contraction: `!A ⊢ !A ⊗ !A`) and discarding (Weakening: `!A ⊢ 1`) ONLY for marked formulas',
      'Linear Logic bans Modus Ponens so premises cannot be combined at all',
      '`!A` denotes modal necessity across Kripke possible worlds (`□A` in S5)',
      'Removing Contraction invalidates `A ⊢ A` (Identity) for all atomic formulas',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Classical/Intuitionistic logic, `A ⊢ A ∧ A` (duplication via Contraction) and `A, B ⊢ A` (discarding via Weakening) treat truths as inexhaustible facts. Linear Logic drops Contraction and Weakening globally so hypotheses act like physical tokens ($5 buys coffee `A ⊸ B`, consuming the $5). Girard’s *exponential* `!A` ("of course `A`") turns `A` into a *reusable, erasable* resource—letting Intuitionistic Logic embed faithfully into Linear Logic via Girard’s translation `A → B ≡ (!A) ⊸ B`!',
    teachingTakeaway:
      'Linear hypotheses must be spent *once*; `!A` is an "unlimited-supply printer" enabling Contraction/Weakening selectively without collapsing resource-sensitivity globally.',
    distractorAnalysis: {
      1: {
        trapName: 'Rule Confusion',
        whyTempting: 'Knows standard rules are restricted.',
        refutation: 'Linear implication `A ⊸ B` still satisfies Modus Ponens (`A, A ⊸ B ⊢ B`)—it just *consumes* `A` and `A ⊸ B` in the process!',
      },
      2: {
        trapName: 'S5 Modal Reduction',
        whyTempting: 'Girard explicitly called `!` an S4-like modality.',
        refutation: '`!` obeys *S4-style* modal axioms (`!A ⊢ A`, `!A ⊢ !!A`) rather than S5, and its core role is structural Contraction/Weakening control, not alethic necessity.',
      },
      3: {
        trapName: 'Identity Destruction Myth',
        whyTempting: 'Non-reflexive logics exist.',
        refutation: 'Linear Logic preserves Identity (`A ⊢ A`) and Cut (`A ⊢ B`, `B ⊢ C` ⇒ `A ⊢ C`) intact—it drops *Contraction* and *Weakening*, NOT Identity.',
      },
    },
  },
  {
    id: 'log-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Epistemic Logic Axioms: K, T, 4, 5',
    sourceAnchor: 'Jaakko Hintikka, Knowledge and Belief (1962)',
    stem: 'In Hintikka-style Epistemic Logic (`Kφ` = "agent knows `φ`", `Bφ` = "agent believes `φ`"), which standard modal axiom cleanly separates **Knowledge** from **Belief**, and what do Axioms 4 and 5 add epistemically?',
    options: [
      'Axiom D (`Kφ → ¬K¬φ`) separates knowledge from belief; Axioms 4 and 5 ensure fallibilism',
      'Axiom T (*Factivity*: `Kφ → φ`) separates knowledge from potentially false belief (which obeys D, `Bφ → ¬B¬φ`); Axiom 4 (`Kφ → KKφ`) expresses *Positive Introspection*, and Axiom 5 (`¬Kφ → K¬Kφ`) expresses *Negative Introspection*',
      'Axiom B (`φ → K¬K¬φ`) separates knowledge from belief, while Axiom 4 expresses epistemic modesty',
      'Axiom 5 (`¬Kφ → K¬Kφ`) is required for factivity, while Axiom T asserts universal ignorance',
    ],
    correctIndex: 1,
    correctExplanation:
      'You cannot *know* a falsehood (`Kφ → φ`, Axiom T / Truth), though you can rationally *believe* one—so rational belief logic commonly takes **KD45** (consistent, introspective belief without factivity), whereas idealized S4/S5 epistemic logic takes **KT4** or **KT45** (S5), adding *Positive Introspection* ("if I know `φ`, I know that I know `φ`") and *Negative Introspection* ("if I don’t know `φ`, I know that I don’t know `φ`").',
    teachingTakeaway:
      'Belief = **KD45** (consistent, not factive); Knowledge = **KT4** (factive + KK) or **S5** (adding negative introspection `¬Kφ → K¬Kφ`, hotly contested by externalists!).',
    distractorAnalysis: {
      0: {
        trapName: 'Consistency vs. Factivity Swap',
        whyTempting: 'Both distinguish rational epistemic states.',
        refutation: 'Axiom D (`Pφ → ¬P¬φ`) holds for rational *belief* too (you don’t simultaneously believe `φ` and `¬φ`); only **Axiom T** (`Kφ → φ`) captures truth/factivity.',
      },
      2: {
        trapName: 'Brouwerian Misreading',
        whyTempting: 'Axiom B looks symmetric.',
        refutation: 'Axiom B (`φ → K¬K¬φ`: whatever is true is known not to be known false) is *not* the standard separator of knowledge from belief.',
      },
      3: {
        trapName: 'T vs. 5 Inversion',
        whyTempting: 'Both appear in S5.',
        refutation: 'Axiom T is factivity (`Kφ → φ`), NOT ignorance; Axiom 5 is negative introspection (`¬Kφ → K¬Kφ`), NOT factivity.',
      },
    },
  },
  {
    id: 'log-q117',
    number: 117,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Modal Scope Fallacy & Modal Collapse',
    sourceAnchor: 'Norman Swartz; Alvin Plantinga, The Nature of Necessity (1974)',
    stem: 'Why does the everyday inference "Necessarily, if every bachelor is unmarried (`□(Bx → ¬Mx)`) and John is a bachelor (`Bj`), then John is necessarily unmarried (`□¬Mj`)" commit the **Modal Scope Fallacy**?',
    options: [
      'Because `□(P → Q)` and `P` only entail `Q` (`□(P → Q), P ⊢ Q` via T + MP), NOT `□Q` (`□(P → Q), P ⊭ □Q`), conflating *necessity of the consequence* (`□(P → Q)`) with *necessity of the consequent* (`P → □Q`)',
      'Because necessity is strictly non-factive (`□φ ⊭ φ`), so `□(P → Q)` doesn’t even support `P → Q`',
      'Because *de re* necessity is never expressible in quantified modal logic',
      'Because `□(P → Q)` logically contradicts `Bj` in normal modal system K',
    ],
    correctIndex: 0,
    correctExplanation:
      'In normal modal logic (from K + T upward), `□(P → Q)` guarantees `P → Q`, so alongside `P` it yields *actual* `Q` (`¬Mj`: John is actually unmarried), NEVER `□Q` (`□¬Mj`: John could never have gotten married!). To distribute `□` to `Q`, you would need `□P` as well (`□(P → Q), □P ⊢ □Q`, Axiom K). Sliding from `□(P → Q)` (*necessitas consequentiae*) to `P → □Q` (*necessitas consequentis*) produces total modal fatalism ("whatever happens, happens necessarily").',
    teachingTakeaway:
      'Guard the parentheses: `□(P → Q)` + `P` yields **`Q`**, NEVER **`□Q`**. (Same trap powers Aristotle’s *Sea Battle* fatalism!)',
    distractorAnalysis: {
      1: {
        trapName: 'System K Factivity Confusion',
        whyTempting: 'In pure system K (without T), `□φ → φ` fails.',
        refutation: 'Even in metaphysical necessity (S5, where Axiom T holds), `□(P → Q)` yields `P → Q`, NOT `P → □Q`.',
      },
      2: {
        trapName: 'Quinean Extremism',
        whyTempting: 'Quine famously attacked *de re* modality (`∃x □Fx`).',
        refutation: 'Whether *de re* modality makes sense metaphysically or not, the logical fallacy here is pure quantifier/modal *scope confusion* between `□(P → Q)` and `P → □Q`.',
      },
      3: {
        trapName: 'Spurious Contradiction',
        whyTempting: 'None.',
        refutation: '`□(Bx → ¬Mx)` and `Bj` are completely consistent whenever John is unmarried.',
      },
    },
  },
  {
    id: 'log-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Quantifier Elimination & Completeness of DLO',
    sourceAnchor: 'Alfred Tarski; Abraham Robinson; David Marker, Model Theory (Ch. 3)',
    stem: 'How does **Quantifier Elimination** for the theory of Dense Linear Orders without endpoints (`DLO`, the theory of `(ℚ, <)`) prove that DLO is both *complete* and *decidable*?',
    options: [
      'By proving that DLO has only finite models',
      'By showing every formula `φ(x̄)` is DLO-equivalent to a quantifier-free Boolean combination of atomic `<` and `=` inequalities—so every closed *sentence* reduces to a decidable Boolean combination of `True/False` (`⊢_DLO σ` or `⊢_DLO ¬σ`)',
      'By eliminating binary relation `<` in favor of monadic predicates',
      'By proving `(ℚ, <)` and `(ℝ, <)` are isomorphic structures',
    ],
    correctIndex: 1,
    correctExplanation:
      'In DLO (`(ℚ, <)`), any existential quantifier `∃y` over conjunctions of `y < xᵢ`, `xⱼ < y`, `y = xₖ` reduces equivalently to consistency checks between endpoints (e.g., `∃y(a < y ∧ y < b)` is equivalent in DLO to `a < b`!). Thus every formula simplifies algorithmically to a quantifier-free formula; for closed *sentences* (zero free variables), there are no atomic formulas left without constants, reducing every sentence to True or False—proving DLO is complete (`(ℚ,<) ≡ (ℝ,<)`) and decidable!',
    teachingTakeaway:
      'Quantifier elimination on a theory with no constant symbols immediately forces completeness + decidability (`∃y(a < y < b) ⇔ a < b` in DLO)!',
    distractorAnalysis: {
      0: {
        trapName: 'Infinity Blindness',
        whyTempting: 'Finite theories are easy to decide.',
        refutation: 'Because DLO has *no endpoints* (`∀x∃y(x < y)`) and is irreflexive + transitive, every model of DLO is strictly *infinite*!',
      },
      2: {
        trapName: 'Signature Shrinkage Myth',
        whyTempting: 'Monadic FOL is decidable.',
        refutation: 'DLO keeps its binary order `<`; it eliminates *quantifiers* (`∀`, `∃`), not the relation `<`.',
      },
      3: {
        trapName: 'Elementary Equivalence vs. Isomorphism',
        whyTempting: 'Both `(ℚ,<)` and `(ℝ,<)` satisfy the same first-order sentences.',
        refutation: '`(ℚ,<)` is countable whereas `(ℝ,<)` is uncountable—they are *elementarily equivalent*, NOT isomorphic!',
      },
    },
  },
  {
    id: 'log-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Upward Löwenheim–Skolem Theorem',
    sourceAnchor: 'Thoralf Skolem (1920); Alfred Tarski & Robert Vaught (1957)',
    stem: 'What does the **Upward Löwenheim–Skolem Theorem** establish via Compactness for any countable first-order theory `T` that admits an infinite model?',
    options: [
      '`T` has a model of *every* infinite cardinality `κ ≥ ℵ₀` (including uncountable models of arbitrary size)',
      '`T` can only have countable models (`ℵ₀`) and continuum-sized models (`2^ℵ₀`)',
      '`T` has a unique model up to isomorphism at every uncountable cardinality (`κ`-categoricity)',
      'Every finite model of `T` can also be stretched into an infinite model',
    ],
    correctIndex: 0,
    correctExplanation:
      'Add `κ`-many fresh constant symbols `{c_α : α < κ}` to the language along with pairwise distinctness axioms `{c_α ≠ c_β : α ≠ β}`. Every finite subset of `T ∪ {c_α ≠ c_β}` uses only finitely many fresh constants, which can all be interpreted distinctly inside the given infinite model `M`! By Compactness, the full set is consistent, yielding a model of `T` of size at least `κ` (and by Downward LS, of exact size `κ` for any `κ ≥ |L|`).',
    teachingTakeaway:
      'First-Order Logic can neither force uncountability (Downward LS) nor cap infinity below any `κ` (Upward LS)—if a FOL theory has *one* infinite model, it has models of *every* infinite size!',
    distractorAnalysis: {
      1: {
        trapName: 'Cardinality Gap Error',
        whyTempting: 'ℕ and ℝ are the two famous infinities.',
        refutation: 'Upward LS produces models at `ℵ₁`, `ℵ₂`, `ℵ_ω`, etc.—*every* infinite cardinal `κ`.',
      },
      2: {
        trapName: 'Morley Categoricity Overreach',
        whyTempting: 'Some special theories like DLO or ACF₀ are `ℵ₁`-categorical.',
        refutation: 'Having models of every infinite size does *not* make them unique up to isomorphism (`κ`-categorical); PA and ZFC fail `κ`-categoricity at every infinite `κ`.',
      },
      3: {
        trapName: 'Finite-Model Extension Fallacy',
        whyTempting: 'Compactness applies to unbounded finite models, not a fixed finite size.',
        refutation: 'If `T` says `∃x₁∃x₂∀y(y=x₁ ∨ y=x₂)` (at most 2 elements), `T` has ONLY finite models—never an infinite model!',
      },
    },
  },
  {
    id: 'log-q120',
    number: 120,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Heyting Algebras vs. Boolean Algebras',
    sourceAnchor: 'Arend Heyting (1930); Helena Rasiowa & Roman Sikorski, The Mathematics of Metamathematics',
    stem: 'In the algebraic semantics of Intuitionistic Propositional Logic (**Heyting Algebras**), how is negation `¬a` defined via the intuitionistic conditional (`a → b`), and why can `a ∨ ¬a` fail to equal `1` (Top)?',
    options: [
      '`¬a` is defined as the unique classical complement satisfying `a ∧ ¬a = 0` and `a ∨ ¬a = 1`',
      '`¬a` is the *pseudo-complement* `a → 0` (the greatest element `x` such that `a ∧ x = 0`), which in non-Boolean topological lattices—such as open sets of `ℝ`—leaves `U ∪ Ext(U) ≠ ℝ` (omitting the boundary point!)',
      'Heyting algebras drop associativity of conjunction (`∧`) and disjunction (`∨`)',
      'Every finite distributive lattice is a Boolean algebra rather than a Heyting algebra',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of open subsets of the real line `ℝ`! Meet `∧` is intersection `∩`, join `∨` is union `∪`, and `a → b` is the *interior* `Int((ℝ \\ a) ∪ b)`. Thus `¬U = U → ∅ = Int(ℝ \\ U)` (the exterior of `U`). Take `U = (0, 1)`: its pseudo-complement `¬U` is `(-∞, 0) ∪ (1, ∞)`. Their join `U ∪ ¬U` misses the boundary points `{0, 1}`, so `U ∨ ¬U ≠ ℝ` (`≠ 1`), and `¬¬U = (0, 1) ≠ U` for non-regular open sets like `ℝ \\ {0}`! A Boolean algebra is simply a Heyting algebra where `a ∨ ¬a = 1` (equivalently `¬¬a = a`).',
    teachingTakeaway:
      'Open-set topology gives the cleanest intuition for Heyting algebras: `¬U = Int(complement of U)` drops boundary points, breaking `U ∨ ¬U = 1` and `¬¬U = U`!',
    distractorAnalysis: {
      0: {
        trapName: 'Boolean Definition Carryover',
        whyTempting: 'In Boolean algebras, complements satisfy both laws.',
        refutation: 'Pseudo-complements satisfy `a ∧ ¬a = 0` (`⊢_IPC ¬(p ∧ ¬p)`), yet fail `a ∨ ¬a = 1` (`⊬_IPC p ∨ ¬p`).',
      },
      2: {
        trapName: 'Non-Distributive Confusion',
        whyTempting: 'Quantum logic drops distributivity!',
        refutation: 'Heyting algebras are bounded **distributive** lattices—it is *Quantum Logic* (orthomodular lattices) that drops distributivity, not Intuitionism!',
      },
      3: {
        trapName: 'Finite Lattice Error',
        whyTempting: 'Boolean algebras of size `2^n` are finite.',
        refutation: 'The 3-element chain `{0 < ½ < 1}` is a finite distributive Heyting algebra (`¬½ = 0`, `¬¬½ = 1 ≠ ½`) that is NOT Boolean!',
      },
    },
  },
  {
    id: 'log-q121',
    number: 121,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Church’s Theorem via Turing’s Halting Problem',
    sourceAnchor: 'Alonzo Church (1936); Alan Turing, "On Computable Numbers" (1936, §11)',
    stem: 'How did Alan Turing reduce the **Halting Problem** (`HALT`) to First-Order Logic validity (`⊨ φ`) to establish **Church’s Theorem** (undecidability of FOL)?',
    options: [
      'By encoding the infinite tape configuration and transition steps of any Turing machine `M` on input `w` as a single FOL sentence `φ_{M,w}` such that `M` halts on `w` iff `⊨ φ_{M,w}`—so a decider for FOL would decide `HALT`',
      'By proving every FOL formula computes a primitive recursive function',
      'By showing Peano Arithmetic is finitely axiomatizable in First-Order Logic',
      'By exhibiting a specific unprovable tautology in propositional calculus',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing constructed a compact first-order sentence `Des(M, w) → Halt(M, w)` using a binary predicate `T(t, c)` (state at time/step `t`, cell `c`) and successor-like axioms describing `M`’s finite state table. Because `M` halts in finitely many steps `k` iff every model of `Des(M,w)` reaches a halting configuration at some step, `M` halts on `w` iff `⊢ Des(M, w) → Halt(M, w)`! Therefore, if an algorithm could decide FOL validity, it would solve the unsolvable Halting Problem.',
    teachingTakeaway:
      'FOL needs NO arithmetic axioms to encode computation: a *purely logical* conditional `Rules_M → Halts_M` holds in all structures iff machine `M` actually halts!',
    distractorAnalysis: {
      1: {
        trapName: 'Type Category Error',
        whyTempting: 'Talks about recursion.',
        refutation: 'FOL formulas are declarative sentences, not Turing-complete functions; the reduction simulates *transitions* as first-order relations.',
      },
      2: {
        trapName: 'Finite-PA Falsehood',
        whyTempting: 'Robinson Arithmetic Q *is* finitely axiomatizable (and undecidable!).',
        refutation: 'Full PA is NOT finitely axiomatizable (Ryll-Nardzewski’s theorem), though finite **Robinson Q** suffices for undecidability!',
      },
      3: {
        trapName: 'Propositional Misattribution',
        whyTempting: 'Propositional logic is closely studied alongside FOL.',
        refutation: 'Propositional validity is 100% *decidable* (via truth tables, albeit coNP-complete); undecidability begins with polyadic FOL.',
      },
    },
  },
  {
    id: 'log-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Dharmakīrti’s Svabhāva-hetu (Essential Identity Reason)',
    sourceAnchor: 'Dharmakīrti, Nyāyabindu II.13–15; Pramāṇavārttika I (Svārthānumāna)',
    stem: 'In Dharmakīrti’s threefold classification of valid inferential reasons (*hetu*): *svabhāva-hetu*, *kārya-hetu*, and *anupalabdhi*—what distinguishes a **svabhāva-hetu** inference (e.g., "This is a tree, because it is an *aśoka* / *śiṃśapā*")?',
    options: [
      'It infers a cause from an observed effect across distinct moments of time',
      'It infers a broader genus/essential property from a narrower specific nature sharing the *same locus/entity* (*tādātmya*: "being a *śiṃśapā* entails being a tree by conceptual identity/inclusion, not causal production")',
      'It infers non-existence from the absence of perceptual apprehension',
      'It relies solely on Vedic scriptural testimony (*āgama*) rather than invariable relation (*pratibandha*)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dharmakīrti grounds *vyāpti* in two objective ontological relations (*svabhāva-pratibandha*): causal generation (*tadutpatti*, giving *kārya-hetu* like "smoke → fire") and essential identity/inclusion (*tādātmya*, giving *svabhāva-hetu* like "being a *śiṃśapā* → being a tree" or "being produced → being impermanent"). A *śiṃśapā* does not *cause* a tree—its very nature (*svabhāva*) *is* a kind of tree, so treehood cannot fail wherever *śiṃśapā*-ness occurs!',
    teachingTakeaway:
      'Dharmakīrti’s two positive *vyāpti* grounds: **Tadutpatti** (causal effect → cause: smoke → fire) and **Tādātmya** (species/nature → genus/attribute: *śiṃśapā* → tree; produced → impermanent).',
    distractorAnalysis: {
      0: {
        trapName: 'Kārya-hetu Swap',
        whyTempting: 'Effect-to-cause is Dharmakīrti’s most famous example (smoke → fire).',
        refutation: 'Inferring cause from effect is *kārya-hetu* (*tadutpatti*); *śiṃśapā* → tree is simultaneous conceptual/essential inclusion (*svabhāva-hetu*).',
      },
      2: {
        trapName: 'Anupalabdhi Swap',
        whyTempting: 'The third member of Dharmakīrti’s triad.',
        refutation: 'Inferring absence of a perceptible object from non-apprehension is *anupalabdhi*, not *svabhāva-hetu*.',
      },
      3: {
        trapName: 'Śabda-Pramāṇa Misattribution',
        whyTempting: 'Mīmāṃsā and later Nyāya accept *śabda* as a separate pramāṇa.',
        refutation: 'Dharmakīrti accepts ONLY two pramāṇas (*pratyakṣa* perception and *anumāna* inference) and grounds *vyāpti* strictly in *tadutpatti* and *tādātmya*.',
      },
    },
  },
  {
    id: 'log-q123',
    number: 123,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Adams’s Thesis & Indicative Conditional Probability',
    sourceAnchor: 'Ernest Adams, "The Logic of Conditionals" (1975); Dorothy Edgington (1995)',
    stem: 'Consider rolling a fair 6-sided die. What does **Adams’s Thesis** (`P(If A, B) = P(B | A)`) predict for the assertion probability of the indicative conditional "If the die lands even, it will land 6" (`E → S`), and how does that contrast with the material conditional (`E ⊃ S`)?',
    options: [
      'Both `E → S` and `E ⊃ S` have probability `1/6`',
      'Adams’s Thesis assigns `P(S | E) = 1/3` (reasonable assertability under `E`), whereas the material conditional `¬E ∨ S` has probability `4/6 = 2/3`—because the three odd rolls (`1, 3, 5`) make `¬E ∨ S` vacuously true!',
      'Adams’s Thesis assigns `E → S` probability `2/3`, whereas `E ⊃ S` gets `1/3`',
      'Adams’s Thesis assigns `1` whenever `P(E) > 0`',
    ],
    correctIndex: 1,
    correctExplanation:
      'For the material conditional `E ⊃ S` (`≡ ¬E ∨ S`), four of the six outcomes `{1, 3, 5, 6}` make it true, yielding `P(E ⊃ S) = 4/6 = 2/3`—making "If it’s even, it’s 6" sound likely! By contrast, Adams’s Thesis evaluates `P(E → S)` via the conditional probability `P(S | E) = (1/6)/(3/6) = 1/3`, matching ordinary epistemic judgment: *supposing* it landed even `{2, 4, 6}`, the chance of `6` is only 1 in 3!',
    teachingTakeaway:
      'Material `A ⊃ B` gets inflated probability whenever `A` is unlikely (`P(¬A)` counts toward `P(A ⊃ B)`); Adams’s Thesis restricts to the `A`-region (`P(B | A)`).',
    distractorAnalysis: {
      0: {
        trapName: 'Joint Probability Confusion (`P(A ∧ B)`)',
        whyTempting: 'Probability of rolling a 6 (`E ∧ S`) is `1/6`.',
        refutation: 'That conflates a conditional `A → B` with a conjunction `A ∧ B` (`1/6`); `P(S | E)` divides out `P(E) = 1/2` to get `1/3`.',
      },
      2: {
        trapName: 'Values Inverted',
        whyTempting: 'Simple arithmetic swap.',
        refutation: '`P(S | E) = 1/3` (Adams), while `P(¬E ∨ S) = 1/2 + 1/6 = 2/3` (Material).',
      },
      3: {
        trapName: 'Positive-Antecedent Myth',
        whyTempting: 'None.',
        refutation: 'Adams’s Thesis requires `P(A) > 0` merely so `P(B | A) = P(A ∧ B)/P(A)` is *defined*, not equal to 1!',
      },
    },
  },
  // ADVANCED (Q124–Q137)
  {
    id: 'log-q124',
    number: 124,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Craig’s Interpolation Theorem',
    sourceAnchor: 'William Craig, "Linear Reasoning: A New Form of the Herbrand–Gentzen Theorem" (JSL, 1957)',
    stem: 'What does **Craig’s Interpolation Theorem** guarantee whenever `⊢ φ → ψ` is a valid implication in First-Order Logic (assuming shared non-logical vocabulary is non-empty or allowing `⊤`/`⊥`)?',
    options: [
      'Every predicate occurring in `ψ` must already occur explicitly in `φ`',
      'There exists an *interpolant* formula `θ` written *exclusively* in the non-logical symbols common to both `φ` and `ψ` (plus `=`) such that `⊢ φ → θ` AND `⊢ θ → ψ`',
      'There exists a finite model satisfying both `φ` and `¬ψ`',
      '`φ` and `ψ` must be logically equivalent whenever they share at least one predicate',
    ],
    correctIndex: 1,
    correctExplanation:
      'William Craig (1957) proved via Maehara’s split on cut-free `LK` sequent proofs (or Robinson consistency / semantic diagrams) that if `⊢ φ → ψ`, any "private" vocabulary unique to `φ` or `ψ` can be factored through a bridge formula `θ` in `Vocab(φ) ∩ Vocab(ψ)` (`⊢ φ → θ` and `⊢ θ → ψ`). Crucially, Second-Order Logic and many non-classical/finite-model fragments *fail* Craig Interpolation—making it a deep measure of expressive balance alongside Beth Definability!',
    teachingTakeaway:
      'Craig Interpolation = "you can factor any valid FOL proof `φ → ψ` through an intermediate summary `θ` speaking *only* the shared vocabulary of `φ` and `ψ`."',
    distractorAnalysis: {
      0: {
        trapName: 'Ex Falso Neglect',
        whyTempting: 'Sounds like a relevance filter.',
        refutation: 'If `φ = (P ∧ ¬P)`, then `⊢ φ → Q` holds with ZERO shared symbols between `P` and `Q`—the interpolant `θ` is simply `⊥` (falsehood)!',
      },
      2: {
        trapName: 'Countermodel Confusion',
        whyTempting: 'Confuses validity with satisfiability.',
        refutation: 'If `⊢ φ → ψ`, `φ ∧ ¬ψ` is *unsatisfiable* (zero models)!',
      },
      3: {
        trapName: 'Symmetry Fabrication',
        whyTempting: 'Interpolant bridges both.',
        refutation: '`⊢ (P ∧ Q) → P` holds validly without `P` implying `P ∧ Q`.',
      },
    },
  },
  {
    id: 'log-q125',
    number: 125,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Beth’s Definability Theorem',
    sourceAnchor: 'Evert Willem Beth, "On Padoa’s Method in the Theory of Definition" (1953)',
    stem: 'How does **Beth’s Definability Theorem** connect semantic *implicit definability* (Padoa’s criterion) with syntactic *explicit definability* in First-Order Logic—and how does Craig Interpolation prove it?',
    options: [
      'A theory `T(L, R)` *implicitly* defines predicate `R` iff `R` has the same extension across all models sharing the `L`-reduct (`T(L,R) ∪ T(L,R′) ⊨ ∀x̄ (Rx̄ ↔ R′x̄)`); Beth’s Theorem proves this happens iff `T` *explicitly* defines `R` via an `L`-formula (`T ⊨ ∀x̄ (Rx̄ ↔ θ(x̄))`), proved by applying Craig Interpolation to `T(L,R) ∧ Rx̄ → (T(L,R′) → R′x̄)`',
      'Implicit definability is strictly *stronger* than explicit definability in First-Order Logic',
      'Beth’s Theorem holds only for finite domains and fails over arithmetic',
      'Padoa’s method applies exclusively to non-classical intuitionistic theories',
    ],
    correctIndex: 0,
    correctExplanation:
      'Suppose `T(L, R)` pins down `R` uniquely once the rest of the language `L` is interpreted (`T(L,R) ∧ T(L,R′) ⊨ ∀x̄ (Rx̄ ↔ R′x̄)`). By Compactness, take finite conjunctions `φ(L,R)` and `φ(L,R′)`: `⊢ (φ(L,R) ∧ Rx̄) → (φ(L,R′) → R′x̄)`. Since `R` appears only on the left and `R′` only on the right, Craig Interpolation immediately yields an `L`-formula `θ(x̄)` (containing neither `R` nor `R′`) equivalent to `Rx̄` in `T`!',
    teachingTakeaway:
      'In FOL, **Implicit Definability (uniqueness across fixed `L`-reducts) = Explicit Definability (`L`-formula `θ`)**—a jewel corollary of Craig Interpolation! (Notice Tarski’s Undefinability says arithmetic truth isn’t even *implicitly* definable in PA alone.)',
    distractorAnalysis: {
      1: {
        trapName: 'Direction Error',
        whyTempting: 'Semantic uniqueness looks easier to achieve than writing an explicit syntactic formula.',
        refutation: 'Explicit always trivially implies implicit; Beth’s theorem is precisely the surprising converse that in FOL, implicit suffices for explicit! (Whereas in some weaker/non-compact logics, implicit can hold *without* explicit definability.)',
      },
      2: {
        trapName: 'Arithmetic Misreading',
        whyTempting: 'Confuses Beth’s Definability with Tarski’s Undefinability of Truth.',
        refutation: 'Beth’s Theorem holds for *every* first-order theory including PA; Tarski’s theorem simply shows Truth fails *even* implicit definability inside the same `L_PA`-reduct? No—by Tarski, `Tr` IS uniquely determined by `ℕ`, yet `PA` lacks the syntactic predicate `Tr` so it isn’t explicitly *or* implicitly definable by a first-order theory in `L_PA` without non-standard divergence!',
      },
      3: {
        trapName: 'Tradition Misattribution',
        whyTempting: 'Beth models also exist for Intuitionistic logic.',
        refutation: 'Alessandro Padoa (1900) formulated the semantic counterexample test for *classical* definitions; Beth (1953) proved the classical equivalence.',
      },
    },
  },
  {
    id: 'log-q126',
    number: 126,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Lindström’s Theorem Proof Architecture',
    sourceAnchor: 'Per Lindström, "On Extensions of Elementary Logic" (Theoria, 1969)',
    stem: 'In Per Lindström’s characterization theorem proving no proper extension `L` of First-Order Logic satisfies both **Compactness** and the **Downward Löwenheim–Skolem Property** (`DLST`), what crucial model-theoretic tool detects a failure of expressiveness in `L`?',
    options: [
      'Truth tables on infinite propositional assignments',
      '**Back-and-forth (Ehrenfeucht–Fraïssé) partial isomorphism** systems: if a sentence `φ ∈ L` could distinguish non-`L`-elementary classes, Compactness + `DLST` would construct two countable models sharing arbitrarily long partial isomorphisms that `φ` separates—forcing `φ` to match some FOL sentence',
      'Constructing a Turing machine that enumerates all valid second-order formulas',
      'Proving every abstract logic validates Zorn’s Lemma in empty domains',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lindström’s proof runs by *reductio*: suppose some sentence `φ` of abstract logic `L` is NOT equivalent to any FOL sentence. By FOL properties, there exist models `A_n, B_n` that agree on all FOL sentences of quantifier rank `≤ n` (i.e. Duplicator wins the `n`-round Ehrenfeucht–Fraïssé game via a back-and-forth chain `I₀ ⊇ … ⊇ I_n`), yet `A_n ⊨ φ` while `B_n ⊨ ¬φ`. Combining them into a two-sorted model and applying Compactness + `DLST` produces two *countable* models `A, B` with a *full* countable back-and-forth system—hence *isomorphic* (`A ≅ B`), contradicting isomorphism-invariance (`A ⊨ φ` and `B ⊨ ¬φ`)!',
    teachingTakeaway:
      'Lindström’s engine: failure of FOL-equivalence → arbitrarily long finite EF games → Compactness + DLST → *infinite* back-and-forth → **isomorphic** countable models splitting `φ` (contradiction!).',
    distractorAnalysis: {
      0: {
        trapName: 'Propositional Reduction',
        whyTempting: 'Compactness also holds in propositional logic.',
        refutation: 'Propositional logic lacks quantifiers and `DLST` domain-cardinality machinery entirely.',
      },
      2: {
        trapName: 'Second-Order Confusion',
        whyTempting: 'SOL extends FOL.',
        refutation: 'Second-order logic validities are NOT even recursively enumerable—and Lindström’s proof is pure abstract *model theory*, not proof enumeration.',
      },
      3: {
        trapName: 'Empty-Domain Distractor',
        whyTempting: 'Free logics alter empty domains.',
        refutation: 'Lindström’s theorem assumes standard non-empty relational structures and closure under Boolean connectives, existential quantification, and isomorphism invariance.',
      },
    },
  },
  {
    id: 'log-q127',
    number: 127,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Curry–Howard Correspondence: Product (`×`) & Sum (`+`) Types',
    sourceAnchor: 'W. A. Howard (1969/1980); Per Martin-Löf, Intuitionistic Type Theory (1984)',
    stem: 'Under the **Curry–Howard Propositions-as-Types** isomorphism for Intuitionistic Logic, which type-theoretic operations correspond respectively to **Conjunction (`A ∧ B`)** and **Disjunction (`A ∨ B`)**?',
    options: [
      'Conjunction `A ∧ B` corresponds to the function type `A → B`; Disjunction `A ∨ B` corresponds to the empty type `⊥`',
      'Conjunction `A ∧ B` corresponds to the **Cartesian Product type `A × B`** (ordered pairs `(a, b)` with projections `fst`, `snd`); Disjunction `A ∨ B` corresponds to the **Disjoint Union / Sum type `A + B`** (`inl(a)` or `inr(b)` eliminated by `case`)',
      'Conjunction `A ∧ B` corresponds to the Sum type `A + B`; Disjunction `A ∨ B` corresponds to the Product type `A × B`',
      'Both `A ∧ B` and `A ∨ B` correspond to universally quantified dependent types `Πx:A. B(x)`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Constructive proof = data construction! A proof of `A ∧ B` requires *both* a proof `a: A` and a proof `b: B`, packaged as pair `(a, b) : A × B`, with conjunction-elimination (`A∧B ⊢ A`, `A∧B ⊢ B`) matching projections `fst` and `snd`. A proof of `A ∨ B` requires *either* a tagged left witness `inl(a): A + B` *or* a tagged right witness `inr(b): A + B`, with disjunction-elimination matching pattern-matching `case` over both branches! (Implication `A → B` is function type `A → B`; `⊥` is the empty `Void` type.)',
    teachingTakeaway:
      'Curry–Howard Rosetta Stone: `∧ ↔ ×` (pair + projections), `∨ ↔ +` (tagged sum + `case`), `→ ↔ Function`, `⊥ ↔ Empty`, `∀ ↔ Π` (dependent function), `∃ ↔ Σ` (dependent pair).',
    distractorAnalysis: {
      0: {
        trapName: 'Arrow–Product Confusion',
        whyTempting: 'Function types are central in λ-calculus.',
        refutation: 'Function type `A → B` corresponds to **Implication** (`A → B`), NOT conjunction!',
      },
      2: {
        trapName: 'Dual Inversion',
        whyTempting: 'Easy to swap `+` and `×` if thinking informally.',
        refutation: 'Pair `(a, b)` gives BOTH (`∧`), whereas tagged sum `inl(a) | inr(b)` gives EITHER (`∨`).',
      },
      3: {
        trapName: 'Dependent-Type Overreach',
        whyTempting: 'First-order quantifiers use `Π` and `Σ`.',
        refutation: '`Πx:A. B(x)` generalizes implication to **Universal Quantification (`∀`)**; propositional `∧` and `∨` are non-dependent `×` and `+`.',
      },
    },
  },
  {
    id: 'log-q128',
    number: 128,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Relevance Logic R & Falsifying `p → (q → p)`',
    sourceAnchor: 'Alan Ross Anderson & Nuel Belnap, Entailment Vol. I (1975); Richard Routley & Robert K. Meyer (1973)',
    stem: 'How does **Routley–Meyer ternary relational semantics** (`Rabc`) for Relevance Logic `R` invalidate the classical fallacy of relevance `p → (q → p)` (Positive Paradox of Implication)?',
    options: [
      'By dropping Modus Ponens (`p, p → q ⊢ q`) from the proof system',
      'Because `a ⊨ q → p` requires checking every `b, c` with `Rabc` such that if `b ⊨ q` then `c ⊨ p`—allowing a base world `a` where `a ⊨ p`, a world `b` where `b ⊨ q`, and an output world `c` (with `Rabc`) where `p` FAILS (`c ⊭ p`) because `a ≠ c`!',
      'Because Relevance Logic rejects `p → p` (Identity)',
      'Because `Rabc` forces every world to satisfy `p ∧ ¬p`',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Kripke’s binary intuitionistic semantics, `R` is transitive/monotone (`a ≤ b` carries `a ⊨ p` up to `b ⊨ p`), forcing `p → (q → p)` valid! In Routley–Meyer’s **ternary** semantics (`Rabc`: "combining information state `a` with input state `b` yields output state `c`"), a true formula `p` at base state `a` need NOT carry over to `c` when combined with an irrelevant true `q` at `b` (`Rabc` can have `a ⊨ p`, `b ⊨ q`, yet `c ⊭ p`)—cleanly blocking `p → (q → p)` while preserving `p → p` (`Ra0a` reflexivity)!',
    teachingTakeaway:
      'Ternary `Rabc` decouples *premises being combined* (`a` + `b` → `c`) from simple persistence: irrelevant `q` at `b` doesn’t guarantee `p` survives into `c`!',
    distractorAnalysis: {
      0: {
        trapName: 'Rule Deletion Myth',
        whyTempting: 'Relevance logic does reject Disjunctive Syllogism.',
        refutation: 'Relevance logic `R` fully preserves **Modus Ponens** (`A, A → B ⊢ B`); it drops Disjunctive Syllogism and Weakening, NOT Modus Ponens!',
      },
      2: {
        trapName: 'Identity Error',
        whyTempting: 'Thinks everything classical breaks.',
        refutation: '`p → p` is the quintessential relevant tautology (`R0aa` guarantees `a ⊨ p ⇒ a ⊨ p`).',
      },
      3: {
        trapName: 'Triviality Caricature',
        whyTempting: 'Routley star `a*` allows dialetheic points.',
        refutation: 'While *some* states in `R` can be inconsistent/incomplete via `a*`, forcing `p ∧ ¬p` everywhere would collapse into triviality.',
      },
    },
  },
  {
    id: 'log-q129',
    number: 129,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Disjunctive Syllogism Failure in Priest’s LP',
    sourceAnchor: 'Graham Priest, "The Logic of Paradox" (JPL, 1979); In Contradiction (1987/2006)',
    stem: 'In Graham Priest’s **Logic of Paradox (`LP`)**—where the three truth values are `{T, B, F}` with both `T` and `B` designated—why does **Disjunctive Syllogism** (`p, ¬p ∨ q ⊢ q`) fail, and why does Priest say that is a *feature* rather than a bug?',
    options: [
      'When `p = B` (Both true and false) and `q = F`, `p` is designated (`B`), `¬p` is `B` so `¬p ∨ q` is `B` (designated), yet conclusion `q = F` is undesignated—precisely how `LP` blocks Lewis’s Explosion proof (`p, ¬p ⊢ p ∧ ¬p ⊢ (p ∨ q) ∧ ¬p ⊢ q`)!',
      'When `p = T` and `q = F`, `¬p ∨ q` evaluates to `B`, making the inference fail even on classical inputs',
      'Because `LP` treats `∨` as exclusive disjunction rather than inclusive `max`',
      'Because `LP` defines `p → q` so that Modus Ponens (`p, p → q ⊢ q`) holds for the material conditional',
    ],
    correctIndex: 0,
    correctExplanation:
      'C. I. Lewis’s proof of Explosion (`p, ¬p ⊢ q`) has two innocent-looking steps: `p ⊢ p ∨ q` (Disjunction Introduction) and `p ∨ q, ¬p ⊢ q` (Disjunctive Syllogism). Keep both and you get triviality! `LP` keeps Disjunction Introduction (`B ∨ F = B`) and kills Disjunctive Syllogism at the exact glut point `p = B, q = F` (`¬p = B`, `p ∨ q = B`, `q = F`)! Priest argues DS only fails when `p` is *dialetheic* (`B`)—on ordinary consistent domains (quasi-validly), DS remains a good non-monotonic default rule.',
    teachingTakeaway:
      'To defeat Lewis’s Explosion without losing `p ⊢ p ∨ q`, `LP` drops **Disjunctive Syllogism** (and Material Detachment!) right at the glut `p = B, q = F`.',
    distractorAnalysis: {
      1: {
        trapName: 'Classical Restriction Error',
        whyTempting: 'Thinks `LP` diverges on `{T, F}`.',
        refutation: 'Restricted to classical inputs `{T, F}`, `LP` truth tables agree **100%** with classical logic (`p=T, q=F` makes `¬p ∨ q = F`, so DS doesn’t fire a counterexample there)!',
      },
      2: {
        trapName: 'Connective Misdefinition',
        whyTempting: 'Exclusive `∨` also alters DS.',
        refutation: '`LP` uses Strong Kleene `max` (`F < B < T`) for inclusive disjunction `∨`, NOT exclusive disjunction.',
      },
      3: {
        trapName: 'Material Detachment Trap',
        whyTempting: 'In classical logic, `p → q` (`≡ ¬p ∨ q`) obeys Modus Ponens.',
        refutation: 'In `LP`, material detachment (`p, ¬p ∨ q ⊢ q`) is literally identical to Disjunctive Syllogism—so it **FAILS** too! (Paraconsistent logics needing MP add a separate non-material implication.)',
      },
    },
  },
  {
    id: 'log-q130',
    number: 130,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Navya-Nyāya Avacchedaka (Limitor) Disambiguation',
    sourceAnchor: 'Gaṅgeśa, Tattvacintāmaṇi; Daniel H. H. Ingalls, Materials for the Study of Navya-Nyāya Logic (1951)',
    stem: 'Consider the ambiguous English claim "Fire pervades smoke": does every locus of fire have smoke, or does every locus of smoke have fire, or is smoke limited *qua* smokehood? How does Navya-Nyāya’s **avacchedaka** (limitor/delimitor) machinery prevent quantifier and property-scope ambiguity?',
    options: [
      'It drops all reference to loci and reduces every proposition to propositional truth tables',
      'It explicitly assigns distinct relational descriptors—*hetutāvacchedaka* (property delimiting the reason, e.g., smokehood *dhūmatva*), *sādhyatāvacchedaka* (delimiting the target, firehood *vahnitva*), and *avacchedaka-saṃbandha* (contact *saṃyoga* vs. inherence *samavāya*)—fixing exact locus-quantification scope',
      'It replaces properties with unstructured proper names so no two fires share a universal',
      'It treats every *avacchedaka* as an illusion (*māyā*) to be negated via *apoha*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because classical Sanskrit lacks quantifiers like `∀x∃y` with ordered parentheses, Navya-Nyāya achieves equivalent precision via *avacchedaka* ("cutters-off / limitors")! Saying fire occurs in smoke *vahnitāvacchedakena* under *saṃyoga* (contact) specifies the exact property (`firehood`) and exact occurrence relation (`spatial contact`, not inherence—otherwise red-hot iron or wrong scope creeps in, just like "there is a pot on the floor *by contact* vs. *on the ceiling*"). Ingalls (1951) and Matilal (1968) showed how *avacchedaka* pairs encode scope order (`∀`/`∃`) cleanly!',
    teachingTakeaway:
      '*Avacchedaka* is Navya-Nyāya’s replacement for quantifier brackets and occurrence-type typing: specifying **which property** delimits the locus/absentee and **by which relation** (`saṃyoga`, `samavāya`, `tādātmya`).',
    distractorAnalysis: {
      0: {
        trapName: 'Propositional Flattening',
        whyTempting: 'Modern students default to truth tables.',
        refutation: 'Navya-Nyāya is an intensional *property-locus* (predicate/relational) logic, far richer than propositional truth tables.',
      },
      2: {
        trapName: 'Extreme Nominalism Error',
        whyTempting: 'Buddhists are nominalists about universals.',
        refutation: 'Navya-Nyāya is fiercely *realist* about universals (*jāti* like *dhūmatva* "smokehood") functioning as *avacchedakas*.',
      },
      3: {
        trapName: 'Buddhist/Advaita Conflation',
        whyTempting: 'Other Indian schools use *māyā* and *apoha*.',
        refutation: 'Navya-Nyāya defends real categories (*padārthas*) and objective absences against both Buddhist *apoha* and Advaita *māyā*.',
      },
    },
  },
  {
    id: 'log-q131',
    number: 131,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Kevalānvayī vs. Kevalavyatireki & Dignāga’s Trairūpya Limit',
    sourceAnchor: 'Uddyotakara, Nyāyavārttika 1.1.5; Gaṅgeśa, Tattvacintāmaṇi',
    stem: 'In Nyāya’s threefold taxonomy of valid inferences—*anvayavyatirekī* (both positive and negative examples), *kevalānvayī* ("universally present," e.g., "The pot is nameable because it is knowable"), and *kevalavyatirekī* ("purely negative," e.g., "Earth differs from non-earth because it possesses smell")—why do *kevalānvayī* and *kevalavyatirekī* fail Dignāga’s strict **trairūpya** check if applied naively?',
    options: [
      'Because neither inference contains a *pakṣa* (subject) where the *hetu* resides',
      'Because *kevalānvayī* has NO *vipakṣa* (nothing lacks nameability, leaving Condition 3 vacuously empty or undefined), while *kevalavyatirekī* has NO *sapakṣa* outside the *pakṣa* (everything with smell IS earth, leaving Condition 2 empty outside `pakṣa`)',
      'Because both inferences violate perception (*bādhita*) in every world',
      'Because Dignāga only allowed inferences with at least five premises',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dignāga’s *trairūpya* expects BOTH a non-empty *sapakṣa* (`S`-loci outside *pakṣa*) where *hetu* occurs (Condition 2) AND a non-empty *vipakṣa* (`¬S`-loci) from which *hetu* is absent (Condition 3). In Nyāya’s *kevalānvayī* ("nameable because knowable"), *everything* is nameable, so there is zero *vipakṣa*; in *kevalavyatirekī* ("living body has a self because it has breath" or "earth differs from others because it has smell"), *everything else* lacks the target outside earth, so there is zero external *sapakṣa*! Buddhists reject both as genuine inferences, whereas Nyāya defends both.',
    teachingTakeaway:
      '*Kevalānvayī* = zero *vipakṣa* (breaks naive 3rd mark); *Kevalavyatirekī* = zero external *sapakṣa* (breaks naive 2nd mark). Nyāya embraces both; Dignāga requires both domains non-empty!',
    distractorAnalysis: {
      0: {
        trapName: 'Pakṣadharmatā Error',
        whyTempting: 'First mark of *trairūpya*.',
        refutation: 'Both inferences have perfectly solid *pakṣas* (the pot IS knowable; earth DOES possess smell)—Condition 1 holds cleanly.',
      },
      2: {
        trapName: 'Bādhita Overclaim',
        whyTempting: 'Fallacies fail perception.',
        refutation: 'Both Nyāya examples are completely consistent with perception (pots are knowable and nameable; earth smells).',
      },
      3: {
        trapName: 'Nyāya vs. Dignāga Member Swap',
        whyTempting: 'Nyāya *pañcāvayava* has 5 members!',
        refutation: 'Wait: *Nyāya* uses the 5-membered syllogism; *Dignāga* streamlined inference to 3 marks (*trairūpya*) / 2 members (*parārthānumāna*)!',
      },
    },
  },
  {
    id: 'log-q132',
    number: 132,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Supervaluationism Non-Truth-Functionality & Existential Cutoff',
    sourceAnchor: 'Kit Fine, "Vagueness, Truth and Logic" (Synthese, 1975)',
    stem: 'In Kit Fine’s **Supervaluationism**, why is disjunction `∨` (and existential quantification `∃`) **non-truth-functional**, validating `Bald(b) ∨ ¬Bald(b)` AND `∃n (Bald(n) ∧ ¬Bald(n+1))` even for a borderline man `b` and without any sharp true witness?',
    options: [
      'Because Supervaluationism assigns borderline statements an intermediate degree `0.5`, and `max(0.5, 0.5) = 1`',
      'Because "supertrue" means true under *every admissible precisification*: in every sharp precisification `p`, either `b` falls left (`Bald_p(b)`) or right (`¬Bald_p(b)`), making the *disjunction* true in every `p` even though neither disjunct is true in *all* `p`—similarly every `p` has *some* sharp cutoff `n_p`, though `p₁, p₂` pick different `n`!',
      'Because Supervaluationism rejects Classical Logic and invalidates Law of Excluded Middle',
      'Because Supervaluationism holds there is a single true sharp cutoff hidden from human knowledge',
    ],
    correctIndex: 1,
    correctExplanation:
      'Supervaluationism evaluates classical truth *inside each admissible precisification* `p` first, then quantifies `∀p` ("supertrue"). Since each `p` is classically bivalent, `Bald(b) ∨ ¬Bald(b)` holds in *every* `p` (hence supertrue!), even though `Bald(b)` is neither supertrue nor superfalse! Likewise `∃n(Bald(n) ∧ ¬Bald(n+1))` is supertrue—negating the Sorites Tolerance premise—yet for *every specific* borderline number `k`, `Bald(k) ∧ ¬Bald(k+1)` is NOT supertrue! Disjunction fails truth-functionality: `(Gap ∨ Gap)` can be supertrue (`p ∨ ¬p`) OR gappy (`p ∨ p`).',
    teachingTakeaway:
      'Supervaluationism preserves *every* classical tautology (`LEM`, `LNC`) by breaking **truth-functionality** of `∨` and `∃`: an existential cutoff is supertrue with **zero** supertrue witnesses!',
    distractorAnalysis: {
      0: {
        trapName: 'Fuzzy Logic Blend',
        whyTempting: 'Degree theories talk about `0.5`.',
        refutation: 'In Fuzzy (`Ł₃`/Łukasiewicz) logic, `max(0.5, 1 − 0.5) = 0.5`, NOT `1`! Fuzzy logic IS truth-functional and sacrifices LEM (`0.5`), exact opposite of Supervaluationism.',
      },
      2: {
        trapName: 'Paracomplete Conflation',
        whyTempting: 'Supervaluationism has truth-value gaps for borderline sentences.',
        refutation: 'Unlike `K₃` (which has gaps AND loses LEM), Supervaluationism keeps gaps *while validating 100% of classical tautologies* including `LEM`!',
      },
      3: {
        trapName: 'Epistemicism Swap',
        whyTempting: 'Epistemicism also validates `∃n (Bald(n) ∧ ¬Bald(n+1))`.',
        refutation: 'Having *one real hidden sharp cutoff* is Timothy Williamson’s **Epistemicism**, NOT Fine’s Supervaluationism (which treats the cutoff as semantically unsettled across precisifications).',
      },
    },
  },
  {
    id: 'log-q133',
    number: 133,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Curry’s Paradox Minimal Proof Ingredients',
    sourceAnchor: 'Haskell B. Curry, "The Inconsistency of Certain Formal Logics" (JSL, 1942); J. C. Beall (2009)',
    stem: 'Given the Curry sentence `C ≡ ("If C is true, then ⊥")` (e.g., `"If this sentence is true, then Santa Claus exists"`), which *negation-free* pair of inferential steps forces `⊥` even in logics with truth-value gaps or gluts?',
    options: [
      'Law of Excluded Middle (`C ∨ ¬C`) and Disjunctive Syllogism',
      'The Conditional **Contraction** rule (`C ⊢ C → ⊥` collapsing two uses of `C` via `C → (C → ⊥)` into `C → ⊥`) together with **Modus Ponens** and **Conditional Proof (Deduction)** on the T-schema `Tr(⌜C⌝) ↔ C`',
      'Explosive Contradiction (`C ∧ ¬C ⊢ ⊥`) and Double Negation Elimination',
      'Uniform Substitution in second-order comprehension alone',
    ],
    correctIndex: 1,
    correctExplanation:
      'Watch Curry’s devastatingly simple proof without a single negation sign: (1) Assume `C`. (2) By `C ≡ (Tr(⌜C⌝) → ⊥)` and T-Intro (`C ⊢ Tr(⌜C⌝)`), deduce `Tr(⌜C⌝) → ⊥`. (3) Apply Modus Ponens with `Tr(⌜C⌝)` (from step 1!) to get `⊥`. (4) Discharge assumption `C` via Conditional Proof (`⊢ C → ⊥`, i.e., Contraction turned `C ⊢ C → ⊥` into `⊢ C → ⊥`!). (5) By T-Elim and definition of `C`, we have just proved `C` unconditionally! (6) Apply Modus Ponens to `⊢ C` and `⊢ C → ⊥` to prove `⊥` (anything!). Thus *neither* `K₃` gaps *nor* `LP` gluts save you unless you reject Conditional Proof/Contraction for the arrow `→`!',
    teachingTakeaway:
      'Curry’s Paradox has **zero negations**: T-schema + Modus Ponens + Conditional Proof (Contraction) alone explode into triviality—forcing non-contractive (`Ł_∞`) or non-detachable conditionals!',
    distractorAnalysis: {
      0: {
        trapName: 'Negation-Based Liar Carryover',
        whyTempting: 'Uses standard Liar ingredients.',
        refutation: 'Curry’s Paradox contains **NO negation** (`¬`) and needs neither LEM nor Disjunctive Syllogism!',
      },
      2: {
        trapName: 'Paraconsistent Blind Spot',
        whyTempting: 'Thinks blocking `p ∧ ¬p ⊢ ⊥` solves all paradoxes.',
        refutation: 'Even dialetheists (`LP`) prove `Santa Claus exists` directly from Curry’s sentence unless they restrict `→` detachment/contraction—never passing through `C ∧ ¬C`!',
      },
      3: {
        trapName: 'Frege–Russell Over-Restriction',
        whyTempting: 'Curry also hit naive combinatory logic / naive set theory (`{x : x ∈ x → ⊥}`).',
        refutation: 'Second-order comprehension isn’t needed; pure *untyped truth predicate* + `→` contraction + MP suffices.',
      },
    },
  },
  {
    id: 'log-q134',
    number: 134,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Stalnaker CEM (`(A > B) ∨ (A > ¬B)`) vs. Lewis’s Rejection',
    sourceAnchor: 'Robert Stalnaker, "A Theory of Conditionals" (1968); David Lewis, Counterfactuals (1973, §3.4)',
    stem: 'What formal semantic assumption separates Robert Stalnaker’s conditional logic (validating **Conditional Excluded Middle**, `(A □→ B) ∨ (A □→ ¬B)`) from David Lewis’s system `VC` (which rejects CEM)?',
    options: [
      'Stalnaker assumes every world has a **unique** closest `A`-world (`f(A, w)` is a single selection function), whereas Lewis allows *ties* among equally close `A`-worlds (`S(A, w)` is a set) and *infinite sequences* of ever-closer `A`-worlds without a limit',
      'Stalnaker evaluates counterfactuals strictly at the actual world alone (`w`), whereas Lewis uses all logically possible worlds uniformly',
      'Lewis assumes every conditional `A □→ B` satisfies Antecedent Strengthening, whereas Stalnaker drops it',
      'Stalnaker denies Strong Centering (`A ∧ B ⊨ A □→ B`), whereas Lewis accepts it',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think of Quine’s classic tie example: "If Bizet and Verdi had been compatriots, would Bizet have been Italian (`I`) or would Verdi have been French (`¬I`)?" Under Stalnaker’s **Uniqueness Assumption** (`f(A, w)` picks a single closest `A`-world), one of `I` or `¬I` holds there, validating **CEM** `(A > I) ∨ (A > ¬I)`. Under Lewis’s **Spheres Semantics** (no uniqueness, allowing ties and rejecting Limit Assumption), one closest `A`-world makes Bizet Italian and an equally close `A`-world makes Verdi French—so BOTH `A □→ I` and `A □→ ¬I` are FALSE! (Stalnaker later invoked *supervaluation* over selection functions to explain why neither disjunct feels assertable while keeping CEM supertrue.)',
    teachingTakeaway:
      'Stalnaker picks **one** closest world → validates **CEM** (`(A>B) ∨ (A>¬B)`); Lewis uses a **sphere/set** of closest worlds (allowing ties like Bizet/Verdi) → **rejects CEM**!',
    distractorAnalysis: {
      1: {
        trapName: 'Strict-Implication Error',
        whyTempting: 'Strict implication uses all worlds.',
        refutation: 'Both Stalnaker and Lewis use *similarity-ordered closest antecedent worlds*, never uniform quantification over all possible worlds.',
      },
      2: {
        trapName: 'Strengthening Error',
        whyTempting: 'Easy to confuse which classical rule survives.',
        refutation: 'Both Stalnaker and Lewis *reject* Antecedent Strengthening, Contraposition, and Transitivity.',
      },
      3: {
        trapName: 'Centering Inversion',
        whyTempting: 'There *is* a famous Weak vs. Strong Centering debate.',
        refutation: 'Both Stalnaker and Lewis’s canonical `VC` accept **Strong Centering** (`w` is strictly closer to `w` than any other world, so `A ∧ B ⊢ A □→ B` and `A ∧ ¬B ⊢ ¬(A □→ B)`)! (Though Lewis notes weak-centering variants `VW`.)',
      },
    },
  },
  {
    id: 'log-q135',
    number: 135,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Tarski’s Undefinability vs. Gödel’s Incompleteness',
    sourceAnchor: 'Alfred Tarski (1933/1936); Kurt Gödel (1931)',
    stem: 'How does **Tarski’s Undefinability of Truth** (`∄ Tr(x)` in `L_PA` capturing all true sentences of `ℕ`) conceptually surpass **Gödel’s First Incompleteness Theorem**?',
    options: [
      'Gödel proved PA cannot prove its own truth predicate, whereas Tarski proved PA can define it in `Π₁` form',
      'Gödel’s theorem shows any consistent recursively axiomatized theory `T ⊇ Q` fails to *prove* all arithmetic truths (`Prov_T(x)` ≠ Truth), whereas Tarski’s theorem proves a much broader semantic impossibility: *no* formula `Tr(x)` in `L_PA`—axiomatized or not!—can even *express/define* the set of true sentences of `ℕ` (`Th(ℕ)`)',
      'Tarski’s theorem applies only to propositional logic, whereas Gödel’s applies to arithmetic',
      'Tarski showed arithmetic truth IS definable as soon as we add one unprovable Gödel sentence `G` as an axiom',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of the Diagonal Lemma! Gödel’s diagonal `G ↔ ¬Prov_T(⌜G⌝)` works because `Prov_T(x)` *IS* arithmetic-definable (`Σ₁`) when `T` is recursively axiomatizable—forcing `G` to be true-but-unprovable! Tarski flips the Diagonal Lemma against *truth* itself: suppose *any* `L_PA` formula `Tr(x)` satisfied `ℕ ⊨ φ ↔ Tr(⌜φ⌝)` for all `φ`. Then `L ↔ ¬Tr(⌜L⌝)` immediately generates a flat **contradiction in `ℕ`** (`ℕ ⊨ L ↔ ¬L`)! Therefore `Th(ℕ)` is NOT even *arithmetically definable*—no matter how many non-computable axioms you add inside `L_PA`!',
    teachingTakeaway:
      '**Provability** of a recursive theory IS `L_PA`-definable (`Σ₁`), hence *incomplete*; **Truth** of `ℕ` CANNOT even be defined in `L_PA` at all (else `L ↔ ¬Tr(⌜L⌝)` blows up `ℕ`)!',
    distractorAnalysis: {
      0: {
        trapName: 'Definability Reversal',
        whyTempting: 'Wait—partial truth predicates (`Tr_k` for `Σ_k` formulas) *are* definable!',
        refutation: 'While bounded-quantifier *partial* truth predicates (`Tr_k`) exist in `L_PA`, a *global* truth predicate for all `L_PA` sentences is strictly impossible.',
      },
      2: {
        trapName: 'Domain Inversion',
        whyTempting: 'None.',
        refutation: 'Both Gödel and Tarski target expressive arithmetic languages capable of Gödel numbering (`⊇ Q`).',
      },
      3: {
        trapName: 'Axiom-Repair Illusion',
        whyTempting: 'Adding `G` fixes `G` specifically.',
        refutation: 'Adding `G` (or even infinitely many non-RE axioms to `Th(ℕ)`) never changes the expressive resources of `L_PA`—Tarski’s diagonal blocks *any* `L_PA` formula from naming `Th(ℕ)`.',
      },
    },
  },
  {
    id: 'log-q136',
    number: 136,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Hintikka Semantics & The Logical Omniscience Problem',
    sourceAnchor: 'Jaakko Hintikka (1962); Ronald Fagin, Joseph Halpern et al., Reasoning About Knowledge (1995)',
    stem: 'Why does Hintikka’s standard Kripke-frame epistemic logic (`M, w ⊨ Kφ` iff `M, v ⊨ φ` for every epistemically accessible world `v` with `wR_a v`) inevitably trigger the **Logical Omniscience Problem**?',
    options: [
      'Because every logical tautology holds in *all* possible worlds `v`, and every logical consequence of known premises holds at every world `v` where the premises hold—forcing every agent to know *all* tautologies (`⊢ φ ⇒ ⊢ Kφ`) and be deductively closed under implication!',
      'Because Kripke frames force `Kφ → φ` to fail for all agents',
      'Because Hintikka’s logic rejects `K(φ ∧ ψ) → (Kφ ∧ Kψ)`',
      'Because standard Kripke frames allow only finitely many accessible worlds',
    ],
    correctIndex: 0,
    correctExplanation:
      'In normal modal Kripke semantics, `Necessitation` (`⊢ φ ⇒ ⊢ □φ`) and `Axiom K` (`□(φ → ψ) → (□φ → □ψ)`) are *built into* universal quantification over possible worlds! Consequently, any agent knowing Peano’s axioms is modeled as instantaneously knowing Fermat’s Last Theorem and every unsolved mathematical theorem (`K(PA) ∧ ⊨(PA → FLT) ⇒ K(FLT)`). Modern fixes use **Impossible Worlds** (non-normal worlds where logical truths can fail), **Awareness Logic** (Fagin–Halpern), or **Justification Logic** (`t : φ`).',
    teachingTakeaway:
      'Quantifying over *logically possible* worlds forces `⊢ K(all math truths)` and deductive closure—why real cognitive agents need **impossible worlds**, **awareness filters**, or **justification terms**!',
    distractorAnalysis: {
      1: {
        trapName: 'Factivity Inversion',
        whyTempting: 'Factivity fails for belief (`KD45`).',
        refutation: 'Logical omniscience arises from **K + Necessitation** (closure under tautologies and MP), not failure of factivity.',
      },
      2: {
        trapName: 'Conjunction Distribution Swap',
        whyTempting: 'Knowledge *does* normally distribute over `∧`.',
        refutation: 'Kripke semantics *validates* `K(φ ∧ ψ) ↔ (Kφ ∧ Kψ)`; it is full logical closure that creates unrealistic omniscience.',
      },
      3: {
        trapName: 'Finite-World Misdiagnosis',
        whyTempting: 'Complexity theory studies bounded agents.',
        refutation: 'Whether `W` is finite or uncountably infinite, every tautology holds at every *classical possible world* `v ∈ W`.',
      },
    },
  },
  {
    id: 'log-q137',
    number: 137,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Boethius & Connexive Logic (Aristotle’s Thesis)',
    sourceAnchor: 'Boethius, De Hypotheticis Syllogismis; Storrs McCall (1966); Heinrich Wansing (2022)',
    stem: 'Which non-classical intuition from Aristotle (*Prior Analytics* II.4) and Boethius’s *De Hypotheticis Syllogismis* defines modern **Connexive Logic**—breaking Classical Material Implication at its core?',
    options: [
      'Every statement implies its own negation (`A → ¬A`) whenever `A` is false',
      '**Aristotle’s Thesis** `¬(A → ¬A)` and **Boethius’s Thesis** `(A → B) → ¬(A → ¬B)`: no coherent proposition can imply its own negation, and if `A` implies `B`, it cannot also imply `¬B` (even when `A` is false!)',
      'If `A` is false, then `A → B` holds vacuously for every proposition `B`',
      'Contraposition (`(A → B) → (¬B → ¬A)`) fails across all classical propositional valuations',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Classical logic, take `A = False`: then `A → ¬A` (`⊥ → ⊤`) evaluates to **TRUE**, and BOTH `⊥ → B` and `⊥ → ¬B` are **TRUE**! Ancient and medieval logicians (Chrysippus, Sextus’s *synartēsis* / "cohesion", and Boethius) found it absurd that a false premise makes `A → ¬A` true. Modern **Connexive Logic** (Storrs McCall 1966, Routley, Wansing) formalizes this via **Aristotle’s Theses** `¬(A → ¬A)` & `¬(¬A → A)` and **Boethius’s Theses** `(A → B) → ¬(A → ¬B)`—forcing it to be *contra-classical* (not a mere sublogic of classical logic)!',
    teachingTakeaway:
      'Connexive Logic validates Boethius & Aristotle: `¬(A → ¬A)` and `(A → B) → ¬(A → ¬B)`. Because classical logic makes `⊥ → ¬⊥` TRUE, Connexive Logic is *non-subclassical* (*contra-classical*)!',
    distractorAnalysis: {
      0: {
        trapName: 'Aristotle Inversion',
        whyTempting: 'Mentions `A → ¬A`.',
        refutation: 'Aristotle’s Thesis *denies* `A → ¬A` (`⊢ ¬(A → ¬A)`), treating `A → ¬A` as universally false!',
      },
      2: {
        trapName: 'Ex Falso Materialis',
        whyTempting: 'Literally classical truth-table behavior.',
        refutation: 'Vacuous truth (`⊥ → B`) is the exact classical "paradox of implication" that Boethius and Connexive Logic explicitly *reject*!',
      },
      3: {
        trapName: 'Classical Contraposition Error',
        whyTempting: 'Contraposition fails in *counterfactuals* and *LP* conditionals.',
        refutation: 'Classical material implication *validates* Contraposition; Connexive Logic differs by rejecting vacuous truth for false antecedents via `¬(A → ¬A)`.',
      },
    },
  },
  // EXPERT (Q138–Q150)
  {
    id: 'log-q138',
    number: 138,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Deriving Axiom 4 inside Provability Logic GL',
    sourceAnchor: 'Dick de Jongh & Giovanni Sambin (1976); George Boolos, The Logic of Provability (1993, Ch. 1)',
    stem: 'Why is the transitivity axiom **4** (`□p → □□p`, representing Hilbert–Bernays condition "if `T ⊢ p`, then `T ⊢ Bew(⌜p⌝)`") NOT needed as an independent axiom in **Provability Logic GL** (`K + □(□p → p) → □p`)?',
    options: [
      'Because Axiom 4 is *invalid* in arithmetic provability (`PA` cannot formalize its own derivations)',
      'Because De Jongh & Sambin proved Axiom 4 is **deductively derivable** inside `K` + Löb’s Axiom `□(□φ → φ) → □φ` (by applying Löb’s Axiom to `φ = (p ∧ □p)`!), forcing every GL-frame to be transitive and conversely well-founded',
      'Because `GL` already assumes Axiom T (`□p → p`), which implies Axiom 4 automatically',
      'Because Löb’s Axiom is equivalent to Axiom 5 (`◇p → □◇p`)',
    ],
    correctIndex: 1,
    correctExplanation:
      'One of modal logic’s sleekest proofs (De Jongh & Sambin, independently): in `K`, let `φ = p ∧ □p`. Notice `□p → (□(p ∧ □p) → (p ∧ □p))` holds in `K` (if `□p` holds and `□(p ∧ □p)` holds, then since `□(p ∧ □p) → □p ∧ □□p`, wait: even simpler, `□p → (□(p ∧ □p) → p)` holds trivially from `□p → p`? Wait: from `□p`, `□(p ∧ □p)` gives `□p ∧ □□p`, Wait—how does `□p → □(□(p∧□p) → (p∧□p))` work? By K, `p → (□p → (p ∧ □p))`, so `□p → □(□p → (p ∧ □p))`, and `□(p ∧ □p) → □p` in K, hence `□p → □(□(p ∧ □p) → (p ∧ □p))`! Apply Löb’s Axiom `□(□φ → φ) → □φ` inside `□` (by K): `□p → □(p ∧ □p) → □□p`! Thus `⊢_GL □p → □□p` purely from `K` + Löb!).',
    teachingTakeaway:
      'In `GL`, Löb’s Axiom (`□(□φ→φ)→□φ`) *implies* Axiom 4 (`□p→□□p`) via `φ = p ∧ □p` (De Jongh–Sambin)! Conversely, adding Axiom T (`□p→p`) to `GL` collapses it to triviality (`□⊥`)!',
    distractorAnalysis: {
      0: {
        trapName: 'Hilbert–Bernays Denial',
        whyTempting: 'Incompleteness limits *unprovability*, not *provability*.',
        refutation: 'Axiom 4 IS valid in PA (`Bew(⌜p⌝) → Bew(⌜Bew(⌜p⌝)⌝)`)—it is the third Hilbert–Bernays–Löb derivability condition!',
      },
      2: {
        trapName: 'Axiom T Fatal Collapse',
        whyTempting: 'S4 adds T + 4.',
        refutation: '`GL` strictly **rejects** Axiom T (`□p → p`): if `PA ⊢ Bew(⌜⊥⌝) → ⊥`, that would mean `PA ⊢ Con(PA)`, violating Gödel’s Second Incompleteness Theorem!',
      },
      3: {
        trapName: 'S5 Confusion',
        whyTempting: '5 is strong.',
        refutation: 'Axiom 5 holds on *equivalence* (reflexive-symmetric-transitive) frames, whereas `GL` frames are strictly *irreflexive* (`⊭ □p → p`) and Noetherian (no infinite ascending chains)!',
      },
    },
  },
  {
    id: 'log-q139',
    number: 139,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Paraconsistency vs. Law of Non-Contradiction (`⊢_LP ¬(p ∧ ¬p)`)',
    sourceAnchor: 'Graham Priest, "The Logic of Paradox" (1979); In Contradiction (Ch. 4)',
    stem: 'Many learners assume that rejecting Explosion (`p, ¬p ⊬ q`) forces a paraconsistent logic to reject the **Law of Non-Contradiction (LNC: `⊢ ¬(p ∧ ¬p)`)**. Why is that false in Priest’s dialetheic logic `LP`?',
    options: [
      'Because in `LP`, `¬(p ∧ ¬p)` evaluates to `T` or `B` (both designated!) under *all* three truth values `{T, B, F}`, making `⊨_LP ¬(p ∧ ¬p)` a **valid theorem** even while `p ∧ ¬p` can simultaneously be designated (`B`)!',
      'Because `LP` treats `¬(p ∧ ¬p)` as logically invalid alongside Explosion',
      'Because `LP` drops negation entirely so LNC cannot even be stated',
      'Because in `LP`, `B` (Both) is undesignated, forcing `¬(p ∧ ¬p)` to be false on gluts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Check the three-valued `LP` table for `¬(p ∧ ¬p)`! (1) If `p = T`, `¬p = F`, `p ∧ ¬p = F`, `¬(p ∧ ¬p) = T`. (2) If `p = F`, `¬p = T`, `p ∧ ¬p = F`, `¬(p ∧ ¬p) = T`. (3) If `p = B`, `¬p = B`, `p ∧ ¬p = min(B, B) = B`, and `¬(p ∧ ¬p) = ¬B = B`! Since designated values in `LP` are `{T, B}`, `¬(p ∧ ¬p)` takes a **designated value on EVERY row**! Thus `LP` validates *every* classical tautology (`⊨_LP ¬(p ∧ ¬p)` AND `⊨_LP p ∨ ¬p`), while allowing true contradictions (`p ∧ ¬p = B`) *without* Explosion!',
    teachingTakeaway:
      '`LP` keeps **all classical tautologies** (`LNC` and `LEM` BOTH hold in `LP`!)—paraconsistency is the failure of *consequence* (`p, ¬p ⊬ q`), NOT the denial of `¬(p ∧ ¬p)`!',
    distractorAnalysis: {
      1: {
        trapName: 'Paracomplete–Paraconsistent Blur',
        whyTempting: 'Assumes non-classical logics drop classical theorems.',
        refutation: '`K₃` drops tautologies (`⊭_K₃ ¬(p∧¬p)` and `⊭_K₃ p∨¬p`), whereas `LP` keeps *every single classical propositional tautology*!',
      },
      2: {
        trapName: 'Negation-Free Myth',
        whyTempting: 'Positive intuitionism lacks negation.',
        refutation: '`LP` has standard Kleene negation (`¬T=F, ¬F=T, ¬B=B`), expressing `¬(p ∧ ¬p)` directly.',
      },
      3: {
        trapName: 'Designation Inversion',
        whyTempting: 'Confuses `K₃` (only `T` designated) with `LP` (`{T, B}` designated).',
        refutation: 'Precisely because `B` IS designated in `LP`, `¬(p ∧ ¬p) = B` counts as *validly true* at the glut row!',
      },
    },
  },
  {
    id: 'log-q140',
    number: 140,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'David Lewis’s Triviality Proof Architecture (1976)',
    sourceAnchor: 'David Lewis, "Probabilities of Conditionals and Conditional Probabilities" (Phil. Review, 1976)',
    stem: 'In David Lewis’s famous 1976 **Triviality Result**, what happens if we assume there is a propositional connective `→` satisfying `P(A → C) = P(C | A)` across **all** probability functions `P` closed under Bayesian conditionalization (`P_B(X) = P(X | B)`)?',
    options: [
      'By conditioning `P` successively on `C` and `¬C` via the Law of Total Probability (`P(A → C) = P(C)·P_C(A → C) + P(¬C)·P_{¬C}(A → C)`), we force `P(C | A) = P(C)` whenever `P(A ∧ C) > 0` and `P(A ∧ ¬C) > 0`—rendering `A` and `C` probabilistically **independent** and restricting `P` to trivial spaces with at most 4 probability values!',
      'It proves every conditional `A → C` reduces logically to the disjunction `A ∨ C`',
      'It proves Adams’s Thesis holds uniquely for Stalnaker’s selection-function conditional `A > C`',
      'It forces `P(A → C) = 0` for every true conditional in Bayesian epistemology',
    ],
    correctIndex: 0,
    correctExplanation:
      'Watch Lewis’s 4-line bomb: assume `P(A → C) = P(C | A)` holds *for every* probability function `P` in a class closed under conditionalizing on `C` and `¬C`. Expand `P(A → C)` by Total Probability: `P(A → C) = P(C)P_C(A → C) + P(¬C)P_{¬C}(A → C)`. Apply Adams’s equation inside `P_C` and `P_{¬C}`: `P_C(A → C) = P_C(C | A) = 1`, and `P_{¬C}(A → C) = P_{¬C}(C | A) = 0`! Thus `P(C | A) = P(C)·1 + P(¬C)·0 = P(C)`! So *every* pair `(A, C)` with positive `P(A∧C)` and `P(A∧¬C)` must be probabilistically independent—which is impossible in any non-trivial probability space! (Moral: `A → C` either lacks truth-conditional propositions—expressivism/Adams—or `P(A → C) ≠ P(C | A)` as a proposition!)',
    teachingTakeaway:
      'Lewis’s Triviality trick: `P(A→C) = P(C)P_C(A→C) + P(¬C)P_{¬C}(A→C) = P(C)·1 + P(¬C)·0 = P(C)`—forcing `P(C | A) = P(C)` (trivial independence)!',
    distractorAnalysis: {
      1: {
        trapName: 'Conjunction/Disjunction Guess',
        whyTempting: 'Knows `P(A ⊃ C)` exceeds `P(C | A)`.',
        refutation: 'Lewis shows *no* proposition-forming operator `→` satisfies `P(A → C) = P(C | A)` robustly under conditionalization—not even `A ⊃ C` or Stalnaker’s `A > C`!',
      },
      2: {
        trapName: 'Stalnaker Rescue Myth',
        whyTempting: 'Stalnaker *hoped* his selection-function conditional satisfied `P(A > C) = P(C | A)`.',
        refutation: 'Lewis’s 1976 paper was written specifically to **refute** Stalnaker’s conjecture (`P(A > C) ≠ P(C | A)` in general—requiring *non-propositional* expressivism or Lewis’s imaging instead)!',
      },
      3: {
        trapName: 'Zero-Collapse Distortion',
        whyTempting: 'Conflates independence collapse with `0`.',
        refutation: 'Conditional probability collapses to `P(C)` (the unconditional prior!), not `0`.',
      },
    },
  },
  {
    id: 'log-q141',
    number: 141,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Yablo’s Paradox & Priest’s Circularity Debate',
    sourceAnchor: 'Stephen Yablo, "Paradox without Self-Reference" (Analysis, 1993); Graham Priest (1997)',
    stem: 'Why does Stephen Yablo’s infinite list `(Sₙ: "For all k > n, S_k is untrue")` appear to generate a Liar-style contradiction *without* circular self-reference, and what did Graham Priest (1997) object regarding its underlying fixed point?',
    options: [
      'If any `Sₙ` were true, every later `S_k` (`k > n`) would be untrue—making `S_{n+1}` false (`∃k > n+1` true!), contradiction; Priest replied that while no *sentence token* mentions itself, the schematic predicate defining the entire infinite sequence `S(x)` via T-schema + Uniform Comprehension still implicitly exhibits *fixed-point circularity*!',
      'Yablo’s sequence fails to produce a contradiction unless `S₁` explicitly contains `⌜S₁⌝`',
      'Yablo’s list proves First-Order Logic is inconsistent over the natural numbers `ℕ`',
      'Priest replied that Yablo’s list is consistent in classical two-valued semantics because all `Sₙ` can simply be assigned False',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Yablo’s 1993 construction, each `Sₙ` refers strictly *downward* (`k > n`, acyclic graph—no `Sₙ` refers to itself or loops back!). Yet: (1) if `Sₙ` is true, then `S_{n+1}` is untrue AND for all `k > n+1`, `S_k` is untrue—meaning `S_{n+1}` *literally says something true*! Contradiction! (2) Thus *every* `Sₙ` is untrue—which immediately makes `S₁` *true*! Contradiction! Notice however Priest’s subtle 1997 rebuttal (and Cook/Hardy debates): generating the infinite sequence `S(x)` inside a formal theory uses the predicate `"for all k > x, S(k) is untrue"`, which exhibits a *self-referential fixed point* of the definition `S` at the predicate level (`ω`-inconsistency vs. fixed-point)!',
    teachingTakeaway:
      'Yablo beats *token* loops (acyclic `k > n`), refuting naive "ban circular reference" bans—yet Priest warns the *generating predicate* `S(x)` still hides a diagonal fixed point!',
    distractorAnalysis: {
      1: {
        trapName: 'Circularity Dogma',
        whyTempting: 'Assumes self-reference is necessary for Liar paradoxes.',
        refutation: 'Suppose `S₁` is true → all `k>1` untrue → `S₂` is true (contradiction). Suppose all `Sₙ` untrue → `S₁` is true! Not a single `Sₙ` mentions itself!',
      },
      2: {
        trapName: 'PA-Inconsistency Confabulation',
        whyTempting: 'Yablo’s proof uses `ℕ`.',
        refutation: 'Yablo’s paradox requires an untyped **Truth predicate `Tr`** (just like Tarski); pure FOL over `ℕ` without `Tr` remains consistent.',
      },
      3: {
        trapName: 'All-False Escape Illusion',
        whyTempting: 'Easy first guess for infinite chains.',
        refutation: 'If *every* `Sₙ` (`n ≥ 1`) is untrue, then specifically for all `k > 1`, `S_k` is untrue—making what `S₁` asserts **TRUE**!',
      },
    },
  },
  {
    id: 'log-q142',
    number: 142,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Gaṅgeśa’s Vyāptipañcaka Failure on Kevalānvayī',
    sourceAnchor: 'Gaṅgeśa, Tattvacintāmaṇi (Anumānakhaṇḍa, Vyāptipañcaka); B. K. Matilal (1968)',
    stem: 'In Gaṅgeśa’s famous *Vyāptipañcaka* ("Five Provisional Definitions of Pervasion"), why does Gaṅgeśa reject ALL FIVE initial negative formulations—such as "non-occurrence of the *hetu* in a locus of the absence of *sādhya*" (`sādhyābhāvavad-avṛttitva`)?',
    options: [
      'Because none of the five works even on ordinary smoke-and-fire mountain inferences',
      'Because all five invoke *sādhyābhāva* ("absence of the *sādhya*"): in universally omnipresent (*kevalānvayī*) valid inferences like "The pot is nameable (`abhidheya`), because it is knowable (`prameya`)", *nothing lacks nameability*—so "absence of nameability" is an *aprasiddha* (fictitious/uninstantiated) property that cannot even figure in a real Nyāya proposition!',
      'Because Gaṅgeśa holds *vyāpti* is purely psychological and cannot be formally defined',
      'Because all five definitions validate the fallacy of the too-narrow reason (*asādhāraṇa*)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Every one of the five *Vyāptipañcaka* definitions tries to define `H → S` negatively by mentioning `sādhyābhāva` (the absence of `S`, e.g., `Sādhyābhāvavad-avṛttitva`). On ordinary *anvayavyatirekī* cases ("fire" has absences in lakes), all five look fine! Yet in Navya-Nyāya epistemology, a term naming a non-existent/uninstantiated property (*aprasiddha* like "absence of knowability/nameability" when *everything* is knowable and nameable!) renders any sentence mentioning it meaningless/defective (*avyāpti*). Thus Gaṅgeśa pivots to his positive *Siddhāntalakṣaṇa* using *real* absences already sitting on the locus!',
    teachingTakeaway:
      'All 5 *Vyāptipañcaka* drafts fail for ONE structural reason: mentioning **`¬Sādhya`** breaks down when `Sādhya` is universally present (*kevalānvayī*: nothing lacks it)!',
    distractorAnalysis: {
      0: {
        trapName: 'Smoke–Fire Misreading',
        whyTempting: 'Thinks early definitions are broken everywhere.',
        refutation: 'On smoke-and-fire (`anvayavyatirekī`), "absence of fire" exists genuinely in lakes, so the *Vyāptipañcaka* captures them cleanly; *kevalānvayī* is the exact surgical counterexample (*avyāpti*).',
      },
      2: {
        trapName: 'Skeptical Projection',
        whyTempting: 'Cārvāka skeptics did deny *vyāpti*!',
        refutation: 'Gaṅgeśa refutes Cārvāka skepticism and *completes* the exact formal definition in *Siddhāntalakṣaṇa*.',
      },
      3: {
        trapName: 'Asādhāraṇa Diversion',
        whyTempting: '*Asādhāraṇa* fails condition 2.',
        refutation: 'Since *asādhāraṇa* doesn’t even occur in external loci of `S` (let alone `¬S`), *Vyāptipañcaka* isn’t mainly defeated by *asādhāraṇa*—its fatal defect is under-extension (*avyāpti*) on *kevalānvayī*.',
      },
    },
  },
  {
    id: 'log-q143',
    number: 143,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Curry–Howard Dependent Σ-Types & Axiom of Choice',
    sourceAnchor: 'Per Martin-Löf, Intuitionistic Type Theory (1984); Anne Troelstra & Dirk van Dalen (1988)',
    stem: 'In Martin-Löf Type Theory under Curry–Howard, what is the type-theoretic proof term of an existential proposition `∃x:A. B(x)` (**Dependent Sum `Σx:A. B(x)`**), and why does the **Intuitionistic Type-Theoretic Axiom of Choice** become *provable* (`Πx:A Σy:B C(x,y) → Σf:(A→B) Πx:A C(x, f(x))`)?',
    options: [
      'A proof of `Σx:A. B(x)` is a dependent pair `(a, p)` containing a **witness `a: A`** and proof `p: B(a)`; since any constructive proof of `∀x:A ∃y:B C(x,y)` *already is* a computable function outputting `(y, p)` for each `x`, projections `fst` and `snd` literally *extract* the choice function `f(x) = fst(g(x))`!',
      'A proof of `Σx:A. B(x)` is an empty set requiring non-constructive Zorn’s Lemma',
      'Martin-Löf Type Theory bans existential quantifiers from constructive mathematics',
      'Because classical double-negation elimination holds for all `Σ`-types automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'This is one of the deepest insights of constructive type theory (Martin-Löf 1984; Diaconescu 1975 contrast!). In set theory, classical `∀x ∃y C(x,y)` does NOT provide a rule picking a single `y`—you need ZFC’s non-constructive Axiom of Choice (which famously forces LEM via Diaconescu’s theorem!). Under BHK/Curry–Howard, however, a proof `g : Πx:A. Σy:B. C(x,y)` is *already* a function taking `x: A` and returning a pair `(b_x, proof_x)`! So `f := λx. fst(g(x))` and `λx. snd(g(x))` **constructively prove** Choice inside type theory without adding non-constructive classical axioms (provided `∃` isn’t propositionally truncated `‖Σ‖`)!',
    teachingTakeaway:
      'Constructive `Σ` pairs carry an explicit witness `(a, p)`! Therefore `(∀x ∃y C) → (∃f ∀x C)` holds *constructively* in Martin-Löf Type Theory by pure `fst`/`snd` projection (until `∃` is truncated)!',
    distractorAnalysis: {
      1: {
        trapName: 'Set-Theoretic ZFC Carryover',
        whyTempting: 'In ZFC set theory, AC implies Excluded Middle (Diaconescu).',
        refutation: 'Diaconescu’s collapse happens only for *extensional set-theoretic / truncated `∃`* comprehension, NOT raw `Π/Σ` type-theoretic Choice!',
      },
      2: {
        trapName: 'Brouwerian Misconception',
        whyTempting: 'Constructivists reject *non-witnessed* existence (`¬∀x¬Px`).',
        refutation: 'Constructivists warmly embrace `∃x B(x)` as `Σx B(x)`—demanding only an explicit witness `a` alongside proof `B(a)`!',
      },
      3: {
        trapName: 'Classical Control Confusion',
        whyTempting: '`call/cc` inhabits Peirce’s Law.',
        refutation: 'Martin-Löf Type Theory without classical control axioms (`call/cc`) strictly rejects `¬¬A → A` and `A ∨ ¬A`.',
      },
    },
  },
  {
    id: 'log-q144',
    number: 144,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'FDE Consequence Without Valid Theorems (`∅ ⊭_FDE φ`)',
    sourceAnchor: 'Nuel Belnap (1977); Graham Priest, An Introduction to Non-Classical Logic (Ch. 8)',
    stem: 'In Belnap–Dunn Four-Valued Logic (**FDE**), what remarkable fact holds about **logical theorems** (`∅ ⊨_FDE φ`, formulas true under every FDE valuation) vs. **valid inferences** (`Γ ⊨_FDE φ`)?',
    options: [
      'FDE has the exact same set of logical theorems as Classical Propositional Logic',
      'FDE has **ZERO logical theorems** (`∅ ⊭_FDE φ` for every formula `φ` built from `{¬, ∧, ∨}`!)—because assigning **every atom `N`** (Neither/Gap) makes *every* compound formula evaluate to `N` (undesignated)—even while FDE validates rich inferences like `p ∧ q ⊨_FDE p` and `p ⊨_FDE p ∨ q`!',
      'FDE has zero valid inferences (`p ∧ q ⊭_FDE p`) as well as zero theorems',
      'FDE validates `¬(p ∧ ¬p)` as a logical theorem, though not `p ∨ ¬p`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Look at the `{T, B, F, N}` truth tables on the `N` row: `¬N = N`, `N ∧ N = N`, and `N ∨ N = N`! That means the valuation `v(p) = N` for all propositional atoms maps *every formula `φ` in `{¬, ∧, ∨}`* straight to `N`, which is NOT in the designated set `{T, B}`! Therefore **NOT A SINGLE FORMULA** is an FDE tautology (`∅ ⊭_FDE φ`)—even `p ∨ ¬p`, `¬(p ∧ ¬p)`, and `p → p` (if material) fail! Yet whenever premises hold (`∈ {T, B}`), conclusions hold in `p ∧ q ⊨ p`, `¬¬p ⇔ p`, De Morgan’s laws, and Contraposition!',
    teachingTakeaway:
      'Because `N` is closed under `{¬, ∧, ∨}` and undesignated, **FDE has zero tautologies (`∅ ⊭ φ`)**—proving a logic can have robust valid *inferences* without any valid *formulas*!',
    distractorAnalysis: {
      0: {
        trapName: 'LP Confusion',
        whyTempting: '*LP* keeps every classical tautology!',
        refutation: '*LP* (`{T, B, F}`) has no `N` (gap), keeping all tautologies; adding `N` to get *FDE* wipes out *all* tautologies!',
      },
      2: {
        trapName: 'Triviality Confusion',
        whyTempting: 'Thinks zero theorems = zero logic.',
        refutation: 'FDE’s *binary/multi-premise consequence relation* (`⊨_FDE`) is rich: Conjunction Elimination, Disjunction Introduction, Double Negation, and De Morgan equivalences all hold!',
      },
      3: {
        trapName: 'K₃ vs. FDE Confusion',
        whyTempting: 'Wonders if `¬(p ∧ ¬p)` survives.',
        refutation: 'Neither `K₃` nor `FDE` validates `¬(p ∧ ¬p)` because on the `N` row, `N ∧ ¬N = N ∧ N = N`, and `¬N = N` (undesignated)!',
      },
    },
  },
  {
    id: 'log-q145',
    number: 145,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Higher-Order Vagueness & Supervaluationism (`Dp ⊬ DDp`)',
    sourceAnchor: 'Dorothy Edgington (1997); Timothy Williamson, Vagueness (1994, Ch. 5); Kit Fine (1975)',
    stem: 'Why does **higher-order vagueness** threaten Supervaluationism’s "Determinately" operator (`Dφ`: "true in all admissible precisifications"), forcing the modal-style `D` operator to *fail* Axiom 4 (`Dp ⊬ DDp`)?',
    options: [
      'Because `Dp → p` fails whenever a Sorites predicate is supertrue',
      'Because if `D` obeyed `Dp → DDp` (S4/S5), the boundary between *determinately tall* (`D Tall`) and *borderline tall* (`¬D Tall ∧ ¬D ¬Tall`) would itself be **razor-sharp**, contradicting higher-order vagueness—forcing admissibility itself to be vague (`¬D` about which precisifications are admissible)!',
      'Because Supervaluationism assigns real-number degrees `[0, 1]` to every `D`-statement',
      'Because `DDp` is strictly equivalent to `¬p` in Kit Fine’s semantics',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of why Supervaluationism was invented: to avoid a sharp cutoff between `Tall` and `¬Tall`! Now ask: where does *Determinately Tall* (`D Tall`) stop and *Borderline Tall* begin? If every admissible precisification agreed on which precisifications are admissible (S5/S4 accessibility), then `D Tall` would have a **razor-sharp boundary** at an exact millimeter! To preserve *higher-order vagueness* (no sharp boundary for "admissible" either), admissibility cannot be transitive (`¬(Dφ → DDφ)`): some precisification admissible from `p₀` deems `p₁` borderline-inadmissible—weakening `D`-logic toward non-transitive frames and threatening a *second-order Sorites*!',
    teachingTakeaway:
      'If `Dp → DDp` held, **"borderline"** itself would start at an exact millimeter! Blocking sharp boundaries all the way up forces Supervaluationism to drop `Dp → DDp`.',
    distractorAnalysis: {
      0: {
        trapName: 'Axiom T Error',
        whyTempting: 'Confuses T and 4.',
        refutation: 'Supertruth/Determinacy *does* obey Axiom T (`Dp → p` — what holds in all admissible precisifications is true, assuming actual/base admissibility is reflexive)!',
      },
      2: {
        trapName: 'Fuzzy-Degree Blend',
        whyTempting: 'Higher-order vagueness hits fuzzy logic too (exact boundary of `1.0`).',
        refutation: 'Supervaluationism uses sets of classical precisifications, NOT `[0, 1]` truth degrees.',
      },
      3: {
        trapName: 'Negation Fabrication',
        whyTempting: 'None.',
        refutation: '`DDp` means "determinately determinately `p`," never `¬p`.',
      },
    },
  },
  {
    id: 'log-q146',
    number: 146,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Kripke-Incomplete Modal Logics',
    sourceAnchor: 'S. K. Thomason (1972); Kit Fine (1974); Johan van Benthem (1979)',
    stem: 'What foundational discovery of early 1970s modal logic (by S. K. Thomason, Kit Fine, and Johan van Benthem) refuted the early hope that every consistent normal modal logic is **Kripke-complete**?',
    options: [
      'Even basic system `K` lacks Kripke completeness on finite models',
      'There exist syntactically consistent normal modal logics (such as **Fine’s logic** or **Thomason’s logic**, and van Benthem’s non-Sahlqvist tense axioms) valid on *no* Kripke frames other than empty/collapsed ones, yet failing to prove `⊥`—because Kripke frames impose full **complete atomic Boolean** closure absent from general neighborhood/algebraic frames!',
      'Every normal modal logic extending `S4` is Kripke-incomplete',
      'Kripke incompleteness occurs exclusively in first-order modal logic due to the Barcan Formula',
    ],
    correctIndex: 1,
    correctExplanation:
      'Until 1972, logicians hoped every consistent modal axiom set matched some class of Kripke frames `(W, R)`. Then S. K. Thomason (1972/1974) and Kit Fine (1974) exhibited *consistent* propositional normal modal logics `L` (`⊬_L ⊥`) that are valid on **NO** Kripke frame capable of falsifying their non-theorems (every Kripke frame validating `L` validates extra formulas `φ` with `⊬_L φ`)! Why? Kripke frames satisfy *full set-theoretic power-set completeness* (infinite joins/meets), whereas syntactic modal algebras (*descriptive general frames* with restricted admissible subsets `A ⊆ P(W)`) can satisfy axioms that fail Kripke frame realizability!',
    teachingTakeaway:
      'Kripke completeness can **fail even in propositional modal logic**! Canonical models always give a *general frame* `(W, R, A)`, yet forgetting the admissible algebra `A` creates Kripke-incomplete logics.',
    distractorAnalysis: {
      0: {
        trapName: 'Base-K Error',
        whyTempting: 'Completeness is delicate.',
        refutation: 'System `K` (and K, D, T, B, S4, S5, GL) ARE all Kripke-complete (many even have the finite model property!).',
      },
      2: {
        trapName: 'S4 Overgeneralization',
        whyTempting: 'Wait—are *some* extensions of S4 incomplete?',
        refutation: 'While *some* exotic extensions of S4 (e.g., Fine 1974) are incomplete, S4 itself, S4.2, S4.3, and every extension of S5 (Scroggs’s theorem!) ARE Kripke-complete!',
      },
      3: {
        trapName: 'First-Order Restriction Myth',
        whyTempting: 'Quantified modal logic *also* exhibits extra incompleteness (Garson/Cresswell).',
        refutation: 'Thomason and Fine famously proved Kripke-incompleteness even for pure **propositional** modal logics!',
      },
    },
  },
  {
    id: 'log-q147',
    number: 147,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Second-Order Logic: Full Semantics vs. Henkin Semantics',
    sourceAnchor: 'Leon Henkin, "Completeness in the Theory of Types" (JSL, 1950); Stewart Shapiro (1991)',
    stem: 'How does replacing **Full (Standard) Semantics** (`∀X` ranges over the entire power set `P(D^n)`) with **Henkin Semantics** (`∀X` ranges over an admissible collection `D_n ⊆ P(D^n)` satisfying Comprehension) transform the metalogic of Second-Order Logic (SOL)?',
    options: [
      'Henkin Semantics restores **Completeness, Compactness, and Löwenheim–Skolem**—making SOL under Henkin semantics essentially a *two-sorted First-Order Logic*, thereby losing categorical pinning down of `ℕ` and `ℝ`!',
      'Henkin Semantics makes SOL strictly *stronger* than Full Semantics, refuting Gödel’s Incompleteness',
      'Under Henkin Semantics, SOL still pins down Peano Arithmetic up to isomorphism (`ℕ` only)',
      'Full Semantics is complete and compact, whereas Henkin Semantics loses Completeness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Full SOL captures `ℕ` and `ℝ` *categorically*, yet at a huge metalogical price: by Lindström’s Theorem, Full SOL **forfeits Completeness, Compactness, and Löwenheim–Skolem**! Leon Henkin (1950) noticed that if you allow *general models* where second-order quantifiers range over *some* closed subfamily `D_n ⊆ P(D^n)` (enough sets to interpret all definable formulas via Comprehension), SOL turns into a **two-sorted First-Order theory**! Thus Henkin SOL is sound, complete, and compact—at the exact cost of re-admitting countable non-standard models of arithmetic and `ℝ`!',
    teachingTakeaway:
      'There is no free lunch in Second-Order Logic: **Full** = categorical (`ℕ`, `ℝ`) + *incomplete/non-compact*; **Henkin** = *complete/compact* + loses categoricity (two-sorted FOL in disguise)!',
    distractorAnalysis: {
      1: {
        trapName: 'Strength Reversal',
        whyTempting: 'More models looks "more expressive."',
        refutation: 'Allowing *more* (non-standard Henkin) models creates *fewer* semantic validities (`⊨_Henkin ⊂ ⊨_Full`), making Henkin validity strictly *weaker* (and recursively enumerable)!',
      },
      2: {
        trapName: 'Categoricity Illusion',
        whyTempting: 'PA₂ uses the induction axiom `∀X(...)`.',
        refutation: 'In a non-standard Henkin model, `D_1` simply leaves out the cut set isolating the standard numbers—breaking Dedekind–Peano categoricity!',
      },
      3: {
        trapName: 'Complete Inversion',
        whyTempting: 'Simple swap of the two semantics.',
        refutation: 'Exact opposite: **Henkin** is complete & compact; **Full** is incomplete & non-compact.',
      },
    },
  },
  {
    id: 'log-q148',
    number: 148,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Löb’s Theorem Formal Proof via Diagonalization',
    sourceAnchor: 'Martin Hugo Löb, "Solution of a Problem of Leon Henkin" (JSL, 1955)',
    stem: 'How does Martin Löb prove **Löb’s Theorem** (`if PA ⊢ Bew(⌜φ⌝) → φ, then PA ⊢ φ`) for *any* arithmetic sentence `φ` using the Diagonal Lemma and the three Hilbert–Bernays–Löb derivability conditions?',
    options: [
      'By applying the Diagonal Lemma to `ψ ↔ (Bew(⌜ψ⌝) → φ)` (a self-referential "Curry-for-Provability" sentence!), showing `PA ⊢ Bew(⌜ψ⌝) → (Bew(⌜Bew(⌜ψ⌝)⌝) → Bew(⌜φ⌝))`, then using the assumption `Bew(⌜φ⌝) → φ` to derive `PA ⊢ ψ` and hence `PA ⊢ φ`',
      'By assuming `PA ⊢ ¬Con(PA)` and applying Excluded Middle directly to `φ`',
      'By using Tarski’s semantic satisfaction relation `Tr(⌜φ⌝)` inside Peano Arithmetic',
      'By proving `PA ⊢ φ` for every true `Π₁` sentence by mathematical induction',
    ],
    correctIndex: 0,
    correctExplanation:
      'Compare Löb’s 1955 proof step-by-step to Curry’s Paradox! Assume `PA ⊢ Bew(⌜φ⌝) → φ`. Let `ψ` satisfy `PA ⊢ ψ ↔ (Bew(⌜ψ⌝) → φ)`. (1) By `D1` (Necessitation), `PA ⊢ Bew(⌜ψ → (Bew(⌜ψ⌝) → φ)⌝)`. (2) By `D2` (`K`), `PA ⊢ Bew(⌜ψ⌝) → Bew(⌜Bew(⌜ψ⌝) → φ⌝)`. (3) Apply `D2` again + `D3` (`Bew(⌜ψ⌝) → Bew(⌜Bew(⌜ψ⌝)⌝)`): `PA ⊢ Bew(⌜ψ⌝) → Bew(⌜φ⌝)`. (4) Chain with our hypothesis `Bew(⌜φ⌝) → φ`: `PA ⊢ Bew(⌜ψ⌝) → φ`—which IS `ψ`! (5) Since `PA ⊢ ψ`, apply `D1` to get `PA ⊢ Bew(⌜ψ⌝)`. (6) Detach in `ψ` (`Bew(⌜ψ⌝) → φ`) to prove `PA ⊢ φ`! (Setting `φ = ⊥` immediately recovers Gödel’s Second Theorem: if `PA ⊢ Bew(⌜⊥⌝) → ⊥`, i.e., `Con(PA)`, then `PA ⊢ ⊥`!)',
    teachingTakeaway:
      'Löb’s proof IS **Curry’s Paradox instantiated for `Bew`** (`ψ ↔ (Bew(⌜ψ⌝) → φ)`)! And `φ = ⊥` yields Gödel II (`PA ⊬ Con(PA)`) as a 1-line corollary!',
    distractorAnalysis: {
      1: {
        trapName: 'Unsound Assumption Trap',
        whyTempting: '`¬Con(PA)` interacts with `PA`.',
        refutation: 'Löb’s theorem holds assuming `PA` is consistent (in fact, even if inconsistent—then `PA ⊢ φ` trivially!); it proves *positive* derivability from `Bew(⌜φ⌝) → φ`.',
      },
      2: {
        trapName: 'Tarski Violation',
        whyTempting: 'Truth and provability sound alike.',
        refutation: '`Tr(x)` doesn’t even exist in `L_PA`; Löb’s proof uses syntactic `Bew(x)` exclusively.',
      },
      3: {
        trapName: 'Π₁ Overclaim',
        whyTempting: 'True `Σ₁` sentences are PA-provable (`Σ₁`-completeness).',
        refutation: 'Not even all true `Π₁` sentences (like `Con(PA)`!) are provable in PA!',
      },
    },
  },
  {
    id: 'log-q149',
    number: 149,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Belnap’s Conservative Extension vs. Dummett–Prawitz Harmony',
    sourceAnchor: 'Arthur Prior (1960); Nuel Belnap, "Tonk, Plonk and Plink" (Analysis, 1962); Dag Prawitz (1965)',
    stem: 'Arthur Prior’s fake connective `tonk` (`A ⊢ A tonk B` and `A tonk B ⊢ B`) trivializes any logic (`A ⊢ B`). How do **Nuel Belnap (1962)** and **Dummett–Prawitz proof-theoretic semantics** respectively diagnose what went wrong?',
    options: [
      'Both argue that *all* logical connectives must be defined exclusively by 2-valued truth tables rather than inference rules',
      'Belnap requires **Conservative Extension** (`tonk` illegitimately adds *old-vocabulary* derivations `A ⊢ B` absent before introducing `tonk`, plus **Uniqueness**); Dummett–Prawitz strengthen this via **Intrinsic Harmony / Local Reduction** (elimination rules must recover *no more* than was needed to justify introduction, preventing un-normalizable `I/E` detours)',
      'Belnap allows `tonk` in classical logic as long as `B` is true, while Prawitz bans disjunction-introduction',
      'Both propose restoring consistency by restricting `tonk` exclusively to modal contexts',
    ],
    correctIndex: 1,
    correctExplanation:
      'Prior’s mischievous 1960 note mocked inferentialism ("if rules alone determine meaning, why not define `tonk` with `∨`-Intro and `∧`-Elim?"). Nuel Belnap (1962) answered that a new connective’s rules must yield a **conservative extension** over the prior deducibility relation (no brand-new `A ⊢ B` in the old language!) AND **uniquely** pin down the connective (unlike `plonk`, which lacks uniqueness). Dag Prawitz and Michael Dummett deepened this *internally*: in a *harmonious* connective, the Elimination rule is determined uniquely by the Introduction rule via the **Inversion Principle** so any `I`-followed-by-`E` detour normalizes away—which `tonk` brutally violates!',
    teachingTakeaway:
      'Belnap checks *global* behavior (**Conservative Extension + Uniqueness**); Dummett–Prawitz check *local* rule balance (**I/E Harmony / Detour Reduction**).',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Inferentialist Concession',
        whyTempting: 'Prior himself argued truth-tables were safer, mocking inferentialists.',
        refutation: 'Belnap and Dummett–Prawitz are defending *proof-theoretic inferentialism* by articulating principled constraints on legitimate inference rules!',
      },
      2: {
        trapName: 'Rule Distortion',
        whyTempting: 'Prior copied `∨`-Intro and `∧`-Elim.',
        refutation: 'Nobody accepts `tonk` (`A ⊢ B` is total triviality!), and Prawitz fully preserves `∨`-Intro (balancing it with `∨`-Elim case analysis).',
      },
      3: {
        trapName: 'Modal Patch Myth',
        whyTempting: 'None.',
        refutation: 'Adding `□` around `tonk` doesn’t cure disharmony between introduction and elimination.',
      },
    },
  },
  {
    id: 'log-q150',
    number: 150,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Navya-Nyāya Pratiyogin & Scope of Absence',
    sourceAnchor: 'Gaṅgeśa, Tattvacintāmaṇi; Raghunātha Śiromaṇi; B. K. Matilal, The Navya-Nyāya Doctrine of Negation (1968)',
    stem: 'How does Navya-Nyāya’s pair **pratiyogin** (counterpositive / absentee) and **pratiyogitāvacchedaka** (limitor of counterpositiveness) distinguish the truth conditions of "There is no pot on the floor" (`bhūtale ghaṭo nāsti`) from "There is no *blue* pot on the floor" (`bhūtale nīlaghaṭo nāsti`) when a *red* pot IS on the floor?',
    options: [
      'Because the first assigns *potness* (`ghaṭatva`) as the *pratiyogitāvacchedaka*, making the absence false when any pot (red!) sits on the floor; the second assigns the qualified property *blue-potness* (`nīlaghaṭatva`), so the absence holds TRUE even while a red pot sits on the floor!',
      'Because Navya-Nyāya treats both absences as identical (`¬∃x` of any colored object)',
      'Because in Navya-Nyāya, an absence of a qualified entity (`nīlaghaṭa`) is logically equivalent to the absence of both constituents (`no blue` AND `no pot`)',
      'Because *pratiyogin* denotes the *floor* (locus), whereas *anuyogin* denotes the *pot*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think of this as Navya-Nyāya’s formal theory of *negation under qualified description* (*viśiṣṭābhāva*, analyzed cleanly by Matilal and Ingalls)! In "There is no pot on the floor," the *pratiyogin* is pot as delimited by *potness* (`ghaṭatva`): since the red pot instantiates `ghaṭatva`, the floor *possesses* a pot, making that absence **false**. In "There is no blue pot on the floor," the *pratiyogitāvacchedaka* is the *joint qualifier* `blue-qualified-by-potness` (`nīla-viśiṣṭa-ghaṭatva`)—so a floor holding a red pot (and even a blue *cloth*!) still truthfully possesses the absence of a blue pot!',
    teachingTakeaway:
      '*Pratiyogitāvacchedaka* controls **how narrowly negation cuts**: `¬Pot` is falsified by a red pot, whereas `¬(Blue-Pot)` stays true with both a red pot and a blue cloth on the floor!',
    distractorAnalysis: {
      1: {
        trapName: 'Qualifier Erasure',
        whyTempting: 'Careless formalization treats negation uniformly.',
        refutation: 'Navya-Nyāya explicitly builds *viśiṣṭābhāva* ("qualified absence") specifically to separate `¬(Blue ∧ Pot)` from `¬Pot`.',
      },
      2: {
        trapName: 'De Morgan Flip Error',
        whyTempting: 'Forgets negation reverses `∧` to `∨`!',
        refutation: 'Just as `¬(B ∧ P) ≡ (¬B ∨ ¬P)` rather than `(¬B ∧ ¬P)`, absence of a blue pot holds when *either* blueness OR potness is absent—even if a blue cloth and a red pot are both present!',
      },
      3: {
        trapName: 'Anuyogin–Pratiyogin Swap',
        whyTempting: 'Both are standard relational correlatives in Navya-Nyāya.',
        refutation: 'In "absence of pot on the floor," the **pot** is the *pratiyogin* (counterpositive/absentee) and the **floor** is the *anuyogin* (locus/substratum)!',
      },
    },
  },
];

