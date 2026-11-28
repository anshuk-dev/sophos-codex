import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
} from '../../../types/philosophy.ts';

export const ADDED_CHAINS: ConceptualChain[] = [
  {
    id: 'chain-milesians-to-atomists',
    title: 'From Ionian Archai to Post-Eleatic Atomism',
    subfield: 'presocratics-eleatics',
    arcSummary:
      'Traces how Pre-Socratic cosmology moved from concrete Milesian material monism through Heraclitean Logos and Parmenides’s Eleatic veto on coming-into-being to pluralist roots, seeds, and atoms.',
    synthesisTakeaway:
      'Every post-Parmenidean physics (Empedocles, Anaxagoras, Democritus) accepts Parmenides’s core rule that nothing comes from nothing—disputing only whether unchanging ultimate elements are one or many.',
    linkedConceptIds: [
      'arche-being-becoming',
      'milesian-apeiron-archai',
      'heraclitean-logos-opposites',
      'zeno-eleatic-paradoxes',
      'pluralist-synthesis-empedocles-anaxagoras',
      'eleatic-esti-semantics',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Ionian Naturalism & the Apeiron',
        thinkerOrText: 'Thales, Anaximander & Anaximenes (DK 11–13)',
        claim: 'Cosmic order emerges from natural archai—water, the neutral boundless (apeiron), or condensing/rarefying air—rather than Olympian intervention.',
        transitionWhy: 'Posing one underlying substrate forces the question of how unity remains lawful amidst perpetual qualitative transformation.',
      },
      {
        stepNumber: 2,
        label: 'Logos & Measured Flux',
        thinkerOrText: 'Heraclitus of Ephesus (DK 22 B1, B12, B50–51)',
        claim: 'Opposites exist in reciprocal tension ("the strung bow") governed by an objective rational ratio (Logos) symbolized by self-regulating cosmic fire.',
        transitionWhy: 'Parmenides rejects any cosmos mixing "is" and "is-not," denying that opposites can pass into one another.',
      },
      {
        stepNumber: 3,
        label: 'The Eleatic Veto on Generation & Motion',
        thinkerOrText: 'Parmenides of Elea, On Nature (DK 28 B2, B8)',
        claim: 'What-is cannot arise from or perish into what-is-not; hence real Being is ungenerated, indivisible, homogeneous, and motionless.',
        transitionWhy: 'Critics mock Parmenides’s counter-intuitive One, prompting Zeno to go on offense.',
      },
      {
        stepNumber: 4,
        label: 'Zeno’s Dialectical Counterattack',
        thinkerOrText: 'Zeno of Elea (DK 29 A25–28, B1–3)',
        claim: 'Common-sense assumptions of plural size and continuous motion generate self-contradictory infinite subdivisions (Dichotomy, Achilles, Arrow).',
        transitionWhy: 'Natural philosophers must preserve Parmenidean unchangeability at the micro-level while rescuing sensory change at the macro-level.',
      },
      {
        stepNumber: 5,
        label: 'Qualitative Pluralism: Roots & Seeds',
        thinkerOrText: 'Empedocles (DK 31 B17) & Anaxagoras (DK 59 B12)',
        claim: 'Empedocles explains change as Love and Strife remixing four eternal roots; Anaxagoras replaces birth/death with Nous separating infinitely mixed qualitative seeds.',
        transitionWhy: 'Both reject empty void and retain qualitative essences—prompting Democritus to strip reality down to pure geometry and space.',
      },
      {
        stepNumber: 6,
        label: 'Quantified Atomism & the Void',
        thinkerOrText: 'Leucippus & Democritus (DK 67–68)',
        claim: 'Infinite indivisible Parmenidean atoms move through empty void (non-being affirmed as real space), producing all macro-phenomena by shape, order, and position.',
        transitionWhy: 'Provokes Plato’s and Aristotle’s teleological counter-revolution against sheer mechanical collision.',
      },
    ],
  },
  {
    id: 'chain-socratic-aporia-to-aristotle',
    title: 'From Socratic Elenchus to Late Platonic Dialectic & Aristotelian Epistēmē',
    subfield: 'plato-aristotle',
    arcSummary:
      'Follows classical Greek methodology from Socrates’s cross-examination and Plato’s transcendent Theory of Forms through Plato’s own late self-critique in Parmenides and Sophist into Aristotle’s logic, hylomorphism, and practical wisdom.',
    synthesisTakeaway:
      'Classical Athens evolves not through blind dogma, but via Plato’s ruthless self-correction of separated Forms and Aristotle’s relocation of form into immanent demonstration and biological teleology.',
    linkedConceptIds: [
      'socratic-elenchus-aporia',
      'platonic-cave-good',
      'platonic-aristotelian-ousia',
      'plato-sophist-greatest-kinds',
      'aristotle-four-causes-teleology',
      'aristotle-posterior-analytics-episteme',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Socratic Priority of Definition',
        thinkerOrText: 'Plato, Euthyphro & Apology',
        claim: 'Before debating whether virtue is teachable or an act is pious, elenchus demands a universal essence ("What is F?") holding across every instance.',
        transitionWhy: 'Meno’s inquiry paradox ("how search for what you cannot recognize?") pushes Plato toward innate mathematical-metaphysical Forms.',
      },
      {
        stepNumber: 2,
        label: 'Separated Forms & the Good',
        thinkerOrText: 'Plato, Phaedo & Republic V–VII',
        claim: 'Sensibles continually fluctuate, so real knowledge requires eternal, changeless Forms illuminated by the unhypothetical Form of the Good.',
        transitionWhy: 'Treating separated Forms as quasi-particular paradigms exposes Plato to the Third Man regress.',
      },
      {
        stepNumber: 3,
        label: 'Plato’s Self-Critique of Participation',
        thinkerOrText: 'Plato, Parmenides 130a–135c',
        claim: 'Older Parmenides dismantles young Socrates’s naive "sailcloth" participation and generates an infinite Third Man regress if Largeness itself is large.',
        transitionWhy: 'Forces Plato to analyze how Forms combine logically with one another rather than acting like celestial statues.',
      },
      {
        stepNumber: 4,
        label: 'Greatest Kinds & Non-Being as Difference',
        thinkerOrText: 'Plato, Sophist 251a–264b',
        claim: 'Forms selectively interweave (symplokē eidōn); "not-being" is relational Difference, rescuing false statement and negation without Parmenidean nothingness.',
        transitionWhy: 'Even with interwoven Forms, Aristotle insists separated Forms cannot explain concrete physical generation.',
      },
      {
        stepNumber: 5,
        label: 'Immanent Hylomorphism & Four Causes',
        thinkerOrText: 'Aristotle, Physics II & Metaphysics Z',
        claim: 'Forms reside *inside* concrete matter-form compounds as immanent essences and fourfold causal explanations (material, formal, efficient, final).',
        transitionWhy: 'Locating essence inside nature requires a rigorous epistemic account of how sensory perception yields universal science.',
      },
      {
        stepNumber: 6,
        label: 'Apodeictic Science & Nous of Principles',
        thinkerOrText: 'Aristotle, Posterior Analytics I.2 & II.19',
        claim: 'Scientific knowledge (epistēmē) demonstrates effects via causal middle terms from primary principles grasped non-deductively via induction (epagōgē) and intellect (nous).',
        transitionWhy: 'Sets the standard model of rational science and practical phronēsis inherited by Hellenistic and Medieval thinkers.',
      },
    ],
  },
  {
    id: 'chain-hellenistic-therapy-to-one',
    title: 'Hellenistic Therapeutic Ethics, Skeptical Impasse & Neoplatonic Return',
    subfield: 'hellenistic-neoplatonism',
    arcSummary:
      'Maps how post-Aristotelian schools reoriented philosophy around soul-tranquility (ataraxia), battled over epistemic criteria of truth, and eventually converged on Plotinus’s and Proclus’s hierarchical metaphysics of the One.',
    synthesisTakeaway:
      'Hellenistic debates over the criterion of truth pushed Greek thought from competing empirical certainties (Epicurean vs. Stoic) through Pyrrhonian suspension to transcendent Neoplatonic contemplation.',
    linkedConceptIds: [
      'epicurean-atomism-tetrapharmakos',
      'stoic-pneuma-katalepsis',
      'stoic-oikeiosis-assent',
      'pyrrhonian-skepticism-tropes',
      'plotinus-henology-emanation',
      'proclus-remaining-procession-return',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Epicurean Boundary-Hedonism & Clinamen',
        thinkerOrText: 'Epicurus, Letter to Menoeceus; Lucretius, De Rerum Natura II–III',
        claim: 'True tranquility (ataraxia) comes from dispelling terror of gods and death via atomic physics while adding the uncaused swerve (clinamen) to preserve free agency.',
        transitionWhy: 'Stoics counter that atomic randomness destroys cosmic providence, civic duty, and natural teleology.',
      },
      {
        stepNumber: 2,
        label: 'Stoic Pneuma, Katalepsis & Prohairesis',
        thinkerOrText: 'Zeno, Chrysippus & Epictetus (SVF; Discourses I.1)',
        claim: 'Rational pneuma orders every body; virtue alone is good, emotions are mistaken judgments of assent, and infallible kataleptic impressions ground wisdom.',
        transitionWhy: 'Academic and Pyrrhonian skeptics target the Achilles heel of Stoicism: can any sensory impression guarantee it could *not* arise from a non-existent duplicate?',
      },
      {
        stepNumber: 3,
        label: 'Academic Probability vs. Pyrrhonian Epochē',
        thinkerOrText: 'Carneades (Cicero, Academica) & Sextus Empiricus (PH I)',
        claim: 'Deploying Agrippa’s Five Modes against every criterion, Pyrrhonists achieve balanced equipollence (isostheneia) and suspend belief (epochē)—stumbling into ataraxia.',
        transitionWhy: 'Skeptical critique of sense-impressions drives Middle Platonists and Plotinus inward and upward past sense-perception altogether.',
      },
      {
        stepNumber: 4,
        label: 'Plotinian Inward Turn & Intellect’s Self-Identity',
        thinkerOrText: 'Plotinus, Enneads V.1–V.5',
        claim: 'To silence skepticism once and for all, real truth cannot be an external sense-copy; in Intellect (Nous), knower and intelligible Forms are non-spatially identical.',
        transitionWhy: 'Yet Nous still contains Subject-Object duality (thinker and Forms), demanding a still simpler ultimate principle.',
      },
      {
        stepNumber: 5,
        label: 'The One Beyond Being',
        thinkerOrText: 'Plotinus, Enneads VI.9',
        claim: 'All plurality presupposes absolute simplicity: the ineffable One overflows eternally into Nous and Soul without self-diminishment, uniting the purified soul in mystical henōsis.',
        transitionWhy: 'Later Athenian Neoplatonism replaces Plotinus’s undescended soul with full ontological mediation and rigorous axiomatics.',
      },
      {
        stepNumber: 6,
        label: 'Axiomatic Triadic Procession',
        thinkerOrText: 'Proclus, Elements of Theology §§25–39',
        claim: 'Every divine hypostasis unfolds through Remaining (monē), Procession (proodos), and Reversion (epistrophē), laying the systematic template for Christian, Islamic, and Jewish theology.',
        transitionWhy: 'Provides the Neoplatonic architecture translated directly into Arabic and Latin Scholasticism.',
      },
    ],
  },
  {
    id: 'chain-baghdad-cordoba-paris-oxford',
    title: 'Baghdad, Córdoba & Paris/Oxford: The Cross-Confessional Scholastic Arc',
    subfield: 'medieval-scholasticism',
    arcSummary:
      'Traces the continuous philosophical dialogue connecting Avicenna’s modal metaphysics, Al-Ghazālī’s causal critique, Averroes’s Aristotelico-legal synthesis, and Maimonides’s apophaticism directly to Aquinas, Scotus, and Ockham.',
    synthesisTakeaway:
      'High Latin Scholasticism is unintelligible in isolation: its distinctions of essence/existence, causal power, analogy vs. equivocity, and modal contingency were forged in conversation with Baghdad and Córdoba.',
    linkedConceptIds: [
      'augustine-illumination-evil',
      'avicenna-floating-man-essence',
      'ghazali-averroes-causation',
      'maimonides-negative-theology',
      'medieval-scholastic-triad',
      'scholastic-modal-semantics-suppositio',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Avicenna’s Modal Revolution',
        thinkerOrText: 'Ibn Sīnā, Ilāhiyyāt I.6–7 & De Anima I.1',
        claim: 'Every finite essence is merely contingent (mumkin) relative to its existence, requiring the Necessary Existent (Wājib al-Wujūd), while the Floating Man reveals non-bodily self-awareness.',
        transitionWhy: 'Avicenna’s claim that the world emanates necessarily and eternally provokes Al-Ghazālī’s blistering theological counterattack.',
      },
      {
        stepNumber: 2,
        label: 'Al-Ghazālī’s Causal Critique',
        thinkerOrText: 'Al-Ghazālī, Tahāfut al-Falāsifa XVII',
        claim: 'Conjunction between fire and burning cotton proves custom, not necessary efficacy—safeguarding divine freedom and miracles while undermining Aristotelian natural necessity.',
        transitionWhy: 'Prompts Ibn Rushd (Averroes) in Andalusia to defend Aristotelian science and reconcile demonstrative philosophy with sacred law.',
      },
      {
        stepNumber: 3,
        label: 'Averroes on Demonstration & Causal Natures',
        thinkerOrText: 'Ibn Rushd, Faṣl al-Maqāl & Tahāfut al-Tahāfut XVII',
        claim: 'Stripping substances of causal powers destroys distinct essences and rational intelligibility; truth cannot contradict truth, so apparent scriptural conflicts require philosophical taʾwīl.',
        transitionWhy: 'Simultaneously in Cairo, Maimonides engages both Kalam occasionalism and Aristotelians on how to speak coherently about an indivisible God.',
      },
      {
        stepNumber: 4,
        label: 'Maimonides’s Radical Negative Theology',
        thinkerOrText: 'Moses Maimonides, Guide for the Perplexed I.50–60',
        claim: 'Divine simplicity excludes all positive essential predicates; attributes shared by God and creatures are purely homonymous, leaving negative and actional predication.',
        transitionWhy: 'In 13th-century Paris, Thomas Aquinas adopts Avicenna’s essence/esse distinction while pushing back against Maimonides’s pure equivocity and Averroist monopsychism.',
      },
      {
        stepNumber: 5,
        label: 'Aquinas’s Analogia Entis & Esse',
        thinkerOrText: 'Thomas Aquinas, De Ente et Essentia & ST I, q. 13',
        claim: 'Creatures hold real essence/existence composition and genuine secondary causal efficacy participating in Ipsum Esse Subsistens, permitting proportional analogical knowledge of God.',
        transitionWhy: 'Franciscan critics warn analogy slides into equivocity and Aristotelian necessity threatens divine and human freedom.',
      },
      {
        stepNumber: 6,
        label: 'Scotus’s Univocity & Ockham’s Terminist Razor',
        thinkerOrText: 'Duns Scotus, Ordinatio I–II & Ockham, Summa Logicae',
        claim: 'Scotus defends univocal being, synchronic contingency, and haecceitas; Ockham wields supposition theory and parsimony to eliminate extra-mental universals altogether.',
        transitionWhy: 'Scholastic terminism and skepticism over secondary causes directly prepare the ground for Descartes, Hobbes, and Bacon.',
      },
    ],
  },
  {
    id: 'chain-bacon-to-reid-epistemology',
    title: 'From Baconian Method and Representational Ideas to Reid’s Direct Realism',
    subfield: 'early-modern',
    arcSummary:
      'Traces the early modern epistemic arc from Bacon’s and Descartes’s foundational resets through Malebranche, Leibniz, Locke, Berkeley, and Hume into Thomas Reid’s diagnosis of the Way of Ideas.',
    synthesisTakeaway:
      'The fatal drift from Cartesian certainty to Humean skepticism arose not from empiricism alone, but from a shared premise across Rationalists and Empiricists alike: that minds inspect internal "ideas" rather than external things.',
    linkedConceptIds: [
      'bacon-idols-induction',
      'descartes-methodic-doubt-cogito',
      'malebranche-occasionalism-vision',
      'leibniz-psr-complete-concept',
      'empiricist-trajectory',
      'reid-common-sense-realism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Clearing the Mind: Idols & Hyperbolic Doubt',
        thinkerOrText: 'Bacon, Novum Organum I (1620) & Descartes, Meditations I–II (1641)',
        claim: 'Bacon purges cognitive Idols via eliminative tables; Descartes purges sensory prejudice via the Evil Demon to anchor knowledge in the Cogito and innate clear ideas.',
        transitionWhy: 'Splitting extended matter from unextended thought forces Cartesians to explain how mind, body, and physical objects interact or represent one another.',
      },
      {
        stepNumber: 2,
        label: 'Occasionalism vs. Pre-established Harmony',
        thinkerOrText: 'Malebranche, Search After Truth VI.2.3 & Leibniz, Monadology',
        claim: 'Malebranche denies finite causal efficacy entirely (God acts as sole true cause and houses intelligible ideas); Leibniz isolates windowless monads harmonized at creation via PSR.',
        transitionWhy: 'Empiricists reject innate rationalist systems and try rebuilding knowledge strictly from sensory ideas.',
      },
      {
        stepNumber: 3,
        label: 'Locke’s Way of Ideas & Primary/Secondary Split',
        thinkerOrText: 'John Locke, Essay II.1, II.8, II.23 (1689)',
        claim: 'Mind starts as white paper receiving sensation and reflection; ideas of primary qualities resemble real corpuscular bodies resting on an unknown substratum.',
        transitionWhy: 'Berkeley spots the Achilles heel: if we perceive *only* ideas, how can an idea ever resemble an invisible, unperceived material thing?',
      },
      {
        stepNumber: 4,
        label: 'Berkeley’s Immaterialist Cleanup',
        thinkerOrText: 'George Berkeley, Principles §§1–24 (1710)',
        claim: 'Primary qualities are inseparable from secondary sensory ideas; deleting useless material substratum leaves only spirits and orderly ideas sustained by God (esse est percipi).',
        transitionWhy: 'Hume applauds Berkeley’s deletion of material substance—then turns the identical empiricist razor against spiritual substance and causation.',
      },
      {
        stepNumber: 5,
        label: 'Hume’s Skeptical Terminal Point',
        thinkerOrText: 'David Hume, Treatise I.3–4 & Enquiry IV–VII',
        claim: 'Without sensory impressions of substantial self or necessary causal power, self dissolves into a perceptual bundle and causal inference reduces to customary habit.',
        transitionWhy: 'Hume’s skeptical wreck forces thinkers either to embrace Kant’s transcendental turn or dismantle the "idea" premise itself.',
      },
      {
        stepNumber: 6,
        label: 'Reid’s Common Sense Dismantling of Ideas',
        thinkerOrText: 'Thomas Reid, Inquiry (1764) & Intellectual Powers (1785)',
        claim: 'Rejecting mental "ideas" as intermediate screen-pictures, Reid distinguishes subjective sensation from immediate perception—restoring direct realism against Humean skepticism.',
        transitionWhy: 'Parallels Kant’s contemporaneous Copernican reply while directly seeding Moorean realism in 20th-century Cambridge.',
      },
    ],
  },
  {
    id: 'chain-kant-to-hegel-idealism',
    title: 'From Kant’s Critical Dualisms to Absolute Idealism (Kant -> Fichte -> Schelling -> Hegel)',
    subfield: 'kant-german-idealism',
    arcSummary:
      'Explains step by step how unresolved tensions in Kant’s three Critiques—especially the unknowable Ding an sich and the rift between nature and freedom—impelled Fichte, Schelling, and Hegel to transform transcendental philosophy into speculative idealism.',
    synthesisTakeaway:
      'German Idealism did not ignore Kant’s limits out of reckless pre-critical dogmatism; it emerged from rigorous internal critiques proving Kant’s own system could not consistently sustain an unknowable external cause of sensations.',
    linkedConceptIds: [
      'kant-transcendental-aesthetic-categories',
      'kant-schematism-analogies',
      'kant-practical-freedom-teleology',
      'fichte-tathandlung-self-positing',
      'schelling-nature-identity-philosophy',
      'hegel-dialectical-science-logic',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Kant’s Copernican Revolution & Aesthetic/Analytic',
        thinkerOrText: 'Immanuel Kant, Critique of Pure Reason (1781/1787)',
        claim: 'Objective science holds universally because space, time, and the 12 Categories structure appearances via the Schematism and Unity of Apperception.',
        transitionWhy: 'Restricting Categories strictly to phenomena creates an immediate paradox regarding how the unknowable thing-in-itself "affects" sensibility.',
      },
      {
        stepNumber: 2,
        label: 'Critique of Judgment & the Gulf Between Worlds',
        thinkerOrText: 'Kant, Critique of Practical Reason & Critique of Judgment (1790)',
        claim: 'Autonomy rules morality while deterministic mechanism rules physics; reflective teleology treats organisms and beauty *as if* nature harmonizes with human freedom.',
        transitionWhy: 'Critics like Jacobi ("without the thing-in-itself I cannot enter Kant, with it I cannot stay") and Maimon demand a single unified first principle.',
      },
      {
        stepNumber: 3,
        label: 'Fichte’s Elimination of the Thing-in-Itself',
        thinkerOrText: 'J. G. Fichte, Wissenschaftslehre (1794)',
        claim: 'Dropping the dogmatic Ding an sich, Fichte anchors philosophy in the pure self-positing Ego (Tathandlung) confronting a practical check (Anstoss) to summon moral striving.',
        transitionWhy: 'Schelling protests that reducing all of Nature to a mere passive negative foil ("Not-I") strips nature of genuine autonomous life.',
      },
      {
        stepNumber: 4,
        label: 'Schelling’s Naturphilosophie & Art-Organon',
        thinkerOrText: 'F. W. J. Schelling, Ideas (1797) & System of Transcendental Idealism (1800)',
        claim: 'Nature is living, self-organizing productivity ("slumbering Spirit") symmetrically balanced with conscious Intelligence and unified in aesthetic genius.',
        transitionWhy: 'Schelling’s subsequent 1801 "Absolute Indifference" lacks internal dialectical necessity explaining why difference emerges at all.',
      },
      {
        stepNumber: 5,
        label: 'Hegel’s Phenomenological Journey',
        thinkerOrText: 'G. W. F. Hegel, Phenomenology of Spirit (1807)',
        claim: 'Rather than asserting the Absolute "like a shot from a pistol," immanent critique walks natural consciousness from Sense-Certainty through Recognition to Absolute Knowing.',
        transitionWhy: 'Having cleared the Subject-Object opposition, philosophy can unfold pure conceptual categories strictly from within.',
      },
      {
        stepNumber: 6,
        label: 'Science of Logic & Objective Sittlichkeit',
        thinkerOrText: 'Hegel, Science of Logic (1812–16) & Philosophy of Right (1820)',
        claim: 'Pure thought moves dialectically from Being/Nothing/Becoming to the Concept, realizing freedom historically inside constitutional ethical institutions (Sittlichkeit).',
        transitionWhy: 'British Neo-Hegelian monism later triggers Moore and Russell’s pluralist analytic rebellion.',
      },
    ],
  },
  {
    id: 'chain-frege-moore-russell-wittgenstein',
    title: 'Logical Analysis to Ordinary Language: The Early Analytic Trajectory',
    subfield: 'early-analytic',
    arcSummary:
      'Traces the early 20th-century revolution from Frege’s anti-psychologistic logicism and Moore’s anti-idealist realism through Russell’s descriptions and Wittgenstein’s Tractatus into the Investigations.',
    synthesisTakeaway:
      'Early analytic philosophy evolved through internal crises—Russell’s Paradox shattering Basic Law V, and Wittgenstein’s realization that his own Tractarian crystalline logic falsified everyday rule-following.',
    linkedConceptIds: [
      'frege-anti-psychologism-context',
      'frege-basic-law-russell-paradox',
      'moore-refutation-idealism-common-sense',
      'russell-acquaintance-descriptions',
      'wittgenstein-tractatus-picture-theory',
      'wittgenstein-rule-following-family',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Frege’s Begriffsschrift & Context Principle',
        thinkerOrText: 'Gottlob Frege, Begriffsschrift (1879) & Grundlagen (1884)',
        claim: 'Separates objective logic from private psychology, replaces subject-predicate grammar with function-argument quantifiers, and anchors word meaning inside propositions.',
        transitionWhy: 'When Frege tries sealing logicism with Basic Law V, Russell uncovers an existential contradiction.',
      },
      {
        stepNumber: 2,
        label: 'Russell’s Paradox & Theory of Types',
        thinkerOrText: 'Bertrand Russell, Letter to Frege (1902) & Principia Mathematica (1910)',
        claim: 'The class of all non-self-membered classes explodes naive comprehension (Basic Law V), forcing Russell’s stratified hierarchy of Types.',
        transitionWhy: 'Meanwhile in Cambridge, Moore and Russell break decisively with F. H. Bradley’s British Absolute Idealism.',
      },
      {
        stepNumber: 3,
        label: 'Moore’s Refutation of Idealism & Open Question',
        thinkerOrText: 'G. E. Moore, "The Refutation of Idealism" & Principia Ethica (1903)',
        claim: 'Distinguishes consciousness from its mind-independent object ("blue") and champions common-sense plurality and non-natural moral properties.',
        transitionWhy: 'Rejecting Bradley’s holistic monism demands a precise logical method for parsing propositions without Meinongian bloat.',
      },
      {
        stepNumber: 4,
        label: 'On Denoting & Knowledge by Acquaintance',
        thinkerOrText: 'Russell, "On Denoting" (1905) & Problems of Philosophy (1912)',
        claim: 'Definite descriptions dissolve into existential quantifiers, tying all genuine linguistic understanding back to items known by direct acquaintance.',
        transitionWhy: 'Russell’s student Wittgenstein radicalizes logical atomism into a rigorous theory of pictorial representation.',
      },
      {
        stepNumber: 5,
        label: 'Tractatus: Logical Pictures & the Mystical Limit',
        thinkerOrText: 'Ludwig Wittgenstein, Tractatus Logico-Philosophicus (1921)',
        claim: 'Propositions mirror atomic facts via shared logical form; tautologies say nothing (sinnlos), and ethics/philosophy show themselves only by kicking away the ladder.',
        transitionWhy: 'Color-exclusion incompatibilities and actual human conversation soon crack the Tractatus’s rigid atomic independence.',
      },
      {
        stepNumber: 6,
        label: 'Language Games, Family Resemblance & Rule-Following',
        thinkerOrText: 'Wittgenstein, Philosophical Investigations (1953)',
        claim: 'Dissolving the search for hidden logical essences, Wittgenstein grounds meaning in public rule-governed practices embedded in human forms of life.',
        transitionWhy: 'Launches ordinary-language philosophy and sets up Quine’s and Kripke’s late-century semantic debates.',
      },
    ],
  },
];

export const ADDED_ARGUMENTS: ArgumentReconstruction[] = [
  {
    id: 'arg-zeno-achilles-dichotomy',
    title: 'Zeno’s Dichotomy & Achilles Arguments Against Continuous Motion',
    subfield: 'presocratics-eleatics',
    proponent: 'Zeno of Elea',
    sourceWork: 'Aristotle, Physics VI.9 (239b9–29) & VIII.8; DK 29 A25–26',
    premises: [
      'P1: Spatial magnitude is infinitely divisible: before a runner traverses any finite distance D, they must first traverse D/2 (or, in Achilles, reach the tortoise’s prior starting point).',
      'P2: Traversing an infinite sequence of distinct sub-intervals requires completing infinitely many discrete spatial-temporal tasks one after another.',
      'P3: It is impossible to complete an infinite number of discrete acts in a finite period of time (supertask impossibility).',
    ],
    bridgeRule: 'If every finite journey presupposes completing an impossible supertask, physical motion cannot begin or finish.',
    conclusion: 'Therefore, continuous motion across divisible space is logically impossible (supporting Parmenides’s motionless One).',
    steelmanVersion:
      'Even granting infinite geometric sums converge mathematically (1/2 + 1/4 + ... = 1), Zeno challenges whether physical reality can instantiate a completed *actual* infinity of successive acts in finite duration.',
    classicObjection:
      'Aristotle (Physics VI.2 & VIII.8) objects that Zeno conflates *potential* infinite divisibility with *actual* completed division: the runner traverses one continuous finite time-interval that is *equally* divisible in the exact same ratio—never pausing to enumerate infinite checkpoints.',
    counterReply:
      'Neo-Eleatic supertask theorists (Thomson’s Lamp, Benardete) reply that if physical matter or instants are discrete—or if physical sub-steps carry real causal states—summing convergent mathematical series leaves the metaphysical continuity puzzle unresolved.',
    seminarDebateMove:
      'When someone says "calculus solved Zeno," ask: "Does a runner physically enter infinitely many distinct positions, or does the line exist prior to its mathematical cuts?"—forcing Aristotle’s potential/actual infinity distinction.',
    teachingAnalogy:
      'Imagine paying a $1 debt by handing over 50¢, then 25¢, then 12.5¢—mathematically the sum equals $1, yet physically you can never finish handing over infinitely many infinitely thin coins one by one.',
  },
  {
    id: 'arg-parmenides-way-of-truth',
    title: 'Parmenides’s Deduction of Ungenerated, Changeless Being',
    subfield: 'presocratics-eleatics',
    proponent: 'Parmenides of Elea',
    sourceWork: 'On Nature (Poem), Fragments DK 28 B2, B6, B8.1–49',
    premises: [
      'P1 (Two Exhaustive Paths): Only two coherent paths of inquiry exist: "that [it] is and cannot not-be," and "that [it] is not and must not-be."',
      'P2 (Unthinkability of Non-Being): What-is-not cannot be known, thought, or spoken of ("for the same thing is there for thinking and for being," B3).',
      'P3 (Ban on Coming-to-Be): If Being came to be, it would have to arise either from what-is-not (impossible, since nothing comes from nothing) or from what-is (then it already existed!).',
    ],
    bridgeRule: 'Any genuine change, motion, division, or temporal birth/perishing requires "what-is-not" (either absolute nothingness, void gaps, or not-yet-being).',
    conclusion: 'Therefore, what-is is ungenerated, imperishable, whole, indivisible, motionless, and completely unified (B8.3–6).',
    steelmanVersion:
      'Parmenides is not offering mystical poetry; he establishes the supreme Law of Intelligibility: explanatory cosmology cannot smuggle absolute non-being or arbitrary uncaused emergence into basic ontology.',
    classicObjection:
      'Plato (Sophist 241d–259e) objects that Parmenides equivocates between *absolute nothingness* (mēdamōs on) and *relational difference/otherness*: saying "a dog is not a cat" does not posit sheer nothingness.',
    counterReply:
      'Eleatics respond that even Plato’s "interweaving of Forms" abandons strict Parmenidean simplicity once distinct eternal Forms differ from one another—forcing the hard question of what grounds unity across plural Kinds.',
    seminarDebateMove:
      'Challenge skeptics of Parmenides: "Give me a model of fundamental physics where *truly nothing* gives rise to *something* without invoking pre-existing laws, fields, or quantum vacuum—and watch Parmenides’s Principle return intact."',
    teachingAnalogy:
      'Think of trying to take a photograph of pitch-black absolute zero nothingness: the very act of framing a negative picture turns "nothing" into a dark object—which is why Parmenides calls the "is-not" path utterly unnavigable.',
  },
  {
    id: 'arg-aristotle-function-argument',
    title: 'Aristotle’s Ergon (Function) Argument for Eudaimonia',
    subfield: 'plato-aristotle',
    proponent: 'Aristotle',
    sourceWork: 'Nicomachean Ethics Book I, Ch. 7 (1097b22–1098a20)',
    premises: [
      'P1: For any thing with a characteristic function or activity (ergon)—whether flute-player, eye, or species—its good (eu) lies in performing that characteristic activity well (with excellence/virtue, aretē).',
      'P2: Mere biological nutrition/growth is shared with plants, and mere sense-perception/desire is shared with all animals; hence neither constitutes the distinctive human ergon.',
      'P3: What distinguishes human beings is an active life of the rational element—both obeying reason (moral virtue) and exercising reason itself (theoretical/practical wisdom).',
    ],
    bridgeRule: 'The human good (eudaimonia) must be the excellent activity of our distinctively rational soul across a complete life.',
    conclusion: 'Therefore, eudaimonia is "activity of the soul in accordance with virtue (and if there are several virtues, in accordance with the best and most complete), in a complete life."',
    steelmanVersion:
      'Rather than committing a simplistic biological "is-ought" leap, Aristotle identifies what kind of flourishing life fulfills our constitutive rational capacities for shared deliberation, friendship, and understanding.',
    classicObjection:
      'Bernard Williams and modern anti-teleologists object that biological species lack objective purposes, and that strictly "unique" human capacities might turn out to be morally neutral (e.g., cruelty or geometric calculation) rather than virtuous.',
    counterReply:
      'Neo-Aristotelians (Foot, Hursthouse, Korsgaard) reply that "ergon" means *characteristic good-making form of life* (not mere statistical uniqueness), and rational reflection itself demands evaluating reasons coherently rather than torturing.',
    seminarDebateMove:
      'Clarify immediately that Aristotle does NOT define ergon as "whatever ONLY humans can do (like making fire or telling jokes)," but as the *highest organizing capacity* structuring all human faculties.',
    teachingAnalogy:
      'A brilliant carving knife is not "happy" merely sitting unused in a velvet drawer (mere possession of skill); its excellence shines only in actively slicing cleanly.',
  },
  {
    id: 'arg-epicurus-death-symmetry',
    title: 'Epicurus’s Harm-Deprivation Challenge & Lucretius’s Symmetry Argument',
    subfield: 'hellenistic-neoplatonism',
    proponent: 'Epicurus & Lucretius',
    sourceWork: 'Epicurus, Letter to Menoeceus 124–127; Lucretius, De Rerum Natura III.830–977',
    premises: [
      'P1 (Experiential Harm Condition): Everything good and bad consists in sensation (aisthēsis); a subject can be harmed only while existing as a conscious locus of experience.',
      'P2 (Mortal Annihilation): Death is complete dissolution of atomic soul-mind complexes, terminating all sensation ("when we exist, death is not; and when death exists, we are not").',
      'P3 (Lucretius’s Symmetry): Post-mortem non-existence is ontologically identical to the infinite eternity of pre-natal non-existence before our birth, which we view without terror or regret.',
    ],
    bridgeRule: 'If post-mortem non-existence neither produces painful sensation nor differs symmetrically from pre-natal non-existence, fearing being dead is irrational.',
    conclusion: 'Therefore, death is literally nothing to us—neither to the living nor to the dead.',
    steelmanVersion:
      'Epicurus targets specifically the irrational dread of *being dead* as an ongoing ghostly confinement, while Lucretius exposes our arbitrary temporal asymmetry toward future versus past non-existence.',
    classicObjection:
      'Thomas Nagel ("Death," 1970) argues death harms the person *extrinsically* through *deprivation* of real future goods they would otherwise enjoy—and Derek Parfit adds our evolutionary future-bias explains why missing future years matters differently from unremembered past pre-natal time.',
    counterReply:
      'Epicureans reply that a deprivation harm still requires an existing subject at *some* time who is worse off *because* of the event, and that desiring infinite extension overlooks Epicurus’s insight that finite complete pleasure cannot be improved simply by endless repetition.',
    seminarDebateMove:
      'Split the debate cleanly into two distinct fears: (1) fear of the *process of dying* (which can hurt—Epicurus agrees) vs. (2) fear of *being dead* (which has zero subject to suffer).',
    teachingAnalogy:
      'Think of tearing out the last pages of a novel you never existed to read—or looking calmly at the year 1750 before your birth: you feel zero panic about missing 1750, yet panic over missing 2150.',
  },
  {
    id: 'arg-avicenna-flying-man',
    title: 'Avicenna’s Floating (Flying) Man Argument for Soul-Body Distinction',
    subfield: 'medieval-scholasticism',
    proponent: 'Ibn Sīnā (Avicenna)',
    sourceWork: 'Kitāb al-Shifāʾ: Kitāb al-Nafs (De Anima) I.1 & V.7',
    premises: [
      'P1: Imagine a fully rational adult created all at once floating in empty space/air with limbs separated so they cannot touch each other, and eyes veiled, receiving zero external or internal bodily sensations.',
      'P2: In that state of total sensory deprivation, the person would still immediately and indubitably affirm the existence of their own self/essence (dhāt).',
      'P3: At that exact moment, the person would NOT affirm the existence of any bodily organs, limbs, heart, or brain—remaining completely unaware of having a body.',
    ],
    bridgeRule: 'That whose existence is affirmed (the self) cannot be identical with that whose existence is simultaneously un-affirmed and doubted (the physical body).',
    conclusion: 'Therefore, the self (rational soul) is distinct from the body and immaterial in essence.',
    steelmanVersion:
      'Avicenna frames the Flying Man not as a naive inference from ignorance, but as a phenomenological pointer (tanbīh) showing primary self-awareness is non-sensory, direct, and essential to intellect rather than reducible to bodily organs.',
    classicObjection:
      'Arnauld (against Descartes’s parallel move) and modern physicalists object via the Intensional Fallacy: affirming "the Morning Star" while doubting "the Evening Star" does not prove Venus is two distinct planets—epistemic ignorance of brain identity does not prove metaphysical dualism.',
    counterReply:
      'Avicenna scholars note Ibn Sīnā supplies independent metaphysical arguments in De Anima V.2 (indivisibility of universal intelligibles cannot inhere in spatially divisible brain matter) alongside the Flying Man’s direct-acquaintance pointer.',
    seminarDebateMove:
      'Use the Masked Man fallacy ("I know my father, I don’t know the Masked Man, so they aren’t identical") to test whether Avicenna needs *essential* self-presentation rather than mere contingent ignorance.',
    teachingAnalogy:
      'Even in a zero-gravity total sensory-deprivation tank where you lose all feeling of arms, heartbeat, or skin, the aware "I" noticing the emptiness does not vanish—forcing the question whether awareness is identical with flesh.',
  },
  {
    id: 'arg-ghazali-seventeenth-discussion',
    title: 'Al-Ghazālī’s Causal Skepticism (Cotton & Fire) and Averroes’s Rebuttal',
    subfield: 'medieval-scholasticism',
    proponent: 'Al-Ghazālī (critiqued by Averroes)',
    sourceWork: 'Al-Ghazālī, Tahāfut al-Falāsifa, Discussion XVII; Averroes, Tahāfut al-Tahāfut XVII',
    premises: [
      'P1: Observation reveals only temporal concomitance—fire touching cotton followed by blackening/burning ("with it," ʿindahu)—never an observed necessary causal bond ("by it," bihi).',
      'P2: For any two distinct things A (fire) and B (burning), affirming A without B or B without A implies no logical contradiction (unlike affirming a father without a child).',
      'P3: If fire’s burning is not logically necessary, then either God directly creates burning on the occasion of contact, or natural dispositions operate contingently subject to divine suspension.',
    ],
    bridgeRule: 'Necessary causal connection between finite natural substances cannot be proven by sense-perception or logical entailment.',
    conclusion: 'Therefore, Aristotelian necessary natural causation fails, preserving the rational possibility of prophetic miracles and God’s sovereign causal agency.',
    steelmanVersion:
      'Al-Ghazālī anticipates Hume by separating logical necessity from constant conjunction while avoiding epistemic chaos: God ordains stable habitual patterns (ʿāda) enabling reliable empirical prediction while keeping miracles logically coherent.',
    classicObjection:
      'Averroes (Tahāfut al-Tahāfut XVII) objects that denying intrinsic active/passive causal powers destroys the very *definitions* of natural beings: if fire has no real power to burn, calling something "fire" becomes an arbitrary empty sound, collapsing intelligible science and demonstrative proof of God.',
    counterReply:
      'Ghazālīan defenders reply that *habituated* stable laws suffice for practical science and medicine (just as later Humeans accept science via regularities), whereas Averroes’s strict natural necessity covertly strips God of free agency.',
    seminarDebateMove:
      'Contrast Al-Ghazālī’s "ʿinda vs. bi" ("with vs. by") directly with Hume’s "constant conjunction vs. necessary connection"—asking why Islamic Baghdad discovered causal skepticism 650 years before Edinburgh.',
    teachingAnalogy:
      'Watch a video of a cue ball hitting an eight ball: your eyes see Frame 1 (contact) and Frame 2 (motion), never an invisible glowing glue-arrow labeled "Necessary Push" binding Frame 1 to Frame 2.',
  },
  {
    id: 'arg-descartes-real-distinction',
    title: 'Descartes’s Conceivability Argument for the Real Distinction of Mind and Body',
    subfield: 'early-modern',
    proponent: 'René Descartes',
    sourceWork: 'Meditations on First Philosophy, Meditation VI (AT VII 78) & First/Fourth Replies',
    premises: [
      'P1: Whatever I can clearly and distinctly understand *completely* apart from another thing can be created by God apart from that other thing (epistemic-modal bridge grounded in divine veracity).',
      'P2: I have a clear and distinct idea of myself as a thinking, non-extended thing (res cogitans) complete without extension, and a clear and distinct idea of body as an extended, non-thinking thing (res extensa) complete without thought.',
      'P3: If God can cause A to exist apart from B, then A and B are *really distinct* substances (not merely conceptually distinct aspects of one substance).',
    ],
    bridgeRule: 'Clear and distinct *complete* conceivability of X apart from Y entails real metaphysical separability by omnipotent power.',
    conclusion: 'Therefore, my mind is really distinct from my body and can exist without it.',
    steelmanVersion:
      'Descartes does NOT merely argue from "I can doubt body while knowing mind" (that appeared in Meditation II and was invalid!); in Meditation VI, he adds *complete* clear-and-distinct understanding of *both* essences plus a non-deceiving God.',
    classicObjection:
      'Antoine Arnauld (Fourth Objections) warns that knowing a right triangle without realizing the Pythagorean property doesn’t make the property separable; similarly, we might be unaware that human thought depends on physical extension.',
    counterReply:
      'Descartes replies in Fourth Replies (AT VII 220–227) by distinguishing *incomplete abstraction* (ignoring a triangle’s area property) from *complete adequate concept* of substance via principal attribute (thought vs. extension are mutually exclusive whole essences, unlike right-angledness vs. hypotenuse-ratio).',
    seminarDebateMove:
      'Catch anyone saying Descartes proves dualism in Meditation II ("I doubt my body, not my mind"): show them Descartes himself explicitly postpones the Real Distinction proof until Meditation VI *after* proving God!',
    teachingAnalogy:
      'You can think of a circle’s radius without consciously calculating πr², because radius is an *incomplete* slice; Descartes claims "thinking" and "spatial extension" are two self-sufficient complete blueprints neither needing the other.',
  },
  {
    id: 'arg-fichte-regress-self-consciousness',
    title: 'Fichte’s Anti-Reflection Argument for Pre-Reflective Self-Positing (Tathandlung)',
    subfield: 'kant-german-idealism',
    proponent: 'J. G. Fichte',
    sourceWork: 'Science of Knowledge (Wissenschaftslehre, 1794/1797 First Introduction & Attempt at a New Presentation)',
    premises: [
      'P1 (Reflection Model): Suppose self-consciousness arises only when a subject-Ego turns backward and observes itself as an object ("I know myself by reflecting on an inner object").',
      'P2 (Recognition Demand): For the reflecting subject to recognize that the inspected object is *itself*—rather than an alien stranger’s mind—the subject must *already* possess familiarity with itself prior to the reflection.',
      'P3 (Vicious Regress): Explaining that prior self-familiarity by yet another higher-order reflection triggers an infinite regress of reflecting subjects watching reflected objects.',
    ],
    bridgeRule: 'To halt the infinite regress of reflection, basic self-awareness must be immediate, non-objectifying, and self-constituting.',
    conclusion: 'Therefore, the primordial "I" cannot be a passive observed object (Tatsache); it must be an immediate intellectual intuition / self-positing deed (Tathandlung) where subject and object are originally one.',
    steelmanVersion:
      'Known in contemporary Heidelberg-School scholarship (Dieter Henrich’s "Fichte’s Original Insight"), this argument exposes a fatal flaw in every representational or higher-order monitoring theory of consciousness.',
    classicObjection:
      'Hegel and Naturalist empiricists object that an unmediated, pre-relational "I = I" is either empty tautological abstraction devoid of real determinate content or requires developmental intersubjective mediation to become actual self-consciousness.',
    counterReply:
      'Fichte agrees pure "I = I" alone cannot produce concrete experience without limitation (Not-I) and intersubjective recognition (Aufforderung), yet insists without immediate self-positing as ground, no social or perceptual relation could ever feel like *mine*.',
    seminarDebateMove:
      'Use John Perry’s modern "messy shopper" indexical problem ("I am the one spilling sugar!") alongside Fichte: no third-person list of facts about "the shopper" yields "I" unless immediate first-person self-acquaintance is already operating.',
    teachingAnalogy:
      'Looking in a mirror only tells you "that person’s hair is messy is *my* hair" if you already recognize yourself prior to the mirror—otherwise you just stare infinitely at a picture of some stranger.',
  },
  {
    id: 'arg-moore-refutation-idealism',
    title: 'G. E. Moore’s "Refutation of Idealism" (Distinguishing Act from Object)',
    subfield: 'early-analytic',
    proponent: 'G. E. Moore',
    sourceWork: 'G. E. Moore, "The Refutation of Idealism" (Mind, 1903)',
    premises: [
      'P1: The foundational premise of Berkeleian and Hegelian idealism is *esse est percipi* ("to be is to be perceived/experienced"), treating physical objects like "blue" as mere inseparable parts of conscious experience.',
      'P2: Every conscious sensation ("sensing blue" vs. "sensing green") contains two irreducibly distinct elements: (a) the transparent *awareness/consciousness* shared by both, and (b) the distinct *object* ("blue" vs. "green").',
      'P3: Saying "blue exists" has a completely different meaning from saying "awareness exists," and the relation between consciousness and blue is external knowledge-awareness, not identity of blue with a mental state.',
    ],
    bridgeRule: 'Once the act of awareness is cleanly separated from the object of awareness, *esse est percipi* loses its sole apparent plausibility (confusing the sensation-act with its object).',
    conclusion: 'Therefore, idealists fail to establish that material or sensory objects cannot exist independently of being experienced.',
    steelmanVersion:
      'Moore does not pretend to prove *every* table exists unperceived by pure logic; rather, he amputates the *one* conceptual confusion keeping idealism afloat—turning "blue" from an inner mental tint into a mind-independent object directly confronted by transparent awareness.',
    classicObjection:
      'Idealists (and later sense-datum critics like Austin) object that even if the *act* of sensing differs from *blue*, Moore only establishes mind-independent *sense-data*, not physical three-dimensional chairs—or that *awareness* is always perspectivally entangled with what appears.',
    counterReply:
      'Moore later supplements this critique in "A Defence of Common Sense" (1925) and "Proof of an External World" (1939): whatever epistemological analysis we give of sense-data, our pre-philosophical certainty that external hands exist outweighs any skeptical premise.',
    seminarDebateMove:
      'Point out the irony inside Moore’s 1903 paper: Moore admits awareness itself is oddly "diaphanous" (you look right *through* it and see only blue)—sparking contemporary debates on phenomenal transparency!',
    teachingAnalogy:
      'Looking through spotless glass at a blue sapphire and an emerald: because the glass itself is invisible, sloppy observers assume "blue" is a stain painted on the glass rather than a gem sitting *outside* the glass.',
  },
];

export const ADDED_PROTOCOLS: OperationalProtocol[] = [
  {
    id: 'proto-eleatic-platonic-predication',
    title: 'Five-Phase Eleatic & Late-Platonic Predication Diagnostic',
    subfield: 'presocratics-eleatics',
    purpose:
      'Untangles ancient Greek arguments about "being" (esti), negation, and Forms by checking which grammatical-ontological sense of "is" a speaker is deploying before declaring paradox.',
    steps: [
      {
        phase: '1. Verb-Use Isolation (Existential / Predicative / Veridical / Identity)',
        operation:
          'Check whether "X is (not) Y" asserts existence ("God is"), property-attribution ("Socrates is pale"), truth ("it is so"), or strict numerical identity ("Hesperus is Phosphorus").',
        edgeCaseFailure:
          'Equivocating between "X is not F" (predication) and "X does not exist at all" (absolute non-being), falling straight into Parmenides’s trap.',
      },
      {
        phase: '2. Monism-Type Check (Numerical vs. Predicational)',
        operation:
          'Test whether the Eleatic argument concludes there is literally *one* cosmic entity (Owen) or that every real basic entity must be wholly, unmixedly its own essence (Curd).',
        edgeCaseFailure:
          'Reading Empedocles and Anaxagoras as betraying Eleatic logic rather than ingeniously satisfying its predicational purity rules.',
      },
      {
        phase: '3. Self-Predication Audit (Literal vs. Pauline / Pros Heauto)',
        operation:
          'When testing Platonic Forms, distinguish "Largeness itself is a giant object" (literal self-predication generating Third Man regress) from "Largeness defines what it is to be large" (pros heauto).',
        edgeCaseFailure:
          'Treating Plato’s Forms in the Republic as literal oversized statues competing in physical space alongside particulars.',
      },
      {
        phase: '4. Non-Being Recoding (Absolute Zero vs. Relational Difference)',
        operation:
          'Apply the Sophist’s Difference test: rewrite "Theaetetus is not flying" as "Theaetetus participates in Difference relative to the Kind Flying."',
        edgeCaseFailure:
          'Concluding falsehood is impossible because false statements refer to a magical non-existent realm.',
      },
      {
        phase: '5. Potentiality-Actuality Escape Valve',
        operation:
          'When facing generation-from-nothing paradoxes, split privation-in-a-substratum (unshaped bronze) from sheer nothingness using Aristotle’s Physics I.7–8.',
        edgeCaseFailure:
          'Assuming every change requires either magical ex nihilo creation or hidden pre-formed miniature homunculi inside matter.',
      },
    ],
    workedCase: {
      scenario:
        'A seminar participant insists: "Plato refuted Parmenides by proving Nothingness actually exists as one of the Forms, and Aristotle proved Plato wrong by saying Forms are just mental words."',
      diagnosis:
        'Phase 4 catches the Plato error: Plato’s Sophist explicitly *agrees* absolute non-being (to mēdamōs on) is unspeakable; the fifth Greatest Kind is *Difference* (thateron), not Nothingness! Phase 5 + Aristotelian hylomorphism catches the Aristotle error: Aristotle is a *realist* about immanent formal essences inside substances, never a nominalist treating forms as mere words.',
    },
    applyInDebateOrTeaching:
      'Whenever an opponent says "You can’t define what X *is not* without assuming nothingness exists," pull out Phase 1 and Phase 4—translating "is not" cleanly into Relational Difference.',
  },
  {
    id: 'proto-aristotelian-causal-demonstration',
    title: 'Five-Phase Aristotelian Causal & Apodeictic Analysis Protocol',
    subfield: 'plato-aristotle',
    purpose:
      'Diagnoses scientific explanations, metaphysical substances, and ethical actions using Aristotle’s Categories/Metaphysics, Four Causes, Posterior Analytics, and Nicomachean Ethics.',
    steps: [
      {
        phase: '1. Four-Cause Partitioning',
        operation:
          'Sort any phenomenon into Material (out of which), Formal (what-it-is-to-be), Efficient (source of change), and Final (telos/end), checking where formal/final/efficient converge in living organisms.',
        edgeCaseFailure:
          'Treating Aristotle’s final cause as an external supernatural designer rather than an organism’s internal structural flourishing.',
      },
      {
        phase: '2. Categories vs. Metaphysics Z Check',
        operation:
          'Identify whether "primary substance" is taken taxonomically (concrete individual "this human" in Categories 5) or hylomorphically (immanent form-essence in Metaphysics Z).',
        edgeCaseFailure:
          'Misreading Metaphysics Z.3 as crowning prime matter as primary substance, when Aristotle rejects bare matter for lacking "thisness" (tode ti).',
      },
      {
        phase: '3. Symptom vs. Causal Explanation (Hotì vs. Dióti)',
        operation:
          'Test a deductive syllogism in Posterior Analytics I.13: does the middle term cite the *real explanatory cause* ("nearness explains non-twinkling") or merely a co-varying symptom ("non-twinkling proves nearness")?',
        edgeCaseFailure:
          'Treating any logically valid deduction as genuine Aristotelian scientific knowledge (epistēmē).',
      },
      {
        phase: '4. Potentiality (Dynamis) vs. Incomplete Motion (Kinēsis) vs. Activity (Energeia)',
        operation:
          'Distinguish mere capacity, goal-bound process (house-building ends when finished), and complete self-contained activity (seeing, living, knowing).',
        edgeCaseFailure:
          'Equating Aristotelian eudaimonia with a static mood or external trophy rather than ongoing rational energeia.',
      },
      {
        phase: '5. Practical Syllogism & Akrasia Audit',
        operation:
          'Evaluate moral breakdowns by checking whether appetite prevented active deployment of the *minor particular premise* ("this is sweet -> avoid/pursue") while universal knowledge remained intact.',
        edgeCaseFailure:
          'Equating Aristotle’s Mean with timid 50% compromise or equating phronēsis with amoral instrumental cleverness (deinotēs).',
      },
    ],
    workedCase: {
      scenario:
        'An essay claims: "For Aristotle, a courageous soldier feels zero fear, knows courage mathematically by syllogistic deduction from the Form of the Good, and pursues courage as a static passive feeling."',
      diagnosis:
        'Three Aristotelian breakdowns caught immediately: Phase 5 catches the Stoic/Socratic distortion—courage hits the rational mean *with appropriate fear* (rashness feels too little), and practical wisdom (phronēsis) operates over contingent particulars rather than mathematical deduction from Plato’s separated Form of the Good (which Aristotle mocks in NE I.6). Phase 4 catches the passive-feeling mistake: eudaimonia is active energeia, not passive feeling.',
    },
    applyInDebateOrTeaching:
      'Use Phase 3 ("why vs. symptom") whenever debating modern causal inference: valid deduction from barometers falling predicts storms, yet only atmospheric pressure drops *explain* storms.',
  },
  {
    id: 'proto-scholastic-distinction-parser',
    title: 'Five-Phase Scholastic Distinction & Supposition Disambiguation Protocol',
    subfield: 'medieval-scholasticism',
    purpose:
      'Decodes intricate Arabic, Jewish, and Latin Scholastic texts (Avicenna, Al-Ghazālī, Maimonides, Aquinas, Scotus, Ockham) by isolating modal, semantic, and ontological distinctions.',
    steps: [
      {
        phase: '1. Essence vs. Existence & Modality Split',
        operation:
          'Check whether an argument concerns *what* something is (māhiyya/essentia), *that* it actually exists (wujūd/esse), and whether necessity is per se (Wājib al-Wujūd) or merely derived ab alio.',
        edgeCaseFailure:
          'Assuming Aquinas agrees with Anselm’s ontological argument just because God’s essence equals God’s existence—Aquinas holds we do not directly grasp God’s essence quoad nos.',
      },
      {
        phase: '2. Divine Predication Axis (Equivocal / Analogical / Univocal)',
        operation:
          'Locate the thinker on the predication spectrum: Maimonides (pure homonymy + apophatic negation), Aquinas (proportional analogy), or Scotus (core univocal concept of being).',
        edgeCaseFailure:
          'Accusing Aquinas of anthropomorphism or accusing Scotus of erasing divine transcendence (Scotus differentiates infinite vs. finite *modes* of univocal being).',
      },
      {
        phase: '3. Causal Efficacy Check (Secondary Nature vs. Occasionalism)',
        operation:
          'Verify whether finite creatures possess real secondary causal natures (Averroes, Aquinas) or serve solely as habitual occasions for direct divine action (Al-Ghazālī, Malebranche).',
        edgeCaseFailure:
          'Conflating Al-Ghazālī’s anti-necessitarian critique of Aristotle with total rejection of empirical logic or natural regularity.',
      },
      {
        phase: '4. Distinction-Grade Calibration (Real / Formal / Rational)',
        operation:
          'Test whether two terms differ as separable things (real), as mind-independent non-separable formalities (Scotus’s formal distinction a parte rei), or merely as human concepts (rational).',
        edgeCaseFailure:
          'Treating Scotus’s haecceitas as a tiny spatial physical thing bolted onto humanity, or confusing Ockham’s nominalism with denying scientific truth.',
      },
      {
        phase: '5. Supposition Mode Verification (Personal / Simple / Material)',
        operation:
          'For any medieval paradox ("Man is a species; Socrates is a man; therefore Socrates is a species"), verify whether the term stands for individuals (personal), a mental concept (simple), or the word-token (material).',
        edgeCaseFailure:
          'Inferring Platonic universal entities directly from logical subject-positions without checking supposition type.',
      },
    ],
    workedCase: {
      scenario:
        'A reader argues: "Aquinas and Scotus agree completely about God, except Scotus thinks God’s wisdom and goodness are separable physical parts, and Ockham thinks scientific claims about species are literally false because universals aren’t real."',
      diagnosis:
        'Phase 2 separates Aquinas (analogy of being) from Scotus (univocity of being). Phase 4 catches the misreading of Scotus’s *formal distinction*: God’s wisdom and goodness are strictly *inseparable* in one simple essence, differing formally prior to our minds without physical parts. Phase 5 catches the Ockham trap: "Humans are mortal" uses *personal supposition* referring truthfully to every flesh-and-blood human singular, and "Human is a species" uses *simple supposition* for a mental concept.',
    },
    applyInDebateOrTeaching:
      'Use Phase 5 instantly whenever someone claims "You used the word \'humanity\' as a subject, so you’re forced to believe in Platonic realism!"—Supposition theory dissolves the inference.',
  },
  {
    id: 'proto-early-modern-substance-epistemic',
    title: 'Five-Phase Early Modern Substance, Ideas & Causation Audit',
    subfield: 'early-modern',
    purpose:
      'Prevents classic anachronisms across Rationalism and Empiricism (Descartes, Spinoza, Malebranche, Leibniz, Locke, Berkeley, Hume, Reid) by checking exact technical vocabularies.',
    steps: [
      {
        phase: '1. Idea-Ontology Check (Formal vs. Objective Reality vs. Direct Realism)',
        operation:
          'Verify whether "idea" denotes an intellectual representation with representational content (Descartes), an eternal archetype in God (Malebranche), a mind-dependent sensory object (Locke/Berkeley), or a faded impression-copy (Hume)—or whether Reid rejects the veil entirely.',
        edgeCaseFailure:
          'Translating Descartes’s "objective reality" as modern mind-independent external matter.',
      },
      {
        phase: '2. Substance Criterion Stress-Test',
        operation:
          'Test how strictly the author defines "substance": independent from creatures yet needing God (Descartes’s two finite substances), strictly self-caused/self-conceived (Spinoza’s unique Deus sive Natura), or simple indivisible perceptive monad (Leibniz).',
        edgeCaseFailure:
          'Conflating Spinoza’s substance monism with pantheistic nature-worship featuring divine teleological intentions.',
      },
      {
        phase: '3. Mind-Body Interaction Model Check',
        operation:
          'Identify the exact causal bridge: Cartesian pineal-gland substantial union, Malebranchean occasionalism, Spinozistic dual-aspect identity/parallelism (Ethics IIp7), or Leibnizian pre-established harmony.',
        edgeCaseFailure:
          'Claiming Spinoza allows minds to push bodies or attributing occasionalism to Leibniz.',
      },
      {
        phase: '4. Quality-Abstraction-Matter Chain (Locke -> Berkeley -> Hume)',
        operation:
          'Check which empiricist move is active: Locke’s primary/secondary causal powers; Berkeley’s anti-abstractionism and esse est percipi; Hume’s Fork, Copy Principle, Missing Shade exception, and bundle self.',
        edgeCaseFailure:
          'Calling Berkeley a solipsist or claiming Hume denies billiard balls consistently move on impact.',
      },
      {
        phase: '5. Sensation vs. Perception & Common Sense Check',
        operation:
          'Apply Thomas Reid’s test: does the argument conflate a subjective sensation-feeling ("pain/smell in consciousness") with intentional perception ("immediate judgment of an external hard object")?',
        edgeCaseFailure:
          'Assuming every 18th-century British empiricist accepted Locke and Hume’s representational veil of ideas.',
      },
    ],
    workedCase: {
      scenario:
        'A student writes: "Descartes’s Third Meditation proves God because an external objective physical world causes our thoughts; Malebranche and Leibniz both agree finite billiard balls genuinely transfer motion to each other."',
      diagnosis:
        'Phase 1 catches the Third Meditation anachronism: external physical objects remain doubted until Meditation VI; Meditation III argues strictly from the infinite *representational* ("objective") reality inside an inner idea. Phase 3 catches the double Rationalist error: *neither* Malebranche (only God causes motion occasionally) nor Leibniz (windowless monads never receive influx from outside) permits real transeunt causal transfer between finite bodies!',
    },
    applyInDebateOrTeaching:
      'Deploy Phase 1 and Phase 4 whenever debates over contemporary indirect representationalism arise: Reid’s distinction between sensation and perception still cuts right through sense-datum confusion.',
  },
  {
    id: 'proto-kantian-analytic-scope',
    title: 'Five-Phase Transcendental, Dialectical & Semantic Scope Diagnostic',
    subfield: 'early-analytic',
    purpose:
      'Distinguishes Kantian-Hegelian transcendental/dialectical moves from early analytic logical-semantic distinctions (Frege, Moore, Russell, early/late Wittgenstein).',
    steps: [
      {
        phase: '1. Analytic/Synthetic vs. A Priori/A Posteriori Matrix (Kant)',
        operation:
          'Check whether a claim is semantic containment (analytic) or ampliative synthesis (synthetic), and whether its warrant is independent of sensory experience (a priori) or empirical (a posteriori)—and check whether Kant’s temporal Schematism mediates it.',
        edgeCaseFailure:
          'Treating "all knowledge begins with experience" as making Kant an empiricist ("begins with" ≠ "arises solely from," CPR B1).',
      },
      {
        phase: '2. Constitutive Phenomena vs. Regulative Ideas vs. Speculative Dialectic',
        operation:
          'In Kant/Idealism, distinguish constitutive categories (binding appearances) from regulative ideals (guiding unity of inquiry) and post-Kantian immanent critique (Fichte/Hegel rejecting the Ding an sich).',
        edgeCaseFailure:
          'Describing Hegel’s dialectic as rigid mechanical "thesis-antithesis-synthesis" or treating Kant’s antinomies symmetrically.',
      },
      {
        phase: '3. Sense (Sinn), Reference (Bedeutung) & Concept/Object Stratification (Frege)',
        operation:
          'Separate cognitive mode of presentation (Sinn), worldly object/truth-value (Bedeutung), private psychological image (Vorstellung), and unsaturated Concept vs. saturated Object.',
        edgeCaseFailure:
          'Conflating Fregean Sinn with subjective mental images, or ignoring why Basic Law V collapsed into Russell’s Paradox.',
      },
      {
        phase: '4. Acquaintance, Scope & Incomplete Symbol Expansion (Russell)',
        operation:
          'Expand definite descriptions into quantificational triples (existence + uniqueness + predication) and distinguish *primary* vs. *secondary* scope around negation or propositional attitudes.',
        edgeCaseFailure:
          'Assuming "The King of France is not bald" entails a Meinongian non-existent king or calling it meaningless gibberish (that’s Strawson/positivism, not Russell).',
      },
      {
        phase: '5. Picture Bipolarity vs. Public Rule-Following (Early vs. Late Wittgenstein)',
        operation:
          'Check whether a claim operates inside Tractarian bipolar truth-conditions (versus senseless tautologies *sinnlos* and showing-nonsense *unsinnig*) or inside Investigation language-games requiring public criteria of correctness.',
        edgeCaseFailure:
          'Reading Late Wittgenstein’s Private Language Argument as denying real inner pain sensations rather than denying private semantic criteria.',
      },
    ],
    workedCase: {
      scenario:
        'A paper claims: "Kant proved a priori truths are mere tautologies; Frege reduced arithmetic safely with Basic Law V; Russell proved \'The present King of France is bald\' is meaningless; and Late Wittgenstein proved pain doesn’t exist."',
      diagnosis:
        'Phase 1 refutes the positivist distortion of Kant: mathematical and causal truths are *synthetic* a priori, not empty tautologies. Phase 3 catches Frege: Basic Law V *failed* via Russell’s Paradox (Neofregeans use Hume’s Principle instead). Phase 4 corrects Russell: the King of France sentence is meaningful and strictly *false* (Strawson claimed truth-value gap). Phase 5 clears Wittgenstein (§304): pain is real ("not a nothing!"), only logically private ostensive rules fail.',
    },
    applyInDebateOrTeaching:
      'Use Phase 3 and Phase 4 whenever an opponent slides from "we don’t know whether Santa exists" into "Santa must subsist in some ghostly sense so we can deny him": Russell’s quantifier expansion handles negative existentials cleanly.',
  },
];
