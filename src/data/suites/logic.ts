import type { PhilosophySuite } from '../../types/philosophy';

const logic: PhilosophySuite = {
  id: 'logic',
  code: '04',
  title: 'Logic & Hetuvidya',
  subtitle: 'Deductive, Modal, Paraconsistent & Nyaya-Buddhist Inference',
  group: 'Core Foundations',
  guideWords: 'MODUS PONENS — VYAPTI',
  summary:
    'Logic & Hetuvidya unifies formal Western deductive, quantificational, modal, and non-classical systems with classical Indian Nyaya and Buddhist pramana-inference (hetuvidya)—tracing validity, completeness, incompleteness, Kripke semantics, paraconsistency, and invariable concomitance (vyapti).',
  primarySources: [
    'Aristotle, Prior Analytics (Syllogistic) & De Interpretatione (esp. Ch. 9, Sea Battle)',
    'Gautama, Nyaya Sutra (1.1.32–1.1.39, panchavayava; 1.2.4–1.2.9, hetvabhasa)',
    'Dignaga, Pramanasamuccaya & Hetucakra; Dharmakirti, Nyayabindu',
    'Nagarjuna, Mulamadhyamakakarika (Catuskoti / Tetralemma)',
    'Gottlob Frege, Begriffsschrift (1879) & Grundgesetze der Arithmetik (1893/1903)',
    'Bertrand Russell, "On Denoting" (1905) & Principia Mathematica (1910–13, with Whitehead)',
    'Kurt Gödel, "On Formally Undecidable Propositions..." (1931) & Completeness Theorem (1929/30)',
    'Alfred Tarski, "The Concept of Truth in Formalized Languages" (1933/1935)',
    'Alonzo Church (1936) & Alan Turing (1936) on the Entscheidungsproblem',
    'Saul Kripke, "Semantical Considerations on Modal Logic" (1963) & "Outline of a Theory of Truth" (1975)',
    'Graham Priest, In Contradiction (1987/2006) & "The Logic of Paradox" (1979)',
  ],
  etymologyLexicon: [
    {
      term: 'Hetuvidyā',
      transliteration: 'हेतुविद्या',
      tradition: 'Indian Logic (Nyaya & Buddhist)',
      meaning:
        'Literally "science of the reason/ground" (hetu). The classical Indian discipline analyzing valid inferential signs (linga), invariable concomitance (vyapti), five-membered public demonstration, and fallacies of the reason (hetvabhasa).',
      source: 'Gautama, Nyaya Sutra; Dignaga, Hetucakra',
    },
    {
      term: 'Vyāpti',
      transliteration: 'व्याप्ति',
      tradition: 'Indian Logic (Nyaya, Dharmakirti, Navya-Nyaya)',
      meaning:
        'Invariable concomitance or pervasion: the universal, unconditional relation between the probans/reason (hetu, e.g., smoke) and the probandum/target (sadhya, e.g., fire), such that wherever smoke is present, fire is present without exception (no counter-examples in vipaksha).',
      source: 'Dharmakirti, Nyayabindu II; Gangesha, Tattvacintamani (Vyaptivada)',
    },
    {
      term: 'Modus Ponens',
      transliteration: 'modus ponendo ponens',
      tradition: 'Stoic & Classical Propositional Logic',
      meaning:
        'Literally "the mode that affirms by affirming": from P → Q and P, validly infer Q. First of the Stoic five indemonstrables (Chrysippus) and fundamental elimination rule for the conditional.',
      source: 'Sextus Empiricus, Against the Mathematicians VIII; Frege, Begriffsschrift §6',
    },
    {
      term: 'Soundness & Completeness',
      tradition: 'Metalogic (Gödel, 1929/30)',
      meaning:
        'Soundness (⊢ implies ⊨): every syntactically derivable formula is semantically valid. Completeness (⊨ implies ⊢): every semantically valid formula is syntactically derivable in the proof system.',
      source: 'Kurt Gödel, Doctoral Dissertation (1929) / Monatshefte (1930)',
    },
    {
      term: 'Dialetheism',
      transliteration: 'δι-ἀλήθεια ("two-truth")',
      tradition: 'Paraconsistent / Non-Classical Logic (Graham Priest)',
      meaning:
        'The metaphysical-logical thesis that some contradictions (sentences of the form A ∧ ¬A, such as the Liar sentence) are simultaneously true, motivating paraconsistent logics that block the Principle of Explosion.',
      source: 'Graham Priest, "The Logic of Paradox" (1979) & In Contradiction (1987)',
    },
    {
      term: 'Catuṣkoṭi',
      transliteration: 'चतुष्कोटि',
      tradition: 'Indian Buddhist (Madhyamaka)',
      meaning:
        'The "four-cornered" tetralemma evaluating a predicate across four logical alternatives: (1) A, (2) ¬A, (3) both A and ¬A, (4) neither A nor ¬A—deployed by Nagarjuna to dissolve essentialist positions.',
      source: 'Nagarjuna, Mulamadhyamakakarika 18.8, 22.11',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Validity, Soundness, Propositional & Syllogistic Foundations',
      competency:
        'Distinguish deductive validity from truth and soundness, construct truth tables, avoid Affirming the Consequent / Denying the Antecedent, and evaluate Aristotelian categorical syllogisms and the Square of Opposition.',
      diagnosticCheck:
        'Can you construct a counterexample proving a valid argument can have false premises and a false conclusion, and distinguish validity from soundness?',
    },
    {
      tier: 'Intermediate',
      focus: 'First-Order Predicate Logic, Russell’s Descriptions & Nyaya Hetuvidya',
      competency:
        'Symbolize relational multi-quantifier sentences ("∀x∃y" vs. "∃y∀x"), apply Russell’s Theory of Descriptions to non-denoting terms, and map Nyaya’s five-membered syllogism and Dharmakirti’s *trairupya* conditions.',
      diagnosticCheck:
        'Can you explain why "The present King of France is bald" is false rather than meaningless in Russell’s analysis, and state the three conditions of Dignaga’s trairupya?',
    },
    {
      tier: 'Advanced',
      focus: 'Metalogic, Kripke Modal Semantics & Semantic Paradoxes',
      competency:
        'Distinguish Completeness (1930) from First and Second Incompleteness (1931), match Kripke frame properties (reflexivity, symmetry, transitivity) to modal axioms T, B, S4, S5, and evaluate Tarski’s undefinability and Kripke’s fixed-point truth theory.',
      diagnosticCheck:
        'Can you explain why first-order logic is complete yet undecidable (Church-Turing), while Peano Arithmetic is incomplete?',
    },
    {
      tier: 'Expert',
      focus: 'Paraconsistent, Intuitionistic, Relevance & Navya-Nyaya Formalisms',
      competency:
        'Formalize Graham Priest’s Logic of Paradox (LP) and Lewis’s explosion proof, contrast Intuitionistic rejection of LEM/DNE with Classical logic, analyze Curry’s Paradox, and compare Navya-Nyaya’s *avacchedaka* (limitor) logic with Jaina *syadvada*.',
      diagnosticCheck:
        'Can you prove Explosion (A ∧ ¬A ⊢ B) using Disjunction Introduction + Disjunctive Syllogism, and show which step LP vs. Relevance logic rejects?',
    },
  ],
  coreConcepts: [
    {
      id: 'validity-soundness-completeness',
      name: 'Validity, Soundness & Semantic Completeness',
      tier: 'Basic',
      definition:
        'An argument is deductively valid iff it is impossible for all premises to be true while the conclusion is false; it is sound iff it is valid AND all its premises are actually true. At the system level, a logic is complete iff every semantic validity (⊨ φ) is syntactically provable (⊢ φ).',
      mechanism:
        'Validity tracks truth-preservation across all interpretations/models, completely independent of actual premise truth; Gödel (1930) proved standard first-order logic with identity is both sound and complete.',
      primarySource: 'Aristotle, Prior Analytics I.1 (24b18–22); Kurt Gödel (1930)',
      recallAnchor: 'Valid = no countermodel; Sound = valid + true premises; Complete = ⊨ implies ⊢.',
    },
    {
      id: 'frege-quantifiers-begriffsschrift',
      name: 'Fregean Quantification & Multiple Generality',
      tier: 'Intermediate',
      definition:
        'Gottlob Frege’s Begriffsschrift (1879) replaced Aristotelian subject-predicate grammar with function-argument structure and bound quantifiers (∀, ∃), solving relational inferences of multiple generality ("Every boy loves some girl" vs. "There is some girl every boy loves").',
      mechanism:
        'Aristotelian syllogistic could not easily represent nested quantifiers or asymmetric relations ("greater than"); Frege’s scope-sensitive variable binding allowed modern mathematical proofs to be completely formalized.',
      primarySource: 'Gottlob Frege, Begriffsschrift (1879)',
      recallAnchor: '∀x∃y ≠ ∃y∀x; Frege replaced subject-predicate with function-argument.',
    },
    {
      id: 'russell-descriptions-paradox',
      name: 'Russell’s Theory of Descriptions & Naive Comprehension Paradox',
      tier: 'Intermediate',
      definition:
        'Russell’s Paradox (R = {x | x ∉ x} → R ∈ R ↔ R ∉ R) refuted Frege’s Basic Law V; his Theory of Descriptions (1905) eliminated apparent singular reference for definite descriptions ("The F is G") by translating them into quantified existential uniqueness claims.',
      mechanism:
        '"The present King of France is bald" becomes ∃x(Kx ∧ ∀y(Ky → y = x) ∧ Bx), which is cleanly false (no King exists), allowing scope distinctions ("The present King of France is not bald" is ambiguous between primary false and secondary true readings) without Meinongian non-existent entities.',
      primarySource: 'Bertrand Russell, "On Denoting" (Mind, 1905); Letter to Frege (1902)',
      recallAnchor: 'Description "The F is G" = ∃x(Fx ∧ unique ∧ Gx); distinguishes primary vs. secondary negation scope.',
    },
    {
      id: 'nyaya-dignaga-trairupya',
      name: 'Nyaya Five-Membered Inference & Dignaga’s Trairupya',
      tier: 'Intermediate',
      definition:
        'Nyaya public demonstration (pararthanumana) uses five steps: thesis (pratijna), reason (hetu), universal concomitance + example (udaharana), application (upanaya), and conclusion (nigamana). Dignaga’s trairupya formalizes the three conditions of any valid hetu.',
      mechanism:
        'To validly infer fire (sadhya) from smoke (hetu) on a hill (paksha): (1) pakshadharmata: smoke is on the hill; (2) sapaksasattva: smoke occurs in similar fire-possessing loci (kitchens); (3) vipaksasattva: smoke is completely absent from all non-fire loci (lakes).',
      primarySource: 'Gautama, Nyaya Sutra 1.1.32; Dignaga, Hetucakra; Dharmakirti, Nyayabindu II',
      recallAnchor: 'Trairupya: (1) in paksha, (2) in some sapaksha, (3) in NO vipaksha.',
    },
    {
      id: 'kripke-modal-semantics',
      name: 'Kripke Frames & Accessibility Correspondence',
      tier: 'Advanced',
      definition:
        'Saul Kripke gave possible-worlds semantics (W, R, V) for modal logics, where □φ holds at world w iff φ holds at every world v accessible from w (wRv). Different modal axioms correspond directly to structural properties of the accessibility relation R.',
      mechanism:
        'Reflexivity (∀w wRw) validates Axiom T (□p → p); Symmetry validates B (p → □◇p); Transitivity validates 4 (□p → □□p, yielding S4); Equivalence relation (reflexive + symmetric + transitive, or universal) validates S5 (◇p → □◇p).',
      primarySource: 'Saul Kripke, "Semantical Considerations on Modal Logic" (1963)',
      recallAnchor: 'T = Reflexive; B = Symmetric; S4 = Reflexive + Transitive; S5 = Equivalence.',
    },
    {
      id: 'godel-tarski-limitatives',
      name: 'Gödel’s Incompleteness & Tarski’s Undefinability',
      tier: 'Advanced',
      definition:
        'Gödel’s First Incompleteness Theorem (1931) proves any consistent, recursively axiomatizable formal system strong enough to express basic arithmetic contains a true arithmetical sentence G that it can neither prove nor disprove. Second Incompleteness proves it cannot prove its own consistency. Tarski proved truth cannot be defined within the same sufficiently expressive object language.',
      mechanism:
        'Using Gödel numbering to encode syntax inside arithmetic and the Diagonal Lemma, Gödel constructs G asserting "G is not provable in system S"—so if S is consistent, S ⊬ G (hence G is true!), while ω-consistency prevents S ⊬ ¬G (later weakened to mere consistency by Rosser, 1936).',
      primarySource: 'Kurt Gödel (1931); Alfred Tarski (1933/1935); J. B. Rosser (1936)',
      recallAnchor: '1st Incompleteness: consistent + recursive + PA ⇒ true unprovable G; 2nd: S ⊬ Con(S).',
    },
    {
      id: 'paraconsistency-dialetheism',
      name: 'Paraconsistent Logic, Explosion & Priest’s LP',
      tier: 'Expert',
      definition:
        'Classical and intuitionistic logics satisfy Ex Contradictione Quodlibet / Explosion (A, ¬A ⊢ B: anything follows from a contradiction). Paraconsistent logics reject Explosion, allowing inconsistent theories without triviality; dialetheism (Graham Priest) further affirms some contradictions are actually true.',
      mechanism:
        'In Priest’s 3-valued Logic of Paradox (LP: values {T, F, Both}), designated values are {T, Both}. A true contradiction (A is Both) makes A ∧ ¬A designated, yet Disjunctive Syllogism (A, ¬A ∨ B ⊢ B) fails when A is Both and B is F—blocking C. I. Lewis’s explosion proof.',
      primarySource: 'Graham Priest, "The Logic of Paradox" (1979) & In Contradiction (1987/2006)',
      recallAnchor: 'LP blocks Explosion by invalidating Disjunctive Syllogism when A = Both and B = False.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-aristotle-to-frege-russell',
      title: 'From Aristotelian Syllogistic to Fregean Predicate Logic & Type Theory',
      arcSummary:
        'Follows the revolution from fixed categorical forms to quantifier-variable logic, set-theoretic paradox, and Russellian fixes.',
      steps: [
        {
          stepNumber: 1,
          label: 'Categorical Syllogistic',
          thinkerOrText: 'Aristotle, Prior Analytics',
          claim: 'Deductive validity turns on four monadic term-quantifier forms (All/No/Some/Some-not) linked across a middle term.',
          transitionWhy: 'Cannot handle relational inferences ("Every horse’s head is an animal’s head" from "Every horse is an animal") or nested quantifiers.',
        },
        {
          stepNumber: 2,
          label: 'Begriffsschrift & Logicism',
          thinkerOrText: 'Gottlob Frege (1879, 1893)',
          claim: 'Introduces bound quantifiers ∀, ∃ and function-argument decomposition to formalize all arithmetic inside higher-order logic.',
          transitionWhy: 'Basic Law V (unrestricted class abstraction) collapses immediately upon Bertrand Russell’s 1902 paradox.',
        },
        {
          stepNumber: 3,
          label: 'Theory of Descriptions & Ramified Types',
          thinkerOrText: 'Bertrand Russell (1905, 1910)',
          claim: 'Eliminates Meinongian reference via quantifier paraphrase and blocks Russell’s Paradox by stratifying predicates/sets into hierarchical types.',
          transitionWhy: 'Principia’s Ramified Type Theory requires the dubious Axiom of Reducibility, motivating Zermelo-Fraenkel set theory (ZFC) and first-order logic.',
        },
      ],
    },
    {
      id: 'chain-hilbert-godel-turing',
      title: 'Hilbert’s Program to Gödel’s Theorems and Church-Turing Undecidability',
      arcSummary:
        'Traces the collapse of Hilbert’s finitistic certainty dream into the great limitative results of 1930–1936.',
      steps: [
        {
          stepNumber: 1,
          label: 'Hilbert’s Formalist Program',
          thinkerOrText: 'David Hilbert (1920s)',
          claim: 'Aims to capture all of mathematics in a single complete, decidable formal system whose consistency can be proved by strictly finitary combinatorial methods.',
          transitionWhy: 'Gödel initially achieves completeness for *pure first-order logic* in 1929/30—then shatters the arithmetic goal in 1931.',
        },
        {
          stepNumber: 2,
          label: 'First & Second Incompleteness Theorems',
          thinkerOrText: 'Kurt Gödel (1931)',
          claim: 'Any consistent recursive system containing elementary arithmetic is incomplete (cannot decide all truths) and cannot prove its own consistency.',
          transitionWhy: 'Leaves open whether *first-order logical validity* itself can be decided algorithmically (the Entscheidungsproblem).',
        },
        {
          stepNumber: 3,
          label: 'Undecidability of First-Order Logic',
          thinkerOrText: 'Alonzo Church (1936) & Alan Turing (1936)',
          claim: 'By formalizing computability via lambda calculus and Turing machines (Halting Problem), Church and Turing independently prove no general algorithm can decide arbitrary first-order validity.',
          transitionWhy: 'Establishes the fundamental architecture of modern computability theory alongside complete first-order proof systems.',
        },
      ],
    },
    {
      id: 'chain-indian-hetuvidya',
      title: 'Nyaya Demonstration to Dignaga’s Wheel of Reasons & Navya-Nyaya Vyapti',
      arcSummary:
        'Traces Indian logic’s shift from concrete analogical example to rigorous structural conditions of concomitance (vyapti).',
      steps: [
        {
          stepNumber: 1,
          label: 'Five-Membered Syllogism (Panchavayava)',
          thinkerOrText: 'Gautama, Nyaya Sutra 1.1.32–39',
          claim: 'Demonstration combines deductive rule and empirical grounding example (*udaharana*: "like a kitchen, unlike a lake") into a single five-step public argument.',
          transitionWhy: 'Dignaga streamlines the argument and asks what formal distribution makes a *hetu* valid vs. pseudo-reason (*hetvabhasa*).',
        },
        {
          stepNumber: 2,
          label: 'Hetucakra (Wheel of Nine Reasons) & Trairupya',
          thinkerOrText: 'Dignaga (5th–6th c.) & Dharmakirti (7th c.)',
          claim: 'Maps all 9 possible combinations of a *hetu* occurring in all/some/none of *sapaksha* and *vipaksha*, proving only 2 rows satisfy *trairupya* and grounding *vyapti* in identity (*svabhava*) or causality (*karya*).',
          transitionWhy: 'Raises the "vyapti-graha" induction problem: how do we know *all* smoke-loci have fire without seeing every locus?',
        },
        {
          stepNumber: 3,
          label: 'Navya-Nyaya Technical Formalism',
          thinkerOrText: 'Gangesha, Tattvacintamani (14th c.)',
          claim: 'Defines *vyapti* cleanly even for universally present properties (*kevalanvayi*, lacking a *vipaksha*) using limitors (*avacchedaka*), counterpositives (*pratiyogin*), and locus-occurrence relations.',
          transitionWhy: 'Produces one of the world’s earliest rigorous intensional relational logics independent of Western quantification.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-lewis-explosion',
      title: 'C. I. Lewis’s Independent Proof of Ex Contradictione Quodlibet (Explosion)',
      proponent: 'C. I. Lewis (formalized from medieval William of Soissons)',
      sourceWork: 'C. I. Lewis & C. H. Langford, Symbolic Logic (1932)',
      premises: [
        'P1 (Contradiction Assumption): Assume A ∧ ¬A holds.',
        'P2 (Conjunction Elimination): From A ∧ ¬A, infer A; also infer ¬A.',
        'P3 (Disjunction Introduction): From A, infer A ∨ B (for ANY arbitrary proposition B, e.g., "The moon is made of green cheese").',
        'P4 (Disjunctive Syllogism): From ¬A and A ∨ B, infer B.',
      ],
      conclusion:
        'Therefore, from any contradiction A ∧ ¬A, every arbitrary proposition B follows (trivialism: A ∧ ¬A ⊢ B).',
      classicObjection:
        'Relevance logicians (Anderson & Belnap) and dialetheists (Graham Priest) reject P4 (Disjunctive Syllogism) when premises are inconsistent: in LP, if A is Both-True-and-False and B is strictly False, then ¬A is designated and A ∨ B is designated, yet B is undesignated—invalidating P4.',
      counterReply:
        'Classical logicians respond that rejecting Disjunctive Syllogism cripples ordinary mathematical and everyday reasoning ("It’s in the fridge or on the counter; it’s not in the fridge; so it’s on the counter"), forcing paraconsistentists to explain why DS works almost everywhere (e.g., via Priest’s adaptive/quasi-valid default rule for consistent domains).',
    },
    {
      id: 'arg-russell-paradox',
      title: 'Russell’s Paradox Against Naive Comprehension (Frege’s Basic Law V)',
      proponent: 'Bertrand Russell',
      sourceWork: 'Letter to Gottlob Frege (June 16, 1902)',
      premises: [
        'P1 (Naive Comprehension): Any well-formed predicate φ(x) defines a set/extension {x | φ(x)} such that ∀y (y ∈ {x | φ(x)} ↔ φ(y)).',
        'P2 (Diagonal Instantiation): Choose φ(x) to be "x ∉ x" (sets that do not contain themselves as members), forming the Russell set R = {x | x ∉ x}.',
        'P3 (Self-Application): Ask whether R ∈ R: by P1, R ∈ R ↔ R ∉ R.',
      ],
      conclusion:
        'Therefore, R ∈ R ∧ R ∉ R (a contradiction)—refuting unrestricted Naive Comprehension and Frege’s Basic Law V.',
      classicObjection:
        'Dialetheists (early Routley, Priest) propose keeping Naive Comprehension intact by embracing paraconsistent logic so R is simply a dialetheia (both in and not in R), avoiding ad hoc hierarchical restrictions.',
      counterReply:
        'Curry’s Paradox (1942) immediately defeats naive paraconsistency unless conditional rules (Contraction / Modus Ponens) are *also* weakened: defining C = {x | x ∈ x → B} yields C ∈ C ↔ (C ∈ C → B), which derives ANY arbitrary sentence B *without* using negation or explosion!',
    },
    {
      id: 'arg-tarski-undefinability',
      title: 'Tarski’s Undefinability of Truth Theorem',
      proponent: 'Alfred Tarski',
      sourceWork: 'Alfred Tarski, "The Concept of Truth in Formalized Languages" (1933/1935)',
      premises: [
        'P1 (Convention T): Any materially adequate truth predicate Tr(x) for an expressive arithmetical language L must prove every T-biconditional: Tr(⌜φ⌝) ↔ φ (where ⌜φ⌝ is the Gödel numeral of φ).',
        'P2 (Diagonal Lemma): Because L can encode its own syntax via Gödel numbering, there exists a Liar sentence λ such that L ⊢ λ ↔ ¬Tr(⌜λ⌝).',
        'P3 (Substitution): Combining P1 (instantiated at λ) and P2 yields L ⊢ Tr(⌜λ⌝) ↔ ¬Tr(⌜λ⌝).',
      ],
      conclusion:
        'Therefore, no consistent expressive arithmetical language L can contain its own truth predicate Tr(x)—truth for L can only be defined in a strictly richer metalanguage M.',
      classicObjection:
        'Saul Kripke ("Outline of a Theory of Truth", 1975) objects that natural languages like English routinely express their own truth predicate without hierarchical indices ("Everything Nixon said is false"); Kripke constructs a *partially* defined truth predicate via fixed points in 3-valued Strong Kleene logic where the Liar sentence receives a truth-value gap ("neither true nor false").',
      counterReply:
        'While Kripke’s fixed point restores a self-applicable truth predicate, Tarski’s revenge resurfaces via "Strengthened Liar" sentences ("This sentence is either false or *neither* / not true"): if the object language can express the external gap predicate "is not true", contradiction returns unless metalanguage hierarchy is reintroduced.',
    },
    {
      id: 'arg-sea-battle-fatalism',
      title: 'Aristotle’s Sea Battle & Logical Fatalism',
      proponent: 'Aristotle (examining and resisting fatalism)',
      sourceWork: 'Aristotle, De Interpretatione Ch. 9 (18a28–19b4)',
      premises: [
        'P1 (Bivalence for Future Singulars): Suppose "There will be a sea battle tomorrow" is already true (or already false) today.',
        'P2 (Necessity of the Past / Truth): If it was true 10,000 years ago that a sea battle happens tomorrow, then nothing anyone can do today can make that past truth false.',
        'P3 (Modal Transfer): If it is already irrevocably fixed that the sea battle happens tomorrow, it happens *of necessity* (eliminating genuine human deliberation and contingency).',
      ],
      conclusion:
        'To preserve genuine future contingency (that a sea battle *either* happens or doesn’t, without yet being settled), Aristotle appears to restrict Bivalence for individual future contingents while preserving Excluded Middle ("Either there will be a sea battle or there won’t", P ∨ ¬P).',
      classicObjection:
        'Ockhamists and B-theorists reply that P1 → P3 commits a modal scope fallacy: from □(If it is true tomorrow’s battle happens, it happens) and It is true it happens, it does NOT follow that □(It happens); truth is timelessly grounded in whatever choice we *freely make* tomorrow.',
      counterReply:
        'Aristotelian/Open-Future logicians (e.g., Łukasiewicz’s 3-valued logic, Branching-Time Supervaluationism) reply that if tomorrow isn’t causally fixed yet, there is no actual world-history selecting one branch over the other today—vindicating Aristotle’s separation of LEM (true on every branch) from Bivalence (neither branch privileged).',
    },
  ],
  operationalAnalysis: {
    title: 'Formal Validity, Metalogical & Hetuvidya Verification Protocol',
    purpose:
      'A 5-step operational method to diagnose deductive arguments, quantify scope ambiguities, evaluate modal accessibility, and audit Indian *hetvabhasa* fallacies.',
    steps: [
      {
        phase: '1. Logical Form & Quantifier Scope Parsing',
        operation:
          'Strip content into canonical symbolic form (propositional, FOL with identity, or modal), explicitly checking quantifier order (∀x∃y vs. ∃y∀x) and description scope (primary vs. secondary).',
        edgeCaseFailure:
          'Translating "All students didn’t pass" ambiguously between ∀x(Sx → ¬Px) ("none passed") and ¬∀x(Sx → Px) ("not all passed").',
      },
      {
        phase: '2. Countermodel & Vacuous Truth Check',
        operation:
          'Test validity by attempting to build a truth assignment, domain model, or Kripke frame where ALL premises are true and the conclusion is false.',
        edgeCaseFailure:
          'Forgetting existential import differences: in modern FOL, ∀x(Ax → Bx) does NOT entail ∃x(Ax ∧ Bx) when A is empty (e.g., unicorns), invalidating Aristotelian subalternation and Darapti unless non-emptiness is added.',
      },
      {
        phase: '3. Modal Frame & Accessibility Check',
        operation:
          'When □ and ◇ appear, verify which frame constraints (reflexive T, symmetric B, transitive S4, equivalence S5) the inference requires, and watch for de re vs. de dicto scope shifts (□∃x vs. ∃x□).',
        edgeCaseFailure:
          'Inferring from □(If you know p, p) and Know(p) to □p—the classic modal scope fallacy ("Necessarily(A → B), A ⊢ Necessarily B").',
      },
      {
        phase: '4. Nyaya-Buddhist Hetu & Vyapti Audit',
        operation:
          'Identify paksha (subject), sadhya (probandum), and hetu (reason), then verify all three trairupya marks—especially checking whether any *vipaksha* counterexample or *upadhi* (extraneous limiting condition) falsifies vyapti.',
        edgeCaseFailure:
          'Inferring "Hill has smoke because hill has fire" (wet fuel *upadhi* needed: fire exists in a red-hot iron ball without smoke!).',
      },
      {
        phase: '5. Paradox & Non-Classical Stress Test',
        operation:
          'If self-reference, vagueness, or inconsistent premises appear, identify which classical law fails or must be restricted (Explosion in LP, Excluded Middle/DNE in Intuitionism, Bivalence in Supervaluationism).',
        edgeCaseFailure:
          'Assuming rejecting Excluded Middle (P ∨ ¬P) in Intuitionistic logic implies asserting ¬(P ∨ ¬P)—actually ¬¬(P ∨ ¬P) is an intuitionistic theorem!',
      },
    ],
    workedCase: {
      scenario:
        'A student argues: (1) Necessarily, all bachelors are unmarried. (2) John is a bachelor. (3) Therefore, John is necessarily unmarried (he could never get married!). Meanwhile, in a Nyaya debate, an opponent argues: "That mountain has smoke, because it has fire (like a kitchen)." Diagnose both errors.',
      diagnosis:
        'In Argument 1, Step 3 (Modal Scope Audit) diagnoses the Modal Scope Fallacy: Premise (1) is *de dicto* necessity □∀x(Bx → Ux), which combined with Bx yields merely Ux ("John is in fact unmarried"), NOT *de re* necessity ∀x(Bx → □Ux) ("John is essentially unable to marry"). In Argument 2, Step 4 (Hetuvidya Audit) diagnoses *Savyabhicara* (erratic/deviant hetu) plus missing *upadhi*: fire pervades smoke ONLY on condition of *wet fuel* (ardrendhana-samyoga), not unconditionally—a red-hot iron ball (vipaksha lacking smoke) contains fire without smoke, falsifying *vipaksasattva*!',
    },
  },
  wisdomOutline: [
    'Validity ≠ Truth: A valid argument can have all false premises and a false conclusion ("All cats are rocks; all rocks fly; so all cats fly"); soundness requires validity PLUS true premises.',
    'Existential Import Split: Modern FOL interprets "All S are P" as ∀x(Sx → Px) (true vacuously if no S exist), breaking Aristotelian Square subalternation unless ∃x Sx is assumed.',
    'Modal Scope Trap: □(P → Q) and P entail Q, NEVER □Q! (Crucial for fatalism, omniscience, and essentialism.)',
    'Gödel 1930 vs. 1931: First-order logic is COMPLETE (every semantic validity is provable, 1930), yet Peano Arithmetic is INCOMPLETE (cannot prove every arithmetical truth, 1931) and FOL validity is UNDECIDABLE (Church-Turing, 1936).',
    'Kripke Accessibility Quartet: T = Reflexive; B = Symmetric; S4 = Reflexive + Transitive; S5 = Equivalence (Reflexive + Symmetric + Transitive).',
    'Smoke → Fire ≠ Fire → Smoke: Vyapti is asymmetric! Smoke implies fire (pervaded by fire); fire does NOT unconditionally imply smoke (due to the *upadhi* of wet fuel in an iron ball).',
    'Curry > Liar for Naive Paraconsistency: Blocking Explosion avoids negation contradictions, yet Curry’s Paradox ("If this sentence is true, Santa exists") explodes using only Contraction and Modus Ponens.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'The Diagonalization Engine (Cantor → Russell → Gödel → Tarski → Turing)',
        mechanics:
          'A single formal maneuver—constructing a self-referential diagonal object that flips the output of a putative universal enumeration or predicate (Cantor’s reals, Russell’s R, Gödel’s G, Tarski’s Liar, Turing’s Halting machine)—powers almost every foundational limitative theorem of modern logic.',
      },
      {
        name: 'The Symmetry vs. Asymmetry of Conditions (Vyapti & Material Conditional)',
        mechanics:
          'From Affirming the Consequent in Western logic to mistaking *sadhya → hetu* for *hetu → sadhya* in Indian logic (*upadhi* test), formal errors repeatedly stem from reversing asymmetric universal implications.',
      },
      {
        name: 'The Trade-off Triangle: Expressiveness, Completeness, Decidability',
        mechanics:
          'Propositional logic is complete AND decidable; First-Order Logic gains relational expressiveness and stays complete, but loses decidability; Second-Order Logic (standard semantics) gains full categorical arithmetic, but loses completeness and compactness (Lindström’s Theorem).',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'epistemology',
        targetSuiteTitle: 'Epistemology',
        bridgeConcept: 'Pramana & Epistemic Logic (KK Principle)',
        structuralParallel:
          'Epistemic logic models knowledge with S4/S5 modal frames (where Axiom 4 corresponds to the KK principle Kφ → KKφ), while Indian hetuvidya operates as a branch of pramana epistemology.',
      },
      {
        targetSuiteId: 'metaphysics',
        targetSuiteTitle: 'Metaphysics',
        bridgeConcept: 'Quantificational Ontology, Identity & Modal Frames',
        structuralParallel:
          'Quine’s ontological commitment reads existence off first-order bound variables, while Kripke’s modal frames ground debates over Barcan formulas, contingentism, and counterfactuals.',
      },
      {
        targetSuiteId: 'indian-philosophy',
        targetSuiteTitle: 'Indian Philosophy',
        bridgeConcept: 'Nyaya Hetuvidya, Catuskoti & Jaina Syadvada',
        structuralParallel:
          'Debates between Nyaya realism, Buddhist *apoha*/catuskoti, and Jaina sevenfold predication (*saptabhangi*) show how logical systems encode competing ontologies.',
      },
      {
        targetSuiteId: 'philosophy-of-ai',
        targetSuiteTitle: 'Philosophy of AI',
        bridgeConcept: 'Turing Machines, Computability & Gödelian Mind Arguments',
        structuralParallel:
          'Turing’s 1936 Entscheidungsproblem paper literally invented the Turing machine, while Lucas and Penrose misapplied Gödel’s Incompleteness Theorem to argue human minds exceed Turing machines.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-validity-soundness',
      trapName: 'The Truth-Validity Confusion',
      confusedPair: 'Deductive Validity vs. Truth / Soundness',
      whySmartLearnersFallForIt:
        'In everyday speech, "valid point" means "true or reasonable point".',
      exactDistinction:
        'Validity is a purely structural property (impossible for all premises to be true and conclusion false); an argument with manifestly false premises and a false conclusion can be 100% valid, though never sound.',
    },
    {
      id: 'dist-completeness-incompleteness',
      trapName: 'The Gödel Theorem Conflation',
      confusedPair: 'Gödel’s Completeness Theorem (1930) vs. Incompleteness Theorem (1931)',
      whySmartLearnersFallForIt:
        'Both are proved by Kurt Gödel within a single year and carry opposite-sounding names!',
      exactDistinction:
        'Completeness (1930) proves *pure first-order logic* captures every universally valid formula (true in ALL models). Incompleteness (1931) proves no recursive consistent axiom system can capture every truth of the *specific intended standard model of arithmetic* (N).',
    },
    {
      id: 'dist-decidability-completeness',
      trapName: 'The Decidability-Completeness Trap',
      confusedPair: 'Syntactic Completeness vs. Algorithmic Decidability',
      whySmartLearnersFallForIt:
        'If every valid formula has a proof, it sounds like an algorithm can check validity.',
      exactDistinction:
        'First-order logic is semi-decidable (complete): an algorithm can enumerate all valid formulas and halt if φ IS valid, yet by Church-Turing (1936), NO algorithm can reliably halt and say "NO" for every invalid formula.',
    },
    {
      id: 'dist-intuitionism-lem',
      trapName: 'The Intuitionistic Negation Error',
      confusedPair: 'Refusing to Assert (P ∨ ¬P) vs. Asserting ¬(P ∨ ¬P)',
      whySmartLearnersFallForIt:
        'Texts say "Intuitionism rejects the Law of Excluded Middle (LEM)".',
      exactDistinction:
        'Intuitionism withholds general endorsement of P ∨ ¬P because asserting it requires a constructive proof of P or a constructive refutation of P; however, ¬¬(P ∨ ¬P) IS provable in intuitionistic logic, so asserting ¬(P ∨ ¬P) is an intuitionistic contradiction!',
    },
    {
      id: 'dist-trairupya-affirming-consequent',
      trapName: 'The Reversed Vyapti Trap',
      confusedPair: 'Hetu pervaded by Sadhya (Smoke → Fire) vs. Sadhya pervaded by Hetu',
      whySmartLearnersFallForIt:
        'Both terms co-occur reliably in kitchens.',
      exactDistinction:
        'In Indian hetuvidya, the *hetu* (smoke) must be narrower than or equal to the *sadhya* (fire) so no *vipaksha* (non-fire) has smoke. Using fire as *hetu* to infer smoke fails because of red-hot iron balls (non-smoke loci with fire).',
    },
    {
      id: 'dist-deduction-paraconsistency',
      trapName: 'The Paraconsistent = Trivialist Misconception',
      confusedPair: 'Paraconsistent Logic vs. Dialetheism / Trivialism',
      whySmartLearnersFallForIt:
        'Classical logic equates any contradiction with "everything is true".',
      exactDistinction:
        'Paraconsistency is a *formal inferential property* (A, ¬A ⊬ B), useful in database consistency without believing contradictions are true. Dialetheism (Priest) is the *metaphysical* view that some contradictions are actually true. Trivialism (every sentence is true) is rejected by both.',
    },
  ],
  questions: [
    // BASIC (Q1 - Q12)
    {
      id: 'log-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Validity vs. Soundness',
      sourceAnchor: 'Aristotle, Prior Analytics I.1 (24b18–22); standard introductory logic',
      stem: 'Consider the argument: "Premise 1: All spiders have six legs. Premise 2: All six-legged creatures have wings. Conclusion: Therefore, all spiders have wings." Which logical assessment is accurate?',
      options: [
        'Valid (truth-preserving in form) yet unsound (because its premises are false)',
        'Valid and sound',
        'Invalid and unsound',
        'Sound yet invalid',
      ],
      correctIndex: 0,
      correctExplanation:
        'The form "All A are B; All B are C; Therefore all A are C" (Barbara) is deductively valid—there is NO model in which both premises are true and the conclusion false. However, because both premises are factually false, the argument is unsound.',
      distractorAnalysis: {
        1: {
          trapName: 'Factual Oversight',
          whyTempting: 'The valid structure feels persuasive.',
          refutation: 'Soundness requires all premises to be actually true; spiders have 8 legs and ants lack wings.',
        },
        2: {
          trapName: 'Truth-Validity Confusion',
          whyTempting: 'Every sentence in the argument is factually false.',
          refutation: 'Validity depends strictly on logical form (whether true premises would force a true conclusion), not actual premise truth.',
        },
        3: {
          trapName: 'Impossible Category',
          whyTempting: 'Sounds like a symmetric pairing.',
          refutation: 'By definition, a sound argument must be valid PLUS have true premises, so "sound yet invalid" is impossible.',
        },
      },
    },
    {
      id: 'log-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Conditional Fallacies',
      sourceAnchor: 'Classical Propositional Logic',
      stem: 'Which inference pattern commits the formal fallacy of Affirming the Consequent?',
      options: [
        'If P then Q; P; therefore Q',
        'If P then Q; not-Q; therefore not-P',
        'If P then Q; Q; therefore P',
        'Either P or Q; not-P; therefore Q',
      ],
      correctIndex: 2,
      correctExplanation:
        '"If P then Q; Q; therefore P" mistakenly infers the antecedent P from the consequent Q (e.g., "If it rained, the street is wet; the street is wet; therefore it rained"—ignoring sprinklers).',
      distractorAnalysis: {
        0: {
          trapName: 'Modus Ponens',
          whyTempting: 'Very similar premises.',
          refutation: 'Affirming the *antecedent* (Modus Ponens) is valid.',
        },
        1: {
          trapName: 'Modus Tollens',
          whyTempting: 'Uses negation cleanly.',
          refutation: 'Denying the *consequent* (Modus Tollens) is valid.',
        },
        3: {
          trapName: 'Disjunctive Syllogism',
          whyTempting: 'Standard propositional rule.',
          refutation: 'In classical logic, Disjunctive Syllogism is completely valid.',
        },
      },
    },
    {
      id: 'log-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Material Conditional',
      sourceAnchor: 'Philo of Megara; Modern Truth-Functional Logic',
      stem: 'Under the standard truth-functional definition of the material conditional (P → Q), when is P → Q FALSE?',
      options: [
        'Whenever P is false and Q is true',
        'Whenever Q is empirically unrelated to P',
        'Whenever P and Q are both false',
        'Only when P is true and Q is false',
      ],
      correctIndex: 3,
      correctExplanation:
        'A material conditional P → Q is equivalent to ¬P ∨ Q: it is false in only one row of the truth table (P = True, Q = False) and true in the other three rows (including whenever P is False).',
      distractorAnalysis: {
        0: {
          trapName: 'Converse Error',
          whyTempting: 'Confuses P → Q with Q → P.',
          refutation: 'If P is False and Q is True, P → Q is True (vacuously).',
        },
        1: {
          trapName: 'Relevance Logic Intuition',
          whyTempting: 'Ordinary "if...then" expects topical connection ("paradoxes of material implication").',
          refutation: 'Truth-functional material implication ignores topical relevance, depending solely on truth values.',
        },
        2: {
          trapName: 'Biconditional Error',
          whyTempting: 'Both-false feels intuitively unhelpful.',
          refutation: 'False → False is True in material implication (P ↔ Q is also true there).',
        },
      },
    },
    {
      id: 'log-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Square of Opposition',
      sourceAnchor: 'Aristotle, De Interpretatione Ch. 7; Boethius',
      stem: 'In the traditional Aristotelian Square of Opposition, what is the logical relationship between "All S are P" (A) and "No S are P" (E)?',
      options: [
        'Contradictories (cannot both be true and cannot both be false)',
        'Contraries (cannot both be true assuming existential import, yet can both be false)',
        'Subcontraries (cannot both be false, yet can both be true)',
        'Subalterns (if one is true, the other must be false)',
      ],
      correctIndex: 1,
      correctExplanation:
        'Assuming non-empty subject class S, "All dogs are brown" (A) and "No dogs are brown" (E) cannot both be true, though both can be false (when *some* dogs are brown and *some* are not)—making them Contraries. Their diagonals (A with O, E with I) are Contradictories.',
      distractorAnalysis: {
        0: {
          trapName: 'Contradictory vs. Contrary Confusion',
          whyTempting: 'Both sound like opposites.',
          refutation: 'Contradictories (like A and O: "All S are P" vs. "Some S are not P") must have opposite truth values; contraries can both be false.',
        },
        2: {
          trapName: 'Bottom Row Swap',
          whyTempting: 'Subcontraries are the I and O pair on the Square.',
          refutation: 'I ("Some S are P") and O ("Some S are not P") are subcontraries; A and E are contraries.',
        },
        3: {
          trapName: 'Vertical Axis Confusion',
          whyTempting: 'Subalternation links A to I and E to O.',
          refutation: 'Subalternation means universal truth entails particular truth, not incompatibility.',
        },
      },
    },
    {
      id: 'log-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Nyaya Five-Membered Argument',
      sourceAnchor: 'Gautama, Nyaya Sutra 1.1.32–39',
      stem: 'In Gautama’s Nyaya Sutra, what are the five canonical members (panchavayava) of a formal demonstration (pararthanumana)?',
      options: [
        'Pratijna (thesis), Hetu (reason), Udaharana (rule + example), Upanaya (application), and Nigamana (conclusion)',
        'Pratyaksha, Anumana, Upamana, Shabda, and Arthapatti',
        'Major premise, Minor premise, and Conclusion only',
        'Thesis, Antithesis, Synthesis, Negation, and Silence',
      ],
      correctIndex: 0,
      correctExplanation:
        'Nyaya Sutra 1.1.32 lists the five steps: (1) Pratijna ("This hill has fire"), (2) Hetu ("Because it has smoke"), (3) Udaharana ("Whatever has smoke has fire, like a kitchen"), (4) Upanaya ("This hill has such smoke"), and (5) Nigamana ("Therefore, this hill has fire").',
      distractorAnalysis: {
        1: {
          trapName: 'Pramana List Swap',
          whyTempting: 'Canonical Sanskrit epistemology list.',
          refutation: 'Those are *pramanas* (sources of knowledge, including Mimamsa’s arthapatti), not the five steps of an inference.',
        },
        2: {
          trapName: 'Aristotelian Truncation',
          whyTempting: 'Western syllogisms have three parts.',
          refutation: 'Nyaya explicitly insists on five members (though later Dignaga trimmed public proof to fewer steps).',
        },
        3: {
          trapName: 'Hegelian / Catuskoti Mashup',
          whyTempting: 'Sounds dialectical.',
          refutation: 'Not the Nyaya panchavayava.',
        },
      },
    },
    {
      id: 'log-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Stoic Propositional Logic',
      sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism II.157–158; Chrysippus',
      stem: 'How did Stoic logic (especially Chrysippus) fundamentally differ from Aristotelian term logic?',
      options: [
        'Stoic logic accepted contradictions as true',
        'Stoic logic rejected Modus Ponens as invalid',
        'Aristotle invented truth tables while Stoics used only Venn diagrams',
        'Aristotle built logic around *terms/classes* ("All A are B"), whereas the Stoics built logic around whole *propositions/assertibles* (axiomata) combined via connectives ("if", "and", "exclusive or") and five indemonstrable rules',
      ],
      correctIndex: 3,
      correctExplanation:
        'For centuries overlooked until Łukasiewicz and Benson Mates, Chrysippus’s Stoic logic anticipated modern propositional logic—treating unanalyzed propositions ("It is day") as primary units governed by negation, conjunction, exclusive disjunction, and conditional rules (including Modus Ponens and Modus Tollens).',
      distractorAnalysis: {
        0: {
          trapName: 'Paraconsistent Misattribution',
          whyTempting: 'Chrysippus analyzed the Liar Paradox carefully.',
          refutation: 'Stoics upheld strict Bivalence and Non-Contradiction.',
        },
        1: {
          trapName: 'First Indemonstrable Error',
          whyTempting: 'None.',
          refutation: 'Modus Ponens ("If the first, the second; the first; therefore the second") is literally the *first* Stoic indemonstrable.',
        },
        2: {
          trapName: 'Anachronism',
          whyTempting: 'Truth tables are associated with Philo/Wittgenstein/Post.',
          refutation: 'Venn diagrams date to John Venn (1880), and Aristotle did not use truth tables.',
        },
      },
    },
    {
      id: 'log-q07',
      number: 7,
      tier: 'Basic',
      topic: 'De Morgan’s Laws',
      sourceAnchor: 'Augustus De Morgan (1847); William of Ockham',
      stem: 'Which formula is logically equivalent to ¬(P ∧ Q) in classical logic?',
      options: [
        '¬P ∧ ¬Q',
        'P → Q',
        '¬P ∨ ¬Q',
        '¬P ↔ ¬Q',
      ],
      correctIndex: 2,
      correctExplanation:
        'By De Morgan’s Law, negating a conjunction ¬(P ∧ Q) ("it is not the case that both P and Q hold") is equivalent to the disjunction of negations ¬P ∨ ¬Q ("either not-P or not-Q").',
      distractorAnalysis: {
        0: {
          trapName: 'Distributive Slip',
          whyTempting: 'Students often distribute ¬ linearly inside parentheses.',
          refutation: '¬(P ∧ Q) is true when P is true and Q is false, whereas ¬P ∧ ¬Q is false there.',
        },
        1: {
          trapName: 'Wrong Equivalence',
          whyTempting: '¬P ∨ Q is equivalent to P → Q.',
          refutation: 'P → Q is false only when P=T, Q=F, whereas ¬(P ∧ Q) is false only when P=T, Q=T.',
        },
        3: {
          trapName: 'Biconditional Error',
          whyTempting: 'Looks balanced.',
          refutation: '¬P ↔ ¬Q is true when both P and Q are true, where ¬(P ∧ Q) is false.',
        },
      },
    },
    {
      id: 'log-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Tautologies, Contingencies & Contradictions',
      sourceAnchor: 'Classical Semantic Concepts',
      stem: 'What makes a formula a "tautology" (logical truth) in classical propositional logic?',
      options: [
        'It is true in at least one row of its truth table',
        'It is true under *every* possible truth-value assignment to its atomic propositions (all rows true)',
        'It has been proved empirically by physicists',
        'It contains no negation signs',
      ],
      correctIndex: 1,
      correctExplanation:
        'A propositional tautology (e.g., P ∨ ¬P or (P ∧ (P → Q)) → Q) evaluates to True on every row of its truth table regardless of atomic truth values.',
      distractorAnalysis: {
        0: {
          trapName: 'Satisfiability Confusion',
          whyTempting: 'Both concern truth-table rows.',
          refutation: 'True in *at least one* row defines *satisfiability* (consistency), not tautology.',
        },
        2: {
          trapName: 'Empirical Confusion',
          whyTempting: 'None.',
          refutation: 'Tautologies are formal logical truths independent of empirical observation.',
        },
        3: {
          trapName: 'Syntactic Fabrication',
          whyTempting: 'Atomic formulas lack negations.',
          refutation: 'Almost all interesting tautologies (like P ∨ ¬P) use negation.',
        },
      },
    },
    {
      id: 'log-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Deduction vs. Induction vs. Abduction',
      sourceAnchor: 'Charles Sanders Peirce, Collected Papers (CP 5.171–189)',
      stem: 'How did Charles Sanders Peirce characterize "Abduction" (Inference to the Best Explanation) in contrast to Deduction and Induction?',
      options: [
        'Rejecting every hypothesis that cannot be verified with certainty',
        'Inferring a guaranteed universal conclusion from true premises',
        'Sampling 500 ravens and projecting "all ravens are black"',
        'Inferring a likely explanatory hypothesis H from a surprising observed fact E ("E is observed; if H were true, E would be a matter of course; hence there is reason to suspect H is true")',
      ],
      correctIndex: 3,
      correctExplanation:
        'Peirce distinguishes three modes: Deduction proves something *must* be; Induction shows something *actually is operative* by sampling; Abduction suggests something *may be* as the explanatory hypothesis accounting for surprising evidence.',
      distractorAnalysis: {
        0: {
          trapName: 'Infallibilist Error',
          whyTempting: 'None.',
          refutation: 'Abduction is explicitly fallible and ampliative.',
        },
        1: {
          trapName: 'Deduction Swap',
          whyTempting: 'Mixes the three modes.',
          refutation: 'Guaranteed truth-preservation defines *deduction*.',
        },
        2: {
          trapName: 'Enumerative Induction Swap',
          whyTempting: 'Enumerative sampling is inductive.',
          refutation: 'Projecting a sample frequency onto a population is *induction*, not abductive explanation.',
        },
      },
    },
    {
      id: 'log-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Contraposition',
      sourceAnchor: 'Classical Propositional Logic',
      stem: 'Which conditional is logically equivalent to "If a student studied (S), she passed (P)" (S → P)?',
      options: [
        'If she did not pass, she did not study (¬P → ¬S)',
        'If she did not study, she did not pass (¬S → ¬P)',
        'If she passed, she studied (P → S)',
        'She studied and passed (S ∧ P)',
      ],
      correctIndex: 0,
      correctExplanation:
        'A conditional S → P is logically equivalent to its contrapositive ¬P → ¬S (flipping and negating both sides), NOT its converse (P → S) or inverse (¬S → ¬P).',
      distractorAnalysis: {
        1: {
          trapName: 'Inverse Fallacy',
          whyTempting: 'Negates both sides without flipping.',
          refutation: 'The inverse ¬S → ¬P is logically equivalent to the converse, not the original conditional.',
        },
        2: {
          trapName: 'Converse Fallacy',
          whyTempting: 'Converse sounds close in casual English.',
          refutation: 'A lucky guesser could pass without studying (P=T, S=F makes S → P true yet P → S false).',
        },
        3: {
          trapName: 'Conjunction Error',
          whyTempting: 'None.',
          refutation: 'Conditional S → P says nothing about whether S actually occurred.',
        },
      },
    },
    {
      id: 'log-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Fallacies: Composition & Division',
      sourceAnchor: 'Aristotle, Sophistical Refutations 166a23–38',
      stem: 'Which informal fallacy is committed by arguing: "Every single player on this all-star basketball team is the best at their position; therefore, this team must be the best team in the league"?',
      options: [
        'Fallacy of Division',
        'Equivocation',
        'Fallacy of Composition',
        'Ad Hominem',
      ],
      correctIndex: 2,
      correctExplanation:
        'Inferring from properties of the parts (each individual player is great) to the whole (the team plays well together, ignoring chemistry/coaching) commits the Fallacy of Composition. Inferring from whole to parts commits the Fallacy of Division.',
      distractorAnalysis: {
        0: {
          trapName: 'Direction Reversal',
          whyTempting: 'Composition and Division are exact mirror twins.',
          refutation: 'Division goes *whole → parts* ("The team is great, so the benchwarmer is great"); here it goes *parts → whole*.',
        },
        1: {
          trapName: 'Term-Shift Error',
          whyTempting: '"Best" applies to both.',
          refutation: 'The primary error is part-to-whole aggregation, not double meaning of a word.',
        },
        3: {
          trapName: 'Personal Attack Trap',
          whyTempting: 'Talks about players.',
          refutation: 'No personal attack against an arguer’s character occurs.',
        },
      },
    },
    {
      id: 'log-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Use-Mention Distinction',
      sourceAnchor: 'W. V. O. Quine, Mathematical Logic (1940, §4)',
      stem: 'What logical error underlies the joke: "Boston has six letters; Boston is a city; therefore, a city has six letters" (or "Socrates is eight letters long")?',
      options: [
        'Affirming the consequent',
        'Confusing the *use* of a word/name (referring to the city or person) with the *mention* of the linguistic expression itself ("Boston" / "Socrates")',
        'Begging the question',
        'Violating Gödel’s Second Incompleteness Theorem',
      ],
      correctIndex: 1,
      correctExplanation:
        'To *use* "Boston" refers to the Massachusetts metropolis; to *mention* \'"Boston"\' refers to the six-letter English word. Conflating the object language word with its metalinguistic name creates false syllogisms.',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong Formal Fallacy',
          whyTempting: 'No conditional exists here.',
          refutation: 'The argument uses categorical substitution, not "if...then".',
        },
        2: {
          trapName: 'Circularity Error',
          whyTempting: 'Both are informal fallacies.',
          refutation: 'The conclusion isn’t assumed in the premises; it arises from conflating city and word.',
        },
        3: {
          trapName: 'Overkill',
          whyTempting: 'Mentions syntax vs. object.',
          refutation: 'This is the elementary use-mention distinction, prior to Gödel numbering.',
        },
      },
    },

    // INTERMEDIATE (Q13 - Q25)
    {
      id: 'log-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Quantifier Scope & Multiple Generality',
      sourceAnchor: 'Gottlob Frege, Begriffsschrift (1879)',
      stem: 'How does the meaning of ∀x ∃y L(x, y) differ from ∃y ∀x L(x, y), where L(x, y) means "x loves y" over human beings?',
      options: [
        'They are logically equivalent in all domains',
        '∀x ∃y L(x, y) means "Everyone loves someone (possibly different people)", whereas ∃y ∀x L(x, y) is far stronger: "There is a single person y whom everyone loves"',
        '∃y ∀x L(x, y) is strictly weaker and implied by ∀x ∃y L(x, y)',
        '∀x ∃y L(x, y) means nobody loves anyone',
      ],
      correctIndex: 1,
      correctExplanation:
        'In ∀x ∃y L(x, y), the choice of y may vary with x (every person has someone they love). In ∃y ∀x L(x, y), a single witness y must work uniformly for all x—so ∃y ∀x L(x, y) entails ∀x ∃y L(x, y), never the reverse.',
      distractorAnalysis: {
        0: {
          trapName: 'Quantifier Commutation Error',
          whyTempting: 'Like-quantifiers (∀x∀y or ∃x∃y) commute freely.',
          refutation: 'Mixed quantifiers (∀∃ vs. ∃∀) do NOT commute!',
        },
        2: {
          trapName: 'Entailment Reversed',
          whyTempting: 'Reverses strength.',
          refutation: 'If one person y is loved by everyone, then certainly everyone loves someone—so ∃y∀x is strictly *stronger*.',
        },
        3: {
          trapName: 'Negation Confusion',
          whyTempting: 'None.',
          refutation: 'Neither formula is negated.',
        },
      },
    },
    {
      id: 'log-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Russell’s Theory of Descriptions',
      sourceAnchor: 'Bertrand Russell, "On Denoting" (Mind, 1905)',
      stem: 'In Russell’s Theory of Descriptions, how is "The present King of France is NOT bald" analyzed to resolve the apparent violation of the Law of Excluded Middle (since neither "he is bald" nor "he is non-bald" seems true)?',
      options: [
        'By banning negative sentences about political offices',
        'By creating a third truth-value "half-true" for fictional kings',
        'By positing an eternal non-existent Meinongian King subsisting in logical space',
        'As ambiguous between a *primary/wide-scope* occurrence of the description (false: "there exists a unique King of France who is non-bald") and a *secondary/narrow-scope* negation (true: "it is NOT the case that there exists a unique King of France who is bald")',
      ],
      correctIndex: 3,
      correctExplanation:
        'Russell eliminates definite descriptions as incomplete symbols: ¬∃x(Kx ∧ ∀y(Ky → y=x) ∧ Bx) [secondary occurrence, external negation] is TRUE because no King of France exists, whereas ∃x(Kx ∧ ∀y(Ky → y=x) ∧ ¬Bx) [primary occurrence, internal negation] is FALSE—preserving strict bivalence!',
      distractorAnalysis: {
        0: {
          trapName: 'Arbitrary Ban',
          whyTempting: 'None.',
          refutation: 'Russell explains ordinary negative statements without banning them.',
        },
        1: {
          trapName: 'Strawsonian / Three-Valued Shift',
          whyTempting: 'P. F. Strawson ("On Referring", 1950) later argued the sentence suffers a *truth-value gap* due to presupposition failure.',
          refutation: 'The question asks specifically for *Russell’s* 1905 solution, which preserves classical bivalence via scope.',
        },
        2: {
          trapName: 'Meinongian Opponent Trap',
          whyTempting: 'Meinong’s view was Russell’s direct foil in "On Denoting".',
          refutation: 'Russell wrote "On Denoting" explicitly to avoid Meinongian non-existent objects.',
        },
      },
    },
    {
      id: 'log-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Existential Import & Modern FOL',
      sourceAnchor: 'Modern First-Order Logic vs. Traditional Syllogistic',
      stem: 'Why are Aristotelian inferences like Darapti ("All M are P; All M are S; therefore Some S are P") and Subalternation ("All S are P; therefore Some S are P") invalid in standard modern First-Order Predicate Logic?',
      options: [
        'Because Aristotle banned the word "some"',
        'Because modern FOL rejects Modus Ponens',
        'Because modern FOL treats universal affirmatives as ∀x(Sx → Px), which is vacuously TRUE when S is empty (e.g., "All unicorns have horns"), whereas ∃x(Sx ∧ Px) requires S to have at least one member',
        'Because FOL domains are allowed to be completely empty (free logic)',
      ],
      correctIndex: 2,
      correctExplanation:
        'Aristotelian logic presupposed that every general term in a syllogism has non-empty extension (existential import). Modern Boolean/Fregean FOL translates "All S are P" without existential import as ∀x(Sx → Px)—true vacuously for empty predicates—invalidating All → Some.',
      distractorAnalysis: {
        0: {
          trapName: 'Historical Absurdity',
          whyTempting: 'None.',
          refutation: 'Particular propositions ("Some S are P") are standard I/O forms in Aristotle.',
        },
        1: {
          trapName: 'Rule Error',
          whyTempting: 'None.',
          refutation: 'FOL fully retains Modus Ponens.',
        },
        3: {
          trapName: 'Domain vs. Predicate Confusion',
          whyTempting: 'Standard FOL DOES require the overall *domain* D to be non-empty (free logic lifts even that).',
          refutation: 'Even with a non-empty domain D, an individual *predicate* S (like "unicorn") can be empty, breaking Subalternation.',
        },
      },
    },
    {
      id: 'log-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Dignaga’s Trairupya',
      sourceAnchor: 'Dignaga, Pramanasamuccaya & Hetucakra; Dharmakirti, Nyayabindu II',
      stem: 'Which three conditions (trairupya) must a valid inferential mark/reason (hetu, e.g., smoke) satisfy to prove a target property (sadhya, e.g., fire) in a subject (paksha, e.g., mountain)?',
      options: [
        '(1) Presence in the paksha (paksadharmata), (2) presence in at least some positive agreeing instances (sapaksasattva), and (3) complete absence from all negative disagreeing instances lacking the target (vipaksasattva)',
        '(1) Presence in all lakes, (2) absence from all kitchens, and (3) absence from the mountain',
        '(1) Scriptural authority, (2) poetic meter, and (3) majority consensus',
        '(1) Contradiction, (2) Circularity, and (3) Infinite Regress',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dharmakirti sharpens Dignaga’s trairupya: (1) paksadharmata (the mountain must actually have smoke), (2) sapakse sattvam eva (smoke occurs in fire-loci like kitchens), and (3) vipakse ’sattvam eva (smoke occurs in *zero* non-fire loci like lakes—preventing inconclusive over-wide hetus).',
      distractorAnalysis: {
        1: {
          trapName: 'Conditions Inverted',
          whyTempting: 'Uses the classic kitchen/lake/mountain examples upside down.',
          refutation: 'Lakes are *vipaksha* (lacking fire), where smoke must be *absent*, not present!',
        },
        2: {
          trapName: 'Non-Logical Criteria',
          whyTempting: 'Scripture relates to *shabda*.',
          refutation: 'Trairupya governs logical *anumana* (inference), independent of scripture or popularity.',
        },
        3: {
          trapName: 'Agrippan Error',
          whyTempting: 'Classic triad.',
          refutation: 'Those are the three horns of Agrippa’s Trilemma, not Dignaga’s trairupya.',
        },
      },
    },
    {
      id: 'log-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Hetvabhasa (Indian Fallacies)',
      sourceAnchor: 'Gautama, Nyaya Sutra 1.2.4–9; Dharmakirti, Nyayabindu III',
      stem: 'In Indian logic, what *hetvabhasa* (fallacy of the reason) is committed by arguing "Sound is eternal, because it is audible" (where "audibility" belongs ONLY to sound, occurring in neither eternal *sapaksha* like space nor non-eternal *vipaksha* like pots)?',
      options: [
        'Badhita (sublated by perception)',
        'Asadharana Savyabhicara (the "uncommon" erratic/inconclusive reason—too narrow to appear in any confirming *sapaksha* example)',
        'Asiddha (unestablished in the paksha)',
        'Modus Tollens',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Dignaga’s 9-cell *Hetucakra*, the middle cell (cell 5: absent from *all* sapaksha AND absent from *all* vipaksha) is *asadharana* (uniquely restricted to the paksha itself). Since audibility exists only in sound, it fails the second *trairupya* mark (*sapaksasattva*) and establishes no general *vyapti*.',
      distractorAnalysis: {
        0: {
          trapName: 'Contradicted Thesis Trap',
          whyTempting: 'Badhita is another canonical Nyaya fallacy ("Fire is cold, because it is a substance").',
          refutation: 'Here, audibility isn’t directly contradicted by touching sound; it fails because it lacks *any* corroborating *sapaksha* domain.',
        },
        2: {
          trapName: 'Unestablished Paksha Error',
          whyTempting: 'Asiddha means the reason isn’t even present in the subject (e.g., "Sky-lotus is fragrant").',
          refutation: 'Sound really *is* audible, so *paksadharmata* holds; the failure is lack of *sapaksha* parallels.',
        },
        3: {
          trapName: 'Western Rule Distractor',
          whyTempting: 'None.',
          refutation: 'Modus Tollens is a valid propositional inference, not an Indian fallacy.',
        },
      },
    },
    {
      id: 'log-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Upadhi (Extraneous Condition)',
      sourceAnchor: 'Udayana; Gangesha, Tattvacintamani (Vyaptivada)',
      stem: 'In Nyaya logic, why does "The mountain has smoke, because it has fire" fail via the *upadhi* (extraneous condition) test?',
      options: [
        'Because smoke causes wet fuel to vanish',
        'Because fire can never occur on mountains',
        'Because *wet fuel* (ardrendhana-samyoga) pervades the probandum (smoke: wherever there is smoke, there is wet fuel) yet fails to pervade the probans (fire: a glowing red-hot iron ball has fire without wet fuel or smoke)—exposing that fire→smoke is conditioned, not universal vyapti',
        'Because upadhi means "valid deduction"',
      ],
      correctIndex: 2,
      correctExplanation:
        'Nyaya defines an *upadhi* U formally as a property that pervades the *sadhya* (all smoke has U) while failing to pervade the *hetu* (not all fire has U, e.g., red-hot iron ball). Finding an *upadhi* proves the purported *vyapti* ("all fire has smoke") has a counterexample!',
      distractorAnalysis: {
        0: {
          trapName: 'Causal Confusion',
          whyTempting: 'Both involve fire and fuel.',
          refutation: 'The *upadhi* test is a structural logical refutation of *vyapti*, showing wet fuel is necessary for fire to produce smoke.',
        },
        1: {
          trapName: 'Empirical Falsehood',
          whyTempting: 'None.',
          refutation: 'Forest fires routinely happen on mountains.',
        },
        3: {
          trapName: 'Term Inversion',
          whyTempting: 'Sounds like a positive epistemic term (*upamana*).',
          refutation: 'An *upadhi* in inference is a vitiating extraneous condition that defeats a purported *vyapti*.',
        },
      },
    },
    {
      id: 'log-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Semantic vs. Syntactic Consequence',
      sourceAnchor: 'Standard Metalogic (⊨ vs. ⊢)',
      stem: 'What is the precise difference between the semantic turnstile Γ ⊨ φ and the syntactic turnstile Γ ⊢ φ?',
      options: [
        'They are identical notations with no conceptual difference',
        'Γ ⊨ φ applies only to intuitionistic logic, whereas Γ ⊢ φ applies only to modal logic',
        'Γ ⊨ φ means φ is empirically true in physics, whereas Γ ⊢ φ means φ is false',
        'Γ ⊨ φ means every interpretation/model making all sentences of Γ true also makes φ true, whereas Γ ⊢ φ means there exists a finite formal proof/derivation of φ from Γ using the system’s axioms and inference rules',
      ],
      correctIndex: 3,
      correctExplanation:
        'Double turnstile (⊨) expresses model-theoretic semantic entailment (truth preservation across interpretations); single turnstile (⊢) expresses proof-theoretic syntactic derivability (symbol manipulation via rules). Soundness says ⊢ ⇒ ⊨; Completeness says ⊨ ⇒ ⊢.',
      distractorAnalysis: {
        0: {
          trapName: 'Metalogical Collapse',
          whyTempting: 'For complete systems like FOL, Γ ⊨ φ holds iff Γ ⊢ φ.',
          refutation: 'Extensionally coinciding (in complete logics) does not make the concepts identical—and in second-order logic or PA, they diverge sharply!',
        },
        1: {
          trapName: 'System Restriction Error',
          whyTempting: 'Both symbols appear across many logics.',
          refutation: 'Both syntactic ⊢ and semantic ⊨ are defined for classical, modal, and intuitionistic systems alike.',
        },
        2: {
          trapName: 'Empirical Drift',
          whyTempting: '"Semantic" relates to world/truth.',
          refutation: 'Logical models are mathematical interpretations, not empirical physics tests.',
        },
      },
    },
    {
      id: 'log-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'De Re vs. De Dicto Modality',
      sourceAnchor: 'Quine, "Reference and Modality" (1953); Kripke (1980)',
      stem: 'How do *de dicto* and *de re* readings diverge in "The number of planets is necessarily greater than 7" (given the number of planets is 8)?',
      options: [
        'De dicto ("□(Number of planets > 7)") is FALSE (there could have been 5 planets), whereas De re ("∃x(x = number of planets ∧ □(x > 7))") is TRUE (that very number, 8, is necessarily > 7)',
        'De dicto is true and De re is false',
        'Both readings are false because numbers are contingent physical objects',
        'Both readings mean the exact same thing in modal logic',
      ],
      correctIndex: 0,
      correctExplanation:
        'Quine’s famous puzzle: "9 [or 8] is necessarily > 7" is true of the number itself (*de re*), whereas "Necessarily, the number of planets > 7" applies □ to the whole proposition/dictum (*de dicto*) and is false because astronomy is contingent. Separating non-rigid descriptions from rigid names resolves the puzzle.',
      distractorAnalysis: {
        1: {
          trapName: 'Readings Swapped',
          whyTempting: 'Mixes up the Latin tags.',
          refutation: '*De dicto* ("about the saying/proposition") keeps the description inside □; *de re* ("about the thing") scopes the object outside □.',
        },
        2: {
          trapName: 'Mathematical Contingency Error',
          whyTempting: 'Nominalists question numbers.',
          refutation: 'In standard modal arithmetic, 8 > 7 holds necessarily.',
        },
        3: {
          trapName: 'Scope Blindness',
          whyTempting: 'Ordinary English blurs the two readings.',
          refutation: 'Modal logic explicitly separates □∃x from ∃x□ precisely because they differ in truth value.',
        },
      },
    },
    {
      id: 'log-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Modal Logic: Axiom T, 4, 5',
      sourceAnchor: 'C. I. Lewis (1932); Saul Kripke (1963)',
      stem: 'What does Axiom T (□φ → φ) assert, and which accessibility property of Kripke frames validates it?',
      options: [
        '"If φ is true, then φ is necessary"—validated by empty frames',
        '"If φ is possible, then φ is necessary"—validated by symmetric frames',
        '"If φ is necessary, then φ is actually true"—validated by *reflexive* frames (every world can access itself: wRw)',
        '"If φ is necessary, then necessarily φ is necessary"—validated by transitive frames',
      ],
      correctIndex: 2,
      correctExplanation:
        'If every world w sees itself (reflexivity: wRw), then whatever holds at all worlds accessible from w (□φ) must hold at w itself (φ). Note that in *deontic* logic ("Obligatory φ → φ"), reflexivity fails—hence standard deontic logic KD drops T!',
      distractorAnalysis: {
        0: {
          trapName: 'Necessitarianism',
          whyTempting: 'Swaps antecedent and consequent of T.',
          refutation: 'φ → □φ makes every truth necessary; T is □φ → φ.',
        },
        1: {
          trapName: 'Collapse / B Confusion',
          whyTempting: 'Mentions symmetry.',
          refutation: '◇φ → □φ is modal collapse (triviality), whereas symmetry validates B (φ → □◇φ).',
        },
        3: {
          trapName: 'Axiom 4 Trap',
          whyTempting: 'Another core S4 axiom.',
          refutation: '□φ → □□φ is Axiom 4 (corresponding to transitivity), not T.',
        },
      },
    },
    {
      id: 'log-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Dharmakirti’s Three Types of Valid Hetu',
      sourceAnchor: 'Dharmakirti, Nyayabindu II.11–18',
      stem: 'In Dharmakirti’s classification, which three fundamental grounding relations license a valid *vyapti* between hetu and sadhya?',
      options: [
        'Analogy, Testimony, and Divine Grace',
        'Essential identity (svabhava: "this is a tree because it is an oak"), causal effect-to-cause (karya: "there is fire because there is smoke"), and non-perception (anupalabdhi: "there is no jar here because it is not perceived under perceptual conditions")',
        'Past, Present, and Future',
        'Subject, Predicate, and Copula',
      ],
      correctIndex: 1,
      correctExplanation:
        'To answer Humean-style skepticism about how *vyapti* can be known universally without inspecting all times/places, Dharmakirti restricts valid inferential marks to three grounded necessities: *svabhava* (conceptual/essential inclusion), *karya* (invariable causal dependence of effect on cause), and *anupalabdhi* (non-apprehension of a perceptible object).',
      distractorAnalysis: {
        0: {
          trapName: 'Brahmanical Pramana Import',
          whyTempting: 'Lists other Indian epistemic items.',
          refutation: 'Dharmakirti explicitly rejects testimony and analogy as separate pramanas.',
        },
        2: {
          trapName: 'Temporal Division',
          whyTempting: 'Generic triad.',
          refutation: 'Not Dharmakirti’s threefold *hetu* taxonomy.',
        },
        3: {
          trapName: 'Western Grammar',
          whyTempting: 'Syllogistic parts.',
          refutation: 'Unrelated to Dharmakirti’s *svabhava-karya-anupalabdhi* triad.',
        },
      },
    },
    {
      id: 'log-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Grelling-Nelson & Barber Paradox',
      sourceAnchor: 'Kurt Grelling & Leonard Nelson (1908); Bertrand Russell (1918)',
      stem: 'Why is the famous "Barber Paradox" ("In a village, the barber shaves all and only those villagers who do not shave themselves; who shaves the barber?") NOT a genuine antinomy forcing a revision of classical logic, unlike Russell’s Set Paradox?',
      options: [
        'Because the Barber Paradox simply proves by reductio ad absurdum that *no such village barber can exist* (false assumption), whereas Naive Set Comprehension seemed an indispensable foundational axiom of mathematics/logic',
        'Because barbers are excluded from human villages',
        'Because classical logic allows contradictions about barbers',
        'Because the barber shaves himself on Tuesdays only',
      ],
      correctIndex: 0,
      correctExplanation:
        'A puzzle is merely a *falsidical* reductio if its premise is simply impossible ("There is no such barber" resolves it completely cleanly). Russell’s Paradox was devastating because Naive Set Comprehension was built into Frege’s logical foundations of mathematics.',
      distractorAnalysis: {
        1: {
          trapName: 'Empirical Quibble',
          whyTempting: 'Real barbers can come from neighboring towns.',
          refutation: 'Even with "villager" explicitly stated, the logical lesson is that an existential hypothesis yielding contradiction simply proves ¬∃x.',
        },
        2: {
          trapName: 'Paraconsistent Misapplication',
          whyTempting: 'None.',
          refutation: 'Classical logic rejects the barber’s existence via reductio, never accepting the contradiction.',
        },
        3: {
          trapName: 'Irrelevant Addition',
          whyTempting: 'Temporal indexing.',
          refutation: 'Adding temporal qualifiers changes the puzzle rather than explaining why the original is a mere reductio.',
        },
      },
    },
    {
      id: 'log-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Compactness & Löwenheim-Skolem',
      sourceAnchor: 'Thoralf Skolem (1920); Kurt Gödel (1930); Anatoly Maltsev (1936)',
      stem: 'What does the Compactness Theorem for First-Order Logic state?',
      options: [
        'Every infinite set is countable',
        'Every first-order proof can be written in fewer than ten lines',
        'Only finite sets can be models of first-order theories',
        'A set of first-order sentences Γ has a model (is satisfiable) if and only if every *finite* subset of Γ has a model',
      ],
      correctIndex: 3,
      correctExplanation:
        'Compactness (following directly from Completeness since any syntactic contradiction uses only finitely many premises) guarantees that if every finite subset of Γ is satisfiable, the entire infinite set Γ is satisfiable—leading directly to non-standard models of arithmetic and non-definability of finiteness in FOL.',
      distractorAnalysis: {
        0: {
          trapName: 'Cantor Violation',
          whyTempting: 'Downward Löwenheim-Skolem proves countable submodels exist for countable FOL theories.',
          refutation: 'Cantor’s Theorem proves the real numbers are uncountable; Skolem’s paradox reflects countable *first-order models* of set theory, not uncountability vanishing objectively.',
        },
        1: {
          trapName: 'Proof-Length Misreading',
          whyTempting: '"Compact" sounds short.',
          refutation: 'First-order proofs can be arbitrarily long; compactness reduces infinite satisfiability to finite subsets.',
        },
        2: {
          trapName: 'Trachtenbrot / Infinite Reversal',
          whyTempting: 'Mentions finiteness.',
          refutation: 'By Upward Löwenheim-Skolem, any FOL theory with an infinite model has models of *every* infinite cardinality!',
        },
      },
    },
    {
      id: 'log-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Vagueness: Sorites Paradox',
      sourceAnchor: 'Eubulides of Miletus; Timothy Williamson, Vagueness (1994); Kit Fine (1975)',
      stem: 'How does "Epistemicism" (defended by Timothy Williamson and Roy Sorensen) resolve the Sorites Paradox ("1 grain isn’t a heap; adding 1 grain never makes a heap; therefore 1,000,000 grains isn’t a heap")?',
      options: [
        'It replaces classical true/false with a continuous infinity of degrees of truth between 0 and 1',
        'It preserves classical bivalence and logic completely by claiming there actually IS a sharp, exact cutoff grain number separating non-heaps from heaps, though humans are constitutionally *ignorant* of where that exact boundary lies',
        'It denies that any heaps exist anywhere in reality (nihilism)',
        'It asserts the inductive step is both true and false simultaneously',
      ],
      correctIndex: 1,
      correctExplanation:
        'Epistemicism bites the bullet to save classical logic: one specific grain count n is the exact sharp cutoff (making the Sorites inductive premise false at n), yet small shifts in speaker usage make that boundary unknowable ("margin for error").',
      distractorAnalysis: {
        0: {
          trapName: 'Fuzzy / Degree Theory Trap',
          whyTempting: 'Zadeh/Machina’s degree theory is another famous Sorites solution.',
          refutation: 'Epistemicism strictly defends two-valued classical logic against fuzzy truth values.',
        },
        2: {
          trapName: 'Unger Nihilism Trap',
          whyTempting: 'Peter Unger’s 1979 nihilism denies heaps exist.',
          refutation: 'Williamson affirms heaps exist.',
        },
        3: {
          trapName: 'Dialetheist Solution Trap',
          whyTempting: 'Graham Priest’s dialetheic Sorites solution.',
          refutation: 'Epistemicism rejects dialetheism completely.',
        },
      },
    },

    // ADVANCED (Q26 - Q38)
    {
      id: 'log-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Gödel’s First Incompleteness Theorem',
      sourceAnchor: 'Kurt Gödel, "On Formally Undecidable Propositions..." (1931); J. B. Rosser (1936)',
      stem: 'What exact property must a consistent formal system S satisfy for Gödel’s First Incompleteness Theorem (with Rosser’s improvement) to apply?',
      options: [
        'S must be formulated exclusively in English prose',
        'S must contain infinitely many contradictory axioms',
        'S must be purely propositional logic with no quantifiers',
        'S must be recursively (effectively) axiomatizable and strong enough to represent elementary arithmetic (e.g., Robinson Arithmetic Q / Peano Arithmetic)',
      ],
      correctIndex: 3,
      correctExplanation:
        'The theorem requires (1) consistency, (2) effective/computable recognizability of axioms and proofs (recursively enumerable theorems—note "True Arithmetic" Th(N) is complete, simply NOT recursively axiomatizable!), and (3) sufficient arithmetical expressiveness (Q or PA).',
      distractorAnalysis: {
        0: {
          trapName: 'Informal Misconception',
          whyTempting: 'English is informal.',
          refutation: 'Incompleteness is proved specifically for *formal* recursive axiomatic systems.',
        },
        1: {
          trapName: 'Consistency Violation',
          whyTempting: 'Inconsistent classical systems prove everything (complete via explosion!).',
          refutation: 'The theorem explicitly presupposes *consistency*.',
        },
        2: {
          trapName: 'Propositional Counterexample',
          whyTempting: 'Propositional logic is simpler.',
          refutation: 'Classical propositional logic IS consistent, recursive, complete, and decidable—it lacks arithmetic.',
        },
      },
    },
    {
      id: 'log-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Gödel’s Second Incompleteness Theorem',
      sourceAnchor: 'Kurt Gödel (1931, Theorem XI)',
      stem: 'What does Gödel’s Second Incompleteness Theorem prove about a consistent, recursively axiomatizable arithmetical theory S (like Peano Arithmetic or ZFC)?',
      options: [
        'S can easily prove its own consistency internally without extra assumptions',
        'S cannot prove the arithmetized statement Con(S) expressing its own consistency—meaning any consistency proof for S must appeal to stronger principles outside S',
        'ZFC is definitely inconsistent',
        'No human mathematician can ever have reason to believe arithmetic is consistent',
      ],
      correctIndex: 1,
      correctExplanation:
        'By formalizing the proof of the First Incompleteness Theorem *inside* S ("If S is consistent, then S ⊬ G", i.e., Con(S) → G), if S could prove Con(S), S would deduce G by Modus Ponens—contradicting the First Theorem! Hence S ⊬ Con(S).',
      distractorAnalysis: {
        0: {
          trapName: 'Opposite Claim',
          whyTempting: 'Hilbert’s finitistic goal.',
          refutation: 'Directly refuted by Gödel’s Second Incompleteness Theorem.',
        },
        2: {
          trapName: 'Skeptical Leap',
          whyTempting: 'Inability to prove own consistency sounds alarming.',
          refutation: 'Inability to prove Con(ZFC) inside ZFC does not mean ZFC is inconsistent; Gentzen proved Con(PA) using transfinite induction up to ε_0 outside PA.',
        },
        3: {
          trapName: 'Human-Mind Overstatement',
          whyTempting: 'Popular exaggeration.',
          refutation: 'Mathematicians routinely trust PA’s consistency via Gentzen’s proof and model-theoretic soundness.',
        },
      },
    },
    {
      id: 'log-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Church-Turing Undecidability',
      sourceAnchor: 'Alonzo Church, "A Note on the Entscheidungsproblem" (1936); Alan Turing (1936)',
      stem: 'How does Alan Turing’s 1936 paper resolve Hilbert’s *Entscheidungsproblem* (whether an algorithm exists to decide for any first-order sentence whether it is logically valid)?',
      options: [
        'Negatively: by showing the Halting Problem for Turing machines is uncomputable, and reducing the Halting Problem to first-order logical validity—proving NO general decision algorithm exists for FOL',
        'Positively: by writing a universal truth-table algorithm that decides all first-order formulas',
        'By proving Turing machines can solve uncomputable problems using oracle randomness',
        'By proving propositional logic is undecidable',
      ],
      correctIndex: 0,
      correctExplanation:
        'For any Turing machine M and input w, Turing constructs a first-order sentence φ_{M,w} that is logically valid if and only if M halts on w. Since no Turing machine can decide halting in general, no algorithm can decide general FOL validity (even though FOL is complete!).',
      distractorAnalysis: {
        1: {
          trapName: 'Propositional Confusion',
          whyTempting: 'Truth tables DO decide propositional logic.',
          refutation: 'Truth tables fail for quantified FOL over infinite domains, and Turing’s answer to the Entscheidungsproblem is strictly *negative*.',
        },
        2: {
          trapName: 'Hypercomputation Misreading',
          whyTempting: 'Turing later introduced oracle machines in 1939.',
          refutation: 'Standard Turing machines cannot solve their own halting problem.',
        },
        3: {
          trapName: 'Wrong Logic',
          whyTempting: 'Propositional SAT is NP-complete (hard, not undecidable).',
          refutation: 'Propositional validity is completely decidable via finite truth tables.',
        },
      },
    },
    {
      id: 'log-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Kripke Modal Systems: S4 vs. S5',
      sourceAnchor: 'Saul Kripke (1963); Hughes & Cresswell, A New Introduction to Modal Logic (1996)',
      stem: 'Which characteristic modal formula is valid in system S5 (equivalence accessibility) yet NOT valid in system S4 (reflexive and transitive accessibility)?',
      options: [
        '□p → p (Axiom T)',
        '□p → □□p (Axiom 4)',
        '◇p → □◇p (Axiom 5: whatever is possibly true is necessarily possibly true)',
        '□(p → q) → (□p → □q) (Axiom K)',
      ],
      correctIndex: 2,
      correctExplanation:
        'Axiom 5 (◇p → □◇p, equivalent to B + 4 under reflexivity) requires symmetric (or Euclidean) accessibility, which holds in S5 but fails in non-symmetric transitive S4 frames (where w1 sees w2, w2 has p, yet w1 also sees dead-end w3 which cannot see w2—making ◇p false at w3, so □◇p fails at w1!).',
      distractorAnalysis: {
        0: {
          trapName: 'Shared Base Axiom T',
          whyTempting: 'T is in S5.',
          refutation: 'T holds in both S4 and S5 (and in T itself).',
        },
        1: {
          trapName: 'Shared Axiom 4',
          whyTempting: '4 defines S4.',
          refutation: 'Axiom 4 holds in *both* S4 and S5.',
        },
        3: {
          trapName: 'Universal Normal Axiom K',
          whyTempting: 'K holds in S5.',
          refutation: 'Axiom K holds in *every* normal modal logic (K, T, B, S4, S5).',
        },
      },
    },
    {
      id: 'log-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Barcan Formula & Varying Domains',
      sourceAnchor: 'Ruth Barcan Marcus (1946); Saul Kripke (1963)',
      stem: 'In quantified modal logic with Kripke semantics, when does the Barcan Formula (◇∃x Fx → ∃x ◇Fx) FAIL to be valid?',
      options: [
        'Whenever every object exists necessarily',
        'In constant-domain models where every world shares the exact same individuals',
        'In classical propositional logic',
        'In *varying-domain* models where a merely possible world v accessible from actual world w contains a new individual (like a possible unactualized sibling) that does NOT exist in w’s domain',
      ],
      correctIndex: 3,
      correctExplanation:
        'In a varying-domain Kripke frame where w can access an expanded world v containing an F that doesn’t exist in w, ◇∃x Fx is true at w (v has an F), yet ∃x ◇Fx is false at w (none of *w’s* existing objects is F in v)—showing how varying-domain actualism blocks the Barcan Formula.',
      distractorAnalysis: {
        0: {
          trapName: 'Necessitism Reversal',
          whyTempting: 'Williamson defends necessitism.',
          refutation: 'If every object exists necessarily, domains cannot expand, so the Barcan Formula holds.',
        },
        1: {
          trapName: 'Constant Domain Reversal',
          whyTempting: 'Constant domains relate directly to Barcan.',
          refutation: 'Constant-domain models *validate* both the Barcan Formula and its converse!',
        },
        2: {
          trapName: 'Syntax Error',
          whyTempting: 'None.',
          refutation: 'Propositional logic has neither quantifiers nor modal operators.',
        },
      },
    },
    {
      id: 'log-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Intuitionistic Logic (BHK Interpretation)',
      sourceAnchor: 'L. E. J. Brouwer; Arend Heyting (1930)',
      stem: 'Under the Brouwer-Heyting-Kolmogorov (BHK) constructive interpretation of intuitionistic logic, what justifies asserting P ∨ Q, and why does this block general acceptance of P ∨ ¬P (Excluded Middle)?',
      options: [
        'Asserting P ∨ Q requires possessing either a constructive proof of P OR a constructive proof of Q; since for an unsolved conjecture (like Goldbach’s) we possess neither a proof nor a refutation, we cannot constructively assert P ∨ ¬P',
        'Intuitionistic logic defines truth as empirical polling of mathematicians',
        'Intuitionism forbids the use of Modus Ponens',
        'Intuitionism proves that ¬(P ∨ ¬P) is a theorem',
      ],
      correctIndex: 0,
      correctExplanation:
        'BHK reads logical connectives as constructions/proofs: a proof of A ∨ B must hand you a proof of A or a proof of B (disjunction property). Without an omniscient solver for every unsolved problem, LEM fails as a general constructive principle, along with Double Negation Elimination (¬¬P → P).',
      distractorAnalysis: {
        1: {
          trapName: 'Sociologism Error',
          whyTempting: 'None.',
          refutation: 'Constructive proof is strict mathematical procedure, not opinion polling.',
        },
        2: {
          trapName: 'Inference Error',
          whyTempting: 'Intuitionism restricts classical rules.',
          refutation: 'Modus Ponens is fully valid in intuitionistic logic (a proof of P→Q transforms a proof of P into a proof of Q).',
        },
        3: {
          trapName: 'Negation-of-LEM Trap',
          whyTempting: 'Sounds like rejecting LEM.',
          refutation: '¬(P ∨ ¬P) is actually *refutable* (false!) in intuitionistic logic, because ¬¬(P ∨ ¬P) is intuitionistically provable!',
        },
      },
    },
    {
      id: 'log-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Kripke’s Fixed-Point Theory of Truth',
      sourceAnchor: 'Saul Kripke, "Outline of a Theory of Truth" (Journal of Philosophy, 1975)',
      stem: 'How does Saul Kripke’s 1975 theory of truth avoid Tarski’s hierarchy of typed metalanguages ("Tr_1, Tr_2, ...") while accommodating ordinary contingent truth attributions (like Dean’s and Nixon’s cross-referencing assertions)?',
      options: [
        'By declaring all true sentences false at odd stages',
        'By building the extension and anti-extension of a single untyped truth predicate Tr(x) iteratively upward from grounded non-semantic facts using 3-valued Strong Kleene logic until reaching a *fixed point*, leaving ungrounded Liar-like sentences in a truth-value gap (neither true nor false)',
        'By prohibiting sentences from referring to other sentences',
        'By endorsing dialetheism so the Liar is both true and false',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kripke starts with Tr empty at stage 0, adds true/false sentences stage by stage via Strong Kleene valuation (preserving monotonicity), and guarantees by Knaster-Tarski fixed-point mathematics that a fixed point exists where Tr captures grounded empirical claims and cross-references—while ungrounded Liars stay gappy.',
      distractorAnalysis: {
        0: {
          trapName: 'Revision Theory Confusion',
          whyTempting: 'Gupta & Belnap’s Revision Theory of Truth tracks oscillating truth values across stages.',
          refutation: 'In Kripke’s monotone fixed-point construction, sentences never flip from true to false across stages.',
        },
        2: {
          trapName: 'Tarskian Ban',
          whyTempting: 'That is Tarski’s strict object/meta separation.',
          refutation: 'Kripke explicitly motivates his paper with Nixon/Dean cross-references that Tarski’s rigid typing cannot handle.',
        },
        3: {
          trapName: 'Glut vs. Gap Confusion',
          whyTempting: 'LP uses a 3-valued logic too.',
          refutation: 'Kripke’s 1975 Strong Kleene construction uses a truth-value *gap* (paracomplete), whereas Priest’s LP uses a *glut* (paraconsistent).',
        },
      },
    },
    {
      id: 'log-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Nagarjuna’s Catuskoti (Tetralemma)',
      sourceAnchor: 'Nagarjuna, Mulamadhyamakakarika 18.8 & 22.11; Jay Garfield & Graham Priest',
      stem: 'In Madhyamaka logic, how does Nagarjuna deploy the *catuskoti* (tetralemma: P, ¬P, both P and ¬P, neither P nor ¬P) regarding ultimate reality or the Tathagata’s post-mortem state?',
      options: [
        'He argues the four corners prove classical Modus Ponens is false',
        'He affirms all four corners simultaneously as eternal Platonic axioms',
        'He negates all four corners ("not existent, not non-existent, not both, not neither") to expose that the presupposition of an intrinsically existing subject (*svabhava*) renders every ontological predication inapplicable',
        'He uses the tetralemma solely to classify Aristotelian syllogisms',
      ],
      correctIndex: 2,
      correctExplanation:
        'In MMK 22.11 ("Empty, non-empty, both, or neither—these should not be declared"), Nagarjuna rejects all four logical options (*prasajya* non-committal negation) because the question presupposes an essence-bearing Tathagata, like asking whether a barren woman’s son is tall, short, both, or neither.',
      distractorAnalysis: {
        0: {
          trapName: 'Western Rule Attack',
          whyTempting: 'Dialetheist scholars (Priest, Garfield) model the fourfold negation using FDE/non-classical tools.',
          refutation: 'Nagarjuna never attacks everyday conventional modus ponens.',
        },
        1: {
          trapName: 'Positive Affirmation Error',
          whyTempting: 'Positive tetralemmas exist in pedagogical verses like MMK 18.8.',
          refutation: 'For ultimate claims about intrinsic existence or the Tathagata after death, Nagarjuna famously *negates* all four corners.',
        },
        3: {
          trapName: 'Anachronism',
          whyTempting: 'Four categorical forms A/E/I/O.',
          refutation: 'Unrelated to Aristotle’s four categorical forms.',
        },
      },
    },
    {
      id: 'log-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Lindström’s Theorem',
      sourceAnchor: 'Per Lindström, "On Extensions of Elementary Logic" (Theoria, 1969)',
      stem: 'What foundational uniqueness result does Lindström’s Theorem prove about First-Order Logic (FOL)?',
      options: [
        'FOL is the *strongest* (maximally expressive) logic that simultaneously satisfies both the Compactness Theorem and the Downward Löwenheim-Skolem Theorem',
        'FOL is the only logic capable of expressing finite numbers',
        'FOL is strictly weaker than propositional logic',
        'Second-order logic satisfies both Compactness and Löwenheim-Skolem',
      ],
      correctIndex: 0,
      correctExplanation:
        'Lindström (1969) characterized classical FOL abstractly: any regular logic strictly more expressive than FOL (such as Second-Order Logic, or FOL + "there exist infinitely many") MUST forfeit either Compactness or Downward Löwenheim-Skolem.',
      distractorAnalysis: {
        1: {
          trapName: 'Expressiveness Misstatement',
          whyTempting: 'FOL can express any specific finite cardinality.',
          refutation: 'SOL and infinitary logics also express finite numbers; Lindström’s theorem is about maximal expressiveness *under* Compactness + Löwenheim-Skolem.',
        },
        2: {
          trapName: 'Strength Reversal',
          whyTempting: 'None.',
          refutation: 'FOL strictly extends propositional logic.',
        },
        3: {
          trapName: 'SOL Falsehood',
          whyTempting: 'SOL is famous for categoricity.',
          refutation: 'Under standard (full) semantics, Second-Order Logic violates BOTH Compactness and Löwenheim-Skolem (and Completeness!).',
        },
      },
    },
    {
      id: 'log-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Frege’s Puzzle & Millianism',
      sourceAnchor: 'Gottlob Frege, "Über Sinn und Bedeutung" (1892)',
      stem: 'Why did Gottlob Frege introduce the distinction between *Sinn* (sense/mode of presentation) and *Bedeutung* (reference/denotation)?',
      options: [
        'To show that all sentences refer to mental images inside the speaker’s brain',
        'To prove that proper names never refer to physical planets',
        'To defend Russell’s Paradox inside Basic Law V',
        'To explain how "Hesperus = Phosphorus" can be cognitively informative (extending knowledge) whereas "Hesperus = Hesperus" is trivial, even though both names refer to the exact same object (Venus)',
      ],
      correctIndex: 3,
      correctExplanation:
        'If a name’s semantic contribution were exhausted by its referent (naive Millianism), "Hesperus = Phosphorus" and "Hesperus = Hesperus" would express the identical trivial proposition. Frege posits distinct *Sinne* (evening star vs. morning star) to account for cognitive significance and opaque attitude contexts ("Lois believes Clark ≠ Superman").',
      distractorAnalysis: {
        0: {
          trapName: 'Psychologism Trap',
          whyTempting: 'Confuses *Sinn* with *Vorstellung* (mental idea).',
          refutation: 'Frege strictly distinguishes objective, publicly graspable *Sinn* from private subjective mental images (*Vorstellungen*).',
        },
        1: {
          trapName: 'Anti-Referential Error',
          whyTempting: 'Focuses on *Sinn*.',
          refutation: 'Frege explicitly affirms both names share the same actual *Bedeutung* (the planet Venus).',
        },
        2: {
          trapName: 'Chronological Confusion',
          whyTempting: 'Frege wrote Grundgesetze right after.',
          refutation: 'Sense vs. Reference (1892) solves cognitive informativeness and belief reports, unrelated to rescuing Basic Law V.',
        },
      },
    },
    {
      id: 'log-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Lewis Carroll’s "What the Tortoise Said to Achilles"',
      sourceAnchor: 'Lewis Carroll, Mind (1895)',
      stem: 'What foundational metalogical lesson does Lewis Carroll’s dialogue "What the Tortoise Said to Achilles" demonstrate?',
      options: [
        'Zeno proved Achilles can never overtake the Tortoise in Euclidean space',
        'Rules of inference (like Modus Ponens) cannot all be turned into extra object-level *premises* ("If P and P→Q, then Q") without generating an infinite regress—a deductive system must possess primitive *rules of action/inference* alongside premises',
        'Modus Ponens is invalid unless written in Greek',
        'All deductive logic reduces to empirical psychology',
      ],
      correctIndex: 1,
      correctExplanation:
        'When the Tortoise accepts A and A→B yet asks Achilles to write the conditional rule "(A ∧ (A→B)) → B" as Premise C, the Tortoise still refuses to accept Z until Premise D ("If A, A→B, C, then Z") is added—ad infinitum. Rules of inference must operate *on* premises, not merely sit *among* them.',
      distractorAnalysis: {
        0: {
          trapName: 'Zeno Conflation',
          whyTempting: 'Carroll deliberately reuses Zeno’s characters.',
          refutation: 'Carroll’s 1895 puzzle is about *Modus Ponens regress*, not physical motion.',
        },
        2: {
          trapName: 'Absurdity',
          whyTempting: 'None.',
          refutation: 'Modus Ponens is valid precisely as an inference rule.',
        },
        3: {
          trapName: 'Psychologism',
          whyTempting: 'None.',
          refutation: 'Carroll’s lesson is structural/proof-theoretic (premises vs. inference rules), later central to Brandom and Sellars.',
        },
      },
    },
    {
      id: 'log-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Supervaluationism vs. Many-Valued Logic',
      sourceAnchor: 'Bas van Fraassen (1966); Kit Fine, "Vagueness, Truth and Logic" (1975)',
      stem: 'How does Kit Fine’s Supervaluationism treat "Tim is bald OR Tim is not bald" (P ∨ ¬P) for a borderline-bald man Tim, and why is this an advantage over simple 3-valued Kleene logic?',
      options: [
        'It assigns degree 0.5 to P ∨ ¬P just like Kleene logic',
        'It declares "Tim is bald ∧ Tim is not bald" true on every sharpening',
        'It evaluates "Tim is bald ∨ Tim is not bald" as *supertrue* (true on every admissible classical sharpening/precisification of "bald") even though neither disjunct is supertrue—preserving classical tautologies like Excluded Middle and Non-Contradiction',
        'It denies that any man can ever be clearly bald',
      ],
      correctIndex: 2,
      correctExplanation:
        'In 3-valued Strong Kleene logic, if P is 1/2 (borderline), then P ∨ ¬P is also 1/2—losing Excluded Middle! Supervaluationism defines "supertruth" as truth across all admissible classical *precisifications*: every sharp cutoff makes either "bald" or "not bald" true, so P ∨ ¬P is supertrue even though neither P nor ¬P is supertrue ("non-truth-functional disjunction").',
      distractorAnalysis: {
        0: {
          trapName: 'Kleene Equivalence Error',
          whyTempting: 'Both address truth-value gaps.',
          refutation: 'That is precisely the flaw of truth-functional Kleene/Łukasiewicz logics that non-truth-functional supervaluationism avoids.',
        },
        1: {
          trapName: 'Dialetheism Confusion',
          whyTempting: 'Deals with borderline contradictions.',
          refutation: 'P ∧ ¬P is *superfalse* (false on every admissible precisification), preserving the Law of Non-Contradiction.',
        },
        3: {
          trapName: 'Skeptical Absurdity',
          whyTempting: 'None.',
          refutation: 'Supervaluationism preserves clear positive and negative cases alongside borderline gaps.',
        },
      },
    },
    {
      id: 'log-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Substructural & Relevance Logic',
      sourceAnchor: 'Alan Ross Anderson & Nuel Belnap, Entailment (1975)',
      stem: 'Which structural rule or inference does Relevance Logic (e.g., R or E) specifically reject to block the "paradoxes of strict/material implication" (such as P ⊢ Q → P, or A ∧ ¬A ⊢ B)?',
      options: [
        'Weakening / Monotonicity (adding arbitrary irrelevant hypotheses) and Disjunctive Syllogism in its unrestricted classical form—demanding a genuine topical/variable-sharing relevance connection between premises and conclusion',
        'Modus Ponens',
        'Conjunction Elimination (A ∧ B ⊢ A)',
        'Identity (A ⊢ A)',
      ],
      correctIndex: 0,
      correctExplanation:
        'Classical and C. I. Lewis’s S4/S5 systems validate "anything entails a tautology" (P ⊢ Q ∨ ¬Q) and "a contradiction entails anything" (A ∧ ¬A ⊢ B). Relevance logic enforces the Variable-Sharing Property (A ⊢_R B implies A and B share a propositional variable), blocking weakening-based irrelevancies and Lewis’s DS step.',
      distractorAnalysis: {
        1: {
          trapName: 'Core Rule Error',
          whyTempting: 'Curry’s paradox pressures MP in some weak logics.',
          refutation: 'Standard Anderson-Belnap relevance logics R and E keep Modus Ponens.',
        },
        2: {
          trapName: 'Too Extreme',
          whyTempting: 'None.',
          refutation: 'Conjunction elimination preserves relevance (A appears in A ∧ B) and stays valid.',
        },
        3: {
          trapName: 'Reflexivity Error',
          whyTempting: 'None.',
          refutation: 'A ⊢ A obviously shares A and is valid in every relevance logic.',
        },
      },
    },

    // EXPERT (Q39 - Q50)
    {
      id: 'log-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Priest’s Logic of Paradox (LP)',
      sourceAnchor: 'Graham Priest, "The Logic of Paradox" (Journal of Philosophical Logic, 1979)',
      stem: 'In Graham Priest’s three-valued paraconsistent Logic of Paradox (LP), how is semantic validity defined, and why does Modus Ponens (strictly speaking, for the material conditional A → B ≡ ¬A ∨ B) FAIL in LP?',
      options: [
        'LP rejects ¬(A ∧ ¬A) as a theorem while accepting Explosion',
        'LP has no designated values at all',
        'Validity preserves *designation* ({True, Both}), and when A has value Both ("true and false") while B is strictly False, A is designated and ¬A ∨ B is designated, yet B is undesignated—so both Disjunctive Syllogism and material Modus Ponens fail in LP (prompting Priest to introduce a separate detachable conditional)',
        'LP assigns every sentence the value False',
      ],
      correctIndex: 2,
      correctExplanation:
        'A subtle and crucial metalogical point: in pure LP, ¬A ∨ B (material conditional) fails Modus Ponens precisely when A = Both and B = False, because ¬A = Both makes ¬A ∨ B = Both (designated!), while B = False is undesignated! Notice LP actually retains all classical tautologies (including LEM and LNC!)—what fails is Explosion and DS/material MP.',
      distractorAnalysis: {
        0: {
          trapName: 'Paraconsistent Definition Inverted',
          whyTempting: 'Thinks paraconsistent means rejecting LNC.',
          refutation: 'By definition, paraconsistent logic rejects *Explosion*, NOT necessarily the Law of Non-Contradiction—in fact ¬(A ∧ ¬A) IS valid in LP!',
        },
        1: {
          trapName: 'Empty Designation Nonsense',
          whyTempting: 'None.',
          refutation: 'LP’s designated values are specifically {True, Both}.',
        },
        3: {
          trapName: 'Nihilistic Absurdity',
          whyTempting: 'None.',
          refutation: 'LP preserves classical truth and falsity alongside the glut value Both.',
        },
      },
    },
    {
      id: 'log-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Curry’s Paradox',
      sourceAnchor: 'Haskell Curry, "The Inconsistency of Certain Formal Logics" (JSL, 1942)',
      stem: 'Why does Curry’s Paradox pose a deeper threat to naive truth theory and naive set comprehension than the Liar Paradox or Russell’s Paradox?',
      options: [
        'Because Curry constructs a sentence ("If this sentence is true, then 0 = 1") using ONLY Modus Ponens and Contraction/Conditional Proof—with ZERO negation—proving triviality (0 = 1) even inside paraconsistent logics that restrict negation or Explosion',
        'Because Curry’s Paradox requires transfinite ordinals beyond ω_1',
        'Because Curry’s Paradox proves 0 = 1 in ZFC set theory',
        'Because Curry’s Paradox depends entirely on rejecting Modus Ponens in arithmetic',
      ],
      correctIndex: 0,
      correctExplanation:
        'Let C be "If C is true, then ⊥" (where ⊥ is any absurdity like 0=1). Assume C: then by T-schema/comprehension, "If C is true, then ⊥", so by MP, ⊥! Discharge the assumption by Conditional Proof (incorporating Contraction): "If C, then ⊥"—which IS C itself! Now C is proved unconditionally, and one final MP gives ⊥—without ever using negation!',
      distractorAnalysis: {
        1: {
          trapName: 'Ordinal Confusion (Burali-Forti)',
          whyTempting: 'Burali-Forti paradox uses ordinals.',
          refutation: 'Curry’s Paradox uses purely elementary propositional conditional structure.',
        },
        2: {
          trapName: 'ZFC Falsehood',
          whyTempting: 'ZFC blocks Russell’s paradox.',
          refutation: 'ZFC restricts naive comprehension (Separation), blocking Curry’s set version too.',
        },
        3: {
          trapName: 'Circularity',
          whyTempting: 'None.',
          refutation: 'Arithmetic doesn’t reject MP; Curry forces naive truth/set theorists to reject either naive T-schema, Conditional Proof/Contraction (substructural non-contractive logic), or MP.',
        },
      },
    },
    {
      id: 'log-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Jaina Syadvada (Saptabhangi)',
      sourceAnchor: 'Mallavadin; Kundakunda; Vidyanandi; Graham Priest & Jonardon Ganeri',
      stem: 'In Jaina sevenfold predication (*saptabhangi* / *syadvada*), what is the fourth truth-value/predicate *avaktavya* ("inexpressible" / "unspeakable"), and how does it generate seven combinations?',
      options: [
        'Avaktavya means absolute mystical silence condemning all human language as false',
        'Avaktavya occurs when both affirmation (syad asti) and denial (syad nasti) apply *simultaneously* from a unified standpoint without sequential qualification—combining with asti and nasti in non-empty subsets of {+, -, avaktavya} to yield exactly 2^3 - 1 = 7 modalized predications',
        'It means contradictions are impossible in any perspective',
        'It counts seven distinct physical elements in Jaina atomism',
      ],
      correctIndex: 1,
      correctExplanation:
        'Given the three basic values—(1) *syad asti* (in some respect is), (2) *syad nasti* (in some respect is not), and (3) *syad avaktavyam* (simultaneously both, hence inexpressible in a single univocal breath)—taking all 7 non-empty combinations generates the canonical *saptabhangi* (1, 2, 1&2 sequentially, 3, 1&3, 2&3, 1&2&3), formalizable via multi-valued or standpoint-indexed modal semantics.',
      distractorAnalysis: {
        0: {
          trapName: 'Ineffability Exaggeration',
          whyTempting: '"Inexpressible" sounds like mystical anti-rationalism.',
          refutation: 'Jaina *anekantavada* is sharply analytical and realist, using *syat* ("in a certain respect/standpoint") to preserve partial literal truth.',
        },
        2: {
          trapName: 'Mono-Perspective Reduction',
          whyTempting: 'Classical bivalence denies simultaneous truth/falsity.',
          refutation: 'Jaina logic recognizes *avaktavya* specifically when opposing respects coincide simultaneously.',
        },
        3: {
          trapName: 'Ontology Mix-Up',
          whyTempting: 'Jaina philosophy has *tattvas* (7 or 9).',
          refutation: '*Saptabhangi* is strictly the 7-fold logical predication calculus, not the 7 metaphysical *tattvas*.',
        },
      },
    },
    {
      id: 'log-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Navya-Nyaya Negation & Avacchedaka',
      sourceAnchor: 'Gangesha, Tattvacintamani; B. K. Matilal, The Navya-Nyaya Doctrine of Negation (1968)',
      stem: 'Why does Navya-Nyaya insist on specifying both the *pratiyogin* (counterpositive) and its *avacchedaka* (limitor) when analyzing negative facts like "There is no pot on the floor"?',
      options: [
        'Because Navya-Nyaya treats every sentence as a universal quantifier without constants',
        'Because Navya-Nyaya denies that negative statements can ever be true',
        'Because *avacchedaka* means "platonic eternal form outside spacetime"',
        'Because absence (*abhava*) is always relational ("absence of X *under the limitor X-ness* via relation R"): without specifying the limitor (*potness*) and limiting relation (*contact/samyoga*), one could wrongly infer a pot is absent merely because it doesn’t *inhere* (*samavaya*) in the floor, or deny an elephant is on the floor just because a tiny mouse is absent',
      ],
      correctIndex: 3,
      correctExplanation:
        'Navya-Nyaya solves intensional puzzles of absence (like "The pot is absent here by *inherence*, even though present by *contact*") by indexing every absence to (1) its counterpositive (*pratiyogin*: pot), (2) the counterpositive’s limiting property (*pratiyogitavacchedaka-dharma*: potness), and (3) the limiting relation (*pratiyogitavacchedaka-sambandha*: contact vs. inherence).',
      distractorAnalysis: {
        0: {
          trapName: 'FOL Over-Assimilation',
          whyTempting: 'Matilal compares Navya-Nyaya to predicate logic.',
          refutation: 'Navya-Nyaya is a quantifier-free term/property-relational logic of *avacchedakas* and *nirupitas*, structurally distinct from Fregean quantifiers.',
        },
        1: {
          trapName: 'Prabhakara Mimamsa Attribution',
          whyTempting: 'Prabhakara Mimamsa *did* deny independent negative facts (*abhava*).',
          refutation: 'Nyaya-Vaisheshika famously defends *abhava* as a genuine seventh *padartha* (ontological category)!',
        },
        2: {
          trapName: 'Platonist Misreading',
          whyTempting: 'Navya-Nyaya uses abstract properties (*dharma*).',
          refutation: 'An *avacchedaka* is a formal specifying/delimiting property or relation in a relational state of affairs, not a transcendent Platonic Form.',
        },
      },
    },
    {
      id: 'log-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Gangesha’s Five Preliminary Definitions of Vyapti',
      sourceAnchor: 'Gangesha, Tattvacintamani (Vyaptipanchaka)',
      stem: 'Why does Gangesha reject all five preliminary definitions (*Vyaptipanchaka*) of invariable concomitance (*vyapti*, e.g., "non-occurrence of the hetu in the locus of absence of the sadhya") before giving his *Siddhantalakshana*?',
      options: [
        'Because Gangesha rejected inference as a pramana altogether',
        'Because smoke never co-occurs with fire in kitchens',
        'Because they fail on *kevalanvayi* ("universally present") targets like "knowable" or "nameable", which have *no* locus of absence anywhere in the universe—making "absence of sadhya" empty/uninstantiated!',
        'Because Indian logic rejects universal affirmatives',
      ],
      correctIndex: 2,
      correctExplanation:
        'Consider "The pot is nameable, because it is knowable." In Nyaya ontology, *everything* is knowable and *everything* is nameable (*kevalanvayi*). Any definition of *vyapti* formulated negatively via "locus of absence of sadhya" (*sadhyabhavavat*) breaks down because "absence of nameability" is unexemplified (*aprasiddha*)!',
      distractorAnalysis: {
        0: {
          trapName: 'Charvaka Misattribution',
          whyTempting: 'Charvaka materialism rejected inference (*anumana*).',
          refutation: 'Gangesha is the supreme master of Nyaya *anumana* analysis.',
        },
        1: {
          trapName: 'Factual Absurdity',
          whyTempting: 'None.',
          refutation: 'Kitchens are the textbook *sapaksha* in every Indian logic treatise.',
        },
        3: {
          trapName: 'Syntax Distortion',
          whyTempting: 'None.',
          refutation: 'Gangesha aims specifically to formulate a defect-free definition of universal *vyapti* covering *kevalanvayi* cases.',
        },
      },
    },
    {
      id: 'log-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Löb’s Theorem (Provability Logic)',
      sourceAnchor: 'Martin Löb (1955); George Boolos, The Logic of Provability (1993)',
      stem: 'What counterintuitive metalogical result does Löb’s Theorem prove for Peano Arithmetic (using □φ to mean "φ is provable in PA")?',
      options: [
        'PA proves that every statement is provable',
        'If PA proves (□φ → φ), then PA already proves φ itself—meaning PA can prove its own soundness for φ ONLY when φ is already a theorem (blocking naive truth-reflection for unproved sentences)',
        'PA proves its own consistency via □⊥ → ⊥',
        'Modal system S5 is the exact provability logic of PA',
      ],
      correctIndex: 1,
      correctExplanation:
        'Answering Leon Henkin’s question ("If S asserts ’I am provable’, is S provable?"), Löb proved: PA ⊢ (□φ → φ) implies PA ⊢ φ! Taking φ = ⊥ recovers Gödel’s 2nd Incompleteness (if PA ⊢ ¬□⊥, i.e., □⊥ → ⊥, then PA ⊢ ⊥!). Hence PA’s provability logic is GL (Gödel-Löb), NOT S4 or S5 because Axiom T (□φ → φ) fails as a general axiom!',
      distractorAnalysis: {
        0: {
          trapName: 'Trivialism Error',
          whyTempting: 'Misreads the implication.',
          refutation: 'PA ⊢ (□φ → φ) holds *only* for φ already provable in PA, not all φ.',
        },
        2: {
          trapName: 'Second Incompleteness Violation',
          whyTempting: '□⊥ → ⊥ is ¬□⊥ (consistency).',
          refutation: 'By Löb’s Theorem, PA proves □⊥ → ⊥ *only* if PA is inconsistent (PA ⊢ ⊥)!',
        },
        3: {
          trapName: 'Wrong Modal System',
          whyTempting: 'S4/S5 are common modal logics.',
          refutation: 'Robert Solovay (1976) proved the provability logic of PA is specifically GL (Axiom □(□φ → φ) → □φ), which is transitive and irreflexive/converse-well-founded—violating T (hence neither S4 nor S5).',
        },
      },
    },
    {
      id: 'log-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Tennenbaum’s Theorem & Non-Standard Models',
      sourceAnchor: 'Stanley Tennenbaum (1959); Thoralf Skolem (1934)',
      stem: 'What does Tennenbaum’s Theorem reveal about the computational complexity of *non-standard* countable models of Peano Arithmetic (PA)?',
      options: [
        'Addition is computable in non-standard models, though multiplication isn’t',
        'Every model of PA is finite and computable',
        'Non-standard models of PA do not exist because PA is categorical',
        'No *countable non-standard model* of PA can have computable addition OR computable multiplication—the standard natural numbers N are the ONLY recursive (computable) model of PA',
      ],
      correctIndex: 3,
      correctExplanation:
        'While Compactness and Upward Löwenheim-Skolem guarantee non-standard countable models of first-order PA exist (containing infinite numbers > 0, 1, 2, ...), Tennenbaum (1959) proved that in any non-standard model, *neither* addition *nor* multiplication can be Turing-computable—distinguishing the standard model N computationally!',
      distractorAnalysis: {
        0: {
          trapName: 'Presburger Mix-Up',
          whyTempting: 'Presburger arithmetic (addition only) is decidable.',
          refutation: 'Tennenbaum proved *both* addition and multiplication fail to be computable in non-standard models of full PA.',
        },
        1: {
          trapName: 'Finitism Error',
          whyTempting: 'None.',
          refutation: 'Every model of PA is infinite.',
        },
        2: {
          trapName: 'Second-Order Confusion',
          whyTempting: 'Second-Order PA (Dedekind) IS categorical.',
          refutation: 'First-order PA is non-categorical and definitely has non-standard models.',
        },
      },
    },
    {
      id: 'log-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Adams’s Thesis & Lewis’s Triviality Results',
      sourceAnchor: 'Ernest Adams (1965); David Lewis, "Probabilities of Conditionals and Conditional Probabilities" (1976)',
      stem: 'What startling result did David Lewis’s 1976 Triviality Theorems establish against "Adams’s Thesis" (the intuitive claim that the probability of an indicative conditional "If A, then B" equals the conditional probability P(B | A))?',
      options: [
        'If there exists *any* propositional conditional connective (A ⇒ B) whose unconditional probability P(A ⇒ B) systematically equals the conditional probability P(B | A) across all probability functions closed under conditionalization, the language can distinguish at most *four* mutually exclusive events (triviality!)—proving indicative conditionals cannot express propositions with standard truth-conditions obeying P(A ⇒ B) = P(B | A)',
        'Bayes’ Theorem is mathematically inconsistent',
        'Indicative conditionals are identical to conjunction A ∧ B',
        'Conditional probability P(B | A) equals P(A | B) for all A and B',
      ],
      correctIndex: 0,
      correctExplanation:
        'Lewis’s Triviality Result shook formal semantics: if P(A → B) = P(B | A) holds robustly, conditionalizing on B and ¬B forces P(B | A) = P(B), collapsing stochastic independence unless indicative conditionals either lack truth-conditions altogether (non-truth-conditional/suppositional Adams-Edgington view) or diverge from P(B | A).',
      distractorAnalysis: {
        1: {
          trapName: 'Probability Collapse Error',
          whyTempting: 'Sounds like a paradox in probability.',
          refutation: 'Bayes’ theorem is untouched; the triviality applies to trying to make a *single proposition* A ⇒ B satisfy P(A ⇒ B) = P(B | A).',
        },
        2: {
          trapName: 'Conjunction Absurdity',
          whyTempting: 'None.',
          refutation: 'P(A ∧ B) ≠ P(B | A) whenever P(A) < 1.',
        },
        3: {
          trapName: 'Inverse Probability Fallacy',
          whyTempting: 'Classic Bayes error.',
          refutation: 'P(B | A) ≠ P(A | B) in general.',
        },
      },
    },
    {
      id: 'log-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Cut-Elimination (Gentzen’s Hauptsatz)',
      sourceAnchor: 'Gerhard Gentzen, "Investigations into Logical Deduction" (1934–35)',
      stem: 'Why is Gerhard Gentzen’s Cut-Elimination Theorem (*Hauptsatz*) for sequent calculus so philosophically and proof-theoretically foundational?',
      options: [
        'It proves every mathematical theory is inconsistent',
        'Eliminating the Cut rule ("if Γ ⊢ A and A, Δ ⊢ B, then Γ, Δ ⊢ B") transforms any proof into a *direct* Cut-free proof obeying the Subformula Property (only subformulas of the conclusion appear)—yielding immediate consistency proofs (empty sequent cannot be cut-free derived!) and syntactic decidability for propositional logic',
        'It eliminates the need for axioms in set theory',
        'It proves first-order logic is decidable',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Cut rule formalizes using intermediate lemmas ("detours"). Gentzen’s Hauptsatz shows every detour can be systematically eliminated, leaving only rules that build subformulas upward—so an absurd empty sequent (⊢) can never be proved without detours, guaranteeing pure logic’s consistency constructively.',
      distractorAnalysis: {
        0: {
          trapName: 'Opposite Result',
          whyTempting: 'Consistency vs. inconsistency.',
          refutation: 'Cut-elimination *proves* consistency (no cut-free proof of contradiction), never inconsistency.',
        },
        2: {
          trapName: 'Set Theory Overreach',
          whyTempting: 'Gentzen later extended ordinal analysis to PA (1936).',
          refutation: 'Non-logical axioms in set theory cannot simply be erased; cut-elimination applies to logical rules (and transfinite induction up to ε_0 is needed for PA).',
        },
        3: {
          trapName: 'Church-Turing Violation',
          whyTempting: 'Cut-free search looks algorithmic.',
          refutation: 'In FOL, quantifier contraction/instantiation rules (∀-left, ∃-right) can still expand without bound, preserving Church-Turing undecidability!',
        },
      },
    },
    {
      id: 'log-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Quine’s Deviant Logic Dilemma',
      sourceAnchor: 'W. V. O. Quine, Philosophy of Logic (1970, Ch. 6)',
      stem: 'What famous "Change of Subject" objection does W. V. O. Quine level against advocates of deviant (non-classical) logics who reject classical laws like Excluded Middle or Non-Contradiction?',
      options: [
        'Quantum mechanics proved classical logic is false',
        'Deviant logicians use too many Greek letters',
        '"Change of logic, change of subject": if a logician denies that ¬(P ∧ ¬P) or P ∨ ¬P holds, they have not discovered a rival truth about *our* classical negation and disjunction—they have simply silently changed the meanings of the words "not" and "or"!',
        'All non-classical logics are identical to Boolean algebra',
      ],
      correctIndex: 2,
      correctExplanation:
        'In Philosophy of Logic (1970), Quine argues that classical truth-tables *constitute* the meanings of "not", "and", and "or". Therefore, a paraconsistent or intuitionistic logician disputing classical laws is allegedly just talking past the classicist with differently defined connectives (later answered by Priest/Haack via shared operational/inferential meaning).',
      distractorAnalysis: {
        0: {
          trapName: 'Putnam’s Quantum Logic Trap',
          whyTempting: 'Hilary Putnam ("Is Logic Empirical?", 1968) argued quantum mechanics revises distributive law—the exact sort of revisionism Quine’s 1970 book addressed!',
          refutation: 'Putnam’s view is a *pro*-deviant-logic position, not Quine’s anti-deviance objection.',
        },
        1: {
          trapName: 'Trivial Caricature',
          whyTempting: 'None.',
          refutation: 'Quine’s objection is deeply semantic (meaning-constitutive rules vs. genuine disagreement).',
        },
        3: {
          trapName: 'Mathematical Falsehood',
          whyTempting: 'None.',
          refutation: 'Intuitionistic logic corresponds to Heyting algebras, not Boolean algebras.',
        },
      },
    },
    {
      id: 'log-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Second-Order Logic & Categoricity',
      sourceAnchor: 'Stewart Shapiro, Foundations without Foundationalism (1991); Dedekind (1888)',
      stem: 'Why does Second-Order Peano Arithmetic (PA2, quantifying over *all* subsets/properties of numbers) achieve *categoricity* (all models isomorphic to N), whereas First-Order PA cannot?',
      options: [
        'Because Henkin semantics forces all models to be finite',
        'Because PA2 has fewer axioms than first-order PA',
        'Because second-order logic has a complete recursive proof calculus capturing all validities',
        'Under full (standard) semantics, PA2’s second-order induction axiom quantifies over *every* subset of the domain—excluding non-standard infinite elements—at the cost of losing Completeness, Compactness, and Löwenheim-Skolem',
      ],
      correctIndex: 3,
      correctExplanation:
        'Dedekind’s categoricity theorem shows full second-order induction pins down N uniquely up to isomorphism. By Lindström’s/Gödel’s results, that very expressive power means standard second-order validity is NOT recursively axiomatizable (incomplete)! Under *Henkin* semantics (restricting second-order quantifiers to specified collections of subsets), completeness returns—and non-standard models reappear!',
      distractorAnalysis: {
        0: {
          trapName: 'Henkin Semantics Misreading',
          whyTempting: 'Henkin semantics restores FOL-like metalogic.',
          refutation: 'Henkin semantics allows infinite countable non-standard models via Compactness, rather than forcing models to be finite.',
        },
        1: {
          trapName: 'Axiom Count Error',
          whyTempting: 'First-order PA uses an infinite axiom *schema* for induction.',
          refutation: 'PA2 replaces an infinite schema with a *single* second-order axiom, which is vastly *stronger*, not weaker.',
        },
        2: {
          trapName: 'Completeness Error',
          whyTempting: 'True for Henkin semantics, NOT full semantics.',
          refutation: 'Under full standard semantics (needed for categoricity!), second-order logic is famously *incomplete*.',
        },
      },
    },
    {
      id: 'log-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Inferentialism & Logical Expressivism (Brandom)',
      sourceAnchor: 'Gerhard Gentzen (1934); Michael Dummett (1973); Robert Brandom, Making It Explicit (1994)',
      stem: 'In proof-theoretic semantics / Brandomian Inferentialism, what makes a logical connective like conjunction (∧) or tonk ("A ⊢ A tonk B" and "A tonk B ⊢ B") legitimate versus defective ("runaway")?',
      options: [
        '*Conservative extension & Harmony* (Belnap, Dummett): introduction and elimination rules must be in equilibrium so adding the connective does NOT allow proving new non-logical inferences that weren’t already derivable without it (whereas Prior’s "tonk" derives *any* B from *any* A!)',
        'A connective is legitimate iff it has a 2-row truth table',
        'Any arbitrary pair of introduction and elimination rules automatically defines a valid logical constant',
        'Logical constants refer to physical particles in spacetime',
      ],
      correctIndex: 0,
      correctExplanation:
        'Arthur Prior’s famous "tonk" (1960) refuted naive inferentialism by pairing ∨-intro (A ⊢ A tonk B) with ∧-elim (A tonk B ⊢ B), proving A ⊢ B for *any* A, B! Nuel Belnap (1962) and Michael Dummett (1973) responded with *conservativeness* and *proof-theoretic harmony*: elimination rules cannot justify extracting more than the introduction rules put in.',
      distractorAnalysis: {
        1: {
          trapName: 'Syntax/Size Error',
          whyTempting: 'Binary connectives have 4-row truth tables.',
          refutation: 'Unary operators have 2 rows, binary have 4 rows; legitimacy in inferentialism turns on harmony and conservativeness, not row count.',
        },
        2: {
          trapName: 'Prior’s Exact Target',
          whyTempting: 'Naive rule-stipulators assumed any rules define meaning.',
          refutation: 'Prior invented "tonk" specifically to *refute* that unconstrained claim.',
        },
        3: {
          trapName: 'Crude Physicalism',
          whyTempting: 'None.',
          refutation: 'Inferentialism explicitly denies logical vocabulary refers to physical objects; Brandom calls logical constants expressive tools for making implicit inferential commitments explicit.',
        },
      },
    },
  ],
};

export default logic;
