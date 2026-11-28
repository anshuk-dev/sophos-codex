import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';
import { LOGIC_SUBFIELD_NAMES } from './concepts.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-stoic-to-sequent-calculus',
    title: 'From Stoic Indemonstrables to Natural Deduction, Sequent Calculus & Curry–Howard',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    arcSummary:
      'Traces proposition-first rule logic from Chrysippus’s five indemonstrables through Hilbert systems, Gentzen’s structural proof theory, and computational type theory.',
    synthesisTakeaway:
      'Logic evolves from lists of self-evident propositional rules into balanced introduction/elimination symmetries (Harmony), Cut-free subformula derivations, and executable typed programs.',
    linkedConceptIds: [
      'stoic-five-indemonstrables',
      'natural-deduction-vs-hilbert',
      'sequent-calculus-cut-elimination',
      'priors-tonk-proof-theoretic-harmony',
      'curry-howard-isomorphism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Stoic Whole-Proposition Calculi',
        thinkerOrText: 'Chrysippus (3rd c. BCE); Sextus Empiricus',
        claim: 'Treats whole truth-apt statements (axiōmata) joined by truth-connectives and five indemonstrable inference schemas as the primary engine of deduction.',
        transitionWhy: 'Remained neglected for centuries behind Aristotelian term syllogistic until recovered alongside modern symbolic calculi.',
      },
      {
        stepNumber: 2,
        label: 'Hilbert-Style Axiomatics',
        thinkerOrText: 'Gottlob Frege (1879); David Hilbert (1928)',
        claim: 'Minimizes rules of inference (often Modus Ponens alone) while packing logical power into dense axiom schemas requiring a metatheoretic Deduction Theorem.',
        transitionWhy: 'Hilbert proofs proved opaque and unnatural for capturing everyday mathematical hypothetical reasoning.',
      },
      {
        stepNumber: 3,
        label: 'Natural Deduction & Assumption Discharge',
        thinkerOrText: 'Stanisław Jaśkowski (1934); Gerhard Gentzen (1934–35)',
        claim: 'Replaces logical axioms with paired introduction and elimination rules plus scoped subproofs.',
        transitionWhy: 'To prove consistency constructively and handle classical symmetry cleanly, Gentzen shifted to two-sided sequents Γ ⊢ Δ.',
      },
      {
        stepNumber: 4,
        label: 'Sequent Calculus & Cut-Elimination (Hauptsatz)',
        thinkerOrText: 'Gerhard Gentzen (1934–35)',
        claim: 'Eliminates intermediate lemma Cuts so every proof obeys the Subformula Property, establishing pure logical consistency directly.',
        transitionWhy: 'Raises the semantic question: when do arbitrary I/E rules define legitimate constants rather than explosive "tonk"?',
      },
      {
        stepNumber: 5,
        label: 'Harmony & Propositions as Types',
        thinkerOrText: 'Prior (1960), Belnap (1962), Curry & Howard (1969), Dummett (1991)',
        claim: 'Links rule-equilibrium (detour reduction / harmony) directly to λ-calculus β-reduction, uniting constructive proofs with computer programs.',
        transitionWhy: 'Completes the arc from ancient Stoic inference rules to modern dependently typed proof assistants (Coq, Lean, Agda).',
      },
    ],
  },
  {
    id: 'chain-model-theory-skolem-lindstrom',
    title: 'From First-Order Compactness & Skolem’s Paradox to Second-Order Categoricity & Lindström',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    arcSummary:
      'Maps how model theory uncovered the fundamental trade-off between metalogical completeness/compactness and categorical expressive power.',
    synthesisTakeaway:
      'First-Order Logic sits at an exact mathematical sweet spot: adding even a hair more expressive power forces losing either Compactness or Downward Löwenheim–Skolem.',
    linkedConceptIds: [
      'tarski-semantics-elementarily-equivalent',
      'compactness-theorem-applications',
      'lowenheim-skolem-paradox',
      'second-order-logic-categoricity',
      'lindstroms-theorem',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Tarskian Truth-in-a-Structure',
        thinkerOrText: 'Alfred Tarski & Robert Vaught (1933/1957)',
        claim: 'Defines semantic satisfaction ℳ ⊨ φ rigorously, distinguishing structural isomorphism from first-order elementary equivalence ℳ ≡ 𝒩.',
        transitionWhy: 'Immediate consequence: can first-order axioms uniquely single out infinite structures up to isomorphism?',
      },
      {
        stepNumber: 2,
        label: 'Downward & Upward Löwenheim–Skolem',
        thinkerOrText: 'Leopold Löwenheim (1915); Thoralf Skolem (1920, 1922)',
        claim: 'Any countable FOL theory with an infinite model has models of size ℵ₀ AND every larger infinite cardinality—generating Skolem’s Paradox for ZFC.',
        transitionWhy: 'Exposes the relativity of first-order cardinality and motivates compactness-based constructions of non-standard structures.',
      },
      {
        stepNumber: 3,
        label: 'Compactness & Non-Standard Models',
        thinkerOrText: 'Kurt Gödel (1930); Anatoly Maltsev (1936); Abraham Robinson (1966)',
        claim: 'If every finite subset of Γ has a model, Γ has a model—forcing non-standard arithmetic and forbidding FOL from defining "finiteness."',
        transitionWhy: 'Drives mathematicians toward Second-Order Logic to restore categorical arithmetic and analysis.',
      },
      {
        stepNumber: 4,
        label: 'Second-Order Categoricity vs. Henkin Split',
        thinkerOrText: 'Richard Dedekind (1888); Leon Henkin (1950)',
        claim: 'Full Second-Order PA₂ is categorical (unique up to isomorphism) at the cost of incompleteness, whereas Henkin semantics restores completeness while reviving non-standard models.',
        transitionWhy: 'Prompts Per Lindström to ask whether ANY logic can enjoy both FOL’s nice metalogic and stronger expressiveness.',
      },
      {
        stepNumber: 5,
        label: 'Lindström’s Characterization Theorem',
        thinkerOrText: 'Per Lindström (1969)',
        claim: 'Proves First-Order Logic is the strongest regular logic preserving both Compactness and Downward Löwenheim–Skolem.',
        transitionWhy: 'Cements FOL as the structural boundary line of classical mathematical logic.',
      },
    ],
  },
  {
    id: 'chain-modal-kripke-to-epistemic-deontic',
    title: 'From Strict Implication & Kripke Frames to Barcan Domains, Deontic & Epistemic Paradoxes',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    arcSummary:
      'Traces intensional logic from C. I. Lewis’s modal calculi through Kripke correspondence, quantified modal ontology, and normative/epistemic extensions.',
    synthesisTakeaway:
      'Varying the accessibility relation R and world-domains D(w) lets one mathematical skeleton govern necessity, obligation, knowledge, and time—while exposing sharp paradoxes in each domain.',
    linkedConceptIds: [
      'kripke-modal-semantics',
      'normal-modal-axioms-k-d-t-b-s4-s5',
      'sahlqvist-correspondence-canonicity',
      'quantified-modal-barcan-domains',
      'deontic-logic-chisholm-paradox',
      'epistemic-logic-hintikka-fitch',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Axiomatic Strict Modalities (S1–S5)',
        thinkerOrText: 'C. I. Lewis & C. H. Langford (1932)',
        claim: 'Introduces □ and ◇ syntactically to repair material implication, generating rival axiom systems without unified semantics.',
        transitionWhy: 'Left completely unclear how systems S4, S5, B, and T differed semantically until relational frames emerged.',
      },
      {
        stepNumber: 2,
        label: 'Kripke Relational Semantics & Correspondence',
        thinkerOrText: 'Saul Kripke (1963); Henrik Sahlqvist (1975)',
        claim: 'Maps axioms D, T, B, 4, 5 to frame properties (serial, reflexive, symmetric, transitive, Euclidean), while Fine/Thomason discover Kripke-incomplete logics.',
        transitionWhy: 'Combining modal operators with quantifiers immediately splits actualists from necessitists.',
      },
      {
        stepNumber: 3,
        label: 'Barcan Formula & Domain Variation',
        thinkerOrText: 'Ruth Barcan Marcus (1946); Arthur Prior (1956); Timothy Williamson (2013)',
        claim: 'Constant domains validate Barcan and Converse Barcan (entailing Necessitism), whereas actualist varying domains restrict UI/free variables.',
        transitionWhy: 'Intensional machinery soon expanded from metaphysical necessity to obligation and knowledge.',
      },
      {
        stepNumber: 4,
        label: 'Deontic Logic & Chisholm’s Paradox',
        thinkerOrText: 'G. H. von Wright (1951); Roderick Chisholm (1963)',
        claim: 'Replaces T with serial Axiom D for obligation, yet crashes on contrary-to-duty obligations unless upgraded to dyadic conditional preference logic.',
        transitionWhy: 'Parallel puzzles hit epistemic applications of Kripke semantics.',
      },
      {
        stepNumber: 5,
        label: 'Epistemic Logic, Logical Omniscience & Fitch’s Paradox',
        thinkerOrText: 'Jaakko Hintikka (1962); Frederic Fitch (1963)',
        claim: 'Models knowledge via S4/S5 indistinguishability, uncovering logical omniscience and Fitch’s proof collapsing anti-realist knowability into actual omniscience.',
        transitionWhy: 'Demonstrates that modal formalisms sharply constrain epistemology and metaphysics alike.',
      },
    ],
  },
  {
    id: 'chain-incompleteness-lob-tennenbaum',
    title: 'From Gödel–Rosser Incompleteness to Löb’s Theorem, GL Provability & Tennenbaum',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    arcSummary:
      'Follows post-1931 arithmetic metalogic as logicians weakened Gödel’s hypotheses, discovered modal provability laws, and proved non-standard models non-computable.',
    synthesisTakeaway:
      'Formal arithmetic cannot prove its own soundness even schema-by-schema (Löb), obeys a precise irreflexive modal logic (GL), and computationally isolates standard ℕ from every non-standard twin.',
    linkedConceptIds: [
      'godel-tarski-limitatives',
      'godel-rosser-incompleteness',
      'lobs-theorem-provability-gl',
      'ordinal-analysis-gentzen-pa',
      'tennenbaums-theorem',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Gödel’s 1931 Theorems & ω-Consistency',
        thinkerOrText: 'Kurt Gödel (1931)',
        claim: 'Uses arithmetic coding and ω-consistency to exhibit true unprovable G and prove consistent systems cannot establish Con(S).',
        transitionWhy: 'Left open whether a mere *simply consistent* yet ω-inconsistent theory escapes undecidability.',
      },
      {
        stepNumber: 2,
        label: 'Rosser’s Trick & Robinson Arithmetic Q',
        thinkerOrText: 'J. B. Rosser (1936); Tarski, Mostowski & Robinson (1953)',
        claim: 'Eliminates ω-consistency via shortest-disproof comparison and proves even finitely axiomatized Robinson Q (without induction) is essentially incomplete and undecidable.',
        transitionWhy: 'Raised Gentzen’s challenge: what minimal external principle proves PA consistent?',
      },
      {
        stepNumber: 3,
        label: 'Gentzen’s ε₀ Ordinal Consistency Proof',
        thinkerOrText: 'Gerhard Gentzen (1936); Kirby & Paris (1982)',
        claim: 'Establishes Con(PA) constructively using transfinite induction up to ε₀, later manifested in PA-independent Hydra and Goodstein combinatorics.',
        transitionWhy: 'Meanwhile, Leon Henkin asked what happens if a sentence asserts its *own* provability instead of unprovability.',
      },
      {
        stepNumber: 4,
        label: 'Löb’s Theorem & Solovay’s GL Completeness',
        thinkerOrText: 'Martin Löb (1955); Robert Solovay (1976); George Boolos (1993)',
        claim: 'Proves PA ⊢ (□φ → φ) only when PA ⊢ φ, characterizing all arithmetic provability schemas via modal logic GL over finite converse-well-founded frames.',
        transitionWhy: 'Turns attention back to the model-theoretic structure of arithmetic’s non-standard models.',
      },
      {
        stepNumber: 5,
        label: 'Tennenbaum’s Computational Rigidity Theorem',
        thinkerOrText: 'Stanley Tennenbaum (1959)',
        claim: 'Proves no countable non-standard model of PA has computable addition or multiplication—marking standard ℕ as uniquely computable.',
        transitionWhy: 'Unites proof theory, modal provability, and recursion theory into a coherent picture of arithmetic limits.',
      },
    ],
  },
  {
    id: 'chain-intuitionism-relevance-substructural',
    title: 'From Constructive Intuitionism to Relevance, Linear & Four-Valued Paraconsistent Logics',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    arcSummary:
      'Traces the systematic diversification of non-classical logics targeting distinct classical culprits: non-constructive LEM, irrelevant Weakening, Contraction, and Explosion.',
    synthesisTakeaway:
      'Non-classical logics are not arbitrary relaxations; each preserves rigorous structural invariants by adjusting designated values, persistence trees, or Gentzen’s structural rules.',
    linkedConceptIds: [
      'intuitionistic-bhk-glivenko-kripke',
      'many-valued-lukasiewicz-kleene',
      'relevance-logic-routley-meyer',
      'substructural-linear-logic',
      'fde-belnap-dunn-four-valued',
      'paraconsistency-dialetheism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Intuitionistic Constructivism (BHK & Kripke Trees)',
        thinkerOrText: 'Brouwer, Heyting (1930), Glivenko (1929), Kripke (1965)',
        claim: 'Identifies truth with constructive proof availability, dropping LEM and DNE while embedding classical propositional tautologies via double negation.',
        transitionWhy: 'Yet intuitionistic logic still retains full Explosion (`⊥ ⊢ B`) and irrelevance (`A ⊢ B → A`).',
      },
      {
        stepNumber: 2,
        label: 'Many-Valued Matrices (Ł₃ and K₃)',
        thinkerOrText: 'Jan Łukasiewicz (1920); Stephen Kleene (1938)',
        claim: 'Introduces an indeterminate truth value ½ for open futures or partial functions, splitting over whether `½ → ½` equals `1` or `½`.',
        transitionWhy: 'Flipping the designated status of ½ transforms truth-value gaps directly into paraconsistent gluts.',
      },
      {
        stepNumber: 3,
        label: 'Paraconsistent LP & Four-Valued FDE',
        thinkerOrText: 'J. M. Dunn (1976); Nuel Belnap (1977); Graham Priest (1979)',
        claim: 'Separates truth from non-falsity in a 4-valued bilattice `{T, F, Both, Neither}`, tolerating conflicting database reports without Explosion.',
        transitionWhy: 'Yet LP still struggles to supply a detachable relevant conditional free of irrelevance paradoxes.',
      },
      {
        stepNumber: 4,
        label: 'Relevance Logic & Routley–Meyer Semantics',
        thinkerOrText: 'Anderson & Belnap (1975); Routley & Meyer (1972)',
        claim: 'Enforces the Variable-Sharing Property by dropping Weakening and using ternary world accessibility.',
        transitionWhy: 'Exposed Gentzen’s *structural rules*—not connectives alone—as the true levers differentiating logical families.',
      },
      {
        stepNumber: 5,
        label: 'Linear & General Substructural Logics',
        thinkerOrText: 'Jean-Yves Girard (1987); Greg Restall (2000)',
        claim: 'Drops both Weakening and Contraction to treat formulas as single-use resources, selectively restoring classical/intuitionistic cloning via `!A`.',
        transitionWhy: 'Unifies classical, intuitionistic, relevance, and non-contractive logics on one substructural spectrum.',
      },
    ],
  },
  {
    id: 'chain-liar-tarski-kripke-revision-curry',
    title: 'From Tarski’s Hierarchy to Kripke Fixed Points, Revision Theory, Curry, Yablo & Vagueness',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    arcSummary:
      'Follows modern semantic paradox and vagueness research as philosophers tried to keep an untyped truth predicate and vague predicates consistent without triggering Tarskian revenge.',
    synthesisTakeaway:
      'Every non-classical cure for Liar, Curry, Yablo, or Sorites paradoxes pays a structural cost—either non-truth-functionality, lost Contraction, revision oscillation, or Tarskian revenge escalation.',
    linkedConceptIds: [
      'godel-tarski-limitatives',
      'kripke-fixed-point-vs-revision-theory',
      'currys-paradox-structural',
      'yablos-paradox-non-circular',
      'defeasibility-strengthened-liar-revenge',
      'vagueness-supervaluationism-epistemicism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Tarski’s Undefinability & Hierarchy',
        thinkerOrText: 'Alfred Tarski (1933/1935)',
        claim: 'Proves consistent expressive languages cannot define their own truth predicate, sorting truth into stratified metalanguages Tr₁, Tr₂, ...',
        transitionWhy: 'Natural languages violate stratification constantly via contingent cross-references (Kripke’s Nixon/Dean puzzle).',
      },
      {
        stepNumber: 2,
        label: 'Kripke’s Monotone Fixed Points vs. Revision Theory',
        thinkerOrText: 'Saul Kripke (1975); Gupta & Belnap (1993)',
        claim: 'Kripke captures untyped truth with Strong Kleene gaps at fixed points, while Gupta–Belnap preserve classical bivalence through transfinite revision stages.',
        transitionWhy: 'Both face the Strengthened Liar ("not true") whenever exclusion negation enters the object language.',
      },
      {
        stepNumber: 3,
        label: 'Curry’s Negation-Free Trap',
        thinkerOrText: 'Haskell Curry (1942); Hartry Field (2008)',
        claim: 'Derives arbitrary absurdity from `γ ≡ (γ → ⊥)` without negation, blocking naive dialetheism unless Contraction or MP breaks.',
        transitionWhy: 'Meanwhile, syntactic rules banning self-reference altogether faced Yablo’s non-circular challenge.',
      },
      {
        stepNumber: 4,
        label: 'Yablo’s Non-Self-Referential Ω-Chain',
        thinkerOrText: 'Stephen Yablo (1993)',
        claim: 'Generates paradox across an infinite strictly-forward sequence where every sentence speaks solely of strictly higher-indexed sentences.',
        transitionWhy: 'Parallel non-bivalence strategies were simultaneously tested against Sorites vagueness.',
      },
      {
        stepNumber: 5,
        label: 'Sorites Trio: Supervaluationism, Epistemicism & Revenge',
        thinkerOrText: 'Kit Fine (1975); Timothy Williamson (1994); J. C. Beall (2007)',
        claim: 'Supervaluationism rescues tautologies at the cost of non-truth-functionality and higher-order vagueness; Epistemicism saves classical logic via unknowable sharp cutoffs.',
        transitionWhy: 'Demonstrates that truth and vagueness paradoxes probe identical fault lines in classical semantics.',
      },
    ],
  },
  {
    id: 'chain-hetvabhasa-vyapti-navya-jaina',
    title: 'From Nyāya Hetvābhāsa & Dharmakīrti’s Grounds to Gaṅgeśa’s Avacchedaka & Jaina Syādvāda',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    arcSummary:
      'Traces the remarkable technical evolution of Indian formal inference from early fallacy catalogs through Buddhist inductive grounding, Navya-Nyāya intensional limitors, and Jaina multi-valued perspectivism.',
    synthesisTakeaway:
      'South Asian logic developed both strict ontology-free causal/identity conditions (Dharmakīrti) and a quantifier-free relational limitor calculus (Gaṅgeśa) rivaling modern intensional logic.',
    linkedConceptIds: [
      'nyaya-dignaga-trairupya',
      'nyaya-hetvabhasa-five-fallacies',
      'upadhi-and-tarka',
      'dharmakirti-trividha-hetu',
      'navya-nyaya-pratiyogin-avacchedaka',
      'gangesha-vyaptipanchaka-siddhanta',
      'jaina-syadvada-buddhist-apoha',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Nyāya Demonstration & Five Hetvābhāsas',
        thinkerOrText: 'Gautama, Nyāya Sūtra 1.1.32 & 1.2.4–9',
        claim: 'Codifies 5-membered public debate inference alongside five systematic failure classes (*savyabhicāra*, *viruddha*, *satpratipakṣa*, *asiddha*, *bādhita*).',
        transitionWhy: 'Prompted Dignāga to compress the formal test into the 3 conditions of *trairūpya* and the 9-cell *Hetucakra*.',
      },
      {
        stepNumber: 2,
        label: 'Dharmakīrti’s Grounded Vyāpti & Apoha',
        thinkerOrText: 'Dharmakīrti, Nyāyabindu & Pramāṇavārttika (7th c.)',
        claim: 'Anchors universal concomitance against induction skepticism in identity (*svabhāva*), effect-to-cause (*kārya*), and perceptible non-apprehension (*anupalabdhi*), backed by nominalist exclusion (*apoha*).',
        transitionWhy: 'Realist Nyāya logicians answered with *upādhi* counter-tests and counterfactual *tarka* instead of Buddhist nominalism.',
      },
      {
        stepNumber: 3,
        label: 'Upādhi & Tarka Stress Testing',
        thinkerOrText: 'Udayana, Nyāyakusumāñjali (10th–11th c.)',
        claim: 'Diagnoses spurious concomitance via extraneous conditions (*upādhi*) and clears skeptical doubt via counterfactual *reductio* (*tarka*).',
        transitionWhy: 'Advaita skeptic Śrīharṣa exposed gaps in informal definitions of *vyāpti*, sparking Gaṅgeśa’s technical revolution.',
      },
      {
        stepNumber: 4,
        label: 'Navya-Nyāya Avacchedaka & Vyāptipañcaka',
        thinkerOrText: 'Gaṅgeśa, Tattvacintāmaṇi (14th c.); Raghunātha Śiromaṇi',
        claim: 'Refutes five negative *vyāpti* definitions on universally present *kevalānvayī* targets and formulates positive *Siddhāntalakṣaṇa* using *pratiyogin* and *avacchedaka* limitors.',
        transitionWhy: 'Meanwhile, non-Brahmanical Jaina and Madhyamaka traditions built rival multi-aspect and fourfold logical frameworks.',
      },
      {
        stepNumber: 5,
        label: 'Jaina Saptabhaṅgī vs. Madhyamaka Catuṣkoṭi',
        thinkerOrText: 'Mallavādin, Kundakunda, Nāgārjuna',
        claim: 'Jaina logic encodes multi-aspect realism via seven standpoint combinations (*syāt* + *avaktavya*), contrasting sharply with Madhyamaka *prasajya* fourfold emptiness.',
        transitionWhy: 'Yields a pluralistic Indian logical heritage spanning realism, nominalism, intensionalism, and dialetheic-adjacent semantics.',
      },
    ],
  },
  {
    id: 'chain-conditionals-harmony-pluralism',
    title: 'From Fregean Semantics & Lewis Counterfactuals to Triviality, Harmony & Logical Pluralism',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    arcSummary:
      'Connects core 20th- and 21st-century Philosophy of Logic debates over reference, counterfactual/indicative conditionals, valid logical constants, and whether there is one true logic.',
    synthesisTakeaway:
      'Even basic logical notions—"if," "true," "refers," and "follows from"—are contested philosophical theories rather than settled pre-theoretical tools.',
    linkedConceptIds: [
      'carroll-tortoise-logical-consequence',
      'frege-sinn-bedeutung-slingshot',
      'stalnaker-lewis-counterfactuals',
      'adams-thesis-lewis-triviality',
      'priors-tonk-proof-theoretic-harmony',
      'logical-pluralism-anti-exceptionalism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Carroll’s Regress & Frege’s Sinn/Bedeutung',
        thinkerOrText: 'Lewis Carroll (1895); Gottlob Frege (1892)',
        claim: 'Separates rules of inference from premises and splits semantic reference from cognitive sense to handle informative identities and opaque beliefs.',
        transitionWhy: 'Frege’s sentence-referent view later fueled the Slingshot collapse while Tarski formalized consequence.',
      },
      {
        stepNumber: 2,
        label: 'Tarskian Consequence & The Slingshot',
        thinkerOrText: 'Alfred Tarski (1936); Church, Gödel & Davidson (1943–67)',
        claim: 'Defines validity via invariance across models while fixing logical constants, yet Slingshot arguments collapse extensional sentence facts without Russellian description limits.',
        transitionWhy: 'Meanwhile, counterfactual and indicative conditionals resisted truth-functional material implication.',
      },
      {
        stepNumber: 3,
        label: 'Stalnaker–Lewis Closest-Worlds Counterfactuals',
        thinkerOrText: 'Robert Stalnaker (1968); David Lewis (1973)',
        claim: 'Captures counterfactuals via comparative similarity spheres, invalidating Strengthening, Transitivity, and Contraposition.',
        transitionWhy: 'Indicative conditionals remained stubbornly probabilistic under Adams’s Thesis.',
      },
      {
        stepNumber: 4,
        label: 'Lewis’s Triviality & Proof-Theoretic Harmony',
        thinkerOrText: 'Ernest Adams (1975); David Lewis (1976); Belnap & Dummett',
        claim: 'Lewis proves no standard proposition tracks P(B|A) generally, while Prior’s "tonk" prompts strict Conservativeness and Harmony criteria on logical constants.',
        transitionWhy: 'Raises the ultimate metametaphysical question: is there ONE privileged logic?',
      },
      {
        stepNumber: 5,
        label: 'Logical Pluralism & Anti-Exceptionalism',
        thinkerOrText: 'Beall & Restall (2006); Williamson & Hjortland (2017)',
        claim: 'Pluralism derives multiple validities from Generalized Tarski’s Thesis, while Anti-Exceptionalism subjects logic itself to scientific abductive revision.',
        transitionWhy: 'Repositions logic as an open, philosophically rich frontier rather than closed dogma.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-fitch-knowability',
    title: 'Fitch’s Paradox of Knowability (Semantic Anti-Realism Collapses into Omniscience)',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    proponent: 'Frederic Fitch (reported earlier via Alonzo Church)',
    sourceWork: 'Frederic B. Fitch, "A Logical Analysis of Some Value Concepts" (JSL, 1963)',
    premises: [
      'P1 (Knowability Principle / Weak Anti-Realism): Every truth is knowable: ∀p (p → ◇Kp).',
      'P2 (Conjunction Distribution of K): Knowing a conjunction entails knowing both conjuncts: K(A ∧ B) ⊢ KA ∧ KB.',
      'P3 (Factivity of Knowledge): Knowledge entails truth: KA ⊢ A.',
      'P4 (Assumption of Non-Omniscience): Suppose for reductio there is at least one unknown truth p: p ∧ ¬Kp.',
    ],
    bridgeRule: 'Modal Necessitation on impossible contradictions (⊢ ¬A implies ⊢ □¬A ≡ ¬◇A) + Substitution of (p ∧ ¬Kp) into P1',
    conclusion:
      'Substituting (p ∧ ¬Kp) into P1 gives ◇K(p ∧ ¬Kp), yet by P2 & P3, K(p ∧ ¬Kp) entails Kp ∧ ¬Kp (impossible!). Thus ¬(p ∧ ¬Kp) follows—proving ∀p (p → Kp): EVERY truth is already actually known!',
    steelmanVersion:
      'Even the mildest epistemic constraint on truth—that truth cannot radically transcend all *possible* inquiry (◇Kp)—collapses logically into full actual omniscience given elementary modal and factive rules.',
    classicObjection:
      'Neil Tennant and Michael Dummett object that P1 should be restricted to *Cartesian* propositions (propositions p for which Kp is consistent, excluding Moorean blindspots `p ∧ ¬Kp`), or argue intuitionistic rejection of Double Negation Elimination blocks deriving `p → Kp` from `¬(p ∧ ¬Kp)`.',
    counterReply:
      'However, intuitionistically `¬(p ∧ ¬Kp)` yields `p → ¬¬Kp`, STILL ruling out any *counterexample* of an unknown truth—and restricting P1 solely to non-Moorean truths looks ad hoc unless principled via semantic grounding (e.g., Williamson’s defense of classical realism).',
    seminarDebateMove:
      'Ask the anti-realist: "You deny truth can outrun possible verification. What about the specific truth *This physical particle’s exact decay timestamp goes forever unmeasured*?"',
    teachingAnalogy:
      'Think of a treasure chest labeled "This chest will never be opened": opening it to verify the label immediately makes the label false!',
  },
  {
    id: 'arg-currys-paradox',
    title: 'Curry’s Paradox (Negation-Free Collapse of Naive Comprehension & Truth)',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    proponent: 'Haskell B. Curry',
    sourceWork: 'Haskell Curry, "The Inconsistency of Certain Formal Logics" (JSL, 1942)',
    premises: [
      'P1 (Naive Truth / Comprehension): A self-referential sentence γ can satisfy γ ↔ (Tr(⌜γ⌝) → ⊥), where ⊥ is ANY arbitrary claim (e.g., "0 = 1").',
      'P2 (Capture & Release / T-Schema): γ ⊢ Tr(⌜γ⌝) and Tr(⌜γ⌝) ⊢ γ.',
      'P3 (Modus Ponens & Contraction-Bearing Conditional Proof): From A ⊢ A → B we infer A ⊢ B, and discharging two occurrences of assumption A gives ⊢ A → B.',
    ],
    bridgeRule: 'Assumption Discharge / Contraction (using γ twice to discharge it once into ⊢ γ → ⊥)',
    conclusion:
      'Derives ⊢ ⊥ (arbitrary triviality) cleanly with ZERO occurrences of negation or Explosion!',
    steelmanVersion:
      'Unlike the Liar or Russell’s Paradox, Curry’s argument proves paraconsistent negation-tolerance alone cannot rescue naive set theory or naive disquotational truth.',
    classicObjection:
      'Substructural non-contractive theorists (e.g., Hartry Field, Łukasiewicz Ł∞, Restall) drop Contraction (`(A → (A → B)) → (A → B)`), halting Step 3 where two uses of γ combine to prove `γ → ⊥` unconditionally.',
    counterReply:
      'Dropping Contraction invalidates ordinary mathematical proofs by cases/reductio where one hypothesis gets invoked multiple times—and *Validity Curry* ("If this argument is valid, then ⊥", JC Beall & Murzi 2013) resurrects Curry at the level of validity itself!',
    seminarDebateMove:
      'When someone proposes Priest’s paraconsistent logic as a painless cure-all for semantic paradoxes, ask them immediately to evaluate the sentence `"If this sentence is true, you owe me $1,000,000."`',
    teachingAnalogy:
      'Paraconsistency turns off the alarm for contradictions (`A ∧ ¬A`), yet Curry slips straight through the conditional plumbing without ringing negation once.',
  },
  {
    id: 'arg-yablos-paradox',
    title: 'Yablo’s Paradox (Antinomy Without Circular Self-Reference)',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    proponent: 'Stephen Yablo',
    sourceWork: 'Stephen Yablo, "Paradox without Self-Reference" (Analysis, 1993)',
    premises: [
      'P1 (Infinite Sequence): Define an ω-list of sentences S₁, S₂, S₃, ... where each S_n states: "For every k > n, S_k is NOT true."',
      'P2 (Uniform Truth Principle): S_n is true iff ∀k > n, S_k is not true (and under bivalence, not true = false).',
      'P3 (Strictly Forward Reference): No S_n mentions itself or any predecessor S_m (m ≤ n), forming an acyclic well-ordered reference graph.',
    ],
    bridgeRule: 'Universal Instantiation + Reductio on arbitrary index n',
    conclusion:
      'No S_n can be true (if S_n is true, every S_k for k > n+1 is false, making S_{n+1} true, contradicting S_n!); hence EVERY S_n is false—which makes S₁ ("all S_k for k > 1 are false") TRUE! Contradiction.',
    steelmanVersion:
      'Refutes the common diagnosis that semantic paradoxes require circular loops or direct self-reference; infinitely descending ungrounded reference chains suffice.',
    classicObjection:
      'Graham Priest (1997) objects that defining the sequence globally requires a fixed-point predicate `S(n)` referring diagonally to the sequence itself ("every sentence higher in *this* predicate list"), hiding implicit circularity.',
    counterReply:
      'Roy Sorensen and Roy Cook reply that each individual sentence S_n in the list refers strictly forward along an irreflexive transitive graph—no finite cycle exists anywhere in the dependency relation, proving non-well-foundedness suffices even without loops.',
    seminarDebateMove:
      'Whenever a classmate proposes fixing the Liar with the rule "Ban sentences from talking about themselves (directly or in finite cycles)," write S₁, S₂, S₃... on the board.',
    teachingAnalogy:
      'Imagine an infinite relay team where every runner points strictly ahead and says "Everyone ahead of me tripped": nobody ever points backward or at themselves, yet the team still contradicts itself.',
  },
  {
    id: 'arg-lobs-theorem',
    title: 'Löb’s Theorem Against Internal Soundness Reflection in PA',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    proponent: 'Martin Löb',
    sourceWork: 'Martin Löb, "Solution of a Problem of Leon Henkin" (JSL, 1955)',
    premises: [
      'P1 (Hilbert–Bernays–Löb Conditions): For □φ ≡ Bew_PA(⌜φ⌝): (D1) PA⊢φ ⇒ PA⊢□φ; (D2) PA⊢□(φ→ψ)→(□φ→□ψ); (D3) PA⊢□φ→□□φ.',
      'P2 (Diagonal Lemma): Construct L such that PA ⊢ L ↔ (□L → φ).',
      'P3 (Assume Internal Soundness for φ): Suppose PA ⊢ (□φ → φ).',
    ],
    bridgeRule: 'Apply D1/D2/D3 to L ↔ (□L → φ) to deduce PA ⊢ □L → □φ, chaining with P3 into PA ⊢ L',
    conclusion:
      'Therefore PA ⊢ φ! That is, PA proves its own soundness reflection (□φ → φ) ONLY when PA already proves φ itself—validating Löb’s Axiom □(□φ → φ) → □φ in GL.',
    steelmanVersion:
      'Shows that an arithmetic system’s confidence in its own proof predicate is severely bounded: proving "If I prove φ, φ is true" is just as hard as proving φ directly!',
    classicObjection:
      'Naive reflectionists ask: "Since we *know* PA is sound, why can’t we just add the Uniform Reflection Principle `□φ → φ` as an axiom to PA?"',
    counterReply:
      'You CAN add `□_PA φ → φ` to PA to get a stronger theory PA′—but by Löb’s Theorem applied to PA′, PA′ STILL cannot prove its *own* reflection `□_{PA′} φ → φ`! Each jump up the Feferman–Turing progression merely pushes the Löb ceiling one rung higher.',
    seminarDebateMove:
      'Show how `φ = ⊥` turns Löb’s Theorem into Gödel’s Second Theorem in one step: if PA could prove `□⊥ → ⊥` (i.e., Con(PA)), PA would prove `⊥`!',
    teachingAnalogy:
      'An auditor cannot verify her own integrity certificate; promising "If I stamp X valid, X really is valid" proves nothing unless she has already verified X!',
  },
  {
    id: 'arg-skolems-paradox',
    title: 'Skolem’s Paradox (First-Order Set Theory Admits Countable Models)',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    proponent: 'Thoralf Skolem',
    sourceWork: 'Thoralf Skolem, "Some Remarks on Axiomatized Set Theory" (1922)',
    premises: [
      'P1 (Downward Löwenheim–Skolem): Every consistent countable first-order theory with an infinite model has a countable (size ℵ₀) model M.',
      'P2 (Cantor’s Theorem in ZFC): First-order ZFC proves ∃x (x is ℝ and ¬∃f (f is a bijection ω → x)).',
      'P3 (Consistency Assumption): Assume ZFC has a model; then by P1 it has a countable model M satisfying P2.',
    ],
    bridgeRule: 'Distinguish external meta-cardinality of |M| from existence of internal bijection witnesses f ∈ M',
    conclusion:
      'Inside M, ℝ^M is "uncountable" (no bijection f ∈ M pairs ω^M with ℝ^M), even though externally |ℝ^M| ≤ |M| = ℵ₀—proving cardinality in FOL is model-relative rather than absolute!',
    steelmanVersion:
      'While there is no formal contradiction in ZFC, Skolem’s result proves first-order axiomatizations alone cannot determinately fix the absolute size of the universe of sets or power sets.',
    classicObjection:
      'Second-order set theorists (Zermelo 1930) object that full second-order ZFC₂ with standard semantics escapes Downward Löwenheim–Skolem, rendering models quasi-categorical up to inaccessible cardinals.',
    counterReply:
      'Relativists (Skolem, Putnam) counter that appealing to "full power-set semantics" simply presupposes an unformalized intuitive grasp of "all subsets"—repeating the exact determinacy question at the metatheory level!',
    seminarDebateMove:
      'Clarify immediately: Skolem’s Paradox does NOT refute Cantor’s Theorem! Every element of ℝ^M is listed externally, yet that external listing function simply isn’t an object *inside* M.',
    teachingAnalogy:
      'An isolated village library with only 50 books can validly contain a sentence "No book in our library lists all 50 books"—true inside the library, even though a visitor standing outside holds a 50-line list!',
  },
  {
    id: 'arg-lewis-triviality',
    title: 'David Lewis’s Triviality Argument Against Indicative Conditional Probabilities',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    proponent: 'David Lewis',
    sourceWork: 'David Lewis, "Probabilities of Conditionals and Conditional Probabilities" (PR, 1976)',
    premises: [
      'P1 (Adams’s Thesis as Universal Rule): Suppose connective `⇒` yields a proposition `A ⇒ B` such that P(A ⇒ B) = P(B | A) for every probability function P in a class closed under Bayesian conditionalization where P(A) > 0.',
      'P2 (Law of Total Probability): For any B with 0 < P(B) < 1, P(A ⇒ B) = P(A ⇒ B | B)P(B) + P(A ⇒ B | ¬B)P(¬B).',
      'P3 (Conditionalization Closure): Both P_B(X) = P(X | B) and P_{¬B}(X) = P(X | ¬B) belong to the admissible probability class.',
    ],
    bridgeRule: 'Apply P1 to P_B and P_{¬B} inside P2',
    conclusion:
      'P(A ⇒ B | B) = P_B(B | A) = 1 and P(A ⇒ B | ¬B) = P_{¬B}(B | A) = 0, forcing P(B | A) = P(B) for ALL compatible A, B—meaning no language with at least three pairwise-disjoint positive-probability possibilities can support such a connective!',
    steelmanVersion:
      'Demonstrates rigorously that indicative conditionals cannot behave simultaneously like ordinary truth-valued propositions AND track conditional probability under standard Bayesian updating.',
    classicObjection:
      'Robert Stalnaker initially wondered if context-sensitive proposition selection (choosing a different proposition `A ⇒_P B` relative to each epistemic state P) blocks applying P1 across P_B and P_{¬B}.',
    counterReply:
      'Even Stalnaker admitted context-dependence prevents conditionals from retaining fixed truth-conditions under embedding or belief revision—while Alan Hájek (1989) proved a *purely algebraic* finite-space triviality theorem without even invoking conditionalization!',
    seminarDebateMove:
      'Draw the fork for the room: either indicative conditionals are *non-truth-conditional* speech acts expressing conditional credences (Adams/Edgington), OR they are material `A ⊃ B` whose *assertability* diverges from truth probability (Jackson/Lewis).',
    teachingAnalogy:
      'Think of "odds of winning if you play": conditional probability measures a restricted slice of the sample space rather than the unconditional size of a static event set.',
  },
  {
    id: 'arg-priors-tonk',
    title: 'Prior’s "Tonk" Argument Against Unconstrained Rule-Inferentialism',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    proponent: 'Arthur N. Prior',
    sourceWork: 'Arthur N. Prior, "The Runabout Inference-Ticket" (Analysis, 1960)',
    premises: [
      'P1 (Unrestricted Rule-Meaning Thesis): Suppose any pair of syntactic introduction and elimination rules suffices to confer coherent logical meaning on a connective.',
      'P2 (Tonk-Introduction): From any sentence A, infer A tonk B (mirroring disjunction introduction).',
      'P3 (Tonk-Elimination): From A tonk B, infer B (mirroring conjunction elimination).',
    ],
    bridgeRule: 'Transitivity of single-step deduction (Cut)',
    conclusion:
      'From any arbitrary premise A, deduce A tonk B by P2 and immediately deduce ANY arbitrary B by P3 (A ⊢ B)—reducing the entire language to triviality and refuting unconstrained inferentialism!',
    steelmanVersion:
      'Exposes that syntax alone cannot invent valid inference tickets; rules must satisfy extra-syntactic structural constraints to define genuine meanings.',
    classicObjection:
      'Nuel Belnap ("Tonk, Plonk and Plink", 1962) replied that inferentialism stays completely safe once we impose *Conservativeness* and *Uniqueness*: adding a new connective may never yield new proofs between old connective-free formulas.',
    counterReply:
      'Even Conservativeness isn’t purely local (prior context matters, and Stephen Read showed "quantum/disharmonious" quirks where conservativeness depends on what *other* connectives already exist), prompting Dummett and Prawitz’s intrinsic *Harmony* and normalization criteria.',
    seminarDebateMove:
      'Note the subtle point: `tonk` fails ONLY when both *tonk-I* and *tonk-E* interact via Cut/transitivity—showing that non-transitive logics (like Ripley’s ST) handle paradoxical rules differently!',
    teachingAnalogy:
      'If a bank lets you deposit pennies (`∨`-intro) and withdraw dollars (`∧`-elim) through one magic teller window (`tonk`), the entire economy collapses in two transactions.',
  },
  {
    id: 'arg-slingshot-argument',
    title: 'The Church–Gödel–Davidson Slingshot Argument',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    proponent: 'Alonzo Church / Kurt Gödel / Donald Davidson',
    sourceWork: 'Church (1943/1956); Gödel (1944); Davidson, "Truth and Meaning" (1967)',
    premises: [
      'P1 (Referentiality of Descriptions / Substitution): Co-referential singular terms (including definite descriptions `ιx φ(x)`) can be substituted *salva veritate* (preserving a complex sentence’s referent).',
      'P2 (Logical Equivalence Substitution): Logically equivalent sentences have the same referent (or substitution of logically equivalent components preserves the whole sentence’s referent).',
      'P3 (Bridge Construction): Let p and q be ANY two true sentences. Notice p is logically equivalent to `[ιx(x = 0 ∧ p)] = 0` (since both x=0 and p hold, the unique x is 0!), and likewise q is logically equivalent to `[ιx(x = 0 ∧ q)] = 0`.',
    ],
    bridgeRule: 'Substitute co-referential `ιx(x = 0 ∧ p)` (= 0) for `ιx(x = 0 ∧ q)` (= 0)',
    conclusion:
      'Any two true sentences p and q MUST refer to the EXACT same entity ("The Great Fact" / Frege’s The True)—destroying fine-grained correspondence theories of distinct worldly facts unless P1 or P2 is rejected!',
    steelmanVersion:
      'Forces every theorist who claims sentences refer to structured "facts" or "states of affairs" to reject either naive Fregean referentiality of definite descriptions or logical-equivalence invariance.',
    classicObjection:
      'Stephen Neale (Facing Facts, 2001) and Jon Barwise & John Perry invoke Russell’s Theory of Descriptions: definite descriptions `ιx(x = 0 ∧ p)` are *quantifiers*, NOT referential singular terms, breaking Step P1!',
    counterReply:
      'Yet Gödel’s stricter 1944 version weakens P2 (avoiding full logical-equivalence substitution via Russell’s own minimal identity-equivalence principles), proving only rejecting Russellian substitution or breaking extensionality across contexts saves distinct facts.',
    seminarDebateMove:
      'Explain why Frege LOVED the Slingshot while Davidson weaponized it: Frege already argued all true sentences refer to The True; Davidson used the exact collapse to bury traditional fact-correspondence!',
    teachingAnalogy:
      'Like a mathematical slingshot whirling "Snow is white" and "2+2=4" through the shared anchor number `0`, collapsing every true sentence into a single target!',
  },
  {
    id: 'arg-carroll-tortoise',
    title: 'Lewis Carroll’s Tortoise Regress Against Reducing Rules to Premises',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    proponent: 'Lewis Carroll (Charles Lutwidge Dodgson)',
    sourceWork: 'Lewis Carroll, "What the Tortoise Said to Achilles" (Mind, 1895)',
    premises: [
      'P1 (Initial Acceptance): The Tortoise grants Euclidean axioms (A) and (B), which together justify conclusion (Z) via Modus Ponens.',
      'P2 (Hypothetical Conversion Demand): Rather than applying Modus Ponens as a rule, the Tortoise demands Achilles write the rule as an extra premise (C): "If A and B are true, then Z must be true."',
      'P3 (Iteration): Once (C) is accepted as a written premise alongside (A) and (B), the Tortoise still lacks permission to detach (Z) without first adding premise (D): "If A, B, and C are true, then Z must be true"—and so on for every ordinal n.',
    ],
    bridgeRule: 'Adding propositional truth-claims never supplies non-propositional inferential permission',
    conclusion:
      'Deductive logic cannot consist exclusively of axioms/premises; every formal system irreducibly requires operative *rules of inference* (knowing-how) alongside statements (knowing-that).',
    steelmanVersion:
      'Demonstrates the fundamental gap between semantic implication inside a conditional statement and practical commitment to executing an inference step.',
    classicObjection:
      'Formalists occasionally reply that Achilles just needs to distinguish object language (`A → B`) from metalanguage rule (`A, A → B ⊢ B`), stopping the regress at Step 1.',
    counterReply:
      'Exactly! Making that object/meta (or premise/rule) boundary sharp IS Carroll’s whole lesson—showing why Hilbert systems still need at least one non-eliminable rule (MP) and why Wittgenstein/Brandom distinguish following a rule from interpreting yet another proposition.',
    seminarDebateMove:
      'Ask a defender of pure axiomatic foundationalism: "Give me an axiom system with ZERO rules of inference, and show me how it proves its very first theorem!"',
    teachingAnalogy:
      'Handing an unresponsive robot another sticky note reading "Execute the previous sticky note" never creates a working CPU instruction cycle.',
  },
  {
    id: 'arg-nyaya-upadhi-kevalanvayi',
    title: 'Gaṅgeśa’s Refutation of Negative Vyāpti Definitions via Kevalānvayī Predicates',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    proponent: 'Gaṅgeśa Upādhyāya',
    sourceWork: 'Gaṅgeśa, Tattvacintāmaṇi (Anumānakhaṇḍa: Vyāptipañcaka & Siddhāntalakṣaṇa, 14th c.)',
    premises: [
      'P1 (Standard Negative Formulation — Pūrvapakṣa): Preliminary Nyāya defines vyāpti ("H pervaded by S") as *sādhyābhāvavad-avṛttitva*—non-occurrence of the hetu H in any locus possessing absence of the sādhya S.',
      'P2 (Nyāya Realist Constraint on Absences): Any genuine relational absence (`absence of X`) requires its counterpositive X to be capable of non-occurrence somewhere (no empty/fictitious *pratiyogin*).',
      'P3 (Kevalānvayī Counterexample): Consider a valid inference whose sādhya is universally omnipresent (*kevalānvayī*), e.g., "This pot is nameable (*abhidheya*), because it is knowable (*prameya*)."',
    ],
    bridgeRule: 'Universally present sādhya renders `absence of sādhya` uninstantiated (*aprasiddha*), collapsing P1',
    conclusion:
      'All five negative definitions of *Vyāptipañcaka* fail as general definitions of *vyāpti*, forcing Gaṅgeśa’s positive *Siddhāntalakṣaṇa* checking absences actually residing inside the hetu’s locus rather than the uninstantiated absence of the sādhya!',
    steelmanVersion:
      'Exposes a deep technical asymmetry between modern Boolean FOL (`∀x(Hx → Sx)` handles empty `¬Sx` trivially) and realist relational ontology where negations require real instantiated counterpositives.',
    classicObjection:
      'Some Buddhist and Westernized interpreters object that treating "knowable" or "nameable" as omnipresent properties is already an uncritical Nyāya metaphysical dogma—dropping *kevalānvayī* attributes saves negative *vipakṣa* exclusion.',
    counterReply:
      'Even without theological omniscience, purely logical universal attributes like "self-identical" (`x = x`) or "being an existent entity" (*sattā* / "object of thought") inevitably arise in metaphysics—meaning any complete logic of inference MUST handle empty counter-domains cleanly.',
    seminarDebateMove:
      'Compare Gaṅgeśa’s *kevalānvayī* challenge directly to why Russell and Quine scrutinized universal properties like "self-identical" in formal ontology!',
    teachingAnalogy:
      'Checking "everyone in this room is breathing" by trying to interview "all non-breathers in the room" fails if zero non-breathers exist—so Gaṅgeśa shifts to checking whether *breathing* ever appears on any room-occupant’s "missing list"!',
  },
  {
    id: 'arg-barcan-necessitism',
    title: 'Prior’s Classical Proof of the Barcan Formula (Forcing Actualists into Free Modal Logic)',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    proponent: 'Arthur N. Prior (later defended positively by Timothy Williamson)',
    sourceWork: 'Prior, "Modality and Quantification in S5" (JSL, 1956); Williamson, Modal Logic as Metaphysics (2013)',
    premises: [
      'P1 (Classical Universal Instantiation): ∀x □Fx ⊢ □Fa (valid for every variable/name in standard FOL).',
      'P2 (S5 Modal Rule & Axiom B): In S5 (or K+T+B), □(∀x □Fx → □Fa) holds, allowing modal distribution and B-style converse transfer.',
      'P3 (Universal Generalization): Since `a` is arbitrary, generalizing across `a` inside/outside □ derives □∀x Fx from ∀x □Fx (via ◇∀x□Fx → ∀x ◇□Fx → ∀x Fx in S5).',
    ],
    bridgeRule: 'Unrestricted Classical Universal Instantiation combined with S5 symmetry (Axiom B: p → □◇p)',
    conclusion:
      'Classical FOL + S5 AUTOMATICALLY proves the Barcan Formula (∀x □Fx → □∀x Fx) and its corollary ∀x □∃y(y = x) ("Necessitism": everything exists necessarily)—forcing actualists to restrict classical quantifiers or adopt varying-domain Kripke semantics!',
    steelmanVersion:
      'Demonstrates that contingentism (the commonsense view that you might not have existed) is NOT free in modal logic: preserving contingent existence requires revising either classical quantifier rules (Kripke 1963) or S5!',
    classicObjection:
      'Actualists (Saul Kripke, Robert Adams, Alvin Plantinga) reply that unrestricted UI (`∀x Fx → Fa`) presupposes `a` exists in every world under consideration; Kripke (1963) drops open-formula UI and adopts varying-domain semantics with universal closures to preserve contingentism cleanly.',
    counterReply:
      'Williamson (2013) turns the tables: Kripke’s varying-domain machinery sacrifices simplicity and creates ugly "world-relative truth" puzzles for non-existent objects ("Wittgenstein could have been non-existent"—who is it that fails to exist?), arguing Necessitism + non-concrete possibilia is cleaner!',
    seminarDebateMove:
      'Show students that Prior proved the Barcan Formula inside *pure S5 + ordinary FOL* without adding a single special Barcan axiom—it is literally an unintended theorem unless you revise UI!',
    teachingAnalogy:
      'If every chess piece stays glued to the board across every possible game (Necessitism), classical rules work smoothly; letting pieces vanish off the board forces custom varying-domain refereeing.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-kripke-countermodel-modal',
    title: 'Modal & Quantified Modal Kripke Countermodel Construction Protocol',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    purpose:
      'A 5-phase operational method to prove modal invalidity or verify system dependency (K, D, T, B, S4, S5, GL, QML) by constructing minimal 1-to-3 world Kripke countermodels.',
    steps: [
      {
        phase: '1. Identify Target System & Structural Frame Rules',
        operation:
          'List exact frame restrictions permitted by the logic: K (none), D (serial), T (reflexive), B (symmetric), S4 (reflexive+transitive), S5 (equivalence), GL (transitive+irreflexive finite), QML (constant vs. varying domains).',
        edgeCaseFailure:
          'Using a reflexive world when testing GL (violates irreflexivity!) or a dead-end world when testing D (violates seriality).',
      },
      {
        phase: '2. Falsify the Main Conditional (P ⇒ C)',
        operation:
          'Anchor an actual world w₀ where every premise holds and the conclusion fails (e.g., to falsify □p → □□p, make w₀ ⊨ □p and w₀ ⊭ □□p).',
        edgeCaseFailure:
          'Trying to falsify `□(p → q)` by only checking w₀ itself when w₀ isn’t reflexive.',
      },
      {
        phase: '3. Spawn Minimum Accessible Witnesses',
        operation:
          'Unpack negated boxes (`w₀ ⊭ □φ` spawns an arrow `w₀Rw₁` with `w₁ ⊭ φ`) and positive diamonds (`w₀ ⊨ ◇ψ` spawns `w₀Rw₂` with `w₂ ⊨ ψ`), adding only necessary edges.',
        edgeCaseFailure:
          'Forgetting to propagate reflexive or transitive closure edges AFTER adding a witness—re-check every `w₀ ⊨ □α` across newly added reachable worlds!',
      },
      {
        phase: '4. Check Quantified Domain Expansion vs. Contraction',
        operation:
          'If quantifiers appear, specify D(w₀) and D(w₁) explicitly: expand D(w₁) ⊃ D(w₀) to falsify Barcan (`◇∃xFx → ∃x◇Fx`); shrink D(w₁) ⊂ D(w₀) to falsify Converse Barcan (`□∀xFx → ∀x□Fx`).',
        edgeCaseFailure:
          'Evaluating `∃x◇Fx` at w₀ using an object residing ONLY in w₁—existential quantifiers at w₀ range strictly over D(w₀)!',
      },
      {
        phase: '5. Audit Vacuous Boxes & Frame Closure',
        operation:
          'Verify all frame axioms (reflexivity/symmetry/transitivity/seriality) hold across EVERY node and confirm atomic truth assignments don’t conflict.',
        edgeCaseFailure:
          'Claiming `□p` is false at a blind dead-end world w₁ with no outgoing arrows (`□p` is vacuously TRUE at any dead-end!).',
      },
    ],
    workedCase: {
      scenario:
        'Test whether `□p → □□p` (Axiom 4) is valid in system T + B (Brouwersche: reflexive and symmetric), and test `◇∃x Fx → ∃x ◇Fx` in varying-domain S5.',
      diagnosis:
        'For T + B against Axiom 4: construct 3 worlds {w₀, w₁, w₂} with reflexive loops on all three and symmetric edges `w₀ ↔ w₁` and `w₁ ↔ w₂` (omitting `w₀ ↔ w₂`—non-transitive!). Set `p` true at w₀ and w₁, and false at w₂. Then at w₀, all accessible worlds {w₀, w₁} make p true (`w₀ ⊨ □p`), yet since `w₀Rw₁Rw₂` and `w₂ ⊭ p`, `w₁ ⊭ □p`, so `w₀ ⊭ □□p`! For varying-domain S5 against Barcan: set `D(w₀) = ∅`, `D(w₁) = {a}`, universal equivalence edges, `F^w₁ = {a}`: `w₀ ⊨ ◇∃xFx` (via w₁), yet `w₀ ⊭ ∃x◇Fx` (since D(w₀) is empty!).',
    },
    applyInDebateOrTeaching:
      'In seminars, never wave hands about modal necessity; draw 3 circles and arrows in 20 seconds to prove instantly whether a theological, epistemic, or metaphysical inference requires S4, S5, or constant domains.',
  },
  {
    id: 'proto-sequent-cut-elimination-audit',
    title: 'Proof-Theoretic Sequent, Harmony & Constructive Audit Protocol',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    purpose:
      'A 5-phase procedure for testing whether a formula holds intuitionistically vs. classically, checking structural rule dependencies, and auditing proposed logical constants for Harmony.',
    steps: [
      {
        phase: '1. Classical vs. Intuitionistic Sequent Classification',
        operation:
          'Formulate target as Γ ⊢ Δ: check if multiple formulas appear on the right (LK classical) or at most ONE formula on the right (LJ intuitionistic).',
        edgeCaseFailure:
          'Proving Peirce’s Law `((A → B) → A) → A` using classical `∨`-right multiple conclusions and claiming it holds constructively.',
      },
      {
        phase: '2. Kripke Persistence Countermodel for Non-Constructivity',
        operation:
          'If a candidate theorem looks dubious constructively (uses DNE, LEM, or `¬∀x Px → ∃x ¬Px`), build a branching monotonic Kripke tree `(W, ≤)` where truth grows upward.',
        edgeCaseFailure:
          'Letting an atom flip from True at base node `w₀` to False at upper node `w₁`—intuitionistic Kripke models require persistence (`w₀ ≤ w₁` preserves True)!',
      },
      {
        phase: '3. Structural Rule Dependency Trace',
        operation:
          'Inspect whether the derivation discards unused hypotheses (Weakening), merges two uses of one assumption (Contraction), or reorders assumptions (Exchange).',
        edgeCaseFailure:
          'Confusing additive vs. multiplicative conjunction: in sequent calculus with additive `∧L` (`A ⊢ C ⇒ A ∧ B ⊢ C`), `∧` hides Weakening inside its connective rule—unlike multiplicative linear tensor `A ⊗ B`, where dropping `B` genuinely requires Weakening!',
      },
      {
        phase: '4. Local Detour Normalization & Harmony Check',
        operation:
          'Pair each introduction rule directly with its elimination rule; verify that applying I followed immediately by E reduces smoothly back to the introduction inputs without leaking unprovable consequences.',
        edgeCaseFailure:
          'Accepting `tonk`-like rules just because both look syntactic and clean in isolation.',
      },
      {
        phase: '5. Curry–Howard Program Realizability Test',
        operation:
          'Translate the constructive proposition into a function type over arbitrary types A, B and verify whether a total, terminating λ-term can genuinely be written.',
        edgeCaseFailure:
          'Writing a recursive infinite loop `fix` and mistaking non-termination for a valid proof of `⊥` (`Void`).',
      },
    ],
    workedCase: {
      scenario:
        'Audit whether `¬(A ∧ B) ⊢ ¬A ∨ ¬B` (one direction of De Morgan’s Law) is valid in Intuitionistic Logic (LJ/IQC), and check why `¬A ∨ ¬B ⊢ ¬(A ∧ B)` differs.',
      diagnosis:
        'Direction 2 (`¬A ∨ ¬B ⊢ ¬(A ∧ B)`) IS intuitionistically valid: given either a proof of `A → ⊥` or `B → ⊥`, convert any pair `(a, b)` into `⊥`. Direction 1 (`¬(A ∧ B) ⊢ ¬A ∨ ¬B`) FAILS constructively! Build a 3-node Kripke tree: root `w₀` (neither A nor B holds) branching to `w₁` (only A holds) and `w₂` (only B holds). Nowhere does `A ∧ B` hold, so `w₀ ⊨ ¬(A ∧ B)`. Yet at `w₀`, `w₀ ⊭ ¬A` (since A holds at `w₁`) AND `w₀ ⊭ ¬B` (since B holds at `w₂`)—so `w₀ ⊭ ¬A ∨ ¬B`! Under Curry–Howard, knowing `(A × B) → Void` does not tell you *which* input throws away Void on its own.',
    },
    applyInDebateOrTeaching:
      'Use this exact De Morgan split (`¬(A ∧ B) ⊬_I ¬A ∨ ¬B`, whereas `¬(A ∨ B) ⊢_I ¬A ∧ ¬B` holds!) to teach constructive logic in five crisp minutes.',
  },
  {
    id: 'proto-paradox-diagnostic-triage',
    title: 'Semantic Paradox, Curry & Vagueness Triage Protocol',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    purpose:
      'A 5-phase operational diagnostic to classify any self-referential, circular, or vague paradox and identify which classical logical/semantic principle each competing solution sacrifices.',
    steps: [
      {
        phase: '1. Structural Mechanism Extraction',
        operation:
          'Determine whether the paradox relies on (a) negation self-reference (Liar, Russell), (b) negation-free conditional contraction (Curry), (c) non-circular infinite descent (Yablo), or (d) gradual boundary tolerance (Sorites).',
        edgeCaseFailure:
          'Lumping Curry’s Paradox with the Liar and proposing paraconsistent Explosion-blocking as a complete cure.',
      },
      {
        phase: '2. Isolate T-Schema vs. Logical Rule Fault Lines',
        operation:
          'Factor the derivation into Semantic Principles (T-capture/release, Naive Comprehension, tolerance premise) vs. Structural/Inference Rules (LEM, LNC, Explosion/DS, Contraction, MP).',
        edgeCaseFailure:
          'Missing hidden uses of *Contraction* inside ordinary Conditional Proof (`A ⊢ A → ⊥` to `⊢ A → ⊥`).',
      },
      {
        phase: '3. Test Gap (K₃ / Supervaluation) vs. Glut (LP) vs. Revision Behavior',
        operation:
          'Evaluate the paradoxical formula under Strong Kleene gap, LP glut, Supervaluation precisifications, and classical revision trajectories to observe exact failure points.',
        edgeCaseFailure:
          'Forgetting that Supervaluation validates `P ∨ ¬P` while invalidating rule-level Disjunction Elimination / Contraposition over "definitely" D.',
      },
      {
        phase: '4. Run the Strengthened Liar / Revenge Stress Test',
        operation:
          'Formulate `"This sentence is NOT exclusively true"` (or `"is gappy / false"` / `"is just false"`) inside the proposed language to detect whether Tarskian metalanguage ascent returns.',
        edgeCaseFailure:
          'Declaring paradox solved while using exclusion negation in your own paper’s prose without admitting it into the object theory.',
      },
      {
        phase: '5. Compute Net Expressive & Inferential Cost',
        operation:
          'Inventory what ordinary mathematical or natural-language inferences survive (e.g., does Disjunctive Syllogism survive? Conditional Proof? Bivalence? Untyped Truth?).',
        edgeCaseFailure:
          'Overlooking how restricting MP or Contraction weakens ordinary arithmetic induction inside truth-extended theories.',
      },
    ],
    workedCase: {
      scenario:
        'A theorist proposes solving both the Liar and Sorites paradoxes at once by adopting Strong Kleene K₃ with a "gap" value ½ ("Neither True nor False"), claiming bivalence failure cleanly dissolves all paradoxes.',
      diagnosis:
        'Step 1–3 show K₃ leaves `λ` at ½ without contradiction, and leaves borderline Sorites claims at ½. Step 4 triggers TWO immediate collapses: (1) Strengthened Liar `λ*` ("This sentence is false OR gappy") forces K₃ either to ban the word "gappy/not true" from the object language (reintroducing Tarski’s hierarchy!) or re-explode; (2) on Sorites, K₃ fails `P ∨ ¬P` ("Tim is bald or not bald") AND evaluates the conjunction `¬Heap(n) ∧ Heap(n+1)` to `½` at the border while making `∃n(¬Heap(n) ∧ Heap(n+1))` merely `½` rather than true—plus Curry’s sentence `γ ≡ (γ → ⊥)` STILL fails unless `→` avoids classical MP/Conditional Proof (in K₃, `γ → ⊥` using `¬γ ∨ ⊥` stays ½, blocking MP, which breaks ordinary conditional reasoning)!',
    },
    applyInDebateOrTeaching:
      'Use this 5-step triage matrix whenever reviewing any proposed "solution to the Liar/Sorites": no proposal is cost-free, and Step 4 (Revenge) + Step 2 (Curry) expose hidden compromises instantaneously.',
  },
  {
    id: 'proto-navya-nyaya-vyapti-parse',
    title: 'Nyāya Hetvābhāsa, Upādhi & Navya-Nyāya Avacchedaka Audit Protocol',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    purpose:
      'A 5-phase operational protocol bridging classical Nyāya–Buddhist inference (*trairūpya*/*hetvābhāsa*) with Navya-Nyāya precision (*pratiyogin*, *avacchedaka*, *kevalānvayī*) and *upādhi* counter-testing.',
    steps: [
      {
        phase: '1. Decompose Pakṣa, Sādhya, Hetu & Dṛṣṭānta',
        operation:
          'Extract Subject (pakṣa), Target Property (sādhya), Reason (hetu), and Illustrative Example (udāharaṇa), then check *pakṣadharmatā* (whether the hetu genuinely resides in the pakṣa).',
        edgeCaseFailure:
          'Missing *āśrayāsiddha* ("The sky-lotus is fragrant, because it is a lotus"—subject doesn’t exist!) or *svarūpāsiddha* ("Sound is eternal because visible").',
      },
      {
        phase: '2. Audit Dignāga’s Hetucakra & Five Hetvābhāsas',
        operation:
          'Check *sapakṣa* (positive agreeing loci) and *vipakṣa* (loci lacking sādhya): ensure *hetu* appears in ≥ 1 *sapakṣa* (else *asādhāraṇa*) and 0 *vipakṣas* (else *sādhāraṇa* or *viruddha*), and verify thesis isn’t *bādhita* or *satpratipakṣa*.',
        edgeCaseFailure:
          'Accepting a universal reason like "because knowable" on a disputed target (*anupasaṃhārin* when everything falls in the pakṣa leaving no *sapakṣa*/*vipakṣa*!).',
      },
      {
        phase: '3. Hunt for an Upādhi (Vitiating Condition)',
        operation:
          'Test whether a hidden condition U pervades the *sādhya* (`S → U`) while failing to pervade the *hetu* (`∃(H ∧ ¬U)`), plus run Dharmakīrti’s *svabhāva/kārya/anupalabdhi* grounding check.',
        edgeCaseFailure:
          'Demanding `U → S` as well—an *upādhi* only needs to pervade S (`S → U`), NOT be co-extensive with S!',
      },
      {
        phase: '4. Check for Kevalānvayī Collapse',
        operation:
          'Verify whether the *sādhya* is universally omnipresent (empty *vipakṣa*, e.g., "knowable" / "nameable"): if so, switch from negative *vyāpti* ("absent in *vipakṣa*") to Gaṅgeśa’s positive *Siddhāntalakṣaṇa*.',
        edgeCaseFailure:
          'Applying Dignāga’s 3rd *trairūpya* ("absent from all *vipakṣas*") literally when no *vipakṣa* exists anywhere in the ontology.',
      },
      {
        phase: '5. Index Relational Absences via Pratiyogin & Avacchedaka',
        operation:
          'When analyzing negative claims or non-perception (*anupalabdhi*), explicitly specify (a) the substratum (*anuyogin*), (b) the absent counterpositive (*pratiyogin*), (c) its limiting property (*pratiyogitāvacchedaka-dharma*), and (d) its limiting relation (*saṃbandha*).',
        edgeCaseFailure:
          'Concluding "no pot is on the floor" from "pot is absent *by inherence*" when the pot actually sits on the floor *by contact*!',
      },
    ],
    workedCase: {
      scenario:
        'Audit two arguments: (A) "All actions involving ritual animal killing produce demerit, because they are instances of violence" (Mīmāṃsā–Nyāya debate); (B) "The pot is nameable, because it is knowable."',
      diagnosis:
        'In (A), Step 3 identifies Mīmāṃsā’s classic *upādhi* counter-move: the condition "being prohibited by Veda" (*niṣiddhatva*) pervades the *sādhya* ("producing demerit"), yet allegedly fails to pervade the *hetu* ("violence" in ritual Vedic sacrifice)—forcing the debaters to contest whether scriptural injunction overrides universal moral *vyāpti*. In (B), Step 4 identifies "nameable" as *kevalānvayī* (universally omnipresent in Nyāya, zero *vipakṣa*), rendering Dignāga’s *vipakṣa*-exclusion vacuous and requiring Gaṅgeśa’s positive *Siddhāntalakṣaṇa*: knowability co-occurs with nameability, which is NOT the counterpositive of any absolute absence residing in the locus of knowability.',
    },
    applyInDebateOrTeaching:
      'Step 5 (*avacchedaka* relation-indexing) resolves modern scope and aspectual equivocations effortlessly ("present as employee, absent as shareholder") without translating into awkward predicate calculus.',
  },
  {
    id: 'proto-nonclassical-conditional-choice',
    title: 'Conditionals & Non-Classical Semantic Selection Protocol',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    purpose:
      'A 5-phase method for choosing and evaluating the right conditional operator (Material ⊃, Strict ⥽, Intuitionistic →_I, Relevance →_R, Linear ⊸, Counterfactual □→, Indicative Suppositional) without triggering hidden paradoxes.',
    steps: [
      {
        phase: '1. Classify Conditional Discourse Role',
        operation:
          'Identify whether the conditional expresses truth-functional boolean connection (⊃), modal necessity (□(A → B)), constructive transformation (→_I), counterfactual dependence (□→), or probabilistic indicative credence (`P(B|A)`).',
        edgeCaseFailure:
          'Modeling "If Oswald hadn’t shot Kennedy, someone else would have" (`□→`) with `⊃`—since Oswald DID shoot Kennedy, `¬O ⊃ S` is vacuously true!',
      },
      {
        phase: '2. Test Vacuous Truth & Paradoxes of Implication',
        operation:
          'Check behavior when antecedent A is false (`¬A ⊢ A → B`) or consequent B is true (`B ⊢ A → B`): acceptable in Boolean truth tables, fatal in relevance, counterfactuals, and casual English.',
        edgeCaseFailure:
          'Concluding "If the moon is cheese, 2+2=4" establishes topical causal relevance.',
      },
      {
        phase: '3. Audit Detachment (Modus Ponens) & Contraposition',
        operation:
          'Verify whether Modus Ponens (`A, A → B ⊢ B`) and Contraposition (`A → B ⊢ ¬B → ¬A`) hold: notice LP material `¬A ∨ B` FAILS Modus Ponens, and Lewis `□→` FAILS Contraposition!',
        edgeCaseFailure:
          'Assuming every operator written with an arrow `→` automatically obeys Modus Ponens and Contraposition.',
      },
      {
        phase: '4. Run Structural Resource & Triviality Checks',
        operation:
          'Check whether hypotheses can be dropped (Weakening) or duplicated (Contraction), and verify whether assigning `P(A → B) = P(B | A)` triggers Lewis Triviality.',
        edgeCaseFailure:
          'Mixing probabilistic conditional claims inside Boolean truth tables (`(A ⇒ B) ∧ (C ⇒ D)`) while preserving Adams’s Thesis.',
      },
      {
        phase: '5. Verify Embedding & Multi-Logic Translation Safety',
        operation:
          'Ensure cross-logic comparisons respect the target semantics (e.g., use Gödel–Gentzen translation for classical-to-intuitionistic FOL, or `!A ⊸ B` for Linear Logic).',
        edgeCaseFailure:
          'Assuming `A → B` means the exact same thing when debating an intuitionist, dialetheist, and classical logician (Quine’s change-of-subject warning).',
      },
    ],
    workedCase: {
      scenario:
        'Evaluate: (1) "If Shakespeare didn’t write Hamlet, someone else did" (indicative) vs. "If Shakespeare hadn’t written Hamlet, someone else would have" (subjunctive counterfactual), and (2) evaluate `A, ¬A ∨ B ⊢ B` in Priest’s LP.',
      diagnosis:
        'Step 1 separates Ernest Adams’s classic indicative/counterfactual pair: knowing Hamlet exists makes the *indicative* true (someone wrote it!), while the *subjunctive counterfactual* (`¬S □→ E`) is false because at the closest worlds where Shakespeare never wrote Hamlet, nobody else independently penned that exact play! Meanwhile, Step 3 catches the LP conditional trap: in pure LP without a separate detachable arrow, `¬A ∨ B` is NOT detachable when `A = Both` and `B = False`.',
    },
    applyInDebateOrTeaching:
      'Adams’s Shakespeare pair ("didn’t" vs. "hadn’t") proves in 10 seconds to any audience that indicative and counterfactual conditionals obey fundamentally different semantics.',
  },
];

export const addedWisdom: string[] = [
  'Chrysippus Preceded Boole: Stoic logic treated whole propositions and five indemonstrables two millennia before Frege—Aristotle never held a monopoly on ancient deduction.',
  'Modern FOL Empties the Square: Interpreting "All S are P" as ∀x(Sx → Px) leaves ONLY the diagonal Contradictories standing; empty classes like unicorns shatter Subalternation and Contrariety.',
  'NAND and NOR Rule Alone: Either the Sheffer stroke (|) or Peirce arrow (↓) generates all 2^(2^n) Boolean truth functions, whereas {∧, ∨, →, ↔} without negation is forever trapped in True-in/True-out.',
  'Hilbert vs. Natural Deduction: Hilbert systems hoard power in axioms and need a metatheoretic Deduction Theorem; Natural Deduction discharges temporary assumptions directly via symmetric rules.',
  'Compactness Forces Non-Standard Worlds: Because every finite subset of {c > 0, c > 1, ...} + PA fits in ℕ, FOL cannot forbid infinite non-standard integers—nor even define "finite."',
  'Skolem’s Paradox Is Relational, Not Contradictory: A countable model M of ZFC contains no *internal* bijection counting ℝ^M; the bijection counting M lives strictly outside M.',
  'Full vs. Henkin Second-Order Logic: Full SOL is categorical (pins down ℕ and ℝ) yet incomplete and non-compact; Henkin SOL restores completeness by turning SOL into two-sorted FOL—reviving non-standard models.',
  'Lindström’s Goldilocks Fence: First-Order Logic is the uniquely strongest regular logic preserving BOTH Compactness and Downward Löwenheim–Skolem.',
  'Modal Graph Cheat Sheet: D = Serial; T = Reflexive; B = Symmetric; 4 = Transitive; 5 = Euclidean; GL = Transitive + Converse Well-Founded (irreflexive!).',
  'Never Apply Deduction Theorem Blindly Across Necessitation: `p ⊢ □p` is FALSE for contingent p; `⊢ p` implies `⊢ □p` ONLY when p relies on zero assumptions.',
  'Barcan vs. Converse Barcan: Barcan (`∀x□ → □∀x`) forbids *expanding* domains (new alien objects); Converse Barcan forbids *shrinking* domains (contingent actuals vanishing).',
  'Deontic Logic Drops T for D: Moral rules get broken (`Oφ ⊬ φ`), replacing reflexivity with seriality—yet Chisholm’s contrary-to-duty paradox still forces dyadic `O(B | A)`.',
  'Fitch’s Knowability Bomb: Adding Weak Anti-Realism (`p → ◇Kp`) to classical factive `K` blows up via `(p ∧ ¬Kp)` into full actual omniscience (`∀p(p → Kp)`).',
  'Cut-Elimination ≠ FOL Decidability: Gentzen’s Hauptsatz enforces the Subformula Property and proves logic consistent, yet quantifier contraction still prevents deciding arbitrary FOL formulas.',
  'Löb Beats Intuition: In PA, proving `(□φ → φ)` implies `PA ⊢ φ` already—so PA’s provability logic is GL, rejecting Axiom T (`□φ → φ`) precisely to obey Gödel 2.',
  'Tennenbaum’s Computational Moat: Although infinitely many countable non-standard models of PA exist, standard ℕ is the *only* model whose `+` and `×` are Turing-computable.',
  'Rice’s Theorem Watches Semantics, Not Syntax: Every non-trivial extensional property of computed functions is undecidable, while syntactic code properties (`< 100 states`) remain decidable.',
  'Curry–Howard Unifies Proof and Code: Propositions = Types; Proofs = Terminating Programs; Implication = Function; Classical DNE = Control Jump `call/cc`.',
  'Glivenko Stops at Quantifiers: Propositional classical `⊢_C φ` matches intuitionistic `⊢_I ¬¬φ`, yet `¬¬∀x(Px ∨ ¬Px)` fails intuitionistic Kripke trees—requiring the full Gödel–Gentzen negative translation.',
  'K₃ vs. LP Twin Mirror: Same three-valued truth tables! Designating `{1}` makes K₃ paracomplete (zero tautologies, keeps DS); designating `{1, ½}` makes LP paraconsistent (keeps tautologies, drops DS/MP).',
  'Yablo Kills "Just Ban Self-Reference": An infinite forward-only list `S_n = "∀k>n, ¬Tr(S_k)"` yields paradox with zero loops.',
  'Revenge Follows Every Quarantine: Call the Liar "gappy" or "glutty," and the Strengthened Liar ("This sentence is false OR gappy") forces metalanguage ascent.',
  'Adams’s Shakespeare Pair & Lewis Triviality: "If Oswald didn’t shoot..." vs. "hadn’t shot..." splits indicatives from counterfactuals, while Lewis proved no standard truth-proposition universally satisfies `P(A ⇒ B) = P(B | A)`.',
  'Gaṅgeśa’s Kevalānvayī Insight: Negative `vipakṣa` exclusion breaks when the target property is universally present ("knowable → nameable"), demanding positive *Siddhāntalakṣaṇa* indexed by *avacchedaka* limitors.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-classical-stoic-square',
    topic: 'Existential Import & The Stoic–Aristotelian Divide',
    subfield: LOGIC_SUBFIELD_NAMES.CLASSICAL,
    noviceExplanation:
      'Aristotle’s logic evaluates noun-classes ("All dogs are mammals") assuming those classes actually contain members, whereas Chrysippus’s Stoic logic wired whole sentences together ("If it is day, it is light") and modern predicate logic treats "All unicorns are blue" as vacuously true because no unicorns exist to contradict it.',
    expertDefense:
      'Translating "All S are P" as `∀x(Sx → Px)` decouples truth conditions from presupposed non-emptiness, preserving clean monotonicity and Boolean duality while invalidating traditional Subalternation, Contrariety, Subcontrariety, and Darapti—leaving only the diagonal Contradictories intact unless `∃x Sx` is added explicitly.',
    socraticSequence: [
      'If zero unicorns exist in the universe, is there any unicorn that fails to be blue?',
      'If there is no counterexample unicorn, does `∀x(Unicorn(x) → Blue(x))` come out True or False?',
      'And if "All unicorns are blue" AND "No unicorns are blue" are BOTH vacuously true, what just happened to Aristotle’s Square of Opposition?',
    ],
    memorableAnalogy:
      'A strict store rule "Every purple elephant entering this bank gets arrested" isn’t violated when zero purple elephants ever walk through the door—modern logic calls the rule vacuously satisfied!',
    commonAudienceTrap:
      'Thinking "Some S are P" still follows automatically from "All S are P," or assuming Aristotle invented propositional Modus Ponens before Chrysippus.',
  },
  {
    id: 'script-fol-skolem-lindstrom',
    topic: 'Compactness, Skolem’s Paradox & Lindström’s Boundary',
    subfield: LOGIC_SUBFIELD_NAMES.FOL_MODEL,
    noviceExplanation:
      'First-order logic is famously complete and compact—meaning if every finite subset of axioms works, the whole infinite set works too—but that exact flexibility makes first-order axioms blind to infinity, letting even set theory shrink into a countable model where "uncountable" only means no counting list sits inside the box.',
    expertDefense:
      'Lindström’s Theorem (1969) proves this trade-off is mathematically forced: First-Order Logic is the maximally expressive regular logic preserving both Compactness and Downward Löwenheim–Skolem. Upgrading to Full Second-Order Logic categorizes ℕ and ℝ uniquely up to isomorphism while destroying completeness and compactness, whereas Henkin semantics restores completeness precisely by behaving like two-sorted FOL.',
    socraticSequence: [
      'Suppose we add a mystery number `c` plus infinitely many axioms `c > 0`, `c > 1`, `c > 2`, ... to arithmetic—can any finite batch of those axioms fail in ordinary ℕ?',
      'Then by Compactness, what kind of number MUST exist in a model satisfying the entire infinite list?',
      'If a countable model M of ZFC leaves out the external bijection counting its reals, does M contradict Cantor’s theorem internally?',
    ],
    memorableAnalogy:
      'First-order logic is like a camera with great battery life (completeness) and wide zoom (compactness) whose pixel resolution stops right at ℵ₀—you need second-order glass to distinguish countable from uncountable, and the lens immediately loses autofocus!',
    commonAudienceTrap:
      'Thinking Skolem’s Paradox proves Cantor’s diagonal proof was mistaken, or saying "Second-order logic is complete" without distinguishing Full from Henkin semantics.',
  },
  {
    id: 'script-modal-barcan-fitch',
    topic: 'Kripke Accessibility, Barcan Domains & Fitch’s Knowability Bomb',
    subfield: LOGIC_SUBFIELD_NAMES.MODAL,
    noviceExplanation:
      'Modal logic evaluates "necessarily" (□) and "possibly" (◇) across networks of accessible worlds: changing whether worlds see themselves (T), look back (B), or hold fixed inhabitants (Barcan) transforms necessity, moral obligation (KD), and knowledge—even exposing why "every truth can be known" logically collapses into "every truth IS known."',
    expertDefense:
      'By mapping modal schemas to relational frame conditions (Sahlqvist correspondence), Kripke semantics separates metaphysical S5 from deontic KD (which drops T to permit rule-breaking and runs into Chisholm’s contrary-to-duty dilemma) and epistemic S4/S5—where Fitch’s 1963 argument uses factivity and conjunction distribution on `(p ∧ ¬Kp)` to collapse `∀p(p → ◇Kp)` into `∀p(p → Kp)`.',
    socraticSequence: [
      'If `□p` meant "You ought to keep your promise," would `□p → p` be true in the real world?',
      'Suppose a possible world contains your unborn twin sister who doesn’t exist here—which formula breaks: `◇∃x Fx → ∃x ◇Fx` or `∃x ◇Fx → ◇∃x Fx`?',
      'What happens if we feed the specific truth `"Nobody ever knows p"` into the anti-realist principle `"Every truth can be known"`?',
    ],
    memorableAnalogy:
      'Possible worlds are connected airports: T guarantees every airport has a local shuttle back to itself, S5 makes every city in a cluster one flight apart, and Barcan forbids new passengers from boarding planes in alternate cities.',
    commonAudienceTrap:
      'Applying the Deduction Theorem across Necessitation (`p → □p`) or confusing shrinking vs. expanding domain counterexamples to Barcan and Converse Barcan.',
  },
  {
    id: 'script-metalogic-lob-tennenbaum',
    topic: 'Cut-Elimination, Löb’s Theorem & Tennenbaum’s Non-Computable Models',
    subfield: LOGIC_SUBFIELD_NAMES.METALOGIC,
    noviceExplanation:
      'Beyond Gödel’s 1931 incompleteness, proof theory and computability trace sharper limits: Gentzen proved pure logic never needs secret shortcuts (Cut-elimination), Löb proved arithmetic cannot affirm its own soundness for unproven claims, and Tennenbaum proved non-standard models of arithmetic can never be simulated on any computer.',
    expertDefense:
      'Gentzen’s Hauptsatz yields the Subformula Property (and ordinal analysis to ε₀ establishes Con(PA) externally), Solovay’s completeness theorem pins PA’s provability laws strictly to irreflexive transitive GL (`□(□φ → φ) → □φ`), and Tennenbaum’s recursive-inseparability proof guarantees that every non-standard countable model of PA makes both `+` and `×` uncomputable—pairing naturally with Rice’s Theorem and Curry–Howard normalization.',
    socraticSequence: [
      'If PA could prove the reflection axiom `□p → p` for arbitrary `p`, what happens the instant we plug in `p = (0 = 1)`?',
      'Why doesn’t Gentzen’s Subformula Property make full first-order logic decidable like propositional logic?',
      'If Compactness builds non-standard infinite integers inside models of PA, why can’t a programmer build an emulator running non-standard addition?',
    ],
    memorableAnalogy:
      'Standard natural numbers ℕ are the ONLY model of PA with functioning silicon hardware (Tennenbaum); every non-standard impostor hides an uncomputable Halting Oracle inside its multiplication table!',
    commonAudienceTrap:
      'Thinking arithmetic provability obeys S4/S5 (`□φ → φ`), thinking Cut-elimination makes FOL decidable, or applying Rice’s Theorem to syntactic line counts.',
  },
  {
    id: 'script-nonclassical-substructural-fde',
    topic: 'Intuitionism, Linear Resource Logic & FDE/LP Paraconsistency',
    subfield: LOGIC_SUBFIELD_NAMES.NONCLASSICAL,
    noviceExplanation:
      'Non-classical logics don’t mean "sloppy thinking"—they track stricter rules: Intuitionism demands constructive proof witnesses (like computer programs), Relevance insists premises share topics with conclusions, Linear Logic treats formulas like spendable tokens, and FDE/LP safely contain database contradictions without exploding.',
    expertDefense:
      'By separating Gentzen’s structural rules (Weakening, Contraction, Exchange) from operational connective laws, substructural logics isolate exact sources of classical paradoxes; meanwhile, moving across Belnap’s 4-valued bilattice `{T, F, Both, Neither}` demonstrates how K₃, LP, and FDE adjust designated truth preservation while either preserving classical tautologies (LP) or maintaining information-monotonicity (K₃).',
    socraticSequence: [
      'In Priest’s Logic of Paradox (LP), if `A` is Both-True-and-False, does the classical Law of Non-Contradiction formula `¬(A ∧ ¬A)` evaluate to designated or undesignated?',
      'If I hand you one $5 token and say `$5 ⊸ Coffee` and `$5 ⊸ Tea`, why does dropping Contraction stop you from getting `Coffee ⊗ Tea`?',
      'Why does Intuitionism insist `¬(P ∨ ¬P)` is false even though it refuses to assert `P ∨ ¬P` generally?',
    ],
    memorableAnalogy:
      'Classical logic is digital copy-paste where reading a note leaves unlimited free copies; Linear Logic is a physical concert ticket torn at the gate!',
    commonAudienceTrap:
      'Believing paraconsistent logic denies `¬(A ∧ ¬A)` (it rejects *Explosion*, NOT necessarily the LNC formula!) or extending Glivenko’s propositional `¬¬` theorem directly to FOL.',
  },
  {
    id: 'script-paradoxes-truth-vagueness',
    topic: 'Kripke vs. Revision Truth, Curry, Yablo & Sorites Vagueness',
    subfield: LOGIC_SUBFIELD_NAMES.PARADOXES,
    noviceExplanation:
      'Semantic paradoxes and Sorites heaps stress-test truth and language: Kripke lets ungrounded Liars sit in a truth gap, Revision Theory watches them oscillate classically forever, Yablo builds contradiction without self-reference, Curry destroys conditionals without negation, and Revenge sneaks back whenever we try to name the gap inside the language.',
    expertDefense:
      'Comparing Kripke’s monotone Strong Kleene fixed points against Gupta–Belnap classical revision sequences isolates dynamic oscillation from ungroundedness, while Curry’s Paradox (`γ ↔ (γ → ⊥)`) reveals Contraction—not negation—as the lethal driver of triviality; in vagueness, Kit Fine’s non-truth-functional Supervaluationism preserves classical tautologies only at the cost of existential non-witnessing and higher-order vagueness, contrasting sharply with Williamson’s classical Epistemicism.',
    socraticSequence: [
      'Can you point to ANY occurrence of the symbol `¬` (negation) inside Curry’s Paradox `"If this sentence is true, 0=1"`?',
      'Suppose we label the Liar sentence "Neither True nor False"—what happens immediately to `"This sentence is False OR Neither"`?',
      'In Supervaluationism, how can `"There exists an exact hair-count turning non-bald into bald"` be supertrue when *no* specific number is supertrue?',
    ],
    memorableAnalogy:
      'Curry’s Paradox is a Trojan Horse inside implication itself: locking the negation gate against Liar contradictions leaves the conditional gate wide open.',
    commonAudienceTrap:
      'Diagnosing Curry’s Paradox as a negation contradiction, claiming Yablo’s Paradox uses circular self-reference, or treating Kripke’s 1975 theory as dialetheist.',
  },
  {
    id: 'script-indian-hetuvidya-navya-jaina',
    topic: 'Trairūpya, Upādhi, Navya-Nyāya Avacchedaka & Jaina Syādvāda',
    subfield: LOGIC_SUBFIELD_NAMES.INDIAN,
    noviceExplanation:
      'Indian logic built an astonishing formal engine without symbolic quantifiers: Dignāga’s 9-cell Wheel of Reasons, Nyāya’s *upādhi* condition test, Dharmakīrti’s causal/identity grounding of *vyāpti*, Gaṅgeśa’s hyper-precise *avacchedaka* limitors, and Jaina sevenfold standpoint predication (*syādvāda*).',
    expertDefense:
      'Where Dignāga’s *vipakṣa* exclusion and Nyāya’s *Vyāptipañcaka* collapse on universally omnipresent (*kevalānvayī*) properties lacking real counter-examples, Gaṅgeśa’s *Siddhāntalakṣaṇa* formulates positive locus-co-occurrence indexed via *pratiyogin* and *avacchedaka* limitors (distinguishing contact vs. inherence absences), standing cleanly beside Dharmakīrti’s nominalist *apoha*, Nāgārjuna’s *prasajya* *catuṣkoṭi*, and Mallavādin’s multi-aspect *saptabhaṅgī*.',
    socraticSequence: [
      'Why does "The hill has smoke because it has fire" look fine in kitchens, yet fail completely when tested against a red-hot iron ball?',
      'If literally *everything* in Nyāya ontology is knowable and nameable, where do you go to inspect the *vipakṣa* ("locus lacking nameability")?',
      'How can a pot simultaneously be *present* on a table (by contact) and *absent* from that exact same table (by inherence)?',
    ],
    memorableAnalogy:
      'Navya-Nyāya’s *avacchedaka* is like a legal contract’s fine print ("present *qua* tenant, absent *qua* owner")—disambiguating scope and relation without writing a single Greek quantifier!',
    commonAudienceTrap:
      'Translating Jaina *syāt* as weak epistemic uncertainty ("maybe") or conflating Madhyamaka *prasajya* cancellation with Jaina multi-aspect realism.',
  },
  {
    id: 'script-phil-logic-conditionals-pluralism',
    topic: 'Lewis Counterfactuals, Triviality, Harmony & Logical Pluralism',
    subfield: LOGIC_SUBFIELD_NAMES.PHIL_LOGIC,
    noviceExplanation:
      'Philosophy of logic asks the deepest questions behind the symbols: why "If Shakespeare hadn’t written Hamlet" obeys closest-world closeness rather than truth tables, why conditional probabilities clash with proposition probabilities (Lewis Triviality), why "tonk" fails harmony, and whether one true logic rules or multiple validities coexist.',
    expertDefense:
      'From Carroll’s Tortoise regress and Frege’s *Sinn*/*Bedeutung* Slingshot pressures to Stalnaker–Lewis counterfactual sphere-shifting, Lewis’s 1976 triviality theorem against Adams’s Thesis, Belnap–Dummett proof-theoretic harmony, and Beall–Restall’s Generalized Tarski’s Thesis versus Williamson–Hjortland anti-exceptionalism, logic emerges as a contested foundational discipline continuous with semantics, probability, and metaphysics.',
    socraticSequence: [
      'Consider "If it were raining, it wouldn’t be pouring" vs. "If it were pouring, it wouldn’t be raining"—why do counterfactuals break Contraposition?',
      'If a random die hasn’t been rolled yet, what is the probability of `"If it lands 6, it lands 1"` compared to the material conditional `(Roll=6) ⊃ (Roll=1)`?',
      'If one person defines validity over complete worlds and another over constructive proofs, are they disagreeing—or describing two distinct valid consequence relations?',
    ],
    memorableAnalogy:
      'Testing conditionals on rare antecedents is like checking a bridge with zero traffic: material implication passes trivially (`0.83`), while real conditional probability spots the crash (`0.00`)!',
    commonAudienceTrap:
      'Treating counterfactuals as obeying Antecedent Strengthening, confusing `P(A ⊃ B)` with `P(B | A)`, or assuming Quine regarded classical logic as immune to revision.',
  },
];
