import type { PhilosophySuite } from '../../types/philosophy';

const metaphysics: PhilosophySuite = {
  id: 'metaphysics',
  code: '01',
  title: 'Metaphysics',
  subtitle: 'Being, Substance, Modality, Identity & Grounding',
  group: 'Core Foundations',
  guideWords: 'OUSIA — GROUNDING',
  summary:
    'Metaphysics investigates the fundamental structure of reality: what kinds of entities exist, what makes substances persist or possess essential properties, how modality and causation operate, and what non-causal grounding relations organize reality into fundamental and derivative strata.',
  primarySources: [
    'Aristotle, Categories (esp. Ch. 5, 2a11–4b19) & Metaphysics (Books Gamma, Zeta, Theta, Lambda)',
    'Plato, Phaedo, Republic (Books V–VII), & Parmenides',
    'Kanada, Vaisheshika Sutra; Nagarjuna, Mulamadhyamakakarika (MMK)',
    'G. W. Leibniz, Discourse on Metaphysics (1686) & Monadology (1714)',
    'David Hume, A Treatise of Human Nature (1739–40, Book I, Part IV)',
    'Immanuel Kant, Critique of Pure Reason (A1781 / B1787)',
    'W. V. O. Quine, "On What There Is" (1948)',
    'Saul Kripke, Naming and Necessity (1980)',
    'Derek Parfit, Reasons and Persons (1984, Part III)',
    'David Lewis, On the Plurality of Worlds (1986)',
    'Kit Fine, "Essence and Modality" (1994) & "Guide to Ground" (2012)',
    'Jonathan Schaffer, "On What Grounds What" (2009)',
  ],
  etymologyLexicon: [
    {
      term: 'Ousia',
      transliteration: 'οὐσία',
      tradition: 'Ancient Greek (Aristotle)',
      meaning:
        'Literally "beingness" or "substance" (from einai, to be). In Aristotle’s Categories, primary ousia is the individual concrete thing (e.g., this horse, Socrates) that underlies predication without being predicated of anything else; in Metaphysics Zeta, it is investigated as form (eidos) and essence (to ti en einai).',
      source: 'Aristotle, Categories 5 (2a11–19); Metaphysics Z.3, Z.17',
    },
    {
      term: 'To ti ēn einai',
      transliteration: 'τὸ τί ἦν εἶναι',
      tradition: 'Ancient Greek (Aristotle)',
      meaning:
        'Literally "what it was to be" (rendered in Latin as quidditas, "whatness", or essentia). Denotes the real essence of a thing expressed by its definition, distinguishing necessary-to-what-it-is traits from mere accidents (symbebekota).',
      source: 'Aristotle, Metaphysics Z.4 (1029b13–1030a17)',
    },
    {
      term: 'Svabhāva',
      transliteration: 'स्वभाव',
      tradition: 'Indian Buddhist / Madhyamaka',
      meaning:
        'Literally "own-being", "intrinsic nature", or "self-existence". An entity with svabhava would exist independently of causes, conditions, or conceptual imputation; Nagarjuna argues all phenomena (dharmas) are empty (sunya) of svabhava because they arise dependently.',
      source: 'Nagarjuna, Mulamadhyamakakarika Ch. 15 & Ch. 24.18',
    },
    {
      term: 'Samavāya',
      transliteration: 'समवाय',
      tradition: 'Indian Vaisheshika-Nyaya',
      meaning:
        'Inherence: an eternal, non-separable relation linking substances (dravya) to their qualities (guna) and motions (karma), wholes to parts, and particulars to universals (samanya). Contrasted with temporary contact (samyoga).',
      source: 'Kanada, Vaisheshika Sutra 7.2.26; Prashastapada, Padarthadharmasangraha',
    },
    {
      term: 'Grounding',
      tradition: 'Contemporary Analytic Metametaphysics',
      meaning:
        'A hyperintensional, asymmetric, irreflexive, non-causal relation of metaphysical dependence ("in virtue of"), capturing what is metaphysically prior to or more fundamental than what, finer-grained than modal supervenience.',
      source: 'Kit Fine, "Guide to Ground" (2012); Jonathan Schaffer, "On What Grounds What" (2009)',
    },
    {
      term: 'Haecceity',
      transliteration: 'haecceitas ("thisness")',
      tradition: 'Medieval Scholastic (Duns Scotus) & Analytic Modal Metaphysics',
      meaning:
        'The non-qualitative property of being this exact individual (e.g., being Socrates), invoked to explain individuation and transworld identity without reducing individuality to a bundle of qualitative universals.',
      source: 'John Duns Scotus, Ordinatio II, d. 3; Robert M. Adams, "Primitive Thisness and Primitive Identity" (1979)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Ontology, Categories & Classical Substance',
      competency:
        'Distinguish ontology (what exists) from metaphysics (the nature and structure of what exists); identify universals vs. particulars, primary vs. secondary substance, and monism vs. dualism.',
      diagnosticCheck:
        'Can you explain why Aristotle rejects Plato’s separate Forms in favor of immanent substantial forms, and state Quine’s criterion of ontological commitment?',
    },
    {
      tier: 'Intermediate',
      focus: 'Identity Over Time, Causation & Modality',
      competency:
        'Evaluate endurantism vs. perdurantism, psychological vs. biological continuity of personal identity, Humean regularity vs. counterfactual causation, and Kripkean rigid designation.',
      diagnosticCheck:
        'Can you articulate why "Hesperus = Phosphorus" is necessary a posteriori for Kripke while "Socrates is human" raises a tension between modal and essentialist definitions?',
    },
    {
      tier: 'Advanced',
      focus: 'Modal Realism, Composition & Finean Essence',
      competency:
        'Contrast Lewisian modal realism with ersatz actualism, analyze the Special Composition Question (nihilism, organicism, universalism), and distinguish Finean essence from mere modal necessity.',
      diagnosticCheck:
        'Can you reconstruct Kit Fine’s Socrates / {Socrates} counterexample and show why modal necessity fails to capture essence?',
    },
    {
      tier: 'Expert',
      focus: 'Grounding, Fundamentality, Structuralism & Sunyata',
      competency:
        'Formalize hyperintensional grounding vs. supervenience, evaluate Schaffer’s priority monism against microphysical pluralism, and compare Ontic Structural Realism with Nagarjuna’s emptiness of svabhava.',
      diagnosticCheck:
        'Can you distinguish supervenience (modal covariance) from grounding (asymmetric explanation) and test whether grounding itself requires a further ground (meta-grounding)?',
    },
  ],
  coreConcepts: [
    {
      id: 'aristotelian-ousia',
      name: 'Primary vs. Secondary Ousia & Hylomorphism',
      tier: 'Basic',
      definition:
        'In the Categories, primary substance (prote ousia) is the concrete individual subject (this human, this horse) that is neither "said of" nor "in" a subject; secondary substances are species and genera. In Metaphysics Zeta, substance is analyzed hylomorphically as a compound of matter (hyle) and form (morphe/eidos).',
      mechanism:
        'Matter provides the principle of potentiality and individuation in the composite, while form provides actuality, intelligibility, and essence—solving change without creation ex nihilo.',
      primarySource: 'Aristotle, Categories 5 (2a11–3a6); Metaphysics Z.7–8, H.1–2',
      recallAnchor: 'Categories: individual is primary; Metaphysics Z: form is primary.',
    },
    {
      id: 'quinean-ontological-commitment',
      name: 'Quinean Ontological Commitment',
      tier: 'Basic',
      definition:
        'The meta-ontological thesis that a theory is committed to those entities—and only those—over which its bound variables must range in first-order canonical notation to make the theory true: "To be is to be the value of a variable."',
      mechanism:
        'Singular names can be eliminated via Russellian descriptions or Quinean predicates (e.g., "pegasizes"), shifting existential commitment from referring names to existential quantification (∃x Fx) inside our best regimented scientific theory.',
      primarySource: 'W. V. O. Quine, "On What There Is" (Review of Metaphysics, 1948)',
      recallAnchor: 'Predicates do not commit; bound variables (∃x) do.',
    },
    {
      id: 'persistence-endurantism-perdurantism',
      name: 'Persistence: Endurantism vs. Perdurantism',
      tier: 'Intermediate',
      definition:
        'Endurantism (3Dism) holds that persisting objects are wholly present at each moment they exist; perdurantism (4Dism) holds that objects persist by having distinct temporal parts at different times (worms in spacetime).',
      mechanism:
        'Perdurantism dissolves the Problem of Temporary Intrinsics (how the same poker can be both hot at t1 and cold at t2) by assigning "being hot" to temporal part P-at-t1 and "being cold" to P-at-t2, whereas endurantists must relativize properties to times.',
      primarySource: 'David Lewis, On the Plurality of Worlds (1986, pp. 202–204); Sally Haslanger, "Persistence Through Time" (2003)',
      recallAnchor: 'Endure = wholly present at each t; Perdure = temporal parts across t.',
    },
    {
      id: 'kripke-rigid-designation',
      name: 'Rigid Designators & Necessary A Posteriori',
      tier: 'Intermediate',
      definition:
        'A rigid designator picks out the same individual in every possible world in which that individual exists. Proper names and natural kind terms (unlike most definite descriptions) designate rigidly.',
      mechanism:
        'Because "Hesperus" and "Phosphorus" rigidly designate Venus, if they are identical in the actual world they are identical in all possible worlds (metaphysical necessity), even though discovering this identity requires empirical astronomy (epistemic a posteriori).',
      primarySource: 'Saul Kripke, Naming and Necessity (1980, Lectures I–III)',
      recallAnchor: 'Metaphysical necessity ≠ epistemic apriority.',
    },
    {
      id: 'lewis-modal-realism',
      name: 'Lewisian Modal Realism & Counterpart Theory',
      tier: 'Advanced',
      definition:
        'The thesis that possible worlds are concrete, causally and spatiotemporally isolated universes just as real as our actual world, where "actual" is an indexical referring to whichever world the speaker inhabits.',
      mechanism:
        'Because concrete individuals cannot literally inhabit multiple causally isolated worlds, transworld claims ("Humphrey could have won") are analyzed via similarity-based counterparts in other worlds rather than strict numerical transworld identity.',
      primarySource: 'David Lewis, On the Plurality of Worlds (1986); "Counterpart Theory and Quantified Modal Logic" (1968)',
      recallAnchor: 'Other worlds are concrete; "actual" is an indexical like "here".',
    },
    {
      id: 'fine-essence-and-grounding',
      name: 'Finean Essence & Hyperintensional Grounding',
      tier: 'Expert',
      definition:
        'Kit Fine separates essence from modal necessity and separates grounding from supervenience. Socrates essentially belongs to humanity, yet it is necessary—without being part of Socrates’ essence—that he belongs to the singleton set {Socrates}.',
      mechanism:
        'Grounding is an asymmetric, irreflexive, transitive, hyperintensional explanatory relation ("A holds in virtue of B"). Even if two facts are necessarily co-extensive (like p and p ∧ (q ∨ ¬q), or Socrates and {Socrates}), one asymmetrically grounds the other.',
      primarySource: 'Kit Fine, "Essence and Modality" (1994); "Guide to Ground" (2012)',
      recallAnchor: 'Essence > Modality (Socrates vs {Socrates}); Grounding > Supervenience.',
    },
    {
      id: 'priority-monism',
      name: 'Priority Monism vs. Existence Monism',
      tier: 'Expert',
      definition:
        'Existence monism (attributed to Parmenides or Horgan & Potrč’s blobjectivism) claims only one concrete object exists. Priority monism (Jonathan Schaffer) accepts many concrete objects but holds that the cosmos as a whole is ontologically prior to—and grounds—its proper parts.',
      mechanism:
        'Motivated by quantum entanglement (non-separability of entangled states) and the possibility of gunk (matter infinitely divisible with no bottom-level atoms), priority monism places fundamentality at the top (the whole cosmos) rather than the bottom.',
      primarySource: 'Jonathan Schaffer, "Monism: The Priority of the Whole" (Philosophical Review, 2010)',
      recallAnchor: 'Existence monism: 1 thing exists; Priority monism: 1 fundamental whole grounds parts.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-substance-to-grounding',
      title: 'From Platonic Forms to Hyperintensional Grounding',
      arcSummary:
        'Tracks how metaphysics evolved from seeking transcendent exemplars, to immanent substances, to Quinean existence lists, and finally to neo-Aristotelian grounding structure.',
      steps: [
        {
          stepNumber: 1,
          label: 'Transcendent Forms',
          thinkerOrText: 'Plato, Phaedo & Republic VI–VII',
          claim: 'Sensible particulars are mutable and depend on eternal, mind-independent Forms (eide) via participation (methexis).',
          transitionWhy: 'Aristotle objects that separated Forms cannot explain motion or individual substance without multiplying entities (Third Man).',
        },
        {
          stepNumber: 2,
          label: 'Immanent Hylomorphic Substance',
          thinkerOrText: 'Aristotle, Categories & Metaphysics Z',
          claim: 'Primary reality consists of concrete individual substances whose form is immanent in matter, grounding their causal powers and essences.',
          transitionWhy: 'Early modern empiricism and 20th-century logical empiricism critique "substance" as an unknowable substratum.',
        },
        {
          stepNumber: 3,
          label: 'Flat Quantificational Ontology',
          thinkerOrText: 'W. V. O. Quine, "On What There Is" (1948)',
          claim: 'Metaphysics asks simply "what is there?", answered by the bound variables of our best scientific theory—flattening priority into mere existence.',
          transitionWhy: 'Saying "numbers and electrons both exist" leaves unanswered which depends on which.',
        },
        {
          stepNumber: 4,
          label: 'Neo-Aristotelian Grounding Hierarchy',
          thinkerOrText: 'Kit Fine (1994, 2012) & Jonathan Schaffer (2009)',
          claim: 'Metaphysics asks not merely what exists, but what grounds what—restoring asymmetric priority and real definition.',
          transitionWhy: 'Sets up contemporary meta-grounding debates over whether grounding facts are themselves grounded.',
        },
      ],
    },
    {
      id: 'chain-identity-personhood',
      title: 'Substance Soul to Relation R and Non-Identity',
      arcSummary:
        'Traces theories of personal identity over time from Cartesian immaterial substance through Lockean memory to Parfitian psychological reductionism.',
      steps: [
        {
          stepNumber: 1,
          label: 'Simple Substance View',
          thinkerOrText: 'René Descartes, Meditations II & VI',
          claim: 'Personal identity consists in the persistence of an indivisible, immaterial thinking substance (res cogitans).',
          transitionWhy: 'Locke shows that if consciousness transferred between substances, the person would follow consciousness, not substance.',
        },
        {
          stepNumber: 2,
          label: 'Memory Criterion',
          thinkerOrText: 'John Locke, Essay Concerning Human Understanding II.xxvii',
          claim: 'A person is a "forensic" entity whose identity extends as far backward as consciousness/memory can reach.',
          transitionWhy: 'Thomas Reid’s Brave Officer paradox shows memory is intransitive, whereas numerical identity must be transitive.',
        },
        {
          stepNumber: 3,
          label: 'Psychological Continuity (Relation R)',
          thinkerOrText: 'Derek Parfit, Reasons and Persons (1984, Part III)',
          claim: 'Overlapping chains of psychological connectedness (Relation R) with any cause explain what matters in survival, even though fission breaks 1-to-1 numerical identity.',
          transitionWhy: 'If fission shows numerical identity isn’t what matters, survival admits of degrees rather than all-or-nothing fact.',
        },
        {
          stepNumber: 4,
          label: 'Animalism & Neo-Lockean Debate',
          thinkerOrText: 'Eric Olson, The Human Animal (1997)',
          claim: 'Counters Parfit by arguing we are essentially biological organisms (human animals), so psychological continuity is neither necessary nor sufficient for our persistence.',
          transitionWhy: 'Leaves a live dilemma between the "Thinking Animal" problem and Transplant intuitions.',
        },
      ],
    },
    {
      id: 'chain-modality-possible-worlds',
      title: 'Possible Worlds: From Leibniz to Kripke and Lewis',
      arcSummary:
        'Follows the transformation of modality from theological choice among worlds, to formal Kripke semantics, to modal realism and actualist ersatzism.',
      steps: [
        {
          stepNumber: 1,
          label: 'Theistic Best of All Possible Worlds',
          thinkerOrText: 'G. W. Leibniz, Theodicy (1710) & Monadology §§53–55',
          claim: 'Infinitely many logically consistent worlds exist as ideas in God’s intellect; God actualizes the one maximizing perfection and harmony.',
          transitionWhy: '20th-century modal logic sought a secular formal semantics without theological commitments.',
        },
        {
          stepNumber: 2,
          label: 'Kripke Frames & Rigid Designation',
          thinkerOrText: 'Saul Kripke, Semantical Considerations (1963) & Naming and Necessity (1980)',
          claim: 'Necessity is truth across accessible possible states/worlds (stipulated, not discovered through a telescope), separating metaphysical necessity from apriority.',
          transitionWhy: 'Leaves open the ontological question: what exactly IS a possible world?',
        },
        {
          stepNumber: 3,
          label: 'Concrete Modal Realism',
          thinkerOrText: 'David Lewis, On the Plurality of Worlds (1986)',
          claim: 'Possible worlds are concrete spatiotemporal systems just like ours, reducing modal operators (□, ◇) to ordinary quantifiers over concrete worlds.',
          transitionWhy: 'Faces the "incredulous stare" and Epistemic Access objection, motivating linguistic and propositional ersatzism.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-third-man',
      title: 'The Third Man Argument (Self-Predication & Regress)',
      proponent: 'Plato (voicing Parmenides’ critique of his own Theory of Forms)',
      sourceWork: 'Plato, Parmenides 132a–b (cf. Aristotle, Metaphysics A.9, 990b17)',
      premises: [
        'P1 (One-Over-Many): Whenever a plurality of things shares a character F (e.g., many large things), there is a single Form of F-ness by participating in which they are F.',
        'P2 (Self-Predication): The Form of F-ness itself is F (e.g., the Form of Largeness is itself large).',
        'P3 (Non-Identity): Nothing is F in virtue of participating in itself; the Form of F-ness is distinct from any F thing that participates in it.',
      ],
      conclusion:
        'Therefore, the collection {the many large things + the Form of Largeness} all share largeness, requiring a second Form of Largeness, and so on ad infinitum—generating a vicious explanatory regress.',
      classicObjection:
        'A Platonist can reject P2 (Self-Predication): the Form of Largeness is not a large object in the way a mountain is; rather, it is the abstract standard or essence of largeness ("Pauline predication" or being-F vs. having-F).',
      counterReply:
        'If Forms are not F in the same sense as particulars, P1’s explanation via shared resemblance collapses, forcing the Platonist to explain participation (methexis) without relying on resemblance.',
    },
    {
      id: 'arg-fine-essence-modality',
      title: 'Fine’s Counterexample to the Modal Account of Essence',
      proponent: 'Kit Fine',
      sourceWork: 'Kit Fine, "Essence and Modality" (Philosophical Perspectives 8, 1994)',
      premises: [
        'P1 (Modal Account of Essence): X has property P essentially iff necessarily, if X exists, X has P.',
        'P2 (Set-Theoretic Necessity): Necessarily, if Socrates exists, then the singleton set {Socrates} exists and Socrates belongs to {Socrates}.',
        'P3 (Asymmetry of Essence): It is part of the essence of {Socrates} to contain Socrates, yet it is intuitively NOT part of the essence (real definition) of Socrates to belong to {Socrates}.',
      ],
      conclusion:
        'Therefore, the modal account of essence (P1) is false: metaphysical necessity is too coarse-grained to capture essence, and modality should instead be grounded in essence.',
      classicObjection:
        'A modalist could restrict P1 to "intrinsic" or "natural" necessary properties, excluding extrinsic set-theoretic relations like membership in {Socrates}.',
      counterReply:
        'Fine notes that being distinct from the Eiffel Tower is necessary for Socrates and arguably involves no artificial set construction, yet intuitively forms no part of Socrates’ essence; moreover, defining "intrinsic" without appealing to essence is circular.',
    },
    {
      id: 'arg-nagarjuna-emptiness',
      title: 'Nagarjuna’s Critique of Intrinsic Nature (Svabhāva)',
      proponent: 'Nagarjuna',
      sourceWork: 'Mulamadhyamakakarika (MMK), Ch. 15 & Ch. 24',
      premises: [
        'P1 (Definition of Svabhava): By definition, intrinsic nature (svabhava) is unfabricated, eternal, and independent of causes and conditions (MMK 15.2).',
        'P2 (Universal Dependent Origination): Every phenomenon (dharma) arises in dependence upon causes, conditions, parts, and conceptual imputation (pratityasamutpada).',
        'P3 (Incompatibility): What arises in dependence upon causes and conditions cannot be unfabricated or independent.',
      ],
      conclusion:
        'Therefore, no phenomenon possesses intrinsic nature (svabhava); all phenomena are empty (sunya) of svabhava, which is identical to dependent origination (MMK 24.18).',
      classicObjection:
        'Abhidharma realists (e.g., Sarvastivadins) argue that while macro-wholes (chariots) lack svabhava, ultimate atomic constituents (paramanu / dharmas) must possess svabhava, otherwise emptiness reduces everything to nihilism.',
      counterReply:
        'Nagarjuna replies (MMK 24.14–19) that if anything had immutable svabhava, change, causation, and moral action would be impossible; emptiness is not non-existence (ucchedavada) but the middle way enabling causal interdependence.',
    },
    {
      id: 'arg-special-composition',
      title: 'Van Inwagen’s Argument Against Mereological Universalism & Nihilism (Special Composition)',
      proponent: 'Peter van Inwagen',
      sourceWork: 'Peter van Inwagen, Material Beings (1990)',
      premises: [
        'P1 (The Special Composition Question): Under what non-trivial conditions do some objects xs compose a further object y?',
        'P2 (Against Contact/Fastening): Mere spatial contact or fastening cannot create a composite object without arbitrary vagueness and counterintuitive "table-person" fusions upon handshakes.',
        'P3 (Against Nihilism): Composite living organisms exist because thinking beings ("I think") cannot be mere simples arranged human-wise without collective agency.',
      ],
      conclusion:
        'Therefore, xs compose a material object y if and only if the activity of the xs constitutes a life (Organicism)—meaning tables and chairs strictly do not exist, only simples arranged table-wise and living organisms.',
      classicObjection:
        'Mereological universalists (David Lewis, Hud Hudson) argue that composition is unrestricted: any non-empty set of objects composes a sum, because composition is "ontologically innocent" (like counting a fleet after counting its ships) and avoids arbitrary vagueness.',
      counterReply:
        'Van Inwagen objects that the "ontological innocence" thesis confuses identity with composition (one sum cannot be identical to many simples) and fails to show why a scattered fusion of a trout and a turkey is a genuine object.',
    },
  ],
  operationalAnalysis: {
    title: 'Metaphysical Audit Protocol: Existence, Modality & Grounding',
    purpose:
      'A systematic 5-step diagnostic procedure for resolving ontological disputes without confusing linguistic reference, modal covariance, causal interaction, and metaphysical grounding.',
    steps: [
      {
        phase: '1. Canonical Regimentation',
        operation:
          'Translate the disputed claim into first-order or modal logic and apply Quinean paraphrase to test whether apparent singular terms require ontological commitment or can be paraphrased away.',
        edgeCaseFailure:
          'Assuming every grammatical noun phrase ("the average plumber", "sake", "nothing") names a concrete entity in the domain of quantification.',
      },
      {
        phase: '2. Category & Identity Check',
        operation:
          'Specify the ontological category (substance, trope, universal, event, set) and test its persistence and individuation conditions (Leibniz’s Law: indiscernibility of identicals).',
        edgeCaseFailure:
          'Conflating qualitative identity (exact similarity) with numerical identity (being one and the same thing), or treating material constitution ("is" of constitution) as strict identity ("is" of identity).',
      },
      {
        phase: '3. Modal vs. Essential Separation',
        operation:
          'Check whether the property in question holds across all accessible possible worlds (necessity) and separately ask whether it belongs to the entity’s real definition (Finean essence).',
        edgeCaseFailure:
          'Equating necessary co-extension with essence or synonymy (e.g., inferring Socrates is essentially a member of {Socrates} or that "water" means "H2O" a priori).',
      },
      {
        phase: '4. Grounding vs. Causation Test',
        operation:
          'Verify whether the dependence is diachronic/nomological (causation: spark causes fire) or synchronic/constitutive (grounding: H2O molecules ground water, or parts ground whole).',
        edgeCaseFailure:
          'Treating constitutive grounding as a causal interaction across time, or treating symmetric modal supervenience as asymmetric metaphysical explanation.',
      },
      {
        phase: '5. Parsimony & Fundamentality Verdict',
        operation:
          'Compare competing ontologies by balancing ideological simplicity (number of primitive predicates) against ontological parsimony (number of fundamental kinds, Razor of Fundamentality).',
        edgeCaseFailure:
          'Applying Ockham’s Razor blindly to derivative entities (like cities or biological organs) rather than to fundamental posits.',
      },
    ],
    workedCase: {
      scenario:
        'A lump of clay (Lump) is molded at noon into a statue of Goliath (Statue) and squashed at 5pm. Both occupy the exact same region of spacetime from noon to 5pm and share identical microphysical particles, yet Lump existed at 11am when Statue did not. Are Lump and Statue one object or two?',
      diagnosis:
        'Step 2 (Leibniz’s Law) immediately blocks strict numerical identity if Lump is 3D: Lump has the property "existed at 11am", which Statue lacks. A Constitution Theorist (L. R. Baker) distinguishes constitution from identity (two co-located objects sharing matter, with Statue grounded in Lump-arranged-Goliath-wise). A Perdurantist (Lewis) dissolves co-location as temporal overlap of two 4D spacetime worms that share a noon–5pm temporal stage. A Nihilist denies both exist, admitting only clay-simples arranged lump-wise and statue-wise.',
    },
  },
  wisdomOutline: [
    'Categories vs. Metaphysics Z: In Categories, primary ousia is the concrete individual; in Metaphysics Z, Aristotle identifies primary ousia with immanent form (eidos) as the principle of essence.',
    'Constitution is not Identity: Co-located objects with distinct modal or historical properties (Statue vs. Clay) violate Leibniz’s Law if treated as strictly identical.',
    'Kripkean Split: Metaphysical necessity/contingency ≠ epistemic apriority/aposteriority ("Water = H2O" is necessary a posteriori; "Meter stick S is 1m long" is contingent a priori).',
    'Fine > Modalism: Essence cannot be reduced to necessity (Socrates necessarily belongs to {Socrates}, yet this is not his essence).',
    'Grounding > Supervenience: Supervenience is reflexive, non-explanatory modal covariance; grounding is irreflexive, asymmetric metaphysical explanation.',
    'Nagarjuna’s Identity: Dependent origination (pratityasamutpada) and emptiness of intrinsic nature (svabhava) are two descriptions of the same non-foundational reality.',
    'Schaffer’s Monism: Priority monism holds not that only one thing exists (existence monism), but that one whole (the cosmos) is fundamental and grounds its parts.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'The Hyperintensional Refinement Pattern',
        mechanics:
          'Repeatedly in 20th–21st-century metaphysics, extensional definitions fail and are replaced by modal ones, which in turn fail on necessary co-extensions and are replaced by hyperintensional notions (essence, grounding, truthmaking).',
      },
      {
        name: 'The Humean vs. Non-Humean Divide',
        mechanics:
          'Across laws of nature, causation, dispositions, and personal identity, Humean mosaic views reduce modal/causal/personal ties to patterns in categorical occurrences, while non-Humeans posit primitive governance, powers, or deep unity.',
      },
      {
        name: 'The Regress Stopper Dilemma',
        mechanics:
          'Every dependence hierarchy (Forms, substances, causal chains, grounding chains) faces Agrippan pressure: either terminate in an ungrounded fundamental (ousia, God, simples, cosmos), loop circularly, or embrace non-well-founded infinitism/emptiness.',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'epistemology',
        targetSuiteTitle: 'Epistemology',
        bridgeConcept: 'Necessary A Posteriori & Modal Epistemology',
        structuralParallel:
          'Kripke’s separation of metaphysical necessity from epistemic apriority forces epistemology to explain how conceivability or empirical science can track metaphysical possibility.',
      },
      {
        targetSuiteId: 'logic',
        targetSuiteTitle: 'Logic & Hetuvidya',
        bridgeConcept: 'Quantification, Kripke Semantics & Identity',
        structuralParallel:
          'Quine’s ontological commitment depends directly on first-order predicate logic, while modal realism and counterpart theory interpret the box and diamond of quantified modal logic.',
      },
      {
        targetSuiteId: 'philosophy-of-mind',
        targetSuiteTitle: 'Philosophy of Mind',
        bridgeConcept: 'Supervenience, Grounding & Mental Causation',
        structuralParallel:
          'Physicalism’s shift from type-identity to supervenience and now metaphysical grounding mirrors metametaphysics, facing Kim’s exclusion problem over causal overdetermination.',
      },
      {
        targetSuiteId: 'indian-philosophy',
        targetSuiteTitle: 'Indian Philosophy',
        bridgeConcept: 'Satkaryavada vs. Asatkaryavada & Sunyata',
        structuralParallel:
          'Indian debates between Samkhya pre-existent effects, Nyaya-Vaisheshika emergent wholes (avayavin), and Madhyamaka emptiness parallel Western debates over composition, tropes, and grounding.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-necessary-apriori',
      trapName: 'The Necessity-Apriority Conflation',
      confusedPair: 'Metaphysical Necessity vs. Epistemic Apriority',
      whySmartLearnersFallForIt:
        'Pre-Kripkean empiricism treated "necessary", "analytic", and "a priori" as co-extensive.',
      exactDistinction:
        'Necessity is a metaphysical status (true in all possible worlds); apriority is an epistemic status (knowable independently of experience). Kripke demonstrated necessary a posteriori truths ("Hesperus = Phosphorus") and contingent a priori truths.',
    },
    {
      id: 'dist-supervenience-grounding',
      trapName: 'The Supervenience-Grounding Trap',
      confusedPair: 'Modal Supervenience vs. Metaphysical Grounding',
      whySmartLearnersFallForIt:
        'Both express dependence of higher-level facts (e.g., mental, moral, aesthetic) on lower-level facts.',
      exactDistinction:
        'Supervenience is purely modal covariance (no A-difference without B-difference), which is reflexive and symmetric in mutual cases; grounding is asymmetric, irreflexive, and hyperintensional explanation ("in virtue of").',
    },
    {
      id: 'dist-priority-existence-monism',
      trapName: 'The Monism Collapse',
      confusedPair: 'Existence Monism vs. Priority Monism',
      whySmartLearnersFallForIt:
        'Both are called "monism" and sound like Parmenidean denial of plurality.',
      exactDistinction:
        'Existence monism says only ONE concrete thing exists; Priority monism (Schaffer) accepts that tables, trees, and stars exist, claiming only ONE concrete thing—the cosmos—is fundamental (ungrounded).',
    },
    {
      id: 'dist-qualitative-numerical',
      trapName: 'The Identity Equivocation',
      confusedPair: 'Qualitative Identity vs. Numerical Identity',
      whySmartLearnersFallForIt:
        'Ordinary English uses "identical" for both exact duplicates ("identical twins") and one single entity.',
      exactDistinction:
        'Qualitative identity means sharing all intrinsic qualities (two coins from one mint); numerical identity means being strictly one entity (x = y), governed by Leibniz’s Law.',
    },
    {
      id: 'dist-endurantism-perdurantism',
      trapName: 'The Persistence Confusion',
      confusedPair: 'Endurantism (3D) vs. Perdurantism (4D)',
      whySmartLearnersFallForIt:
        'Both affirm that objects persist through time, making their structural disagreement subtle.',
      exactDistinction:
        'Endurantism holds an object is wholly present at each instant it exists (no temporal parts); perdurantism holds an object is a 4D worm extended across time by having distinct temporal parts at different times.',
    },
    {
      id: 'dist-nominalism-trope',
      trapName: 'The Trope-Universal Confusion',
      confusedPair: 'Tropes (Abstract Particulars) vs. Universals',
      whySmartLearnersFallForIt:
        'Both are posited to explain what makes two red apples both red.',
      exactDistinction:
        'A universal (Redness) is wholly present in both apples as a single repeatable entity; a trope is a non-repeatable particular property-instance (Apple 1’s redness is numerically distinct from Apple 2’s redness, though exactly resembling it).',
    },
  ],
  questions: [
    // BASIC (Q1 - Q12)
    {
      id: 'meta-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Aristotelian Substance',
      sourceAnchor: 'Aristotle, Categories 5 (2a11–19)',
      stem: 'In Aristotle’s Categories, which of the following is classified as a primary substance (prote ousia)?',
      options: [
        'The species "human being"',
        'An individual concrete human such as Socrates',
        'The universal property of rationality',
        'Prime matter stripped of all form',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Categories Ch. 5, Aristotle defines primary substance as the individual concrete entity ("the individual man" or "the individual horse") because it is the ultimate subject of predication and is neither said of nor present in any other subject.',
      distractorAnalysis: {
        0: {
          trapName: 'Secondary Substance Trap',
          whyTempting: 'Species and genera are still called ousia in Categories 5.',
          refutation: 'Aristotle explicitly classifies species and genera as secondary substances (deutera ousia) because they are "said of" primary substances.',
        },
        2: {
          trapName: 'Differentia / Quality Trap',
          whyTempting: 'Rationality is essential to human beings in Aristotle’s biology.',
          refutation: 'Properties and differentiae are predicated of substances rather than functioning as primary subjects.',
        },
        3: {
          trapName: 'Hylomorphic Substratum Trap',
          whyTempting: 'In Metaphysics Z.3, Aristotle briefly considers matter as a candidate for substance.',
          refutation: 'Categories does not treat prime matter as primary substance, and even Metaphysics Z.3 rejects bare matter for lacking separability and "thisness".',
        },
      },
    },
    {
      id: 'meta-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Metaphysics vs. Ontology',
      sourceAnchor: 'Aristotle, Metaphysics Gamma 1 (1003a21); Quine, "On What There Is" (1948)',
      stem: 'How is "ontology" standardly distinguished from "metaphysics" in contemporary philosophy?',
      options: [
        'Ontology is restricted to ancient Greek thought, whereas metaphysics began with Kant',
        'Ontology studies empirical physics, whereas metaphysics studies only theology',
        'Ontology studies only linguistic meaning, whereas metaphysics studies mathematics',
        'Ontology studies what kinds of things exist, whereas metaphysics also investigates their fundamental nature, structure, modality, and dependence',
      ],
      correctIndex: 3,
      correctExplanation:
        'Ontology is the sub-discipline of metaphysics concerned with the inventory of what exists (and its fundamental categories), while metaphysics more broadly addresses causation, modality, identity, time, and grounding.',
      distractorAnalysis: {
        0: {
          trapName: 'Historical Misdating',
          whyTempting: 'The Latin term ontologia arose in the 17th century while Kant critiqued traditional metaphysics.',
          refutation: 'Both metaphysical and ontological questions date back to Pre-Socratic and classical philosophy.',
        },
        1: {
          trapName: 'Scientism / Theology Conflation',
          whyTempting: 'Aristotle’s Metaphysics Lambda discusses the unmoved mover as "theology".',
          refutation: 'Ontology is philosophical inquiry into being rather than empirical physics, and metaphysics covers far more than theology.',
        },
        2: {
          trapName: 'Semantic Reduction Trap',
          whyTempting: 'Analytic ontology uses logical regimentation of language.',
          refutation: 'Logical analysis is a method in ontology, not its exclusive subject matter.',
        },
      },
    },
    {
      id: 'meta-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Problem of Universals',
      sourceAnchor: 'Plato, Republic VI–VII; D. M. Armstrong, Universals: An Opinionated Introduction (1989)',
      stem: 'Which position holds that universals exist independently of human minds, but only as instantiated in concrete spatiotemporal particulars rather than in a separate transcendent realm?',
      options: [
        'Aristotelian immanent realism',
        'Platonic transcendent realism',
        'Extreme nominalism',
        'Conceptualism',
      ],
      correctIndex: 0,
      correctExplanation:
        'Immanent realism (associated with Aristotle and later D. M. Armstrong) affirms the mind-independent reality of universals while denying uninstantiated or transcendent Forms (universalia in rebus rather than ante rem).',
      distractorAnalysis: {
        1: {
          trapName: 'Platonic Realism Trap',
          whyTempting: 'Both are realist about universals.',
          refutation: 'Platonic realism holds universals exist independently of their concrete instantiations (ante rem).',
        },
        2: {
          trapName: 'Nominalism Misreading',
          whyTempting: 'Nominalism also rejects a Platonic heaven of Forms.',
          refutation: 'Nominalism denies that universals exist at all, admitting only particulars (and predicates or resemblance classes).',
        },
        3: {
          trapName: 'Mind-Dependence Confusion',
          whyTempting: 'Conceptualism also avoids a Platonic realm.',
          refutation: 'Conceptualism makes universals mind-dependent concepts rather than mind-independent features of reality.',
        },
      },
    },
    {
      id: 'meta-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Ontological Commitment',
      sourceAnchor: 'W. V. O. Quine, "On What There Is" (1948)',
      stem: 'According to Quine’s famous slogan, "To be is to be the value of a variable," what commits a theory to the existence of an entity?',
      options: [
        'Containing a proper name that sounds meaningful in English',
        'Expressing a subjective mental image of the entity',
        'Quantifying over that entity with a bound variable in the theory’s canonical first-order formulation',
        'Using an abstract predicate such as "is red" in ordinary speech',
      ],
      correctIndex: 2,
      correctExplanation:
        'Quine argues that singular names can be eliminated via descriptions and predicates without ontological commitment; only existential quantification (∃x Fx) in our regimented theory commits us to objects in the domain.',
      distractorAnalysis: {
        0: {
          trapName: 'Meinongian Name Trap',
          whyTempting: 'Early semantics assumed every meaningful name ("Pegasus") must refer to some subsistent object.',
          refutation: 'Quine uses Russell’s theory of descriptions and "pegasizes" specifically to show meaningful names carry no ontological commitment.',
        },
        1: {
          trapName: 'Psychologism Trap',
          whyTempting: 'Empiricists sometimes tied meaning to mental ideas.',
          refutation: 'Quine is strictly anti-psychologistic; commitment is a formal logical relation of theories, not mental imagery.',
        },
        3: {
          trapName: 'Predicate Commitment Trap',
          whyTempting: 'Platonists might infer from "this rose is red" that Redness exists.',
          refutation: 'Quine explicitly insists predicates ("is red") carry no ontological commitment to universals unless quantified over in second-order variables.',
        },
      },
    },
    {
      id: 'meta-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Hylomorphism',
      sourceAnchor: 'Aristotle, Physics II.3 & Metaphysics Z.7–8',
      stem: 'In Aristotle’s hylomorphic analysis of a bronze statue, what roles do bronze and the statue’s shape play respectively?',
      options: [
        'Bronze is actuality (energeia) and shape is potentiality (dynamis)',
        'Bronze is matter (hyle / potentiality) and shape is form (morphe / actuality)',
        'Both bronze and shape are separate Platonic Forms',
        'Bronze is efficient cause and shape is material cause',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Aristotle’s hylomorphism, matter (hyle, the bronze) is the receptive potentiality for becoming a statue, while form (morphe, the configured shape/essence) actualizes that potential into a definite substance.',
      distractorAnalysis: {
        0: {
          trapName: 'Modal Inversion',
          whyTempting: 'Uses genuine Aristotelian terms (energeia/dynamis) in reverse.',
          refutation: 'Aristotle aligns matter with potentiality (dynamis) and form with actuality (energeia/entelecheia).',
        },
        2: {
          trapName: 'Platonic Assimilation',
          whyTempting: 'Aristotle uses eidos/morphe, echoing Plato’s eidos.',
          refutation: 'Aristotle insists the form of the statue is immanent in the bronze, not a separate transcendent entity.',
        },
        3: {
          trapName: 'Four Causes Mix-Up',
          whyTempting: 'The sculptor and bronze both figure in producing the statue.',
          refutation: 'Bronze is the material cause, whereas the sculptor (not the bronze) is the efficient cause.',
        },
      },
    },
    {
      id: 'meta-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Cartesian Substance Dualism',
      sourceAnchor: 'René Descartes, Meditations on First Philosophy II & VI (1641)',
      stem: 'What are the two fundamental created substances in Descartes’s metaphysical dualism, along with their principal attributes?',
      options: [
        'Res cogitans (principal attribute: thought) and res extensa (principal attribute: spatial extension)',
        'Res cogitans (principal attribute: extension) and res extensa (principal attribute: thought)',
        'Form (principal attribute: motion) and prime matter (principal attribute: rest)',
        'Monads (principal attribute: perception) and space (principal attribute: emptiness)',
      ],
      correctIndex: 0,
      correctExplanation:
        'Descartes divides created reality into thinking substance (res cogitans), whose principal attribute is thought and which is unextended and indivisible, and corporeal substance (res extensa), whose principal attribute is extension in length, breadth, and depth.',
      distractorAnalysis: {
        1: {
          trapName: 'Latin Term Swap',
          whyTempting: 'Contains the exact Cartesian Latin terms with inverted definitions.',
          refutation: 'Cogitans comes from cogitare (to think), while extensa refers to spatial extension.',
        },
        2: {
          trapName: 'Aristotelian Import',
          whyTempting: 'Hylomorphism is a prominent dual-principle framework.',
          refutation: 'Descartes explicitly rejected Aristotelian substantial forms in physics in favor of geometric extension.',
        },
        3: {
          trapName: 'Leibnizian Substitution',
          whyTempting: 'Leibniz was a fellow Continental rationalist.',
          refutation: 'Monads belong to Leibniz’s later pluralistic idealism, not Cartesian dualism.',
        },
      },
    },
    {
      id: 'meta-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Vaisheshika Categories',
      sourceAnchor: 'Kanada, Vaisheshika Sutra 1.1.4; Prashastapada',
      stem: 'In classical Vaisheshika metaphysics, which category (padartha) serves as the permanent relational glue uniting qualities (guna) and motions (karma) with their underlying substances (dravya)?',
      options: [
        'Vishesha (ultimate particularity)',
        'Samyoga (temporary contact)',
        'Abhava (absence/non-existence)',
        'Samavaya (inherence)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Vaisheshika distinguishes samyoga (separable contact, which is itself a quality between two substances like a pot and floor) from samavaya (inseparable inherence), which binds qualities, actions, universals, and wholes to their substances.',
      distractorAnalysis: {
        0: {
          trapName: 'Individuator Trap',
          whyTempting: 'Vishesha gives the school its very name (Vaisheshika).',
          refutation: 'Vishesha differentiates eternal atoms and souls from one another; it does not bind qualities to substances.',
        },
        1: {
          trapName: 'Contact-Inherence Confusion',
          whyTempting: 'Samyoga is also a Vaisheshika relational term.',
          refutation: 'Samyoga is temporary contact between two already distinct substances and is itself classified as a guna.',
        },
        2: {
          trapName: 'Seventh Category Trap',
          whyTempting: 'Abhava was added as the seventh padartha by later Nyaya-Vaisheshika thinkers.',
          refutation: 'Abhava denotes negation/absence, not the unifying relation between substance and quality.',
        },
      },
    },
    {
      id: 'meta-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Numerical vs. Qualitative Identity',
      sourceAnchor: 'Leibniz’s Law; Max Black, "The Identity of Indiscernibles" (1952)',
      stem: 'Two newly minted coins from the same die share every intrinsic physical property (mass, alloy, shape, luster) yet occupy different pockets. What is the accurate metaphysical description of their identity relation?',
      options: [
        'They are numerically identical but qualitatively distinct',
        'They are both numerically and qualitatively identical',
        'They are qualitatively identical (exact duplicates) in intrinsic respects, yet numerically distinct',
        'They are neither numerically nor qualitatively identical because they lack a common essence',
      ],
      correctIndex: 2,
      correctExplanation:
        'Numerical identity holds only between a thing and itself (1 entity), whereas qualitative identity means sharing all intrinsic qualities (2 exact duplicates).',
      distractorAnalysis: {
        0: {
          trapName: 'Term Inversion',
          whyTempting: 'Pairs the two standard philosophical qualifiers in reverse.',
          refutation: 'By Leibniz’s Law (Indiscernibility of Identicals), anything numerically identical cannot be qualitatively distinct.',
        },
        1: {
          trapName: 'Everyday Language Trap',
          whyTempting: 'In ordinary English we say "two identical coins".',
          refutation: 'Since there are two coins in different pockets, they cannot be numerically one and the same coin.',
        },
        3: {
          trapName: 'Essentialist Non-Sequitur',
          whyTempting: 'Sounds like a sophisticated Aristotelian distinction.',
          refutation: 'Even if they share the same kind-essence, sharing intrinsic qualities suffices for qualitative similarity/identity.',
        },
      },
    },
    {
      id: 'meta-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Bundle Theory vs. Substratum Theory',
      sourceAnchor: 'David Hume, A Treatise of Human Nature I.IV.VI; John Locke, Essay II.xxiii',
      stem: 'What is the defining claim of the Bundle Theory of objects (or of the self)?',
      options: [
        'An object is nothing over and above a collection of co-instantiated properties or perceptions without an underlying substratum',
        'An object is a bare substratum ("I know not what") that supports properties from underneath',
        'An object is an immaterial monad pre-harmonized with the universe',
        'Properties cannot exist unless instantiated in a transcendent Form',
      ],
      correctIndex: 0,
      correctExplanation:
        'Bundle theory (defended in empiricist form by Berkeley and Hume for the self, and in contemporary metaphysics via tropes or universals) rejects a bare substratum and identifies an object with a bundle of compresent properties.',
      distractorAnalysis: {
        1: {
          trapName: 'Opposite Theory Trap',
          whyTempting: 'Locke’s "I know not what" is a famous phrase in the same historical debate.',
          refutation: 'Locke’s substratum theory is the direct rival to bundle theory, not its definition.',
        },
        2: {
          trapName: 'Leibnizian Drift',
          whyTempting: 'Monads are also simple metaphysical building blocks.',
          refutation: 'Leibnizian monads are true simple substances, whereas bundle theory eliminates substance-substrata.',
        },
        3: {
          trapName: 'Platonist Drift',
          whyTempting: 'Mention of properties evokes theories of universals.',
          refutation: 'Bundle theorists typically treat objects as bundles of immanent tropes or universals, not dependent on transcendent Forms.',
        },
      },
    },
    {
      id: 'meta-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Leibniz’s Principle of Sufficient Reason',
      sourceAnchor: 'G. W. Leibniz, Monadology §§31–32 (1714)',
      stem: 'What does Leibniz’s Principle of Sufficient Reason (PSR) assert?',
      options: [
        'Human reason can know all mathematical truths a priori without sensation',
        'Every contingent fact or existing thing must have an explanatory reason why it is so and not otherwise',
        'Only events with observable physical causes can exist in space and time',
        'No two distinct substances can share all the same qualitative properties',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Monadology §32, Leibniz states the PSR: "no fact can be real or existing and no statement true unless it has a sufficient reason why it should be thus and not otherwise," even though those reasons often cannot be fully known by finite minds.',
      distractorAnalysis: {
        0: {
          trapName: 'Rationalist Epistemology Conflation',
          whyTempting: 'Leibniz is indeed a rationalist.',
          refutation: 'PSR is a metaphysical principle about explanation/being, not a claim about human cognitive omnipotence.',
        },
        2: {
          trapName: 'Physicalist Narrowing',
          whyTempting: 'Causes are one kind of sufficient reason.',
          refutation: 'Leibniz uses PSR precisely to argue beyond physical causes to an extra-mundane necessary substance (God).',
        },
        3: {
          trapName: 'PII Confusion',
          whyTempting: 'That statement is another famous Leibnizian principle.',
          refutation: 'That is the Principle of the Identity of Indiscernibles (PII), not the PSR (though Leibniz derives PII from PSR).',
        },
      },
    },
    {
      id: 'meta-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Spinoza’s Substance Monism',
      sourceAnchor: 'Baruch Spinoza, Ethics Part I (1677), Def. 3 & Prop. 14',
      stem: 'In Spinoza’s Ethics, why can there be only one substance (Deus sive Natura)?',
      options: [
        'Because empirical observation reveals no boundaries between physical objects',
        'Because God created matter out of nothing as a secondary finite substance',
        'Because extension is an illusion produced by finite human minds',
        'Because a substance must be conceived through itself and be infinite; two substances with the same attribute would be indistinguishable, while an infinite substance leaves no room for another',
      ],
      correctIndex: 3,
      correctExplanation:
        'In Ethics I, Prop. 5–14, Spinoza argues that no two substances can share an attribute, no finite substance can limit an infinite one, and God (a substance of infinite attributes) necessarily exists—leaving all particular minds and bodies as modes (affections) of that single substance.',
      distractorAnalysis: {
        0: {
          trapName: 'Empiricist Misattribution',
          whyTempting: 'Monism sounds holistic.',
          refutation: 'Spinoza argues more geometrico (deductively from definitions and axioms), not from sensory continuity.',
        },
        1: {
          trapName: 'Orthodox Creation Trap',
          whyTempting: 'Matches traditional Abrahamic creation theology.',
          refutation: 'Spinoza explicitly rejects creatio ex nihilo and finite created substances; finite things are modes within Deus sive Natura.',
        },
        2: {
          trapName: 'Idealist Reduction',
          whyTempting: 'Some later idealists denied matter.',
          refutation: 'For Spinoza, Extension is a genuine infinite attribute of God/Nature, not an illusion.',
        },
      },
    },
    {
      id: 'meta-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Time: A-Theory vs. B-Theory',
      sourceAnchor: 'J. M. E. McTaggart, "The Unreality of Time" (Mind, 1908)',
      stem: 'How do McTaggart’s A-series and B-series differ in ordering events in time?',
      options: [
        'The A-series is static and eternal, whereas the B-series requires a moving "now"',
        'The A-series applies only to physical clocks, whereas the B-series applies only to psychological memory',
        'The A-series orders events as past, present, and future (tensed), whereas the B-series orders events solely by earlier-than, simultaneous-with, and later-than (tenseless)',
        'The A-series is an Indian Buddhist concept, whereas the B-series was invented by Aristotle',
      ],
      correctIndex: 2,
      correctExplanation:
        'McTaggart distinguishes the A-series (positions running from far past through present to far future, which change) from the B-series (permanent relations of earlier-than and later-than). Modern A-theorists take tense to be fundamental; B-theorists take tenseless relations to be fundamental.',
      distractorAnalysis: {
        0: {
          trapName: 'Series Reversal',
          whyTempting: 'Swaps the defining features of the two series.',
          refutation: 'It is the A-series that involves temporal becoming/passage ("now"), while the B-series has permanent relations.',
        },
        1: {
          trapName: 'Physical/Mental Split',
          whyTempting: 'Debates about time passage often invoke phenomenology.',
          refutation: 'Both A-series and B-series are metaphysical analyses of objective temporal order.',
        },
        3: {
          trapName: 'Anachronism Trap',
          whyTempting: 'Greek and Indian thinkers did debate time.',
          refutation: 'The A-series/B-series terminology was introduced by J. M. E. McTaggart in 1908.',
        },
      },
    },

    // INTERMEDIATE (Q13 - Q25)
    {
      id: 'meta-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Persistence Through Time',
      sourceAnchor: 'David Lewis, On the Plurality of Worlds (1986, pp. 202–204)',
      stem: 'What is the "Problem of Temporary Intrinsics" that David Lewis uses to motivate perdurantism over endurantism?',
      options: [
        'Endurantism cannot explain how two distinct objects occupy the same place at the same time',
        'Objects lose all intrinsic properties when observed at relativistic speeds',
        'If an object is wholly present at both t1 (when it is bent) and t2 (when it is straight), it seems to possess incompatible intrinsic shapes unless shapes are turned into relations to times',
        'Perdurantism entails that no change ever occurs because spacetime worms are static',
      ],
      correctIndex: 2,
      correctExplanation:
        'Lewis argues that if the very same wholly present poker is straight at t1 and bent at t2, endurantists must either deny that shape is an intrinsic non-relational property (making it "bent-at-t2") or embrace presentism. Perdurantism keeps shapes genuinely intrinsic to distinct temporal parts.',
      distractorAnalysis: {
        0: {
          trapName: 'Co-location Conflation',
          whyTempting: 'Statue and clay co-location is another prominent persistence puzzle.',
          refutation: 'That is the problem of material constitution, not the Problem of Temporary Intrinsics.',
        },
        1: {
          trapName: 'Relativity Distractor',
          whyTempting: 'Special relativity also relates length to reference frames.',
          refutation: 'Lewis’s Problem of Temporary Intrinsics arises in classical single-frame change, independent of relativistic velocity.',
        },
        3: {
          trapName: 'Static-Worm Objection',
          whyTempting: 'Critics (like Peter Geach and Jonathan Lowe) raise this objection against perdurantism.',
          refutation: 'This is an objection to perdurantism, not Lewis’s argument for perdurantism.',
        },
      },
    },
    {
      id: 'meta-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Personal Identity: Memory & Transitivity',
      sourceAnchor: 'Thomas Reid, Essays on the Intellectual Powers of Man (1785, Essay III, Ch. 6)',
      stem: 'What logical defect in John Locke’s simple memory criterion of personal identity does Thomas Reid’s "Brave Officer" paradox expose?',
      options: [
        'Direct memory is non-transitive (the general remembers being the officer, the officer remembers being the boy, yet the general does not remember being the boy), whereas numerical identity must be transitive',
        'Memory is unreliable because of neurological amnesia',
        'Memory presupposes a Cartesian immaterial soul',
        'Moral responsibility cannot apply to past actions unless the body remains identical',
      ],
      correctIndex: 0,
      correctExplanation:
        'Reid’s Brave Officer case shows that if A = B (general remembers officer) and B = C (officer remembers boy), transitivity of identity demands A = C, even though A has no direct memory of C—forcing neo-Lockeans to replace direct memory with overlapping chains of psychological continuity.',
      distractorAnalysis: {
        1: {
          trapName: 'Epistemic vs. Metaphysical Slip',
          whyTempting: 'Human memory is indeed fallible.',
          refutation: 'Even with completely accurate memories, lack of direct recall across long spans violates transitivity.',
        },
        2: {
          trapName: 'Butler Circularity Mix-Up',
          whyTempting: 'Bishop Joseph Butler raised an equally famous objection to Locke.',
          refutation: 'Butler’s objection was circularity (genuine memory presupposes personal identity), whereas Reid’s Brave Officer targets transitivity.',
        },
        3: {
          trapName: 'Bodily Criterion Intrusion',
          whyTempting: 'Reid was critical of Locke’s forensic criterion.',
          refutation: 'The Brave Officer paradox is a purely formal counterexample to direct memory sufficiency, not an argument for bodily continuity.',
        },
      },
    },
    {
      id: 'meta-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Personal Identity: Fission & Relation R',
      sourceAnchor: 'Derek Parfit, Reasons and Persons (1984, Ch. 12)',
      stem: 'In Derek Parfit’s brain-hemisphere fission case (where your left and right hemispheres are transplanted into two distinct bodies, Lefty and Righty), what conclusion does Parfit draw?',
      options: [
        'You survive as both Lefty and Righty simultaneously because identity can be one-to-many',
        'You necessarily die because neither Lefty nor Righty has your full brain',
        'Only the hemisphere containing linguistic capacity preserves your numerical identity',
        'Numerical identity is neither preserved (since Lefty ≠ Righty) nor is it what matters in survival; what matters is Relation R (psychological connectedness and continuity)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Because numerical identity is a one-to-one transitive relation and Lefty ≠ Righty, you cannot be identical to both; and because both branches are symmetric, you cannot be identical to only one. Yet fission feels as good as ordinary survival, showing Relation R—not numerical identity—is what matters.',
      distractorAnalysis: {
        0: {
          trapName: 'Branching Identity Violation',
          whyTempting: 'Both survivors look and feel like you.',
          refutation: 'If You = Lefty and You = Righty, transitivity entails Lefty = Righty, which is false since they live separate lives.',
        },
        1: {
          trapName: 'Double-Success = Failure Fallacy',
          whyTempting: 'If single-hemisphere survival works, losing identity might sound like death.',
          refutation: 'Parfit stresses that double success cannot rationally be considered as bad as death ("how could a double success be a failure?").',
        },
        2: {
          trapName: 'Asymmetry Invention',
          whyTempting: 'Real human brains exhibit some lateralization.',
          refutation: 'Parfit stipulates functionally equipotent hemispheres (or identical teletransporter duplicates) precisely to eliminate arbitrary asymmetry.',
        },
      },
    },
    {
      id: 'meta-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Kripkean Semantics & Rigid Designation',
      sourceAnchor: 'Saul Kripke, Naming and Necessity (1980, Lecture II & III)',
      stem: 'Why does Saul Kripke classify "Water is H2O" (assuming water is in fact H2O) as necessary a posteriori?',
      options: [
        'Because "water" is synonymous by linguistic definition with "H2O" in all English dictionaries',
        'Because both "water" and "H2O" are rigid designators that pick out the same chemical kind in every possible world where it exists, even though discovering that identity required empirical chemistry',
        'Because any true scientific law is logically necessary and knowable a priori once physics is complete',
        'Because "water" is a non-rigid description meaning "whatever fills lakes and rivers"',
      ],
      correctIndex: 1,
      correctExplanation:
        'For Kripke, natural kind terms like "water" and "H2O" designate rigidly. If they pick out the same substance in the actual world, they do so in every possible world (metaphysical necessity), yet empirical investigation was required to learn this (a posteriori).',
      distractorAnalysis: {
        0: {
          trapName: 'Descriptivist / Analyticity Trap',
          whyTempting: 'Pre-Kripkeans equated necessity with analyticity.',
          refutation: 'Kripke explicitly denies that "water" means "H2O" by conceptual definition; prior speakers used "water" competently without knowing chemistry.',
        },
        2: {
          trapName: 'Nomological vs. Metaphysical Conflation',
          whyTempting: 'Natural laws also feel robust across counterfactuals.',
          refutation: 'Kripke does not claim all physical laws are knowable a priori or logically necessary; identity of rigidly designated kinds holds metaphysically.',
        },
        3: {
          trapName: 'Non-Rigid Description Error',
          whyTempting: 'Speakers fix the reference of "water" via watery appearance.',
          refutation: 'If "water" were non-rigid ("whatever fills lakes"), then Twin-Earth XYZ would count as water, which Kripke and Putnam deny.',
        },
      },
    },
    {
      id: 'meta-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Contingent A Priori',
      sourceAnchor: 'Saul Kripke, Naming and Necessity (1980, Lecture I, pp. 54–57)',
      stem: 'In Kripke’s example of the standard meter bar S in Paris used to fix the reference of "one meter" at t0, why is "Stick S is one meter long at t0" contingent a priori?',
      options: [
        'Because "one meter" is defined as an immutable Platonic length',
        'Because the length of any physical rod is logically contradictory across possible worlds',
        'Because stick S could have been heated or cooled at t0 (making its length different), yet the stipulator knows without further empirical measurement that the length she just named "one meter" belongs to S at t0',
        'Because the stipulator had to measure S against another ruler before naming it',
      ],
      correctIndex: 2,
      correctExplanation:
        'Using S to fix the reference (not give the synonym) of the rigid designator "one meter" allows the stipulator to know a priori that S is one meter long at t0, even though metaphysically S might have been slightly longer or shorter had it been heated—hence contingent.',
      distractorAnalysis: {
        0: {
          trapName: 'Apriori = Necessary Conflation',
          whyTempting: 'Platonized definitions would make the statement necessary.',
          refutation: 'A meter is an abstract length rigidly designated by S’s actual length, not identical to stick S itself.',
        },
        1: {
          trapName: 'Modal Impossibility Trap',
          whyTempting: 'Sounds like a paradox.',
          refutation: 'Contingency means true in the actual world and false in some counterfactual worlds, not contradictory.',
        },
        3: {
          trapName: 'Empirical Measurement Trap',
          whyTempting: 'Usually length claims require measurement.',
          refutation: 'If S is the reference-fixer for "one meter", no prior ruler measurement is needed to know S has the length thus named.',
        },
      },
    },
    {
      id: 'meta-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'Causation: Humean vs. Counterfactual',
      sourceAnchor: 'David Hume, Enquiry Concerning Human Understanding VII; David Lewis, "Causation" (1973)',
      stem: 'How does David Lewis’s 1973 counterfactual theory improve upon Hume’s regularity theory of causation?',
      options: [
        'It defines causation as a primitive, unanalyzable Aristotelian efficient power',
        'It eliminates the direction of time by making causes and effects symmetric',
        'It denies that effects can ever depend on events outside the observer’s mind',
        'It analyzes causal dependence in terms of counterfactual dependence ("had c not occurred, e would not have occurred") evaluated via closest possible worlds, helping separate causes from mere epiphenomenal correlations',
      ],
      correctIndex: 3,
      correctExplanation:
        'Regularity theories struggle with accidental regularities and epiphenomena (e.g., a falling barometer regularly precedes a storm without causing it). Lewis uses counterfactual dependence across closest worlds (and chains of ancestral dependence) to distinguish true causes from joint effects.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Humean Misattribution',
          whyTempting: 'Many contemporaries (like Nancy Cartwright or Stephen Mumford) posit causal powers.',
          refutation: 'Lewis is a neo-Humean; his counterfactual analysis is reductive, avoiding primitive causal powers.',
        },
        1: {
          trapName: 'Symmetry Error',
          whyTempting: 'Deterministic laws run backward as well as forward.',
          refutation: 'Lewis introduces an explicit asymmetry of overdetermination (counterfactuals normally avoid backtracking) to preserve causal direction.',
        },
        2: {
          trapName: 'Subjectivist Trap',
          whyTempting: 'Hume locates the feeling of "necessary connection" in mental habit.',
          refutation: 'Lewis’s similarity metric over possible worlds is objective relative to laws and facts, not mental projections.',
        },
      },
    },
    {
      id: 'meta-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Causal Preemption',
      sourceAnchor: 'David Lewis, "Causation" (1973) & "Causation as Influence" (2000)',
      stem: 'Why does "late preemption" (e.g., Suzy and Billy both throw rocks at a bottle; Suzy’s rock hits and shatters it milliseconds before Billy’s reaches the spot) challenge simple counterfactual accounts of causation?',
      options: [
        'Because Suzy’s throw clearly caused the shattering, yet if Suzy had not thrown, Billy’s rock would still have shattered the bottle—breaking simple counterfactual dependence (though stepwise chains fail too when Billy’s throw isn’t cut off early)',
        'Because neither Suzy nor Billy actually threw a rock in the closest possible world',
        'Because counterfactuals cannot be evaluated for deterministic physical systems',
        'Because Billy’s rock is numerically identical to Suzy’s rock',
      ],
      correctIndex: 0,
      correctExplanation:
        'In late preemption, if Suzy hadn’t thrown, the bottle would still have shattered (thanks to Billy’s backup throw). Unlike early preemption, there is no intermediate event after Suzy’s throw on which the shattering counterfactually depends without Billy’s rock still flying in to shatter it.',
      distractorAnalysis: {
        1: {
          trapName: 'Counterfactual Misreading',
          whyTempting: 'Evaluates the wrong antecedent.',
          refutation: 'In the actual world both threw; the test evaluates ¬(Suzy throws).',
        },
        2: {
          trapName: 'Determinism Confusion',
          whyTempting: 'Preemption cases are often stated deterministically.',
          refutation: 'Lewis’s possible-worlds semantics explicitly handles deterministic systems via small local miracles.',
        },
        3: {
          trapName: 'Identity Absurdity',
          whyTempting: 'No real temptation beyond misreading.',
          refutation: 'The two rocks are completely distinct material objects.',
        },
      },
    },
    {
      id: 'meta-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Kant’s Antinomies',
      sourceAnchor: 'Immanuel Kant, Critique of Pure Reason A405/B432–A567/B595',
      stem: 'In Kant’s Critique of Pure Reason, what generates the Antinomies of Pure Reason (such as thesis "the world has a beginning in time" vs. antithesis "the world is infinite in past time")?',
      options: [
        'Formal errors in Aristotelian syllogistic logic committed by medieval logicians',
        'Transcendental illusion: applying categories and the demand for an unconditioned totality beyond possible experience to the world as a thing-in-itself',
        'Empirical insufficiency of Newtonian telescopes to see the edge of space',
        'Self-contradictions inherent in Euclidean geometry',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kant argues in the Transcendental Dialectic that reason falls into unavoidable antinomies when it treats the spatiotemporal world of appearances as an unconditioned thing-in-itself (transcendental realism). Transcendental idealism resolves the conflict.',
      distractorAnalysis: {
        0: {
          trapName: 'Formal Fallacy Trap',
          whyTempting: 'Thesis and antithesis both have valid-looking proofs.',
          refutation: 'Kant’s point is precisely that the arguments are not mere sloppy syllogistic blunders, but arise naturally from reason’s transcendental illusion.',
        },
        2: {
          trapName: 'Empirical Astronomy Trap',
          whyTempting: 'Cosmology is now an empirical science.',
          refutation: 'The antinomies concern whether the total series of appearances can be given as a completed thing-in-itself, not telescope range.',
        },
        3: {
          trapName: 'Geometrical Doubt Trap',
          whyTempting: 'Non-Euclidean geometry arose later.',
          refutation: 'Kant regarded Euclidean geometry as synthetic a priori and entirely consistent.',
        },
      },
    },
    {
      id: 'meta-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Free Will: Compatibilism vs. Consequence Argument',
      sourceAnchor: 'Peter van Inwagen, An Essay on Free Will (1983, Ch. 3)',
      stem: 'What is the core structure of Peter van Inwagen’s Consequence Argument for incompatibilism?',
      options: [
        'Because God foreknows our choices, human deliberation is causally epiphenomenal',
        'Quantum indeterminacy proves human brains are controlled by random coin flips, so free will exists',
        'Moral responsibility requires only doing what you desire, even if your desires were caused by the past',
        'If determinism is true, our acts are the consequences of the laws of nature and remote past events; since we have no control over either the distant past or the laws of nature, we have no control over their consequences (our acts)',
      ],
      correctIndex: 3,
      correctExplanation:
        'Van Inwagen’s Consequence Argument invokes a "transfer of powerlessness" principle (Rule Beta): if no one has a choice about P0 (past) or L (laws), and (P0 & L) strictly entails act A, then no one has a choice about A.',
      distractorAnalysis: {
        0: {
          trapName: 'Theological Fatalism Mix-Up',
          whyTempting: 'Divine foreknowledge raises a structurally parallel modal puzzle.',
          refutation: 'The Consequence Argument concerns physical determinism (past + laws of nature), not divine omniscience.',
        },
        1: {
          trapName: 'Quantum Libertarian Leap',
          whyTempting: 'Indeterminism is relevant to the free will debate.',
          refutation: 'The Consequence Argument targets compatibilism by arguing determinism rules out control; it does not claim randomness suffices for free will.',
        },
        2: {
          trapName: 'Classical Compatibilist Thesis',
          whyTempting: 'This is Hume/Hobbes’s view in the same debate.',
          refutation: 'This states compatibilism, the very position van Inwagen’s Consequence Argument seeks to refute.',
        },
      },
    },
    {
      id: 'meta-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Frankfurt Cases',
      sourceAnchor: 'Harry Frankfurt, "Alternate Possibilities and Moral Responsibility" (1969)',
      stem: 'What are Frankfurt-style counterexamples designed to refute?',
      options: [
        'The Principle of Sufficient Reason (PSR)',
        'The existence of second-order desires',
        'The Principle of Alternate Possibilities (PAP): that a person is morally responsible for an action only if she could have done otherwise',
        'The distinction between deterministic and indeterministic causation',
      ],
      correctIndex: 2,
      correctExplanation:
        'Frankfurt imagines Jones deciding to shoot Smith on his own while Black’s dormant neural device would have forced Jones to shoot had Jones wavered. Since the device never triggers, Jones seems responsible even though he could not have done otherwise—challenging PAP.',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong Principle',
          whyTempting: 'PSR is also a famous acronymic metaphysical principle.',
          refutation: 'Frankfurt specifically targets PAP (Principle of Alternate Possibilities), not PSR.',
        },
        1: {
          trapName: 'Hierarchical Mesh Confusion',
          whyTempting: 'Frankfurt famously introduced second-order volitions in 1971.',
          refutation: 'Frankfurt endorses second-order volitions as part of personhood rather than refuting them.',
        },
        3: {
          trapName: 'Metaphysical Collapse',
          whyTempting: 'Frankfurt cases bear on the compatibilism debate.',
          refutation: 'They show moral responsibility may not require leeway freedom, without collapsing the distinction between determinism and indeterminism.',
        },
      },
    },
    {
      id: 'meta-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Presentism vs. Eternalism',
      sourceAnchor: 'Theodore Sider, Four-Dimensionalism (2001); Ned Markosian, "A Defense of Presentism" (2004)',
      stem: 'Which ontological thesis about time is challenged most directly by Einstein’s Special Theory of Relativity (specifically the relativity of simultaneity)?',
      options: [
        'Eternalism (all past, present, and future events are equally real)',
        'Presentism (only presently existing things exist, presupposing an objective absolute "present" hyperplane)',
        'The Growing Block Theory’s acceptance of past entities',
        'Platonism about mathematical sets',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because Special Relativity denies any frame-invariant relation of distant simultaneity, presentism’s claim that reality is restricted to a unique objective "present" struggles to define what exists across spacetime without positing a privileged foliation.',
      distractorAnalysis: {
        0: {
          trapName: 'Block Universe Confusion',
          whyTempting: 'Eternalism is deeply associated with relativity.',
          refutation: 'Special Relativity is standardly taken to support—not challenge—eternalism (the Minkowski block universe).',
        },
        2: {
          trapName: 'Partial Target Trap',
          whyTempting: 'Growing Block also needs a cutting edge of becoming.',
          refutation: 'The challenge specifically targets the objective "present" cutting edge, not the reality of the past.',
        },
        3: {
          trapName: 'Atemporal Category Error',
          whyTempting: 'Abstract objects are outside spacetime.',
          refutation: 'Platonism places sets outside spacetime altogether, untouched by relativity of simultaneity.',
        },
      },
    },
    {
      id: 'meta-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Trope Theory',
      sourceAnchor: 'D. C. Williams, "On the Elements of Being" (1953); Keith Campbell, Abstract Particulars (1990)',
      stem: 'What is a "trope" in contemporary metaphysics?',
      options: [
        'A particularized property-instance (abstract particular), such as this specific leaf’s greenness, distinct from any other leaf’s greenness',
        'A bare substratum lacking any qualitative features',
        'A repeatable universal instantiated simultaneously by many objects',
        'A linguistic metaphor that cannot be regimented in logic',
      ],
      correctIndex: 0,
      correctExplanation:
        'Coined in its metaphysical sense by D. C. Williams, a trope is an "abstract particular": concrete objects are bundles of tropes (e.g., this redness, this mass), avoiding both Platonic universals and bare substrata.',
      distractorAnalysis: {
        1: {
          trapName: 'Substratum Confusion',
          whyTempting: 'Both are fundamental ontological posits.',
          refutation: 'Trope bundle theories explicitly eliminate bare substrata.',
        },
        2: {
          trapName: 'Universal Conflation',
          whyTempting: 'Tropes explain property attribution just as universals do.',
          refutation: 'Unlike universals, tropes are strictly non-repeatable particulars; two leaves have two numerically distinct green tropes.',
        },
        3: {
          trapName: 'Literary Sense Trap',
          whyTempting: 'In rhetoric and literature, "trope" means figure of speech.',
          refutation: 'D. C. Williams repurposed the term technically for particularized properties.',
        },
      },
    },
    {
      id: 'meta-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Truthmaker Theory',
      sourceAnchor: 'C. B. Martin; D. M. Armstrong, Truth and Truthmakers (2004)',
      stem: 'What problem do "negative existentials" (such as "There are no unicorns") pose for Truthmaker Maximalism (the claim that every truth has a truthmaker)?',
      options: [
        'Negative existentials cannot be stated in English grammar',
        'Unicorns must exist in Meinongian space for the sentence to be grammatical',
        'Any ordinary positive object seems compatible with unicorns existing elsewhere, so making "There are no unicorns" true appears to require either bizarre "totality states of affairs" or giving up maximalism',
        'Truthmakers apply only to mathematical axioms, not empirical claims',
      ],
      correctIndex: 2,
      correctExplanation:
        'A truthmaker must necessitate the truth it makes true. No local collection of horses or trees necessitates that no unicorn exists somewhere in the universe, forcing Armstrong to posit second-order "totality facts" ("these are all the first-order states of affairs") or prompting others to retreat from maximalism.',
      distractorAnalysis: {
        0: {
          trapName: 'Grammatical Error',
          whyTempting: 'Negative existentials do raise semantic puzzles.',
          refutation: 'They are completely well-formed and true in ordinary and formal language.',
        },
        1: {
          trapName: 'Meinongian Solution Mistaken as Problem',
          whyTempting: 'Non-existence puzzles are associated with Meinong.',
          refutation: 'Meinongianism addresses intentionality about unicorns, not why the truth of their non-existence needs a necessitating worldly entity.',
        },
        3: {
          trapName: 'Scope Inversion',
          whyTempting: 'Necessary truths are often exempted from truthmaking.',
          refutation: 'Truthmaking was designed primarily for contingent empirical truths; mathematical truths are often the harder, not easier, case.',
        },
      },
    },

    // ADVANCED (Q26 - Q38)
    {
      id: 'meta-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Lewisian Modal Realism',
      sourceAnchor: 'David Lewis, On the Plurality of Worlds (1986, §§1.2, 2.1, 4.2)',
      stem: 'In David Lewis’s modal realism, why does he adopt Counterpart Theory rather than strict transworld identity for concrete individuals?',
      options: [
        'Because concrete worlds are causally and spatiotemporally isolated, so if Humphrey were literally identical across two worlds, he would have contradictory accidental properties (e.g., both winning and losing the 1968 election) in an indivisible whole',
        'Because he denies that individuals have modal properties like "could have won"',
        'Because possible worlds are merely consistent sets of sentences inside our actual world',
        'Because counterpart relations are strict equivalence relations (reflexive, symmetric, and transitive)',
      ],
      correctIndex: 0,
      correctExplanation:
        'If Humphrey were literally a single concrete individual wholly present in two concrete worlds, Leibniz’s Law would force contradiction (winning vs. losing) unless properties were world-indexed, and Lewis rejects overlap of concrete worlds. Counterparts satisfy modal truths by similarity without literal identity.',
      distractorAnalysis: {
        1: {
          trapName: 'Modal Skepticism Error',
          whyTempting: 'Kripke accuses Lewis’s counterpart theory of changing the subject from Humphrey himself.',
          refutation: 'Lewis affirms de re modal truths ("Humphrey could have won"), analyzing them via counterparts.',
        },
        2: {
          trapName: 'Ersatzism Confusion',
          whyTempting: 'Linguistic ersatzism defines worlds as maximal consistent sets of sentences.',
          refutation: 'Lewis explicitly rejects linguistic and pictorial ersatzism in Ch. 3 of Plurality of Worlds.',
        },
        3: {
          trapName: 'Logic of Similarity Error',
          whyTempting: 'Strict identity is an equivalence relation.',
          refutation: 'Lewis emphasizes that the counterpart relation is similarity-based and therefore NOT necessarily transitive or symmetric (unlike identity).',
        },
      },
    },
    {
      id: 'meta-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Kripke’s Humphrey Objection',
      sourceAnchor: 'Saul Kripke, Naming and Necessity (1980, p. 45 n.13)',
      stem: 'What is the gist of Saul Kripke’s "Humphrey Objection" to David Lewis’s counterpart theory?',
      options: [
        'Humphrey could not have won because political history is metaphysically necessary',
        'Lewis’s modal realism contradicts Gödel’s Incompleteness Theorem',
        'When we say "Humphrey might have won," we care about Humphrey himself winning in a counterfactual situation, not about some distinct other-worldly twin ("counterpart") who merely resembles him',
        'Possible worlds must be constructed out of actual linguistic predicates',
      ],
      correctIndex: 2,
      correctExplanation:
        'Kripke objects that Humphrey probably couldn’t care less whether someone else—no matter how much resembling him—would have been victorious in another world; modal claims concern Humphrey himself, which counterpart theory replaces with another individual.',
      distractorAnalysis: {
        0: {
          trapName: 'Fatalism Trap',
          whyTempting: 'Historical facts are fixed once actualized.',
          refutation: 'Kripke treats election outcomes as paradigmatically contingent.',
        },
        1: {
          trapName: 'Incompleteness Conflation',
          whyTempting: 'Set-theoretic cardinality paradoxes (Forrest-Armstrong) DO threaten Lewis’s plurality of worlds.',
          refutation: 'The Humphrey objection concerns de re modal relevance, not Gödelian metamathematics.',
        },
        3: {
          trapName: 'Linguistic Ersatzism Drift',
          whyTempting: 'Kripke contrasts his "miniature possible worlds" intuition with Lewis’s concrete worlds.',
          refutation: 'Kripke explicitly says possible worlds are stipulated, not built out of linguistic predicates.',
        },
      },
    },
    {
      id: 'meta-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Material Constitution',
      sourceAnchor: 'Allan Gibbard, "Contingent Identity" (1975); Lynne Rudder Baker, Persons and Bodies (2000)',
      stem: 'In the Statue and Clay puzzle (Lumpl is created at the exact same instant as Goliath and destroyed simultaneously, yet Lumpl could survive being squashed into a ball whereas Goliath could not), why does the Constitutionalist reject strict identity between Lumpl and Goliath?',
      options: [
        'Because clay and bronze have different chemical formulas',
        'Because by Leibniz’s Law (applied to modal properties), Lumpl has the modal property "could survive squashing" which Goliath lacks, so they cannot be numerically identical',
        'Because statues are abstract universals whereas lumps are concrete particulars',
        'Because perdurantism proves Lumpl and Goliath share no temporal parts',
      ],
      correctIndex: 1,
      correctExplanation:
        'Even when Lumpl and Goliath coincide for their entire actual lifespan (Gibbard’s case), they differ in modal persistence conditions: Lumpl could survive flattening, Goliath could not. Assuming modal predicates denote genuine properties, Leibniz’s Law precludes strict identity.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Irrelevance',
          whyTempting: 'Different materials would explain distinctness trivially.',
          refutation: 'Lumpl and Goliath are composed of the exact same single piece of clay.',
        },
        2: {
          trapName: 'Category Mistake',
          whyTempting: 'Some treat artworks as abstract types.',
          refutation: 'Goliath here is the concrete physical statue standing on the pedestal, not an abstract type.',
        },
        3: {
          trapName: 'Perdurantist Misstatement',
          whyTempting: 'Perdurantists invoke temporal parts for constitution puzzles.',
          refutation: 'In Gibbard’s simultaneous-creation case, Lumpl and Goliath share ALL their actual temporal parts, forcing Lewis to appeal to counterpart-theoretic sortal flexibility rather than distinct temporal parts.',
        },
      },
    },
    {
      id: 'meta-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Special Composition Question',
      sourceAnchor: 'Peter van Inwagen, Material Beings (1990); Trenton Merricks, Objects and Persons (2001)',
      stem: 'Which combination of answers to the Special Composition Question ("When do some xs compose a further object y?") represents the two extreme poles?',
      options: [
        'Presentism ("only now") and Eternalism ("at all times")',
        'Tropism ("particular properties") and Realism ("universals")',
        'Endurantism ("wholly present") and Perdurantism ("four-dimensional")',
        'Mereological Nihilism ("never") and Mereological Universalism ("always, for any non-empty plurality of xs")',
      ],
      correctIndex: 3,
      correctExplanation:
        'Mereological nihilism answers the Special Composition Question with "never" (only simples exist, or simples + organisms in qualified forms); mereological universalism answers "always" (any non-empty set of objects composes a fusion, including your left elbow plus the Eiffel Tower).',
      distractorAnalysis: {
        0: {
          trapName: 'Time Ontology Confusion',
          whyTempting: 'Both are polar positions in metaphysics.',
          refutation: 'Presentism and eternalism concern temporal existence, not parthood composition.',
        },
        1: {
          trapName: 'Property Ontology Confusion',
          whyTempting: 'Property debates also have nominalist vs. realist poles.',
          refutation: 'Tropes and universals concern property instantiation, not mereological composition.',
        },
        2: {
          trapName: 'Persistence Confusion',
          whyTempting: 'Material Beings interacts with persistence debates.',
          refutation: 'Endurantism and perdurantism concern how objects persist over time, not when parts compose a whole.',
        },
      },
    },
    {
      id: 'meta-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Finean Essence vs. Modalism',
      sourceAnchor: 'Kit Fine, "Essence and Modality" (Philosophical Perspectives 8, 1994)',
      stem: 'How does Kit Fine use Socrates and the singleton set {Socrates} to invert the standard relationship between essence and metaphysical necessity?',
      options: [
        'He shows that Socrates’ membership in {Socrates} is metaphysically necessary (given Socrates exists) yet not part of Socrates’ essence, proving essence is finer-grained than necessity and should ground modality rather than vice versa',
        'He shows {Socrates} is contingent while Socrates is necessary',
        'He argues sets do not exist, so Socrates has no modal properties',
        'He demonstrates that essence is merely a linguistic convention introduced by speakers',
      ],
      correctIndex: 0,
      correctExplanation:
        'Since necessarily (if Socrates exists) Socrates ∈ {Socrates}, the modal account of essence falsely predicts belonging to {Socrates} is essential to Socrates. Fine concludes essence (real definition) is prior to and explains metaphysical necessity.',
      distractorAnalysis: {
        1: {
          trapName: 'Modal Reversal Error',
          whyTempting: 'Both involve necessity and contingency.',
          refutation: 'Given standard set theory, {Socrates} exists in exactly the same worlds Socrates does; both are contingent.',
        },
        2: {
          trapName: 'Anti-Platonist Escape',
          whyTempting: 'Nominalists reject sets.',
          refutation: 'Fine grants standard mathematical sets precisely to construct the counterexample, and offers non-set examples too (e.g., Socrates being distinct from the Eiffel Tower).',
        },
        3: {
          trapName: 'Conventionalism Trap',
          whyTempting: 'Locke distinguished nominal vs. real essence.',
          refutation: 'Fine explicitly defends neo-Aristotelian real essence, not linguistic conventionalism.',
        },
      },
    },
    {
      id: 'meta-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Vagueness & Ontic Indeterminacy',
      sourceAnchor: 'Gareth Evans, "Can There Be Vague Objects?" (Analysis, 1978)',
      stem: 'What does Gareth Evans’s famous five-line proof claim to demonstrate about vague identity (a = b being indeterminate)?',
      options: [
        'All vague predicates like "heap" must be eliminated from natural science',
        'If "a = b" is indeterminate, then b has the property "being indeterminately identical to a" while a lacks it (since a = a is determinately true), yielding by Leibniz’s Law that a ≠ b determinately—challenging ontic vagueness',
        'Sorites paradoxes prove that mountains do not exist',
        'Supervaluationism cannot assign truth-values to borderline sentences',
      ],
      correctIndex: 1,
      correctExplanation:
        'Evans applies property abstraction to "∇(a = b)" (it is indeterminate whether a = b): b has the property λx[∇(x = a)], whereas a lacks it since ¬∇(a = a); hence by contraposing Leibniz’s Law, ¬(a = b), contradicting ontic indeterminacy of identity.',
      distractorAnalysis: {
        0: {
          trapName: 'Ideal-Language Positivism',
          whyTempting: 'Frege and Russell distrusted vague predicates.',
          refutation: 'Evans’s proof specifically targets ontic vagueness of identity statements, not the elimination of vague predicates.',
        },
        2: {
          trapName: 'Unger Nihilism Mix-Up',
          whyTempting: 'Peter Unger used Sorites arguments to deny ordinary objects.',
          refutation: 'Evans’s proof is a modal/property-abstraction argument about indeterminate identity, not a Sorites argument.',
        },
        3: {
          trapName: 'Supervaluationism Misreading',
          whyTempting: 'Supervaluationism treats vagueness as semantic rather than ontic.',
          refutation: 'Supervaluationists like Lewis actually embrace Evans’s proof as showing vagueness resides in language (referential indeterminacy), not in worldly identity.',
        },
      },
    },
    {
      id: 'meta-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Humean Supervenience',
      sourceAnchor: 'David Lewis, Philosophical Papers Vol. II (1986, Introduction) & "Humean Supervenience Debugged" (1994)',
      stem: 'What does David Lewis’s doctrine of "Humean Supervenience" claim?',
      options: [
        'Moral values supervene directly on subjective human emotions',
        'Causal laws float freely above the physical mosaic and govern events from outside spacetime',
        'Everything in the world, including laws of nature, causation, and objective chances, supervenes on the spatiotemporal mosaic of local qualitative matters of particular fact—with no necessary connections between distinct existences',
        'Quantum entanglement proves that the universe is made of non-local holistic monads',
      ],
      correctIndex: 2,
      correctExplanation:
        'Lewis defines Humean Supervenience as the thesis that all there is to the world is a vast mosaic of local matters of particular fact, just one little thing and then another, upon which laws (as Best System axioms), counterfactuals, and chances supervene.',
      distractorAnalysis: {
        0: {
          trapName: 'Metaethical Shift',
          whyTempting: 'Hume wrote on moral sentiments too.',
          refutation: 'Humean Supervenience in metaphysics is about laws, chances, and causation supervening on the physical point-mosaic.',
        },
        1: {
          trapName: 'Armstrong-Dretske-Tooley Governing View',
          whyTempting: 'This is the main rival theory of laws of nature.',
          refutation: 'Governing nomological realism is explicitly anti-Humean.',
        },
        3: {
          trapName: 'Entanglement Objection Mistaken for Thesis',
          whyTempting: 'Quantum non-locality is the most famous empirical objection to Lewis’s Humean Supervenience.',
          refutation: 'Lewis himself acknowledged quantum mechanics might empirically falsify Humean Supervenience, meaning entanglement is an objection to the thesis, not its content.',
        },
      },
    },
    {
      id: 'meta-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Laws of Nature: Best System vs. DTA',
      sourceAnchor: 'D. M. Armstrong, What Is a Law of Nature? (1983); David Lewis (1973/1994)',
      stem: 'How does the Armstrong-Dretske-Tooley (DTA) account of laws of nature differ from the Mill-Ramsey-Lewis Best System Account?',
      options: [
        'Both views agree laws are merely human conventions with no objective truthmakers',
        'DTA denies universals exist, whereas the Best System Account posits Platonic Forms',
        'DTA holds all physical laws are logically necessary tautologies, whereas the Best System Account denies induction',
        'DTA treats laws as contingent second-order relations of nomic necessitation N(F, G) between universals, whereas the Best System Account treats laws as axioms of the deductive system maximizing simplicity and strength over the Humean mosaic',
      ],
      correctIndex: 3,
      correctExplanation:
        'Armstrong, Dretske, and Tooley ground laws in a contingent relation of nomic necessitation between universals (N(F, G) entails ∀x(Fx → Gx)); Lewis’s Humean Best System Account avoids governing universals and defines laws as theorems of the simplest, strongest summary of all actual facts.',
      distractorAnalysis: {
        0: {
          trapName: 'Instrumentalist Misreading',
          whyTempting: 'Calling laws "summaries" can sound instrumentalist.',
          refutation: 'Both DTA and Lewis are realists about objective laws; even Lewis’s Best System is determined by objective facts and nature’s joints, not mere convenience.',
        },
        1: {
          trapName: 'Positions Inverted',
          whyTempting: 'Contains the exact terminology of both camps.',
          refutation: 'Armstrong relies on immanent universals; Lewis relies on the Humean mosaic without governing relations between universals.',
        },
        2: {
          trapName: 'Dispositional Essentialism Confusion',
          whyTempting: 'Dispositional essentialists (like Alexander Bird) hold laws are metaphysically necessary.',
          refutation: 'DTA explicitly holds that N(F, G) is contingent (different worlds can have different laws for the same universals).',
        },
      },
    },
    {
      id: 'meta-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Abhidharma vs. Madhyamaka',
      sourceAnchor: 'Nagarjuna, Mulamadhyamakakarika Ch. 1 & 15; Vasubandhu, Abhidharmakosha',
      stem: 'What precise metaphysical disagreement separates Abhidharma realists from Nagarjuna’s Madhyamaka school?',
      options: [
        'Abhidharma affirms an eternal creator God (Ishvara), whereas Madhyamaka affirms polytheism',
        'Abhidharma holds that ultimate atomic momentary dharmas possess intrinsic nature (svabhava) while composite wholes are merely conventional, whereas Madhyamaka argues even ultimate dharmas are empty (sunya) of svabhava',
        'Abhidharma teaches total nihilism, whereas Madhyamaka defends permanent Cartesian souls',
        'Both affirm eternal substances but disagree about whether there are five or six elements',
      ],
      correctIndex: 1,
      correctExplanation:
        'Abhidharma performs "two-tier" reductionism: chariots and persons are mere conceptual constructs (prajnaptisat), while irreducible dharmas are ultimately real (dravyasat) with svabhava. Nagarjuna applies dependent origination universally, showing no dharma has independent svabhava.',
      distractorAnalysis: {
        0: {
          trapName: 'Theistic Import',
          whyTempting: 'Nyaya-Vaisheshika posits Ishvara.',
          refutation: 'Both Abhidharma and Madhyamaka are non-theistic Buddhist traditions rejecting a creator deity.',
        },
        2: {
          trapName: 'Nihilism / Atman Inversion',
          whyTempting: 'Critics historically accused Madhyamaka of nihilism.',
          refutation: 'Both schools reject a permanent self (anatman), and Nagarjuna explicitly rejects nihilism (ucchedavada).',
        },
        3: {
          trapName: 'Vaisheshika Conflation',
          whyTempting: 'Indian schools often classify elements.',
          refutation: 'Neither Abhidharma nor Madhyamaka posits eternal substances (dravya in the Brahmanical sense).',
        },
      },
    },
    {
      id: 'meta-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Mental & Higher-Level Causation',
      sourceAnchor: 'Jaegwon Kim, Mind in a Physical World (1998) & Physicalism, or Something Near Enough (2005)',
      stem: 'Why does Jaegwon Kim’s Causal Exclusion Argument pose a metaphysical dilemma for non-reductive physicalists?',
      options: [
        'Given the causal closure of the physical domain and the ban on systematic causal overdetermination, if every physical effect already has a sufficient physical cause `P*`, a non-identical supervening mental (or macro) property M cannot do independent causal work without being reduced to P',
        'Because physical properties have no causal powers at all according to quantum mechanics',
        'Because dualism solves mental causation effortlessly via pineal gland interaction',
        'Because epiphenomenalism guarantees that mental states cause bodily movements directly',
      ],
      correctIndex: 0,
      correctExplanation:
        'Kim’s exclusion principle forces a choice among three commitments: (1) non-identity of M and P, (2) causal efficacy of M, and (3) physical causal closure without systematic overdetermination. Rejecting (1) leads to reductionism; rejecting (2) leads to epiphenomenalism.',
      distractorAnalysis: {
        1: {
          trapName: 'Russellian Anti-Causation Leap',
          whyTempting: 'Russell once questioned "cause" in physics.',
          refutation: 'Kim’s exclusion argument assumes physical causal closure (every physical event has a sufficient physical cause).',
        },
        2: {
          trapName: 'Cartesian Interaction Denial',
          whyTempting: 'Descartes proposed the pineal gland.',
          refutation: 'Princess Elisabeth’s critique showed interactionist dualism has an even worse causal-interaction problem.',
        },
        3: {
          trapName: 'Epiphenomenalism Defined Backward',
          whyTempting: 'Epiphenomenalism is the conclusion Kim warns non-reductivists risk.',
          refutation: 'Epiphenomenalism asserts the exact opposite: mental states are causally inert byproducts.',
        },
      },
    },
    {
      id: 'meta-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Gorgias / Mereological Nihilism vs. Ordinary Objects',
      sourceAnchor: 'Amie Thomasson, Ordinary Objects (2007); Theodore Sider (2013)',
      stem: 'According to "easy ontology" / deflationary metametaphysics (such as Amie Thomasson’s or Rudolf Carnap’s internal-external distinction), why is the debate over whether tables exist in addition to "simples arranged table-wise" misguided?',
      options: [
        'Because tables are immaterial minds inside a Berkeleian God',
        'Because first-order logic cannot quantify over artifacts',
        'Because once the empirical application conditions for the sortal term "table" are satisfied by particles arranged table-wise, the truth of "there is a table" follows analytically/conceptually without needing deep metaphysical discovery',
        'Because only biological organisms possess Aristotelian substantial forms',
      ],
      correctIndex: 2,
      correctExplanation:
        'Thomasson (inspired by Carnap’s linguistic frameworks) argues that "table" has clear semantic rules of use: when simples are arranged table-wise under ordinary conditions, those application conditions are met, making "tables exist" trivially true rather than a deep ontological mystery.',
      distractorAnalysis: {
        0: {
          trapName: 'Idealism Import',
          whyTempting: 'Berkeley also defended common-sense talk of tables.',
          refutation: 'Thomasson’s deflationism is semantic/conceptual, not subjective idealism.',
        },
        1: {
          trapName: 'Logical Restriction Error',
          whyTempting: 'First-order variables are central to Quine.',
          refutation: 'First-order logic can quantify over any domain, including artifacts.',
        },
        3: {
          trapName: 'Organicism Mistaken for Deflationism',
          whyTempting: 'That is van Inwagen’s exact substantive thesis.',
          refutation: 'Van Inwagen is an anti-deflationary hardcore ontologist who denies tables exist; Thomasson argues against his revisionism.',
        },
      },
    },
    {
      id: 'meta-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Abstract Objects: Platonism vs. Nominalism',
      sourceAnchor: 'Hartry Field, Science Without Numbers (1980); Mark Balaguer, Platonism and Anti-Platonism in Mathematics (1998)',
      stem: 'What is the core strategy of Hartry Field’s fictionalist nominalism in Science Without Numbers?',
      options: [
        'To show that mathematical statements are empirically confirmed just like electrons (the Quine-Putnam indispensability argument)',
        'To prove that 2 + 2 = 4 is false in non-Euclidean space',
        'To redefine numbers as mental neurons firing inside mathematicians’ brains',
        'To show that mathematics is a useful conservative fiction—we can nominalize physical theories (like Newtonian gravitation) using only concrete spacetime points without quantifying over numbers',
      ],
      correctIndex: 3,
      correctExplanation:
        'Field attacks the Quine-Putnam Indispensability Argument by attempting to show mathematics is NOT indispensable to empirical science: nominalized physics uses synthetic spacetime relations directly, making mathematical theories merely conservative instruments (literally false if Platonist, yet useful).',
      distractorAnalysis: {
        0: {
          trapName: 'Rival Thesis Trap',
          whyTempting: 'Quine-Putnam indispensability is the exact foil of Field’s book.',
          refutation: 'The Quine-Putnam argument supports mathematical Platonism; Field aims to refute its indispensability premise.',
        },
        1: {
          trapName: 'Arithmetic Revisionism Error',
          whyTempting: 'Non-Euclidean geometry changed views of physical space.',
          refutation: 'Field treats pure existential mathematical statements as false because abstract objects don’t exist, not because space is curved.',
        },
        2: {
          trapName: 'Psychologism Error',
          whyTempting: 'Psychologism avoids Platonic abstracta too.',
          refutation: 'Field is a fictionalist, not a psychologistic reducer of numbers to brain states.',
        },
      },
    },
    {
      id: 'meta-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Modal Actualism vs. Possibilism',
      sourceAnchor: 'Robert M. Adams, "Theories of Actuality" (1974); Alvin Plantinga, The Nature of Necessity (1974)',
      stem: 'What is the defining constraint of Modal Actualism (as defended by Plantinga or Adams) against Lewisian Possibilism?',
      options: [
        'Nothing is contingent; everything that could possibly happen actually happens in our universe',
        'Only actually existing things exist, so "possible worlds" must be constructed out of actual abstract entities (such as maximal consistent propositions or maximally possible states of affairs) rather than concrete unactualized universes',
        'Only past and present objects are real; future contingencies have no truth value',
        'Possible worlds are located in distant regions of physical outer space',
      ],
      correctIndex: 1,
      correctExplanation:
        'Actualism holds that everything that exists is actual (there are no merely possible concrete things). Plantinga identifies possible worlds with maximally possible abstract states of affairs that actually exist (though only one obtains); Adams uses maximal consistent sets of propositions.',
      distractorAnalysis: {
        0: {
          trapName: 'Necessitarianism Error',
          whyTempting: 'Spinoza held a form of necessitarianism.',
          refutation: 'Actualists affirm genuine contingency: unactualized states of affairs exist as abstract possibilities even though they do not obtain.',
        },
        2: {
          trapName: 'Presentism Conflation',
          whyTempting: '"Actual" and "present" sound superficially similar.',
          refutation: 'Actualism concerns modality (actual vs. merely possible), whereas presentism concerns time (present vs. past/future).',
        },
        3: {
          trapName: 'Physical Multiverse Error',
          whyTempting: 'Cosmological multiverses sit inside broader physical frameworks.',
          refutation: 'Even Lewis’s concrete worlds are spatiotemporally isolated from each other, and actualists reject concrete unactualized worlds altogether.',
        },
      },
    },

    // EXPERT (Q39 - Q50)
    {
      id: 'meta-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Grounding vs. Supervenience',
      sourceAnchor: 'Kit Fine, "Guide to Ground" (2012); Jonathan Schaffer, "On What Grounds What" (2009)',
      stem: 'Why do Kit Fine and Jonathan Schaffer argue that modal supervenience cannot replace metaphysical grounding?',
      options: [
        'Because supervenience requires causal contact across spacetime',
        'Because supervenience holds only for moral facts, never for physical facts',
        'Because grounding is symmetric and reflexive whereas supervenience is irreflexive',
        'Because supervenience is a purely modal covariance relation (symmetric in cases like Socrates ↔ {Socrates} and reflexive for every domain), whereas grounding is asymmetric, irreflexive, and hyperintensional explanation ("in virtue of")',
      ],
      correctIndex: 3,
      correctExplanation:
        'Socrates and {Socrates} necessarily co-exist, so each supervenes on the other, yet {Socrates} is asymmetrically grounded in Socrates—not vice versa. Similarly, any necessary truth (2 + 2 = 4) trivially supervenes on anything, whereas grounding tracks non-trivial explanatory priority.',
      distractorAnalysis: {
        0: {
          trapName: 'Causal Misattribution',
          whyTempting: 'Both supervenience and causation express dependence.',
          refutation: 'Neither supervenience nor grounding is a causal relation; both are typically synchronic and non-causal.',
        },
        1: {
          trapName: 'Domain Restriction Error',
          whyTempting: 'Supervenience was popularized in metaethics (Hare) and mind (Kim).',
          refutation: 'Supervenience is a completely general modal relation applicable across any domains.',
        },
        2: {
          trapName: 'Structural Properties Swapped',
          whyTempting: 'Reverses the formal relational properties.',
          refutation: 'Standard grounding is strict partial order (irreflexive, asymmetric, transitive), whereas supervenience is reflexive and non-asymmetric.',
        },
      },
    },
    {
      id: 'meta-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Meta-Grounding & Fundamentality',
      sourceAnchor: 'Shamim Dasgupta, "The Possibility of Physicalism" (2014); Karen Bennett, "By Our Bootstraps" (2011)',
      stem: 'What is the "Meta-Grounding Problem" (often attributed to Karen Bennett and Louis deRosset) concerning facts of the form "[A grounds B]"?',
      options: [
        'Whether grounded facts are causally more powerful than fundamental facts',
        'Whether grounding facts [A grounds B] are themselves fundamental/ungrounded (which seems to violate physicalism’s claim that only microphysical facts are fundamental) or grounded (and if grounded, by what without triggering an infinite regress?)',
        'Whether grounding statements can be translated into first-order arithmetic',
        'Whether physical objects can exist without occupying three dimensions',
      ],
      correctIndex: 1,
      correctExplanation:
        'If physicalism says all non-fundamental facts are grounded in physical facts, what grounds the grounding fact itself—e.g., [C-fibers firing grounds pain]? Calling it brute/fundamental clutters the fundamental base with mental terms; grounding it in C-fibers alone or in itself ("bootstrapping") raises deep structural puzzles.',
      distractorAnalysis: {
        0: {
          trapName: 'Causal Exclusion Drift',
          whyTempting: 'Kim’s exclusion problem also challenges physicalism.',
          refutation: 'Meta-grounding concerns the ontological status of grounding facts themselves, not causal overdetermination.',
        },
        2: {
          trapName: 'Gödelization Confusion',
          whyTempting: 'Self-referential hierarchy sounds reminiscent of Gödel.',
          refutation: 'The meta-grounding regress is metaphysical, not arithmetic encoding.',
        },
        3: {
          trapName: 'Spatial Dimension Irrelevance',
          whyTempting: 'Non-spatial metaphysics exists in idealism.',
          refutation: 'Irrelevant to the structural question of what grounds grounding facts.',
        },
      },
    },
    {
      id: 'meta-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Priority Monism',
      sourceAnchor: 'Jonathan Schaffer, "Monism: The Priority of the Whole" (Philosophical Review, 2010)',
      stem: 'What empirical and metaphysical considerations does Jonathan Schaffer mobilize to defend Priority Monism (the cosmos grounds its parts) against Atomistic Pluralism (parts ground the whole)?',
      options: [
        'He denies that electrons or atoms exist at all, reviving Parmenides’ denial of change',
        'He argues that consciousness creates quantum collapse inside human brains',
        'He argues that quantum entanglement (non-separable holistic states) and the metaphysical possibility of atomless "gunk" favor top-down priority of the whole cosmos over bottom-up mereological atomism',
        'He proves that parts are causally impossible because Zeno’s paradoxes refute motion',
      ],
      correctIndex: 2,
      correctExplanation:
        'If matter were infinitely divisible "gunk" with no fundamental atomic simples, atomistic pluralism collapses because there is no bottom level to stop the grounding regress, whereas priority monism always has a top-level fundamental: the maximal whole (the cosmos). Quantum entangled states similarly resist reduction to local part-states.',
      distractorAnalysis: {
        0: {
          trapName: 'Existence Monism Conflation',
          whyTempting: 'Confuses priority monism with Parmenidean existence monism.',
          refutation: 'Schaffer accepts electrons and chairs as genuine derivative entities grounded in the whole.',
        },
        1: {
          trapName: 'Quantum Mysticism Trap',
          whyTempting: 'Consciousness-collapse interpretations exist in philosophy of physics.',
          refutation: 'Schaffer appeals to standard entangled state-vectors (Bell/non-separability), not observer consciousness.',
        },
        3: {
          trapName: 'Eleatic Argument Import',
          whyTempting: 'Zeno defended Parmenidean monism.',
          refutation: 'Schaffer accepts motion and plurality; his argument turns on grounding regress (gunk) and quantum entanglement.',
        },
      },
    },
    {
      id: 'meta-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Ontic Structural Realism (OSR)',
      sourceAnchor: 'James Ladyman & Don Ross, Every Thing Must Go (2007); Steven French, The Structure of the World (2014)',
      stem: 'What radical metaphysical claim distinguishes Eliminative/Radical Ontic Structural Realism (OSR) from traditional object-oriented metaphysics?',
      options: [
        'Relations and mathematical/physical structures are ontologically fundamental, whereas "individual objects" are either secondary nodes emerging from structures or wholly illusory (eliminated)',
        'Objects are unobservable Kantian noumena while relations are subjective mental categories',
        'Only macroscopic biological organisms are structurally real',
        'All physical relations reduce to intrinsic monadic properties of classical billiard-ball atoms',
      ],
      correctIndex: 0,
      correctExplanation:
        'Prompted by quantum indistinguishability (permutation invariance of bosons/fermions and spacetime diffeomorphism invariance), OSR inverts classical metaphysics: relations do not presuppose self-subsistent relata; structure is primary and objects are at best derivative.',
      distractorAnalysis: {
        1: {
          trapName: 'Epistemic Structural Realism (ESR) Drift',
          whyTempting: 'John Worrall’s ESR makes an epistemic claim ("we only know structure, not intrinsic natures").',
          refutation: 'OSR is specifically an ontological thesis ("structure is all there fundamentally is"), contrasting with Kantian/ESR agnosticism.',
        },
        2: {
          trapName: 'Scale Inversion',
          whyTempting: 'Biological systems have organizational structure.',
          refutation: 'OSR is driven primarily by fundamental physics (QFT and quantum gravity), not macro-biology.',
        },
        3: {
          trapName: 'Humean Atomism Reversal',
          whyTempting: 'Standard metaphysics places intrinsic properties before relations.',
          refutation: 'OSR explicitly rejects intrinsic individual essences as a relic of classical corpuscular intuition.',
        },
      },
    },
    {
      id: 'meta-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Sider’s Fundamentality & Joint-Carving',
      sourceAnchor: 'Theodore Sider, Writing the Book of the World (2011)',
      stem: 'In Theodore Sider’s metametaphysics, how does he generalize David Lewis’s "natural properties" to defend substantive metaphysics?',
      options: [
        'He argues that only moral predicates carve reality at its joints',
        'He adopts Carnapian deflationism and declares all ontological debates purely verbal',
        'He replaces logic entirely with phenomenological introspection',
        'He extends "structure" (joint-carving) beyond predicates to logical operators like quantifiers (∃), modality, and connectives—arguing that a debate is substantive when its key terms carve reality at its joints',
      ],
      correctIndex: 3,
      correctExplanation:
        'Sider generalizes Lewisian naturalness into "structuralness" applying to non-nominal expressions, especially quantifiers. If the existential quantifier ∃ is perfectly joint-carving, then ontological questions ("do tables exist?") have objective, non-verbal answers.',
      distractorAnalysis: {
        0: {
          trapName: 'Domain Misattribution',
          whyTempting: 'Realists in ethics talk of moral joints.',
          refutation: 'Sider focuses on physics, logic, and fundamental ontology, treating ethics as non-fundamental.',
        },
        1: {
          trapName: 'Carnapian Opponent Trap',
          whyTempting: 'Sider devotes chapters to rebutting quantifier variance (Hirsch) and Carnap.',
          refutation: 'Sider is a staunch anti-deflationist; Eli Hirsch defends quantifier variance, which Sider opposes.',
        },
        2: {
          trapName: 'Methodological Swap',
          whyTempting: 'Phenomenology critiques formal ontology.',
          refutation: 'Sider works firmly in formal analytic metaphysics.',
        },
      },
    },
    {
      id: 'meta-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Grounding & Non-Well-Foundedness',
      sourceAnchor: 'Rickie Bliss, "Viciousness and the Structure of Reality" (2013); Matteo Morganti',
      stem: 'What distinguishes "Metaphysical Infinitism" from "Metaphysical Foundationalism" regarding chains of grounding?',
      options: [
        'Foundationalism claims only one world exists, whereas Infinitism affirms infinitely many Lewisian worlds',
        'Foundationalism denies causation, whereas Infinitism affirms infinitely fast light',
        'Foundationalism requires every non-fundamental fact to terminate in ungrounded fundamentalia (well-foundedness), whereas Infinitism allows endless descending chains of grounding without a rock-bottom fundamental level',
        'Both agree that grounding is symmetric and reflexive',
      ],
      correctIndex: 2,
      correctExplanation:
        'Metaphysical foundationalism asserts that grounding is well-founded (every grounding chain terminates in fundamental entities/facts). Metaphysical infinitism (like infinite gunk with ever-deeper structural grounds) denies that a bottom level is needed to avoid vicious regress.',
      distractorAnalysis: {
        0: {
          trapName: 'Modal Realism Mix-Up',
          whyTempting: 'Plurality of worlds involves infinities.',
          refutation: 'Foundationalism vs. infinitism concerns vertical depth of grounding, not horizontal plurality of possible worlds.',
        },
        1: {
          trapName: 'Physics Conflation',
          whyTempting: 'Infinite physics models exist.',
          refutation: 'This debate concerns the formal structure of synchronic grounding, not speed of light.',
        },
        3: {
          trapName: 'Order Violation',
          whyTempting: 'Coherentism (metaphysical) actually allows symmetric/circular dependence.',
          refutation: 'Neither foundationalism nor infinitism makes grounding symmetric; symmetric dependence is metaphysical coherentism.',
        },
      },
    },
    {
      id: 'meta-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Barcan Formula & Contingentism vs. Necessitism',
      sourceAnchor: 'Timothy Williamson, Modal Logic as Metaphysics (2013); Ruth Barcan Marcus (1946)',
      stem: 'What astonishing metaphysical thesis does Timothy Williamson defend by endorsing the Barcan Formula (◇∃x Fx → ∃x ◇Fx) and its converse in higher-order modal logic?',
      options: [
        'Necessitism: necessarily everything exists necessarily—so things like unactualized siblings are not "nothing", rather they necessarily exist as non-concrete objects that merely could have been concrete',
        'Contingentism: almost all concrete objects might not have existed',
        'Modal Fictionalism: modal statements are true only inside a story about Lewisian worlds',
        'Presentism: only present concrete things exist',
      ],
      correctIndex: 0,
      correctExplanation:
        'Williamson argues for Necessitism (□∀x □∃y (x = y)): the quantifier domain does not vary across possible worlds. What we ordinarily call "possible people who don’t exist" are actually existing non-concrete things that could have been concrete.',
      distractorAnalysis: {
        1: {
          trapName: 'Opponent Thesis Trap',
          whyTempting: 'Contingentism is the commonsense view Williamson opposes.',
          refutation: 'Contingentists reject the Barcan Formula and Converse Barcan Formula specifically to avoid necessitism.',
        },
        2: {
          trapName: 'Fictionalism Confusion',
          whyTempting: 'Gideon Rosen proposed modal fictionalism.',
          refutation: 'Williamson is a hardcore modal realist about higher-order intensional logic, not a fictionalist.',
        },
        3: {
          trapName: 'Temporal Conflation',
          whyTempting: 'A-theory has temporal analogues (permanentism vs. presentism).',
          refutation: 'Necessitism is modal (across worlds); its temporal analogue is permanentism (which Williamson also defends).',
        },
      },
    },
    {
      id: 'meta-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Barcan-Kripke Necessity of Origin',
      sourceAnchor: 'Saul Kripke, Naming and Necessity (1980, Lecture III, pp. 112–115 & fn. 56)',
      stem: 'How does Kripke’s Necessity of Origin thesis argue that Queen Elizabeth II could not have been born to entirely different biological parents?',
      options: [
        'Because royal genealogy is protected by British constitutional law',
        'By combining the non-sufficiency of mere DNA similarity with the principle that if a material object/organism originates from a particular gamete pair/hunk of matter, no counterfactual object originating from wholly distinct matter could be numerically that very individual',
        'Because Kripke holds that every property of a human being—including her career—is essential to her',
        'Because biological parents are analytically contained in the meaning of the name "Elizabeth"',
      ],
      correctIndex: 1,
      correctExplanation:
        'In footnote 56 and Lecture III, Kripke argues (via a branching/insufficiency argument for tables and gametes) that originating from this exact sperm and egg (or hunk of wood) is a necessary condition for being this individual, even though someone with different parents might look identical.',
      distractorAnalysis: {
        0: {
          trapName: 'Legalism Distractor',
          whyTempting: 'Uses Queen Elizabeth II as the textbook example.',
          refutation: 'Kripke’s point is biological/metaphysical, not legal succession.',
        },
        2: {
          trapName: 'Hyper-Essentialism (Leibniz) Trap',
          whyTempting: 'Leibnizian superessentialism makes every property essential.',
          refutation: 'Kripke explicitly affirms Queen Elizabeth could have had a different career or not become Queen; only origin/kind are essential.',
        },
        3: {
          trapName: 'Descriptivism Trap',
          whyTempting: 'Descriptivists tie names to identifying descriptions.',
          refutation: 'Kripke denies proper names carry descriptive meanings like "daughter of George VI".',
        },
      },
    },
    {
      id: 'meta-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Lewis’s Paradox of Cardinality (Forrest-Armstrong)',
      sourceAnchor: 'Peter Forrest & D. M. Armstrong (1984); Daniel Nolan, David Lewis (2005)',
      stem: 'What formal set-theoretic obstacle confronts David Lewis’s Principle of Recombination in On the Plurality of Worlds?',
      options: [
        'Russell’s Paradox applied to possible worlds shows no world can contain any sets',
        'Gödel’s Completeness Theorem proves there can be at most countably many worlds',
        'If recombination allows arbitrarily many duplicates of an object inside a single world, Cantor’s Theorem entails there are more subsets of possible worlds than possible worlds—threatening an upper bound on how many things a single world can contain',
        'Counterpart theory prohibits more than one duplicate per world',
      ],
      correctIndex: 2,
      correctExplanation:
        'The Forrest-Armstrong argument notes that if every collection of possible worlds could be copied (recombined) into a single huge world, the cardinality of worlds would have to exceed its own power set—violating Cantor’s Theorem unless recombination is qualified by a "size and shape permits" proviso.',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong Paradox Attribution',
          whyTempting: 'Russell’s Paradox is also a cardinality/comprehension paradox.',
          refutation: 'The Forrest-Armstrong objection relies on Cantor’s power-set theorem applied to recombining worlds into one world.',
        },
        1: {
          trapName: 'Löwenheim-Skolem Misuse',
          whyTempting: 'Countability results come from first-order model theory.',
          refutation: 'Lewis’s concrete worlds are not first-order syntactic models.',
        },
        3: {
          trapName: 'Counterpart Misreading',
          whyTempting: 'Lewis mentions counterpart relations within worlds too.',
          refutation: 'Lewis explicitly accepts exact duplicates existing side by side within the same world.',
        },
      },
    },
    {
      id: 'meta-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Dispositional Essentialism vs. Categoricalism',
      sourceAnchor: 'Alexander Bird, Nature’s Metaphysics (2007); Sydney Shoemaker (1980)',
      stem: 'What is the "Always Packing, Never Traveling" (or Pure Powers Regress) objection often raised against Pandispositionalism (the view that all fundamental properties are pure powers/dispositions)?',
      options: [
        'Pandispositionalism entails that no object can remain at rest in space',
        'Pure powers violate Newton’s third law of motion',
        'Categorical properties cannot enter into causal interactions unless they are minds',
        'If every fundamental property’s essence consists solely in its disposition to manifest other properties—which are themselves pure powers—then properties lack any intrinsic qualitative/categorical identity, allegedly leaving powers structurally empty or viciously circular',
      ],
      correctIndex: 3,
      correctExplanation:
        'Critics (e.g., D. M. Armstrong, John Heil, E. J. Lowe) argue that if the manifestation of power A is just power B, and B’s is C, nothing ever "arrives" at a categorical quality—creating an identity-fixing regress unless powers are anchored or graphs are asymmetric.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Metaphor Error',
          whyTempting: 'Takes "never traveling" literally as spatial motion.',
          refutation: '"Always packing, never traveling" is Armstrong’s metaphor for powers referring endlessly to further potential manifestations.',
        },
        1: {
          trapName: 'Physics Law Trap',
          whyTempting: 'Powers are associated with physical forces.',
          refutation: 'Pandispositionalism is fully compatible with Newtonian conservation and symmetry laws.',
        },
        2: {
          trapName: 'Quidditism Conflation',
          whyTempting: 'Categoricalism faces the symmetrical "quidditism/humility" objection from Bird.',
          refutation: 'That is the powers theorist’s objection against categoricalism, not the objection against pandispositionalism.',
        },
      },
    },
    {
      id: 'meta-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Mereological Harmony & Hirsch’s Quantifier Variance',
      sourceAnchor: 'Eli Hirsch, Quantifier Variance and Realism (2011)',
      stem: 'How does Eli Hirsch’s "Quantifier Variance" argue that disputes between Mereological Universalists and Commonsense Ontologists are merely verbal?',
      options: [
        'Universalists and commonsense speakers speak different "languages" (assigning slightly different meanings to the existential quantifier "exists"), so each speaks truly in their own language without substantive disagreement about the underlying physical facts',
        'Quantifiers like "there exists" have no logical truth conditions in any language',
        'Commonsense speakers secretly believe in Lewisian concrete possible worlds',
        'Mereology is inconsistent with Zermelo-Fraenkel set theory',
      ],
      correctIndex: 0,
      correctExplanation:
        'Hirsch proposes that "something exists" has multiple equally good candidate meanings (one tracking unrestricted fusions, one tracking ordinary objects). Once each side translates the other charitably, they agree on all microphysical facts and differ only in quantifier usage.',
      distractorAnalysis: {
        1: {
          trapName: 'Logical Nihilism Trap',
          whyTempting: 'Sounds skeptical about logic.',
          refutation: 'Hirsch allows well-defined truth conditions for each candidate quantifier meaning.',
        },
        2: {
          trapName: 'Irrelevant Attribution',
          whyTempting: 'Universalism is often associated with Lewis.',
          refutation: 'Hirsch’s debate is about ordinary composite objects (tables, incars), not modal realism.',
        },
        3: {
          trapName: 'Mathematical Error',
          whyTempting: 'Classical mereology resembles Boolean algebra minus zero.',
          refutation: 'Classical extensional mereology is entirely consistent alongside ZFC.',
        },
      },
    },
    {
      id: 'meta-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Two-Truths & Anti-Foundationalism in Madhyamaka',
      sourceAnchor: 'Nagarjuna, MMK 24.8–10; Tsongkhapa / Candrakirti, Prasannapada',
      stem: 'Why does Nagarjuna’s famous assertion in MMK 24.18—that "emptiness" (sunyata) is itself dependent origination and a "dependent designation" (prajnaptir upadaya)—prevent emptiness from becoming a new metaphysical Absolute or fundamental ground?',
      options: [
        'Because emptiness applies only to illusions and never to real physical atoms',
        'Because if emptiness itself possessed intrinsic nature (svabhava), it would violate universal emptiness; hence even emptiness is empty (sunyata-sunyata), blocking any ultimate metaphysical foundation',
        'Because Nagarjuna secretly adopts Advaita Vedanta’s immutable Brahman as the ultimate ground',
        'Because dependent origination means only future events cause past events',
      ],
      correctIndex: 1,
      correctExplanation:
        'In MMK 13.7–8 and 24.18, Nagarjuna stresses the "emptiness of emptiness": sunyata is not a hidden substratum behind phenomena, nor an ultimate ground with svabhava; it is merely the absence of intrinsic essence in dependently originated things.',
      distractorAnalysis: {
        0: {
          trapName: 'Abhidharma Retreat',
          whyTempting: 'Distinguishes conventional illusions from ultimate atoms.',
          refutation: 'Madhyamaka explicitly denies any exempted class of physical atoms possessing svabhava.',
        },
        2: {
          trapName: 'Vedantic Assimilation',
          whyTempting: 'Both traditions speak of ultimate truth beyond conceptual elaboration.',
          refutation: 'Advaita Brahman is eternal, non-dependent Sat-Cit-Ananda, which Madhyamaka rejects as another svabhava-posit.',
        },
        3: {
          trapName: 'Retrocausal Confusion',
          whyTempting: 'Madhyamaka critiques linear causal production in MMK Ch. 1.',
          refutation: 'Dependent origination does not invert time into retrocausality; it expresses mutual conceptual and causal interdependence.',
        },
      },
    },
  ],
};

export default metaphysics;
