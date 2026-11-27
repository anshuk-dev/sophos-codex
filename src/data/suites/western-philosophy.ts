import type { PhilosophySuite } from '../../types/philosophy';

const suite: PhilosophySuite = {
  id: 'western-philosophy',
  code: '08',
  title: 'Western Philosophy',
  subtitle: 'Pre-Socratic Archē through Modern Idealism & Analytic Turn',
  group: 'Traditions & Schools',
  guideWords: 'ARCHĒ — TRANSCENDENTAL',
  summary:
    'Western philosophy traces a continuous, self-critical arc from the Milesian search for the cosmic archē and Parmenidean-Platonic metaphysics, through Aristotelian substance and medieval Scholastic syntheses (Augustine, Anselm, Aquinas, Scotus, Ockham), into early modern Rationalism and Empiricism (Descartes, Spinoza, Leibniz, Locke, Berkeley, Hume), Kant’s transcendental turn, Hegelian dialectics, and the 20th-century analytic revolution in logic and language (Frege, Russell, Wittgenstein).',
  primarySources: [
    'Pre-Socratic Fragments (Thales, Anaximander, Heraclitus, Parmenides, Zeno, Democritus — DK)',
    'Plato — Meno, Phaedo, Republic, Parmenides, Theaetetus',
    'Aristotle — Categories, Physics, Metaphysics, De Anima, Nicomachean Ethics',
    'Plotinus — Enneads',
    'Augustine — Confessions (Book XI)',
    'Anselm — Proslogion; Thomas Aquinas — Summa Theologiae (I, q.2) & De Ente et Essentia',
    'John Duns Scotus — Ordinatio; William of Ockham — Summa Logicae',
    'René Descartes — Meditations on First Philosophy (1641)',
    'Baruch Spinoza — Ethics (1677)',
    'G. W. Leibniz — Discourse on Metaphysics (1686) & Monadology (1714)',
    'John Locke — Essay Concerning Human Understanding (1689); George Berkeley — Principles (1710)',
    'David Hume — Treatise of Human Nature (1739) & Enquiry Concerning Human Understanding (1748)',
    'Immanuel Kant — Critique of Pure Reason (1781/1787)',
    'G. W. F. Hegel — Phenomenology of Spirit (1807)',
    'Gottlob Frege — "On Sense and Reference" (1892) & Foundations of Arithmetic (1884)',
    'Bertrand Russell — "On Denoting" (1905); Ludwig Wittgenstein — Tractatus (1921) & Philosophical Investigations (1953)',
  ],
  etymologyLexicon: [
    {
      term: 'Archē',
      transliteration: 'ἀρχή',
      tradition: 'Pre-Socratic Philosophy',
      meaning:
        'Origin, first principle, or underlying cosmic source from which things arise and by which they are governed (water, apeiron, fire/logos, atoms).',
      source: 'Aristotle, Metaphysics A.3 (983b6); Simplicius on Anaximander',
    },
    {
      term: 'Ousia',
      transliteration: 'οὐσία',
      tradition: 'Plato & Aristotle',
      meaning:
        'Being, essence, or primary substance—that which exists in its own right as the subject of predication rather than depending on another.',
      source: 'Aristotle, Categories 5 & Metaphysics Z',
    },
    {
      term: 'Haecceitas',
      transliteration: 'haecceitas',
      tradition: 'Medieval Scholasticism',
      meaning:
        '"Thisness": Duns Scotus’s non-qualitative individuating principle making a substance this numerically unique individual rather than merely a bundle of shared universals.',
      source: 'John Duns Scotus, Ordinatio II, d. 3',
    },
    {
      term: 'Conatus',
      transliteration: 'conatus',
      tradition: 'Spinoza / Early Modern',
      meaning:
        'The innate striving by which each finite thing endeavors to persevere in its own being—constituting its actual essence.',
      source: 'Baruch Spinoza, Ethics III, Prop. 6–7',
    },
    {
      term: 'Transcendental',
      transliteration: 'transzendental',
      tradition: 'Kantian Critical Philosophy',
      meaning:
        'Not "transcending experience into speculative metaphysics" (transcendent), but inquiring into the a priori conditions that make empirical knowledge possible.',
      source: 'Immanuel Kant, Critique of Pure Reason A11/B25',
    },
    {
      term: 'Aufhebung',
      transliteration: 'Aufhebung',
      tradition: 'Hegelian Dialectics',
      meaning:
        'Sublation: simultaneously canceling an inadequate stage, preserving its essential truth, and elevating it into a higher dialectical synthesis.',
      source: 'G. W. F. Hegel, Phenomenology of Spirit & Science of Logic',
    },
    {
      term: 'Sinn & Bedeutung',
      transliteration: 'Sinn / Bedeutung',
      tradition: 'Early Analytic Philosophy',
      meaning:
        'Frege’s distinction between the mode of presentation of an expression (sense: "Morning Star" vs. "Evening Star") and the object it picks out (reference: Venus).',
      source: 'Gottlob Frege, "Über Sinn und Bedeutung" (1892)',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Canonical timeline from Milesian naturalism to Plato, Aristotle, Descartes, Hume, and Kant.',
      competency:
        'Identify Pre-Socratic archai, Plato’s Theory of Forms, Aristotle’s Four Causes, Aquinas’s Five Ways, Descartes’s Cogito, Spinoza’s substance monism, Hume’s Fork, and Kant’s synthetic a priori.',
      diagnosticCheck:
        'Can you contrast Heraclitus and Parmenides on change, and explain how Kant’s Copernican Revolution responds to Hume’s skepticism?',
    },
    {
      tier: 'Intermediate',
      focus: 'Structural metaphysical & epistemological disputes across ancient, medieval, and modern eras.',
      competency:
        'Analyze Zeno’s paradoxes, Plato’s Third Man objection, Anselm vs. Gaunilo, Scotus vs. Aquinas vs. Ockham on universals and individuation, Leibniz’s monads, Berkeley’s esse est percipi, and Hume’s bundle theory.',
      diagnosticCheck:
        'Can you distinguish Scotus’s univocity of being from Aquinas’s analogy of being, and Locke’s primary/secondary qualities from Berkeley’s critique of matter?',
    },
    {
      tier: 'Advanced',
      focus: 'Primary-text mechanics in Aristotle, Descartes, Spinoza, Kant, Hegel, and Frege.',
      competency:
        'Reconstruct Aristotle’s shift from Categories to Metaphysics Z, Descartes’s Third Meditation Causal Adequacy Principle, Leibniz’s Identity of Indiscernibles, Kant’s B-Deduction and Antinomies, Hegel’s Master-Slave dialectic, and Frege’s Sinn/Bedeutung.',
      diagnosticCheck:
        'Can you explain why Kant’s Mathematical Antinomies prove both thesis and antithesis false, whereas Dynamical Antinomies allow both to be true across phenomena and noumena?',
    },
    {
      tier: 'Expert',
      focus: 'Technical scholarship: Eleatic predication, Kant’s Schematism/Second Analogy, Russell, and Wittgenstein.',
      competency:
        'Assess Owen/Curd interpretations of Parmenides’s "esti," Leibniz’s infinite analysis of contingency, Kant’s Second Analogy causal rule, Frege’s Basic Law V & Russell’s Paradox, Russell’s Theory of Descriptions, and Wittgenstein’s Rule-Following and Private Language Arguments.',
      diagnosticCheck:
        'Can you show how Kant’s Second Analogy distinguishes objective event-succession (a ship moving downstream) from subjective perceptual succession (scanning a house), and how Russell analyzes "The present King of France is bald" without Meinongian entities?',
    },
  ],
  coreConcepts: [
    {
      id: 'arche-being-becoming',
      name: 'Pre-Socratic Archē: Flux vs. Eleatic Being',
      tier: 'Basic',
      definition:
        'The founding Greek tension between Milesian/Heraclitean cosmic dynamism and Parmenidean immutable Being.',
      mechanism:
        'Milesians seek a material archē (water, apeiron, air); Heraclitus grounds unified flux in Logos; Parmenides argues what-is cannot come from or pass into nothingness, forcing pluralists (Empedocles, Anaxagoras, Democritus) to posit indestructible elements/atoms rearranging in space.',
      primarySource: 'DK Fragments (Heraclitus B1, B12, B50; Parmenides B2, B8)',
      recallAnchor: 'Heraclitus: Logos in flux; Parmenides: Being is one/unchanging -> Pluralists invent unchanging atoms/roots.',
    },
    {
      id: 'platonic-aristotelian-ousia',
      name: 'Platonic Forms vs. Aristotelian Hylomorphism',
      tier: 'Intermediate',
      definition:
        'Transcendent, separated Forms (eidos) vs. immanent form-matter composites (hylomorphism) as primary substance.',
      mechanism:
        'Plato places intelligible, eternal Forms apart from changing particulars (provoking his own Third Man critique in Parmenides); Aristotle brings form inside concrete individual substances (Categories) and identifies primary ousia with immanent form-essence (Metaphysics Z).',
      primarySource: 'Plato, Republic VI–VII & Parmenides 132a; Aristotle, Categories 5 & Metaphysics Z',
      recallAnchor: 'Plato: transcendent Form; Aristotle: immanent form + matter = substance.',
    },
    {
      id: 'medieval-scholastic-triad',
      name: 'Scholastic Metaphysics: Analogy, Haecceitas & Razor',
      tier: 'Intermediate',
      definition:
        'Aquinas’s essence-existence distinction and analogia entis, Scotus’s univocity and haecceitas, and Ockham’s nominalist Razor.',
      mechanism:
        'Aquinas distinguishes essence from act of existence (esse) in creatures and predicates being analogically; Scotus insists "being" is univocal across God and creatures and individuated by haecceitas; Ockham eliminates real universals as mental concepts (nomina).',
      primarySource: 'Aquinas, De Ente et Essentia; Scotus, Ordinatio I–II; Ockham, Summa Logicae',
      recallAnchor: 'Aquinas: analogy & essence/esse; Scotus: univocity & haecceitas; Ockham: nominalism.',
    },
    {
      id: 'rationalist-substance-debate',
      name: 'Descartes, Spinoza & Leibniz on Substance',
      tier: 'Basic',
      definition:
        'Three competing rationalist architectures: dualism (Descartes), monism (Spinoza), and infinite monadic pluralism (Leibniz).',
      mechanism:
        'Descartes splits created reality into thinking mind and extended body; Spinoza pushes "independent substance" strictly to one infinite Deus sive Natura with infinite attributes; Leibniz posits infinitely many windowless simple mental monads coordinated by Pre-established Harmony.',
      primarySource: 'Descartes, Meditations II & VI; Spinoza, Ethics I; Leibniz, Monadology',
      recallAnchor: 'Descartes = 2 finite substances; Spinoza = 1 infinite Substance; Leibniz = ∞ windowless monads.',
    },
    {
      id: 'empiricist-trajectory',
      name: 'Empiricist Critique: Locke -> Berkeley -> Hume',
      tier: 'Intermediate',
      definition:
        'The progressive dismantling of unperceived material substratum, abstract ideas, necessary causation, and substantial selfhood.',
      mechanism:
        'Locke retains unknowable substratum and primary qualities; Berkeley deletes matter and primary/secondary split (esse est percipi); Hume applies the copy principle equally to spiritual substance, reducing self to a bundle of impressions and causation to customary constant conjunction.',
      primarySource: 'Locke, Essay II.8 & II.23; Berkeley, Principles §§1–24; Hume, Treatise I.3–4',
      recallAnchor: 'Locke drops innate ideas -> Berkeley drops matter -> Hume drops substance-self & necessary causality.',
    },
    {
      id: 'kant-transcendental-idealism',
      name: 'Kant’s Transcendental Idealism & Synthetic A Priori',
      tier: 'Basic',
      definition:
        'Objects must conform to human cognitive forms (space, time, and the twelve categories), securing universal empirical science while limiting knowledge to appearances.',
      mechanism:
        'Space and time (Transcendental Aesthetic) supply pure intuition; the Categories unified under apperception (Transcendental Analytic) structure experience; attempting to apply concepts beyond sensible intuition breeds illusions in the Antinomies (Transcendental Dialectic).',
      primarySource: 'Immanuel Kant, Critique of Pure Reason (B xvi–xviii, A51/B75, B131–169)',
      recallAnchor: 'Intuitions without concepts are blind; thoughts without content are empty.',
    },
    {
      id: 'analytic-linguistic-turn',
      name: 'The Analytic Linguistic Turn: Frege, Russell & Wittgenstein',
      tier: 'Advanced',
      definition:
        'Reorienting philosophy around logical structure, sense/reference, definite descriptions, and ordinary linguistic rule-following.',
      mechanism:
        'Frege invents predicate logic and splits Sinn from Bedeutung; Russell eliminates Meinongian non-existent objects via quantifier analysis of definite descriptions; Wittgenstein shifts from Tractarian logical atomism to rule-governed language games in Investigations.',
      primarySource: 'Frege (1892); Russell (1905); Wittgenstein, Tractatus (1921) & PI (1953)',
      recallAnchor: 'Frege: Sinn/Bedeutung -> Russell: quantifiers dissolve "King of France" -> Wittgenstein: meaning is use.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-greek-substance',
      title: 'The Classical Problem of Change & Being (Parmenides -> Plato -> Aristotle)',
      arcSummary:
        'Shows how Parmenides’s ban on coming-into-being forced Greek philosophy to invent Forms, hylomorphism, and potentiality/actuality.',
      steps: [
        {
          stepNumber: 1,
          label: 'The Eleatic Ban on Non-Being',
          thinkerOrText: 'Parmenides, On Nature (B2, B8)',
          claim: 'What-is cannot arise from what-is-not; hence true Being is unborn, indivisible, motionless, and One.',
          transitionWhy: 'Threatens the very possibility of physics, change, and true predication.',
        },
        {
          stepNumber: 2,
          label: 'Two-Realm Compromise',
          thinkerOrText: 'Plato, Republic V–VII & Phaedo',
          claim: 'Eternal, Parmenidean Being belongs to intelligible Forms, while sensible particulars inhabit a shifting middle realm of Becoming.',
          transitionWhy: 'Leaves unexplained how separated Forms cause or participate in particulars (Third Man problem).',
        },
        {
          stepNumber: 3,
          label: 'Potentiality (Dynamis) & Actuality (Energeia)',
          thinkerOrText: 'Aristotle, Physics I.7–8 & Metaphysics Θ',
          claim: 'Change never comes from absolute non-being: a bronze block (matter/potentiality) acquires statue-shape (form/actuality) as an enduring substratum.',
          transitionWhy: 'Dissolves Parmenides’s dilemma without needing Plato’s separated sky-Forms.',
        },
      ],
    },
    {
      id: 'chain-modern-epistemology',
      title: 'The Early Modern Crisis & Kantian Synthesis',
      arcSummary:
        'Traces how Cartesian certainty fractured into Rationalist system-building vs. Humean skepticism, compelling Kant’s critical revolution.',
      steps: [
        {
          stepNumber: 1,
          label: 'Methodic Doubt & Clear/Distinct Ideas',
          thinkerOrText: 'René Descartes, Meditations I–III',
          claim: 'Foundational knowledge rests on the Cogito and an innate non-deceiving God guaranteeing clear and distinct rational truths.',
          transitionWhy: 'Rationalists systematize deductive metaphysics, while empiricists reject innate ideas.',
        },
        {
          stepNumber: 2,
          label: 'Hume’s Fork & Inductive Skepticism',
          thinkerOrText: 'David Hume, Enquiry IV–V',
          claim: 'Reason discovers only analytic relations of ideas; causal matters of fact depend on custom/habit because the Uniformity of Nature cannot be demonstrated without circularity.',
          transitionWhy: 'Awakens Kant from his "dogmatic slumber" by threatening Newtonian physics and metaphysics alike.',
        },
        {
          stepNumber: 3,
          label: 'The Transcendental Turn',
          thinkerOrText: 'Immanuel Kant, Critique of Pure Reason (B-Preface & Analytic)',
          claim: 'Synthetic a priori truths like "every event has a cause" hold universally because the understanding itself legislates causal rules into the unity of possible experience (phenomena).',
          transitionWhy: 'Secures scientific objectivity while sacrificing knowledge of things-in-themselves (noumena).',
        },
        {
          stepNumber: 4,
          label: 'Dialectical Sublation of the Thing-in-Itself',
          thinkerOrText: 'G. W. F. Hegel, Phenomenology of Spirit',
          claim: 'Rejects Kant’s unknowable thing-in-itself as an empty abstraction, unfolding categories historically and dialectically toward Absolute Knowing.',
          transitionWhy: 'Provokes both existential revolt (Kierkegaard) and the mathematical-logical analytic revolt (Frege/Russell).',
        },
      ],
    },
    {
      id: 'chain-analytic-turn',
      title: 'Foundations of Analytic Philosophy (Frege -> Russell -> Wittgenstein)',
      arcSummary:
        'Follows how modern mathematical logic transformed theories of meaning, ontology, and philosophical method.',
      steps: [
        {
          stepNumber: 1,
          label: 'Quantificational Logic & Sinn/Bedeutung',
          thinkerOrText: 'Gottlob Frege, Begriffsschrift (1879) & "On Sense and Reference" (1892)',
          claim: 'Replaces subject-predicate grammar with function-argument logic and distinguishes epistemic sense (Sinn) from worldly reference (Bedeutung).',
          transitionWhy: 'Equips Russell with quantifier notation to solve puzzles about non-referring names and identity.',
        },
        {
          stepNumber: 2,
          label: 'Theory of Descriptions & Logical Atomism',
          thinkerOrText: 'Bertrand Russell, "On Denoting" (1905)',
          claim: 'Definite descriptions ("the present King of France") are incomplete symbols eliminated into existential quantifiers, removing Meinong’s bloated ontology.',
          transitionWhy: 'Inspires Wittgenstein’s search for the ultimate logical form of language and world.',
        },
        {
          stepNumber: 3,
          label: 'Picture Theory & Saying vs. Showing',
          thinkerOrText: 'Ludwig Wittgenstein, Tractatus Logico-Philosophicus (1921)',
          claim: 'Meaningful propositions picture atomic states of affairs; logical form, ethics, and philosophy cannot be stated, only shown.',
          transitionWhy: 'Wittgenstein later rejects the Tractatus’s rigid picture-essence when confronting everyday linguistic diversity.',
        },
        {
          stepNumber: 4,
          label: 'Language Games & Anti-Private Language',
          thinkerOrText: 'Ludwig Wittgenstein, Philosophical Investigations (1953)',
          claim: 'Meaning is public rule-governed use within forms of life; an irreducibly private sensation-language lacks public criteria of correctness.',
          transitionWhy: 'Reshapes post-war ordinary-language philosophy and philosophy of mind.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-plato-third-man',
      title: 'The Third Man Argument Against Separated Forms',
      proponent: 'Plato (voicing Parmenides’s self-critique)',
      sourceWork: 'Plato, Parmenides 132a–b; Aristotle, Metaphysics A.9',
      premises: [
        'P1 (One-over-Many): Whenever several things (a, b, c) are F (e.g., large), there is a single Form F-ness in virtue of which they are F.',
        'P2 (Self-Predication): The Form F-ness is itself F (the Form of Largeness is itself large).',
        'P3 (Non-Identity): Nothing is F in virtue of itself; if x is F, x participates in a Form distinct from x.',
      ],
      conclusion: 'Then {a, b, c, Largeness-1} are all large, requiring a second Form Largeness-2, and so on ad infinitum—destroying the unity and explanatory uniqueness of the Form.',
      classicObjection:
        'Platonists (e.g., Vlastos scholars, Gregory Vlastos/Constance Meinwald) reject P2 (literal self-predication) or P3: Largeness is *what it is* to be large (Pauline predication or *pros heauto*), not another large particular competing alongside elephants and mountains.',
      counterReply:
        'Aristotle maintains that Plato’s "separation" (khōrismos) of Forms as concrete paradigm-entities forces self-predication and leaves the regress fatal unless Forms become immanent formal causes.',
    },
    {
      id: 'arg-anselm-ontological',
      title: 'Anselm’s Ontological Argument & Gaunilo’s Parody',
      proponent: 'Anselm of Canterbury',
      sourceWork: 'Proslogion Chs. 2–3; Gaunilo’s In Behalf of the Fool',
      premises: [
        'P1: God is understood even by the Fool as "that than which nothing greater can be conceived" (aliquid quo nihil maius cogitari possit).',
        'P2: What exists in the understanding alone (in intellectu) can be conceived to exist in reality as well (in re), which is greater.',
        'P3: If that than which nothing greater can be conceived existed only in the understanding, then something greater than it (existing in reality too) could be conceived—a contradiction.',
      ],
      conclusion: 'Therefore, that than which nothing greater can be conceived exists both in the understanding and in reality.',
      classicObjection:
        'Gaunilo objects via parody: the exact same logic would prove the greatest conceivable island exists in reality. Later, Kant objects that "existence is not a real predicate" (adding no new content to a concept).',
      counterReply:
        'Anselm replies (Responsio ad Gaunilonem) that an island has intrinsic upper limits ("most perfect island" is finite/contingent), whereas "that than which nothing greater can be conceived" possesses *necessary* existence uniquely (Proslogion 3).',
    },
    {
      id: 'arg-hume-induction',
      title: 'Hume’s Skeptical Argument Against Induction',
      proponent: 'David Hume',
      sourceWork: 'An Enquiry Concerning Human Understanding, Section IV, Part II',
      premises: [
        'P1: Every inference from observed past regularities (bread nourished before) to unobserved future cases (bread will nourish tomorrow) presupposes the Uniformity Principle (UP): the future will resemble the past.',
        'P2: UP is not a demonstrative "relation of ideas" (since we can clearly conceive without contradiction that the course of nature changes tomorrow).',
        'P3: Nor can UP be proven by probable "matters of fact" reasoning, because probable reasoning itself relies on UP—which would beg the question circularly.',
      ],
      conclusion: 'Therefore, inductive inference has no rational justification; it rests instead on non-rational custom/habit (Enquiry V).',
      classicObjection:
        'Inductivists/Reichenbachians offer pragmatic vindication (if any method predicts the future, induction will) or Strawsonian dissolution (using induction *just is* what being rational about the world means).',
      counterReply:
        'Skeptics reply that pragmatic "best hope" doesn’t show induction is *likely* to succeed, and defining rationality as induction merely relabels Hume’s gap without bridging it.',
    },
    {
      id: 'arg-kant-second-analogy',
      title: 'Kant’s Second Analogy of Experience',
      proponent: 'Immanuel Kant',
      sourceWork: 'Critique of Pure Reason A189–211 / B232–256',
      premises: [
        'P1: In subjective consciousness, all our perceptions occur successively—whether we scan a stationary house (roof -> door, or door -> roof) or watch a ship sail downstream (upstream -> downstream).',
        'P2: Mere subjective succession cannot distinguish an objective change/event from a static object viewed sequentially.',
        'P3: We judge the ship’s movement as an *objective event* only because the order of perceptions is *irreversible*—determined by a necessary causal rule.',
      ],
      conclusion: 'Therefore, the principle of causality ("every alteration occurs according to the law of cause and effect") is an a priori condition of experiencing objective temporal succession.',
      classicObjection:
        'Strawson famously accused Kant of a "non-sequitur of numbing grossness": shifting from conditional necessity ("given the ship moves, perception A must precede B") to universal causal determinism.',
      counterReply:
        'Kant scholars (e.g., Allison, Guyer) clarify Kant isn’t confusing logical order with causation; rather, to cognize an objective event *at all* against raw subjective flux, our understanding must presuppose rule-governed causal determination in nature.',
    },
  ],
  operationalAnalysis: {
    title: 'Four-Phase Historical-Textual Exegesis Protocol',
    purpose:
      'A methodical diagnostic for locating any Western philosophical thesis in its exact historical debate, separating genuine conceptual shifts from anachronistic misreadings.',
    steps: [
      {
        phase: '1. Problematic & Foil Identification',
        operation:
          'Name the exact precursor dilemma each thinker is answering (e.g., Parmenides behind Aristotle, Hume behind Kant, Meinong behind Russell).',
        edgeCaseFailure:
          'Reading Descartes’s Cogito or Kant’s Categories in isolation as unmotivated dogmas rather than targeted solutions to skepticism.',
      },
      {
        phase: '2. Epistemic vs. Ontological Boundary Check',
        operation:
          'Check whether a distinction operates on reality in itself, on appearances/phenomena, or on semantic/logical structure (e.g., Kant’s phenomenal causality vs. noumenal freedom; Frege’s Sinn vs. Bedeutung).',
        edgeCaseFailure:
          'Treating Kantian "empirical realism" as inconsistent with "transcendental idealism," or conflating Berkeleyan idealism with denying physical tables.',
      },
      {
        phase: '3. Technical Term Disambiguation',
        operation:
          'Verify era-specific technical usage ("substance," "idea," "formal vs. objective reality," "transcendental," "analytical/synthetic").',
        edgeCaseFailure:
          'Misreading Descartes’s "objective reality" (representational content inside an idea) as modern "mind-independent physical reality."',
      },
      {
        phase: '4. Argument Reconstruction & Counter-Tradition Test',
        operation:
          'Test the reconstructed argument against its canonical historical critic (Gaunilo vs. Anselm, Arnauld vs. Descartes, Hegel vs. Kant, Wittgenstein vs. Augustine/Tractatus).',
        edgeCaseFailure:
          'Confusing a philosopher’s summary of an opponent’s objection (e.g., Descartes’s Demon or Leibniz’s Mill) with the author’s own endorsed position.',
      },
    ],
    workedCase: {
      scenario:
        'A student writes: "Kant’s Critique of Pure Reason says causality is just a psychological illusion in our minds, and Spinoza agrees that God is a bearded transcendent ruler outside nature."',
      diagnosis:
        'Step 2 catches two severe errors: for Kant, causality is *empirically real* and *objectively necessary* for all scientific experience (empirical realism), never a "psychological illusion" (that was Hume’s custom, which Kant refuted in the Second Analogy). Step 3 catches the Spinoza error: Spinoza’s Deus sive Natura is strictly immanent substance monism rejecting anthropomorphic transcendent teleology (Ethics I Appendix).',
    },
  },
  wisdomOutline: [
    'Pre-Socratic pluralism (Empedocles, Anaxagoras, Democritus) is a direct engineered response to Parmenides’s ban on coming-from-nothing.',
    'Aristotle relocates Plato’s transcendent Forms into immanent hylomorphic composites and replaces static dichotomy with potentiality/actuality.',
    'Medieval Scholastics split along three axes on Being and Universals: Aquinas (analogy + moderate realism), Scotus (univocity + haecceitas), Ockham (razor + nominalism).',
    'Early Modern Rationalism converges and diverges on Substance: Descartes (mind/body dualism), Spinoza (monism: Deus sive Natura), Leibniz (pluralist monadology).',
    'Locke -> Berkeley -> Hume tracks the strict application of the empiricist way of ideas until material substratum, substantial self, and necessary causality dissolve.',
    'Kant rescues synthetic a priori science via his Copernican Revolution (empirical realism + transcendental idealism) while curbing speculative metaphysics in the Dialectic.',
    'Frege, Russell, and Wittgenstein turn philosophy toward formal quantification, sense/reference, and public rule-following.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Skeptical Crisis -> Structural Synthesis',
        mechanics:
          'Parmenides provokes Aristotle’s Physics; Academic skepticism provokes Descartes’s Meditations; Hume’s Fork provokes Kant’s Critical Philosophy; Meinong/Frege paradoxes provoke Russell’s Theory of Descriptions.',
      },
      {
        name: 'Substance Multiplication vs. Reduction',
        mechanics:
          'Western metaphysics oscillates between austere monisms (Parmenides, Spinoza, Hegel) and pluralisms (Democritus, Aristotle, Leibniz, Russell’s logical atomism).',
      },
      {
        name: 'Inversion of Common Sense vs. Its Vindication',
        mechanics:
          'Berkeley claims his immaterialism *saves* common sense against skeptical matter; Kant claims transcendental idealism *secures* empirical realism; Late Wittgenstein dissolves skeptical metaphysics by returning words to everyday use.',
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'metaphysics',
        targetSuiteTitle: 'Metaphysics',
        bridgeConcept: 'Substance, Universals & Modality',
        structuralParallel:
          'Aristotle’s ousia, Scotus’s haecceitas, and Leibniz’s possible worlds directly anchor contemporary analytic metaphysics.',
      },
      {
        targetSuiteId: 'epistemology',
        targetSuiteTitle: 'Epistemology',
        bridgeConcept: 'Foundationalism, Skepticism & A Priori Knowledge',
        structuralParallel:
          'Descartes’s internalist foundationalism, Hume’s inductive skepticism, and Kant’s synthetic a priori define the central architecture of Western epistemology.',
      },
      {
        targetSuiteId: 'indian-philosophy',
        targetSuiteTitle: 'Indian Philosophy',
        bridgeConcept: 'Cārvāka/Hume on Induction & Vedānta/Idealism Parallels',
        structuralParallel:
          'Cārvāka’s critique of vyāpti anticipates Hume’s critique of induction, while Śaṅkara/Advaita and Nāgārjuna invite structural comparison with Kantian phenomena/noumena and Bradley/Hegel.',
      },
      {
        targetSuiteId: 'philosophical-schools',
        targetSuiteTitle: 'Philosophical Schools',
        bridgeConcept: 'Hellenistic Ethics, Rationalism & Idealism',
        structuralParallel:
          'The historical canon here feeds directly into the doctrinal profiles of Rationalism, Empiricism, Stoicism, Idealism, and Existentialism.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-objective-reality-descartes',
      trapName: 'Descartes’s "Objective Reality" Anachronism',
      confusedPair: 'Scholastic/Cartesian "objective reality" vs. modern "mind-independent physical reality"',
      whySmartLearnersFallForIt:
        'Today "objective" means external and mind-independent, while "subjective" means inside a mind.',
      exactDistinction:
        'In Descartes’s Third Meditation, "formal reality" means actual existence, whereas "objective reality" means *representational content* existing as an object *of thought* inside an idea (borrowed from Scholastic esse obiectivum).',
    },
    {
      id: 'dist-kant-transcendent-transcendental',
      trapName: 'Transcendent vs. Transcendental',
      confusedPair: 'Kant’s "transcendental" vs. "transcendent"',
      whySmartLearnersFallForIt:
        'The two words share a root and are frequently blurred in popular summaries.',
      exactDistinction:
        '"Transcendent" designates principles exceeding all possible experience (which Kant condemns as dogmatic illusion in the Dialectic); "transcendental" designates a priori conditions that make empirical experience possible.',
    },
    {
      id: 'dist-berkeley-solipsism',
      trapName: 'Berkeley as Solipsistic Dreamer',
      confusedPair: 'Berkeleyan immaterialism (esse est percipi) vs. individual solipsism',
      whySmartLearnersFallForIt:
        'Denying material substance sounds like saying physical objects vanish when you blink.',
      exactDistinction:
        'Berkeley explicitly rejects solipsism and affirms real physical tables/trees as ideas causally sustained in an orderly system by the infinite mind of God even when finite humans leave the room.',
    },
    {
      id: 'dist-locke-secondary-illusion',
      trapName: 'Locke’s Secondary Qualities as Pure Hallucinations',
      confusedPair: 'Secondary qualities as relational powers in objects vs. non-existent illusions',
      whySmartLearnersFallForIt:
        'Saying "colors aren’t in objects like shape is" sounds like colors are unreal.',
      exactDistinction:
        'For Locke (Essay II.8.10), secondary qualities are *real powers* in objects (grounded in primary micro-textures) to produce sensations like redness or sweetness in us—they simply do not *resemble* those micro-textures.',
    },
    {
      id: 'dist-hume-causation-denial',
      trapName: 'Hume as Denying Regularity',
      confusedPair: 'Hume’s critique of *necessary connection* vs. denying empirical regularities exist',
      whySmartLearnersFallForIt:
        'Calling Hume a "causal skeptic" sounds like he denies billiard balls move on impact.',
      exactDistinction:
        'Hume never doubts empirical regularity in practice; he denies we have any sensory impression of an unseen *necessary power* linking cause and effect, tracing necessity to felt mental habit.',
    },
  ],
  questions: [
    // ================= BASIC (Q1 - Q12) =================
    {
      id: 'west-q01',
      number: 1,
      tier: 'Basic',
      topic: 'Milesian Archē: Anaximander',
      sourceAnchor: 'Anaximander, DK 12 A9 / B1 (Simplicius)',
      stem: 'Why did Anaximander propose "the boundless" (to apeiron) rather than water or fire as the cosmic archē?',
      options: [
        'Because water cannot freeze.',
        'Because if any single determinate element (like water or fire) were infinite, it would destroy its opposites; only an indefinite boundless source can generate all opposing qualities impartially.',
        'Because Anaximander believed nothing physical exists.',
        'Because geometry proved triangles are made of infinite void.',
      ],
      correctIndex: 1,
      correctExplanation:
        'As Aristotle reports (Physics III.5), Anaximander reasoned that specific elements stand in opposition (wet vs. dry, hot vs. cold); an infinite single element would swallow the others, requiring an indefinite boundless (apeiron) matrix.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Triviality',
          whyTempting: 'Thales famously chose water.',
          refutation: 'Anaximander’s argument is conceptual-cosmological balance of opposites, not freezing points.',
        },
        2: {
          trapName: 'Eleatic Anachronism',
          whyTempting: 'Parmenides later rejects physical plurality.',
          refutation: 'Anaximander is an early Ionian physicist explaining real physical generation and destruction.',
        },
        3: {
          trapName: 'Pythagorean/Platonic Mix-up',
          whyTempting: 'Plato’s Timaeus builds elements from triangles.',
          refutation: 'Geometric atomism belongs to Plato’s Timaeus, two centuries later.',
        },
      },
    },
    {
      id: 'west-q02',
      number: 2,
      tier: 'Basic',
      topic: 'Heraclitus vs. Parmenides',
      sourceAnchor: 'Heraclitus DK B1, B12, B50; Parmenides DK B2, B8',
      stem: 'What fundamental contrast divides Heraclitus of Ephesus from Parmenides of Elea?',
      options: [
        'Heraclitus affirms eternal motionless unity; Parmenides affirms universal flux.',
        'Both deny sensory change and affirm invisible atoms.',
        'Heraclitus sees reality as ceaseless lawful flux governed by Logos and tension of opposites; Parmenides argues rational thought proves Being is ungenerated, changeless, indivisible, and One.',
        'Heraclitus was an empiricist who rejected Logos; Parmenides worshipped Zeus as water.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Heraclitus teaches unity-in-opposites and perpetual lawful change ("stepping into the same rivers, different waters flow," governed by Logos), whereas Parmenides’s Way of Truth strictly forbids non-being and change.',
      distractorAnalysis: {
        0: {
          trapName: 'Polar Inversion',
          whyTempting: 'The two names always appear together as foils.',
          refutation: 'Heraclitus = flux/fire; Parmenides = motionless Being.',
        },
        1: {
          trapName: 'Democritean Assimilation',
          whyTempting: 'Democritus later synthesizes Eleatic immutability at the atomic level with flux at the macro level.',
          refutation: 'Neither Heraclitus nor Parmenides posits atoms and void.',
        },
        3: {
          trapName: 'Dual Distortion',
          whyTempting: 'Logos and water appear in Pre-Socratic fragments.',
          refutation: 'Heraclitus explicitly elevates Logos; Parmenides rejects water-monism completely.',
        },
      },
    },
    {
      id: 'west-q03',
      number: 3,
      tier: 'Basic',
      topic: 'Democritean Atomism',
      sourceAnchor: 'Democritus & Leucippus, DK 67–68 (Aristotle, Metaphysics A.4)',
      stem: 'How did Democritus and Leucippus rescue physical change and plurality from Parmenides’s ban on "non-being"?',
      options: [
        'By denying motion is real.',
        'By returning to Thales’s single water principle.',
        'By boldly affirming that "what-is-not" (empty space/void, kenon) *also* exists alongside indivisible, Parmenidean material atoms (atoma).',
        'By invoking immaterial Platonic Forms.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Democritus preserves Parmenidean unchangeability inside each indivisible atom (atoma, differing only in shape, arrangement, and position) while daringly admitting the reality of the void (to mē on / kenon) so atoms can move and collide.',
      distractorAnalysis: {
        0: {
          trapName: 'Zeno Conflation',
          whyTempting: 'Zeno denied motion on Parmenides’s behalf.',
          refutation: 'Atomists introduced the void specifically to make motion *possible*.',
        },
        1: {
          trapName: 'Pre-Parmenidean Regression',
          whyTempting: 'Water is simpler.',
          refutation: 'Post-Eleatic physics explicitly responds to Parmenides via pluralism.',
        },
        3: {
          trapName: 'Idealist Flip',
          whyTempting: 'Atoms are invisible.',
          refutation: 'Democritus is an uncompromising materialist ("only atoms and the void").',
        },
      },
    },
    {
      id: 'west-q04',
      number: 4,
      tier: 'Basic',
      topic: 'Plato’s Divided Line',
      sourceAnchor: 'Plato, Republic VI (509d–511e)',
      stem: 'In Plato’s Divided Line (Republic VI), what is the correct ascending order of the four cognitive states from lowest to highest?',
      options: [
        'Noēsis -> Dianoia -> Pistis -> Eikasia',
        'Eikasia (imagination/shadows) -> Pistis (belief about physical particulars) -> Dianoia (mathematical/hypothetical thought) -> Noēsis (dialectical understanding of Forms and the Good)',
        'Sensory appetite -> Spirit -> Reason -> Myth',
        'Doxa -> Skepsis -> Empiria -> Technē',
      ],
      correctIndex: 1,
      correctExplanation:
        'Plato splits the visible realm (doxa) into eikasia (images/shadows) and pistis (sensible things), and the intelligible realm (epistēmē) into dianoia (hypothetical mathematical reasoning using visible diagrams) and noēsis (pure dialectic ascending to the unhypothetical Form of the Good).',
      distractorAnalysis: {
        0: {
          trapName: 'Descending Inversion',
          whyTempting: 'All four Greek labels are exact.',
          refutation: 'This reverses Plato’s ascent from lowest shadows (eikasia) to highest dialectic (noēsis).',
        },
        2: {
          trapName: 'Tripartite Soul Mix-up',
          whyTempting: 'Republic IV divides the soul into appetite, spirit, and reason.',
          refutation: 'Republic VI’s Divided Line classifies *epistemic/ontological levels*, not soul parts.',
        },
        3: {
          trapName: 'Non-Canonical List',
          whyTempting: 'Doxa and technē are Platonic words.',
          refutation: 'Plato explicitly names eikasia, pistis, dianoia, and noēsis (epistēmē).',
        },
      },
    },
    {
      id: 'west-q05',
      number: 5,
      tier: 'Basic',
      topic: 'Aristotle’s Four Causes',
      sourceAnchor: 'Aristotle, Physics II.3 & Metaphysics Δ.2',
      stem: 'When Aristotle explains a bronze statue using his Four Causes (aitiai), which pairing is accurate?',
      options: [
        'Material: sculptor; Efficient: bronze; Formal: museum display; Final: gravity.',
        'Material: Form of Beauty; Formal: physical clay; Efficient: void; Final: soul.',
        'Material: atom; Formal: shadow; Efficient: chance; Final: infinite regress.',
        'Material: bronze; Formal: the statue’s shape/essence; Efficient: the sculptor’s art/chiseling; Final: the purpose/end for which it is made (e.g., civic honor or beauty).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Aristotle’s four explanatory modes ("becauses") are material (out of which: bronze), formal (what-it-is-to-be: shape/essence), efficient (primary source of change: sculptor), and final (that for the sake of which: end/telos).',
      distractorAnalysis: {
        0: {
          trapName: 'Material-Efficient Swap',
          whyTempting: 'Both bronze and sculptor are obvious.',
          refutation: 'Bronze is the material substrate; the sculptor is the efficient mover.',
        },
        1: {
          trapName: 'Platonic Inversion',
          whyTempting: 'Plato talks of Form of Beauty.',
          refutation: 'Aristotle rejects Platonic transcendent Forms as material causes.',
        },
        2: {
          trapName: 'Democritean-Skeptical Scramble',
          whyTempting: 'Aristotle discusses chance in Physics II.4–6.',
          refutation: 'Aristotle views chance as an incidental cause, never one of the primary four aitiai.',
        },
      },
    },
    {
      id: 'west-q06',
      number: 6,
      tier: 'Basic',
      topic: 'Augustine on Time',
      sourceAnchor: 'Augustine, Confessions Book XI (11.14–28)',
      stem: 'After famously remarking "What then is time? Provided no one asks me, I know; if I want to explain it to an inquirer, I do not know," how does Augustine resolve the paradox of measuring time?',
      options: [
        'By locating past, present, and future in the soul’s own "distension" (distentio animi): memory (present of past), attention (present of present), and expectation (present of future).',
        'By equating time strictly with the rotation of the sun and stars.',
        'By claiming time is an eternal uncreated deity alongside God.',
        'By denying memory exists.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Because the past is no longer, the future is not yet, and the present is a dimensionless instant, Augustine locates temporal extension in the mind itself (distentio animi) through memory, attentive perception, and expectation.',
      distractorAnalysis: {
        1: {
          trapName: 'Aristotelian/Platonic Celestial View',
          whyTempting: 'Plato’s Timaeus and Aristotle’s Physics link time to celestial motion.',
          refutation: 'Augustine explicitly rejects tying time solely to the sun/stars (citing Joshua stopping the sun while time passed).',
        },
        2: {
          trapName: 'Manichaean / Pagan Error',
          whyTempting: 'Chronos is mythical.',
          refutation: 'Augustine insists time itself was *created* by God alongside mutability; eternity is timeless.',
        },
        3: {
          trapName: 'Memory Elimination',
          whyTempting: 'Past is gone.',
          refutation: 'Memory is precisely how Augustine accounts for the real present trace of past events.',
        },
      },
    },
    {
      id: 'west-q07',
      number: 7,
      tier: 'Basic',
      topic: 'Aquinas’s Five Ways',
      sourceAnchor: 'Thomas Aquinas, Summa Theologiae I, q. 2, a. 3',
      stem: 'Which principle drives Aquinas’s Third Way (from contingency and necessity) in the Summa Theologiae?',
      options: [
        'That every triangle’s angles sum to 180 degrees.',
        'That if *everything* were merely contingent (capable of not-being), then at some time nothing would have existed—and since nothing comes from nothing, nothing would exist now; hence a per se necessary being must exist.',
        'That God exists merely because the concept of perfection includes existence.',
        'That all moral virtues require eternal punishment.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Aquinas’s Third Way observes contingent things that come to be and pass away; if all things were contingent, nothing would exist unless grounded in a being whose necessity is intrinsic (per se necessarium)—God. (Notably, Aquinas rejects Anselm’s pure conceptual ontological proof in q. 2, a. 1.)',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Geometry Analogy',
          whyTempting: 'Descartes’s Fifth Meditation compares God’s existence to triangle angles.',
          refutation: 'Aquinas argues *a posteriori* from observed cosmic contingency, never a priori.',
        },
        2: {
          trapName: 'Anselmian Conflation',
          whyTempting: 'Both Anselm and Aquinas are medieval theologians.',
          refutation: 'Aquinas expressly criticizes Anselm’s ontological argument in ST I, q. 2, a. 1 as invalidly moving from thought to reality.',
        },
        3: {
          trapName: 'Kantian Moral Postulate Import',
          whyTempting: 'The Fourth Way touches degrees of goodness.',
          refutation: 'The Third Way turns strictly on modal contingency vs. necessity, not moral retribution.',
        },
      },
    },
    {
      id: 'west-q08',
      number: 8,
      tier: 'Basic',
      topic: 'Descartes’s Wax Argument',
      sourceAnchor: 'René Descartes, Meditations on First Philosophy, Meditation II',
      stem: 'What epistemological conclusion does Descartes draw from watching a piece of beeswax melt beside the fire in Meditation II?',
      options: [
        'That physical wax does not exist outside dreams.',
        'That bodies themselves are known clearly and distinctly not through the shifting senses or imagination, but through "an inspection of the mind alone" (intellect) grasping extension and flexibility.',
        'That smell and sweetness are the unchanging essence of matter.',
        'That only animals understand physical change.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Every sensory quality of the wax (sweetness, scent, color, hardness, sound) changes upon melting, and imagination cannot survey infinitely many possible shapes—proving even ordinary material bodies are known primarily via rational intellect (*inspectio solius mentis*), reinforcing that mind is better known than body.',
      distractorAnalysis: {
        0: {
          trapName: 'Dream-Doubt Carryover',
          whyTempting: 'Meditation I doubts external bodies.',
          refutation: 'Meditation II uses the wax specifically to contrast *how* we grasp what "wax" means via intellect vs. senses.',
        },
        2: {
          trapName: 'Sensory Inversion',
          whyTempting: 'Honey-scent is vividly described.',
          refutation: 'The entire point of melting the wax is that scent and sweetness *vanish* while the wax remains.',
        },
        3: {
          trapName: 'Anti-Cartesian Absurdity',
          whyTempting: 'None.',
          refutation: 'Descartes famously viewed non-human animals as non-rational automata.',
        },
      },
    },
    {
      id: 'west-q09',
      number: 9,
      tier: 'Basic',
      topic: 'Spinoza’s Deus sive Natura',
      sourceAnchor: 'Baruch Spinoza, Ethics Part I, Def. 3 & Prop. 14–15; Part IV Preface',
      stem: 'What does Spinoza’s substance monism ("Deus sive Natura" — God or Nature) entail about minds, bodies, and the cosmos?',
      options: [
        'God stands outside the universe and occasionally breaks natural laws by miracles.',
        'There exists strictly one infinite substance (God/Nature) possessing infinite attributes (of which we know Thought and Extension); all finite minds and bodies are merely dependent modes within this single substance.',
        'Only human minds exist; physical extension is an illusion.',
        'God and Satan are two co-eternal substances.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Defining substance as "what is in itself and conceived through itself," Spinoza proves no two substances can share an attribute and nothing can limit an infinite substance—so only one substance exists (God/Nature), and finite minds and bodies are its modes.',
      distractorAnalysis: {
        0: {
          trapName: 'Traditional Theism Assimilation',
          whyTempting: 'Spinoza retains the word "God."',
          refutation: 'Spinoza explicitly denies a transcendent personal creator and miracles (Ethics I Appendix & TTP Ch. 6).',
        },
        2: {
          trapName: 'Berkeleyan Idealism Error',
          whyTempting: 'Thought is an attribute.',
          refutation: 'Extension is equally a real divine attribute for Spinoza; he is no immaterialist.',
        },
        3: {
          trapName: 'Manichaean Dualism',
          whyTempting: 'Good vs. evil.',
          refutation: 'Spinoza rejects dualism of substances and treats good/evil as relative human modes of imagination.',
        },
      },
    },
    {
      id: 'west-q10',
      number: 10,
      tier: 'Basic',
      topic: 'Locke’s Primary vs. Secondary Qualities',
      sourceAnchor: 'John Locke, An Essay Concerning Human Understanding II.8.8–23',
      stem: 'In John Locke’s corpuscularian empiricism, how do primary qualities (bulk, figure, solidity, motion) differ from secondary qualities (color, taste, heat, sound)?',
      options: [
        'Primary qualities exist only in the mind; secondary qualities exist in external bodies.',
        'Our ideas of primary qualities genuinely *resemble* real inseparable properties in physical bodies, whereas secondary qualities are powers in bodies (grounded in insensible primary textures) whose ideas do not resemble what is in the body.',
        'Secondary qualities cannot be measured by physics because they are supernatural.',
        'Primary qualities vanish whenever nobody looks at the object.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Locke distinguishes inseparable primary properties of matter (which our ideas resemble: a snowball really is roughly spherical) from secondary qualities (which are structural powers in the snowball to produce sensations of "white" or "cold" that do not resemble microscopic particle motion).',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Polarity Inversion',
          whyTempting: 'The terms are paired symmetrically.',
          refutation: 'Primary qualities resemble physical body features; secondary sensory appearances lack external resemblance.',
        },
        2: {
          trapName: 'Supernatural Drift',
          whyTempting: 'Secondary qualities seem mysterious.',
          refutation: 'Locke stresses secondary qualities operate strictly mechanically via corpuscular physics.',
        },
        3: {
          trapName: 'Berkeleyan Misreading',
          whyTempting: 'Berkeley later attacks the primary/secondary split.',
          refutation: 'Locke affirms primary qualities persist completely independently of perception.',
        },
      },
    },
    {
      id: 'west-q11',
      number: 11,
      tier: 'Basic',
      topic: 'Hume’s Fork',
      sourceAnchor: 'David Hume, An Enquiry Concerning Human Understanding, Section IV, Part I',
      stem: 'Into what two exhaustive classes does "Hume’s Fork" divide all objects of human reason or inquiry?',
      options: [
        'Empiricism and Rationalism',
        'Substance and Accident',
        'Relations of Ideas (demonstratively certain, e.g., geometry/algebra, whose negation implies contradiction) and Matters of Fact (contingent empirical claims whose negation remains conceivable)',
        'Phenomena and Noumena',
      ],
      correctIndex: 2,
      correctExplanation:
        'Hume’s Fork splits human knowledge cleanly into Relations of Ideas (discoverable by thought alone, e.g., 3×5 = half of 30) and Matters of Fact (causal/empirical claims where "the sun will not rise tomorrow" is no less intelligible and implies no contradiction).',
      distractorAnalysis: {
        0: {
          trapName: 'Historiographical Label Swap',
          whyTempting: 'Modern textbooks divide Locke/Hume vs. Descartes/Spinoza.',
          refutation: 'Hume’s Fork classifies *propositions/objects of inquiry*, not 17th-century schools.',
        },
        1: {
          trapName: 'Aristotelian Import',
          whyTempting: 'Hume critiques substance elsewhere.',
          refutation: 'Substance/accident is Scholastic ontology, not Hume’s semantic/epistemic fork.',
        },
        3: {
          trapName: 'Kantian Anticipation Error',
          whyTempting: 'Kant responds to Hume.',
          refutation: 'Phenomena/noumena belongs to Kant’s Critique, not Hume’s Enquiry.',
        },
      },
    },
    {
      id: 'west-q12',
      number: 12,
      tier: 'Basic',
      topic: 'Kant’s Copernican Revolution & Synthetic A Priori',
      sourceAnchor: 'Immanuel Kant, Critique of Pure Reason (B xvi–xviii, B14–20)',
      stem: 'What core reversal constitutes Kant’s "Copernican Revolution" in epistemology to explain how synthetic a priori knowledge (like mathematics and causal principles) is possible?',
      options: [
        'Instead of assuming human cognition must passively conform to mind-independent objects, assuming objects *as appearances* must conform to the a priori forms of our sensibility and understanding.',
        'Rejecting mathematics as empirical approximation.',
        'Claiming the Earth revolves around the Moon.',
        'Returning to medieval Aristotelian realism.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Kant observes (B xvi) that if cognition merely copied mind-independent objects, we could never know anything a priori about them; by reversing the relation—objects of experience must conform to our spatial-temporal intuition and categorical concepts—synthetic a priori knowledge becomes intelligible.',
      distractorAnalysis: {
        1: {
          trapName: 'Millian Empiricism Swap',
          whyTempting: 'J. S. Mill later treated math as empirical induction.',
          refutation: 'Kant explicitly treats arithmetic and geometry as paradigms of strict synthetic a priori necessity.',
        },
        2: {
          trapName: 'Astronomical Literalism',
          whyTempting: 'The metaphor borrows Copernicus’s name.',
          refutation: 'Kant’s analogy compares shifting the observer’s frame in astronomy to shifting the subject-object relation in epistemology.',
        },
        3: {
          trapName: 'Pre-Critical Regression',
          whyTempting: 'Kant respects classical logic.',
          refutation: 'Transcendental idealism breaks decisively with dogmatic realism.',
        },
      },
    },

    // ================= INTERMEDIATE (Q13 - Q25) =================
    {
      id: 'west-q13',
      number: 13,
      tier: 'Intermediate',
      topic: 'Zeno’s Paradoxes of Motion',
      sourceAnchor: 'Zeno of Elea, DK 29 A25–28 (Aristotle, Physics VI.9)',
      stem: 'How does Zeno’s "Arrow Paradox" purport to prove that motion is impossible even without invoking infinite spatial subdivisions?',
      options: [
        'By arguing the archer always misses the target due to wind.',
        'By arguing that at any single dimensionless instant ("now"), a flying arrow occupies a space strictly equal to its own length and therefore is at rest; if time is composed of such instants, the arrow never moves.',
        'By showing a tortoise always runs faster than Achilles.',
        'By claiming arrows violate gravity.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Whereas Dichotomy and Achilles exploit infinite spatial halving, the Arrow targets the structure of temporal instants: at each instant the arrow occupies an equal space (rest), so across a sum of motionless instants it remains motionless—prompting Aristotle to deny instants are parts of continuous time.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Trivialization',
          whyTempting: 'None.',
          refutation: 'Zeno’s paradoxes are pure conceptual-eleatic arguments against plurality and motion.',
        },
        2: {
          trapName: 'Achilles Paradox Conflation',
          whyTempting: 'Both are famous Zeno paradoxes in Physics VI.9.',
          refutation: 'The tortoise belongs to the Achilles paradox (infinite catch-up intervals), not the instantaneous Arrow paradox.',
        },
        3: {
          trapName: 'Physical Force Error',
          whyTempting: 'Projectiles fall under gravity.',
          refutation: 'Zeno’s argument turns on kinematics and the ontology of instants, not dynamics.',
        },
      },
    },
    {
      id: 'west-q14',
      number: 14,
      tier: 'Intermediate',
      topic: 'Plato’s Meno Paradox & Recollection (Anamnēsis)',
      sourceAnchor: 'Plato, Meno 80d–86c',
      stem: 'What inquiry-paradox does Meno pose to Socrates, and how does the geometry demonstration with the enslaved boy answer it?',
      options: [
        'Meno asks how triangles exist; Socrates draws a circle.',
        'Meno argues inquiry is impossible (if you know what X is, no need to search; if you don’t know, you wouldn’t recognize X if you found it); Socrates responds with *anamnēsis* (recollection): the soul already possesses latent truth that questioning elicits from true opinion into knowledge.',
        'Meno argues language is impossible; Socrates stays silent.',
        'Socrates concludes all mathematical knowledge comes purely from empirical rulers.',
      ],
      correctIndex: 1,
      correctExplanation:
        'To resolve Meno’s eristic dilemma (80d–e), Socrates elicits the doubling-of-the-square theorem from an untutored boy purely through questions—showing latent knowledge (recollection) lies within the soul and can be awakened through elenchus and causal-explanatory "tying down" (aitias logismos, 98a).',
      distractorAnalysis: {
        0: {
          trapName: 'Geometric Misstatement',
          whyTempting: 'Geometry is used in Meno.',
          refutation: 'The puzzle involves doubling a 2×2 square (using its diagonal), not circles.',
        },
        2: {
          trapName: 'Gorgias Import',
          whyTempting: 'Meno studied with Gorgias.',
          refutation: 'The paradox specifically targets epistemic search and recognition, not linguistic silence.',
        },
        3: {
          trapName: 'Empiricist Inversion',
          whyTempting: 'Socrates draws diagrams in sand.',
          refutation: 'Plato uses the boy episode as the founding rationalist proof of *a priori* innate knowledge independent of empirical schooling.',
        },
      },
    },
    {
      id: 'west-q15',
      number: 15,
      tier: 'Intermediate',
      topic: 'Aristotle’s Categories vs. Metaphysics Z',
      sourceAnchor: 'Aristotle, Categories 5 (2a11–18) vs. Metaphysics Z.3, Z.17',
      stem: 'What notorious tension exists between Aristotle’s early Categories and his mature Metaphysics Book Zeta regarding "primary substance" (prōtē ousia)?',
      options: [
        'In Categories 5, the concrete individual (this human, this horse) is primary ousia and species/genus are secondary; in Metaphysics Z, Aristotle analyzes composites into matter and form, identifying *form/essence* (eidos/to ti ēn einai) as primary ousia.',
        'In Categories, Forms are primary; in Metaphysics Z, numbers are primary.',
        'In Categories, matter is primary; in Metaphysics Z, accidents like color are primary.',
        'There is no shift; Categories already contains full hylomorphism.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Categories treats concrete individuals ("Socrates") as irreducible primary substances because they are subjects of predication. Once Physics introduces matter-form composition, Metaphysics Z asks *which* element (matter, form, or composite) is prior—crowning immanent *form* as primary ousia (excluding prime matter as indeterminate).',
      distractorAnalysis: {
        1: {
          trapName: 'Pythagorean-Platonic Drift',
          whyTempting: 'Numbers appear in Metaphysics M–N.',
          refutation: 'Aristotle fiercely rejects Pythagorean number-substances in Metaphysics M–N.',
        },
        2: {
          trapName: 'Matter-Priority Error',
          whyTempting: 'Z.3 tests matter as subject.',
          refutation: 'Aristotle expressly *rejects* bare matter as primary ousia in Z.3 because it lacks separability and "thisness" (tode ti).',
        },
        3: {
          trapName: 'Hylomorphic Anachronism',
          whyTempting: 'Categories and Metaphysics are both Aristotelian.',
          refutation: 'Categories famously makes *no* mention of the matter/form (hylomorphic) analysis.',
        },
      },
    },
    {
      id: 'west-q16',
      number: 16,
      tier: 'Intermediate',
      topic: 'Scotus’s Univocity & Haecceitas vs. Aquinas',
      sourceAnchor: 'Thomas Aquinas, ST I, q. 13, a. 5; John Duns Scotus, Ordinatio I, d. 3 & II, d. 3',
      stem: 'How does John Duns Scotus break with Thomas Aquinas over both how we predicate "being" of God and creatures, and what individuates two qualitatively identical substances?',
      options: [
        'Scotus says "being" is purely equivocal and matter individuates.',
        'Scotus adopts Ockham’s pure nominalism.',
        'Against Aquinas’s *analogical* predication of being and *signate matter* as principle of individuation, Scotus defends the *univocity of being* (ens shares a core single concept across God and creatures) and posits *haecceitas* ("thisness") as the positive formal individuator.',
        'Scotus denies God exists.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Scotus objects that if "being" were merely analogous, natural theology could not construct valid syllogisms from creatures to God without equivocation—hence "being" must be univocal (differentiated by infinite vs. finite mode). Likewise, since matter is indeterminate, individuation requires a positive ultimate entity: haecceitas.',
      distractorAnalysis: {
        0: {
          trapName: 'Equivocity & Thomism Blend',
          whyTempting: 'Aquinas uses signate matter (materia signata quantitate) for individuation.',
          refutation: 'Scotus explicitly *rejects* equivocity and matter-individuation (asking how two immaterial angels can be distinct individuals).',
        },
        1: {
          trapName: 'Ockham Chronology Error',
          whyTempting: 'Both are Franciscan Scholastics.',
          refutation: 'Scotus is a subtle realist (positing common natures + formal distinction), whom Ockham later attacked.',
        },
        3: {
          trapName: 'Atheistic Absurdity',
          whyTempting: 'None.',
          refutation: 'Scotus authored one of the most intricate medieval proofs of God’s existence (De Primo Principio).',
        },
      },
    },
    {
      id: 'west-q17',
      number: 17,
      tier: 'Intermediate',
      topic: 'Ockham’s Nominalism & Razor',
      sourceAnchor: 'William of Ockham, Summa Logicae I.14–16; Ordinatio',
      stem: 'In medieval debates over the Problem of Universals, what does William of Ockham’s conceptualist nominalism affirm?',
      options: [
        'That "humanity" exists as an independent Platonic object in heaven.',
        'That all science is impossible because words refer to nothing.',
        'That universals are physical fluids flowing between bodies.',
        'That only singular individual substances and qualities exist in reality outside the mind; universals are solely mental concepts (or spoken/written terms) that naturally signify many similar individuals.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Applying his parsimony maxim ("plurality is not to be posited without necessity"), Ockham eliminates extra-mental universals and Scotistic common natures: every real thing is radically singular, and universality is a semantic feature of mental/linguistic signs.',
      distractorAnalysis: {
        0: {
          trapName: 'Extreme Realism Swap',
          whyTempting: 'Realism vs. nominalism is the classic dichotomy.',
          refutation: 'Extreme Platonic realism is the exact view Ockham dismantles.',
        },
        1: {
          trapName: 'Radical Skeptical Distortion',
          whyTempting: 'Nominalism rejects real universals.',
          refutation: 'Ockham staunchly defends demonstrative natural science: scientific propositions are directly about mental terms standing for real singulars.',
        },
        2: {
          trapName: 'Materialistic Nonsense',
          whyTempting: 'None.',
          refutation: 'Ockham argues an extra-mental universal would entail contradictions (existing simultaneously whole in Socrates and Plato).',
        },
      },
    },
    {
      id: 'west-q18',
      number: 18,
      tier: 'Intermediate',
      topic: 'The Cartesian Circle',
      sourceAnchor: 'René Descartes, Meditations III–IV & Fourth Set of Objections (Arnauld)',
      stem: 'What circularity did Antoine Arnauld and Marin Mersenne famously diagnose in Descartes’s Meditations III–IV?',
      options: [
        'Descartes defines mind as body and body as mind.',
        'Descartes seems to rely on clear and distinct perceptions to prove God exists and is no deceiver—yet claims he needs a non-deceiving God to guarantee that clear and distinct perceptions are reliably true.',
        'Descartes confuses a triangle with a square.',
        'Descartes proves his own existence twice without noticing.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In the Fourth Objections, Arnauld highlights the Cartesian Circle: if we can trust clear and distinct ideas only once we prove a benevolent God (Meditation III), how can we trust the clear and distinct premises of the God-proof itself? (Descartes replies by distinguishing *currently* attended clear intuitions from *remembered* past demonstrations.)',
      distractorAnalysis: {
        0: {
          trapName: 'Dualism Misstatement',
          whyTempting: 'Meditation VI treats mind-body interaction.',
          refutation: 'Descartes fiercely defends the real distinction between mind and body.',
        },
        2: {
          trapName: 'Geometric Triviality',
          whyTempting: 'Triangles appear in Meditation V.',
          refutation: 'The Cartesian Circle is strictly an epistemic validation loop.',
        },
        3: {
          trapName: 'Cogito Redundancy Error',
          whyTempting: 'The Cogito recurs in Meditations II and III.',
          refutation: 'Meditation II establishes the Cogito prior to God; the circle arises specifically between general clear-and-distinct reliability and divine veracity.',
        },
      },
    },
    {
      id: 'west-q19',
      number: 19,
      tier: 'Intermediate',
      topic: 'Leibniz’s Monads & Pre-established Harmony',
      sourceAnchor: 'G. W. Leibniz, Monadology §§1–22, §§78–81',
      stem: 'Why does Leibniz declare in Monadology §7 that "monads have no windows through which anything could come in or go out," and how does he explain apparent mind-body and inter-monadic interaction?',
      options: [
        'Because monads are simple, immaterial, self-contained perceptive substances; God coordinates their internal states from creation via Pre-established Harmony (like synchronized clocks), eliminating real causal influx between created substances.',
        'Because monads are solid billiard balls bouncing off each other.',
        'Because God sends tiny physical sparks through the pineal gland every millisecond.',
        'Because monads do not change over time at all.',
      ],
      correctIndex: 0,
      correctExplanation:
        'For Leibniz, genuine simple substances cannot have parts transferred across boundaries ("no windows"). Each monad unfolds its complete concept internally via perception and appetition, while God harmonizes every monad’s trajectory from the start (Pre-established Harmony).',
      distractorAnalysis: {
        1: {
          trapName: 'Democritean Atomism Error',
          whyTempting: 'Monads are ultimate simple units like atoms.',
          refutation: 'Leibniz explicitly rejects material atoms (which lack true unity because spatially extended things remain divisible) in favor of soul-like immaterial monads.',
        },
        2: {
          trapName: 'Malebranche Occasionalism + Descartes Blend',
          whyTempting: 'Occasionalism also denies finite causal influx.',
          refutation: 'Leibniz critiques Malebranche’s Occasionalism for turning God into an incessant miracle-working deus ex machina, preferring creation-time Pre-established Harmony.',
        },
        3: {
          trapName: 'Eleatic Static Error',
          whyTempting: 'Self-contained sounds frozen.',
          refutation: 'Monadology §10 insists all created monads undergo continual internal change (appetition moving from perception to perception).',
        },
      },
    },
    {
      id: 'west-q20',
      number: 20,
      tier: 'Intermediate',
      topic: 'Berkeley’s Esse Est Percipi & Master Argument',
      sourceAnchor: 'George Berkeley, Principles of Human Knowledge §§3, 22–23',
      stem: 'What does George Berkeley challenge the reader to do in his "Master Argument" (Principles §§22–23) to prove that unperceived material objects are inconceivable?',
      options: [
        'To try to conceive of a tree or book existing completely unconceived/unthought-of—pointing out that the very act of conceiving it makes it an object *in your mind*, yielding a pragmatic contradiction.',
        'To build a telescope powerful enough to see atoms.',
        'To prove mathematically that zero equals one.',
        'To stay awake for seventy-two hours.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Berkeley bets his entire system on §§22–23: try to imagine an unconceived tree in a desolate park; at that very moment you are conceiving/imagining it! (Critics note this conflates the *vehicle* of representation—an act of conceiving—with the *content* represented, "existing unperceived.")',
      distractorAnalysis: {
        1: {
          trapName: 'Empirical-Physics Error',
          whyTempting: 'Locke speaks of microscopic corpuscles.',
          refutation: 'Berkeley’s Master Argument is purely conceptual/introspective.',
        },
        2: {
          trapName: 'Mathematical Absurdity',
          whyTempting: 'Berkeley did critique Newtonian infinitesimals in The Analyst.',
          refutation: 'The Master Argument concerns conceiving unconceived physical objects, not calculus.',
        },
        3: {
          trapName: 'Psychological Triviality',
          whyTempting: 'None.',
          refutation: 'Principles §§22–23 is an explicit conceivability challenge.',
        },
      },
    },
    {
      id: 'west-q21',
      number: 21,
      tier: 'Intermediate',
      topic: 'Hume’s Bundle Theory of the Self',
      sourceAnchor: 'David Hume, A Treatise of Human Nature, Book I, Part IV, §6 ("Of Personal Identity")',
      stem: 'When David Hume turns his attention inward to search for a substantial "Self," what does he report discovering?',
      options: [
        'An immutable Cartesian thinking soul distinct from all perceptions.',
        'An innate Platonic Form of Humanity.',
        'Never a simple, enduring "self" apart from particular perceptions—only "a bundle or collection of different perceptions, which succeed each other with an inconceivable rapidity, and are in a perpetual flux and movement."',
        'Pure physical brain tissue.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Applying his empiricist copy principle ("every real idea requires an antecedent impression"), Hume finds no steady, invariant impression of a "self"; personal identity is therefore a fictive continuity projected by memory and resemblance across a changing bundle of perceptions.',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Target Error',
          whyTempting: 'Descartes claims clear awareness of an enduring thinking substance.',
          refutation: 'Hume’s "Of Personal Identity" is a direct empiricist refutation of that Cartesian claim.',
        },
        1: {
          trapName: 'Platonist Import',
          whyTempting: 'None.',
          refutation: 'Hume rejects innate abstract Forms altogether.',
        },
        3: {
          trapName: 'Neuro-Physicalism Trap',
          whyTempting: 'Modern materialists identify self with brain.',
          refutation: 'Through introspection, Hume encounters mental *perceptions* (heat, cold, pain, pleasure), not physical neurons.',
        },
      },
    },
    {
      id: 'west-q22',
      number: 22,
      tier: 'Intermediate',
      topic: 'Kant’s Transcendental Aesthetic vs. Analytic',
      sourceAnchor: 'Immanuel Kant, Critique of Pure Reason A19–130 / B33–169',
      stem: 'How do the two primary faculties of human theoretical cognition collaborate in Kant’s famous dictum "Thoughts without content are empty, intuitions without concepts are blind" (A51/B75)?',
      options: [
        'Sense-perception supplies pure concepts; understanding supplies space and time.',
        'Passive Sensibility (examined in the Transcendental Aesthetic via pure forms of Space and Time) supplies immediate intuitions; active Understanding (examined in the Transcendental Analytic via the 12 Categories) synthesizes and conceptualizes them into objective judgment.',
        'Reason generates all empirical data independently of experience.',
        'Imagination replaces both sensibility and understanding.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kant balances empiricism and rationalism by insisting knowledge requires *two* irreducible stems: receptive sensibility (delivering spatiotemporal manifolds of intuition) and spontaneous understanding (applying pure concepts/categories). Neither alone yields cognition.',
      distractorAnalysis: {
        0: {
          trapName: 'Faculty Inversion',
          whyTempting: 'Space/time and categories are the two main Kantian architectures.',
          refutation: 'Space and time belong to Sensibility (Aesthetic); the 12 categories belong to Understanding (Analytic).',
        },
        2: {
          trapName: 'Pure Rationalism Error',
          whyTempting: 'Kant defends a priori structures.',
          refutation: 'Pure reason without sensible intuition yields empty dialectical illusion, not empirical knowledge.',
        },
        3: {
          trapName: 'Imagination-Only Reduction',
          whyTempting: 'Imagination mediates the two via synthesis and schemata.',
          refutation: 'Imagination bridges sensibility and understanding; it does not eliminate either stem.',
        },
      },
    },
    {
      id: 'west-q23',
      number: 23,
      tier: 'Intermediate',
      topic: 'Plotinus’s Emanation Hierarchy',
      sourceAnchor: 'Plotinus, Enneads V.1–V.4',
      stem: 'What are the three descending metaphysical hypostases of Plotinus’s Neoplatonic system?',
      options: [
        'Matter, Void, and Fire',
        'The One (to Hen, beyond being and thought) -> Intellect/Mind (Nous, locus of Forms) -> Soul (Psychē, mediating Forms to the sensible cosmos)',
        'Father, Son, and Matter',
        'Thesis, Antithesis, and Synthesis',
      ],
      correctIndex: 1,
      correctExplanation:
        'Plotinus derives all reality by non-diminishing emanation (like sunlight radiating from the sun) from the ineffable transcendent One (above Being and multiplicity), overflowing into Nous (unified self-thinking Forms) and thence into Soul (generating time and sensible bodies).',
      distractorAnalysis: {
        0: {
          trapName: 'Pre-Socratic Materialism',
          whyTempting: 'Ionian philosophy uses those terms.',
          refutation: 'Plotinus ranks matter (hylē) at the lowest non-being limit of privation, not a primal hypostasis.',
        },
        2: {
          trapName: 'Nicene Confusion',
          whyTempting: 'Neoplatonism deeply influenced early Christian theology.',
          refutation: 'Plotinus’s three hypostases are strictly subordinated ontological emanations (One > Nous > Psychē), unlike co-equal Christian Trinitarian persons.',
        },
        3: {
          trapName: 'Hegelian Triadic Anachronism',
          whyTempting: 'Hegel admired Plotinus.',
          refutation: 'Those are 19th-century dialectical labels, not Plotinus’s hypostases.',
        },
      },
    },
    {
      id: 'west-q24',
      number: 24,
      tier: 'Intermediate',
      topic: 'Aquinas’s Essence-Existence Distinction (from Avicenna)',
      sourceAnchor: 'Thomas Aquinas, De Ente et Essentia Ch. 4 (drawing on Ibn Sīnā / Avicenna)',
      stem: 'In De Ente et Essentia, how does Thomas Aquinas distinguish essence (essentia) from existence (esse) in all finite creatures versus in God?',
      options: [
        'In finite creatures, essence and existence are identical; in God they differ.',
        'Neither God nor creatures have essence.',
        'Essence exists only in books; existence exists only in rocks.',
        'In any finite creature (even an immaterial angel or a phoenix), what it is (essence) does not entail that it actually exists (esse)—showing creaturely essence and existence are really distinct, whereas God alone is pure subsistent existence itself (ipsum esse subsistens).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Adopting Avicenna’s insight, Aquinas notes we can understand the essence of a human or phoenix without knowing whether it actually exists in nature; hence in every created being, essence stands as potency to the received act of existence (esse), whereas in God essence *is* existence.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Reversal',
          whyTempting: 'Essence and esse are closely linked.',
          refutation: 'Identity of essence and esse holds *uniquely* in God, never in finite creatures.',
        },
        1: {
          trapName: 'Sartrean Anachronism',
          whyTempting: 'Sartre says "existence precedes essence" for humans.',
          refutation: 'Aquinas’s Scholastic distinction operates inside Aristotelian-Avicennian metaphysics of creation.',
        },
        2: {
          trapName: 'Naive Nominalism',
          whyTempting: 'Ockham later questioned real distinction between essence and existence.',
          refutation: 'Aquinas defends a *real* metaphysical distinction in created beings.',
        },
      },
    },
    {
      id: 'west-q25',
      number: 25,
      tier: 'Intermediate',
      topic: 'Descartes’s Pineal Gland & Princess Elisabeth’s Objection',
      sourceAnchor: 'Descartes, Passions of the Soul I.31–32; Princess Elisabeth of Bohemia, Correspondence (1643)',
      stem: 'What sharpest metaphysical objection did Princess Elisabeth of Bohemia press against Descartes’s claim that mind and body interact via the pineal gland?',
      options: [
        'That the pineal gland does not exist in human anatomy.',
        'That the soul must reside in the left elbow.',
        'That animals have larger pineal glands than humans.',
        'How an utterly unextended, immaterial thinking substance can push or direct an extended physical organ without spatial contact or surface impact.',
      ],
      correctIndex: 3,
      correctExplanation:
        'In her famous May 1643 letter, Elisabeth asks Descartes how an immaterial soul (lacking extension and surface) can impart physical motion to animal spirits in the pineal gland when Cartesian physics requires contact and surface impulse for all bodily causation.',
      distractorAnalysis: {
        0: {
          trapName: 'Anatomical Error',
          whyTempting: 'The pineal gland’s role sounds quaint today.',
          refutation: 'Both Descartes and Elisabeth knew the pineal gland (conarium) is a real small unpaired brain structure.',
        },
        1: {
          trapName: 'Humorous Fabrication',
          whyTempting: 'None.',
          refutation: 'Elisabeth focuses squarely on the impossibility of non-extended-to-extended mechanical causation.',
        },
        2: {
          trapName: 'Irrelevant Comparative Biology',
          whyTempting: 'Descartes mentions animal physiology.',
          refutation: 'Elisabeth’s critique is strictly conceptual-mechanical (mind-body interaction problem).',
        },
      },
    },

    // ================= ADVANCED (Q26 - Q38) =================
    {
      id: 'west-q26',
      number: 26,
      tier: 'Advanced',
      topic: 'Descartes’s Third Meditation Causal Adequacy Principle',
      sourceAnchor: 'René Descartes, Meditations on First Philosophy, Meditation III (AT VII 40–45)',
      stem: 'How does Descartes’s Causal Adequacy Principle drive his first proof of God’s existence in Meditation III?',
      options: [
        'Every observed motion requires a finite physical mover.',
        'There must be at least as much *formal* reality in the total cause of an idea as there is *objective* (representational) reality in the idea itself; since my finite mind cannot account for the infinite objective reality of my idea of an infinite God, only an actually infinite God could cause that idea.',
        'Nothing can cause itself except mathematical axioms.',
        'Since I imagine unicorns, unicorns must formally exist.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Descartes applies Scholastic reality-gradations: infinite substance > finite substance > mode. The idea of an infinitely perfect God contains infinite *objective* (representational) reality; by the Causal Adequacy Principle, a merely finite mind cannot be its ultimate cause—requiring an actually formally infinite God.',
      distractorAnalysis: {
        0: {
          trapName: 'Aquinas First Way Swap',
          whyTempting: 'Motion arguments are famous causal proofs.',
          refutation: 'In Meditation III, external physical motion is still under hyperbolic doubt! Descartes argues purely from an *inner idea* inside the Cogito.',
        },
        2: {
          trapName: 'Axiomatic Distortion',
          whyTempting: 'Descartes calls God *causa sui* in Replies.',
          refutation: 'Meditation III specifically uses the objective-reality-to-formal-reality causal bridge.',
        },
        3: {
          trapName: 'Unicorn Counterexample Misreading',
          whyTempting: 'Fictional ideas have objective reality.',
          refutation: 'A unicorn’s objective reality is finite (composed of horse + horn), which a finite human mind *has* enough formal reality to fabricate.',
        },
      },
    },
    {
      id: 'west-q27',
      number: 27,
      tier: 'Advanced',
      topic: 'Leibniz’s Identity of Indiscernibles (PII)',
      sourceAnchor: 'G. W. Leibniz, Discourse on Metaphysics §9; Clarke Correspondence (4th Letter)',
      stem: 'On what deeper principle does Leibniz base his Principle of the Identity of Indiscernibles (no two distinct substances can share all intrinsic qualitative properties)?',
      options: [
        'Empirical inspection of autumn leaves in Hanover’s royal gardens alone.',
        'Cartesian clear and distinct geometry.',
        'The claim that matter is infinitely dense everywhere.',
        'The Principle of Sufficient Reason (PSR): if two indiscernible substances or leaves existed, God would have no sufficient reason to place A here and B there rather than swapping them.',
      ],
      correctIndex: 3,
      correctExplanation:
        'While Leibniz playfully challenged courtiers in Herrenhausen Gardens to find two identical leaves, his philosophical proof (e.g., 4th Letter to Clarke) derives PII from the Principle of Sufficient Reason: God never acts without a reason, and two wholly indistinguishable things (or spatial points) leave God with no reason to distinguish their placement.',
      distractorAnalysis: {
        0: {
          trapName: 'Anecdote-Over-Proof Error',
          whyTempting: 'The Herrenhausen leaves story is famous.',
          refutation: 'Leaves serve as an empirical illustration; the *metaphysical* proof rests on PSR (and Complete Individual Concepts).',
        },
        1: {
          trapName: 'Cartesian Conflation',
          whyTempting: 'Geometry treats congruent triangles as distinct in space.',
          refutation: 'Leibniz actually *rejects* Descartes’s pure geometric extension precisely because geometric space allows indiscernible regions.',
        },
        2: {
          trapName: 'Plenum Misattribution',
          whyTempting: 'Leibniz accepts a spatial plenum.',
          refutation: 'Spatial fullness doesn’t logically forbid duplicate shapes; PSR does.',
        },
      },
    },
    {
      id: 'west-q28',
      number: 28,
      tier: 'Advanced',
      topic: 'Hume’s Missing Shade of Blue',
      sourceAnchor: 'David Hume, Treatise I.1.1 & Enquiry Section II',
      stem: 'Why is Hume’s own counterexample of the "Missing Shade of Blue" philosophically remarkable within his empiricism?',
      options: [
        'It proves innate ideas of God are universal.',
        'It refutes Newton’s prism experiments.',
        'It proves blue is a primary quality.',
        'Hume concedes that someone acquainted with every shade of blue except one missing gradient could still frame the simple idea of that unseen shade via imagination—yet casually dismisses it as a singular minor exception to his own Copy Principle.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Hume’s foundational Copy Principle holds every simple idea derives from an antecedent simple impression. Yet Hume candidly admits a person confronted with a graded spectrum missing one shade of blue could supply the missing simple idea without prior impression—calling it a "particular and singular" exception.',
      distractorAnalysis: {
        0: {
          trapName: 'Rationalist Overreach',
          whyTempting: 'Any exception to the Copy Principle aids rationalists.',
          refutation: 'A interpolated color shade is perceptual-imaginative, not an innate theological concept.',
        },
        1: {
          trapName: 'Optical Invention',
          whyTempting: 'Color spectra recall Newton.',
          refutation: 'Hume revered Newton and uses the spectrum strictly as a psychological thought experiment.',
        },
        2: {
          trapName: 'Lockean Confusion',
          whyTempting: 'Color is a secondary quality.',
          refutation: 'Hume agrees with Berkeley against Locke’s primary/secondary realism.',
        },
      },
    },
    {
      id: 'west-q29',
      number: 29,
      tier: 'Advanced',
      topic: 'Kant’s Transcendental Unity of Apperception',
      sourceAnchor: 'Immanuel Kant, Critique of Pure Reason B131–140',
      stem: 'What does Kant argue in the B-Deduction with the dictum "The *I think* must be able to accompany all my representations" (B131)?',
      options: [
        'That humans consciously introspect "I think" before every heartbeat.',
        'That for diverse representations to belong to a single unified experience at all, they must be capable of being combined in one self-consciousness (synthetic unity of apperception) according to the rule-governed Categories.',
        'That Hume’s bundle theory proves self-consciousness is impossible.',
        'That the transcendental ego is directly perceived as a Cartesian physical soul.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Against Hume’s loose bundle, Kant shows an analytical unity ("these are all *my* representations") presupposes a prior *synthetic* unity: the mind actively binds manifolds together via categorical rules so that representations belong to a single unified consciousness.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Introspection Literalism',
          whyTempting: '"I think" sounds like conscious verbal thought.',
          refutation: 'Kant explicitly specifies *must be able* to accompany—it is a logical-transcendental condition of unity, not constant explicit introspection.',
        },
        2: {
          trapName: 'Humean Capitulation',
          whyTempting: 'Kant admits we have no *intuition* of a substantial soul.',
          refutation: 'Kant uses apperception specifically to overcome Humean fragmentation without relapsing into Cartesian soul-substance.',
        },
        3: {
          trapName: 'Paralogism Error',
          whyTempting: 'Cartesian soul resembles the "I think."',
          refutation: 'In the Paralogisms (A341/B399), Kant explicitly refutes turning the formal logical "I think" into a known metaphysical soul-substance.',
        },
      },
    },
    {
      id: 'west-q30',
      number: 30,
      tier: 'Advanced',
      topic: 'Kant’s Mathematical vs. Dynamical Antinomies',
      sourceAnchor: 'Immanuel Kant, Critique of Pure Reason A405–567 / B432–595',
      stem: 'Why do Kant’s solutions to the four Antinomies of Pure Reason split cleanly between the first two (Mathematical) and the last two (Dynamical)?',
      options: [
        'Both Thesis and Antithesis are true in the Mathematical Antinomies, whereas both are false in the Dynamical.',
        'All four Theses are proven empirically by telescopes.',
        'In the Mathematical Antinomies (world’s beginning/limits; simple atoms/infinite divisibility), *both* Thesis and Antithesis are *false* (mistaking spatial-temporal appearances for things-in-themselves); in the Dynamical Antinomies (freedom vs. determinism; necessary being), *both* can be *true* (determinism in phenomena, freedom/God in noumena).',
        'Kant endorses the Antitheses in all four cases.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Because Mathematical Antinomies synthesize homogeneous spatiotemporal parts, applying totality to the phenomenal world yields contradiction on *both* sides (both finite and infinite closed-world-in-itself are false). Dynamical Antinomies allow heterogeneous cause-effect links, letting phenomenal determinism coexist consistently with noumenal freedom.',
      distractorAnalysis: {
        0: {
          trapName: 'Truth-Value Reversal',
          whyTempting: 'The symmetry of "both false" vs. "both true" is easy to flip.',
          refutation: 'Mathematical = both false; Dynamical = both can be true (in different spheres).',
        },
        1: {
          trapName: 'Empirical Telescope Error',
          whyTempting: 'Cosmology studies the universe.',
          refutation: 'Antinomies are pure transcendental conflicts of reason exceeding all possible observation.',
        },
        3: {
          trapName: 'Naturalist Bias',
          whyTempting: 'Scientific determinism sounds modern.',
          refutation: 'Kant expressly criticizes Antithesis empiricism when it dogmatically denies freedom and intelligible ground.',
        },
      },
    },
    {
      id: 'west-q31',
      number: 31,
      tier: 'Advanced',
      topic: 'Hegel’s Master-Slave (Lordship and Bondage) Dialectic',
      sourceAnchor: 'G. W. F. Hegel, Phenomenology of Spirit (Self-Consciousness, IV.A)',
      stem: 'In Hegel’s Lordship and Bondage dialectic, why does the Bondsman (Slave) rather than the Lord (Master) ultimately achieve genuine self-consciousness and historical advance?',
      options: [
        'Because the Lord receives hollow recognition from an unfree dependent, sinking into passive consumption, whereas the Bondsman experiences existential dread before death and shapes durable external nature through disciplined labor—discovering his own independent mind in his work.',
        'Because the Lord becomes physically stronger through leisure.',
        'Because the Bondsman invents private property contracts immediately.',
        'Because Hegel endorses permanent chattel slavery as ideal.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Hegel shows desire cannot satisfy self-consciousness alone—only mutual recognition by another free self-consciousness can. The Master’s coerced recognition is self-defeating, while the Slave’s fear of the absolute master (death) plus formative labor (Arbeit) objectifies and liberates self-consciousness.',
      distractorAnalysis: {
        1: {
          trapName: 'Physical Inversion',
          whyTempting: 'None.',
          refutation: 'Hegel explicitly depicts the Lord slipping into sterile dependency.',
        },
        2: {
          trapName: 'Lockean Social Contract Import',
          whyTempting: 'Labor creates property in Locke.',
          refutation: 'In Phenomenology IV.A, labor is existential-phenomenological self-externalization, preceding Philosophy of Right contracts.',
        },
        3: {
          trapName: 'Moral Endorsement Distortion',
          whyTempting: 'Labor produces growth.',
          refutation: 'Hegel diagnoses lordship/bondage as an unstable, defective historical stage that must be sublated into Stoicism/mutual recognition.',
        },
      },
    },
    {
      id: 'west-q32',
      number: 32,
      tier: 'Advanced',
      topic: 'Frege’s Sense (Sinn) and Reference (Bedeutung)',
      sourceAnchor: 'Gottlob Frege, "Über Sinn und Bedeutung" (1892)',
      stem: 'What puzzle about identity statements drives Gottlob Frege to distinguish the *sense* (Sinn) of an expression from its *reference* (Bedeutung)?',
      options: [
        'Why "a = a" is false.',
        'Why all sentences have the same grammatical subject.',
        'Why proper names never refer to physical objects.',
        'Why "Hesperus = Hesperus" is trivial and a priori, whereas "Hesperus = Phosphorus" conveys genuine astronomical knowledge—even though both names refer to the exact same planet, Venus.',
      ],
      correctIndex: 3,
      correctExplanation:
        'If a name’s meaning were exhausted by its referent (Millianism), then "a = b" would express the exact same trivial self-identity as "a = a" whenever true. Frege solves this by distinguishing the shared referent (Venus) from the distinct cognitive modes of presentation (Sinn: evening star vs. morning star).',
      distractorAnalysis: {
        0: {
          trapName: 'Logical Denial Error',
          whyTempting: 'Identity puzzles question "a = a."',
          refutation: '"a = a" is trivially true; the puzzle is how "a = b" can differ in cognitive significance.',
        },
        1: {
          trapName: 'Traditional Syllogistic Error',
          whyTempting: 'Old logic used subject-predicate form.',
          refutation: 'Frege specifically dismantled subject-predicate grammar in favor of function-argument structure.',
        },
        2: {
          trapName: 'Anti-Referential Distortion',
          whyTempting: 'Frege notes fictional names like "Odysseus" have sense without reference.',
          refutation: 'Standard proper names in science and everyday life *do* have reference (Bedeutung).',
        },
      },
    },
    {
      id: 'west-q33',
      number: 33,
      tier: 'Advanced',
      topic: 'Spinoza on Conatus and Affects',
      sourceAnchor: 'Baruch Spinoza, Ethics Part III, Props. 6–9 & Part IV',
      stem: 'How does Spinoza define human freedom and blessedness in Ethics Parts IV–V without positing libertarian free will?',
      options: [
        'By claiming humans can violate natural determinism through uncaused choices.',
        'By maximizing bodily wealth and fame.',
        'By suppressing all emotions into total apathy.',
        'By replacing passive bondage to inadequate ideas (passions driven by external causes) with active self-determination through adequate rational understanding of necessity—culminating in the intellectual love of God (amor Dei intellectualis).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Spinoza denies libertarian free will as ignorance of causes ("stones thinking they fly freely"). Freedom is not uncaused chance, but acting from the necessity of one’s own nature (adequate ideas)—shifting from passive emotions to active rational joy and amor Dei intellectualis.',
      distractorAnalysis: {
        0: {
          trapName: 'Libertarian Misreading',
          whyTempting: 'Part V is titled "Of Human Freedom."',
          refutation: 'Spinoza is a strict necessitarian who defines freedom as internal rational necessity, never uncaused arbitrariness.',
        },
        1: {
          trapName: 'Worldly Conatus Confusion',
          whyTempting: 'Conatus strives to persevere.',
          refutation: 'In Part IV & V, wealth and fame are unstable external goods; true power of mind lies in rational adequate knowledge.',
        },
        2: {
          trapName: 'Stoic Apathy Reduction',
          whyTempting: 'Spinoza admires Stoic mastery of passions.',
          refutation: 'Spinoza insists an affect can only be overcome by a *stronger positive affect* (joy/understanding), not sterile suppression.',
        },
      },
    },
    {
      id: 'west-q34',
      number: 34,
      tier: 'Advanced',
      topic: 'Plato’s Theaetetus: Knowledge as JTB?',
      sourceAnchor: 'Plato, Theaetetus 201c–210b',
      stem: 'How does Plato’s Theaetetus conclude its examination of the third proposed definition of knowledge ("true belief with an account / logos")?',
      options: [
        'It proves triumphantly that true belief + logos is the complete, final definition of knowledge.',
        'It reduces all knowledge strictly to sense-perception (Protagorean flux).',
        'It ends in *aporia* (perplexity) because every candidate meaning of "logos" (speech, enumeration of parts, or distinguishing mark) either fails to add epistemic security or presupposes knowledge of the difference already.',
        'It endorses the Dream Theory unconditionally.',
      ],
      correctIndex: 2,
      correctExplanation:
        'After refuting "knowledge is perception" (Theaetetus’s first attempt) and "knowledge is true belief" (jury persuaded by rhetoric without witnessing), Socrates tests three senses of logos for the third definition—and exposes circularity in the "distinguishing mark" sense, leaving the dialogue aporetic.',
      distractorAnalysis: {
        0: {
          trapName: 'Textbook JTB Back-Projection',
          whyTempting: 'Modern epistemology cites Theaetetus as the origin of Justified True Belief.',
          refutation: 'While Theaetetus introduces the prototype, Plato *rejects* all three readings of "true belief + logos" at the end of the dialogue!',
        },
        1: {
          trapName: 'First-Definition Error',
          whyTempting: '"Knowledge is perception" occupies the first half of the dialogue.',
          refutation: 'Socrates thoroughly refutes Protagoras and perception-as-knowledge (184b–186e) before moving on.',
        },
        3: {
          trapName: 'Dream Theory Misreading',
          whyTempting: 'Socrates recounts the Dream Theory of simples vs. complexes (201d–202c).',
          refutation: 'Socrates refutes the Dream Theory via the syllable/letters dilemma (203a–206b).',
        },
      },
    },
    {
      id: 'west-q35',
      number: 35,
      tier: 'Advanced',
      topic: 'Anaxagoras’s Nous vs. Empedocles’s Roots',
      sourceAnchor: 'Anaxagoras DK 59 B12; Empedocles DK 31 B17; Plato, Phaedo 97b–99c',
      stem: 'Why does Socrates in Plato’s Phaedo report initial excitement followed by disappointment upon reading Anaxagoras’s book?',
      options: [
        'Because Anaxagoras claimed water is the sole element.',
        'Because Anaxagoras denied the soul survives bodily death.',
        'Because Anaxagoras plagiarized Parmenides’s poem word for word.',
        'Because Anaxagoras announced cosmic Mind (Nous) orders everything, raising Socrates’s hope for teleological ("why it is best") explanations—yet in practice Anaxagoras appealed only to mechanical vortex-causes like air, ether, and water.',
      ],
      correctIndex: 3,
      correctExplanation:
        'In Phaedo 97b–98c, Socrates recalls hoping Nous meant teleological design ("why it is best for Earth to be flat or round"), only to find Anaxagoras dropping Nous once rotation began and resorting solely to physicalist material causes (like explaining Socrates sitting in prison via bones and sinews rather than his judgment of what is best).',
      distractorAnalysis: {
        0: {
          trapName: 'Thales Confusion',
          whyTempting: 'Thales chose water.',
          refutation: 'Anaxagoras posited infinitely mixed seeds ("everything in everything") ordered by unmixed Nous.',
        },
        1: {
          trapName: 'Dialogue-Theme Conflation',
          whyTempting: 'Phaedo’s main topic is immortality of the soul.',
          refutation: 'The Anaxagoras autobiography specifically diagnoses teleological vs. mechanistic causal explanation.',
        },
        2: {
          trapName: 'Historical Fabrication',
          whyTempting: 'Both responded to Parmenides.',
          refutation: 'Anaxagoras was a pluralist Ionian active in Periclean Athens, not a plagiarist of Parmenides.',
        },
      },
    },
    {
      id: 'west-q36',
      number: 36,
      tier: 'Advanced',
      topic: 'Kant’s Refutation of Idealism',
      sourceAnchor: 'Immanuel Kant, Critique of Pure Reason B274–279',
      stem: 'Added in the 1787 B-edition of the Critique of Pure Reason, what does Kant’s "Refutation of Idealism" argue against Descartes’s problematic idealism?',
      options: [
        'That even bare consciousness of my own inner temporal existence ("I think" across time) requires something *permanent* in perception—which cannot be fleeting inner states, and therefore presupposes real enduring objects in outer space.',
        'That outer physical objects are directly known as things-in-themselves without space.',
        'That Berkeleyan immaterialism is completely coherent.',
        'That inner sense is temporally more stable than outer space.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Descartes held inner self-knowledge ("I exist") is immediate and outer objects merely inferred. Kant turns Cartesianism inside out: determining my own temporal sequence in inner sense requires a permanent backdrop that fleeting inner representations lack, proving inner experience itself depends on outer spatial phenomena.',
      distractorAnalysis: {
        1: {
          trapName: 'Transcendental Realism Relapse',
          whyTempting: 'Refuting idealism sounds like affirming things-in-themselves.',
          refutation: 'Kant proves real *spatial appearances* (empirical realism), never noumenal things-in-themselves.',
        },
        2: {
          trapName: 'Berkeley Endorsement Error',
          whyTempting: 'Kant is an idealist of a sort.',
          refutation: 'In B274, Kant specifically labels Berkeley’s "dogmatic idealism" impossible and refutes Descartes’s "problematic idealism."',
        },
        3: {
          trapName: 'Inversion of Argument',
          whyTempting: 'Inner sense feels intimate.',
          refutation: 'Kant’s core premise is that inner sense *lacks* permanence ("in perpetual flux"), needing outer spatial endurance.',
        },
      },
    },
    {
      id: 'west-q37',
      number: 37,
      tier: 'Advanced',
      topic: 'Hegel’s Critique of Sense-Certainty',
      sourceAnchor: 'G. W. F. Hegel, Phenomenology of Spirit, Ch. I ("Sense-Certainty: Or the ’This’ and ’Meaning’")',
      stem: 'In the opening chapter of the Phenomenology of Spirit, how does Hegel refute "Sense-Certainty’s" claim to possess the richest, most direct unmediated knowledge of singular particulars?',
      options: [
        'By showing that as soon as consciousness tries to say what it knows ("Here," "Now," "This"), indexical words turn out to be empty *universals* applying equally to midnight and noon, tree and house—proving direct particularity cannot be grasped without conceptual mediation.',
        'By appealing to Lockean primary qualities.',
        'By trusting sense-organs without using words.',
        'By claiming sense-organs are evil illusions.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Hegel confronts Sense-Certainty dialectically on its own terms: writing "Now is night" at noon renders it false; "Now" and "Here" and "I" turn out to mean *any* now, *any* here, *any* I—revealing universal mediation already lurking inside supposedly immediate sensory apprehension.',
      distractorAnalysis: {
        1: {
          trapName: 'Lockean Import',
          whyTempting: 'Both address sensory knowledge.',
          refutation: 'Hegel critiques *immediate* empiricism immanently via indexical language, not corpuscular physics.',
        },
        2: {
          trapName: 'Pointing-Only Escape Error',
          whyTempting: 'Sense-Certainty tries non-verbal pointing in the chapter!',
          refutation: 'Hegel shows even silent ostensive pointing ("this Now") already passes over into a succession of Nows, becoming a mediated universal.',
        },
        3: {
          trapName: 'Platonic Asceticism',
          whyTempting: 'Critiquing sensation looks anti-empirical.',
          refutation: 'Hegel does not discard sensory experience; he sublates it into Perception and Understanding.',
        },
      },
    },
    {
      id: 'west-q38',
      number: 38,
      tier: 'Advanced',
      topic: 'Frege’s Context Principle',
      sourceAnchor: 'Gottlob Frege, The Foundations of Arithmetic (Grundlagen, 1884), Introduction & §62',
      stem: 'What rule does Gottlob Frege’s famous "Context Principle" prescribe in The Foundations of Arithmetic?',
      options: [
        'Every word means whatever private mental image accompanies it in context.',
        'A sentence’s truth-value depends entirely on the speaker’s tone of voice.',
        'Never ask for the meaning of a word in isolation, but only in the context of a proposition (sentence).',
        'Numbers are concrete physical pebbles arranged in context.',
      ],
      correctIndex: 2,
      correctExplanation:
        'To block psychologism (mistaking numbers for private mental pictures) and enable defining numbers via identity-statements ("the number of Fs = the number of Gs"), Frege states as his second fundamental principle: "never to ask for the meaning of a word in isolation, but only in the context of a proposition."',
      distractorAnalysis: {
        0: {
          trapName: 'Psychologism Error',
          whyTempting: 'Private images pop up when reading words.',
          refutation: 'Frege’s first principle is a fierce ban on psychologism ("always separate the psychological from the logical").',
        },
        1: {
          trapName: 'Pragmatics/Coloring Confusion',
          whyTempting: 'Frege discusses rhetorical "coloring" (Färbung) in 1892.',
          refutation: 'Frege strictly excludes tone/coloring from truth-conditional sense and reference.',
        },
        3: {
          trapName: 'Millian Pebble Arithmetic',
          whyTempting: 'Frege mocks "pebble and gingerbread arithmetic" in Grundlagen.',
          refutation: 'Frege mocks physicalism about numbers; numbers for him are logical objects.',
        },
      },
    },

    // ================= EXPERT (Q39 - Q50) =================
    {
      id: 'west-q39',
      number: 39,
      tier: 'Expert',
      topic: 'Parmenides’s "Esti" (Existential vs. Predicational)',
      sourceAnchor: 'Parmenides DK 28 B2 & B8; G. E. L. Owen (1960); Alexander Mourelatos (1970); Patricia Curd (1998)',
      stem: 'In modern scholarship on Parmenides’s Fragment B2 ("the one that [it] is [esti] and cannot not be..."), how does Patricia Curd’s "predicational monism" challenge strict numerical monism?',
      options: [
        'By claiming Parmenides was an Ionian atomist.',
        'By translating "esti" as "moves rapidly."',
        'By reading Parmenides’s "esti" as *predicational* ("to be F is to be the very nature of F"), allowing a plurality of unchanging basic entities (as in Empedocles/Anaxagoras) so long as each is fully, unmixedly what it is—rather than collapsing everything into one numerical blob.',
        'By denying Parmenides rejected "is-not."',
      ],
      correctIndex: 2,
      correctExplanation:
        'Following Mourelatos’s speculative-predicative reading against pure existential readings (Owen), Curd argues Parmenides’s criteria in B8 (ungenerated, unchanging, complete) constrain what counts as a genuine basic entity (predicational monism: each real thing has one unified essence without becoming what it is not), explaining why Anaxagoras and Empedocles saw themselves as *satisfying*, not breaking, Eleatic rules.',
      distractorAnalysis: {
        0: {
          trapName: 'Anachronistic Assimilation',
          whyTempting: 'Pluralists adapted Eleatic criteria.',
          refutation: 'Parmenides himself did not formulate atomism; Curd explains how his criteria opened room for pluralist physics.',
        },
        1: {
          trapName: 'Lexical Absurdity',
          whyTempting: 'None.',
          refutation: '"Esti" is Greek "is," and Parmenides expressly proves reality is motionless (akinēton).',
        },
        3: {
          trapName: 'Core-Axiom Denial',
          whyTempting: 'None.',
          refutation: 'Every reading agrees Parmenides’s Way of Truth strictly bans the "is-not" path.',
        },
      },
    },
    {
      id: 'west-q40',
      number: 40,
      tier: 'Expert',
      topic: 'Aristotle’s Sea Battle (De Interpretatione 9)',
      sourceAnchor: 'Aristotle, De Interpretatione Ch. 9 (18a28–19b4)',
      stem: 'What logical threat motivates Aristotle’s famous "Sea Battle Tomorrow" discussion in De Interpretatione 9, and what two main interpretations divide commentators on his solution?',
      options: [
        'Threat of logical fatalism (if "there will be a sea battle tomorrow" is already true today, tomorrow’s battle seems necessary); commentators divide between the *anti-realist/truth-value-gap* reading (future contingents lack truth value until tomorrow) and the *compatibility/necessitas consequentiae* reading (truth holds timelessly without modal necessity).',
        'Threat of naval defeat; commentators debate Athenian trireme speed.',
        'Threat of Zeno’s Arrow; commentators split on calculus.',
        'Threat of Platonism; Aristotle affirms every proposition is necessarily false.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In De Interpretatione 9, Aristotle rejects deterministic fatalism ("if true now, then necessary now, making deliberation futile") while preserving the Law of Excluded Middle ("either P or not-P is necessary"). Traditional/Łukasiewicz readings suspend Bivalence for individual future contingents; Boethian/compatibilist readings distinguish "Necessarily (P or ~P)" from "(Necessarily P) or (Necessarily ~P)."',
      distractorAnalysis: {
        1: {
          trapName: 'Historical Literalism',
          whyTempting: 'Athens was a naval power.',
          refutation: 'The sea battle is purely a textbook variable for a contingent future event.',
        },
        2: {
          trapName: 'Physics Confusion',
          whyTempting: 'Zeno also poses a challenge to everyday assumptions.',
          refutation: 'De Interpretatione 9 concerns modal logic, truth, and fatalism, not spatial-temporal motion.',
        },
        3: {
          trapName: 'Global Falsity Absurdity',
          whyTempting: 'None.',
          refutation: 'Aristotle insists future contingent disjunctions (P ∨ ¬P) remain strictly true and necessary.',
        },
      },
    },
    {
      id: 'west-q41',
      number: 41,
      tier: 'Expert',
      topic: 'Scotus’s Formal Distinction (Distinctio Formalis a Parte Rei)',
      sourceAnchor: 'John Duns Scotus, Ordinatio I, d. 2 & d. 8',
      stem: 'Why did Duns Scotus invent the "formal distinction on the part of the thing" (distinctio formalis a parte rei) between a real distinction and a mere distinction of reason?',
      options: [
        'To claim God’s wisdom and goodness are physically separable parts like an arm and a leg.',
        'To endorse Ockham’s razor against all metaphysical distinctions.',
        'To explain how realities that are utterly inseparable and identical in one single concrete thing (e.g., God’s wisdom and goodness, or a creature’s common nature and haecceitas) nevertheless possess distinct, non-arbitrary formal definitions prior to any human act of thinking.',
        'To claim human concepts invent all properties in reality.',
      ],
      correctIndex: 2,
      correctExplanation:
        'For Scotus, a *real* distinction holds only between separable things (thing and thing), while a *rational* distinction is merely mind-imposed. To preserve both divine simplicity (against polytheism) and objective truth of divine attributes (against pure nominalism), Scotus posits a middle *formal distinction* grounded in the thing itself prior to thought.',
      distractorAnalysis: {
        0: {
          trapName: 'Real-Distinction Collapse',
          whyTempting: 'Mind-independent difference sounds like physical separability.',
          refutation: 'Scotus expressly rejects *real* separability between divine attributes or between haecceitas and common nature.',
        },
        1: {
          trapName: 'Ockhamist Reversal',
          whyTempting: 'Both are Oxford Franciscans.',
          refutation: 'Ockham vehemently attacked Scotus’s formal distinction as incoherent (except in the Trinity).',
        },
        3: {
          trapName: 'Conceptualist Reduction',
          whyTempting: 'Nominalism treats distinctions as mind-made.',
          refutation: '"A parte rei" explicitly denotes mind-independence prior to intellective consideration.',
        },
      },
    },
    {
      id: 'west-q42',
      number: 42,
      tier: 'Expert',
      topic: 'Leibniz’s Infinite Analysis of Contingent Truths',
      sourceAnchor: 'G. W. Leibniz, "On Contingency" (De Contingentia, 1686); Theodicy',
      stem: 'How does Leibniz rescue genuine *contingency* (avoiding Spinozistic necessitarianism) despite holding that in *every* true proposition—even "Caesar crossed the Rubicon"—the predicate is contained in the subject?',
      options: [
        'By claiming Caesar had no complete individual concept.',
        'By denying God knows future contingent truths.',
        'By distinguishing *finite* analysis (demonstrating necessary truths like mathematics in finitely many steps to identity/contradiction) from *infinite* analysis (contingent truths depend on an infinite series of free divine reasons anchored in the Best of All Possible Worlds, resolvable only by God’s infinite intellect).',
        'By adopting Humean randomness.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Leibniz’s predicate-in-subject truth theory threatened to collapse into Spinozism (every truth becoming logically necessary). In De Contingentia, Leibniz draws an analogy to incommensurable irrational numbers: necessary truths terminate in finite logical reduction to A = A; contingent truths involve an infinite converging series grounded in God’s free choice of the best.',
      distractorAnalysis: {
        0: {
          trapName: 'System Contradiction',
          whyTempting: 'Dropping complete concepts would save contingency.',
          refutation: 'Leibniz’s Complete Individual Concept (Discourse §8, §13) explicitly contains Caesar crossing the Rubicon.',
        },
        1: {
          trapName: 'Open Theism Error',
          whyTempting: 'Limiting divine foreknowledge saves freedom for some theologians.',
          refutation: 'Leibniz insists God infallibly knows all contingent truths via infinite insight.',
        },
        3: {
          trapName: 'Anti-PSR Absurdity',
          whyTempting: 'None.',
          refutation: 'Randomness violates Leibniz’s bedrock Principle of Sufficient Reason.',
        },
      },
    },
    {
      id: 'west-q43',
      number: 43,
      tier: 'Expert',
      topic: 'Kant’s Schematism of the Pure Understanding',
      sourceAnchor: 'Immanuel Kant, Critique of Pure Reason A137–147 / B176–187',
      stem: 'Why does Kant require a "Transcendental Schema" (mediated by the productive imagination in Time) even after proving the Categories apply to experience in the Transcendental Deduction?',
      options: [
        'Because empirical dogs look identical to pure concepts.',
        'Because the Categories apply only to abstract logic without time.',
        'Because Kant forgot to include Space in the Aesthetic.',
        'Because pure intellectual Categories (like Cause or Substance) are completely heterogeneous from sensible empirical intuitions; a mediating "third thing" (transcendental time-determination, e.g., persistence in time for Substance, rule-governed succession in time for Cause) is needed to subsume appearances under concepts.',
      ],
      correctIndex: 3,
      correctExplanation:
        'How can a non-sensible pure concept (e.g., Ground-Consequent) apply to spatiotemporal sensory impressions? Kant solves this heterogeneity gap via the Schematism: the imagination produces transcendental determinations of *time* (homogenous with both pure form of inner intuition and universal rules of understanding), turning logical substance into *permanence in time* and logical ground into *rule-bound temporal succession*.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical-Image Confusion',
          whyTempting: 'Kant uses the example of an empirical schema of a "dog" vs. an image of one.',
          refutation: 'Kant expressly contrasts a *schema* (a general rule/monogram of imagination) with any single concrete *image* (which can never capture all dogs or triangles).',
        },
        1: {
          trapName: 'Pure Logic Reduction',
          whyTempting: 'Categories originate in logical forms of judgment.',
          refutation: 'Unschematized categories are merely empty logical functions incapable of yielding empirical knowledge.',
        },
        2: {
          trapName: 'Factual Falsehood',
          whyTempting: 'Schematism focuses heavily on Time.',
          refutation: 'Space is prominent in the Aesthetic and B-Refutation; Time takes center stage in Schematism because *every* representation (inner and outer) enters inner sense in time.',
        },
      },
    },
    {
      id: 'west-q44',
      number: 44,
      tier: 'Expert',
      topic: 'Spinoza’s Mind-Body Parallelism',
      sourceAnchor: 'Baruch Spinoza, Ethics Part II, Prop. 7 & Scholium',
      stem: 'How does Spinoza’s Ethics Part II, Proposition 7 ("The order and connection of ideas is the same as the order and connection of things") solve Descartes’s mind-body interaction problem?',
      options: [
        'By denying cross-attribute causal interaction altogether: a finite mind (a mode of Thought) and its corresponding body (a mode of Extension) are *one and the same individual thing* expressed under two distinct attributes, unfolding in strict structural parallelism.',
        'By claiming the pineal gland converts mental wishes into kinetic energy.',
        'By reducing thoughts entirely to physical billiard balls without any mental attribute.',
        'By having Leibnizian clocks synchronized externally by a transcendent God.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In Ethics IIp7s, Spinoza maintains Substance monism + attribute-independence: Thought and Extension do not causally interfere across attributes; rather, a mind and its body are *numerically identical* ("una eademque res") conceived under two attributes, guaranteeing exact isomorphism.',
      distractorAnalysis: {
        1: {
          trapName: 'Cartesian Relapse',
          whyTempting: 'Both address mind-body unity.',
          refutation: 'Spinoza mocks Descartes’s pineal gland hypothesis explicitly in Ethics V Preface.',
        },
        2: {
          trapName: 'Reductive Physicalism Error',
          whyTempting: 'Double-aspect looks materialist to some.',
          refutation: 'For Spinoza, Thought is an irreducibly real infinite attribute of Substance—never reducible to Extension.',
        },
        3: {
          trapName: 'Leibnizian Synchronization Import',
          whyTempting: 'Both avoid mind-body influx.',
          refutation: 'Leibniz posits infinitely many distinct monads synchronized by a transcendent God; Spinoza posits *one* underlying mode expressed twice.',
        },
      },
    },
    {
      id: 'west-q45',
      number: 45,
      tier: 'Expert',
      topic: 'Frege’s Basic Law V & Russell’s Paradox',
      sourceAnchor: 'Gottlob Frege, Grundgesetze der Arithmetik (1893/1903); Bertrand Russell, Letter to Frege (1902)',
      stem: 'Which axiom of Frege’s Grundgesetze der Arithmetik directly triggered Russell’s Paradox (the set R of all sets not members of themselves), wrecking Frege’s logicist derivation of arithmetic?',
      options: [
        'Basic Law V (unrestricted comprehension/extension principle): two value-ranges (courses-of-values / classes) are identical iff their defining concepts hold of the exact same objects, allowing every predicate to form a legitimate class-object.',
        'The Law of Non-Contradiction',
        'Modus Ponens',
        'The Parallel Postulate',
      ],
      correctIndex: 0,
      correctExplanation:
        'Frege needed Basic Law V to pass from concepts (functions) to logical objects (extensions/classes) so numbers could be defined as extensions of equinumerous concepts. Russell’s 1902 letter applied Basic Law V to the concept "is an extension that does not belong to itself" (R ∈ R iff R ∉ R), yielding contradiction.',
      distractorAnalysis: {
        1: {
          trapName: 'Logic-Rule Misattribution',
          whyTempting: 'Russell’s paradox produces a contradiction.',
          refutation: 'Classical logic’s Non-Contradiction wasn’t the culprit—unrestricted naive set comprehension (Basic Law V) was.',
        },
        2: {
          trapName: 'Inference-Rule Error',
          whyTempting: 'Modus ponens appears in Begriffsschrift.',
          refutation: 'Modus ponens remains completely sound.',
        },
        3: {
          trapName: 'Euclidean Geometry Import',
          whyTempting: 'Frege also wrote on Hilbert and geometry.',
          refutation: 'The Parallel Postulate belongs to geometry, not Frege’s logicist arithmetic.',
        },
      },
    },
    {
      id: 'west-q46',
      number: 46,
      tier: 'Expert',
      topic: 'Russell’s Theory of Descriptions ("On Denoting")',
      sourceAnchor: 'Bertrand Russell, "On Denoting" (1905)',
      stem: 'How does Bertrand Russell’s Theory of Descriptions dissolve the puzzle of "The present King of France is bald" without positing a ghostly Meinongian subsistent monarch?',
      options: [
        'By declaring the sentence meaningless gibberish lacking truth-value.',
        'By claiming "King of France" refers to the current French President.',
        'By analyzing definite descriptions as incomplete symbols expanded via quantifiers into three conjunctive claims—existence (there is at least one K), uniqueness (at most one K), and predication (it is bald)—making the sentence simply *false* because the existence conjunct fails.',
        'By distinguishing sense from reference in Frege’s way and assigning an arbitrary number 0.',
      ],
      correctIndex: 2,
      correctExplanation:
        'In "On Denoting," Russell replaces "the F is G" with ∃x(Fx ∧ ∀y(Fy → y=x) ∧ Gx). Because no present King of France exists, "The present King of France is bald" is straightforwardly *false* (no ghostly entity needed), while distinguishing primary vs. secondary scope saves Law of Excluded Middle ("It is not the case that [the K is bald]" is true).',
      distractorAnalysis: {
        0: {
          trapName: 'Strawsonian / Positivist Confusion',
          whyTempting: 'P. F. Strawson ("On Referring," 1950) later argued the sentence fails to make a true-or-false statement (presupposition failure).',
          refutation: 'Russell himself famously insists the sentence is meaningful and strictly *false*.',
        },
        1: {
          trapName: 'Pragmatic Accommodation Error',
          whyTempting: 'Conversational context can bend descriptions.',
          refutation: 'Russell’s semantic analysis strictly evaluates literal quantificational truth conditions.',
        },
        3: {
          trapName: 'Fregean Solution Swap',
          whyTempting: 'Frege proposed stipulating a conventional referent like the null class in formal languages.',
          refutation: 'Russell expressly criticizes Frege’s artificial referent stipulation in "On Denoting" as unnatural.',
        },
      },
    },
    {
      id: 'west-q47',
      number: 47,
      tier: 'Expert',
      topic: 'Wittgenstein’s Tractatus: Sinnlos vs. Unsinnig',
      sourceAnchor: 'Ludwig Wittgenstein, Tractatus Logico-Philosophicus (1921), 4.461–4.4611, 6.54',
      stem: 'In Wittgenstein’s Tractatus Logico-Philosophicus, what vital distinction separates tautologies/contradictions ("p ∨ ¬p") from ethical, aesthetic, and Tractarian philosophical propositions?',
      options: [
        'Tautologies are empirically true; ethical propositions are empirically false.',
        'Tautologies are forbidden in logic; philosophical theses are literal pictures of atomic facts.',
        'Both are equally empirically verifiable facts.',
        'Tautologies and contradictions are *senseless* (*sinnlos*—part of logical symbolism, saying nothing about reality because unconditionally true/false), whereas ethical/metaphysical/Tractarian sentences are *nonsensical* (*unsinnig*—attempting to *say* what can only be *shown*, like a ladder to be kicked away).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Wittgenstein carefully distinguishes *sinnlos* (lacking bipolar truth-conditions/sense—tautologies and contradictions remain legitimate limiting-cases of logical scaffolding) from *unsinnig* (nonsense violating logical syntax, including philosophical propositions of the Tractatus itself in 6.54, which serve as an elucidatory ladder).',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Fact Confusion',
          whyTempting: 'True propositions sound empirical.',
          refutation: 'Tractatus 4.461 states tautologies have no truth-conditions and say nothing about how the world is.',
        },
        1: {
          trapName: 'Exact Reversal',
          whyTempting: 'Philosophy looks descriptive.',
          refutation: 'Tractatus 4.111–4.112 explicitly denies philosophy is a natural science picturing facts.',
        },
        2: {
          trapName: 'Logical Positivist Flattening',
          whyTempting: 'Vienna Circle readers conflated Tractarian nonsense with bare verificationist dismissal.',
          refutation: 'Wittgenstein treated ethical/mystical showing with profound seriousness, unlike Schlick/Ayer’s dismissive "emotivism."',
        },
      },
    },
    {
      id: 'west-q48',
      number: 48,
      tier: 'Expert',
      topic: 'Wittgenstein’s Rule-Following & Private Language Argument',
      sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations §§198–202, §§243–271',
      stem: 'Why does Wittgenstein’s Private Language Argument (Philosophical Investigations §258) conclude that a diary-keeper cannot establish a genuinely private word "S" for an inner sensation disconnected from public criteria?',
      options: [
        'Because without an independent public check/practice, whatever seems right to the lone speaker *is* right—meaning there is no genuine distinction between *following* a rule and merely *thinking* one is following it.',
        'Because inner sensations do not exist.',
        'Because no one owns a pencil inside private rooms.',
        'Because only behaviorist psychologists can feel pain.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Connecting §202 ("obeying a rule" is a custom/practice) to §258, Wittgenstein shows a private ostensive definition ("I concentrate on sensation S and write ’S’") supplies no independent criterion of correctness on future days: relying solely on subjective memory makes "seems right" indistinguishable from "is right," dissolving the very concept of correctness.',
      distractorAnalysis: {
        1: {
          trapName: 'Crude Behaviorism Strawman',
          whyTempting: 'Critics accuse Wittgenstein of denying inner feelings.',
          refutation: 'In §304 Wittgenstein explicitly denies behaviorism ("It is not a something, but not a nothing either!")—pain is real, yet pain-*language* requires public criteria.',
        },
        2: {
          trapName: 'Literal Privacy Confusion',
          whyTempting: 'Secret diaries exist.',
          refutation: 'A secret code written alone in English is still *publicly translatable*; "private language" means one *logically impossible* for anyone else to understand.',
        },
        3: {
          trapName: 'Absurdity',
          whyTempting: 'None.',
          refutation: 'Ordinary speakers routinely ascribe pain to themselves and others via natural expressive criteria.',
        },
      },
    },
    {
      id: 'west-q49',
      number: 49,
      tier: 'Expert',
      topic: 'Aristotle’s De Anima on Active Intellect (Nous Poiētikos)',
      sourceAnchor: 'Aristotle, De Anima III.4–5 (429a10–430a25)',
      stem: 'In De Anima III.5, what famously cryptic contrast does Aristotle draw between passive/receptive intellect and active/productive intellect (nous poiētikos)?',
      options: [
        'Both active and passive intellect perish identically with bodily blood.',
        'Passive intellect is Plato’s Demiurge.',
        'Active intellect exists only in plants and fungi.',
        'One intellect is analogous to matter by *becoming* all intelligible forms (receptive/perishable); the other is analogous to *light* by *making* all things intelligible—described as separable, impassible, unmixed, and alone immortal and eternal.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Aristotle’s brief, explosive chapter III.5 splits nous into what becomes all things (analogous to matter/colors in darkness) and what makes all things (analogous to light turning potential colors into actual visible colors), sparking millennia of commentary (Alexander of Aphrodisias, Averroes, Aquinas) over whether nous poiētikos is individual or single/cosmic.',
      distractorAnalysis: {
        0: {
          trapName: 'Whole-Soul Mortalism',
          whyTempting: 'Most soul capacities (nutritive, sensory) perish with the body in Aristotle’s hylomorphism.',
          refutation: 'III.5 explicitly carves out nous poiētikos as "separable, impassible, unmixed... alone immortal and eternal" (430a22–23).',
        },
        1: {
          trapName: 'Timaeus Myth Import',
          whyTempting: 'Later Neoplatonists blended Plato and Aristotle.',
          refutation: 'Plato’s Demiurge is a cosmic craftsman, never Aristotle’s *passive* intellect.',
        },
        2: {
          trapName: 'Vegetative Soul Swap',
          whyTempting: 'De Anima II covers nutritive soul in plants.',
          refutation: 'Plants possess solely nutritive soul (threptikon), not intellect.',
        },
      },
    },
    {
      id: 'west-q50',
      number: 50,
      tier: 'Expert',
      topic: 'Hegel’s Critique of Kant’s Limits of Reason',
      sourceAnchor: 'G. W. F. Hegel, Phenomenology of Spirit (Introduction) & Encyclopedia Logic §10, §41–60',
      stem: 'What foundational methodological paradox does Hegel diagnose in Kant’s project of critically examining the "cognitive instrument" *before* knowing reality?',
      options: [
        'The "Swimming Before Entering the Water" / Instrument Paradox: treating cognition as a medium or instrument to be tested prior to knowing treats knowledge as separate from truth—yet testing the cognitive instrument *itself* already presupposes using cognition as valid.',
        'That Kant forgot to read David Hume.',
        'That Kant’s Critique was too short.',
        'That formal logic cannot study anything.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In the Introduction to the Phenomenology (echoing Encyclopedia Logic §10’s Scholasticus joke about learning to swim before entering water), Hegel argues Kant’s fear of error ("distrusting the instrument") presupposes a false separation between cognition and the Absolute, and tries to know *about* knowing before knowing.',
      distractorAnalysis: {
        1: {
          trapName: 'Historical Falsehood',
          whyTempting: 'None.',
          refutation: 'Kant explicitly credits Hume with waking him from dogmatic slumber, and Hegel knew that well.',
        },
        2: {
          trapName: 'Triviality',
          whyTempting: 'None.',
          refutation: 'The Critique of Pure Reason is famously massive (~850 pages).',
        },
        3: {
          trapName: 'Anti-Logical Strawman',
          whyTempting: 'Hegel critiques static formal understanding (Verstand).',
          refutation: 'Hegel authored the monumental Science of Logic—he transforms logic into dialectical speculative reason rather than dismissing it.',
        },
      },
    },
  ],
};

export default suite;
