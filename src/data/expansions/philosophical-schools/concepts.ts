import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const SF = {
  HELLENISTIC: 'hellenistic-schools',
  RATIONALISM_EMPIRICISM: 'rationalism-empiricism',
  IDEALISM_CRITIQUE: 'idealism-critique',
  PRAGMATISM_POSITIVISM: 'pragmatism-positivism',
  EXISTENTIALISM: 'existentialism',
  STRUCTURALISM_CRITICAL: 'structuralism-critical',
  KYOTO_COMPARATIVE: 'kyoto-comparative',
} as const;

export const SUBFIELDS: SubfieldOverview[] = [
  {
    id: SF.HELLENISTIC,
    name: 'Hellenistic Schools: Stoicism, Epicureanism, Pyrrhonism & Cynicism',
    summary:
      'Post-Aristotelian therapeutic traditions—Stoicism, Epicureanism, Pyrrhonian and Academic Skepticism, and Cynicism—that treat philosophy as a medicine of the soul grounded in physics, canonics, and rational discipline of assent or desire.',
    coreTension:
      'Does tranquility (ataraxia / apatheia) require grasping a providential cosmic order and rational criterion of truth (Stoics), retreating to austere atomistic pleasure (Epicureans), defying social nomos through askēsis (Cynics), or suspending judgment across all dogmas (Pyrrhonists)?',
    whyOftenOverlooked:
      'Caricatures reduce Stoics to unfeeling robots, Epicureans to gourmet hedonists, Cynics to grumpy misfits, and Pyrrhonists to paralyzed nihilists, erasing the technical logic, physics, and epistemological debates preserved in Sextus, Cicero, Lucretius, and Diogenes Laertius.',
  },
  {
    id: SF.RATIONALISM_EMPIRICISM,
    name: 'Early Modern Rationalism & Empiricism',
    summary:
      'The seventeenth- and eighteenth-century contest over substance, innate ideas, causation, and personal identity pitting Continental Rationalists (Descartes, Spinoza, Malebranche, Leibniz) against British Empiricists (Locke, Berkeley, Hume, Mill).',
    coreTension:
      'Can pure intellect and principles like Sufficient Reason deliver substantive metaphysical truths about God, monads, and necessary causal connection, or do all non-tautological concepts trace back to sensory and reflective impressions?',
    whyOftenOverlooked:
      'Textbook binaries flatten complex continuities—forgetting Locke’s rationalist-leaning intuition of God, Leibniz’s nuanced virtual innatism in New Essays, Malebranche’s occasionalist bridge to Hume, and Mill’s radical empiricizing of logic and mathematics.',
  },
  {
    id: SF.IDEALISM_CRITIQUE,
    name: 'Critical & Absolute Idealism',
    summary:
      'From Kant’s Copernican revolution through post-Kantian German Idealism (Fichte, Schelling, Hegel) to Anglo-American Absolute Idealism (Bradley, Royce), investigating how subjectivity, freedom, nature, and history constitute intelligible reality.',
    coreTension:
      'Must reason stay bounded within phenomenal appearances while leaving things-in-themselves unknowable (Kant), or can self-positing activity (Fichte), nature-spirit identity (Schelling), and immanent historical dialectic (Hegel) overcome the subject-object gulf?',
    whyOftenOverlooked:
      'Kant is routinely misread as subjective idealism, Fichte and Schelling are treated as mere footnotes between Kant and Hegel, and Hegel is reduced to a rigid "thesis-antithesis-synthesis" formula he explicitly disavowed.',
  },
  {
    id: SF.PRAGMATISM_POSITIVISM,
    name: 'Pragmatism & Logical Positivism',
    summary:
      'Two anti-metaphysical twentieth-century movements linking meaning to practice or empirical testability: Classical and Neopragmatism (Peirce, James, Dewey, Addams, Rorty) alongside Vienna Circle Logical Empiricism (Schlick, Carnap, Neurath, Ayer).',
    coreTension:
      'Should philosophy dissolve traditional metaphysics via formal linguistic analysis and empirical verifiability (Positivism), or reconstruct inquiry as fallible, socially situated, experimental problem-solving (Pragmatism)?',
    whyOftenOverlooked:
      'Pragmatism is caricatured as cynical "whatever works" relativism—obscuring Peirce’s scholastic realism and Addams’s urban social ethics—while Logical Positivism is dismissed as naive verificationism without appreciating Carnap’s tolerance and Neurath’s coherentism.',
  },
  {
    id: SF.EXISTENTIALISM,
    name: 'Existentialism & Philosophy of Existence',
    summary:
      'Nineteenth- and twentieth-century philosophies of concrete existence, dread, freedom, genealogical critique, and absurd revolt spanning Kierkegaard, Nietzsche, Heidegger, Sartre, Beauvoir, Camus, and Gabriel Marcel.',
    coreTension:
      'If no objective metaphysical system or fixed human nature guarantees meaning, how does the situated individual confront angst, avoid bad faith or ressentiment, and enact authentic commitment or shared solidarity?',
    whyOftenOverlooked:
      'Existentialism is often treated as literary moodiness rather than rigorous ontology, conflating Kierkegaard’s Christian paradox with Sartre’s atheism, ignoring Heidegger’s anti-humanist critique of Sartre, and neglecting Marcel’s philosophy of mystery and availability.',
  },
  {
    id: SF.STRUCTURALISM_CRITICAL,
    name: 'Structuralism, Post-Structuralism & Critical Theory',
    summary:
      'French structural and post-structural decenterings of the sovereign subject (Saussure, Lévi-Strauss, Barthes, Foucault, Derrida, Deleuze) alongside Frankfurt School Critical Theory (Horkheimer, Adorno, Habermas) diagnosing modernity and domination.',
    coreTension:
      'When language, unconscious structures, disciplinary power, and instrumental reason precede and shape human subjectivity, does critique require genealogical/deconstructive destabilization (Foucault, Derrida, Deleuze, Adorno) or reconstructed communicative rationality (Habermas)?',
    whyOftenOverlooked:
      'Post-structuralism is misread as "anything-goes relativism" denying physical reality, while Critical Theory is reduced to crude economic determinism rather than immanent critique of culture, enlightenment dialectics, and discourse ethics.',
  },
  {
    id: SF.KYOTO_COMPARATIVE,
    name: 'Kyoto School & Non-Western Dialogues',
    summary:
      'Modern Japanese philosophy centered around Nishida Kitarō, Tanabe Hajime, and Nishitani Keiji—forging an unprecedented philosophical synthesis between East Asian Mahāyāna Buddhism (Zen, Pure Land, Śūnyatā) and Western traditions from Plato and Kant to Hegel, Nietzsche, and Heidegger.',
    coreTension:
      'Can Western metaphysics’s impasse between substantial Being and nihilistic non-being be overcome through "Absolute Nothingness" (Zettai Mu), predicate-logic basho, metanoetic surrender (zange), and the field of Śūnyatā?',
    whyOftenOverlooked:
      'Eurocentric canons frequently omit Kyoto School thinkers despite their deep, original technical critiques of Aristotelian substance logic, Kantian transcendental consciousness, Hegelian dialectic, and European nihilism.',
  },
];

export const addedPrimarySources: string[] = [
  'Seneca, Letters from a Stoic (Epistulae Morales ad Lucilium) & On Anger (De Ira)',
  'Diogenes Laertius, Lives of Eminent Philosophers, Books VI (Cynics), VII (Stoics), IX (Pyrrho) & X (Epicurus)',
  'Lucretius, On the Nature of Things (De Rerum Natura)',
  'Cicero, On Fate (De Fato), On Moral Ends (De Finibus), & Academica',
  'Philodemus, On Frank Criticism (Peri Parrhēsias) & On Anger (Peri Orgēs)',
  'Nicolas Malebranche, The Search After Truth (De la recherche de la vérité, 1674–1675)',
  'Gottfried Wilhelm Leibniz, Discourse on Metaphysics (1686) & New Essays on Human Understanding (1704/1765)',
  'John Stuart Mill, A System of Logic (1843) & An Examination of Sir William Hamilton’s Philosophy (1865)',
  'J.G. Fichte, Foundations of the Entire Science of Knowledge (Wissenschaftslehre, 1794) & Foundations of Natural Right (1796)',
  'F.W.J. Schelling, System of Transcendental Idealism (1800) & Philosophical Investigations into the Essence of Human Freedom (1809)',
  'F.H. Bradley, Appearance and Reality (1893) & Josiah Royce, The World and the Individual (1899–1901)',
  'Moritz Schlick, "Positivism and Realism" (1932) & Rudolf Carnap, "The Elimination of Metaphysics" (1932) & "Empiricism, Semantics, and Ontology" (1950)',
  'Otto Neurath, "Protocol Sentences" (1932) & A.J. Ayer, Language, Truth and Logic (1936)',
  'Jane Addams, Democracy and Social Ethics (1902) & Richard Rorty, Philosophy and the Mirror of Nature (1979)',
  'Friedrich Nietzsche, The Gay Science (1882/1887) & On the Genealogy of Morality (1887)',
  'Martin Heidegger, Being and Time (Sein und Zeit, 1927), Albert Camus, The Myth of Sisyphus (1942), & Gabriel Marcel, Being and Having (1935)',
  'Ferdinand de Saussure, Course in General Linguistics (1916), Claude Lévi-Strauss, The Savage Mind (1962), & Roland Barthes, Mythologies (1957)',
  'Max Horkheimer & Theodor W. Adorno, Dialectic of Enlightenment (1944/1947), Jürgen Habermas, The Theory of Communicative Action (1981), & Gilles Deleuze, Difference and Repetition (1968)',
  'Nishida Kitarō, An Inquiry into the Good (Zen no Kenkyū, 1911) & "The Logic of the Place of Nothingness and the Religious Worldview" (1945)',
  'Tanabe Hajime, Philosophy as Metanoetics (Zangedō toshite no tetsugaku, 1946) & Nishitani Keiji, Religion and Nothingness (Shūkyō to wa nanika, 1961)',
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Oikeiōsis',
    transliteration: 'οἰκείωσις',
    tradition: 'Stoicism',
    meaning:
      'Natural appropriation or affinity: an animal’s primal attachment to its own constitution that matures in rational beings into recognition of virtue as one’s true good and of all humanity as kin (Hierocles’ concentric circles).',
    source: 'Cicero, De Finibus III.16–21, III.62–68; Hierocles in Stobaeus IV.671',
    contrastTerm: 'Allotriōsis (alienation / estrangement)',
    teachingCue:
      'Contrast Stoic oikeiōsis (rational kinship rooted in nature) with Epicurean utility contracts: Stoics pull outer human circles inward toward family.',
  },
  {
    term: 'Katastēmatikē Hēdonē',
    transliteration: 'καταστηματικὴ ἡδονή',
    tradition: 'Epicureanism',
    meaning:
      'Static or equilibrium pleasure—the stable, limit-filled condition of bodily painlessness (aponia) and mental untroubledness (ataraxia) that constitutes Epicurus’s highest good.',
    source: 'Epicurus, Principal Doctrines 3, 18; Diogenes Laertius X.136',
    contrastTerm: 'Kinētikē Hēdonē (pleasure in motion / sensory stimulation)',
    teachingCue:
      'Ask students whether hunger’s painful itch being scratched beats never feeling hunger or thirst at all—katastematic equilibrium is zero turbulence, not gourmet excess.',
  },
  {
    term: 'Isostheneia',
    transliteration: 'ἰσοσθένεια',
    tradition: 'Pyrrhonian Skepticism',
    meaning:
      'Equipollence: the equal balance of persuasive force between opposing appearances or dogmatic arguments, rendering it psychologically impossible to assent to either side.',
    source: 'Sextus Empiricus, Outlines of Pyrrhonism I.8–12',
    contrastTerm: 'Phantasia Katalēptikē (Stoic cognitive impression)',
    teachingCue:
      'Emphasize that isostheneia is a balanced scale, not a logical proof that both sides are false—it explains why epoche happens passively to the inquirer.',
  },
  {
    term: 'Parrhēsia',
    transliteration: 'παρρησία',
    tradition: 'Cynicism & Epicureanism',
    meaning:
      'Candid, fearless frank speech: in Cynicism, shamelessly confronting rulers and conventions to expose hypocrisy (Diogenes before Alexander); in Philodemus’s Epicurean Garden, calibrated therapeutic admonition among friends.',
    source: 'Diogenes Laertius VI.69; Philodemus, On Frank Criticism (Peri Parrhēsias)',
    contrastTerm: 'Kolakeia (servile flattery)',
    teachingCue:
      'Show the two Hellenistic faces of parrhēsia: public shock therapy on the Athenian street (Cynics) vs. gentle clinical medicine in the Epicurean community.',
  },
  {
    term: 'Natura Naturans / Naturata',
    transliteration: 'natura naturans / natura naturata',
    tradition: 'Rationalism (Spinoza)',
    meaning:
      'Within the single infinite substance (Deus sive Natura), Natura naturans denotes God’s active eternal attributes as free immanent cause, while Natura naturata denotes the entire system of modes following from divine necessity.',
    source: 'Spinoza, Ethics Part I, Proposition 29 Scholium',
    contrastTerm: 'Transcendent Creation ex nihilo',
    teachingCue:
      'Use geometry: Natura naturans is the defining nature of a triangle; Natura naturata is all theorems (interior angles = 180°) flowing necessarily from it.',
  },
  {
    term: 'Causae Occasionales',
    transliteration: 'causae occasionales',
    tradition: 'Rationalism / Occasionalism (Malebranche)',
    meaning:
      'Occasional causes: finite bodies and minds lack real power to produce effects; a billiard ball’s impact or human volition is merely the regular occasion upon which God, the sole true efficient cause, acts by general laws.',
    source: 'Malebranche, The Search After Truth, Book VI, Part 2, Ch. 3',
    contrastTerm: 'Transeunt Finite Causation',
    teachingCue:
      'Flag Malebranche as the radical bridge between Descartes’s mind-body gap and Hume’s claim that we never observe necessary connection in physical collisions.',
  },
  {
    term: 'Petites Perceptions',
    transliteration: 'petites perceptions',
    tradition: 'Rationalism (Leibniz)',
    meaning:
      'Minute, unconscious perceptions too faint or numerous to cross into reflective awareness (apperception), yet collectively forming conscious experience (like the roar of ocean waves) and accounting for personal continuity.',
    source: 'Leibniz, New Essays on Human Understanding, Preface; Monadology §§14, 21',
    contrastTerm: 'Apperception (reflective self-conscious awareness)',
    teachingCue:
      'Distinguish perception (every monad’s expression of the universe, even in dreamless sleep) from apperception—refuting Descartes’s claim that all mental states are transparent.',
  },
  {
    term: 'Anschauung / Begriff',
    transliteration: 'Anschauung / Begriff',
    tradition: 'Critical Idealism (Kant)',
    meaning:
      'The two irreducible stems of human cognition: sensible intuition (Anschauung), which passively and immediately receives particulars in space and time, and conceptual understanding (Begriff), which spontaneously unifies representations under rules.',
    source: 'Kant, Critique of Pure Reason A19/B33, A50–51/B74–75',
    contrastTerm: 'Intellektuelle Anschauung (divine creative intellectual intuition)',
    teachingCue:
      'Anchor Kant’s A51/B75 maxim directly to these two terms: Leibniz intellectualized appearances into confused concepts; Locke sensualized concepts into faded sensations.',
  },
  {
    term: 'Tathandlung',
    transliteration: 'Tathandlung',
    tradition: 'German Idealism (Fichte)',
    meaning:
      'Deed-act or fact-act: the primordial self-positing activity of the I (Ich) that produces its own existence in the very act of acting, prior to any subject-object split.',
    source: 'Fichte, Foundations of the Entire Science of Knowledge (1794), Part I §1',
    contrastTerm: 'Tatsache (inert given fact)',
    teachingCue:
      'Translate literally as "Deed-Act": consciousness isn’t a passive rock (Tatsache) you discover; it exists only by performing itself.',
  },
  {
    term: 'Sittlichkeit',
    transliteration: 'Sittlichkeit',
    tradition: 'German Idealism (Hegel)',
    meaning:
      'Concrete ethical life: shared norms, practices, and institutions (family, civil society, constitutional state) in which subjective conscience recognizes objective freedom as its own second nature.',
    source: 'Hegel, Elements of the Philosophy of Right §§142–157; Phenomenology Ch. VI',
    contrastTerm: 'Moralität (abstract individual conscience & Kantian duty)',
    teachingCue:
      'Contrast Moralität (lone conscience asking "what ought I do?" in abstraction) with Sittlichkeit (living institutions that make actual freedom concrete).',
  },
  {
    term: 'Abduction',
    transliteration: 'retroduction / abductive inference',
    tradition: 'Pragmatism (Peirce)',
    meaning:
      'The creative, ampliative inference from a surprising observed phenomenon to an explanatory hypothesis that would render the phenomenon a matter of course—the sole logical source of new scientific ideas.',
    source: 'Peirce, Harvard Lectures on Pragmatism (1903), CP 5.171, 5.189',
    contrastTerm: 'Deduction & Enumerative Induction',
    teachingCue:
      'Teach Peirce’s three-step loop: Abduction invents the hypothesis; Deduction spells out testable predictions; Induction checks predictions against reality.',
  },
  {
    term: 'Protokollsätze',
    transliteration: 'Protokollsätze',
    tradition: 'Logical Positivism (Vienna Circle)',
    meaning:
      'Protocol sentences: elementary observation reports recording immediate experience or physical spatiotemporal events, debated between Schlick (infallible experiential affirmations) and Neurath (fallible, revisable physicalist reports).',
    source: 'Neurath, "Protocol Sentences" (1932); Schlick, "The Foundation of Knowledge" (1934)',
    contrastTerm: 'Scheinsätze (metaphysical pseudo-statements)',
    teachingCue:
      'Highlight the internal Vienna Circle split: Schlick sought incorrigible experiential bedrock, whereas Neurath compared science to rebuilding a ship at sea.',
  },
  {
    term: 'Sinnkriterium',
    transliteration: 'Verifiability Criterion of Meaning',
    tradition: 'Logical Positivism (Schlick, Carnap, Ayer)',
    meaning:
      'The empiricist criterion declaring that a non-analytic proposition is cognitively meaningful if and only if some possible empirical observation bears on verifying or falsifying it (Ayer’s "weak verifiability").',
    source: 'Schlick, "Meaning and Verification" (1936); Ayer, Language, Truth and Logic Ch. 1',
    contrastTerm: 'Emotive / Non-Cognitive Utterance',
    teachingCue:
      'Show why Ayer weakened "conclusive verification" to "weak verification" so universal scientific laws and historical statements aren’t tossed out with metaphysics.',
  },
  {
    term: 'Angst',
    transliteration: 'Angst / Angest',
    tradition: 'Existentialism (Kierkegaard & Heidegger)',
    meaning:
      'Ontological dread or anxiety lacking any specific worldly threat: for Kierkegaard, the "dizziness of freedom" before unchosen possibility; for Heidegger, the mood of uncanniness (Unheimlichkeit) in which worldly absorption slips away and Dasein faces its ownmost Being.',
    source: 'Kierkegaard, The Concept of Anxiety Ch. I §5; Heidegger, Being and Time §40',
    contrastTerm: 'Furcht (fear of a determinate intramundane threat)',
    teachingCue:
      'Always test learners on the object distinction: Fear has a target (a snake, a cliff); Angst has no worldly object because it discloses freedom or Being-in-the-world itself.',
  },
  {
    term: 'Dasein',
    transliteration: 'Dasein',
    tradition: 'Existential Phenomenology (Heidegger)',
    meaning:
      'Literally "being-there": the entity (each of us) whose own Being is an issue for it, characterized not by static object-properties (categories) but by existential possibilities (existentialia) and Being-in-the-world.',
    source: 'Heidegger, Being and Time §§4, 9, 12',
    contrastTerm: 'Vorhandenheit (mere presence-at-hand of inert objects)',
    teachingCue:
      'Warn against translating Dasein as "biological human consciousness": Heidegger avoids "subject" and "ego" to break Descartes’s subject-object split.',
  },
  {
    term: 'L’Absurde',
    transliteration: 'l’absurde',
    tradition: 'Existentialism / Absurdism (Camus)',
    meaning:
      'Not a property of the universe alone, but the confrontational relation born from the clash between human nostalgia for rational clarity/meaning and the "unreasonable silence of the world."',
    source: 'Albert Camus, The Myth of Sisyphus (1942), "An Absurd Reasoning"',
    contrastTerm: 'Philosophical Suicide (escape via transcendent leap)',
    teachingCue:
      'Emphasize the two-pole structure: neither humans alone nor a mute cosmos alone is absurd—the absurd lives solely in holding both poles together without cheating.',
  },
  {
    term: 'Langue / Parole',
    transliteration: 'langue / parole',
    tradition: 'Structuralism (Saussure)',
    meaning:
      'Saussure’s foundational division between langue—the shared, synchronic, differential system of linguistic signs and rules—and parole—concrete individual acts of speaking.',
    source: 'Ferdinand de Saussure, Course in General Linguistics (1916), Part I',
    contrastTerm: 'Nomenclaturism (language as labels for pre-existing things)',
    teachingCue:
      'Use chess: langue is the rule-governed system of chess relations; parole is an individual player’s move on a Tuesday afternoon.',
  },
  {
    term: 'Kulturindustrie',
    transliteration: 'Kulturindustrie',
    tradition: 'Critical Theory (Adorno & Horkheimer)',
    meaning:
      'The "Culture Industry": standardized, commodified production of film, music, and media under late capitalism that mimics artistic variety while pacifying critical imagination and reproducing conformity.',
    source: 'Horkheimer & Adorno, Dialectic of Enlightenment (1944/1947), Ch. 4',
    contrastTerm: 'Autonomous Critical Art / Aesthetic Negativity',
    teachingCue:
      'Note why Adorno rejected the term "mass culture": it isn’t spontaneous folk culture bubbling up from the masses, but an administered top-down assembly line.',
  },
  {
    term: 'Kommunikatives Handeln',
    transliteration: 'kommunikatives Handeln',
    tradition: 'Critical Theory (Habermas)',
    meaning:
      'Communicative action: social interaction coordinated by speakers raising and redeeming three intersubjective validity claims (truth, normative rightness, truthfulness) aimed at mutual understanding rather than coercive manipulation.',
    source: 'Jürgen Habermas, The Theory of Communicative Action, Vol. 1 (1981)',
    contrastTerm: 'Zweckrationalität / Strategic Action (success-oriented calculation)',
    teachingCue:
      'Show how Habermas rescues Critical Theory from Adorno’s bleak stalemate by anchoring critique in everyday speech’s built-in accountability.',
  },
  {
    term: 'Junsui Keiken',
    transliteration: '純粋経験',
    tradition: 'Kyoto School (Nishida Kitarō)',
    meaning:
      'Pure experience: direct, pre-reflective experiential unity prior to the conceptual bifurcation into an observing subject and an observed object—inspired in part by William James yet developed toward Zen non-duality.',
    source: 'Nishida Kitarō, An Inquiry into the Good (Zen no Kenkyū, 1911), Ch. 1',
    contrastTerm: 'Subject-Object Reflective Bifurcation',
    teachingCue:
      'Clarify that "pure" means unmediated by retrospective subject-object judgment (seeing a flash of color before saying "I see red"), not ascetic moral purity.',
  },
  {
    term: 'Zettai Mu',
    transliteration: '絶対無',
    tradition: 'Kyoto School (Nishida & Nishitani)',
    meaning:
      'Absolute Nothingness: not mere absence or non-existence (relative nothingness), but the boundless open "place" (basho) or field of Śūnyatā in which beings and relative non-being arise interdependently without reifying into a supreme substance.',
    source: 'Nishida, "Basho" (1926); Nishitani, Religion and Nothingness Ch. 3–4',
    contrastTerm: 'Sōtai Mu (relative nothingness / mere privation of being)',
    teachingCue:
      'Always separate relative nothingness (an empty cup, nihilistic void) from Absolute Nothingness (the non-objectifiable clearing enabling things to be themselves).',
  },
  {
    term: 'Zangedō',
    transliteration: '懺悔道',
    tradition: 'Kyoto School (Tanabe Hajime)',
    meaning:
      'Metanoetics (way of repentance/metanoia): a philosophy emerging when autonomous rational self-power (jiriki) shatters on historical crisis and ethical failure, awakening to conversion through absolute Other-power (tariki).',
    source: 'Tanabe Hajime, Philosophy as Metanoetics (1946), Preface & Ch. 1',
    contrastTerm: 'Jiriki (autonomous self-power metaphysics)',
    teachingCue:
      'Connect Tanabe’s Zangedō directly to Kant’s antinomies: reason breaks itself through self-critique, yet unlike Kant, Tanabe sees Pure Land tariki mediating resurrection out of despair.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // =========================================================================
  // 1. HELLENISTIC SCHOOLS (6 concepts)
  // =========================================================================
  {
    id: 'stoic-oikeiosis-cosmopolitanism',
    name: 'Stoic Oikeiōsis, Hierocles’ Circles & Cosmopolis',
    tier: 'Intermediate',
    subfield: SF.HELLENISTIC,
    definition:
      'The Stoic developmental doctrine of natural appropriation (oikeiōsis): humans begin with instinctual self-preservation, mature into valuing rational coherence above external advantages, and extend social affinity outward toward all rational beings in a shared cosmopolis.',
    intuitiveAnalogy:
      'Imagine ten concentric ripples around you—self, family, neighbors, strangers—and Hierocles asking you to mentally pull each outer ring inward until a distant stranger is treated like an uncle or brother.',
    mechanism:
      'Unlike social-contract egoism, oikeiōsis roots moral duty in human rational nature (logos). As reason matures, it perceives that rational consistency (homologia) outweighs bodily indifferents and binds all humans as fellow citizens under cosmic law.',
    nuanceAndEdgeCases:
      'Orthodox Stoics do not preach sentimental impartiality that destroys family duty; Hierocles preserves distinct relational roles while transforming how we treat distant others. Seneca’s Letters (e.g., Ep. 47 on enslaved people) apply shared rational dignity without fully dismantling Roman legal hierarchies.',
    argueAndTeachPlaybook:
      'Refute the charge that Stoicism is coldly individualistic by pairing Marcus Aurelius’s "We were made for cooperation, like feet, hands, and rows of upper and lower teeth" (Meditations II.1) with Hierocles’ circles.',
    linkedConceptIds: ['stoic-dichotomy-assent', 'stoic-compatibilist-fate', 'cynic-parrhesia-askesis'],
    linkedSuiteIds: ['ethics', 'political-philosophy', 'western-philosophy'],
    primarySource: 'Cicero, De Finibus III.16–21, 62–68; Hierocles in Stobaeus IV.671; Marcus Aurelius, Meditations II.1, IV.4',
    recallAnchor: 'Natural self-care matures into rational virtue and pulls distant strangers into the inner circle.',
  },
  {
    id: 'stoic-compatibilist-fate',
    name: 'Chrysippus’s Cylinder: Heimarmenē, Co-Fated Events & Lazy Argument',
    tier: 'Advanced',
    subfield: SF.HELLENISTIC,
    definition:
      'The Stoic synthesis of exceptionless causal determinism (heimarmenē) with moral responsibility via Chrysippus’s distinction between external proximate/auxiliary causes and internal principal causes, plus his "co-fated" (confatalia) reply to the Lazy Argument.',
    intuitiveAnalogy:
      'Shove a cone and a cylinder down a hill: the push initiates both, yet the cylinder rolls smoothly because of its own internal roundness—not because the push forced it to wobble or spin.',
    mechanism:
      'Against the Lazy Argument ("If you are fated to recover, calling a doctor is pointless"), Chrysippus replies that recovery and calling the doctor are co-fated (confatalia) links in one nexus; likewise, assent depends on the internal quality of your prohairesis.',
    nuanceAndEdgeCases:
      'Note how Stoics distinguish modal necessity from simple fated truth: Cicero’s De Fato records Chrysippus trying to avoid "simple necessity" by separating internal natural dispositions from external compulsion, though Carneades pressed whether character itself was ultimately fated.',
    argueAndTeachPlaybook:
      'Use Chrysippus’s cylinder when someone confuses Stoic fate with passive fatalism: determinism includes your deliberation as an indispensable internal cause, never bypassing it.',
    linkedConceptIds: ['stoic-dichotomy-assent', 'epicurean-clinamen-atomism', 'academic-vs-pyrrhonian-skepticism'],
    linkedSuiteIds: ['metaphysics', 'ethics', 'logic'],
    primarySource: 'Cicero, De Fato 28–30, 39–43; Aulus Gellius, Noctes Atticae VII.2',
    recallAnchor: 'External impressions trigger; internal character decides; effort and outcome are co-fated.',
  },
  {
    id: 'epicurean-tetrapharmakos-desires',
    name: 'Epicurean Tetrapharmakos, Katastematic Pleasure & Friendship',
    tier: 'Basic',
    subfield: SF.HELLENISTIC,
    definition:
      'Epicurus’s four-part therapeutic remedy (don’t fear God, don’t worry about death, what is good is easy to get, what is terrible is easy to endure), resting on classifying desires and prioritizing static equilibrium pleasure (aponia + ataraxia) and philia.',
    intuitiveAnalogy:
      'Kinetic sensory thrills are like scratching an itch—pleasure mixed with agitation—whereas katastematic pleasure is never itching in the first place, enjoyed over bread, water, and trusted friends.',
    mechanism:
      'Because the gods live blissfully unconcerned in intermundia and death is complete dispersion of soul-atoms ("when death is there, we are not"), mortality loses its sting; pruning unnatural/empty desires (fame, boundless wealth) reveals natural-necessary needs are simple to secure.',
    nuanceAndEdgeCases:
      'Epicurean friendship (philia) begins in mutual utility and security yet matures into valuing friends as oneself (Vatican Sayings 23, 78); similarly, while Epicurus rejects Cyrenaic kinetic indulgence, he allows modest luxuries when available without psychological dependence.',
    argueAndTeachPlaybook:
      'Expose the colloquial "epicurean gourmet" myth by reading Letter to Menoeceus 130–132: cheese on occasion is delightful, yet bread and water produce the highest equilibrium pleasure when needed.',
    linkedConceptIds: ['epicurean-clinamen-atomism', 'stoic-dichotomy-assent', 'cynic-parrhesia-askesis'],
    linkedSuiteIds: ['ethics', 'axiology', 'western-philosophy'],
    primarySource: 'Epicurus, Letter to Menoeceus 124–132; Principal Doctrines 1–4, 27–30; Philodemus, PHerc 1005 (Tetrapharmakos)',
    recallAnchor: 'Gods unconcerned, death nothing to us, simple goods enough, friendship the secure garden.',
  },
  {
    id: 'epicurean-clinamen-atomism',
    name: 'Lucretian Atomism, the Clinamen (Swerve) & Mortal Soul',
    tier: 'Advanced',
    subfield: SF.HELLENISTIC,
    definition:
      'Lucretius’s poetic defense of Epicurean physics in De Rerum Natura: an infinite universe of indivisible atoms and void where an uncaused, minimal atomic swerve (clinamen) generates cosmic collisions and breaks fatalistic causal chains for libera voluntas.',
    intuitiveAnalogy:
      'Atoms falling straight down through infinite void are like rain falling in parallel lines that never touch—until one micro-drop sidesteps by the tiniest margin, sparking collisions and breaking ironclad fatalism.',
    mechanism:
      'Cosmologically, without the swerve at an indeterminate time and place, parallel downward fall could never form compounds. Psychologically, the soul (anima/animus) is a corporeal assembly of fine smooth atoms that disperses at death, making fear of Hades irrational.',
    nuanceAndEdgeCases:
      'Cicero and modern commentators criticize the clinamen as both ad hoc physics and inadequate for rational agency (random swerving looks like chance rather than reasoned control). Lucretius’s Symmetry Argument (DRN III.830–977) also matches pre-natal non-existence to post-mortem non-existence.',
    argueAndTeachPlaybook:
      'Pair Chrysippus’s compatibilist cylinder with Lucretius’s libertarian swerve to showcase antiquity’s sharpest clash over determinism: internal rational structure vs. indeterministic physical break.',
    linkedConceptIds: ['epicurean-tetrapharmakos-desires', 'stoic-compatibilist-fate'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science', 'western-philosophy'],
    primarySource: 'Lucretius, De Rerum Natura I.146–264, II.216–293, III.417–869',
    recallAnchor: 'One tiny uncaused swerve sparks collisions, breaks fate, and leaves mortality without terror.',
  },
  {
    id: 'academic-vs-pyrrhonian-skepticism',
    name: 'Arcesilaus, Carneades’ Pithanon & Sextus’s Five Modes',
    tier: 'Expert',
    subfield: SF.HELLENISTIC,
    definition:
      'The nuanced rivalry between New Academy skeptics (Arcesilaus, Carneades) and later Pyrrhonian skeptics (Aenesidemus, Agrippa, Sextus Empiricus) over whether denying Stoic katalepsis permits degrees of persuasive plausibility (pithanon) or requires pure adoxastic epoche.',
    intuitiveAnalogy:
      'Facing a dark room with a coiled rope, Carneades advises cautiously poking it with a stick to act on "tested plausibility" (pithanon), whereas Sextus insists you still make zero truth-claim even about probability.',
    mechanism:
      'Arcesilaus and Carneades dismantled Stoic kataleptic impressions by producing indistinguishable false twins/eggs and articulated practical criteria (eulogon; pithanon—persuasive, tested, undiverted). Sextus charges Carneades with disguised assent and deploys Agrippa’s Five Modes to trigger non-dogmatic epoche.',
    nuanceAndEdgeCases:
      'Scholars debate whether Arcesilaus and Carneades endorsed negative dogmatism ("nothing can be known") dialectically as an ad hominem against Stoics (Clitomachus’s reading) or held mitigated belief (Philo/Metrodorus). Sextus explicitly treats skeptical slogans as self-purging laxatives (PH I.14–15).',
    argueAndTeachPlaybook:
      'Never lump Academic and Pyrrhonian skeptics together: ask whether the thinker ranks "plausible probabilities" (Carneades) or follows passive appearances without any epistemic ranking (Sextus).',
    linkedConceptIds: ['pyrrhonian-equipollence', 'stoic-compatibilist-fate', 'hume-causation-bundle-mill-induction'],
    linkedSuiteIds: ['epistemology', 'logic', 'western-philosophy'],
    primarySource: 'Sextus Empiricus, Outlines of Pyrrhonism I.1–4, I.164–177, I.226–235; Cicero, Academica II.77–104',
    recallAnchor: 'Academics act on tested plausibility; Pyrrhonists purge even probability into passive appearances.',
  },
  {
    id: 'cynic-parrhesia-askesis',
    name: 'Diogenes of Sinope, Crates & Cynic Askēsis ("Defacing the Currency")',
    tier: 'Basic',
    subfield: SF.HELLENISTIC,
    definition:
      'The austere, performative school founded around Antisthenes and Diogenes of Sinope (and taught by Crates and Hipparchia), calling on individuals to "deface the currency" (paracharattein to nomisma)—subverting hollow social conventions (nomos) through bodily training (askēsis) and shameless truth-telling (parrhēsia).',
    intuitiveAnalogy:
      'Living in a ceramic wine-jar and carrying a lantern in daylight looking for an honest human turns everyday streets into a live philosophical stage exposing conventional vanity.',
    mechanism:
      'Cynicism strips away dependence on status, wealth, and false shame to achieve self-sufficiency (autarkeia) in accord with nature (physis), declaring oneself a "citizen of the cosmos" (kosmopolitēs) rather than a parochial polis.',
    nuanceAndEdgeCases:
      'Though Diogenes mocked Plato’s abstract Forms and luxury, Cynics were NOT anti-rational nihilists or anti-social beasts: Crates and Hipparchia famously modeled egalitarian philosophical partnership, and Zeno of Citium studied under Crates before systematizing Stoic physics and preferred indifferents.',
    argueAndTeachPlaybook:
      'Show students the straight historical lineage: Cynic askēsis + stripping externals -> Stoicism keeps Cynic virtue-sufficiency while restoring civic duty and preferred indifferents.',
    linkedConceptIds: ['stoic-oikeiosis-cosmopolitanism', 'stoic-dichotomy-assent', 'epicurean-tetrapharmakos-desires'],
    linkedSuiteIds: ['ethics', 'political-philosophy', 'western-philosophy'],
    primarySource: 'Diogenes Laertius, Lives of Eminent Philosophers VI.20–81 (Diogenes), VI.85–98 (Crates & Hipparchia)',
    recallAnchor: 'Deface counterfeit convention; train the body through askēsis; speak parrhēsia as a citizen of the cosmos.',
  },

  // =========================================================================
  // 2. EARLY MODERN RATIONALISM & EMPIRICISM (6 concepts)
  // =========================================================================
  {
    id: 'cartesian-methodic-doubt-cogito',
    name: 'Cartesian Hyperbolic Doubt, Cogito & Clear-and-Distinct Criterion',
    tier: 'Basic',
    subfield: SF.RATIONALISM_EMPIRICISM,
    definition:
      'Descartes’s foundationalist reconstruction of knowledge: deploying three escalating waves of doubt (sensory illusion, dreaming, deceiving evil demon) to establish the indubitable performative certainty of "I am, I exist" (Meditation II) and rebuild science via clear and distinct rational perceptions guaranteed by a non-deceiving God.',
    intuitiveAnalogy:
      'Think of emptying an entire barrel of apples onto the floor to inspect every single one for rot before putting only sound, unshakeable truths back inside.',
    mechanism:
      'Even an all-powerful deceiver cannot make "I am thinking" false while I think it. From the Cogito’s clarity and distinctness, Meditation III infers God’s existence via the causal principle of objective vs. formal reality, securing lasting scientific memory (scientia) against Arnauld’s "Cartesian Circle" charge.',
    nuanceAndEdgeCases:
      'In Meditation II, "cogito, ergo sum" (from Discourse IV) appears without "ergo" as a direct performative intuition ("I am, I exist, is necessarily true whenever I put it forward"). Moreover, the Wax Argument proves bodies themselves are grasped by pure intellectual inspection (inspectio mentis), not sensory images.',
    argueAndTeachPlaybook:
      'Correct two chronic mistakes: Descartes is neither a permanent skeptic nor someone claiming senses never teach us survival cues—Meditation VI restores external bodies as trustworthy for practical preservation once checked by reason.',
    linkedConceptIds: ['spinoza-substance-monism-parallelism', 'malebranche-occasionalism-vision-in-god', 'kant-copernican-aesthetic-analytics'],
    linkedSuiteIds: ['epistemology', 'metaphysics', 'philosophy-of-mind'],
    primarySource: 'Descartes, Meditations on First Philosophy I–VI (1641); Objections and Replies II & IV',
    recallAnchor: 'Doubt clears the rubble; the thinking act stands firm; divine veracity secures memory-based science.',
  },
  {
    id: 'spinoza-substance-monism-parallelism',
    name: 'Spinoza’s Deus sive Natura, Attribute Parallelism & Bondage/Freedom',
    tier: 'Advanced',
    subfield: SF.RATIONALISM_EMPIRICISM,
    definition:
      'Spinoza’s geometric demonstration that only one infinite, self-caused substance exists (God or Nature), possessing infinite attributes (including Thought and Extension) whose modal order runs strictly parallel without cross-attribute causal interaction, grounding human freedom in adequate ideas rather than uncaused free will.',
    intuitiveAnalogy:
      'Mind and body are not a pilot steering a ship; they are the exact same spoken sentence expressed simultaneously in two languages—English (Thought) and Morse code (Extension)—with one grammatical order.',
    mechanism:
      'Because attributes cannot causally act across conceptual barriers (IIp7, IIIp2), Cartesian pineal interaction collapses. Passions (human bondage, Part IV) are confused/inadequate ideas where external forces dominate our conatus; freedom arises as active reason and intuitive understanding (scientia intuitiva, Part V) grasp necessity under eternity.',
    nuanceAndEdgeCases:
      'Spinoza is not a reductive physicalist (Thought is as irreducible an attribute as Extension) nor an atheist materialist—yet he fiercely attacks anthropomorphic divine teleology in Part I Appendix as human projection.',
    argueAndTeachPlaybook:
      'Contrast Descartes’s two finite interacting substances with Spinoza’s one infinite substance and two parallel attributes—then point out why Spinoza replaces libertarian free will with rational liberation from passive affects.',
    linkedConceptIds: ['cartesian-methodic-doubt-cogito', 'leibniz-monads-psr-harmony', 'nishida-pure-experience-basho'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-mind', 'ethics'],
    primarySource: 'Spinoza, Ethics (1677), Part I (Props 14–18, Appendix), Part II (Prop 7), Part III (Props 2, 6–7), Part V',
    recallAnchor: 'One infinite substance; mind and body are the same mode in two attributes; freedom is understanding necessity.',
  },
  {
    id: 'malebranche-occasionalism-vision-in-god',
    name: 'Malebranche’s Occasionalism & "We See All Things in God"',
    tier: 'Expert',
    subfield: SF.RATIONALISM_EMPIRICISM,
    definition:
      'Nicolas Malebranche’s radical Cartesianism arguing that finite creatures have zero genuine causal power—making physical impacts and volitions mere occasions for God to act via general laws—and that human minds apprehend eternal ideas and intelligible extension directly in God.',
    intuitiveAnalogy:
      'Raising your arm is like flipping a light switch in an automated house: your volition is not the electricity powering the bulb; it is only the scheduled cue upon which the central power plant turns on the light.',
    mechanism:
      'Malebranche defines a true cause as one between which and its effect the mind perceives a necessary connection (Search VI.2.3). Only an omnipotent divine will bears a necessary connection to its effects; finite billiard balls and created minds lack any intrinsic efficacy.',
    nuanceAndEdgeCases:
      'Notice the deep historical irony: Hume adopts Malebranche’s exact premise—that we observe no necessary connection between finite events—while stripping away the pious occasionalist conclusion that God bridges every gap.',
    argueAndTeachPlaybook:
      'Use Malebranche to blow up the neat Rationalist/Empiricist wall: Hume’s famous billiard-ball critique of causation literally reprises Malebranche’s argument against secondary causes.',
    linkedConceptIds: ['cartesian-methodic-doubt-cogito', 'leibniz-monads-psr-harmony', 'hume-causation-bundle-mill-induction'],
    linkedSuiteIds: ['metaphysics', 'epistemology', 'western-philosophy'],
    primarySource: 'Malebranche, The Search After Truth (1674–1675), Book III Part 2 Ch. 6 & Book VI Part 2 Ch. 3; Dialogues on Metaphysics VII',
    recallAnchor: 'True cause entails necessary connection; only God has it; finite collisions are occasions, and Hume borrows the test.',
  },
  {
    id: 'leibniz-monads-psr-harmony',
    name: 'Leibnizian Windowless Monads, PSR, PII & Pre-Established Harmony',
    tier: 'Intermediate',
    subfield: SF.RATIONALISM_EMPIRICISM,
    definition:
      'Leibniz’s dynamic pluralism of indivisible, non-spatial soul-like substances (monads) governed by the Principle of Non-Contradiction and Principle of Sufficient Reason (PSR), entailing the Identity of Indiscernibles (PII), relational space, and pre-established harmony.',
    intuitiveAnalogy:
      'Two perfectly synchronized precision clocks need neither mechanical wires connecting them (Cartesian influx) nor a clockmaker constantly nudging their hands every second (Malebranche)—one master winding at creation explains their permanent coordination.',
    mechanism:
      'Because simple substances have no parts or windows, each monad unfolds its complete individual concept internally via perception and appetition. Against Newton/Clarke’s absolute space, Leibniz invokes PSR and PII: God lacks any sufficient reason to place two qualitatively indiscernible worlds differently in empty space.',
    nuanceAndEdgeCases:
      'Crucially, Leibniz distinguishes logical necessity (whose contrary implies contradiction) from hypothetical/moral necessity in contingent truths (infinite analysis vs. what God chooses as best among compossible worlds)—preventing Spinozistic fatalism. In New Essays, he counters Locke’s blank slate with the veined marble block.',
    argueAndTeachPlaybook:
      'Always keep Leibniz’s two-pronged attack sharp: against Malebranche (requires perpetual miracles), against Locke (innate dispositions resemble veins in marble), and against Newton (absolute space violates PSR and PII).',
    linkedConceptIds: ['spinoza-substance-monism-parallelism', 'malebranche-occasionalism-vision-in-god', 'locke-berkeley-qualities-substratum'],
    linkedSuiteIds: ['metaphysics', 'logic', 'philosophy-of-science'],
    primarySource: 'Leibniz, Monadology §§1–56 (1714); Discourse on Metaphysics §§8–13 (1686); New Essays Preface; Leibniz-Clarke Letters 4–5',
    recallAnchor: 'Windowless clocks run in pre-established harmony; PSR bans indiscernible duplicates and absolute space.',
  },
  {
    id: 'locke-berkeley-qualities-substratum',
    name: 'Locke’s Tabula Rasa & Qualities vs. Berkeley’s Esse est Percipi',
    tier: 'Basic',
    subfield: SF.RATIONALISM_EMPIRICISM,
    definition:
      'Locke’s empiricist epistemology deriving all simple ideas from sensation and reflection—while retaining primary/secondary qualities and an unknown material substratum—followed by Berkeley’s radical empiricist purge dissolving primary qualities and matter into mind-dependent ideas ("esse est percipi").',
    intuitiveAnalogy:
      'Locke kept an invisible backstage coat-rack ("I know not what" substratum) to hang physical qualities upon; Berkeley asks how you can conceive an unperceived coat-rack at all, concluding reality is strictly perceiving spirits and ordered divine ideas.',
    mechanism:
      'Locke argues primary qualities (bulk, figure, solidity, motion) resemble bodies whereas secondary qualities (color, sound) are powers in corpuscular textures; real essences remain hidden behind nominal essences. Berkeley attacks Locke’s "abstract general ideas" and shows primary qualities cannot be conceived apart from secondary ones—hence no mindless matter exists.',
    nuanceAndEdgeCases:
      'Berkeley is NOT an illusionist denying real apples or stones: real sensible things differ from dreams by vividness, steadiness, coherence, and independence from finite human wills—because God continuously sustains and orders nature’s "divine visual language."',
    argueAndTeachPlaybook:
      'Refute Dr. Johnson’s stone-kicking mistake immediately: kicking a stone produces vivid hardness and pain ideas exactly as Berkeley predicts; what Berkeley denies is unperceived, inert philosophical "matter."',
    linkedConceptIds: ['rationalism-vs-empiricism', 'hume-causation-bundle-mill-induction', 'leibniz-monads-psr-harmony'],
    linkedSuiteIds: ['epistemology', 'metaphysics', 'philosophy-of-mind'],
    primarySource: 'Locke, Essay Concerning Human Understanding I.ii, II.i, II.viii, III.vi (1689); Berkeley, Principles Intro & §§1–38 (1710)',
    recallAnchor: 'Locke strips innate ideas yet keeps a shadowy substratum; Berkeley deletes the unperceived coat-rack.',
  },
  {
    id: 'hume-causation-bundle-mill-induction',
    name: 'Humean Impressions/Ideas, Bundle Self & Mill’s Uniformity Methods',
    tier: 'Advanced',
    subfield: SF.RATIONALISM_EMPIRICISM,
    definition:
      'Hume’s rigorous empiricist dismantling of necessary causal connection, external substance, and substantial personal identity via the Copy Principle and Hume’s Fork—alongside John Stuart Mill’s nineteenth-century systematization of induction through the Canons of Agreement/Difference and phenomenalism.',
    intuitiveAnalogy:
      'Hume inspects his inner theater and sees only passing actors (impressions/ideas), never a permanent stage-building ("the self"); Mill later treats external matter itself as a stable promise of recurring theater scenes ("permanent possibilities of sensation").',
    mechanism:
      'Because every simple idea copies a prior sensory or reflective impression, and we find no impression of "necessary power" or an enduring ego, causal inference rests on custom/habit and personal identity is a bundle of linked perceptions. Mill later defends arithmetic and induction empirically via observed uniformity and his five experimental methods.',
    nuanceAndEdgeCases:
      'Notice the nuance in Hume: he admits the famous "missing shade of blue" exception to his Copy Principle without abandoning it, and in Enquiry XII advocates "mitigated/Academic skepticism" rather than total Pyrrhonian paralysis. Meanwhile, Mill treats even deductive syllogisms as concealed inductions from particulars.',
    argueAndTeachPlaybook:
      'Connect Hume’s Fork directly to Mill: Mill pushes empiricism past Hume’s Fork by claiming even "relations of ideas" like 2 + 2 = 4 are ultra-confirmed empirical generalizations, setting up Frege’s and Carnap’s devastating rejoinders.',
    linkedConceptIds: ['rationalism-vs-empiricism', 'locke-berkeley-qualities-substratum', 'kant-copernican-aesthetic-analytics'],
    linkedSuiteIds: ['epistemology', 'logic', 'philosophy-of-science'],
    primarySource: 'Hume, Treatise I.1.1, I.4.6 (1739) & Enquiry II, IV–VII, XII (1748); Mill, System of Logic II.iii & III.viii (1843); Examination of Hamilton Ch. 11',
    recallAnchor: 'No impression, no legitimate idea; custom binds causes; Mill turns even logic and matter into empirical regularities.',
  },

  // =========================================================================
  // 3. CRITICAL & ABSOLUTE IDEALISM (6 concepts)
  // =========================================================================
  {
    id: 'kant-copernican-aesthetic-analytics',
    name: 'Kant’s Forms of Intuition, Twelve Categories & Apperception',
    tier: 'Intermediate',
    subfield: SF.IDEALISM_CRITIQUE,
    definition:
      'The constructive architecture of Kant’s Critique of Pure Reason: space and time are a priori forms of human sensibility (Transcendental Aesthetic), while twelve pure concepts of the understanding (categories) synthesize sensory manifolds under the Transcendental Unity of Apperception (Transcendental Analytic).',
    intuitiveAnalogy:
      'Like permanently built-in blue-tinted optical lenses combined with grammatical rules of syntax: they do not invent the light hitting your eyes, yet nothing can appear as a readable world-sentence without them.',
    mechanism:
      'Synthetic a priori cognition succeeds because objects must conform to our spatial-temporal receptivity and categorical synthesis (Substance, Causality, Community). In the Second Analogy, objective succession (a boat moving downstream) requires the causal rule distinguishing it from merely wandering eyes (scanning a house).',
    nuanceAndEdgeCases:
      'Kant insists his position combines Transcendental Idealism (space/time/categories belong to human cognitive conditions, not things-in-themselves) with Empirical Realism (spatial objects in outer experience are genuinely real, not subjective illusions—defended in the B-edition Refutation of Idealism).',
    argueAndTeachPlaybook:
      'Always emphasize the dual status: "transcendentally ideal, empirically real." That single slogan neutralizes 90% of conflations between Kant and Berkeley.',
    linkedConceptIds: ['kantian-transcendental-idealism', 'kant-antinomies-practical-postulates', 'fichte-self-positing-tathandlung'],
    linkedSuiteIds: ['epistemology', 'metaphysics', 'western-philosophy'],
    primarySource: 'Kant, Critique of Pure Reason A19–51/B33–75, B131–169, A189–211/B232–256, B274–279 (1781/1787)',
    recallAnchor: 'Space and time frame reception; categories and "I think" bind objects; transcendentally ideal yet empirically real.',
  },
  {
    id: 'kant-antinomies-practical-postulates',
    name: 'Kant’s Transcendental Dialectic, Antinomies & Regulative Ideas',
    tier: 'Advanced',
    subfield: SF.IDEALISM_CRITIQUE,
    definition:
      'Kant’s diagnosis in the Transcendental Dialectic of why pure reason falls into unavoidable illusions (Paralogisms of the soul, four Antinomies of the cosmos, Ideal of God) when applying categories beyond possible experience—rehabilitating Ideas of Reason solely as regulative guides for science and practical postulates for morality.',
    intuitiveAnalogy:
      'A dove feeling air resistance thinks it could fly faster in a total vacuum—not realizing the very resistance of experience is what keeps its wings aloft.',
    mechanism:
      'In the Third Antinomy, both Thesis (transcendental freedom must begin a causal series) and Antithesis (everything follows unbroken natural law) appear provable until Transcendental Idealism distinguishes phenomenal determinism from possible noumenal moral agency. Similarly, "ought implies can" requires freedom, immortality, and God as practical postulates, never theoretical proofs.',
    nuanceAndEdgeCases:
      'For Kant, regulative Ideas (complete systematic unity of nature) are neither empty fiction nor constitutive knowledge of metaphysical entities: they orient empirical inquiry "as if" nature formed a unified purposive whole.',
    argueAndTeachPlaybook:
      'Clarify why Kant says "I had to deny knowledge in order to make room for faith" (Bxxx): he demolishes dogmatic rational theology specifically to insulate moral autonomy from both Humean skepticism and mechanistic fatalism.',
    linkedConceptIds: ['kantian-transcendental-idealism', 'kant-copernican-aesthetic-analytics', 'fichte-self-positing-tathandlung'],
    linkedSuiteIds: ['metaphysics', 'ethics', 'epistemology'],
    primarySource: 'Kant, Critique of Pure Reason Bxxx, A293–704/B349–732; Critique of Practical Reason Ak. 5:122–134',
    recallAnchor: 'Reason beyond experience breeds antinomies; speculative limits clear ground for regulative inquiry and moral autonomy.',
  },
  {
    id: 'fichte-self-positing-tathandlung',
    name: 'Fichte’s Wissenschaftslehre: Self-Positing I, Non-I & Recognition',
    tier: 'Expert',
    subfield: SF.IDEALISM_CRITIQUE,
    definition:
      'J.G. Fichte’s post-Kantian radicalization grounding both theoretical and practical philosophy in a single unconditioned act—the self-positing I (Tathandlung)—which posits a limiting Non-I (Anstoß / check) to strive morally and requires an interpersonal "summons" (Aufforderung) by another free rational being for self-consciousness.',
    intuitiveAnalogy:
      'An eye cannot see itself directly until something resists its gaze or another speaker calls its name—likewise, the Fichtean I achieves self-awareness only through practical striving against a check and meeting another’s rational summons.',
    mechanism:
      'Dissatisfied with Kant’s ungrounded table of categories and unknowable thing-in-itself, Fichte builds the 1794 Wissenschaftslehre from three first principles (I posits itself; I posits Non-I; divisible I and Non-I limit one another). In Foundations of Natural Right (1796), Fichte pioneers intersubjective recognition before Hegel: individuality demands another free agent’s summons.',
    nuanceAndEdgeCases:
      'Fichte is routinely caricatured as an egoistic solipsist claiming the individual ego creates mountains out of thin air; in fact, the Absolute I is an active normative principle, and the external check (Anstoß) explains objective resistance without invoking a transcendent thing-in-itself.',
    argueAndTeachPlaybook:
      'Remind readers that Hegel’s famous Master-Slave recognition thesis directly inherits Fichte’s 1796 Aufforderung—you become a self-conscious person only when another free being summons you to limit your freedom reciprocally.',
    linkedConceptIds: ['kant-antinomies-practical-postulates', 'schelling-naturphilosophie-identity', 'hegel-sittlichkeit-recognition'],
    linkedSuiteIds: ['metaphysics', 'social-philosophy', 'political-philosophy'],
    primarySource: 'Fichte, Foundations of the Entire Science of Knowledge (1794), Part I §§1–3; Foundations of Natural Right (1796), §§1–4',
    recallAnchor: 'Subjectivity is a self-positing deed-act awakened by resistance and summoned by another free agent.',
  },
  {
    id: 'schelling-naturphilosophie-identity',
    name: 'Schelling’s Philosophy of Nature, Intellectual Intuition & Human Freedom',
    tier: 'Expert',
    subfield: SF.IDEALISM_CRITIQUE,
    definition:
      'F.W.J. Schelling’s evolving post-Kantian project moving from Fichtean subjectivity to Naturphilosophie ("Nature is visible Spirit; Spirit is invisible Nature"), Identity Philosophy (Absolute Indifference), and his dark Freedom Essay grounding human capacity for good and evil in the distinction between ground and existence.',
    intuitiveAnalogy:
      'Instead of viewing nature as dead clay waiting for Fichte’s human ego to stamp meaning onto it, think of nature as slumbering intelligence slowly waking up into human consciousness.',
    mechanism:
      'In System of Transcendental Idealism (1800), Schelling treats artistic genius as uniting conscious freedom and unconscious nature. Later, in the Freedom Essay (1809) and positive philosophy lectures, he attacks Hegel’s panlogism for reducing real historical existence and evil to pure logical concepts.',
    nuanceAndEdgeCases:
      'Schelling underwent multiple major turns (Naturphilosophie -> Identity -> Freedom Essay -> Positive Philosophy); notably, Kierkegaard, Engels, and Bakunin attended Schelling’s 1841 Berlin lectures targeting Hegelian "negative philosophy," catalyzing existentialism’s emphasis on unprethinkable existence.',
    argueAndTeachPlaybook:
      'Use Schelling to break the false story "Kant -> Hegel -> Existentialism": Schelling’s 1809 Freedom Essay and late Positive Philosophy directly bridge German Idealism to Kierkegaard and Heidegger.',
    linkedConceptIds: ['fichte-self-positing-tathandlung', 'hegel-sittlichkeit-recognition', 'kierkegaard-spheres-leap-subjectivity'],
    linkedSuiteIds: ['metaphysics', 'aesthetics', 'western-philosophy'],
    primarySource: 'Schelling, System of Transcendental Idealism (1800); Philosophical Investigations into the Essence of Human Freedom (1809)',
    recallAnchor: 'Nature is slumbering spirit; art unites nature and mind; existence precedes pure logical concepts.',
  },
  {
    id: 'hegel-sittlichkeit-recognition',
    name: 'Hegel’s Lordship/Bondage, Spirit (Geist) & Concrete Sittlichkeit',
    tier: 'Basic',
    subfield: SF.IDEALISM_CRITIQUE,
    definition:
      'Hegel’s account of human freedom as essentially social and historical: individual self-consciousness matures through reciprocal recognition (surpassing the unstable Master-Slave asymmetry) into Spirit (Geist) institutionalized in modern Sittlichkeit—family, civil society, and constitutional state.',
    intuitiveAnalogy:
      'Speaking a language doesn’t restrict your free expression—shared grammar and community make meaningful speech possible; likewise, ethical institutions (Sittlichkeit) realize concrete freedom rather than merely curbing it.',
    mechanism:
      'Abstract legal rights and solitary Kantian conscience (Moralität) remain incomplete without social practices mediating universal norms and individual desire. In Philosophy of Right, the family (immediate love), civil society (market interdependence and corporations), and the rational state actualize freedom while Hegel warns philosophy ("Owl of Minerva") grasps a form of life only as it matures.',
    nuanceAndEdgeCases:
      'Hegel is neither a Prussian totalitarian worshipping state power nor a mechanical "thesis-antithesis-synthesis" sloganizer: he defends constitutional checks, freedom of conscience, and poverty-remedying social institutions while showing why unbridled market civil society breeds atomized alienation.',
    argueAndTeachPlaybook:
      'Distinguish Hegel’s Civil Society (market competition and voluntary associations) from the Political State—and pair Moralität vs. Sittlichkeit to show why Hegel critiques Kantian duty as overly formal without denying individual conscience.',
    linkedConceptIds: ['hegelian-dialectic', 'fichte-self-positing-tathandlung', 'bradley-royce-absolute-idealism'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy', 'ethics'],
    primarySource: 'Hegel, Phenomenology of Spirit Ch. IV.A (1807); Elements of the Philosophy of Right Preface & §§142–260 (1820)',
    recallAnchor: 'True freedom needs equal recognition and living institutions (Sittlichkeit); the Owl of Minerva flies at dusk.',
  },
  {
    id: 'bradley-royce-absolute-idealism',
    name: 'British & American Absolute Idealism: Bradley’s Relations & Royce’s Absolute',
    tier: 'Expert',
    subfield: SF.IDEALISM_CRITIQUE,
    definition:
      'Late nineteenth-century Anglo-American Absolute Idealism: F.H. Bradley’s infinite-regress argument showing external relations and discursive predicates yield mere Appearance rather than unified Absolute Experience, alongside Josiah Royce’s synthesis of Hegelian totality with Peirce’s semiotics in the "Beloved Community."',
    intuitiveAnalogy:
      'Try tying two wooden blocks together with a piece of string: if string is external to the blocks, you now need extra glue to connect the string to each block, launching an infinite chain of links—showing reality must form an internally unified whole.',
    mechanism:
      'Bradley argues relational thought contradicts itself by splitting qualities from relations (prompting G.E. Moore and Bertrand Russell’s analytic revolt). Royce uses the "Argument from Error" and "internal vs. external meaning" to show that even finite error presupposes an all-encompassing Absolute Interpreter/Community.',
    nuanceAndEdgeCases:
      'Avoid conflating Anglo-American Absolute Idealism with Berkeleyan subjective idealism: both Bradley and Royce reject "ideas inside one private mind." Moreover, Royce heavily absorbed C.S. Peirce’s triadic sign theory in The Problem of Christianity (1913), turning Absolute Idealism toward interpretive community.',
    argueAndTeachPlaybook:
      'Trace the birth of Analytic Philosophy right here: Russell and Moore invented early analytic realism precisely in rebellion against Bradley’s doctrine of internal relations.',
    linkedConceptIds: ['hegel-sittlichkeit-recognition', 'peirce-fixation-abduction-realism', 'james-radical-empiricism-will-to-believe'],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy', 'western-philosophy'],
    primarySource: 'F.H. Bradley, Appearance and Reality Ch. 2–3, 14 (1893); Josiah Royce, The World and the Individual (1899) & The Problem of Christianity (1913)',
    recallAnchor: 'Bradley’s regress dissolves discrete external relations into the Absolute; Royce grounds truth and error in Absolute interpretive community.',
  },

  // =========================================================================
  // 4. PRAGMATISM & LOGICAL POSITIVISM (6 concepts)
  // =========================================================================
  {
    id: 'peirce-fixation-abduction-realism',
    name: 'Peirce’s Fixation of Belief, Abductive Logic & Scholastic Realism',
    tier: 'Intermediate',
    subfield: SF.PRAGMATISM_POSITIVISM,
    definition:
      'Charles Sanders Peirce’s anti-Cartesian reconstruction of inquiry: genuine doubt (not fake paper doubt) drives inquiry from tenacity, authority, and a priori taste to the self-correcting scientific method—combining abduction, deduction, and induction under fallibilism and realism about general laws.',
    intuitiveAnalogy:
      'Instead of Cartesian doubt building a chain resting on one supposedly unbreakable bedrock stone, Peirce builds inquiry as a multi-stranded cable whose intertwined threads resist snapping even when individual strands are fallible.',
    mechanism:
      'Inquiry cycles through abduction (inventing an explanatory hypothesis from a surprising fact), deduction (deriving testable predictions), and induction (sampling empirical outcomes). Truth is the fated convergence of an indefinite community of inquirers constrained by real generals (Thirdness), not individual preference.',
    nuanceAndEdgeCases:
      'Peirce’s 1905 renaming to "pragmaticism" specifically repudiated nominalist misreadings that reduced general laws to particular psychological moments of utility.',
    argueAndTeachPlaybook:
      'Use Peirce’s cable-vs-chain metaphor ("Some Consequences of Four Incapacities," 1868) to explain why fallibilism is stronger—not weaker—than Cartesian foundationalism.',
    linkedConceptIds: ['pragmatic-maxim', 'james-radical-empiricism-will-to-believe', 'vienna-circle-verificationism-protocols'],
    linkedSuiteIds: ['epistemology', 'logic', 'philosophy-of-science'],
    primarySource: 'Peirce, "The Fixation of Belief" (1877), "How to Make Our Ideas Clear" (1878), "What Pragmatism Is" (1905)',
    recallAnchor: 'Real doubt triggers abductive discovery, deductive unpacking, and communal inductive convergence on real laws.',
  },
  {
    id: 'james-radical-empiricism-will-to-believe',
    name: 'James’s Cash-Value Truth, Pluralism & Live/Forced/Momentous Options',
    tier: 'Basic',
    subfield: SF.PRAGMATISM_POSITIVISM,
    definition:
      'William James’s pluralistic pragmatism defining truth dynamically as "what happens to an idea" when verified in concrete experience, paired with Radical Empiricism (relations are directly experienced) and the right to believe when an option is live, forced, momentous, and epistemically undecidable.',
    intuitiveAnalogy:
      'An idea isn’t true because it sits like an uncashed gold bar in a vault; truth is a credit note that actually cashes out into reliable sensory leadings and coherent integration with everything else you know.',
    mechanism:
      'Against W.K. Clifford’s rigid evidentialism ("always wrong to believe on insufficient evidence"), James argues in The Will to Believe that when an option is live, forced, and momentous—and evidence cannot settle it—refusing to decide is itself a passional gamble sacrificing potential truth.',
    nuanceAndEdgeCases:
      'James explicitly rejects wishful thinking: true beliefs must satisfy empirical reality ("sensible facts") AND existing stock of truths ("rational consistency"). His Radical Empiricism also inspired Nishida Kitarō’s Pure Experience by treating subject and object as functional cuts inside one neutral stream.',
    argueAndTeachPlaybook:
      'Refute Russell’s "Santa Claus" parody immediately: believing in Santa fails all empirical cash-value checks and clashes with existing truths—James’s Will to Believe applies strictly where evidence genuinely cannot decide a forced, momentous choice.',
    linkedConceptIds: ['peirce-fixation-abduction-realism', 'dewey-addams-experimental-democracy', 'nishida-pure-experience-basho'],
    linkedSuiteIds: ['epistemology', 'axiology', 'ethics'],
    primarySource: 'William James, The Will to Believe (1896), Pragmatism Lectures II & VI (1907), Essays in Radical Empiricism (1912)',
    recallAnchor: 'Truth happens to an idea through experiential cash-value; forced, live, momentous dilemmas defeat paralysis.',
  },
  {
    id: 'dewey-addams-experimental-democracy',
    name: 'Dewey’s Problematic Situation & Jane Addams’s Sympathetic Social Ethics',
    tier: 'Basic',
    subfield: SF.PRAGMATISM_POSITIVISM,
    definition:
      'Dewey’s instrumentalist logic framing thinking as biological-cultural reconstruction of indeterminate situations toward warranted assertibility—paired with Jane Addams’s Hull-House social pragmatism grounding democratic ethics in reciprocal, lived "sympathetic understanding" across class and immigrant divides.',
    intuitiveAnalogy:
      'Philosophy isn’t an umpire watching a ballgame from an airtight skybox; for Dewey and Addams, thought is more like collaborative urban problem-solving—tuning bridges, clinics, and neighborhoods while testing remedies in real life.',
    mechanism:
      'Dewey’s "Reflex Arc" (1896) dissolves stimulus-response dualism into continuous sensorimotor coordination; his Logic frames democratic inquiry as collective experimental intelligence. Addams insists ethical judgment cannot stand detached above neighbors: reform fails when charitable moralizers act *for* communities instead of experimenting *with* them.',
    nuanceAndEdgeCases:
      'Addams was not merely an activist borrowing Dewey’s ideas; historical scholarship shows Addams’s Hull-House practice deeply shaped Dewey’s Chicago pragmatism (including his shift from Hegelianism to democratic social ethics).',
    argueAndTeachPlaybook:
      'Highlight Jane Addams alongside Dewey as co-architect of Classical Pragmatism: her "perplexity" in Democracy and Social Ethics shows how moral growth begins when rigid bourgeois rules collide with lived complexity.',
    linkedConceptIds: ['pragmatic-maxim', 'rorty-antirepresentationalism-ironism', 'habermas-communicative-rationality-lifeworld'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy', 'ethics'],
    primarySource: 'Dewey, "The Reflex Arc Concept in Psychology" (1896), Logic (1938); Jane Addams, Democracy and Social Ethics (1902)',
    recallAnchor: 'Inquiry resolves lived perplexity; democracy is collaborative social experimentation grounded in mutual sympathy.',
  },
  {
    id: 'rorty-antirepresentationalism-ironism',
    name: 'Rorty’s Mirror of Nature Critique, Contingency & Liberal Ironism',
    tier: 'Advanced',
    subfield: SF.PRAGMATISM_POSITIVISM,
    definition:
      'Richard Rorty’s late-twentieth-century neopragmatism dismantling the "glassy essence" mirror-of-nature model of mind across Cartesian/Kantian/analytic traditions, advocating "epistemological behaviorism," solidarity over objectivity, and private ironism alongside public liberalism.',
    intuitiveAnalogy:
      'Vocabularies aren’t mirrors competing to match Reality’s own native language; they are toolkits—hammers and scalpels—whose worth lies in what human conversations and gentler communities they help us build.',
    mechanism:
      'Synthesizing Dewey, Wittgenstein, Sellars ("Myth of the Given"), and Quine ("Two Dogmas"), Rorty argues justification is always conversational within social practices rather than contact with non-linguistic Reality. A "liberal ironist" treats her own "final vocabulary" as historically contingent yet holds that "cruelty is the worst thing we do."',
    nuanceAndEdgeCases:
      'Rorty splits private self-creation (ironist experimentation, e.g., Nietzsche/Derrida) from public solidarity (liberal reduction of suffering, e.g., Mill/Dewey), generating fierce criticism from realists (who charge relativism) and critical theorists (who worry ironism weakens systemic political critique).',
    argueAndTeachPlaybook:
      'Note Rorty’s exact move: he doesn’t claim "there is no external physical world"—cattle and atoms causally nudge us; he denies that non-human reality speaks sentences dictating one privileged final vocabulary.',
    linkedConceptIds: ['dewey-addams-experimental-democracy', 'carnap-internal-external-frameworks', 'habermas-communicative-rationality-lifeworld'],
    linkedSuiteIds: ['recent-philosophy', 'epistemology', 'political-philosophy'],
    primarySource: 'Richard Rorty, Philosophy and the Mirror of Nature (1979); Contingency, Irony, and Solidarity (1989)',
    recallAnchor: 'Drop the Mirror of Nature: justification is social conversation; pair private ironism with public hatred of cruelty.',
  },
  {
    id: 'vienna-circle-verificationism-protocols',
    name: 'Schlick, Neurath & Ayer: Verification Principle & Protocol Sentences',
    tier: 'Intermediate',
    subfield: SF.PRAGMATISM_POSITIVISM,
    definition:
      'The Vienna Circle program (Moritz Schlick, Otto Neurath, A.J. Ayer) distinguishing analytic tautologies (logic/math) from empirically testable synthetic claims via the Verifiability Criterion of Meaning—splitting internally over whether protocol sentences rest on infallible experiential moments (Schlick) or fallible physicalist coherence (Neurath).',
    intuitiveAnalogy:
      'Schlick treats bare observation statements ("Here now blue") as solid harbor pilings anchoring science; Neurath replies we are sailors forced to rebuild our wooden ship on the open ocean without ever pulling into drydock.',
    mechanism:
      'Using Russell-Frege symbolic logic, positivists classify statements as (1) analytic/contradictory, (2) empirically verifiable (at least in principle/weakly, per Ayer), or (3) cognitively meaningless pseudo-statements (traditional metaphysics, theology, and moral value claims construed as emotivist expressions).',
    nuanceAndEdgeCases:
      'Both Schlick ("Positivism and Realism," 1932) and Ayer (Language, Truth and Logic, 1936) rejected simplistic phenomenalism denying the real world, insisting verificationism defines *meaning* empirically rather than denying atoms. Yet verificationism struggled to pass its own criterion without self-defeat.',
    argueAndTeachPlaybook:
      'Always showcase the Neurath-vs-Schlick debate inside the Vienna Circle—proving Logical Positivism wasn’t a monolithic dogma, and showing how Neurath’s Boat anticipates Quine’s holism.',
    linkedConceptIds: ['carnap-internal-external-frameworks', 'peirce-fixation-abduction-realism', 'hume-causation-bundle-mill-induction'],
    linkedSuiteIds: ['philosophy-of-science', 'epistemology', 'logic'],
    primarySource: 'Schlick, "Positivism and Realism" (1932); Neurath, "Protocol Sentences" (1932); Ayer, Language, Truth and Logic (1936)',
    recallAnchor: 'Analytic or empirically checkable, or cognitively empty; yet Neurath’s ocean ship rejects even incorrigible protocol bedrock.',
  },
  {
    id: 'carnap-internal-external-frameworks',
    name: 'Carnap’s Elimination of Metaphysics & Linguistic Frameworks (ESO)',
    tier: 'Expert',
    subfield: SF.PRAGMATISM_POSITIVISM,
    definition:
      'Rudolf Carnap’s logical-syntax critique of metaphysics as pseudo-statements violating category grammar (notably targeting Heidegger’s "The Nothing nothings"), culminating in his Principle of Tolerance and "Empiricism, Semantics, and Ontology" (1950) distinguishing internal framework existence claims from pragmatic external framework choices.',
    intuitiveAnalogy:
      'Asking inside arithmetic "Are there prime numbers?" has a crisp true answer; asking "Do numbers REALLY exist outside any mathematical language?" is like asking whether the king in chess truly exists apart from adopting the rules of chess.',
    mechanism:
      'In "Elimination of Metaphysics" (1932), Carnap argues metaphysical words like "Nothing" or "Absolute" masquerade as factual names while expressing an existential "attitude toward life" better suited to music. In ESO (1950), adopting an abstract framework (numbers, properties) is a pragmatic decision judged by fruitfulness, not a metaphysical ontological discovery.',
    nuanceAndEdgeCases:
      'Many overlook Carnap’s generosity in ESO: unlike strict nominalists, Carnap warmly accepts speaking of numbers, propositions, and physical things *inside* useful semantic frameworks—deflating metaphysical realism without banning abstract math.',
    argueAndTeachPlaybook:
      'Contrast Carnap’s external framework pragmatism with Quine’s "On What There Is": Carnap preserves a sharp pragmatic-internal vs. theoretical boundary that Quine collapses into one ontological web.',
    linkedConceptIds: ['vienna-circle-verificationism-protocols', 'rorty-antirepresentationalism-ironism', 'heidegger-dasein-care-authenticity'],
    linkedSuiteIds: ['logic', 'metaphysics', 'recent-philosophy'],
    primarySource: 'Carnap, "The Elimination of Metaphysics Through Logical Analysis of Language" (1932); "Empiricism, Semantics, and Ontology" (1950)',
    recallAnchor: 'Metaphysics mistakes expressive attitudes for syntax; internal existence is logical, external framework choice is purely pragmatic.',
  },

  // =========================================================================
  // 5. EXISTENTIALISM & PHILOSOPHY OF EXISTENCE (6 concepts)
  // =========================================================================
  {
    id: 'kierkegaard-spheres-leap-subjectivity',
    name: 'Kierkegaard’s Three Spheres, Paradox & "Truth Is Subjectivity"',
    tier: 'Basic',
    subfield: SF.EXISTENTIALISM,
    definition:
      'Søren Kierkegaard’s existential psychology of human development across three existence-spheres (Aesthetic immediacy, Ethical duty, and Religious inwardness), culminating in passionate individual appropriation ("truth is subjectivity") and the leap of faith into the Paradox beyond Hegelian mediation.',
    intuitiveAnalogy:
      'Reading a flawless culinary encyclopedia won’t nourish a starving traveler—objective speculation tells you *what* exists in general, while subjective truth is the *how* of actually staking your life on a truth in uncertainty.',
    mechanism:
      'In Either/Or, the Aesthetic life of endless novelty inevitably breeds boredom and despair; the Ethical sphere introduces stable commitment yet breaks against sin and the divine Paradox (Fear and Trembling; Philosophical Fragments), leaving the single individual confronting anxiety ("freedom’s dizziness") without crowd or systemic guarantees.',
    nuanceAndEdgeCases:
      'Kierkegaard’s pseudonymous method (Johannes de Silentio, Johannes Climacus, Anti-Climacus) requires careful attribution—and "truth is subjectivity" never denies objective mathematical or historical facts; it addresses ethical-religious existence where detached spectatorship misses the point.',
    argueAndTeachPlaybook:
      'Always pair Kierkegaard’s "The crowd is untruth" with his reminder that objective inquiry is right for math and physics—subjectivity governs how an existing agent lives ethical and spiritual commitments.',
    linkedConceptIds: ['existential-freedom-ambiguity', 'nietzsche-genealogy-ressentiment-amor-fati', 'schelling-naturphilosophie-identity'],
    linkedSuiteIds: ['ethics', 'axiology', 'western-philosophy'],
    primarySource: 'Kierkegaard, Either/Or (1843), Fear and Trembling (1843), Concept of Anxiety (1844), Concluding Unscientific Postscript (1846)',
    recallAnchor: 'Aesthetic boredom, ethical duty, religious paradox; subjectivity is passionate existential appropriation, not arbitrary whim.',
  },
  {
    id: 'nietzsche-genealogy-ressentiment-amor-fati',
    name: 'Nietzsche’s Master/Slave Morality, Perspectivism & Amor Fati',
    tier: 'Intermediate',
    subfield: SF.EXISTENTIALISM,
    definition:
      'Friedrich Nietzsche’s genealogical critique uncovering how "good and evil" arose via a slave revolt fueled by ressentiment against noble "good and bad," coupled with anti-dogmatic perspectivism ("only a perspective seeing"), the Death of God, and life-affirmation through Eternal Recurrence and amor fati.',
    intuitiveAnalogy:
      'Lambs calling birds of prey "evil" for eating lambs—and praising their own inability to hunt as "virtuous meekness"—moralizes powerlessness into a universal absolute.',
    mechanism:
      'In On the Genealogy of Morality, noble valuation affirms itself first ("good") and looks down casually on the vulgar ("bad"); powerless priestly ressentiment invents an imaginary "doer behind the deed" to blame strength as freely chosen evil. Facing nihilism after the Death of God (Gay Science §125), Nietzsche tests life-affirmation via Eternal Recurrence (§341): would you bless repeating every joy and agony infinitely?',
    nuanceAndEdgeCases:
      'Nietzsche’s perspectivism (GM III.12) does NOT equate all claims as equally arbitrary—more perspectives yield *greater* objectivity than any fiction of a "view from nowhere." Likewise, Will to Power is self-overcoming and creative interpretation, never crude political militarism.',
    argueAndTeachPlaybook:
      'Contrast Nietzsche’s active creation of values (amor fati) with passive nihilism: the Death of God isn’t a victory lap, it’s a terrifying crisis risking herd conformity ("the Last Man") unless overcome.',
    linkedConceptIds: ['kierkegaard-spheres-leap-subjectivity', 'foucault-episteme-genealogy-biopower', 'nishitani-sunyata-nihilism-emptiness'],
    linkedSuiteIds: ['ethics', 'axiology', 'social-philosophy'],
    primarySource: 'Nietzsche, The Gay Science §§125, 341 (1882/1887); On the Genealogy of Morality Essays I & III (1887); Ecce Homo',
    recallAnchor: 'Ressentiment moralizes weakness; more perspectives sharpen objectivity; amor fati wills life’s eternal return.',
  },
  {
    id: 'heidegger-dasein-care-authenticity',
    name: 'Heidegger’s Fundamental Ontology: Being-in-the-World, Angst & Care',
    tier: 'Advanced',
    subfield: SF.EXISTENTIALISM,
    definition:
      'Martin Heidegger’s re-asking of the Question of Being (Seinsfrage) via an existential analytic of Dasein: normally absorbed in pragmatic equipment (Zuhandenheit) and anonymous conformity (Das Man), Dasein is torn open in Angst toward owning its unified temporal Care (Sorge) and finite Being-toward-death.',
    intuitiveAnalogy:
      'Using a hammer smoothly makes it invisible (ready-to-hand); only when the head snaps off do you stare at it as an isolated wooden-iron object (present-at-hand)—just as Angst strips away daily busywork to reveal your finite existence.',
    mechanism:
      'Rejecting Descartes’s isolated mental substance, Heidegger shows Dasein is fundamentally Being-in-the-world structured by Care (thrownness/past, falling/present, projection/future). Conscience calls Dasein out of average everydayness ("the Anyone") to anticipate its ownmost, non-relational possibility: death (Being and Time §§50–53).',
    nuanceAndEdgeCases:
      'In his 1947 "Letter on Humanism," Heidegger explicitly disavows Sartrean existentialism: Being and Time is fundamental ontology asking about the meaning of Being (alētheia / unconcealment), NOT subjective philosophical anthropology glorifying human will.',
    argueAndTeachPlaybook:
      'Never call Heidegger’s Zuhandenheit mere "subjective usefulness": practical coping reveals equipment’s own relational worldhood *prior* to theoretical detached staring (Vorhandenheit).',
    linkedConceptIds: ['sartre-for-itself-bad-faith-look', 'carnap-internal-external-frameworks', 'nishitani-sunyata-nihilism-emptiness'],
    linkedSuiteIds: ['phenomenology', 'metaphysics', 'philosophy-of-technology'],
    primarySource: 'Heidegger, Being and Time §§4, 15–16, 27, 40–44, 50–53 (1927); "Letter on Humanism" (1947)',
    recallAnchor: 'Equipment vanishes in smooth use; Angst shatters Das Man; Dasein’s temporal Care confronts Being-toward-death.',
  },
  {
    id: 'sartre-for-itself-bad-faith-look',
    name: 'Sartre’s Being-for-Itself, Radical Freedom, Bad Faith & The Look',
    tier: 'Basic',
    subfield: SF.EXISTENTIALISM,
    definition:
      'Jean-Paul Sartre’s dualist ontology separating inert, self-identical objects (being-in-itself / en-soi) from nihilating, self-transcending consciousness (being-for-itself / pour-soi), generating radical freedom, anguish, double-edged self-deception (bad faith), and agonistic conflict under the Other’s Look.',
    intuitiveAnalogy:
      'At the keyhole you are pure unreflective attention; the instant footsteps creak behind you, shame freezes you into an object seen from outside—revealing both your vulnerability to others and your inability to coincide with a fixed label like an inkwell.',
    mechanism:
      'Because consciousness always secretes a gap of nothingness between itself and its past/motives, we are "condemned to be free." Bad faith attempts to flee this burden either by pretending I am merely a deterministic role/facticity (the over-acting waiter) or pretending my past/body imposes zero constraints on my transcendence.',
    nuanceAndEdgeCases:
      'Sartre’s later Critique of Dialectical Reason (1960) sharply tempers early hyper-individualism: material scarcity and "practico-inert" social structures severely channel individual projects, shifting focus to historical class praxis and "fused groups."',
    argueAndTeachPlaybook:
      'Emphasize both arrows of bad faith (collapsing transcendence -> facticity AND collapsing facticity -> pure transcendence) and contrast early Being and Nothingness with Sartre’s later Critique.',
    linkedConceptIds: ['existential-freedom-ambiguity', 'beauvoir-ambiguity-immanence-transcendence', 'heidegger-dasein-care-authenticity'],
    linkedSuiteIds: ['phenomenology', 'ethics', 'social-philosophy'],
    primarySource: 'Sartre, Being and Nothingness (1943); Existentialism Is a Humanism (1946); Critique of Dialectical Reason (1960)',
    recallAnchor: 'Consciousness is a gap of nothingness; bad faith flees either facticity or transcendence; the Look reveals being-for-others.',
  },
  {
    id: 'beauvoir-ambiguity-immanence-transcendence',
    name: 'Beauvoir’s Situated Ethics, Woman as Other & Concrete Liberation',
    tier: 'Intermediate',
    subfield: SF.EXISTENTIALISM,
    definition:
      'Simone de Beauvoir’s ethical and feminist existentialism diagnosing human existence as irreducibly ambiguous (simultaneously free subject and mortal embodied object), exposing how patriarchy confines women to repetitive immanence as "the Other" while tying individual freedom inseparably to freeing others.',
    intuitiveAnalogy:
      'If human freedom is a builder sketching future horizons, systemic oppression locks half the species indoors polishing the same furniture over and over (immanence) while crowning the male subject as default universal humanity.',
    mechanism:
      'In The Ethics of Ambiguity, Beauvoir maps failed stances toward freedom (the sub-man, serious man, nihilist, adventurer) to prove concrete transcendence needs an open human future sustained by other free agents. In The Second Sex, historical, economic, and mythic structures—never innate biological destiny—produce woman as secondary "Other."',
    nuanceAndEdgeCases:
      'Beauvoir explicitly preserves ontological freedom even inside oppression yet sharply distinguishes it from concrete power (freedom of action): oppressors actively block concrete opportunities while tempting the oppressed into complicity with bad-faith immanence.',
    argueAndTeachPlaybook:
      'Highlight Beauvoir’s structural advance over early Sartre: she bridges phenomenology, Hegelian recognition, and historical materialism without erasing individual moral accountability.',
    linkedConceptIds: ['existential-freedom-ambiguity', 'sartre-for-itself-bad-faith-look', 'hegel-sittlichkeit-recognition'],
    linkedSuiteIds: ['social-philosophy', 'ethics', 'phenomenology'],
    primarySource: 'Simone de Beauvoir, The Ethics of Ambiguity (1947); The Second Sex (1949)',
    recallAnchor: 'Ambiguity marries situated body and open project; to will oneself free requires willing others free.',
  },
  {
    id: 'camus-marcel-absurd-mystery',
    name: 'Camus’s Absurd Revolt vs. Marcel’s Mystery, Fidelity & Being vs. Having',
    tier: 'Basic',
    subfield: SF.EXISTENTIALISM,
    definition:
      'Two sharply contrasting responses to twentieth-century alienation: Albert Camus’s lucid refusal of both physical and "philosophical suicide" in Sisyphus’s absurd revolt and measured solidarity (The Rebel), alongside Gabriel Marcel’s Christian existential distinction between solvable "problems" and participatory "mysteries."',
    intuitiveAnalogy:
      'Fixing a broken carburetor is a "problem" standing wholly in front of you; love, suffering, or embodied existence is a "mystery" you are already standing inside—turning it into a cold technical possession ("having") destroys what makes it live ("being").',
    mechanism:
      'Camus rejects Kierkegaard’s leap as "philosophical suicide," urging Sisyphus to affirm lucid revolt, freedom, and passion—and later anchors ethics in solidarity ("I rebel—therefore we exist," warning against revolutionary excess via Mediterranean mesure). Marcel’s secondary reflection recovers ontological mystery, availability (disponibilité), and creative fidelity.',
    nuanceAndEdgeCases:
      'Notably, Camus famously denied being an existentialist (criticizing Sartre’s political messianism and Kierkegaard’s leaps), and Marcel coined the label "Christian Socratism" while emphasizing intersubjective hope ("I hope in thee for us") against Sartrean isolation.',
    argueAndTeachPlaybook:
      'Pair Camus and Marcel to break the "existentialism = bleak French atheism" cliché: show how lucid revolt without transcendence faces Marcel’s participatory fidelity.',
    linkedConceptIds: ['kierkegaard-spheres-leap-subjectivity', 'sartre-for-itself-bad-faith-look', 'nietzsche-genealogy-ressentiment-amor-fati'],
    linkedSuiteIds: ['ethics', 'axiology', 'aesthetics'],
    primarySource: 'Camus, The Myth of Sisyphus (1942) & The Rebel (1951); Gabriel Marcel, Being and Having (1935) & The Mystery of Being (1950)',
    recallAnchor: 'Camus’s Sisyphus holds the absurd without leaping; Marcel replaces external "having" problems with lived "being" mysteries.',
  },

  // =========================================================================
  // 6. STRUCTURALISM, POST-STRUCTURALISM & CRITICAL THEORY (6 concepts)
  // =========================================================================
  {
    id: 'saussure-levi-strauss-barthes',
    name: 'Structuralist Revolution: Saussure’s Arbitrariness, Lévi-Strauss & Barthes',
    tier: 'Intermediate',
    subfield: SF.STRUCTURALISM_CRITICAL,
    definition:
      'The structuralist paradigm founded by Ferdinand de Saussure’s semiology—treating signs as arbitrary pairings of signifier (sound-image) and signified (concept) whose value arises strictly from systemic differences—expanded by Claude Lévi-Strauss to kinship/myth and by Roland Barthes to bourgeois mythologies and the "Death of the Author."',
    intuitiveAnalogy:
      'A chess knight has zero power because of the wood it’s carved from; replace a lost wooden knight with a bottle cap and it keeps full meaning—because value belongs strictly to differential moves inside the system.',
    mechanism:
      'By prioritizing synchronic differential langue over individual parole, structuralism explains cultural myths (Lévi-Strauss’s bricolage and binary oppositions) and ideological naturalization (Barthes’s second-order semiological system turning historical signs into seemingly eternal "nature").',
    nuanceAndEdgeCases:
      'Barthes himself famously bridged Structuralism into Post-Structuralism: in Mythologies (1957) he decoded rigid ideological structures, while by "The Death of the Author" (1967) and S/Z (1970) he celebrated plural "writerly" texts open to reader interplay.',
    argueAndTeachPlaybook:
      'Clarify "arbitrariness" carefully: it means unmotivated by natural resemblance between sound and thing (cat vs. chat), NOT that an individual speaker can arbitrarily invent words tomorrow.',
    linkedConceptIds: ['derrida-iterability-pharmakon-trace', 'foucault-episteme-genealogy-biopower', 'poststructuralist-power-differance'],
    linkedSuiteIds: ['social-philosophy', 'aesthetics', 'recent-philosophy'],
    primarySource: 'Saussure, Course in General Linguistics (1916); Lévi-Strauss, The Savage Mind (1962); Barthes, Mythologies (1957) & "The Death of the Author" (1967)',
    recallAnchor: 'Signs mean by systemic difference, not natural essence; myth turns historical ideology into apparent nature.',
  },
  {
    id: 'foucault-episteme-genealogy-biopower',
    name: 'Foucault’s Archaeology of Epistémès, Panopticism & Biopolitics',
    tier: 'Intermediate',
    subfield: SF.STRUCTURALISM_CRITICAL,
    definition:
      'Michel Foucault’s three-phase historical inquiry: Archaeology excavating unconscious rules governing what counts as knowledge in an epoch (épistémès), Genealogy tracing how disciplinary institutions (Panopticon) and biopower produce modern normalized subjects, and late Ethics examining ancient "care of the self."',
    intuitiveAnalogy:
      'Imagine discovering that the rules determining who counts as "mad," "criminal," or "normal" aren’t timeless discoveries carved in stone, but historical guardrails rebuilt across clinics, schools, and prisons.',
    mechanism:
      'Rather than purely negative sovereign repression ("say no"), modern power works productively through surveillance, examination, confession (scientia sexualis), and statistical population management (biopower fostering life vs. letting die), braiding truth-games and agency together.',
    nuanceAndEdgeCases:
      'Foucault does NOT deny individual agency or scientific reality: "Where there is power, there is resistance" (History of Sexuality Vol. 1), and his late turn to ancient Greek/Roman parrhēsia and self-fashioning highlights ethical practices of freedom within historical constraints.',
    argueAndTeachPlaybook:
      'Always map Foucault’s trajectory clearly: Archaeology (discursive épistémès) -> Genealogy (power/knowledge, discipline, biopower) -> Ethics (techniques of the self)—never freezing him as "power cancels all resistance."',
    linkedConceptIds: ['poststructuralist-power-differance', 'nietzsche-genealogy-ressentiment-amor-fati', 'habermas-communicative-rationality-lifeworld'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy', 'philosophy-of-science'],
    primarySource: 'Foucault, The Order of Things (1966), Discipline and Punish (1975), History of Sexuality Vol. 1 (1976) & Vol. 3 (1984)',
    recallAnchor: 'Epistémès organize knowledge; disciplinary norms and biopower constitute subjects; power always spawns resistance.',
  },
  {
    id: 'derrida-iterability-pharmakon-trace',
    name: 'Derrida’s Deconstruction: Trace, Supplement, Pharmakon & Iterability',
    tier: 'Expert',
    subfield: SF.STRUCTURALISM_CRITICAL,
    definition:
      'Jacques Derrida’s deconstructive strategy demonstrating that classical metaphysical binaries (speech/writing, nature/culture, presence/absence) depend on an excluded secondary term (the supplement, pharmakon, trace) whose structural iterability already inhabits and unsettles the supposed pure origin.',
    intuitiveAnalogy:
      'Just as a dictionary defines every word solely via pointers to other words with no magical word outside the dictionary ending the trail, every "pure original presence" already bears the trace of repetition and difference.',
    mechanism:
      'In Plato’s Phaedrus, writing is rejected as a dangerous pharmakon (both poison and remedy); in Rousseau, culture/writing is a "dangerous supplement" both added onto nature and exposing an original lack in nature itself. In Speech and Phenomena, even Husserl’s silent inner monologue relies on repeatable signs, preventing pure unmediated self-presence.',
    nuanceAndEdgeCases:
      'Deconstruction is NOT destruction or relativistic wordplay: Derrida rigorously reads texts from inside their own assumptions, insisting in Limited Inc that iterability makes communication possible while ensuring no single authorial intention can seal off context permanently.',
    argueAndTeachPlaybook:
      'Remember the two-step deconstructive move: (1) reverse a hidden hierarchy inside the text (speech > writing), then (2) displace the entire binary by showing the excluded feature (arche-writing/trace) is the condition of both poles.',
    linkedConceptIds: ['poststructuralist-power-differance', 'saussure-levi-strauss-barthes', 'deleuze-difference-rhizome-immanence'],
    linkedSuiteIds: ['recent-philosophy', 'phenomenology', 'epistemology'],
    primarySource: 'Derrida, Speech and Phenomena (1967), Of Grammatology (1967), Dissemination (1972), Limited Inc (1988)',
    recallAnchor: 'The excluded supplement haunts the pure origin; iterability enables meaning while preventing self-sealed presence.',
  },
  {
    id: 'deleuze-difference-rhizome-immanence',
    name: 'Deleuze’s Critique of Representation, Univocity of Being & Rhizome',
    tier: 'Expert',
    subfield: SF.STRUCTURALISM_CRITICAL,
    definition:
      'Gilles Deleuze’s anti-Hegelian metaphysics of pure difference-in-itself and univocal immanence (Difference and Repetition), together with Félix Guattari’s non-hierarchical "rhizome," deterritorialization, and "lines of flight" opposing arborescent binary trees and transcendent negative dialectic.',
    intuitiveAnalogy:
      'Classical philosophy thinks like an oak tree—one central trunk (Identity) branching downward into pre-ordered categories; Deleuze and Guattari think like ginger or crabgrass (a rhizome), connecting sideways from any point to any point without a master root.',
    mechanism:
      'Rejecting the "dogmatic image of thought" that subordinates difference to prior identity and Platonic/Hegelian representation, Deleuze reads Spinoza, Scotus, and Nietzsche to defend the univocity of Being ("Being is said in a single sense of all differing particulars") and affirmative active force over Hegelian contradiction.',
    nuanceAndEdgeCases:
      'Unlike Derrida (who works largely inside textual/metaphysical deconstruction of presence), Deleuze builds a positive constructive ontology of virtual/actual multiplicities and explicitly declares himself a pure metaphysician ("I feel myself a pure metaphysician").',
    argueAndTeachPlaybook:
      'Draw the sharp post-structuralist fault line: Derrida deconstructs metaphysical presence from within texts; Deleuze builds an affirmative Spinozist-Nietzschean ontology of becoming against Hegel’s negative dialectics.',
    linkedConceptIds: ['derrida-iterability-pharmakon-trace', 'spinoza-substance-monism-parallelism', 'nietzsche-genealogy-ressentiment-amor-fati'],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy', 'aesthetics'],
    primarySource: 'Deleuze, Nietzsche and Philosophy (1962), Difference and Repetition (1968); Deleuze & Guattari, A Thousand Plateaus (1980)',
    recallAnchor: 'Difference precedes identity; Being speaks univocally across multiplicities; rhizomes outgrow hierarchical trees.',
  },
  {
    id: 'horkheimer-adorno-dialectic-enlightenment',
    name: 'Critical Theory: Instrumental Reason, Culture Industry & Negative Dialectics',
    tier: 'Advanced',
    subfield: SF.STRUCTURALISM_CRITICAL,
    definition:
      'Frankfurt School Critical Theory (Max Horkheimer, Theodor W. Adorno) contrasting emancipatory "Critical Theory" with status-quo "Traditional Theory," tracing how Enlightenment’s instrumental domination of nature (Odysseus and the Sirens) flips into mythic barbarism and the standardized Culture Industry—leaving Adorno’s Negative Dialectics to defend the non-identical against totalizing systems.',
    intuitiveAnalogy:
      'Odysseus ties himself to the mast and plugs his sailors’ ears to outsmart the Sirens’ song—winning technical self-preservation over nature only by repressing sensuous joy inside himself and imposing rigid class division on his crew.',
    mechanism:
      'When reason reduces itself to pure means-ends calculation (instrumental/subjective reason), every value becomes arbitrary while society administers humans like raw material through mass media (Culture Industry). Unlike Hegel’s affirmative reconciliation, Adorno’s Negative Dialectics refuses conceptual triumphalism: "the whole is the false."',
    nuanceAndEdgeCases:
      'Dialectic of Enlightenment does NOT reject reason or advocate irrationalism—Horkheimer and Adorno explicitly state enlightenment must "reflect on itself" to rescue genuine emancipatory reason from self-destructive instrumentalism.',
    argueAndTeachPlaybook:
      'Pair Horkheimer’s 1937 essay (Traditional Theory mimics neutral physics; Critical Theory reflects on social emancipation) with Adorno’s inversion of Hegel ("The whole is the false").',
    linkedConceptIds: ['habermas-communicative-rationality-lifeworld', 'hegel-sittlichkeit-recognition', 'foucault-episteme-genealogy-biopower'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy', 'aesthetics'],
    primarySource: 'Horkheimer, "Traditional and Critical Theory" (1937); Horkheimer & Adorno, Dialectic of Enlightenment (1944/1947); Adorno, Negative Dialectics (1966)',
    recallAnchor: 'Unchecked instrumental mastery flips enlightenment back into myth; negative dialectics guards the non-identical remainder.',
  },
  {
    id: 'habermas-communicative-rationality-lifeworld',
    name: 'Habermas’s Communicative Action, Lifeworld Colonization & Discourse Ethics',
    tier: 'Advanced',
    subfield: SF.STRUCTURALISM_CRITICAL,
    definition:
      'Jürgen Habermas’s second-generation Critical Theory shifting from the "philosophy of consciousness" (isolated subject dominating objects) to intersubjective communicative rationality—arguing modern crises stem from money and bureaucratic power "colonizing the lifeworld," while redeeming moral objectivity via Discourse Ethics.',
    intuitiveAnalogy:
      'Markets and state agencies are terrific tools for shipping freight and administering taxes, until bureaucratic logic marches inside families, friendships, and classrooms—turning shared dialogue into transactional scoring.',
    mechanism:
      'Whenever speakers try to reach understanding, they raise three criticizable validity claims: propositional truth, normative rightness, and expressive sincerity. Discourse Ethics formalizes universalizability (Principle U: valid norms must be freely acceptable to all affected regarding their consequences) inside an uncoerced public sphere.',
    nuanceAndEdgeCases:
      'In The Philosophical Discourse of Modernity, Habermas charges Foucault and Derrida with "performative contradiction"—using rational critique while undermining the normative validity standards that give critique binding force.',
    argueAndTeachPlaybook:
      'Use Habermas to construct a clean 3-way debate: Adorno (reason nearly trapped by domination) vs. Foucault (reason entangled with power regimes) vs. Habermas (communicative reason remains an "unfinished modern project").',
    linkedConceptIds: ['horkheimer-adorno-dialectic-enlightenment', 'foucault-episteme-genealogy-biopower', 'dewey-addams-experimental-democracy'],
    linkedSuiteIds: ['social-philosophy', 'political-philosophy', 'ethics'],
    primarySource: 'Habermas, Structural Transformation of the Public Sphere (1962), Theory of Communicative Action (1981), Moral Consciousness and Communicative Action (1983)',
    recallAnchor: 'Reason lives in intersubjective dialogue, not solitary mastery; protect the communicative lifeworld from market-state colonization.',
  },

  // =========================================================================
  // 7. KYOTO SCHOOL & NON-WESTERN DIALOGUES (4 concepts)
  // =========================================================================
  {
    id: 'nishida-pure-experience-basho',
    name: 'Nishida Kitarō’s Pure Experience, Logic of Basho & Self-Contradictory Identity',
    tier: 'Intermediate',
    subfield: SF.KYOTO_COMPARATIVE,
    definition:
      'Japan’s foundational modern philosopher Nishida Kitarō’s progression from "pure experience" (An Inquiry into the Good) to the "Logic of Basho" (topos/place)—inverting Aristotle’s subject-logic into an encompassing predicate-horizon of Absolute Nothingness (Zettai Mu) and "absolutely contradictory self-identity."',
    intuitiveAnalogy:
      'Aristotle’s logic hunts for an ultimate grammatical subject ("Socrates is mortal") that never becomes a predicate; Nishida reverses the lens toward the infinite open canvas (basho) allowing both light and shadow, subject and object, to appear without becoming a fixed painted thing itself.',
    mechanism:
      'To overcome the psychologistic subjectivism critics saw in Pure Experience, Nishida constructs concentric places (basho): (1) the field of Being (natural objects), (2) the field of Relative Nothingness (oppositional consciousness), and (3) the field of Absolute Nothingness—where individual and world mutually determine each other in "absolutely contradictory self-identity" and religious "inverse correspondence" (gyaku-taiō).',
    nuanceAndEdgeCases:
      'Crucially, Nishida’s Logic of Basho is NOT Hegelian identity erasing contradiction into a final totality, nor a mystical blur: "absolutely contradictory self-identity" insists the one and the many remain irreducibly distinct precisely in their non-dual encounter.',
    argueAndTeachPlaybook:
      'Teach Nishida via his explicit pivot against Aristotle and Kant: Aristotle grounds reality in the grammatical subject (substance); Kant grounds knowledge in the transcendental ego; Nishida discovers the enveloping predicate-place of Absolute Nothingness.',
    linkedConceptIds: ['tanabe-logic-of-species-metanoetics', 'nishitani-sunyata-nihilism-emptiness', 'james-radical-empiricism-will-to-believe'],
    linkedSuiteIds: ['metaphysics', 'epistemology', 'western-philosophy'],
    primarySource: 'Nishida Kitarō, An Inquiry into the Good (1911), "Basho" (1926), "The Logic of the Place of Nothingness and the Religious Worldview" (1945)',
    recallAnchor: 'Pure experience precedes subject-object splits; Absolute Nothingness is the non-reified place (basho) hosting all beings.',
  },
  {
    id: 'tanabe-logic-of-species-metanoetics',
    name: 'Tanabe Hajime’s Logic of Species, Absolute Mediation & Metanoetics (Zangedō)',
    tier: 'Expert',
    subfield: SF.KYOTO_COMPARATIVE,
    definition:
      'Tanabe Hajime’s dialectical critique of Nishida’s intuitive basho—first formulating a triadic "Logic of Species" mediating individual, socio-historical species, and universal humanity through Absolute Nothingness, then pivoting post-WWII to "Philosophy as Metanoetics" (Zangedō) grounded in reason’s self-shattering and Pure Land Other-power (tariki).',
    intuitiveAnalogy:
      'Where Kant asks what pure reason can legitimately build on its own power (jiriki), Tanabe watches reason shatter against historical guilt and antinomies—and builds philosophy from the ashes of repentance (zange) converted by transcendent Other-power.',
    mechanism:
      'Tanabe faults Nishida for treating Absolute Nothingness as a semi-mystical aesthetic contemplation rather than active historical mediation: Absolute Nothingness exists ONLY as "absolute mediation" negating both arrogant ego and idolized nation-state species. In Zangedō (1946), "Absolute Critique" turns Kant’s self-critique inward until autonomous reason dies and resurrects via Shinran’s tariki.',
    nuanceAndEdgeCases:
      'Students must distinguish Tanabe’s 1930s wartime "Logic of Species" entanglement (which he painfully confronted) from his 1946 Metanoetics penitence, and recognize how his late "Philosophy of Death" (Memento Mori) criticizes Heidegger’s solitary Being-toward-death in favor of communal resurrection.',
    argueAndTeachPlaybook:
      'Contrast Nishida (Zen-inflected basho intuition) with Tanabe (Pure Land tariki + Hegelian absolute mediation): the Kyoto School isn’t monolithic—its brightest internal debate is Nishida vs. Tanabe!',
    linkedConceptIds: ['nishida-pure-experience-basho', 'nishitani-sunyata-nihilism-emptiness', 'hegel-sittlichkeit-recognition'],
    linkedSuiteIds: ['ethics', 'political-philosophy', 'social-philosophy'],
    primarySource: 'Tanabe Hajime, "Logic of the Species" (1934–1939); Philosophy as Metanoetics (Zangedō toshite no tetsugaku, 1946)',
    recallAnchor: 'Nothingness works only as dialectical mediation; when autonomous reason shatters in metanoia, Other-power raises it anew.',
  },
  {
    id: 'nishitani-sunyata-nihilism-emptiness',
    name: 'Nishitani Keiji’s Overcome Nihilism: Field of Śūnyatā & Absolute Nothingness',
    tier: 'Advanced',
    subfield: SF.KYOTO_COMPARATIVE,
    definition:
      'Nishitani Keiji’s magisterial confrontation with European nihilism and scientific mechanization in Religion and Nothingness: tracing the breakdown of the ego-centered "field of consciousness" into the abyssal "field of nihility" (Nietzsche, Sartre, Heidegger), and breaking through nihilism itself onto the affirmative Mahāyāna "field of emptiness" (Śūnyatā).',
    intuitiveAnalogy:
      'Stage 1 (Consciousness) clings to "I am a solid self facing solid things." Stage 2 (Nihility) watches that solidity dissolve into a dark void beneath your feet. Stage 3 (Śūnyatā) realizes emptiness isn’t a dark void behind things—fire burns truly *as* fire precisely on the home-ground of non-substantial emptiness.',
    mechanism:
      'Unlike relative nihility (Sartre’s néant or Nietzsche’s incomplete active nihilism, which still stare at emptiness as an objectified "nothing"), Śūnyatā empties emptiness itself—revealing "circuminsessional interpenetration" (egō) where every single thing serves as master and servant sustaining every other thing in non-teleological, open circularity.',
    nuanceAndEdgeCases:
      'Notice Nishitani’s sharp philosophical diagnosis of modern science and technology: mechanization doesn’t merely threaten religion from outside; both mechanistic materialism and existential nihility reveal the same collapse of substantialist essence, pointing inward to Śūnyatā.',
    argueAndTeachPlaybook:
      'Map Nishitani’s three-field staircase clearly: Field of Consciousness (Descartes/Kant) -> Field of Nihility (Nietzsche/Sartre/Heidegger) -> Field of Śūnyatā (Zen/Nāgārjuna/Nishitani)—showing why Sartrean nothingness remains stuck on Step 2.',
    linkedConceptIds: ['nishida-pure-experience-basho', 'tanabe-logic-of-species-metanoetics', 'nietzsche-genealogy-ressentiment-amor-fati'],
    linkedSuiteIds: ['indian-philosophy', 'metaphysics', 'philosophy-of-technology'],
    primarySource: 'Nishitani Keiji, The Self-Overcoming of Nihilism (1949); Religion and Nothingness (Shūkyō to wa nanika, 1961)',
    recallAnchor: 'Pass through nihility to empty emptiness itself: on the field of Śūnyatā, each thing is truly itself by interpenetrating all.',
  },
  {
    id: 'comparative-hellenistic-kyoto-kenosis',
    name: 'Cross-Traditional Bridges: Pyrrhonian/Stoic Therapy, Nāgārjuna & Kyoto Kenosis',
    tier: 'Expert',
    subfield: SF.KYOTO_COMPARATIVE,
    definition:
      'Rigorous structural comparison linking Western and Kyoto School traditions without flattening differences: juxtaposing Pyrrhonian non-assertion (aphasia/epoche) with Madhyamaka/Zen emptiness of views, Stoic cosmic sympathy with Kyoto circuminsession (egō), and Spinoza’s immanence with Nishida’s non-substantive Basho.',
    intuitiveAnalogy:
      'Parallel mountain trails may meet at an overlapping ridge—suspending essentialist grasping—yet one trail uses therapeutic Greek medicine to live quietly by custom while the Kyoto trail passes through Nietzschean nihilism into Zen-Pure Land self-emptying (kenosis).',
    mechanism:
      'Evaluating cross-traditional parallels requires isolating both the shared diagnostic move (anti-essentialism, dissolving ego-substantiality, self-canceling concepts like Sextus’s purgative vs. Śūnyatā emptying itself) AND the irreducible ontological divergence (Hellenistic immanent naturalism vs. Kyoto kenotic self-negation of the absolute).',
    nuanceAndEdgeCases:
      'Lazy comparative philosophy asserts "Pyrrho = Buddha" or "Spinoza = Nishida" uncritically. Rigorous scholarship catches exact splits: Spinoza grounds modes in a maximally positive self-subsisting *Substance* (Deus), whereas Nishida deliberately replaces substance with non-reified *Absolute Nothingness*; Sextus seeks passive tranquility *within* ordinary custom, whereas Nishitani demands existential breakthrough past nihility.',
    argueAndTeachPlaybook:
      'Use the "1 Shared Move + 1 Irreducible Gap" rule whenever teaching cross-cultural schools—protecting both genuine dialogue and historical textual accuracy.',
    linkedConceptIds: ['pyrrhonian-equipollence', 'nishitani-sunyata-nihilism-emptiness', 'spinoza-substance-monism-parallelism'],
    linkedSuiteIds: ['indian-philosophy', 'western-philosophy', 'metaphysics'],
    primarySource: 'Diogenes Laertius IX.61–63; Sextus Empiricus PH I.14–15; Nishida (1945); Nishitani, Religion and Nothingness Ch. 3–4',
    recallAnchor: 'Parallel cures against clinging diverge sharply: Spinoza affirms infinite Substance; Kyoto empties Substance into kenotic Śūnyatā.',
  },
];
