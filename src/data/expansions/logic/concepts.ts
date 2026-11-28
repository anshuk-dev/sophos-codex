import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const LOGIC_SUBFIELD_NAMES = {
  CLASSICAL: 'Classical Propositional & Syllogistic Logic',
  FOL_MODEL: 'First-Order, Second-Order & Model Theory',
  MODAL: 'Modal, Temporal & Intensional Logics',
  METALOGIC: 'Metalogic, Computability & Proof Theory',
  NONCLASSICAL: 'Non-Classical, Paraconsistent & Substructural Logics',
  PARADOXES: 'Paradoxes, Truth Theories & Vagueness',
  INDIAN: 'Indian Hetuvidya, Navya-Nyaya & Jaina Logic',
  PHIL_LOGIC: 'Philosophy of Logic & Conditionals',
} as const;

export const subfields: SubfieldOverview[] = [
  {
    id: 'classical-propositional-syllogistic',
    name: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    summary:
      'Foundational deductive frameworks analyzing truth-functional connectives, Chrysippean propositional inference rules, Aristotelian categorical term relations, and Hilbert vs. natural deduction calculi.',
    coreTension:
      'Term-based categorical syntax with existential import versus proposition-first truth-functional and rule-based systems.',
    whyOftenOverlooked:
      'Often dismissed as elementary drill material, yet Stoic five indemonstrables, Megarian conditional debates, and functional completeness already encode the roots of modern proof theory.',
  },
  {
    id: 'fol-sol-model-theory',
    name: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    summary:
      'Model-theoretic study of quantificational expressiveness, satisfiability, compactness, cardinality relativity, higher-order categoricity, and free logics for empty domains.',
    coreTension:
      'First-order logic achieves completeness and compactness precisely by forfeiting the power to pin down infinity or standard arithmetic up to isomorphism.',
    whyOftenOverlooked:
      'Learners learn FOL translation rules without grasping Lindström’s boundary or why Henkin vs. full semantics radically alters second-order metalogic.',
  },
  {
    id: 'modal-temporal-intensional',
    name: LOGIC_SUBFIELD_NAMES.MODAL,
    summary:
      'Possible-worlds and relational semantics for necessity, obligation, knowledge, belief, and tense, alongside quantified modal puzzles of rigid designation and domain variation.',
    coreTension:
      'Capturing intuitive modal, epistemic, and normative principles without triggering modal collapse, Chisholm deontic explosions, or Fitch’s omniscience paradox.',
    whyOftenOverlooked:
      'Textbook K-to-S5 drills rarely probe Sahlqvist correspondence, incomplete modal logics, or the metaphysical stakes of the Barcan Formula.',
  },
  {
    id: 'metalogic-computability-proof',
    name: LOGIC_SUBFIELD_NAMES.METALOGIC,
    summary:
      'Rigorous investigation of formal systems from the outside: Gentzen cut-elimination, Gödel–Rosser incompleteness, Löb provability logic, Tennenbaum’s theorem, Turing undecidability, and Curry–Howard.',
    coreTension:
      'Self-referential arithmetic and universal computation set hard limits on internal consistency proofs, decidability, and computable non-standard models.',
    whyOftenOverlooked:
      'Popular accounts stop at Gödel 1931 and miss Löb’s theorem, provability logic GL, ordinal analysis to ε₀, and structural cut-elimination.',
  },
  {
    id: 'nonclassical-paraconsistent-substructural',
    name: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    summary:
      'Logics revising classical rules—including Brouwer–Heyting intuitionism, Anderson–Belnap relevance logic, Girard’s linear logic, many-valued Łukasiewicz/Kleene systems, and FDE/LP paraconsistency.',
    coreTension:
      'Blocking explosion, irrelevance, or non-constructive existence proofs without crippling ordinary mathematical deduction or triggering Quine’s change-of-subject dilemma.',
    whyOftenOverlooked:
      'Often caricatured as "anything goes," whereas substructural and paraconsistent logics obey tighter structural bookkeeping than classical logic.',
  },
  {
    id: 'paradoxes-truth-vagueness',
    name: LOGIC_SUBFIELD_NAMES.PARADOXES,
    summary:
      'Diagnostic analysis of semantic antinomies (Liar, Strengthened Liar, Curry, Yablo) and Sorites vagueness across Tarskian hierarchies, Kripke fixed points, Revision Theory, Supervaluationism, and Epistemicism.',
    coreTension:
      'Preserving an intuitive, untyped truth predicate and ordinary vague predicates without either falling into Curry triviality or surrendering to Tarskian revenge.',
    whyOftenOverlooked:
      'Paradoxes are frequently treated as party riddles rather than precision stress-tests on negation, contraction, and disquotational truth schemas.',
  },
  {
    id: 'indian-hetuvidya-nyaya-jaina',
    name: LOGIC_SUBFIELD_NAMES.INDIAN,
    summary:
      'Classical and late-medieval South Asian logical traditions spanning Nyāya five-membered inference, Dignāga’s Hetucakra, Dharmakīrti’s grounded vyāpti, Gaṅgeśa’s Navya-Nyāya avacchedaka formalism, Buddhist apoha, and Jaina syādvāda.',
    coreTension:
      'Formulating an intensional, property-locus logic of invariable concomitance (vyāpti) that avoids empty-vipakṣa collapse on universally present properties (kevalānvayī).',
    whyOftenOverlooked:
      'Western curricula omit Navya-Nyāya and Jaina saptabhaṅgī despite their technical sophistication in relational negation and standpoint-indexed truth.',
  },
  {
    id: 'philosophy-of-logic-conditionals',
    name: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    summary:
      'Foundational philosophy of logical constants, semantic reference (Frege and the Slingshot), Lewis–Stalnaker counterfactuals, Adams’s Thesis and triviality, proof-theoretic harmony, and logical pluralism vs. anti-exceptionalism.',
    coreTension:
      'Determining whether logic sits on an a priori analytic pedestal or faces abductive empirical-style theory choice alongside science and semantics.',
    whyOftenOverlooked:
      'Connectives and inference rules are routinely taken as neutral tools rather than philosophically contested theories about meaning, truth-preservation, and conditionals.',
  },
];

export const addedPrimarySources: string[] = [
  'Sextus Empiricus, Against the Mathematicians (Adversus Mathematicos VIII) & Outlines of Pyrrhonism II (Stoic Indemonstrables)',
  'Gerhard Gentzen, "Investigations into Logical Deduction" (Untersuchungen über das logische Schließen, 1934–35)',
  'Alonzo Church, "The Calculi of Lambda-Conversion" (1941) & W. A. Howard, "The Formulae-as-Types Notion of Construction" (1969/1980)',
  'Arend Heyting, Intuitionism: An Introduction (1956) & Saul Kripke, "Semantical Analysis of Intuitionistic Logic I" (1965)',
  'Per Lindström, "On Extensions of Elementary Logic" (Theoria, 1969)',
  'W. V. O. Quine, Philosophy of Logic (1970) & Arthur N. Prior, "The Runabout Inference-Ticket" (Analysis, 1960)',
  'David Lewis, Counterfactuals (1973) & "Probabilities of Conditionals and Conditional Probabilities" (Philosophical Review, 1976)',
  'Alan Ross Anderson & Nuel Belnap, Entailment: The Logic of Relevance and Necessity, Vol. I (1975)',
  'Kit Fine, "Vagueness, Truth and Logic" (Synthese, 1975) & Timothy Williamson, Vagueness (1994)',
  'Jean-Yves Girard, "Linear Logic" (Theoretical Computer Science, 1987)',
  'Anil Gupta & Nuel Belnap, The Revision Theory of Truth (1993) & George Boolos, The Logic of Provability (1993)',
  'Gaṅgeśa Upādhyāya, Tattvacintāmaṇi (Anumānakhaṇḍa, 14th c.) & B. K. Matilal, The Navya-Nyāya Doctrine of Negation (1968)',
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Anapodeiktos',
    transliteration: 'ἀναπόδεικτος',
    tradition: 'Stoic Propositional Logic (Chrysippus)',
    meaning:
      'Literally "undemonstrable" or "unprovable"—one of the five basic, self-evidently valid propositional argument schemas (including Modus Ponens, Modus Tollens, negated conjunction elimination, and two exclusive-disjunction syllogisms) to which all complex Stoic proofs reduce.',
    source: 'Diogenes Laertius VII.79–81; Sextus Empiricus, AM VIII.223',
    contrastTerm: 'Syllogism (Aristotelian term-based demonstration)',
    teachingCue:
      'Emphasize that "indemonstrable" means "requiring no proof because immediately valid," not "impossible to justify."',
  },
  {
    term: 'Subalternation',
    transliteration: 'subalternatio',
    tradition: 'Aristotelian Syllogistic & Square of Opposition',
    meaning:
      'The vertical inference from a universal categorical claim ("All S are P" or "No S are P") to its corresponding particular claim ("Some S are P" or "Some S are not P"), valid only when the subject class S is presupposed non-empty.',
    source: 'Aristotle, Prior Analytics I.2; Boethius, De Syllogismo Categorico',
    contrastTerm: 'Vacuous Truth (Modern Boolean FOL interpretation)',
    teachingCue:
      'Use "All unicorns have horns → Some unicorns have horns" to show why modern FOL drops subalternation.',
  },
  {
    term: 'Sequent',
    transliteration: 'Sequenz (Γ ⊢ Δ)',
    tradition: 'Proof Theory (Gerhard Gentzen)',
    meaning:
      'A formal meta-statement Γ ⊢ Δ expressing that if every formula in the multiset/list Γ holds conjunctively, then at least one formula in Δ holds disjunctively; enables symmetric left- and right-introduction rules in LK.',
    source: 'Gerhard Gentzen, "Investigations into Logical Deduction" (1934–35)',
    contrastTerm: 'Natural Deduction Judgment (Γ ⊢ A, single conclusion)',
    teachingCue:
      'Explain Γ on the left as resources joined by AND, and Δ on the right as options joined by OR.',
  },
  {
    term: 'Cut-Elimination (Hauptsatz)',
    transliteration: 'Hauptsatz',
    tradition: 'Structural Proof Theory (Gentzen)',
    meaning:
      'Gentzen’s Fundamental Theorem proving that any derivation in sequent calculus LK or LJ using the Cut rule (chaining an intermediate lemma A) can be algorithmically transformed into a Cut-free proof satisfying the Subformula Property.',
    source: 'Gerhard Gentzen (1934–35, Part III)',
    contrastTerm: 'Axiomatic Lemma Invocation (Hilbert systems)',
    teachingCue:
      'Compare Cut to taking a shortcut through an auxiliary city; Hauptsatz guarantees a direct route using only ingredients already in the destination.',
  },
  {
    term: 'Skolemization',
    tradition: 'First-Order Model Theory & Automated Theorem Proving',
    meaning:
      'Eliminating existential quantifiers in prenex formulas by replacing existentially bound variables with fresh Skolem constants or functions of preceding universal variables, preserving satisfiability (not logical equivalence).',
    source: 'Thoralf Skolem (1920), "Logisch-kombinatorische Untersuchungen"',
    contrastTerm: 'Logical Equivalence Transformation',
    teachingCue:
      'Warn learners that Skolemization alters the signature and only preserves equisatisfiability, never semantic equivalence.',
  },
  {
    term: 'Categoricity',
    tradition: 'Model Theory & Foundations of Mathematics',
    meaning:
      'A theory T is categorical iff all of its models are mutually isomorphic (identical up to relabeling); T is κ-categorical iff all models of cardinality κ are isomorphic.',
    source: 'Oswald Veblen (1904); Richard Dedekind, Was sind und was sollen die Zahlen? (1888)',
    contrastTerm: 'Elementarily Equivalent Non-Isomorphic Models (Löwenheim–Skolem)',
    teachingCue:
      'Pair Dedekind’s categoricity of second-order PA directly against non-standard models of first-order PA.',
  },
  {
    term: 'Accessibility Relation',
    transliteration: 'R ⊆ W × W',
    tradition: 'Modal & Intensional Semantics (Kripke)',
    meaning:
      'A binary relation on possible worlds W determining which worlds v are "live alternatives" relative to world w, thereby fixing whether □φ (true at all R-accessible v) and ◇φ (true at some R-accessible v) hold at w.',
    source: 'Saul Kripke, "Semantical Considerations on Modal Logic" (1963)',
    contrastTerm: 'Carnapian Universal State-Descriptions (unrestricted S5)',
    teachingCue:
      'Describe R as a directed flight network between worlds: Axiom T means every airport has a flight to itself.',
  },
  {
    term: 'Barcan Formula',
    transliteration: '∀x □Fx → □∀x Fx (or ◇∃x Fx → ∃x ◇Fx)',
    tradition: 'Quantified Modal Logic (Ruth Barcan Marcus)',
    meaning:
      'The bridge schema stating that if everything actually has property F necessarily, then necessarily everything has F—valid in constant-domain Kripke frames, but invalid when possible worlds contain individuals absent from the actual world.',
    source: 'Ruth Barcan (Marcus), "A Functional Calculus of First Order Based on Strict Implication" (1946)',
    contrastTerm: 'Converse Barcan Formula (□∀x Fx → ∀x □Fx)',
    teachingCue:
      'Contrast "new alien births" (breaks Barcan, expanding domains) vs. "missing actuals" (breaks Converse Barcan, shrinking domains).',
  },
  {
    term: 'Seriality (Axiom D)',
    transliteration: '∀w ∃v (wRv)',
    tradition: 'Deontic Logic (von Wright / Kripke)',
    meaning:
      'The frame condition that every world accesses at least one ideal/permissible world, validating Axiom D (□φ → ◇φ: "What is obligatory is permissible") while omitting reflexivity (since humans violate obligations).',
    source: 'G. H. von Wright, "Deontic Logic" (Mind, 1951)',
    contrastTerm: 'Reflexivity (Axiom T: □φ → φ, fails for obligation)',
    teachingCue:
      'Ask: "If □ meant ought, would □p → p hold?" No—people break laws! Hence deontic logic replaces T with D.',
  },
  {
    term: 'Variably Strict Conditional',
    transliteration: 'A □→ B',
    tradition: 'Counterfactual Semantics (Stalnaker & Lewis)',
    meaning:
      'A non-material conditional evaluated not across all worlds equally, but across the closest A-worlds to the evaluation world under a comparative similarity ordering.',
    source: 'Robert Stalnaker (1968); David Lewis, Counterfactuals (1973)',
    contrastTerm: 'Strict Implication (□(A → B), C. I. Lewis)',
    teachingCue:
      'Show why Sobel sequences ("If Kangaroos had no tails... and if they had crutches...") require variable closeness spheres.',
  },
  {
    term: 'BHK Interpretation',
    tradition: 'Constructive & Intuitionistic Logic',
    meaning:
      'The Brouwer–Heyting–Kolmogorov proof-meaning semantics defining each connective by what counts as a canonical constructive proof/function for it—forcing disjunction A ∨ B to yield either a proof of A or a proof of B.',
    source: 'Arend Heyting (1930/1956); A. N. Kolmogorov (1932)',
    contrastTerm: 'Classical Bivalent Truth-Conditional Semantics',
    teachingCue:
      'Explain BHK negation ¬A as a *machine* transforming any supposed proof of A into a proof of absurdity ⊥.',
  },
  {
    term: 'Substructural Rule',
    tradition: 'Relevance, Linear & Gentzen Sequent Logics',
    meaning:
      'Structural sequent rules—Weakening (adding unused premises), Contraction (merging duplicate premises), and Exchange (reordering premises)—that govern resource management independently of logical connectives.',
    source: 'Gerhard Gentzen (1934); Jean-Yves Girard (1987); Greg Restall (2000)',
    contrastTerm: 'Operational Connective Rules (∧, ∨, → introduction/elimination)',
    teachingCue:
      'Use money or chemical reactions for Linear Logic: $5 buys coffee once (no Contraction), and spare trash can’t always be silently dropped (no Weakening).',
  },
  {
    term: 'Designated Value',
    tradition: 'Many-Valued & Paraconsistent Logics',
    meaning:
      'The subset D of truth values in a multi-valued matrix that a valid argument must preserve from premises to conclusion (e.g., {T} in Kleene K3, versus {T, Both} in Priest’s LP).',
    source: 'Jan Łukasiewicz (1920); Graham Priest, "The Logic of Paradox" (1979)',
    contrastTerm: 'Anti-Designated / Undesignated Value',
    teachingCue:
      'K3 and LP share identical truth tables! Only the choice of whether the middle value is designated flips gaps into gluts.',
  },
  {
    term: 'Supervaluation (Precisification)',
    tradition: 'Vagueness & Presupposition Logic (van Fraassen, Kit Fine)',
    meaning:
      'A semantic method treating a vague sentence as supertrue iff it comes out true under *every* admissible sharp classical completion (precisification) of its vague predicates, preserving classical tautologies without sharp borders.',
    source: 'Bas van Fraassen (1966); Kit Fine, "Vagueness, Truth and Logic" (1975)',
    contrastTerm: 'Fuzzy Degree Semantics (truth values in [0,1])',
    teachingCue:
      'Highlight non-truth-functionality: "Tim is bald ∨ Tim is not bald" is supertrue even when neither disjunct has a truth value.',
  },
  {
    term: 'Diagonal Lemma',
    transliteration: '⊢ ψ ↔ φ(⌜ψ⌝)',
    tradition: 'Arithmetical Metalogic (Gödel, Carnap)',
    meaning:
      'Also called the Fixed-Point Lemma: for any formula φ(x) with one free variable in an expressive arithmetical theory, there exists a sentence ψ such that the theory proves ψ ↔ φ(⌜ψ⌝), enabling syntactic self-reference without circular definitions.',
    source: 'Kurt Gödel (1931); Rudolf Carnap, Logical Syntax of Language (1934)',
    contrastTerm: 'Informal Indexical Self-Reference ("This sentence...")',
    teachingCue:
      'Demystify Gödel sentences: no magic mirrors—just substitution of a formula’s own code number into its own free variable.',
  },
  {
    term: 'Provability Logic (GL)',
    tradition: 'Modal Arithmetic & Metalogic (Gödel–Löb, Solovay)',
    meaning:
      'The normal modal logic axiomatized by K plus Löb’s axiom □(□φ → φ) → □φ, characterizing all universally valid modal schemas when □ is read as "is provable in Peano Arithmetic."',
    source: 'Martin Löb (1955); Robert Solovay (1976); George Boolos (1993)',
    contrastTerm: 'Epistemic/Alethic S4 (validates □φ → φ, which GL rejects)',
    teachingCue:
      'Point out the shock: GL proves □⊥ ↔ □(□⊥ → ⊥)—meaning PA’s consistency is equivalent to PA not proving its own consistency!',
  },
  {
    term: 'Curry–Howard Isomorphism',
    tradition: 'Constructive Proof Theory & Type Theory',
    meaning:
      'The deep structural correspondence identifying intuitionistic propositions with programming types, natural-deduction proofs with typed λ-terms/programs, and proof normalization with computation (β-reduction).',
    source: 'Haskell Curry (1934/1958); William A. Howard (1969/1980)',
    contrastTerm: 'Model-Theoretic Tarskian Truth Semantics',
    teachingCue:
      'Show A → B as a function type `A -> B`, A ∧ B as a product pair `(A, B)`, and A ∨ B as a tagged union `Either A B`.',
  },
  {
    term: 'Proof-Theoretic Harmony',
    tradition: 'Proof-Theoretic Semantics (Gentzen, Belnap, Dummett, Prawitz)',
    meaning:
      'The structural equilibrium between introduction and elimination rules for a logical constant, ensuring the elimination rule licenses no more (and no less) than what the introduction rule guarantees—blocking pathological connectives like Prior’s "tonk."',
    source: 'Arthur Prior (1960); Nuel Belnap (1962); Michael Dummett (1991)',
    contrastTerm: 'Disharmonious / Non-Conservative Rule Pairs (e.g., Tonk)',
    teachingCue:
      'Compare harmony to a bank vault: you cannot legally withdraw more information than the introduction rule deposited.',
  },
  {
    term: 'Sinn vs. Bedeutung',
    transliteration: 'Sinn (Sense) / Bedeutung (Reference)',
    tradition: 'Analytic Philosophy of Language & Logic (Frege)',
    meaning:
      'Frege’s semantic bifurcation between the object an expression picks out (*Bedeutung*, e.g., Venus or a truth value for sentences) and its objective cognitive mode of presentation (*Sinn*, e.g., "morning star" vs. "evening star").',
    source: 'Gottlob Frege, "Über Sinn und Bedeutung" (1892)',
    contrastTerm: 'Direct Reference / Naive Millianism',
    teachingCue:
      'Note Frege’s surprising thesis: the *Bedeutung* of a complete declarative sentence is its truth value (The True or The False)!',
  },
  {
    term: 'Hetvābhāsa',
    transliteration: 'हेत्वाभास',
    tradition: 'Indian Logic (Nyāya & Buddhist)',
    meaning:
      'Literally "semblance of a reason" (pseudo-hetu): five canonical families of inferential failure in Nyāya—erratic (*savyabhicāra*), contradictory (*viruddha*), counterbalanced (*satpratipakṣa*), unestablished (*asiddha*), and sublated (*bādhita*).',
    source: 'Gautama, Nyāya Sūtra 1.2.4–9; Annambhaṭṭa, Tarkasaṃgraha',
    contrastTerm: 'Sadhetu (Valid inferential reason satisfying trairūpya/pañcalakṣaṇa)',
    teachingCue:
      'Remind learners that *hetvābhāsa* targets structural defects in the *reason-to-probandum* link, not merely informal rhetorical tricks.',
  },
  {
    term: 'Upādhi',
    transliteration: 'उपाधि',
    tradition: 'Indian Nyāya Logic',
    meaning:
      'An extraneous vitiating condition U that pervades the probandum S (all S have U) without pervading the probans H (some H lack U), exposing a proposed vyāpti "all H have S" as spurious (e.g., wet fuel between fire and smoke).',
    source: 'Udayana, Nyāyakusumāñjali; Gaṅgeśa, Tattvacintāmaṇi (Upādhivāda)',
    contrastTerm: 'Nirupādhika Sambandha (Unconditional invariable concomitance)',
    teachingCue:
      'Formula to memorize: U pervades S, fails to pervade H—so finding an H without U immediately generates a counterexample where S fails too.',
  },
  {
    term: 'Tarka',
    transliteration: 'तर्क',
    tradition: 'Indian Nyāya Epistemology & Logic',
    meaning:
      'Hypothetical counterfactual reasoning (a structured *reductio ad absurdum*) used to remove doubt about a *vyāpti*: assuming the opponent’s alternative ("suppose smoke exists without fire") entails an absurd violation of causal uniformity.',
    source: 'Gautama, Nyāya Sūtra 1.1.40; Udayana, Ātmatattvaviveka',
    contrastTerm: 'Pramāṇa (Independent knowledge source; tarka only assists pramāṇas)',
    teachingCue:
      'Clarify that Nyāya classifies *tarka* as an auxiliary *pramāṇānugrahaka* (helper), not a standalone source of positive knowledge.',
  },
  {
    term: 'Avacchedaka & Pratiyogin',
    transliteration: 'अवच्छेदक / प्रतियोगिन्',
    tradition: 'Navya-Nyāya (Gaṅgeśa, Raghunātha Śiromaṇi)',
    meaning:
      'Precision-indexing devices in relational logic: *pratiyogin* is the counterpositive (absent item) of an absence, while *avacchedaka* is the limiting property or relation specifying *as what* and *by what relation* an item is absent or present.',
    source: 'Gaṅgeśa, Tattvacintāmaṇi; B. K. Matilal, The Navya-Nyāya Doctrine of Negation (1968)',
    contrastTerm: 'Anuyogin (Substratum/locus where the absence resides)',
    teachingCue:
      'Example: A pot on the floor by *contact* can simultaneously be *absent* from the floor when delimited by *inherence*!',
  },
  {
    term: 'Syādvāda (Saptabhaṅgī)',
    transliteration: 'स्याद्वाद / सप्तभङ्गी',
    tradition: 'Jaina Logic (Kundakunda, Siddhasena, Mallavādin)',
    meaning:
      'The doctrine of standpoint-qualified predication (*syāt*, "in a certain respect") generating seven canonical truth-combinations from affirmation (*asti*), denial (*nāsti*), and simultaneous inexpressibility (*avaktavya*).',
    source: 'Kundakunda, Pravacanasāra; Mallavādin, Dvādaśāranayacakra',
    contrastTerm: 'Ekāntavāda (One-sided absolutism) / Catuṣkoṭi (Madhyamaka negation)',
    teachingCue:
      'Translate *syāt* rigorously as "from a specific standpoint/condition," NEVER as weak agnostic "maybe."',
  },
  {
    term: 'Apoha',
    transliteration: 'अपोह (अन्यापोह)',
    tradition: 'Buddhist Logico-Epistemology (Dignāga, Dharmakīrti)',
    meaning:
      'Literally "exclusion of the other": the nominalist semantic theory that general terms like "cow" do not refer to a real Platonic universal (*sāmānya*) shared by cows, but signify conceptually via double negation—excluding everything that is non-cow.',
    source: 'Dignāga, Pramāṇasamuccaya Ch. 5; Dharmakīrti, Pramāṇavārttika I',
    contrastTerm: 'Nyāya-Vaiśeṣika Jāti/Sāmānya Realism (Real inhering universals)',
    teachingCue:
      'Contrast "pointing at a shared ghostly Cow-ness" (Nyāya) with "drawing a boundary against non-cows" (Dignāga).',
  },
];

export const addedConcepts: CoreConcept[] = [
  // =========================================================================
  // 1. CLASSICAL PROPOSITIONAL & SYLLOGISTIC LOGIC (5 concepts)
  // =========================================================================
  {
    id: 'stoic-five-indemonstrables',
    name: 'Stoic Propositional Logic & Five Indemonstrables',
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    definition:
      'Developed by Chrysippus of Soli (3rd c. BCE), Stoic logic took whole truth-apt propositions (axiōmata) rather than Aristotelian terms as primary, grounding all deduction in five indemonstrable (anapodeiktoi) schemas and four inference-reduction rules (themata).',
    intuitiveAnalogy:
      'If Aristotelian syllogistic is Lego built from noun-blocks ("All M are P"), Stoic logic is electrical circuitry wiring whole statements together with switches ("If P, Q; P; so Q").',
    mechanism:
      'The five indemonstrables are: (1) If A, B; A ⊢ B (Modus Ponens); (2) If A, B; ¬B ⊢ ¬A (Modus Tollens); (3) ¬(A ∧ B); A ⊢ ¬B; (4) A ⊕ B (exclusive); A ⊢ ¬B; (5) A ⊕ B; ¬A ⊢ B. Note that Stoic disjunction (diezeugmenon) was strictly exclusive, and Chrysippus defined conditionals via "connectedness" (synartēsis: incompatibility of A with ¬B), rivaling Philo’s truth-functional material conditional.',
    nuanceAndEdgeCases:
      'Sextus Empiricus preserves four rival Hellenistic accounts of conditionals (Philo, Diodorus Cronus, Chrysippus, and "inclusion"), showing ancient logicians already spotted the paradoxes of material implication two millennia before C. I. Lewis.',
    argueAndTeachPlaybook:
      'When teaching ancient logic, push back against the stereotype that "Aristotle invented all ancient logic." Show Chrysippus’s 3rd-indemonstrable (¬(P ∧ Q); P ⊢ ¬Q) as the origin of propositional rules and Diodorus’s modal conditional as an early strict implication.',
    linkedConceptIds: ['validity-soundness-completeness', 'truth-functional-completeness', 'stalnaker-lewis-counterfactuals'],
    linkedSuiteIds: ['philosophical-schools', 'western-philosophy'],
    primarySource: 'Sextus Empiricus, Outlines of Pyrrhonism II.157–158 & AM VIII.113–229; Diogenes Laertius VII.79–81',
    recallAnchor: 'Chrysippus = whole propositions + 5 indemonstrables + exclusive "or" + synartēsis conditional.',
  },
  {
    id: 'square-of-opposition-existential-import',
    name: 'Square of Opposition & Existential Import Split',
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    definition:
      'The classical diagram mapping logical relations among A ("All S are P"), E ("No S are P"), I ("Some S are P"), and O ("Some S are not P") propositions—whose vertical and top/bottom relations diverge sharply between Aristotelian and modern Boolean interpretations.',
    intuitiveAnalogy:
      'If a museum rule says "Every unicorn in this room is painted blue," modern logic counts it trivially true when the room has zero unicorns—whereas Aristotle assumes the room actually contains at least one unicorn before making universal claims.',
    mechanism:
      'On the Traditional Square (assuming existential import: ∃x Sx), A & E are Contraries (cannot both be true), I & O are Subcontraries (cannot both be false), A → I and E → O are valid Subalternations, and A/O plus E/I are Contradictories. In modern Boolean FOL (∀x(Sx → Px) vs. ¬∃x(Sx ∧ Px)), empty subject predicates S make both A and E vacuously true and I and O false, destroying Contrariety, Subcontrariety, and Subalternation—leaving ONLY the diagonal Contradictories!',
    nuanceAndEdgeCases:
      'P. F. Strawson (1952) argued ordinary English retains pragmatic presuppositional import (making "All my children are asleep" neither true nor false if I am childless), distinguishing semantic entailment from pragmatic presupposition.',
    argueAndTeachPlaybook:
      'In exams, always check whether the question specifies "Traditional/Aristotelian" or "Modern Boolean/FOL." Under modern FOL, universal statements carry NO existential import, so syllogisms like Darapti, Felapton, and Bramantip become invalid unless an explicit existence premise ∃x Sx is supplied.',
    linkedConceptIds: ['syllogistic-figures-moods', 'free-logic-empty-domains', 'frege-quantifiers-begriffsschrift'],
    linkedSuiteIds: ['western-philosophy', 'metaphysics'],
    primarySource: 'Aristotle, De Interpretatione Ch. 7 (17b16–26); P. F. Strawson, Introduction to Logical Theory (1952)',
    recallAnchor: 'Modern FOL preserves ONLY diagonals (Contradictories A↔¬O, E↔¬I); empty S makes A & E vacuously true.',
  },
  {
    id: 'truth-functional-completeness',
    name: 'Functional Completeness & Normal Forms (DNF/CNF)',
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    definition:
      'A set of logical connectives is functionally (truth-functionally) complete iff every possible n-ary Boolean truth function (2^(2^n) functions) can be expressed using combinations of connectives from that set alone.',
    intuitiveAnalogy:
      'Just as NAND gates alone can wire every digital circuit inside a microprocessor, the single Sheffer stroke ("not both") or Peirce arrow ("neither nor") can express all negation, conjunction, disjunction, and conditionals.',
    mechanism:
      'Because any truth table can be written in Disjunctive Normal Form (DNF: disjunction of minterm conjunctions matching true rows) or Conjunctive Normal Form (CNF), {¬, ∧, ∨} is functionally complete. By De Morgan’s laws, {¬, ∧}, {¬, ∨}, and {¬, →} are also complete. Remarkably, two single binary connectives are each complete alone: Sheffer stroke | (NAND: ¬(P ∧ Q)) and Peirce arrow ↓ (NOR: ¬(P ∨ Q)). By contrast, {∧, ∨, →, ↔} without negation is NOT complete because every formula evaluates to True when all atoms are True (truth-preserving closure).',
    nuanceAndEdgeCases:
      'Emil Post’s 1941 Functional Completeness Theorem gives necessary and sufficient conditions across all 5 maximal precomplete clones (monotonic, self-dual, affine/linear, truth-preserving, falsity-preserving): a set is complete iff it escapes all five clones.',
    argueAndTeachPlaybook:
      'To prove a connective set like {→, ∧} is INCOMPLETE in 10 seconds, evaluate all formulas when every variable is set to True: any combination of truth-preserving operators must stay True, so ¬P (which outputs False on True) is impossible to express!',
    linkedConceptIds: ['validity-soundness-completeness', 'natural-deduction-vs-hilbert', 'many-valued-lukasiewicz-kleene'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science'],
    primarySource: 'Charles Sanders Peirce (1880, unpublished); Henry M. Sheffer (1913); Emil Post, The Two-Valued Iterative Systems (1941)',
    recallAnchor: 'NAND (|) and NOR (↓) are single-operator complete; {∧, ∨, →, ↔} fails because True-in forces True-out.',
  },
  {
    id: 'syllogistic-figures-moods',
    name: 'Aristotelian Figures, Moods & Term Distribution',
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    definition:
      'Aristotle’s Prior Analytics classifies categorical syllogisms into 4 figures (determined by the subject/predicate placement of the middle term M) and 256 possible moods (A/E/I/O combinations), of which 15 are unconditionally valid and 24 are valid under existential import.',
    intuitiveAnalogy:
      'The middle term is the bridge linking major and minor shores; if neither premise covers the middle term completely (undistributed middle), the two ends never reliably meet.',
    mechanism:
      'A term is "distributed" iff a proposition asserts something about *all* members of its class: A distributes Subject only; E distributes Both Subject and Predicate; I distributes Neither; O distributes Predicate only. Every valid categorical syllogism satisfies five classical rules (middle distributed at least once; no term distributed in conclusion unless distributed in premises; not two negative premises; negative premise forces negative conclusion; no particular conclusion from two universals under Boolean rules).',
    nuanceAndEdgeCases:
      'Aristotle regarded First-Figure syllogisms (Barbara, Celarent, Darii, Ferio) as "perfect" (teleios) and reduced Second- and Third-Figure syllogisms to them via conversion (simple for E/I, per accidens for A) and reductio ad impossibile (ekthesis for Bocardo/Baroco).',
    argueAndTeachPlaybook:
      'Diagnose invalid syllogisms instantly via distribution: "All dogs are mammals; All cats are mammals; therefore All cats are dogs" fails because "mammals" (predicate of A) is undistributed in both premises.',
    linkedConceptIds: ['square-of-opposition-existential-import', 'frege-quantifiers-begriffsschrift', 'nyaya-dignaga-trairupya'],
    linkedSuiteIds: ['western-philosophy', 'philosophical-schools'],
    primarySource: 'Aristotle, Prior Analytics I.4–7 (25b26–29b25)',
    recallAnchor: 'Distribution: A=S, E=S&P, I=none, O=P; middle term must be distributed at least once.',
  },
  {
    id: 'natural-deduction-vs-hilbert',
    name: 'Natural Deduction vs. Hilbert Axiomatic Systems',
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    definition:
      'Two sharply contrasting proof architectures for classical and intuitionistic logic: Frege–Hilbert systems pack heavy logical content into axiom schemas with minimal rules (often only Modus Ponens), whereas Gentzen–Jaśkowski Natural Deduction replaces axioms with symmetric introduction and elimination rules plus hypothetical assumption discharge.',
    intuitiveAnalogy:
      'Hilbert systems hand you pre-built Swiss-army axioms and a single screwdriver (Modus Ponens), forcing tortuous proofs of simple tautologies like P → P; Natural Deduction lets you temporarily suppose P and discharge it cleanly in two lines.',
    mechanism:
      'In a Hilbert system (e.g., Łukasiewicz’s 3-axiom classical calculus), proving P → P requires five subtle substitutions; to mimic ordinary conditional reasoning ("assume A, derive B, conclude A → B"), one must prove the *Deduction Theorem* (Γ, A ⊢ B implies Γ ⊢ A → B) as a metatheorem by induction on proof length. In Gentzen’s Natural Deduction (NJ/NK) and Fitch diagrams, conditional introduction (→I) and reductio (¬I/RAA) are built directly into the object rules via subproof discharge.',
    nuanceAndEdgeCases:
      'The Deduction Theorem breaks silently in modal systems with the Necessitation rule (A ⊢ □A holds for theorems, yet ⊢ A → □A is modal collapse!) unless restricted to non-hypothetical steps—catching many students who apply classical Deduction Theorem blindly to K.',
    argueAndTeachPlaybook:
      'Show students why proving A → A in a Hilbert system takes five steps from (A → ((A → A) → A)) and (A → (B → C)) → ((A → B) → (A → C)): it dramatically clarifies the distinction between object-level axioms and Gentzen’s rule-based reasoning.',
    linkedConceptIds: ['sequent-calculus-cut-elimination', 'priors-tonk-proof-theoretic-harmony', 'carroll-tortoise-logical-consequence'],
    linkedSuiteIds: ['epistemology', 'cognitive-science'],
    primarySource: 'David Hilbert & Wilhelm Ackermann (1928); Stanisław Jaśkowski (1934); Gerhard Gentzen (1934–35)',
    recallAnchor: 'Hilbert = many axioms + MP + metatheoretic Deduction Theorem; Natural Deduction = intro/elim rules + discharge.',
  },

  // =========================================================================
  // 2. FIRST-ORDER, SECOND-ORDER & MODEL THEORY (6 concepts)
  // =========================================================================
  {
    id: 'compactness-theorem-applications',
    name: 'Compactness Theorem & Undefinability of Finiteness',
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    definition:
      'A foundational theorem of first-order logic stating that a (possibly infinite) set of FOL sentences Γ has a model iff every finite subset of Γ has a model—equivalently, if Γ ⊨ φ, then some finite subset Γ₀ ⊆ Γ already entails φ.',
    intuitiveAnalogy:
      'If every finite crowd of guests can fit peacefully around a table, FOL guarantees there exists an infinite guest-list arrangement accommodating all rules at once—which forces unexpected "infinite" elements into arithmetic!',
    mechanism:
      'Via Gödel’s Completeness Theorem, Γ is unsatisfiable iff Γ ⊢ ⊥; because every formal proof is a finite sequence of formulas, Γ ⊢ ⊥ uses only finitely many premises Γ₀ ⊆ Γ, so no inconsistent Γ can have every finite subset consistent. (Maltsev and Robinson also gave purely model-theoretic ultraproduct proofs.) Consequence: no single FOL sentence or set of sentences can be true in *all and only finite* structures—add sentences λₙ ("there exist at least n elements") to any theory satisfied by arbitrarily large finite models, and every finite subset is satisfiable, yielding an infinite model!',
    nuanceAndEdgeCases:
      'Compactness entails that "well-foundedness," "connectedness of graphs," "torsion groups," and "standard natural numbers" (excluding non-standard infinite integers c > 0, 1, 2...) cannot be pinned down in FOL—non-standard arithmetic and Robinson’s Non-Standard Analysis (`ℝ*` with infinitesimals) exist directly by Compactness!',
    argueAndTeachPlaybook:
      'Walk learners through adding a new constant `c` plus axioms `c > 0`, `c > 1`, `c > 2`, ... to Peano Arithmetic: any finite batch is satisfied in standard ℕ by setting `c = max + 1`, so Compactness forces a full non-standard model containing an infinite integer `c`.',
    linkedConceptIds: ['lowenheim-skolem-paradox', 'tennenbaums-theorem', 'lindstroms-theorem'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science'],
    primarySource: 'Kurt Gödel (1930); Anatoly Maltsev (1936); Abraham Robinson, Non-Standard Analysis (1966)',
    recallAnchor: 'Every finite subset satisfiable ⇒ whole Γ satisfiable ⇒ FOL cannot define "finite" or exclude non-standard models.',
  },
  {
    id: 'lowenheim-skolem-paradox',
    name: 'Löwenheim–Skolem Theorems & Skolem’s Paradox',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    definition:
      'The Downward Löwenheim–Skolem Theorem proves any countable FOL theory with an infinite model has a countable (ℵ₀) elementary submodel; the Upward Theorem proves it has models of every infinite cardinality κ ≥ ℵ₀. Applying Downward LS to ZFC set theory generates Skolem’s Paradox.',
    intuitiveAnalogy:
      'Even if a book proclaims "there exist uncountably many stars," first-order logic lacks the resolution to forbid shrinking the entire universe of the book down into a countable jar—because "countable" itself depends on what bijections exist inside that jar!',
    mechanism:
      'If ZFC (in a countable language) has a model, Downward LS yields a countable model M of ZFC whose domain has only ℵ₀ elements. Yet ZFC proves Cantor’s Theorem: inside M, M ⊨ "∃x (x is ℝ and x is uncountable)." How can a countable model M satisfy "ℝ^M is uncountable"? Because "uncountable inside M" means "there is NO bijection f ∈ M between ω^M and ℝ^M"—and the bijection witnessed from our *external* metatheory simply isn’t an element inside M!',
    nuanceAndEdgeCases:
      'Skolem used this result in 1922 to argue for "relativity of set-theoretic notions": cardinality is non-absolute across FOL models, challenging naïve Platonism about first-order axiomatizations of sets (later picked up by Hilary Putnam’s Model-Theoretic Argument against metaphysical realism).',
    argueAndTeachPlaybook:
      'Always emphasize the key distinction: "countable" is an *external/metatheoretic* fact about M’s domain, whereas "uncountable inside M" means *lacking an internal bijection in M*. There is zero formal contradiction.',
    linkedConceptIds: ['compactness-theorem-applications', 'second-order-logic-categoricity', 'lindstroms-theorem'],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy'],
    primarySource: 'Leopold Löwenheim (1915); Thoralf Skolem (1920, 1922); Hilary Putnam, "Models and Reality" (1980)',
    recallAnchor: 'Countable ZFC model M lacks the *internal* bijection to count its own ℝ^M—relativity of cardinality, no contradiction.',
  },
  {
    id: 'second-order-logic-categoricity',
    name: 'Second-Order Logic: Categoricity vs. Incompleteness',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    definition:
      'Second-Order Logic (SOL) extends FOL by quantifying over predicates, properties, and subsets (∀X, ∃X), enabling categorical axioms for arithmetic (PA₂) and real analysis—yet forcing a stark divergence between Standard (Full) semantics and Henkin semantics.',
    intuitiveAnalogy:
      'Full Second-Order Logic gives you an x-ray machine powerful enough to identify the exact skeleton of ℕ and ℝ—but the machine is so rich no finite instruction manual (complete proof system) can list every true reading it makes.',
    mechanism:
      'Under *Full (Standard) semantics*, ∀X ranges over the ENTIRE power set 𝒫(D) of the domain D. Dedekind’s single second-order induction axiom ∀X((X(0) ∧ ∀y(X(y) → X(Sy))) → ∀y X(y)) forces all models of PA₂ to be isomorphic to standard ℕ (categoricity!). Because Truth in ℕ is non-arithmetical and non-RE, Full SOL has NO sound and complete effective proof system, and violates Compactness and Downward Löwenheim–Skolem. Under *Henkin (general) semantics*, ∀X ranges only over a specified subset collection 𝒟 ⊆ 𝒫(D) satisfying comprehension: Henkin SOL behaves just like many-sorted FOL—restoring Completeness, Compactness, and Löwenheim–Skolem, while forfeiting categoricity!',
    nuanceAndEdgeCases:
      'W. V. O. Quine famously called Second-Order Logic "set theory in sheep’s clothing" (Philosophy of Logic, Ch. 5), objecting that full second-order quantification smuggles heavy ontological commitments to power sets into "pure logic." George Boolos countered via plural quantification ("there are some critics who admire only one another").',
    argueAndTeachPlaybook:
      'Keep the semantic fork razor-sharp: Full SOL = categorical, incomplete, non-compact; Henkin SOL = complete, compact, non-categorical. Never assert "SOL is complete" or "SOL is categorical" without naming the semantics!',
    linkedConceptIds: ['lindstroms-theorem', 'lowenheim-skolem-paradox', 'tennenbaums-theorem'],
    linkedSuiteIds: ['metaphysics', 'epistemology'],
    primarySource: 'Richard Dedekind (1888); Leon Henkin (1950); Stewart Shapiro, Foundations without Foundationalism (1991); Quine (1970)',
    recallAnchor: 'Full SOL: categorical but incomplete/non-compact. Henkin SOL: complete/compact but non-categorical.',
  },
  {
    id: 'lindstroms-theorem',
    name: 'Lindström’s Theorem: Maximal Boundaries of FOL',
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    definition:
      'Proved by Per Lindström in 1969, this characterization theorem shows that classical First-Order Logic is the uniquely maximally expressive regular logic that satisfies both the Compactness Theorem and the Downward Löwenheim–Skolem Theorem (or equivalently, recursive enumerability of validities plus Downward LS).',
    intuitiveAnalogy:
      'Lindström drew the exact Goldilocks fence of logic: step one millimeter outside First-Order Logic—even just adding a quantifier "there exist infinitely many"—and either Compactness or Countable Skolem models immediately shatter.',
    mechanism:
      'Lindström defines an "abstract logic" (ℒ, ⊨_ℒ) closed under Boolean connectives, renaming, relativization, and existential quantification. If ℒ strictly extends FOL (can distinguish two structures that no single FOL sentence distinguishes), then by Lindström’s First Theorem ℒ MUST fail either Compactness or Downward Löwenheim–Skolem (down to ℵ₀). By Lindström’s Second Theorem, if ℒ satisfies Downward LS and has a recursively enumerable (complete) set of valid sentences, ℒ cannot strictly exceed FOL in expressive power.',
    nuanceAndEdgeCases:
      'Note the subtle assumption "Downward LS down to countable" vs. Compactness: adding the quantifier Q₀x ("there exist infinitely many x") preserves Downward LS (on countable signatures) yet breaks Compactness; adding Q₁x ("there exist uncountably many x") preserves Compactness and completeness (Keisler 1970) yet breaks Downward LS to ℵ₀!',
    argueAndTeachPlaybook:
      'Use Q₀ ("infinitely many") and Q₁ ("uncountably many") to demonstrate why *both* hypotheses in Lindström’s First Theorem are genuinely indispensable—each alone can be satisfied by a proper extension of FOL, never both together.',
    linkedConceptIds: ['compactness-theorem-applications', 'lowenheim-skolem-paradox', 'second-order-logic-categoricity'],
    linkedSuiteIds: ['philosophy-of-science', 'metaphysics'],
    primarySource: 'Per Lindström, "On Extensions of Elementary Logic" (Theoria 35, 1969); Jouko Väänänen (2011)',
    recallAnchor: 'FOL = maximally expressive regular logic keeping BOTH Compactness and Downward Löwenheim–Skolem.',
  },
  {
    id: 'tarski-semantics-elementarily-equivalent',
    name: 'Tarskian Model Satisfaction & Elementary Equivalence',
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    definition:
      'Alfred Tarski (1933/1956 with Vaught) defined truth-in-a-structure (ℳ ⊨ φ[s]) recursively via variable assignments s: Var → |ℳ|, establishing the distinction between isomorphic structures (identical structurally) and elementarily equivalent structures (satisfying the same FOL sentences).',
    intuitiveAnalogy:
      'Isomorphism means two buildings share identical floor plans down to every room; elementary equivalence means a blindfolded FOL detective asking only yes/no first-order questions cannot tell them apart.',
    mechanism:
      'Because satisfaction of quantified formulas ∀x φ(x) proceeds via modified assignments s[x ↦ a] for all a ∈ |ℳ|, two structures ℳ and 𝒩 are *elementarily equivalent* (ℳ ≡ 𝒩) iff they make the exact same FOL sentences true. Every isomorphism implies elementary equivalence, yet the converse fails: (ℚ, <) and (ℝ, <) are both dense linear orders without endpoints—a complete FOL theory by Cantor’s back-and-forth proof—so (ℚ, <) ≡ (ℝ, <), even though ℚ is countable and ℝ is uncountable!',
    nuanceAndEdgeCases:
      'Tarski’s Test for elementary substructures (ℳ ≼ 𝒩) goes further: not only do ℳ and 𝒩 satisfy the same sentences, every witness in 𝒩 for a formula with parameters in ℳ already has a witness inside ℳ. Ehrenfeucht–Fraïssé games characterize elementary equivalence purely combinatorially via finite-round pebble games.',
    argueAndTeachPlaybook:
      'Present (ℚ, <) and (ℝ, <) as the cleanest counterexample showing that first-order theories cannot tell countable dense linear orders apart from the uncountable continuum.',
    linkedConceptIds: ['lowenheim-skolem-paradox', 'frege-quantifiers-begriffsschrift', 'godel-tarski-limitatives'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-science'],
    primarySource: 'Alfred Tarski & Robert Vaught, "Arithmetical Extensions of Relational Systems" (1957); Wilfrid Hodges, Model Theory (1993)',
    recallAnchor: 'Isomorphic ⇒ Elementarily Equivalent (ℳ ≡ 𝒩), NEVER converse: (ℚ, <) ≡ (ℝ, <)!',
  },
  {
    id: 'free-logic-empty-domains',
    name: 'Free Logic, Empty Domains & Non-Denoting Terms',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    definition:
      'Free logic (founded by Karel Lambert, Henry Leonard, and Hintikka in the 1950s–60s) is a quantificational logic "free of existential presuppositions" regarding singular terms—allowing non-denoting names ("Pegasus," "Sherlock Holmes") and even completely empty domains.',
    intuitiveAnalogy:
      'Classical FOL checks every passenger’s passport at the gate (∀x Fx ⊢ Fa fails if `a` doesn’t exist); Free Logic replaces Universal Instantiation with "If `a` exists (E!a) and ∀x Fx, then Fa."',
    mechanism:
      'In classical FOL, ∃x(x = a) and ∀x Fx → Fa are theorems, forcing every constant `a` to denote an existing object in a non-empty domain D. Free logic introduces an existence predicate E!t (or defined as ∃x(x = t)) and restricts Universal Instantiation to (∀x Fx ∧ E!t) → Ft. Three semantics emerge: *Negative* free logic makes all atomic predications with non-denoting terms false ("Pegasus is a winged horse" = false); *Positive* allows some atomic predications over an outer domain D_outer to be true ("Pegasus is mythological"); *Neutral* (Strawsonian) leaves empty-term atomics truth-valueless.',
    nuanceAndEdgeCases:
      'Universally free logic drops even the classical requirement that the overall domain D be non-empty, making ∃x(Fx ∨ ¬Fx) invalid—since in an empty world nothing exists!',
    argueAndTeachPlaybook:
      'Contrast Russell’s strategy (eliminate non-denoting names via descriptions so syntax stays classical) against Free Logic (keep singular terms intact, revise Universal Instantiation and Existential Generalization with E!t).',
    linkedConceptIds: ['russell-descriptions-paradox', 'square-of-opposition-existential-import', 'quantified-modal-barcan-domains'],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy'],
    primarySource: 'Karel Lambert, "Existential Import Revisited" (1963) & Free Logic (2003); Ermanno Bencivenga (1986)',
    recallAnchor: 'Free Logic drops ∃x(x=a); restricts UI to (∀x Fx ∧ E!a) → Fa; splits Negative/Positive/Neutral.',
  },

  // =========================================================================
  // 3. MODAL, TEMPORAL & INTENSIONAL LOGICS (6 concepts)
  // =========================================================================
  {
    id: 'normal-modal-axioms-k-d-t-b-s4-s5',
    name: 'Normal Modal Systems (K, D, T, B, S4, S5) & Kripke Cube',
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    definition:
      'A normal modal logic contains all classical tautologies, Modus Ponens, Axiom K (□(φ → ψ) → (□φ → □ψ)), and the Necessitation Rule (if ⊢ φ, then ⊢ □φ). Adding interaction axioms builds the standard hierarchy D, T, B, S4, and S5.',
    intuitiveAnalogy:
      'Think of K as the bare chassis of possible worlds; adding D guarantees there is always at least one reachable world, T lets you stand in your own shoes (reflexivity), B lets worlds look back (symmetry), and 4 lets you see through telescopes (transitivity).',
    mechanism:
      'Axiom D (□φ → ◇φ) ↔ serial frames (∀w∃v wRv); Axiom T (□φ → φ) ↔ reflexive frames; Axiom B (φ → □◇φ) ↔ symmetric frames; Axiom 4 (□φ → □□φ) ↔ transitive frames; Axiom 5 (◇φ → □◇φ) ↔ Euclidean frames (wRv ∧ wRu ⇒ vRu). System S4 = K+T+4 (reflexive+transitive); System S5 = K+T+5 = K+T+B+4 (equivalence relation on clusters), collapsing arbitrary strings of iterated modalities (□□◇□φ ≡ □φ) down to a single operator.',
    nuanceAndEdgeCases:
      'Note a classic beginner trap: K+B+4 does NOT entail T! A frame with an isolated irreflexive dead point plus an equivalence cluster can be symmetric and transitive without being reflexive. Also, Necessitation applies ONLY to *theorems* (⊢ φ ⇒ ⊢ □φ), NEVER to contingent premises (φ ⊬ □φ)!',
    argueAndTeachPlaybook:
      'Always test modality reductions via S4 vs. S5: in S4 there are 14 distinct positive/negative modal strings, whereas in S5 every string reduces to one of only 6 (φ, ¬φ, □φ, ¬□φ, ◇φ, ¬◇φ).',
    linkedConceptIds: ['kripke-modal-semantics', 'sahlqvist-correspondence-canonicity', 'deontic-logic-chisholm-paradox'],
    linkedSuiteIds: ['metaphysics', 'epistemology'],
    primarySource: 'C. I. Lewis & C. H. Langford (1932); E. J. Lemmon (1977); Saul Kripke (1963)',
    recallAnchor: 'D=Serial, T=Reflexive, B=Symmetric, 4=Transitive, 5=Euclidean; S5=Equivalence (6 modalities max).',
  },
  {
    id: 'sahlqvist-correspondence-canonicity',
    name: 'Modal Frame Correspondence, Sahlqvist Theorem & Incompleteness',
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    definition:
      'Correspondence theory investigates when a modal axiom schema φ is valid on a Kripke frame (W, R) iff R satisfies an elementary first-order condition. Sahlqvist’s Theorem (1975) identifies a broad syntactic class of modal formulas that are both first-order definable AND canonical (Kripke-complete), whereas modal incompleteness results prove not all normal modal logics are complete with respect to any class of frames!',
    intuitiveAnalogy:
      'Every Sahlqvist formula carries a clean translation passport into first-order frame geometry—but strange non-Sahlqvist axioms like the McKinsey or Fine–Thomason formulas describe higher-order topological constraints that no relational Kripke frame graph can uniquely capture.',
    mechanism:
      'Using second-order valuation elimination (minimal valuations), Sahlqvist showed any formula of the shape □ⁿ(A → P) where A is built from boxed positive atoms using ∧, ∨, ◇ and P is positive has a computable FOL frame correspondent and holds on its own canonical Henkin frame. By contrast, Löb’s axiom □(□p → p) → p (GL) defines *transitivity + converse well-foundedness* (a second-order condition, NOT first-order definable via Compactness!), while Thomason (1974) and Kit Fine (1974) exhibited consistent normal modal logics that are *Kripke-incomplete*—valid on NO frames except trivial empty ones, yet syntactically consistent!',
    nuanceAndEdgeCases:
      'McKinsey’s axiom M (□◇p → ◇□p) is not first-order definable on general frames, though over transitive frames it corresponds to atomicity. Thus Kripke semantics is strictly *weaker* (less general) than algebraic/general-frame semantics for arbitrary normal modal logics.',
    argueAndTeachPlaybook:
      'Smash the myth that "all consistent normal modal logics are Kripke-complete like T, S4, and S5." Cite Fine (1974) / Thomason (1974) Kripke-incomplete logics and Löb’s GL (non-first-order frame property despite being frame-complete).',
    linkedConceptIds: ['normal-modal-axioms-k-d-t-b-s4-s5', 'lobs-theorem-provability-gl', 'second-order-logic-categoricity'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-science'],
    primarySource: 'Henrik Sahlqvist (1975); Kit Fine, "An Incomplete Logic Containing S4" (Theoria, 1974); S. K. Thomason (1974)',
    recallAnchor: 'Sahlqvist = FOL correspondent + canonical; GL = frame-complete yet NOT FOL-definable; Fine/Thomason = Kripke-incomplete!',
  },
  {
    id: 'quantified-modal-barcan-domains',
    name: 'Quantified Modal Logic: Barcan Formula & Varying Domains',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    definition:
      'Combining quantifiers (∀, ∃) with modal operators (□, ◇) raises whether objects exist identically across all possible worlds (Constant Domains / Necessitism) or vary from world to world (Varying Domains / Actualism), tracked by the Barcan Formula (BF) and Converse Barcan Formula (CBF).',
    intuitiveAnalogy:
      'Constant domains treat possible worlds like actors changing costumes on the exact same stage; varying domains let new actors be born in unactualized worlds (breaking Barcan) or actual actors fail to exist there (breaking Converse Barcan).',
    mechanism:
      'Barcan Formula: ∀x□Fx → □∀xFx (equivalently ◇∃xFx → ∃x◇Fx). Converse Barcan: □∀xFx → ∀x□Fx (equivalently ∃x◇Fx → ◇∃xFx). In varying-domain Kripke semantics where wRv maps domains D(w) and D(v): BF holds iff domains NEVER expand (wRv ⇒ D(v) ⊆ D(w), anti-monotonicity); CBF holds iff domains NEVER shrink (wRv ⇒ D(w) ⊆ D(v), monotonicity). When both hold across symmetric accessibility, all worlds share one constant domain, validating BF + CBF and proving ∀x□∃y(y = x) ("Necessitism": everything exists necessarily!).',
    nuanceAndEdgeCases:
      'In 1956 Arthur Prior showed BF is actually a *theorem* of standard classical S5 + ordinary FOL quantifier axioms (no special modal-quantifier axioms needed!)—forcing actualists like Kripke (1963) to adopt free-logic-style varying-domain semantics (requiring rules for free variables or restricting UI) to block unwanted Necessitism.',
    argueAndTeachPlaybook:
      'Use "Wittgenstein could have had a biological child" to refute BF intuitively: ◇∃x(ChildOfWittgenstein(x)) is true, yet ∃x◇(ChildOfWittgenstein(x)) seems false if no *actual* object could have been his child!',
    linkedConceptIds: ['kripke-modal-semantics', 'free-logic-empty-domains', 'normal-modal-axioms-k-d-t-b-s4-s5'],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy'],
    primarySource: 'Ruth Barcan (1946); Arthur Prior (1956); Saul Kripke (1963); Timothy Williamson, Modal Logic as Metaphysics (2013)',
    recallAnchor: 'BF fails if domains expand (possible new objects); CBF fails if domains shrink (contingent actuals); Prior proved S5+classical UI forces BF.',
  },
  {
    id: 'deontic-logic-chisholm-paradox',
    name: 'Deontic Logic (KD) & Chisholm’s Contrary-to-Duty Paradox',
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    definition:
      'Standard Deontic Logic (SDL) interprets □ as "it is obligatory that" (O) and ◇ as "it is permissible that" (P) over serial frames (system KD), yet encounters severe paradoxes when modeling "contrary-to-duty" obligations triggered by wrongdoing.',
    intuitiveAnalogy:
      'SDL acts as if the only obligations that matter live in paradise (ideal worlds); when you sin, SDL cannot cleanly model your fallback duty to apologize without either banning forgiveness or commanding contradictions!',
    mechanism:
      'Roderick Chisholm (1963) posed four individually plausible, mutually consistent statements: (1) Oa ("Jones ought to go assist his neighbors"); (2) O(a → t) ("It ought to be that if he goes, he tells them he is coming"); (3) ¬a → O¬t ("If he doesn’t go, he ought not tell them he is coming"); (4) ¬a ("Jones does NOT go"). In SDL (system KD): from (1) & (2) via Axiom K (O(p→q)→(Op→Oq)), we derive Ot; from (3) & (4) via MP, we derive O¬t; thus Ot ∧ O¬t, which by KD agglomeration (O(t ∧ ¬t)) and Axiom D (P(t ∧ ¬t)) explodes into deontic contradiction!',
    nuanceAndEdgeCases:
      'Notice the structural bind: rewriting (2) as a → Ot loses consistency with (4) in some readings, while rewriting (3) as O(¬a → ¬t) gets derived vacuously from Oa in SDL ("since you ought to go, you ought to ensure if you don’t go, you don’t tell"—making Ross/Gentle Murder/Chisholm puzzles force dyadic deontic logic O(A | B) with preference orderings over non-ideal worlds!).',
    argueAndTeachPlaybook:
      'Compare Ross’s Paradox ("Mail the letter" ⊢ "Mail the letter OR burn it" via O-monotonicity) with Chisholm’s Paradox: the first shows weakening trouble, while Chisholm forces dyadic conditional obligation O(B/A) evaluated on the *best A-worlds* even when A violates primary duty.',
    linkedConceptIds: ['normal-modal-axioms-k-d-t-b-s4-s5', 'stalnaker-lewis-counterfactuals'],
    linkedSuiteIds: ['ethics', 'applied-philosophy'],
    primarySource: 'G. H. von Wright (1951); Roderick Chisholm, "Contrary-to-Duty Imperatives and Deontic Logic" (Analysis, 1963); Sven Ove Hansson',
    recallAnchor: 'SDL = KD (serial, NO T!); Chisholm’s 4 sentences derive Ot ∧ O¬t in SDL, forcing dyadic deontic logic O(B|A).',
  },
  {
    id: 'epistemic-logic-hintikka-fitch',
    name: 'Hintikka Epistemic Logic, KK Principle & Fitch’s Knowability Paradox',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    definition:
      'Jaakko Hintikka (1962) formalized knowledge Kφ and belief Bφ as modal operators over epistemic accessibility ("indistinguishability") worlds, revealing structural tensions over Logical Omniscience, positive/negative introspection (Axioms 4/5), and Frederic Fitch’s proof that anti-realist knowability collapses into omniscience.',
    intuitiveAnalogy:
      'If every truth *can* be known, pick one stubborn sentence: "Nobody ever knows p"—if you ever come to know *that* conjunction, you instantaneously force p to be known and unknown at once!',
    mechanism:
      'In Hintikka’s system, K_a φ holds iff φ is true at every world agent `a` cannot rule out. Axioms: T (Kφ → φ: knowledge is factive, unlike belief KD45), K (closure under known implication—generating *Logical Omniscience*, since K treats agents as knowing all tautologies and deductive consequences!), 4 (Kφ → KKφ: KK principle), and 5 (¬Kφ → K¬Kφ: negative introspection). Fitch’s Paradox (1963): assume Weak Anti-Realism ∀p(p → ◇Kp) plus K distributes over conjunction K(A ∧ B) → KA ∧ KB and is factive (KA → A). Take an unknown truth p: then (p ∧ ¬Kp) is true, so by hypothesis ◇K(p ∧ ¬Kp). Yet K(p ∧ ¬Kp) implies Kp ∧ K¬Kp, which by factivity implies Kp ∧ ¬Kp (impossible!). Hence ¬◇K(p ∧ ¬Kp)—contradiction! Therefore ∀p(p → Kp) (every truth is ALREADY known)!',
    nuanceAndEdgeCases:
      'Intuitionists (Tennant, Dummett) respond to Fitch by restricting the knowability schema to *Cartesian* propositions (sentences where Kp is consistent) or swapping classical proof-by-contradiction for ¬¬(p → Kp); others reject K-factivity-distribution over Moorean conjunctions or embrace semantic restrictions.',
    argueAndTeachPlaybook:
      'Present Fitch’s 5-line proof on a whiteboard: all it uses is distribution of K across ∧, factivity of K, and the Rule of Necessitation on impossibility (¬◇⊥)! It is the cleanest bridge between Epistemic Logic and Realism/Anti-Realism in Metaphysics.',
    linkedConceptIds: ['normal-modal-axioms-k-d-t-b-s4-s5', 'intuitionistic-bhk-glivenko-kripke'],
    linkedSuiteIds: ['epistemology', 'metaphysics'],
    primarySource: 'Jaakko Hintikka, Knowledge and Belief (1962); Frederic Fitch, "A Logical Analysis of Some Value Concepts" (JSL, 1963)',
    recallAnchor: 'Fitch: ∀p(p → ◇Kp) + K-dist/factivity ⇒ ∀p(p → Kp) via Moore-sentence (p ∧ ¬Kp)!',
  },
  {
    id: 'temporal-logic-prior-branching',
    name: 'Prior’s Tense Logic & Branching-Time Semantics',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    definition:
      'Arthur N. Prior pioneered modern temporal logic by introducing dual future/past tense operators—F ("it will be"), G ("it will always be"), P ("it was"), and H ("it has always been")—later generalized to branching-tree histories (Ockhamist vs. Peircean) to model open future contingency.',
    intuitiveAnalogy:
      'Linear time is a single railroad track; branching time is a forward-splitting tree where past stations behind you are unique, while future tracks fan outward into alternative histories.',
    mechanism:
      'Prior’s minimal tense logic K_t pairs forward/backward mirror axioms (p → GPp and p → HFp: if p holds now, it will always have held, and always was going to hold!). To handle Aristotle’s Sea Battle without fatalism, Prior contrasted *Peircean* tense logic (Fφ means "true on ALL future branches"—making Fφ ∨ F¬φ false, dropping Excluded Middle for future contingents) with *Ockhamist* semantics (evaluating formulas relative to a moment–history pair (m, h), where Fφ means true later along *this* history h, keeping Fφ ∨ F¬φ true while settledness □φ checks all histories passing through m).',
    nuanceAndEdgeCases:
      'Linear Temporal Logic (LTL) and Computation Tree Logic (`CTL`/`CTL*` in computer verification) descend directly from Prior’s branching-time distinction between linear paths and quantified path operators (A□, E◇).',
    argueAndTeachPlaybook:
      'Tie Prior directly back to the Sea Battle: Ockhamism keeps Excluded Middle ("There will be a sea battle or there won’t") valid on every history h, yet explains why neither branch is *historically necessary* (settled) prior to decision.',
    linkedConceptIds: ['kripke-modal-semantics', 'vagueness-supervaluationism-epistemicism'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-ai'],
    primarySource: 'Arthur N. Prior, Time and Modality (1957) & Past, Present and Future (1967); Nuel Belnap, Facing the Future (2001)',
    recallAnchor: 'K_t pairs G/F (future) & H/P (past) via p → GPp; Peircean (all branches) vs. Ockhamist (moment+history pair).',
  },

  // =========================================================================
  // 4. METALOGIC, COMPUTABILITY & PROOF THEORY (7 concepts)
  // =========================================================================
  {
    id: 'sequent-calculus-cut-elimination',
    name: 'Gentzen’s Sequent Calculus (LK/LJ) & Cut-Elimination',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    definition:
      'Gerhard Gentzen’s sequent calculus (LK for classical, LJ for intuitionistic—restricting the right side Δ to at most one formula) formulates proof purely as left- and right-introduction rules on sequents Γ ⊢ Δ, crowned by the Cut-Elimination Theorem (Hauptsatz).',
    intuitiveAnalogy:
      'Every logical proof with lemmas (Cuts) is like an intricate scaffolding around a building; Gentzen’s Hauptsatz proves you can take down every piece of scaffolding and construct the exact same roof using only stones directly matching parts of the premises and conclusion.',
    mechanism:
      'The Cut rule states: from Γ ⊢ A, Δ and A, Σ ⊢ Π, infer Γ, Σ ⊢ Δ, Π. Because A disappears from the conclusion, Cut violates the *Subformula Property* (making automated proof search blind to what arbitrary lemmas A might be invented). Gentzen’s Hauptsatz proves constructively that every Cut is eliminable by pushing Cuts upward into smaller subformulas until they vanish at identity axioms A ⊢ A. Immediate corollaries: (1) Consistency of pure logic (no cut-free proof can derive the empty sequent ⊢ since every rule adds symbols downward); (2) Craig Interpolation; (3) Decidability of propositional logic and Intuitionistic disjunction property.',
    nuanceAndEdgeCases:
      'Removing Cuts can cause a non-elementary (tower-of-exponentials) blow-up in proof length—showing mathematically why lemmas exist! Also, Gentzen’s subformula property fails to decide first-order logic because the contraction rule on ∀-left/∃-right lets quantified formulas clone endlessly.',
    argueAndTeachPlaybook:
      'Never confuse Cut-elimination with making FOL decidable: Cut-elimination gives the Subformula Property (only subformulas of the goal appear), yet ∀x P(x) can instantiate infinitely many terms t₁, t₂, ... inside a cut-free proof!',
    linkedConceptIds: ['natural-deduction-vs-hilbert', 'ordinal-analysis-gentzen-pa', 'curry-howard-isomorphism'],
    linkedSuiteIds: ['philosophy-of-ai', 'epistemology'],
    primarySource: 'Gerhard Gentzen, "Investigations into Logical Deduction" (Mathematische Zeitschrift 39, 1934–35)',
    recallAnchor: 'LJ = max 1 formula right of ⊢; Cut-elimination ⇒ Subformula Property ⇒ Consistency + Interpolation (NOT FOL decidability).',
  },
  {
    id: 'godel-rosser-incompleteness',
    name: 'Gödel–Rosser Incompleteness & Robinson Arithmetic Q',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    definition:
      'Gödel’s 1931 proof assumed ω-consistency (no theory proves ∃x ¬P(x) alongside P(0), P(1), P(2), ...) to block proving ¬G; in 1936 J. Barkley Rosser replaced G with a modified sentence R that obtains full independence assuming *mere simple consistency*, even for weak finitely axiomatized Robinson Arithmetic Q.',
    intuitiveAnalogy:
      'Gödel’s sentence says "I am unprovable" (safe against false provability under consistency, but a bizarre ω-inconsistent system could prove "a proof of me exists" even while no concrete proof number exists); Rosser’s sentence slyly adds "or a shorter disproof exists first!"',
    mechanism:
      'Using the Diagonal Lemma, Rosser constructs R asserting: "For every proof code p of R, there exists a smaller proof code q ≤ p of ¬R." Assume T is consistent and recursively axiomatizable extending Robinson Arithmetic Q (which drops PA’s induction schema!). If T ⊢ R with code k, since T is consistent there is no disproof below k, and Q suffices to inspect all finitely many numbers ≤ k and prove "no disproof ≤ k exists"—allowing T to refute R, contradicting consistency! Conversely, if T ⊢ ¬R with code m, any supposed proof of R above m finds m already exists below it—forcing T ⊢ R, again contradicting consistency!',
    nuanceAndEdgeCases:
      'Essential undecidability: even Robinson Arithmetic Q—with ONLY 7 non-inductive axioms (unable even to prove ∀x(0 + x = x))—is already strong enough for Gödel–Rosser incompleteness and Church’s undecidability theorem! Meanwhile, *Presburger Arithmetic* (addition only, no multiplication) IS complete and decidable.',
    argueAndTeachPlaybook:
      'Emphasize why multiplication matters: addition alone (Presburger) is complete and decidable; adding multiplication (Robinson Q) encodes finite sequences via Gödel’s β-function, unlocking full Gödel–Rosser incompleteness.',
    linkedConceptIds: ['godel-tarski-limitatives', 'lobs-theorem-provability-gl', 'tennenbaums-theorem'],
    linkedSuiteIds: ['philosophy-of-ai', 'philosophy-of-science'],
    primarySource: 'Kurt Gödel (1931); J. B. Rosser, "Extensions of Some Theorems of Gödel and Church" (JSL, 1936); Tarski, Mostowski & Robinson (1953)',
    recallAnchor: 'Rosser’s sentence ("any proof of me is beaten by a shorter disproof") drops ω-consistency to mere consistency, even in Q.',
  },
  {
    id: 'lobs-theorem-provability-gl',
    name: 'Löb’s Theorem & Provability Logic (GL)',
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    definition:
      'Proved by Martin Löb (1955) in answer to Leon Henkin’s query, Löb’s Theorem proves that in any arithmetical theory T extending PA (or IΔ₀+exp), T ⊢ (Bew_T(⌜φ⌝) → φ) holds ONLY when T ⊢ φ already—governing the modal provability logic GL proved sound and complete for PA by Robert Solovay (1976).',
    intuitiveAnalogy:
      'A Henkin sentence says "I am provable," unlike Gödel’s "I am unprovable"; you might guess it could stay true-yet-unprovable, but Löb proved that any system confident enough to affirm "if I prove φ, then φ is true" is forced to actually prove φ!',
    mechanism:
      'Let □φ abbreviate Bew_PA(⌜φ⌝). Given Hilbert–Bernays–Löb derivability conditions (D1: PA⊢φ ⇒ PA⊢□φ; D2: PA⊢□(φ→ψ)→(□φ→□ψ); D3: PA⊢□φ→□□φ), apply Diagonal Lemma to construct L asserting (□L → φ). Then PA ⊢ □L → □(□L → φ) → (□□L → □φ), and using D3 (□L → □□L), PA ⊢ □L → □φ. If PA also proves (□φ → φ), chaining yields PA ⊢ □L → φ, which IS L! Hence PA ⊢ L, so by D1 PA ⊢ □L, and by MP PA ⊢ φ! Formalizing this argument gives Löb’s Axiom: □(□φ → φ) → □φ. Solovay (1976) proved GL (= K + □(□φ→φ)→□φ) is complete wrt finite transitive irreflexive (conversely well-founded) Kripke trees, and characterizes ALL modal truths about PA provability!',
    nuanceAndEdgeCases:
      'Remarkably, Axiom 4 (□φ → □□φ) is a *theorem* derivable inside GL without being added as an axiom! Meanwhile Axiom T (□φ → φ) is strictly absent from GL (if T were in GL, setting φ = ⊥ would give □⊥ → ⊥, letting PA prove its own consistency!).',
    argueAndTeachPlaybook:
      'Show students that setting φ = ⊥ in Löb’s Theorem ("If PA ⊢ (□⊥ → ⊥), then PA ⊢ ⊥") derives Gödel’s Second Incompleteness Theorem in literally one line!',
    linkedConceptIds: ['godel-tarski-limitatives', 'godel-rosser-incompleteness', 'sahlqvist-correspondence-canonicity'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-ai'],
    primarySource: 'Martin Löb (1955); Robert Solovay (1976); George Boolos, The Logic of Provability (1993)',
    recallAnchor: 'PA ⊢ (□φ → φ) ⇒ PA ⊢ φ; GL = K + □(□φ→φ)→□φ (4 is derivable; T fails; complete for finite irreflexive transitive frames).',
  },
  {
    id: 'tennenbaums-theorem',
    name: 'Tennenbaum’s Theorem on Non-Standard Arithmetic',
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    definition:
      'Proved by Stanley Tennenbaum in 1959, Tennenbaum’s Theorem establishes that no countable non-standard model of Peano Arithmetic (PA) can have a Turing-computable addition operation or a Turing-computable multiplication operation.',
    intuitiveAnalogy:
      'Compactness proves alien "infinite integers" can sneak into models of PA, yet Tennenbaum proves those non-standard worlds can never run on an ordinary computer: both `+` and `×` encode uncomputable halting sets inside their prime factorizations!',
    mechanism:
      'Using PA’s ability to overspill from finite bounded separations, for any two disjoint recursively enumerable (r.e.) but recursively inseparable sets A, B ⊆ ℕ (e.g., Turing machines halting with output 0 vs. output 1), PA proves an internal code `c` inside a non-standard element encodes membership of every standard prime p_n (p_n divides c iff n ∈ A, separating A from B). If addition +^ℳ or multiplication ×^ℳ in a non-standard countable model ℳ were computable, one could decide divisibility by standard primes p_n in ℳ and thereby compute a recursive separator for A and B—impossible!',
    nuanceAndEdgeCases:
      'This gives a striking mathematical characterization of the standard natural numbers ℕ: up to isomorphism, ℕ is the *unique* computable (recursive) model of PA! Note carefully: Tennenbaum holds for full PA (with induction); there ARE weak fragments without multiplication or very weak induction (like Presburger or open induction) that admit non-standard recursive models.',
    argueAndTeachPlaybook:
      'Pair Compactness (proving non-standard models of PA exist) with Tennenbaum (proving every non-standard model is non-computable in both + and ×): together they show why no physical digital computer can simulate a non-standard model of PA.',
    linkedConceptIds: ['compactness-theorem-applications', 'godel-rosser-incompleteness', 'church-turing-halting-rices-theorem'],
    linkedSuiteIds: ['philosophy-of-ai', 'metaphysics'],
    primarySource: 'Stanley Tennenbaum, "Non-Archimedean Models for Arithmetic" (Notices of AMS, 1959); Richard Kaye, Models of Peano Arithmetic (1991)',
    recallAnchor: 'ℕ is the ONLY recursive/computable model of PA; in every non-standard model of PA, BOTH + and × are uncomputable.',
  },
  {
    id: 'church-turing-halting-rices-theorem',
    name: 'Church–Turing Thesis, Semi-Decidability & Rice’s Theorem',
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    definition:
      'The Church–Turing Thesis identifies the informal intuitive notion of "effectively computable algorithm" with Turing-machine / λ-calculus computability, grounding the Halting Problem’s uncomputability and Rice’s Theorem (1953) that every non-trivial semantic property of computable functions is undecidable.',
    intuitiveAnalogy:
      'You can build a compiler that checks *syntax* ("does this code have 10 lines?"), yet Rice’s Theorem guarantees NO compiler can inspect arbitrary source code and reliably decide *meaning* ("does this program ever output 42?").',
    mechanism:
      'First-order validity is *recursively enumerable (semi-decidable)*: by Gödel’s Completeness Theorem, a program can enumerate all proofs and halt saying YES whenever φ is valid—yet by Church–Turing (reducing the Halting Problem to FOL validity), no program always halts saying NO when φ is invalid! Extending undecidability across software verification, Henry Gordon Rice (1953) proved that for any property P of the partial-computable *function* computed by a Turing machine (extensional/semantic property, ignoring syntax), if at least one TM has P and at least one lacks P, deciding P is reducible from Halting and hence undecidable.',
    nuanceAndEdgeCases:
      'Crucial caveat on Rice’s Theorem: it applies strictly to *semantic/extensional* properties of the input-output function computed (e.g., "outputs 0 on all inputs"), NEVER to syntactic properties of the machine itself (e.g., "has fewer than 50 states" or "halts within 100 steps" ARE decidable!). Also distinguish *propositional* logic (decidable, co-NP-complete) from *monadic* first-order logic with unary predicates only (decidable!) from general *dyadic/polyadic* FOL (undecidable).',
    argueAndTeachPlaybook:
      'Highlight the three-way boundary cleanly: Propositional logic = decidable; Monadic FOL (unary predicates only, no functions) = decidable (Löwenheim 1915); General Relational FOL = semi-decidable (complete yet undecidable)!',
    linkedConceptIds: ['validity-soundness-completeness', 'curry-howard-isomorphism', 'tennenbaums-theorem'],
    linkedSuiteIds: ['philosophy-of-ai', 'ai-ethics'],
    primarySource: 'Alonzo Church (1936); Alan Turing (1936); Henry Gordon Rice, "Classes of Recursively Enumerable Sets..." (TAMS, 1953)',
    recallAnchor: 'FOL is r.e./semi-decidable (not decidable); Monadic FOL IS decidable; Rice = ALL non-trivial semantic TM properties undecidable.',
  },
  {
    id: 'curry-howard-isomorphism',
    name: 'Curry–Howard Isomorphism (Propositions as Types)',
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    definition:
      'The structural isomorphism discovered by Haskell Curry (1934/1958) and William A. Howard (1969/1980) equating constructive (intuitionistic) propositional and predicate logic with typed λ-calculi: propositions correspond to types, proofs to programs/terms, and proof normalization to program execution (β-reduction).',
    intuitiveAnalogy:
      'Writing a constructive proof of "If A then B" isn’t just checking a true row in a table—it is literally writing a working software function that converts any input object of type `A` into a guaranteed output object of type `B`!',
    mechanism:
      'Under Curry–Howard: Implication `A → B` corresponds to function type `A → B` (λ-abstraction is →-intro; function application is →-elim/Modus Ponens); Conjunction `A ∧ B` corresponds to product type `A × B` (pairs and projections); Disjunction `A ∨ B` corresponds to sum/coproduct type `A + B`; Falsehood `⊥` is the empty `Void` type (zero inhabitants); Universal `∀x:D. P(x)` is a dependent function Π-type; Existential `∃x:D. P(x)` is a dependent pair Σ-type (witness + proof). Simply typed λ-calculus matches intuitionistic implicational logic; adding `call/cc` (control operators like Peirce’s Law `((A → B) → A) → A`, discovered by Timothy Griffin 1990) extends Curry–Howard to *classical* logic!',
    nuanceAndEdgeCases:
      'Watch out for non-termination: an untyped or general-recursive language (like Python/Haskell with `fix` / infinite loops) allows inhabiting *every* type including `Void` (making the logic inconsistent!). Proof assistants like Coq, Agda, and Lean enforce *strong normalization* (every program terminates) so inhabited types correspond strictly to valid proofs.',
    argueAndTeachPlaybook:
      'Draw the 4-row table (`→` = function, `∧` = pair, `∨` = Either/tagged union, `⊥` = empty type) and explain why `((A → ⊥) → ⊥) → A` (Double Negation Elimination) has no pure constructive λ-term without continuation jumps (`call/cc`).',
    linkedConceptIds: ['intuitionistic-bhk-glivenko-kripke', 'sequent-calculus-cut-elimination', 'church-turing-halting-rices-theorem'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science'],
    primarySource: 'Haskell Curry & Robert Feys, Combinatory Logic (1958); William A. Howard (1969/1980); Philip Wadler, "Propositions as Types" (2015)',
    recallAnchor: 'Propositions=Types; Proofs=Programs; Normalization=β-reduction; Classic DNE/Peirce = control operator call/cc.',
  },
  {
    id: 'ordinal-analysis-gentzen-pa',
    name: 'Gentzen’s Ordinal Analysis & Consistency of Peano Arithmetic',
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    definition:
      'In 1936, Gerhard Gentzen sidestepped Gödel’s Second Incompleteness Theorem (which bars PA from proving Con(PA) internally) by proving Con(PA) constructively in a finitary base extended solely by quantifier-free transfinite induction up to the countable ordinal ε₀.',
    intuitiveAnalogy:
      'Gödel proved PA cannot lift itself by its own bootstraps; Gentzen measured the exact minimum ladder rung (ε₀) you have to step onto outside PA to verify from above that PA can never derive 0 = 1.',
    mechanism:
      'Full induction in PA blocks direct Gentzen cut-elimination because induction steps act like non-eliminable Cuts. Gentzen attached countable ordinals below ε₀ = sup{ω, ω^ω, ω^(ω^ω), ...} to finite PA derivations of a supposed contradiction ⊢ 0 = 1, defining reduction steps that transform any PA derivation of ⊢ into another with a *strictly smaller* ordinal `< ε₀`. Because transfinite induction up to ε₀ ensures every descending sequence of ordinals `< ε₀` must terminate in finitely many steps, an empty contradiction derivation can never exist! By Gödel’s Second Theorem, PA cannot prove transfinite induction up to ε₀—making ε₀ the exact "proof-theoretic ordinal" of PA.',
    nuanceAndEdgeCases:
      'Ordinal analysis later became a major branch of proof theory (Schütte, Takeuti, Pohlers, Rathjen), calibrating stronger systems by higher countable ordinals (e.g., Feferman–Schütte Γ₀ for predicative analysis). Goodstein’s Theorem (1944) and Kirby–Paris Hydra game (1982) provide concrete combinatorial truths unprovable in PA for the exact same ε₀ reason!',
    argueAndTeachPlaybook:
      'Demystify the apparent clash with Gödel 2: Gentzen did NOT refute Gödel! He explicitly proved Con(PA) using a single principle—transfinite induction to ε₀—that PA itself cannot formalize, precisely confirming Gödel’s boundary.',
    linkedConceptIds: ['godel-tarski-limitatives', 'sequent-calculus-cut-elimination', 'lobs-theorem-provability-gl'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-science'],
    primarySource: 'Gerhard Gentzen, "Die Widerspruchsfreiheit der reinen Zahlentheorie" (1936); Laurie Kirby & Jeff Paris (1982)',
    recallAnchor: 'Gentzen proved Con(PA) via quantifier-free transfinite induction to ε₀—confirming Gödel 2 since PA cannot prove TI(ε₀).',
  },

  // =========================================================================
  // 5. NON-CLASSICAL, PARACONSISTENT & SUBSTRUCTURAL LOGICS (5 concepts)
  // =========================================================================
  {
    id: 'intuitionistic-bhk-glivenko-kripke',
    name: 'Intuitionistic Logic: BHK, Kripke Trees & Glivenko’s Theorem',
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    definition:
      'Intuitionistic logic (Brouwer, Heyting) interprets logical truth constructively via proof availability (BHK) and growing epistemic states (Kripke trees), dropping LEM (P ∨ ¬P) and Double Negation Elimination (¬¬P → P) while remaining tightly linked to classical logic via Glivenko’s Theorem and Gödel–Gentzen translations.',
    intuitiveAnalogy:
      'A Kripke intuitionistic tree models an investigator’s accumulating notebook over time: facts proved today stay proved in every future notebook branch, while an open conjecture is neither proved now nor permanently refuted.',
    mechanism:
      'In a Kripke intuitionistic frame (W, ≤) with reflexive, transitive ordering and monotonic (persistent) valuation (w ≤ v and w ⊨ p ⇒ v ⊨ p): w ⊨ A → B iff for ALL future v ≥ w, v ⊨ A ⇒ v ⊨ B; w ⊨ ¬A iff NO future v ≥ w makes v ⊨ A. Take a 2-world tree w₀ < w₁ where p is false at w₀ and true at w₁: at w₀ neither p nor ¬p holds, falsifying p ∨ ¬p and ¬¬p → p! Yet *Glivenko’s Theorem* (1929) proves that for all *propositional* formulas φ, classical ⊢_C φ iff intuitionistic ⊢_I ¬¬φ (so intuitionistic logic can never turn a classical propositional theorem into a contradiction!).',
    nuanceAndEdgeCases:
      'Glivenko’s Theorem holds for *propositional* logic, NOT full predicate logic! In intuitionistic FOL, ¬¬∀x(Px ∨ ¬Px) is NOT an intuitionistic theorem (requiring the full Gödel–Gentzen negative translation placing ¬¬ inside quantifiers and disjunctions). Also, ¬¬(P ∨ ¬P) IS an intuitionistic theorem, so intuitionism never asserts ¬(P ∨ ¬P)!',
    argueAndTeachPlaybook:
      'Always emphasize three constructive symmetries: (1) P → ¬¬P holds intuitionistically, only ¬¬P → P fails; (2) ¬¬¬P ↔ ¬P holds intuitionistically; (3) ∀x ¬Px ↔ ¬∃x Px holds, while ¬∀x Px ⊢ ∃x ¬Px FAILS constructively!',
    linkedConceptIds: ['curry-howard-isomorphism', 'epistemic-logic-hintikka-fitch', 'kripke-modal-semantics'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-science'],
    primarySource: 'Arend Heyting (1930); Valery Glivenko (1929); Saul Kripke (1965); Michael Dummett, Elements of Intuitionism (1977)',
    recallAnchor: 'Kripke intuitionistic persistence tree refutes LEM & DNE; Glivenko: propositional ⊢_C φ ⇔ ⊢_I ¬¬φ (fails in FOL!).',
  },
  {
    id: 'relevance-logic-routley-meyer',
    name: 'Relevance Logics (R, E) & Routley–Meyer Semantics',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    definition:
      'Relevance (or Relevant) Logics—pioneered by Wilhelm Ackermann, Alan Ross Anderson, and Nuel Belnap—require premises to be genuinely used in deriving the conclusion, blocking positive paradoxes (A ⊢ B → A) and Explosion (A, ¬A ⊢ B) while obeying Belnap’s Variable-Sharing Property.',
    intuitiveAnalogy:
      'Classical validity acts like a careless detective who accepts "2+2=4, therefore the butler either stole the diamond or didn’t"; Relevance logic demands the evidence actually share topical DNA with the verdict.',
    mechanism:
      'To enforce *Variable-Sharing* (if ⊢ A → B, then A and B share at least one propositional letter), relevance systems R and E drop the structural rule of *Weakening* (thinning arbitrary unused assumptions) and restrict Disjunctive Syllogism (blocking C. I. Lewis’s explosion proof while preserving extensional vs. intensional conjunction/disjunction splits). Richard Routley and Robert K. Meyer (1972) supplied complete possible-world semantics using a *ternary* accessibility relation Rabc for conditionals (w ⊨ A → B iff ∀b,c (Rwbc ∧ b ⊨ A ⇒ c ⊨ B)) plus the *Routley Star* operation `a*` for negation (a ⊨ ¬A iff `a*` ⊭ A), allowing non-classical worlds where both A and ¬A hold.',
    nuanceAndEdgeCases:
      'Crucial subtlety: Relevance logic R strictly blocks both Explosion (`A ∧ ¬A ⊢ B`) and unrelated theorem weakening (`A ⊢ B → B`); Belnap’s Variable-Sharing Property guarantees every valid R-entailment `A → B` shares at least one propositional atom, so `(A ∧ ¬A) → (B ∨ ¬B)` fails even though `B ∨ ¬B` is a theorem.',
    argueAndTeachPlaybook:
      'Show learners why R splits "and" into *extensional* (lattice ∧) and *intensional* (fusion ∘): `A, B ⊢ A ∧ B` uses both without requiring them inside the same assumption track, whereas fusion `A ∘ B` tracks resource combination closely connected to Linear Logic.',
    linkedConceptIds: ['paraconsistency-dialetheism', 'substructural-linear-logic', 'fde-belnap-dunn-four-valued'],
    linkedSuiteIds: ['philosophy-of-ai', 'epistemology'],
    primarySource: 'Alan Ross Anderson & Nuel Belnap, Entailment Vol. I (1975); Routley & Meyer (1972); Edwin Mares, Relevant Logic (2004)',
    recallAnchor: 'Relevance drops Weakening + DS; enforces Variable-Sharing Property; Routley–Meyer uses ternary Rabc + Routley star `a*`.',
  },
  {
    id: 'substructural-linear-logic',
    name: 'Substructural Logics & Girard’s Linear Logic',
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    definition:
      'Substructural logics systematically drop one or more of Gentzen’s structural rules—Weakening, Contraction, or Exchange—culminating in Jean-Yves Girard’s Linear Logic (1987), a resource-sensitive logic where every hypothesis must be consumed *exactly once*.',
    intuitiveAnalogy:
      'Classical propositions are digital recipes you can copy infinitely (Contraction) or ignore safely (Weakening); Linear Logic propositions are chemical reagents or dollar bills: burning $1 for a coffee leaves you with zero dollars!',
    mechanism:
      'Dropping *Weakening* blocks Relevance violations (you cannot discard an extra premise); dropping *Contraction* (A, A ⊢ B ⇒ A ⊢ B) blocks *Curry’s Paradox*! Dropping *Exchange* yields non-commutative Lambek calculus (used for linguistic word order). Girard’s Linear Logic drops both Weakening and Contraction globally, splitting classical conjunction into *multiplicative* tensor (`A ⊗ B`: you have both resources simultaneously) vs. *additive* with (`A & B`: you can choose *either* one, not both), and reintroducing unlimited copyability only selectively via the exponential modality `!A` ("of course A" restores Weakening and Contraction locally).',
    nuanceAndEdgeCases:
      'Girard famously proved Classical and Intuitionistic logic can both be faithfully *embedded* inside Linear Logic via `!` (e.g., intuitionistic `A → B` translates as `!A ⊸ B` using linear implication lollipop `⊸`), making Linear Logic a finer-grained microscope beneath classical deduction rather than its enemy!',
    argueAndTeachPlaybook:
      'Use the vending-machine illustration (`$1 ⊸ Coffee` and `$1 ⊸ Tea`): classically from `$1` you could get `Coffee ∧ Tea` by Contraction! In Linear Logic, `$1` gives only additive choice `Coffee & Tea`, whereas `$2` (`$1 ⊗ $1`) buys multiplicative `Coffee ⊗ Tea`.',
    linkedConceptIds: ['sequent-calculus-cut-elimination', 'relevance-logic-routley-meyer', 'currys-paradox-structural'],
    linkedSuiteIds: ['philosophy-of-ai', 'cognitive-science'],
    primarySource: 'Jean-Yves Girard, "Linear Logic" (Theoretical Computer Science 50, 1987); Greg Restall, An Introduction to Substructural Logics (2000)',
    recallAnchor: 'Drops Weakening + Contraction; A ⊗ B (both) vs A & B (pick one); `!A` restores copying; A→B = !A ⊸ B.',
  },
  {
    id: 'many-valued-lukasiewicz-kleene',
    name: 'Many-Valued Logics: Łukasiewicz (Ł₃), Strong Kleene (K₃) & Gaps',
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    definition:
      'Three- and infinite-valued truth-functional matrices introducing an indeterminate/neither value (½ or i) alongside True (1) and False (0)—most notably Jan Łukasiewicz’s Ł₃ (1920, motivated by Aristotle’s Sea Battle) and Stephen Kleene’s Strong K₃ (1938, motivated by undefined partial recursive functions).',
    intuitiveAnalogy:
      'Think of Kleene K₃ as an unfinished computer spreadsheet where `½` means "still computing / unknown": `True OR unknown` is already guaranteed `True`, whereas `unknown OR NOT unknown` stays `unknown`!',
    mechanism:
      'Both Ł₃ and K₃ assign ¬(½) = ½, A ∧ B = min(A, B), and A ∨ B = max(A, B), with single designated value {1}. They differ *crucially* on the conditional A → B when A = ½ and B = ½: in Strong Kleene K₃ (defining A → B ≡ ¬A ∨ B), ½ → ½ evaluates to ½ (leaving K₃ with *zero tautologies*, since setting all atoms to ½ makes every formula ½!); in Łukasiewicz Ł₃, ½ →_Ł ½ evaluates to **1 (True)**—preserving P → P and Contraposition as tautologies while still invalidating P ∨ ¬P!',
    nuanceAndEdgeCases:
      'Notice the trade-off: K₃ satisfies Kleene’s "regularity" (monotonicity in information ordering: changing ½ to 1 or 0 never flips a settled truth value, vital for Kripke’s 1975 truth fixed point!), whereas Ł₃’s conditional `½ → ½ = 1` violates information-monotonicity (changing antecedent ½→1 and consequent ½→0 flips 1 to 0!).',
    argueAndTeachPlaybook:
      'Always test learners on `P → P` at `P = ½`: in K₃ it is `½` (not valid!), whereas in Ł₃ it is `1` (valid!). That single cell separates Kleene from Łukasiewicz permanently.',
    linkedConceptIds: ['fde-belnap-dunn-four-valued', 'kripke-fixed-point-vs-revision-theory', 'paraconsistency-dialetheism'],
    linkedSuiteIds: ['philosophy-of-ai', 'metaphysics'],
    primarySource: 'Jan Łukasiewicz, "On Three-Valued Logic" (1920); Stephen C. Kleene, Introduction to Metamathematics (1952)',
    recallAnchor: 'K₃ has NO tautologies (½→½ = ½, monotone for Kripke truth); Ł₃ restores P→P via ½→½ = 1 (loses monotonicity).',
  },
  {
    id: 'fde-belnap-dunn-four-valued',
    name: 'First-Degree Entailment (FDE): Belnap–Dunn Four-Valued Logic',
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    definition:
      'Formulated by J. Michael Dunn and Nuel Belnap (1975–77) as a four-valued "useful logic for how a computer should think," FDE treats truth and falsity independently via subsets of {T, F}: True ({T}), False ({F}), Neither/Gap (∅), and Both/Glut ({T, F}).',
    intuitiveAnalogy:
      'A database receiving reports from conflicting sensors marks a field True if only yes-signals arrive, False if only no-signals arrive, Neither if the sensor is offline, and Both if two trusted sensors contradict—refusing to crash or explode!',
    mechanism:
      'FDE arranges the four values in a *truth lattice* (F < Neither/Both < T) and an orthogonal *information lattice* (Neither < T/F < Both). Negation swaps T and F while leaving Neither and Both fixed. Conjunction and Disjunction follow the truth lattice (meet/join: T ∧ Both = Both; Neither ∧ Both = F!). Valid entailment A ⊢_FDE B requires preserving truth (if T ∈ v(A) then T ∈ v(B)) AND preserving non-falsity (or dualizing on the truth lattice). Restricting FDE by banning Gluts recovers K₃; restricting FDE by banning Gaps recovers Priest’s LP; banning both recovers Classical Logic!',
    nuanceAndEdgeCases:
      'Because FDE has BOTH gaps and gluts, FDE has NO valid formulas (tautologies) at all (`⊢ A ∨ ¬A` fails at Neither) AND NO contradictions explode (`A ∧ ¬A ⊢ B` fails at Both)—making FDE simultaneously *paracomplete* AND *paraconsistent*! (Garfield & Priest later modeled one interpretation of Buddhist *catuṣkoṭi* directly on FDE.)',
    argueAndTeachPlaybook:
      'Draw the Belnap bilattice diamond: top=T, bottom=F, left=Neither, right=Both. Point out that dropping Left gives Priest’s LP, dropping Right gives Kleene’s K₃, and keeping all four gives pure FDE.',
    linkedConceptIds: ['paraconsistency-dialetheism', 'many-valued-lukasiewicz-kleene', 'jaina-syadvada-buddhist-apoha'],
    linkedSuiteIds: ['philosophy-of-ai', 'indian-philosophy'],
    primarySource: 'Nuel Belnap, "A Useful Four-Valued Logic" (1977); J. Michael Dunn (1976); Graham Priest, An Introduction to Non-Classical Logic (2008)',
    recallAnchor: 'FDE = {T, F, Both, Neither} bilattice; both paracomplete & paraconsistent; drop Neither ⇒ LP, drop Both ⇒ K₃.',
  },

  // =========================================================================
  // 6. PARADOXES, TRUTH THEORIES & VAGUENESS (5 concepts)
  // =========================================================================
  {
    id: 'kripke-fixed-point-vs-revision-theory',
    name: 'Kripke Fixed-Point Truth vs. Revision Theory (Gupta–Belnap)',
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    definition:
      'Two major post-Tarskian semantic frameworks accommodating a single untyped self-applicable truth predicate Tr(x): Kripke’s (1975) paracomplete *fixed-point* theory (leaving ungrounded Liars gappy) vs. Anil Gupta and Nuel Belnap’s (1993) *Revision Theory* (treating truth as a circular rule generating transfinite sequences of classical hypotheses).',
    intuitiveAnalogy:
      'Kripke refuses to put the Liar into either the True or False bucket so his buckets settle into permanent equilibrium; Revision Theory runs a classical check round after round, watching ordinary sentences settle permanently while the Liar flashes True-False-True-False forever!',
    mechanism:
      'Kripke defines a monotone jump operator Φ on partial extensions (E⁺, E⁻) under Strong Kleene (or Supervaluationist) schemes; starting from (∅, ∅) and iterating across transfinite ordinals reaches the *least fixed point* where Tr(⌜φ⌝) agrees with φ everywhere while Liar-type sentences stay in the gap (ungrounded). Gupta & Belnap instead preserve *classical two-valued logic* at every stage: given any initial hypothesis H₀ for Tr, the T-rule yields a revised extension δ(H₀), iterating through ordinals with a limit rule preserving stabilized sentences. Grounded truths become *stably true* across all initial hypotheses; Liars remain *pathological/unstable* (periodically oscillating), while Truth-tellers ("This sentence is true") remain stably true or stably false depending on H₀!',
    nuanceAndEdgeCases:
      'Notice the subtle contrast between the Liar ("This is false": oscillates T/F/T/F in every revision sequence) and the Truth-Teller ("This is true": stays fixed at T if initialized T, fixed at F if initialized F—categorical under Kripke non-minimal fixed points yet *unstable* across all initial hypotheses in Revision Theory!).',
    argueAndTeachPlaybook:
      'Compare how Kripke and Gupta–Belnap treat the Truth-Teller vs. the Liar: Kripke calls both ungrounded (absent from the *least* fixed point), whereas Revision Theory diagnoses why they behave dynamically differently (oscillation vs. initialization-dependence).',
    linkedConceptIds: ['godel-tarski-limitatives', 'defeasibility-strengthened-liar-revenge', 'many-valued-lukasiewicz-kleene'],
    linkedSuiteIds: ['metaphysics', 'epistemology'],
    primarySource: 'Saul Kripke, "Outline of a Theory of Truth" (JPhil, 1975); Anil Gupta & Nuel Belnap, The Revision Theory of Truth (1993)',
    recallAnchor: 'Kripke = 3-valued monotone fixed points (gaps for Liar/Truth-Teller); Revision = 2-valued classical iteration (Liar oscillates; Truth-Teller freezes on H₀).',
  },
  {
    id: 'currys-paradox-structural',
    name: 'Curry’s Paradox: Negation-Free Conditional Triviality',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    definition:
      'Discovered by Haskell Curry (1942), Curry’s Paradox constructs a self-referential sentence or set ("If this sentence is true, then ⊥") that proves ANY arbitrary proposition ⊥ without using negation or Explosion—devastating naive paraconsistent solutions that only block negation.',
    intuitiveAnalogy:
      'Blocking Explosion is like locking the front door against negation contradictions; Curry’s sentence walks straight through the unlocked side window using nothing but "If...then" and self-reference!',
    mechanism:
      'Using the Diagonal Lemma or naive comprehension C = {x | x ∈ x → ⊥}, construct γ asserting (Tr(⌜γ⌝) → ⊥). Proof: (1) Assume γ; (2) By T-release, Tr(⌜γ⌝), which equals γ → ⊥; (3) Combining the assumption γ with γ → ⊥ via Modus Ponens derives ⊥; (4) Discharging both uses of assumption γ at once via Conditional Proof / Absorption (which internally uses *Contraction*) yields ⊢ γ → ⊥; (5) Since (γ → ⊥) IS γ itself, by T-capture ⊢ γ holds unconditionally; (6) Apply Modus Ponens to γ and γ → ⊥ to infer ⊢ ⊥!',
    nuanceAndEdgeCases:
      'Because ZERO negation appears anywhere, neither Kleene K₃ (paracomplete without strong conditional) nor Priest’s LP (paraconsistent) solves Curry unless their conditional `→` breaks either (a) *Modus Ponens* (like material conditional in LP!), (b) *Contraction / Conditional Proof* (substructural non-contractive logics, e.g., Lukasiewicz Ł∞ or Field’s non-contractive truth theory), or (c) unrestricted *T-schema* (Tarski/stratification).',
    argueAndTeachPlaybook:
      'Walk step-by-step through steps 1–6 and ask the audience: "Where did negation enter?" Nowhere! That single insight explains why dialetheists cannot use a normal detachable conditional alongside naive comprehension.',
    linkedConceptIds: ['paraconsistency-dialetheism', 'substructural-linear-logic', 'kripke-fixed-point-vs-revision-theory'],
    linkedSuiteIds: ['epistemology', 'metaphysics'],
    primarySource: 'Haskell B. Curry, "The Inconsistency of Certain Formal Logics" (JSL, 1942); Hartry Field, Saving Truth from Paradox (2008)',
    recallAnchor: 'Curry: γ ≡ (γ → ⊥) derives arbitrary ⊥ with ZERO negation—defeating naive paraconsistency unless MP, Contraction, or T-schema falls.',
  },
  {
    id: 'yablos-paradox-non-circular',
    name: 'Yablo’s Paradox: Paradox Without Self-Reference',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    definition:
      'Constructed by Stephen Yablo in 1993, Yablo’s Paradox uses an infinite ω-sequence of sentences (S₁, S₂, S₃, ...), each saying "Every later sentence S_k (k > n) is false," generating a contradiction without any individual sentence or finite loop referring to itself!',
    intuitiveAnalogy:
      'Instead of a snake biting its own tail (Liar), imagine an endless line of dominoes each pointing strictly forward and saying "Every domino ahead of me is lying"—yet contradiction erupts anyway!',
    mechanism:
      'Let S_n assert: ∀k > n, ¬Tr(⌜S_k⌝). Suppose some S_n is true: then every S_k for k > n is false—in particular S_{n+1} is false, AND every S_k for k > n+1 is false! Yet "every S_k for k > n+1 is false" is literally what S_{n+1} *asserts*, making S_{n+1} TRUE—contradicting S_{n+1} false! Hence NO S_n can be true; thus EVERY S_n (for all n ≥ 1) must be false! Yet if every S_k for k > 1 is false, then S₁ ("all S_k with k > 1 are false") is TRUE—contradiction!',
    nuanceAndEdgeCases:
      'Philosophers debate whether Yablo’s paradox genuinely eliminates *all* circularity (Priest 1997 argued the infinite schematic fixed-point quantifier `∀k > n` hides an implicit diagonal self-reference; Sorensen and Cook replied that Yablo’s individual sentences form a strictly well-founded DAG with no cycles). Regardless, it refutes simple syntactic bans on direct self-reference ("A sentence may not mention itself")!',
    argueAndTeachPlaybook:
      'Present Yablo’s 5-line proof directly on the board! Even smart students think "just ban self-reference and the Liar dies"—Yablo’s infinite strictly-forward list kills that naive fix on the spot.',
    linkedConceptIds: ['godel-tarski-limitatives', 'currys-paradox-structural', 'defeasibility-strengthened-liar-revenge'],
    linkedSuiteIds: ['metaphysics', 'epistemology'],
    primarySource: 'Stephen Yablo, "Paradox without Self-Reference" (Analysis 53, 1993); Graham Priest (1997)',
    recallAnchor: 'Yablo: S_n = "∀k>n, S_k is false"; strictly forward non-circular ω-list yet derives contradiction anyway!',
  },
  {
    id: 'vagueness-supervaluationism-epistemicism',
    name: 'Vagueness & Sorites: Supervaluationism, Epistemicism & Fuzzy Logics',
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    definition:
      'Three competing logical frameworks for resolving the Sorites Paradox ("1 grain is not a heap; adding 1 grain never turns a non-heap into a heap; so 1,000,000 grains is not a heap"): Kit Fine’s Supervaluationism, Timothy Williamson’s Epistemicism, and Fuzzy/Degree Semantics.',
    intuitiveAnalogy:
      'How do you cross the blurry band from "not bald" to "bald"? Supervaluationism checks all sharp ruler marks at once; Epistemicism claims one exact hidden hair-count line exists that humans can never locate; Fuzzy Logic slides truth smoothly from 1.00 down to 0.00.',
    mechanism:
      'Supervaluationism evaluates statements over all admissible classical *precisifications*: every sharp boundary makes ∃n(¬Heap(n) ∧ Heap(n+1)) true, so the existential negation of the Sorites premise is *supertrue* even though NO particular integer n is supertruly the cutoff! It preserves classical tautologies (P ∨ ¬P) while violating truth-functionality and classical *contraposition/conditional proof/disjunction elimination* at the supertruth level. *Epistemicism* preserves ALL of classical bivalent logic and truth-functionality, asserting there exists one exact sharp cutoff k, rendered unknowable by Williamson’s "margin for error" safety principle. *Fuzzy/Degree* theories assign values in [0, 1] (often using Łukasiewicz conjunction/implication), letting each tolerance premise hold to degree 0.999 while chaining slowly decays truth down to 0.',
    nuanceAndEdgeCases:
      'Notice the devastating *Higher-Order Vagueness* problem: if Supervaluationism divides clear cases from borderline cases ("definitely bald" via supertruth operator D), the boundary of "definitely bald" is ITSELF vague—threatening an infinite hierarchy of D operators!',
    argueAndTeachPlaybook:
      'Compare the Sorites diagnostic question: What happens to `∃n(Heap(n+1) ∧ ¬Heap(n))`? Supervaluationism calls it *supertrue* with NO true witness (`∃x Fx` true without any `Fa` supertrue!); Epistemicism says one unknowable `n` witnesses it classically.',
    linkedConceptIds: ['many-valued-lukasiewicz-kleene', 'kripke-fixed-point-vs-revision-theory', 'temporal-logic-prior-branching'],
    linkedSuiteIds: ['epistemology', 'metaphysics'],
    primarySource: 'Kit Fine, "Vagueness, Truth and Logic" (1975); Timothy Williamson, Vagueness (1994); Dorothy Edgington (1997)',
    recallAnchor: 'Supervaluationism: ∃n(cutoff) is supertrue with NO supertrue witness; Epistemicism: sharp unknowable cutoff; Fuzzy: truth decays along [0,1].',
  },
  {
    id: 'defeasibility-strengthened-liar-revenge',
    name: 'Semantic Revenge & The Strengthened Liar Problem',
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    definition:
      'The recurring metalogical phenomenon whereby any object-language theory that rescues consistency by introducing a non-classical status (truth-value gap, ungroundedness, paraconsistent glut, or "not determinately true") falls prey to a *Strengthened Liar* using that very diagnostic concept.',
    intuitiveAnalogy:
      'You trap the Liar inside a third box labeled "Neither True nor False"—and the Liar immediately writes on the box: "This sentence is False OR inside the Neither box!"',
    mechanism:
      'Suppose a paracomplete theorist declares the classic Liar λ ("λ is false") *neither true nor false* (gappy). Now form the Strengthened Liar λ*: "λ* is either false or gappy" (equivalently, "`λ*` is NOT true," using *exclusion negation* that returns True on gaps rather than Kleene *choice negation*). If `λ*` is true, it is false or gappy—contradiction; if `λ*` is false, it isn’t true—making what it says true! If `λ*` is gappy, then since it literally says it is false or gappy, it is TRUE! Thus Kripke famously concluded that the "ghost of the Tarski hierarchy is still with us": while Kripke’s object language cannot express its own gappy status ("is not true"), describing that semantics forces ascending to a strictly classical metalanguage!',
    nuanceAndEdgeCases:
      'Revenge hits *dialetheism* equally: if Priest introduces a "just false" (false-only, NOT both) predicate to express what classical theories falsely believe, "This sentence is just false" explodes unless "just false" itself becomes a dialetheia—rendering the dialetheist unable to coherently *reject* non-dialetheias!',
    argueAndTeachPlaybook:
      'Teach the distinction between *choice negation* (maps Gap → Gap) and *exclusion negation* ("not true": maps Gap → True). The moment an object language acquires exclusion negation, Tarski’s Revenge strikes!',
    linkedConceptIds: ['kripke-fixed-point-vs-revision-theory', 'paraconsistency-dialetheism', 'godel-tarski-limitatives'],
    linkedSuiteIds: ['epistemology', 'recent-philosophy'],
    primarySource: 'Saul Kripke (1975, p. 714); J. C. Beall (ed.), Revenge of the Liar (2007); Graham Priest (2006)',
    recallAnchor: 'Revenge: "This sentence is false OR gappy" (exclusion negation) resurrects contradiction unless pushed up a Tarskian metalanguage.',
  },
  // =========================================================================
  // 7. INDIAN HETUVIDYA, NAVYA-NYAYA & JAINA LOGIC (6 concepts)
  // =========================================================================
  {
    id: 'nyaya-hetvabhasa-five-fallacies',
    name: 'Nyāya Fivefold Hetvābhāsa (Fallacies of the Reason)',
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    definition:
      'Gautama’s Nyāya Sūtra (1.2.4–9) and later Gaṅgeśa and Annambhaṭṭa classify defects of an inferential reason (hetvābhāsa) into five systematic types—diagnosing failures across locus-presence, distribution, contradiction, counterbalance, and perceptual sublation.',
    intuitiveAnalogy:
      'A valid witness (hetu) must live at the crime scene (pakṣa), match known culprits (sapakṣa), avoid every innocent alibi (vipakṣa), not point to the opposite verdict, and not be contradicted by an eyewitness.',
    mechanism:
      'The five canonical Nyāya hetvābhāsas: (1) *Savyabhicāra* (erratic/inconclusive): split into *sādhāraṇa* (too wide—occurs in vipakṣa, e.g., "hill has smoke because it has fire"), *asādhāraṇa* (too narrow—occurs *only* in pakṣa, e.g., "sound is eternal because audible"), and *anupasaṃhārin* (universal pakṣa leaving no sapakṣa/vipakṣa); (2) *Viruddha* (contradictory): reason pervaded by the *absence* of sādhya ("sound is eternal because it is produced"); (3) *Satpratipakṣa* (counterbalanced): an equally strong counter-inference proves ¬sādhya; (4) *Asiddha* (unestablished): fails in pakṣa (*āśrayāsiddha* "sky-lotus is fragrant," *svarūpāsiddha* "sound is a quality because visible," *vyāpyatvāsiddha* conditioned); (5) *Bādhita* (sublated): conclusion already defeated by a stronger pramāṇa like perception ("fire is cold because it is a substance").',
    nuanceAndEdgeCases:
      'Notice how Dignāga’s Buddhist *Hetucakra* (9-cell table) reduces fallacies strictly to *trairūpya* violations (grouping *viruddha* into cells 4 and 6, *savyabhicāra* into cells 1, 3, 5, 7, 9, leaving only cells 2 and 8 valid!), whereas Nyāya retains *satpratipakṣa* and *bādhita* as pragmatic/epistemic defeat conditions.',
    argueAndTeachPlaybook:
      'Drill the 5 classic examples in one minute: "sky-lotus" (*āśrayāsiddha*), "fire is cold" (*bādhita*), "sound eternal because audible" (*asādhāraṇa*), "sound eternal because produced" (*viruddha*), and "hill has smoke because fire" (*sādhāraṇa*).',
    linkedConceptIds: ['nyaya-dignaga-trairupya', 'upadhi-and-tarka', 'dharmakirti-trividha-hetu'],
    linkedSuiteIds: ['indian-philosophy', 'epistemology'],
    primarySource: 'Gautama, Nyāya Sūtra 1.2.4–9; Annambhaṭṭa, Tarkasaṃgraha §49–55; Dignāga, Hetucakra',
    recallAnchor: '5 Hetvābhāsas: Savyabhicāra (erratic), Viruddha (opposite), Satpratipakṣa (stalemate), Asiddha (unestablished), Bādhita (sublated).',
  },
  {
    id: 'upadhi-and-tarka',
    name: 'Upādhi (Vitiating Condition) & Tarka (Suppositional Reductio)',
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    definition:
      'Two complementary Nyāya instruments for testing invariable concomitance (vyāpti): *upādhi* (an extraneous condition that unmasks spurious vyāpti claims) and *tarka* (counterfactual suppositional reasoning that removes skeptical doubt about genuine vyāpti).',
    intuitiveAnalogy:
      'Upādhi is the hidden co-signer on a loan—fire only produces smoke when *wet fuel* signs too; Tarka is a courtroom stress-test: "Suppose smoke existed without fire—then smoke would float uncaused from empty air!"',
    mechanism:
      'Formally, U is an *upādhi* for inferring S (sādhya) from H (hetu) iff U pervades S (sādhyavyāpakatva: ∀x(Sx → Ux)) AND U fails to pervade H (sādhanāvyāpakatva: ∃x(Hx ∧ ¬Ux)). Example: inferring Smoke (S) from Fire (H) fails because Wet Fuel Contact (U) pervades all Smoke yet is absent from Red-Hot Iron Fire (H ∧ ¬U), proving H does not unconditionally entail S. Conversely, *tarka* strengthens genuine vyāpti ("Smoke → Fire"): suppose ¬Fire on the smoky hill—if smoke could occur without fire, it would lack its invariable causal origin (contradicting everyday causal regularity), motivating epistemic confidence in vyāpti.',
    nuanceAndEdgeCases:
      'Nyāya carefully insists *tarka* is NOT a fifth independent *pramāṇa* (knowledge source) and cannot settle infinite regress alone (Śrīharṣa’s Advaita *Khaṇḍanakhaṇḍakhādya* famously attacked *tarka* for needing another *tarka* to validate its counterfactual premise, forcing Gaṅgeśa’s pragmatic boundary-stopping reply).',
    argueAndTeachPlaybook:
      'Write the two-line upādhi formula (`S → U` holds, `H → U` fails) and watch students immediately spot why the reverse `U → S` is NOT required (wet fuel can sit unlit without producing smoke; all smoke still requires wet fuel!).',
    linkedConceptIds: ['nyaya-dignaga-trairupya', 'gangesha-vyaptipanchaka-siddhanta', 'nyaya-hetvabhasa-five-fallacies'],
    linkedSuiteIds: ['indian-philosophy', 'epistemology'],
    primarySource: 'Udayana, Nyāyakusumāñjali; Gaṅgeśa, Tattvacintāmaṇi (Upādhivāda & Tarkaprakaraṇa); Śrīharṣa, Khaṇḍanakhaṇḍakhādya',
    recallAnchor: 'Upādhi U: pervades Sādhya (S→U) yet fails to pervade Hetu (∃H∧¬U). Tarka = counterfactual auxiliary clearing vyāpti doubt.',
  },
  {
    id: 'navya-nyaya-pratiyogin-avacchedaka',
    name: 'Navya-Nyāya Relational Formalism: Pratiyogin & Avacchedaka',
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    definition:
      'Developed by Gaṅgeśa (14th c.) and Raghunātha Śiromaṇi (16th c.), Navya-Nyāya constructs a rigorous quantifier-free intensional logic of property-locus relations (*pratiyogin*, *anuyogin*, *avacchedaka*, *nirūpita*) capable of disambiguating scope, generic vs. specific absence, and relational ontology.',
    intuitiveAnalogy:
      'Instead of writing bound variables `∀x∃y`, Navya-Nyāya attaches precision-gauges (*avacchedakas*) directly to properties and relations—distinguishing "no elephant by contact" from "no pot by inherence" or "not EVERY pot is missing!"',
    mechanism:
      'An absence (*abhāva*, e.g., "there is no pot on the floor") is analyzed asymmetrically between the substratum/locus (*anuyogin*: the floor) and the absent counterpositive (*pratiyogin*: pot). To prevent false inferences, Navya-Nyāya specifies: (1) *pratiyogitāvacchedaka-dharma* (the limiting property characterizing *what* is absent: potness vs. blue-potness—since "absence of a blue pot" holds even when a red pot sits there!); and (2) *pratiyogitāvacchedaka-saṃbandha* (the limiting relation: *saṃyoga*/contact vs. *samavāya*/inherence—since a clay pot touches the floor by contact while remaining *absent* from the floor by inherence!).',
    nuanceAndEdgeCases:
      'Navya-Nyāya distinguishes *anyonyābhāva* (mutual absence / non-identity: "A pot is not a cloth," limited by *tādātmya* identity) from *saṃsargābhāva* (relational absence in three forms: *prāgabhāva* prior non-existence before creation, *pradhvaṃsābhāva* posterior non-existence after destruction, and *atyantābhāva* absolute/timeless absence like "color is absent from air").',
    argueAndTeachPlaybook:
      'Use "There is no blue pot on the table" when a *red* pot sits on the table to explain *avacchedaka*: the limiting property of the *pratiyogin* is *blue-potness* (present? no!), NOT *potness*—handling intensional specificity without Fregean variables!',
    linkedConceptIds: ['gangesha-vyaptipanchaka-siddhanta', 'frege-quantifiers-begriffsschrift', 'upadhi-and-tarka'],
    linkedSuiteIds: ['indian-philosophy', 'metaphysics'],
    primarySource: 'Gaṅgeśa, Tattvacintāmaṇi; Raghunātha Śiromaṇi, Padārthatattvanirūpaṇa; B. K. Matilal, Navya-Nyāya Doctrine of Negation (1968)',
    recallAnchor: 'Pratiyogin (absent item) + Anuyogin (locus) + Avacchedaka (limiting property & relation) disambiguates relational absences.',
  },
  {
    id: 'gangesha-vyaptipanchaka-siddhanta',
    name: 'Gaṅgeśa’s Vyāptipañcaka & Kevalānvayī Solution (Siddhāntalakṣaṇa)',
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    definition:
      'In the *Vyāptivāda* of the *Tattvacintāmaṇi*, Gaṅgeśa systematically refutes five preliminary negative definitions of *vyāpti* (*Vyāptipañcaka*) because they collapse on universally omnipresent properties (*kevalānvayī*), before crafting his positive *Siddhāntalakṣaṇa* without appealing to an empty absence of the sādhya.',
    intuitiveAnalogy:
      'Defining "smoke implies fire" as "smoke never visits non-fire places" works great until you try "everything knowable is nameable": if *everything* is nameable, there is no "non-nameable place" anywhere in the universe to inspect!',
    mechanism:
      'The first preliminary definition (*Pūrvapakṣa* 1) defines vyāpti as *sādhyābhāvavad-avṛttitva* ("non-occurrence of the hetu in any locus possessing absence of the sādhya"). Gaṅgeśa rejects all five versions of *Vyāptipañcaka* because when the sādhya is *kevalānvayī* ("positively universal," like *abhidheyatva* nameability or *prameyatva* knowability in Nyāya ontology), *sādhyābhāva* (absence of nameability) is a fictitious, uninstantiated property (*aprasiddha*)! In the *Siddhāntalakṣaṇa*, Gaṅgeśa instead defines vyāpti positively via *sāmānādhikaraṇya* (co-occurrence in a common locus): specifically, *hetumad-niṣṭha-atyantābhāva-apratiyogi-sādhya-sāmānādhikaraṇyam* ("co-occurrence of the hetu with a sādhya that, as delimited by *sādhyatāvacchedaka* and *sādhyatāvacchedaka-saṃbandha*, is NOT the counterpositive of any absolute absence residing in the hetu’s locus")!',
    nuanceAndEdgeCases:
      'Look closely at why the *Siddhāntalakṣaṇa* works on *kevalānvayī* inferences: instead of taking "absence of nameability" (unexemplified!), it takes "any absolute absence actually residing on a pot/locus" (e.g., absence of *clothness* on a pot) and checks that *nameability* (the sādhya) is NOT the counterpositive of any such absence residing in the hetu’s locus!',
    argueAndTeachPlaybook:
      'Frame the *kevalānvayī* puzzle as Indian logic’s parallel to Russell’s empty-class and universal-set puzzles: how do you state universal inclusion `∀x(Hx → Sx)` when negation `¬Sx` is empty inside an ontology prohibiting fictitious terms?',
    linkedConceptIds: ['navya-nyaya-pratiyogin-avacchedaka', 'nyaya-dignaga-trairupya', 'upadhi-and-tarka'],
    linkedSuiteIds: ['indian-philosophy', 'epistemology'],
    primarySource: 'Gaṅgeśa, Tattvacintāmaṇi (Vyāptipañcaka & Siddhāntalakṣaṇa); Sibajiban Bhattacharyya, Gadādhara’s Theory of Objectivity',
    recallAnchor: 'Vyāptipañcaka fails on kevalānvayī ("knowable ⇒ nameable", no empty ¬S); Siddhāntalakṣaṇa checks absences actually in H’s locus.',
  },
  {
    id: 'dharmakirti-trividha-hetu',
    name: 'Dharmakīrti’s Grounded Vyāpti: Svabhāva, Kārya & Anupalabdhi',
    tier: 'Intermediate',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    definition:
      'Recognizing that mere repeated observation (*bhūyodarśana*) cannot prove universal exceptionless concomitance (*vyāpti*), the 7th-century Buddhist logician Dharmakīrti restricted valid inferential reasons (*trividha-hetu*) strictly to three ontologically grounded connections: essential identity (*svabhāva*), causal effect (*kārya*), and non-perception (*anupalabdhi*).',
    intuitiveAnalogy:
      'Observing 1,000 white swans never proves the next swan isn’t black; Dharmakīrti avoids Hume’s induction trap by allowing inference ONLY along conceptual containment ("an oak is a tree"), causal necessity ("smoke comes from fire"), or missing perceptible evidence ("no jar is visible here").',
    mechanism:
      '(1) *Svabhāva-hetu* (essential identity/analytical ground): "This is a tree, because it is a śiṃśapā (rosewood)"—both properties inhere in the same referent, so denying treehood contradicts calling it a śiṃśapā; (2) *Kārya-hetu* (effect-to-cause): "This hill has fire, because it has smoke"—valid ONLY from effect to cause (never cause to effect, since fire can fail to produce smoke if fuel is dry or obstructed!); (3) *Anupalabdhi-hetu* (non-apprehension): "There is no jar on this bright table, because under conditions sufficient for perception (*upalabdhi-lakṣaṇa-prāpta*), no jar is perceived."',
    nuanceAndEdgeCases:
      'Crucial limitation of *anupalabdhi*: it proves absence ONLY of objects *capable of being perceived* under current conditions (*dṛśyānupalabdhi*). You CANNOT use *anupalabdhi* to prove "no invisible spirits or distant mountains exist," since those fail perceptual accessibility!',
    argueAndTeachPlaybook:
      'Highlight Dharmakīrti’s directional rule for causal inference: *Effect → Cause* is valid (assuming smoke requires fire as its necessary *upādāna*/efficient nexus), whereas *Cause → Effect* is fallible because obstructions can intervene!',
    linkedConceptIds: ['nyaya-dignaga-trairupya', 'jaina-syadvada-buddhist-apoha', 'upadhi-and-tarka'],
    linkedSuiteIds: ['indian-philosophy', 'epistemology'],
    primarySource: 'Dharmakīrti, Nyāyabindu II.11–31 & Hetubindu; Tom Tillemans, Dharmakīrti’s Philosophy of Logic',
    recallAnchor: 'Dharmakīrti’s 3 valid hetus: Svabhāva (oak→tree), Kārya (effect→cause ONLY), Anupalabdhi (perceptible non-perception).',
  },
  {
    id: 'jaina-syadvada-buddhist-apoha',
    name: 'Jaina Syādvāda (Saptabhaṅgī) vs. Buddhist Apoha & Catuṣkoṭi',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    definition:
      'Three radically non-Nyāya South Asian formalizations of predication and negation: Jaina *syādvāda* (7-fold standpoint-indexed predication *saptabhaṅgī* rooted in realist pluralism *anekāntavāda*), Dignāga–Dharmakīrti’s Buddhist nominalist *apoha* ("exclusion of the non-other"), and Nāgārjuna’s Madhyamaka *catuṣkoṭi* (fourfold negation).',
    intuitiveAnalogy:
      'Suppose a clay pot exists as clay yet not as gold: Jaina *syādvāda* says "true from aspect 1, false from aspect 2, unspeakable simultaneously"; Buddhist *apoha* treats "pot" purely as excluding non-pots; Madhyamaka dissolves all four boxes when applied to intrinsic essence (*svabhāva*).',
    mechanism:
      'Jaina *saptabhaṅgī* combines three basic values—(1) *syād asti* (exists in some respect), (2) *syān nāsti* (does not exist in another respect), (3) *syād avaktavyam* (simultaneously both, hence unspeakable in a single univocal predicate)—into the 2³ − 1 = 7 non-empty combinations (sequential both 1+2 is distinct from simultaneous 3!). *Apoha* semantics analyzes general concepts without Platonic universals via double exclusion: "cow" denotes *atad-vyāvṛtti* (differentiation from non-cows), linking concept-formation (*kalpanā*) to causal perceptual particulars (*svalakṣaṇa*). Madhyamaka *catuṣkoṭi* deploys non-committal *prasajya-pratiṣedha* (verbally canceling all four options without asserting a contrary essence) vs. implicative *paryudāsa* negation.',
    nuanceAndEdgeCases:
      'Do NOT confuse Jaina *avaktavya* ("simultaneously both, inexpressible univocally") with Madhyamaka *neither-nor* or skepticism: Jaina philosophers defended *anekāntavāda* as objective *multi-aspect realism* (things genuinely possess opposing modal determinations under distinct *nayas*/standpoints), whereas Madhyamaka rejects intrinsic essence (*svabhāva*) entirely.',
    argueAndTeachPlaybook:
      'Teach the vital distinction between *paryudāsa* negation ("non-Brahmin" implies a positive alternative like warrior) and *prasajya* negation ("not eternal" merely cancels the predicate without affirming its opposite)—essential for reading both Nāgārjuna and Dignāga’s *apoha*!',
    linkedConceptIds: ['fde-belnap-dunn-four-valued', 'paraconsistency-dialetheism', 'dharmakirti-trividha-hetu'],
    linkedSuiteIds: ['indian-philosophy', 'metaphysics'],
    primarySource: 'Mallavādin, Dvādaśāranayacakra; Dignāga, Pramāṇasamuccaya V; Nāgārjuna, MMK 22.11; Jonardon Ganeri (2001)',
    recallAnchor: 'Jaina = 7 standpoint combinations (syāt = in a respect); Apoha = exclusion of non-other; Catuṣkoṭi = prasajya non-implicative negation.',
  },

  // =========================================================================
  // 8. PHILOSOPHY OF LOGIC & CONDITIONALS (6 concepts)
  // =========================================================================
  {
    id: 'frege-sinn-bedeutung-slingshot',
    name: 'Frege’s Sinn/Bedeutung, Opaque Contexts & The Slingshot Argument',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    definition:
      'Frege (1892) explained informative identities ("Hesperus = Phosphorus") and attitude failures ("Lois believes Superman flies" vs. "...Clark Kent flies") by splitting meaning into *Sinn* (Sense) and *Bedeutung* (Reference), claiming complete sentences refer to truth values—an insight later weaponized by Church, Gödel, and Davidson into the "Slingshot Argument."',
    intuitiveAnalogy:
      'Frege noticed two maps ("Morning Star" and "Evening Star") can point to the exact same mountain (Venus) while guiding different mental routes; in belief clauses, words detour to point at their own maps (*Sinn*) rather than the mountain itself!',
    mechanism:
      'In direct (extensional) contexts, substituting co-referential expressions preserves truth value; inside intensional/propositional attitude contexts ("Believes that..."), words undergo *indirect reference* (*ungerade Bedeutung*), referring to their customary *Sinn* rather than ordinary referent—blocking invalid substitutions! Extending Frege’s insight, Alonzo Church (1943/1956), Kurt Gödel (1944), and Donald Davidson (1967) constructed the *Slingshot Argument*: assuming (1) substitution of co-referential singular terms/descriptions and (2) substitution of logically equivalent sentences preserves a sentence’s referent, ANY two true sentences `p` and `q` can be shown to refer to the EXACT same entity (via `ιx(x = 0 ∧ p) = ιx(x = 0)`), collapsing distinct "facts" or "states of affairs" into a single giant Truth Value ("The Great Fact")!',
    nuanceAndEdgeCases:
      'Notice how Russell’s Theory of Descriptions blocks the Slingshot! Because Russell denies definite descriptions `ιx(x = 0 ∧ p)` are genuine referential singular terms (analyzing them away quantificationally), Step (1) cannot substitute descriptions for each other—precisely why Barwise & Perry’s Situation Semantics and Neale’s *Facing Facts* use Russellian scope to escape Davidson’s Slingshot!',
    argueAndTeachPlaybook:
      'Connect Frege (1892) straight to Davidson’s Slingshot: Frege embraced the Slingshot’s conclusion ("all true sentences refer to The True!"), whereas correspondence-fact theorists must break either description-referentiality (Russell) or logical-equivalence substitution!',
    linkedConceptIds: ['russell-descriptions-paradox', 'free-logic-empty-domains', 'stalnaker-lewis-counterfactuals'],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy'],
    primarySource: 'Gottlob Frege, "Über Sinn und Bedeutung" (1892); Alonzo Church (1956); Donald Davidson (1967); Stephen Neale, Facing Facts (2001)',
    recallAnchor: 'Opaque belief shifts reference to customary Sinn; Slingshot collapses all true sentences’ referents unless descriptions aren’t singular terms.',
  },
  {
    id: 'stalnaker-lewis-counterfactuals',
    name: 'Stalnaker–Lewis Counterfactual Semantics (A □→ B)',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    definition:
      'Developed independently by Robert Stalnaker (1968) and David Lewis (1973), possible-worlds semantics for counterfactual conditionals ("If A had been the case, B would have been the case", A □→ B) evaluates truth not across all worlds (strict implication), but across the *closest* A-worlds to actuality—explaining why three classic laws fail.',
    intuitiveAnalogy:
      'Suppose "If you struck this match, it would light." Adding "and if you struck this match underwater..." shifts us out to a farther ring of possible worlds—so adding extra antecedents can flip a true counterfactual false!',
    mechanism:
      'Lewis uses nested spheres of comparative similarity centered on world `w`: `A □→ B` is true at `w` iff either no A-world exists (vacuous) or some `(A ∧ B)`-world is strictly closer to `w` than any `(A ∧ ¬B)`-world (Stalnaker adds the *Limit* and *Uniqueness* assumptions picking a single closest A-world, validating Conditional Excluded Middle `(A □→ B) ∨ (A □→ ¬B)`, which Lewis rejects due to ties like "Bizet and Verdi would be compatriots"). Because changing the antecedent A shifts WHICH sphere of A-worlds counts as closest, counterfactuals famously INVALIDATE three inferences valid for both material and strict conditionals: (1) *Strengthening the Antecedent* (`A □→ C ⊬ (A ∧ B) □→ C`); (2) *Transitivity* (`A □→ B, B □→ C ⊬ A □→ C`); (3) *Contraposition* (`A □→ B ⊬ ¬B □→ ¬A`).',
    nuanceAndEdgeCases:
      'Counterexample to Contraposition (Adams/Lewis): "Even if it had rained slightly, we wouldn’t cancel the match" (`R □→ ¬C`) is true when light rain is typical, yet its contrapositive "If we had canceled the match, it wouldn’t have rained" (`C □→ ¬R`) is false when cancellation happens primarily for a hurricane! Even cleaner: in a dry world, "If it were raining, it wouldn’t be pouring" (`R □→ ¬P`) is true, whereas its contrapositive "If it were pouring, it wouldn’t be raining" (`P □→ ¬R`) is blatantly FALSE!',
    argueAndTeachPlaybook:
      'Memorize `"If it were raining, it wouldn’t be pouring" (R □→ ¬P)` vs. `"If it were pouring, it wouldn’t be raining" (P □→ ¬R)`! In two seconds, it demolishes Contraposition for counterfactuals.',
    linkedConceptIds: ['kripke-modal-semantics', 'adams-thesis-lewis-triviality', 'deontic-logic-chisholm-paradox'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science'],
    primarySource: 'Robert Stalnaker, "A Theory of Conditionals" (1968); David Lewis, Counterfactuals (1973)',
    recallAnchor: 'Lewis counterfactuals check closest A-worlds; INVALIDATE Strengthening Antecedent, Transitivity, & Contraposition; Stalnaker adds CEM.',
  },
  {
    id: 'adams-thesis-lewis-triviality',
    name: 'Adams’s Thesis & David Lewis’s Conditional Triviality Theorems',
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    definition:
      'Ernest Adams (1965, 1975) proposed that the probability (assertability) of an indicative conditional "If A, then B" equals the conditional probability P(B | A); in 1976, David Lewis proved stunning Triviality Theorems demonstrating no truth-conditional proposition A → B can satisfy P(A → B) = P(B | A) across standard probability spaces.',
    intuitiveAnalogy:
      'Everyday intuition treats "How likely is ’If the coin lands tails, it won’t be heads’?" as `P(not heads | tails) = 1`, yet Lewis proved mathematically that treating `If A then B` as an ordinary true/false proposition satisfying that formula collapses the entire universe of possibilities down to at most 4 events!',
    mechanism:
      'Suppose a connective `⇒` produces a genuine proposition `A ⇒ B` in the domain of probability functions `P` closed under Bayesian conditionalization (`P_C(X) = P(X | C)`), and suppose `P(A ⇒ B) = P(B | A)` universally whenever `P(A) > 0`. Take any `A, B` with `0 < P(A ∧ B)` and `0 < P(A ∧ ¬B)`: expand `P(A ⇒ B)` by total probability across `B` and `¬B`: `P(A ⇒ B) = P(A ⇒ B | B)P(B) + P(A ⇒ B | ¬B)P(¬B)`. Applying Adams’s Thesis to the conditionalized functions `P_B` and `P_{¬B}` yields `P(A ⇒ B | B) = P_B(B | A) = 1` and `P(A ⇒ B | ¬B) = P_{¬B}(B | A) = 0`! Plugging these back gives `P(B | A) = 1·P(B) + 0·P(¬B) = P(B)`—forcing `A` and `B` to be *stochastically independent* in EVERY non-trivial probability distribution, a mathematical absurdity (triviality)!',
    nuanceAndEdgeCases:
      'Notice the two main escape routes: (1) *Non-truth-conditional / Suppositionalism* (Adams, Dorothy Edgington, Vann McGee): indicative conditionals express conditional degrees of belief rather than truth-apt propositions, explaining why nested conditionals ("If if A then B, then C") feel garbled; (2) *Truth-conditional divergence* (Jackson, Lewis): indicative conditionals ARE material conditionals `A ⊃ B` whose *assertability* (not truth probability!) tracks `P(B | A)` via Gricean pragmatics.',
    argueAndTeachPlaybook:
      'Contrast `P(A ⊃ B)` (material conditional: `1 − P(A ∧ ¬B)`, which approaches 1 whenever `A` is very unlikely—even if `P(B | A) = 0`!) with `P(B | A)`: e.g., if `P(Republican wins) = 0.01`, `P(Republican wins ⊃ Democrat wins)` ≥ 0.99 yet `P(Dem | Rep) = 0`!',
    linkedConceptIds: ['stalnaker-lewis-counterfactuals', 'logical-pluralism-anti-exceptionalism', 'stoic-five-indemonstrables'],
    linkedSuiteIds: ['epistemology', 'cognitive-science'],
    primarySource: 'Ernest W. Adams, The Logic of Conditionals (1975); David Lewis (Philosophical Review, 1976); Dorothy Edgington (1995)',
    recallAnchor: 'Lewis Triviality: universal P(A⇒B) = P(B|A) forces P(B|A) = P(B) (triviality!), forcing non-propositional conditionals or Gricean material split.',
  },
  {
    id: 'priors-tonk-proof-theoretic-harmony',
    name: 'Prior’s "Tonk", Conservativeness & Proof-Theoretic Harmony',
    tier: 'Advanced',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    definition:
      'Arthur Prior’s 1960 squib "The Runabout Inference-Ticket" invented the pathological connective `tonk` (with ∨-introduction and ∧-elimination) to refute naive inferentialism, prompting Nuel Belnap (1962), Michael Dummett (1973/1991), and Dag Prawitz to formalize *conservativeness* and *proof-theoretic harmony*.',
    intuitiveAnalogy:
      'Prior’s `tonk` is a fraudulent coupon that lets you deposit $1 (`A ⊢ A tonk B`) and withdraw $1,000 (`A tonk B ⊢ B`), bankrupting the bank unless introduction and elimination rules balance the ledger.',
    mechanism:
      'Prior defined `tonk` by `tonk-I: A ⊢ A tonk B` and `tonk-E: A tonk B ⊢ B`. Combining them immediately derives `A ⊢ B` for *any* propositions A and B! Nuel Belnap responded that a newly defined connective is legitimate only inside a context of prior deducibility that preserves (1) *Uniqueness* and (2) *Conservative Extension* (no previously unprovable tonk-free sequent `A ⊢ B` becomes provable). Michael Dummett and Dag Prawitz deepened this into *Harmony* and the *Inversion Principle*: an elimination rule must extract no more than what is needed to restore the grounds of the introduction rule—technically demonstrated via *local reduction / normalization* (detour removal when an I-rule is immediately followed by an E-rule).',
    nuanceAndEdgeCases:
      'Subtle debate: Does Classical Negation / Double Negation Elimination (`¬¬A ⊢ A`) satisfy strict Gentzen–Dummett *intrinsic harmony*? Dummett famously argued classical logic FAILS proof-theoretic harmony (unlike intuitionistic logic!), turning proof-theoretic semantics into an argument for constructive revisionism—while Stephen Read and Ian Rumfitt replied using bilateralist (`+A` assertion vs. `-A` rejection) rules to restore classical harmony!',
    argueAndTeachPlaybook:
      'Show how `A ⊢ A tonk B ⊢ B` creates an un-normalizable detour in Natural Deduction, whereas `(A ∧ B)` intro followed by elim collapses seamlessly right back to `A`. That visual detour test makes Dummett–Prawitz harmony intuitive immediately.',
    linkedConceptIds: ['natural-deduction-vs-hilbert', 'sequent-calculus-cut-elimination', 'intuitionistic-bhk-glivenko-kripke'],
    linkedSuiteIds: ['epistemology', 'recent-philosophy'],
    primarySource: 'Arthur N. Prior, "The Runabout Inference-Ticket" (Analysis, 1960); Nuel Belnap (Analysis, 1962); Michael Dummett, The Logical Basis of Metaphysics (1991)',
    recallAnchor: 'Prior’s tonk proves A⊢B; Belnap demands Conservative Extension; Dummett–Prawitz require I/E Harmony (detour normalization).',
  },
  {
    id: 'logical-pluralism-anti-exceptionalism',
    name: 'Logical Pluralism (Beall & Restall) vs. Anti-Exceptionalism',
    tier: 'Expert',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    definition:
      'Two major 21st-century debates in metametaphysics of logic: Beall & Restall’s *Logical Pluralism* (more than one equally legitimate consequence relation—classical, intuitionistic, relevant—flows from specifying "cases" in Tarski’s Generalized Thesis) versus *Anti-Exceptionalism* (Timothy Williamson, Ole Hjortland: logic is neither purely analytic nor epistemically immune from empirical/scientific revision).',
    intuitiveAnalogy:
      'Monists think there is one true ruler for validity; Pluralists think "valid" means "truth-preserving in all admissible cases," which naturally yields classical Tarskian worlds, constructive stages, and FDE situations alike; Anti-Exceptionalists think picking a logic works just like picking general relativity over Newtonian physics—by abductive fit with our total theory!',
    mechanism:
      'Beall and Restall (2006) state the *Generalized Tarski’s Thesis (GTT)*: an argument is valid_x iff in every case_x in which the premises are true, the conclusion is true. Varying "case_x" over complete consistent Tarskian models yields *Classical logic*; over incomplete/consistent constructions yields *Intuitionistic logic*; over inconsistent/incomplete situations yields *Relevant/Paraconsistent logic*. Meanwhile, Anti-Exceptionalism (building on Quine’s "Two Dogmas" holism) rejects logical *exceptionalism* (that logic is analytic, a priori, and unrevisable), evaluating competing logics (classical vs. LP vs. K₃) abductively by strength, simplicity, explanatory power, and handling of paradoxes and mathematics.',
    nuanceAndEdgeCases:
      'Key objection to Beall–Restall Pluralism (from Gillian Russell, Stephen Read, and Graham Priest): if an inference is valid in one admissible case-type (classical DS) yet invalid in another (LP), what *should* an agent infer *all-things-considered* in a mixed domain ("Carnap’s problem / normative collapse")? Often the strongest logic wins by collapsing pluralism into monism, or forces domain-relative contextualism.',
    argueAndTeachPlaybook:
      'Contrast Quine’s 1970 *exceptionalist-sounding* "Change of logic, change of subject" remark with his 1951 *anti-exceptionalist* holism ("no statement is immune to revision")—showing how modern anti-exceptionalists (Williamson, Priest, Hjortland) resolve that tension!',
    linkedConceptIds: ['carroll-tortoise-logical-consequence', 'paraconsistency-dialetheism', 'priors-tonk-proof-theoretic-harmony'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-science'],
    primarySource: 'J. C. Beall & Greg Restall, Logical Pluralism (2006); Timothy Williamson (2017); Ole Thomassen Hjortland (2017)',
    recallAnchor: 'GTT: "true in all cases_x" generates Pluralism (worlds/constructions/situations); Anti-Exceptionalism chooses logic abductively like science.',
  },
  {
    id: 'carroll-tortoise-logical-consequence',
    name: 'Lewis Carroll’s Tortoise Regress & Tarski’s Logical Consequence',
    tier: 'Basic',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    definition:
      'Lewis Carroll’s 1895 dialogue "What the Tortoise Said to Achilles" proves an infinite regress erupts if every rule of inference must first be written down as an object-language premise—grounding the irreducible distinction between *premises* and *rules of inference*, alongside Tarski’s (1936) formal definition of logical consequence.',
    intuitiveAnalogy:
      'Writing a driving rulebook on the passenger seat won’t move the car unless the driver acts on the rule; adding another page saying "You must obey the rulebook" still just sits on the seat!',
    mechanism:
      'The Tortoise accepts Euclid’s premises (A: things equal to the same are equal to each other; B: the two sides equal the third), yet refuses to accept Z (the two sides equal each other) until Achilles adds hypothetical premise C: "If A and B are true, then Z must be true." Once written as Premise C, the Tortoise still refuses Z until Premise D ("If A, B, and C, then Z") is added—ad infinitum! Thus, deductive validity requires operational *rules of inference* (knowing-how to transition from premises to conclusion) distinct from propositional *premises* (knowing-that). Alfred Tarski (1936) formalized semantic logical consequence `Γ ⊨ φ`: every model/interpretation that satisfies all members of Γ (under uniform reinterpretation of non-logical vocabulary while holding logical constants fixed) satisfies φ.',
    nuanceAndEdgeCases:
      'Notice the ongoing open problem inside Tarski’s 1936 definition: Tarski himself admitted his semantic definition of logical consequence presupposes a principled demarcation between *logical constants* (`∧, ∀, =`) and *non-logical terms* (`Socrates, red`)—if we let `red` stay fixed, "x is red ⊨ x is colored" would count as "logical" truth! Fixing that boundary (e.g., via Tarski’s 1966 permutation-invariance criterion) remains central to Philosophy of Logic.',
    argueAndTeachPlaybook:
      'Use Tarski’s boundary problem to wake up introductory students: "If `All bachelors are unmarried` has no `logical` constant distinguishing it from `All bachelors are happy`, why do we call the first analytic yet NOT formally logically valid (`∀x(Bx → Ux)` isn’t a tautology)?"',
    linkedConceptIds: ['validity-soundness-completeness', 'natural-deduction-vs-hilbert', 'priors-tonk-proof-theoretic-harmony'],
    linkedSuiteIds: ['epistemology', 'metaphysics'],
    primarySource: 'Lewis Carroll, "What the Tortoise Said to Achilles" (Mind, 1895); Alfred Tarski, "On the Concept of Logical Consequence" (1936/1983)',
    recallAnchor: 'Carroll: rules ≠ premises (else infinite regress); Tarski ⊨ requires fixing logical constants vs. non-logical vocabulary.',
  },
];
