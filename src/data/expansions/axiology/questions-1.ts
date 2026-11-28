import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const questionsPart1: ExamQuestion[] = [
  // ================= BASIC (Q51 - Q88: 38 Questions) =================
  {
    id: 'ax-q51',
    number: 51,
    tier: 'Basic',
    subfield: SF.TAXONOMY,
    topic: 'Origin of the Term "Axiology"',
    sourceAnchor: 'Paul Lapie, Logique de la volonté (1902); Eduard von Hartmann, Grundriß der Axiologie (1908)',
    stem: 'Which early 20th-century philosophers popularized the technical term "axiology" (from Greek *axia*, worth/value) to designate the general theory of value across ethics, aesthetics, and economics?',
    options: [
      'Paul Lapie and Eduard von Hartmann',
      'Thales of Miletus and Anaximander',
      'Baruch Spinoza and Gottfried Wilhelm Leibniz',
      'John Locke and George Berkeley',
    ],
    correctIndex: 0,
    correctExplanation:
      'French philosopher Paul Lapie coined *axiologie* in 1902, and German philosopher Eduard von Hartmann systematically developed *Axiologie* as an autonomous branch of philosophy in his 1908 *Grundriß der Axiologie*.',
    teachingTakeaway:
      'Though Aristotle and Plato investigated the good, "axiology" as an explicit umbrella discipline emerged around 1902–1908 (Lapie and Hartmann).',
    distractorAnalysis: {
      1: {
        trapName: 'Pre-Socratic Archē Projection',
        whyTempting: 'Ancient Greeks coined *axia* ("worth").',
        refutation: 'Milesian pre-Socratics studied *archē* (cosmological first principles), not systematic value theory.',
      },
      2: {
        trapName: 'Early Modern Rationalism Confusion',
        whyTempting: 'Spinoza analyzes perfection and joy in the *Ethics*.',
        refutation: 'Neither Spinoza nor Leibniz used the term "axiology."',
      },
      3: {
        trapName: 'British Empiricism Swap',
        whyTempting: 'Locke wrote on pleasure and monetary value.',
        refutation: 'Locke and Berkeley predate the coinage of *axiology* by two centuries.',
      },
    },
  },
  {
    id: 'ax-q52',
    number: 52,
    tier: 'Basic',
    subfield: SF.TAXONOMY,
    topic: 'Plato’s Form of the Good (Republic VI)',
    sourceAnchor: 'Plato, Republic VI (508e–509b)',
    stem: 'In Plato’s *Republic* Book VI, what analogy does Socrates draw between the Sun and the Form of the Good (*idea tou agathou*)?',
    options: [
      'The Good is strictly a subjective opinion shared among Athenian citizens.',
      'As the Sun provides both light for visibility and nourishment for biological growth, the Good gives truth/intelligibility to the Forms and being (*ousia*) to knowable reality.',
      'The Good is identical to physical sunlight and warmth.',
      'The Good exists only inside sensory appetites.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the Sun Analogy (508e–509b), Socrates positions the Form of the Good "beyond being" (*epekeina tēs ousias*) in dignity and power, serving as the ultimate source of both epistemic intelligibility and ontological reality.',
    teachingTakeaway:
      'For Plato, the Good is not one utility among others—it is the supreme explanatory principle lighting up truth and being alike.',
    distractorAnalysis: {
      0: {
        trapName: 'Sophistic Conventionalism',
        whyTempting: 'Thrasymachus and Protagoras reduce justice/good to convention.',
        refutation: 'Plato introduces the Sun Analogy specifically to refute sophistic relativism.',
      },
      2: {
        trapName: 'Allegory Literalism',
        whyTempting: 'Socrates calls the Sun the offspring of the Good.',
        refutation: 'The Sun belongs to the visible realm as an image/analogue of the intelligible Form of the Good.',
      },
      3: {
        trapName: 'Hedonist Inversion',
        whyTempting: 'The *Republic* discusses appetitive desires in Book IV.',
        refutation: 'Plato distinguishes rational longing for the Good from irrational bodily appetites.',
      },
    },
  },
  {
    id: 'ax-q53',
    number: 53,
    tier: 'Basic',
    subfield: SF.WELLBEING,
    topic: 'Aristotle’s Rejection of Wealth and Honor as Highest Good',
    sourceAnchor: 'Aristotle, Nicomachean Ethics I.5 (1095b14–1096a10)',
    stem: 'In *Nicomachean Ethics* I.5, why does Aristotle disqualify both honor (*timē*) and wealth (*ploutos*) from being the *summum bonum* (*eudaimonia*)?',
    options: [
      'Because honor is purely illegal in Greek city-states and wealth is physically invisible.',
      'Because Aristotle believes poverty and humiliation are intrinsically superior.',
      'Because honor depends too superficially on those who bestow it rather than the possessor’s own activity, while wealth is plainly merely useful as a means toward something else.',
      'Because both are infinite and mathematically uncountable.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Aristotle notes that honor rests in the bestowers rather than the recipient (and we seek honor to be assured of our own goodness), whereas wealth is evidently *useful* (*chrēsimon*) solely for the sake of other things.',
    teachingTakeaway:
      'Aristotle’s quick elimination test: wealth fails finality (merely instrumental); honor fails stability and self-grounding (dependent on observers).',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Error',
        whyTempting: 'Greek philosophers sometimes critiqued oligarchy.',
        refutation: 'Athenian civic culture prized honor and property; Aristotle rejects them strictly on teleological grounds.',
      },
      1: {
        trapName: 'Cynic Misattribution',
        whyTempting: 'Diogenes mocked wealth and public praise.',
        refutation: 'Aristotle regards moderate external goods and earned honor as helpful, just not the highest good.',
      },
      3: {
        trapName: 'Mathematical Projection',
        whyTempting: 'Money comes in arbitrarily large sums.',
        refutation: 'Wealth fails because it is strictly instrumental, not because numbers are infinite.',
      },
    },
  },
  {
    id: 'ax-q54',
    number: 54,
    tier: 'Basic',
    subfield: SF.WELLBEING,
    topic: 'Aristotle’s Function (Ergon) Argument',
    sourceAnchor: 'Aristotle, Nicomachean Ethics I.7 (1097b22–1098a20)',
    stem: 'How does Aristotle’s *ergon* (function) argument connect human flourishing (*eudaimonia*) to rationality and virtue?',
    options: [
      'A human’s distinctive function is passive biological nutrition, shared equally with plants.',
      'A human’s distinctive function is physical speed and muscular strength.',
      'A human’s function is maximizing momentary pleasure without rational reflection.',
      'Just as a good flutist excels at playing the flute, the distinctive human function is rational activity of the soul—so the human good is active rational living performed well (in accordance with virtue).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Ruling out mere life (shared with plants) and bare sensation (shared with animals), Aristotle identifies rational soul-activity as the distinctive human *ergon*, concluding flourishing equals exercising reason excellently (*kat’ aretēn*).',
    teachingTakeaway:
      'Aristotle anchors value in active functioning: happiness isn’t a passive trophy, it is playing the human instrument with excellence.',
    distractorAnalysis: {
      0: {
        trapName: 'Nutritive Soul Confusion',
        whyTempting: 'Aristotle analyzes the nutritive soul in *De Anima*.',
        refutation: 'He explicitly eliminates nutrition and growth in EN I.7 as non-distinctive.',
      },
      1: {
        trapName: 'Vitalist Reduction',
        whyTempting: 'Athletes represent excellence in EN analogies.',
        refutation: 'Aristotle treats bodily vigor as subordinate to rational moral and intellectual activity.',
      },
      2: {
        trapName: 'Grazing-Cattle Rejection',
        whyTempting: 'Many people equate happiness with pleasure.',
        refutation: 'Aristotle mocks a life devoted solely to sensory enjoyment as fit for grazing cattle (EN I.5).',
      },
    },
  },
  {
    id: 'ax-q55',
    number: 55,
    tier: 'Basic',
    subfield: SF.TAXONOMY,
    topic: 'Stoic Lexicality vs. Aristo of Chios',
    sourceAnchor: 'Cicero, De Finibus III.50–54; Diogenes Laertius VII.160',
    stem: 'How did orthodox Stoics (Zeno and Chrysippus) differ from the heterodox Stoic Aristo of Chios regarding external things like health and sickness?',
    options: [
      'Orthodox Stoics distinguished preferred (*proēgmena*) from dispreferred indifferents by natural selective worth (*axia*), whereas Aristo denied any ranking among indifferents whatsoever.',
      'Aristo held health is the supreme good while Chrysippus claimed health is evil.',
      'Orthodox Stoics treated wealth as identical to moral virtue.',
      'Both agreed wealth adds half of moral happiness alongside virtue.',
    ],
    correctIndex: 0,
    correctExplanation:
      'While agreeing with Aristo that only virtue is *good* and only vice is *evil*, orthodox Stoics held that natural things have real selective value (*axia*), dividing indifferents into preferred (*proēgmena*) and dispreferred (*apoproēgmena*) to guide rational action.',
    teachingTakeaway:
      'Stoicism isn’t undifferentiated apathy: Zeno and Chrysippus rank health above illness as *preferred* (*proēgmenon*) without making health morally *good*.',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Attribution',
        whyTempting: 'Both positions appear in Cicero’s survey.',
        refutation: 'Aristo was actually the *more* austere rigorist, flattening all indifferents into absolute neutrality.',
      },
      2: {
        trapName: 'Peripatetic Collapse',
        whyTempting: 'Critics accused Stoics of secretly treating preferred things as goods.',
        refutation: 'Chrysippus adamantly insisted health brings zero addition to moral *eudaimonia*.',
      },
      3: {
        trapName: 'Aristotelian Compromise',
        whyTempting: 'Aristotle included moderate external goods inside flourishing.',
        refutation: 'Both orthodox Stoics and Aristo rejected Aristotle’s inclusion of externals in the highest good.',
      },
    },
  },
  {
    id: 'ax-q56',
    number: 56,
    tier: 'Basic',
    subfield: SF.WELLBEING,
    topic: 'Epicurus’s Threefold Classification of Desires',
    sourceAnchor: 'Epicurus, Letter to Menoeceus 127 & Principal Doctrine 29',
    stem: 'Which threefold taxonomy of desires does Epicurus teach to help students attain *ataraxia* (mental tranquility)?',
    options: [
      'Rational, irrational, and divine desires',
      'Natural and necessary; natural and unnecessary; and unnatural/empty (*kenodoxia*) desires',
      'Sensory, intellectual, and political desires',
      'Altruistic, egoistic, and aesthetic desires',
    ],
    correctIndex: 1,
    correctExplanation:
      'Epicurus divides desires into (1) natural and necessary (food, water, shelter, philosophy, friendship), (2) natural and unnecessary (fancy food, luxury sex), and (3) unnatural and empty (fame, statues, limitless wealth, immortality fears).',
    teachingTakeaway:
      'Epicurean tranquility works by pruning: satisfy natural-necessary needs simply, enjoy luxuries lightly when effortless, and eliminate empty desires altogether.',
    distractorAnalysis: {
      0: {
        trapName: 'Platonic Tripartite Confusion',
        whyTempting: 'Plato divides the soul in *Republic* IV.',
        refutation: 'Epicurus offers a pragmatic taxonomy of necessity vs. emptiness, not Plato’s spirited/rational/appetitive soul parts.',
      },
      2: {
        trapName: 'Generic Domain Grouping',
        whyTempting: 'Those cover broad spheres of life.',
        refutation: 'Epicurus specifically uses the twin axes *natural vs. unnatural* and *necessary vs. unnecessary*.',
      },
      3: {
        trapName: 'Modern Moral Tripartition',
        whyTempting: 'Modern ethics contrasts egoism and altruism.',
        refutation: 'Epicurus grounds even friendship within prudent katastematic living.',
      },
    },
  },
  {
    id: 'ax-q57',
    number: 57,
    tier: 'Basic',
    subfield: SF.WELLBEING,
    topic: 'Cyrenaic vs. Epicurean Hedonism',
    sourceAnchor: 'Diogenes Laertius II.86–93 (Aristippus) & X.136–137 (Epicurus)',
    stem: 'How did the Cyrenaic school (founded by Aristippus) disagree fundamentally with Epicurus within ancient hedonism?',
    options: [
      'Cyrenaics rejected all bodily pleasure, whereas Epicurus pursued extreme physical excess.',
      'Cyrenaics defended political asceticism over private enjoyment.',
      'Cyrenaics identified the highest good with active, intense present bodily (*kinetic*) pleasure rather than Epicurus’s static *katastematic* absence of pain.',
      'Cyrenaics equated pleasure strictly with mathematical contemplation.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Aristippus and the Cyrenaics dismissed mere absence of pain as "like the state of a sleeping corpse," insisting the good is positive, vibrant bodily pleasure in motion (*kinetic*), whereas Epicurus prized painless *aponia* and tranquil *ataraxia*.',
    teachingTakeaway:
      'Cyrenaics represent "carpe diem" sensory intensity; Epicurus represents calm equilibrium free of pain and fear.',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Polar Reversal',
        whyTempting: 'Both are ancient hedonist schools.',
        refutation: 'It was the Cyrenaics who prized vivid bodily pleasure and Epicurus who praised simple bread and water.',
      },
      1: {
        trapName: 'Cynic Name-Confusion',
        whyTempting: '"Cyrenaic" sounds visually close to "Cynic."',
        refutation: 'Cynics (Antisthenes, Diogenes) despised pleasure; Cyrenaics (from Cyrene) championed immediate bodily enjoyment.',
      },
      3: {
        trapName: 'Pythagorean Swap',
        whyTempting: 'Ancient thinkers revered mathematics.',
        refutation: 'Cyrenaics prioritized immediate somatic thrills, not abstract contemplation.',
      },
    },
  },
  {
    id: 'ax-q58',
    number: 58,
    tier: 'Basic',
    subfield: SF.TAXONOMY,
    topic: 'C. I. Lewis’s Inherent Value vs. Intrinsic Value',
    sourceAnchor: 'C. I. Lewis, An Analysis of Knowledge and Valuation (1946), Ch. XIII',
    stem: 'In C. I. Lewis’s value terminology, why does a great painting hanging in an empty museum possess *inherent* value rather than strict *intrinsic* value?',
    options: [
      'Because paintings cannot survive in isolation without air.',
      'Because in Lewis’s terminology only conscious money transactions carry intrinsic value.',
      'Because paintings only produce instrumental profit when auctioned.',
      'Because Lewis restricts "intrinsic value" strictly to direct conscious experiences, while using "inherent value" for an object’s objective capacity to yield valuable experience when directly perceived.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Lewis reserves *intrinsic value* for immediacy of felt experience itself, defining *inherent value* as an object’s real dispositional power to occasion intrinsically good experience upon presentation (distinct from *instrumental* means producing separate external effects).',
    teachingTakeaway:
      'Lewis keeps physical beauty objective (*inherent value*) without claiming insentient canvas experiences goodness on its own (*intrinsic value*).',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Conservation Trap',
        whyTempting: 'Physical artifacts need climate control.',
        refutation: 'Lewis’s distinction concerns consciousness vs. presented objects, not museum humidity.',
      },
      1: {
        trapName: 'Commercial Reduction',
        whyTempting: 'Auctions price artworks.',
        refutation: 'Exchange/market price is merely extrinsic instrumental value for Lewis.',
      },
      2: {
        trapName: 'Means-End Collapse',
        whyTempting: 'Inherent value produces experience.',
        refutation: 'Lewis explicitly separates producing experience upon contemplation (*inherent*) from external causal utility (*instrumental*).',
      },
    },
  },
  {
    id: 'ax-q59',
    number: 59,
    tier: 'Basic',
    subfield: SF.TAXONOMY,
    topic: 'Korsgaard’s Fourfold Grid (Intrinsic/Extrinsic × Final/Instrumental)',
    sourceAnchor: 'Christine Korsgaard, "Two Distinctions in Goodness" (1983)',
    stem: 'Which combination in Christine Korsgaard’s cross-cutting grid is standardly exemplified by a Swiss Army knife carried strictly for opening cans on camping trips?',
    options: [
      'Extrinsic and instrumental',
      'Intrinsic and final',
      'Extrinsic and final',
      'Intrinsic and instrumental',
    ],
    correctIndex: 0,
    correctExplanation:
      'A pocket knife’s value depends on external human needs and cans (extrinsic) and it is valued purely as a tool toward eating (instrumental).',
    teachingTakeaway:
      'Remember Korsgaard’s four combinations: pure bliss = intrinsic+final; heirloom/ceremony = extrinsic+final; tool = extrinsic+instrumental.',
    distractorAnalysis: {
      1: {
        trapName: 'Finality Over-Extension',
        whyTempting: 'Good craftsmanship feels admirable.',
        refutation: 'If carried *strictly* for opening cans, its role is wholly instrumental.',
      },
      2: {
        trapName: 'Heirloom Confusion',
        whyTempting: 'Korsgaard famously emphasizes the extrinsic-final cell.',
        refutation: 'Extrinsic-final fits treasured keepsakes or mink coats prized for their own sake, not utility openers.',
      },
      3: {
        trapName: 'Internal-Tool Misclassification',
        whyTempting: 'Sharp steel blades are internal physical properties.',
        refutation: 'Steel only has *value* relative to users and tough cans, so its value is extrinsic.',
      },
    },
  },
  {
    id: 'ax-q60',
    number: 60,
    tier: 'Basic',
    subfield: SF.TAXONOMY,
    topic: 'Moore’s Analogy Between "Good" and "Yellow"',
    sourceAnchor: 'G. E. Moore, Principia Ethica (1903), §7 & §10',
    stem: 'Why does G. E. Moore famously compare "good" to the color "yellow" in Chapter I of *Principia Ethica*?',
    options: [
      'To argue that good actions always emit golden light.',
      'To show that both are simple, unanalyzable notions incapable of definition by breaking them down into simpler constituent parts.',
      'To prove "good" is a physical wavelength measured by spectroscopy.',
      'To suggest moral truths vary wildly with eye pigmentation.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as you cannot define "yellow" in terms of physical light-vibrations (which are something *else* accompanying yellow) to someone who has never seen yellow, Moore argues "good" is a simple, irreducible notion distinct from any natural correlate.',
    teachingTakeaway:
      'The "yellow" analogy illustrates *simplicity and indefinability*—while noting yellow is *natural* and good is *non-natural*.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Colorism',
        whyTempting: 'Moore repeatedly compares yellow and good.',
        refutation: 'The parallel is purely structural (logical simplicity), never chromatic.',
      },
      2: {
        trapName: 'Naturalistic Reduction',
        whyTempting: 'Physics equates light perception with wavelengths.',
        refutation: 'Moore brings up light-vibrations explicitly to insist *light waves are NOT what "yellow" means*.',
      },
      3: {
        trapName: 'Subjectivist Projection',
        whyTempting: 'Colors depend partly on perceivers.',
        refutation: 'Moore treats goodness as strictly objective and mind-independent.',
      },
    },
  },
  {
    id: 'ax-q61',
    number: 61,
    tier: 'Basic',
    subfield: SF.TAXONOMY,
    topic: 'The Naturalistic Fallacy vs. Supernatural Metaphysics',
    sourceAnchor: 'G. E. Moore, Principia Ethica (1903), §25 & Ch. IV',
    stem: 'In Moore’s view, why does defining "good" as "what God commands" or "what fulfills our cosmic metaphysical destiny" STILL commit the Naturalistic Fallacy?',
    options: [
      'Because Moore treats any attempt to define "good" in terms of *another* property—whether empirical-natural or metaphysical/theological—as confusing two distinct notions.',
      'Because Moore denies God or metaphysics can ever be discussed in philosophy.',
      'Because "naturalistic" in 1903 meant purely botanical.',
      'Because divine commands apply only to geometry.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Chapter IV ("Metaphysical Ethics"), Moore explicitly explains that even non-empirical, supernatural definitions ("willed by God," "aligned with Absolute Spirit") commit the exact same error of identifying simple goodness with some other property.',
    teachingTakeaway:
      'Despite its name, Moore’s "Naturalistic Fallacy" hits supernatural/metaphysical reductions just as hard as biological or hedonic ones.',
    distractorAnalysis: {
      1: {
        trapName: 'Positivist Projection',
        whyTempting: 'Later logical positivists dismissed metaphysics as meaningless.',
        refutation: 'Moore was a Cambridge realist, not a verificationist positivist; he engages metaphysical ethics seriously.',
      },
      2: {
        trapName: 'Etymological Invention',
        whyTempting: 'The label sounds scientific.',
        refutation: 'Moore admits the name is slightly misleading when applied to metaphysical ethics yet retains it for the structural fallacy.',
      },
      3: {
        trapName: 'Scope Fabrication',
        whyTempting: 'Platonism links theology and mathematics.',
        refutation: 'Divine command theory directly targets moral goodness, which is why Moore refutes it in Ch. IV.',
      },
    },
  },
  {
    id: 'ax-q62',
    number: 62,
    tier: 'Basic',
    subfield: SF.TAXONOMY,
    topic: 'Indian Caturvarga: Trivarga vs. Mokṣa',
    sourceAnchor: 'Kauṭilya, Arthaśāstra I.7; Mahābhārata Śāntiparva',
    stem: 'In classical Indian value classification, what does the subset term *trivarga* denote within the broader fourfold *caturvarga* (*puruṣārthas*)?',
    options: [
      'The three Vedic gods Agni, Indra, and Soma',
      'The three earthly/worldly aims—*dharma* (righteous order), *artha* (material/political prosperity), and *kāma* (desire/pleasure)—taken prior to transcendent *mokṣa*',
      'Three types of logical syllogisms in Nyāya',
      'Three invalid fallacies of hedonism',
    ],
    correctIndex: 1,
    correctExplanation:
      'Classical Sanskrit texts routinely group *dharma, artha, and kāma* as the *trivarga* (the three aims structuring worldly social flourishing), while philosophical schools add *mokṣa* (liberation) to complete the *caturvarga*.',
    teachingTakeaway:
      '*Trivarga* organizes flourishing within embodied worldly life; *mokṣa* elevates *caturvarga* to unconditional transcendent finality.',
    distractorAnalysis: {
      0: {
        trapName: 'Deity Confusion',
        whyTempting: 'Early Vedic texts group major deities in triads.',
        refutation: 'The axiological *trivarga* refers strictly to the three worldly *puruṣārthas*.',
      },
      2: {
        trapName: 'Nyāya Hetvābhāsa Swap',
        whyTempting: 'Indian logic uses Sanskrit numbered lists.',
        refutation: 'Nyāya classifies five *hetvābhāsas* (pseudo-reasons), unrelated to *trivarga*.',
      },
      3: {
        trapName: 'Cārvāka Reduction Error',
        whyTempting: 'Cārvāka drops *dharma* and *mokṣa*.',
        refutation: 'Orthodox *trivarga* explicitly retains *dharma* as the normative regulator of *artha* and *kāma*.',
      },
    },
  },
  {
    id: 'ax-q63',
    number: 63,
    tier: 'Basic',
    subfield: SF.TAXONOMY,
    topic: 'Nyāya-Vaiśeṣika: Abhyudaya vs. Niḥśreyasa',
    sourceAnchor: 'Kaṇāda, Vaiśeṣika Sūtra 1.1.2; Vātsyāyana, Nyāyasūtrabhāṣya 1.1.1',
    stem: 'How does Kaṇāda’s *Vaiśeṣika Sūtra* distinguish the twin axiological fruits *abhyudaya* and *niḥśreyasa*?',
    options: [
      'Both mean identical momentary bodily thrills.',
      'Abhyudaya refers solely to agricultural taxes.',
      'Abhyudaya is worldly/heavenly prosperity and conditional elevation, whereas niḥśreyasa is the supreme, permanent, unconditioned good (final liberation from suffering).',
      'Niḥśreyasa is an inferior means to obtain abhyudaya.',
    ],
    correctIndex: 2,
    correctExplanation:
      '*Vaiśeṣika Sūtra* 1.1.2 defines dharma as that from which *abhyudaya* (worldly elevation/flourishing) and *niḥśreyasa* (the highest non-exhaustible good / liberation) arise, clearly ranking unconditional *niḥśreyasa* supreme.',
    teachingTakeaway:
      'Think of *abhyudaya* as conditional flourishing inside saṃsāra and *niḥśreyasa* as permanent unconditional finality.',
    distractorAnalysis: {
      0: {
        trapName: 'Cārvāka Collapse',
        whyTempting: 'Materialists deny liberation.',
        refutation: 'Nyāya-Vaiśeṣika vigorously defends *niḥśreyasa* beyond temporary sensory comfort.',
      },
      1: {
        trapName: 'Arthaśāstra Literalism',
        whyTempting: 'Economic prosperity uses related vocabulary.',
        refutation: 'In *Vaiśeṣika Sūtra*, *abhyudaya* covers cosmic/worldly well-being including *svarga* (heaven).',
      },
      3: {
        trapName: 'Means-End Inversion',
        whyTempting: 'Both are fruits of dharma.',
        refutation: 'If anything, disciplined worldly order prepares the agent for supreme *niḥśreyasa*, never the reverse.',
      },
    },
  },
  {
    id: 'ax-q64',
    number: 64,
    tier: 'Basic',
    subfield: SF.TAXONOMY,
    topic: 'Cārvāka Materialist Axiology',
    sourceAnchor: 'Mādhava, Sarvadarśanasaṃgraha Ch. 1 (Cārvāka)',
    stem: 'Within Indian philosophical schools, how did the Cārvāka (Lokāyata) materialists radically revise the standard *caturvarga* value taxonomy?',
    options: [
      'They declared *mokṣa* the only real aim and abandoned pleasure.',
      'They treated ritual Vedic sacrifice as the supreme intrinsic good.',
      'They elevated *artha* solely for monastic renunciation.',
      'They rejected *dharma* (cosmic merit) and *mokṣa* as illusions, retaining only *kāma* (sensory enjoyment) and *artha* (wealth as its instrument) as genuine human ends.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Holding that perception (*pratyakṣa*) alone is valid and no soul survives bodily death, Cārvāka restricts the *puruṣārthas* to tangible pleasure (*kāma*) supported by material resources (*artha*), advising wise maximization of enjoyment despite unavoidable thorns.',
    teachingTakeaway:
      'Cārvāka parallels ancient Cyrenaic/hedonic naturalism—explicitly rejecting transcendent final ends (*mokṣa*) in favor of earthly *kāma* + *artha*.',
    distractorAnalysis: {
      0: {
        trapName: 'Advaita / Yoga Flip',
        whyTempting: 'Most Indian schools champion *mokṣa*.',
        refutation: 'Cārvāka is famous precisely as the anti-metaphysical *nāstika* materialist exception.',
      },
      1: {
        trapName: 'Pūrva Mīmāṃsā Confusion',
        whyTempting: 'Early Mīmāṃsā centered on Vedic ritual.',
        refutation: 'Cārvāka mocked Vedic sacrifices brutally as priestly livelihood schemes.',
      },
      2: {
        trapName: 'Self-Contradictory Synthesis',
        whyTempting: 'Renouncers often discuss detachment from wealth.',
        refutation: 'Cārvākas rejected ascetic renunciation as foolish deprivation.',
      },
    },
  },
  {
    id: 'ax-q65',
    number: 65,
    tier: 'Basic',
    subfield: SF.FORMAL,
    topic: 'Moore’s Ideal Utilitarianism vs. Benthamite Hedonism',
    sourceAnchor: 'G. E. Moore, Principia Ethica (1903), Ch. VI ("The Ideal")',
    stem: 'Why is G. E. Moore’s normative position called *Ideal Utilitarianism* rather than classic Hedonic Utilitarianism?',
    options: [
      'Because although Moore remains a consequentialist (maximize intrinsic good), he insists intrinsic good is plural—chiefly personal affection and aesthetic enjoyment of beauty—rather than bare pleasure.',
      'Because Moore rejects consequences completely in favor of Kantian maxims.',
      'Because Moore holds only abstract triangles have value.',
      'Because Moore denies friendship has any intrinsic worth.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Chapter VI, Moore declares that by far the most valuable things we know are "certain states of consciousness, which may be roughly described as the pleasures of human intercourse and the enjoyment of beautiful objects"—creating pluralistic, non-hedonic *Ideal* consequentialism.',
    teachingTakeaway:
      'Ideal Utilitarianism keeps consequentialist maximization while replacing Bentham’s single currency (pleasure) with plural intrinsic goods (beauty + personal love).',
    distractorAnalysis: {
      1: {
        trapName: 'Deontological Swap',
        whyTempting: 'Critics of Bentham are often deontologists.',
        refutation: 'In *Principia Ethica* Ch. V, Moore explicitly defines right action as maximizing total intrinsic good.',
      },
      2: {
        trapName: 'Platonist Caricature',
        whyTempting: '"Ideal" sounds like Plato’s Forms.',
        refutation: 'Hastings Rashdall and Moore used "Ideal" to mark plural higher mental/cultural goods.',
      },
      3: {
        trapName: 'Reverse of Chapter VI',
        whyTempting: 'Utilitarians sometimes subordinate personal ties.',
        refutation: 'Moore placed personal affection right at the pinnacle of *The Ideal*.',
      },
    },
  },
  {
    id: 'ax-q66',
    number: 66,
    tier: 'Basic',
    subfield: SF.FORMAL,
    topic: 'Moore’s Three Intrinsic Evils',
    sourceAnchor: 'G. E. Moore, Principia Ethica (1903), §§124–130',
    stem: 'In *Principia Ethica* Chapter VI, what kind of states does Moore classify as the gravest positive *intrinsic evils* (worse than mere absence of good)?',
    options: [
      'Sleeping peacefully without dreaming',
      'Loving or enjoying what is evil or ugly (e.g., cruelty), hating what is good or beautiful, and severe uncompensated pain',
      'Mild intellectual curiosity about mathematics',
      'Owning inexpensive wooden furniture',
    ],
    correctIndex: 1,
    correctExplanation:
      'Moore identifies three major classes of intrinsic evil: (1) positive enjoyment/admiration of evil or ugliness (sadistic cruelty, lasciviousness), (2) hatred of what is good or beautiful, and (3) consciousness of intense pain—all strongly governed by organic unity.',
    teachingTakeaway:
      'Moore’s list of intrinsic evils foreshadows Hurka’s recursive vices: loving evil and hating good are intrinsically dark wholes.',
    distractorAnalysis: {
      0: {
        trapName: 'Zero-Neutral Error',
        whyTempting: 'Dreamless sleep lacks positive enjoyment.',
        refutation: 'Mere absence of good scores near neutral (0), nowhere near positive intrinsic evil.',
      },
      2: {
        trapName: 'Knowledge Misreading',
        whyTempting: 'Pure cognition alone has moderate value compared to affection.',
        refutation: 'Curiosity toward truth is mildly positive or neutral, never an intrinsic evil.',
      },
      3: {
        trapName: 'Aesthetic Snobbery Myth',
        whyTempting: 'Bloomsbury circle prized high art.',
        refutation: 'Simple functional objects are morally neutral/useful, not positive evils.',
      },
    },
  },
  {
    id: 'ax-q67',
    number: 67,
    tier: 'Basic',
    subfield: SF.FORMAL,
    topic: 'Ross on Knowledge vs. Right Opinion',
    sourceAnchor: 'W. D. Ross, The Right and the Good (1930), Ch. V',
    stem: 'Within W. D. Ross’s pluralistic axiology, how does he grade true belief ("right opinion") relative to genuine knowledge (*epistēmē*)?',
    options: [
      'Right opinion has infinitely more intrinsic value than knowledge.',
      'Neither knowledge nor right opinion has any intrinsic value.',
      'Knowledge has higher intrinsic value because it rests on rational insight/apprehension of truth, though right opinion also carries positive intrinsic value to a lesser degree.',
      'Ross treats lucky guesses as identical to rigorous scientific understanding.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Chapter V, Ross places both knowledge and right opinion on his cognitive intrinsic-good scale, arguing true rational apprehension (knowledge) stands significantly higher in intrinsic worth than ungrounded true opinion.',
    teachingTakeaway:
      'Ross anticipates contemporary epistemic axiology (the Meno Problem): truth matters, yet grounded knowledge beats mere lucky true belief.',
    distractorAnalysis: {
      0: {
        trapName: 'Inversion Error',
        whyTempting: 'Practical opinions often feel useful.',
        refutation: 'Ross explicitly ranks knowledge above bare right opinion.',
      },
      1: {
        trapName: 'Hedonic Monism Error',
        whyTempting: 'Hedonists assign knowledge purely instrumental value.',
        refutation: 'Ross argues from thought experiments (two otherwise identical worlds) that knowledge itself improves a world intrinsically.',
      },
      3: {
        trapName: 'Epistemic Flatten Error',
        whyTempting: 'Both hit the truth.',
        refutation: 'Ross emphasizes rational insight/evidence differentiates knowledge’s higher intrinsic value.',
      },
    },
  },
  {
    id: 'ax-q68',
    number: 68,
    tier: 'Basic',
    subfield: SF.FORMAL,
    topic: 'Ross’s Comparison Between Virtue and Pleasure',
    sourceAnchor: 'W. D. Ross, The Right and the Good (1930), Ch. V',
    stem: 'How strongly does W. D. Ross weight moral virtue relative to pleasure when comparing their intrinsic values?',
    options: [
      'Virtue and pleasure exchange at a strict 2-to-1 ratio.',
      'Pleasure always outweighs virtue whenever intense.',
      'Virtue is purely instrumental for getting pleasant feelings.',
      'Ross suggests virtue belongs to a higher order of value—claiming no finite amount of mere pleasure can equal or outweigh genuine moral virtue.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *The Right and the Good* Ch. V, Ross provocatively proposes that virtue and pleasure may be incommensurable in magnitude on the same scale, holding virtue is infinitely/lexically superior such that no sum of bare pleasure outweighs moral goodness.',
    teachingTakeaway:
      'Ross isn’t a flat 4-item additive calculator: he gives virtue quasi-lexical supremacy over mere pleasure.',
    distractorAnalysis: {
      0: {
        trapName: 'Arbitrary Numerology',
        whyTempting: 'Pluralists sometimes sketch toy point tables.',
        refutation: 'Ross explicitly rejects simple cardinal trade-off ratios between virtue and pleasure.',
      },
      1: {
        trapName: 'Benthamite Subordination',
        whyTempting: 'Classical utilitarians subordinate virtue to pleasure.',
        refutation: 'Ross rejects utilitarian reduction forcefully.',
      },
      2: {
        trapName: 'Instrumentalizing Virtue',
        whyTempting: 'Common sense links virtue to happier societies.',
        refutation: 'For Ross, moral goodness of motive is *intrinsically* valuable regardless of external outcomes.',
      },
    },
  },
  {
    id: 'ax-q69',
    number: 69,
    tier: 'Basic',
    subfield: SF.FA,
    topic: 'Brentano’s Three Classes of Mental Phenomena',
    sourceAnchor: 'Franz Brentano, Psychology from an Empirical Standpoint (1874) & Origin of Our Knowledge of Right and Wrong (1889)',
    stem: 'Within Franz Brentano’s intentional psychology, to which fundamental class of mental acts do value-apprehending states (loving, preferring, hating) belong?',
    options: [
      'Phenomena of love and hate (emotive/interest-taking acts capable of being *richtig*/fitting), distinct from bare presentations and cognitive judgments',
      'Unconscious motor reflexes lacking intentional objects',
      'Purely sensory impressions of color and weight',
      'Arbitrary linguistic stipulations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Brentano divides all intentional mental acts into (1) presentations (*Vorstellungen*), (2) judgments (*Urteile*, affirmation/denial), and (3) phenomena of love and hate (*Gemütsbewegungen* / emotional interest), grounding value in right/correct love.',
    teachingTakeaway:
      'Brentano gives emotions cognitive-normative dignity: just as judgment has *true/false*, love/hate has *fitting/unfitting* (*richtig*).',
    distractorAnalysis: {
      1: {
        trapName: 'Behaviorist Reduction',
        whyTempting: 'Reactions can be automatic.',
        refutation: 'Brentano pioneered *intentionality* ("aboutness")—every loving act aims intentionally at an object.',
      },
      2: {
        trapName: 'Humean Impression Trap',
        whyTempting: 'Empiricists treat feelings like bare inner sensations.',
        refutation: 'Brentano expressly insists love and preference are intentional stances directed toward objects, not blind sensations.',
      },
      3: {
        trapName: 'Conventionalist Projection',
        whyTempting: 'Value terms vary across tongues.',
        refutation: 'Brentano’s descriptive psychology investigates universal mental structures, not convention.',
      },
    },
  },
  {
    id: 'ax-q70',
    number: 70,
    tier: 'Basic',
    subfield: SF.FA,
    topic: 'Scanlon’s "Buck-Passing" Metaphor Explained',
    sourceAnchor: 'T. M. Scanlon, What We Owe to Each Other (1998), Ch. 2',
    stem: 'In T. M. Scanlon’s Buck-Passing Account, to *what* exactly does "being good" pass the normative buck?',
    options: [
      'To social consensus polls and majority votes',
      'To the natural/first-order properties of the object itself (e.g., a book’s vivid prose or an action’s kindness) that provide direct reasons to admire, choose, or favor it',
      'To unobservable Moorean non-natural properties',
      'To arbitrary evolutionary survival instincts',
    ],
    correctIndex: 1,
    correctExplanation:
      'Instead of treating "goodness" itself as a distinct reason-giving property, Scanlon says "goodness" passes the normative buck downward to the concrete features (safety, wit, kindness, truth) that actually justify favoring.',
    teachingTakeaway:
      'Goodness doesn’t add an extra reason on top of "kindness" or "crisp acoustics"; it *reports* that those features give reasons.',
    distractorAnalysis: {
      0: {
        trapName: 'Populist Subjectivism',
        whyTempting: 'Social approval often tracks values.',
        refutation: 'Scanlon is a reasons-realist: majority polling doesn’t manufacture objective reasons.',
      },
      2: {
        trapName: 'Moorean Rebound',
        whyTempting: 'Scanlon respects Moore’s non-naturalism against crude naturalism.',
        refutation: 'Scanlon specifically introduces buck-passing as an *alternative* to Moore’s sui generis reason-giving property.',
      },
      3: {
        trapName: 'Darwinian Debunking Confusion',
        whyTempting: 'Evolution shaped desires.',
        refutation: 'Scanlon distinguishes genuine normative reasons from causal evolutionary history.',
      },
    },
  },
  {
    id: 'ax-q71',
    number: 71,
    tier: 'Basic',
    subfield: SF.FA,
    topic: 'Frankfurt’s First-Order vs. Second-Order Volitions & Caring',
    sourceAnchor: 'Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (1971) & The Reasons of Love (2004)',
    stem: 'How does Harry Frankfurt’s account of *caring* explain why passing whims do not constitute our deepest personal values?',
    options: [
      'Because only laws passed by a legislature express caring.',
      'Because all passing whims are always morally evil.',
      'Because genuine caring involves sustained, second-order commitment—identifying with a desire and actively sustaining its guiding role over time rather than merely feeling a momentary impulse.',
      'Because Frankfurt denies people ever care about their own children.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Unlike an unwilling addict dragged by a passing first-order impulse, a person who genuinely *cares* takes a reflexive, enduring stance—identifying with and preserving the motivational centrality of what they love.',
    teachingTakeaway:
      'Wanting chocolate for 10 seconds isn’t *caring*; caring is sustained second-order allegiance across time.',
    distractorAnalysis: {
      0: {
        trapName: 'Legalist Projection',
        whyTempting: 'Laws regulate conduct.',
        refutation: 'Frankfurt analyzes individual volitional structure and personal identity.',
      },
      1: {
        trapName: 'Puritanical Error',
        whyTempting: 'Spontaneous impulses can disrupt plans.',
        refutation: 'Passing whims are simply fleeting and peripheral, not inherently wicked.',
      },
      3: {
        trapName: 'Exact Inversion',
        whyTempting: 'Philosophy sometimes critiques nepotism.',
        refutation: 'Parental love for one’s children is Frankfurt’s premier paradigm of volitional caring in *The Reasons of Love*.',
      },
    },
  },
  {
    id: 'ax-q72',
    number: 72,
    tier: 'Basic',
    subfield: SF.WELLBEING,
    topic: 'Bentham’s Seven Dimensions of the Felicific Calculus',
    sourceAnchor: 'Jeremy Bentham, An Introduction to the Principles of Morals and Legislation (1789), Ch. IV',
    stem: 'Which four dimensions belong directly to Jeremy Bentham’s purely quantitative measure of an individual pleasure’s immediate intrinsic value (before considering fecundity, purity, and extent)?',
    options: [
      'Intensity, duration, certainty/uncertainty, and propinquity/remoteness',
      'Nobility, spiritual depth, authenticity, and aesthetic rarity',
      'Virtue, knowledge, justice, and cosmic desert',
      'Autonomy, capability, income, and status',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Chapter IV, Bentham quantifies an individual pleasure via intensity, duration, certainty, and propinquity (nearness in time)—followed by fecundity (producing future pleasures), purity (freedom from subsequent pains), and extent (number of persons affected).',
    teachingTakeaway:
      'Bentham reduces all value comparisons to pure quantitative arithmetic—ignoring qualitative kind (*Mill*), desert (*Feldman*), and organic structure (*Moore*).',
    distractorAnalysis: {
      1: {
        trapName: 'Millian / Schelerian Mix-in',
        whyTempting: 'Quality and depth appear in later value theory.',
        refutation: 'Bentham famously held "push-pin is of equal value with the arts and sciences" if pleasure quantity matches.',
      },
      2: {
        trapName: 'Rossian Pluralism Swap',
        whyTempting: 'Those are Ross’s four intrinsic goods.',
        refutation: 'Ross rejected Benthamite hedonic monism completely.',
      },
      3: {
        trapName: 'Sen-Sumner Hybrid Trap',
        whyTempting: 'Modern welfare indices track autonomy and capabilities.',
        refutation: 'Those belong to 20th-century critiques of Benthamism.',
      },
    },
  },
  {
    id: 'ax-q73',
    number: 73,
    tier: 'Basic',
    subfield: SF.WELLBEING,
    topic: 'Psychological Hedonism vs. Axiological/Ethical Hedonism',
    sourceAnchor: 'Henry Sidgwick, The Methods of Ethics I.4; Joseph Butler, Fifteen Sermons (1726)',
    stem: 'Why is it crucial in axiology to separate *Psychological Hedonism* from *Axiological (Prudential) Hedonism*?',
    options: [
      'Psychological hedonism is an empirical claim that humans *only* desire pleasure as an end, whereas axiological hedonism is a normative thesis that pleasure alone makes life intrinsically *good*—and Joseph Butler refuted the former without automatically refuting the latter.',
      'Psychological hedonism applies solely to ancient philosophers while ethical hedonism applies solely to economists.',
      'Axiological hedonism claims nobody ever experiences pleasure.',
      'The two claims are logically identical.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bishop Butler proved humans directly desire many non-hedonic objects (food, revenge, a child’s survival)—refuting *psychological* hedonism—while Sidgwick showed *axiological* hedonism can still consistently assert only conscious enjoyment adds value to a life.',
    teachingTakeaway:
      'Refuting "everyone secretly chases pleasure" (*Butler*) does NOT yet refute "only pleasure genuinely enriches well-being" (*Nozick’s Experience Machine* targets that).',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Discipline Split',
        whyTempting: 'Economists study incentives.',
        refutation: 'The contrast is descriptive psychology vs. normative value theory, not historical eras.',
      },
      2: {
        trapName: 'Absurd Denial',
        whyTempting: 'Confusion over technical labels.',
        refutation: 'Axiological hedonism places pleasure at the center of value.',
      },
      3: {
        trapName: 'Is-Ought Collapse',
        whyTempting: 'Mill’s "proof" allegedly slides between desired and desirable.',
        refutation: 'Sidgwick sharply separates descriptive desire facts from evaluative worth.',
      },
    },
  },
  {
    id: 'ax-q74',
    number: 74,
    tier: 'Basic',
    subfield: SF.WELLBEING,
    topic: 'Desire-Fulfillment: Unrestricted vs. Informed/Idealized Desire',
    sourceAnchor: 'Henry Sidgwick (1907); Derek Parfit, Reasons and Persons (1984), App. I',
    stem: 'Why do contemporary desire-fulfillment theorists normally restrict well-being to *informed* (or idealized) desires rather than raw, ignorant actual desires?',
    options: [
      'Because raw actual desires never occur in children.',
      'Because fulfilling an ignorant desire (e.g., eagerly drinking what you falsely think is water, actually poison) clearly harms rather than benefits your well-being.',
      'Because informed desires automatically convert into Benthamite sensations.',
      'Because desire theories forbid eating or drinking.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If someone desires to drink a clear liquid believing it is fresh water when it is actually lethal bleach, satisfying that uninformed desire destroys their welfare—motivating *informed-desire* models (what you would desire with full non-evaluative facts).',
    teachingTakeaway:
      'Idealizing desires for factual knowledge removes obvious delusion traps—while inviting new questions about *Parfit’s remote strangers*.',
    distractorAnalysis: {
      0: {
        trapName: 'Developmental Denial',
        whyTempting: 'Paternalism debates mention children.',
        refutation: 'Children have abundant actual desires; the problem is factual ignorance.',
      },
      2: {
        trapName: 'Hedonic Collapse',
        whyTempting: 'Desire satisfaction often brings pleasure.',
        refutation: 'Desire theories remain distinct from hedonism: getting what you want can improve life even if you never learn it occurred (e.g., posthumous reputation).',
      },
      3: {
        trapName: 'Ascetic Caricature',
        whyTempting: 'Stoics moderate appetites.',
        refutation: 'Informed desire endorses physical nourishment cleanly once safe.',
      },
    },
  },
  {
    id: 'ax-q75',
    number: 75,
    tier: 'Basic',
    subfield: SF.WELLBEING,
    topic: 'Parfit’s "Stranger on a Train" Objection to Desire Theory',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), p. 494',
    stem: 'What flaw in unrestricted Desire-Fulfillment Theory is exposed by Derek Parfit’s "Stranger on a Train" example?',
    options: [
      'People never feel sympathy toward strangers.',
      'Trains always lower hedonic well-being.',
      'Desire theories cannot handle bodily pain.',
      'Suppose you meet a sick stranger on a train, strongly desire she recovers, and never hear of her again; if she secretly recovers years later, her recovery satisfies your desire without plausibly making *your* life go better.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Unrestricted desire-fulfillment counts *any* satisfied desire—including philanthropic hopes for a stranger you never meet again or beliefs about distant galaxies. To block this, Parfit proposes the *Success Theory*, restricting welfare-relevant desires to desires *about one’s own life*.',
    teachingTakeaway:
      'Unrestricted desire theory makes your well-being fluctuate with remote facts you never touch; the *scope problem* demands restricting desires to your own life.',
    distractorAnalysis: {
      0: {
        trapName: 'Psychological Cynicism',
        whyTempting: 'Egoism debates question altruism.',
        refutation: 'The case *depends* on genuinely caring about a stranger—then asking whether her unknown recovery boosts *your* welfare.',
      },
      1: {
        trapName: 'Setting Literalism',
        whyTempting: 'Train rides appear in the title.',
        refutation: 'The train merely explains why you never learn the outcome.',
      },
      2: {
        trapName: 'Pain-Desire Oversight',
        whyTempting: 'Pain feels non-desire-like.',
        refutation: 'Desire theorists account for pain as a strong intrinsic desire that the sensation cease.',
      },
    },
  },
  {
    id: 'ax-q76',
    number: 76,
    tier: 'Basic',
    subfield: SF.WELLBEING,
    topic: 'Subjective Resonance Constraint on Objective Lists',
    sourceAnchor: 'L. W. Sumner (1996); Peter Railton, "Facts and Values" (1986)',
    stem: 'What does Peter Railton’s "Resonance Constraint" demand of any plausible theory of an individual’s *own* well-being?',
    options: [
      'That nothing can intrinsically contribute to *my* well-being unless it attracts or resonates with my attitudes/affective endorsement—or would do so under idealized self-understanding.',
      'That every valuable good must produce audible sound waves.',
      'That everyone must hold identical career preferences.',
      'That objective truth never matters in prudential choice.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Railton writes that an individual’s good "cannot be entirely external... what is intrinsically valuable for a person must have a connection with what he would find in some degree compelling or attractive"—challenging cold Objective Lists that leave the subject alienated.',
    teachingTakeaway:
      'If an "objective list" item leaves someone depressed and deeply alienated even after full understanding, the Resonance Constraint doubts it boosted *their* well-being.',
    distractorAnalysis: {
      1: {
        trapName: 'Acoustic Literalism',
        whyTempting: '"Resonance" derives from sound.',
        refutation: 'In value theory, resonance means affective/motivational engagement with the subject’s cares.',
      },
      2: {
        trapName: 'Uniformity Error',
        whyTempting: 'Objective lists apply broadly.',
        refutation: 'Resonance explains precisely why personalized engagement differs across distinct lives.',
      },
      3: {
        trapName: 'Anti-Realist Slip',
        whyTempting: 'Subjective attitudes play a role.',
        refutation: 'Railton himself defends naturalist value realism paired with idealized resonance.',
      },
    },
  },
  {
    id: 'ax-q77',
    number: 77,
    tier: 'Basic',
    subfield: SF.WELLBEING,
    topic: 'Hedonic vs. Evaluative Theories: The Reverse Experience Machine',
    sourceAnchor: 'Felipe De Brigard, "If You Like It, Does It Matter If It’s Real?" (2010)',
    stem: 'How does Felipe De Brigard’s "Reverse Experience Machine" thought experiment test whether intuition truly refutes mental-state hedonism?',
    options: [
      'It asks people to build computer hardware from scratch.',
      'It tells participants they are *already* plugged into a wonderful simulated life while their real body awaits a grim, stressful life outside—finding many refuse to unplug, suggesting status-quo bias drove Nozick’s original result.',
      'It proves virtual simulations are physically impossible.',
      'It replaces pleasure entirely with physical pain.',
    ],
    correctIndex: 1,
    correctExplanation:
      'When De Brigard reversed the default ("you are already inside the machine; unplugging returns you to bleak reality"), a large share refused to unplug—indicating Nozick’s original refusal stemmed partly from status-quo bias and attachment to existing relationships rather than pure anti-hedonism.',
    teachingTakeaway:
      'Always pair Nozick (1974) with De Brigard (2010): reversing the baseline isolates *reality value* cleanly from *status-quo inertia*.',
    distractorAnalysis: {
      0: {
        trapName: 'Engineering Distractor',
        whyTempting: '"Machine" evokes hardware.',
        refutation: 'De Brigard conducts experimental philosophy vignette studies.',
      },
      2: {
        trapName: 'Metaphysical Skepticism',
        whyTempting: 'VR limits arise in tech debates.',
        refutation: 'The thought experiment assumes seamless simulation works reliably.',
      },
      3: {
        trapName: 'Valence Flip',
        whyTempting: 'Reversing might sound like flipping pleasure to pain.',
        refutation: 'The reversal flips *which side is the status quo* (currently inside vs. currently outside).',
      },
    },
  },
  {
    id: 'ax-q78',
    number: 78,
    tier: 'Basic',
    subfield: SF.PARITY,
    topic: 'The Classical Trichotomy Thesis in Value Comparison',
    sourceAnchor: 'Ruth Chang, "The Possibility of Parity" (2002)',
    stem: 'What does the traditional "Trichotomy Thesis" assert about any two comparable bearers of value A and B?',
    options: [
      'A must stand to B in exactly one of three comparative relations: *better than*, *worse than*, or *equally good*.',
      'Every good breaks down into exactly three physical ingredients.',
      'There exist exactly three virtues: courage, justice, and wit.',
      'Comparing two goods always requires three impartial judges.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Standard rational-choice theory and classical axiology assume the Trichotomy Thesis: if A and B are comparable at all, A > B, B > A, or A = B—leaving zero logical room for Ruth Chang’s fourth relation, *parity*.',
    teachingTakeaway:
      'Chang breaks *trichotomy* into *tetrachotomy* (better, worse, equal, or on a par) whenever Small Improvement fails to tip unranked rivals.',
    distractorAnalysis: {
      1: {
        trapName: 'Chemical Partition',
        whyTempting: '"Tri-" suggests three parts.',
        refutation: 'Trichotomy governs *comparative relations* between items, not material composition.',
      },
      2: {
        trapName: 'Virtue List Error',
        whyTempting: 'Classical ethics lists cardinal virtues (usually four).',
        refutation: 'Comparative trichotomy is a structural axiom of value orderings.',
      },
      3: {
        trapName: 'Arbitration Myth',
        whyTempting: 'Panels often use odd numbers of judges.',
        refutation: 'Trichotomy refers to the three comparative predicates (>, <, =).',
      },
    },
  },
  {
    id: 'ax-q79',
    number: 79,
    tier: 'Basic',
    subfield: SF.PARITY,
    topic: 'Buridan’s Ass vs. Parity Choices',
    sourceAnchor: 'Jean Buridan (14th c.) / Ruth Chang (2002)',
    stem: 'Why does the classic "Buridan’s Ass" scenario (a hungry donkey equidistant between two identical haystacks) illustrate strict *equality* rather than Ruth Chang’s *parity*?',
    options: [
      'Because donkeys cannot eat hay.',
      'Because identical haystacks are strictly equal—meaning adding even a tiny tuft of hay to the left pile immediately makes the left pile strictly better—whereas parity resists small improvements.',
      'Because Buridan’s Ass proves all choices are irrational.',
      'Because haystacks have moral rights.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Buridan’s Ass, the two piles share identical value dimensions down to a tie, so any +ε improvement breaks the symmetry decisively. Under Changian parity (e.g., jazz musician vs. surgeon), small improvements fail to crown a winner.',
    teachingTakeaway:
      'Tie = brittle under +ε (Buridan’s Ass); Parity = robust under +ε (Chang’s Small Improvement).',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Nonsense',
        whyTempting: 'None.',
        refutation: 'The parable concerns equal options paralyzing deterministic choice.',
      },
      2: {
        trapName: 'Skeptical Overreach',
        whyTempting: 'Buridan’s Ass stalls without random tie-breaking.',
        refutation: 'Rational agents simply pick either identical stack arbitrarily; parity choices invoke deeper commitment.',
      },
      3: {
        trapName: 'Moral Status Error',
        whyTempting: 'Animal ethics mentions donkeys.',
        refutation: 'The medieval paradox illustrates rational agency under strict indifference.',
      },
    },
  },
  {
    id: 'ax-q80',
    number: 80,
    tier: 'Basic',
    subfield: SF.PARITY,
    topic: 'Incommensurability vs. Incomparability Defined',
    sourceAnchor: 'Ruth Chang, "Introduction" to Incommensurability, Incomparability, and Practical Reason (1997)',
    stem: 'According to Ruth Chang’s standard contemporary distinction, how does *incommensurability* differ from *incomparability*?',
    options: [
      'Incommensurability means two items cannot be measured on a single cardinal scale/unit, whereas incomparability means no positive comparative relation (better, worse, equal, or par) holds between them.',
      'They are exact synonyms under every philosopher’s usage.',
      'Incomparability applies solely to integers while incommensurability applies solely to poetry.',
      'Incommensurable items can always be converted precisely into dollars.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chang urges reserving *incommensurable* for lacking a common cardinal scale (e.g., no "util" conversion between Rembrandt and Bach) and *incomparable* for lacking any comparative truth—noting you can easily rank a great symphony above a bad comic strip without a shared unit!',
    teachingTakeaway:
      'No common ruler (incommensurable) != impossible to compare (incomparable): Mozart clearly beats a terrible jingle despite lacking a shared cardinal unit.',
    distractorAnalysis: {
      1: {
        trapName: 'Early-Literature Conflation',
        whyTempting: 'Raz (1986) used them interchangeably.',
        refutation: 'Contemporary axiology after Chang (1997) carefully distinguishes measurement scale failure from ordinal comparison failure.',
      },
      2: {
        trapName: 'Domain Segregation',
        whyTempting: 'Pythagoreans discovered *incommensurable* diagonals in geometry.',
        refutation: 'In value theory, both apply to qualitative goods like careers, arts, and freedoms.',
      },
      3: {
        trapName: 'Commodification Flip',
        whyTempting: 'Cost-benefit pricing seeks common units.',
        refutation: 'Dollar conversion *is* commensurability—the exact opposite of incommensurability.',
      },
    },
  },
  {
    id: 'ax-q81',
    number: 81,
    tier: 'Basic',
    subfield: SF.POPULATION,
    topic: 'Total vs. Average Utilitarianism on Fixed Populations',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 17',
    stem: 'When comparing two possible future policies where the *exact same population size* (e.g., 10 billion people) will exist under both policies, how do Total Utilitarianism and Average Utilitarianism compare?',
    options: [
      'Average Utilitarianism triggers the Repugnant Conclusion immediately.',
      'They always rank outcomes in diametrically opposite order.',
      'They produce the exact same comparative ranking because dividing total utility by a constant population size N preserves strict ordering.',
      'Total Utilitarianism ignores suffering whenever N is even.',
    ],
    correctIndex: 2,
    correctExplanation:
      'For any fixed population size N, Total Utility = N × Average Utility. Since N is constant, maximizing the sum and maximizing the mean coincide mathematically—their sharp conflict erupts *only* when population size N varies across choices.',
    teachingTakeaway:
      'Totalism and Averagism are identical twins in fixed-size cases; they become mortal enemies the moment decisions alter *how many* people live.',
    distractorAnalysis: {
      0: {
        trapName: 'Repugnant Misattribution',
        whyTempting: 'Repugnant Conclusion is population ethics’ headline.',
        refutation: 'The Repugnant Conclusion belongs to *Total* Utilitarianism across *variable* population sizes.',
      },
      1: {
        trapName: 'Fixed-N Blindspot',
        whyTempting: 'Students remember Total and Average clash sharply.',
        refutation: 'Dividing two sums by identical positive N cannot reverse which sum is bigger.',
      },
      3: {
        trapName: 'Parity Arithmetic Confusion',
        whyTempting: 'None.',
        refutation: 'Total Utilitarianism always sums all positive and negative well-being equally.',
      },
    },
  },
  {
    id: 'ax-q82',
    number: 82,
    tier: 'Basic',
    subfield: SF.POPULATION,
    topic: 'The Time-Dependence Claim in Population Ethics',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 16 (§119)',
    stem: 'What does Derek Parfit’s "Time-Dependence Claim" state as the biological foundation of the Non-Identity Problem?',
    options: [
      'That happiness decays automatically at 5% per decade.',
      'That clocks run slower in impoverished communities.',
      'That if any particular person had not been conceived within roughly a month of when they actually were conceived, that specific individual would never have existed (a different sperm-egg pairing would have produced a sibling instead).',
      'That moral obligations expire after one hundred years.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Because each human develops from a unique union of sperm and ovum, changing timing or lifestyle choices even slightly causes different gametes to unite—producing numerically different future individuals rather than the same person in a better or worse condition.',
    teachingTakeaway:
      'Different timing -> different gametes -> different people -> risky choices may harm *nobody* specifically if their lives remain worth living.',
    distractorAnalysis: {
      0: {
        trapName: 'Social Discount Rate Trap',
        whyTempting: 'Economists debate temporal discounting of future utility.',
        refutation: 'Parfit forcefully *rejects* pure time discounting; the Time-Dependence Claim concerns numerical *origin identity*.',
      },
      1: {
        trapName: 'Relativity Physics Misreading',
        whyTempting: 'Time dilation sounds scientific.',
        refutation: 'Parfit’s claim rests on basic reproductive biology.',
      },
      3: {
        trapName: 'Horizon Cut-Off Error',
        whyTempting: 'Some policies cap forecasting at 100 years.',
        refutation: 'Parfit argues moral concern extends without time-decay into distant future centuries.',
      },
    },
  },
  {
    id: 'ax-q83',
    number: 83,
    tier: 'Basic',
    subfield: SF.POPULATION,
    topic: 'Average Utilitarianism’s "Happy Hermit" Paradox',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 17',
    stem: 'Why does Parfit argue Average Utilitarianism yields absurd verdicts when contemplating adding new, wonderfully happy lives?',
    options: [
      'Because if an isolated world currently contains one extraordinarily ecstatic life (say +1000), Average Utilitarianism condemns creating billions of genuinely thriving lives (+900) merely because +900 lowers the statistical mean.',
      'Because Average Utilitarianism forces everyone to become a hermit.',
      'Because Average Utilitarianism ranks Population Z above Population A.',
      'Because Average Utilitarianism forbids adding lives above +1000.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under Averagism, whether creating a happy child at +90 makes the world better depends absurdly on whether ancient Egyptians or distant galaxies happen to average +95 or +85—even condemning adding ecstatic lives whenever they dip below an elite baseline.',
    teachingTakeaway:
      'Average Utilitarianism treats flourishing newcomers as "score-drags" if predecessors happened to be extraordinarily joyful—and weirdly welcomes adding −10 suffering to a −50 hell!',
    distractorAnalysis: {
      1: {
        trapName: 'Wordplay Literalism',
        whyTempting: 'Parfit calls one thought experiment the Hermit.',
        refutation: 'The "hermit" illustrates an isolated baseline whose mean governs cosmic population decisions.',
      },
      2: {
        trapName: 'Totalist Confusion',
        whyTempting: 'Population Z is the Repugnant Conclusion.',
        refutation: 'Averagism avoids Population Z; *Totalism* ranks Z over A.',
      },
      3: {
        trapName: 'Sign Reversal',
        whyTempting: 'Thresholds sound capped.',
        refutation: 'Adding lives *above* the current mean (+1100 vs +1000) raises the average and is approved by Averagism.',
      },
    },
  },
  {
    id: 'ax-q84',
    number: 84,
    tier: 'Basic',
    subfield: SF.POPULATION,
    topic: 'Narveson’s Slogan on Population Asymmetry',
    sourceAnchor: 'Jan Narveson, "Moral Problems of Population" (1973)',
    stem: 'How did Jan Narveson famously summarize the person-affecting intuition behind procreative asymmetry?',
    options: [
      '"More humans always create strictly higher total good."',
      '"We are in favor of making people happy, not making happy people."',
      '"Future generations have twice the moral weight of present citizens."',
      '"Only average income determines population worth."',
    ],
    correctIndex: 1,
    correctExplanation:
      'Narveson’s celebrated epigram—"We are in favor of making people happy, not making happy people"—captures the asymmetry intuition that we owe existing/inevitable persons happiness without owing the universe *extra* happy people.',
    teachingTakeaway:
      'Narveson’s slogan separates *benefiting people who exist* from *creating extra people purely to inflate total utility*.',
    distractorAnalysis: {
      0: {
        trapName: 'Total Utilitarian Inversion',
        whyTempting: 'Classical totalism prioritizes creating happy lives.',
        refutation: 'Narveson explicitly wrote to *oppose* total utilitarian population growth obligations.',
      },
      2: {
        trapName: 'Anti-Discounting Fabrication',
        whyTempting: 'Future ethics debates weighting.',
        refutation: 'Narveson argued purely non-existent possible people exert no moral claim to be created.',
      },
      3: {
        trapName: 'GDP-Metric Substitution',
        whyTempting: 'Demographers study income per capita.',
        refutation: 'Narveson focuses on welfarist person-affecting morality, not economic GDP.',
      },
    },
  },
  {
    id: 'ax-q85',
    number: 85,
    tier: 'Basic',
    subfield: SF.THICK,
    topic: 'Bernard Williams: Thin vs. Thick Concepts',
    sourceAnchor: 'Bernard Williams, Ethics and the Limits of Philosophy (1985), Ch. 8',
    stem: 'In Bernard Williams’s terminology, which pair consists strictly of *thick* evaluative concepts rather than *thin* ones?',
    options: [
      'Good and ought',
      'Right and bad',
      'Cowardly, brutal, grateful, and tactful',
      'Desirable and permissible',
    ],
    correctIndex: 2,
    correctExplanation:
      '*Thin* terms ("good," "right," "ought," "bad") express generalized evaluation with minimal factual content, whereas *thick* concepts ("cowardly," "brutal," "grateful," "tactful") blend substantial descriptive content with action-guiding appraisal.',
    teachingTakeaway:
      'Thin = generic thumbs-up/down ("good," "wrong"); Thick = factually loaded evaluative portrait ("brutal," "tactful," "treacherous").',
    distractorAnalysis: {
      0: {
        trapName: 'Canonical Thin Terms',
        whyTempting: 'Fundamental in every ethical sentence.',
        refutation: '"Good" and "ought" are Williams’s paradigm examples of *thin* evaluative concepts.',
      },
      1: {
        trapName: 'Thin Antonym Pair',
        whyTempting: 'Core moral vocabulary.',
        refutation: '"Right" and "bad" lack specific factual world-guidance, making them *thin*.',
      },
      3: {
        trapName: 'Deontic-Evaluative Thin Pair',
        whyTempting: 'Frequently debated in metaethics.',
        refutation: '"Desirable" and "permissible" are broad thin normative concepts.',
      },
    },
  },
  {
    id: 'ax-q86',
    number: 86,
    tier: 'Basic',
    subfield: SF.THICK,
    topic: 'Scheler’s Intentional Feeling (Wertfühlen) vs. Sensory Pain/Pleasure',
    sourceAnchor: 'Max Scheler, Formalism in Ethics and Non-Formal Ethics of Values (1913/1916), Part II',
    stem: 'Why does Max Scheler reject Immanuel Kant’s claim that all feelings are subjective, non-cognitive, and incapable of grounding objective moral values?',
    options: [
      'Because Scheler distinguishes non-intentional sensory *feeling-states* (like an ache or itch) from *intentional feeling* (*Wertfühlen*), which cognitively discloses objective material values just as perception discloses colors.',
      'Because Scheler identifies morality strictly with chemical adrenaline.',
      'Because Scheler agrees with Kant that values are purely formal universal maxims.',
      'Because Scheler claims only logical deduction grasps beauty and justice.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kant dismissed feeling as blind subjective sensation. Scheler rescues emotional cognition by distinguishing bodily *Gefühlszustände* (feeling-states lacking intentional direction) from intentional *Wertfühlen*—cognitive value-feeling directed toward objective material values.',
    teachingTakeaway:
      'A stomachache isn’t "about" an objective value (*feeling-state*); admiring courage or mourning injustice intentionally discloses objective worth (*Wertfühlen*).',
    distractorAnalysis: {
      1: {
        trapName: 'Physiological Reduction',
        whyTempting: 'Emotions accompany bodily arousal.',
        refutation: 'Scheler’s phenomenology is fiercely anti-psychologistic and non-reductive.',
      },
      2: {
        trapName: 'Kantian Assimilation',
        whyTempting: 'Scheler adopts Kant’s *a priori* method.',
        refutation: 'Scheler’s entire book attacks Kant’s identification of *a priori* with *formal*—defending a *material* value *a priori*.',
      },
      3: {
        trapName: 'Intellectualist Distortion',
        whyTempting: 'Plato and rationalists favor pure reason.',
        refutation: 'Echoing Pascal’s *ordre du coeur*, Scheler insists the heart has reasons unknown to pure syllogistic intellect.',
      },
    },
  },
  {
    id: 'ax-q87',
    number: 87,
    tier: 'Basic',
    subfield: SF.THICK,
    topic: 'Scheler’s Ordo Amoris',
    sourceAnchor: 'Max Scheler, "Ordo Amoris" (1916)',
    stem: 'What does Max Scheler mean by a person’s or culture’s *ordo amoris* (order of love)?',
    options: [
      'A medieval monastic diet plan',
      'The structured hierarchy of what an individual or society loves, prefers, and hates—which reveals their core moral ethos and alignment with (or blindness toward) the objective value hierarchy',
      'An economic law tying luxury prices to supply',
      'A biological schedule of courtship',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on Augustine’s *ordo amoris*, Scheler writes: "Whoever has the *ordo amoris* of a man has the man himself"—meaning one’s fundamental structure of loving and preferring determines what values one perceives or misses (*Wertblindheit*).',
    teachingTakeaway:
      'Before reasoning takes off, your *ordo amoris* (what you habitually prize vs. overlook) shapes your entire moral landscape.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Guess',
        whyTempting: 'Latin phrase evokes monastic rules.',
        refutation: 'Scheler adapts Augustine’s *ordo amoris* as the cornerstone of phenomenological ethics.',
      },
      2: {
        trapName: 'Economic Projection',
        whyTempting: 'Values include utility.',
        refutation: 'Scheler treats economic utility as the lowest derivative layer, subordinate to vital, spiritual, and holy love.',
      },
      3: {
        trapName: 'Romance Narrowing',
        whyTempting: '"Love" sounds strictly romantic.',
        refutation: 'Schelerian *love* is a comprehensive axiological orientation toward truth, beauty, persons, and the sacred.',
      },
    },
  },
  {
    id: 'ax-q88',
    number: 88,
    tier: 'Basic',
    subfield: SF.THICK,
    topic: 'Elizabeth Anderson on Commodity vs. Non-Commodity Goods',
    sourceAnchor: 'Elizabeth Anderson, Value in Ethics and Economics (1993), Ch. 7',
    stem: 'Why does Elizabeth Anderson argue that treating human organs, children, or sacred civic votes as market commodities wrongs their value even if both parties consent to a price?',
    options: [
      'Because market prices always fluctuate unpredictably.',
      'Because money only existed after the Industrial Revolution.',
      'Because market exchange expresses a mode of *use and fungibility* that degrades goods properly valued through respect, care, or shared democratic reciprocity—corrupting their social meaning.',
      'Because economists cannot add decimal numbers.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Anderson holds that market norms treat goods as fungible instruments measured by willingness-to-pay; extending market pricing to persons, intimacies, or political offices fails to express dignity, loyalty, or civic equality.',
    teachingTakeaway:
      'For Anderson, markets don’t neutrally "measure" pre-existing value—putting a price tag on a vote or kidney alters the *expressive meaning* of how we value it.',
    distractorAnalysis: {
      0: {
        trapName: 'Volatility Distractor',
        whyTempting: 'Market swings pose practical risks.',
        refutation: 'Even with fixed stable prices, Anderson opposes commodifying non-commodity spheres on expressive-normative grounds.',
      },
      1: {
        trapName: 'Historical Error',
        whyTempting: 'Industrialization expanded markets.',
        refutation: 'Anderson’s critique is structural and normative, not a pre-industrial nostalgia claim.',
      },
      3: {
        trapName: 'Silly Strawman',
        whyTempting: 'None.',
        refutation: 'Economics excels at quantitative calculation; Anderson targets applying market rationality outside its proper sphere.',
      },
    },
  },

  // ================= INTERMEDIATE (Q89 - Q140: 52 Questions) =================
  {
    id: 'ax-q89',
    number: 89,
    tier: 'Intermediate',
    subfield: SF.TAXONOMY,
    topic: 'Moore vs. Kant on Unconditional Goodness',
    sourceAnchor: 'Immanuel Kant, Groundwork (1785), Ak. 4:393; Christine Korsgaard, "Two Distinctions in Goodness" (1983)',
    stem: 'How does Christine Korsgaard show Immanuel Kant’s opening claim in the *Groundwork* ("nothing can be called good without qualification except a good will") differs subtly from G. E. Moore’s notion of "intrinsic value"?',
    options: [
      'Kant argues a good will has *unconditional* final value (good in every context), whereas Moore defines intrinsic value via non-relational isolation—and Korsgaard notes Kant also assigns *conditional* objective final value to happiness *when* deserved by virtue.',
      'Kant thinks happiness is never good under any condition, while Moore thinks happiness is purely instrumental.',
      'Both Kant and Moore define goodness strictly as sensory pleasure.',
      'Kant claims a good will is good solely because it makes money.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Korsgaard shows Kant focuses on *conditionality*: happiness and talents like intelligence have *conditional* value (making a villain’s happiness or cleverness worse), whereas only a good will holds unconditional final worth—a distinction Moore’s empty-universe isolation conflates.',
    teachingTakeaway:
      'Kantian *unconditional* worth ("good in any possible combination") != Moorean *isolated* worth ("good alone in a vacuum")—and conditioned goods can still be valued as ends!',
    distractorAnalysis: {
      1: {
        trapName: 'Stoic Misreading of Kant',
        whyTempting: 'Kant elevates the good will above happiness.',
        refutation: 'In *Critique of Practical Reason*, Kant defines the complete *Highest Good* as virtue *plus* proportionate happiness.',
      },
      2: {
        trapName: 'Hedonic Inversion',
        whyTempting: 'Utilitarianism focuses on pleasure.',
        refutation: 'Both Kant and Moore reject reducing goodness to sensory pleasure.',
      },
      3: {
        trapName: 'Consequentialist Corruption',
        whyTempting: 'Talents yield success.',
        refutation: 'Kant explicitly declares a good will shines like a jewel *even if wholly thwarted by bad luck* (Ak. 4:394).',
      },
    },
  },
  {
    id: 'ax-q90',
    number: 90,
    tier: 'Intermediate',
    subfield: SF.TAXONOMY,
    topic: 'Synthetic Identity Objection to Moore’s Open Question Argument',
    sourceAnchor: 'Saul Kripke, Naming and Necessity (1980); Richard Boyd / David Brink (Moral Realism)',
    stem: 'How do contemporary analytic/Cornell moral naturalists defend identifying goodness with a natural property against Moore’s Open Question Argument?',
    options: [
      'By claiming words like "water" and "H2O" are analytically synonymous to every toddler.',
      'By pointing out that "water = H2O" or "heat = mean molecular kinetic energy" is an open conceptual question yet a true *synthetic* property identity—so conceptual non-synonymy does not disprove metaphysical identity.',
      'By denying natural objects possess any chemical structure.',
      'By endorsing emotivist non-cognitivism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Post-Kripke/Putnam naturalists argue Moore’s Open Question Argument only tests *analytic synonymy* of concepts ("bachelor = unmarried man"), whereas naturalism can assert a *synthetic* real definition ("goodness = human flourishing/homeostatic cluster") discovered empirically or theoretically.',
    teachingTakeaway:
      '"Is water H2O?" felt open to Aristotle yet turned out true! Modern non-naturalists must refine Moore from *conceptual* openness to *normative gap* (Darwall/Gibbard/Railton).',
    distractorAnalysis: {
      0: {
        trapName: 'Analytic Misstatement',
        whyTempting: 'Water *is* H2O.',
        refutation: 'The entire point of Kripkean necessity is that "water = H2O" is *a posteriori* and *non-analytic*.',
      },
      2: {
        trapName: 'Anti-Scientific Strawman',
        whyTempting: 'None.',
        refutation: 'Moral naturalists ground values firmly inside empirical natural reality.',
      },
      3: {
        trapName: 'Anti-Realist Swap',
        whyTempting: 'Emotivists also cite Moore.',
        refutation: 'Cornell realists (Boyd, Brink, Sturgeon) are cognitivist moral realists defending natural property identity.',
      },
    },
  },
  {
    id: 'ax-q91',
    number: 91,
    tier: 'Intermediate',
    subfield: SF.TAXONOMY,
    topic: 'State-of-Affairs Re-Individuation Defense of Intrinsic Value',
    sourceAnchor: 'Michael J. Zimmerman (2001); Ben Bradley, "Two Concepts of Intrinsic Value" (2006)',
    stem: 'How do orthodox Moorean theorists like Zimmerman and Bradley attempt to accommodate "Napoleon’s hat" within purely internal-supervenience intrinsic value?',
    options: [
      'By insisting the physical hat is worthless junk and collectors are delusional.',
      'By arguing the *true bearer* of intrinsic value isn’t the physical hat alone, but the relational *fact/state of affairs* ("someone contemplating or preserving the hat-worn-by-Napoleon"), whose internal constituents include that history.',
      'By claiming Napoleon still wears the hat today.',
      'By reducing historical worth to museum gift-shop prices.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Mooreans argue only *states of affairs* (like "enjoying an authentic historical relic") carry basic intrinsic value; once the historical relation is built into the *propositional content* of the state, two worlds sharing that full state never diverge in value.',
    teachingTakeaway:
      'Notice the ongoing standoff: Korsgaard/Rabinowicz say concrete *objects* bear extrinsic final value; Zimmerman/Bradley fold historical relations inside *states of affairs*.',
    distractorAnalysis: {
      0: {
        trapName: 'Dismissive Bullet-Biting',
        whyTempting: 'One *could* deny objects carry final worth.',
        refutation: 'Zimmerman and Bradley seek to explain our rational valuation of historical artifacts, not call museum preservation delusional.',
      },
      2: {
        trapName: 'Absurd Fabrication',
        whyTempting: 'None.',
        refutation: 'Obviously historical identity refers to past causal events.',
      },
      3: {
        trapName: 'Instrumental Collapse',
        whyTempting: 'Tourism generates cash.',
        refutation: 'The state-of-affairs defense explains genuine *non-instrumental* intrinsic value.',
      },
    },
  },
  {
    id: 'ax-q92',
    number: 92,
    tier: 'Intermediate',
    subfield: SF.TAXONOMY,
    topic: 'Philippa Foot’s Natural Goodness & Geachian Attributivism',
    sourceAnchor: 'Philippa Foot, Natural Goodness (2001), Chs. 2–3',
    stem: 'How does Philippa Foot adapt Peter Geach’s claim that "good" is logically attributive to ground human moral goodness objectively?',
    options: [
      'She argues moral goodness is purely a matter of social contracts signed in 1688.',
      'She claims "good human" parallels "good oak roots" or "good wolf pack behavior"—determined objectively by the teleological necessities of our living species’ life-form.',
      'She asserts all living species share identical dietary needs.',
      'She rejects Aristotle completely in favor of Moorean non-natural intuition.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Building on Geach and Elizabeth Anscombe, Foot argues evaluation of human will and action uses the same logical grammar of *natural normativity* ("Aristotelian categoricals") used in botany and zoology—what enables the species to thrive according to its life-form.',
    teachingTakeaway:
      'Foot welds Geach’s attributive grammar onto Aristotelian biology: "good" always takes a life-form noun ("good *human*"), dissolving Moore’s non-natural gap.',
    distractorAnalysis: {
      0: {
        trapName: 'Social Contract Misreading',
        whyTempting: 'Gauthier and Rawls ground justice in contracts.',
        refutation: 'Foot rejects contractarian reduction in favor of neo-Aristotelian naturalism.',
      },
      2: {
        trapName: 'Species Flattening',
        whyTempting: 'Natural goodness compares plants, animals, and humans.',
        refutation: 'Foot stresses *species-relative* standards—an oak’s good is deep roots, a wolf’s is cooperative hunting, a human’s is rational virtue.',
      },
      3: {
        trapName: 'Moorean Reversal',
        whyTempting: 'Both Foot and Moore are ethical realists.',
        refutation: 'Foot’s *Natural Goodness* explicitly dismantles Moore’s anti-naturalism.',
      },
    },
  },
  {
    id: 'ax-q93',
    number: 93,
    tier: 'Intermediate',
    subfield: SF.TAXONOMY,
    topic: 'Advaita Vedānta: Exhaustibility of Abhyudaya vs. Mokṣa',
    sourceAnchor: 'Śaṅkara, Brahmasūtrabhāṣya & Upadeśasāhasrī; Muṇḍaka Upaniṣad 1.2.12',
    stem: 'On what fundamental axiological ground do Advaita Vedānta and Sāṃkhya rank worldly/heavenly goods (*kāmya-karma* / *svarga*) strictly beneath *mokṣa* as *parama-puruṣārtha*?',
    options: [
      'Because every karma-produced result (whether wealth or heaven) is composite, finite, and inevitably exhaustible (*kṣayin*), whereas liberation (*mokṣa*) alone is non-composite, non-relative, and immune to loss.',
      'Because Advaita denies suffering ever bothers embodied beings.',
      'Because Sanskrit grammar lacks words for pleasure.',
      'Because Advaita elevates political conquest (*digvijaya*) above knowledge.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Echoing *Muṇḍaka Upaniṣad* ("nothing uncreated can be won by created action") and *Chāndogya* 8.1.6 ("just as worldly goods perish, so perishes the world won by merit"), Vedānta diagnoses all relative hedonic/heavenly gains as finite and exhaustible, making unconditional *mokṣa* alone the supreme end.',
    teachingTakeaway:
      'Indian axiology deploys a sharp *impermanence-exhaustion criterion* (*anityatva*): anything bought by finite action runs out—only *mokṣa* endures unconditionally.',
    distractorAnalysis: {
      1: {
        trapName: 'Optimistic Denial',
        whyTempting: 'Advaita holds Brahman is bliss (*ānanda*).',
        refutation: 'Sāṃkhya and Advaita begin explicitly from the ubiquity of existential *duḥkha* motivating liberation.',
      },
      2: {
        trapName: 'Linguistic Myth',
        whyTempting: 'None.',
        refutation: 'Sanskrit has a vast lexicon for pleasure (*sukha, prīti, rati, ānanda*).',
      },
      3: {
        trapName: 'Kṣatriya Inversion',
        whyTempting: 'Kauṭilya examines *digvijaya*.',
        refutation: 'Śaṅkara treats political ambition as strictly subordinate to spiritual dispassion (*vairāgya*).',
      },
    },
  },
  {
    id: 'ax-q94',
    number: 94,
    tier: 'Intermediate',
    subfield: SF.FORMAL,
    topic: 'Chisholm’s Balancing Off vs. Defeat',
    sourceAnchor: 'Roderick Chisholm, Brentano and Intrinsic Value (1986), Ch. 7',
    stem: 'Suppose State W combines +5 units of sensory pleasure with −12 units of innocent pain. Under what exact condition does Chisholm classify the pleasure as *defeated* rather than merely *balanced off*?',
    options: [
      'Whenever the overall numerical sum (−7) turns out less than zero.',
      'Whenever removing the +5 pleasure (leaving the identical −12 pain alone) makes the resulting state of affairs *intrinsically better* (e.g., W scores −16 while without the sadistic pleasure it scores −12).',
      'Whenever the pleasure happens on a Tuesday.',
      'Whenever the subject forgets the pleasure next morning.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In mere *balancing off*, −12 + 5 = −7 is still *better* than −12 alone (the good part helped, just wasn’t strong enough to turn the net score positive). In *defeat*, adding the +5 pleasure inside an evil whole ("malicious glee in pain") makes the state *worse* than −12 without it!',
    teachingTakeaway:
      'Test for defeat by *subtracting the good part*: if deleting the sadist’s pleasure leaves a *better* world, the pleasure was axiologically defeated.',
    distractorAnalysis: {
      0: {
        trapName: 'Net-Negative Conflation',
        whyTempting: 'Both balancing and defeat yield negative totals.',
        refutation: 'Simple balancing (+5 and −12 = −7) leaves the whole negative *without* defeating the +5 contribution.',
      },
      2: {
        trapName: 'Arbitrary Temporal Irrelevance',
        whyTempting: 'None.',
        refutation: 'Defeat depends on intentional/moral structure, never weekday timing.',
      },
      3: {
        trapName: 'Memory Conflation',
        whyTempting: 'Forgetting alters retrospective recall.',
        refutation: 'Intrinsic defeat occurs simultaneously inside the state of affairs regardless of future memory.',
      },
    },
  },
  {
    id: 'ax-q95',
    number: 95,
    tier: 'Intermediate',
    subfield: SF.FORMAL,
    topic: 'Hurka’s Proportionality Principle in Virtue Axiology',
    sourceAnchor: 'Thomas Hurka, Virtue, Vice, and Value (2001), Ch. 3',
    stem: 'In Thomas Hurka’s recursive theory of virtue, why does he introduce a *proportionality constraint* on virtuous loving?',
    options: [
      'To allow caring intensely for trivial pleasures over profound moral goods without penalty.',
      'To ban all emotional enthusiasm entirely.',
      'To explain why loving a minor good (e.g., obsessing over a gourmet sandwich far more than truth, justice, or saving a child) lacks full virtue or becomes viciously disproportionate.',
      'To guarantee every person loves every object with equal intensity.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Hurka notes that if loving any good adds value unchecked, loving a trivial sensory comfort with cosmic devotion could weirdly score high virtue! Proportionality requires the intensity of a virtuous attitude to match the relative value-magnitude of its object.',
    teachingTakeaway:
      'Hurka’s virtue calculus isn’t just *polarity* (love good / hate evil)—it also demands *proportionality* (match love’s intensity to the object’s rank).',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Opposite',
        whyTempting: 'Trivial pleasures are genuinely minor goods.',
        refutation: 'Proportionality specifically *penalizes* obsessing disproportionately over minor goods.',
      },
      1: {
        trapName: 'Stoic Apathy Error',
        whyTempting: 'Moderation sounds cool.',
        refutation: 'Hurka values intense, passionate love when proportionate to great goods like justice or loved ones.',
      },
      3: {
        trapName: 'Egalitarian Flattening',
        whyTempting: '"Proportion" sounds balanced.',
        refutation: 'Proportionality scales emotion *unequally* precisely because objects differ enormously in worth.',
      },
    },
  },
  {
    id: 'ax-q96',
    number: 96,
    tier: 'Intermediate',
    subfield: SF.FORMAL,
    topic: 'Hurka on Malicious Pleasure vs. Chisholm’s Defeat',
    sourceAnchor: 'Thomas Hurka, Virtue, Vice, and Value (2001), Ch. 1',
    stem: 'How does Thomas Hurka explain why a sadist enjoying innocent pain makes the world worse *without* invoking Moorean/Chisholmian defeat of the pleasure itself?',
    options: [
      'He denies the sadist’s pleasure exists psychologically.',
      'He treats the sadist’s base pleasure sensation as slightly intrinsically good (+b), while adding a much larger negative intrinsic value (−v) for the higher-order vicious attitude of *loving/delighting in evil*.',
      'He accepts that sadistic torture improves cosmic utility.',
      'He appeals strictly to legal prison sentences.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hurka preserves additive separability across bearers by splitting the situation into two bearers: a minor base hedonic state (+b) plus a distinct recursive higher-order attitude ("taking pleasure in another’s pain") carrying steep negative vice value (−v), so total value still drops sharply.',
    teachingTakeaway:
      'Chisholm flips/defeats the pleasure’s value inside one organic whole; Hurka preserves clean addition by counting *base sensation* and *recursive attitude* separately.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Denial Error',
        whyTempting: 'One might dismiss cruel delight as fake.',
        refutation: 'Hurka grants genuine base hedonic sensation occurs.',
      },
      2: {
        trapName: 'Benthamite Capitulation',
        whyTempting: 'Pure hedonism struggles here.',
        refutation: 'Hurka explicitly rejects pure hedonism precisely to condemn sadistic pleasure.',
      },
      3: {
        trapName: 'Extrinsic Consequentialist Shift',
        whyTempting: 'Punishment deters cruelty.',
        refutation: 'Hurka assigns *intrinsic* negative value to vicious attitudes independent of legal consequences.',
      },
    },
  },
  {
    id: 'ax-q97',
    number: 97,
    tier: 'Intermediate',
    subfield: SF.FORMAL,
    topic: 'Brentano & Chisholm on "Indifference" vs. Neutral Value',
    sourceAnchor: 'Roderick Chisholm, Brentano and Intrinsic Value (1986), Ch. 3',
    stem: 'In Brentanian-Chisholmian value logic, what does it mean to classify a state of affairs (like a pebble resting lifelessly in space) as *axiologically neutral/indifferent*?',
    options: [
      'It is neither intrinsically good nor intrinsically bad—neither loving it nor hating it is uniquely *richtig* (though preferring a good over it is fitting).',
      'It is simultaneously maximally good and maximally evil.',
      'It cannot be compared to any good or bad state whatsoever.',
      'Its value equals positive infinity.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chisholm defines *axiological neutrality/indifference* rigorously: state P is neutral iff it is neither intrinsically good (worthy of love) nor intrinsically bad (worthy of hate)—yet clearly ranks below positive goods and above evils via fitting preference.',
    teachingTakeaway:
      'Neutrality in value logic isn’t "incomparability": a lifeless pebble sits cleanly between joy (better than pebble) and agony (worse than pebble).',
    distractorAnalysis: {
      1: {
        trapName: 'Dialetheic Confusion',
        whyTempting: 'Contradictory pairs sound edgy.',
        refutation: 'Classical Chisholmian value logic is strictly consistent.',
      },
      2: {
        trapName: 'Incomparability Collapse',
        whyTempting: 'Zero/neutral sometimes confuses students with incomparable.',
        refutation: 'Brentano insists preferring joy to an indifferent pebble is completely evident and right.',
      },
      3: {
        trapName: 'Magnitude Fabrication',
        whyTempting: 'None.',
        refutation: 'Neutrality corresponds structurally to zero, not infinity.',
      },
    },
  },
  {
    id: 'ax-q98',
    number: 98,
    tier: 'Intermediate',
    subfield: SF.FORMAL,
    topic: 'Von Wright’s Six Varieties of Goodness',
    sourceAnchor: 'Georg Henrik von Wright, The Varieties of Goodness (1963)',
    stem: 'What central anti-Moorean lesson does Georg Henrik von Wright draw from examining instrumental, technical, medical, hedonic, and beneficial ("good for") forms in *The Varieties of Goodness*?',
    options: [
      'That all uses of "good" share a single simple unanalyzable Platonic essence.',
      'That "good" displays structurally diverse logical and semantic roles across technical excellence, biological health, hedonic enjoyment, and human welfare—resisting a single monolithic reduction.',
      'That medical health cannot be evaluated objectively.',
      'That instrumental tools possess higher dignity than living minds.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Von Wright shows that being a *good hammer* (instrumental), *good chess player* (technical), *good heart* (medical/functional), *good meal* (hedonic), and *good for a child* (beneficial/welfare) follow distinct conceptual rules rather than naming one Moorean yellow-like property.',
    teachingTakeaway:
      'Von Wright complements Geach: before building grand theories of "The Good," check *which* distinct variety of goodness your sentence invokes.',
    distractorAnalysis: {
      0: {
        trapName: 'Moorean Monism Swap',
        whyTempting: 'Moore treats "good" as one simple notion.',
        refutation: 'Von Wright explicitly criticizes Moorean uniformity across varieties of goodness.',
      },
      2: {
        trapName: 'Relativist Misreading',
        whyTempting: 'Plural varieties can sound subjective.',
        refutation: 'Von Wright treats medical/functional norms (a healthy lung) as straightforwardly objective.',
      },
      3: {
        trapName: 'Inverted Hierarchy',
        whyTempting: 'Tools appear prominently in his taxonomy.',
        refutation: 'Von Wright studies *the good of man* (beneficial welfare) as central to practical ethics.',
      },
    },
  },
  {
    id: 'ax-q99',
    number: 99,
    tier: 'Intermediate',
    subfield: SF.FA,
    topic: 'State-Given vs. Object-Given Reasons in Everyday Cases',
    sourceAnchor: 'Derek Parfit, On What Matters Vol. I (2011), Appendix A; Pamela Hieronymi (2005)',
    stem: 'Even without fantastical Evil Demons, which everyday scenario illustrates a *state-given* (Wrong Kind of Reason) incentive to hold a belief or emotion?',
    options: [
      'Believing a bridge is sturdy because structural engineers verified its steel load ratings.',
      'Feeling terrified because an enraged grizzly bear is charging toward you at close range.',
      'Taking a psychological confidence pill or engaging in wishful positive thinking that calms your nerves before surgery, when the pill gives zero evidence the surgery is low-risk.',
      'Admiring a violin concerto because of its harmonic invention and expressive phrasing.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Pragmatic benefits of *holding a mental state* (like calm confidence improving surgical recovery, or Pascal’s Wager rewarding religious belief) are *state-given* reasons: they favor *inducing the state*, without counting as *object-given* evidence or merit.',
    teachingTakeaway:
      'WKR isn’t science fiction: medical placebos, social flattery, and Pascalian wagers all create real-world state-given reasons detached from object merit.',
    distractorAnalysis: {
      0: {
        trapName: 'Epistemic Object-Given Reason',
        whyTempting: 'Involves strong reasons for belief.',
        refutation: 'Load ratings are classic *object-given* evidential reasons bearing on the truth of the belief.',
      },
      1: {
        trapName: 'Fitting Fear Case',
        whyTempting: 'Involving intense emotion.',
        refutation: 'A charging bear instantiates genuine danger—making fear squarely *object-given* and fitting.',
      },
      3: {
        trapName: 'Aesthetic Object-Given Reason',
        whyTempting: 'Involves admiration.',
        refutation: 'Harmonic invention and expressive phrasing are merits of the concerto itself.',
      },
    },
  },
  {
    id: 'ax-q100',
    number: 100,
    tier: 'Intermediate',
    subfield: SF.FA,
    topic: 'Hieronymi’s Constitutive-Question Solution to WKR',
    sourceAnchor: 'Pamela Hieronymi, "The Wrong Kind of Reason" (2005, Journal of Philosophy)',
    stem: 'How does Pamela Hieronymi distinguish right-kind from wrong-kind reasons for an attitude *without* circularly defining right-kind reasons as "reasons that track value"?',
    options: [
      'She argues that genuine reasons *for* an attitude A are those that directly bear on settling the constitutive question that defines A (e.g., whether p is true for belief; whether X warrants esteem for admiration), whereas extrinsic incentives settle only whether it is useful to *bring about* A.',
      'She denies humans have control over any actions.',
      'She identifies value entirely with monetary market clearing.',
      'She claims demons never offer coherent threats.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hieronymi separates *content-related reasons* (considerations answering the attitude’s constitutive target question—such as "Is p true?" for belief, or "How is X worthy of esteem?" for admiration) from *extrinsic reasons* answering "Is having this state advantageous?"—blocking demon bribes cleanly.',
    teachingTakeaway:
      'Hieronymi’s key distinction: reasons that answer *the attitude’s internal question* (right kind) vs. reasons about *the payoff of holding the attitude* (wrong kind).',
    distractorAnalysis: {
      1: {
        trapName: 'Voluntary-Control Strawman',
        whyTempting: 'People often say "you can’t just will yourself to admire mud."',
        refutation: 'Even if you had a pill producing instant mud-admiration, Hieronymi shows the pill reason still answers the wrong question.',
      },
      2: {
        trapName: 'Market Reduction',
        whyTempting: 'Incentives sound economic.',
        refutation: 'Hieronymi defends non-reductive normativity of reasons.',
      },
      3: {
        trapName: 'Thought-Experiment Dodge',
        whyTempting: 'Demons are imaginary.',
        refutation: 'Hieronymi engages the WKR structural challenge head-on.',
      },
    },
  },
  {
    id: 'ax-q101',
    number: 101,
    tier: 'Intermediate',
    subfield: SF.FA,
    topic: 'Schroeder on Right-Kind Reasons and Attitude-Governing Standards',
    sourceAnchor: 'Mark Schroeder, "Value and the Right Kind of Reason" (2010)',
    stem: 'In Mark Schroeder’s diagnosis of the Wrong Kind of Reasons (WKR) problem for buck-passing accounts, what distinguishes right-kind reasons for an attitude like admiration or fear from wrong-kind incentives?',
    options: [
      'Right-kind reasons exist only when the agent feels physical pain.',
      'Wrong-kind reasons are strictly impossible because rational agents ignore threats.',
      'Right-kind reasons are grounded in the constitutive standards of the *activity* or attitude shared by those who occupy that standpoint, whereas wrong-kind reasons are merely agent-neutral or extrinsic payoffs for bringing the attitude about.',
      'Right-kind reasons are identical to legal statutes.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Schroeder argues that right-kind reasons are those set by the internal standards of the attitude’s constitutive activity (shared across anyone engaging in admiring, fearing, or believing), separating them from external bribes or threats targeting the mere *state* of holding the attitude.',
    teachingTakeaway:
      'Schroeder separates reasons internal to the *activity-standard* of an attitude from external payoffs for *possessing* that psychological state.',
    distractorAnalysis: {
      0: {
        trapName: 'Hedonic Reduction',
        whyTempting: 'Fear and pain often co-occur.',
        refutation: 'Admiration, belief, and esteem have non-hedonic constitutive standards.',
      },
      1: {
        trapName: 'Rationalist Denial',
        whyTempting: 'Wrong-kind reasons feel intuitively "improper."',
        refutation: 'Demon threats genuinely give practical reasons to *get* oneself to admire mud; the puzzle is why they do not make mud admirable.',
      },
      3: {
        trapName: 'Positivist Conflation',
        whyTempting: 'Laws also set "standards."',
        refutation: 'Constitutive norms of attitudes are rational/semantic, not statutory.',
      },
    },
  },
  {
    id: 'ax-q102',
    number: 102,
    tier: 'Intermediate',
    subfield: SF.FA,
    topic: 'Rønnow-Rasmussen on Personal Value ("Good For")',
    sourceAnchor: 'Toni Rønnow-Rasmussen, Personal Value (2011)',
    stem: 'How does Toni Rønnow-Rasmussen extend the fitting-attitude (FA) framework to analyze *personal value* ("X is good *for* person P") as distinct from impersonal value ("X is good simpliciter")?',
    options: [
      'By declaring that "good for P" simply means P’s momentary sensory pleasure.',
      'By denying that personal value can ever conflict with impersonal value.',
      'By equating "good for P" with whatever P legally owns.',
      'By analyzing "X is good for P" in terms of fitting attitudes held *for P’s sake* (such as caring for or favoring X out of concern for P), building the beneficiary relation directly into the attitude’s orientation.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Rønnow-Rasmussen characterizes personal value via *for-someone’s-sake* attitudes: X has positive personal value for P iff it is fitting to favor X *for P’s sake*—capturing agent-relative care without collapsing into raw egoism.',
    teachingTakeaway:
      'Personal value in FA theory = favoring X *for P’s sake*, distinct from merely valuing X impersonally.',
    distractorAnalysis: {
      0: {
        trapName: 'Hedonist Shrinkage',
        whyTempting: 'Pleasure is a common paradigm of personal good.',
        refutation: 'Rønnow-Rasmussen offers a formal meta-axiological analysis compatible with non-hedonic goods.',
      },
      1: {
        trapName: 'Harmony Postulate',
        whyTempting: 'Moralists hope personal and impersonal good always align.',
        refutation: 'What is good for P (a life-saving medicine) can differ from impersonal optimization.',
      },
      2: {
        trapName: 'Property Conflation',
        whyTempting: 'Possessives ("P’s good") resemble property.',
        refutation: 'Personal value tracks relational fitting care, not legal title.',
      },
    },
  },
  {
    id: 'ax-q103',
    number: 103,
    tier: 'Intermediate',
    subfield: SF.FA,
    topic: 'Frankfurt’s Volitional Necessity and Wholeheartedness',
    sourceAnchor: 'Harry Frankfurt, The Reasons of Love (2004)',
    stem: 'In Harry Frankfurt’s axiology of love and caring, what does "volitional necessity" signify when an agent loves something wholeheartedly?',
    options: [
      'A non-compulsive, identity-constituting boundary of the will where the agent *cannot bring herself* to betray the beloved, thereby grounding what has final importance for her.',
      'An external physical restraint that removes moral agency.',
      'A purely deductive logical truth independent of any agent’s will.',
      'An obsessive neurosis that must always be cured by cognitive therapy.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Frankfurt argues that wholehearted love generates *volitional necessity*—a self-defining limit on what we can choose to do—which confers meaning and practical reasons rather than constraining freedom from outside.',
    teachingTakeaway:
      'For Frankfurt, loving wholeheartedly creates *volitional necessity*, anchoring final ends in what we cannot will ourselves to abandon.',
    distractorAnalysis: {
      1: {
        trapName: 'Hard Determinist Reduction',
        whyTempting: 'The word "necessity" sounds like external coercion.',
        refutation: 'Frankfurt sharply distinguishes internal volitional boundaries from external force.',
      },
      2: {
        trapName: 'Platonist Inversion',
        whyTempting: 'Axiologists often seek purely mind-independent necessities.',
        refutation: 'Frankfurt reverses the Moorean direction: caring itself creates practical importance.',
      },
      3: {
        trapName: 'Pathologizing Care',
        whyTempting: 'Inability to choose otherwise resembles compulsion.',
        refutation: 'Wholehearted commitment integrates the will rather than alienating it like an addiction.',
      },
    },
  },
  {
    id: 'ax-q104',
    number: 104,
    tier: 'Intermediate',
    subfield: SF.FA,
    topic: 'Scanlon’s Buck-Passing: First-Order Properties Provide Reasons',
    sourceAnchor: 'T. M. Scanlon, What We Owe to Each Other (1998), Ch. 2',
    stem: 'According to T. M. Scanlon’s Buck-Passing Account, when a scientific discovery is valuable, what does the property of "being valuable" itself contribute to your reasons for admiring or funding the discovery?',
    options: [
      'It adds a special non-natural extra reason alongside the discovery’s explanatory power.',
      'It replaces all natural features so that truth and explanatory power cease to be reasons.',
      'It adds *no extra reason* of its own; rather, "being valuable" simply is the higher-order formal property of possessing other first-order properties (like truth and depth) that themselves provide reasons.',
      'It proves that aesthetic value overrides epistemic value.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Scanlon’s "buck-passing" metaphor means goodness does not provide a separate, additional reason; it passes the reason-giving buck down to the first-order natural or descriptive features (clarity, relief of suffering, truth) that warrant favoring.',
    teachingTakeaway:
      'In Buck-Passing, "goodness" is a higher-order summary flag pointing to first-order reason-givers, not an extra weight on the scale.',
    distractorAnalysis: {
      0: {
        trapName: 'Double-Counting Error',
        whyTempting: 'In ordinary speech we say "do it because it is good."',
        refutation: 'Scanlon explicitly argues that counting goodness plus its subvenient basis double-counts the same reason.',
      },
      1: {
        trapName: 'Eliminative Replacement',
        whyTempting: 'Misreads "passes the buck" as erasing natural reasons.',
        refutation: 'First-order features *are* the real reason-givers on Scanlon’s view.',
      },
      3: {
        trapName: 'Domain Ranking Confusion',
        whyTempting: 'Science can be called "elegant."',
        refutation: 'Buck-passing is a structural account of value generally, not a ranking of aesthetics over truth.',
      },
    },
  },
  {
    id: 'ax-q105',
    number: 105,
    tier: 'Intermediate',
    subfield: SF.FA,
    topic: 'Crisp’s Objection to Buck-Passing: Value-First Explanation',
    sourceAnchor: 'Roger Crisp, Reasons and the Good (2006), Ch. 2',
    stem: 'Why does Roger Crisp reject pure Scanlonian buck-passing in favor of a value-based ("buck-stopping") realism about goods like pleasure?',
    options: [
      'Because he thinks no human ever has reasons for action.',
      'Because he believes all values are created by parliamentary vote.',
      'Because he denies pleasure is ever a first-order property.',
      'Because in explaining *why* a sensory state gives us a reason to promote it, the fact that it is *good* (or well-being-enhancing) appears to be the deeper explanatory ground rather than a redundant formal tag.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Crisp argues that for ultimate prudential goods such as enjoyment, it feels backwards to claim "being good" adds nothing: we seem to have reason to seek pleasure *because* it is good, making goodness a genuine explanatory buck-stopper.',
    teachingTakeaway:
      'Crisp’s "buck-stopping" challenge: for basic goods like enjoyment, goodness explains the reason rather than vice versa.',
    distractorAnalysis: {
      0: {
        trapName: 'Reasons Nihilism Confusion',
        whyTempting: 'Critics of buck-passing sometimes sound skeptical of reasons.',
        refutation: 'Crisp is a robust realist about practical reasons grounded in objective values.',
      },
      1: {
        trapName: 'Constructivist Misreading',
        whyTempting: 'Democratic analogies appear in ethics.',
        refutation: 'Crisp defends intuitionist realism in the Sidgwickian tradition.',
      },
      2: {
        trapName: 'Anti-Hedonism Inversion',
        whyTempting: 'Confuses Crisp with non-hedonists.',
        refutation: 'Crisp himself defends a version of enjoyable-experience hedonism.',
      },
    },
  },
  {
    id: 'ax-q106',
    number: 106,
    tier: 'Intermediate',
    subfield: SF.WELLBEING,
    topic: 'Feldman’s Intrinsic Attitudinal Pleasure vs. Sensory Pleasure',
    sourceAnchor: 'Fred Feldman, Pleasure and the Good Life (2004), Ch. 4',
    stem: 'How does Fred Feldman’s "Intrinsic Attitudinal Hedonism" avoid classic objections to Benthamite sensory hedonism (such as enjoying philosophy or family without bodily tingles)?',
    options: [
      'By claiming bodily tingles are the only real pleasures, even during mathematics.',
      'By locating intrinsic value in *propositional attitudes* of taking pleasure *in* states of affairs (being pleased *that* p), rather than in localized bodily sensations.',
      'By rejecting hedonism completely in favor of Kantian duty.',
      'By reducing pleasure to wealth accumulation.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Feldman distinguishes *sensory pleasure* (like a warm massage) from *attitudinal pleasure* (being pleased *that* a friend succeeded or that one proved a theorem), grounding well-being in propositional enjoyment.',
    teachingTakeaway:
      'Feldman’s shift from *sensory* to *attitudinal* pleasure ("pleased that p") lets hedonism capture intellectual, relational, and contemplative joys.',
    distractorAnalysis: {
      0: {
        trapName: 'Phenomenological Dogmatism',
        whyTempting: 'Sensory hedonists stretch "sensation" metaphorically.',
        refutation: 'Feldman explicitly rejects stretching physical sensations to cover cerebral joy.',
      },
      2: {
        trapName: 'Deontological Swap',
        whyTempting: 'Feldman discusses desert and justice.',
        refutation: 'Feldman remains an unabashed hedonist about basic welfare value.',
      },
      3: {
        trapName: 'Instrumental Wealth Trap',
        whyTempting: 'Money buys pleasant experiences.',
        refutation: 'Wealth is purely instrumental, not an attitudinal pleasure.',
      },
    },
  },
  {
    id: 'ax-q107',
    number: 107,
    tier: 'Intermediate',
    subfield: SF.WELLBEING,
    topic: 'Feldman’s Desert-Adjusted Hedonism and the "Porcine" Objection',
    sourceAnchor: 'Fred Feldman, Pleasure and the Good Life (2004), Ch. 5–6',
    stem: 'Suppose a sadistic torturer takes immense attitudinal pleasure in harming innocents. How does Fred Feldman’s *Desert-Adjusted Intrinsic Attitudinal Hedonism* evaluate the intrinsic value of that episode?',
    options: [
      'It counts the sadist’s pleasure at full positive value.',
      'It insists the sadist cannot genuinely feel pleasure.',
      'It applies a *desert-adjustment* multiplier: pleasure taken in undeserved or wicked objects has its intrinsic value severely discounted (or turned negative), blocking the "base pleasures" counterexample.',
      'It denies that states of affairs have any intrinsic value.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Feldman incorporates Brentano/Chisholm-style axiological adjustment: when pleasure is undeserved or directed at evil objects, its desert-adjusted value drops sharply or reverses sign, preventing sadistic pleasure from improving the world.',
    teachingTakeaway:
      'Feldman’s desert-adjusted hedonism keeps pleasure as the sole *bearer* of positive value while letting *desert* modulate its magnitude or sign.',
    distractorAnalysis: {
      0: {
        trapName: 'Pure Benthamite Summation',
        whyTempting: 'Classical utilitarianism adds all pleasures equally.',
        refutation: 'Feldman modifies classical hedonism precisely to avoid rewarding base or sadistic pleasures.',
      },
      1: {
        trapName: 'Conceptual Denial',
        whyTempting: 'Aristotle sometimes denies the wicked attain true *eudaimonia*.',
        refutation: 'Feldman grants the sadist genuinely enjoys cruelty; the correction is axiological, not psychological.',
      },
      3: {
        trapName: 'Axiological Nihilism',
        whyTempting: 'Overreacts to negative adjustment.',
        refutation: 'Feldman is a realist about intrinsic value on state-of-affairs bearers.',
      },
    },
  },
  {
    id: 'ax-q108',
    number: 108,
    tier: 'Intermediate',
    subfield: SF.WELLBEING,
    topic: 'Sumner’s Two Conditions for Authentic Happiness',
    sourceAnchor: 'L. W. Sumner, Welfare, Happiness, and Ethics (1996), Ch. 6',
    stem: 'In L. W. Sumner’s subjectivist theory of welfare as *authentic happiness*, which two requirements must a person’s life-satisfaction satisfy to count as genuine well-being?',
    options: [
      'Maximum GDP contribution and social fame.',
      'Absence of physical aging and total emotional detachment.',
      'Compliance with strict Stoic apathy and civic obedience.',
      'An *information* condition (the endorsement is not based on false factual beliefs/deception) and an *autonomy* condition (the values are genuinely one’s own rather than indoctrinated).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Sumner defines well-being as *authentic happiness*: life-satisfaction that is both *informed* (filtering out deceived contentment like the "happy cuckold") and *autonomous* (filtering out adaptive preferences shaped by oppression).',
    teachingTakeaway:
      'Sumner’s formula: Well-being = Happiness + Information (non-deceived) + Autonomy (non-manipulated).',
    distractorAnalysis: {
      0: {
        trapName: 'External Status Metric',
        whyTempting: 'Wealth and fame correlate loosely with opportunity.',
        refutation: 'Sumner is a welfare subjectivist focused on internal endorsement.',
      },
      1: {
        trapName: 'Ascetic Distortion',
        whyTempting: 'Some traditions equate peace with detachment.',
        refutation: 'Sumner requires affirmative cognitive-affective endorsement of one’s life.',
      },
      2: {
        trapName: 'Stoic Confusion',
        whyTempting: 'Stoics prize rational self-sufficiency.',
        refutation: 'Sumner rejects objective-perfectionist criteria in favor of subjective endorsement.',
      },
    },
  },
  {
    id: 'ax-q109',
    number: 109,
    tier: 'Intermediate',
    subfield: SF.WELLBEING,
    topic: 'Kraut’s Developmentalism: Flourishing vs. Subjective Desire',
    sourceAnchor: 'Richard Kraut, What Is Good and Why (2007)',
    stem: 'What makes Richard Kraut’s "developmentalism" an objective-perfectionist rather than desire-based theory of well-being?',
    options: [
      'It holds that what is good *for* a living being is the flourishing and unimpeded exercise of its healthy physical, cognitive, and social capacities—even if the agent lacks desires for them.',
      'It defines flourishing strictly as earning above-median income.',
      'It claims only plants, not humans, have developmental goods.',
      'It equates well-being with whatever satisfies an agent’s actual unexamined cravings.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kraut generalizes biological flourishing across living kinds: a child or adult benefits from developing perceptual, emotional, and rational powers regardless of whether those capacities are currently desired.',
    teachingTakeaway:
      'Kraut’s developmentalism roots *good for X* in healthy maturation and exercise of kind-appropriate capacities.',
    distractorAnalysis: {
      1: {
        trapName: 'Economic Proxy Confusion',
        whyTempting: '"Development" appears in development economics.',
        refutation: 'Kraut addresses Aristotelian organic flourishing, not macroeconomic GDP.',
      },
      2: {
        trapName: 'Botanical Restriction',
        whyTempting: 'Kraut uses plant examples to ground "good for."',
        refutation: 'Plants serve as an analogy to clarify the continuity up to human emotional and rational life.',
      },
      3: {
        trapName: 'Raw Desire Subjectivism',
        whyTempting: 'Actual desires feel closely tied to personal good.',
        refutation: 'Kraut argues harmful desires (e.g., self-mutilation) fail to enhance well-being.',
      },
    },
  },
  {
    id: 'ax-q110',
    number: 110,
    tier: 'Intermediate',
    subfield: SF.WELLBEING,
    topic: 'Darwall’s Rational Care Theory of Welfare',
    sourceAnchor: 'Stephen Darwall, Welfare and Rational Care (2002)',
    stem: 'How does Stephen Darwall define a person’s welfare ("what is good for S") in *Welfare and Rational Care*?',
    options: [
      'As whatever maximizes aggregate universe-wide pleasure.',
      'As whatever S chooses in an unconstrained market.',
      'As whatever it makes rational sense to desire or pursue *for S’s sake* insofar as one cares about S.',
      'As compliance with universalizable categorical imperatives regardless of S’s enjoyment.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Darwall pioneers a meta-axiological *rational care* analysis: "X is good for S" means X is what someone who cares for S (including S caring for herself) has reason to want *for S’s sake*, distinguishing personal welfare from impersonal worth.',
    teachingTakeaway:
      'Darwall ties personal welfare directly to the standpoint of *sympathetic rational care* ("for S’s sake").',
    distractorAnalysis: {
      0: {
        trapName: 'Impersonal Utilitarian Collapse',
        whyTempting: 'Utilitarians care about welfare.',
        refutation: 'Darwall’s point is that impersonal moral worth and agent-relative *care-worthiness* have different normative structures.',
      },
      1: {
        trapName: 'Revealed-Preference Economics',
        whyTempting: 'Economists equate welfare with market choice.',
        refutation: 'Choices can be self-destructive and irrational from a caring standpoint.',
      },
      3: {
        trapName: 'Kantian Moralization',
        whyTempting: 'Darwall also writes on second-personal morality.',
        refutation: 'Doing one’s duty can sometimes run counter to one’s own welfare.',
      },
    },
  },
  {
    id: 'ax-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: SF.WELLBEING,
    topic: 'Velleman on Narrative Shape: Uphill vs. Downhill Lives',
    sourceAnchor: 'J. David Velleman, "Well-Being and Time" (1991, Pacific Philosophical Quarterly)',
    stem: 'Consider Life A (starts in struggle, improves steadily to triumph) and Life B (starts in triumph, declines steadily into failure), where both contain the *exact same sum* of momentary happiness. What does J. David Velleman conclude?',
    options: [
      'Life A and Life B have strictly equal lifetime well-being.',
      'Life B is better because early success feels sweeter.',
      'Only the final five minutes of a life determine its value.',
      'Life A has higher overall well-being because diachronic *narrative shape* (progress and redemption of past struggles) confers value not reducible to a sum of momentary welfare slices.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Velleman argues that human lives have *second-order narrative properties*: an ascending trajectory gives retroactive meaning to early hardship, whereas decline leaves early success wasted—refuting purely additive time-slice summation.',
    teachingTakeaway:
      'Velleman’s *Shape of a Life* thesis: lifetime well-being depends on the *trajectory* (uphill vs. downhill), not merely the integral of moments.',
    distractorAnalysis: {
      0: {
        trapName: 'Additive Momentary Summing',
        whyTempting: 'Intuitive arithmetic says equal sums give equal totals.',
        refutation: 'Velleman’s whole paper targets this additive assumption as false for diachronic welfare.',
      },
      1: {
        trapName: 'Temporal Discounting Bias',
        whyTempting: 'Early goods seem secure.',
        refutation: 'Human evaluative intuition overwhelmingly prefers the ascending trajectory.',
      },
      2: {
        trapName: 'Peak-End Caricature',
        whyTempting: 'Psychological peak-end rules emphasize endings.',
        refutation: 'Velleman appeals to global narrative intelligibility across the whole biography, not a blind recency heuristic.',
      },
    },
  },
  {
    id: 'ax-q112',
    number: 112,
    tier: 'Intermediate',
    subfield: SF.WELLBEING,
    topic: 'Parfit on Desire-Fulfillment: Success vs. Summative Theories',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Appendix I',
    stem: 'In Parfit’s taxonomy of desire-fulfillment theories, how does the *Success Theory* improve upon the *Summative Theory* regarding a person’s lifetime desires?',
    options: [
      'The Summative Theory forbids having any long-term desires.',
      'The Success Theory restricts welfare-relevant desires to desires *about one’s own life*, avoiding the absurdity of counting the satisfaction of every momentary whim (e.g., an addict’s daily craving or wishing a stranger’s cold heals unknown to you).',
      'The Success Theory reduces all desires to sensory hunger.',
      'The Summative Theory requires desires to be morally virtuous.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Parfit distinguishes the *Summative* view (sum every desire fulfilled across life) from the *Success Theory* (only desires about one’s own life, or weighted global preferences, count), addressing Parfit’s famous "stranger on a train" counterexample.',
    teachingTakeaway:
      'Parfit’s *Success Theory* scopes desire-fulfillment to *about-one’s-own-life* ends, filtering out disconnected global wishes.',
    distractorAnalysis: {
      0: {
        trapName: 'Short-Termism Distortion',
        whyTempting: 'Summative views add momentary desires.',
        refutation: 'Summative views count both short- and long-term desires blindly.',
      },
      2: {
        trapName: 'Biological Reduction',
        whyTempting: '"Desire" often evokes bodily appetite.',
        refutation: 'Philosophical desire theories cover propositional attitudes of all kinds.',
      },
      3: {
        trapName: 'Moralizing Preference',
        whyTempting: 'Conflates desire theory with Aristotle or Ross.',
        refutation: 'Desire theories remain structurally non-moralistic about preference content.',
      },
    },
  },
  {
    id: 'ax-q113',
    number: 113,
    tier: 'Intermediate',
    subfield: SF.WELLBEING,
    topic: 'Informed-Desire Accounts: Railton’s Idealized Advisor',
    sourceAnchor: 'Peter Railton, "Facts and Values" (1986)',
    stem: 'In Peter Railton’s idealized-desire theory, what constitutes what is non-morally good *for* an ordinary agent A?',
    options: [
      'Whatever A’s parents wish A would pursue.',
      'Whatever maximizes biodiversity in A’s ecosystem.',
      'What A’s *fully informed and instrumentally rational counterpart (A+)* would want A to want, given A’s actual psychological makeup and circumstances.',
      'Whatever A craves immediately before thinking through consequences.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Railton’s *A+ advisor model* defines A’s objective interest as what an idealized, fully informed version of A (*A+*) would want her actual, non-ideal self (*A*) to desire and receive.',
    teachingTakeaway:
      'Railton’s crucial twist: *A+* advises what *A* should want (fitting A’s actual limitations), not what *A+* wants for *A+* herself.',
    distractorAnalysis: {
      0: {
        trapName: 'Paternalistic Authority',
        whyTempting: 'Parents act as real-world advisors.',
        refutation: 'Railton idealizes the agent’s *own* counterfactual self.',
      },
      1: {
        trapName: 'Ecocentric Shift',
        whyTempting: 'Environmental ethics discusses ecological goods.',
        refutation: 'Railton analyzes individual human *personal* good.',
      },
      3: {
        trapName: 'Uninformed Impulse View',
        whyTempting: 'Simple subjectivism uses raw actual desires.',
        refutation: 'Railton introduces full information specifically to exclude mistaken desires like drinking poisoned water.',
      },
    },
  },
  {
    id: 'ax-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: SF.WELLBEING,
    topic: 'Sen and Nussbaum: Functionings vs. Capabilities',
    sourceAnchor: 'Amartya Sen, Commodities and Capabilities (1985); Martha Nussbaum, Creating Capabilities (2011)',
    stem: 'In the Capabilities Approach to well-being and human flourishing, why do Amartya Sen and Martha Nussbaum focus political evaluation on *capabilities* rather than solely on *achieved functionings*?',
    options: [
      'Because they think capabilities are identical to monetary income.',
      'Because achieving a functioning (like eating) is impossible for humans.',
      'Because capabilities are purely subjective feelings.',
      'Because *capabilities* represent real freedoms and opportunities to choose valuable *functionings* (e.g., distinguishing a person who fasts by choice from one who starves from poverty).',
    ],
    correctIndex: 3,
    correctExplanation:
      'A *functioning* is a "being or doing" (being nourished, reading); a *capability* is the substantial freedom to achieve it. Focusing on capabilities respects agency—preserving the difference between voluntary fasting and involuntary famine.',
    teachingTakeaway:
      'Functioning = actual achievement; Capability = real freedom to choose that functioning (fasting monk vs. starving peasant).',
    distractorAnalysis: {
      0: {
        trapName: 'Resource Fetishism',
        whyTempting: 'Income is easy to measure.',
        refutation: 'Sen explicitly critiques income/commodity metrics because conversion rates into capabilities vary by disability, age, and environment.',
      },
      1: {
        trapName: 'Impossibility Caricature',
        whyTempting: 'Misreads "potential" as unrealizable.',
        refutation: 'Functionings are everyday realized states and activities.',
      },
      2: {
        trapName: 'Welfarist Subjectivism',
        whyTempting: 'Sen critiques preference-utilitarianism.',
        refutation: 'Capabilities are objective real freedoms, avoiding "adaptive preference" traps.',
      },
    },
  },
  {
    id: 'ax-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: SF.WELLBEING,
    topic: 'Hurka’s Perfectionism vs. Subjective Endorsement',
    sourceAnchor: 'Thomas Hurka, Perfectionism (1993)',
    stem: 'How does Thomas Hurka’s neo-Aristotelian perfectionism ground human well-being differently from both hedonism and desire-satisfaction theories?',
    options: [
      'It grounds human good in the development and exercise of properties essential to human nature (such as physical vitality, theoretical rationality, and practical rationality), regardless of subjective enjoyment.',
      'It claims human nature has no non-arbitrary features.',
      'It limits intrinsic well-being to political fame.',
      'It defines perfection as obedience to social conventions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hurka’s perfectionism anchors well-being in developing our essential human capacities (bodily, theoretical, practical), yielding an objective-perfectionist standard independent of felt pleasure or arbitrary whims.',
    teachingTakeaway:
      'Perfectionism measures well-being by the realization of essential human capacities—not mere hedonic buzz or whim-fulfillment.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Essentialist Objection',
        whyTempting: 'Existentialists reject fixed human essences.',
        refutation: 'That is a *critic’s* objection to Hurka, not Hurka’s own theory.',
      },
      2: {
        trapName: 'Civic Honor Reduction',
        whyTempting: 'Aristotle discusses honor before rejecting it.',
        refutation: 'Like Aristotle, Hurka values internal excellence of activity over external honor.',
      },
      3: {
        trapName: 'Relativist Conventionalism',
        whyTempting: '"Perfection" sounds culturally variable.',
        refutation: 'Hurka roots essential capacities in evolutionary/Aristotelian human nature.',
      },
    },
  },
  {
    id: 'ax-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: SF.PARITY,
    topic: 'Chang’s Small-Improvement Argument Against Trichotomy',
    sourceAnchor: 'Ruth Chang, "The Possibility of Parity" (2002, Ethics)',
    stem: 'In Ruth Chang’s Small-Improvement Argument comparing Career A (lawyer) and Career B (clarinetist), suppose A is neither better nor worse than B, and adding a tiny bonus ($100) makes Career A+ clearly better than A—yet A+ is still not better than B. What does this prove against classical Trichotomy?',
    options: [
      'It proves A and B must have been strictly *equally* good all along.',
      'It proves money has zero value.',
      'It proves A and B cannot be *equally good* (since if A = B and A+ > A, then A+ > B by transitivity), forcing a fourth positive comparability relation: *on a par*.',
      'It proves clarinet playing is objectively superior to law.',
    ],
    correctIndex: 2,
    correctExplanation:
      'If A and B were strictly *equal*, any strict improvement A+ over A would automatically make A+ strictly better than B. Because A+ fails to overtake B while still beating A, A and B cannot stand in equality, better-than, or worse-than—establishing a fourth relation (*parity*).',
    teachingTakeaway:
      'Small-Improvement Logic: A+ > A, yet neither A+ > B nor B > A+ ⇒ A and B were NOT equal; they are *on a par*.',
    distractorAnalysis: {
      0: {
        trapName: 'Trichotomy Reflex',
        whyTempting: '"Neither better nor worse" usually implies "equal."',
        refutation: 'Equality is *sensitive* to small improvements; A+ > A while ¬(A+ > B) refutes A = B.',
      },
      1: {
        trapName: 'Incommensurability Misstep',
        whyTempting: 'Art vs. salary seems incommensurable.',
        refutation: 'The $100 bonus *does* strictly improve Career A into A+, so money clearly carries value.',
      },
      3: {
        trapName: 'Arbitrary Ranking',
        whyTempting: 'Feels intuitive to pick one vocation.',
        refutation: 'The argument presupposes symmetric hard-case parity between both careers.',
      },
    },
  },
  {
    id: 'ax-q117',
    number: 117,
    tier: 'Intermediate',
    subfield: SF.PARITY,
    topic: 'Raz’s Constitutive Incommensurability (Friendship vs. Cash)',
    sourceAnchor: 'Joseph Raz, The Morality of Freedom (1986), Ch. 13',
    stem: 'Why does Joseph Raz argue that treating a deep friendship as comparable on a common monetary scale exhibits *constitutive incommensurability* rather than mere measurement difficulty?',
    options: [
      'Because calculators lack enough decimal places to price loyalty.',
      'Because friendship is strictly worthless.',
      'Because nobody ever gives gifts to friends.',
      'Because refusing to trade friendship against money is itself *constitutive* of being capable of genuine friendship; willingness to price it destroys the good itself.',
    ],
    correctIndex: 3,
    correctExplanation:
      'For Raz, some goods depend on normative refusal to compare them against market alternatives: the very disposition to weigh a friendship against a price tag disqualifies one from genuine friendship.',
    teachingTakeaway:
      'Constitutive incommensurability: certain relationships *require* treating them as non-tradable for cash.',
    distractorAnalysis: {
      0: {
        trapName: 'Epistemic-Complexity Confusion',
        whyTempting: 'Value is often hard to calculate.',
        refutation: 'Raz’s point is normative and constitutive, not a complaint about limited data.',
      },
      1: {
        trapName: 'Price-Value Equivalence Error',
        whyTempting: 'Market models treat unpriced goods as zero.',
        refutation: 'Refusing a price affirms infinite or non-commodifiable worth, not worthlessness.',
      },
      2: {
        trapName: 'Gift-Exchange Misreading',
        whyTempting: 'Gifts involve money.',
        refutation: 'Giving a birthday gift expresses care; selling out a friend violates friendship.',
      },
    },
  },
  {
    id: 'ax-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: SF.PARITY,
    topic: 'Chang’s Covering Value Requirement',
    sourceAnchor: 'Ruth Chang, Incommensurability, Incomparability, and Practical Reason (1997), Introduction',
    stem: 'According to Ruth Chang, why is the unqualified question "Is chalk better than justice?" ill-formed without specifying a *covering value (V)*?',
    options: [
      'Because justice is always tastier than chalk.',
      'Because every value comparison is necessarily *three-place* ("A is better than B *with respect to V*"); without a covering value (like moral importance, utility on a chalkboard, or artistic elegance), "better than" has no determinate sense.',
      'Because chalk has intrinsic moral rights.',
      'Because two physical objects can never be compared in any respect.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Chang insists comparisons require a *covering value V* (e.g., *for writing on a slate*, chalk beats justice; *for political legitimacy*, justice beats chalk). Apparent incomparability often vanishes or sharpens once *V* is named.',
    teachingTakeaway:
      'Every comparison is triadic: "X vs. Y *with respect to covering value V*." Never compare bare objects without specifying V.',
    distractorAnalysis: {
      0: {
        trapName: 'Category Nonsense',
        whyTempting: 'Playful contrast.',
        refutation: 'Actually illustrates why a covering value (gustatory taste vs. civic virtue) is needed!',
      },
      2: {
        trapName: 'Moral Animism',
        whyTempting: 'Attributes moral status universally.',
        refutation: 'Chalk’s lack of moral agency does not block comparisons relative to specific V.',
      },
      3: {
        trapName: 'Radical Incomparabilism',
        whyTempting: 'Chalk and justice look totally alien.',
        refutation: 'Once V = "usefulness for teaching geometry on a blackboard," chalk wins cleanly!',
      },
    },
  },
  {
    id: 'ax-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: SF.PARITY,
    topic: 'Parity vs. Semantic Vagueness (Broome’s Challenge)',
    sourceAnchor: 'John Broome, "Is Incommensurability Vagueness?" (1997)',
    stem: 'How does John Broome try to absorb apparent cases of "parity" into standard Trichotomy without inventing a fourth comparative relation?',
    options: [
      'By insisting all values are measurable in US dollars.',
      'By eliminating moral philosophy in favor of pure algebra.',
      'By treating "better than" as *semantically vague* (indeterminate across sharp admissible sharpenings), so that in a hard career comparison it is simply *indeterminate* whether A > B, A = B, or B > A.',
      'By claiming every choice is predetermined by astrological signs.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Broome’s "vagueness" view holds that Trichotomy holds determinately on every admissible precisification of "better than," making hard cases epistemic/semantic indeterminacy rather than a new determinate relation of parity.',
    teachingTakeaway:
      'Broome vs. Chang: is a hard comparison *semantic indeterminacy* over Trichotomy (Broome) or a *determinate fourth relation* of parity (Chang)?',
    distractorAnalysis: {
      0: {
        trapName: 'Monetary Reduction',
        whyTempting: 'Broome writes on welfare economics.',
        refutation: 'Broome’s supervaluationist vagueness account allows multi-dimensional values without dollar reduction.',
      },
      1: {
        trapName: 'Formalist Dismissal',
        whyTempting: 'Supervaluationism uses formal logic.',
        refutation: 'Broome uses formal semantics to analyze genuine moral uncertainty.',
      },
      3: {
        trapName: 'Fatalist Distractor',
        whyTempting: 'None.',
        refutation: 'Semantic indeterminacy concerns predicate boundaries, not fatalism.',
      },
    },
  },
  {
    id: 'ax-q120',
    number: 120,
    tier: 'Intermediate',
    subfield: SF.PARITY,
    topic: 'Parity vs. Non-Comparability: Substantive Positive Relation',
    sourceAnchor: 'Ruth Chang, "The Possibility of Parity" (2002)',
    stem: 'Why does Ruth Chang emphasize that *parity* ("on a par") is fundamentally different from *incomparability*?',
    options: [
      'Because parity means two options cannot be compared at all.',
      'Because parity applies exclusively to numerical integers.',
      'Because incomparability implies one option is infinitely superior.',
      'Because *incomparability* is the absence of any positive value relation, whereas *parity* is a *positive substantive comparative relation* establishing that two items stand in the same ballpark of evaluative magnitude despite differing qualitatively.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Incomparability is purely negative ("no comparative relation holds"). Parity is a *positive* comparative judgment ("A and B are comparable and roughly in the same league of value, though neither beats nor equals the other").',
    teachingTakeaway:
      'Incomparability = failure of comparison; Parity = *successful* comparison revealing a non-trichotomous tie in the same neighborhood.',
    distractorAnalysis: {
      0: {
        trapName: 'Conflating Parity with Incomparability',
        whyTempting: 'Both reject better/worse/equal.',
        refutation: 'Comparing Mozart and Michelangelo reveals *parity* (not total non-comparability, since Mozart clearly beats a mediocre finger-painter).',
      },
      1: {
        trapName: 'Arithmetic Parity Pun',
        whyTempting: '"Parity" in math means even/odd.',
        refutation: 'In axiology, "on a par" means comparable in magnitude without trichotomy.',
      },
      2: {
        trapName: 'Lexical Superiority Confusion',
        whyTempting: 'Lexical superiority breaks continuous tradeoffs.',
        refutation: 'Lexical dominance *is* strict betterness, the opposite of incomparability.',
      },
    },
  },
  {
    id: 'ax-q121',
    number: 121,
    tier: 'Intermediate',
    subfield: SF.PARITY,
    topic: 'Kamm’s Principle of Irrelevant Utilities',
    sourceAnchor: 'F. M. Kamm, Morality, Mortality Vol. I (1993)',
    stem: 'In Frances Kamm’s triage puzzle, you can save either Person A’s life OR Person B’s life *plus* cure Person C’s mild sore throat. What does Kamm’s *Principle of Irrelevant Utilities* assert against strict additive aggregation?',
    options: [
      'The mild sore throat is an *irrelevant utility* that must NOT automatically tip the moral scale between saving A vs. saving B; A still deserves an equal chance (e.g., coin flip) rather than losing out to a minor convenience.',
      'Curing the sore throat makes B’s life infinitely more valuable than A’s.',
      'Neither A nor B should be saved because ties are irrational.',
      'Minor sore throats matter morally more than human survival.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kamm argues that relative to the life-or-death stakes of saving A vs. B, curing a sore throat is a morally *irrelevant utility*: letting a minor comfort decide who dies disrespects A’s equal moral claim to a fair lottery.',
    teachingTakeaway:
      'Kamm’s Principle of Irrelevant Utilities: tiny peripheral benefits cannot break high-stakes life-and-death ties without disrespecting equal claims.',
    distractorAnalysis: {
      1: {
        trapName: 'Additive Tie-Breaker Reflex',
        whyTempting: '1 life + 1 throat > 1 life mathematically.',
        refutation: 'Kamm specifically introduces the case to refute naive additive tie-breaking.',
      },
      2: {
        trapName: 'Buridan Paralysis',
        whyTempting: 'Ties seem hard to resolve.',
        refutation: 'Kamm advocates a fair random procedure (coin flip), not letting both die.',
      },
      3: {
        trapName: 'Scalar Inversion',
        whyTempting: 'Absurd exaggeration.',
        refutation: 'Survival obviously outweighs sore throats; the puzzle concerns fairness in tie-breaking.',
      },
    },
  },
  {
    id: 'ax-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: SF.POPULATION,
    topic: 'Parfit’s Mere Addition Paradox',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 19',
    stem: 'In Parfit’s Mere Addition Paradox (World A → World A+ → World B), how does adding a group of extra people with lives worth living lead toward the Repugnant Conclusion?',
    options: [
      'Because World A+ contains lower total utility than World A.',
      'Because mere addition always turns happy lives into miserable ones.',
      'Because A+ (adding happy extras) does not seem worse than A, and B (equalizing A+ at a slightly higher average) seems better than A+, yet iterating this chain leads to World Z—pushing moral intuitions into conflict.',
      'Because World B has zero population.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In the Mere Addition Paradox: (1) A+ has the original A-group plus an extra worse-off—but happy—group (not worse than A); (2) B redistributes equality while *raising* total and average over A+ (better than A+); (3) iterating leads toward Z, forcing us to give up transitivity, mere-addition neutrality, or anti-repugnance.',
    teachingTakeaway:
      'Mere Addition Paradox: Non-worseness of adding happy people + superiority of raising inequality into equality → gradual slide toward World Z.',
    distractorAnalysis: {
      0: {
        trapName: 'Arithmetic Reversal',
        whyTempting: 'A+ has a lower *average* than A.',
        refutation: 'A+ has higher *total* utility than A; average drops, not total.',
      },
      1: {
        trapName: 'Malthusian Assumption',
        whyTempting: 'Real-world overpopulation causes scarcity.',
        refutation: 'Parfit specifies A+ keeps the original group just as well off—no scarcity spillover.',
      },
      3: {
        trapName: 'Empty-World Confusion',
        whyTempting: 'World Z sounds like "zero."',
        refutation: 'World Z is hugely populated with barely positive lives.',
      },
    },
  },
  {
    id: 'ax-q123',
    number: 123,
    tier: 'Intermediate',
    subfield: SF.POPULATION,
    topic: 'Depletion vs. Conservation in the Non-Identity Problem',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 16',
    stem: 'Why does choosing a "Depletion" energy policy over "Conservation" generate Parfit’s Non-Identity Problem for future centuries?',
    options: [
      'Because no humans exist in two centuries under Conservation.',
      'Because nuclear waste causes retroactive harm to medieval ancestors.',
      'Because future people under Depletion enjoy higher health than under Conservation.',
      'Because wide policy shifts alter who meets whom and when children are conceived, so the worse-off people born under Depletion *would never have existed* under Conservation—meaning Depletion did not make *those individuals* worse off than they otherwise would have been.',
    ],
    correctIndex: 3,
    correctExplanation:
      'By the Time-Dependence Claim, macroscopic policies like Depletion shift marital and reproductive timings across generations. As long as Depletion’s future citizens have lives worth living, the policy harms *none of them* personally compared to non-existence, defeating narrow person-affecting ethics.',
    teachingTakeaway:
      'Depletion alters *who* exists; therefore it seems wrong *without* making any specific future person worse off than she otherwise would be.',
    distractorAnalysis: {
      0: {
        trapName: 'Extinction Strawman',
        whyTempting: 'Depletion sounds catastrophic.',
        refutation: 'Parfit intentionally stipulates both worlds remain populous with lives worth living.',
      },
      1: {
        trapName: 'Backward Causation Error',
        whyTempting: 'Time-dependence mentions ancestry.',
        refutation: 'Causal direction runs forward from present policy to future conception.',
      },
      2: {
        trapName: 'Policy Benefit Reversal',
        whyTempting: 'Depletion brings short-term gains.',
        refutation: 'Long-term quality of life is markedly *lower* under Depletion, though still positive.',
      },
    },
  },
  {
    id: 'ax-q124',
    number: 124,
    tier: 'Intermediate',
    subfield: SF.POPULATION,
    topic: 'Benatar’s Procreative Asymmetry',
    sourceAnchor: 'David Benatar, Better Never to Have Been (2006), Ch. 2',
    stem: 'What is the core axiological premise behind David Benatar’s anti-natalist conclusion that coming into existence is always a serious harm?',
    options: [
      'That human beings never experience genuine happiness during life.',
      'That the absence of pain is *good* (even if nobody exists to enjoy it), whereas the absence of pleasure is *not bad* unless someone exists who is deprived of it.',
      'That existence guarantees infinite eternal torment after death.',
      'That global population exceeds carrying capacity by 2050.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Benatar’s asymmetry table compares never-existing against existing: coming into existence brings pain (bad) and pleasure (good); *never* existing yields absent pain (good!) and absent pleasure (not bad, since no one is deprived)—making non-existence strictly dominate.',
    teachingTakeaway:
      'Benatar’s Asymmetry: Absent pain = Good; Absent pleasure = Merely Not Bad (for non-existent persons).',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Pessimism Misreading',
        whyTempting: 'Schopenhauer makes life look mostly miserable.',
        refutation: 'Benatar’s formal asymmetry claims even a life of 99% bliss and one pinprick is worse than non-existence.',
      },
      2: {
        trapName: 'Theological Import',
        whyTempting: 'Religious eschatology discusses torment.',
        refutation: 'Benatar’s argument is strictly secular and axiological.',
      },
      3: {
        trapName: 'Empirical Resource Argument',
        whyTempting: 'Ecological anti-natalism cites overpopulation.',
        refutation: 'Benatar argues even in an empty paradise, procreation harms the child.',
      },
    },
  },
  {
    id: 'ax-q125',
    number: 125,
    tier: 'Intermediate',
    subfield: SF.POPULATION,
    topic: 'Wide vs. Narrow Person-Affecting Principles',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 16–18',
    stem: 'How does a *Wide* Person-Affecting Principle attempt to resolve the Non-Identity Problem where a *Narrow* Person-Affecting Principle fails?',
    options: [
      'By caring only about animals and ignoring humans.',
      'By denying that future generations count morally at all.',
      'By holding that an outcome is worse if the *persons who exist in it* are worse off than the *different persons who would have existed* in the alternative—evaluating impersonally across distinct identities.',
      'By banning all medical interventions before age five.',
    ],
    correctIndex: 2,
    correctExplanation:
      'A *Narrow* person-affecting view checks only whether *the same person* is worse off; it fails on Non-Identity cases. A *Wide* view compares the well-being of whoever exists under Policy 1 against whoever would exist under Policy 2.',
    teachingTakeaway:
      'Narrow person-affecting compares the *same* person across worlds; Wide person-affecting compares *whoever lives* in W1 vs. W2.',
    distractorAnalysis: {
      0: {
        trapName: 'Scope Species Swap',
        whyTempting: '"Wide" sounds like broad species inclusion.',
        refutation: '"Wide" vs. "Narrow" concerns identity-fixing across outcomes, not species scope.',
      },
      1: {
        trapName: 'Temporal Discount Caricature',
        whyTempting: 'Some views discount future people.',
        refutation: 'Wide person-affecting views explicitly try to protect future people.',
      },
      3: {
        trapName: 'Biomedical Distortion',
        whyTempting: 'Parfit uses medical-delay thought experiments.',
        refutation: 'Parfit uses 14-year-old girl / conception-delay cases to test principles, not to ban medicine.',
      },
    },
  },
  {
    id: 'ax-q126',
    number: 126,
    tier: 'Intermediate',
    subfield: SF.POPULATION,
    topic: 'Critical-Level Utilitarianism & Negative-Level Lives',
    sourceAnchor: 'Charles Blackorby, Walter Bossert, & David Donaldson, Population Issues in Social Choice Theory (2005)',
    stem: 'Under Critical-Level Utilitarianism (CLU) with a positive critical level *c > 0*, what happens when you add a person whose lifetime well-being *u* is positive (*u > 0*) yet strictly below the critical level (*0 < u < c*)?',
    options: [
      'The world’s value increases dramatically because *u > 0*.',
      'The world’s value stays strictly unchanged.',
      'The population theorem automatically reduces to Average Utilitarianism.',
      'Adding that person *decreases* total social value (contributing *u − c < 0*), which avoids the Repugnant Conclusion at the cost of the "Sadistic Conclusion."',
    ],
    correctIndex: 3,
    correctExplanation:
      'In CLU, each person contributes *(u − c)* to world value. When *c > 0*, adding a genuinely happy life with *0 < u < c* counts negatively—blocking the Repugnant Conclusion (Z cannot beat A if Z-lives are below *c*), yet tempting the Sadistic Conclusion (preferring small negative lives to many sub-critical happy ones).',
    teachingTakeaway:
      'CLU sets a bar *c > 0*: lives between *0* and *c* are worth living personally yet subtract from aggregate value.',
    distractorAnalysis: {
      0: {
        trapName: 'Total Utilitarian Reflex',
        whyTempting: 'Totalism has *c = 0*, so *u > 0* always adds.',
        refutation: 'Positive *c* was invented precisely to break Total Utilitarianism’s slide to Z.',
      },
      1: {
        trapName: 'Neutral-Range Misreading',
        whyTempting: 'Broome discusses a neutral *range*.',
        refutation: 'Point critical-level CLU treats only *u = c* as neutral; *u < c* is negative.',
      },
      2: {
        trapName: 'Averagism Conflation',
        whyTempting: 'Both try to block Z.',
        refutation: 'Average Utilitarianism shifts the benchmark dynamically with existing mean; CLU uses a fixed constant *c*.',
      },
    },
  },
  {
    id: 'ax-q127',
    number: 127,
    tier: 'Intermediate',
    subfield: SF.POPULATION,
    topic: 'Parfit’s "Ridiculous Conclusion" vs. Perfectionism in Population',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 18',
    stem: 'How does Derek Parfit’s "Ridiculous Conclusion" emerge when someone tries to block the Repugnant Conclusion by claiming that *no amount* of mediocre or low-quality lives can equal the value of a high-quality life ("perfectionist/lexical superiority")?',
    options: [
      'It implies that if we cannot preserve the very best goods (like Mozart or philosophy), bringing about trillions of happy ordinary lives adds zero compensating value—or worse, that adding a single tiny extra agony could outweigh vast numbers of good lives.',
      'It requires killing all musicians after age forty.',
      'It forces average utility to equal minus infinity.',
      'It proves lexicality holds inside every single life.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Parfit shows that strict lexical thresholds between quality tiers can generate *Ridiculous Conclusions*—for example, claiming one tiny extra suffering (say, of extreme injustice) outweighs billions of happy lives, or that losing the highest cultural peak renders billions of decent lives worthless.',
    teachingTakeaway:
      'Rejecting trade-offs cleanly avoids the Repugnant Conclusion—only to risk the *Ridiculous Conclusion* (zero trade-off sensitivity).',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Cultural Purge',
        whyTempting: 'Parfit mentions Mozart and Haydn.',
        refutation: 'Parfit evaluates value-aggregation rules, not violence against artists.',
      },
      2: {
        trapName: 'Arithmetic Overflow',
        whyTempting: 'Infinities appear in population math.',
        refutation: 'Finite lexical thresholds suffice for the paradox.',
      },
      3: {
        trapName: 'Intra-Personal Shift',
        whyTempting: 'Mill uses higher/lower inside one life.',
        refutation: 'Parfit’s Ridiculous Conclusion targets *interpersonal* lexicality.',
      },
    },
  },
  {
    id: 'ax-q128',
    number: 128,
    tier: 'Intermediate',
    subfield: SF.THICK,
    topic: 'D’Arms & Jacobson: Moralistic Fallacy on Amusement and Envy',
    sourceAnchor: 'Justin D’Arms & Daniel Jacobson, "The Moralistic Fallacy" (2000)',
    stem: 'Suppose a joke is genuinely witty and cleverly constructed, yet morally cruel and offensive. Under D’Arms and Jacobson’s distinction, why is it a *moralistic fallacy* to conclude "the joke is not funny"?',
    options: [
      'Because jokes are morally superior to honesty.',
      'Because moral philosophy denies the existence of humor.',
      'Because whether an emotion (amusement) *fits* its evaluative object (the funny) is governed by shape/size norms distinct from whether feeling or expressing that emotion is *morally* permissible.',
      'Because cruelty makes every joke automatically hilarious.',
    ],
    correctIndex: 2,
    correctExplanation:
      'D’Arms & Jacobson separate *fittingness* (does the joke possess genuine comic features of wit/incongruity?) from *moral/prudential propriety* (is it decent or kind to laugh?). Inferring unfunniness from immorality commits the moralistic fallacy.',
    teachingTakeaway:
      'An immoral joke can still be *funny* (fitting amusement) while being *morally wrong* to enjoy or tell.',
    distractorAnalysis: {
      0: {
        trapName: 'Aestheticism Inversion',
        whyTempting: 'Defending humor against censorship.',
        refutation: 'D’Arms & Jacobson agree the cruel joke may be wrong to tell; they separate moral verdict from comic fit.',
      },
      1: {
        trapName: 'Anti-Humor Caricature',
        whyTempting: 'Stereotype of solemn ethicists.',
        refutation: 'The authors analyze humor seriously to refine sentimentalism.',
      },
      3: {
        trapName: 'Transgressive Equivocation',
        whyTempting: 'Shock comedy relies on taboo.',
        refutation: 'Cruelty neither automatically prevents nor automatically guarantees funniness.',
      },
    },
  },
  {
    id: 'ax-q129',
    number: 129,
    tier: 'Intermediate',
    subfield: SF.THICK,
    topic: 'Williams on Thick Concepts: World-Guided and Action-Guiding',
    sourceAnchor: 'Bernard Williams, Ethics and the Limits of Philosophy (1985), Ch. 8',
    stem: 'According to Bernard Williams, what are the two defining dual features of "thick" ethical concepts such as *courageous*, *brutal*, *treacherous*, or *chaste*?',
    options: [
      'They are purely descriptive with zero normative force.',
      'They belong only to ancient Greek poetry and have disappeared today.',
      'They always override all legal rules.',
      'They are simultaneously *world-guided* (their correct application is constrained by how empirical facts stand) and *action-guiding* (applying them typically provides a reason for or against action).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Williams characterizes thick concepts as unions of fact and value: they are *world-guided* (you cannot truthfully call an act "treacherous" unless specific betrayal facts hold) and *action-guiding* (calling it "treacherous" gives a characteristic reason not to do it).',
    teachingTakeaway:
      'Thick concepts = World-guided (fact-sensitive) + Action-guiding (reason-giving) in a single fused concept.',
    distractorAnalysis: {
      0: {
        trapName: 'Purely Descriptive Reduction',
        whyTempting: 'They carry rich empirical detail.',
        refutation: 'Pure description lacks the evaluative/action-guiding pull of thick terms.',
      },
      1: {
        trapName: 'Hyper-Traditionalist Nostalgia',
        whyTempting: 'Williams notes modern "reflection can destroy knowledge."',
        refutation: 'Thick concepts persist pervasively in contemporary moral, legal, and aesthetic discourse.',
      },
      2: {
        trapName: 'Absolute Override Myth',
        whyTempting: 'Moral terms seem weighty.',
        refutation: 'Thick terms give *pro tanto* reasons, not absolute legal supremacy.',
      },
    },
  },
  {
    id: 'ax-q130',
    number: 130,
    tier: 'Intermediate',
    subfield: SF.THICK,
    topic: 'Anderson’s Expressive Theory: Plural Modes of Valuation',
    sourceAnchor: 'Elizabeth Anderson, Value in Ethics and Economics (1993), Ch. 1–2',
    stem: 'Why does Elizabeth Anderson reject monistic utilitarianism’s single mode of valuation ("maximize the good") in favor of an *expressive theory of rational action*?',
    options: [
      'Because she thinks nobody ever experiences pleasure.',
      'Because different kinds of value demand qualitatively distinct *modes of valuation* (e.g., respect for persons, love for friends, awe for nature, use for tools), and forcing everything into "maximize" distorts non-commodity goods.',
      'Because she opposes democracy in economic policy.',
      'Because she believes tools deserve equal moral respect with humans.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Anderson argues that valuing something rationally means adopting the attitude *appropriate to its kind* (respect, reverence, care, appreciation, use). Treating everything as an object to be *maximized* or traded commits a category mistake about value.',
    teachingTakeaway:
      'Anderson’s pluralist insight: value dictates *how* to respond (respect, love, honor, use)—not merely *how much* to produce.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Hedonic Strawman',
        whyTempting: 'Critiquing utilitarianism sounds anti-pleasure.',
        refutation: 'Anderson welcomes pleasure as one good among others; she rejects reducing all valuation to scalar maximization.',
      },
      2: {
        trapName: 'Political Inversion',
        whyTempting: 'Anderson critiques cost-benefit bureaucracy.',
        refutation: 'She explicitly champions democratic deliberation over technocratic market proxies.',
      },
      3: {
        trapName: 'Mode-Collapse Error',
        whyTempting: 'Inverts plural modes.',
        refutation: 'Tools properly invite *use*; persons invite *respect*—differentiating them is her thesis.',
      },
    },
  },
  {
    id: 'ax-q131',
    number: 131,
    tier: 'Intermediate',
    subfield: SF.THICK,
    topic: 'Sidgwick’s Dualism of Practical Reason',
    sourceAnchor: 'Henry Sidgwick, The Methods of Ethics (1907), Concluding Chapter',
    stem: 'What crisis concludes Henry Sidgwick’s *The Methods of Ethics* under the title "the Dualism of Practical Reason"?',
    options: [
      'The conflict between logic and mathematics.',
      'The claim that all ethics reduces to cultural etiquette.',
      'An unresolved clash between two seemingly self-evident axioms of practical reason: *Rational Egoism* (maximize your own good) and *Universal Benevolence/Utilitarianism* (maximize the good impartially), without empirical guarantee they coincide.',
      'A proof that animals have higher intelligence than humans.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Sidgwick found that common-sense morality harmonizes well with utilitarianism, yet neither logic nor secular observation proves that self-sacrificing duty always pays the agent personally—leaving practical reason split between Egoism and Universal Benevolence.',
    teachingTakeaway:
      'Sidgwick’s Dualism: Egoism ("my good is supreme to me") vs. Impartial Benevolence ("my good counts no more than anyone else’s")—neither refutable.',
    distractorAnalysis: {
      0: {
        trapName: 'Formal Discipline Confusion',
        whyTempting: '"Dualism" appears across philosophy.',
        refutation: 'Sidgwick’s dualism concerns practical axioms of *action*, not pure math vs. logic.',
      },
      1: {
        trapName: 'Relativist Collapse',
        whyTempting: 'A deadlock might tempt skepticism.',
        refutation: 'Sidgwick remains an intuitionist realist about both axioms.',
      },
      3: {
        trapName: 'Comparative Cognition Drift',
        whyTempting: 'Sidgwick includes sentient animals in utilitarian scope.',
        refutation: 'The Dualism is strictly between prudent self-interest and impartial benevolence.',
      },
    },
  },
  {
    id: 'ax-q132',
    number: 132,
    tier: 'Intermediate',
    subfield: SF.THICK,
    topic: 'Hare’s Two-Component Disentangling vs. Non-Disentanglability',
    sourceAnchor: 'R. M. Hare, The Language of Morals (1952); John McDowell, "Non-Cognitivism and Rule-Following" (1981)',
    stem: 'How does R. M. Hare’s prescriptivism analyze a thick concept like *courageous*, and why do McDowell and Williams challenge his analysis?',
    options: [
      'Hare claims thick concepts have no descriptive element at all.',
      'Hare insists thick terms are purely biological predicates.',
      'McDowell agrees with Hare that descriptive and evaluative parts factor cleanly.',
      'Hare splits every thick concept into a *neutral descriptive core* plus an *independent thin evaluative/prescriptive endorsement* ("pro!"), whereas McDowell argues you cannot grasp the descriptive grouping at all without sharing the evaluative perspective.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hare’s "two-component" model tries to factor *courage* = (facing fear + ...) + (thin approval). McDowell’s "shapelessness" thesis responds that from a purely neutral descriptive standpoint, the instances of courage look shapeless unless guided by the evaluative point.',
    teachingTakeaway:
      'Thick-concept battleground: Factorable into [Fact + Thin Attitude] (Hare) vs. Non-disentanglably unified (McDowell/Williams).',
    distractorAnalysis: {
      0: {
        trapName: 'Emotivist Extremism',
        whyTempting: 'Early Ayerian emotivism downplayed description.',
        refutation: 'Hare explicitly emphasized descriptive criteria alongside universalized prescriptions.',
      },
      1: {
        trapName: 'Naturalist Swap',
        whyTempting: 'Foot connects virtues to human life.',
        refutation: 'Hare is a non-naturalist prescriptivist, not a biological naturalist.',
      },
      2: {
        trapName: 'Alignment Error',
        whyTempting: 'Both work in Oxford mid-to-late 20th-century ethics.',
        refutation: 'McDowell’s rule-following critique was designed explicitly to dismantle Hare’s factoring model.',
      },
    },
  },
  {
    id: 'ax-q133',
    number: 133,
    tier: 'Intermediate',
    subfield: SF.TAXONOMY,
    topic: 'Kagan’s Conditional Final Value vs. Unconditional Value',
    sourceAnchor: 'Shelly Kagan, "Rethinking Intrinsic Value" (1998, Journal of Ethics)',
    stem: 'In Shelly Kagan’s taxonomy, why might an object like an original Abraham Lincoln pen or a culinary masterpiece possess *final value* while lacking *unconditional* value?',
    options: [
      'Because its worth as an end depends on contingent historical or contextual conditions (e.g., whether Lincoln really used it, or whether appreciative diners exist), showing that *finality* does not entail *unconditionality*.',
      'Because only geometric triangles have unconditional value.',
      'Because conditional value is always another word for monetary price.',
      'Because anything conditional automatically becomes purely instrumental.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kagan separates the *final/instrumental* axis from the *unconditional/conditional* axis: something can be valued *for its own sake* (final) only on condition that certain external facts or contexts obtain.',
    teachingTakeaway:
      'Kagan’s refinement: Final value can still be *conditional* (context-dependent) or *extrinsic* (relationally grounded).',
    distractorAnalysis: {
      1: {
        trapName: 'Platonist Geometry Detour',
        whyTempting: 'Triangles are timeless.',
        refutation: 'Axiological unconditionality concerns whether value persists across all contexts, not geometric abstractness.',
      },
      2: {
        trapName: 'Market Reduction',
        whyTempting: 'Prices vary conditionally.',
        refutation: 'Kagan addresses non-instrumental *final* worth, not exchange value.',
      },
      3: {
        trapName: 'Kantian Binary Trap',
        whyTempting: 'Kant links conditional goods to inclination or use.',
        refutation: 'Kagan explicitly breaks Kant’s assumption by showing conditioned ends can still be non-instrumental.',
      },
    },
  },
  {
    id: 'ax-q134',
    number: 134,
    tier: 'Intermediate',
    subfield: SF.TAXONOMY,
    topic: 'C. I. Lewis: Inherent Value vs. Intrinsic Value',
    sourceAnchor: 'C. I. Lewis, An Analysis of Knowledge and Valuation (1946), Ch. XIII',
    stem: 'In C. I. Lewis’s pragmatic value taxonomy, how does *inherent value* (e.g., of a painting or natural canyon) differ from strict *intrinsic value*?',
    options: [
      'Inherent value belongs exclusively to human moral intentions.',
      'Intrinsic value is worthless without human observers.',
      'Strict *intrinsic value* belongs solely to immediate *qualities of experience* themselves, whereas *inherent value* is an object’s relational potential to produce intrinsically valuable experiences upon direct presentation.',
      'Inherent value means hidden underground mineral wealth.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Lewis reserves *intrinsic value* strictly for lived phenomenal quality ("direct finding of goodness in experience") and uses *inherent value* for external objects (artworks, landscapes) whose direct apprehension occasions intrinsic value—distinct from merely *instrumental* means.',
    teachingTakeaway:
      'Lewis’s triad: *Intrinsic* (experienced immediacy) vs. *Inherent* (object yielding intrinsic value when directly presented) vs. *Instrumental* (mere causal tool).',
    distractorAnalysis: {
      0: {
        trapName: 'Kantian Goodwill Import',
        whyTempting: 'Kant places unconditional worth in the good will.',
        refutation: 'Lewis is an empiricist-pragmatist grounding intrinsic value in qualitative experience.',
      },
      1: {
        trapName: 'Reversal of Polarity',
        whyTempting: 'Confuses the two terms.',
        refutation: 'In Lewis, intrinsic value *is* experiential quality; inherent value is the *object’s* dispositional capacity.',
      },
      3: {
        trapName: 'Literal Geology Pun',
        whyTempting: 'Canyon/underground wording.',
        refutation: 'Lewis’s "inherent" is a technical aesthetic/axiological category.',
      },
    },
  },
  {
    id: 'ax-q135',
    number: 135,
    tier: 'Intermediate',
    subfield: SF.TAXONOMY,
    topic: 'Korsgaard’s Mink Coat & Frying Pan: Relational Final Value',
    sourceAnchor: 'Christine Korsgaard, "Two Distinctions in Goodness" (1983, Philosophical Review)',
    stem: 'Why does Christine Korsgaard cite an ornate mink coat or a finely balanced enameled frying pan as examples of things valued "for their own sake" despite having *extrinsic* value?',
    options: [
      'To prove fur coats have Moorean non-natural properties inside their molecules.',
      'To argue that cooking pans possess conscious experiences.',
      'To defend pure egoism in dietary choices.',
      'To illustrate that even practical or cultural artifacts can be prized *as ends* (non-instrumentally), while their final goodness still depends *extrinsically* on human cultural practices, uses, and desires.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Korsgaard uses everyday valued objects (a beautiful mink coat prized beyond warmth; a beloved pan) to prove *finality* ("valued as an end") does not require Moorean *intrinsicness* ("valued regardless of external relations").',
    teachingTakeaway:
      'Korsgaard’s everyday counterexamples: objects can be *extrinsic* (relation-dependent) yet *final* (valued beyond mere utility).',
    distractorAnalysis: {
      0: {
        trapName: 'Moorean Atomism',
        whyTempting: 'Mooreanism ties ends to internal properties.',
        refutation: 'Korsgaard’s examples are explicitly anti-Moorean.',
      },
      1: {
        trapName: 'Panpsychism Confusion',
        whyTempting: 'Consciousness often grounds intrinsic value.',
        refutation: 'The pan’s final value derives from human valuation/use contexts, not panpsychism.',
      },
      2: {
        trapName: 'Dietary Distractor',
        whyTempting: 'Mentions frying pans.',
        refutation: 'Korsgaard’s paper is purely about value taxonomy and Kantian grounding.',
      },
    },
  },
  {
    id: 'ax-q136',
    number: 136,
    tier: 'Intermediate',
    subfield: SF.FORMAL,
    topic: 'W. D. Ross’s Pluralistic Intrinsic Goods & Comparison Tension',
    sourceAnchor: 'W. D. Ross, The Right and the Good (1930), Ch. V–VI',
    stem: 'In W. D. Ross’s pluralism, he lists four basic intrinsic goods: virtue, pleasure, the proportioning of happiness to virtue (justice/desert), and knowledge. How does Ross later treat the comparison between *virtue* and *pleasure*?',
    options: [
      'He concludes pleasure is always worth more than virtue.',
      'He holds that virtue belongs to a *higher* (virtually lexically superior) order than pleasure—doubting any finite increment of pleasure could outweigh an act of moral virtue—while struggling with additive commensurability.',
      'He reduces both virtue and pleasure to monetary utility.',
      'He eliminates knowledge from the list in the final paragraph.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *The Right and the Good* (and later *Foundations of Ethics*), Ross wrestles with whether virtue and pleasure are commensurable and leans toward treating virtue as non-compensable by mere sensory pleasure—showing the tension inside pluralist axiology.',
    teachingTakeaway:
      'Ross’s pluralism faces a classic cross-category dilemma: can enough sensory pleasure *ever* outweigh moral virtue?',
    distractorAnalysis: {
      0: {
        trapName: 'Hedonist Inversion',
        whyTempting: 'Utilitarians rank pleasure supreme.',
        refutation: 'Ross explicitly opposes hedonistic utilitarianism and ranks virtue higher.',
      },
      2: {
        trapName: 'Economic Collapse',
        whyTempting: 'Modern decision theory monetizes trade-offs.',
        refutation: 'Ross is a classic intuitionist non-naturalist.',
      },
      3: {
        trapName: 'False Textual Recall',
        whyTempting: 'Ross occasionally refines sub-items.',
        refutation: 'Ross consistently affirms knowledge/insight alongside virtue, pleasure, and desert.',
      },
    },
  },
  {
    id: 'ax-q137',
    number: 137,
    tier: 'Intermediate',
    subfield: SF.FORMAL,
    topic: 'Chisholm’s Intensification vs. Moorean Organic Unity',
    sourceAnchor: 'Roderick Chisholm, Brentano and Intrinsic Value (1986), Ch. 6–7',
    stem: 'How does Roderick Chisholm’s concept of *value intensification* modify simple additive summation of parts?',
    options: [
      'It requires every good part to become bad when combined.',
      'It replaces all intrinsic goods with extrinsic means.',
      'When part A has positive value *v* and combines appropriately with part B (even a neutral or lesser-valued part), the combination raises the overall intrinsic value *beyond* *v + value(B)*—such as justified pride in genuine achievement or aesthetic contrast enhancing beauty.',
      'It asserts that intensification violates the law of non-contradiction.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Chisholm formalizes Moore’s organic unities using *defeat* (sign reversal/reduction) and *intensification* (synergistic boost where whole value exceeds the sum of isolated part values without reversing polarity).',
    teachingTakeaway:
      'Chisholm’s formal toolkit: *Defeat* pulls value down or flips sign; *Intensification* boosts whole value above part-sums.',
    distractorAnalysis: {
      0: {
        trapName: 'Universal Inversion',
        whyTempting: 'Sounds like *defeat*.',
        refutation: 'Defeat reduces/reverses value; intensification amplifies positive (or negative) magnitude.',
      },
      1: {
        trapName: 'Instrumentalist Shift',
        whyTempting: 'Parts help the whole.',
        refutation: 'Organic intensification concerns *intrinsic* whole-value, not causal utility.',
      },
      3: {
        trapName: 'Logical Fallacy Charge',
        whyTempting: '2 + 2 = 5 looks contradictory.',
        refutation: 'Axiological non-additivity is a structural value thesis, not an arithmetic contradiction.',
      },
    },
  },
  {
    id: 'ax-q138',
    number: 138,
    tier: 'Intermediate',
    subfield: SF.FORMAL,
    topic: 'Von Wright’s Ceteris Paribus Preference Logic',
    sourceAnchor: 'Georg Henrik von Wright, The Logic of Preference (1963)',
    stem: 'Why does Georg Henrik von Wright require a *ceteris paribus* ("other things being equal") clause in the formal logic of preferring state *p* to state *q* (*p P q*)?',
    options: [
      'Because humans always prefer pain to pleasure.',
      'Because preference logic only applies in ancient Latin courts.',
      'Because *p* and *q* can never be logically independent.',
      'Because without fixing identical background states across compared worlds, preferring "coffee over tea" becomes unstable—since whether *p* is preferred depends on what surrounding circumstances co-occur with *p* versus *q*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Von Wright shows that intrinsic/holistic preference between partial states *p* and *q* is ill-defined unless total background conditions (*ceteris paribus*) are held constant across the worlds where *p ∧ ¬q* vs. *¬p ∧ q* obtain.',
    teachingTakeaway:
      'In von Wright’s preference logic, *p P q* compares worlds identical everywhere else (*ceteris paribus*), varying only *p* and *q*.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Hedonic Axiom',
        whyTempting: 'None.',
        refutation: 'Preference logic is formal and neutral on hedonic content.',
      },
      1: {
        trapName: 'Etymological Trap',
        whyTempting: '"Ceteris paribus" is Latin.',
        refutation: 'It is a standard formal modeling condition in 20th-century deontic/preference logic.',
      },
      2: {
        trapName: 'Independence Denial',
        whyTempting: 'Von Wright uses *conjunctive expansion* into state-descriptions.',
        refutation: 'Logically independent propositions *p* and *q* are precisely where *ceteris paribus* holds non-*p*/non-*q* features fixed.',
      },
    },
  },
  {
    id: 'ax-q139',
    number: 139,
    tier: 'Intermediate',
    subfield: SF.FA,
    topic: 'Brentano’s Bonum Progressionis vs. Temporal Symmetry',
    sourceAnchor: 'Franz Brentano, The Origin of Our Knowledge of Right and Wrong (1889); Chisholm (1986)',
    stem: 'What axiological asymmetry does Franz Brentano’s *bonum progressionis* ("good of progression") assert about two lives with identical sums of momentary good and evil?',
    options: [
      'A sequence moving from worse to better (ascending trajectory) has greater intrinsic value than the reverse sequence moving from better to worse, even though both share the exact same sum of parts.',
      'Past pleasure counts twice as much as future pleasure.',
      'Progress is impossible because value is timeless.',
      'Only the starting state of a sequence has intrinsic worth.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Brentano’s *bonum progressionis* anticipates Velleman by a century: an upward shift (*malum → bonum*) constitutes an organic unity superior to decline (*bonum → malum*), even holding component magnitudes fixed.',
    teachingTakeaway:
      'Brentano’s *bonum progressionis*: rising from bad to good beats falling from good to bad, making temporal order axiologically significant.',
    distractorAnalysis: {
      1: {
        trapName: 'Temporal Discount Inversion',
        whyTempting: 'Prudence and time-bias discuss past vs. future weightings.',
        refutation: 'Brentano’s principle values the *direction of change* (improvement), not chronological distance.',
      },
      2: {
        trapName: 'Eleatic Timelessness',
        whyTempting: 'Platonic Forms are timeless.',
        refutation: 'Historical lives and sequences of states unfold in time and bear organic value.',
      },
      3: {
        trapName: 'Initial-Condition Bias',
        whyTempting: 'First impressions seem salient.',
        refutation: 'If only the start mattered, decline would beat ascent—the exact opposite of *bonum progressionis*.',
      },
    },
  },
  {
    id: 'ax-q140',
    number: 140,
    tier: 'Intermediate',
    subfield: SF.WELLBEING,
    topic: 'Haybron’s Emotional State Theory vs. Life-Satisfaction Accounts',
    sourceAnchor: 'Daniel Haybron, The Pursuit of Unhappiness (2008)',
    stem: 'Why does Daniel Haybron argue in *The Pursuit of Unhappiness* that *affective/emotional state* theories capture well-being better than cognitive *life-satisfaction* judgments?',
    options: [
      'Because emotions never change across a human lifetime.',
      'Because cognitive judgments are always dishonest.',
      'Because life-satisfaction ratings are heavily swayed by arbitrary norms, Stoic resignation, and framing effects, whereas deep psychic flourishing depends on stable emotional attunement (endorsement, engagement, and security).',
      'Because Haybron identifies happiness purely with momentary physical tickles.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Haybron distinguishes *life-satisfaction* (an intellectual judgment prone to lowering expectations or peer pressure) from *emotional happiness* (enduring mood propensity, vitality, and attunement), showing people can rate life "fine" while emotionally miserable.',
    teachingTakeaway:
      'Haybron’s critique: someone stoically declaring "I’m satisfied" while deeply anxious and depressed is *not* genuinely happy.',
    distractorAnalysis: {
      0: {
        trapName: 'Affective Rigidity Myth',
        whyTempting: 'Haybron stresses *deep* mood propensities.',
        refutation: 'Mood propensities evolve over time and respond to life conditions.',
      },
      1: {
        trapName: 'Skeptical Cynicism',
        whyTempting: 'People sometimes lie on surveys.',
        refutation: 'Haybron’s deeper point concerns sincere self-assessment distorted by modest expectations or poor self-knowledge.',
      },
      3: {
        trapName: 'Shallow Hedonism Swap',
        whyTempting: 'Emotional theory mentions felt states.',
        refutation: 'Haybron explicitly contrasts *deep psychic affirmation/mood* with superficial sensory hedonism.',
      },
    },
  },
  // ================= ADVANCED (Q141 - Q150 in Part 1: 10 Questions) =================
  {
    id: 'ax-q141',
    number: 141,
    tier: 'Advanced',
    subfield: SF.TAXONOMY,
    topic: 'Moore’s Weak vs. Strong Intrinsic Supervenience',
    sourceAnchor: 'G. E. Moore, "The Conception of Intrinsic Value" (1922)',
    stem: 'In his 1922 essay "The Conception of Intrinsic Value," how does G. E. Moore formulate the strict *supervenience* relation separating intrinsic value from all relational/extrinsic properties?',
    options: [
      'Two worlds differing in intrinsic value can share identical intrinsic natures.',
      'Intrinsic value varies dynamically with cultural fashion.',
      'Intrinsic value applies only to abstract mathematical sets.',
      'If a thing possesses intrinsic value in a given degree, then *anything exactly like it* (sharing the exact same intrinsic nature) must necessarily possess the exact same value in every possible world and context.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Moore’s 1922 criterion defines intrinsic value by *modal invariance under identical intrinsic nature*: it depends *solely* on the intrinsic nature of the bearer, holding universally across every possible context or world.',
    teachingTakeaway:
      'Moore (1922) tightens the Isolation Test into modal supervenience: identical intrinsic nature ⇒ identical intrinsic value in *every* possible world.',
    distractorAnalysis: {
      0: {
        trapName: 'Supervenience Denial',
        whyTempting: 'Reverses Moore’s core axiom.',
        refutation: 'Moore takes non-supervenience of intrinsic value on intrinsic nature to be impossible.',
      },
      1: {
        trapName: 'Sociological Relativism',
        whyTempting: 'Korsgaard emphasizes social context for *final* value.',
        refutation: 'Moore’s *intrinsic* value is strictly context-invariant.',
      },
      2: {
        trapName: 'Platonist Narrowing',
        whyTempting: 'Mathematical truths are also necessary.',
        refutation: 'Moore’s primary bearers are concrete experiences and conscious wholes.',
      },
    },
  },
  {
    id: 'ax-q142',
    number: 142,
    tier: 'Advanced',
    subfield: SF.TAXONOMY,
    topic: 'Langton & Lewis on Intrinsic Properties and Axiological Grounding',
    sourceAnchor: 'Rae Langton & David Lewis, "Defining ‘Intrinsic’" (1998); Zimmerman (2001)',
    stem: 'Why does the Langton–Lewis metaphysical analysis of *intrinsic properties* (as properties invariant under *loneliness* and *accompaniment*) challenge classical Moorean attempts to ground final value exclusively in intrinsic features?',
    options: [
      'Because Langton & Lewis prove loneliness is impossible.',
      'Because many paradigm bearers of final value (such as *being a rare original painting*, *being an achievement*, or *reciprocated love*) fail the loneliness/accompaniment test—they require external historical or relational companions—forcing axiologists either to accept extrinsic final value or shrink bearers to huge states of affairs.',
      'Because Langton & Lewis deny properties exist at all.',
      'Because all intrinsic properties are purely physical mass and charge.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Once metaphysics strictly defines *intrinsic* as "independent of accompaniment by other objects" (Langton–Lewis), relational properties like *uniqueness*, *authenticity*, or *historical significance* are provably *extrinsic*—forcing Mooreans into awkward state-of-affairs re-individuation if they reject extrinsic final value.',
    teachingTakeaway:
      'Metaphysical precision about "intrinsic" (Langton–Lewis) exposes how many deeply final goods are strictly *extrinsic*.',
    distractorAnalysis: {
      0: {
        trapName: 'Modal Misreading',
        whyTempting: 'Lonely objects are thought experiments.',
        refutation: 'Langton–Lewis rely centrally on possible lonely vs. accompanied worlds.',
      },
      2: {
        trapName: 'Nominalist Confusion',
        whyTempting: 'Lewis is famous for modal realism and sparse properties.',
        refutation: 'Langton & Lewis rigorously define intrinsic *properties* using naturalness.',
      },
      3: {
        trapName: 'Physicalist Narrowing',
        whyTempting: 'Physics supplies paradigm intrinsic properties.',
        refutation: 'Mental/phenomenal properties can also be intrinsic on Langton–Lewis.',
      },
    },
  },
  {
    id: 'ax-q143',
    number: 143,
    tier: 'Advanced',
    subfield: SF.TAXONOMY,
    topic: 'Zimmerman’s Defense of Predicative "Good" Against Geachian Attributivism',
    sourceAnchor: 'Michael J. Zimmerman, The Nature of Intrinsic Value (2001), Ch. 2',
    stem: 'How does Michael J. Zimmerman reply to Peter Geach and Judith Jarvis Thomson’s claim that "good" is *always* attributive (like "small") and never predicatively meaningful ("pleasure is good")?',
    options: [
      'By conceding that "good" has no ethical meaning at all.',
      'By claiming that "small" is actually a non-attributive absolute property.',
      'By redefining "good" as "legally required in Britain."',
      'By showing that Geach’s split-test fails on *states of affairs* and *ethical goodness*: saying "X is intrinsically good" or "X is a good state of affairs" does not mean "good relative to the kind *state of affairs*," because *state of affairs* supplies no internal functional standard.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Zimmerman points out that while "good *knife*" presupposes knife-functions, "pleasure is good" or "pain is bad" uses *state of affairs* purely as a logical subject rather than a functional kind-standard—preserving predicative/generic goodness (*good simpliciter*).',
    teachingTakeaway:
      'Zimmerman’s counter-move: "state of affairs" has no teleological kind-standard, so "a good state of affairs" cannot reduce to kind-relative attributivism.',
    distractorAnalysis: {
      0: {
        trapName: 'Capitulation Error',
        whyTempting: 'Geach’s argument feels linguistically compelling.',
        refutation: 'Zimmerman is one of the foremost defenders of Moorean predicative intrinsic goodness.',
      },
      1: {
        trapName: 'Semantic Reversal',
        whyTempting: 'Smallness is Geach’s foil.',
        refutation: 'Zimmerman accepts "small" and "good knife" are attributive, denying "good" is *exclusively* attributive.',
      },
      2: {
        trapName: 'Positivist Parody',
        whyTempting: 'None.',
        refutation: 'Zimmerman works in non-naturalist/intrinsic axiology.',
      },
    },
  },
  {
    id: 'ax-q144',
    number: 144,
    tier: 'Advanced',
    subfield: SF.FORMAL,
    topic: 'Hurka’s Recursive Structure: Base Goods and Higher-Level Attitudes',
    sourceAnchor: 'Thomas Hurka, Virtue, Vice, and Value (2001), Ch. 1–2',
    stem: 'In Thomas Hurka’s *recursive* theory of value, how are moral virtue and vice generated out of non-moral base goods (pleasure, knowledge, achievement) and base evils (pain, falsehood, failure)?',
    options: [
      'By declaring virtue completely independent of any base goods or evils.',
      'By counting every base pleasure as itself a moral virtue.',
      'By asserting that hating a base evil is itself morally evil.',
      'Via recursive rules: loving (desiring, pursuing, taking pleasure in) what is intrinsically good or hating what is intrinsically evil is itself *intrinsically good* (virtue); hating a good or loving an evil is *intrinsically bad* (vice)—iterating to higher orders.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hurka formalizes Brentanian *appropriate attitudes* recursively: (B) base goods/evils have positive/negative intrinsic value; (R1) positive orientation toward good or negative toward evil adds *virtue*-value; (R2) loving virtue or hating vice adds second-order moral value.',
    teachingTakeaway:
      'Hurka’s recursion: Base Goods (+/−) → First-Order Attitudes toward them (Virtue/Vice) → Higher-Order Attitudes toward Virtue/Vice.',
    distractorAnalysis: {
      0: {
        trapName: 'Kantian Separation',
        whyTempting: 'Kant isolates moral worth from non-moral consequences.',
        refutation: 'Hurka explicitly grounds virtue *in* appropriate orientation toward base goods and evils.',
      },
      1: {
        trapName: 'Base/Attitude Collapse',
        whyTempting: 'Consequentialists value pleasure.',
        refutation: 'Hurka insists pleasure is a non-moral *base* good; *virtue* arises only at the attitudinal level.',
      },
      2: {
        trapName: 'Sign-Inversion Error',
        whyTempting: '"Hating" sounds negative.',
        refutation: 'Compassionate indignation or hatred of innocent suffering is *virtuous* (negative attitude × negative object = positive value).',
      },
    },
  },
  {
    id: 'ax-q145',
    number: 145,
    tier: 'Advanced',
    subfield: SF.FORMAL,
    topic: 'Halldén’s Logic of "Better" and Non-Conjunctive Separability',
    sourceAnchor: 'Sören Halldén, On the Logic of "Better" (1957)',
    stem: 'In Sören Halldén’s pioneering formal logic of *B(p, q)* ("*p* is better than *q*"), why can we NOT automatically infer *B(p ∧ r, q ∧ r)* from *B(p, q)*?',
    options: [
      'Because the context *r* may interact evaluatively with *p* and *q* (organic unity or complementarity/conflict), violating unconditional *ceteris paribus* separability across conjuncts.',
      'Because conjunction does not exist in modal logic.',
      'Because "better than" is symmetric rather than asymmetric.',
      'Because *p* and *q* must always be logically contradictory.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Halldén’s *On the Logic of "Better"* showed that betterness fails simple monotonicity under arbitrary conjunction *r*: enjoying wine (*p*) may beat water (*q*) alone, yet adding driving (*r*) reverses the preference (*B(q ∧ r, p ∧ r)*).',
    teachingTakeaway:
      'Halldén’s formal warning: *B(p, q)* does NOT entail *B(p ∧ r, q ∧ r)* whenever *r* triggers evaluative interaction.',
    distractorAnalysis: {
      1: {
        trapName: 'Syntactic Confusion',
        whyTempting: 'Modal axioms restrict some substitutions.',
        refutation: 'Conjunction is standard; the failure is an *axiological* non-separability theorem.',
      },
      2: {
        trapName: 'Symmetry Error',
        whyTempting: '"Equally good" is symmetric.',
        refutation: 'Strict betterness *B(p, q)* is asymmetric and irreflexive.',
      },
      3: {
        trapName: 'Exclusive-World Restriction',
        whyTempting: 'Comparisons often pit alternatives.',
        refutation: '*p* and *q* can be compatible propositions evaluated counterfactually.',
      },
    },
  },
  {
    id: 'ax-q146',
    number: 146,
    tier: 'Advanced',
    subfield: SF.FORMAL,
    topic: 'Chisholm on Neutrality vs. Indifference in Preference Logic',
    sourceAnchor: 'Roderick Chisholm & Ernest Sosa, "On the Logic of ‘Intrinsically Better’" (1966)',
    stem: 'How do Roderick Chisholm and Ernest Sosa define *intrinsic neutrality* ("neither good nor bad") using only the primitive dyadic relation *P* ("intrinsically preferable to")?',
    options: [
      'A state *p* is neutral iff *p* is preferred to every possible world.',
      'A state *p* is neutral iff no human happens to think about *p*.',
      'Neutrality cannot be expressed in terms of preference at all.',
      'A state *p* is neutral iff *p* is *same-in-value* (neither better nor worse) as its own negation *¬p*—or equivalently, *p* equals a canonical indifferent baseline where *p* and *¬p* match in value.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Chisholm & Sosa show that if *p* were intrinsically good, *p* would be preferable to *¬p* (or to an indifferent state); if bad, *¬p* would beat *p*. When *p* and *¬p* are *equally good* (or match a neutral baseline *q* with *q ~ ¬q*), *p* is defined as neutral.',
    teachingTakeaway:
      'Chisholm & Sosa’s elegant reduction: *Neutral* = indifferent with respect to its own negation (*p ~ ¬p*, adjusted for non-organic baselines).',
    distractorAnalysis: {
      0: {
        trapName: 'Supreme Good Inversion',
        whyTempting: 'Confuses neutrality with maximum.',
        refutation: 'A state better than every world would be supremely *good*, not neutral.',
      },
      1: {
        trapName: 'Psychological Subjectivism',
        whyTempting: '"Indifference" sounds psychological.',
        refutation: 'Chisholm & Sosa formulate an *objective* logic of intrinsic betterness.',
      },
      2: {
        trapName: 'Undefinability Dogma',
        whyTempting: 'Classical value logic took "good" and "bad" as primitive.',
        refutation: 'Chisholm & Sosa’s breakthrough was defining *good*, *bad*, and *neutral* solely from *intrinsically better*.',
      },
    },
  },
  {
    id: 'ax-q147',
    number: 147,
    tier: 'Advanced',
    subfield: SF.FA,
    topic: 'Rønnow-Rasmussen on Personal Value and Dualism of Attitude & Care',
    sourceAnchor: 'Toni Rønnow-Rasmussen, Personal Value (2011), Ch. 3–4',
    stem: 'In Toni Rønnow-Rasmussen’s *Personal Value*, why does the simple formula "X is good for P iff P ought to desire X" fail, requiring a *dual-object* FA structure?',
    options: [
      'Because P can never desire anything for herself.',
      'Because impersonal value is the only legitimate value concept.',
      'Because caring attitudes have no cognitive component.',
      'Because P’s self-regarding desires might misalign with P’s good and impersonal desires (like justice) do not make X good *for P*; instead, X is good for P iff it is fitting to favor X *for P’s sake* (pairing object X with beneficiary P).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Rønnow-Rasmussen shows that *good for P* requires a compound attitude structure: favoring X *for P’s sake*. Simply desiring X (even on P’s part) can track impersonal ideals or foolish whims rather than P’s personal welfare.',
    teachingTakeaway:
      'Personal value in FA theory requires *two* target positions inside the fitting attitude: favoring *X* (the object) *for P’s sake* (the beneficiary).',
    distractorAnalysis: {
      0: {
        trapName: 'Altruism Distortion',
        whyTempting: 'Focuses on others caring for P.',
        refutation: 'Agents obviously hold self-directed desires; the issue is distinguishing personal welfare from generic desiring.',
      },
      1: {
        trapName: 'Impersonal Monism',
        whyTempting: 'Moore doubted "good for."',
        refutation: 'Rønnow-Rasmussen defends personal value as irreducible to mere localized impersonal value.',
      },
      2: {
        trapName: 'Anti-Cognitivist Caricature',
        whyTempting: 'Care feels purely affective.',
        refutation: 'FA care-for-sake involves intelligible evaluative sensitivity to P’s good.',
      },
    },
  },
  {
    id: 'ax-q148',
    number: 148,
    tier: 'Advanced',
    subfield: SF.FA,
    topic: 'Stratton-Lake & Hooker on Hierarchical Buck-Passing',
    sourceAnchor: 'Philip Stratton-Lake & Brad Hooker, "Scanlon versus Moore on Goodness" (2006)',
    stem: 'What tension do Philip Stratton-Lake and Brad Hooker uncover in trying to combine Scanlon’s Buck-Passing Account with second-order values (like admiring someone’s moral goodness)?',
    options: [
      'Second-order admiration is psychologically impossible.',
      'If *goodness* itself is merely the formal property of *having first-order reason-giving properties*, then valuing something *because it is good* (or loving virtue as such) faces either a threat of emptiness or regress unless first-order good-making features do all the real motivating work.',
      'Buck-passing predicts only numbers have intrinsic value.',
      'Scanlon agrees with Moore that goodness is an indefinable non-natural property.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Stratton-Lake & Hooker examine Scanlon vs. Moore: if "X is good" provides *no additional reason* beyond X’s base properties, then higher-order attitudes purportedly directed at "X’s goodness" (as in Hurka’s loving virtue) must really target the underlying first-order properties or risk double-counting.',
    teachingTakeaway:
      'Hierarchical Buck-Passing challenge: if goodness adds no reasons, how can *loving goodness itself* be a distinct virtuous reason-response?',
    distractorAnalysis: {
      0: {
        trapName: 'Psychological Denial',
        whyTempting: 'Second-order attitudes sound abstract.',
        refutation: 'People plainly admire moral excellence; the puzzle is how buck-passing analyzes its formal object.',
      },
      2: {
        trapName: 'Pythagorean Confusion',
        whyTempting: 'Formal accounts look mathematical.',
        refutation: 'Buck-passing applies to ordinary goods like friendships, art, and pleasure.',
      },
      3: {
        trapName: 'Moorean Assimilation',
        whyTempting: 'Both Scanlon and Moore are non-naturalists about normativity.',
        refutation: 'Scanlon explicitly breaks with Moore by denying *goodness* is a substantive reason-giving property.',
      },
    },
  },
  {
    id: 'ax-q149',
    number: 149,
    tier: 'Advanced',
    subfield: SF.FA,
    topic: 'Gertken & Kiesewetter on Right-Kind Reasons and Response-Dependence',
    sourceAnchor: 'Jan Gertken & Benjamin Kiesewetter, "The Right and the Wrong Kind of Reasons" (2017)',
    stem: 'According to Jan Gertken and Benjamin Kiesewetter’s critique of standard WKR solutions, why do many "attitude-based" distinctions (like Hieronymi’s or Schroeder’s) still struggle against refined demon/incentive cases?',
    options: [
      'Because demons cannot speak English.',
      'Because right-kind reasons always reduce to evolutionary fitness.',
      'Because WKR arises only for belief and never for desire or admiration.',
      'Because sophisticated "state-given" setups can build incentives directly into the *constitutive aim* or *normative standard* of an attitude (or trigger mixed-reason counterexamples like epistemic bribes), showing the boundary cannot be drawn trivially without circularity or substantive normative presuppositions.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Gertken & Kiesewetter audit leading non-circular WKR solutions (constitutive-question, activity-standard, transparency) and show how clever counterexamples—such as "belief-inducing evidence from a trustworthy promise" or partial overlap of standards—pressure reductive FA analyses.',
    teachingTakeaway:
      'Gertken & Kiesewetter’s audit: every non-circular reductive solution to WKR faces tricky boundary cases where extrinsic incentives mimic internal standards.',
    distractorAnalysis: {
      0: {
        trapName: 'Literalism',
        whyTempting: 'Demon scenarios sound fanciful.',
        refutation: 'Serious real-world cases (cognitive bias, comforting delusions) instantiate the exact same WKR structure.',
      },
      1: {
        trapName: 'Darwinian Reduction',
        whyTempting: 'Adaptive beliefs look "right."',
        refutation: 'Evolutionary utility for holding false optimism is the textbook *wrong kind* of reason for belief!',
      },
      2: {
        trapName: 'Epistemic Restriction',
        whyTempting: 'Pascal’s Wager is famous for belief.',
        refutation: 'Rabinowicz & Rønnow-Rasmussen launched WKR specifically against *evaluative attitudes* like admiration and desire.',
      },
    },
  },
  {
    id: 'ax-q150',
    number: 150,
    tier: 'Advanced',
    subfield: SF.WELLBEING,
    topic: 'Darwall’s Rational Care vs. Welfare Subjectivism',
    sourceAnchor: 'Stephen Darwall, Welfare and Rational Care (2002), Ch. 1–2',
    stem: 'Why does Stephen Darwall argue that standard *desire-satisfaction* and *life-satisfaction* accounts of well-being get the normative order backwards compared to his *Rational Care Theory*?',
    options: [
      'Because Darwall thinks no one ever cares about family members.',
      'Because Darwall identifies well-being with pure sensory pain.',
      'Because desire theories evaluate welfare strictly by economic GDP.',
      'Because on a desire theory, a self-hating person’s desires could count *against* her own welfare, whereas Darwall shows welfare is essentially what *anyone* who rationally cares about S (including S) has reason to want *for S’s sake*—fixing the normative role before listing specific goods.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Darwall diagnoses the "normative gap" in subjectivism: raw desires—even informed ones—can be self-sacrificing, masochistic, or impersonal. Only by anchoring welfare in the formal concept of *rational sympathetic care for S* do we capture why welfare matters to *whoever cares for S*.',
    teachingTakeaway:
      'Darwall flips the order: instead of defining welfare by what S *desires*, define it by what *sympathetic rational care for S* gives reason to pursue.',
    distractorAnalysis: {
      0: {
        trapName: 'Solipsistic Misreading',
        whyTempting: 'Individualism in welfare.',
        refutation: 'Darwall explicitly grounds welfare in *interpersonal* second-personally intelligible sympathetic care.',
      },
      1: {
        trapName: 'Masochist Inversion',
        whyTempting: 'Mentions self-hating desires.',
        refutation: 'Darwall uses self-harming desires as a *counterexample* refuting desire-satisfactionism.',
      },
      2: {
        trapName: 'Macroeconomic Conflation',
        whyTempting: 'GDP is a popular welfare proxy.',
        refutation: 'Desire-satisfactionism is a psychological/preferential theory, not GDP accounting.',
      },
    },
  },
];
