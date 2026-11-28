import type { ExamQuestion } from '../../../types/philosophy.ts';
import { LOGIC_SUBFIELD_NAMES } from './concepts.ts';

export const questionsPart2: ExamQuestion[] = [
  // =========================================================================
  // SET IV: Q151–Q200 (9 Basic, 13 Intermediate, 15 Advanced, 13 Expert)
  // =========================================================================
  // BASIC (Q151–Q159)
  {
    id: 'log-q151',
    number: 151,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Philo vs. Diodorus Cronus vs. Chrysippus on Conditionals',
    sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism II.110–112; Against the Mathematicians VIII.112–117',
    stem: 'In Hellenistic Megarian–Stoic debates over the truth conditions of a conditional ("If `P`, then `Q`"), how did **Philo of Megara**’s criterion differ from **Diodorus Cronus**’s and **Chrysippus**’s?',
    options: [
      'Philo defined `P → Q` as **truth-functional material implication** (false ONLY when `P` is true and `Q` is false right now); Diodorus required `P ∧ ¬Q` to be false at *all times* (past, present, future); Chrysippus required internal *cohesion* (`synartēsis`—the negation of `Q` must be logically incompatible with `P`)',
      'Philo required logical necessity between `P` and `Q`, whereas Chrysippus defended the truth-functional material conditional',
      'Diodorus allowed `P → Q` to be true when `P` is currently true and `Q` is currently false',
      'All three Stoic/Megarian logicians agreed that conditionals lack truth values altogether',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sextus Empiricus records a four-stage escalation in ancient conditional semantics! **Philo** pioneered the pure truth-functional material conditional ("If it is day, I am conversing" is true right now even at night!). **Diodorus Cronus** rejected Philonian paradoxes by quantifying over time ("It neither *was* nor *is* possible for `P` to hold while `Q` fails"—a temporal ancestor of strict implication). **Chrysippus** went deeper into intensional/relevant *synartēsis* ("connectedness"): `¬Q` must genuinely *conflict* with `P`.',
    teachingTakeaway:
      'Ancient conditionals ascend in strictness: **Philo** (actual truth-table `¬(P∧¬Q)`) < **Diodorus** (all-time `∀t ¬(P_t∧¬Q_t)`) < **Chrysippus** (incompatible `P` and `¬Q`).',
    distractorAnalysis: {
      1: {
        trapName: 'Thinker Inversion',
        whyTempting: 'Both are famous Hellenistic conditional theorists.',
        refutation: 'Philo invented the *weakest* (material) conditional; Chrysippus defended the *strongest* (cohesion/`synartēsis`) conditional!',
      },
      2: {
        trapName: 'Minimal Soundness Violation',
        whyTempting: 'Confuses temporal scope.',
        refutation: 'Every ancient theorist agreed a conditional with a true antecedent and false consequent right now is *false*—they debated whether `F → T` and `F → F` suffice for truth.',
      },
      3: {
        trapName: 'Expressivist Projection',
        whyTempting: 'Adams and Ramsey later questioned conditional truth-values.',
        refutation: 'Megarians and Stoics treated valid conditionals (*sunēmmena*) as truth-evaluable *axiōmata* (propositions).',
      },
    },
  },
  {
    id: 'log-q152',
    number: 152,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Łukasiewicz Polish (Prefix) Notation',
    sourceAnchor: 'Jan Łukasiewicz, Elements of Mathematical Logic (1929)',
    stem: 'In Jan Łukasiewicz’s parenthesis-free **Polish (prefix) notation**—where `N` = negation, `C` = conditional (`→`), `K` = conjunction (`∧`), and `A` = disjunction (`∨`)—which standard infix formula corresponds to **`CKpNqArp`**?',
    options: [
      '`(p ∧ ¬q) → (r ∨ p)`',
      '`p ∧ (¬q → (r ∨ p))`',
      '`((p ∧ q) → ¬r) ∨ p`',
      '`¬(p ∧ q) → (r ∨ p)`',
    ],
    correctIndex: 0,
    correctExplanation:
      'Every operator in Polish notation stands *immediately before* its exact arity of arguments (`N` takes 1; `C, K, A` take 2), eliminating parentheses completely without ambiguity! Reading left to right: `C` expects two formulas; its first argument `KpNq` applies `K` (`∧`) to `p` and `Nq` (`¬q`), giving `(p ∧ ¬q)`; its second argument `Arp` applies `A` (`∨`) to `r` and `p`, giving `(r ∨ p)`. Thus `CKpNqArp` parses uniquely as `(p ∧ ¬q) → (r ∨ p)`.',
    teachingTakeaway:
      'Polish notation (`C` = conditional, `K` = koniunkcja `∧`, `A` = alternatywa `∨`, `N` = negation) parses uniquely left-to-right by operator arity with zero parentheses!',
    distractorAnalysis: {
      1: {
        trapName: 'Main-Operator Shift',
        whyTempting: 'Confuses `CK...` with `KC...`.',
        refutation: 'The very first symbol is `C` (conditional), so the main connective is `→`, NOT `∧`!',
      },
      2: {
        trapName: 'Arity Drift',
        whyTempting: 'Misplaces where `N` and `A` bind.',
        refutation: '`N` stands directly before `q` (`Nq = ¬q`), not before `r`; and `A` is inside the second argument of `C`, not the main operator.',
      },
      3: {
        trapName: 'Negation Scope Slip',
        whyTempting: 'Reads `KNq` backward.',
        refutation: '`¬(p ∧ q)` in Polish notation would be `NKpq`, whereas `KpNq` puts `N` strictly on `q` (`p ∧ ¬q`).',
      },
    },
  },
  {
    id: 'log-q153',
    number: 153,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Truth Tables vs. Semantic Tableaux (Analytic Trees)',
    sourceAnchor: 'Evert Willem Beth (1955); Raymond Smullyan, First-Order Logic (1968)',
    stem: 'What primary advantage do **Semantic Tableaux (Truth Trees)** hold over brute-force Truth Tables when testing argument validity in Propositional and First-Order Logic?',
    options: [
      'Truth tables work for First-Order Logic quantifiers (`∀`, `∃`), whereas tableaux work only for propositional formulas',
      'Semantic tableaux decompose formulas goal-directedly from `Premises ∪ {¬Conclusion}` to search directly for an open countermodel branch—closing contradictory branches immediately and extending naturally with quantifier rules (`γ`, `δ`) to First-Order Logic, where truth tables do not exist!',
      'Semantic tableaux are always guaranteed to halt in finite steps on every invalid First-Order formula',
      'Truth tables produce syntactic Natural Deduction proofs directly, whereas tableaux lack completeness',
    ],
    correctIndex: 1,
    correctExplanation:
      'Truth tables must exhaustively compute all `2^n` rows even when a contradiction closes immediately, and **fail completely** for FOL (infinite domains can’t be tabulated!). Semantic Tableaux (pioneered by Beth and Hintikka, perfected by Raymond Smullyan’s `α/β/γ/δ` classification) test `Γ ⊨ φ` by expanding `Γ, ¬φ`: if every branch closes (`⊥`), no countermodel exists (`Γ ⊢ φ`); in FOL, tableaux are **sound and complete** (valid formulas always produce finite closed trees, though invalid formulas may spin infinite open branches!).',
    teachingTakeaway:
      'Truth tables = propositional-only `2^n` brute force; **Truth Trees** = refutation search (`Γ, ¬φ`) that scales seamlessly to **complete FOL proof search**!',
    distractorAnalysis: {
      0: {
        trapName: 'Domain Reversal',
        whyTempting: 'None.',
        refutation: 'Exact opposite: truth tables cannot handle arbitrary infinite FOL domains, whereas Smullyan tableaux give a full FOL proof calculus.',
      },
      2: {
        trapName: 'Church’s Theorem Violation',
        whyTempting: 'Trees close finitely on *valid* formulas.',
        refutation: 'By Church’s Theorem, FOL is undecidable—some *invalid* FOL formulas force infinite open branches (`γ`-rules endlessly instantiating `∀x∃y Rxy`)!',
      },
      3: {
        trapName: 'Completeness Denial',
        whyTempting: 'Tableaux look semantic rather than axiomatic.',
        refutation: 'Smullyan proved Beth–Hintikka tableaux are **sound and complete** for both propositional logic and full FOL (and closely dual to cut-free `LK`!).',
      },
    },
  },
  {
    id: 'log-q154',
    number: 154,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Multiple Generality & Quantifier Order (`∀∃` vs. `∃∀`)',
    sourceAnchor: 'Gottlob Frege, Begriffsschrift (1879, §11)',
    stem: 'Which logical relationship holds universally between the nested quantified statements `∃y ∀x R(x, y)` ("There is one `y` to whom every `x` stands in `R`") and `∀x ∃y R(x, y)` ("For every `x`, there is some `y` in `R(x, y)`")?',
    options: [
      'They are logically equivalent (`∀x∃y R(x,y) ≡ ∃y∀x R(x,y)`) in all domains',
      '`∃y ∀x R(x, y)` **entails** `∀x ∃y R(x, y)`, whereas the converse **fails** (e.g., `"Every integer has a larger integer"` is true, while `"There is a single integer larger than every integer"` is false)',
      '`∀x ∃y R(x, y)` entails `∃y ∀x R(x, y)`, whereas the converse fails',
      'Neither sentence can ever entail the other without adding identity (`=`)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Frege’s *Begriffsschrift* (1879) broke Aristotle’s 2,000-year subject–predicate ceiling precisely by handling **multiple generality** (`∀x∃y` vs. `∃y∀x`). If a *single* uniform witness `c` satisfies `∀x R(x, c)`, then for each `x`, that same `c` works (`∀x ∃y R(x, y)`). Conversely, each `x` having *its own* witness (`∀x ∃y (x < y)` in `ℤ`, or "every person loves someone") does NOT guarantee one fixed `c` works for everyone (`∃y ∀x (x < y)` is false!).',
    teachingTakeaway:
      'Remember the arrow of quantifier strength: **`∃y∀x → ∀x∃y`** ("One fixed hero for all ⇒ each has a hero"), NEVER the reverse (`∀x∃y` allows `y` to depend on `x`)!',
    distractorAnalysis: {
      0: {
        trapName: 'Quantifier-Switch Fallacy',
        whyTempting: 'Adjacent *same-type* quantifiers (`∀x∀y` or `∃x∃y`) DO commute freely!',
        refutation: 'Only identical quantifiers (`∀∀`, `∃∃`) commute; switching mixed quantifiers (`∀∃` vs. `∃∀`) is one of logic’s sharpest asymmetries.',
      },
      2: {
        trapName: 'Arrow Direction Inversion',
        whyTempting: 'Easy to confuse which claim is stronger.',
        refutation: 'Saying *one* person is loved by everyone is far *stronger* than saying everyone loves *someone* (possibly different people).',
      },
      3: {
        trapName: 'Identity Misconception',
        whyTempting: 'Numerical quantifiers ("exactly 2") require `=`.',
        refutation: 'The `∃y∀x ⊢ ∀x∃y` entailment is purely first-order without identity.',
      },
    },
  },
  {
    id: 'log-q155',
    number: 155,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Canonical Modal Frame Conditions (D, T, B, 4)',
    sourceAnchor: 'Saul Kripke, "Semantical Analysis of Modal Logic I" (1963)',
    stem: 'Which pairing correctly matches four standard propositional modal axioms to their **Kripke frame accessibility conditions** on `(W, R)`?',
    options: [
      'D = Reflexive; T = Serial; B = Transitive; 4 = Symmetric',
      'D (`□p → ◇p`) = **Serial** (`∀w∃v wRv`); T (`□p → p`) = **Reflexive** (`∀w wRw`); B (`p → □◇p`) = **Symmetric** (`wRv ⇒ vRw`); 4 (`□p → □□p`) = **Transitive** (`wRv ∧ vRu ⇒ wRu`)',
      'D = Euclidean; T = Transitive; B = Serial; 4 = Reflexive',
      'D = Symmetric; T = Euclidean; B = Reflexive; 4 = Serial',
    ],
    correctIndex: 1,
    correctExplanation:
      'Every canonical normal axiom reflects a crisp geometric condition on arrows `wRv`: **D** (Deontic consistency: no dead ends, `∀w∃v wRv`); **T** (Truth/Factivity: self-loop at every world, `wRw`); **B** (Brouwerian: two-way arrows, `wRv ⇒ vRw`); **4** (Iteration: shortcutting two-step paths, `wRv ∧ vRu ⇒ wRu`); and **5** (`◇p → □◇p` = Euclidean: `wRv ∧ wRu ⇒ vRu`).',
    teachingTakeaway:
      'Mnemonic ladder: **D** = Dead-end-free (Serial), **T** = To-self (Reflexive), **B** = Back-arrow (Symmetric), **4** = Shortcut (Transitive), **5** = Euclidean.',
    distractorAnalysis: {
      0: {
        trapName: 'D/T & B/4 Permutation',
        whyTempting: 'All four are foundational S5 ingredients.',
        refutation: 'Reflexivity validates `□p → p` (T, stronger than D), whereas seriality alone validates only `□p → ◇p` (D, allowing irreflexive frames).',
      },
      2: {
        trapName: 'Axiom-5 Misplacement',
        whyTempting: 'Euclidean belongs in S5.',
        refutation: 'Euclidean accessibility corresponds to **Axiom 5** (`◇p → □◇p`), NOT Axiom D.',
      },
      3: {
        trapName: 'Total Mismatch',
        whyTempting: 'Familiar terms scrambled.',
        refutation: 'Always test by one countermodel: a two-world frame `w → v` with no return arrow is serial (D holds) yet fails `p → □◇p` (not symmetric, so B fails).',
      },
    },
  },
  {
    id: 'log-q156',
    number: 156,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Nyāya Five-Membered Syllogism (Pañcāvayava)',
    sourceAnchor: 'Gautama, Nyāya Sūtra 1.1.32–39',
    stem: 'In Gautama’s **Nyāya Sūtra** five-membered public inference (*parārthānumāna* / *pañcāvayava*), what distinct argumentative role does the fourth member **Upanaya** ("application") serve after the example (*Udāharaṇa*)?',
    options: [
      'It states the initial thesis to be proved ("The hill has fire")',
      'It states the abstract universal rule alone without mentioning the hill',
      'It links the general pervasion rule back to the specific subject (*pakṣa*)—e.g., "And *this* hill similarly possesses smoke pervaded by fire (*tathā cāyam*)"—just before the final conclusion (*Nigamana*)',
      'It raises a counter-example (*hetvābhāsa*) to refute the thesis',
    ],
    correctIndex: 2,
    correctExplanation:
      'Nyāya’s 5-step public proof models live philosophical debate: (1) **Pratijñā** (Proposition: "The hill has fire"), (2) **Hetu** (Reason: "Because it has smoke"), (3) **Udāharaṇa** (Universal Pervasion + Concrete Witness: "Whatever has smoke has fire, like a kitchen hearth"), (4) **Upanaya** (Application: "This hill is likewise smoking / has smoke so pervaded"), and (5) **Nigamana** (Conclusion: "Therefore this hill has fire" — *tasmāt tathā*, now established as proven!).',
    teachingTakeaway:
      '5 Nyāya limbs: **Pratijñā** (thesis) → **Hetu** (reason) → **Udāharaṇa** (rule + example!) → **Upanaya** (apply to subject) → **Nigamana** (proven conclusion).',
    distractorAnalysis: {
      0: {
        trapName: 'Pratijñā Swap',
        whyTempting: 'Both mention the hill.',
        refutation: 'Stating the unproved thesis is **Pratijñā** (Step 1), not *Upanaya* (Step 4).',
      },
      1: {
        trapName: 'Udāharaṇa Confusion',
        whyTempting: 'Step 3 introduces the general rule.',
        refutation: 'Stating the *vyāpti* + concrete corroborating example (kitchen hearth) is **Udāharaṇa** (Step 3), NOT *Upanaya*.',
      },
      3: {
        trapName: 'Dialectical Defeater Error',
        whyTempting: 'Debate manuals also list *nigrahasthānas*.',
        refutation: '*Upanaya* is a constructive step of the proponent’s proof, not an opponent’s fallacy charge.',
      },
    },
  },
  {
    id: 'log-q157',
    number: 157,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Savyabhicāra Subtypes: Sādhāraṇa vs. Asādhāraṇa',
    sourceAnchor: 'Annambhaṭṭa, Tarkasaṃgraha §50; Dignāga, Hetucakra',
    stem: 'Compare two classic Nyāya fallacies under **Savyabhicāra** (erratic/inconclusive reason): (A) "The hill has smoke, because it has fire," and (B) "Sound is eternal, because it possesses audibility (*śrāvaṇatva*)." How do they differ?',
    options: [
      '(A) is **Asādhāraṇa** (too narrow) and (B) is **Sādhāraṇa** (too wide)',
      '(A) is **Sādhāraṇa** ("too wide / common": fire occurs in *vipakṣa* loci lacking smoke, like a red-hot iron ball); (B) is **Asādhāraṇa** ("too narrow / unique": audibility belongs *exclusively* to sound—the *pakṣa*—so it has zero corroborating *sapakṣa* examples to verify *vyāpti*)',
      'Both (A) and (B) are valid inferences in Dignāga’s *Hetucakra*',
      '(B) is *Bādhita* (contradicted by sense perception of sound’s eternality)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Check Dignāga’s *Hetucakra* cells! In (A), fire resides in both smoky kitchens (*sapakṣa*) and smokeless red-hot iron balls (*vipakṣa*): cell 1 (`sādhāraṇa`, too wide, violates 3rd mark of *trairūpya*). In (B), audibility belongs *solely* to sound (*pakṣa*)—neither in external eternal things like ether (*sapakṣa*) nor external non-eternal things like pots (*vipakṣa*): cell 5 (`asādhāraṇa`, too narrow, fails 2nd mark by having zero external *sapakṣa* corroboration)!',
    teachingTakeaway:
      '*Sādhāraṇa* = leaks into **`vipakṣa`** (fire without smoke = iron ball); *Asādhāraṇa* = trapped inside **`pakṣa`** alone (audibility = sound only, zero external *sapakṣa*!).',
    distractorAnalysis: {
      0: {
        trapName: 'Wide/Narrow Flip',
        whyTempting: 'Sanskrit terms look closely paired.',
        refutation: '*Sādhāraṇa* means "common (extending into *vipakṣa*)"; *a-sādhāraṇa* means "uncommon/unique (confined strictly to *pakṣa*)".',
      },
      2: {
        trapName: 'Hetucakra Cell Confusion',
        whyTempting: 'Both occur in the *pakṣa*.',
        refutation: 'Only cells **2** and **8** of Dignāga’s 9-cell *Hetucakra* are valid; cell 1 (*sādhāraṇa*) and cell 5 (*asādhāraṇa*) are classic invalid cells!',
      },
      3: {
        trapName: 'Bādhita Misdiagnosis',
        whyTempting: 'Classical Nyāya does reject sound’s eternality.',
        refutation: 'While Nyāya treats sound as non-eternal, *audibility* specifically exemplifies **asādhāraṇa-savyabhicāra** (too-narrow reason absent from both *sapakṣa* and *vipakṣa*).',
      },
    },
  },
  {
    id: 'log-q158',
    number: 158,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Use–Mention Distinction & Quine’s Corner Quotes',
    sourceAnchor: 'W. V. O. Quine, Mathematical Logic (1940, §6)',
    stem: 'Why did W. V. O. Quine invent **quasi-quotation (corner quotes: `⌜φ → φ⌝`)** instead of ordinary quotation marks (`"φ → φ"`) when stating logical schemata and Gödelian metalogical rules?',
    options: [
      'Because ordinary quotes `"φ → φ"` literally denote the 5-character string containing Greek letter `φ` itself, whereas corner quotes `⌜φ → φ⌝` denote the *result* of substituting the object-language formula represented by metavariable `φ` around `→`',
      'Because ordinary quotation marks violate the Law of Non-Contradiction',
      'Because corner quotes designate the *Sinn* (meaning) of a sentence rather than its syntax',
      'Because Quine wanted to abolish the use–mention distinction altogether',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think carefully about use vs. mention! Boston has six letters, `"Boston"` has six letters—no: `Boston` is a city, `"Boston"` is a 6-letter word! Now suppose `φ` is a *metavariable* standing for `"2 + 2 = 4"`. If you write ordinary quotes `"φ → φ"`, you literally name the three-character string `φ`, `→`, `φ`—NOT `"(2 + 2 = 4) → (2 + 2 = 4)"`! Quine’s **corner quotes** `⌜φ → φ⌝` hold metavariables *used* inside a quoted syntactic template so the output names the actual object-language expression built from whatever formula `φ` stands for.',
    teachingTakeaway:
      'Ordinary quotes freeze everything literally (`"φ"` = the Greek letter phi); **Quine corners** `⌜φ → φ⌝` substitute metavariable `φ` first, *then* quote the object-language result!',
    distractorAnalysis: {
      1: {
        trapName: 'Paradox Overclaim',
        whyTempting: 'Use–mention sloppiness can trigger confusion.',
        refutation: 'Ordinary quotes are completely consistent; they simply fail to evaluate metavariables inside quotation contexts.',
      },
      2: {
        trapName: 'Intensional Confusion',
        whyTempting: 'Frege uses indirect sense inside attitude reports.',
        refutation: 'Quine’s corner quotes are strictly **syntactic/extensional** string-building devices, not Fregean intensional contexts.',
      },
      3: {
        trapName: 'Anti-Quine Inversion',
        whyTempting: 'None.',
        refutation: 'Quine was one of philosophy’s fiercest defenders of strict use–mention hygiene (accusing modal logicians of use–mention carelessness)!',
      },
    },
  },
  {
    id: 'log-q159',
    number: 159,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Epimenides vs. Pure Liar Paradox',
    sourceAnchor: 'Eubulides; Diogenes Laertius; Alan Turing / A. N. Prior (1958)',
    stem: 'Why is **Epimenides the Cretan** asserting `"All Cretans are always liars"` NOT a pure self-contradictory logical paradox like Eubulides’s **Liar** (`"This very sentence is false"`), even though it feels paradoxical?',
    options: [
      'Because "liar" means someone who tells *some* truths, so Epimenides could never speak falsely',
      'Because "All Cretans always lie" CAN consistently be **FALSE**: Epimenides’s own utterance is then false, which merely implies *some other Cretan told the truth at least once*—whereas Eubulides’s `"This sentence is false"` can neither be true nor false!',
      'Because Cretans are not mentioned in First-Order Logic',
      'Because Epimenides’s statement is syntactically ungrammatical',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice the quantifier asymmetry! Suppose Epimenides (a Cretan) asserts `∀x(Cretan(x) → AlwaysLies(x))`. Can it be TRUE? No—if every Cretan always lied, Epimenides would be telling the truth right now (contradiction). Can it be FALSE? **YES!** Its negation is `∃x(Cretan(x) ∧ ¬AlwaysLies(x))`: Epimenides himself is lying right now (consistent!), provided *some* Cretan somewhere once spoke truthfully! A. N. Prior famously showed how to make Epimenides paradoxical only via contingent empirical impossibility ("Suppose no other Cretan ever speaks truly").',
    teachingTakeaway:
      'Epimenides (`"All Cretans always lie"`) is **simply false** (proof that some Cretan told a truth!); only Eubulides’s symmetric `"This sentence is false"` yields a pure contradiction.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Escape Denial',
        whyTempting: 'Softens "liar".',
        refutation: 'Even interpreting "always liars" strictly ("every statement by a Cretan is false"), Epimenides’s claim is simply false as long as one truthful Cretan statement exists!',
      },
      2: {
        trapName: 'Domain Irrelevance',
        whyTempting: 'None.',
        refutation: '`∀x(Cx → ∀s(Utters(x,s) → ¬Tr(s)))` is straightforwardly formalizable in FOL + Truth.',
      },
      3: {
        trapName: 'Grammatical Dismissal',
        whyTempting: 'Reminds learners of Carnapian bans.',
        refutation: 'Universal generalizations about a speaker’s own group are completely well-formed.',
      },
    },
  },
  // INTERMEDIATE (Q160–Q172)
  {
    id: 'log-q160',
    number: 160,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Aristotelian Conversion (Antistrophē): A, E, I, O Rules',
    sourceAnchor: 'Aristotle, Prior Analytics I.2 (25a1–26)',
    stem: 'Under Aristotle’s rules of **conversion (*antistrophē*)**—swapping subject and predicate terms—which pattern correctly classifies simple conversion (`S/P → P/S` preserving quality/quantity) vs. conversion *per accidens* (dropping universal to particular) across `A, E, I, O`?',
    options: [
      '`A` and `O` convert simply; `E` converts only *per accidens*; `I` does not convert',
      '`E` ("No S is P" ⊢ "No P is S") and `I` ("Some S is P" ⊢ "Some P is S") convert **simply**; `A` ("All S are P") converts only **per accidens** ("Some P are S", assuming existential import); `O` ("Some S is not P") **never** converts validly',
      'All four categorical propositions (`A, E, I, O`) convert simply on the Boolean Square',
      '`A` converts simply ("All S are P" ⊢ "All P are S"), whereas `E` fails conversion',
    ],
    correctIndex: 1,
    correctExplanation:
      'Test with sets! Disjointness is symmetric (`E`: No cat is a dog ⇒ No dog is a cat), and overlap is symmetric (`I`: Some scholar is a cyclist ⇒ Some cyclist is a scholar)—both convert *simply*. Subset inclusion (`A`: All dogs are mammals) does NOT reverse to All mammals are dogs, only *per accidens* (given non-empty dogs, Some mammals are dogs). And `O` ("Some animals are not dogs") NEVER yields "Some dogs are not animals"—**O never converts**!',
    teachingTakeaway:
      'Conversion summary: **`E` & `I`** = Simple; **`A`** = *Per Accidens* only (needs non-empty `S`!); **`O`** = Never (`All dogs are animals` falsifies `Some dogs aren’t animals`).',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Polarity Flip',
        whyTempting: 'Reverses `E/I` with `A/O`.',
        refutation: 'Check "All cats are animals" (`A`): you cannot infer "All animals are cats" (`A`); and from "Some animals are not cats" (`O`), you cannot infer "Some cats are not animals" (`O`).',
      },
      2: {
        trapName: 'Boolean Confusion',
        whyTempting: 'Modern logic adjusts the Square.',
        refutation: 'On the Boolean Square, *even conversion per accidens* of `A` fails when `S` is empty ("All unicorns are winged ⊬ Some winged things are unicorns")—and `A, O` never convert simply anywhere!',
      },
      3: {
        trapName: 'Illicit Simple Conversion of A',
        whyTempting: 'Everyday fallacy ("All terrorists hold passports ⇒ all passport holders are terrorists").',
        refutation: 'Subset `S ⊆ P` does not entail `P ⊆ S`; only `E` and `I` are symmetric.',
      },
    },
  },
  {
    id: 'log-q161',
    number: 161,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Presburger Arithmetic vs. Skolem Arithmetic Decidability',
    sourceAnchor: 'Mojżesz Presburger (1929); Thoralf Skolem (1930)',
    stem: 'Peano Arithmetic `(ℕ, +, ×)` is undecidable. What happens when we split addition and multiplication into **Presburger Arithmetic** `(ℕ, +)` and **Skolem Arithmetic** `(ℕ, ×)` individually?',
    options: [
      'Presburger Arithmetic `(ℕ, +)` is decidable, whereas Skolem Arithmetic `(ℕ, ×)` is already undecidable',
      '**BOTH** Presburger Arithmetic `(ℕ, +)` AND Skolem Arithmetic `(ℕ, ×)` are **complete and decidable**—undecidability erupts ONLY when `+` and `×` interact together in arithmetic!',
      'Neither `(ℕ, +)` nor `(ℕ, ×)` is decidable unless division is removed',
      'Skolem Arithmetic is decidable, whereas Presburger Arithmetic is incomplete by Gödel’s Theorem',
    ],
    correctIndex: 1,
    correctExplanation:
      'One of metalogic’s sharpest threshold facts! In 1929 Mojżesz Presburger proved `(ℕ, +)` complete and decidable via **quantifier elimination** (adding congruence relations `≡_n`). One year later, Thoralf Skolem (1930) proved pure multiplication `(ℕ⁺, ×)` is *also* complete and decidable, because unique prime factorization decomposes `(ℕ⁺, ×)` into a weak direct sum of copies of `(ℕ, +)` on prime exponents! Yet combine `+` and `×` together in `(ℕ, +, ×)` and you unlock Gödel coding (`β`-function), undecidability, and incompleteness!',
    teachingTakeaway:
      'Addition alone (`Presburger`) = **decidable**; Multiplication alone (`Skolem`) = **decidable**; Addition + Multiplication together = **undecidable & Gödel-incomplete**!',
    distractorAnalysis: {
      0: {
        trapName: 'Skolem Undecidability Myth',
        whyTempting: 'Multiplication feels "more complex" than addition.',
        refutation: 'By unique prime factorization (`∏ pᵢ^{eᵢ}`), multiplication merely adds exponent vectors—making `(ℕ⁺, ×)` decidable via Feferman–Vaught / Skolem elimination!',
      },
      2: {
        trapName: 'Monotonic Complexity Error',
        whyTempting: 'Assumes any infinite arithmetic is Gödel-incomplete.',
        refutation: 'Incompleteness requires *both* `+` and `×` (or successor + exponentiation/pairing) to encode Gödel sequences.',
      },
      3: {
        trapName: 'Presburger Incompleteness Error',
        whyTempting: 'Confuses Presburger with Robinson Q.',
        refutation: 'Presburger Arithmetic is complete and decidable (its decision complexity is doubly exponential, `2^{2^{O(n)}}`, Fischer–Rabin, yet still algorithmically decidable!).',
      },
    },
  },
  {
    id: 'log-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Sentences Having Only Infinite Models',
    sourceAnchor: 'Herbert Enderton, A Mathematical Introduction to Logic (§2.5)',
    stem: 'Even though First-Order Logic cannot distinguish countable from uncountable infinities, it CAN rule out all finite models. Which single FOL sentence is satisfiable **exclusively in infinite domains**?',
    options: [
      '`∀x ∀y (x = y)`',
      '`∀x ¬Rxx ∧ ∀x∀y∀z ((Rxy ∧ Ryz) → Rxz) ∧ ∀x∃y Rxy` (strict partial order with no maximal element)',
      '`∃x ∀y Rxy ∧ ∀x Rxx`',
      '`∀x (Px → ∃y Qxy)`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Watch how the three axioms force an endless chain without repeating! Pick any `a₀` (domain is non-empty). By seriality (`∀x∃y Rxy`), there is `a₁` with `Ra₀a₁`; by irreflexivity (`∀x¬Rxx`), `a₁ ≠ a₀`. Next `a₂` satisfies `Ra₁a₂`; by transitivity, `Ra₀a₂`, so `a₂ ∉ {a₀, a₁}` (else irreflexivity fails!). Continuing by induction generates infinitely many distinct elements `a₀, a₁, a₂, …`—satisfied in `(ℕ, <)` and impossible in any finite domain!',
    teachingTakeaway:
      'Irreflexive + Transitive + Serial (`<` without a ceiling) has **no finite models** and IS satisfied by `(ℕ, <)`—the canonical FOL "infinity axiom"!',
    distractorAnalysis: {
      0: {
        trapName: 'Singleton Axiom',
        whyTempting: 'Simple equality sentence.',
        refutation: '`∀x∀y(x=y)` forces the domain to have size *exactly 1* (strictly finite!).',
      },
      2: {
        trapName: 'Reflexive Collapse',
        whyTempting: 'Includes a universal quantifier.',
        refutation: 'Because `∀x Rxx` allows self-loops, a 1-element domain `{a}` with `Raa` satisfies both conjuncts immediately.',
      },
      3: {
        trapName: '1-Element Satisfaction',
        whyTempting: 'Has `∀∃` nesting.',
        refutation: 'With `D = {a}` and `Pa, Qaa` both True (or `Pa` False), this holds effortlessly in a 1-element model!',
      },
    },
  },
  {
    id: 'log-q163',
    number: 163,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Iterated Modalities: S5 Collapse vs. S4’s 14 Modalities',
    sourceAnchor: 'Oskar Becker (1930); C. I. Lewis & C. H. Langford, Symbolic Logic (1932)',
    stem: 'When stacking modalities (`□`, `◇`, `¬`) on a single proposition `p`, how many **non-equivalent positive/negative modalities** exist in **S5** versus **S4**?',
    options: [
      'In **S5**, any string of `□` and `◇` collapses to its **outermost**? No—its **innermost** modality (`□◇p ↔ ◇p`, `◇□p ↔ □p`, giving only 6 distinct modalities including `p`, `¬p`, `□p`, `◇p`, `¬□p`, `¬◇p`); in **S4**, exactly **14** distinct modalities (`p, □p, ◇p, □◇p, ◇□p, □◇□p, ◇□◇p` and negations) remain non-equivalent!',
      'S5 has infinitely many distinct iterated modalities, whereas S4 collapses all modalities to `□p` and `◇p`',
      'Both S4 and S5 collapse `◇□p` to `□p` unconditionally',
      'In S5, `□◇p` simplifies to `□p` while `◇□p` simplifies to `◇p`',
    ],
    correctIndex: 0,
    correctExplanation:
      'Remember **Kuratowski’s 14-Set Theorem** in topology (`S4` = interior `□` and closure `◇` operators!): you can keep alternating `□◇□p` vs. `◇□p` up to length 3, stopping at `□◇□◇p ↔ □◇p` and `◇□◇□p ↔ ◇□p`—leaving **14** distinct S4 modalities! In **S5**, Euclidean Axiom 5 (`◇p → □◇p`) and its dual (`◇□p → □p`) erase *all* preceding operators so **only the innermost modality survives**: `□◇p ↔ ◇p` and `◇□p ↔ □p` (only **6** modalities total: `p, □p, ◇p` plus their negations)!',
    teachingTakeaway:
      'S5 keeps the **innermost** modal (`◇□p ≡ □p`; 6 total); **S4** mirrors Kuratowski’s topological closure/interior (**14** distinct modalities: `□◇□` stops collapsing further)!',
    distractorAnalysis: {
      1: {
        trapName: 'S4/S5 Strength Reversal',
        whyTempting: 'System `K` and `T` have infinitely many distinct modalities.',
        refutation: 'S5 is *stronger* than S4, so S5 collapses *more* strings (down to 6) than S4 (14); it is `K, D, T, B` that have infinitely many distinct iterated modalities!',
      },
      2: {
        trapName: 'S4 Over-Collapse',
        whyTempting: 'S4 proves `□□p ↔ □p` and `◇◇p ↔ ◇p`.',
        refutation: 'S4 simplifies adjacent *identical* operators (`□□→□`), NOT mixed `◇□` (`◇□p → □p` requires S5 symmetry/Euclidean!).',
      },
      3: {
        trapName: 'Outermost-Wins Slip',
        whyTempting: 'Easy mistake when glancing at `□◇p` vs. `◇□p`.',
        refutation: 'In S5, the **innermost** (rightmost, closest to `p`) modality wins: `□◇p ↔ ◇p` (if `p` is possible, it is *necessarily* possible in S5!), and `◇□p ↔ □p`.',
      },
    },
  },
  {
    id: 'log-q164',
    number: 164,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Deontic Paradoxes: Ross’s Paradox & Good Samaritan',
    sourceAnchor: 'Alf Ross, "Imperatives and Logic" (Theoria, 1941); Arthur Prior (1958)',
    stem: 'In Standard Deontic Logic (`KD`, where `Oφ` = "It is obligatory that `φ`"), how does **Alf Ross’s Paradox** (`O(MailLetter) ⊨ O(MailLetter ∨ BurnLetter)`) arise directly from Kripke relational semantics?',
    options: [
      'Because `O` satisfies **Rule RM / Inheritance** (if `⊢ φ → ψ`, then `⊢ Oφ → Oψ`): since `MailLetter ⊨ MailLetter ∨ BurnLetter` classically, every deontically ideal world (`wRv`) where you mail the letter automatically makes `MailLetter ∨ BurnLetter` true too!',
      'Because `KD` assumes `Oφ → φ` (whatever is obligatory actually happens)',
      'Because `KD` forbids Disjunction Introduction in classical propositional logic',
      'Because Standard Deontic Logic assigns obligations truth value `Neither`',
    ],
    correctIndex: 0,
    correctExplanation:
      'By Kripke modal monotonicity (**RM**: `⊢ φ → ψ ⇒ ⊢ □φ → □ψ`), anything true in every deontically ideal world containing `MailLetter` also makes `MailLetter ∨ BurnLetter` true! Intuitively that sounds crazy ("You ought to mail the letter ⇒ you ought to mail OR burn it!"), because ordinary-language "ought `A ∨ B`" carries *free-choice permission* ("you may fulfill your duty by burning it!"). Similarly, Prior’s **Good Samaritan Paradox** triggers RM on `HelpVictim(x) → Harmed(x)`: if you ought to bandage a robbed traveler, RM infers there ought to be a robbery!',
    teachingTakeaway:
      'Ross’s Paradox & Good Samaritan both flow from deontic **Inheritance (`⊢ A→B ⇒ ⊢ OA→OB`)**: ideal worlds satisfy every logical consequence of your duty, clashing with free-choice permission!',
    distractorAnalysis: {
      1: {
        trapName: 'Factivity Misattribution',
        whyTempting: 'Axiom T is the classic modal error.',
        refutation: 'Standard Deontic Logic is `KD`, explicitly *rejecting* `Oφ → φ` (people violate duties!).',
      },
      2: {
        trapName: 'Rule Denial',
        whyTempting: 'Blames `∨`-Intro.',
        refutation: '`KD` is built directly on Classical Propositional Logic, so `p ⊢ p ∨ q` holds everywhere inside ideal worlds `v`.',
      },
      3: {
        trapName: 'Gappy Semantics Error',
        whyTempting: 'Some imperative logics deny truth values.',
        refutation: 'Standard Deontic Logic `KD` is fully two-valued modal semantics over serial frames.',
      },
    },
  },
  {
    id: 'log-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Hilbert’s Program & Gödel’s Second Incompleteness Blow',
    sourceAnchor: 'David Hilbert, "On the Infinite" (1925); Kurt Gödel (1931)',
    stem: 'What was the core objective of **Hilbert’s Program** in the 1920s, and why did **Gödel’s Second Incompleteness Theorem** (1931) refute its strict *finitistic* form while leaving room for Gentzen’s modified program?',
    options: [
      'Hilbert aimed to prove the consistency of strong infinitary mathematics (PA, Analysis, Set Theory) using strictly **finitary** combinatorial arithmetic (`PRA`) inside `PA`; Gödel II proved no consistent recursive theory `T ⊇ PA` can prove `Con(T)`, so even weaker finitary arithmetic cannot prove `Con(PA)` or `Con(ZFC)`!',
      'Hilbert aimed to eliminate all numbers from mathematics in favor of geometry',
      'Gödel II proved Peano Arithmetic is actually inconsistent (`PA ⊢ 0 = 1`)',
      'Hilbert wanted to prove that ZFC is complete (`ZFC ⊢ φ` or `ZFC ⊢ ¬φ` for every `φ`)—which Gentzen later succeeded in doing',
    ],
    correctIndex: 0,
    correctExplanation:
      'To rescue Cantor’s transfinite paradise from Kronecker/Brouwer’s constructivist attacks, David Hilbert proposed treating infinitary statements as "ideal elements" validated by a strictly **finitary** consistency proof (`Con(T)` via concrete symbol manipulation, weaker than PA!). Gödel’s Second Theorem proved `PA ⊬ Con(PA)` (unless inconsistent), instantly barring any strictly sub-PA finitary proof of `Con(PA)` or `Con(ZFC)`. Gentzen (1936) then created **reductive proof theory**: proving `Con(PA)` in finitary arithmetic *plus* quantifier-free transfinite induction up to `ε₀`!',
    teachingTakeaway:
      'Hilbert wanted `Finitary ⊢ Con(Infinitary)`; Gödel II showed `PA ⊬ Con(PA)` (so strictly weaker finitism fails too); Gentzen salvaged *relative* proof theory via `ε₀` induction!',
    distractorAnalysis: {
      1: {
        trapName: 'Euclid Inversion',
        whyTempting: 'Hilbert wrote *Grundlagen der Geometrie* (1899).',
        refutation: 'In *Grundlagen der Geometrie*, Hilbert actually reduced *geometry’s* consistency to arithmetic (`ℝ`), the exact reverse direction!',
      },
      2: {
        trapName: 'Inconsistency Misreading',
        whyTempting: 'Classic popular distortion of Gödel.',
        refutation: 'Gödel II explicitly presupposes `PA` *is consistent*; it proves `PA` cannot *prove* its own consistency, NOT that `PA` is inconsistent!',
      },
      3: {
        trapName: 'Completeness Confusion',
        whyTempting: 'Hilbert initially hoped mathematics was complete ("We must know, we will know").',
        refutation: 'Neither Gentzen nor anyone else ever made ZFC complete—Gentzen proved **consistency** (`Con(PA)`) using `ε₀` induction, not completeness!',
      },
    },
  },
  {
    id: 'log-q166',
    number: 166,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Kleene Normal Form & μ-Minimization',
    sourceAnchor: 'Stephen Cole Kleene, Introduction to Metamathematics (1952, §58)',
    stem: 'What does **Kleene’s Normal Form Theorem** reveal about the expressive power of unbounded search (`μ`-operator: "the least `y` such that...") in general recursive functions?',
    options: [
      'Every computable function requires arbitrarily deep nesting of unbounded `μ`-searches',
      'Every partial computable function `φ_e(x)` can be written as `U(μy T(e, x, y))`, requiring **at most ONE** outermost unbounded `μ`-search over a completely **primitive recursive** halting-trace predicate `T(e, x, y)` and output extractor `U(y)`!',
      'Every partial computable function is already primitive recursive without using `μ`',
      'The `μ`-operator works only on total functions and cannot represent non-halting computations',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kleene’s `T`-predicate checks a primitive-recursive question: "Does `y` code a valid, complete halting computation trace of program `e` on input `x`?" Checking a finite proof/trace is always *bounded* (primitive recursive)! All non-termination and unbounded Turing complexity gets concentrated into **one single outer unbounded search `μy`** ("keep checking `y = 0, 1, 2, …` until a halting trace appears")—after which primitive-recursive `U(y)` reads out the final answer!',
    teachingTakeaway:
      'Every Turing-computable function needs **just ONE unbounded loop** (`U(μy T(e,x,y))`) wrapping a *primitive-recursive* trace checker `T`—mirroring why `HALT` is `Σ₁`!',
    distractorAnalysis: {
      0: {
        trapName: 'Arbitrary Nesting Myth',
        whyTempting: 'Programs have nested `while` loops.',
        refutation: 'Just as any multi-loop program compiles down to a single main interpreter loop over a finite trace `y`, Kleene’s Normal Form needs only **one** `μ`!',
      },
      2: {
        trapName: 'Ackermann Ignorance',
        whyTempting: 'Primitive recursion covers nearly all everyday functions.',
        refutation: 'Ackermann’s function is total computable yet grows faster than every primitive recursive function—unbounded `μ` is strictly needed.',
      },
      3: {
        trapName: 'Totality Inversion',
        whyTempting: 'Bounded `μ` always returns a value.',
        refutation: 'It is *precisely* unbounded `μy` failing to find any `y` that produces partial (divergent/undefined) computations!',
      },
    },
  },
  {
    id: 'log-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'BHK Constructive Interpretation of Implication & Negation',
    sourceAnchor: 'Arend Heyting, Intuitionism: An Introduction (1956); Anne Troelstra',
    stem: 'Under the **Brouwer–Heyting–Kolmogorov (BHK)** proof interpretation of Intuitionistic Logic, what constitutes a constructive proof of `¬A` (defined as `A → ⊥`), and why does that invalidate Double Negation Elimination (`¬¬A → A`)?',
    options: [
      'A proof of `¬A` is a method converting any hypothetical proof of `A` into a proof of absurdity `⊥`; therefore `¬¬A` proves *only* that `A` cannot be refuted (`(A → ⊥) → ⊥`), which provides **no constructive method** to produce an actual proof or witness of `A`!',
      'A proof of `¬A` simply checks a truth table where `A` is assigned `False`',
      'In BHK, `¬¬A → A` IS valid, whereas `A → ¬¬A` fails',
      'A proof of `A → B` requires an algorithm proving `B` unconditionally without assuming `A`',
    ],
    correctIndex: 0,
    correctExplanation:
      'Compare `A → ¬¬A` (valid in IPC!) vs. `¬¬A → A` (invalid!). Given a proof `a` of `A`, you easily build `λf:(A→⊥). f(a)` proving `(A→⊥)→⊥` (`¬¬A`). Going *backward* from `¬¬A` ("refuting `A` leads to contradiction") to `A` gives you zero recipe to construct the witness inside `A` (e.g., knowing "it’s absurd that no integer with property `P` exists" does NOT hand you a computable algorithm finding such an integer!).',
    teachingTakeaway:
      'BHK **`A → ¬¬A`** holds ("if you have `a: A`, you can refute any refutation of `A`"); **`¬¬A → A`** fails ("refuting a refutation hands you no witness for `A`")!',
    distractorAnalysis: {
      1: {
        trapName: 'Truth-Table Relapse',
        whyTempting: 'Classical meaning.',
        refutation: 'Intuitionism replaces mind-independent truth values (`T/F`) with *constructive proof transformations*.',
      },
      2: {
        trapName: 'Double-Negation Direction Swap',
        whyTempting: 'Easy to mix up the two halves of `¬¬A ↔ A`.',
        refutation: 'Exact opposite: **`⊢_IPC A → ¬¬A`** (and even `⊢_IPC ¬¬¬A ↔ ¬A`!) holds, whereas **`⊬_IPC ¬¬A → A`** fails!',
      },
      3: {
        trapName: 'Relevance Confusion',
        whyTempting: 'Implication is demanding.',
        refutation: 'BHK allows a function `f` that *transforms* any given proof of `A` into a proof of `B`—`B` doesn’t have to be proved independently of `A`.',
      },
    },
  },
  {
    id: 'log-q168',
    number: 168,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Weak Kleene (K₃^w / Bochvar) vs. Strong Kleene (K₃)',
    sourceAnchor: 'Stephen Cole Kleene (1952, §64); Dmitry Bochvar (1938)',
    stem: 'If `p = T` and `q = U` (Undefined/Gap), how do **Strong Kleene (`K₃`)** and **Weak Kleene / Bochvar (`K₃^w`)** differ on the disjunction `p ∨ q`?',
    options: [
      '`K₃` evaluates `T ∨ U = U`, whereas `K₃^w` evaluates `T ∨ U = T`',
      '**Strong Kleene (`K₃`)** evaluates `T ∨ U = T` (once `p = T` is known, evaluating `q` isn’t needed to settle `p ∨ q`, like short-circuit `||`), whereas **Weak Kleene (`K₃^w`)** evaluates `T ∨ U = U` (`U` acts like a *nonsense/undefined virus* infecting every compound formula containing it!)',
      'Both `K₃` and `K₃^w` evaluate `T ∨ U = U` and differ only on negation',
      '`K₃` validates `p ∨ ¬p` on row `U`, whereas `K₃^w` invalidates it',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of two real-world meanings of the 3rd value `U`: (1) **Strong Kleene (`K₃`)** reads `U` epistemically/computationally as "not yet computed / unsettled": if `p` already halts returning `True`, `p || q` returns `True` without waiting for `q`! (2) **Weak Kleene (`K₃^w`, Bochvar 1938)** reads `U` as "meaningless / syntax-or-type-error / off-topic": any compound containing a meaningless part `q` becomes meaningless (`U`) as a whole! Notice neither `K₃` nor `K₃^w` validates `p ∨ ¬p` when `p = U` (`U ∨ U = U`).',
    teachingTakeaway:
      '**Strong Kleene (`K₃`)** = short-circuit computation (`T ∨ U = T`, `F ∧ U = F`); **Weak Kleene (`K₃^w`)** = infectious nonsense (`U` taints any compound containing it to `U`).',
    distractorAnalysis: {
      0: {
        trapName: 'Strong/Weak Inversion',
        whyTempting: 'Easy to swap labels.',
        refutation: '*Strong* Kleene recovers as much classical truth as possible (`T ∨ U = T`); *Weak* Kleene treats `U` as strictly contagious.',
      },
      2: {
        trapName: 'Infectious-Only Myth',
        whyTempting: 'Forgets short-circuit `∨`/`∧`.',
        refutation: 'On negation (`¬U = U`), `K₃` and `K₃^w` actually *agree*; their hallmark difference is precisely `T ∨ U` and `F ∧ U`!',
      },
      3: {
        trapName: 'LP/Supervaluation Intrusion',
        whyTempting: 'Some gap/glut logics validate `p ∨ ¬p`.',
        refutation: 'Neither `K₃` nor `K₃^w` validates `p ∨ ¬p`, because `U ∨ ¬U = U ∨ U = U` (undesignated) in both!',
      },
    },
  },
  {
    id: 'log-q169',
    number: 169,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Tarski’s Language-Level Hierarchy & Expressive Cost',
    sourceAnchor: 'Alfred Tarski, "The Semantic Conception of Truth" (1944); Saul Kripke (1975)',
    stem: 'How does Alfred Tarski’s **Object-Language / Metalanguage Hierarchy** block the Liar Paradox (`λ ≡ ¬Tr(⌜λ⌝)`), and what classic objection did **Saul Kripke (1975)** raise against it for natural language?',
    options: [
      'Tarski prohibits any language `Lₙ` from containing its own truth predicate `Trₙ` (relegating `Trₙ` strictly to metalanguage `L_{n+1}`, so `λ` cannot even be formed grammatically); Kripke objected that **ordinary empirical truth attributions** (like Nixon and Dean calling *each other’s* claims false) have **no intrinsic syntactic level** until contingent facts decide whether they ground out or loop!',
      'Tarski allows every language to express its own truth predicate provided it rejects Modus Ponens',
      'Tarski proved natural languages are free of the Liar Paradox because English has built-in level subscripts',
      'Kripke objected that Tarski’s hierarchy allows too many truth-value gluts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under Tarski’s orthogonal hierarchy `L₀ ⊂ L₁ ⊂ L₂ …`, `Tr_k` applies only to sentences of `L₀…L_{k−1}`. You cannot write `"λ ∈ L₁ is not true₁"` inside `L₁`—making the Liar syntactically ungrammatical! Yet Kripke’s 1975 *Outline of a Theory of Truth* gave his devastating Dean/Nixon example: Dean says `"Everything Nixon says about Watergate is false"`; Nixon says `"Everything Dean says about Watergate is false."` Neither contains level subscripts—and whether they are harmlessly grounded (one spoke an ordinary true/false sentence) or paradoxical depends on *empirical facts*, NOT static syntax!',
    teachingTakeaway:
      'Tarski bans self-truth statically (`Trₙ ∈ L_{n+1}`); Kripke shows cross-talking truth claims (`Nixon` ↔ `Dean`) are **empirically** grounded or paradoxical, impossible to assign static levels ahead of time!',
    distractorAnalysis: {
      1: {
        trapName: 'Rule-Modification Confusion',
        whyTempting: 'Substructural theorists restrict rules instead of syntax.',
        refutation: 'Tarski keeps 100% Classical Logic and forbids self-referential `Tr` via language stratification.',
      },
      2: {
        trapName: 'Natural-Language Optimism',
        whyTempting: 'Thinks Tarski solved natural language directly.',
        refutation: 'Tarski explicitly declared natural languages "semantically closed" and *inconsistent*, proposing his hierarchy strictly for *formalized* artificial languages!',
      },
      3: {
        trapName: 'Dialetheic Misattribution',
        whyTempting: 'Graham Priest is the glut theorist.',
        refutation: 'Tarski’s hierarchy is purely classical (no gluts), and Kripke himself used *gaps* (fixed points), not gluts.',
      },
    },
  },
  {
    id: 'log-q170',
    number: 170,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Dignāga’s 9-Cell Hetucakra ("Wheel of Reasons")',
    sourceAnchor: 'Dignāga, Hetucakraḍamaru; Richard Hayes, Dignaga on the Interpretation of Signs (1988)',
    stem: 'In Dignāga’s 3×3 **Hetucakra** ("Wheel of Reasons")—crossing the *hetu*’s presence in *sapakṣa* (All / None / Some) against its presence in *vipakṣa* (All / None / Some), given it is already present in *pakṣa*—which **two** cells represent the *only* valid inferential reasons?',
    options: [
      'Cell 1 (All *sapakṣa*, All *vipakṣa*) and Cell 9 (Some *sapakṣa*, Some *vipakṣa*)',
      '**Cell 2** (Present in *All sapakṣa*, *No vipakṣa*) and **Cell 8** (Present in *Some sapakṣa*, *No vipakṣa*)—the middle column where *vipakṣa* occurrence is **Zero** while *sapakṣa* occurrence is non-empty!',
      'Cell 4 (No *sapakṣa*, All *vipakṣa*) and Cell 6 (No *sapakṣa*, Some *vipakṣa*)',
      'Cell 5 (No *sapakṣa*, No *vipakṣa*) and Cell 2 (All *sapakṣa*, No *vipakṣa*)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of the 3×3 grid rows = *sapakṣa* (`All, None, Some`) and columns = *vipakṣa* (`All, None, Some`)! Check Dignāga’s *trairūpya*: Condition 2 requires non-empty presence in *sapakṣa* (`All` = Row 1 or `Some` = Row 3, ruling out Row 2!). Condition 3 requires *total absence* from *vipakṣa* (`None` = Column 2, ruling out Columns 1 and 3!). Intersection of `{Row 1, Row 3} ∩ {Col 2}` = precisely **Cell 2** (e.g., "Sound is non-eternal because produced": in all produced non-eternal things, no eternal things) and **Cell 8** (e.g., "Sound is non-eternal because effort-born": in *some* non-eternal things—lightning isn’t effort-born!—and *no* eternal things)!',
    teachingTakeaway:
      'Dignāga’s 3×3 *Hetucakra* middle column (**No `vipakṣa`**) gives: Top = **Cell 2** (valid, *All sapakṣa*), Middle = **Cell 5** (*Asādhāraṇa*, zero *sapakṣa*!), Bottom = **Cell 8** (valid, *Some sapakṣa*).',
    distractorAnalysis: {
      0: {
        trapName: 'Sādhāraṇa Cell Pick',
        whyTempting: 'All/Some sound inclusive.',
        refutation: 'Cells 1 and 9 allow the *hetu* inside *vipakṣa* (counterexamples lacking *sādhya*!), falling under *sādhāraṇa-savyabhicāra*.',
      },
      2: {
        trapName: 'Viruddha Column Swap',
        whyTempting: 'Symmetric mirror on the grid.',
        refutation: 'Cells 4 and 6 have *zero* presence in *sapakṣa* and presence in *vipakṣa*—those are literally Dignāga’s **Viruddha** (contradictory reason) cells!',
      },
      3: {
        trapName: 'Asādhāraṇa Inclusion Error',
        whyTempting: 'Cell 5 has zero *vipakṣa* too!',
        refutation: 'While Cell 5 clears *vipakṣa*, it has *zero sapakṣa* (violating Mark 2)—that is *asādhāraṇa* ("sound eternal because audible")!',
      },
    },
  },
  {
    id: 'log-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Tarka (Suppositional Reductio) vs. Pramāṇa',
    sourceAnchor: 'Udayana, Ātmatattvaviveka; Gaṅgeśa, Tattvacintāmaṇi (Tarkaprakaraṇa)',
    stem: 'In Nyāya epistemology, why is **tarka** (hypothetical *reductio ad absurdum*, e.g., "Suppose smoke existed without fire—then smoke would arise without a cause, violating causal uniformity!") classified as an **auxiliary aid (*pramāṇānugrahaka*)** rather than an independent *pramāṇa* (means of knowledge)?',
    options: [
      'Because *tarka* starts from a *counterfactual/false assumption* (*āhārya-jñāna*: supposing `H ∧ ¬S`) to remove doubt (*śaṅkā*) and clear the path for perceptual/inferential *vyāpti*, rather than directly apprehending reality by itself',
      'Because Nyāya rejects all indirect proofs (*reductio ad absurdum*) as invalid fallacies',
      'Because *tarka* proves only negative absences without any relation to causality',
      'Because Buddhists invented *tarka* to refute the Vedas',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ask a sharp Nyāya question: how do we know the *universal* pervasion "All smoke has fire" without perceiving *every* mountain and cloud across all space-time? A skeptic asks: "Maybe some future smoky hill lacks fire!" Nyāya invokes **tarka**: assume *for argument’s sake* (`āhārya`—deliberate supposition of something known false!) that smoke occurs without fire. That entails either an effect without a cause or non-fire causing smoke—violating already-established causal laws! Yet *tarka* doesn’t directly produce new object-cognition on its own; it acts as a *doubt-clearing broom* (*śaṅkā-nirvartaka*) backing up perception/inference!',
    teachingTakeaway:
      '*Tarka* = **counterfactual doubt-remover** (*āropita* / *reductio* assuming `H ∧ ¬S` → contradiction), functioning as an *assistant* to *pramāṇa*, never a standalone 5th *pramāṇa*!',
    distractorAnalysis: {
      1: {
        trapName: 'Reductio Rejection Myth',
        whyTempting: 'Wait—intuitionists restrict *reductio*.',
        refutation: 'Nyāya strongly endorses *tarka* as indispensable for securing *vyāpti* against inductive skepticism; they simply categorize it as *pramāṇa-sahakāri* (helper) rather than a 5th *pramāṇa*.',
      },
      2: {
        trapName: 'Scope Understatement',
        whyTempting: 'Connects with *anupalabdhi*.',
        refutation: '*Tarka* regularly defends positive causal *vyāptis* (smoke–fire) and metaphysical theses against skepticism.',
      },
      3: {
        trapName: 'School Misattribution',
        whyTempting: 'Buddhists also use *prasaṅga* (reductio), especially Madhyamaka.',
        refutation: 'Formalizing *tarka* as an explicit *pramāṇānugrahaka* under the 16 categories is canonical **Nyāya** doctrine (Gautama NS 1.1.40, Vātsyāyana, Udayana, Gaṅgeśa).',
      },
    },
  },
  {
    id: 'log-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Rigid Designators vs. Definite Descriptions in Modal Contexts',
    sourceAnchor: 'Saul Kripke, Naming and Necessity (1972/1980, Lecture I)',
    stem: 'What modal truth-value test did **Saul Kripke** use in *Naming and Necessity* to prove that an ordinary proper name like `"Aristotle"` cannot mean the same as a definite description like `"the teacher of Alexander the Great"`?',
    options: [
      'Both `"Aristotle"` and `"the teacher of Alexander"` fail to refer to anyone in the actual world',
      'Consider a counterfactual world `w` where Aristotle died in infancy or never went into philosophy: `"Aristotle might not have taught Alexander"` (`◇¬T(a)`) is **TRUE** (since `"Aristotle"` *rigidly designates* the same person in `w`), whereas `"The teacher of Alexander might not have been the teacher of Alexander"` (under narrow-scope descriptivism) is contradictory/false!',
      'Proper names change their referent at every possible world (`w`), whereas definite descriptions pick out the exact same individual in every world',
      'Kripke argued that definite descriptions are always rigid designators while proper names are non-rigid',
    ],
    correctIndex: 1,
    correctExplanation:
      'Suppose `"Aristotle"` were strictly synonymous with `"the teacher of Alexander"` (`ιx Tx`). Then substituting it into `"Aristotle might not have taught Alexander"` would turn the clearly true modal claim `◇¬T(a)` into the absurdity `◇¬T(ιx Tx)` ("Whoever taught Alexander might not have taught Alexander"—false on the de dicto/narrow reading!). Why? Because `"Aristotle"` is a **rigid designator** (picking out the same individual across all counterfactual worlds where he exists), whereas `"the teacher of Alexander"` is **non-rigid / flaccid** (picking out whoever taught Alexander in *that* world, perhaps Xenocrates!).',
    teachingTakeaway:
      'Kripke’s **Modal Argument**: Names are **rigid** (pin the same object across possible worlds); contingent descriptions are **non-rigid** (track whoever satisfies the role in each world).',
    distractorAnalysis: {
      0: {
        trapName: 'Empty-Name Distractor',
        whyTempting: 'Empty names matter in Free Logic.',
        refutation: 'Both successfully pick out Aristotle in the actual world; Kripke’s test shifts to *counterfactual possible worlds*.',
      },
      2: {
        trapName: 'Exact Rigidity Swap',
        whyTempting: 'Simple reversal of Kripke’s central contrast.',
        refutation: 'Exact opposite: proper names are **rigid** across worlds; contingent definite descriptions vary across worlds (except mathematical ones like "the even prime").',
      },
      3: {
        trapName: 'Scope Confusion',
        whyTempting: 'Same swap.',
        refutation: 'Kripke explicitly classifies *proper names* (and natural-kind terms) as rigid, and *ordinary definite descriptions* as non-rigid (unless rigidified via `"actually"`).',
      },
    },
  },
  // ADVANCED (Q173–Q187)
  {
    id: 'log-q173',
    number: 173,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Ultraproducts & Łoś’s Theorem (Constructing Hyperreals `*ℝ`)',
    sourceAnchor: 'Jerzy Łoś (1955); Abraham Robinson, Non-Standard Analysis (1966)',
    stem: 'How does **Łoś’s Theorem** (`∏_i M_i / U ⊨ φ([f]) ⇔ {i ∈ I : M_i ⊨ φ(f(i))} ∈ U`) on an **ultraproduct** over a non-principal ultrafilter `U` cleanly construct Abraham Robinson’s non-standard reals `*ℝ` (and non-standard models of PA)?',
    options: [
      'Because a formula `φ` holds in the ultraproduct iff it holds on "almost all" coordinates (a set in `U`): taking `M_i = ℝ` for all `i ∈ ℕ`, every first-order sentence true in `ℝ` holds in `*ℝ` (Transfer Principle!), yet the sequence `(1, 1/2, 1/3, …)` lies below every positive real `1/n` on a cofinite set `∈ U`, creating genuine **infinitesimals**!',
      'Because Łoś’s Theorem guarantees `*ℝ` is always countable (`ℵ₀`) and Dedekind-complete',
      'Because non-principal ultrafilters include finite sets `{0, 1}` so coordinates agree everywhere',
      'Because Łoś’s Theorem holds identically for Second-Order Logic under Full Semantics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think of an ultrafilter `U` on `ℕ` as a 0–1 finitely additive "measure" deciding which subsets of indices are "large" (and every non-principal `U` contains *all cofinite* sets!). By **Łoś’s Theorem** (1955), `ℝ^ℕ / U` satisfies the **exact same first-order sentences** as `ℝ` (`ℝ ≺ ℝ^ℕ / U`—elementary embedding via constant sequences `(r, r, r, …)`!). Meanwhile, `ε = [(1, 1/2, 1/3, …)]` satisfies `0 < ε` on all `i ∈ ℕ` AND `ε < 1/n` on all `i > n` (a cofinite set `∈ U`!), giving positive infinitesimals without violating any first-order ordered-field axiom!',
    teachingTakeaway:
      'Ultraproduct + non-principal `U`: Łoś’s Theorem copies **every FOL truth** (`ℝ ≡ *ℝ`, Transfer!), while diagonal sequences like `(1/n)` beat every standard bound cofinally → infinitesimals!',
    distractorAnalysis: {
      1: {
        trapName: 'Completeness/Cardinality Fallacy',
        whyTempting: 'Hyperreals share first-order truths with `ℝ`.',
        refutation: '`*ℝ` is *uncountable* (`2^ℵ₀`) AND **fails** second-order Dedekind Completeness (bounded subset `ℝ` has no least upper bound in `*ℝ` because `∃` positive infinitesimals below any upper bound)!',
      },
      2: {
        trapName: 'Principal Ultrafilter Trap',
        whyTempting: 'Principal ultrafilters contain singletons `{k}`.',
        refutation: 'If `U` contained a finite set (making it *principal*), `ℝ^ℕ / U` would just collapse isomorphically back to `ℝ` with NO infinitesimals!',
      },
      3: {
        trapName: 'SOL Over-Extension',
        whyTempting: 'Wishes Transfer covered sets of subsets.',
        refutation: 'Łoś’s Theorem holds for **First-Order** formulas only—Second-Order Completeness (`∀X ⊆ ℝ`) famously FAILS in `*ℝ`!',
      },
    },
  },
  {
    id: 'log-q174',
    number: 174,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Categoricity of ACF₀ (`κ`-Categoricity Without `ℵ₀`-Categoricity)',
    sourceAnchor: 'Ernst Steinitz (1910); Michael Morley (1965); David Marker, Model Theory',
    stem: 'Compare the cardinalities at which the first-order theory of **Algebraically Closed Fields of characteristic 0 (`ACF₀`)** is categorical (`κ`-categorical = all models of cardinality `κ` are isomorphic):',
    options: [
      '`ACF₀` is `ℵ₀`-categorical (like DLO), yet fails categoricity at every uncountable cardinal `κ > ℵ₀`',
      '`ACF₀` is **categorical at EVERY uncountable cardinal `κ ≥ ℵ₁`** (because transcendence degree equals `κ`!), yet **NOT `ℵ₀`-categorical** (countable models can have finite or `ℵ₀` transcendence degree over `ℚ`: e.g., `ℚ̄` vs. `ℚ̄(π)`!)',
      '`ACF₀` is categorical at ALL infinite cardinals (`ℵ₀` and every `κ ≥ ℵ₁`)',
      '`ACF₀` fails categoricity at every infinite cardinal just like Peano Arithmetic',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ernst Steinitz’s field classification (1910) proved two algebraically closed fields of the same characteristic are isomorphic iff they have the same **transcendence degree** over the prime field `ℚ`! In a countable (`ℵ₀`) model, transcendence degree can be `0` (`ℚ̄`, algebraic numbers), `1` (`ℚ̄(t)`), …, or `ℵ₀`—giving **`ℵ₀`-many non-isomorphic countable models**! Yet in any *uncountable* cardinal `κ > ℵ₀`, adding `κ` algebraic elements only multiplies cardinality by `ℵ₀`—forcing transcendence degree to equal `κ` itself! Thus all models of size `κ > ℵ₀` are isomorphic (by **Vaught’s Test**, this also proves `ACF₀` complete!).',
    teachingTakeaway:
      '**DLO**: `ℵ₀`-categorical ONLY (fails `κ > ℵ₀`); **`ACF₀`**: uncountably categorical (`κ ≥ ℵ₁`), **NOT** `ℵ₀`-categorical (transcendence degrees `0, 1, 2, …, ℵ₀`)!',
    distractorAnalysis: {
      0: {
        trapName: 'DLO–ACF₀ Swap',
        whyTempting: 'DLO has the exact opposite categoricity profile.',
        refutation: 'DLO is `ℵ₀`-categorical (Cantor) and fails `ℵ₁`-categoricity; `ACF₀` fails `ℵ₀`-categoricity and succeeds at every `κ ≥ ℵ₁`!',
      },
      2: {
        trapName: 'Total-Categoricity Illusion',
        whyTempting: 'Infinite vector spaces over finite fields ARE totally categorical (`ℵ₀` + all `κ`).',
        refutation: '`ℚ̄` (algebraic numbers, td 0) and `ℚ̄(π)` (td 1) are both countable models of `ACF₀` yet non-isomorphic!',
      },
      3: {
        trapName: 'PA Assimilation',
        whyTempting: 'Most rich theories fail all categoricity.',
        refutation: '`ACF₀` is the textbook example motivating **Morley’s Categoricity Theorem** precisely because it IS categorical at every uncountable `κ`!',
      },
    },
  },
  {
    id: 'log-q175',
    number: 175,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Free Logic Semantics: Positive vs. Negative vs. Neutral',
    sourceAnchor: 'Karel Lambert (1960); John Nolt, "Free Logic" (SEP); Bas van Fraassen (1966)',
    stem: 'Suppose domain `D` contains only concrete objects and `"Pegasus"` (`p`) is a non-denoting singular term (`¬∃x(x = p)`, using inner-domain quantifier `∀x/∃x` plus existence predicate `E!`). How do **Negative**, **Positive**, and **Neutral (Paracomplete)** Free Logics evaluate `"Pegasus = Pegasus"` (`p = p`) and `"Pegasus flies"` (`Fp`)?',
    options: [
      'All three free logics make `p = p` true and `Fp` true',
      '**Negative Free Logic** declares *all* atomic formulas containing non-denoting terms false (so `Fp` AND even `p = p` are **FALSE**); **Positive Free Logic** allows an *outer domain* `D_out` so some atomics like `p = p` and `"Pegasus is mythical"` (`Mp`) can be **TRUE**; **Neutral Free Logic** leaves atomic formulas with empty terms **truth-valueless (gaps)**!',
      'Negative Free Logic validates `∀x Fx → Fp` unconditionally even when `¬E!p`',
      'Positive Free Logic eliminates the need to restrict Universal Instantiation (`∀x Fx → Ft`)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Every Free Logic drops Existential Generalization (`Ft ⊬ ∃x Fx`) and restricts Universal Instantiation (`∀x Fx, E!t ⊢ Ft`) so you cannot deduce "Something exists" from `"Pegasus = Pegasus"`. Inside atomic evaluation, they split three clean ways: **Negative** (strictly empty = *always false*, even `p = p` is false, while `E!t ≡ (t = t)` holds!); **Positive** (outer domain of non-existents lets `p = p` and `"Sherlock is a detective"` be true!); **Neutral** (Strawsonian/supervaluational gaps—`Fp` is neither true nor false when `p` lacks reference!).',
    teachingTakeaway:
      'Three Free Logics on empty `"Pegasus"`: **Negative** = all atomics False (`¬(p=p)`); **Positive** = outer domain lets `p=p` & fiction stay True; **Neutral** = Truth-value Gaps!',
    distractorAnalysis: {
      0: {
        trapName: 'Uniform-Truth Collapse',
        whyTempting: '`p = p` feels trivially true.',
        refutation: 'In Negative Free Logic, *every* atomic formula involving an empty name—including self-identity `p = p`—is false (`E!t ↔ ∃x(x=t)`)!',
      },
      2: {
        trapName: 'Classical UI Relapse',
        whyTempting: 'Standard FOL allows unconditional UI.',
        refutation: 'Keeping unconditional `∀x Fx → Fp` in Negative Free Logic with `Fx ≡ E!x` would force `E!p` to be true—destroying Free Logic altogether!',
      },
      3: {
        trapName: 'Outer-Domain Confusion',
        whyTempting: 'Think outer domain rescues `∀`.',
        refutation: 'Even in Positive Free Logic, `∀x` ranges strictly over the *inner* domain `D` (`E!`), so `∀x E!x` is valid while `E!p` fails—Universal Instantiation MUST still require `E!t`!',
      },
    },
  },
  {
    id: 'log-q176',
    number: 176,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Barcan Formula (`∀x □Fx → □∀x Fx`) & Expanding Domains',
    sourceAnchor: 'Ruth Barcan Marcus (1946); Saul Kripke (1963)',
    stem: 'Construct the standard Kripke countermodel proving why the forward **Barcan Formula** (`∀x □Fx → □∀x Fx`) FAILS under **expanding domains** (`wRv` where `D(w) ⊂ D(v)`) even in S5-like relational frames:',
    options: [
      'Let `wRv` where `D(w) = {a}` and `D(v) = {a, b}` (`b` is a merely possible individual absent at `w`): let `a ∈ F^w` and `a ∈ F^v`, while the newly born `b ∉ F^v`. Then every actual object in `D(w)` is necessarily `F` (`w ⊨ ∀x □Fx`), YET at `v`, `b ∈ D(v)` lacks `F`—so `v ⊭ ∀x Fx` and thus `w ⊭ □∀x Fx`!',
      'Let `D(w) = {a, b}` and `D(v) = {a}` (shrinking domains) with `b ∉ F^v`',
      'Let `D(w) = D(v) = {a}` (constant domains) and deny Axiom K',
      'Barcan Formula fails only when `R` is irreflexive (`¬wRw`)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Keep Barcan vs. Converse Barcan crystal clear! **Forward Barcan** (`∀x □Fx → □∀x Fx`, equivalently `◇∃x Gx → ∃x ◇Gx`: "If there *could* be a unicorn (`◇∃x Ux`), then something *actually* existing could have been a unicorn (`∃x ◇Ux`)!") fails whenever accessible worlds contain **new possible individuals** `b ∈ D(v) \\ D(w)` (**expanding domains**)! Conversely, **Converse Barcan** (`□∀x Fx → ∀x □Fx`) fails on **shrinking domains** (`D(v) ⊂ D(w)`).',
    teachingTakeaway:
      '**BF** fails on **expanding** domains (`b` born in `v`, absent in `w`: "could exist something not actually existing!"); **CBF** fails on **shrinking** domains (`a` in `w` dies/missing in `v`).',
    distractorAnalysis: {
      1: {
        trapName: 'Converse Barcan Swap',
        whyTempting: 'Shrinking domains do break a Barcan principle.',
        refutation: 'Shrinking domains break the *Converse* Barcan Formula (`□∀x Fx → ∀x □Fx`), while leaving the forward Barcan Formula (`∀x □Fx → □∀x Fx`) **valid**!',
      },
      2: {
        trapName: 'Constant-Domain Failure Myth',
        whyTempting: 'None.',
        refutation: 'Constant domains validate *both* BF and CBF in every normal modal logic `K` and above!',
      },
      3: {
        trapName: 'Frame-Property Misdiagnosis',
        whyTempting: 'S5 proves BF from CBF + B when domains are constant/universal.',
        refutation: 'In Kripke’s varying-domain free QML over non-symmetric frames (`K, D, T, S4`), an asymmetric expansion `wRv` (`D(w) ⊂ D(v)`) falsifies BF directly; only when symmetric/constant-domain principles force Converse Barcan + B together (as in Prior’s S5 derivation) does BF become derivable.',
      },
    },
  },
  {
    id: 'log-q177',
    number: 177,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Kamp’s Theorem: Expressive Completeness of Until/Since',
    sourceAnchor: 'Hans Kamp, "Tense Logic and the Theory of Linear Order" (1968)',
    stem: 'Arthur Prior introduced unary tense operators `F` (future), `P` (past), `G`, and `H`, which cannot express "until." What landmark expressive-completeness theorem did **Hans Kamp** prove in 1968 about the binary temporal operators **`Until` (`U`)** and **`Since` (`S`)**?',
    options: [
      '`Until` and `Since` require third-order quantification to capture even basic first-order properties of time',
      'Over every **Dedekind-complete linear time flow** (such as `(ℝ, <)` or `(ℤ, <)`), the temporal logic of **`Until` and `Since`** has the **exact same expressive power as First-Order Monadic Logic of Order (`FO[<]`)**—every first-order formula `φ(t)` with one free time variable is equivalent to a propositional `U/S` formula!',
      'Prior’s unary operators `{F, P}` are already expressively complete for `FO[<]` over `(ℝ, <)`',
      'Kamp’s Theorem holds exclusively on branching-time trees, never on linear timelines',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kamp’s 1968 dissertation is the jewel of Temporal Logic! Prior’s unary `F` and `P` cannot express `"q will hold until p holds"` (`U(p, q)`), nor `"between now and when p happens, q always holds."` Kamp introduced binary **`Since(A, B)`** and **`Until(A, B)`** and proved that over continuous (`ℝ`) and discrete (`ℤ`, `ℕ`) Dedekind-complete linear orders, `{S, U}` equals **full monadic first-order logic of linear order (`FO[<]`)**! (Note: on *incomplete* `(ℚ, <)`, Stavi’s extra operators are needed because Dedekind gaps break Kamp’s theorem!)',
    teachingTakeaway:
      '**Kamp’s Theorem**: `{Since, Until}` = full **First-Order `FO[<]`** on complete linear time (`ℝ`, `ℤ`, `ℕ`)—which is why LTL (Linear Temporal Logic in CS verification) uses `Until`!',
    distractorAnalysis: {
      0: {
        trapName: 'Order-Complexity Exaggeration',
        whyTempting: 'Time appears complex.',
        refutation: '`Until` and `Since` match **first-order** `FO[<]` (`∃t′>t (A(t′) ∧ ∀t″ (t<t″<t′ → B(t″)))`), NOT third-order logic.',
      },
      2: {
        trapName: 'Unary Completeness Myth',
        whyTempting: 'Unary `F, P, G, H` cover many English tenses.',
        refutation: 'Kamp literally proved unary `{F, P}` is *strictly weaker* than `FO[<]`—it cannot express `"q until p"`!',
      },
      3: {
        trapName: 'Branching-Time Misattribution',
        whyTempting: '`CTL`/`CTL*` runs on branching time.',
        refutation: 'Kamp’s theorem is famously a **linear-order** theorem (over Dedekind-complete linear flows; branching `CTL*` actually exceeds unary/linear `{S, U}` unless path quantifiers are added).',
      },
    },
  },
  {
    id: 'log-q178',
    number: 178,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Emil Post’s Functional Completeness Criterion (5 Maximal Clones)',
    sourceAnchor: 'Emil Post, "The Two-Valued Iterative Systems of Mathematical Logic" (1941)',
    stem: 'How does **Emil Post’s Completeness Theorem** (1941) give a universal necessary-and-sufficient test for whether *any* finite set `S` of Boolean connectives is **truth-functionally complete**?',
    options: [
      '`S` is complete iff it contains the Sheffer stroke `|` explicitly',
      '`S` is complete iff for each of **Post’s 5 Maximal Clones**, `S` contains at least one connective **outside** that clone: (1) Truth-preserving (`T₁`), (2) Falsity-preserving (`T₀`), (3) Self-dual (`D`), (4) Monotone (`M`), and (5) Linear/Affine mod 2 (`L`: `⊕, ↔, constants`)',
      '`S` is complete iff it contains both `∧` and `∨`',
      '`S` is complete iff every operator in `S` has arity 2',
    ],
    correctIndex: 1,
    correctExplanation:
      'Remember why `{∧, ∨, →, ↔}` failed in Q52? Every member sat inside `T₁` (all-True inputs yield True)! Look at `{¬, ↔, ⊕, ⊤, ⊥}`: it escapes `T₁, T₀, D, M`, YET sits trapped inside **Affine/Linear (`L`: linear polynomials over `GF(2)`)**, so it can *never* express `p ∧ q`! Post’s Lattice proves there are **exactly 5 maximal proper clones** in 2-valued logic (`T₁, T₀, D, M, L`): escape all 5 simultaneously and you are **guaranteed** to generate all `2^{2^n}` Boolean functions! (Check NAND `{|}`: `1|1=0 ∉ T₁`, `0|0=1 ∉ T₀`, non-self-dual, non-monotone, and `p|q = 1 + pq` degree 2 `∉ L`—all 5 escaped in ONE connective!)',
    teachingTakeaway:
      'Post’s 5 Fences for Boolean Completeness: escape **True-preserving**, **False-preserving**, **Self-dual**, **Monotone**, and **Affine/Linear (`⊕`)**—escape all 5 ⇒ complete!',
    distractorAnalysis: {
      0: {
        trapName: 'Sufficient-as-Necessary Fallacy',
        whyTempting: 'NAND is complete.',
        refutation: '`{¬, ∧}`, `{¬, →}`, and `{↓}` (NOR) are all complete without containing NAND explicitly.',
      },
      2: {
        trapName: 'Monotone Trap',
        whyTempting: 'Wait—`{∧, ∨}` are fundamental lattice operations.',
        refutation: '`{∧, ∨}` sits inside *three* Post clones at once (`T₁`, `T₀`, AND Monotone `M`)—it cannot even express `¬p` or `⊤`!',
      },
      3: {
        trapName: 'Arity Fabrication',
        whyTempting: 'NAND and NOR are binary.',
        refutation: 'Ternary or unary+binary sets (`{¬, ∧}`) are complete; arity 2 is neither necessary nor sufficient (`{→, ∧}` is incomplete!).',
      },
    },
  },
  {
    id: 'log-q179',
    number: 179,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Ackermann’s Function vs. Primitive Recursive Functions',
    sourceAnchor: 'Wilhelm Ackermann (1928); Rózsa Péter (1935)',
    stem: 'Why was **Ackermann’s Function `A(m, n)`** historically decisive in computability theory (`A(0,n)=n+1`, `A(m+1,0)=A(m,1)`, `A(m+1,n+1)=A(m, A(m+1,n))`)?',
    options: [
      'It was the first known uncomputable function, equivalent to the Halting Problem',
      'It proved **total computable ≠ primitive recursive**: `A(m, n)` is manifestly well-defined and algorithmically computable for every `(m, n) ∈ ℕ²`, yet **diagonalizes over** (`eventually dominates`) every single primitive recursive function!',
      'It proved every total computable function can be computed using bounded `for`-loops alone',
      'It is computable only in Peano Arithmetic, not by any Turing machine',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the 1920s, David Hilbert conjectured that every total computable arithmetic function might just be *primitive recursive* (built by bounded iteration/`for`-loops: `+`, `×`, `a^b`, tetration `↑↑`, …). Wilhelm Ackermann (1928, simplified to 2 arguments by Rózsa Péter 1935) broke that conjecture: `A(m, n)` nests recursion depth *dynamically* as `m` grows (`m=1` gives addition, `m=2` multiplication, `m=3` exponentiation, `m=4` tetration!). For any fixed primitive recursive `f(n)`, `A(n, n)` grows strictly faster beyond some threshold—proving total recursive (`μ`-computable) functions strictly outrun primitive recursion!',
    teachingTakeaway:
      'Ackermann `A(m, n)` = **total + computable**, yet **NOT primitive recursive** (diagonalizes past every fixed-depth `for`-loop hierarchy: `+`, `×`, `↑`, `↑↑`, `↑↑↑`, …)!',
    distractorAnalysis: {
      0: {
        trapName: 'Uncomputable Confusion',
        whyTempting: 'Busy Beaver `BB(n)` *is* uncomputable and grows even faster!',
        refutation: 'Unlike Busy Beaver, Ackermann’s function IS **100% total Turing-computable**—its three recursive equations terminate for every `(m, n)` by lexicographic induction on `ℕ²`.',
      },
      2: {
        trapName: 'Hilbert’s False Conjecture',
        whyTempting: 'Hilbert himself wondered if primitive recursion sufficed.',
        refutation: 'Ackermann’s function *refuted* that hope—unbounded `while`/`μ` (or higher-type/double recursion) is genuinely stronger even for *total* functions!',
      },
      3: {
        trapName: 'PA-Provability Inversion',
        whyTempting: 'Fast-growing functions relate to PA independence (e.g., Goodstein beats PA!).',
        refutation: '`PA` actually *can* prove `A(m, n)` is total (though `PRA` cannot!); it is `ε₀`-level functions like Goodstein or Hardy `H_{ε₀}` that outrun `PA`!',
      },
    },
  },
  {
    id: 'log-q180',
    number: 180,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Gödel–McKinsey–Tarski (`T`-Translation) Embedding of IPC into S4',
    sourceAnchor: 'Kurt Gödel (1933); J. C. C. McKinsey & Alfred Tarski (1948)',
    stem: 'How does the **Gödel–McKinsey–Tarski translation `T(φ)`** faithfully embed Intuitionistic Propositional Logic (`IPC`) into classical modal logic **`S4`** (`⊢_IPC φ ⇔ ⊢_S4 T(φ)`)?',
    options: [
      'By dropping `□` from `S4` and translating intuitionistic `p` as `◇p`',
      'By reading intuitionistic truth as *"provable/verified stability"* (`□`): `T(p) = □p`, `T(A ∧ B) = T(A) ∧ T(B)`, `T(A ∨ B) = T(A) ∨ T(B)`, `T(¬A) = □¬T(A)`, and `T(A → B) = □(T(A) → T(B))`—translating `S4` reflexivity + transitivity directly into intuitionistic Kripke persistence!',
      'By embedding `IPC` into Provability Logic `GL` rather than `S4`',
      'By mapping `¬A` to `◇¬A` so that `A ∨ ¬A` becomes valid in `IPC`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Check why `S4` (`KT4`) matches Intuitionistic Kripke models! In intuitionistic Kripke semantics, worlds are *evidential stages* ordered reflexively and transitively (`≤`), and truths *persist* monotonically upward (`w ≤ v` preserves truth). Putting `□` in front of atoms (`□p`), implications (`□(T(A) → T(B))`), and negations (`□¬T(A)`) inside classical `S4` mirrors that exact monotonic persistence! Thus `⊢_IPC p ∨ ¬p` fails because `⊢_S4 □p ∨ □¬□p` FAILS in an S4 frame with two worlds where `p` is false at `w` and true at accessible `v`!',
    teachingTakeaway:
      'Gödel–McKinsey–Tarski: Intuitionism (`IPC`) embeds faithfully into classical **`S4`** (`□` = verified/persistent across reflexive-transitive stages)—`p ∨ ¬p` fails because `□p ∨ □¬□p` fails in S4!',
    distractorAnalysis: {
      0: {
        trapName: 'Possibility Misreading',
        whyTempting: 'Confuses `□` with `◇`.',
        refutation: 'Intuitionistic assertion expresses constructive *guarantee/necessity* (`□`), never mere possibility (`◇`).',
      },
      2: {
        trapName: 'GL Confusion',
        whyTempting: 'Gödel originally suggested interpreting `□` informally as "provable" (which later motivated `GL`!).',
        refutation: 'In **GL**, `□p → p` fails (unreflexive frames!), whereas intuitionistic truth requires **Axiom T** (`□p → p`), so the faithful target is **`S4`**, NOT `GL`!',
      },
      3: {
        trapName: 'Classical Collapse Trap',
        whyTempting: '`□p ∨ ◇¬□p` IS valid in S4 (`□p ∨ ¬□p`)!',
        refutation: 'That is precisely why `T(¬A)` MUST be `□¬T(A)` (NOT `¬T(A)` or `◇¬T(A)`): otherwise `T(p ∨ ¬p)` would collapse into a classical tautology!',
      },
    },
  },
  {
    id: 'log-q181',
    number: 181,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Da Costa’s Paraconsistent C₁ vs. Priest’s LP',
    sourceAnchor: 'Newton da Costa (1963/1974); Walter Carnielli & Marcelo Coniglio, Logics of Formal Inconsistency',
    stem: 'How does **Newton da Costa’s paraconsistent calculus `C₁`** (and modern *Logics of Formal Inconsistency*, `LFIs`) treat contradictions *differently* from Priest’s 3-valued `LP`?',
    options: [
      'Both `C₁` and `LP` use the exact same three-valued Kleene matrices `{T, B, F}`',
      'Whereas `LP` drops Disjunctive Syllogism uniformly, `C₁` keeps **full classical positive logic** (including Modus Ponens for `→`) and introduces an object-language **consistency operator `A°`** (`¬(A ∧ ¬A)` behaving classically): Explosion fails for arbitrary `A`, yet **`A, ¬A, A° ⊢ B`** recovers classical behavior *locally* whenever `A` is explicitly marked consistent!',
      '`C₁` prohibits any formula `A ∧ ¬A` from ever being satisfied consistently',
      '`C₁` drops Conjunction Introduction (`A, B ⊢ A ∧ B`), making it a non-adjunctive logic like Jaśkowski’s `D₂`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of two distinct paraconsistent engineering paradigms! Priest’s **LP** uses a non-classical 3-valued matrix `{T, B, F}` where material `→` loses Modus Ponens. **Newton da Costa’s `C₁`** (1963, founding Brazilian paraconsistency and **LFIs**) keeps positive intuitionistic/classical implication + MP intact while weakening *negation* (`¬`): `A, ¬A ⊬ B` fails in general, yet `C₁` adds a "well-behaved / classicality" connective `A° := ¬(A ∧ ¬A)` so that adding `A°` **restores** Explosion and Reductio specifically on well-behaved consistent propositions (`A, ¬A, A° ⊢ B`)!',
    teachingTakeaway:
      'Da Costa’s **`C₁` / LFI**: keep Modus Ponens, weaken `¬` locally, and internalize consistency (`A°`) as an object-language switch that turns Explosion back ON (`A, ¬A, A° ⊢ B`)!',
    distractorAnalysis: {
      0: {
        trapName: 'LP Assimilation',
        whyTempting: 'Both are famous paraconsistent logics.',
        refutation: '`C₁` is NOT finite-valued (`C₁` has no finite characteristic matrix!)—its semantics uses *bivaluations* or non-deterministic matrices, completely distinct from 3-valued `LP`.',
      },
      2: {
        trapName: 'Consistency Relapse',
        whyTempting: 'Misreads `A°`.',
        refutation: 'Being paraconsistent means `C₁` explicitly *admits* models where `A` and `¬A` both hold (when `A°` fails) without exploding!',
      },
      3: {
        trapName: 'Jaśkowski Non-Adjunctive Swap',
        whyTempting: 'Jaśkowski’s discussive logic `D₂` *does* block explosion by dropping Adjunction (`A, B ⊬ A ∧ B`).',
        refutation: '`C₁` fully preserves **Adjunction** (`A, B ⊢ A ∧ B`); it is *Jaśkowski’s `D₂`* (and Hyde’s subvaluationism) that is non-adjunctive!',
      },
    },
  },
  {
    id: 'log-q182',
    number: 182,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Berry’s Paradox & Chaitin’s Information-Theoretic Incompleteness',
    sourceAnchor: 'Bertrand Russell (1906/1908); Gregory Chaitin (1971); George Boolos (1989)',
    stem: 'Consider **Berry’s Paradox**: `"the least positive integer not nameable in fewer than sixty English letters"` (a phrase of 57 letters!). How did **Gregory Chaitin** and **George Boolos** turn this finite semantic puzzle into a devastating proof of **Gödel’s First Incompleteness Theorem**?',
    options: [
      'By replacing "English letters" with **Kolmogorov/program length**: any consistent formal theory `T` (written in `n` bits) CANNOT prove any specific string `x` has complexity `K(x) > n + c`—else a short program enumerating `T`’s proofs would output that "incompressible" string `x`, contradicting `K(x) > n + c`!',
      'By proving there are only finitely many positive integers expressible in Peano Arithmetic',
      'By showing English sentences violate Compactness because they exceed 60 letters',
      'By eliminating self-reference through Tarski’s hierarchy of real numbers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because there are only finitely many English phrases under 60 letters, some integer must be left unnamed—so a *least* one exists (`n`), yet `"the least integer not nameable in fewer than sixty letters"` itself names `n` in 57 letters! Chaitin (1970s) and Boolos (1989, *A New Proof of the Gödel Incompleteness Theorem*) formalized "nameable in `< L` bits" as **Kolmogorov complexity `K(x) < L`**: write a tiny `c`-bit dovetailing program searching all proofs of `T` (of size `|T|`) for the first theorem proving `"K(x) > |T| + c"` and print `x`! If `T` proved such a true theorem, that program (`≤ |T| + c` bits!) would compute `x`—contradiction! Hence `T` cannot prove randomness past its own information size!',
    teachingTakeaway:
      'Berry → **Chaitin/Boolos**: A consistent `N`-bit formal system can NEVER prove any specific object has complexity `> N + c` (instant incompleteness proof via compression, zero Gödel sentence needed)!',
    distractorAnalysis: {
      1: {
        trapName: 'Finitist Error',
        whyTempting: 'Finitely many `< 60`-letter phrases exist.',
        refutation: 'Precisely because only finitely many short phrases exist while infinitely many integers exist, *most* integers lack short names—there is no shortage of integers in PA!',
      },
      2: {
        trapName: 'Compactness Misuse',
        whyTempting: 'Random metalogical buzzword.',
        refutation: 'Berry’s paradox relies on *pigeonhole counting* of finite strings plus *definability/computability*, not FOL Compactness.',
      },
      3: {
        trapName: 'Diagonal Erasure Error',
        whyTempting: 'Boolos’s proof avoids the *Diagonal Lemma* explicitly!',
        refutation: 'Yes, Boolos avoids explicit Diagonal-Lemma fixed points, yet it does NOT use Tarski’s hierarchy of reals—it uses algorithmic compression (`K(x)` / shortest PA formula)!',
      },
    },
  },
  {
    id: 'log-q183',
    number: 183,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Fuzzy Logic Sorites & Degeneration of Modus Ponens',
    sourceAnchor: 'Lotfi Zadeh (1965); J. A. Goguen (1969); Dorothy Edgington (1997)',
    stem: 'Suppose a **Fuzzy (Continuum-Valued) Logic** assigns degree `[Tall(n)] ∈ [0, 1]` dropping by `0.0001` per hair/millimeter, and uses **Łukasiewicz implication** `v(A → B) = min(1, 1 − v(A) + v(B))` (so `v(Tall(n) → Tall(n − 1)) = 0.9999`). Why does the Sorites conclusion `Tall(1)` STILL avoid receiving truth degree `1`?',
    options: [
      'Because in Łukasiewicz fuzzy logic, each Modus Ponens step (`v(B) ≥ v(A) + v(A→B) − 1`) loses up to `0.0001` degree of truth—so chaining 10,000 steps of `0.9999`-true conditionals accumulates error all the way from `1.0` down to `0.0`!',
      'Because Fuzzy Logic forbids conditionals with fractional truth values',
      'Because Fuzzy Logic validates `p ∨ ¬p = 1` across every borderline degree `0.5`',
      'Because Fuzzy Logic proves every heap contains infinitely many grains of sand',
    ],
    correctIndex: 0,
    correctExplanation:
      'Watch the arithmetic of `v(A → B) = min(1, 1 − v(A) + v(B))`! When `v(A) = 1.0` and `v(B) = 0.9999`, the conditional `A → B` gets a gleaming `0.9999` (almost completely true!). Yet by **Łukasiewicz Modus Ponens**, `v(B) ≥ v(A) + v(A → B) − 1 = 1.0 + 0.9999 − 1 = 0.9999`. Repeat 10,000 times and `10,000 × (−0.0001)` bleeds the truth degree *smoothly* from `1.0` down to **`0.0`**! Thus Fuzzy Logic solves Sorites by letting Tolerance be *nearly* true (`0.9999`) while preventing long Modus Ponens chains from preserving near-truth!',
    teachingTakeaway:
      'In Łukasiewicz Fuzzy Logic, Tolerance gets **`0.9999`**, NOT `1.0`—and each Modus Ponens step sheds `0.0001`, draining truth down to **`0.0`** over 10,000 grains! (Cost: `Tall(0.5) ∧ ¬Tall(0.5) = 0.5`!)',
    distractorAnalysis: {
      1: {
        trapName: 'Rule Ban Myth',
        whyTempting: 'Thinks Modus Ponens disappears completely.',
        refutation: 'Fuzzy logic keeps a *graded* Modus Ponens (`v(B) ≥ t-norm(v(A), v(A→B))`)—it preserves `1.0`, NOT `0.9999` over arbitrary chains.',
      },
      2: {
        trapName: 'LEM Failure Oversight',
        whyTempting: 'Supervaluationism keeps `LEM = 1`.',
        refutation: 'In Fuzzy (`Ł_∞`) logic with `v(¬p) = 1 − v(p)` and `max`, at `v(p) = 0.5`, `v(p ∨ ¬p) = max(0.5, 0.5) = 0.5 ≠ 1`!',
      },
      3: {
        trapName: 'Infinite Grain Confusion',
        whyTempting: 'Continuum `[0, 1]` is infinite.',
        refutation: 'The continuum `[0, 1]` measures *degrees of truth*, not an infinite number of sand grains.',
      },
    },
  },
  {
    id: 'log-q184',
    number: 184,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Later Buddhist Apoha: Ratnakīrti & Jñānaśrīmitra’s Synthesis',
    sourceAnchor: 'Ratnakīrti, Apohasiddhi; Jñānaśrīmitra, Apohaprakaraṇa (11th c. CE)',
    stem: 'Early Nyāya critics (Kumārila Bhaṭṭa and Uddyotakara) mocked Dignāga’s *apoha* ("cow means *not non-cow*") as circular and contrary to ordinary positive perception ("I see a cow, not an absence of non-cows!"). How did **Jñānaśrīmitra** and **Ratnakīrti** reformulate *apoha* in the 11th century?',
    options: [
      'They surrendered nominalism and accepted real eternal Nyāya universals (*jāti*)',
      'They defended a **positive-cum-negative (*viśiṣṭa-vidhi*)** account: conceptual awareness grasps a positive mental construct (*pratibhāsa* / externalized image) *simultaneously* qualified by exclusion of what is other (*anyāpoha-viśiṣṭa-vidhi*)—neither pure bare negation nor real Platonic universals!',
      'They claimed words refer directly to Platonic Forms outside time',
      'They denied that language can ever communicate successful practical action (*arthakriyā*)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of the three-stage *apoha* evolution! (1) **Dignāga** emphasized negative exclusion (*anyāpoha*: carving out similarity by excluding non-cows). (2) Nyāya/Mīmāṃsā (**Kumārila, Udayana**) objected: to know "non-cow" you already need "cow," and perception feels positive! (3) **Śāntarakṣita, Jñānaśrīmitra, and Ratnakīrti** unified them: the phenomenal content of a word is primarily a **positive conceptual appearance** (`vidhi`, triggered by common causal *arthakriyā* like milk-giving/plowing), with **exclusion of non-cows (`apoha`)** built in as its *intrinsic qualifier/boundary*—simultaneously apprehended in one mental flash rather than two sequential negations!',
    teachingTakeaway:
      'Ratnakīrti’s mature **Apohasiddhi**: words present a *positive* conceptual construct (`vidhi`) **qualified simultaneously by exclusion** (`anyāpoha`)—escaping Kumārila’s "double negation" circularity!',
    distractorAnalysis: {
      0: {
        trapName: 'Nyāya Capitulation Error',
        whyTempting: 'They conceded a *positive* phenomenological element (*vidhi*).',
        refutation: 'Ratnakīrti treats that positive element strictly as a subjective conceptual construction (*kalpanā / pratibhāsa*), NEVER a mind-independent eternal Nyāya universal (*jāti*)!',
      },
      2: {
        trapName: 'Platonism Error',
        whyTempting: 'None.',
        refutation: 'Buddhist Pramāṇavāda rejects *all* eternal universals in favor of momentary particulars (*svalakṣaṇa*).',
      },
      3: {
        trapName: 'Arthakriyā Denial',
        whyTempting: 'Buddhists distinguish conceptual errors from direct perception.',
        refutation: 'Ratnakīrti explicitly grounds *apoha*’s communicative success in **arthakriyā** (causal efficacy—both real cows produce milk/traction)!',
      },
    },
  },
  {
    id: 'log-q185',
    number: 185,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Śrīharṣa’s Khaṇḍanakhaṇḍakhādya Critique of Vyāpti',
    sourceAnchor: 'Śrīharṣa, Khaṇḍanakhaṇḍakhādya (12th c. CE); C. Ram-Prasad (2002)',
    stem: 'How did the Advaita dialectician **Śrīharṣa** (whose devastating *Khaṇḍanakhaṇḍakhādya* spurred Gaṅgeśa to build Navya-Nyāya!) use Nāgārjuna-style *reductio* (*vitaṇḍā*) against Nyāya definitions of **vyāpti** and **inference**?',
    options: [
      'He proposed an alternative 8-valued formal modal logic to fix Nyāya’s definitions',
      'Using **pure *vitaṇḍā* (destructive refutation without asserting a rival positive thesis)**, Śrīharṣa proved that *every* Nyāya definition of *pramā*, *vyāpti*, and *absence* either fails on *kevalānvayī* cases, suffers *ātmāśraya* (self-dependence/circularity in checking absence of counterexamples via *tarka* regress!), or collapses into indeterminacy (*anirvacanīya*)!',
      'He argued that perception directly reveals eternal *vyāpti* without any need for *udāharaṇa*',
      'He endorsed Cārvāka materialism as the final metaphysical truth',
    ],
    correctIndex: 1,
    correctExplanation:
      'Without Śrīharṣa (12th c. CE), there would have been no Gaṅgeśa! Adopting *vitaṇḍā* (pure refutation—playing by Nyāya’s own rules without defending a counter-definition), Śrīharṣa systematically attacked Udayana’s Nyāya categories: how do you establish *vyāpti* (`H → S`)? By *tarka*? Then *tarka* relies on *another* causal *vyāpti*, needing *another tarka*—infinite regress (*anavasthā*)! Define *vyāpti* via "absence of deviation"? Breaks on *kevalānvayī*! His ruthless logical skepticism forced **Navya-Nyāya** (Gaṅgeśa’s *Tattvacintāmaṇi*) to invent its razor-sharp *avacchedaka* and *Siddhāntalakṣaṇa* machinery to survive!',
    teachingTakeaway:
      '**Śrīharṣa** (*vitaṇḍā* skeptic of definitions) broke Old Nyāya’s *vyāpti* via *tarka* regress & *kevalānvayī*—provoking **Gaṅgeśa** into inventing Navya-Nyāya!',
    distractorAnalysis: {
      0: {
        trapName: 'Constructive System Trap',
        whyTempting: 'Later Advaita also uses 3-valued-like *anirvacanīya* ("neither real nor unreal").',
        refutation: 'In *Khaṇḍana*, Śrīharṣa deliberately refuses to advance constructive formal definitions (*vitaṇḍā*), demolishing Nyāya definitions from within.',
      },
      2: {
        trapName: 'Prabhākara/Yogic Simplification',
        whyTempting: 'Nyāya invokes *sāmānyalakṣaṇa* perception of universals.',
        refutation: 'Śrīharṣa aggressively *mocked* Nyāya’s claim that perceiving one smoky fire grants super-normal perception of *all* past and future smoky fires!',
      },
      3: {
        trapName: 'Cārvāka Conflation',
        whyTempting: 'Cārvākas *also* attacked *vyāpti*!',
        refutation: 'Śrīharṣa’s dialectical goal was *Advaita Vedānta* (showing conventional pluralistic ontology is *anirvacanīya*, leaving non-dual *Brahman*), NOT Cārvāka materialism!',
      },
    },
  },
  {
    id: 'log-q186',
    number: 186,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'The Church–Gödel–Davidson Slingshot Argument',
    sourceAnchor: 'Alonzo Church (1943); Kurt Gödel (1944); Donald Davidson, "Truth and Meaning" (1967)',
    stem: 'In the **Slingshot Argument** (Alonzo Church, Kurt Gödel, Donald Davidson), starting from two true sentences `p` and `q` sharing *nothing* in common (e.g., `"Snow is white"` and `"2 + 2 = 4"`), which **two** seemingly innocent semantic assumptions force *every* true sentence to have the **same reference/fact**?',
    options: [
      'Law of Excluded Middle and Modus Ponens',
      '(1) **Substitution of logically equivalent sentences** preserves reference (`p` ↔ `a = ιx(x = a ∧ p)`), and (2) **Substitution of co-referential definite descriptions** (`ιx(x = a ∧ p)` and `ιx(x = a ∧ q)` both refer to `a` when `p, q` are true!) preserves reference—collapsing `Ref(p)` into `Ref(q)`!',
      'Adams’s Thesis and Bayesian conditionalization',
      'Barcan Formula and Kripkean Rigid Designation',
    ],
    correctIndex: 1,
    correctExplanation:
      'Watch the 4-step Slingshot link `p` to `q` via `a = 0` (let `a` be any object): (1) `p` is logically equivalent to `a = ιx(x = a ∧ p)` (`p ↔ 0 = 0` when `p` is true!). (2) Both `ιx(x = a ∧ p)` and `ιx(x = a ∧ q)` denote `a` because both `p` and `q` are true! (3) Substituting co-referential singular terms switches `a = ιx(x = a ∧ p)` to `a = ιx(x = a ∧ q)`. (4) Finally `a = ιx(x = a ∧ q)` is logically equivalent to `q`! Thus *either* sentences refer only to **The True / The False** (Frege/Davidson!), *or* definite descriptions are **Russellian quantifiers** (not singular terms, blocking step 2—Gödel/Barwise–Perry!) or logical equivalence doesn’t preserve hyperintensional facts!',
    teachingTakeaway:
      'Slingshot (`p ≡ [a = ιx(x=a∧p)] ≈ [a = ιx(x=a∧q)] ≡ q`): Logical-Equivalence Subs + Co-Referential Description Subs collapses **Facts** down to **Truth Values**!',
    distractorAnalysis: {
      0: {
        trapName: 'Too Coarse Classical Rules',
        whyTempting: 'Those belong to basic logic.',
        refutation: 'LEM and MP alone do not touch sentence reference; the Slingshot specifically hinges on **definite descriptions `ιx(...)`** + **substitution of logical equivalents**.',
      },
      2: {
        trapName: 'Conditionals Confusion',
        whyTempting: 'That is Lewis’s Triviality proof!',
        refutation: 'Lewis’s 1976 Triviality hits *probabilistic conditionals*; the Church–Gödel–Davidson Slingshot hits *sentence reference / correspondence facts*.',
      },
      3: {
        trapName: 'Modal Rigidity Distractor',
        whyTempting: 'Actually *rigidifying* `ιx` is one way modalists analyze descriptions.',
        refutation: 'Neither Barcan nor Kripke’s rigid names drives the Frege–Davidson Slingshot—quite the reverse: treating `ιx(x=a ∧ p)` as a *non-rigid* referential term is what lets `p` and `q` swap!',
      },
    },
  },
  {
    id: 'log-q187',
    number: 187,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Quine’s "Change of Logic, Change of Subject" vs. Priest’s Rebuttal',
    sourceAnchor: 'W. V. O. Quine, Philosophy of Logic (1970, Ch. 6); Graham Priest, Doubt Truth to Be a Liar (2006)',
    stem: 'In *Philosophy of Logic* (1970), W. V. O. Quine argued against deviant/paraconsistent logicians that denying `p, ¬p ⊢ q` merely "changes the subject" by redefining `¬`. What sharpest logical rebuttal do **Graham Priest** and **Susan Haack** give against Quine’s argument?',
    options: [
      'They agree that `¬` is entirely meaningless unless Explosion holds',
      'Quine’s argument **equates meaning-fixing rules with all classical theorems/inferences**: rival physicists debating Newtonian vs. Relativistic *mass* share enough operational core (reference + partial inferential overlap—e.g., `LP` agrees 100% with classical truth tables on `{T, F}`, keeping `¬T=F, ¬F=T`, LNC, and De Morgan!) to *genuinely disagree* about `p, ¬p ⊢ q` without talking past each other!',
      'They reply that non-classical logicians accept Explosion whenever `p` is true',
      'They show Quine personally endorsed Intuitionistic Logic over Classical Logic in 1970',
    ],
    correctIndex: 1,
    correctExplanation:
      'Quine’s 1970 challenge ("Here is the deviant logician’s predicament: when he tries to deny the doctrine, he only changes the subject") rests on a **hyper-inferentialist fallacy**: assuming *every* valid inference of classical logic constitutes the meaning of `¬` and `∨`. By that standard, Einstein couldn’t refute Newton about *simultaneity* without "changing the subject"! As Haack (*Deviant Logic*, 1974) and Priest reply, Classical and `LP`/`IPC` logicians share truth conditions on classical/decidable cases, syntax, and core rules—so they genuinely argue over *which consequence relation governs negation*, not merely inventing homonyms!',
    teachingTakeaway:
      'Quine’s trap: "Change a rule for `¬` ⇒ you aren’t talking about `¬` anymore!" Rebuttal: **Meaning ≠ full classical theoremhood** (just as Einstein didn’t "change the subject" from Newton on mass)!',
    distractorAnalysis: {
      0: {
        trapName: 'Surrender Error',
        whyTempting: 'Hardline classical position.',
        refutation: 'Haack and Priest emphatically *reject* Quine’s claim that deviating from classical rules strips negation of shared meaning.',
      },
      2: {
        trapName: 'Paraconsistent Contradiction',
        whyTempting: 'None.',
        refutation: 'Priest rejects Explosion (`p, ¬p ⊢ q`) unconditionally—never conceding it on true/glutty contradictions.',
      },
      3: {
        trapName: 'Quine Historical Myth',
        whyTempting: 'Quine *did* advocate holistic revision in 1951 ("Two Dogmas").',
        refutation: 'In *Philosophy of Logic* (1970), Quine argued *conservatively* in favor of classical FOL (via "maxim of minimum mutilation" and "change of subject")—the exact tension anti-exceptionalists note!',
      },
    },
  },
  // EXPERT (Q188–Q200)
  {
    id: 'log-q188',
    number: 188,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Vaught’s "Never Two" Theorem (Countable Model Spectrum)',
    sourceAnchor: 'Robert L. Vaught, "Denumerable Models of Complete Theories" (1961)',
    stem: 'What extraordinary structural constraint does **Vaught’s "Never Two" Theorem** (`I(T, ℵ₀) ≠ 2`) impose on the number of non-isomorphic countable models of any **complete** countable first-order theory `T`?',
    options: [
      'A complete countable theory `T` can have `1`, `2`, `3`, …, or `2^ℵ₀` countable models, except `0`',
      'A complete countable theory `T` can have `1`, `3`, `4`, …, `ℵ₀`, or `2^ℵ₀` non-isomorphic countable models—but **NEVER exactly 2** (because if `T` isn’t `ℵ₀`-categorical, it has a non-isolated `n`-type realized in a second model, and combining `2` realizations or nesting prime models produces a **3rd** non-isomorphic countable model!)',
      'Every complete countable theory has either `1` or `2^ℵ₀` countable models (no finite number `≥ 2` exists)',
      'Vaught’s Theorem holds only for incomplete theories with finite domains',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of Ehrenfeucht’s famous 3-model example (`DLO` + increasing constants `c₀ < c₁ < c₂ < …`!): its 3 countable models occur when `lim cₙ` (1) has no upper limit, (2) approaches a gap without a limit element, or (3) attains a specific limit element! Could we stop at **2**? Vaught (1961) proved **impossible**: if `I(T, ℵ₀) > 1`, by Ryll-Nardzewski `T` must have a non-isolated type `p(x̄)`. Take the **prime model `M₀`** (omitting `p`), then take a model `M₁` realizing `p` (`ā ⊨ p`) and construct the prime model *over `M₁(ā)`*. Since `T` isn’t `ℵ₀`-categorical yet has a non-principal type, `M₁(ā)` must realize *another* instance or non-isolated extension—yielding at least **3** distinct countable models! (Notice Vaught’s Conjecture asks whether `I(T, ℵ₀)` can ever sit strictly between `ℵ₀` and `2^ℵ₀` under ¬CH.)',
    teachingTakeaway:
      'Possible countable model counts `I(T, ℵ₀)` of a complete countable theory: **`1, 3, 4, 5, …, ℵ₀, 2^ℵ₀`**—**NEVER 2** (Vaught’s "Never-2 Theorem")!',
    distractorAnalysis: {
      0: {
        trapName: 'Linear Spectrum Illusion',
        whyTempting: 'Assume all positive integers work.',
        refutation: 'While Ehrenfeucht constructed theories with `3, 4, 5, …` countable models, `2` is mathematically impossible for any complete countable theory!',
      },
      2: {
        trapName: 'Ehrenfeucht Overshoot',
        whyTempting: 'Thinks `1` vs. infinite are the only options.',
        refutation: 'Ehrenfeucht exhibited complete countable theories with `I(T, ℵ₀) = n` for *every* finite `n ≥ 3` (`DLO` + `n − 2` rays/constants)!',
      },
      3: {
        trapName: 'Precondition Swap',
        whyTempting: 'Incomplete theories easily have 2 models (`T = {φ ∨ ψ}`).',
        refutation: 'Precisely because incomplete theories CAN have 2 models (`DLO ∨ (2-element set)`), **completeness** is the essential hypothesis of Vaught’s theorem!',
      },
    },
  },
  {
    id: 'log-q189',
    number: 189,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Morley’s Categoricity Theorem (Łoś’s Conjecture)',
    sourceAnchor: 'Michael Morley, "Categoricity in Power" (TAMS, 1965)',
    stem: 'What sweeping model-theoretic dichotomy did **Michael Morley’s Categoricity Theorem** (1965, settling Łoś’s Conjecture and launching modern stability theory) prove for any countable first-order theory `T`?',
    options: [
      'If `T` is categorical in **ONE** uncountable cardinal `κ ≥ ℵ₁`, then `T` is categorical in **EVERY** uncountable cardinal `λ ≥ ℵ₁`!',
      'If `T` is categorical in `ℵ₁`, it must also be categorical in `ℵ₀`',
      'If `T` is `ℵ₀`-categorical, then `T` must be categorical in `ℵ₁` as well',
      'No countable theory with infinite models can ever be categorical in `ℵ₁`',
    ],
    correctIndex: 0,
    correctExplanation:
      'Compare `ℵ₀` with uncountable `κ`! `DLO` is categorical at `ℵ₀` yet NOT at `ℵ₁`. `ACF₀` is NOT categorical at `ℵ₀` yet IS categorical at `ℵ₁, ℵ₂, …`. Jerzy Łoś conjectured—and Michael Morley proved in a landmark 1965 paper (creating `ω`-stability, Morley rank, and prime/saturated models)—that **all uncountable cardinals lock together**: `T` is either categorical in **every** `κ ≥ ℵ₁` (like `ACF₀`), or in **none** (like `DLO`, `PA`, `ZFC`)! Saharon Shelah later generalized this to uncountable languages and built Classification Theory!',
    teachingTakeaway:
      '**Morley’s Theorem**: Categoricity at `ℵ₀` is independent, yet **all uncountable cardinals `κ ≥ ℵ₁` stand or fall together** (`ℵ₁`-categorical ⇔ `κ`-categorical for all `κ ≥ ℵ₁`)!',
    distractorAnalysis: {
      1: {
        trapName: 'ACF₀ Refutation',
        whyTempting: 'Thinks `ℵ₀` links upward/downward.',
        refutation: '`ACF₀` is `ℵ₁`-categorical (and `κ`-categorical for all uncountable `κ`), yet has `ℵ₀` non-isomorphic countable models (`ℚ̄, ℚ̄(π), …`)!',
      },
      2: {
        trapName: 'DLO Refutation',
        whyTempting: 'Reverses Morley’s direction.',
        refutation: '`DLO` is `ℵ₀`-categorical (Cantor’s back-and-forth), yet has `2^ℵ₁` non-isomorphic models of size `ℵ₁`!',
      },
      3: {
        trapName: 'Löwenheim–Skolem Over-Reading',
        whyTempting: 'Upward LS produces models at `ℵ₁`, `ℵ₂`, …',
        refutation: 'Having models *at* `ℵ₁` doesn’t mean having *multiple non-isomorphic* models at `ℵ₁`—`ACF₀` has a *unique* model up to isomorphism at every `κ ≥ ℵ₁`!',
      },
    },
  },
  {
    id: 'log-q190',
    number: 190,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Actualist QML & Kripke’s Varying-Domain Completeness',
    sourceAnchor: 'Saul Kripke, "Semantical Considerations on Modal Logic" (1963); Robert Adams (1981)',
    stem: 'In **actualist Quantified Modal Logic** (`QML` with varying domains `D(w)` and NO cross-world merely possible individuals in `D(w)`), why did Saul Kripke (1963) formulate **free universal instantiation / universal closure axioms** without constants, avoiding both the Barcan Formula and Williamson’s Possibilist Necessitism?',
    options: [
      'Because Kripke required `∀x` at world `w` to quantify strictly over `D(w)` (actuals at `w`) and banned substituting free variables unless closed universally or guarded by existence—preserving `¬(∀x □Fx → □∀x Fx)` while evaluating open claims like `□Fx` at `v` even when `x ∉ D(v)`!',
      'Because Kripke’s 1963 semantics assumes `D(w) = D(v)` (constant domains) so every possible individual necessarily exists',
      'Because actualism proves `□∃x(x = a)` holds for every contingent object `a`',
      'Because actualist QML validates the Converse Barcan Formula (`□∀x Fx → ∀x □Fx`)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think of the core tension in QML! If `a` exists at `w` (`a ∈ D(w)`) and fails to exist at `v` (`a ∉ D(v)`), how do you even *evaluate* `w ⊨ ◇¬∃y(y = a)` ("`a` might not have existed")? Kripke (1963) keeps a total outer union `U = ⋃_w D(w)` *in the model-theoretic background* so assignments can still track `a` at `v` as `∉ D(v)` (making `∃y(y = a)` **false** at `v`!), while restricting the *object-language quantifier* `∀x` at `w` strictly to `D(w)` and requiring free logic / closed axiom schemata (`∀x φ(x) → φ(y)` only when guarded, or replacing `⊢ φ(x)` with `⊢ ∀x φ(x)`!). That blocks both Barcan and Converse Barcan cleanly!',
    teachingTakeaway:
      'Kripke’s 1963 Actualist QML: `∀x` quantifies over **world-local `D(w)`** only, yet outer assignments track absent objects at `v` as `∉ D(v)`—defeating both BF and CBF without Necessitism!',
    distractorAnalysis: {
      1: {
        trapName: 'Williamson Necessitism Swap',
        whyTempting: 'Timothy Williamson (2013) *does* defend constant domains (`□∀x □∃y(y=x)`).',
        refutation: 'Constant domains (`D(w) = D(v)`) characterize *Possibilist/Necessitist* QML (Barcan + Converse Barcan), NOT Kripke’s 1963 actualist varying-domain semantics!',
      },
      2: {
        trapName: 'Contingency Denial',
        whyTempting: 'Holds in Necessitism (`NNE`).',
        refutation: 'Actualists preserve contingent existence (`∃x ◇¬∃y(y=x)`), rejecting `□∃x(x=a)` for contingent humans or tables.',
      },
      3: {
        trapName: 'CBF Collapse Error',
        whyTempting: 'If you keep classical `⊢ ∀x φ → φ` + Necessitation `⊢ □(∀x φ → φ)` + K, CBF *does* sneak back in!',
        refutation: 'Kripke famously avoided CBF precisely by **restricting standard Universal Instantiation / Free rules** so `□(∀x Fx → Fy)` isn’t an axiom without `E!y`!',
      },
    },
  },
  {
    id: 'log-q191',
    number: 191,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Sahlqvist Formula Syntactic Grammar & Algorithm',
    sourceAnchor: 'Henrik Sahlqvist (1975); Patrick Blackburn, Maarten de Rijke & Yde Venema, Modal Logic (Ch. 3.6)',
    stem: 'Which syntactic condition defines a **Sahlqvist implication** `A → B` (guaranteeing BOTH first-order frame correspondence AND Kripke canonical completeness)?',
    options: [
      '`A` must contain zero boxes `□`, and `B` must contain zero diamonds `◇`',
      '`B` is **positive** (only `∧, ∨, □, ◇` over unnegated atoms), while `A` is built using `∧, ∨, ◇`, and **boxed atoms** `□^k p`—never allowing an existential `◇` inside the scope of a `□` over a positive atom, nor `∨` inside `□` (`□(p ∨ q)`)!',
      'Every modal formula containing at most two variables is a Sahlqvist formula',
      '`A` and `B` must both be negative formulas containing only `¬` and `□`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Why does **McKinsey’s Axiom** (`□◇p → ◇□p`) fail to be Sahlqvist (and fail first-order frame correspondence!)? Look at its antecedent `□◇p`: it nests **`◇` inside `□`** over a positive atom `p`! Similarly, **Löb’s Axiom** (`□(□p → p) → □p`, written `□(¬□p ∨ p) → □p`) puts **`∨` inside `□`** over mixed/positive `p`—neither is Sahlqvist, and both fail first-order definability! By contrast, Sahlqvist antecedents permit `□` *directly on atoms* (`□^k p`), negative formulas, `∧`, `∨`, and `◇`, letting the **Sahlqvist–van Benthem algorithm** eliminate second-order set quantification (`∀P`) via minimal valuations!',
    teachingTakeaway:
      'Sahlqvist antecedent (`A → B`, `B` positive): allows `□^k p` (boxed atoms), `◇`, `∧`, `∨`, and negative pieces—**forbids `□◇p` (McKinsey) and `□(¬□p ∨ p)` (Löb)**!',
    distractorAnalysis: {
      0: {
        trapName: 'Too Narrow Grammar',
        whyTempting: 'Sahlqvist excludes `□◇p`.',
        refutation: 'Sahlqvist explicitly *allows* `□^k p` in the antecedent (like Axiom T `□p → p`, Axiom 4 `□p → □□p`, Axiom 5 `◇p → □◇p`) and `◇` in the consequent!',
      },
      2: {
        trapName: 'Variable-Count Myth',
        whyTempting: 'McKinsey has 1 variable.',
        refutation: 'McKinsey’s axiom `□◇p → ◇□p` and Löb’s axiom `□(□p → p) → □p` use **only ONE variable (`p`)** and BOTH fail Sahlqvist and first-order correspondence!',
      },
      3: {
        trapName: 'Polarity Inversion',
        whyTempting: 'Positive/negative signs are tricky.',
        refutation: 'Consequent `B` must be **positive** (no `¬` on atoms once pushed in); putting `¬` across `B` without flipping back breaks Sahlqvist polarity.',
      },
    },
  },
  {
    id: 'log-q192',
    number: 192,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Paris–Harrington Theorem (Natural Mathematical Independence in PA)',
    sourceAnchor: 'Jeff Paris & Leo Harrington, "A Mathematical Incompleteness in Peano Arithmetic" (1977)',
    stem: 'How did the **Paris–Harrington Theorem** (1977) achieve a historic breakthrough beyond Gödel’s 1931 coded sentence `G_PA`?',
    options: [
      'It proved that the Finite Ramsey Theorem itself is unprovable in Peano Arithmetic',
      'By adding a single natural constraint to Finite Ramsey Theory—that the monochromatic subset `Y` must be **relatively large** (`|Y| ≥ min(Y)`)—Paris and Harrington exhibited a **purely combinatorial, uncoded true `Π₂` theorem** of finite mathematics that **entails `Con(PA)`** and is therefore **unprovable in PA**!',
      'It proved Peano Arithmetic cannot formalize elementary number theory without ZFC’s Axiom of Choice',
      'It refuted Gentzen’s `ε₀` ordinal consistency proof by showing `PA` proves induction past `ε₀`',
    ],
    correctIndex: 1,
    correctExplanation:
      'For 46 years after Gödel (1931), mathematicians asked: "Sure, Gödel’s metamathematical `G_PA` is unprovable, but does PA miss any *ordinary, non-coded* finite math theorem?" **Paris & Harrington (1977)** answered YES! Standard Finite Ramsey (`R_k^n(m)`) is provable in PA (`PRA` + induction). Simply add `|Y| ≥ min(Y)` ("the size of the homogeneous set `Y` is at least its smallest element"—still proved true in 5 lines from *Infinite* Ramsey + Compactness!). Yet the threshold function `PH(n)` grows *faster than every PA-provably-total recursive function* (matching Hardy `H_{ε₀}`!), proving `PH ⇒ Con(PA)`—so **`PA ⊬ PH`**!',
    teachingTakeaway:
      'Paris–Harrington (`|Y| ≥ min(Y)` Finite Ramsey) = first *purely mathematical*, non-Gödel-coded true sentence of `ℕ` **unprovable in PA** (it outgrows `ε₀` and proves `Con(PA)`)!',
    distractorAnalysis: {
      0: {
        trapName: 'Vanilla Ramsey Error',
        whyTempting: 'Standard Finite Ramsey is similar.',
        refutation: 'Standard Finite Ramsey *IS* provable inside PA (even in primitive recursive fragments); the `|Y| ≥ min(Y)` ("relatively large") condition is the magic turbocharger!',
      },
      2: {
        trapName: 'ZFC Overreach',
        whyTempting: 'Infinite Ramsey uses Weak König’s Lemma / AC_ω on trees, Wait—PH is proved by Infinite Ramsey in `ACA₀` / `Z₂`!',
        refutation: 'Paris–Harrington (`PH`) is proved directly in `PA + Transfinite Induction(ε₀)` (or in `Z₂` via Infinite Ramsey) without needing full ZFC Axiom of Choice; elementary combinatorics does not require full ZFC Choice.',
      },
      3: {
        trapName: 'Gentzen Inversion',
        whyTempting: 'Both use `ε₀`.',
        refutation: 'Paris–Harrington *confirms* Gentzen’s `ε₀` boundary—its threshold function literally matches the `ε₀` fast-growing hierarchy!',
      },
    },
  },
  {
    id: 'log-q193',
    number: 193,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Friedman’s Finite Kruskal Theorem & Impredicative Ordinals',
    sourceAnchor: 'Harvey Friedman (1981); Stephen Simpson, "Nonprovability of Certain Combinatorial Properties of Finite Trees" (1985)',
    stem: 'Even `PA + Con(PA)`—indeed even predicative second-order arithmetic `ATR₀` up to the Feferman–Schütte ordinal `Γ₀`—is dwarfed by which finite combinatorial theorem miniaturized by **Harvey Friedman**?',
    options: [
      'The Pigeonhole Principle for finite functions',
      'Friedman’s **Finite Miniaturization of Kruskal’s Tree Theorem** (for any `k`, there is `N` such that any sequence of finite trees `T₁, …, T_N` with `|Tᵢ| ≤ k + i` admits an inf-preserving homeomorphic embedding `Tᵢ ↪ Tⱼ` for `i < j`)—a true finite `Π₂` theorem **unprovable even in `ATR₀`** (`> Γ₀`, way beyond `PA`!)',
      'Goodstein’s sequence theorem, which exceeds ZFC set theory',
      'Presburger’s quantifier-elimination theorem for `(ℕ, +)`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of the calibration ladder of ordinal analysis! Goodstein’s theorem and Paris–Harrington sit right at **`ε₀`** (the proof-theoretic ordinal of **PA**). Joseph Kruskal’s infinite Tree Theorem proved finite trees are well-quasi-ordered under topological embedding; Harvey Friedman miniaturized it into a purely *finite* statement (`|Tᵢ| ≤ k + i`) whose `N(k)` grows insanely faster than Goodstein’s function! Stephen Simpson proved finite Kruskal is unprovable not merely in PA (`ε₀`), not merely in predicative arithmetic (`Γ₀`), but requires **impredicative `Π¹₁`-comprehension** (`ϑ(Ω^ω)` small Veblen ordinal)!',
    teachingTakeaway:
      'Ordinal strength ladder of true finite `Π₂` theorems: **PA** fails at `ε₀` (Goodstein / Paris–Harrington); **Predicative math (`ATR₀`, `Γ₀`)** fails at **Friedman’s Finite Kruskal**!',
    distractorAnalysis: {
      0: {
        trapName: 'Pigeonhole Weakness',
        whyTempting: 'Pigeonhole is famous in bounded arithmetic.',
        refutation: 'Standard Pigeonhole (`PHP`) is provable in tiny fragments of PA (even `IΔ₀ + Exp`, and weak fragments!).',
      },
      2: {
        trapName: 'Goodstein Over-Estimation',
        whyTempting: 'Goodstein is astonishingly fast-growing.',
        refutation: 'Goodstein’s theorem matches **`ε₀`** (`PA`’s ceiling), so it IS easily provable in `ACA₀` / `ATR₀` / second-order arithmetic—far below **ZFC**!',
      },
      3: {
        trapName: 'Presburger Collapse',
        whyTempting: 'None.',
        refutation: 'Presburger Arithmetic is decidable and proves almost nothing combinatorial.',
      },
    },
  },
  {
    id: 'log-q194',
    number: 194,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Urquhart’s Undecidability of Propositional Relevance Logics R, E, T',
    sourceAnchor: 'Alasdair Urquhart, "The Undecidability of Entailment and Relevant Implication" (JSL, 1984)',
    stem: 'What astonishing structural contrast did **Alasdair Urquhart (1984)** discover about propositional **Relevance Logics `R`, `E`, and `T`** compared to Classical (`CPC`), Intuitionistic (`IPC`), and `S4`/`S5` propositional logics?',
    options: [
      'Propositional `R`, `E`, and `T` are **decidable in polynomial time** via 4-valued FDE truth tables',
      'Even at the pure **propositional** level (no quantifiers!), theoremhood in `R`, `E`, and `T` is **UNDECIDABLE**—caused by the interaction of **Contraction (`(A → (A → B)) → (A → B)`)** and **Conjunction–Disjunction Distribution (`A ∧ (B ∨ C) → (A ∧ B) ∨ (A ∧ C)`)**, which lets projective/modular geometric word problems encode inside propositional `R`! (Dropping Distribution yields decidable `LR`!)',
      'Propositional `R` is undecidable ONLY when Universal Quantifiers `∀` are added',
      'Urquhart proved `R` is inconsistent (`⊢_R p ∧ ¬p`)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Until 1984, logicians routinely expected pure propositional logics (`CPC`, `IPC`, `K`, `S4`, `S5`, `GL`, `LP`, `FDE`) to be decidable! Then Alasdair Urquhart dropped a bombshell: pure propositional **`R`, `E`, and `T` are UNDECIDABLE**! Why? Unlike `IPC` (which has Kripke’s finite model property), `R`’s De Morgan monoids encode **modular lattices / projective spaces** via Distribution (`∧` over `∨`) + Contraction, embedding the undecidable word problem for semigroups/modular lattices straight into propositional `R`! Drop Distribution (giving **Linear-style `LR`** / `RW` without contraction) and decidability returns immediately (Meyer / Kripke’s lemma)!',
    teachingTakeaway:
      'Pure **propositional `R, E, T` are UNDECIDABLE** (Urquhart 1984)! **Distribution (`∧/∨`) + Contraction** together encode unsolvable word problems—dropping either restores decidability!',
    distractorAnalysis: {
      0: {
        trapName: 'FDE Assimilation Error',
        whyTempting: 'FDE is the 4-valued first-degree fragment of `R` and `E`!',
        refutation: 'Only the *first-degree* (unnested `→`) fragment **`FDE` is decidable** via 4 values; once nested `→` interacts with Distribution + Contraction in full `R, E, T`, decidability breaks!',
      },
      2: {
        trapName: 'Quantifier Carryover',
        whyTempting: 'Classical logic becomes undecidable only at FOL.',
        refutation: 'Urquhart’s celebrated 1984 result applies strictly to **pure propositional** `R, E, T` with zero quantifiers!',
      },
      3: {
        trapName: 'Inconsistency Confusion',
        whyTempting: 'Conflates undecidability with inconsistency.',
        refutation: '`R, E, T` are 100% consistent (indeed *paraconsistent* and *subclassical*)—undecidable means no algorithm halts on every non-theorem!',
      },
    },
  },
  {
    id: 'log-q195',
    number: 195,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'The Substructural Logic Hierarchy (Structural Rules Map)',
    sourceAnchor: 'Greg Restall, An Introduction to Substructural Logics (2000)',
    stem: 'In Gentzen-style structural bookkeeping over antecedent sequences `Γ ⊢ A`, which matching correctly pairs each **substructural logic** with the structural rule(s) it **retains or drops** among **Exchange** (order independence), **Weakening** (free extra premises), and **Contraction** (reusing premises)?',
    options: [
      'Linear Logic drops Exchange; Relevance Logic drops Weakening AND Contraction; Lambek Calculus retains all three',
      '**Lambek Calculus** (categorial grammar) drops **ALL three** (order, multiplicity, and relevance matter!); **Linear Logic (`LL`)** keeps **Exchange** while dropping **Weakening & Contraction**; **Affine Logic (`BCK`)** keeps **Exchange & Weakening** while dropping **Contraction**; **Relevance Logic (`R`)** keeps **Exchange & Contraction** while dropping **Weakening**!',
      'Affine Logic drops Weakening and keeps Contraction; Relevance Logic keeps Weakening and drops Contraction',
      'Classical Logic (`LK`) and Intuitionistic Logic (`LJ`) drop Exchange while keeping Weakening and Contraction',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of Greg Restall’s 3-axis structural cube! (1) **Lambek Calculus** (linguistics: `"John loves Mary"` ≠ `"Mary loves John"`!) drops **Exchange** (word order matters!), **Weakening**, and **Contraction**. (2) **Linear Logic (`LL`)** adds **Exchange** back (comma order doesn’t matter), keeping resource count exact (**no Weakening, no Contraction**). (3) **Affine Logic (`BCK`)** restores **Weakening** ("you may throw away unused tokens") while banning **Contraction** (blocking Curry’s paradox!). (4) **Relevance Logic (`R`)** restores **Contraction** ("you may reuse premises") while banning **Weakening** ("you cannot ignore irrelevant premises!")!',
    teachingTakeaway:
      'Structural Hierarchy: **Lambek** (none) → **Linear** (`+Exchange`) → **Affine** (`+Weakening`, no Curry!) vs. **Relevant** (`+Contraction`, no Weakening!) → **Classical/Intuitionistic** (all three!).',
    distractorAnalysis: {
      0: {
        trapName: 'Linear vs. Lambek Permutation',
        whyTempting: 'Lambek is sometimes called "non-commutative linear logic."',
        refutation: 'Standard Girard **Linear Logic** *keeps* Exchange (`A ⊗ B ⊢ B ⊗ A`); it is the **Lambek Calculus** (and non-commutative LL) that drops Exchange!',
      },
      2: {
        trapName: 'Affine vs. Relevant Swap',
        whyTempting: 'Easy to confuse which drops Weakening vs. Contraction.',
        refutation: '**Affine (`BCK`: `A → (B → A)`)** keeps Weakening and drops Contraction (`W` without `C`); **Relevant (`R`: `(A→(A→B))→(A→B)`)** keeps Contraction and drops Weakening (`C` without `W`)!',
      },
      3: {
        trapName: 'LK/LJ Error',
        whyTempting: '`LJ` restricts the *right-hand* succedent (`≤ 1` formula)!',
        refutation: 'Both `LK` and `LJ` retain **all three** left-hand structural rules (Exchange, Weakening, Contraction); `LJ` differs via its *single-formula right-hand side*!',
      },
    },
  },
  {
    id: 'log-q196',
    number: 196,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Kripke’s Transfinite Fixed-Point Ordinal (`κ₁^CK`) & Minimal vs. Intrinsic Fixed Points',
    sourceAnchor: 'Saul Kripke, "Outline of a Theory of Truth" (Journal of Philosophy, 1975)',
    stem: 'In Kripke’s transfinite monotone construction of the minimal fixed point `I_α` (`I₀ = (∅, ∅)` over Strong Kleene `K₃`) for arithmetic plus truth predicate `Tr`, at which ordinal does the sequence stabilize—and why is the **minimal fixed point** (`I_{κ₁^CK}`) *smaller* than the **intrinsic fixed point**?',
    options: [
      'It stabilizes at finite stage `ω`, because every grounded sentence has finite syntactic depth',
      'It stabilizes at **`ω₁^CK`** (the **Church–Kleene ordinal**, the first non-recursive ordinal—requiring transfinite stages past `ω` for universally quantified grounded sentences like `"All sentences written in Book X are true"`!), leaving the minimal fixed point **`Π¹₁`-complete** (not arithmetical!) while the **largest intrinsic fixed point** additionally includes *ungrounded-yet-consistent* truths like `"τ ∨ ¬τ"` (`Tr(⌜τ ∨ ¬τ⌝)` where `τ` is the Truth-Teller)!',
      'It never reaches a fixed point at any ordinal because Strong Kleene `K₃` is non-monotone',
      'Every intrinsic fixed point assigns `True` to the Liar sentence `λ`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Why does Kripke’s jump operator `Φ(S)` need transfinite ordinals past `ω`? Because an arithmetic universal claim `"∀n ∈ B: Tr(n)"` can hold over infinitely many sentences of *unbounded finite truth-depths* `0, 1, 2, …`, becoming true ONLY at limit ordinal `ω`—and nesting quantifiers pushes closure all the way to **`ω₁^CK`** (the supremum of recursive ordinals, making the minimal grounded extension **`Π¹₁`-complete**, strictly non-arithmetical!). Furthermore, Kripke defines **intrinsic** sentences (never flipping value across *any* consistent fixed point): `τ ∨ ¬τ` ("Truth-Teller or its negation") is True in *every* maximal fixed point (hence intrinsically true!), even though it stays gappy in the minimal grounded fixed point!',
    teachingTakeaway:
      'Kripke’s minimal fixed point stabilizes at **`ω₁^CK`** (**`Π¹₁`-complete**!), yet leaves `τ ∨ ¬τ` gappy—making the **largest intrinsic fixed point** strictly larger than the grounded one!',
    distractorAnalysis: {
      0: {
        trapName: 'Finite-Depth Illusion',
        whyTempting: 'Every single T-biconditional unwraps finitely.',
        refutation: 'Quantifying `∀n Tr(⌜Sₙ⌝)` over an infinite sequence of grounded sentences of depth `n` forces waiting until **limit ordinal `ω`** and beyond (`ω₁^CK`)!',
      },
      2: {
        trapName: 'Monotonicity Error',
        whyTempting: 'Supervaluation (some variants) or exclusion negation breaks monotonicity.',
        refutation: 'Strong Kleene (`K₃`) IS **monotone** on the information ordering (`∅ ≺ T`, `∅ ≺ F`), which by Knaster–Tarski/Turing–Kleene *guarantees* fixed points exist!',
      },
      3: {
        trapName: 'Liar Consistency Error',
        whyTempting: 'Confuses Truth-Teller `τ` with Liar `λ`.',
        refutation: 'The Liar `λ` CANNOT receive `True` or `False` in *any* Kripke fixed point—only ungrounded *consistent* claims like `τ` or `τ ∨ ¬τ` vary across fixed points.',
      },
    },
  },
  {
    id: 'log-q197',
    number: 197,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Williamson’s Epistemicism & Margin-for-Error Principles',
    sourceAnchor: 'Timothy Williamson, Vagueness (1994, Ch. 7–8)',
    stem: 'In Timothy Williamson’s **Epistemicism**, every vague predicate like `Thin(n)` has a razor-sharp classical cutoff `k`—yet **no one can ever know** where `k` sits. How does Williamson’s formal **Margin-for-Error Principle** explain *both* why we cannot know the cutoff AND why the Sorites premise (`∀n(Knows(Thin(n)) → Knows(Thin(n−1)))`) fails without denying Classical Logic?',
    options: [
      'Because knowledge requires **safety / reliability** (`K(P(n)) ⇒ P(n + 1) ∧ P(n − 1)`): knowing `Thin` holds at `n` requires `Thin` to hold across a small perceptual/conceptual margin around `n`, so near the hidden sharp cutoff `k`, **`Thin(k)` is TRUE yet `¬Knows(Thin(k))`**—preventing anyone from locating `k` even while preserving `∃n(Thin(n) ∧ ¬Thin(n−1))`!',
      'Because Epistemicism rejects Classical Bivalence (`P ∨ ¬P`) at borderline cases',
      'Because Margin-for-Error validates `Kφ → KKφ` (Axiom 4) at every borderline grain',
      'Because Epistemicism holds vague words have no referent whatsoever in reality',
    ],
    correctIndex: 0,
    correctExplanation:
      'Think about why Epistemicism isn’t "magic": how could meaning fix a hidden cutoff we can’t find? Williamson answers: supervenience on overall community linguistic usage *does* fix a sharp semantic boundary `k`, yet our perceptual and conceptual discrimination has finite resolution (you can’t tell `k` from `k + 1` hairs!). By Williamson’s **Margin-for-Error Principle** (`K(Fn) → Fn+1`), if you *knew* `Thin(k)` right next to `¬Thin(k+1)`, you’d be lucky rather than reliable—so **`K(Thin(n))` drops to false well before `k`**, creating a **known zone (`n ≪ k`)**, an **ignorance gap around `k`** (`Thin(k) ∧ ¬K Thin(k)`), and an iterated breakdown of `KK` (Axiom 4 fails for vague knowledge)!',
    teachingTakeaway:
      'Williamson’s Epistemicism = **Classical Bivalence** (`∃` sharp `k`) + **Margin for Error (`K Fn → Fn±1`)**: near `k`, **`Fn` is true yet unknowable**, breaking `KK` (`⊬ Kφ → KKφ`)!',
    distractorAnalysis: {
      1: {
        trapName: 'Paracomplete Misreading',
        whyTempting: 'Most Sorites theories modify classical logic.',
        refutation: 'Williamson’s defining claim is keeping **100% Classical Logic and Bivalence** intact; vagueness is strictly *irreducible ignorance*!',
      },
      2: {
        trapName: 'KK Preservation Myth',
        whyTempting: 'S4/S5 epistemic logic keeps `KK`.',
        refutation: 'Repeating Margin-for-Error (`Kφ →` shifted true, `KKφ →` double-shifted true) famously **refutes Axiom 4 (`Kφ → KKφ`)** across Sorites chains—if `KK` held, safety would iterate all the way to `⊥`!',
      },
      3: {
        trapName: 'Nihilist Misattribution',
        whyTempting: 'Unger’s semantic nihilism says nothing is bald/a heap.',
        refutation: 'Williamson insists vague terms refer to sharp classical extensions fixed by community usage—never vacuous nihilism.',
      },
    },
  },
  {
    id: 'log-q198',
    number: 198,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Navya-Nyāya Vyadhikaraṇa-dharmāvacchinnābhāva Rejection',
    sourceAnchor: 'Gaṅgeśa, Tattvacintāmaṇi (Vyadhikaraṇa-dharmāvacchinnābhāva-khaṇḍana)',
    stem: 'Before settling on *Siddhāntalakṣaṇa*, why did Gaṅgeśa reject the clever attempt to rescue negative *vyāpti* on *kevalānvayī* ("The pot is nameable because knowable") by using **`vyadhikaraṇa-dharmāvacchinnābhāva`** (e.g., `"absence of potness as delimited by clothness"`—combining an absence with a *mismatched* limitor)?',
    options: [
      'Because Gaṅgeśa holds **strictly uninstantiated / contradictory hybrid limitors** ("absence of X delimited by incompatible Y-ness," i.e. *vyadhikaraṇa-dharmāvacchinnābhāva*) are *aprasiddha* / **incoherent pseudo-constructs** rather than real Nyāya absences (whereas *Prābhākaras* or later *Navyas* debated them)—so *vyāpti* must stay anchored to *genuine* co-occurring absences!',
      'Because Gaṅgeśa proved that clothness and potness are identical universals',
      'Because Gaṅgeśa rejected *Siddhāntalakṣaṇa* in favor of *vyadhikaraṇa-dharmāvacchinnābhāva*',
      'Because Navya-Nyāya denies that *abhāva* (absence) can have any *pratiyogin* at all',
    ],
    correctIndex: 0,
    correctExplanation:
      'Look at this dazzling episode inside *Tattvacintāmaṇi* (analyzed by Daniel Ingalls and Jonardon Ganeri)! To salvage *Vyāptipañcaka* on *kevalānvayī* (`Nameable` has no normal absence!), some logicians proposed fabricating an *"absence of Nameability-as-delimited-by-Potness"* (`vyadhikaraṇa`: a property *not* co-located with Nameability’s essence, or *"absence of Potness delimited by Clothness"* — universally present everywhere!). **Gaṅgeśa devotes an entire chapter to refuting `vyadhikaraṇa-dharmāvacchinnābhāva`**: an absence’s counterpositiveness *must* be delimited by a property genuinely resident in its counterpositive (`tādātmya`/co-locus)! Otherwise you could manufacture fictitious absences anywhere. Rejecting that shortcut is *why* Gaṅgeśa built his genuinely sound *Siddhāntalakṣaṇa*!',
    teachingTakeaway:
      'Gaṅgeśa bans **"cross-delimited fake absences"** (*vyadhikaraṇa-dharmāvacchinnābhāva*, e.g. "potness-qua-clothness"): limitors must genuinely inhere in the absentee, motivating *Siddhāntalakṣaṇa*!',
    distractorAnalysis: {
      1: {
        trapName: 'Universal Collapse',
        whyTempting: 'Both occur on substances.',
        refutation: 'Potness (*ghaṭatva*) and clothness (*paṭatva*) are distinct, mutually exclusive natural-kind universals (*jāti-saṅkara* forbidden!).',
      },
      2: {
        trapName: 'Authorship Reversal',
        whyTempting: 'Wait—did *Raghunātha Śiromaṇi* later rehabilitate *vyadhikaraṇa-dharmāvacchinnābhāva*?!',
        refutation: '**YES!** Later iconoclast *Raghunātha* (16th c.) actually *accepted* it—whereas **Gaṅgeśa** firmly **rejected** it in *Tattvacintāmaṇi* in favor of *Siddhāntalakṣaṇa*!',
      },
      3: {
        trapName: 'Category Denial Error',
        whyTempting: 'None.',
        refutation: 'Every Navya-Nyāya absence is strictly correlative to a *pratiyogin* (counterpositive).',
      },
    },
  },
  {
    id: 'log-q199',
    number: 199,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Kit Fine’s Truthmaker Semantics vs. Possible-Worlds Intensions',
    sourceAnchor: 'Kit Fine, "Truthmaker Semantics" (2017); "A Theory of Truthmaker Content" (JPL, 2017)',
    stem: 'Why does **Kit Fine’s Exact Truthmaker Semantics**—replacing whole possible worlds with *partial, wholly relevant situations/states* `s` that **exactly verify** `A` (`s ⊩ A`)—solve hyperintensional problems that Stalnaker–Lewis possible-worlds semantics fails on?',
    options: [
      'Because possible-worlds intensions identify **ALL necessary truths** (`2 + 2 = 4` and `Fermat’s Last Theorem`) with the exact same set of all worlds `W` (and collapse `A ∧ (B ∨ ¬B)` into `A`), whereas exact truthmakers distinguish *what wholly makes `A` true*—separating `Snow is white` from `Snow is white ∧ (2+2=4)` and refining counterfactuals & subject-matter containment!',
      'Because Truthmaker Semantics evaluates every statement using fuzzy truth degrees in `[0, 1]`',
      'Because Truthmaker Semantics validates Explosion (`A ∧ ¬A ⊢ B`) by restricting states to maximal consistent worlds',
      'Because Kit Fine forbids disjunctions (`A ∨ B`) from having any exact truthmakers',
    ],
    correctIndex: 0,
    correctExplanation:
      'In classical/Lewisian possible-worlds semantics, a proposition is just a *set of complete possible worlds*. Consequently, `Snow is white` and `Snow is white ∧ (2+2=4)` hold in the **exact same worlds** (`|P| = |P ∧ (2+2=4)|`), forcing `(A ⊃ B)`-style hyperintensional equivalence everywhere! In **Kit Fine’s Exact Truthmaker Semantics** (2017), a state `s` *exactly verifies* `A` only if `s` is **wholly relevant** to `A`: the white-snow state exactly verifies `Snow is white`, NOT `Snow is white ∧ (2+2=4)` (which requires fusing the snow-state with an arithmetic verifier)! That yields crisp logics of **subject matter, analytic containment, imperatives, and counterfactuals**!',
    teachingTakeaway:
      'Possible worlds = *maximal* (blind to irrelevant `∧ (2+2=4)`!); **Exact Truthmakers** = *wholly relevant* partial states (`s ⊩ A`), rescuing **hyperintensional content** & counterfactuals!',
    distractorAnalysis: {
      1: {
        trapName: 'Fuzzy Confusion',
        whyTempting: 'Partial states sound graded.',
        refutation: 'Fine’s state spaces `(S, ⊑)` are algebraic mereological posets of states with exact verification/falsification, NOT `[0, 1]` fuzzy numbers.',
      },
      2: {
        trapName: 'Maximal-World Relapse',
        whyTempting: 'Possible worlds are maximal consistent.',
        refutation: 'The entire point of Truthmaker Semantics is using **non-maximal (partial)** states—and even incompatible states when modeling impossible/paraconsistent contents!',
      },
      3: {
        trapName: 'Disjunction Misreading',
        whyTempting: 'Disjunctions allow choices.',
        refutation: 'In Fine’s semantics, `s ⊩ A ∨ B` iff `s ⊩ A` or `s ⊩ B` (or `s` is a fusion `t ⊔ u` with `t ⊩ A, u ⊩ B` in inclusive truthmaking)—disjunctions neatly inherit their disjuncts’ exact verifiers!',
      },
    },
  },
  {
    id: 'log-q200',
    number: 200,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Gödel’s Speed-Up Theorem (Axiomatic Proof Compression)',
    sourceAnchor: 'Kurt Gödel, "On the Length of Proofs" (1936); Samuel Buss (1994)',
    stem: 'What remarkable quantitative phenomenon did **Kurt Gödel’s 1936 Speed-Up Theorem** prove happens when ascending from an arithmetic theory `T` (e.g., `PA`) to a stronger theory `T′` (such as `PA + Con(PA)` or higher-order arithmetic)?',
    options: [
      'Moving to `T′` makes every theorem’s shortest proof slightly shorter by a constant factor of 2',
      'Even for sentences *already provable inside `T`*, adding stronger consistency/higher-type axioms in `T′` yields **NON-RECURSIVE (super-exponentially unbounded) speed-up**: for *any* computable function `f`, there exist infinitely many `T`-provable sentences `φ` whose shortest `T`-proof is **more than `f(|proof_{T′}(φ)|)` times longer** than their proof in `T′`!',
      'Stronger axioms only prove brand-new `Π₁` statements like `Con(T)` without shortening proofs of existing theorems',
      'Gödel’s Speed-Up Theorem holds only for propositional truth tables',
    ],
    correctIndex: 1,
    correctExplanation:
      'In a short 1936 Vienna note ("Über die Länge von Beweisen"), Gödel proved something extraordinary: extending first-order arithmetic `Sᵢ` to second-order `S_{i+1}` (or `T` to `T + Con(T)` / reflection!) doesn’t just let you prove *new* theorems—it compresses proofs of **already-provable `T`-theorems** by a margin **exceeding ANY computable function `f`**! Why? If proof length expanded only by a computable `f(n)`, you could use `T′`-proofs of length `n` to bound a `T`-proof search up to `f(n)` and indirectly decide `T′`-provability of `T`-sentences like bounded versions of `Con(T)`! (Later rigorously proved via `Con(T)`-coding and Ehrenfeucht–Mycielski!)',
    teachingTakeaway:
      'Stronger axioms (`T + Con(T)` or `SOL`) don’t just unlock *new* truths—they compress **already-provable `T`-theorems** beyond *any* computable speed-up bound (`> f(n)`)!',
    distractorAnalysis: {
      0: {
        trapName: 'Linear Compression Understatement',
        whyTempting: 'Like compiler optimization.',
        refutation: 'The compression isn’t 2x or polynomial or exponential—it outruns **EVERY computable function** `f(n)` (non-recursive speed-up)!',
      },
      2: {
        trapName: 'New-Theorem-Only Illusion',
        whyTempting: 'Gödel’s 1931 theorem focused on *unprovable* sentences.',
        refutation: 'Speed-Up specifically compares proofs of theorems **that `T` ALREADY proves**—yet takes impossibly long to prove without `T′`’s higher-level concepts!',
      },
      3: {
        trapName: 'Propositional Misattribution',
        whyTempting: 'Propositional proof complexity also studies exponential speed-up (Extended Frege vs. Resolution).',
        refutation: 'Gödel’s 1936 theorem establishes *non-recursive* speed-up across arithmetic/higher-order axiomatic tiers `T ⊂ T′`.',
      },
    },
  },
  // =========================================================================
  // SET V: Q201–Q250 (9 Basic, 13 Intermediate, 14 Advanced, 14 Expert)
  // =========================================================================
  // BASIC (Q201–Q209)
  {
    id: 'log-q201',
    number: 201,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Categorical Obversion & Contraposition',
    sourceAnchor: 'Aristotle, Prior Analytics I; Boethius; Irving Copi, Introduction to Logic',
    stem: 'In traditional categorical logic, which immediate inference rule is valid across **ALL FOUR** categorical proposition forms (`A, E, I, O`) without restriction—even on modern Boolean terms?',
    options: [
      'Simple Conversion (swapping `S` and `P` directly)',
      'Full Contraposition (replacing `S` with `non-P` and `P` with `non-S`)',
      '**Obversion** (changing quality—affirmative ↔ negative—and replacing the predicate term `P` with its complement `non-P`, e.g. `"All S are P" ⇔ "No S are non-P"`)',
      'Subalternation (`∀ → ∃` downward across empty subject classes)',
    ],
    correctIndex: 2,
    correctExplanation:
      'Check all four forms under **Obversion**: `A` ("All S are P" ⇔ "No S are non-P"), `E` ("No S are P" ⇔ "All S are non-P"), `I` ("Some S are P" ⇔ "Some S are not non-P"), and `O` ("Some S are not P" ⇔ "Some S are non-P"). Because flipping predicate polarity and proposition quality preserves the exact same FOL formula (`¬¬Px ≡ Px`), Obversion is **unconditionally logically equivalent** for all four (`A, E, I, O`), even when `S` is empty! By contrast, Contraposition is valid only for `A` and `O` (failing `E` and `I`!).',
    teachingTakeaway:
      '**Obversion** works cleanly on **ALL four** (`A, E, I, O`); **Conversion** works on `E, I` (`A` *per accidens* only); **Contraposition** works on `A, O` (`E` *per accidens* only)!',
    distractorAnalysis: {
      0: {
        trapName: 'Universal Conversion Myth',
        whyTempting: 'Works for `E` and `I`.',
        refutation: 'Simple conversion fails for `A` ("All cats are mammals" ⊬ "All mammals are cats") and `O` ("Some animals are not cats" ⊬ "Some cats are not animals").',
      },
      1: {
        trapName: 'Universal Contraposition Error',
        whyTempting: 'Contraposition works for `P → Q` in propositional logic.',
        refutation: 'Full contraposition holds for `A` and `O`, yet FAILS for `I` ("Some non-cats are animals" ⊬ "Some non-animals are cats") and `E`!',
      },
      3: {
        trapName: 'Empty-Class Oversight',
        whyTempting: 'Holds on Aristotle’s Traditional Square with non-empty classes.',
        refutation: 'Without existential import, `"All unicorns are winged"` does NOT entail `"Some unicorns are winged"`.',
      },
    },
  },
  {
    id: 'log-q202',
    number: 202,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Affirming the Consequent vs. Denying the Antecedent',
    sourceAnchor: 'Aristotle, Sophistical Refutations 167b1; Chrysippus',
    stem: 'Consider the argument: *"If it rained (`R`), the street is wet (`W`). It did not rain (`¬R`). Therefore, the street is not wet (`¬W`)."* Which formal fallacy does it commit, and what counterexample refutes it?',
    options: [
      'Affirming the Consequent; refuted when it rained and the street is dry',
      'Modus Tollens; it is actually deductively valid',
      'False Dilemma; refuted when neither `R` nor `W` holds',
      '**Denying the Antecedent** (`P → Q, ¬P ⊬ ¬Q`); refuted when `R = False` and `W = True` (e.g., a street-cleaning truck wet the street without rain)',
    ],
    correctIndex: 3,
    correctExplanation:
      'In classical truth tables, `R → W` evaluates to **TRUE** when `R = False` and `W = True`! So both premises (`R → W` and `¬R`) are true while conclusion `¬W` is false—meaning an alternative sufficient condition (sprinklers, street-washer) can bring about `W` without `R`. Notice the clean symmetry: invalid `P → Q, Q ⊢ P` (**Affirming the Consequent**) and invalid `P → Q, ¬P ⊢ ¬Q` (**Denying the Antecedent**) share the exact same countermodel `P = False, Q = True`!',
    teachingTakeaway:
      'Both conditional fallacies (**Affirming Consequent** and **Denying Antecedent**) die on the **same single truth-table row**: `P = False, Q = True`!',
    distractorAnalysis: {
      0: {
        trapName: 'Consequent/Antecedent Swap',
        whyTempting: 'Both are formal conditional fallacies.',
        refutation: 'Premise 2 asserts `¬R` (negating the *antecedent* `R`), NOT `W` (affirming the consequent)—and `R=T, W=F` falsifies Premise 1 (`R → W`)!',
      },
      1: {
        trapName: 'Modus Tollens Confusion',
        whyTempting: 'Modus Tollens also uses negations.',
        refutation: 'Valid Modus Tollens denies the **consequent** (`R → W, ¬W ⊢ ¬R`); denying the **antecedent** (`¬R`) is invalid!',
      },
      2: {
        trapName: 'Informal Fallacy Mislabel',
        whyTempting: 'Familiar logic textbook phrase.',
        refutation: 'There is no disjunction (`∨`) anywhere in the premises, and `R=F, W=F` actually makes the conclusion `¬W` true rather than serving as a countermodel.',
      },
    },
  },
  {
    id: 'log-q203',
    number: 203,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Conjunctive Normal Form (CNF) Tautology vs. SAT Check',
    sourceAnchor: 'Stephen Cook (1971); John Alan Robinson, Resolution Principle (1965)',
    stem: 'Why do automated SAT solvers and Resolution theorem provers convert formulas into **Conjunctive Normal Form (CNF: `C₁ ∧ C₂ ∧ … ∧ C_m`, where each clause `Cᵢ` is a disjunction of literals)** instead of Disjunctive Normal Form (DNF)?',
    options: [
      'Because every CNF formula has exponentially fewer clauses than any DNF formula without exception',
      'Because checking whether a **CNF formula is a tautology** (`valid`) takes linear/polynomial time (check every clause contains a complementary literal `p` and `¬p`!), and checking **unsatisfiability** aligns directly with clause-by-clause Resolution refutation (`C₁ ∧ … ∧ C_m` fails iff one clause fails)—whereas checking **DNF validity** is coNP-hard!',
      'Because DNF cannot represent negations or implications in classical logic',
      'Because every CNF formula is satisfiable whenever at least one clause is true',
    ],
    correctIndex: 1,
    correctExplanation:
      'Look at the clean **CNF vs. DNF computational duality**! (1) In **DNF** (`D₁ ∨ … ∨ D_k`), testing **satisfiability** is trivial (`O(n)`: check if *any* disjunct lacks `p ∧ ¬p`), whereas testing **validity** (tautology) is **coNP-complete**! (2) In **CNF** (`C₁ ∧ … ∧ C_m`), testing **validity** is trivial (`O(n)`: a conjunction is valid iff *every* clause `Cᵢ` contains some complementary pair `p ∨ ¬p`), whereas **CNF-SAT** is **NP-complete**—and Tseitin transformation converts any circuit to *equisatisfiable* 3-CNF in linear time for CDCL/Resolution solvers!',
    teachingTakeaway:
      'Duality: **DNF** makes *SAT* easy & *Validity* hard; **CNF** makes *Validity* easy (every clause has `p, ¬p`) & *SAT* NP-complete (plus Tseitin linear-size equisatisfiable CNF)!',
    distractorAnalysis: {
      0: {
        trapName: 'Exponential Blowup Oversight',
        whyTempting: 'Solvers prefer CNF.',
        refutation: 'Naive distributive conversion from DNF to CNF can *blow up exponentially* unless fresh Tseitin variables are introduced for equisatisfiability!',
      },
      2: {
        trapName: 'Expressive Deficit Myth',
        whyTempting: 'DNF looks specialized.',
        refutation: 'Both CNF and DNF are 100% truth-functionally complete representations for every Boolean function.',
      },
      3: {
        trapName: 'Conjunction–Disjunction Confusion',
        whyTempting: 'Applies to *DNF* satisfiability!',
        refutation: 'A CNF is a *conjunction* (`∧`) of clauses: making *one* clause true doesn’t satisfy the formula—*ALL* clauses must hold simultaneously!',
      },
    },
  },
  {
    id: 'log-q204',
    number: 204,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Translating "Only A are B" vs. "All A are B"',
    sourceAnchor: 'Standard First-Order Translation Canon; Irving Copi',
    stem: 'Which First-Order Logic formula faithfully captures the English generalization **"Only citizens (`C`) are eligible to vote (`V`)"**?',
    options: [
      '`∀x (Cx → Vx)`',
      '`∃x (Cx ∧ Vx)`',
      '`∀x (Vx → Cx)` (equivalently `∀x (¬Cx → ¬Vx)`)',
      '`∀x (Cx ↔ Vx)`',
    ],
    correctIndex: 2,
    correctExplanation:
      'Beware the notorious `"Only A are B"` vs. `"All A are B"` reversal! `"All citizens can vote"` says `∀x(Cx → Vx)`. Saying **`"Only citizens can vote"`** does NOT mean every citizen (say, infants or felons) can vote—it means *no non-citizen* can vote (`∀x(¬Cx → ¬Vx)`), whose contrapositive is **`∀x (Vx → Cx)`**: *"Everyone eligible to vote is a citizen!"* Combining `"All and only"` yields the biconditional `∀x (Cx ↔ Vx)`.',
    teachingTakeaway:
      '**"All A are B"** = `∀x(Ax → Bx)`; **"Only A are B"** = `∀x(Bx → Ax)` (`"Only"` flips the conditional arrow toward `A` as a *necessary condition*!).',
    distractorAnalysis: {
      0: {
        trapName: 'Arrow Direction Reversal',
        whyTempting: 'Translates word order literally left-to-right.',
        refutation: '`∀x(Cx → Vx)` means *"All citizens are eligible to vote"*—falsified by citizen children or non-voting residents, whereas `"Only citizens"` leaves non-voting citizens completely fine!',
      },
      1: {
        trapName: 'Existential Weakening',
        whyTempting: 'Matches "Some citizens vote."',
        refutation: '`∃x(Cx ∧ Vx)` allows non-citizens to vote too (`Vx ∧ ¬Cx`), violating `"Only"`.',
      },
      3: {
        trapName: 'Biconditional Over-Reading',
        whyTempting: 'Common in casual speech.',
        refutation: '`∀x(Cx ↔ Vx)` means *"ALL AND only citizens are eligible"*—stronger than `"Only"` alone.',
      },
    },
  },
  {
    id: 'log-q205',
    number: 205,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Numerical Quantifiers with Identity ("Exactly One")',
    sourceAnchor: 'Bertrand Russell, "On Denoting" (1905); Richard Jeffrey, Formal Logic',
    stem: 'In First-Order Logic with Identity (`=`), which sentence cleanly formalizes **"There is EXACTLY ONE Martian (`M`)"** (`∃!x Mx`)?',
    options: [
      '`∃x Mx`',
      '`∃x ∀y (Mx ∧ x = y)`',
      '`∀x ∀y ((Mx ∧ My) → x = y)`',
      '`∃x (Mx ∧ ∀y (My → x = y))` (existence of at least one `M` *plus* uniqueness: any `M` equals `x`)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Notice the two halves of **"Exactly one"**: (1) **At least one**: `∃x Mx`, AND (2) **At most one**: `∀y(My → x = y)` ("nobody else besides `x` is `M`"). Option (2) `∀y(My → x = y)` *alone* (`∀x∀y((Mx ∧ My) → x = y)`) expresses **"At most one"**—which evaluates vacuously to TRUE when there are **ZERO** Martians! And `∃x ∀y (Mx ∧ x = y)` asserts that *everything in the entire universe* is identical to that one Martian (`|D| = 1`)!',
    teachingTakeaway:
      '**At least 1**: `∃x Mx`; **At most 1**: `∀x∀y((Mx ∧ My) → x = y)` (true for 0!); **Exactly 1**: `∃x(Mx ∧ ∀y(My → x = y))`.',
    distractorAnalysis: {
      0: {
        trapName: 'Uniqueness Omission',
        whyTempting: 'Necessary condition for `∃!`.',
        refutation: '`∃x Mx` allows two, ten, or infinitely many Martians ("at least one").',
      },
      1: {
        trapName: 'Universe-Collapse Bug',
        whyTempting: 'Puts `∀y` without restricting to `My →`.',
        refutation: '`∃x ∀y (Mx ∧ x = y)` claims *every object in the universe* (Earth, Jupiter, numbers!) equals that single Martian!',
      },
      2: {
        trapName: 'Zero-Witness Oversight',
        whyTempting: 'Captures uniqueness cleanly.',
        refutation: '`∀x∀y((Mx ∧ My) → x = y)` holds vacuously when **zero Martians exist**, capturing *"at most one"*, NOT *"exactly one"*.',
      },
    },
  },
  {
    id: 'log-q206',
    number: 206,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Alethic vs. Epistemic vs. Deontic Readings of "Must" and "May"',
    sourceAnchor: 'Angelika Kratzer (1977/2012); James Garson, Modal Logic for Philosophers',
    stem: 'In English, the modal verb *"must"* in *"John must be home by midnight"* is systematically ambiguous across three modal logics. Which pairing correctly matches the reading to its governing axiom?',
    options: [
      'Alethic obeys only Axiom D (`□p → ◇p`) while Deontic obeys Axiom T (`□p → p`)',
      'Epistemic *"must"* obeys Axiom T (`Kφ → φ`) identically to Deontic *"must"*',
      '**Alethic** (metaphysical/logical necessity) obeys **T (`□p → p`) and S5**; **Deontic** (moral/legal duty: *"ought"*) drops T (`Op ⊬ p`, since duties are broken!) and obeys **D (`Op → Pp`)**; **Epistemic** (evidence-based certainty: *"given the lights are on, John must be home"*) tracks what follows from available evidence, *distinct* from both obligation and metaphysical necessity!',
      'Deontic *"may"* (`Pφ`) entails `φ` in actual fact (`Pφ → φ`)',
    ],
    correctIndex: 2,
    correctExplanation:
      'Same word (`"must"` / `"□"`), three sharply distinct accessibility relations! (1) **Alethic** (`□p`: true across all metaphysically possible worlds): since actual is possible, `□p → p` (**T**) holds! (2) **Deontic** (`Op`: true across all *morally ideal* worlds): the actual world isn’t always ideal, so `Op → p` FAILS (`T` drops to **D**: obligations don’t contradict each other, `Op → ¬O¬p`)! (3) **Epistemic** (`□_e p`: true across worlds compatible with speaker’s evidence/knowledge): crucially, `"It might be raining"` (`◇_e p`) can be true even when it is metaphysically/physically impossible in nature (`¬◇_m p`) before we learn the facts!',
    teachingTakeaway:
      'Never apply Axiom T (`□p → p`) to **Deontic `O`** ("ought ≠ is"), and never collapse **Epistemic `might`** ("compatible with my current ignorance") into **Metaphysical `possible`**!',
    distractorAnalysis: {
      0: {
        trapName: 'T/D Inversion',
        whyTempting: 'Swaps two letters.',
        refutation: 'If Deontic obeyed Axiom T (`Op → p`), nobody could ever break the law or fail a moral duty!',
      },
      1: {
        trapName: 'Is–Ought Collapse',
        whyTempting: 'Both use `"must"`.',
        refutation: 'Deontic `"must"` never implies actual truth (`Op ⊬ p`), whereas strict *knowledge*-necessity (`Kφ → φ`) IS factive (while fallible epistemic evidence-`"must"` can be defeated by misleading evidence!).',
      },
      3: {
        trapName: 'Permission–Actuality Error',
        whyTempting: 'Dual of `p → ◇p`.',
        refutation: 'Being *permitted* (`Pp`) to buy a car does not entail you actually *do* buy one (`Pp ⊬ p`).',
      },
    },
  },
  {
    id: 'log-q207',
    number: 207,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Nyāya Four Pramāṇas vs. Buddhist Two-Pramāṇa Reduction',
    sourceAnchor: 'Gautama, Nyāya Sūtra 1.1.3; Dignāga, Pramāṇasamuccaya I; Dharmakīrti, Nyāyabindu I',
    stem: 'Classical **Nyāya** accepts four independent means of valid cognition (*pramāṇas*): *pratyakṣa* (perception), *anumāna* (inference), *upamāna* (comparison/linguistic-identification), and *śabda* (reliable verbal testimony). How do **Dignāga and Dharmakīrti** reduce this list?',
    options: [
      'They expand the list to six *pramāṇas* by adding *arthāpatti* (postulation) and *anupalabdhi* as standalone *pramāṇas*',
      'They reject *anumāna* (inference) completely like the Cārvāka materialists',
      'They accept **ONLY two** *pramāṇas*—**perception (*pratyakṣa*)** (grasping unique momentary particulars *svalakṣaṇa*) and **inference (*anumāna*)** (grasping conceptual universals *sāmānyalakṣaṇa*)—reducing reliable verbal testimony (*śabda*) and comparison (*upamāna*) to species of inference from a speaker’s trustworthiness!',
      'They hold that *śabda* (Vedic scripture) is the sole valid *pramāṇa*',
    ],
    correctIndex: 2,
    correctExplanation:
      'Dignāga opens *Pramāṇasamuccaya* with a sharp two-object duality: reality divides exhaustively into non-conceptual unique particulars (*svalakṣaṇa*, grasped ONLY by non-erroneous, non-conceptual perception *pratyakṣa*) and conceptual constructions (*sāmānyalakṣaṇa*, grasped by inference *anumāna*). Since knowing `"This speaker is trustworthy, therefore what they assert obtains"` infers an unperceived state of affairs from a sign (speech!), *śabda* and *upamāna* collapse into **inference**—and Dharmakīrti absorbs negative *anupalabdhi* into inference too!',
    teachingTakeaway:
      'Two objects → Two Pramāṇas (Dignāga/Dharmakīrti): **Perception** (*svalakṣaṇa*, concept-free) + **Inference** (*sāmānyalakṣaṇa*, absorbing *śabda* & *upamāna*); Nyāya keeps 4 (adding *upamāna* & *śabda*).',
    distractorAnalysis: {
      0: {
        trapName: 'Bhāṭṭa Mīmāṃsā / Advaita Swap',
        whyTempting: 'Six *pramāṇas* IS a famous Indian list!',
        refutation: 'Six *pramāṇas* (adding *arthāpatti* and *anupalabdhi*) is the **Bhāṭṭa Mīmāṃsā & Advaita Vedānta** taxonomy—NOT Buddhist Pramāṇavāda!',
      },
      1: {
        trapName: 'Cārvāka Confusion',
        whyTempting: 'Cārvāka accepted only perception (1 *pramāṇa*).',
        refutation: 'Dignāga and Dharmakīrti are the premier *architects* of Indian inference theory (*hetuvidyā*), defending *anumāna* vigorously against Cārvāka!',
      },
      3: {
        trapName: 'Extreme Mīmāṃsā Inversion',
        whyTempting: 'Pūrva Mīmāṃsā prioritizes Vedic *śabda* for *dharma*.',
        refutation: 'Buddhists explicitly reject eternal Vedic *śabda* as an independent *pramāṇa*.',
      },
    },
  },
  {
    id: 'log-q208',
    number: 208,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Kripke’s Orthogonal Distinction: Necessary vs. A Priori',
    sourceAnchor: 'Saul Kripke, Naming and Necessity (1972/1980, Lectures I–III)',
    stem: 'Before Kripke (1972), logical empiricists assumed *Necessary ≡ A Priori ≡ Analytic* and *Contingent ≡ A Posteriori*. Which pair of Kripkean examples cleanly proves that **metaphysical necessity** and **epistemic apriority** come apart in **BOTH** directions?',
    options: [
      '`"2 + 2 = 4"` (necessary a priori) and `"Grass is green"` (contingent a posteriori)',
      '`"All bachelors are unmarried"` (analytic a priori) and `"Goldbach’s Conjecture"` (unknown truth)',
      '**Necessary A Posteriori**: `"Hesperus = Phosphorus"` / `"Water = H₂O"` (true in all possible worlds via rigid designators, yet discovered empirically!); **Contingent A Priori**: `"The Standard Meter stick S is 1 meter long at t₀"` (known a priori by stipulative definition-fixing, yet S *could* have been heated/longer in a counterfactual world!)',
      '`"Triangles have three sides"` (necessary a posteriori) and `"Cats are animals"` (contingent a priori)',
    ],
    correctIndex: 2,
    correctExplanation:
      'Kripke severed metaphysics (`□` = true in all possible worlds) from epistemology (`a priori` = knowable independently of experience)! (1) **Necessary A Posteriori**: Since `"Hesperus"` and `"Phosphorus"` (and natural-kind terms `"Water"` and `"H₂O"`) rigidly pick out the exact same entity/substance in every world, their identity holds *necessarily* (`□(h = p)`), even though astronomers and chemists needed empirical observation to learn it! (2) **Contingent A Priori**: Using `"the length of stick S at t₀"` merely to *fix the reference* of `"one meter"`, the stipulator knows a priori right away `"S is 1 meter long at t₀"`, yet S itself might have been bent/expanded (`◇¬(S is 1m long)`)!',
    teachingTakeaway:
      '**Necessary ≠ A Priori**: Rigid identities (`Hesperus = Phosphorus`, `Water = H₂O`) are **Necessary A Posteriori**; reference-fixing (`Standard Meter = 1m`) is **Contingent A Priori**!',
    distractorAnalysis: {
      0: {
        trapName: 'Diagonal-Only Orthodoxy',
        whyTempting: 'Both statements are textbook examples.',
        refutation: 'Those two examples sit on the *classical aligned diagonal* (`Nec + A Priori`, `Cont + A Posteriori`)—they fail to split the two axes!',
      },
      1: {
        trapName: 'Unresolved Math Confusion',
        whyTempting: 'Goldbach’s Conjecture is mathematically necessary if true.',
        refutation: 'If Goldbach is true, it is *necessary*; human ignorance doesn’t make it contingent or *a posteriori* in Kripke’s sense.',
      },
      3: {
        trapName: 'Category Swap',
        whyTempting: 'Swaps the two non-classical boxes carelessly.',
        refutation: 'Geometry of triangles is *a priori*, and `"Cats are animals"` (biological essence) is *necessary a posteriori* in Kripke’s view, NOT contingent a priori!',
      },
    },
  },
  {
    id: 'log-q209',
    number: 209,
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'The Unexpected Hanging (Surprise Exam) Paradox',
    sourceAnchor: 'D. J. O’Connor (1948); W. V. O. Quine, "On a So-Called Paradox" (Mind, 1953)',
    stem: 'A judge tells a prisoner: `"You will be hanged at noon on one weekday next week (Mon–Fri), AND you will not know on the morning of the day that it will happen today."` The prisoner reasons backward from Friday (`¬Fri ⇒ ¬Thu ⇒ … ⇒ ¬Mon`) that he cannot be hanged—only to be surprised on Wednesday! Where does W. V. O. Quine (1953) locate the flaw in the prisoner’s backward induction?',
    options: [
      'The prisoner mistakenly assumes Friday is a weekday',
      'At the base step (Friday), the prisoner ignores that *not knowing* the judge’s announcement will actually be fulfilled means **"either I will be hanged on Friday unawares, OR the judge lied"**—he assumes he **knows with certainty** on Thursday evening that he *will* be hanged on Friday if alive, whereas the judge’s self-referential promise ("I will surprise you") cannot rationally certify its own realization!',
      'The paradox proves classical Modus Tollens is invalid in temporal logic',
      'The prisoner forgot that epistemic knowledge obeys Negative Introspection (`¬Kφ → K¬Kφ`)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Test what happens even in a **1-day week** ("You’ll be hanged tomorrow at noon and won’t know it beforehand!")! Wait: if the prisoner *knows* the judge’s decree is true (`K(H ∧ ¬KH)`), then by epistemic factivity and distribution `K(H) ∧ K(¬KH) ⇒ K(H) ∧ ¬KH`—a **Moore-paradoxical inconsistency**! As Quine (1953) and Timothy Chow (1998) diagnose via **Fitch/Moore epistemic self-reference**: the prisoner implicitly treats `JudgeDecree` as *known unconditionally* even after ruling out Friday (`¬Fri`)—missing that the sentence *"You cannot deduce from this decree when the hanging occurs"* cannot itself serve as a contradiction-free premise proving `¬Fri` unless the prisoner admits `"maybe the judge’s decree isn’t true/known!"`',
    teachingTakeaway:
      'Surprise Exam = **epistemic Moore/Fitch self-reference**: assuming `K(Decree)` creates contradiction already on a **1-day** week—the prisoner can’t eliminate Friday while coherently trusting the decree!',
    distractorAnalysis: {
      0: {
        trapName: 'Trivial Reading',
        whyTempting: 'None.',
        refutation: 'Mon–Fri are plainly all five weekdays.',
      },
      2: {
        trapName: 'Classical Rule Blame',
        whyTempting: 'Backward induction fails.',
        refutation: 'The formal fallacy lies in inconsistent **epistemic assumptions (`K(H ∧ ¬KH)`)**, not in Modus Tollens.',
      },
      3: {
        trapName: 'Wrong Epistemic Axiom',
        whyTempting: 'Axiom 5 is controversial.',
        refutation: 'Even weak **KT** (factivity + distribution `K(A∧B) → KA ∧ KB`) already triggers the 1-day Surprise Exam contradiction without Axiom 5!',
      },
    },
  },
  // INTERMEDIATE (Q210–Q222)
  {
    id: 'log-q210',
    number: 210,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Natural Deduction: Constructive `⊥`-Elim vs. Classical `RAA`',
    sourceAnchor: 'Gerhard Gentzen (1934); Dag Prawitz, Natural Deduction (1965)',
    stem: 'In Gentzen–Prawitz Natural Deduction (`NJ` vs. `NK`), how does the **Intuitionistic Falsum Rule (*Ex Falso Quodlibet*)** differ strictly from **Classical *Reductio ad Absurdum* (`RAA` / Double-Negation Elimination)**?',
    options: [
      'Both rules discharge an arbitrary negative assumption `¬A` to conclude `A`',
      '*Ex Falso Quodlibet* concludes arbitrary `B` from an already derived `⊥` (`⊥ ⊢ B`, discharging nothing); whereas **Classical `RAA`** derives **positive `A`** from a subproof assuming **`¬A` and reaching `⊥`** (`[¬A] ⊢ ⊥` ⇒ `A`)—which Intuitionism rejects (allowing `[A] ⊢ ⊥ ⇒ ¬A` only!)',
      'Intuitionism rejects *Ex Falso* (`⊥ ⊢ B`) while keeping Classical `RAA` (`[¬A] ⊢ ⊥ ⇒ A`)',
      'Natural Deduction `NJ` cannot prove `¬¬(A ∨ ¬A)` without Classical `RAA`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Watch the huge difference between **Negation Introduction** (`[A] ⊢ ⊥` ⇒ `¬A`, valid in **both** Intuitionistic `NJ` and Minimal `NM`? Actually `¬I` is just `→`-Intro into `⊥`, valid even in Minimal Logic!) vs. **Classical RAA** (`[¬A] ⊢ ⊥` ⇒ `A`, strictly Classical `NK`!). Intuitionistic **`NJ`** drops Classical `RAA` while **keeping *Ex Falso* (`⊥ ⊢ B`)**—so `A, ¬A ⊢ B` still holds in Intuitionistic logic! (Drop *both* `RAA` and *Ex Falso* and you land in **Minimal Logic `NM`**, invented by Ingebrigt Johansson 1937!)',
    teachingTakeaway:
      'Three Gentzen steps: **Minimal `NM`** (`→`-Intro only: `[A]⊢⊥ ⇒ ¬A`); **Intuitionistic `NJ`** (`+ ⊥⊢B` *Ex Falso*); **Classical `NK`** (`+ [¬A]⊢⊥ ⇒ A` Classical RAA)!',
    distractorAnalysis: {
      0: {
        trapName: 'Negation-Intro vs. RAA Conflation',
        whyTempting: 'High-school geometry calls both "proof by contradiction."',
        refutation: 'Assuming `A` to deduce `⊥` and conclude **`¬A`** is constructive *Negation Intro*; assuming `¬A` to deduce `⊥` and conclude **`A`** is non-constructive *Classical RAA*!',
      },
      2: {
        trapName: 'Minimal/Classical Reversal',
        whyTempting: 'Relevance logic drops *Ex Falso*.',
        refutation: 'Intuitionism **keeps *Ex Falso*** (`⊥ ⊢ B`) and drops Classical `RAA`—never the reverse!',
      },
      3: {
        trapName: 'Glivenko Oversight',
        whyTempting: 'Since `A ∨ ¬A` needs `RAA`, `¬¬(A ∨ ¬A)` looks non-constructive.',
        refutation: 'In `NJ`, assuming `¬(A ∨ ¬A)` derives `¬A`, hence `A ∨ ¬A`, hence `⊥`, discharging `¬(A ∨ ¬A)` by *Negation Intro* (`→`-Intro) to prove `¬¬(A ∨ ¬A)` **without Classical RAA**!',
      },
    },
  },
  {
    id: 'log-q211',
    number: 211,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    topic: 'Venn Diagram Validity Testing: Shading vs. X-Marks',
    sourceAnchor: 'John Venn, Symbolic Logic (1881); Patrick Hurley, A Concise Introduction to Logic',
    stem: 'When testing a categorical syllogism like **Darapti (AAI-3: "All M are P; All M are S; therefore Some S are P")** on a three-circle Venn diagram under modern **Boolean** vs. **Aristotelian** standpoints, why does Darapti fail on the Boolean diagram unless an extra premise is added?',
    options: [
      'Because shading the two universal premises (`M \\ P` and `M \\ S`) leaves the overlap `S ∩ P ∩ M` unshaded—yet contains **NO `X` mark** certifying `M ≠ ∅`, so the conclusion (`∃` an `X` in `S ∩ P`) is not forced without assuming `M` exists!',
      'Because the universal premises put an `X` outside all three circles',
      'Because shading indicates existence while an `X` indicates emptiness',
      'Because three-circle Venn diagrams cannot represent Figure III syllogisms',
    ],
    correctIndex: 0,
    correctExplanation:
      'In John Venn’s Boolean diagram convention, **shading** deletes region possibilities (`= ∅`, universal `∀`), while placing an **`X`** asserts at least one member exists (`≠ ∅`, particular `∃`). Draw **Darapti** (`All M are P`, `All M are S`): premise 1 shades `M \\ P`; premise 2 shades `M \\ S`. Together they leave only the central core `S ∩ P ∩ M` unshaded—**with ZERO `X`s anywhere on the diagram**! To read off `"Some S are P"` (`X` in `S ∩ P`), you must assume `M` is non-empty (e.g., `"All unicorns are horned; all unicorns are equine ⊬ Some equine things are horned"` if unicorns don’t exist—actually `"All chimeras are immortal; all chimeras are reptiles ⊬ Some reptiles are immortal"`!).',
    teachingTakeaway:
      'Venn rule: **Universals only shade** (never draw an `X`!); **Particulars place an `X`**. Two universal premises can NEVER force a particular conclusion (`Darapti`, `Felapton`, `Bramantip`, `Fesapo`) without an existence assumption!',
    distractorAnalysis: {
      1: {
        trapName: 'Existential Import Hallucination',
        whyTempting: 'Traditional logic assumes terms are non-empty.',
        refutation: 'On Boolean Venn diagrams, universal `A` and `E` propositions purely *shade out empty zones* and never place any `X`.',
      },
      2: {
        trapName: 'Notation Swap',
        whyTempting: 'Careless convention slip.',
        refutation: 'In Venn notation, **shading = empty**, **`X` = at least one individual**.',
      },
      3: {
        trapName: 'Figure Limitation Myth',
        whyTempting: 'Three circles look constrained.',
        refutation: 'Three overlapping circles `(S, P, M)` divide into all 8 regions needed to test *every* categorical syllogism in Figures I–IV!',
      },
    },
  },
  {
    id: 'log-q212',
    number: 212,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Substructures (`M ⊆ N`) vs. Elementary Substructures (`M ≺ N`)',
    sourceAnchor: 'Alfred Tarski & Robert Vaught (1957); David Marker, Model Theory (§2.3)',
    stem: 'How does an **elementary substructure (`M ≺ N`)** strictly strengthen an ordinary substructure (`M ⊆ N`), and what crisp test (**Tarski–Vaught Test**) certifies `M ≺ N`?',
    options: [
      '`M ≺ N` requires `M` and `N` to have the exact same cardinality (`|M| = |N|`)',
      'An ordinary substructure `M ⊆ N` agrees with `N` only on *quantifier-free* formulas (`(2ℤ, <) ⊆ (ℤ, <)`), whereas `M ≺ N` agrees with `N` on **ALL first-order formulas with parameters in `M`** (`M ⊨ φ(ā) ⇔ N ⊨ φ(ā)`); by the **Tarski–Vaught Test**, `M ≺ N` holds iff for every `φ(x, b̄)` (`b̄ ∈ M`), whenever `N ⊨ ∃x φ(x, b̄)`, there is already a witness **`a ∈ M`** inside `M`!',
      'Every substructure `M ⊆ N` of an ordered structure is automatically an elementary substructure',
      '`M ≺ N` requires `M` to be isomorphic to `N` (`M ≅ N`)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Test `(ℕ, <)` inside `(ℤ, <)`! `(ℕ, <)` is a legitimate **substructure** (`⊆`) of `(ℤ, <)` (same `<` relation on `ℕ ⊆ ℤ`, so quantifier-free `2 < 5` agrees!). Yet `ℕ` is **NOT an elementary substructure** (`⊀`) of `ℤ`: for parameter `0 ∈ ℕ`, `(ℤ, <) ⊨ ∃x (x < 0)` (witness `-1`), while `(ℕ, <) ⊭ ∃x (x < 0)` (no witness in `ℕ`!). Contrast `(ℚ, <) ≺ (ℝ, <)`: by Tarski–Vaught (and DLO quantifier elimination), every witness in `ℝ` between parameters `a, b ∈ ℚ` can be matched inside `ℚ`, so `(ℚ, <) ≺ (ℝ, <)` even though `|ℚ| = ℵ₀ < 2^ℵ₀ = |ℝ|`!',
    teachingTakeaway:
      '`M ⊆ N` preserves **quantifier-free** truth (`ℕ ⊆ ℤ` fails `∃x(x<0)`); `M ≺ N` preserves **ALL FOL formulas** with `M`-parameters via **Tarski–Vaught** (`N`-witnesses exist inside `M`, as in `ℚ ≺ ℝ`)!',
    distractorAnalysis: {
      0: {
        trapName: 'Cardinality Myth',
        whyTempting: 'Isomorphisms preserve cardinality.',
        refutation: '`(ℚ, <) ≺ (ℝ, <)` and Downward Löwenheim–Skolem constructs *countable* elementary substructures inside uncountable models!',
      },
      2: {
        trapName: 'Automatic-Elementary Error',
        whyTempting: 'Thinks `⊆` inherits all formulas.',
        refutation: '`(2ℕ, <)` or `(ℕ, +)` inside `(ℤ, +)` or `(ℕ, <)` inside `(ℝ, <)` are substructures that dramatically fail elementary equivalence (`∃x(x+x=1)` or `∃x(x<0)`).',
      },
      3: {
        trapName: 'Isomorphism Over-Requirement',
        whyTempting: 'Both `≺` and `≅` preserve all FOL sentences.',
        refutation: 'Isomorphism (`≅`) preserves cardinality and second-order properties; elementary substructure (`≺`) allows `M` to be strictly smaller in size (`ℚ ≺ ℝ`).',
      },
    },
  },
  {
    id: 'log-q213',
    number: 213,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'First-Order PA Induction Schema vs. Second-Order Induction Axiom',
    sourceAnchor: 'Richard Dedekind (1888); Giuseppe Peano (1889); Stewart Shapiro (1991)',
    stem: 'Why does first-order Peano Arithmetic (`PA`) admit non-standard countable models despite having the **Induction Schema**, whereas second-order Peano Arithmetic (`PA₂`) pins down `(ℕ, 0, S, +, ×)` **categorically**?',
    options: [
      'Because First-Order `PA` omits the axiom `∀x (Sx ≠ 0)`',
      'Because First-Order `PA`’s Induction Schema covers only **countably many `L_PA`-definable subsets** (`φ(x)` formulas), leaving uncountably many undefinable cuts unobserved—whereas Second-Order `PA₂`’s single induction axiom **`∀X ((X(0) ∧ ∀y(X(y) → X(Sy))) → ∀z X(z))`** quantifies over **ALL arbitrary subsets `X ⊆ M`** in Full Semantics, instantly banning non-standard elements!',
      'Because Second-Order `PA₂` allows `0 = Sx` inside non-standard elements',
      'Because First-Order `PA` contains finitely many induction axioms',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think about how a non-standard model `M ⊨ PA` sneaks past first-order induction! Look at the subset `N_std = {0, 1, 2, …} ⊂ M` of *standard finite numbers* inside `M`. `N_std` contains `0` and is closed under successor `S`—yet fails to cover the infinite elements `c ∈ M \\ N_std`! Why didn’t first-order Induction refute `M`? Because by Tarski’s Undefinability / Overspill, **`N_std` is NOT definable by any first-order formula `φ(x)` in `L_PA`**! In Full Second-Order `PA₂`, `∀X` reaches `N_std` directly as an arbitrary subset `X ∈ P(M)`, forcing `M = N_std` (`≅ ℕ`)!',
    teachingTakeaway:
      'First-order PA inducts only over **definable formulas** (missing the undefinable cut `ℕ ⊂ M`); Full Second-Order `PA₂` inducts over **ALL subsets `P(M)`**, squeezing out every non-standard element!',
    distractorAnalysis: {
      0: {
        trapName: 'Missing-Peano-Axiom Myth',
        whyTempting: 'Even Robinson Q has `Sx ≠ 0`.',
        refutation: 'First-Order PA includes *all* basic axioms (`0 ≠ Sx`, injectivity, `+`, `×` recursions); its sole difference from `PA₂` is formula-schema vs. full `∀X` induction!',
      },
      2: {
        trapName: 'Zero-Successor Distortion',
        whyTempting: 'None.',
        refutation: '`PA₂` preserves `∀x (0 ≠ Sx)` just like `PA`; it adds universal set-induction.',
      },
      3: {
        trapName: 'Finite-Schema Confusion',
        whyTempting: 'Easy slip.',
        refutation: 'First-order `PA` has **countably infinitely many** induction axioms (one for each formula `φ`); Ryll-Nardzewski proved `PA` isn’t even finitely axiomatizable!',
      },
    },
  },
  {
    id: 'log-q214',
    number: 214,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Inclusion Cube of Normal Modal Logics (`K ⊂ D ⊂ T ⊂ S4 ⊂ S5`)',
    sourceAnchor: 'Brian Chellas, Modal Logic: An Introduction (1980, Ch. 4)',
    stem: 'Which strict inclusion ordering correctly arranges the major normal propositional modal logics from **weakest** (fewest theorems) to **strongest** (most theorems)?',
    options: [
      '`S5 ⊂ S4 ⊂ T ⊂ D ⊂ K`',
      '`K ⊂ T ⊂ D ⊂ S4 ⊂ S5`',
      '`K ⊂ D ⊂ T ⊂ S4 ⊂ S5` (and `T ⊂ B ⊂ S5`, with `S4` and `B` incomparable until combined into `S5`!)',
      '`K ⊂ D ⊂ B ⊂ S4 ⊂ T ⊂ S5`',
    ],
    correctIndex: 2,
    correctExplanation:
      'Check every link carefully! Every reflexive frame is serial (`T ⊢ □p → ◇p`, so `D ⊂ T`), while serial irreflexive frames separate `D` from `T`. Adding `4` (`□p → □□p`) gives `S4 = KT4`; adding `5` (`◇p → □◇p`) gives `S5 = KT5 = KT45 = KTB4 = KDB4`! Meanwhile, **`B` (`KTB`)** and **`S4` (`KT4`)** are **incomparable**: symmetric-non-transitive frames validate `B` yet fail `4`, whereas transitive-non-symmetric frames (`w → v` reflexive) validate `S4` yet fail `B`—until putting `B` and `4` together yields **S5**!',
    teachingTakeaway:
      'Modal Spine: **`K ⊂ D ⊂ T ⊂ S4 ⊂ S5`** (and `T ⊂ B ⊂ S5`); **`B` (`KTB`) and `S4` (`KT4`) sit side-by-side** incomparable until both join at `S5`!',
    distractorAnalysis: {
      0: {
        trapName: 'Strength/Model Reversal',
        whyTempting: 'Stronger axioms yield *fewer* validating frames!',
        refutation: 'Containment of *logics* (`⊢_L`) runs opposite to containment of *frame classes*: `S5` has the *fewest* frames and the **most theorems** (`K ⊂ … ⊂ S5`)!',
      },
      1: {
        trapName: 'D/T Order Flip',
        whyTempting: 'Easy alphabetic slip.',
        refutation: 'From `□p → p` (`T`), contraposition + duality yields `□p → p` and `p → ◇p`, so `□p → ◇p` (`D`) is **strictly weaker** than `T` (`D ⊂ T`).',
      },
      3: {
        trapName: 'B-Above-T Error',
        whyTempting: 'Both use `p`.',
        refutation: '`B = KT + B` already extends `T` (`T ⊂ B`), and `S4` (`KT4`) does NOT contain `B`.',
      },
    },
  },
  {
    id: 'log-q215',
    number: 215,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Branching-Time CTL Path Quantifiers (`AG`, `AF`, `EG`, `EF`)',
    sourceAnchor: 'E. M. Clarke & E. A. Emerson (1981); Michael Huth & Mark Ryan, Logic in Computer Science',
    stem: 'In branching-time **Computation Tree Logic (`CTL`)**, which pair correctly distinguishes the safety/liveness operators **`AG φ`** and **`AF φ`** across future execution paths starting at current state `s`?',
    options: [
      '`AG φ` means "`φ` holds along *some* future path globally," whereas `AF φ` means "`φ` holds at the very next step only"',
      '`AG φ` means `φ` holds in at least one reachable state; `AF φ` means `φ` holds in every state forever',
      '**`AG φ`** means along **ALL** paths (`A`) starting at `s`, `φ` holds **Globally (`G`)** at every future state (invariant safety); **`AF φ`** means along **ALL** paths (`A`) starting at `s`, `φ` holds **Finally (`F`)** at some future state on each path (inevitable liveness)!',
      '`AG φ` and `AF φ` are logically equivalent on every finite Kripke transition system',
    ],
    correctIndex: 2,
    correctExplanation:
      'In `CTL`, every temporal operator (`G` Globally, `F` Finally/Eventually, `X` Next, `U` Until) must be immediately paired with a path quantifier (`A` = For All paths; `E` = Exists a path). Thus: **`AG φ`** = invariantly true everywhere reachable ("no deadlock occurs on any path"); **`AF φ`** = inevitably true eventually on every execution ("every request is eventually served"); **`EF φ`** = reachable on *at least one* branch; **`EG φ`** = at least one infinite path keeps `φ` forever!',
    teachingTakeaway:
      'CTL syntax pairs **`A`/`E`** (all/some path) + **`G`/`F`/`X`/`U`** (always/eventually/next/until): **`AG`** = universal safety; **`AF`** = inevitable liveness; **`EF`** = reachability!',
    distractorAnalysis: {
      0: {
        trapName: 'Path/Next Confusion',
        whyTempting: 'Mixes up `A/E` and `F/X`.',
        refutation: '`A` stands for **All paths** (not Some = `E`), and `F` stands for **Finally/Eventually** (not Next = `X`).',
      },
      1: {
        trapName: 'AG/EF Cross-Swap',
        whyTempting: 'Swaps universal and existential quantifiers.',
        refutation: '"Reachable in at least one state" is **`EF φ`**, whereas **`AG φ`** is universal invariance across all reachable states (`AG φ ≡ ¬EF ¬φ`).',
      },
      3: {
        trapName: 'Safety/Liveness Collapse',
        whyTempting: 'Both use `A`.',
        refutation: '`AG φ` entails `AF φ`, never the converse: a system can inevitably succeed (`AF Done`) without starting `Done` at every prior state (`¬AG Done`)!',
      },
    },
  },
  {
    id: 'log-q216',
    number: 216,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Herbrand’s Theorem & Finite Ground Unsatisfiability',
    sourceAnchor: 'Jacques Herbrand (1930); Thoralf Skolem (1920/1928)',
    stem: 'What foundational bridge between First-Order Logic and Propositional Logic does **Herbrand’s Theorem** establish for any Skolemized universal sentence `∀x̄ M(x̄)` (with quantifier-free matrix `M`)?',
    options: [
      '`∀x̄ M(x̄)` is satisfiable iff every finite set of ground instances over its Herbrand Universe is contradictory',
      '`∀x̄ M(x̄)` has a model over *some* domain iff it has a canonical **Herbrand Model** built purely from closed terms (`HU`), and therefore `∀x̄ M(x̄)` is **unsatisfiable** iff **some FINITE conjunction of ground instances `M(t̄₁) ∧ … ∧ M(t̄_k)` is propositionally unsatisfiable**!',
      'Herbrand’s Theorem proves every universal sentence `∀x̄ M(x̄)` has a finite model of size `≤ k`',
      'Herbrand’s Theorem reduces existential-free FOL validity to a decidable problem',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of why Resolution and SMT/ground theorem provers actually work! Construct the **Herbrand Universe `HU`** (all variable-free terms built from constants and Skolem functions, adding constant `a` if none exists). If `∀x̄ M(x̄)` has *any* model `N`, restricting `N`’s interpretation to closed terms defines a syntactic **Herbrand Model** over `HU` satisfying every ground instance `M(t̄)`! Conversely, by **Compactness** of propositional logic on those ground instances, `∀x̄ M(x̄)` is unsatisfiable iff **finitely many ground instances** already clash propositionally—turning FOL proof search into propositional instantiation + SAT/Resolution!',
    teachingTakeaway:
      '**Herbrand’s Theorem**: Universal FOL unsatisfiability ⇔ **finite propositional unsatisfiability** over closed terms `HU` (no arbitrary semantic domains needed!).',
    distractorAnalysis: {
      0: {
        trapName: 'Satisfiability/Unsatisfiability Flip',
        whyTempting: 'Mentions finite ground sets.',
        refutation: 'Contradictory finite ground instances prove **unsatisfiability** (refutation), NOT satisfiability!',
      },
      2: {
        trapName: 'Finite Model Illusion',
        whyTempting: 'Herbrand extracts a *finite* witness of contradiction.',
        refutation: 'Whenever a non-trivial function symbol like `s(x)` appears, the Herbrand Universe `{0, s(0), s(s(0)), …}` is **countably infinite**—satisfiable formulas need NOT have finite models!',
      },
      3: {
        trapName: 'Decidability Fallacy',
        whyTempting: 'Propositional checking is decidable.',
        refutation: 'While checking *each finite batch* of `k` ground instances is decidable, you don’t know in advance how large `k` must be when `∀x̄ M(x̄)` is *satisfiable*—so FOL remains only **semi-decidable**!',
      },
    },
  },
  {
    id: 'log-q217',
    number: 217,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Carnap–Gödel Diagonal Lemma (Fixed-Point Theorem)',
    sourceAnchor: 'Kurt Gödel (1931); Rudolf Carnap, Logical Syntax of Language (1934)',
    stem: 'What exact general theorem—proved by **Rudolf Carnap** extending Gödel’s 1931 trick—underwrites Gödel’s `G`, Tarski’s Liar `L`, Rosser’s `R`, and Löb’s `ψ` simultaneously inside any theory `T ⊇ Q`?',
    options: [
      'Every formula `φ(x)` has a recursive decision algorithm inside `T`',
      'For **every** one-place formula `A(x)` in the language of `T`, there exists a closed sentence `σ` such that **`T ⊢ σ ↔ A(⌜σ⌝)`**—letting *any* expressible property `A` be self-applied to the sentence asserting it!',
      'Only negative formulas `¬Prov(x)` admit self-referential sentences in `T`',
      'The Diagonal Lemma proves `T ⊢ σ ↔ ¬σ` inside Peano Arithmetic `PA`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of the **Diagonal Lemma** as the universal self-reference engine of metamathematics! Define the computable substitution function `diag(n)`: take the formula with Gödel number `n` and plug `⌜n⌝` into its own free variable (`sub(n, ⌜n⌝)`). Represent `diag` in `Q`/`PA`, form `B(y) ≡ A(diag(y))`, let `k = ⌜B(y)⌝`, and set `σ ≡ B(k) ≡ A(diag(k))`! Since `diag(k)` evaluates inside `T` to `⌜B(k)⌝ = ⌜σ⌝`, we immediately get **`T ⊢ σ ↔ A(⌜σ⌝)`**! Plug in `A(x) = ¬Prov_T(x)` for Gödel, `A(x) = Prov_T(x) → φ` for Löb, or `A(x) = ¬Tr(x)` for Tarski!',
    teachingTakeaway:
      '**Diagonal Lemma (`T ⊢ σ ↔ A(⌜σ⌝)`)**: `sub(⌜B(y)⌝, ⌜B(y)⌝)` builds a self-referential fixed point for **ANY** predicate `A(x)` in `L_PA`—powering Gödel, Tarski, Rosser, and Löb!',
    distractorAnalysis: {
      0: {
        trapName: 'Decidability Confusion',
        whyTempting: 'Uses computable `diag`.',
        refutation: 'The Diagonal Lemma creates self-reference that *causes* undecidability and incompleteness—it never makes `T` decidable.',
      },
      2: {
        trapName: 'Negative-Only Restriction',
        whyTempting: 'Gödel’s `G` uses `¬Prov`.',
        refutation: 'Positive predicates (`Henkin sentence: H ↔ Prov(⌜H⌝)`) and conditional ones (`Löb: ψ ↔ (Prov(⌜ψ⌝) → φ)`) work identically!',
      },
      3: {
        trapName: 'Inconsistency Misreading',
        whyTempting: 'Plugging `¬Tr` into Tarski yields contradiction.',
        refutation: 'Because `Tr` is *not* an `L_PA`-formula, `PA` never derives `σ ↔ ¬σ`—only if `Tr(x)` were illegally added to `L_PA` would contradiction erupt.',
      },
    },
  },
  {
    id: 'log-q218',
    number: 218,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Disjunction Property & Existence Property in Intuitionism',
    sourceAnchor: 'Kurt Gödel (1932); Gerhard Gentzen (1935); Stephen Cole Kleene (1945)',
    stem: 'Which pair of hallmark constructive metatheorems holds for pure **Intuitionistic Logic (`IPC` and `IQC`, and `HA` Heyting Arithmetic)** yet fails systematically in Classical Logic?',
    options: [
      'Decidability of `IQC` and validity of Peirce’s Law',
      'Uniform Interpolation failure and Compactness failure',
      'The **Disjunction Property** (if `⊢_IPC A ∨ B`, then `⊢_IPC A` or `⊢_IPC B`) and the **Existence Property** (if `⊢_HA ∃x A(x)`, then `⊢_HA A(n̄)` for some explicit numeral `n̄`)!',
      'Non-contradiction failure and Explosion failure',
    ],
    correctIndex: 2,
    correctExplanation:
      'Think of why Classical Logic violates both! In Classical Logic, `⊢ P ∨ ¬P` holds even for an unsolved conjecture `P` (where neither `⊢ P` nor `⊢ ¬P` holds!), and `⊢ ∃x ((P ∧ x=0) ∨ (¬P ∧ x=1))` holds without proving which of `0` or `1` works! By Gentzen’s Cut-Elimination (`LJ`) or Kleene’s realizability / Aczel’s slash, **every theorematic intuitionistic disjunction** requires proving one explicit disjunct (`DP`), and **every closed existence theorem in `HA`** produces an explicit constructive term/numeral witness (`EP`)!',
    teachingTakeaway:
      'Constructivism’s proof-extraction guarantees: **`DP`** (`⊢ A ∨ B ⇒ ⊢ A` or `⊢ B`) and **`EP`** (`⊢ ∃x A(x) ⇒ ⊢ A(t)` for a concrete witness `t`)—both dead in Classical Logic!',
    distractorAnalysis: {
      0: {
        trapName: 'Decidability/Classical Error',
        whyTempting: '`IPC` (propositional) *is* decidable.',
        refutation: 'First-order `IQC` is **undecidable** (Church/Turing via Gödel–Gentzen!), and Peirce’s Law `((p→q)→p)→p` is strictly *invalid* in `IPC`.',
      },
      1: {
        trapName: 'Wrong Failures',
        whyTempting: 'Some substructural logics lose them.',
        refutation: 'Intuitionistic `IQC` actually *satisfies* both **Craig/Uniform Interpolation** (Pitts 1992!) and **Compactness**!',
      },
      3: {
        trapName: 'Paraconsistent Confusion',
        whyTempting: 'Confuses Intuitionism (paracomplete) with `LP` (paraconsistent).',
        refutation: 'Intuitionistic logic validates *both* Non-Contradiction (`¬(p ∧ ¬p)`) and Explosion (`p ∧ ¬p ⊢ q`).',
      },
    },
  },
  {
    id: 'log-q219',
    number: 219,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Quantum Logic (Birkhoff–von Neumann) & Non-Distributivity',
    sourceAnchor: 'Garrett Birkhoff & John von Neumann, "The Logic of Quantum Mechanics" (Annals of Math., 1936)',
    stem: 'In **Birkhoff–von Neumann Quantum Logic**—where propositions correspond to closed linear subspaces of a Hilbert space `H`, `∧` is intersection `∩`, `∨` is closed linear span `+`, and `¬` is orthogonal complement `⊥`—which classical Boolean law fails dramatically?',
    options: [
      'Double Negation (`¬¬A = A`)',
      'Law of Excluded Middle (`A ∨ ¬A = 1`) and Law of Non-Contradiction (`A ∧ ¬A = 0`)',
      '**Distributivity** (`A ∧ (B ∨ C) ⊬ (A ∧ B) ∨ (A ∧ C)`): e.g., when a particle has definite `x`-momentum (`A`) while `y`-position subspaces `B, C` span the entire space (`B ∨ C = H`), `A ∧ (B ∨ C) = A`, yet `A` shares zero vector with `B` or `C` (`(A ∧ B) ∨ (A ∧ C) = 0`)!',
      'Commutativity of conjunction (`A ∧ B = B ∧ A`)',
    ],
    correctIndex: 2,
    correctExplanation:
      'Picture two orthogonal lines `B` (x-axis) and `C` (y-axis) in `ℝ²`, and a 45° diagonal line `A` (representing incompatible spin/momentum observable)! Their linear span `B ∨ C` is the **whole plane `ℝ²`**, so `A ∧ (B ∨ C) = A ∩ ℝ² = A` (TRUE for a state on `A`!). Yet `A` intersects neither axis except at `{0}`: `A ∩ B = 0` and `A ∩ C = 0`, giving `(A ∧ B) ∨ (A ∧ C) = 0`! Because closed subspaces form an **orthomodular lattice** rather than a Boolean/Heyting algebra, **Quantum Logic keeps `LEM` and `¬¬A = A` while dropping Distributivity**!',
    teachingTakeaway:
      'Quantum Logic keeps **`A ∨ ¬A`** & **`¬¬A = A`** (unlike Intuitionism!), and drops **Distributivity** (`A ∩ (B + C) ≠ (A ∩ B) + (A ∩ C)` for non-commuting observables)!',
    distractorAnalysis: {
      0: {
        trapName: 'Intuitionistic Mix-up',
        whyTempting: 'Intuitionism drops `¬¬A → A`.',
        refutation: 'For closed subspaces of a Hilbert space, `(A⊥)⊥ = A`, so Quantum Logic *preserves* Double Negation Equivalence!',
      },
      1: {
        trapName: 'LEM/LNC Misattribution',
        whyTempting: 'Hilary Putnam once compared quantum logic to non-classical alternatives.',
        refutation: 'In a Hilbert space, `A ∩ A⊥ = {0}` and `A + A⊥ = H` ALWAYS hold—both `LEM` and `LNC` are **valid** in Quantum Logic!',
      },
      3: {
        trapName: 'Linear/Order Slip',
        whyTempting: 'Non-commuting operators (`PQ ≠ QP`) tempt students to think `∧` fails commutativity.',
        refutation: 'Watch closely: Hilbert space *operators* don’t commute, yet subspace *intersection* `A ∩ B = B ∩ A` IS strictly commutative!',
      },
    },
  },
  {
    id: 'log-q220',
    number: 220,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Jaina Nayavāda (Doctrine of Partial Standpoints) vs. Syādvāda',
    sourceAnchor: 'Umāsvāti, Tattvārthasūtra 1.33; Siddhasena Divākara, Nyāyāvatāra',
    stem: 'How do **Nayavāda** (the doctrine of partial standpoints, e.g., seven classical *nayas* from comprehensive *naigama* to hyper-momentary *evambhūta*) and **Syādvāda** (*saptabhaṅgī*) work together in Jaina logic?',
    options: [
      '*Nayas* are absolute, unconditionally true statements, while *syādvāda* rejects all *nayas* as false',
      'A **naya** is a partial, single-perspective judgment (*"from one angle, substance persists"* or *"from another, modes perish"*), valid conditionally (*naya*) yet falling into dogmatism (*nayābhāsa*) if claimed unconditionally; **Syādvāda** prefixes *syāt* to transform one-sided *nayas* into non-dogmatic, truth-preserving conditional assertions!',
      '*Nayavāda* is strictly a Buddhist doctrine of emptiness (*śūnyatā*), unrelated to Jainism',
      '*Evambhūta-naya* asserts that only eternal unchangeable universals exist',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of the classic Blind Men and the Elephant metaphor! Each blind man’s statement (*"The elephant is like a pillar"*) is a **naya** (a genuine partial insight into one facet of reality, *anekānta*, valid *within its boundary*, yet turning into a pseudo-standpoint **nayābhāsa** when shouted as *"the elephant is ONLY a pillar!"*). **Syādvāda** supplies the logical syntax (*"syāt / from the leg-standpoint, it is pillar-like"*) that reconciles conflicting schools (Vedāntin substance-monism = *dravyārthika-naya*; Buddhist momentariness = *paryāyārthika-naya*) as complementary partial perspectives!',
    teachingTakeaway:
      '**Nayavāda** = partial perspective (*naya* vs. dogmatic *nayābhāsa*); **Syādvāda** = explicit logical operator (`syāt`) indexing each *naya* so opposite views complement instead of contradicting!',
    distractorAnalysis: {
      0: {
        trapName: 'Absolutist Misreading',
        whyTempting: 'Misses *ekānta* critique.',
        refutation: 'Unqualified *nayas* are literally called *durnaya* / *nayābhāsa* ("fallacious absolutisms")—they *need* *syāt* qualification to avoid error.',
      },
      2: {
        trapName: 'Tradition Swap',
        whyTempting: 'Nāgārjuna also critiques one-sided views.',
        refutation: 'The seven *nayas* (*naigama, saṅgraha, vyavahāra, ṛjusūtra, śabda, samabhirūḍha, evambhūta*) are unmistakably **Jaina** epistemology.',
      },
      3: {
        trapName: 'Extreme Naya Inversion',
        whyTempting: 'All 7 *nayas* sound technical.',
        refutation: '*Saṅgraha-naya* focuses on universal being; ***evambhūta-naya*** is the *exact opposite* extreme—allowing a word like "cook" to apply ONLY at the very instant the person is actively cooking!',
      },
    },
  },
  {
    id: 'log-q221',
    number: 221,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Asiddha Hetvābhāsa Subtypes (Āśraya, Svarūpa, Vyāpyatva)',
    sourceAnchor: 'Annambhaṭṭa, Tarkasaṃgraha §53; Viśvanātha, Bhāṣāpariccheda',
    stem: 'In Nyāya’s taxonomy of **Asiddha** ("unestablished reason"), which example illustrates **Svarūpāsiddha** ("the reason fails to reside in the *pakṣa*") vs. **Āśrayāsiddha** ("the *pakṣa* itself does not exist")?',
    options: [
      '*"The sky-lotus is fragrant, because it is a lotus"* is *Svarūpāsiddha*; *"Sound is a quality, because it is visible"* is *Āśrayāsiddha*',
      '*"The sky-lotus is fragrant, because it is a lotus"* is **Āśrayāsiddha** (its *pakṣa* `"sky-lotus"` lacks any real locus!), whereas *"Sound is a quality, because it is visible"* is **Svarūpāsiddha** (sound exists, yet *visibility* does not reside in sound by its own nature)!',
      '*"Fire is cold, because it is a substance"* is *Āśrayāsiddha*',
      '*"The mountain has fire, because it has blue smoke"* (when no smoke is blue) is *Vyāpyatvāsiddha*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Keep the three *Asiddha* ("unestablished") subtypes razor-sharp! (1) **Āśrayāsiddha** (unestablished *locus/pakṣa*): `"The sky-lotus (*ākāśa-aravinda*) is fragrant, because it has lotusness"`—no sky-lotus exists! (2) **Svarūpāsiddha** (reason’s presence in *pakṣa* is unestablished): `"Sound is a quality, because it is visible (*cākṣuṣatva*)"`—sound exists, yet sound is NOT visible! (3) **Vyāpyatvāsiddha** (pervasion is unestablished due to an unmentioned *upādhi* condition): `"The mountain has smoke, because it has fire"` (or `"because it has wet-fuel fire"` where wetness is required / redundant).',
    teachingTakeaway:
      '3 Asiddhas: **Āśraya** = nonexistent subject (*sky-lotus*); **Svarūpa** = reason absent from existing subject (*sound is visible*); **Vyāpyatva** = conditioned/vitiated *vyāpti*.',
    distractorAnalysis: {
      0: {
        trapName: 'Āśraya/Svarūpa Swap',
        whyTempting: 'Easy translation reversal.',
        refutation: '*Āśraya* = locus/substratum (*pakṣa* = sky-lotus); *Svarūpa* = nature of the *hetu* in the *pakṣa* (visibility absent from sound).',
      },
      2: {
        trapName: 'Bādhita Swap',
        whyTempting: 'Every premise sounds defective.',
        refutation: '`"Fire is cold, because it is a substance"` is **Bādhita** (conclusion directly refuted by tactile perception of heat), NOT *Asiddha* (fire exists and IS a substance)!',
      },
      3: {
        trapName: 'Svarūpa/Vyāpyatva Confusion',
        whyTempting: 'Conditioned property example.',
        refutation: '`"Because it has blue smoke"` when the smoke isn’t blue would fail *svarūpāsiddha* (blue smoke isn’t on the mountain); *vyāpyatvāsiddha* involves a vitiating condition (*upādhi*) invalidating the universal *vyāpti* itself.',
      },
    },
  },
  {
    id: 'log-q222',
    number: 222,
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Gricean Conversational Implicature vs. Truth-Functional Semantics',
    sourceAnchor: 'H. P. Grice, "Logic and Conversation" (1975/1989)',
    stem: 'Why does H. P. Grice invoke **Conversational Implicatures** (specifically the **Maxim of Quantity**: *"Make your contribution as informative as required"*) to defend classical truth-functional `∨` and `⊃` against ordinary-language objections?',
    options: [
      'To prove that `"A or B"` literally entails `"not both A and B"` in every formal logic',
      'To explain that `"A or B"` is *semantically* inclusive (`A ∨ B` is **true** even when both hold!), while a speaker asserting `"A or B"` **conversationally implicates** they don’t know which—or that not both hold—because otherwise Quantity would require asserting the stronger `"A and B"` (which is *cancelable*: `"A or B, in fact both!"`)!',
      'To show that `"If P, Q"` has the exact same truth conditions as `P ∧ Q`',
      'To abandon Classical Logic in favor of Relevance Logic `R`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of Grice’s brilliant defense of Russell/Frege! Why does `"Either Maya is in London or she is in Paris"` sound false or weird if the speaker *knows* she’s in London? Not because inclusive `∨` is the wrong truth table, says Grice, but because of the **Cooperative Principle (Maxim of Quantity + Quality)**: if you knew the stronger `"Maya is in London"`, withholding it to utter the weaker disjunction violates Quantity! Test this with **cancelability**: `"Maya is in London or Paris—in fact, maybe both / actually, I know she’s in London"` doesn’t contradict itself, whereas canceling true *entailment* (`"He’s a bachelor and married"`) crashes into contradiction!',
    teachingTakeaway:
      'Grice’s **Cancelability Test**: `"A or B, in fact both!"` makes sense (so exclusivity is a *Quantity implicature*, NOT semantic meaning of `∨`)!',
    distractorAnalysis: {
      0: {
        trapName: 'Semantic Entailment Confusion',
        whyTempting: 'Natural intuition treats "or" exclusively.',
        refutation: 'Grice’s entire thesis is that exclusive/epistemic-ignorance readings are *pragmatic implicatures*, preserving clean inclusive `∨` semantically.',
      },
      2: {
        trapName: 'Conjunction Error',
        whyTempting: 'None.',
        refutation: 'Grice defended the classical material conditional `¬P ∨ Q` (explaining away `"if ¬P then P⊃Q"` via Quantity—don’t assert `P⊃Q` when you simply know `¬P`!), NEVER `P ∧ Q`.',
      },
      3: {
        trapName: 'Anti-Classical Reversal',
        whyTempting: 'Many opponents cite Grice’s examples against classical `⊃`.',
        refutation: 'Grice himself used conversational implicature *specifically to defend classical truth-functional logic* against Ordinary Language philosophers!',
      },
    },
  },
  // ADVANCED (Q223–Q236)
  {
    id: 'log-q223',
    number: 223,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Ryll-Nardzewski Theorem (Characterization of ℵ₀-Categoricity)',
    sourceAnchor: 'Czesław Ryll-Nardzewski (1959); Lars Svenonius (1959); Erwin Engeler (1959)',
    stem: 'What exact equivalence does the **Ryll-Nardzewski Theorem** prove for a complete countable first-order theory `T` with infinite models?',
    options: [
      '`T` is `ℵ₀`-categorical iff `T` is finitely axiomatizable',
      '`T` is `ℵ₀`-categorical iff `T` admits quantifier elimination in its original language',
      '`T` is **`ℵ₀`-categorical** (unique countable model up to isomorphism) iff for *every* finite `n ≥ 1`, the Stone space **`Sₙ(T)` of complete `n`-types is FINITE** (equivalently, `T` has only finitely many formulas in `n` free variables up to `T`-equivalence, making every `n`-type *isolated/principal*)!',
      '`T` is `ℵ₀`-categorical iff `T` has a unique model of every uncountable cardinality `κ ≥ ℵ₁`',
    ],
    correctIndex: 2,
    correctExplanation:
      'Think about why `DLO` IS `ℵ₀`-categorical while `Th(ℕ, <)` (discrete linear order with `0`) is NOT! In `DLO`, for `n = 2`, there are only **3** complete 2-types (`x₁ < x₂`, `x₁ = x₂`, `x₂ < x₁`)—`Sₙ(DLO)` is **finite** for every `n`! By Ryll-Nardzewski, finiteness of `Sₙ(T)` forces every `n`-type to be *isolated* by a single formula, letting a **back-and-forth** construction match any two countable models element-by-element! In `(ℕ, <)`, by contrast, `x₁` has infinitely many distinct types (`x₁ = 0`, `x₁ = 1`, `x₁ = 2`, …), making `S₁` infinite and creating non-standard countable models (like `ℕ + ℤ`)!',
    teachingTakeaway:
      '**Ryll-Nardzewski**: Countable categoricity (`I(T, ℵ₀) = 1`) ⇔ **only finitely many complete `n`-types `|Sₙ(T)| < ∞`** for every `n` (atomic = saturated at `ℵ₀`)!',
    distractorAnalysis: {
      0: {
        trapName: 'Finite Axiomatizability Myth',
        whyTempting: 'DLO is finitely axiomatizable and `ℵ₀`-categorical.',
        refutation: 'Infinite theory of an equivalence relation with infinitely many infinite classes (or `Th(ℚ, <)` vs. infinite-axiom `ℵ₀`-categorical random graph!) separates the two—and `IΔ₀`/Robinson `Q` are finitely axiomatizable yet nowhere near `ℵ₀`-categorical!',
      },
      1: {
        trapName: 'Signature Dependence Error',
        whyTempting: 'Adding finitely many definable predicates gives QE when `Sₙ(T)` is finite.',
        refutation: 'Quantifier elimination is *language-dependent* (`Th(ℕ, <)` lacks QE without constants, and even an `ℵ₀`-categorical theory like a random graph with defined relations need not have QE in its raw signature), whereas `|Sₙ(T)| < ∞` is invariant!',
      },
      3: {
        trapName: 'Morley Confusion',
        whyTempting: 'Morley covers `κ ≥ ℵ₁`.',
        refutation: '`DLO` is `ℵ₀`-categorical yet fails categoricity at every uncountable `κ`!',
      },
    },
  },
  {
    id: 'log-q224',
    number: 224,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Cantor’s Back-and-Forth Isomorphism Proof for Countable DLOs',
    sourceAnchor: 'Georg Cantor (1895); Joseph Rosenstein, Linear Orderings',
    stem: 'Why does Cantor’s **back-and-forth** proof establishing `(ℚ, <) ≅ (ℚ ∩ (0, 1), <)` (and *any* two countable Dense Linear Orders without endpoints) **require alternating** picking elements back from `B` to `A` as well as forth from `A` to `B`?',
    options: [
      'Because a one-way ("forth-only") greedy embedding could omit elements of the target order `B`—whereas alternating **`aₙ`** (forth, Step `2n`) and **`bₙ`** (back, Step `2n + 1`) along enumerations of both countable sets guarantees the limit map is **BOTH injective (order-preserving) AND surjective onto ALL of `A` and `B`**!',
      'Because `(ℚ, <)` is uncountable, so transfinite recursion up to `ℵ₁` is required',
      'Because back-and-forth works for `(ℝ, <)` and `(ℚ, <)` equally to prove `(ℚ, <) ≅ (ℝ, <)`',
      'Because `DLO` contains a minimum and maximum endpoint that must be paired first',
    ],
    correctIndex: 0,
    correctExplanation:
      'Try building an embedding *forth-only* from `ℚ` into `ℚ`: map `q₀ → 0`, `q₁` above `0` → `2`, `q₂` below `0` → `-2`, never touching `1 ∈ ℚ`—your injective order-embedding can easily **miss `1` forever** (non-surjective)! Cantor’s stroke of genius (1895): fix countable enumerations `A = {a₀, a₁, …}` and `B = {b₀, b₁, …}`. On even steps `2n`, take the *first unmapped `aᵢ ∈ A`* and use density/no-endpoints of `B` to slot its image inside the current order interval; on odd steps `2n+1`, take the *first unmapped `bⱼ ∈ B`* and find its pre-image in `A`! At `ω`, the union covers **100% of `A` and 100% of `B`** as a full order-isomorphism!',
    teachingTakeaway:
      'Forth-only ensures **domain completeness** (injective homomorphism); adding **Back** steps guarantees **surjectivity** onto every target element—turning two countable `DLO`s isomorphic!',
    distractorAnalysis: {
      1: {
        trapName: 'Uncountability Error',
        whyTempting: 'Real numbers are dense too.',
        refutation: '`ℚ` and `ℚ ∩ (0, 1)` are both **countable (`ℵ₀`)**—Cantor’s `ω`-step enumeration strictly requires countability!',
      },
      2: {
        trapName: 'Cantor Cardinality Contradiction',
        whyTempting: 'Both `(ℚ,<)` and `(ℝ,<)` satisfy DLO.',
        refutation: 'No bijection can exist between countable `ℚ` and uncountable `ℝ`—that is precisely why `DLO` fails `2^ℵ₀`-categoricity (`(ℚ, <) ≡ (ℝ, <)` yet `≇`)!',
      },
      3: {
        trapName: 'Endpoint Error',
        whyTempting: 'Bounded intervals `[0, 1]` have endpoints.',
        refutation: 'Open `(0, 1) ∩ ℚ` has **no endpoints**, which is essential so every new element greater/less than all finitely mapped elements still has a valid open slot!',
      },
    },
  },
  {
    id: 'log-q225',
    number: 225,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Dynamic Epistemic Logic & Public Announcement Logic (`[!φ]ψ`)',
    sourceAnchor: 'Jan Plaza (1989); Hans van Ditmarsch, Wiebe van der Hoek & Barteld Kooi, Dynamic Epistemic Logic (2007)',
    stem: 'In **Public Announcement Logic (`PAL`)**—analyzing puzzles like the *Muddy Children*—how does the dynamic update `[!φ]ψ` ("after truthfully announcing `φ` publicly, `ψ` holds") transform the current Kripke epistemic model `(M, w)`?',
    options: [
      'It adds new impossible worlds where `¬φ` holds alongside `φ`',
      'It updates `(M, w)` by **deleting all worlds `v ∈ W` where `M, v ⊭ φ`** (restricting `W` and accessibility `R_a` strictly to `[[φ]]^M`), which explains why true announcements can paradoxically **falsify themselves** (*Moore sentences*: `M, w ⊨ p ∧ ¬K_a p`, yet `[!(p ∧ ¬K_a p)] ¬(p ∧ ¬K_a p)` becomes FALSE because after hearing it, `a` *knows* `p`!)',
      'It replaces knowledge operator `K_a` with classical tautological necessity `□`',
      'Public announcements can never make any previously true epistemic formula false',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of `PAL` as **model-shrinking modal logic**! Before the father speaks in *Muddy Children*, each child can’t tell muddy vs. clean worlds apart (`w R_a v`). A public truthful announcement `[!φ]` **carves out** all `¬φ`-worlds from everyone’s accessibility picture simultaneously (`M|φ`). Because `K_a` quantifies over the *shrunken* set `M|φ`, **non-factual (higher-order) Moore sentences** like `p ∧ ¬K_a p` ("`p` is true and you don’t know it!") are **unsuccessful announcements**: true *before* the announcement (`M, w ⊨ p ∧ ¬K_a p`), yet once `M|φ` eliminates all `¬p`-worlds, `a` now *knows* `p`, making `p ∧ ¬K_a p` **false afterward** (`[!(p ∧ ¬K_a p)] K_a p`)!',
    teachingTakeaway:
      'Public Announcement `[!φ]` = **shrink the Kripke model to `[[φ]]`**; factual truths persist, while **Moore ignorance (`p ∧ ¬Kp`) self-destructs** once announced!',
    distractorAnalysis: {
      0: {
        trapName: 'Expansion vs. Contraction',
        whyTempting: 'Learning "expands" knowledge.',
        refutation: 'Expanding *knowledge* works by **shrinking** the set of indistinguishable possible worlds (`W` gets smaller!), not adding impossible worlds.',
      },
      2: {
        trapName: 'Agent Erasure',
        whyTempting: 'Common knowledge `C_G` resembles `□`.',
        refutation: '`PAL` preserves distinct multi-agent accessibility `R_a, R_b, …` (crucial for *Muddy Children*, where each child sees *others’* foreheads but not her own!).',
      },
      3: {
        trapName: 'Persistence Fallacy',
        whyTempting: 'Wait—purely *atomic/factual* truths DO persist under `[!φ]`.',
        refutation: 'Only positive/factual (Horn/universal-free-of-`¬K`) formulas persist; *ignorance* formulas like `¬K_a p` flip from True to False upon announcing `p`!',
      },
    },
  },
  {
    id: 'log-q226',
    number: 226,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Stalnaker’s `S4.2` Knowledge–Belief Bridge (Defeasibly True Belief)',
    sourceAnchor: 'Robert Stalnaker, "On Logics of Knowledge and Belief" (Phil. Studies, 2006)',
    stem: 'Following Gettier counterexamples and Williamson’s critique, why did **Robert Stalnaker (2006)** model the combined logic of **Knowledge (`K`) and Belief (`B`)** around **`S4.2`** (`KT4` + weak directedness `◇Kφ → K◇φ`) rather than `S5`?',
    options: [
      'Because `S4.2` drops Axiom T (`Kφ → φ`), allowing false knowledge',
      'Because `S4.2` validates **True-Belief-as-defeasible-stability** (`Kφ → φ`, `Kφ → KKφ`, `Bφ → BKφ`, and `Kφ → Bφ`) while **rejecting Axiom 5 (`¬Kφ → K¬Kφ`, Negative Introspection)**—so someone misled by false evidence can *believe* they know `φ` (`B Kφ ∧ ¬φ`) without forcing `S5` omniscience about their own ignorance!',
      'Because `S4.2` equates `Kφ` and `Bφ` (`⊢ Kφ ↔ Bφ`) across all frames',
      'Because `S4.2` corresponds to irreflexive, non-transitive trees',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of Stalnaker’s elegant 2006 bridge between `K` and `B`! If belief `Bφ` requires truth across the *most plausible/normal* worlds (`K`-accessible subset `P(w)`), and knowledge `Kφ` requires truth across *all* epistemically accessible worlds, then: (1) `Kφ → Bφ` ("knowledge entails belief"), (2) `Bφ → BKφ` ("positive certainty: if you believe `φ`, you believe you know `φ`!"), and (3) `Kφ → KKφ` (**4**) + `Kφ → φ` (**T**). Yet if you sit outside the normal belief cluster (`w ∉ P(w)`—misled by false evidence!), you don’t *know* `¬Kφ`, blocking **Axiom 5** while preserving **`S4.2`** (`◇Kφ → K◇φ`, directedness toward the belief core)!',
    teachingTakeaway:
      'Stalnaker’s **`S4.2`** (`KT4 + .2`): keeps factivity (`T`) + positive introspection (`4`) + `Bφ → BKφ` while **dropping Negative Introspection (`5`)** so misled agents can falsely think they know!',
    distractorAnalysis: {
      0: {
        trapName: 'T-Drop Confusion',
        whyTempting: 'Defeasibility sounds non-factive.',
        refutation: 'Stalnaker keeps full **Axiom T (`Kφ → φ`)** for knowledge (`S4.2` extends `S4 = KT4`); it is *belief `B`* that can be false!',
      },
      2: {
        trapName: 'Knowledge/Belief Collapse',
        whyTempting: 'Notice `Bφ → BKφ` holds in `KD45` bridges.',
        refutation: '`Kφ → Bφ` is strict (`Bφ ⊬ Kφ`): you can falsely believe `φ` without knowing it.',
      },
      3: {
        trapName: 'Frame Geometry Swap',
        whyTempting: 'GL uses irreflexive frames.',
        refutation: '`S4.2` frames are **reflexive, transitive, and weakly directed/convergent** (`∀w,v,u (wRv ∧ wRu ⇒ ∃z (vRz ∧ uRz))`), NOT irreflexive!',
      },
    },
  },
  {
    id: 'log-q227',
    number: 227,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Kleene’s Recursion Theorem & Self-Reproducing Programs (Quines)',
    sourceAnchor: 'Stephen Cole Kleene (1938); Michael Sipser, Introduction to the Theory of Computation (§6.1)',
    stem: 'What foundational computability guarantee does **Kleene’s Second Recursion Theorem** provide—enabling self-printing programs ("quines") and diagonal virus/compiler constructions?',
    options: [
      'Every computable function has a unique smallest program index `e`',
      'For **any** total computable program-transformer `f(x)`, there exists an index (program) `e` that computes the **exact same partial function as `f(e)`** (`φ_e ≃ φ_{f(e)}`)—allowing any Turing machine to obtain and manipulate **its own source code `e`** as data!',
      'Every Turing machine can decide in finite steps whether its own index `e` halts on input `e`',
      'Kleene’s Recursion Theorem applies strictly to primitive recursive functions, not partial recursive ones',
    ],
    correctIndex: 1,
    correctExplanation:
      'Compare Kleene’s Recursion Theorem directly to the Diagonal Lemma! Just as Carnap’s Diagonal Lemma builds `σ ↔ A(⌜σ⌝)` for syntax, Kleene’s Recursion Theorem builds a program `e` whose input-output behavior equals `f(e)`: `φ_e(y) = φ_{f(e)}(y)` (using Kleene’s **`s-m-n` theorem** to bake a program’s own index `d` into `s(d, d)`!). Set `f(e)` = `"output the constant string e"`, and `e` prints its own source code (a **quine**)! Set `f(e)` = `"test if e halts on 0; if so, loop"` to give an instant 3-line proof of Rice’s Theorem and Halting undecidability!',
    teachingTakeaway:
      'Kleene’s Recursion Theorem (`∃e: φ_e ≃ φ_{f(e)}`) is the **computability twin of the Diagonal Lemma**: any program can effortlessly receive and inspect **its own source code `e`**!',
    distractorAnalysis: {
      0: {
        trapName: 'Uniqueness/Minimality Error',
        whyTempting: 'Kolmogorov complexity studies shortest descriptions.',
        refutation: 'By padding (`noop`), every computable function has *infinitely many* indices—and finding minimal indices is uncomputable!',
      },
      2: {
        trapName: 'Halting Violation',
        whyTempting: 'Knowing its own code sounds omniscient.',
        refutation: 'Having its own source code `e` does *not* allow a machine to solve its own Halting behavior—in fact, the Recursion Theorem immediately *proves* `HALT` unsolvable!',
      },
      3: {
        trapName: 'Scope Understatement',
        whyTempting: 'Confuses Recursion Theorem with Primitive Recursion.',
        refutation: 'Kleene’s Recursion Theorem is specifically a theorem about **universal partial computable functions (`φ_e`)** via `s-m-n`!',
      },
    },
  },
  {
    id: 'log-q228',
    number: 228,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Post’s Theorem & The Arithmetical Hierarchy (`Σₙ⁰`, `Πₙ⁰`, `0^(n)`)',
    sourceAnchor: 'Emil Post (1944/1948); Hartley Rogers, Theory of Recursive Functions and Effective Computability',
    stem: 'How does **Emil Post’s Theorem** unify logical quantifier alternation (**Arithmetical Hierarchy** `Σₙ⁰ / Πₙ⁰`) with computability-theoretic **Turing Jumps (`0′`, `0″`, …)**?',
    options: [
      'Every `Π₂⁰` set is already decidable by an ordinary Turing machine without an oracle',
      'A set `A ⊆ ℕ` belongs to **`Σ_{n+1}⁰`** iff `A` is **recursively enumerable in the `n`-th Turing jump `0^(n)`** (equivalently, `A` is `Δ_{n+1}⁰ = Σ_{n+1}⁰ ∩ Π_{n+1}⁰` iff `A` is **computable with oracle `0^(n)`**—e.g., `HALT` is `Σ₁⁰`, and `TOTAL` `"{e : ∀x φ_e(x)↓}"` is `Π₂⁰`-complete `≡ 0″`!)',
      'Every arithmetically definable set sits below `0′` in Turing degree',
      'Alternating bounded quantifiers (`∀x < b ∃y < b`) climbs higher in the Arithmetical Hierarchy',
    ],
    correctIndex: 1,
    correctExplanation:
      'Post’s Theorem is the Rosetta Stone linking logic’s quantifiers to Turing’s oracles! Level 0 (`Δ₀⁰ = Σ₀⁰ = Π₀⁰`) = bounded quantifiers only (computable sets). Add one unbounded `∃`: **`Σ₁⁰`** = Recursively Enumerable (`HALT`, `0′`-equivalent). Add `∀∃`: **`Π₂⁰`** (`∀x ∃y T(e, x, y)` = **Totality `TOT`** of a Turing machine, `Π₂⁰`-complete, computable only with **`0″`** oracle, NOT even `0′`-RE!). In general: `Σ_{n+1}⁰ = RE(0^(n))` and `Δ_{n+1}⁰ = ≤_T 0^(n)`!',
    teachingTakeaway:
      'Post’s Hierarchy Bridge: **`Δₙ⁰` = decidable via `0^(n-1)`**; **`Σₙ⁰` = RE via `0^(n-1)`** (`HALT` = `Σ₁⁰`, `TOT` = `Π₂⁰`-complete, `Fin` = `Σ₂⁰`-complete)!',
    distractorAnalysis: {
      0: {
        trapName: 'Hierarchy Collapse',
        whyTempting: 'Bounded quantifiers are decidable.',
        refutation: '`TOT` (`{e : ∀x ∃y T(e,x,y)}`) is `Π₂⁰`-complete—strictly harder than the Halting Problem `0′`!',
      },
      2: {
        trapName: 'Turing-Jump Collapse Myth',
        whyTempting: 'Thinks `0′` solves all arithmetic.',
        refutation: 'By Turing’s Theorem relativized, `0′ < 0″ < 0‴ < …` climbs strictly upward forever, and true arithmetic `Th(ℕ)` lies above *every* finite level `Σₙ⁰`!',
      },
      3: {
        trapName: 'Bounded-Quantifier Error',
        whyTempting: 'Bounded alternation does climb the *Polynomial* Hierarchy (`PH`)!',
        refutation: 'In computability’s Arithmetical Hierarchy, *bounded* quantifiers (`∀x < b`) add zero Turing complexity (`Δ₀⁰` stays computable)!',
      },
    },
  },
  {
    id: 'log-q229',
    number: 229,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Łukasiewicz `Ł_∞` & McNaughton’s Theorem',
    sourceAnchor: 'Jan Łukasiewicz & Alfred Tarski (1930); Robert McNaughton, "A Theorem About Infinite-Valued Sentential Logic" (JSL, 1951)',
    stem: 'In infinite-valued **Łukasiewicz Logic `Ł_∞`** (truth values `[0, 1]`, `¬x = 1 − x`, `x → y = min(1, 1 − x + y)`), what exact class of functions `[0, 1]ⁿ → [0, 1]` can be represented by propositional formulas according to **McNaughton’s Theorem** (1951)?',
    options: [
      'Every smooth infinitely differentiable function on `[0, 1]ⁿ`',
      'Only discrete step functions taking values in `{0, 0.5, 1}`',
      'Precisely the **continuous, piecewise-linear functions with integer coefficients** on `[0, 1]ⁿ` (and a formula is a tautology of `Ł_∞` iff it evaluates to `1` everywhere on `[0, 1]ⁿ`, axiomatized completely by Wajsberg’s 4 axioms / MV-algebras!)',
      'Every discontinuous Borel measurable function on `[0, 1]ⁿ`',
    ],
    correctIndex: 2,
    correctExplanation:
      'Because `Ł_∞` builds every formula exclusively from `1 − x` and `min/max/truncated addition` (`x ⊕ y = min(1, x + y)`), every formula induces a **continuous piecewise-linear function with integer slopes and intercepts** on `[0, 1]ⁿ`! In 1951 Robert McNaughton proved the astonishing **converse**: *every* continuous piecewise-linear function with integer coefficients on `[0, 1]ⁿ` is expressible by an `Ł_∞` formula (forming the foundation of Chang’s **MV-algebras**, `C(X)`-type functional analysis, and Mundici’s `AF C*`-algebra bridges)!',
    teachingTakeaway:
      'McNaughton’s Theorem: `Ł_∞` formulas over `[0, 1]ⁿ` = **continuous, integer-coefficient piecewise-linear functions** (why `Ł_∞` cannot represent discontinuous Gödel/Product jumps)!',
    distractorAnalysis: {
      0: {
        trapName: 'Smoothness Error',
        whyTempting: 'Both are continuous on `[0, 1]`.',
        refutation: '`min` and `max` create sharp *corners/kinks* (`x → x²` is smooth yet *not* piecewise-linear, hence NOT representable in `Ł_∞`!).',
      },
      1: {
        trapName: 'Finite-Valued Collapse',
        whyTempting: 'Confuses `Ł_∞` with `Ł₃`.',
        refutation: '`Ł_∞` is *infinite-valued* over all of `[0, 1]`—continuous piecewise-linear ramps interpolate smoothly across every real in `[0, 1]`.',
      },
      3: {
        trapName: 'Continuity Violation',
        whyTempting: 'Gödel fuzzy logic `G_∞` has a discontinuous jump at `x → y = 1` vs `y`.',
        refutation: 'Unlike Gödel’s intuitionistic-fuzzy conditional, Łukasiewicz’s `min(1, 1 − x + y)` is *strictly continuous* everywhere—discontinuous functions cannot be expressed in `Ł_∞`!',
      },
    },
  },
  {
    id: 'log-q230',
    number: 230,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Subvaluationism (Hyde / Jaśkowski) vs. Supervaluationism',
    sourceAnchor: 'Stanisław Jaśkowski (1948); Dominic Hyde, "From Heaps and Gaps to Heaps of Gluts" (Mind, 1997)',
    stem: 'Dominic Hyde (1997) formulated **Subvaluationism** as the exact paraconsistent dual to Kit Fine’s Supervaluationism over classical precisifications `p`. How do they diverge on **truth definitions, Conjunction Introduction, and Explosion**?',
    options: [
      'Supervaluationism validates `A ∧ ¬A` while Subvaluationism validates Disjunctive Syllogism',
      'Supervaluationism requires truth in **ALL** precisifications (creating *gaps* where `p` holds in some and fails in others, keeping Adjunction while violating truth-functionality of `∨`); **Subvaluationism** defines truth as true in **AT LEAST ONE** precisification (creating *gluts* `A` AND `¬A` both subtrue at borderline points, **validating `LEM` & `LNC`**, **blocking Explosion** AND **invalidating Adjunction `A, B ⊬ A ∧ B`**!)',
      'Both Supervaluationism and Subvaluationism validate `A, B ⊢ A ∧ B` (Adjunction)',
      'Subvaluationism rejects Law of Excluded Middle (`p ∨ ¬p`) across borderline cases',
    ],
    correctIndex: 1,
    correctExplanation:
      'Look at the breathtaking duality (`∀p` vs. `∃p`)! In **Supervaluationism (`∀p`)**, a borderline sentence `Bald(b)` is true in `p₁` and false in `p₂` → **neither** supertrue nor superfalse (Gap), `A, B ⊢ A ∧ B` holds (`∀p(A∧B)`), while `⊢ A ∨ B` breaks truth-functionality (`(A ∨ ¬A)` supertrue). Flip `∀p` to **`∃p` (Subvaluationism)**: `Bald(b)` is true in `p₁` AND `¬Bald(b)` is true in `p₂` → **BOTH** are subtrue (**Glut**)! Now watch what flips: `A, ¬A ⊬ q` (**Explosion FAILS!**), yet `A` (at `p₁`) + `B` (at `p₂`) do NOT guarantee any *single* precisification satisfies `A ∧ B`—so **Adjunction (`A, B ⊬ A ∧ B`) fails**, just like Jaśkowski’s non-adjunctive `D₂`!',
    teachingTakeaway:
      '**Super (`∀p`)** = Gaps + non-truth-functional `∨` (keeps `∧`-Intro); **Sub (`∃p`)** = Gluts + paraconsistent (`A, ¬A ⊬ B`) + **drops Adjunction (`A, B ⊬ A ∧ B`)**!',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Dual Reversal',
        whyTempting: 'Swaps the two names.',
        refutation: 'Supervaluationism is *consistent/paracomplete* (never makes `A ∧ ¬A` supertrue); Subvaluationism is *paraconsistent* (drops Adjunction and Disjunctive Syllogism!).',
      },
      2: {
        trapName: 'Adjunction Oversight',
        whyTempting: 'Almost every textbook logic keeps `A, B ⊢ A ∧ B`.',
        refutation: 'Because `∃p A` and `∃p′ B` may witness *different* precisifications `p ≠ p′`, Subvaluationism famously **drops Adjunction** (`A, ¬A` are both subtrue while `A ∧ ¬A` is subfalse in every classical `p`!).',
      },
      3: {
        trapName: 'K₃ Confusion',
        whyTempting: 'Gap logics drop LEM.',
        refutation: 'Both Supervaluationism and Subvaluationism evaluate classical tautologies inside classical precisifications, so **both validate `p ∨ ¬p`**!',
      },
    },
  },
  {
    id: 'log-q231',
    number: 231,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Buridan’s Sophismata & Conditional Bridge Paradoxes',
    sourceAnchor: 'Jean Buridan, Sophismata (c. 1340, Ch. 8); Stephen Read (2002)',
    stem: 'In Jean Buridan’s medieval *Sophismata*, suppose Socrates utters ONLY one proposition: **"If Socrates speaks truly (`T`), then Socrates is a donkey (`D`)"** (or equivalently, Plato says `"God exists"` and Socrates says `"What Plato says and what I say do not have the same truth value"`). Why does Buridan’s Bridge Principle **`"If what I am saying is true, then God exists"`** force **Socrates to prove God exists** via Curry-like reasoning?',
    options: [
      'Because Buridan rejects `p → p` in medieval supposition theory',
      'Because every proposition *signifies* its own truth according to Buridan: assuming the conditional `S ≡ (Tr(S) → G)` is true makes `Tr(S)` true, which detaches `G` ("God exists")—and if `S` were false, the antecedent `Tr(S)` would be false, making the conditional `Tr(S) → G` *true* anyway (contradiction unless `G` holds!)',
      'Because Buridan holds false sentences imply everything by Explosion alone',
      'Because medieval terminist logicians banned conditional propositions containing `"God"`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Long before Haskell Curry (1942!), **Jean Buridan** (~1340) discovered the *negation-free* paradox of self-referential conditionals (and conditional validity *consequentia*)! Let `S` say `"If S is true, then God exists"` (`Tr(S) → G`). Could `S` be **false**? In classical/medieval conditional logic, a conditional is false *only* if its antecedent is true and consequent false (`Tr(S)` true & `¬G`)—Wait: if `S` is false, then `Tr(S)` is FALSE, making `"If Tr(S) then G"` **TRUE**! So `S` CANNOT be false (`S` MUST be true!). And once `S` is true (`Tr(S)`), Modus Ponens immediately yields **"God exists"** (`G`)! Buridan escaped by distinguishing a sentence’s *signification* from *virtual self-truth entailment* (requiring semantic truth for a sentence’s own assertion to avoid Curry triviality)!',
    teachingTakeaway:
      '**Buridan (c. 1340)** beat Curry by 600 years: `"If S is true, then God exists"` cannot be false (false antecedent makes the conditional true!)—forcing `S` true and hence `G` by MP!',
    distractorAnalysis: {
      0: {
        trapName: 'Identity Denial',
        whyTempting: 'None.',
        refutation: 'Buridan completely accepted identity (`p → p`) and standard medieval *consequentiae*.',
      },
      2: {
        trapName: 'Explosion Irrelevance',
        whyTempting: 'Explosion creates triviality from `⊥`.',
        refutation: 'Just like Curry’s Paradox, Buridan’s Bridge Sophism uses **zero contradiction (`p ∧ ¬p`)**—only Conditional truth conditions + Modus Ponens!',
      },
      3: {
        trapName: 'Censorship Myth',
        whyTempting: 'Medieval Church context.',
        refutation: 'Scholastic logicians used `"God exists"` (`Deum esse`) and `"A man is a donkey"` (`hominem esse asinum`) precisely as textbook stand-ins for **`⊤` (necessary truth)** and **`⊥` (absurdity)**!',
      },
    },
  },
  {
    id: 'log-q232',
    number: 232,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Escaping Fitch’s Knowability Paradox: Dummett vs. Tennant',
    sourceAnchor: 'Michael Dummett (2001); Neil Tennant, The Taming of the True (1997)',
    stem: 'How do **Michael Dummett** (via Intuitionistic Logic) and **Neil Tennant** (via *Cartesian propositions*) respectively rescue Anti-Realism from **Fitch’s Knowability Collapse** (`∀p (p → ◇Kp) ⊢ ∀p (p → Kp)`)?',
    options: [
      'Both deny that knowledge is factive (`Kφ → φ`)',
      'Dummett uses **Intuitionistic Logic** so deriving `¬(p ∧ ¬Kp)` (`¬∀p` non-omniscience negation) only yields `¬¬(p → Kp)`, blocking classical **Double Negation Elimination** to `p → Kp` (leaving Fitch’s proof short of `∀p (p → Kp)`!); **Neil Tennant** restricts Anti-Realism to **Cartesian propositions** `φ` where `Kφ` is *individually consistent* (`(p ∧ ¬Kp)` is *non-Cartesian* because `K(p ∧ ¬Kp)` is provably contradictory!)',
      'Dummett rejects `K(A ∧ B) → KA ∧ KB`, while Tennant accepts `∀p(p → Kp)` as a welcome consequence',
      'Both argue that `◇Kp` holds only for mathematical theorems and never empirical facts',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice the two surgical points where Fitch’s proof can be stopped! Starting from `∀p(p → ◇Kp)`, substituting `p ∧ ¬Kp` yields `¬(p ∧ ¬Kp)` ("there are no *actually unknown* truths"—already uncomfortable, yet NOT `p → Kp`!). In **Classical Logic**, `¬(p ∧ ¬Kp)` simplifies to **`p → Kp`**! **Dummett** notes that in **Intuitionistic Logic**, `¬(p ∧ ¬Kp)` only gives `p → ¬¬Kp`, NOT `p → Kp` (though critics note `¬(p ∧ ¬Kp)` still denies *actual* unknown truths!). **Neil Tennant (1997)** diagnoses `(p ∧ ¬Kp)` as self-defeating (*non-Cartesian*: `K(p ∧ ¬Kp) ⊢ ⊥`), restricting `p → ◇Kp` to *Cartesian* `p` (`K p ⊬ ⊥`)!',
    teachingTakeaway:
      'Fitch blocks: **Dummett** stops `¬(p ∧ ¬Kp)` from turning into `p → Kp` via Intuitionism; **Tennant** bans self-refuting instantiations (`Kφ ⊬ ⊥`, *Cartesian* truths only)!',
    distractorAnalysis: {
      0: {
        trapName: 'Factivity Denial',
        whyTempting: 'Replacing `K` with *justifiably believable* `B` does evade Fitch!',
        refutation: 'While *belief* versions evade Fitch by dropping factivity, neither Dummett nor Tennant denies that genuine *knowledge* entails truth (`Kφ → φ`).',
      },
      2: {
        trapName: 'Omniscience Embraced Error',
        whyTempting: 'Nobody likes admitting defeat.',
        refutation: 'Tennant explicitly calls human omniscience absurd and crafts his Cartesian restriction *precisely* to stop Fitch’s collapse.',
      },
      3: {
        trapName: 'Empirical Exclusion',
        whyTempting: 'Dummett originally discussed verificationism across all domains.',
        refutation: 'Both Dummett’s semantic anti-realism and Tennant’s Cartesian restriction apply across empirical truth as well as mathematics.',
      },
    },
  },
  {
    id: 'log-q233',
    number: 233,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Satpratipakṣa (Counterbalanced Reason) vs. Bādhita (Sublated Reason)',
    sourceAnchor: 'Annambhaṭṭa, Tarkasaṃgraha §52, §54; Gautama, Nyāya Sūtra 1.2.7–9',
    stem: 'In Nyāya’s 5-fold *hetvābhāsa* system, how do **Satpratipakṣa** ("counterbalanced reason") and **Bādhita** ("sublated/contradicted reason") differ as *epistemic defeaters* of an otherwise syntactically well-formed inference?',
    options: [
      'Both fail Condition 1 (*pakṣadharmatā*) because the *hetu* does not occur in the *pakṣa*',
      'In **Satpratipakṣa**, two equally matched inferences clash in stalemate (Infer 1: `"Sound is eternal because audible"`; Infer 2: `"Sound is non-eternal because produced"`—neither settles the debate alone); in **Bādhita**, the conclusion itself (`sādhya`) is **directly overthrown by an unchallenged stronger *pramāṇa*** like perception (`"Fire is cold because it is a substance"` is refuted immediately by feeling heat!)',
      '*Satpratipakṣa* is overruled by perception, whereas *Bādhita* is a stalemate between two inferences',
      'Both *Satpratipakṣa* and *Bādhita* are accepted as valid by Dignāga inside his *Hetucakra*',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of modern defeasible/non-monotonic reasoning! Neither *Satpratipakṣa* nor *Bādhita* breaks *trairūpya* syntactically on paper in isolation—they represent **external epistemic defeat**: (1) **Satpratipakṣa** (*"having an equally strong rival reason"*): you offer inference `A ⇒ S` while an opponent offers equally plausible `B ⇒ ¬S`, creating a symmetrical **rebutting stalemate** (`S` vs. `¬S`) suspending judgment until one *hetu* is shown defective; (2) **Bādhita** (*"stultified/sublated"*): perception (`pratyakṣa`, epistemically prior/stronger than inference!) already establishes **`¬S`** directly (`"Fire is hot"` defeats `"Fire is cold because it is a substance"` on sight)!',
    teachingTakeaway:
      '**Satpratipakṣa** = peer **inference vs. inference** stalemate (`H₁⇒S` vs. `H₂⇒¬S`); **Bādhita** = stronger **perception vs. inference** knockout (`Fire is hot` directly refutes `S`)!',
    distractorAnalysis: {
      0: {
        trapName: 'Asiddha Confusion',
        whyTempting: 'Failing in *pakṣa* is classic.',
        refutation: 'In `"Fire is cold because it is a substance"`, fire *genuinely IS* a substance (Condition 1 passes!)—it fails *Bādhita* because the *conclusion* clashes with perception!',
      },
      2: {
        trapName: 'Exact Pair Flip',
        whyTempting: 'Both defeat conclusions.',
        refutation: '*Pratipakṣa* means "counter-thesis/opponent argument" (*Sat-pratipakṣa* = balanced inference stalemate); *Bādhita* means "blocked/overridden by stronger pramāṇa" (e.g., perception).',
      },
      3: {
        trapName: 'Dignāga Over-Inclusion',
        whyTempting: 'Dignāga wrote the *Hetucakra*.',
        refutation: 'Dignāga deliberately excluded *Satpratipakṣa* (saying two valid *trairūpya* inferences cannot genuinely contradict!) and handled perceptual clash differently; *Satpratipakṣa* & *Bādhita* as distinct categories belong distinctively to **Nyāya**.',
      },
    },
  },
  {
    id: 'log-q234',
    number: 234,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Gaṅgeśa on Sāmānyalakṣaṇa-pratyāsatti (Perceiving All Smoke via Universals)',
    sourceAnchor: 'Gaṅgeśa, Tattvacintāmaṇi (Sāmānyalakṣaṇaprakaraṇa); B. K. Matilal, Perception (1986)',
    stem: 'How does Navya-Nyāya solve **Humean inductive skepticism** (how can observing a few smoky kitchens justify the *universal* pervasion `"ALL smoke everywhere has fire"`?) via **Sāmānyalakṣaṇa-pratyāsatti**?',
    options: [
      'By claiming human memory stores a sensory snapshot of every future mountain',
      'By proposing an extraordinary sensory contact (*alaukika-sannikarṣa*): when you perceive a single patch of smoke, you perceive the real universal **smokehood (*dhūmatva*)** inhering in it—and that universal serves as an epistemic bridge presenting *all* smoke-particulars generically so `tarka` + observation grasp universal *vyāpti* (`dhūmatvāvacchedakena`) directly!',
      'By arguing *vyāpti* is purely an arbitrary linguistic convention with no link to perception',
      'By borrowing Cārvāka’s rejection of all universal generalizations',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of Nyāya’s bold realist solution to the **Problem of Induction**! Cārvākas raised Hume’s challenge 1,000 years before Hume: *"Even if you observed 10,000 smoky fires, how do you know the 10,001st smoke won’t lack fire?"* Gaṅgeśa argues ordinary perception + *vyabhicārādarśana* (observing zero counterexamples) + *tarka* isn’t enough unless the universal **`smokehood` (`dhūmatva`)** connects us directly to *all* instances of smoke: via **sāmānyalakṣaṇa-pratyāsatti** ("extraordinary contact mediated by a universal"), grasping `dhūmatva` in *this* kitchen smoke puts all smoke *qua* smoke in cognitive view—enabling genuine universal knowledge of *vyāpti*!',
    teachingTakeaway:
      'Nyāya vs. Induction Skepticism: Perceiving `smokehood` (*dhūmatva*) gives **sāmānyalakṣaṇa** cognitive contact with *all* smoke *qua* smoke—paired with *tarka* and non-observation of exceptions (*vyabhicārāgraha*)!',
    distractorAnalysis: {
      0: {
        trapName: 'Omniscient-Memory Caricature',
        whyTempting: 'Misreads "perceiving all smoke."',
        refutation: 'Nyāya explicitly denies you perceive every individual hill’s spatial details; you grasp all smoke *solely under the generic aspect of smokehood* (*sāmānya-rūpeṇa*).',
      },
      2: {
        trapName: 'Conventionalist Misattribution',
        whyTempting: 'Modern nominalism calls universals linguistic.',
        refutation: 'Navya-Nyāya is fiercely realist: *dhūmatva* and *vyāpti* are objective mind-independent relations in reality.',
      },
      3: {
        trapName: 'Cārvāka Inversion',
        whyTempting: 'Cārvāka sparked this debate.',
        refutation: 'Gaṅgeśa invented *sāmānyalakṣaṇa* defense *specifically to refute* Cārvāka inductive skepticism!',
      },
    },
  },
  {
    id: 'log-q235',
    number: 235,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Tarski’s 1966 Permutation-Invariance Criterion for Logical Constants',
    sourceAnchor: 'Alfred Tarski, "What are Logical Notions?" (1966/1986); Gila Sher (1991); Vann McGee (1996)',
    stem: 'To rescue his 1936 definition of logical consequence (`Γ ⊨ φ`) from arbitrarily classifying `"x is red ⊨ x is colored"` as logical truth, Alfred Tarski proposed in 1966 that **logical constants** (`∧, ¬, ∀, =`) are distinguished by **Permutation Invariance**. What does this criterion say, and what famous puzzle does **Vann McGee (1996)** raise against it?',
    options: [
      'A notion is logical iff it changes its denotation under every domain bijection',
      'A notion is logical iff it is **invariant under ALL permutations (bijections `π: D → D`)** of the domain—i.e., topic-neutral, blind to *which* objects are which (`∀`, `=`, `|X| ≥ ℵ₀` survive, while `"red"` and `"Socrates"` fail!); **McGee (1996)** objected that it becomes **TOO permissive** because arbitrary cardinality-dependent or set-theoretic quirks like `"Wombat (if CH holds) else Unicorn"`-or `"there are infinitely many things"` (`∃^{≥ℵ₀}`) count as logical constants!',
      'Tarski’s criterion proves that identity (`=`) is NOT a logical constant',
      'Permutation invariance admits `"is a bachelor"` as a logical predicate',
    ],
    correctIndex: 1,
    correctExplanation:
      'Following Felix Klein’s *Erlangen Program* (geometry = invariants under transformations!), Tarski (1966) defined logic as invariants under **all domain bijections `π: D → D`**! Check: swap Socrates with the Moon—`∀x` and `=` stay completely invariant (`π(a)=π(b) ⇔ a=b`), whereas `"is red"` breaks instantly! **Surprise**: *quantifiers of every cardinality* (`∃!₅`, `∃^{≥ℵ₀}` "there exist infinitely many", and **Second-Order `∀X`**!) are *also* permutation-invariant! Worse still, Vann McGee (1996) built **"Wombat-style" operators** sensitive to the *size of the universe `|D|`* (say, `"all"` if `|D| ≥ 2^{ℵ₀}` and `"none"` otherwise)—permutation-invariant on every `D`, yet wildly non-logical across domains!',
    teachingTakeaway:
      'Tarski 1966 (**Permutation Invariance**) bans `"red"` & `"bachelor"`, YET admits **infinite/cardinality quantifiers (`∃^{≥ℵ₀}`)** and McGee’s bizarre **domain-size-switching** operators!',
    distractorAnalysis: {
      0: {
        trapName: 'Invariance/Variance Flip',
        whyTempting: 'Easy reversal.',
        refutation: 'Logical notions are *insensitive* to object identity, meaning they stay **invariant** (fixed) under all permutations `π`.',
      },
      2: {
        trapName: 'Identity Misclassification',
        whyTempting: 'Wittgenstein/Quine occasionally debated `=`.',
        refutation: 'Since every bijection satisfies `a = b ⇔ π(a) = π(b)`, **identity `=`** is the textbook paradigm of a permutation-invariant logical constant!',
      },
      3: {
        trapName: 'Analyticity Error',
        whyTempting: '"All bachelors are unmarried" is analytic.',
        refutation: 'A bijection mapping a bachelor `a` to a married person `π(a)` does NOT preserve `"bachelor"`, cleanly excluding it from Tarskian logical notions.',
      },
    },
  },
  {
    id: 'log-q236',
    number: 236,
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Gärdenfors’s Belief-Revision Triviality Theorem (Ramsey Test Clash)',
    sourceAnchor: 'Peter Gärdenfors, "Belief Revisions and the Ramsey Test for Conditionals" (Phil. Review, 1986)',
    stem: 'Parallel to Lewis’s probabilistic triviality result, what did **Peter Gärdenfors (1986)** prove happens when you combine the qualitative **AGM Ramsey Test** (`(A > B) ∈ K` iff `B ∈ K * A`, where `K * A` revises belief state `K` by `A`) with minimal AGM Belief-Revision postulates?',
    options: [
      'AGM belief revision makes every counterfactual conditional vacuously true',
      'No non-trivial AGM belief-revision model can satisfy **Monotonicity of Revision** (`if K ⊆ K′, then K * A ⊆ K′ * A` for expansions), **Preservation** (`if ¬A ∉ K and B ∈ K, then B ∈ K * A`), and the **Ramsey Test** together—forcing an impossible collapse unless you restrict the Ramsey Test (`A > B` isn’t a belief inside `K`!) or weaken Preservation!',
      'Gärdenfors proved the Ramsey Test validates Contraposition for every conditional',
      'AGM revision requires an agent to believe infinitely many contradictions simultaneously',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as David Lewis broke probabilistic Adams’s Thesis (`P(A→B) = P(B|A)`), **Peter Gärdenfors (1986)** broke its qualitative twin, the **AGM Ramsey Test** (`(A > B) ∈ K ⇔ B ∈ K * A`)! Take three mutually incompatible hypotheses `A, B, C` (`¬(A∧B)` etc.) consistent individually with `K`. Expand `K` to `K⁺_A` (`A ∈ K⁺_A`) and `K⁺_B`. By Preservation, `¬(A ∨ B)` vs. conditional updates forces any non-trivial belief system with at least three disjoint possibilities into inconsistency if `A > B` sits inside `K` and triggers `Preservation` + `Monotonicity`! Moral (echoing Adams/Edgington): conditionals express **tests on belief states**, not ordinary propositions stored inside `K`!',
    teachingTakeaway:
      '**Gärdenfors (1986)** = qualitative twin of **Lewis (1976)**: AGM `Preservation` + `Ramsey Test` (`(A>B) ∈ K ⇔ B ∈ K*A`) **trivializes** unless conditionals sit outside factual belief `K`!',
    distractorAnalysis: {
      0: {
        trapName: 'Vacuity Distortion',
        whyTempting: 'Confuses AGM triviality with material vacuity.',
        refutation: 'Gärdenfors’s collapse restricts the entire space to trivial 2-possibility belief states (no 3 mutually exclusive non-absurd alternatives!), not vacuous conditionals.',
      },
      2: {
        trapName: 'Contraposition Error',
        whyTempting: 'None.',
        refutation: 'Ramsey-Test conditionals notably *violate* Contraposition and Antecedent Strengthening.',
      },
      3: {
        trapName: 'Paraconsistent Confusion',
        whyTempting: 'AGM includes inconsistency recovery.',
        refutation: 'AGM models explicitly assume belief sets `K` are **consistent** (unless revising by `⊥`)—that is literally why `K * A` swaps beliefs instead of exploding.',
      },
    },
  },
  // EXPERT (Q237–Q250)
  {
    id: 'log-q237',
    number: 237,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Ehrenfeucht–Fraïssé Games & Finite-Rank Quantifier Equivalence',
    sourceAnchor: 'Roland Fraïssé (1954); Andrzej Ehrenfeucht (1961); Leonid Libkin, Elements of Finite Model Theory',
    stem: 'In a finite-vocabulary relational **Ehrenfeucht–Fraïssé (EF) game** `G_k(A, B)` of `k` rounds between **Spoiler** (seeking to exhibit a difference) and **Duplicator** (seeking to preserve a partial isomorphism), what exact logical theorem holds?',
    options: [
      'Duplicator has a winning strategy in `G_k(A, B)` iff `A` and `B` are fully isomorphic (`A ≅ B`), even on uncountable models',
      'Duplicator has a winning strategy in the `k`-round EF game `G_k(A, B)` iff structures `A` and `B` satisfy the **exact same FOL sentences of quantifier rank `≤ k`** (`A ≡_k B`)—giving the canonical finite-model tool for proving properties like **Graph Connectivity** or **Even Cardinality** are NOT first-order definable!',
      'Spoiler wins `G_k(A, B)` iff `A` and `B` agree on all existential sentences',
      'EF games work only on infinite structures and fail completely on finite graphs',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of why EF games rule Finite Model Theory! Suppose you want to prove **Even Cardinality** (`|A|` is even) or **Graph Connectivity** cannot be expressed by *any* FOL sentence `φ`. Let `φ` have quantifier rank `k`. Choose two finite graphs `A, B` larger than `2^k`—say `A` is a single cycle of length `2^{k+1}` (connected!), while `B` is TWO disjoint cycles of length `2^k` each (disconnected!). In `k` rounds, Spoiler can only inspect radius-`2^k` local neighborhoods around `k` pebbles (Gaifman locality!), where both graphs look locally identical—so **Duplicator wins `G_k(A, B)`**! By the EF Theorem, `A ⊨ φ ⇔ B ⊨ φ`, proving **no FOL sentence `φ` of any rank `k` can define Connectivity**!',
    teachingTakeaway:
      'Duplicator wins `k`-round EF game `G_k(A, B)` ⇔ **`A ≡_k B`** (agree on all FOL sentences of quantifier rank `≤ k`)—the master weapon proving Graph Connectivity & Evenness aren’t FOL-definable!',
    distractorAnalysis: {
      0: {
        trapName: 'Finite vs. Infinite Game Error',
        whyTempting: 'Infinite `ω`-round games force isomorphism on *countable* structures.',
        refutation: 'A **finite `k`-round** game tests only `k`-rank equivalence `≡_k`, NOT full isomorphism (`A ≅ B` fails even on finite structures of different sizes `2^k` vs. `2^k + 1`)!',
      },
      2: {
        trapName: 'Spoiler/Duplicator Flip',
        whyTempting: 'Easy player swap.',
        refutation: '**Spoiler** wins iff there *exists* a rank-`k` sentence separating `A` from `B` (`A ⊨ φ`, `B ⊭ φ`); **Duplicator** wins iff they *agree* on all rank-`k` sentences.',
      },
      3: {
        trapName: 'Finite-Model Blindness',
        whyTempting: 'Compactness fails on finite models!',
        refutation: 'Precisely because Compactness **fails** on the class of finite structures, **EF games** replace Compactness as the main non-definability tool in Finite Model Theory!',
      },
    },
  },
  {
    id: 'log-q238',
    number: 238,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    topic: 'Trakhtenbrot’s Theorem (Finite Validity Is Not Even RE!)',
    sourceAnchor: 'Boris Trakhtenbrot, "The Impossibility of an Algorithm for the Decision Problem on Finite Classes" (1950)',
    stem: 'By Gödel’s Completeness Theorem, general FOL validity (`⊨ φ` across all structures) is semi-decidable (**RE**). What shocking reversal does **Trakhtenbrot’s Theorem (1950)** prove when we restrict semantics strictly to **FINITE structures** (`⊨_fin φ`: true in every finite model)?',
    options: [
      'Finite validity (`⊨_fin φ`) becomes **decidable** because every finite model can be checked in bounded time',
      'Finite validity (`⊨_fin φ`) is **NOT even recursively enumerable (not RE)**—instead **finite satisfiability** is RE (enumerate finite models and check!), so by Rice/Turing reduction (`HALT` → `fin-sat`), **finite validity is strictly co-RE-complete** and **lacks any sound and complete finite proof system**!',
      'Every formula valid on all finite models is also valid on all infinite models (`⊨_fin φ ⇒ ⊨ φ`)',
      'Trakhtenbrot’s Theorem proves Compactness holds over finite models',
    ],
    correctIndex: 1,
    correctExplanation:
      'Pause and admire this total symmetry flip between **All Models** vs. **Finite Models**! (1) Over *all* models: **Validity** (`⊨ φ`) is **RE** (via Completeness!), while **Satisfiability** is **co-RE** (not RE!). (2) Over *finite* models ONLY: you CAN recursively enumerate all finite structures `{1}, {1,2}, …` and halt whenever `M ⊨ φ`—making **Finite Satisfiability RE**! Conversely, Trakhtenbrot reduced `HALT` to finite satisfiability (a halting computation is a *finite* grid!), proving finite satisfiability is undecidable RE-complete—which forces its complement **Finite Validity (`⊨_fin φ`) to be non-RE (co-RE-complete)**! Hence **no sound & complete proof calculus can EVER exist for Finite Model Theory**!',
    teachingTakeaway:
      'General FOL vs. Finite Models: **All models** → Validity is RE (Completeness holds!); **Finite models** → Satisfiability is RE, **Finite Validity is NOT RE** (Completeness & Compactness BOTH fail)!',
    distractorAnalysis: {
      0: {
        trapName: 'Finitely-Many Models Fallacy',
        whyTempting: 'Each finite model takes finite time to check.',
        refutation: 'There are **infinitely many** finite models (`1, 2, 3, …`), and finite-validity formulas aren’t bounded in countermodel size—Church/Trakhtenbrot proves no algorithm terminates!',
      },
      2: {
        trapName: 'Infinite-Countermodel Oversight',
        whyTempting: 'True ⇒ finite.',
        refutation: 'Take `"Every irreflexive, transitive order has a maximal element"` (`∀x¬Rxx ∧ Trans → ∃x∀y¬Rxy`): **valid on EVERY finite structure**, yet **FALSE** on `(ℕ, <)`!',
      },
      3: {
        trapName: 'Compactness Failure Oversight',
        whyTempting: 'Compactness holds for full FOL.',
        refutation: 'Compactness **famously fails** over finite models: `{∃≥n : n ∈ ℕ}` has a finite model for every finite subset, yet zero finite models for the whole set!',
      },
    },
  },
  {
    id: 'log-q239',
    number: 239,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Kit Fine’s Critique of the Modal Analysis of Essence (`{Socrates}`)',
    sourceAnchor: 'Kit Fine, "Essence and Modality" (Philosophical Perspectives, 1994)',
    stem: 'What famous counterexample did **Kit Fine (1994)** deploy to refute the orthodox Kripkean modal reduction *"property `F` is essential to `x` iff `□(E!x → Fx)`"*?',
    options: [
      '`"Socrates is a philosopher"` holds necessarily in every possible world where Socrates exists',
      'In every possible world where Socrates exists, he necessarily belongs to his singleton set `{Socrates}` (`□(E!s → s ∈ {s})`) AND necessarily `2 + 2 = 4` (`□(E!s → 2+2=4)`)—yet neither **`{Socrates}`** nor **`2 + 2 = 4`** belongs to **Socrates’s essence** (whereas `{Socrates}`’s essence *does* involve Socrates!), proving **essence is hyperintensional and strictly finer than metaphysical necessity**!',
      'Fine proved that Socrates could exist without being identical to Socrates (`◇(s ≠ s)`)',
      'Fine reduced essence to epistemic *a priori* analyticity instead of modal necessity',
    ],
    correctIndex: 1,
    correctExplanation:
      'Before Kit Fine (1994), analytic metaphysicians routinely defined *"essence"* inside quantified modal logic as de re necessity (`□(E!x → Fx)`). Fine dismantled this cleanly: `□(E!Socrates → Socrates ∈ {Socrates})` holds in every possible world where sets exist—yet intuitively it belongs to the essence of **the singleton `{Socrates}`** to contain Socrates, NOT to **Socrates’s essence** to be a member of `{Socrates}`! Likewise `Socrates ≠ Eiffel Tower` is necessary when Socrates exists, without the Eiffel Tower entering Socrates’s nature! Fine flipped the explanatory arrow: **metaphysical necessity reduces to truth in virtue of the essence of all things**, rather than essence reducing to `□`!',
    teachingTakeaway:
      'Fine’s **`{Socrates}`**: Necessary (`□(E!s → s ∈ {s})`) ≠ Essential! Essence is **asymmetric & hyperintensional**—grounding modality rather than reducing to `□`!',
    distractorAnalysis: {
      0: {
        trapName: 'Contingent Property Error',
        whyTempting: 'Socrates is famously a philosopher.',
        refutation: 'Socrates might have been a stonecutter like his father (`◇¬Phil(s)`), so being a philosopher is neither necessary nor essential.',
      },
      2: {
        trapName: 'Kripkean Self-Identity Denial',
        whyTempting: 'None.',
        refutation: 'Fine fully agrees `□(s = s)` is necessary (and essential!); his counterexamples show necessity is *too broad* (symmetric `{s}` and trivial `2+2=4`), NOT false for identity.',
      },
      3: {
        trapName: 'Logical Empiricist Regression',
        whyTempting: 'Both mention non-modal notions.',
        refutation: 'Fine develops a *realist/neo-Aristotelian* logic of essence (`□_x φ`: "true in virtue of `x`’s nature"), never reducing essence to linguistic analyticity!',
      },
    },
  },
  {
    id: 'log-q240',
    number: 240,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    topic: 'Solovay’s Second Completeness Theorem (`GLS` for True Provability)',
    sourceAnchor: 'Robert Solovay (1976); George Boolos, The Logic of Provability (1993, Ch. 9)',
    stem: 'In Solovay’s first theorem, `GL` (`K + □(□p → p) → □p`) characterizes what **`PA` proves** (`PA ⊢ φ*` for all arithmetic realizations `*`). Which modal logic **`GLS`** characterizes all modal schemas whose arithmetic realizations are **TRUE in the standard model `ℕ`** (`ℕ ⊨ φ*` for all `*`)?',
    options: [
      '`GLS = S5`, because every true modal formula obeys `◇p → □◇p`',
      '`GLS` = all consequences of `GL` **plus all instances of Reflection `□A → A`** taken strictly as axioms **without** applying Necessitation (`⊢ φ ⇒ ⊢ □φ`) to `□A → A` itself—because `Bew(⌜φ⌝) → φ` is *TRUE* in `ℕ` for every `φ`, yet `PA` does *NOT* prove `Bew(⌜Bew(⌜⊥⌝) → ⊥⌝)` (`PA ⊬ Con(PA)`)!',
      '`GLS = GL` itself, because `PA` proves every true modal provability sentence',
      '`GLS = S4`, because truth in `ℕ` obeys Axiom 4 and T under full Necessitation',
    ],
    correctIndex: 1,
    correctExplanation:
      'Watch how subtly **Provable-in-PA (`GL`)** differs from **True-in-`ℕ` (`GLS`)**! Is `Bew(⌜p⌝) → p` **TRUE** in `ℕ`? **YES**, because `PA` is sound (`PA ⊢ p* ⇒ ℕ ⊨ p*`)! So Axiom **T** (`□A → A`) IS true under *every* arithmetic realization in `ℕ`! Why can’t `GLS` keep the **Necessitation Rule** (`⊢ φ ⇒ ⊢ □φ`)? Because applying Necessitation to `□⊥ → ⊥` would claim `□(□⊥ → ⊥)` is true in `ℕ`—meaning `PA ⊢ Con(PA)`, which is **FALSE** in `ℕ` by Gödel’s Second Incompleteness Theorem! Solovay (1976) proved **`GLS`** (the closure of `GL + {□A → A}` under **Modus Ponens only**, no Necessitation on T!) is exact for `ℕ`—and **non-normal** yet decidable!',
    teachingTakeaway:
      'Solovay II (**`GLS`** = `GL + (□A → A)` closed under MP, **NO Necessitation on T**): `Bew(⌜A⌝) → A` is *true* in `ℕ`, yet `Bew(⌜Bew(⌜⊥⌝) → ⊥⌝)` (`Con(PA)`) is *false* in `ℕ`!',
    distractorAnalysis: {
      0: {
        trapName: 'S5 Normality Collapse',
        whyTempting: 'Looks strong.',
        refutation: 'Every normal modal logic with `□A → A` proves `□(□⊥ → ⊥)`, which fails arithmetical soundness in `ℕ` by Gödel II.',
      },
      2: {
        trapName: 'GL/GLS Collapse Error',
        whyTempting: 'Thinks `GL` covers both `PA` and `ℕ`.',
        refutation: '`GL` rejects `□⊥ → ⊥` (`Con(PA)`), whereas `□⊥ → ⊥` IS genuinely **true in `ℕ`**, so `GL ⊂ GLS` strictly!',
      },
      3: {
        trapName: 'Necessitation Trap',
        whyTempting: 'S4 has `T + 4`!',
        refutation: 'Adding `T` *with Necessitation* to `GL` explodes (`□(□⊥ → ⊥) → □⊥` via Löb!), proving `□⊥`—false in `ℕ`! Dropping Necessitation is what saves `GLS`!',
      },
    },
  },
  {
    id: 'log-q241',
    number: 241,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Robinson’s Joint Consistency Theorem & Interpolation Equivalence',
    sourceAnchor: 'Abraham Robinson (1956); C. C. Chang & H. Jerome Keisler, Model Theory (§2.2)',
    stem: 'What does **Abraham Robinson’s Joint Consistency Theorem** state for two consistent first-order theories `T₁` (in language `L₁`) and `T₂` (in language `L₂`), and how does it relate to Craig Interpolation?',
    options: [
      '`T₁ ∪ T₂` is consistent whenever `T₁` and `T₂` share at least one infinite model individually',
      '`T₁ ∪ T₂` is consistent iff **`T₁` and `T₂` agree on every sentence in their shared vocabulary `L₁ ∩ L₂`** (i.e., `T₁ ∩ L₂ ∪ T₂ ∩ L₁` is consistent—equivalently, when `T₁ ∩ L₁ ∩ L₂` is complete, `T₁ ∪ T₂` MUST be consistent!); in abstract model theory with Compactness, **Robinson Joint Consistency ⇔ Craig Interpolation**!',
      'Robinson’s Joint Consistency Theorem holds in Second-Order Logic under Full Semantics',
      '`T₁ ∪ T₂` can be inconsistent even if `T₁` and `T₂` have identical restrictions to `L₁ ∩ L₂` as complete theories',
    ],
    correctIndex: 1,
    correctExplanation:
      'Suppose `T₁` (say, `"all swans are white"` + facts in `L₁`) and `T₂` (say, `"some ravens are black"` + facts in `L₂`) contradict each other (`T₁ ∪ T₂ ⊢ ⊥`). By Compactness, take finite conjunctions `φ₁ ∈ T₁`, `φ₂ ∈ T₂` with `⊢ φ₁ → ¬φ₂`. By **Craig Interpolation**, there is a sentence `θ` in **`L₁ ∩ L₂`** separating them (`T₁ ⊢ θ` and `T₂ ⊢ ¬θ`)! Flip that around: if *no* `L₁ ∩ L₂`-sentence splits `T₁` and `T₂` (e.g. `T₁ ∩ T₂` restricts to the exact same complete `(L₁ ∩ L₂)`-theory!), then **`T₁ ∪ T₂` MUST be consistent**! Conversely, Robinson Joint Consistency + Compactness implies Craig Interpolation!',
    teachingTakeaway:
      '**Robinson Joint Consistency**: Two consistent theories in `L₁, L₂` can clash *ONLY* if some sentence in their **shared vocabulary `L₁ ∩ L₂`** separates them (equivalent to Craig Interpolation under Compactness)!',
    distractorAnalysis: {
      0: {
        trapName: 'Shared-Language Blindness',
        whyTempting: 'Infinite models look flexible.',
        refutation: 'If `L₁ ∩ L₂` contains predicate `P`, and `T₁ ⊢ ∃x Px` while `T₂ ⊢ ∀x ¬Px`, both individually have infinite models yet `T₁ ∪ T₂` is instantly inconsistent!',
      },
      2: {
        trapName: 'SOL Overreach',
        whyTempting: 'Wishes it held everywhere.',
        refutation: 'Both Compactness and Craig Interpolation/Robinson Consistency **fail** in Full Second-Order Logic!',
      },
      3: {
        trapName: 'Direct Denial',
        whyTempting: 'Fears hidden structural clashes.',
        refutation: 'Robinson’s theorem literally proves that agreeing on all complete `(L₁ ∩ L₂)`-sentences *guarantees* joint consistency `T₁ ∪ T₂` via amalgamating models!',
      },
    },
  },
  {
    id: 'log-q242',
    number: 242,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Feferman’s Ordinal Progression & Predicative Ceiling Γ₀',
    sourceAnchor: 'Solomon Feferman, "Systems of Predicative Analysis" (JSL, 1964); Kurt Schütte (1965)',
    stem: 'Following Alan Turing (1939) and Solomon Feferman (1962/1964), how does the **Feferman–Schütte ordinal `Γ₀`** arise as the exact philosophical limit of **predicative mathematics** (Weyl / Russell / Poincaré’s ban on impredicative definitions)?',
    options: [
      '`Γ₀ = ω`, because predicative mathematics rejects all transfinite ordinals past finite numbers',
      'Starting from `PA` and iterating autonomous transfinite progressions (`T_{α+1}` accepts `Con(T_α)` / Reflection *only for ordinals `α` whose well-ordering was already predicatively proved in earlier stages `T_β` for `β < α`!*), the **autonomous progression hits a fixed-point ceiling at `Γ₀`** (the first ordinal closed under the Veblen hierarchy `φ_α(0) = α`)!',
      '`Γ₀ = ε₀`, showing predicative analysis cannot go beyond first-order Peano Arithmetic',
      '`Γ₀` marks the consistency strength of full ZFC set theory with large cardinals',
    ],
    correctIndex: 1,
    correctExplanation:
      'Alan Turing (1939) first studied iterating `T_{α+1} = T_α + Con(T_α)` along ordinal notations—and noticed non-canonical notations let you cheat and sneak in *any* true `Π₁` sentence by `ω + 1`! Solomon Feferman (1962/1964) and Kurt Schütte (1965) imposed the **autonomy condition** defining *predicativism*: you may iterate reflection to ordinal `α` ONLY once you have *already proved* `WO(α)` predicatively at a smaller stage `β < α`! Starting from `ACA₀` (`ε₀`), autonomous iteration climbs `φ_1(0) = ε₀ → φ_2(0) = ζ₀ → φ_ω(0) …`, converging precisely at **`Γ₀`** ("the least `α` such that `φ_α(0) = α`")—the exact proof-theoretic ordinal of **`ATR₀`**!',
    teachingTakeaway:
      'Autonomous predicative reflection (`WO(α)` must be proved *before* adding `α`-reflection!) climbs past `ε₀` (`PA`) and converges exactly at **Feferman–Schütte `Γ₀`** (`ATR₀`)!',
    distractorAnalysis: {
      0: {
        trapName: 'Strict Finitist Error',
        whyTempting: 'Confuses predicativism with strict finitism.',
        refutation: 'Predicativists accept `ℕ` as a given totality and build vast transfinite hierarchies up to `Γ₀`—they reject only *impredicative* power-set quantification (`Π¹₁`-CA)!',
      },
      2: {
        trapName: 'PA-Ceiling Understatement',
        whyTempting: '`ε₀` is famous.',
        refutation: '`ε₀ = φ_1(0)` is merely the **first** non-trivial Veblen fixed point (`ACA₀` / `PA`), vastly smaller than `Γ₀` (`φ_{φ_{…}(0)}(0)`)!',
      },
      3: {
        trapName: 'ZFC Hyper-Exaggeration',
        whyTempting: 'Uses impressive ordinal notation.',
        refutation: 'Even tiny impredicative second-order fragments (`Π¹₁-CA₀`) already exceed `Γ₀`—full **ZFC** towers unimaginably higher!',
      },
    },
  },
  {
    id: 'log-q243',
    number: 243,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    topic: 'Gödel’s Dialectica Functional Interpretation (`System T`)',
    sourceAnchor: 'Kurt Gödel, "Über eine bisher noch nicht benützte Erweiterung des finiten Standpunktes" (Dialectica, 1958)',
    stem: 'In 1958 (*Dialectica*), how did Kurt Gödel give a quantifier-free constructive consistency proof of **Heyting Arithmetic (`HA`) and hence Peano Arithmetic (`PA`)** *without* Gentzen’s explicit ordinal `ε₀`?',
    options: [
      'By dropping induction from Peano Arithmetic and reducing it to Presburger Arithmetic',
      'By translating every `HA` formula `A` into `∃x ∀y A_D(x, y)` (a **higher-type finite functional `x`**, computable in **Gödel’s `System T`** of primitive recursive functionals over all finite types `ℕ, ℕ→ℕ, (ℕ→ℕ)→ℕ, …`), proving `Con(PA)` constructively via *higher-type primitive recursion* instead of transfinite ordinals!',
      'By proving `PA` proves its own consistency inside `System T` without extending finitary means',
      'By translating `PA` directly into Belnap–Dunn four-valued logic `FDE`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of Gentzen (1936) vs. Gödel (1958) as two great roads around Gödel’s Second Theorem (`PA ⊬ Con(PA)`)! Gentzen stayed at *type 0* numbers and climbed *transfinite ordinals* up to `ε₀`. Gödel’s **Dialectica Interpretation** stayed with finite steps and climbed **finite higher types** (`System T`: primitive recursion allowed to return functions `ℕ→ℕ`, functionals `(ℕ→ℕ)→ℕ`, …)! Every `HA` theorem `A` compiles to a witnessing `System T` functional `t` solving the two-player game `∀y A_D(t, y)` (famously interpreting implication `∃x∀y A_D → ∃u∀v B_D` via *counter-strategies* `∃U, Y ∀x, v (...)`, later extended to Classical Analysis by **Clifford Spector’s Bar Recursion** 1962)!',
    teachingTakeaway:
      'Two paths to `Con(PA)`: **Gentzen** climbs *ordinals* (`ε₀`); **Gödel Dialectica (`System T`)** climbs *higher-type functionals* (`(ℕ→ℕ)→ℕ`)—and **proof mining** uses `Dialectica` today to extract bounds!',
    distractorAnalysis: {
      0: {
        trapName: 'Theory Truncation Error',
        whyTempting: 'Presburger is consistent.',
        refutation: 'Gödel’s 1958 paper proves the consistency of *full* `HA` and `PA` (with full induction and `+`, `×`), NOT a weakened fragment.',
      },
      2: {
        trapName: 'Gödel II Contradiction',
        whyTempting: 'Talks about "finitary standpoint" in the title.',
        refutation: 'Gödel’s *Dialectica* title literally says *"On a Hitherto Unutilized Extension of the Finitary Standpoint"*—accepting abstract *computable finite-type functionals* strictly stronger than `PRA` and `PA`!',
      },
      3: {
        trapName: 'Non-Classical Substitution',
        whyTempting: 'First uses negative translation to `HA`.',
        refutation: 'Gödel first embeds `PA` into intuitionistic `HA` via Gödel–Gentzen negative translation, *then* reduces `HA` to `System T`—nowhere using `FDE`.',
      },
    },
  },
  {
    id: 'log-q244',
    number: 244,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Diaconescu’s Theorem (Choice Implies Excluded Middle in IZF / Topoi)',
    sourceAnchor: 'Radu Diaconescu (1975); Goodman & Myhill (1978); John Bell, Toposes and Local Set Theories',
    stem: 'Why does **Constructive Set Theory (`IZF` / `CZF`) and Topos Logic** reject the **extensional Axiom of Choice (`AC`)** despite Type Theory (`MLTT`) validating `Πx∃y → ∃f∀x`?',
    options: [
      'Because **Diaconescu’s Theorem (1975)** proves that in any intuitionistic set theory with extensional comprehension/separation (`{x ∈ {0, 1} : x = 0 ∨ P}`), the **Axiom of Choice derives the Law of Excluded Middle (`⊢ P ∨ ¬P`)** for every proposition `P`!',
      'Because Diaconescu proved the Axiom of Choice makes Intuitionistic Logic inconsistent (`⊢ ⊥`)',
      'Because Constructive Set Theory rejects all functions between sets',
      'Because `IZF` accepts Excluded Middle (`P ∨ ¬P`) as an explicit axiom',
    ],
    correctIndex: 0,
    correctExplanation:
      'Watch Diaconescu’s 6-line miracle! Fix *any* proposition `P`. Define two inhabited subsets of `{0, 1}` using Separation: `U := {x ∈ {0,1} : x = 0 ∨ P}` and `V := {x ∈ {0,1} : x = 1 ∨ P}` (both non-empty because `0 ∈ U` and `1 ∈ V`!). Now apply the **Axiom of Choice** to `{U, V}` to get a choice function `f` picking `f(U) ∈ U` and `f(V) ∈ V`. Since `f(U), f(V) ∈ {0, 1}`, equality on `{0, 1}` is decidable: either `f(U) = f(V)` OR `f(U) ≠ f(V)`. Case 1 (`f(U) = f(V)`): since `f(U) ∈ U` and `f(V) ∈ V`, `x` is either `0` (`0 ∈ V ⇒ P`!) or `1` (`1 ∈ U ⇒ P`!), proving **`P`**! Case 2 (`f(U) ≠ f(V)`): if `P` held, `U` and `V` would be **equal sets** `{0, 1} = U = V` (by **Extensionality**!), forcing `f(U) = f(V)`, contradiction—proving **`¬P`**! Hence **`P ∨ ¬P`**!',
    teachingTakeaway:
      '**Diaconescu’s Theorem**: Extensionality + `{x : P}` Separation + **Choice** ⇒ **Excluded Middle (`P ∨ ¬P`)**! (`MLTT` saves constructive `AC` only because `Σ` isn’t extensional quotient/subset-equality!)',
    distractorAnalysis: {
      1: {
        trapName: 'Inconsistency Misreading',
        whyTempting: 'Turns constructive logic classical.',
        refutation: 'Deriving `P ∨ ¬P` turns `IZF + AC` into classical **`ZF + AC`** (`ZFC`), which is *not* inconsistent—it simply destroys constructivism!',
      },
      2: {
        trapName: 'Function Ban Myth',
        whyTempting: 'Confuses general Choice functions with functions altogether.',
        refutation: 'Constructive set theories (`IZF`, `CZF`) warmly accept computable/definable functions and often even Countable Choice / Dependent Choice—only full `AC` collapses `IZF` to `ZFC`!',
      },
      3: {
        trapName: 'Classical Assimilation',
        whyTempting: 'None.',
        refutation: '`IZF` literally stands for **Intuitionistic** Zermelo–Fraenkel—rejecting `LEM` is its defining trait.',
      },
    },
  },
  {
    id: 'log-q245',
    number: 245,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    topic: 'Naive Set Theory in `LP` & Curry’s Paradox Threat',
    sourceAnchor: 'Graham Priest (1979/2006); Ross Brady (1989); Zach Weber, Paradoxes and Inconsistent Mathematics (2021)',
    stem: 'Graham Priest famously suggested using paraconsistent **`LP`** to rescue Frege’s **Naive Comprehension Axiom** (`∃y ∀x (x ∈ y ↔ φ(x))`)—letting the Russell set `R = {x : x ∉ x}` simply be a **dialetheia** (`R ∈ R ∧ R ∉ R`). Why does **Naive Comprehension STILL explode into total triviality (`⊢ ∀x ∀y (x ∈ y)`)** unless the biconditional `↔` is restricted beyond raw `LP`?',
    options: [
      'Because Russell’s set `R` immediately forces `0 = 1` even in pure `LP` without any conditional',
      'Because substituting **Curry’s set `C = {x : x ∈ x → ⊥}`** (with a detachable conditional `→` obeying Contraction + MP!) derives **`⊥`** without ever passing through a contradiction (`C ∈ C ∧ C ∉ C`), forcing paraconsistent set theory (e.g., Ross Brady / Zach Weber) to drop **Contraction** or **Material Detachment**!',
      'Because `LP` drops `R ∈ R` from Comprehension',
      'Because Naive Extensionality (`∀z(z ∈ x ↔ z ∈ y) → x = y`) directly entails `R ∉ R`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of why Priest’s dialetheic naive set theory is vastly trickier than just `LP`! In raw `LP` with **material** `→` (`≡ ¬A ∨ B`), Disjunctive Syllogism *fails* (`B, ¬B ∨ ⊥ ⊬ ⊥`), so Curry’s set doesn’t immediately explode—**HOWEVER**, a naive set theory without a detachable `→` (Modus Ponens!) is mathematically *crippled* (you can’t even prove `A ⊆ B` behaves normally or prove basic theorems cleanly)! Yet the *moment* you add a proper detachable conditional obeying Conditional Proof / Contraction (`(A → (A → B)) → (A → B)`), **Curry’s Set `C = {x : x ∈ x → ⊥}`** proves `⊥` (*every* set belongs to *every* set—total triviality)! Thus real paraconsistent set theories (Brady, Priest, Weber) must use **non-contractive relevant conditionals** (weakened `DKQ` / `RW`)!',
    teachingTakeaway:
      'In `LP` naive set theory, Russell (`R ∈ R ∧ R ∉ R`) is harmless—yet any **contractive, detachable `→`** unleashes **Curry’s Set `C = {x : x∈x → ⊥}`** into total triviality, forcing **non-contractive** relevance conditionals!',
    distractorAnalysis: {
      0: {
        trapName: 'Russell Explosion Myth',
        whyTempting: 'Russell breaks classical `ZF`.',
        refutation: 'In pure `LP` (`{T, B, F}`), assigning `R ∈ R = B` (Both true and false) makes `R ∈ R ↔ R ∉ R` true (`B`) **without exploding** (`B ⊭ ⊥`)!',
      },
      2: {
        trapName: 'Comprehension Drop Error',
        whyTempting: 'ZFC drops Unrestricted Comprehension.',
        refutation: 'The *entire motivation* of paraconsistent set theory is **keeping full Unrestricted Comprehension** intact!',
      },
      3: {
        trapName: 'Extensionality Diversion',
        whyTempting: 'Extensionality IS famously delicate in paraconsistent set theory (Weber 2021).',
        refutation: 'While Extensionality creates subtle issues with Russell-class equality, the *explosion threat* even without Extensionality comes squarely from **Curry’s set `C`**!',
      },
    },
  },
  {
    id: 'log-q246',
    number: 246,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Gupta–Belnap Revision Theory: Grounded vs. Truth-Teller vs. Liar Categories',
    sourceAnchor: 'Anil Gupta & Nuel Belnap, The Revision Theory of Truth (1993)',
    stem: 'In **Gupta and Belnap’s Revision Theory of Truth**, starting from arbitrary initial hypotheses `h: Sent → {T, F}` and iterating the Tarskian revision operator `δ_h` across transfinite ordinals (with coherence rules at limits), what crisp **three-way classification** cleanly separates Grounded sentences, the Truth-Teller (`τ`), and the Liar (`λ`)?',
    options: [
      'Grounded = flips indefinitely; Truth-Teller = always `True`; Liar = always `False`',
      'All three categories remain constantly stuck at their initial hypothesis `h(s)`',
      '**Grounded** (e.g., `"Snow is white"`, `"Tr(⌜Snow is white⌝)"`) is **Categorically Stable** (stabilizes at the **same** classical value across *every* starting hypothesis `h`!); **Truth-Teller `τ`** is **Stable-but-Non-Categorical** (`τ` freezes forever at *whichever* starting value `h(τ)` you guessed—`T` if started `T`, `F` if started `F`!); **Liar `λ`** is **Unstable/Paradoxical** (oscillates `T → F → T → F` endlessly from *every* starting hypothesis `h`!)',
      'Revision Theory reduces the Liar to a grounded sentence at limit ordinal `ω`',
    ],
    correctIndex: 2,
    correctExplanation:
      'Think of Revision Theory as a **dynamical system** on classical truth! Instead of banning classical logic (like `K₃` or `LP`), Gupta and Belnap ask: *what happens when we repeatedly update our guess about `Tr` using Tarski’s T-rule (`δ(h)(⌜φ⌝) := Val_h(φ)`)?* (1) Ordinary factual/grounded truths **converge identically** no matter what wild guess `h₀` you start from (**Categorical Stability = Truth!**). (2) The **Truth-Teller `τ`** converges too—yet depends on your initial coin-flip (`T` stays `T`, `F` stays `F`: **Non-Categorical Stability**). (3) The **Liar `λ`** never converges from *any* starting guess (**Pathological Instability: `T ↔ F` forever**)!',
    teachingTakeaway:
      'Gupta–Belnap Dynamics: **Grounded** = stabilizes identically from *every* `h₀`; **Truth-Teller `τ`** = stabilizes *differently* per `h₀`; **Liar `λ`** = oscillates endlessly from *every* `h₀`!',
    distractorAnalysis: {
      0: {
        trapName: 'Dynamics Scrambled',
        whyTempting: 'Uses all three target labels.',
        refutation: 'Grounded sentences *stabilize* (never flip indefinitely), and the Liar *oscillates* (never settles on `False`).',
      },
      1: {
        trapName: 'Truth-Teller Overgeneralization',
        whyTempting: 'Applies to `τ`.',
        refutation: 'Freezing at `h₀(s)` characterizes *only* the Truth-Teller `τ`; factual `"Snow is white"` immediately corrects a false initial `h₀`, and `λ` flips every step!',
      },
      3: {
        trapName: 'Limit-Stabilization Myth',
        whyTempting: 'Kripke’s monotone construction reaches a fixed point at `ω₁^CK`.',
        refutation: 'Revision Theory is **non-monotone** and purely classical at every successor step—so `λ` flips `T ↔ F` across *all* successor ordinals forever and never stabilizes at any limit!',
      },
    },
  },
  {
    id: 'log-q247',
    number: 247,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    topic: 'Hartry Field’s Paracomplete Solution (`Saving Truth from Paradox`)',
    sourceAnchor: 'Hartry Field, Saving Truth from Paradox (2008)',
    stem: 'Kripke’s Strong Kleene (`K₃`) truth theory defeats the Liar yet lacks a genuine non-material conditional satisfying **Modus Ponens + `A → A`** (so it cannot express `"Everything Socrates says is true → ..."` or evade Curry’s Paradox easily). How did **Hartry Field (2008)** construct a clean non-classical conditional `→` over Kripkean fixed points that defeats **BOTH the Liar and Curry’s Paradox** without Revenge?',
    options: [
      'By adopting Classical Material Implication (`¬A ∨ B`) inside `K₃`',
      'By using a **transfinite revision/ultimate-value fixed-point conditional** (`Val_α(A → B)` turns `1` when `Val_β(A) ≤ Val_β(B)` stably from some stage `α` onward!): this yields a **real conditional validating `A → A`, Modus Ponens, Contraposition, and full Intersubstitutivity (`Tr(⌜A⌝) ⊣⊢ A`)**, while blocking **Curry’s Paradox** by rejecting Conditional Proof / Weakening-Contraction (`(A → (A → B)) ⊬ A → B`) and replacing exclusion negation with **`¬(D^α A)`-style determinateness** avoiding object-language Revenge!',
      'By adopting dialetheic `LP` and accepting that `0 = 1` is true as well as false',
      'By restricting the truth predicate strictly to Tarskian object languages without self-reference',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hartry Field’s *Saving Truth from Paradox* (2008) is the premier contemporary paracomplete architecture! Starting from Kripke’s `K₃` base (`{0, ½, 1}`), how do you add a genuine conditional `→` where **`A → A = 1`** even when `A = ½` (breaking `K₃`’s `½ → ½ = ½`), AND keep **Modus Ponens** while stopping **Curry’s Paradox**? Field defines `A → B` via a **transfinite revision-style stability construction** over `K₃` fixed points (`Val(A → B) = 1` iff for all sufficiently large ordinals `β` in a cofinal/bounded cycle, `Val_β(A) ≤ Val_β(B)`!). Result: `A ↔ Tr(⌜A⌝)` holds **inside the object language**, `Modus Ponens` holds, `A → A` holds, AND Curry fails cleanly because **`(A → (A → B)) → (A → B)` (Contraction/Absorption)** is invalid (`½`)!',
    teachingTakeaway:
      'Field (2008): combine **Kripke `K₃` fixed points** + **Revision-style conditional `→`** (`A→A = 1`, `MP` holds, `Tr(⌜A⌝) ≡ A`!), blocking Curry by **dropping Contraction (`(A→(A→B)) → (A→B)`)**!',
    distractorAnalysis: {
      0: {
        trapName: 'K₃ Material Failure',
        whyTempting: 'Uses `K₃`.',
        refutation: 'In `K₃`, `¬½ ∨ ½ = ½`, so `A → A` is NEVER valid—and Tarski’s T-biconditional `Tr(⌜A⌝) ↔ A` fails to evaluate to `1` on Liar sentences!',
      },
      2: {
        trapName: 'Dialetheic Confusion',
        whyTempting: 'Priest and Field are main rivals in truth theory.',
        refutation: 'Field is **paracomplete** (anti-dialetheist: rejects `p ∧ ¬p` completely via `K₃` gaps, never accepting gluts or `0 = 1`)!',
      },
      3: {
        trapName: 'Tarskian Relapse',
        whyTempting: 'None.',
        refutation: 'Field’s entire project is preserving a **single type-free untyped truth predicate** (`Tr(⌜A⌝) ⊣⊢ A` everywhere) *without* Tarski’s hierarchy!',
      },
    },
  },
  {
    id: 'log-q248',
    number: 248,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Nāgārjuna’s Catuṣkoṭi (Tetralemma) & FDE / Five-Cornered Logic',
    sourceAnchor: 'Nāgārjuna, Mūlamadhyamakakārikā (MMK 18.8, 22.11); Jay Garfield & Graham Priest (2003/2013)',
    stem: 'In Madhyamaka philosophy (**Nāgārjuna’s *Catuṣkoṭi*** / Fourfold Negation: neither `P`, nor `¬P`, nor `P ∧ ¬P`, nor `¬(P ∨ ¬P)`—e.g. *MMK* 22.11), how do **Graham Priest & Jay Garfield** formalize Nāgārjuna’s *Catuṣkoṭi* using non-classical four-valued/five-valued semantics?',
    options: [
      'As proving classical Law of Excluded Middle (`P ∨ ¬P`) holds for all ultimate entities (*svabhāva*)',
      'In **FDE** (`{T, F, B, N}`): the four *koṭis* correspond directly to the **four FDE truth values** (*True-only*, *False-only*, *Both*, *Neither*), and Nāgārjuna’s **negative *catuṣkoṭi*** ("none of the four apply to ultimate empty reality!") either maps to a **5th value `e` (Empty/Ineffable)** in Priest’s *Pluri-valent* `FDE_e` OR rejects presuppositions of *svabhāva* (`prasaṅga` dissolving all four conceptual *koṭis*)!',
      'As proving that `P ∧ ¬P` is the sole truth value of every empirical claim',
      'As an exact restatement of Nyāya’s 5-membered syllogism (*pañcāvayava*)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice the breathtaking formal isomorphism between **Nāgārjuna’s *Catuṣkoṭi*** (2nd c. CE) and **Belnap–Dunn’s `FDE`** (1977)! Each assertion in the positive *catuṣkoṭi* corresponds to one of the four subsets of `{T, F}`: (1) `T` (only true), (2) `F` (only false), (3) `B = {T, F}` (both true and false—used pedagogically in *MMK* 18.8), (4) `N = ∅` (neither true nor false). Yet in *MMK* 22.11 and 25.17, Nāgārjuna rejects **ALL FOUR** *koṭis* when applied to the Tathāgata or ultimate reality! Priest (2010/2018, *The Fifth Corner of Four*) models this extra "none of the four / ineffable" state via **`FDE_e`** (adding a 5th infectious value `e`), while traditional *Prāsaṅgika* commentators read it as **presupposition-canceling *reductio*** (*prasajya-pratiṣedha*: rejecting the whole conceptual grid!).',
    teachingTakeaway:
      'Nāgārjuna’s 4 *koṭis* = FDE’s `{T, F, B, N}`—and rejecting **all four** (*MMK* 22.11) generates Priest’s **5th value (`e`: ineffable)** or *prasajya* presupposition-cancellation!',
    distractorAnalysis: {
      0: {
        trapName: 'Svabhāva-Realist Error',
        whyTempting: 'Classical bivalence.',
        refutation: 'Nāgārjuna’s entire *Mūlamadhyamakakārikā* demolishes intrinsic existence (*svabhāva*) and classical bivalence over ultimate claims.',
      },
      2: {
        trapName: 'LP Collapse Error',
        whyTempting: 'Priest champions `LP`.',
        refutation: 'In *MMK* 22.11, Nāgārjuna explicitly **rejects the 3rd *koṭi* (`both`)** alongside the 1st, 2nd, and 4th—making `FDE`/`FDE_e` (not `B` alone) essential!',
      },
      3: {
        trapName: 'Nyāya Conflation',
        whyTempting: 'Both are famous Indian logical schemas.',
        refutation: '*Pañcāvayava* is Nyāya’s 5-step public syllogism; *Catuṣkoṭi* is the 4-cornered Buddhist/Indian logical tetralemma!',
      },
    },
  },
  {
    id: 'log-q249',
    number: 249,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    topic: 'Navya-Nyāya Double Absence (Abhāvābhāva): Saṃsargābhāva vs. Anyonyābhāva',
    sourceAnchor: 'Gaṅgeśa, Tattvacintāmaṇi (Abhāvavāda); Raghunātha Śiromaṇi; B. K. Matilal (1968)',
    stem: 'Does Navya-Nyāya validate **Double Negation (`¬¬X = X`: *"absence of absence of `X` is identical to `X`"*)** ontologically across *both* kinds of absence—**saṃsargābhāva** (relational absence, e.g. *"no pot on floor"*) and **anyonyābhāva** (mutual difference, e.g. *"pot ≠ cloth"*)?',
    options: [
      'No: Navya-Nyāya rejects Double Negation completely like Intuitionistic Logic (`¬¬X ≠ X` everywhere)',
      'Yes, for **constant/absolute relational absence** (*atyantābhāva*): *"absence of absence of a pot"* reduces ontologically to **the pot itself** (or presence of pot, avoiding an infinite regress of absences *anavasthā*!)—EXCEPT **prior absence (*prāgabhāva*)** and **posterior destruction (*pradhvaṃsābhāva*)** behave asymmetrically (`destruction of prior non-existence` = production of the pot!), and older vs. newer Navya-Nyāyas debated whether *absence of mutual absence* (`¬(x ≠ pot)`) equals `potness` or `self-identity`!',
      'Yes, *prior absence* (`prāgabhāva`) and *destruction* (`pradhvaṃsābhāva`) are identical to *atyantābhāva*',
      'In Navya-Nyāya, the absence of a pot’s absence is always a third distinct ontological universal',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of why Navya-Nyāya obsessed over **`abhāvābhāva`** ("absence of absence")! If `"absence of absence of pot"` created a brand-new real entity distinct from the pot, then `"absence of absence of absence of pot"` would generate infinitely many real objects on your floor (*anavasthā*)! Standard Navya-Nyāya (Gaṅgeśa, Viśvanātha) halts the regress via **reduction rules**: (1) **Constant relational absence (`atyantābhāva`)**: `¬¬x = x` (*atyantābhāvābhāva = bhāva*, presence of the pot!). (2) **Temporal absences (`prāgabhāva` / `pradhvaṃsābhāva`)**: destroying *prior non-existence* (`¬_dest(prāgabhāva(pot))`) IS the **pot’s emergence**, whereas *destroying a pot* has no reversal (*pradhvaṃsa* has no end)! (3) **Mutual absence (`anyonyābhāva`, `x ≠ y`)**: absence of `"not being a pot"` (`¬(x ≠ pot)`) recovers *potness / identity with pot* (*svarūpa* / *tādātmya*)!',
    teachingTakeaway:
      'Navya-Nyāya halts `¬¬¬…` ontological regress: **`¬¬(atyantābhāva) = presence`** (and `¬(x ≠ pot) = pot-identity`), while **temporal** *prāgabhāva/pradhvaṃsa* remain **time-asymmetric**!',
    distractorAnalysis: {
      0: {
        trapName: 'Intuitionistic Projection',
        whyTempting: 'Intuitionism rejects `¬¬p → p`.',
        refutation: 'Navya-Nyāya is strictly classical and explicitly identifies the constant absence of constant absence with the positive thing itself to block ontological regress!',
      },
      2: {
        trapName: 'Temporal Erasure',
        whyTempting: 'Treats all *saṃsargābhāvas* identically.',
        refutation: '*Prāgabhāva* (beginningless, ends at creation) and *pradhvaṃsa* (begins at destruction, endless) are strictly *temporal* and irreversible—unlike timeless *atyantābhāva*!',
      },
      3: {
        trapName: 'Regress Trap',
        whyTempting: 'Sounds realist.',
        refutation: 'Creating a new entity at every `¬¬` layer is the exact *anavasthā* (vicious infinite regress) that Gaṅgeśa and Raghunātha’s reduction rules are designed to prevent!',
      },
    },
  },
  {
    id: 'log-q250',
    number: 250,
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    topic: 'Putnam’s Model-Theoretic Argument ("Just More Theory")',
    sourceAnchor: 'Hilary Putnam, "Models and Reality" (JSL, 1980); Reason, Truth and History (1981, Ch. 2)',
    stem: 'In **Hilary Putnam’s Model-Theoretic Argument** (1980/1981) against Metaphysical Realism, how does Putnam use **Gödel’s Completeness / Löwenheim–Skolem + Domain Permutations** to argue that *even an epistemically ideal theory `T` (consistent, complete, empirically adequate)* fails to pin down one unique intended reference relation?',
    options: [
      'Because ideal theories are always syntactically inconsistent (`T ⊢ ⊥`)',
      'Because any consistent theory `T` has infinitely many models of matching cardinality `|M|`—and **permuting** the domain (`π: D → D`) maps `"cat"` to *cherries* and `"mat"` to *trees* while preserving the **truth value of EVERY sentence of `T` in every possible world**; replying *"reference is fixed by Causal Theory `C`"* fails by **"Just More Theory"** (adding sentence `C` into `T` just produces `T + C`, which STILL admits unintended permuted models interpreting `"causes"` weirdly too!)',
      'Because Putnam proves First-Order Logic lacks Compactness on infinite domains',
      'Because David Lewis showed naturalness is a purely linguistic convention inside `T`',
    ],
    correctIndex: 1,
    correctExplanation:
      'Putnam’s 1980 **Permutation / Model-Theoretic Argument** is one of modern philosophy of logic’s deepest collisions with metaphysics! Take *everything* true empirically + theoretically (`T_ideal`) and fix a model `M ⊨ T_ideal`. Now scramble `M` via ANY bijection `π`: interpret `"cat"` as `π⁻¹(cat)` (say, cherries!), `"mat"` as `π⁻¹(mat)`, and every relation `R` as `π⁻¹(R)`! Because `π` is an **isomorphism**, **100% of sentences—including operational constraints—keep their exact truth values**! When causal theorists protest *"No, `"cat"` refers to cats because of Causal Constraint `C`!"*, Putnam drops his famous punchline: **`C` is `"Just More Theory"`**—merely extra sentences added to `T`, leaving `T + C` wide open to *another* permutation `π*`! (David Lewis & G. H. Merrill famously escaped ONLY by positing **metaphysically elite/natural properties**—something *outside* language that pins `π` down!)',
    teachingTakeaway:
      'Putnam’s Permutation Bomb: **Isomorphic scrambling preserves ALL truth values**, and adding causal rules is **"Just More Theory"**—forcing realists like David Lewis to invoke **non-linguistic Naturalness**!',
    distractorAnalysis: {
      0: {
        trapName: 'Inconsistency Misreading',
        whyTempting: 'Confusion with Gödel.',
        refutation: 'Putnam’s argument explicitly *assumes* `T_ideal` is consistent (by Completeness, consistency guarantees a model `M` to permute!).',
      },
      2: {
        trapName: 'Compactness Error',
        whyTempting: 'Uses LS + Completeness.',
        refutation: 'Putnam relies *positively* on Gödel’s Completeness Theorem (`Con(T) ⇒ ∃M ⊨ T`) and Löwenheim–Skolem cardinality matching, NOT Compactness failure.',
      },
      3: {
        trapName: 'Lewis Reversal',
        whyTempting: 'Lewis *is* the main interlocutor on Putnam’s argument!',
        refutation: 'David Lewis (1983/1984) defended **objective, mind-independent Naturalness ("elite joints of nature")** specifically as the *non-conventional* reference magnet blocking Putnam’s permutations!',
      },
    },
  },
];

