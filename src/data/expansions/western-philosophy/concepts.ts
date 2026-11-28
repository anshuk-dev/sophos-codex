import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const SUBFIELDS: SubfieldOverview[] = [
  {
    id: 'presocratics-eleatics',
    name: 'Pre-Socratics & Eleatic Metaphysics',
    summary:
      'Traces the Ionian transition from mythic cosmogony to natural archai (Thales, Anaximander, Anaximenes), Pythagorean mathematical harmony, Heraclitean Logos-in-flux, Parmenides and Zeno’s Eleatic challenge to change and plurality, and the pluralist-atomist reconstructions of Empedocles, Anaxagoras, Leucippus, and Democritus.',
    coreTension:
      'How can real cosmic generation, qualitative change, and sensory plurality exist if ex nihilo creation is logically impossible and what-is cannot arise from what-is-not?',
    whyOftenOverlooked:
      'Frequently dismissed as quaint pre-scientific guessing ("everything is water"), whereas Eleatic strictures on negation, predication, and continuity directly set the metaphysical agenda for Plato, Aristotle, and modern modal ontology.',
  },
  {
    id: 'plato-aristotle',
    name: 'Classical Athens: Plato & Aristotle',
    summary:
      'Follows Socrates’s elenctic search for definitions through Plato’s middle-period Theory of Forms (Meno, Phaedo, Republic) and late self-critique (Parmenides, Sophist, Philebus, Timaeus) into Aristotle’s logical Organon, immanent hylomorphic metaphysics, Four Causes, De Anima, and eudaimonistic virtue ethics.',
    coreTension:
      'Does intelligible universality require separated, transcendent Forms (khōrismos) above becoming, or immanent formal essences instantiated inside concrete hylomorphic substances and known via demonstrative epistēmē and nous?',
    whyOftenOverlooked:
      'Readers stop at Plato’s Cave and Aristotle’s Four Causes, overlooking Plato’s late ontology of the Greatest Kinds (Sophist) and Aristotle’s shift from Categories to Metaphysics Zeta and Posterior Analytics.',
  },
  {
    id: 'hellenistic-neoplatonism',
    name: 'Hellenistic Thought & Neoplatonism',
    summary:
      'Covers philosophy as therapeutic art of living (Epicurean atomistic hedonism and tetrapharmakos; Stoic pneuma, lekta, kataleptic impressions, and oikeiōsis; Academic and Pyrrhonian skepticism’s epochē and Agrippan modes) culminating in Plotinus’s and Proclus’s systematic Neoplatonic henology.',
    coreTension:
      'Can tranquility (ataraxia) be secured through rational assent to cosmic Providence, atomic physics, radical suspension of judgment (epochē), or mystical ascent toward the ineffable One beyond Being?',
    whyOftenOverlooked:
      'Treated as mere ethical consolation after Alexander’s conquests, hiding Stoic innovations in propositional logic and semantics (lekta), Sextus Empiricus’s epistemological rigor, and Plotinus’s foundational impact on medieval metaphysics.',
  },
  {
    id: 'medieval-scholasticism',
    name: 'Medieval Arabic, Jewish & Latin Scholasticism',
    summary:
      'Reconstructs the cross-confessional Aristotelico-Neoplatonic synthesis across Baghdad, Córdoba, Fustat, Paris, and Oxford: Avicenna’s essence-existence split and Floating Man, Al-Ghazālī’s causal critique, Averroes’s harmony of revelation and reason, Maimonides’s negative theology, Abelard’s semantics, Aquinas’s analogy of being, Scotus’s univocity/haecceitas, and Ockham’s nominalist terminism.',
    coreTension:
      'How can a transcendent, simple, necessary First Cause create and know contingent finite particulars without collapsing divine transcendence, human freedom, or the autonomy of natural causal powers?',
    whyOftenOverlooked:
      'Caricatured as sterile theological dogmatism, erasing medieval breakthroughs in modal contingency, intentionality (esse obiectivum), theory of supposition, and the Arabic preservation and transformation of Aristotle.',
  },
  {
    id: 'early-modern',
    name: 'Early Modern Rationalism & Empiricism',
    summary:
      'Examines the Copernican-mechanistic revolution from Bacon’s Idols and Hobbes’s materialism through the Rationalist systems of Descartes, Spinoza, Malebranche, and Leibniz to the Empiricist "way of ideas" in Locke, Berkeley, and Hume—and Thomas Reid’s common-sense direct-realist rebuttal.',
    coreTension:
      'If sensory experience delivers only fleeting ideas inside the mind, how can we secure knowledge of extended substance, causal power, personal identity, or an external physical world?',
    whyOftenOverlooked:
      'Flattened into a textbook boxing match between innate-idea Rationalists and blank-slate Empiricists, masking shared Cartesian representationalism ("the way of ideas"), Malebranche’s occasionalism, and Reid’s anti-representationalist breakthrough.',
  },
  {
    id: 'kant-german-idealism',
    name: 'Kant & German Idealism',
    summary:
      'Traces Immanuel Kant’s three Critiques—Transcendental Aesthetic, Deduction, Schematism, Analogies, Dialectic, Moral Autonomy, and Teleological Judgment—into post-Kantian Idealism: Fichte’s self-positing I (Tathandlung), Schelling’s Naturphilosophie and Absolute Identity, and Hegel’s Phenomenology, Science of Logic, and Philosophy of Right.',
    coreTension:
      'Can critical reason legitimately restrict knowledge to phenomena by positing an unknowable thing-in-itself (Ding an sich), or must self-determining Spirit/Reason overcome the subject-object split from within?',
    whyOftenOverlooked:
      'Reduced to slogans ("Kant = duty," "Hegel = thesis-antithesis-synthesis"), missing the Schematism’s temporal mediation, Kant’s Third Critique bridge between nature and freedom, and Fichte and Schelling as the indispensable links from Kant to Hegel.',
  },
  {
    id: 'early-analytic',
    name: 'Early Analytic Philosophy',
    summary:
      'Maps the early 20th-century revolution against Neo-Hegelian idealism and psychologism: Frege’s Begriffsschrift, Context Principle, and Sinn/Bedeutung; G. E. Moore’s "Refutation of Idealism" and Open Question Argument; Russell’s Theory of Descriptions, Acquaintance, and Type Theory; and Wittgenstein’s journey from the Tractatus to Philosophical Investigations.',
    coreTension:
      'Does philosophical analysis uncover a crystalline, hidden logical structure beneath misleading ordinary grammar (Frege, Russell, Tractatus), or dissolve metaphysical pseudo-problems by returning language to public, rule-governed ordinary use (Moore, Late Wittgenstein)?',
    whyOftenOverlooked:
      'Caricatured as anti-metaphysical word-policing, overlooking Moore’s realism, Frege’s anti-psychologism and Russell’s Paradox, and the profound continuity between Russellian problems of intentionality and Late Wittgenstein’s normativity of rules.',
  },
];

export const ADDED_PRIMARY_SOURCES: string[] = [
  'Plato — Sophist (237a–264b), Timaeus (27d–53b), Philebus (14c–31a) & Phaedrus (245c–249d)',
  'Aristotle — Prior Analytics, Posterior Analytics (I.1–4, II.19), De Interpretatione & Politics (I.1–2)',
  'Epicurus — Letter to Menoeceus, Letter to Herodotus & Principal Doctrines; Lucretius — De Rerum Natura',
  'Epictetus — Enchiridion & Discourses; Marcus Aurelius — Meditations; Stoic Fragments (SVF, Long & Sedley)',
  'Sextus Empiricus — Outlines of Pyrrhonism (PH I–III) & Against the Professors (M VII–VIII)',
  'Proclus — The Elements of Theology (§§1–39, §§113–165); Plotinus — Enneads (I.6, III.8, VI.9)',
  'Ibn Sīnā (Avicenna) — The Metaphysics of the Healing (al-Shifāʾ: Ilāhiyyāt) & De Anima (I.1, V.7)',
  'Al-Ghazālī — The Incoherence of the Philosophers (Tahāfut al-Falāsifa, Discussion XVII)',
  'Ibn Rushd (Averroes) — The Decisive Treatise (Faṣl al-Maqāl) & The Incoherence of the Incoherence (Tahāfut al-Tahāfut)',
  'Moses Maimonides — The Guide for the Perplexed (Moreh Nevukhim, I.50–60, II.13–25)',
  'Peter Abelard — Glosses on Porphyry (Logica "Ingredientibus"); Boethius — The Consolation of Philosophy (Book V)',
  'Francis Bacon — Novum Organum (1620, Book I.38–68); Thomas Hobbes — Leviathan (1651, Part I)',
  'Nicolas Malebranche — The Search After Truth (1674–75, VI.2.3); Baruch Spinoza — Treatise on the Emendation of the Intellect',
  'G. W. Leibniz — New Essays on Human Understanding (1704/1765) & Theodicy (1710)',
  'Thomas Reid — An Inquiry into the Human Mind (1764) & Essays on the Intellectual Powers of Man (1785)',
  'Immanuel Kant — Prolegomena (1783), Groundwork of the Metaphysics of Morals (1785) & Critique of Judgment (1790)',
  'J. G. Fichte — Science of Knowledge (Wissenschaftslehre, 1794); F. W. J. Schelling — System of Transcendental Idealism (1800)',
  'G. W. F. Hegel — Science of Logic (1812–1816) & Elements of the Philosophy of Right (1820)',
  'G. E. Moore — Principia Ethica (1903), "The Refutation of Idealism" (1903) & "Proof of an External World" (1939); Bertrand Russell — The Problems of Philosophy (1912)',
];

export const ADDED_LEXICON: LexiconEntry[] = [
  {
    term: 'Apeiron',
    transliteration: 'τὸ ἄπειρον',
    tradition: 'Pre-Socratic Philosophy',
    meaning:
      'The "boundless" or "indefinite": Anaximander’s qualitative and spatial originative principle that surrounds and steers all determinate cosmic opposites without collapsing into any one element.',
    source: 'Anaximander DK 12 A9, B1 (Simplicius, Physics 24.13); Aristotle, Physics III.5',
    contrastTerm: 'Stoicheion (determinate element such as water or fire)',
    teachingCue:
      'Think of blank canvas or uncarved marble: if the background itself were bright red, no green could ever survive inside it.',
  },
  {
    term: 'Logos',
    transliteration: 'λόγος',
    tradition: 'Pre-Socratic & Stoic Philosophy',
    meaning:
      'Rational measure, proportion, account, or cosmic intelligibility: in Heraclitus, the governing law unifying warring opposites; in Stoicism, the immanent rational principle (pneuma) ordering fate; in Plato’s Theaetetus, a justificatory account.',
    source: 'Heraclitus DK 22 B1, B2, B50; Plato, Theaetetus 201d; Chrysippus SVF II.937',
    contrastTerm: 'Mythos (traditional narrative) or Doxa (ungrounded opinion)',
    teachingCue:
      'Never reduce Greek logos to "word"—treat it as the intelligible ratio or proportion holding a cosmos or argument together.',
  },
  {
    term: 'Symplokē Eidōn',
    transliteration: 'συμπλοκὴ εἰδῶν',
    tradition: 'Late Platonic Dialectic',
    meaning:
      'The "interweaving of Forms": Plato’s late-dialogue breakthrough explaining how distinct Forms (Being, Sameness, Difference, Motion, Rest) selectively combine to make true and false predication possible.',
    source: 'Plato, Sophist 259e',
    contrastTerm: 'Radical Parmenidean isolation of Forms or undifferentiated mixing of all things',
    teachingCue:
      'Just as consonants and vowels cannot combine in every random sequence yet need selective rules to form syllables, Forms need structured interweaving for discourse to mean anything.',
  },
  {
    term: 'Phronēsis',
    transliteration: 'φρόνησις',
    tradition: 'Aristotelian Ethics',
    meaning:
      'Practical wisdom: the intellectual virtue of deliberating well about particular, contingent human actions toward the good life (eudaimonia), inseparable from moral virtue of character.',
    source: 'Aristotle, Nicomachean Ethics VI.5 (1140a24–b30) & VI.12–13',
    contrastTerm: 'Sophia (theoretical wisdom of eternal necessities) & Technē (craft production)',
    teachingCue:
      'Technē makes a good shoe even by a crook; phronēsis discerns what justice or courage demands right now and requires a good character.',
  },
  {
    term: 'Energeia & Entelecheia',
    transliteration: 'ἐνέργεια / ἐντελέχεια',
    tradition: 'Aristotelian Metaphysics',
    meaning:
      'Actuality / complete-actuality-at-work: Aristotle’s concepts distinguishing fully realized activity (seeing, living, knowing, whose end is in itself) from mere latent capacity (dynamis) or incomplete motion (kinēsis).',
    source: 'Aristotle, Metaphysics Θ.6–8 (1048a25–1050b6) & De Anima II.1',
    contrastTerm: 'Dynamis (potentiality/capacity) & Kinēsis (incomplete motion toward an external limit)',
    teachingCue:
      'Building a house stops once the house exists (kinēsis); seeing or living is complete at every moment while occurring (energeia).',
  },
  {
    term: 'Ataraxia & Epochē',
    transliteration: 'ἀταραξία / ἐποχή',
    tradition: 'Hellenistic Philosophy',
    meaning:
      'Ataraxia is untroubled tranquility of soul; epochē is suspension of dogmatic judgment. For Epicureans, ataraxia comes via atomic physics; for Pyrrhonists, it arrives unexpectedly like a shadow following epochē.',
    source: 'Sextus Empiricus, Outlines of Pyrrhonism I.8–12, I.25–30; Epicurus, Letter to Menoeceus 128–132',
    contrastTerm: 'Dogma (rash assent to non-evident claims) & Tarachē (mental disturbance)',
    teachingCue:
      'Distinguish Stoic apatheia (freedom from irrational passions via knowledge) from Pyrrhonian ataraxia (quietude achieved by letting go of certainty).',
  },
  {
    term: 'Kataleptikē Phantasia',
    transliteration: 'καταληπτικὴ φαντασία',
    tradition: 'Stoic Epistemology',
    meaning:
      'Cognitive (grasping) impression: an appearance arising from what is, stamped and sealed in exact accordance with that very thing, of such a kind as could not arise from what is not.',
    source: 'Sextus Empiricus, Against the Professors VII.248; Cicero, Academica II.77',
    contrastTerm: 'Akataleptos phantasia (non-cognitive or deceptive impression)',
    teachingCue:
      'Think of a signet ring pressed cleanly into wax: for the Stoics, perception carries its own internal mark of truth—precisely what Academic Skeptics attacked via identical twins and eggs.',
  },
  {
    term: 'Proodos & Epistrophē',
    transliteration: 'πρόοδος / ἐπιστροφή',
    tradition: 'Neoplatonism',
    meaning:
      'Procession and reversion (return): the dynamic triad (with monē, remaining) whereby every higher hypostasis stays undiminished in itself, overflows to produce a lower effect, and draws that effect back in contemplation.',
    source: 'Proclus, Elements of Theology §§25–39; Plotinus, Enneads V.1.6 & V.2.1',
    contrastTerm: 'Temporal ex nihilo fabrication (artisan craft creation)',
    teachingCue:
      'Neoplatonic causation is a timeless circle of overflow and recognition, like light radiating from a sun and flowers turning back toward the source.',
  },
  {
    term: 'Wājib al-Wujūd',
    transliteration: 'واجب الوجود',
    tradition: 'Medieval Arabic Philosophy (Avicenna)',
    meaning:
      'The Necessary Existent in itself (wājib al-wujūd bi-dhātihi): the unique reality whose essence and existence are identical, contrasted with everything merely possible in itself (mumkin al-wujūd) whose existence requires an external cause.',
    source: 'Ibn Sīnā (Avicenna), Metaphysics of the Healing (Ilāhiyyāt) I.6–7 & VIII.1–4',
    contrastTerm: 'Mumkin al-wujūd (contingent/possible in itself, necessary through another)',
    teachingCue:
      'Avicenna shifts cosmological proofs from Aristotle’s "first mover of motion" to "first bestower of existence" upon contingent essences.',
  },
  {
    term: 'Taʾwīl',
    transliteration: 'تأويل',
    tradition: 'Medieval Arabic Philosophy (Averroes)',
    meaning:
      'Allegorical or philosophical interpretation of scriptural texts: bringing apparent literal wording into harmony with demonstrative philosophical truth when demonstrative proof conflicts with surface literalism.',
    source: 'Ibn Rushd (Averroes), The Decisive Treatise (Faṣl al-Maqāl) §§11–18',
    contrastTerm: 'Ẓāhir (the apparent, literal surface sense of scripture)',
    teachingCue:
      'Averroes does NOT teach two contradictory truths; he holds one truth grasped demonstratively by philosophers and rhetorically by the public.',
  },
  {
    term: 'Via Negativa (Apophasis)',
    transliteration: 'via remotionis / derekh ha-shelilah',
    tradition: 'Medieval Jewish & Christian Theology',
    meaning:
      'The way of negation: because human concepts apply strictly to finite creatures, we know what God is not (removing corporeality, multiplicity, passivity, ignorance) rather than grasping God’s positive essence.',
    source: 'Moses Maimonides, Guide for the Perplexed I.58–59; Aquinas, Summa Theologiae I, q. 3 & q. 13',
    contrastTerm: 'Univocal positive predication (Scotus) or anthropomorphic literalism',
    teachingCue:
      'Maimonides treats "God is wise" not as adding a positive quality inside God, but as denying ignorance and impotence of the divine unity.',
  },
  {
    term: 'Suppositio',
    transliteration: 'suppositio (personalis / simplex / materialis)',
    tradition: 'Late Medieval Terminist Logic',
    meaning:
      'Supposition: the contextual reference of a term inside a proposition—personal (standing for individual things: "a human runs"), simple (standing for a mental concept/universal: "human is a species"), or material (standing for the word itself: "\'human\' has five letters").',
    source: 'William of Ockham, Summa Logicae I.63–72; Peter of Spain, Summulae Logicales VI',
    contrastTerm: 'Significatio (a term’s dictionary meaning prior to propositional context)',
    teachingCue:
      'Ockham dissolves Platonism with supposition theory: "Human is a species" uses simple supposition for a mental sign, never an extra-mental Platonic universal.',
  },
  {
    term: 'Idola Mentis',
    transliteration: 'idola tribus, specus, fori, theatri',
    tradition: 'Early Modern Empiricism (Bacon)',
    meaning:
      'Bacon’s four cognitive illusions distorting inquiry: Idols of the Tribe (human-species perceptual biases), Cave (individual temperament/education), Marketplace (misleading linguistic habits), and Theater (dogmatic philosophical systems).',
    source: 'Francis Bacon, Novum Organum I.38–68 (1620)',
    contrastTerm: 'Interpretatio Naturae (disciplined, table-guided eliminative induction)',
    teachingCue:
      'Long before modern cognitive bias labs, Bacon mapped evolutionary, personal, linguistic, and ideological errors blocking science.',
  },
  {
    term: 'Natura Naturans vs. Natura Naturata',
    transliteration: 'natura naturans / natura naturata',
    tradition: 'Early Modern Rationalism (Spinoza)',
    meaning:
      'Nature naturing vs. Nature natured: Spinoza’s distinction within the single substance between God/Nature conceived as free active causal power (substance and its infinite attributes) and the infinite/finite system of modes following necessarily from it.',
    source: 'Baruch Spinoza, Ethics I, Prop. 29 Scholium',
    contrastTerm: 'Transcendent Creator-versus-Artifact dualism',
    teachingCue:
      'Do not picture two worlds: it is one and the same Nature seen first as active self-causing generator and second as generated modal expression.',
  },
  {
    term: 'Occasional Cause',
    transliteration: 'cause occasionnelle',
    tradition: 'Early Modern Cartesianism (Malebranche)',
    meaning:
      'An event (such as a pinprick or a volition) that possesses no genuine causal efficacy of its own, serving strictly as the divinely ordained occasion on which God—the sole true efficient cause—produces the correlated bodily or mental effect.',
    source: 'Nicolas Malebranche, The Search After Truth VI.2.3 & Elucidation XV',
    contrastTerm: 'Secondary efficient causation (Scholasticism) & Pre-established Harmony (Leibniz)',
    teachingCue:
      'Malebranche pushes Descartes’s continuous creation to the limit: a billiard ball does not push another; God moves the second ball upon the collision occasion.',
  },
  {
    term: 'Apperception vs. Perception',
    transliteration: 'aperception / perception',
    tradition: 'Early Modern Rationalism & Kant',
    meaning:
      'In Leibniz, perception is the internal expression of multiplicity in any monad (including unconscious "petites perceptions"), whereas apperception is reflective self-conscious awareness of one’s own internal states. Kant adopts "apperception" for the transcendental unity of the "I think."',
    source: 'G. W. Leibniz, Principles of Nature and Grace §4 & Monadology §14; Kant, CPR B131–132',
    contrastTerm: 'Petites perceptions (unconscious minute perceptions lacking reflective awareness)',
    teachingCue:
      'Every monad perceives the whole universe, just as we hear the roar of the sea made of tiny unconscious drops; only rational spirits apperceive.',
  },
  {
    term: 'Noumenon & Ding an sich',
    transliteration: 'Noumenon / Ding an sich',
    tradition: 'Kantian Critical Philosophy',
    meaning:
      'Negatively, a noumenon is an object insofar as it is not an object of sensible intuition (the thing-in-itself abstracted from human space, time, and categories); positively, an object of hypothetical non-sensible intellectual intuition, which humans completely lack.',
    source: 'Immanuel Kant, Critique of Pure Reason A249–256 / B305–311',
    contrastTerm: 'Phenomenon / Erscheinung (appearance structured by space, time, and categories)',
    teachingCue:
      'For Kant, "noumenon" is primarily a boundary concept (Grenzbegriff) checking cognitive hubris, not a second realm of mystical furniture we can map.',
  },
  {
    term: 'Tathandlung',
    transliteration: 'Tathandlung',
    tradition: 'German Idealism (Fichte)',
    meaning:
      '"Fact-Act" or self-enacting deed: Fichte’s coinages for the pure Ego’s primordial act of self-positing ("I = I"), in which agent and product, acting and being, arise simultaneously rather than standing as an already-given empirical fact (Tatsache).',
    source: 'J. G. Fichte, Science of Knowledge (Wissenschaftslehre, 1794), Part I, §1 (SW I, 91)',
    contrastTerm: 'Tatsache (an inert, empirical, already-constituted fact of consciousness)',
    teachingCue:
      'A rock is a Tatsache; self-consciousness is a Tathandlung—you cannot inspect the "I" from outside without already performing the "I."',
  },
  {
    term: 'Sittlichkeit',
    transliteration: 'Sittlichkeit',
    tradition: 'German Idealism (Hegel)',
    meaning:
      'Ethical life: concrete moral freedom realized within shared historical institutions (family, civil society, constitutional state), uniting subjective conscience with objective social norms.',
    source: 'G. W. F. Hegel, Elements of the Philosophy of Right §§142–157',
    contrastTerm: 'Moralität (abstract, solitary Kantian moral conscientiousness divorced from institutions)',
    teachingCue:
      'Hegel does not destroy individual Moralität; he grounds it inside concrete relationships where duty feels like home rather than an external command.',
  },
  {
    term: 'Begriffsschrift',
    transliteration: 'Begriffsschrift',
    tradition: 'Early Analytic Philosophy (Frege)',
    meaning:
      '"Concept-script": Frege’s 1879 formal logical notation that abandoned traditional Aristotelian subject-predicate grammar for mathematical function-argument analysis and nested quantifiers capable of expressing multiple generality.',
    source: 'Gottlob Frege, Begriffsschrift (1879), Preface & §§1–12',
    contrastTerm: 'Aristotelian syllogistic logic (subject-copula-predicate)',
    teachingCue:
      'Before Frege, logic choked on "Every person loves someone" vs. "There is someone whom every person loves"; function-argument quantifiers unlocked modern logic.',
  },
  {
    term: 'Family Resemblance',
    transliteration: 'Familienähnlichkeit',
    tradition: 'Analytic Philosophy (Late Wittgenstein)',
    meaning:
      'Wittgenstein’s anti-essentialist model of concepts (e.g., "game"): members of a class need not share a single necessary-and-sufficient common essence, but are united by a crisscrossing network of overlapping similarities.',
    source: 'Ludwig Wittgenstein, Philosophical Investigations §§65–67',
    contrastTerm: 'Socratic/Platonic real definition via necessary and sufficient common essence',
    teachingCue:
      'Think of a rope spun from overlapping short fibers: no single fiber runs from end to end, yet the rope holds fast.',
  },
];

export const ADDED_CONCEPTS: CoreConcept[] = [
  // ============== 1. PRESOCRATICS & ELEATICS (6) ==============
  {
    id: 'milesian-apeiron-archai',
    name: 'Milesian Naturalism: Thales, Anaximander & Anaximenes',
    tier: 'Basic',
    subfield: 'presocratics-eleatics',
    definition:
      'The Milesian revolution replaces personal Homeric-Hesiodic deities with naturalistic, self-regulating cosmic first principles (archai): water (Thales), the indefinite boundless (Anaximander’s apeiron), and condensing/rarefying air (Anaximenes).',
    intuitiveAnalogy:
      'Instead of blaming a storm on Zeus throwing bolts, Milesians treat the cosmos like a vast self-circulating weather engine governed by an underlying physical medium.',
    mechanism:
      'Thales explains unity via water; Anaximander spots a fatal flaw—an infinite determinate element would annihilate its opposite—so he posits the neutral apeiron generating hot/cold and dry/wet in cyclical cosmic justice (tisis). Anaximenes restores empirical mechanism by explaining qualitative transformation quantitatively through condensation (pyknōsis) and rarefaction (manōsis) of air.',
    nuanceAndEdgeCases:
      'Milesians are material monists yet NOT modern mechanistic atheists: Thales’s "all things are full of gods" and Anaximenes’s air-soul (psychē) show early hylozoism—matter itself is alive and self-moving.',
    argueAndTeachPlaybook:
      'Show students that Anaximenes was NOT regressing behind Anaximander: he solved the mystery of how one underlying stuff produces stone, water, and fire via measurable density changes.',
    linkedConceptIds: ['arche-being-becoming', 'heraclitean-logos-opposites', 'pluralist-synthesis-empedocles-anaxagoras'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science'],
    primarySource: 'DK 11 (Thales), DK 12 A9/B1 (Anaximander), DK 13 A5/B2 (Anaximenes)',
    recallAnchor: 'Thales = water; Anaximander = neutral apeiron + cosmic justice; Anaximenes = air via condensation/rarefaction.',
  },
  {
    id: 'pythagorean-number-harmonia',
    name: 'Pythagorean Number Ontology & Harmonia',
    tier: 'Basic',
    subfield: 'presocratics-eleatics',
    definition:
      'The Pythagorean thesis (articulated systematically by Philolaus) that mathematical limit (peras), the unlimited (apeiron), and numerical ratios (harmonia) constitute the intelligible structure and essence of cosmic reality.',
    intuitiveAnalogy:
      'Plucking a string at half, two-thirds, and three-quarters length yields the octave, fifth, and fourth—proving invisible numerical ratios generate audible beauty.',
    mechanism:
      'Observing musical consonance ratios (2:1, 3:2, 4:3) and geometric proportions, Pythagoreans elevated abstract mathematical form over sheer Milesian stuff. Philolaus argues everything intelligible requires both Unlimited continuum and Limiting numerical structure fitted together by Harmonia, anticipating Plato’s Philebus and Timaeus.',
    nuanceAndEdgeCases:
      'Do not conflate early Pythagorean "numbers as spatialized physical pebble-units" (critiqued in Aristotle Metaphysics M–N) with Philolaus’s more refined Limit/Unlimited ontology or the later discovery of irrational magnitudes (√2).',
    argueAndTeachPlaybook:
      'Link Pythagoras directly to Plato: without Pythagorean Limit/Unlimited and musical proportion, Plato’s geometric Forms and Timaeus physics make little historical sense.',
    linkedConceptIds: ['milesian-apeiron-archai', 'platonic-cave-good', 'plato-sophist-greatest-kinds'],
    linkedSuiteIds: ['metaphysics', 'aesthetics', 'logic'],
    primarySource: 'Philolaus DK 44 B1–6; Aristotle, Metaphysics A.5 (985b23–986b8)',
    recallAnchor: 'Ionian stuff asks "out of what?"; Pythagoreans ask "by what ratio and limit?"',
  },
  {
    id: 'heraclitean-logos-opposites',
    name: 'Heraclitean Logos & Unity of Opposites',
    tier: 'Intermediate',
    subfield: 'presocratics-eleatics',
    definition:
      'Heraclitus’s doctrine that constant cosmic flux and apparent strife between opposites are held in balanced, rational unity by an objective law (Logos) symbolized by living cosmic fire.',
    intuitiveAnalogy:
      'A bow or lyre produces tension and music solely because frame and string pull fiercely in opposite directions at once.',
    mechanism:
      'Heraclitus attacks both popular superstition and polymathy for missing the hidden Logos ("the road up and the road down are one and the same"). Flux is NOT chaos: sea-water is simultaneously pure for fish and lethal for humans, and river-waters must continually flow precisely so the *same* river can exist.',
    nuanceAndEdgeCases:
      'Plato’s Cratylus caricatures Heracliteans as denying stable names altogether ("stepping into a river not even once"), whereas Heraclitus’s genuine fragments emphasize lawful measure (metra) and stability *through* controlled exchange.',
    argueAndTeachPlaybook:
      'Refute the "everything is meaningless chaos" cliché by quoting B12 and B51: without lawful Logos and balanced opposition, there would be no cosmos at all.',
    linkedConceptIds: ['arche-being-becoming', 'milesian-apeiron-archai', 'eleatic-esti-semantics'],
    linkedSuiteIds: ['metaphysics', 'philosophical-schools', 'indian-philosophy'],
    primarySource: 'Heraclitus, DK 22 B1, B12, B30, B50, B51, B60',
    recallAnchor: 'Flux + Logos + Opposites in tension = dynamic stability (the strung bow), not chaos.',
  },
  {
    id: 'zeno-eleatic-paradoxes',
    name: 'Zeno’s Dialectical Paradoxes of Plurality & Motion',
    tier: 'Intermediate',
    subfield: 'presocratics-eleatics',
    definition:
      'Zeno of Elea’s indirect reductio arguments defending Parmenidean monism by showing that common-sense assumptions of spatial plurality and physical motion generate internal contradictions.',
    intuitiveAnalogy:
      'Before reaching the door, you must cross half the room, then half the remainder, then half of that—turning a short walk into an endless infinite checklist.',
    mechanism:
      'In the Dichotomy and Achilles, Zeno exploits infinite spatial divisibility: either completing infinitely many sub-tasks in finite time looks paradoxical or Achilles never catches the tortoise’s vacated positions. In the Arrow, treating time as composed of static dimensionless instants renders a flying arrow motionless at each "now." In the Stadium, relative velocities make half the time equal to double the time.',
    nuanceAndEdgeCases:
      'Infinite geometric series (1/2 + 1/4 + ... = 1) resolve the *arithmetic* sum, yet leave intact Zeno’s deeper *philosophical* challenge (later sharpened by Aristotle’s potential vs. actual infinite and modern supertasks) about whether space/time are infinitely divisible continua or discrete atoms.',
    argueAndTeachPlaybook:
      'Warn against thinking calculus alone "solved Zeno": ask whether an infinite sequence of physical acts can be traversed one by one (supertask), forcing Aristotle’s distinction between potential and actual infinity.',
    linkedConceptIds: ['eleatic-esti-semantics', 'arche-being-becoming', 'aristotle-four-causes-teleology'],
    linkedSuiteIds: ['metaphysics', 'logic', 'philosophy-of-science'],
    primarySource: 'Zeno DK 29 A25–28, B1–3; Aristotle, Physics VI.2, VI.9 (239b5–240a18)',
    recallAnchor: 'Zeno defends Parmenides negatively: assuming plurality/motion breeds supertasks and frozen instants.',
  },
  {
    id: 'pluralist-synthesis-empedocles-anaxagoras',
    name: 'Post-Eleatic Pluralism: Empedocles & Anaxagoras',
    tier: 'Advanced',
    subfield: 'presocratics-eleatics',
    definition:
      'Systematic pluralist models obeying Parmenides’s rule against absolute coming-into-being and perishing by grounding observable change in the mixing and separating of eternal, qualitatively fixed roots or seeds.',
    intuitiveAnalogy:
      'A painter creates endless portraits without creating new paint out of nothing simply by recombining eternal primary pigments on a canvas.',
    mechanism:
      'Empedocles posits four ungenerated, indestructible roots (earth, water, air, fire) cycled between cosmic unity and separation by two opposing forces, Love (Philia) and Strife (Neikos). Anaxagoras goes further: since flesh cannot come from non-flesh, "in everything there is a portion of everything" (seeds/homoiomere), differentiated by predominance and set spinning by pure, unmixed Cosmic Mind (Nous).',
    nuanceAndEdgeCases:
      'Unlike Democritus’s purely quantitative geometric atoms + void, both Empedocles and Anaxagoras deny empty void and preserve irreducible qualitative natures inside basic elements—which is why Aristotle calls Anaxagoras’s Nous promising yet disappointedly mechanical in Plato’s Phaedo.',
    argueAndTeachPlaybook:
      'Frame Empedocles, Anaxagoras, and Democritus as three distinct "Eleatic compliance strategies": every post-Parmenidean physicist concedes nothing comes from nothing, differing only on what the changeless ultimate units are.',
    linkedConceptIds: ['arche-being-becoming', 'eleatic-esti-semantics', 'milesian-apeiron-archai'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science'],
    primarySource: 'Empedocles DK 31 B8–17; Anaxagoras DK 59 B1, B4, B11–12',
    recallAnchor: 'No ex nihilo birth: Empedocles mixes 4 roots (Love/Strife); Anaxagoras separates infinite seeds via unmixed Nous.',
  },
  {
    id: 'eleatic-esti-semantics',
    name: 'Parmenidean "Esti": Existential, Veridical & Predicational Monism',
    tier: 'Expert',
    subfield: 'presocratics-eleatics',
    definition:
      'The modern scholarly debate over what Parmenides’s subjectless Greek verb "esti" ("[it] is") means in Fragment B2—splitting numerical monists (Owen) from predicational monists (Mourelatos, Curd).',
    intuitiveAnalogy:
      'Compare "Only one gold coin exists in the universe" (numerical monism) with "Whatever counts as genuine gold must be 100% pure gold, unmixed with lead or non-gold" (predicational monism).',
    mechanism:
      'G. E. L. Owen reads "esti" existentially, making Parmenides argue that anything speakable must exist, leaving only one numeric globe-like Being. Charles Kahn stresses the veridical ("is true/real") sense. Alexander Mourelatos and Patricia Curd read "esti" speculatively-predicationally ("to be F is to be wholly the nature of F"): any real entity must be unified, ungenerated, and immutable in its essence—explaining why later pluralists accepted Parmenides’s rules while keeping many basic entities.',
    nuanceAndEdgeCases:
      'Even on the predicational reading, Parmenides’s B8 signs (ungenerated, indivisible, motionless, complete like a well-rounded sphere) still devastate naive sensory dualism of Light and Night in the Doxa section.',
    argueAndTeachPlaybook:
      'When teaching Pre-Socratics, ask why Anaxagoras and Empedocles didn’t think they had to refute Parmenides: Curd’s predicational monism instantly illuminates the historical continuity.',
    linkedConceptIds: ['arche-being-becoming', 'zeno-eleatic-paradoxes', 'plato-sophist-greatest-kinds'],
    linkedSuiteIds: ['metaphysics', 'logic'],
    primarySource: 'Parmenides DK 28 B2, B6, B8; Plato, Sophist 241d–245e',
    recallAnchor: 'Owen: one numeric Being; Curd: predicational purity (each real thing is wholly and changelessly what it is).',
  },

  // ============== 2. CLASSICAL ATHENS: PLATO & ARISTOTLE (6) ==============
  {
    id: 'socratic-elenchus-aporia',
    name: 'Socratic Elenchus, Priority of Definition & Intellectualism',
    tier: 'Basic',
    subfield: 'plato-aristotle',
    definition:
      'Socrates’s cross-examination method (elenchus) testing whether an interlocutor’s beliefs are mutually consistent, rooted in the Principle of the Priority of Definition and the thesis that virtue is knowledge.',
    intuitiveAnalogy:
      'Like a master builder testing load-bearing walls with a plumb line until shaky structures collapse into honest perplexity (aporia), clearing ground for solid foundations.',
    mechanism:
      'In early dialogues (Euthyphro, Laches, Charmides), Socrates asks "What is F?" (rejecting mere examples like prosecuting one’s father for piety), elicits a universal definition, tests it against deeply held moral premises, and exposes contradiction. Combined with Socratic intellectualism ("no one errs willingly"), moral failure stems from ignorance of the true good rather than brute irrational passion.',
    nuanceAndEdgeCases:
      'Gregory Vlastos’s "Problem of the Elenchus": strictly speaking, exposing inconsistency among {p, q, r} shows only that *at least one* premise is false, not specifically that p (the definition) is false—unless Socrates assumes true moral premises reside implicitly in every respondent.',
    argueAndTeachPlaybook:
      'Contrast Socrates’s early aporetic ignorance with Plato’s middle-dialogue shift in Meno and Republic: Plato splits the soul into three parts specifically to explain *akrasia* (acting against known good), breaking with pure Socratic intellectualism.',
    linkedConceptIds: ['platonic-cave-good', 'aristotle-ethics-phronesis-akrasia', 'platonic-aristotelian-ousia'],
    linkedSuiteIds: ['ethics', 'epistemology'],
    primarySource: 'Plato, Euthyphro 5d–11b, Apology 21b–23b, Protagoras 352b–358d, Meno 71b–86c',
    recallAnchor: 'Elenchus exposes inconsistency -> Aporia clears false conceit -> Priority of Definition ("what is F?" before "is F teachable?").',
  },
  {
    id: 'platonic-cave-good',
    name: 'Plato’s Sun, Divided Line & Cave: Epistemic & Moral Ascent',
    tier: 'Basic',
    subfield: 'plato-aristotle',
    definition:
      'Plato’s linked Republic VI–VII metaphors illustrating how education turns the soul from shadow-bound opinion (doxa) toward knowledge of Forms illuminated by the unhypothetical Form of the Good.',
    intuitiveAnalogy:
      'Just as the physical sun makes objects visible AND sustains organic life, the Form of the Good bestows both intelligibility (truth) and real being upon the Forms.',
    mechanism:
      'The Divided Line grades reality and cognition proportionally: eikasia (images) and pistis (sensibles) within opinion; dianoia (mathematics relying on diagrams and untested hypotheses) and noēsis (dialectic questioning hypotheses up to the first principle, the Good). The Cave dramatizes this conversion (periagōgē) politically: freed prisoners must descend back into darkness to govern justly.',
    nuanceAndEdgeCases:
      'Plato explicitly states in Republic 509b that the Form of the Good is "beyond being in dignity and power" (epekeina tēs ousias)—an extraordinary claim later seized upon by Plotinus as scriptural warrant for the transcendent One.',
    argueAndTeachPlaybook:
      'Correct the misconception that the Cave is merely "sensory skepticism like Descartes’s Demon": the Cave is about *cultural-political illusion* (puppeteers casting shadows of normative concepts) cured by mathematical-dialectical conversion.',
    linkedConceptIds: ['platonic-aristotelian-ousia', 'socratic-elenchus-aporia', 'plotinus-henology-emanation'],
    linkedSuiteIds: ['epistemology', 'political-philosophy', 'ethics'],
    primarySource: 'Plato, Republic VI–VII (507a–521b)',
    recallAnchor: 'Sun (Good = source of truth + being) -> Line (eikasia/pistis/dianoia/noēsis) -> Cave (moral-political ascent & return).',
  },
  {
    id: 'plato-sophist-greatest-kinds',
    name: 'Plato’s Late Dialectic: Symplokē Eidōn & Greatest Kinds',
    tier: 'Advanced',
    subfield: 'plato-aristotle',
    definition:
      'Plato’s mature metaphysical repair in the Sophist resolving Parmenides’s ban on speaking about "what is not" by redefining non-being not as absolute nothingness, but as relational Difference (Otherness).',
    intuitiveAnalogy:
      '"Theaetetus is not flying" does not invoke a ghostly realm of Non-Existence; it simply states that the predicate "flying" is *different from* all things Theaetetus currently does.',
    mechanism:
      'To defeat the Sophist who hides behind Parmenides ("falsehood is impossible because you cannot speak what-is-not"), Plato’s Eleatic Stranger commits "parricide" against Father Parmenides. Selecting five Greatest Kinds (megista genē)—Being, Motion, Rest, Sameness, Difference—he proves forms selectively interweave (symplokē): Motion *is not* Rest because it partakes of Difference, yet Motion *is* because it partakes of Being. False statement ("Theaetetus flies") says of Theaetetus something *different* from what-is about him.',
    nuanceAndEdgeCases:
      'Notice the semantic sophistication: Plato separates the "is" of identity ("Motion is not Sameness") from the "is" of predication/participation ("Motion is the same as itself by partaking in Sameness"), anticipating modern logical distinctions.',
    argueAndTeachPlaybook:
      'Show advanced students that Plato did NOT blindly stick to Republic V’s static Forms after his own Parmenides critique: Sophist shows him revolutionizing ontology and philosophy of language.',
    linkedConceptIds: ['eleatic-esti-semantics', 'platonic-aristotelian-ousia', 'frege-anti-psychologism-context'],
    linkedSuiteIds: ['metaphysics', 'logic'],
    primarySource: 'Plato, Sophist 237a–264b',
    recallAnchor: 'Parricide of Parmenides: "What-is-not" ≠ Absolute Nothingness; it is Relational Difference among interwoven Forms.',
  },
  {
    id: 'aristotle-four-causes-teleology',
    name: 'Aristotelian Four Causes, Chance & Immanent Teleology',
    tier: 'Basic',
    subfield: 'plato-aristotle',
    definition:
      'Aristotle’s fourfold explanatory framework (material, formal, efficient, final causes) explaining natural substances and artifacts, anchored by immanent natural teleology without requiring a deliberate cosmic designer.',
    intuitiveAnalogy:
      'An acorn grows into an oak—not a cactus or puddle—not because a brain inside the acorn plans ahead, but because its internal formal-final nature organizes development toward mature flourishing.',
    mechanism:
      'Physics II distinguishes four irreducibly distinct "becauses" (aitiai), uniting formal, efficient, and final causes in biological reproduction ("a human begets a human"). Chance (tychē, among deliberating agents) and spontaneity (automaton, in nature) are strictly *incidental* intersections of teleological lines (e.g., meeting a debtor while going to buy olive oil), never primal cosmic forces.',
    nuanceAndEdgeCases:
      'Aristotle expressly rejects Empedocles’s quasi-Darwinian "accidental teeth survival" argument (Physics II.8) not because he believes nature is consciously planning, but because regular biological structure ("always or for the most part") cannot be explained by sheer coincidence.',
    argueAndTeachPlaybook:
      'Remind readers that Aristotelian final causes (teloi) are *immanent* natural ends (the healthy functioning of an organism), NOT external divine blueprints like Plato’s Timaeus Demiurge.',
    linkedConceptIds: ['platonic-aristotelian-ousia', 'pluralist-synthesis-empedocles-anaxagoras', 'bacon-idols-induction'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science'],
    primarySource: 'Aristotle, Physics II.3–9 (194b16–200b8); Parts of Animals I.1',
    recallAnchor: '4 Causes (Material/Formal/Efficient/Final); chance is strictly parasitic on normal teleological regularity.',
  },
  {
    id: 'aristotle-posterior-analytics-episteme',
    name: 'Aristotle’s Demonstrative Epistēmē & Nous of First Principles',
    tier: 'Advanced',
    subfield: 'plato-aristotle',
    definition:
      'Aristotle’s account of scientific knowledge (epistēmē) as deductive demonstration (apodeixis) from necessary, immediate, explanatory first principles (archai)—and how we grasp those indemonstrable starting points via induction (epagōgē) and intellect (nous).',
    intuitiveAnalogy:
      'You know why thunder happens not merely by hearing noise, but by proving noise in clouds arises necessarily from fire quenching—linking the empirical fact through its middle causal term.',
    mechanism:
      'In Posterior Analytics I.2, demonstration requires premises that are true, primary, immediate, better known than, prior to, and explanatory of the conclusion (solving the Agrippan threat of infinite regress or circularity). In II.19, Aristotle explains how first principles themselves are acquired without innate Platonic recollection: sense-perception (aisthēsis) -> memory -> experience (empeiria) -> universal grasp via induction (epagōgē) stabilized by nous.',
    nuanceAndEdgeCases:
      'Epistēmē requires grasping the *reason why* (to dioti), not merely *that* (to hoti) something holds: "planets do not twinkle because they are near" gives an explanatory demonstration, whereas "planets are near because they do not twinkle" only gives a symptom.',
    argueAndTeachPlaybook:
      'Highlight Posterior Analytics II.19 as Aristotle’s subtle synthesis of empiricism and rationalism: perception supplies the sensory particulars, yet non-discursive nous grasps the necessary universal essence.',
    linkedConceptIds: ['socratic-elenchus-aporia', 'platonic-aristotelian-ousia', 'pyrrhonian-skepticism-tropes'],
    linkedSuiteIds: ['epistemology', 'logic', 'philosophy-of-science'],
    primarySource: 'Aristotle, Posterior Analytics I.1–4, I.13, II.19 (71a1–73b25, 99b15–100b17)',
    recallAnchor: 'Epistēmē = causal demonstration (to dioti); First principles come not by demonstration but perception -> empeiria -> nous.',
  },
  {
    id: 'aristotle-ethics-phronesis-akrasia',
    name: 'Eudaimonia, Hexis, Phronēsis & the Problem of Akrasia',
    tier: 'Intermediate',
    subfield: 'plato-aristotle',
    definition:
      'Aristotle’s Nicomachean Ethics architecture: human flourishing (eudaimonia) as soul-activity in accordance with virtue, acquired via habituated character states (hexeis), guided by practical wisdom (phronēsis), and tested by weakness of will (akrasia).',
    intuitiveAnalogy:
      'Becoming brave or just works like mastering a cello—not memorizing music theory or repeating robotic motions, but training discerning judgment and emotional taste until acting well becomes second nature.',
    mechanism:
      'Moral virtue (ēthikē aretē) is a state of character concerned with choice, lying in a rational mean relative to us as the practically wise person (phronimos) determines. Against Plato’s detached Form of the Good and Socrates’s denial of akrasia, Aristotle analyzes weak-willed action in Book VII via the practical syllogism: appetite clouds minor particular premises ("this cake is sweet"), preventing active deployment of known universal rules.',
    nuanceAndEdgeCases:
      'Aristotle’s "Doctrine of the Mean" is NOT mechanical moderation: there is no "moderate amount" of murder or adultery, and generosity means giving the right amount to the right person for the right end—sometimes a very large sum.',
    argueAndTeachPlaybook:
      'Emphasize the reciprocity of virtues (NE VI.13): you cannot have true phronēsis without moral character, nor full moral virtue without phronēsis—refuting cleverness (deinotēs) masquerading as wisdom.',
    linkedConceptIds: ['socratic-elenchus-aporia', 'aristotle-four-causes-teleology', 'stoic-oikeiosis-assent'],
    linkedSuiteIds: ['ethics', 'axiology', 'political-philosophy'],
    primarySource: 'Aristotle, Nicomachean Ethics I.7, II.6, VI.5, VI.13, VII.3',
    recallAnchor: 'Virtue = habituated hexis hitting the phronimos’s mean; akrasia happens when appetite eclipses the minor premise.',
  },

  // ============== 3. HELLENISTIC THOUGHT & NEOPLATONISM (6) ==============
  {
    id: 'epicurean-atomism-tetrapharmakos',
    name: 'Epicurean Clinamen, Canonics & Ataraxia',
    tier: 'Basic',
    subfield: 'hellenistic-neoplatonism',
    definition:
      'Epicurus’s therapeutic philosophical system grounding tranquil, pain-free living (ataraxia and aponia) in Democritean atomism modified by an indeterministic atomic swerve (clinamen), empirical canonics, and the Fourfold Cure (Tetrapharmakos).',
    intuitiveAnalogy:
      'A serene walled garden where understanding physics cures nightmares: once you know thunder is colliding clouds rather than angry gods, and death is simply zero sensation, anxiety evaporates.',
    mechanism:
      'Epicurean Canonics grounds knowledge in unmistakable sensations (aisthēseis), pre-conceptions (prolēpseis), and feelings of pleasure/pain. To preserve human agency against Democritean fatalism and allow downward-falling atoms to collide in infinite void, Epicurus and Lucretius posit a minuscule uncaused atomic swerve (clinamen) at no fixed place or time.',
    nuanceAndEdgeCases:
      'Epicurean "hedonism" is radically austere, NOT decadent: the ceiling of pleasure is the *absence* of bodily pain (aponia) and mental anxiety (ataraxia)—achieved best by bread, water, philosophical friendship, and limiting desires to natural and necessary ones.',
    argueAndTeachPlaybook:
      'Expose the word-distortion of "epicurean gourmet": true Epicureans shunned luxury banquets precisely because extravagant desires breed future frustration and anxiety.',
    linkedConceptIds: ['arche-being-becoming', 'stoic-pneuma-katalepsis', 'pyrrhonian-skepticism-tropes'],
    linkedSuiteIds: ['ethics', 'philosophical-schools', 'metaphysics'],
    primarySource: 'Epicurus, Letter to Menoeceus, Principal Doctrines I–IV; Lucretius, De Rerum Natura II.216–293, III.830–977',
    recallAnchor: 'Clinamen saves freedom + collisions; Tetrapharmakos removes fear of gods, death, pain, and unobtainable pleasure.',
  },
  {
    id: 'stoic-pneuma-katalepsis',
    name: 'Stoic Materialist Pneuma, Lekta & Kataleptic Impressions',
    tier: 'Intermediate',
    subfield: 'hellenistic-neoplatonism',
    definition:
      'The Early and Middle Stoa’s physical-semantic-epistemic framework: an all-pervasive active material breath (pneuma) ordering bodies, incorporeal propositional meanings (lekta), and self-certifying cognitive impressions (kataleptikē phantasia).',
    intuitiveAnalogy:
      'A living organism permeated by warm nervous energy: everything real and causally active is physical (even the soul and virtues), while linguistic meanings hover as incorporeal "sayables" (lekta) attached to vocal sounds.',
    mechanism:
      'Against Platonic incorporeals, Stoics hold only bodies can act or be acted upon, classifying merely four incorporeals: void, place, time, and lekta (the propositions true/false in Chrysippus’s propositional logic). Epistemically, Zeno’s open hand (impression) -> curled fingers (assent) -> closed fist (comprehension/katalepsis) -> gripped fist (scientific knowledge) anchors virtue in indubitable cognitive impressions.',
    nuanceAndEdgeCases:
      'Chrysippus’s propositional logic pioneered truth-functional connectives ("If p then q; p; therefore q") and analyzed future-contingent fate without laziness via "co-fated" events and the cylinder-rolling analogy (external trigger vs. internal nature).',
    argueAndTeachPlaybook:
      'Never describe Stoics as Platonic mind-body dualists: the Stoic God/Logos/Soul is *corporeal* dynamic pneuma, making Stoicism a subtle vitalist materialism.',
    linkedConceptIds: ['stoic-oikeiosis-assent', 'epicurean-atomism-tetrapharmakos', 'pyrrhonian-skepticism-tropes'],
    linkedSuiteIds: ['logic', 'epistemology', 'philosophical-schools'],
    primarySource: 'Sextus Empiricus M VII.248, VIII.11–12; Cicero, De Fato 39–43 & Academica II.77, II.145',
    recallAnchor: 'Only bodies act (pneuma); meanings/time/void/place are incorporeal (lekta); katalepsis bridges world to sage.',
  },
  {
    id: 'stoic-oikeiosis-assent',
    name: 'Stoic Prohairesis, Synkatathesis & Oikeiōsis',
    tier: 'Intermediate',
    subfield: 'hellenistic-neoplatonism',
    definition:
      'The Stoic psychology of moral agency: passions (pathē) are false evaluative judgments rather than irrational lower parts of the soul, so freedom resides in rational assent (synkatathesis) and cosmic kinship (oikeiōsis).',
    intuitiveAnalogy:
      'A sudden thunderclap may startle even the Stoic sage (involuntary propatheia, turning pale), yet only an adult rational agent decides whether to assent to the added judgment "Something terrible is happening to me."',
    mechanism:
      'Rejecting Plato’s tripartite soul, Chrysippus and Epictetus argue the commanding faculty (hēgemonikon) chooses whether to grant assent (synkatathesis) to evaluative impressions; moral choice (prohairesis) lies strictly within our power (eph’ hēmin). Meanwhile, Hierocles’s concentric circles of oikeiōsis ("appropriation") expand natural self-care outward to family, fellow citizens, and cosmopolitan humanity.',
    nuanceAndEdgeCases:
      'Stoics distinguish "indifferents" (adiaphora: health, wealth, life) from the sole good (virtue), yet still recognize *preferred indifferents* (proēgmena: health over sickness) as natural targets of rational selection—saving Stoicism from cynical paralysis.',
    argueAndTeachPlaybook:
      'Dispel the myth that Stoics "suppress feelings in a split mind": for Chrysippus, anger and grief *are* mistaken rational judgments; correct the judgment and the destructive passion dissolves.',
    linkedConceptIds: ['stoic-pneuma-katalepsis', 'aristotle-ethics-phronesis-akrasia', 'rationalist-substance-debate'],
    linkedSuiteIds: ['ethics', 'philosophical-schools', 'philosophy-of-mind'],
    primarySource: 'Epictetus, Enchiridion 1, 5 & Discourses I.1; Cicero, De Finibus III.16–22, III.62–68; Stobaeus (Hierocles)',
    recallAnchor: 'Impression -> Assent (eph’ hēmin) -> Emotion is judgment; Hierocles pulls outer circles inward via oikeiōsis.',
  },
  {
    id: 'pyrrhonian-skepticism-tropes',
    name: 'Pyrrhonian Epochē, Isostheneia & Agrippa’s Five Modes',
    tier: 'Advanced',
    subfield: 'hellenistic-neoplatonism',
    definition:
      'Sextus Empiricus’s mature Pyrrhonian Skepticism: pitting equally persuasive opposing arguments against each other (isostheneia) to induce suspension of judgment (epochē), which unexpectedly yields tranquility (ataraxia).',
    intuitiveAnalogy:
      'Like Apelles the painter throwing his sponge at the canvas in frustration and accidentally achieving the exact sea-foam effect he failed to paint deliberately.',
    mechanism:
      'Unlike "negative dogmatist" Academic Skeptics who assert nothing can be known, Pyrrhonists merely report how things *appear* right now (phainomena) without affirming underlying reality. Against any philosophical claim, Agrippa’s Five Modes—Dispute, Relativity, Infinite Regress, Arbitrary Hypothesis, and Circularity—leave dogmatists trapped in an inescapable trilemma (the later Agrippan Trilemma).',
    nuanceAndEdgeCases:
      'How can Pyrrhonists live without beliefs (apraxia objection)? Sextus replies Pyrrhonists follow a fourfold non-dogmatic observance of everyday life: natural sensory guidance, bodily impulses, inherited customs/laws, and instruction in crafts—without metaphysical assent.',
    argueAndTeachPlaybook:
      'Draw the razor-sharp line between Carneades/Arcesilaus (Academic probabilism/denying knowledge) and Sextus Empiricus (Pyrrhonian non-assertion even about whether knowledge is impossible).',
    linkedConceptIds: ['stoic-pneuma-katalepsis', 'aristotle-posterior-analytics-episteme', 'descartes-methodic-doubt-cogito'],
    linkedSuiteIds: ['epistemology', 'philosophical-schools', 'logic'],
    primarySource: 'Sextus Empiricus, Outlines of Pyrrhonism (PH) I.1–35, I.164–177, I.226–235',
    recallAnchor: 'Opposing reasons (isostheneia) -> Suspension (epochē) -> Quietude (ataraxia); Agrippa’s modes trap every dogmatist.',
  },
  {
    id: 'plotinus-henology-emanation',
    name: 'Plotinus’s Henology: The One, Nous, Soul & Contemplation',
    tier: 'Advanced',
    subfield: 'hellenistic-neoplatonism',
    definition:
      'Plotinus’s metaphysics of radical unity (henology), deriving reality downward by eternal non-diminishing emanation from the transcendent One (to Hen) into Intellect (Nous) and Soul (Psychē), matched by the soul’s inward contemplative ascent.',
    intuitiveAnalogy:
      'A spring overflowing without running dry, or sunlight radiating outward until at the farthest edge it fades into sheer shadow—evil/matter as sheer privation of light.',
    mechanism:
      'Because "to be" is to be determinate and unified, everything complex depends on something simpler—halting at the absolute, simple, ineffable One beyond Being and self-thinking (citing Plato’s Parmenides First Hypothesis and Republic 509b). Intellect (Nous) arises as the One’s overflow turns back in contemplation, differentiating into unified Platonic Forms; World-Soul and individual souls generate temporal nature through attenuated contemplation (theōria).',
    nuanceAndEdgeCases:
      'Plotinus famously broke with later Neoplatonists (Iamblichus, Proclus) by claiming an *undescended part* of the human soul forever remains anchored in Nous—making contemplative union (henōsis) accessible through pure philosophical purification without temple theurgy.',
    argueAndTeachPlaybook:
      'Clarify that Plotinian "emanation" is NOT pantheistic spilling or temporal physical leakage: the One remains utterly undiminished and transcendent while constituting all finite realities.',
    linkedConceptIds: ['platonic-cave-good', 'proclus-remaining-procession-return', 'augustine-illumination-evil'],
    linkedSuiteIds: ['metaphysics', 'indian-philosophy', 'aesthetics'],
    primarySource: 'Plotinus, Enneads I.6, III.8, V.1, V.2, VI.9',
    recallAnchor: 'Henology precedes ontology: One -> Nous (Forms) -> Soul -> Matter (privation); return is contemplative inwardness.',
  },
  {
    id: 'proclus-remaining-procession-return',
    name: 'Proclus’s Triadic Causation: Monē, Proodos & Epistrophē',
    tier: 'Expert',
    subfield: 'hellenistic-neoplatonism',
    definition:
      'Proclus’s axiomatized Neoplatonic architecture in the Elements of Theology, formalizing Plotinian emanation into a Euclidean sequence of propositions governed by the triad Remaining, Procession, and Reversion.',
    intuitiveAnalogy:
      'A royal seal stamps wax (procession) while remaining intact (remaining), and the wax image is intelligible only by referring back to the original seal’s pattern (reversion).',
    mechanism:
      'Every productive cause remains in itself (monē), proceeds to a lesser product via likeness (proodos), and converts that product back toward its cause as its good (epistrophē). To bridge the gap between the utterly simple One and Intellect’s plurality without violating unity, Proclus introduces divine Henads (super-essential unities) and prioritizes higher, simpler causes (Principle of Causal Priority: higher causes penetrate further down even into lifeless matter).',
    nuanceAndEdgeCases:
      'Translated into Arabic via the Liber de Causis (long mistaken for Aristotle) and absorbed by Pseudo-Dionysius, Proclus’s "all things in all things, but in each appropriately" silently shaped Aquinas’s metaphysics of participation.',
    argueAndTeachPlaybook:
      'Show graduate-level students how Proclus’s Elements of Theology is the hidden structural backbone linking late Greek paganism to Islamic Falsafa and Latin Scholasticism.',
    linkedConceptIds: ['plotinus-henology-emanation', 'avicenna-floating-man-essence', 'medieval-scholastic-triad'],
    linkedSuiteIds: ['metaphysics', 'logic'],
    primarySource: 'Proclus, The Elements of Theology §§1–39, §§56–65, §§103, §§113–125',
    recallAnchor: 'Every effect remains in its cause, proceeds from it, and reverts upon it (monē–proodos–epistrophē).',
  },

  // ============== 4. MEDIEVAL ARABIC, JEWISH & LATIN SCHOLASTICISM (6) ==============
  {
    id: 'augustine-illumination-evil',
    name: 'Augustine’s Cogito, Divine Illumination & Evil as Privation',
    tier: 'Basic',
    subfield: 'medieval-scholasticism',
    definition:
      'Augustine of Hippo’s Christian-Neoplatonic synthesis: refuting Academic skepticism via "Si fallor, sum," grounding eternal truths in divine illumination of the intellect, and solving the problem of evil via privatio boni and free will.',
    intuitiveAnalogy:
      'Blindness is not an independent evil substance injected into the eye; it is the sheer *absence* (privation) of sight that ought to be there—just as rust corrupts good iron rather than existing alone.',
    mechanism:
      'Anticipating Descartes by twelve centuries, Augustine argues "Even if I am mistaken, I am" (Si fallor, sum) in City of God XI.26 and On Free Choice of the Will II. Because mutable minds cannot manufacture immutable mathematical and normative truths, eternal wisdom illuminates them directly in the inner teacher (Christ/Truth). Against Manichaean dualism, evil has no substantial nature—only privation of good (privatio boni) and perverse turning of free will away from higher immutable goods toward mutable lower ones.',
    nuanceAndEdgeCases:
      'Unlike Descartes’s Solitary Cogito used to build mechanistic physics, Augustine’s "If I am deceived, I exist" aims to turn the soul inward and upward to eternal immutable Truth.',
    argueAndTeachPlaybook:
      'Compare Augustine’s Si fallor, sum directly with Descartes’s Cogito (Arnauld pointed out the parallel to Descartes in the Fourth Objections!) to reveal deep medieval-modern continuity.',
    linkedConceptIds: ['plotinus-henology-emanation', 'descartes-methodic-doubt-cogito', 'abelard-nominalism-status'],
    linkedSuiteIds: ['epistemology', 'metaphysics', 'ethics'],
    primarySource: 'Augustine, City of God XI.26; Confessions VII.12 & XI; De Libero Arbitrio II; De Magistro',
    recallAnchor: 'Si fallor, sum; eternal truths require inner divine illumination; evil is privatio boni, not a rival substance.',
  },
  {
    id: 'avicenna-floating-man-essence',
    name: 'Avicenna’s Necessary Existent, Essence-Existence & Floating Man',
    tier: 'Intermediate',
    subfield: 'medieval-scholasticism',
    definition:
      'Ibn Sīnā’s (Avicenna’s) modal ontology distinguishing essence (māhiyya) from existence (wujūd) and Necessary Being from Contingent Being, paired with his Floating Man thought experiment demonstrating immediate, non-sensory self-awareness.',
    intuitiveAnalogy:
      'Think of knowing precisely what a phoenix or heptagon *is* without having any clue whether one *exists* outside your blueprint—existence must arrive from outside the blueprint, except in One Being whose very essence is to exist.',
    mechanism:
      'In the Ilāhiyyāt, any contingent aggregate cannot account for its own actual existence without terminating in the Necessary Existent in itself (Wājib al-Wujūd), whose essence simply is existence and whose causal emanation is eternally necessary. In De Anima I.1, imagine a fully adult human created instantaneously floating in void with limbs separated and eyes veiled: lacking all sensory input of body, they still immediately affirm their own self-existence—proving the rational soul is distinct from bodily awareness.',
    nuanceAndEdgeCases:
      'Note carefully: Avicenna’s Floating Man is NOT a strict deductive proof of substance dualism like Descartes’s Meditation VI, but a phenomenological pointer ("tanbīh") awakening awareness that primary self-cognition is non-bodily.',
    argueAndTeachPlaybook:
      'Trace Avicenna’s monumental footprint: Aquinas’s De Ente et Essentia imports Avicenna’s essence/existence distinction almost verbatim, while Descartes’s self-awareness without bodily senses echoes the Floating Man.',
    linkedConceptIds: ['proclus-remaining-procession-return', 'ghazali-averroes-causation', 'medieval-scholastic-triad'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-mind', 'consciousness-studies'],
    primarySource: 'Ibn Sīnā (Avicenna), al-Shifāʾ: Ilāhiyyāt I.5–7, VIII.1 & Kitāb al-Nafs (De Anima) I.1, V.7',
    recallAnchor: 'Essence ≠ Existence in contingents; Necessary Existent bridges modal contingency; Floating Man knows self sans body.',
  },
  {
    id: 'ghazali-averroes-causation',
    name: 'Al-Ghazālī’s Causal Skepticism vs. Averroes’s Refutation',
    tier: 'Advanced',
    subfield: 'medieval-scholasticism',
    definition:
      'The classic 11th–12th-century Islamic philosophical showdown: Al-Ghazālī’s demolition of Avicennian necessary natural causation in the Tahāfut al-Falāsifa (Cotton & Fire) versus Ibn Rushd’s (Averroes’s) Aristotelico-naturalist defense in Tahāfut al-Tahāfut.',
    intuitiveAnalogy:
      'Watching cotton turn to ash whenever touched by fire proves only "with fire" (concurrent sequence), never "by fire" (logical necessity)—just as a blind person gaining sight might assume colors existed only when eyelids opened.',
    mechanism:
      'In Discussion XVII of the Incoherence of the Philosophers, Al-Ghazālī argues that no necessary logical connection binds fire and burning: observation shows conjunction (iqtirān), not efficacy, freeing divine omnipotence for miracles and making God the sole real cause (Ashʿarite occasionalism). Averroes fires back in Tahāfut al-Tahāfut: stripping things of intrinsic causal natures destroys distinct essences, renders "fire" a meaningless label, and makes rational science and knowledge of God impossible.',
    nuanceAndEdgeCases:
      'Al-Ghazālī did NOT reject logic or mathematics—he praised demonstrative logic as religiously indispensable—and even in Discussion XVII offers two options: direct divine creation of burning without fire’s causal necessity, or stable natural dispositions God can exceptionally suspend.',
    argueAndTeachPlaybook:
      'Pair Al-Ghazālī Discussion XVII directly with Malebranche and Hume’s Enquiry IV–VII: centuries before Edinburgh, Baghdad and Córdoba waged the deepest debate over causal necessity.',
    linkedConceptIds: ['avicenna-floating-man-essence', 'malebranche-occasionalism-vision', 'empiricist-trajectory'],
    linkedSuiteIds: ['metaphysics', 'epistemology', 'philosophy-of-science'],
    primarySource: 'Al-Ghazālī, Tahāfut al-Falāsifa XVII; Averroes, Tahāfut al-Tahāfut XVII & Faṣl al-Maqāl',
    recallAnchor: 'Ghazālī: observation shows "with fire," not "by fire"; Averroes: denying causal natures destroys intelligibility.',
  },
  {
    id: 'maimonides-negative-theology',
    name: 'Maimonides’s Apophatic Theology & Radical Homonymy',
    tier: 'Advanced',
    subfield: 'medieval-scholasticism',
    definition:
      'Moses Maimonides’s strict negative theology in The Guide for the Perplexed, holding that positive attributes applied to God are utterly equivocal (homonymous) and that authentic knowledge of God proceeds solely via negations.',
    intuitiveAnalogy:
      'Learning what a mysterious locked ship is *not*—not rock, not plant, not animal, not built of wood—sharpens your intellectual precision without adding bogus composite traits inside its indivisible essence.',
    mechanism:
      'Driven by uncompromising divine simplicity (tawḥīd), Maimonides argues (Guide I.50–60) that attributing distinct essential qualities ("wise," "powerful," "living") to God implies composition or accidental plurality. Hence terms shared by God and creatures are pure homonyms (sharing only a sound, like the constellation Dog and a barking animal)—leaving us only "attributes of action" (what God produces in nature) and "attributes of negation" (denying privations like ignorance or weakness).',
    nuanceAndEdgeCases:
      'Aquinas explicitly cites "Rabbi Moses" (Maimonides) in Summa Theologiae I, q. 13, a. 2–5 and REJECTS pure equivocity—arguing it would collapse all religious language into agnostic silence—replacing it with proportional *analogy* (which Scotus later rejects in turn for *univocity*).',
    argueAndTeachPlaybook:
      'Map the three-way medieval spectrum of divine predication: Maimonides (equivocity/negation) vs. Aquinas (analogy) vs. Scotus (univocity).',
    linkedConceptIds: ['medieval-scholastic-triad', 'avicenna-floating-man-essence', 'plotinus-henology-emanation'],
    linkedSuiteIds: ['metaphysics', 'epistemology', 'logic'],
    primarySource: 'Moses Maimonides, The Guide for the Perplexed I.50–60, II.13–25; Aquinas, ST I, q. 13',
    recallAnchor: 'Maimonides: divine attributes are sheer negations or action-effects; Aquinas softens equivocity into analogy.',
  },
  {
    id: 'abelard-nominalism-status',
    name: 'Peter Abelard’s Status Theory & Linguistic Nominalism',
    tier: 'Expert',
    subfield: 'medieval-scholasticism',
    definition:
      'Peter Abelard’s 12th-century refutation of William of Champeaux’s ultra-realism and Roscelin’s vocalism, explaining universal predication through shared semantic "status" (ways of being) rather than shared metaphysical "things" (res).',
    intuitiveAnalogy:
      'Two soldiers sharing the *status* of "being a citizen" do not share an invisible third ghostly body stretched between them; they agree in *how* they stand.',
    mechanism:
      'In Logica "Ingredientibus," Abelard dismantles material-essence realism ("if Socrates and a donkey share the same animal essence, then Socrates and the donkey are numerically one rational-and-irrational beast!") and indifference realism. Resisting mere physical-sound nominalism (flatus vocis), Abelard argues universality belongs solely to meaningful words (sermones/nomina): "human" applies truthfully to Socrates and Plato because both share the *status* ("being human")—which is NOT a thing (res), preventing Platonist regress while preserving objective science.',
    nuanceAndEdgeCases:
      'Abelard’s sharp distinction between *things* (res) and *states of affairs / dicta* (what propositions express: "Socrates’s running" as neither substance nor accident) makes him a startling forerunner of modern philosophy of language.',
    argueAndTeachPlaybook:
      'Show that medieval nominalism began with rigorous semantic-logical puzzle-solving in 1120s Paris (Abelard), two centuries before William of Ockham’s Razor.',
    linkedConceptIds: ['medieval-scholastic-triad', 'scholastic-modal-semantics-suppositio', 'plato-sophist-greatest-kinds'],
    linkedSuiteIds: ['metaphysics', 'logic'],
    primarySource: 'Peter Abelard, Logica "Ingredientibus" (Glosses on Porphyry) & Dialectica',
    recallAnchor: 'Abelard rejects universal "things" (res); common predication rests on a non-thing semantic *status* ("being human").',
  },
  {
    id: 'scholastic-modal-semantics-suppositio',
    name: 'Terminist Supposition Theory & Scotus’s Synchronic Contingency',
    tier: 'Expert',
    subfield: 'medieval-scholasticism',
    definition:
      'Late medieval breakthroughs combining terminist semantics (Ockham/Buridan’s theory of supposition distinguishing reference modes in context) with Duns Scotus’s modal revolution replacing Aristotle’s statistical modality with synchronic contingency.',
    intuitiveAnalogy:
      'Saying "I could be sitting rather than standing *at this exact noon instant*" (synchronic contingency across alternative possible states of affairs) breaks decisively with Aristotle’s rule that whatever currently exists is momentarily necessary.',
    mechanism:
      'Ockham’s Summa Logicae deploys supposition (personal, simple, material) and mental language (oratio mentalis) to preserve logic without real universals. Simultaneously, Scotus rejects Aristotle’s "when X exists, X necessarily exists" (necessity of the present) and statistical time-bound modality: a created will possesses simultaneous real power for opposites *at the very instant* of choosing, grounding modern possible-worlds contingency.',
    nuanceAndEdgeCases:
      'Notice the deep connection to Early Analytic philosophy: Ockham’s mental-language analysis and exponential truth-conditions anticipate Frege/Russell semantic decomposition, while Scotus’s synchronic contingency directly prefigures Leibniz’s possible worlds.',
    argueAndTeachPlaybook:
      'Debunk the myth that modal possible worlds were invented in 1960: Duns Scotus built synchronic modal contingency out of divine freedom in Oxford around 1300.',
    linkedConceptIds: ['medieval-scholastic-triad', 'abelard-nominalism-status', 'leibniz-psr-complete-concept'],
    linkedSuiteIds: ['logic', 'metaphysics'],
    primarySource: 'William of Ockham, Summa Logicae I.63–72; John Duns Scotus, Lectura I, d. 39 & Ordinatio I, d. 38–39',
    recallAnchor: 'Supposition tracks context-reference without Platonic Forms; Scotus’s synchronic contingency births simultaneous alternative worlds.',
  },

  // ============== 5. EARLY MODERN RATIONALISM & EMPIRICISM (6) ==============
  {
    id: 'bacon-idols-induction',
    name: 'Francis Bacon’s Idols of the Mind & Eliminative Induction',
    tier: 'Basic',
    subfield: 'early-modern',
    definition:
      'Bacon’s programmatic replacement of Aristotelian syllogistic deduction and naive enumeration with disciplined natural history, systematic diagnosis of cognitive biases (Idols), and eliminative induction via Tables of Presence, Absence, and Degrees.',
    intuitiveAnalogy:
      'Rather than declaring "all observed swans are white" or guessing at nature’s essence (the Spider), or blindly piling up isolated facts (the Ant), the true scientist acts like the Bee—digesting gathered empirical observations into structured law.',
    mechanism:
      'In Novum Organum I, Bacon warns four Idols (Tribe, Cave, Marketplace, Theater) corrupt judgment. Book II introduces Tables of Essence/Presence (things with heat), Absence in Proximity (boiling vs. cold moonlight), and Degrees to *eliminate* false candidate forms—finding that heat’s "form" is an expansive, constrained motion of small particles—coupled with Crucial Instances (instantiae crucis) deciding between competing hypotheses.',
    nuanceAndEdgeCases:
      'Bacon’s rejection of *final causes* inside physics ("like a virgin consecrated to God, bears no fruit") applies to natural explanation, NOT ethics/theology; nor is Baconian induction crude blind data-gathering—it uses active experimentation ("vexing nature") and refutation.',
    argueAndTeachPlaybook:
      'Rescue Bacon from the Popperian caricature of "naive enumerative inductivism": Bacon explicitly mocks induction by simple enumeration as childish and pioneers systematic elimination.',
    linkedConceptIds: ['aristotle-four-causes-teleology', 'hobbes-mechanistic-nominalism', 'empiricist-trajectory'],
    linkedSuiteIds: ['philosophy-of-science', 'epistemology'],
    primarySource: 'Francis Bacon, Novum Organum (1620), I.38–68, I.95, I.105, II.10–20, II.36',
    recallAnchor: 'Purge 4 Idols -> Bee synthesis -> Eliminate false causes via Presence/Absence/Degrees tables & Crucial Instances.',
  },
  {
    id: 'hobbes-mechanistic-nominalism',
    name: 'Hobbesian Mechanistic Materialism & Computational Reason',
    tier: 'Basic',
    subfield: 'early-modern',
    definition:
      'Thomas Hobbes’s uncompromising mechanical corporealism in Leviathan and De Corpore: nothing exists in the universe except bodies in local motion, while reasoning itself is a linguistic computation ("reckoning of consequences") of conventional names.',
    intuitiveAnalogy:
      'Truth and falsity live inside human sentences like tally marks in an accountant’s ledger—never inside silent rocks or Platonic realms.',
    mechanism:
      'Against Cartesian immaterial souls and Scholastic "incorporeal substances" (which Hobbes mocks as contradictory nonsense like "round quadrangle"), Hobbes analyzes sensation as pressure/motion transmitted to the brain, imagination as "decaying sense," and reason as adding and subtracting general names ("body + animated + rational = man"). Universals are strictly linguistic labels.',
    nuanceAndEdgeCases:
      'Hobbes’s hyper-conventionalist claim in De Corpore and Leviathan Ch. 4 that truth depends strictly on arbitrary definitions ("truth consisteth in the right ordering of names") provoked Leibniz’s sharp objection: if truth were purely arbitrary word-stipulation, two different definitions couldn’t express the same geometric truth!',
    argueAndTeachPlaybook:
      'Connect Leviathan Part I directly to cognitive science and AI: Hobbes’s "reason is nothing but reckoning" is the 1651 ancestor of computationalism.',
    linkedConceptIds: ['bacon-idols-induction', 'descartes-methodic-doubt-cogito', 'rationalist-substance-debate'],
    linkedSuiteIds: ['political-philosophy', 'philosophy-of-mind', 'philosophy-of-ai'],
    primarySource: 'Thomas Hobbes, Leviathan (1651) Chs. 1–5, 34, 46; Third Set of Objections to Descartes; De Corpore I.3',
    recallAnchor: 'Bodies in motion + nominalist computation ("reason is reckoning"); "incorporeal substance" is self-contradictory.',
  },
  {
    id: 'descartes-methodic-doubt-cogito',
    name: 'Cartesian Methodic Doubt, Cogito & Representational Ideas',
    tier: 'Intermediate',
    subfield: 'early-modern',
    definition:
      'Descartes’s epistemic demolition-and-reconstruction project in the Meditations: deploying three escalating waves of skepticism (senses, dreaming, Evil Demon) to unearth the indubitable Archimedean point ("I think, therefore I am") and rebuild physics via innate clear and distinct ideas.',
    intuitiveAnalogy:
      'To rebuild a shaky house, don’t patch cracks room by room—demolish down to bedrock (the Cogito), test every building material by a single light (clear and distinct perception), and verify the architect (non-deceiving God).',
    mechanism:
      'Notice the structure: the Cogito is NOT a deductive syllogism ("Whatever thinks exists; I think; therefore I exist"—which would presuppose a major premise vulnerable to the Demon), but a self-verifying performative intuition ("I am, I exist" is necessarily true *whenever* I conceive it). From the Cogito, Descartes extracts the truth-rule, distinguishes formal vs. objective reality in Meditation III to prove God, traces error to finite human will outstripping finite intellect in Meditation IV, and proves external material bodies in Meditation VI.',
    nuanceAndEdgeCases:
      'Don’t miss Meditation VI’s subtle dualism: Descartes insists mind and body are *really distinct* (capable of separate existence by God), yet in life I am NOT merely "lodged in my body like a pilot in a ship," forming a substantial union producing pain, hunger, and sensory confusion.',
    argueAndTeachPlaybook:
      'Always emphasize why Descartes introduces the *Evil Demon* even after the Dream Argument: dreams threaten empirical physics, yet simple arithmetic (2+3=5) survives dreams—only an all-powerful Deceiver shakes mathematics.',
    linkedConceptIds: ['augustine-illumination-evil', 'rationalist-substance-debate', 'malebranche-occasionalism-vision'],
    linkedSuiteIds: ['epistemology', 'metaphysics', 'philosophy-of-mind'],
    primarySource: 'René Descartes, Meditations on First Philosophy I–VI; Discourse on the Method IV; Principles I.7–10',
    recallAnchor: '3 waves (senses -> dream -> demon) -> performative Cogito -> objective-reality God proof -> will exceeds intellect (error).',
  },
  {
    id: 'malebranche-occasionalism-vision',
    name: 'Malebranche’s Occasionalism & Vision in God',
    tier: 'Advanced',
    subfield: 'early-modern',
    definition:
      'Nicolas Malebranche’s radical Augustinian-Cartesian metaphysics claiming no finite creature—neither body nor mind—possesses genuine causal power, and that human minds perceive universal intelligible extension directly inside God’s mind ("Vision in God").',
    intuitiveAnalogy:
      'Just as flipping a wall switch sends no physical push from your fingertip into the light filament, finite bodies and minds merely signal the divine power grid—only God actually connects every cause to its effect.',
    mechanism:
      'Malebranche drives two arguments for occasionalism: (1) Necessary Connection—a true cause is one between which and its effect the mind perceives a necessary link; we see *no* necessary connection between colliding billiard balls or willing an arm to move and muscles contracting, only between an omnipotent God’s will and its effect; (2) Continuous Creation—conservation is re-creation at every instant, leaving zero causal gap for creatures to act independently. Epistemically, finite minds do not manufacture eternal triangles; we see "intelligible extension" in God.',
    nuanceAndEdgeCases:
      'Malebranche is the crucial unacknowledged bridge from Descartes to David Hume: Hume explicitly read Malebranche’s critique of necessary causal connections in bodies and simply dropped Malebranche’s theological rescue!',
    argueAndTeachPlaybook:
      'Astound seminar audiences by reading Malebranche Search After Truth VI.2.3 next to Hume’s Enquiry VII: Hume’s celebrated "no impression of causal power between billiard balls" is pure secularized Malebranche.',
    linkedConceptIds: ['ghazali-averroes-causation', 'descartes-methodic-doubt-cogito', 'empiricist-trajectory'],
    linkedSuiteIds: ['metaphysics', 'epistemology'],
    primarySource: 'Nicolas Malebranche, The Search After Truth (1674) III.2.6, VI.2.3 & Dialogues on Metaphysics VII',
    recallAnchor: 'Necessary causal link holds only with omnipotent will (Occasionalism); universal truths live in God (Vision in God).',
  },
  {
    id: 'leibniz-psr-complete-concept',
    name: 'Leibniz’s PSR, Complete Concepts & Best Possible World',
    tier: 'Advanced',
    subfield: 'early-modern',
    definition:
      'G. W. Leibniz’s rationalist system grounded in two Great Principles—Contradiction (necessary truths) and Sufficient Reason (contingent truths)—from which he derives Complete Individual Concepts, the Identity of Indiscernibles, relational space/time, and Theodicy.',
    intuitiveAnalogy:
      'Every individual soul is like a cosmic musical score already containing every note it will ever play; God surveys infinitely many complete scores ("possible worlds") and actualizes the one maximizing harmony and richness per simple law.',
    mechanism:
      'In Discourse on Metaphysics §§8–13, a true predication always has the predicate contained within the subject’s Complete Individual Concept (praedicatum inest subiecto). Against Newton’s absolute space and time (Clarke Correspondence), Leibniz wields PSR and Identity of Indiscernibles: absolute space would leave God with no reason to put the entire universe here vs. shifted three feet east—proving space and time are purely relational orders of coexistence and succession.',
    nuanceAndEdgeCases:
      'Leibniz’s "Best of All Possible Worlds" does NOT mean every isolated event looks pleasant or that evil doesn’t exist: it is an optimization problem balancing *richness of phenomena* with *simplicity of laws* across the whole cosmic tapestry.',
    argueAndTeachPlaybook:
      'Contrast Leibniz’s two great principles in the Clarke letters: PSR + PII demolish Newtonian container-space long before Einsteinian relativity.',
    linkedConceptIds: ['rationalist-substance-debate', 'scholastic-modal-semantics-suppositio', 'kant-transcendental-aesthetic-categories'],
    linkedSuiteIds: ['metaphysics', 'logic', 'axiology'],
    primarySource: 'G. W. Leibniz, Discourse on Metaphysics §§8–13; Monadology §§31–37, §§53–55; Leibniz–Clarke Correspondence III–V',
    recallAnchor: 'PSR + Contradiction -> Complete Concept + Relational Space/Time + Optimal Balance of Simplicity and Richness.',
  },
  {
    id: 'reid-common-sense-realism',
    name: 'Thomas Reid’s Critique of the Way of Ideas & Direct Realism',
    tier: 'Expert',
    subfield: 'early-modern',
    definition:
      'Thomas Reid’s Scottish Common Sense dismantling of the "Theory of Ideas" shared by Descartes, Locke, Berkeley, and Hume, defending direct perception of external objects, active agent causation, and first principles of common sense.',
    intuitiveAnalogy:
      'When you touch a cold stone table, the sensation in your finger is NOT a miniature mental photograph of the table you have to decode; it is a natural sign that immediately triggers a direct conception and belief in the hard, cold table itself.',
    mechanism:
      'Reid diagnoses the root infection producing Berkeley’s immaterialism and Hume’s total skepticism: the unexamined hypothesis that the immediate objects of mind are *mental ideas* rather than external things. Splitting raw *sensation* (purely subjective feeling with no object distinct from the act) from *perception* (immediate conception + irresistible belief in an external object), Reid defends direct realism and argues Hume’s radical epistemic skepticism arbitrates inconsistently—trusting consciousness/reason while distrusting equally primary faculties of perception and memory.',
    nuanceAndEdgeCases:
      'Far from anti-intellectual "appeal to gut prejudice," Reid’s Common Sense is a foundationalist epistemology of basic, self-evident, practically inescapable cognitive faculties—directly anticipating G. E. Moore and Wittgenstein’s On Certainty.',
    argueAndTeachPlaybook:
      'Present Reid as the razor-sharp 18th-century critic who proved Hume wasn’t an anomaly—Hume simply pushed Descartes and Locke’s shared representational premise ("ideas") to its logical reductio.',
    linkedConceptIds: ['empiricist-trajectory', 'moore-refutation-idealism-common-sense', 'kant-transcendental-idealism'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-mind', 'philosophical-schools'],
    primarySource: 'Thomas Reid, An Inquiry into the Human Mind (1764) Chs. 5–6; Essays on the Intellectual Powers of Man (1785) II.14, VI.4–5',
    recallAnchor: 'Drop the "Idea" middleman: sensation (sign) triggers immediate perception (belief in object) without mental veil.',
  },

  // ============== 6. KANT & GERMAN IDEALISM (6) ==============
  {
    id: 'kant-transcendental-aesthetic-categories',
    name: 'Kant’s Pure Forms of Intuition & the Deductions',
    tier: 'Intermediate',
    subfield: 'kant-german-idealism',
    definition:
      'Kant’s two-part justification of universal empirical objectivity: space and time as pure a priori forms of human sensibility (Transcendental Aesthetic) and the twelve pure Categories deduced from logical forms of judgment to unify experience (Metaphysical & Transcendental Deductions).',
    intuitiveAnalogy:
      'Wearing permanently curved blue-tinted lenses doesn’t just tint light after arrival; for Kant, space and time and causal rules are the *format* in which any coherent object can appear to us at all—making geometry and physics universally valid for appearances while invisible for things-in-themselves.',
    mechanism:
      'In the Aesthetic, Kant argues space and time are not Newton’s absolute containers nor Leibniz’s empirical abstractions from relations, because we cannot represent the *absence* of space even while thinking away all objects, and singular infinite space underwrites synthetic a priori geometry. In the Analytic, the Metaphysical Deduction derives 12 Categories (Quantity, Quality, Relation, Modality) from the Table of Judgments, while the B-Deduction proves any manifold combinable under the "I think" of apperception must stand under the Categories.',
    nuanceAndEdgeCases:
      'In his Prolegomena (§§14–22), Kant distinguishes subjective "judgments of perception" ("when the sun shines on the stone, it grows warm") from objective "judgments of experience" ("the sun warms the stone"), which require applying the category of Cause-Effect.',
    argueAndTeachPlaybook:
      'Correct the rookie mistake that Kant thinks space and time are "subjective hallucinations": they are *empirically real* (objectively valid for all physical science) and *transcendentally ideal* (nothing apart from conditions of human sensibility).',
    linkedConceptIds: ['kant-transcendental-idealism', 'leibniz-psr-complete-concept', 'kant-schematism-analogies'],
    linkedSuiteIds: ['epistemology', 'metaphysics'],
    primarySource: 'Immanuel Kant, Critique of Pure Reason A19–49 / B33–73, A64–130 / B89–169; Prolegomena §§14–26',
    recallAnchor: 'Aesthetic: Space/Time = pure intuitions (geometry); Analytic: 12 Categories under "I think" turn impressions into objective nature.',
  },
  {
    id: 'kant-schematism-analogies',
    name: 'Kant’s Schematism, Analogies of Experience & Refutation of Idealism',
    tier: 'Expert',
    subfield: 'kant-german-idealism',
    definition:
      'The concrete operational bridge of Kant’s Analytic of Principles: the productive imagination generates transcendental temporal Schemata enabling Categories to govern empirical time-determination across Substance, Causality, and Community, plus the B-edition proof that inner self-consciousness depends on outer spatial permanence.',
    intuitiveAnalogy:
      'A judge’s abstract legal code (Categories) cannot touch messy street facts (Sensory Intuitions) without an interpretive rulebook (Temporal Schemata) translating "substance" into "persisting across time" and "cause" into "irreversible rule-governed succession."',
    mechanism:
      'Because pure intellectual Categories and empirical intuitions are utterly heterogeneous, Schematism mediates via Time (the formal condition of all inner and outer appearances). The Three Analogies establish synthetic a priori rules of objective time: (1) Substance persists across all change (conservation); (2) Causality fixes irreversible objective event-order (ship moving downstream vs. stationary house); (3) Mutual causal interaction secures objective simultaneity. The B-Refutation of Idealism turns Descartes upside down: inner temporal awareness requires permanent outer spatial objects.',
    nuanceAndEdgeCases:
      'Never confuse a *schema* with a sensory *image*: an image of a triangle is always acute, right, or obtuse; the *schema* of a triangle is the general procedural rule in imagination capable of generating any triangle.',
    argueAndTeachPlaybook:
      'Use the Ship vs. House example (Second Analogy) alongside the B-Refutation to prove Kant is the fiercest *antidote* to Berkeleyan and Cartesian inner-theater skepticism.',
    linkedConceptIds: ['kant-transcendental-idealism', 'kant-transcendental-aesthetic-categories', 'fichte-tathandlung-self-positing'],
    linkedSuiteIds: ['epistemology', 'metaphysics', 'philosophy-of-science'],
    primarySource: 'Immanuel Kant, Critique of Pure Reason A137–218 / B176–265 & B274–279',
    recallAnchor: 'Schematism = Time-rules; 1st Analogy = persistence; 2nd = irreversible causal rule; B-Refutation = inner time needs outer space.',
  },
  {
    id: 'kant-practical-freedom-teleology',
    name: 'Kant’s Moral Autonomy, Fact of Reason & Reflective Judgment',
    tier: 'Advanced',
    subfield: 'kant-german-idealism',
    definition:
      'Kant’s practical and aesthetic architecture uniting human freedom with nature: moral law as self-legislated autonomy (Categorical Imperative), consciousness of the moral law as the "Fact of Reason" guaranteeing practical freedom, and Critique of Judgment’s reflective teleology bridging the gulf between deterministic nature and free morality.',
    intuitiveAnalogy:
      'In theoretical cognition, reason obeys nature’s deterministic script; in moral action, autonomous reason writes its own universal law—and in beauty and living organisms, nature acts *as if* hospitable to our rational ends.',
    mechanism:
      'In the Groundwork and Second Critique, genuine moral worth flows solely from acting from duty out of respect for universalizable law (treating rational humanity always as an end, never merely as a means—Kingdom of Ends). Because theoretical reason cannot prove freedom (Third Antinomy), practical reason discovers the Moral Law immediately as a "Fact of Reason," from which freedom follows ("ought implies can"), along with practical postulates of God and immortality to render the Highest Good achievable. The Third Critique introduces *reflective* judgment (finding universals for given particulars), uniting disinterested aesthetic beauty and organic purposiveness "without a purpose."',
    nuanceAndEdgeCases:
      'Teleological judgment of organisms in Critique of Judgment is strictly *regulative* ("heuristic as-if" for human inquiry), never *constitutive* knowledge of divine blueprints—saving biological inquiry without violating Newtonian mechanism.',
    argueAndTeachPlaybook:
      'Remind students why Kant wrote *three* Critiques: the Third Critique was explicitly designed to suture the frightening split between the First Critique’s mechanistic natural world and the Second Critique’s free moral agent.',
    linkedConceptIds: ['kant-transcendental-idealism', 'schelling-nature-identity-philosophy', 'hegel-dialectical-science-logic'],
    linkedSuiteIds: ['ethics', 'aesthetics', 'axiology'],
    primarySource: 'Immanuel Kant, Groundwork (Ak 4:393–445); Critique of Practical Reason (Ak 5:29–48, 122–134); Critique of Judgment §§1–9, §§61–78',
    recallAnchor: 'Autonomy = self-given universal law; Fact of Reason -> Freedom; Third Critique bridges mechanism and freedom via regulative purposiveness.',
  },
  {
    id: 'fichte-tathandlung-self-positing',
    name: 'Fichte’s Wissenschaftslehre: Self-Positing I (Tathandlung) & Anstoss',
    tier: 'Expert',
    subfield: 'kant-german-idealism',
    definition:
      'J. G. Fichte’s radical transformation of Kantianism after Reinhold and Maimon’s critiques of the thing-in-itself: grounding all theoretical and practical philosophy in the pure Ego’s primordial self-positing deed (Tathandlung) and its encounter with a practical check (Anstoss).',
    intuitiveAnalogy:
      'Trying to prove how self-awareness begins by treating the "I" as an ordinary object watched in a mirror triggers an infinite regress ("who is watching the mirror?"); the "I" must immediately posit itself in action.',
    mechanism:
      'Acknowledging that an unexperienced Kantian Ding an sich acting causally on us violates Kant’s own ban on applying Categories beyond experience, Fichte abolishes the external thing-in-itself. His 1794 Wissenschaftslehre opens with three principles: (1) The I posits itself absolutely (Tathandlung); (2) The I counter-posits the Not-I; (3) Inside the divisible I, a divisible I and divisible Not-I mutually limit one another. Why does the infinite I feel constrained by an objective world? Because of an inexplicable practical "check" (Anstoss) inviting free ethical striving.',
    nuanceAndEdgeCases:
      'Fichte is NOT a solipsist claiming "my private mind invented Mount Everest": the "absolute I" is the pre-individual transcendental ground of rationality, and in Foundations of Natural Right Fichte proves individual self-consciousness arises *only* through mutual summons (Aufforderung) by another free being!',
    argueAndTeachPlaybook:
      'Highlight Fichte’s "Aufforderung" (summons by another person) as the direct origin of Hegel’s struggle for mutual recognition in the Phenomenology.',
    linkedConceptIds: ['kant-schematism-analogies', 'schelling-nature-identity-philosophy', 'hegel-dialectical-science-logic'],
    linkedSuiteIds: ['metaphysics', 'epistemology', 'social-philosophy'],
    primarySource: 'J. G. Fichte, Science of Knowledge (1794) §§1–4; Foundations of Natural Right (1796) §3',
    recallAnchor: 'Drop Thing-in-Itself -> Tathandlung (I posits I) -> Not-I limitation -> Anstoss & intersubjective Summons.',
  },
  {
    id: 'schelling-nature-identity-philosophy',
    name: 'Schelling’s Naturphilosophie & Absolute Identity',
    tier: 'Advanced',
    subfield: 'kant-german-idealism',
    definition:
      'F. W. J. Schelling’s dual complementary system—Philosophy of Nature and Transcendental Idealism—culminating in his Identity Philosophy (Identitätsphilosophie) and Freedom essay, treating Nature as "slumbering Spirit" and Spirit as "visible Nature."',
    intuitiveAnalogy:
      'Rather than forcing dead mechanical bricks to manufacture mind or forcing a lone ego to swallow stars and oceans, imagine one dynamic cosmic electricity polarized symmetrically into objective Nature and subjective Intelligence.',
    mechanism:
      'Critiquing Fichte for degrading nature into a mere inert obstacle ("Not-I") for human moral striving, Schelling gives Nature autonomous productive dynamism (Naturphilosophie): nature is self-organizing productivity (natura naturans) ascending through magnetic, chemical, and organic potencies toward conscious self-reflection. In System of Transcendental Idealism (1800), art becomes the supreme organon reconciling conscious freedom and unconscious nature. In 1801–1809, Absolute Reason is the point of indifference between subject and object, culminating in his 1809 Freedom essay distinguishing the *ground* of existence from *existence* itself.',
    nuanceAndEdgeCases:
      'Hegel’s famous Preface jibe about "the night in which all cows are black" targeted Schelling’s 1801 Absolute Indifference—which directly catalyzed the historic break between the two former Tübingen roommates.',
    argueAndTeachPlaybook:
      'Frame Schelling as the thinker who reintroduced Spinoza’s living Natura naturans and Kant’s Third Critique organicism inside post-Fichtean idealism.',
    linkedConceptIds: ['fichte-tathandlung-self-positing', 'kant-practical-freedom-teleology', 'hegel-dialectical-science-logic'],
    linkedSuiteIds: ['metaphysics', 'aesthetics', 'philosophy-of-science'],
    primarySource: 'F. W. J. Schelling, Ideas for a Philosophy of Nature (1797); System of Transcendental Idealism (1800); Philosophical Investigations into the Essence of Human Freedom (1809)',
    recallAnchor: 'Nature is visible Spirit, Spirit is invisible Nature; art crowns the 1800 System before Hegel’s dialectical rupture.',
  },
  {
    id: 'hegel-dialectical-science-logic',
    name: 'Hegel’s Immanent Critique, Science of Logic & Sittlichkeit',
    tier: 'Expert',
    subfield: 'kant-german-idealism',
    definition:
      'G. W. F. Hegel’s mature speculative philosophy: immanent dialectical self-critique overcoming static oppositions of Understanding (Verstand), unfolding pure thought-determinations from Being-Nothing-Becoming to the Idea (Science of Logic) and concrete historical freedom (Sittlichkeit).',
    intuitiveAnalogy:
      'Rather than imposing an external ruler on thought, Hegel’s dialectic acts like a botanical seed growing into bud, blossom, and fruit—each stage refuting the previous one’s claim to finality while preserving its truth.',
    mechanism:
      'In Phenomenology of Spirit, Hegel tests consciousness’s own truth-criteria immanently (Sense-Certainty -> Perception -> Force/Understanding -> Self-Consciousness/Recognition -> Reason -> Spirit). In Science of Logic, pure indeterminacy ("Being") proves empty and identical with "Nothing," whose restless passage yields "Becoming" and determinate Dasein—moving through Essence (ground, appearance, actuality) to Concept (Subjectivity, Objectivity, Idea). In Philosophy of Right, abstract Right and solitary Moralität achieve concrete actualization inside Sittlichkeit (Family, Civil Society, State).',
    nuanceAndEdgeCases:
      'Hegel NEVER used the rigid textbook formula "thesis–antithesis–synthesis" (which comes from Fichte and popularizers like Heinrich Moritz Chalybäus): Hegel describes a self-moving rhythm of abstract understanding (Verstand), negative dialectical breakdown, and speculative positive unification (Vernunft / Aufhebung).',
    argueAndTeachPlaybook:
      'Explain "What is rational is actual, and what is actual is rational" carefully: Hegel distinguishes *Actuality* (Wirklichkeit—essential rational realization) from arbitrary contingent *existence* (Existenz), debunking the reactionary-Prussian caricature.',
    linkedConceptIds: ['fichte-tathandlung-self-positing', 'schelling-nature-identity-philosophy', 'kant-practical-freedom-teleology'],
    linkedSuiteIds: ['metaphysics', 'political-philosophy', 'logic'],
    primarySource: 'G. W. F. Hegel, Phenomenology of Spirit (1807); Science of Logic (1812–16, Intro & Ch. 1); Elements of the Philosophy of Right (1820)',
    recallAnchor: 'Immanent critique (never "thesis-antithesis-synthesis"); Being = Nothing -> Becoming; Moralität realized in Sittlichkeit.',
  },

  // ============== 7. EARLY ANALYTIC PHILOSOPHY (6) ==============
  {
    id: 'frege-anti-psychologism-context',
    name: 'Frege’s Anti-Psychologism, Context Principle & Concept/Object Split',
    tier: 'Intermediate',
    subfield: 'early-analytic',
    definition:
      'Gottlob Frege’s three foundational pillars in Begriffsschrift and Grundlagen: strictly separating objective logical content from private mental psychology, analyzing word meaning only inside sentences, and enforcing an absolute ontological gulf between saturated Objects and unsaturated Concepts.',
    intuitiveAnalogy:
      'Two astronomers observing the Moon through different telescopes form different private retinal images ("ideas"), yet they grasp the *exact same* public objective Moon and the same public Pythagorean theorem ("Third Realm" of Thoughts).',
    mechanism:
      'Frege refutes both Millian empirical pebble-arithmetic and psychologistic logic: truth is objective and timeless even if nobody thinks it. In Grundlagen §62, the Context Principle lets us fix the meaning of abstract terms ("number") by specifying truth-conditions for identity sentences ("the number of Fs = the number of Gs" via Hume’s Principle: one-to-one bijection). Linguistically, predicates are *unsaturated* functions ("( ) is mortal") yielding Truth-Values (the True or the False) when saturated by complete Objects ("Socrates").',
    nuanceAndEdgeCases:
      'Because "Concept" and "Object" belong to irreducibly distinct logical levels, Frege runs into the notorious "Concept Horse Paradox" ("The concept *horse* is not a concept," because putting "the concept horse" in grammatical subject-position saturates it into an Object!).',
    argueAndTeachPlaybook:
      'Show how Frege’s distinction between *Gedanke* (objective public Thought/sense of a sentence) and *Vorstellung* (private mental image) shattered 19th-century subjectivism and sparked both analytic philosophy and Husserlian phenomenology.',
    linkedConceptIds: ['analytic-linguistic-turn', 'frege-basic-law-russell-paradox', 'plato-sophist-greatest-kinds'],
    linkedSuiteIds: ['logic', 'epistemology', 'metaphysics'],
    primarySource: 'Gottlob Frege, Begriffsschrift (1879); The Foundations of Arithmetic (1884) Intro & §§46–68; "Function and Concept" (1891); "Concept and Object" (1892)',
    recallAnchor: 'Logic ≠ Psychology; meaning only in sentence-context; saturated Object vs. unsaturated Concept ("concept horse" paradox).',
  },
  {
    id: 'frege-basic-law-russell-paradox',
    name: 'Frege’s Basic Law V, Hume’s Principle & Russell’s Theory of Types',
    tier: 'Expert',
    subfield: 'early-analytic',
    definition:
      'The crisis and repair of Logicism: how Frege’s Basic Law V generated Russell’s Paradox (the class of all classes not members of themselves), collapsing naive class comprehension and prompting Russell’s Ramified Theory of Types.',
    intuitiveAnalogy:
      'A town rule requiring the barber to shave *all and only* men who do not shave themselves creates a logical explosion the moment you ask who shaves the barber.',
    mechanism:
      'To reduce arithmetic strictly to logic, Frege needed logical objects (extensions/classes) defined by Basic Law V (extension of F = extension of G iff ∀x(Fx ↔ Gx)). In June 1902, Russell pointed out that letting F be "x is an extension not belonging to itself" yields R ∈ R iff R ∉ R. Russell and Whitehead’s Principia Mathematica (1910) blocks self-referential paradoxes via the Vicious Circle Principle and Ramified Type Theory (separating individuals, first-order functions, second-order functions, and orders of quantification—requiring the controversial Axiom of Reducibility).',
    nuanceAndEdgeCases:
      'Modern "Neo-Fregeans" (Crispin Wright, Bob Hale) proved Frege’s Theorem: *without* inconsistent Basic Law V, Peano’s axioms of arithmetic *still* follow consistently from second-order logic plus **Hume’s Principle** (Number of Fs = Number of Gs iff Fs and Gs are equinumerous)!',
    argueAndTeachPlaybook:
      'Teach Russell’s Paradox alongside Frege’s near-miss rescue (Hume’s Principle): Frege had all the deductive machinery for arithmetic intact *except* for Basic Law V’s unrestricted class abstraction.',
    linkedConceptIds: ['frege-anti-psychologism-context', 'russell-acquaintance-descriptions', 'analytic-linguistic-turn'],
    linkedSuiteIds: ['logic', 'metaphysics', 'philosophy-of-science'],
    primarySource: 'Gottlob Frege, Grundgesetze der Arithmetik I–II (1893/1903, Appendix); Bertrand Russell, Letter to Frege (1902) & Principia Mathematica (1910)',
    recallAnchor: 'Basic Law V -> Russell’s Paradox (R ∈ R ↔ R ∉ R) -> Ramified Types; modern Neo-Fregeans salvage logicism via Hume’s Principle.',
  },
  {
    id: 'moore-refutation-idealism-common-sense',
    name: 'G. E. Moore’s Realism, Open Question & Common Sense',
    tier: 'Intermediate',
    subfield: 'early-analytic',
    definition:
      'G. E. Moore’s tripartite early-analytic revolt against British Hegelian Idealism and naturalistic ethics: distinguishing mental act from mind-independent object ("Refutation of Idealism"), defending non-natural moral facts (Principia Ethica), and defending ordinary certainty ("Proof of an External World").',
    intuitiveAnalogy:
      'Just as holding up two real hands proves external physical objects exist with far greater certainty than any skeptical premise could refute, seeing "blue" splits the act of *awareness* from the *color blue* itself.',
    mechanism:
      'In "The Refutation of Idealism" (1903), Moore exposes Berkeley and Bradley’s ambiguity in "esse is percipi": experience is *diaphanous*—analyzable into consciousness (shared across seeing blue and seeing green) plus its distinct object (blue), so blue is never simply a state of consciousness. In Principia Ethica (1903), Moore’s Open Question Argument argues "good" is simple and indefinable because for any natural property N ("pleasure"), "Is N really good?" remains an intelligible open question (avoiding the Naturalistic Fallacy). Later, "A Defence of Common Sense" (1925) and "Proof of an External World" (1939) invert skepticism via Moorean shifts.',
    nuanceAndEdgeCases:
      'Moore carefully grants he *knows* "Here is one hand" with certainty even when he cannot produce an analytic *theory* of how sense-data relate to physical hands—distinguishing knowing *that* from knowing *the analysis of* a proposition.',
    argueAndTeachPlaybook:
      'Show how Moore and Russell co-launched Analytic Philosophy in 1898–1903 specifically as a pluralist, direct-realist rebellion against F. H. Bradley’s Absolute Idealism.',
    linkedConceptIds: ['reid-common-sense-realism', 'russell-acquaintance-descriptions', 'wittgenstein-rule-following-family'],
    linkedSuiteIds: ['ethics', 'epistemology', 'axiology'],
    primarySource: 'G. E. Moore, "The Refutation of Idealism" (1903), Principia Ethica §§10–14 (1903), "A Defence of Common Sense" (1925), "Proof of an External World" (1939)',
    recallAnchor: 'Act ≠ Object ("Refutation of Idealism"); Open Question ("is N good?"); Moorean Shift ("here is one hand" beats skeptical premise).',
  },
  {
    id: 'russell-acquaintance-descriptions',
    name: 'Russell’s Acquaintance, Definite Descriptions & Logical Atomism',
    tier: 'Advanced',
    subfield: 'early-analytic',
    definition:
      'Bertrand Russell’s epistemic-semantic synthesis combining "Knowledge by Acquaintance vs. Knowledge by Description" with his quantifier reduction of incomplete symbols and Logical Atomism.',
    intuitiveAnalogy:
      'I know Julius Caesar only by description ("the Roman general who crossed the Rubicon"), whereas I know this immediate patch of white pain/color directly by acquaintance—and every meaningful sentence ultimately anchors in such direct acquaintance.',
    mechanism:
      'In "On Denoting" (1905), definite descriptions ("the author of Waverley") have no meaning in isolation; they disappear under quantificational translation into existence + uniqueness + predication claims, solving three puzzles: substitution into belief contexts ("George IV wished to know whether Scott was the author of Waverley"), Law of Excluded Middle for empty descriptions ("King of France"), and true negative existentials ("The golden mountain does not exist"). In Problems of Philosophy (1912), ordinary names ("Bismarck") act as disguised descriptions anchored by the Principle of Acquaintance: every proposition we understand must be wholly composed of constituents (sense-data, universals, logical constants) with which we are directly acquainted.',
    nuanceAndEdgeCases:
      'Under Russell’s strict criterion, the only genuine "logically proper names" free of descriptive disguise are bare demonstratives like "this" and "that" pointing to fleeting private sense-data!',
    argueAndTeachPlaybook:
      'Walk students through all THREE puzzles in "On Denoting" (George IV, King of France, non-existence)—not just "King of France"—to see why Russell called it the paradigm of philosophy.',
    linkedConceptIds: ['analytic-linguistic-turn', 'frege-basic-law-russell-paradox', 'wittgenstein-tractatus-picture-theory'],
    linkedSuiteIds: ['epistemology', 'logic', 'metaphysics'],
    primarySource: 'Bertrand Russell, "On Denoting" (1905); The Problems of Philosophy (1912) Ch. 5; "The Philosophy of Logical Atomism" (1918)',
    recallAnchor: 'Descriptions vanish into ∃x(Fx ∧ unique ∧ Gx); every understood claim decomposes into items of direct Acquaintance.',
  },
  {
    id: 'wittgenstein-tractatus-picture-theory',
    name: 'Early Wittgenstein’s Picture Theory, Logical Form & Saying/Showing',
    tier: 'Advanced',
    subfield: 'early-analytic',
    definition:
      'Ludwig Wittgenstein’s Tractatus Logico-Philosophicus (1921): "The world is the totality of facts, not of things"; propositions are logical pictures sharing structural form with possible atomic states of affairs, leaving logic, ethics, and the mystical strictly beyond descriptive speech.',
    intuitiveAnalogy:
      'A musical score, vinyl groove, and live sound-wave share a common mathematical projection rule (pictorial form) that lets one represent the others—yet the projection rule itself cannot be heard as an extra flute note inside the symphony.',
    mechanism:
      'Because every complex proposition is a truth-function of elementary propositions combining logically independent simple names picturing simple objects in atomic facts (Sachverhalte), genuine propositions must be bipolar (capable of being true OR false). Consequently, logical tautologies say nothing (sinnlos), while attempts to state logical form itself, ethical value, or Tractarian metaphysics fail bipolarity and are nonsensical (unsinnig)—serving as a ladder (6.54) to be climbed and thrown away.',
    nuanceAndEdgeCases:
      'Contrary to Vienna Circle misreadings, Wittgenstein insisted the *unwritten second part* of the Tractatus—ethics, the will, and what shows itself—was the *most important* point of the book, not scientific verificationism.',
    argueAndTeachPlaybook:
      'Contrast "world = totality of *facts*, not *things*" (1.1): listing "table, book, pen" fails to say whether the book is *on* or *under* the table—only structured facts determine truth.',
    linkedConceptIds: ['analytic-linguistic-turn', 'russell-acquaintance-descriptions', 'wittgenstein-rule-following-family'],
    linkedSuiteIds: ['logic', 'metaphysics', 'ethics'],
    primarySource: 'Ludwig Wittgenstein, Tractatus Logico-Philosophicus (1921), §§1–2.225, §§4.01–4.461, §§6.4–7',
    recallAnchor: 'World = facts; propositions = truth-functional pictures; tautologies = sinnlos; ethics & Tractatus = unsinnig ladder.',
  },
  {
    id: 'wittgenstein-rule-following-family',
    name: 'Late Wittgenstein’s Family Resemblance, Rule-Following & Forms of Life',
    tier: 'Expert',
    subfield: 'early-analytic',
    definition:
      'The mature Wittgenstein’s therapeutic dismantling of Tractarian logical atomism and Cartesian inner-theater privacy in Philosophical Investigations (1953), relocating meaning into public rule-governed language games embedded in human forms of life.',
    intuitiveAnalogy:
      'Asking "what is the single hidden essence behind all games?" is like peeling an artichoke leaf by leaf seeking the "real artichoke"—all you find is the overlapping family of practices.',
    mechanism:
      'Opening with Augustine’s ostensive picture of language ("every word names an object"), Wittgenstein shows words work like heterogeneous tools in a toolbox across shifting "language games" tied by family resemblance. In §§185–242 (the Rule-Following Paradox), no mental formula, table, or finite examples can *by themselves* uniquely fix how to continue "+2" past 1000 ("any course of action can be made out to accord with the rule"): rule-following is not private mental interpretation, but a customary public practice ("bedrock where my spade is turned"). This feeds directly into §243–315: a logically private sensation-language lacks an independent public check distinguishing *seems right* from *is right*.',
    nuanceAndEdgeCases:
      'Wittgenstein is NOT a crude behaviorist denying pain exists inside us ("It is not a something, but not a nothing either!" §304)—he rejects treating first-person pain expressions ("I am in pain") as inner descriptive observations inferred from private objects ("beetle in a box," §293).',
    argueAndTeachPlaybook:
      'Connect the Rule-Following Paradox (§201) directly to the Private Language Argument (§258): the Private Language Argument is an application of the Rule-Following insight to inner mental sensations.',
    linkedConceptIds: ['wittgenstein-tractatus-picture-theory', 'analytic-linguistic-turn', 'moore-refutation-idealism-common-sense'],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology', 'social-philosophy'],
    primarySource: 'Ludwig Wittgenstein, Philosophical Investigations (1953) §§1–88, §§185–202, §§243–315, §§65–67',
    recallAnchor: 'Meaning = public use in language games; Rule-following = customary practice (§202); Private Language fails independent check (§258).',
  },
];
