import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  // ============================================================================
  // SET II (Q51–Q100): CORE DOCTRINES & PRIMARY DISTINCTIONS
  // Tiers: 10 Basic (Q51–60), 13 Intermediate (Q61–73),
  //        14 Advanced (Q74–87), 13 Expert (Q88–100)
  // ============================================================================

  // --- SET II: BASIC (Q51–Q60) ---
  {
    id: 'schools-q51',
    number: 51,
    tier: 'Basic',
    subfield: 'hellenistic-schools',
    topic: 'Cynicism: Diogenes, Crates & Askēsis',
    sourceAnchor: 'Diogenes Laertius, Lives of Eminent Philosophers VI.20–21, VI.70–71, VI.85–88',
    stem: 'What did Diogenes of Sinope and Crates of Thebes mean by the Cynic motto "defacing the currency" (paracharattein to nomisma)?',
    options: [
      'Minting counterfeit silver coins to finance philosophical academies across Greece',
      'Subverting conventional social values (nomos) like status and wealth in favor of austere life according to nature (physis)',
      'Abolishing all spoken language in favor of silent geometric contemplation',
      'Retreating into secluded suburban gardens to cultivate refined bodily pleasures',
    ],
    correctIndex: 1,
    correctExplanation:
      'Playing on nomisma (both "coinage" and "custom/law"), Diogenes revalued conventional markers of honor, luxury, and rank through rigorous physical and mental training (askēsis) aimed at self-sufficiency (autarkeia) in accord with nature (physis).',
    teachingTakeaway:
      'Ancient Cynicism was not cynical apathy or antisocial bitterness; it was disciplined training (askēsis) to strip away artificial social dependencies.',
    distractorAnalysis: {
      0: {
        trapName: 'Biographical Literalism Trap',
        whyTempting: 'Diogenes Laertius notes Diogenes’s father was a banker accused of altering coinage.',
        refutation: 'While the biographical anecdote framed the motto, Diogenes transformed it philosophically into an indictment of conventional prestige and social currency.',
      },
      2: {
        trapName: 'Cratylan Silence Trap',
        whyTempting: 'Diogenes famously answered Zeno’s paradoxes by walking rather than speaking.',
        refutation: 'Cynics prized bold, witty public speech (parrhēsia) to expose hypocrisy rather than abandoning language altogether.',
      },
      3: {
        trapName: 'Epicurean Garden Conflation',
        whyTempting: 'Both Cynics and Epicureans prized simple food and freedom from political ambition.',
        refutation: 'Retreating to a private Garden for tranquil pleasure is Epicurean; Cynics lived conspicuously in the public square (agora) as philosophical gadflies.',
      },
    },
  },
  {
    id: 'schools-q52',
    number: 52,
    tier: 'Basic',
    subfield: 'hellenistic-schools',
    topic: 'Epicureanism: Gods & the Symmetry of Death',
    sourceAnchor: 'Epicurus, Letter to Menoeceus 123–127; Principal Doctrines 1–2',
    stem: 'In the Letter to Menoeceus, how does Epicurus dismantle the twin anxieties concerning the gods and death?',
    options: [
      'By proving the gods are strictly fictional allegories and that human souls transmigrate eternally',
      'By arguing the gods reward pious rituals after death while punishing atomic disbelief in Tartarus',
      'By teaching that the gods intervene selectively to protect philosophers who pray for bodily health',
      'By showing blessed gods never trouble themselves with cosmic governance, and death ends all sensation so it is nothing to living or dead',
    ],
    correctIndex: 3,
    correctExplanation:
      'Epicurus opens the Letter to Menoeceus (123–127) and Tetrapharmakos by arguing that truly blessed, imperishable gods dwelling in the intermundia have no anger or favors, and that since good and evil require sensation—which death extinguishes—"when we exist, death is not; and when death exists, we are not."',
    teachingTakeaway:
      'Epicurus was not an atheist; he affirmed blissful, non-intervening gods as ethical ideals while eliminating afterlife terror via materialist annihilation.',
    distractorAnalysis: {
      0: {
        trapName: 'Modern Atheism & Pythagorean Projection',
        whyTempting: 'Epicurus stripped the gods of providence and rejected traditional mythology.',
        refutation: 'Epicurus explicitly affirms that gods exist in clear preconceptions (prolēpseis), and he denies soul-transmigration because the atomic soul disperses at death.',
      },
      1: {
        trapName: 'Traditional Mythic Fear Trap',
        whyTempting: 'Conventional Greek religion tied divine justice to rewards and underworld punishment.',
        refutation: 'Eliminating fear of underworld punishment and divine wrath is the central therapeutic purpose of the Letter to Menoeceus.',
      },
      2: {
        trapName: 'Stoic Providence Confusion',
        whyTempting: 'Stoics defended providence and prayerful alignment with cosmic Zeus.',
        refutation: 'Epicurus denies that blessed beings experience labor, care, or favoritism; praying for external favors misunderstands divine serenity.',
      },
    },
  },
  {
    id: 'schools-q53',
    number: 53,
    tier: 'Basic',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Locke on Personal Identity',
    sourceAnchor: 'John Locke, An Essay Concerning Human Understanding II.xxvii.9–19',
    stem: 'In Book II, Chapter xxvii of the Essay, what makes an individual the same "person" over time according to John Locke?',
    options: [
      'Continuity of consciousness and appropriating past thoughts and actions through memory',
      'Possessing the exact same numerical material body from infancy through old age',
      'Housing a single indivisible Cartesian immaterial thinking substance beneath awareness',
      'Maintaining unbroken social reputation and legal citizenship in one commonwealth',
    ],
    correctIndex: 0,
    correctExplanation:
      'Locke defines "person" as a forensic term belonging to an intelligent agent capable of owning past actions: personal identity reaches precisely as far backward as consciousness can extend to any past action or thought, independent of sameness of material or immaterial substance.',
    teachingTakeaway:
      'Locke separates personal identity (psychological continuity of consciousness) from both bodily identity and metaphysical soul-substance.',
    distractorAnalysis: {
      1: {
        trapName: 'Bodily-Animal Conflation',
        whyTempting: 'In ordinary speech, we identify friends by their continuing biological bodies.',
        refutation: 'Locke explicitly distinguishes bodily organism ("man") from conscious agency ("person"), noting that losing a limb does not change who the person is.',
      },
      2: {
        trapName: 'Cartesian Soul Substance Trap',
        whyTempting: 'Locke allows it is probable that an immaterial spirit accompanies thinking.',
        refutation: 'Locke insists consciousness could transfer across two different immaterial substances—or remain distinct within one—making soul-substance irrelevant to forensic personhood.',
      },
      3: {
        trapName: 'Civic Status Misreading',
        whyTempting: 'Locke describes "person" as a "forensic term" tied to law and accountability.',
        refutation: 'Forensic accountability presupposes genuine inner consciousness of past deeds, not mere external civic records.',
      },
    },
  },
  {
    id: 'schools-q54',
    number: 54,
    tier: 'Basic',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Hume’s Is–Ought Problem',
    sourceAnchor: 'David Hume, A Treatise of Human Nature III.1.1',
    stem: 'What logical gap does David Hume highlight in his famous "is–ought" passage at the end of Treatise III.1.1?',
    options: [
      'Moral judgments can be deduced from pure geometry once definitions of virtue are clarified',
      'Empirical observations of human biology automatically establish universal political duties',
      'Authors imperceptibly shift from descriptive statements ("is" / "is not") to prescriptive claims ("ought" / "ought not") without justifying the transition',
      'All normative claims are incoherent gibberish because no statement about values can ever motivate action',
    ],
    correctIndex: 2,
    correctExplanation:
      'Hume observes that moralists routinely move from factual propositions about God or human affairs ("is") to moral obligations ("ought") without explaining how a new relation of obligation can be deduced purely from non-normative facts.',
    teachingTakeaway:
      'Hume’s Guillotine challenges purely descriptive-to-prescriptive deductions; for Hume, moral distinctions arise from sentiment rather than demonstrative reason alone.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Rationalist Trap',
        whyTempting: 'Rationalists like Samuel Clarke and Locke compared moral relations to mathematical demonstrations.',
        refutation: 'Hume devotes Treatise III.1.1 specifically to refuting moral rationalism and geometric models of obligation.',
      },
      1: {
        trapName: 'Naturalistic Fallacy Endorsement',
        whyTempting: 'Hume emphasizes natural human sympathy and social utility.',
        refutation: 'While Hume explains morality naturalistically via human passions, he denies that bare factual premises logically entail an "ought" without an evaluative sentiment.',
      },
      3: {
        trapName: 'Extreme Emotivist Anachronism',
        whyTempting: 'Twentieth-century logical positivists like Ayer drew on Hume to call ethics non-cognitive.',
        refutation: 'Hume treats moral sentiments as genuine, shareable responses grounded in a "common point of view" that strongly motivate conduct.',
      },
    },
  },
  {
    id: 'schools-q55',
    number: 55,
    tier: 'Basic',
    subfield: 'idealism-critique',
    topic: 'Kantian Idealism: Space & Time as Pure Intuitions',
    sourceAnchor: 'Immanuel Kant, Critique of Pure Reason A19/B33–A49/B73',
    stem: 'In the Transcendental Aesthetic, how does Immanuel Kant characterize space and time?',
    options: [
      'Empirical generalizations abstracted gradually after comparing many physical objects in motion',
      'A priori pure forms of human sensible intuition—necessary conditions for outer and inner appearances',
      'General discursive concepts applied by the understanding after sensations arrive already spatially ordered',
      'Self-subsisting infinite physical containers existing independently of all perceiving minds',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kant argues in the Metaphysical and Transcendental Expositions that space (form of outer sense) and time (form of inner sense) cannot be learned empirically because representing objects outside or successive to one another already presupposes them as singular, infinite a priori intuitions.',
    teachingTakeaway:
      'Kant rejects both Newtonian absolute containers and Leibnizian abstractions: space and time are empirically real for appearances yet transcendentally ideal.',
    distractorAnalysis: {
      0: {
        trapName: 'Empiricist Abstraction Trap',
        whyTempting: 'Locke and Hume treat space and time ideas as derived from observing extended or successive impressions.',
        refutation: 'Kant argues we cannot even represent sensations "beside" or "after" one another without already possessing spatial and temporal intuition.',
      },
      2: {
        trapName: 'Concept-Intuition Conflation',
        whyTempting: 'The twelve categories are also a priori.',
        refutation: 'Kant proves space and time are singular *intuitions* (each part is within one single space/time), not general discursive *concepts* holding instances under them.',
      },
      3: {
        trapName: 'Newtonian Substantivalism Trap',
        whyTempting: 'Kant admires Newtonian physics and rejects relationalism about incongruent counterparts.',
        refutation: 'Kant calls Newtonian absolute space-time an "undifferentiated non-entity" if taken as applying to things-in-themselves rather than human sensibility.',
      },
    },
  },
  {
    id: 'schools-q56',
    number: 56,
    tier: 'Basic',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: James’s Will to Believe',
    sourceAnchor: 'William James, "The Will to Believe" (1896), Sections I–IV',
    stem: 'According to William James in "The Will to Believe," when is a person epistemically justified in letting their passional nature decide a belief ahead of conclusive evidence?',
    options: [
      'Whenever an unproven claim provides immediate emotional comfort, even if clear empirical evidence refutes it',
      'Only in formal mathematical axioms where observational evidence is physically impossible',
      'In every scientific dispute so that investigators avoid wasting time on tedious lab experiments',
      'When confronting a genuine option—live, forced, and momentous—that cannot on intellectual grounds be decided either way',
    ],
    correctIndex: 3,
    correctExplanation:
      'James defends the "right to believe" only under strict criteria: the choice between two hypotheses must be live (psychologically credible), forced (no neutral escape from the practical consequences), momentous (irreversible or high-stakes), and genuinely undecidable by intellect alone.',
    teachingTakeaway:
      'James does not license wishful thinking against evidence; he argues that where suspending judgment carries the same practical risk as disbelief, refraining is itself a passional choice.',
    distractorAnalysis: {
      0: {
        trapName: 'Wishful Thinking Caricature',
        whyTempting: 'Critics routinely reduce James’s essay to "believe whatever makes you happy."',
        refutation: 'James explicitly restricts his thesis to propositions where intellectual evidence leaves the matter open, never permitting defiance of settled facts.',
      },
      1: {
        trapName: 'Formalist Restriction Trap',
        whyTempting: 'Mathematics lacks empirical lab evidence.',
        refutation: 'Mathematical theorems are settled by deductive proof, whereas James addresses existential, moral, and religious hypotheses.',
      },
      2: {
        trapName: 'Anti-Scientific Misreading',
        whyTempting: 'James defends religious faith against W.K. Clifford’s strict evidentialism.',
        refutation: 'James explicitly praises patience and suspension of judgment in ordinary scientific hypotheses because such options are rarely forced or momentous.',
      },
    },
  },
  {
    id: 'schools-q57',
    number: 57,
    tier: 'Basic',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: Jane Addams’s Social Ethics',
    sourceAnchor: 'Jane Addams, Democracy and Social Ethics (1902), Ch. 1–2',
    stem: 'In Democracy and Social Ethics, what does Jane Addams identify as the core epistemic and moral requirement of democratic life?',
    options: [
      'Sympathetic understanding cultivated through reciprocal, lived engagement across class and cultural boundaries rather than detached charity',
      'Adherence to a fixed catalogue of timeless moral rules authored exclusively by academic philosophers',
      'Preserving strict residential and economic segregation so philanthropic donors remain impartial judges',
      'Substituting charitable almsgiving by wealthy benefactors for collective labor and municipal reform',
    ],
    correctIndex: 0,
    correctExplanation:
      'Addams argues in Democracy and Social Ethics that individualist "charity" often breeds condescension because the benefactor never enters the lived situation of neighbors; genuine social ethics demands "sympathetic knowledge" through shared civic experience and mutual adjustment.',
    teachingTakeaway:
      'Jane Addams bridges classical pragmatism and social philosophy by treating democracy as a shared mode of experimental, reciprocal learning.',
    distractorAnalysis: {
      1: {
        trapName: 'Deductive Moralism Trap',
        whyTempting: 'Traditional ethics prioritizes universal principles above concrete context.',
        refutation: 'Addams criticizes rigid individual righteousness as blind to evolving industrial and urban interdependence.',
      },
      2: {
        trapName: 'Detached Impartiality Trap',
        whyTempting: 'Some ethical theories equate moral objectivity with emotional distance.',
        refutation: 'Hull-House was founded precisely to abolish class isolation; Addams holds that moral perplexity resolves through shared lived proximity.',
      },
      3: {
        trapName: 'Paternalistic Philanthropy Trap',
        whyTempting: 'Addams worked closely with wealthy reformers and charitable institutions.',
        refutation: 'Chapter 2 ("Charitable Effort") explicitly critiques upper-class charity visitors for imposing moral standards on working families without understanding their conditions.',
      },
    },
  },
  {
    id: 'schools-q58',
    number: 58,
    tier: 'Basic',
    subfield: 'existentialism',
    topic: 'Existentialism: Kierkegaard’s Aesthetic & Ethical Spheres',
    sourceAnchor: 'Søren Kierkegaard, Either/Or (1843), Vols. I–II',
    stem: 'In Kierkegaard’s Either/Or, what distinguishes the "Ethical" existence-sphere (represented by Judge William) from the "Aesthetic" sphere?',
    options: [
      'The Aesthetic sphere obeys strict civic duty, while the Ethical sphere pursues erotic variety',
      'The Ethical sphere avoids all marriage and work, while the Aesthetic sphere commits to lifelong vocation',
      'The Aesthetic sphere chases immediate pleasure and novelty to flee boredom, while the Ethical sphere chooses itself in enduring commitment and duty',
      'Both spheres reject personal responsibility equally, differing only in artistic versus scientific hobbies',
    ],
    correctIndex: 2,
    correctExplanation:
      'The Aesthete ("A") lives for sensory or reflective immediacy, trying to stave off boredom through rotation of moods and non-commitment, which leaves the self fragmented; Judge William urges choosing oneself decisively through enduring ethical responsibilities like marriage and vocation.',
    teachingTakeaway:
      'For Kierkegaard, transitioning from Aesthetic to Ethical is not learning better moral arguments—it is an existential act of choosing to choose.',
    distractorAnalysis: {
      0: {
        trapName: 'Sphere Reversal',
        whyTempting: 'The two pseudonymous volumes stand in direct dialogue.',
        refutation: 'Judge William’s Ethical stage embodies civic duty and commitment, whereas Volume I’s Aesthete (e.g., "The Seducer’s Diary") chases erotic novelty.',
      },
      1: {
        trapName: 'Vocational Inversion',
        whyTempting: 'Kierkegaard himself broke off his engagement to Regine Olsen.',
        refutation: 'While Kierkegaard’s life later explored the Religious sphere beyond the Ethical, Judge William specifically champions marriage and public calling inside Either/Or II.',
      },
      3: {
        trapName: 'Amoral Aestheticism Trap',
        whyTempting: 'Kierkegaard critiques both stages from the standpoint of Christianity.',
        refutation: 'The Ethical sphere explicitly centers moral accountability and self-choice, contrasting sharply with aesthetic evasion.',
      },
    },
  },
  {
    id: 'schools-q59',
    number: 59,
    tier: 'Basic',
    subfield: 'structuralism-critical',
    topic: 'Structuralism: Saussure’s Arbitrary & Differential Sign',
    sourceAnchor: 'Ferdinand de Saussure, Course in General Linguistics (1916), Part I Ch. 1 & Part II Ch. 4',
    stem: 'In Ferdinand de Saussure’s Course in General Linguistics, what are the two foundational principles governing the linguistic sign?',
    options: [
      'Words mirror natural physical essences of objects, and meanings remain fixed by etymological origins',
      'The bond between signifier and signified is arbitrary, and signs derive value negatively from differences within the system (langue)',
      'Individual speakers invent private meanings freely from moment to moment without shared rules',
      'Written alphabets always precede spoken language chronologically and determine conceptual categories',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saussure establishes (1) the arbitrariness of the sign—no natural likeness connects the sound-image "tree" to the concept of a tree—and (2) differential value—"in language there are only differences without positive terms," meaning each sign is defined by what it is not inside langue.',
    teachingTakeaway:
      'Saussure breaks the "nomenclature" myth that language simply labels ready-made things: conceptual and phonetic boundaries are carved out relationally.',
    distractorAnalysis: {
      0: {
        trapName: 'Cratylan Nomenclature Trap',
        whyTempting: 'Common sense treats language as a list of labels attached to independent objects.',
        refutation: 'Saussure explicitly opens Part I by rejecting the nomenclature view of language as a bag of names for pre-existing concepts.',
      },
      2: {
        trapName: 'Individual Voluntarism Trap',
        whyTempting: 'Calling the sign "arbitrary" sounds like "up to individual whim."',
        refutation: 'Saussure stresses that arbitrariness means *unmotivated* by nature—not changeable by an individual speaker against the collective inertia of langue.',
      },
      3: {
        trapName: 'Grammatological Reversal',
        whyTempting: 'Derrida later elevates arche-writing.',
        refutation: 'Saussure actually privileged living speech over writing, treating writing merely as a secondary visual representation of speech.',
      },
    },
  },
  {
    id: 'schools-q60',
    number: 60,
    tier: 'Basic',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Nishida’s Pure Experience',
    sourceAnchor: 'Nishida Kitarō, An Inquiry into the Good (Zen no Kenkyū, 1911), Ch. 1–2',
    stem: 'In An Inquiry into the Good, how does Nishida Kitarō define "pure experience" (junsui keiken)?',
    options: [
      'Immediate, pre-reflective awareness prior to any reflective split between a perceiving subject and a perceived object',
      'Sensory perceptions filtered mathematically through Kantian categories and logical judgments',
      'Mystical trance states accessible only after abandoning all everyday sensory perception',
      'Private psychological feelings trapped inside an isolated cranial subject unable to touch the world',
    ],
    correctIndex: 0,
    correctExplanation:
      'Opening An Inquiry into the Good, Nishida defines pure experience as the moment of direct experience—such as seeing a color or hearing a sound—before one adds the judgment that "I" am seeing an external "thing"; subject and object emerge only as secondary abstractions from this unity.',
    teachingTakeaway:
      'For early Nishida, individual consciousness does not produce experience; rather, unified pure experience differentiates into "individual mind" and "external object."',
    distractorAnalysis: {
      1: {
        trapName: 'Kantian Mediation Trap',
        whyTempting: 'Nishida deeply studied German Idealism and Neo-Kantianism.',
        refutation: 'Kant holds experience requires conceptual synthesis by a subject; Nishida treats pure experience as unified *prior* to conceptual judgment.',
      },
      2: {
        trapName: 'Esoteric Mysticism Trap',
        whyTempting: 'Nishida practiced Zen meditation, shaping his philosophy.',
        refutation: 'Nishida illustrates pure experience with ordinary acts like seeing a color, hearing a sound, or playing music smoothly.',
      },
      3: {
        trapName: 'Cartesian Subjectivism Trap',
        whyTempting: 'The word "experience" sounds inner and private in modern Western philosophy.',
        refutation: 'Nishida argues that treating experience as inside an individual ego puts the cart before the horse—the ego itself is a construct within experience.',
      },
    },
  },

  // --- SET II: INTERMEDIATE (Q61–Q73) ---
  {
    id: 'schools-q61',
    number: 61,
    tier: 'Intermediate',
    subfield: 'hellenistic-schools',
    topic: 'Stoicism: Oikeiōsis & Cleanthes’ Hymn to Zeus',
    sourceAnchor: 'Cicero, De Finibus III.16–21, 62–68; Cleanthes, Hymn to Zeus (SVF 1.537)',
    stem: 'How does the Stoic doctrine of oikeiōsis (natural appropriation/affinity) connect infant self-preservation to universal ethics and Cleanthes’ Hymn to Zeus?',
    options: [
      'Infants initially seek bodily pleasure as the highest good, and adults discover that social obligations are artificial conventions',
      'Nature instills only tribal loyalty to blood relatives, requiring Stoic sages to suppress natural social affection entirely',
      'As humans mature, reason (logos) transforms instinctive self-care into recognizing virtue and rational kinship with all humanity under Zeus’s providential law',
      'Cleanthes argues Zeus compels obedience solely through fear of eternal cosmic punishment rather than rational alignment with fate',
    ],
    correctIndex: 2,
    correctExplanation:
      'Stoics trace moral development through oikeiōsis: creatures begin with innate affinity for their own constitution (not Epicurean pleasure), and once reason matures, humans recognize rational order (homologia) and extend affinity outward (Hierocles’ circles) as citizens of Zeus’s rational cosmos celebrated in Cleanthes’ Hymn.',
    teachingTakeaway:
      'Stoic cosmopolitanism is rooted in developmental psychology (oikeiōsis) and cosmic theology (shared Logos), not arbitrary altruism.',
    distractorAnalysis: {
      0: {
        trapName: 'Epicurean Cradle Argument Trap',
        whyTempting: 'Epicureans argued infants’ first impulse proves pleasure is the natural telos.',
        refutation: 'Chrysippus and Zeno explicitly countered the Cradle Argument by maintaining infants seek self-preservation and constitution, not sensory pleasure.',
      },
      1: {
        trapName: 'Tribal Cynicism Misreading',
        whyTempting: 'Natural affection does begin closest to self and kin.',
        refutation: 'Stoics argue reason naturally widens the circle of affinity to all rational beings rather than repressing natural sociality.',
      },
      3: {
        trapName: 'Servile Fear Trap',
        whyTempting: 'Cleanthes’ Hymn addresses Zeus as supreme ruler wielding the thunderbolt.',
        refutation: 'Cleanthes prays for wisdom to follow cosmic destiny willingly, noting that only fools resist universal reason.',
      },
    },
  },
  {
    id: 'schools-q62',
    number: 62,
    tier: 'Intermediate',
    subfield: 'hellenistic-schools',
    topic: 'Stoicism: Epictetus on Role Ethics (Prosōpon)',
    sourceAnchor: 'Epictetus, Discourses I.2, II.10; Enchiridion 17',
    stem: 'In Epictetus’s Discourses, how do universal rationality and particular social "roles" (prosōpa) guide an agent’s concrete duties?',
    options: [
      'Both universal human dignity and specific roles (such as citizen, sibling, or magistrate) set standards for appropriate action (kathēkon) without compromising moral integrity',
      'Particular family and civic roles override universal moral principles whenever an employer or ruler demands dishonesty',
      'A Stoic must abandon all family, civic, and professional roles immediately to live identically to every other sage',
      'Roles are meaningless theatrical illusions that excuse bad behavior because cosmic fate wrote the script',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Discourses I.2 and II.10, Epictetus teaches agents to examine both their universal role as rational cosmic citizens and their specific relational roles (son, brother, councilor), calibrated to their own capacities—refusing dishonorable commands even at the cost of life (like Helvidius Priscus).',
    teachingTakeaway:
      'Epictetus’s "role ethics" bridges abstract Stoic virtue with concrete relational duties while setting a non-negotiable floor of rational integrity.',
    distractorAnalysis: {
      1: {
        trapName: 'Conformist Obedience Trap',
        whyTempting: 'Enchiridion 17 compares life to acting well in a role assigned by a playwright.',
        refutation: 'Epictetus repeatedly praises senators like Helvidius Priscus for defying emperors rather than betraying their moral character.',
      },
      2: {
        trapName: 'Uniform Asceticism Trap',
        whyTempting: 'Stoics hold virtue is one and equal in all sages.',
        refutation: 'Epictetus uses the purple thread analogy (Discourses I.2.17–18) to show different agents discern different extraordinary or ordinary callings.',
      },
      3: {
        trapName: 'Fatalistic Excuse Trap',
        whyTempting: 'Epictetus mentions the playwright assigning roles.',
        refutation: 'External circumstances are assigned, but *how* you play the role belongs entirely to your prohairesis.',
      },
    },
  },
  {
    id: 'schools-q63',
    number: 63,
    tier: 'Intermediate',
    subfield: 'hellenistic-schools',
    topic: 'Epicureanism: Philodemus on Frank Criticism',
    sourceAnchor: 'Philodemus, On Frank Criticism (Peri Parrhēsias, PHerc. 1471)',
    stem: 'In the Epicurean community therapy described by Philodemus in On Frank Criticism, how should candid moral correction (parrhēsia) be practiced?',
    options: [
      'Teachers must publicly humiliate every student uniformly to crush individual pride immediately',
      'Epicurean friends must never criticize each other’s errors lest mental peace be temporarily disturbed',
      'Frank criticism applies strictly to political rivals outside the Garden and never to fellow philosophers',
      'Friends and teachers apply calibrated candor—gentle or firm according to each person’s temperament—motivated by goodwill to heal soul-illnesses',
    ],
    correctIndex: 3,
    correctExplanation:
      'Recovered from the Herculaneum papyri, Philodemus’s On Frank Criticism treats parrhēsia as a delicate medical art among Epicurean friends: like physicians dosing medicine, mentors adjust tone between mildness and severity depending on whether a pupil is fragile, proud, or hardened.',
    teachingTakeaway:
      'Philodemus reveals the Epicurean Garden as an organized therapeutic community using psychological diagnosis rather than harsh Cynic mockery or silent aloofness.',
    distractorAnalysis: {
      0: {
        trapName: 'Cynic Diatribe Confusion',
        whyTempting: 'Cynics like Diogenes also prized parrhēsia (bold, biting speech).',
        refutation: 'Philodemus explicitly warns against bitter, abusive, or sarcastic invective that alienates fragile learners rather than healing them.',
      },
      1: {
        trapName: 'Polite Avoidance Trap',
        whyTempting: 'Epicureans seek ataraxia and pleasant friendship.',
        refutation: 'Philodemus stresses that hiding a friend’s faults lets psychic sickness fester; affectionate candor is an essential duty of friendship.',
      },
      2: {
        trapName: 'Polemical Restriction Trap',
        whyTempting: 'Epicureans did write sharp polemics against Stoics and Academics.',
        refutation: 'Peri Parrhēsias is an internal manual specifically regulating mutual confession and guidance among Garden members.',
      },
    },
  },
  {
    id: 'schools-q64',
    number: 64,
    tier: 'Intermediate',
    subfield: 'rationalism-empiricism',
    topic: 'Rationalism: Descartes’s Meditation III Trademark Argument',
    sourceAnchor: 'René Descartes, Meditations on First Philosophy III (AT VII:40–51)',
    stem: 'In Meditation III, why does Descartes argue that the idea of an infinite, all-perfect God could not have been fabricated by his own finite mind?',
    options: [
      'Because sensory experience directly shows God’s physical body in the external world',
      'Because a cause must have at least as much formal reality as its effect’s objective reality, and a finite mind lacks the infinite perfection represented in the idea of God',
      'Because the evil demon proves unable to alter mathematical axioms such as 2 + 3 = 5',
      'Because Descartes defines God as the totality of extended matter already present in the Cogito',
    ],
    correctIndex: 1,
    correctExplanation:
      'Applying his Causal Adequacy Principle to representational content, Descartes argues that the idea of God contains infinite objective reality—which cannot arise merely by negating finite limits (since infinity is prior to finitude)—requiring an actually infinite God to implant that idea like a craftsman’s mark.',
    teachingTakeaway:
      'Descartes’s Meditation III "Trademark Argument" relies on the Scholastic distinction between formal reality (actual existence) and objective reality (representational content).',
    distractorAnalysis: {
      0: {
        trapName: 'Empiricist Perception Trap',
        whyTempting: 'Many classical proofs move from observed cosmic order to God.',
        refutation: 'In Meditation III, Descartes still doubts the existence of external physical bodies; the proof works solely from an idea found within the thinking mind.',
      },
      2: {
        trapName: 'Arithmetical Shortcut Trap',
        whyTempting: 'Descartes cites 2 + 3 = 5 in Meditation I and III as clear and distinct.',
        refutation: 'Mathematical ideas have only finite objective reality and thus could conceivably be invented by the finite mind, unlike the idea of infinite perfection.',
      },
      3: {
        trapName: 'Spinozist Assimilation',
        whyTempting: 'Spinoza identifies God with extended nature.',
        refutation: 'Descartes treats God as purely immaterial infinite thinking perfection and has not yet proved extended matter exists in Meditation III.',
      },
    },
  },
  {
    id: 'schools-q65',
    number: 65,
    tier: 'Intermediate',
    subfield: 'rationalism-empiricism',
    topic: 'Rationalism: Leibniz’s Veined Marble & Complete Concept',
    sourceAnchor: 'G.W. Leibniz, New Essays on Human Understanding, Preface (GP V:45); Discourse on Metaphysics §8',
    stem: 'In the New Essays on Human Understanding, why does Leibniz compare the human mind to a block of veined marble rather than Locke’s smooth blank slate (tabula rasa)?',
    options: [
      'To affirm that humans recall all geometric theorems consciously at birth without any sensory prompting',
      'To show that physical brain tissue determines every human choice purely by mechanical collision',
      'To illustrate virtual innatism: the mind possesses built-in rational dispositions and structural inclinations (like veins shaping Hercules) that experience awakens rather than creates from nothing',
      'To argue that sensory experience is completely worthless for discovering contingent historical truths',
    ],
    correctIndex: 2,
    correctExplanation:
      'Against Locke’s blank tablet, Leibniz uses the veined marble analogy to defend "virtual" innate ideas and necessary principles (like identity and sufficient reason): while experience strikes the chisel, the marble’s internal veins predispose it to reveal certain truths rather than being equally indifferent to any shape.',
    teachingTakeaway:
      'Leibniz rescues rationalist innatism from Locke’s Book I critique by shifting from "consciously held propositions at birth" to dispositional structural tendencies.',
    distractorAnalysis: {
      0: {
        trapName: 'Naive Conscious Innatism Trap',
        whyTempting: 'Locke mocked innatism by asking whether infants know the law of non-contradiction.',
        refutation: 'Leibniz explicitly agrees infants do not consciously think innate axioms at birth; the marble requires striking/attention to bring its veins out.',
      },
      1: {
        trapName: 'Materialist Reduction Trap',
        whyTempting: 'Marble is a literal physical stone.',
        refutation: 'The marble is strictly an analogy for the immaterial monadic soul, whose perceptions unfold spontaneously rather than via physical impact.',
      },
      3: {
        trapName: 'Hyper-Rationalist Dismissal',
        whyTempting: 'Leibniz insists necessary truths cannot rest on induction alone.',
        refutation: 'Leibniz explicitly assigns experience an indispensable role both in sparking attention to innate truths and in establishing contingent "truths of fact."',
      },
    },
  },
  {
    id: 'schools-q66',
    number: 66,
    tier: 'Intermediate',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Berkeley’s Heat/Pain Argument',
    sourceAnchor: 'George Berkeley, Three Dialogues between Hylas and Philonous (1713), First Dialogue',
    stem: 'In the First Dialogue between Hylas and Philonous, how does Philonous use the example of intense heat to refute Hylas’s belief in mind-independent material qualities?',
    options: [
      'He proves fire consists of invisible Newtonian corpuscles rather than sensible warmth',
      'He argues intense cold produces no sensation at all, so heat must be a primary quality',
      'He claims pain exists inside burning coal independently of any animal nervous system',
      'He gets Hylas to admit intense heat is identical with a violent pain, and since pain can exist only in a perceiving mind, heat cannot inhere in unperceiving matter',
    ],
    correctIndex: 3,
    correctExplanation:
      'Philonous systematically collapses secondary qualities—and ultimately primary qualities—into mind-dependent ideas: touching near-boiling fire produces one single sensation that is both intense heat and sharp pain, proving sensible heat cannot exist in an unthinking material substratum.',
    teachingTakeaway:
      'Berkeley’s heat/pain and lukewarm-water arguments attack Lockean realism by showing sensible qualities are inseparable from affective, mind-dependent perception.',
    distractorAnalysis: {
      0: {
        trapName: 'Corpuscularian Trap',
        whyTempting: 'Hylas attempts to retreat to invisible corpuscular motion as the real cause.',
        refutation: 'Philonous immediately applies perceptual relativity to motion and extension too, denying unperceived corpuscles can escape the same critique.',
      },
      1: {
        trapName: 'Primary Quality Assimilation',
        whyTempting: 'Locke distinguished primary from secondary qualities.',
        refutation: 'Neither Hylas nor Berkeley counts heat as a primary quality; Berkeley uses heat to start eroding the primary/secondary distinction.',
      },
      2: {
        trapName: 'Objectified Pain Absurdity',
        whyTempting: 'Some realists separate physical heat from felt pain.',
        refutation: 'Hylas agrees it is absurd to ascribe pain to insensible fire, which is precisely how Philonous traps him into admitting heat is mental.',
      },
    },
  },
  {
    id: 'schools-q67',
    number: 67,
    tier: 'Intermediate',
    subfield: 'idealism-critique',
    topic: 'Kantian Idealism: Postulates of Pure Practical Reason',
    sourceAnchor: 'Immanuel Kant, Critique of Practical Reason, Dialectic (Ak. 5:122–134)',
    stem: 'In the Critique of Practical Reason, why does Kant introduce freedom, immortality of the soul, and the existence of God as "postulates of pure practical reason"?',
    options: [
      'Although theoretical reason cannot know them speculatively, morality commands pursuit of the Highest Good, whose practical possibility presupposes them',
      'Because empirical physics in Newton’s Principia proved God’s existence and soul immortality mathematically',
      'Because Kant retracts the First Critique and restores pre-critical Leibnizian metaphysical demonstrations',
      'Because moral duties cease to bind humans unless citizens receive instant earthly financial rewards',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kant insists the postulates grant no theoretical cognition of noumena; instead, because the moral law commands us to promote the Highest Good (virtue proportionate to happiness), practical reason is justified in assuming freedom, endless moral progress (immortality), and a moral author of nature (God) making that aim coherent.',
    teachingTakeaway:
      'Kant’s famous phrase "I had to deny knowledge to make room for faith" (B xxx) comes alive here: moral reason grants practical warrant without speculative proof.',
    distractorAnalysis: {
      1: {
        trapName: 'Physico-Theological Confusion',
        whyTempting: 'Newton admired divine design in nature.',
        refutation: 'Kant refuted the cosmological, ontological, and physico-theological proofs of theoretical reason in the First Critique.',
      },
      2: {
        trapName: 'Retraction Myth',
        whyTempting: 'The Second Critique affirms God and immortality after the First Critique denied knowledge of them.',
        refutation: 'Kant explicitly maintains the epistemological limits of the First Critique, labeling the postulates practical faith rather than theoretical science.',
      },
      3: {
        trapName: 'Prudential Eudaimonism Trap',
        whyTempting: 'The Highest Good includes happiness.',
        refutation: 'For Kant, moral obligation binds categorically regardless of self-interest; happiness enters only as deserved harmony with virtue in the Highest Good.',
      },
    },
  },
  {
    id: 'schools-q68',
    number: 68,
    tier: 'Intermediate',
    subfield: 'idealism-critique',
    topic: 'Hegelian Idealism: Sense-Certainty',
    sourceAnchor: 'G.W.F. Hegel, Phenomenology of Spirit, Ch. I ("Sense-Certainty")',
    stem: 'In Chapter I of the Phenomenology of Spirit, why does "Sense-Certainty"—which claims to grasp a unique particular directly as "This, Here, Now"—collapse from within?',
    options: [
      'Because human eyes cannot distinguish bright colors without consulting modern optical physics',
      'Because attempting to articulate "Here" or "Now" reveals that indexical words function as universals applicable to any place or time, proving pure immediacy is mediated',
      'Because Hegel adopts Berkeley’s immaterialism and denies physical trees or houses exist',
      'Because Sense-Certainty fails to deduce the twelve Kantian categories from formal syllogisms',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hegel tests Sense-Certainty by its own standard: when asked "What is Now?", writing "Now is night" becomes false at noon; "Now" endures by negating every singular moment, showing that what purports to be richest immediate particularity is actually the emptiest linguistic universal.',
    teachingTakeaway:
      'Sense-Certainty exemplifies Hegel’s method of immanent critique: consciousness defeats its own claim to unmediated knowledge the moment it tries to say what it means.',
    distractorAnalysis: {
      0: {
        trapName: 'Physiological Defect Trap',
        whyTempting: 'Sense-Certainty discusses sensory contact with objects.',
        refutation: 'Hegel’s critique is epistemological and conceptual, demonstrating the self-contradiction of unmediated particularity regardless of optical precision.',
      },
      2: {
        trapName: 'Subjective Idealism Misreading',
        whyTempting: 'The chapter questions naive sensory realism.',
        refutation: 'Hegel argues sensory reality is conceptually mediated, not reducible to private mental ideas without external objectivity.',
      },
      3: {
        trapName: 'Kantian External Standard Trap',
        whyTempting: 'Kant also argued intuitions without concepts are blind.',
        refutation: 'Hegel deliberately avoids importing Kant’s categories externally, letting Sense-Certainty refute itself through simple pointing and writing.',
      },
    },
  },
  {
    id: 'schools-q69',
    number: 69,
    tier: 'Intermediate',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: Dewey’s Anti-Spectator Theory',
    sourceAnchor: 'John Dewey, The Quest for Certainty (1929), Ch. 1–4',
    stem: 'In The Quest for Certainty, what does John Dewey diagnose as the root flaw of the "spectator theory of knowledge"?',
    options: [
      'It encourages excessive laboratory experimentation instead of reading ancient Greek manuscripts',
      'It places too much trust in modern industrial engineering and democratic political reform',
      'It ignores aesthetic beauty by focusing strictly on how physical instruments alter environments',
      'It splits timeless theoretical knowing from practical action, modeling mind as a passive observer gazing at ready-made Being rather than an active agent transforming situations',
    ],
    correctIndex: 3,
    correctExplanation:
      'Dewey traces Western epistemology’s obsession with immutable certainty to ancient class divisions between manual labor and aristocratic leisure: modeling knowledge on passive visual contemplation misses that even modern science knows nature by experimentally intervening and observing changes.',
    teachingTakeaway:
      'Dewey’s Copernican shift moves knowing from passive mirroring of unchanging reality to experimental, engaged problem-solving in a changing world.',
    distractorAnalysis: {
      0: {
        trapName: 'Classical Scholastic Inversion',
        whyTempting: 'Dewey discusses ancient Greek thought extensively in Chapter 1.',
        refutation: 'Dewey praises experimental science and criticizes Greek philosophy’s elevation of detached contemplation over practical making.',
      },
      1: {
        trapName: 'Technocratic Caricature',
        whyTempting: 'Dewey opposes anti-scientific certainty.',
        refutation: 'Dewey champions experimental engineering and democratic inquiry as the cure for spectator epistemology, not its flaw.',
      },
      2: {
        trapName: 'Aesthetic Neglect Misreading',
        whyTempting: 'Dewey wrote Art as Experience later.',
        refutation: 'The spectator critique specifically targets epistemic dualism between theory and practice, not an alleged indifference to art.',
      },
    },
  },
  {
    id: 'schools-q70',
    number: 70,
    tier: 'Intermediate',
    subfield: 'pragmatism-positivism',
    topic: 'Logical Positivism: Ayer on Strong vs. Weak Verification',
    sourceAnchor: 'A.J. Ayer, Language, Truth and Logic (1936), Ch. 1 & 2nd ed. Intro',
    stem: 'Why did A.J. Ayer reject "strong" (conclusive) verifiability in favor of "weak" verifiability in Language, Truth and Logic?',
    options: [
      'Strong verifiability saved traditional Hegelian metaphysics while excluding empirical physics',
      'Strong verifiability worked only for historical statements about Caesar and failed for immediate sense-data',
      'Strong verifiability would wrongly condemn universal scientific laws ("all metals expand when heated") and historical statements as meaningless since they cannot be conclusively verified',
      'Weak verifiability proved that ethical and theological claims are empirically testable truths',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ayer shows in Chapter 1 that demanding conclusive verification ("strong" verifiability) eliminates general laws of nature (which cover infinitely many future cases) and statements about the past; weak verifiability requires only that some observation-statements are relevant to rendering the proposition probable.',
    teachingTakeaway:
      'Weakening verification saved scientific laws from being swept away alongside metaphysics—though framing a tight formal definition of weak verifiability remained notoriously difficult.',
    distractorAnalysis: {
      0: {
        trapName: 'Metaphysical Rescue Inversion',
        whyTempting: 'Ayer aims to separate science from metaphysics.',
        refutation: 'Strong verifiability eliminated *both* metaphysics and universal empirical science—the exact opposite of logical positivism’s goal.',
      },
      1: {
        trapName: 'Historical Certainty Reversal',
        whyTempting: 'Historical claims appear concrete and factual.',
        refutation: 'Statements about past events cannot be directly observed conclusively right now, so strong verifiability threatened history alongside general laws.',
      },
      3: {
        trapName: 'Theological Accommodation Trap',
        whyTempting: 'Weakening a standard sounds more permissive.',
        refutation: 'Even under weak verification, Ayer still ruled out metaphysical, theological, and normative ethical claims (Ch. 6) as lacking literal cognitive meaning.',
      },
    },
  },
  {
    id: 'schools-q71',
    number: 71,
    tier: 'Intermediate',
    subfield: 'existentialism',
    topic: 'Existentialism: Nietzsche on Death of God & Eternal Recurrence',
    sourceAnchor: 'Friedrich Nietzsche, The Gay Science (1882/1887), §§125, 341',
    stem: 'In The Gay Science (§§125, 341), how do the Madman’s proclamation that "God is dead" and the demon’s test of Eternal Recurrence relate?',
    options: [
      'The Death of God diagnoses the collapse of transcendent metaphysical anchors, while Eternal Recurrence tests whether one can affirm this finite life unconditionally without an afterlife',
      'The Death of God celebrates naive scientific optimism, while Eternal Recurrence proves physical atomism as a cosmological theorem',
      'The Death of God refutes atheism, while Eternal Recurrence warns sinners of endless reincarnation in hell',
      'Nietzsche uses both aphorisms to urge humanity to invent a stronger omnipotent deity to restore absolute morals',
    ],
    correctIndex: 0,
    correctExplanation:
      'The Madman (§125) warns complacent secularists that killing God unmoors all inherited Christian-Platonic values ("wiping away the entire horizon"), confronting humanity with nihilism; §341’s "greatest weight" asks whether you could joyfully say yes to reliving every pain and joy infinitely just as it is.',
    teachingTakeaway:
      'Eternal Recurrence in The Gay Science functions primarily as an existential value-test ("Do you love life enough to affirm it unconditionally?"), not merely a physics hypothesis.',
    distractorAnalysis: {
      1: {
        trapName: 'Enlightenment Triumphalism Trap',
        whyTempting: 'Atheists in the marketplace laugh along with the death of religious belief.',
        refutation: 'The Madman mocks the marketplace atheists precisely because they fail to grasp the terrifying moral and existential vacuum left behind.',
      },
      2: {
        trapName: 'Retributive Reincarnation Trap',
        whyTempting: 'A demon whispers that your life will repeat endlessly.',
        refutation: 'Nietzsche’s demon poses a life-affirmation challenge rejecting all otherworldly reward and punishment.',
      },
      3: {
        trapName: 'Theistic Restoration Trap',
        whyTempting: 'The Madman mentions needing to become gods ourselves to appear worthy of the deed.',
        refutation: 'Becoming worthy means creating life-affirming values autonomously on earth, not resurrecting transcendent idols.',
      },
    },
  },
  {
    id: 'schools-q72',
    number: 72,
    tier: 'Intermediate',
    subfield: 'existentialism',
    topic: 'Existentialism: Heidegger on Ready-to-Hand vs. Present-at-Hand',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §§15–16',
    stem: 'In Heidegger’s Being and Time (§§15–16), how do "readiness-to-hand" (Zuhandenheit) and "presence-at-hand" (Vorhandenheit) differ in Dasein’s encounter with tools like a hammer?',
    options: [
      'Present-at-hand scientific measurement comes first developmentally, and practical hammering is a derived psychological habit',
      'Dasein primarily encounters tools as ready-to-hand within practical projects; detached present-at-hand staring at a mere object emerges secondarily when equipment breaks or goes missing',
      'Ready-to-hand refers exclusively to natural mountains and stars, while present-at-hand refers exclusively to manufactured artifacts',
      'Heidegger argues that both modes are illusory subjective projections hiding Kantian things-in-themselves',
    ],
    correctIndex: 1,
    correctExplanation:
      'For Heidegger, while smoothly hammering, the carpenter does not stare theoretically at a wooden-and-iron object with mass; the hammer withdraws into transparent readiness-to-hand within an equipmental whole. Only when the hammer breaks (conspicuousness) or is missing does it announce itself as a merely present-at-hand thing.',
    teachingTakeaway:
      'Heidegger overturns Descartes and traditional epistemology by showing practical, involved "circumspection" (Umsicht) is ontologically prior to detached theoretical observation.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Priority Inversion',
        whyTempting: 'Modern epistemology starts from bare perceptual objects and adds "value" afterward.',
        refutation: 'Heidegger argues that bare present-at-hand "stuff" is a derivative abstraction achieved only by bracketing everyday engaged dealings.',
      },
      2: {
        trapName: 'Nature vs. Artifact Split',
        whyTempting: 'Heidegger uses tools (Zeug) to illustrate Zuhandenheit.',
        refutation: 'Even natural things (wind for sails, timber in forests) first appear inside circumspective dealings before scientific objectification turns them into mere Vorhandenheit.',
      },
      3: {
        trapName: 'Kantian Dualism Trap',
        whyTempting: 'Heidegger critiques naive realism.',
        refutation: 'Readiness-to-hand is the genuine primordial way entities show themselves in the world, not a subjective veil.',
      },
    },
  },
  {
    id: 'schools-q73',
    number: 73,
    tier: 'Intermediate',
    subfield: 'structuralism-critical',
    topic: 'Structuralism & Post-Structuralism: Barthes on Myth & Author',
    sourceAnchor: 'Roland Barthes, Mythologies (1957), "Myth Today" & "The Death of the Author" (1967)',
    stem: 'In Barthes’s Mythologies and "The Death of the Author," how does ideology operate through bourgeois "myth," and how does the "birth of the reader" counter authorial authority?',
    options: [
      'Myth invents literal supernatural deities, while the reader reconstructs the author’s private childhood diary',
      'Myth eliminates all visual imagery from media, while literary meaning stays fixed inside one authoritative dictionary',
      'Barthes urges banning authors from publishing novels so anonymous committees can write empirical histories',
      'Myth acts as a second-order semiological system naturalizing historical ideology as timeless common sense, while liberating texts into plural reading cuts off the Author-God’s final decree',
    ],
    correctIndex: 3,
    correctExplanation:
      'In "Myth Today," Barthes shows how a completed sign (e.g., a Black soldier saluting the French flag) becomes the signifier for a second-order ideological signified ("French imperial inclusivity"), making contingent history look natural; later, "The Death of the Author" shifts textual unity from an Author-God’s single intention to the reader’s open weaving of citations.',
    teachingTakeaway:
      'Barthes links semiotic demystification with anti-authoritarian hermeneutics: exposing hidden second-order codes opens texts to active interpretation.',
    distractorAnalysis: {
      0: {
        trapName: 'Classical Mythology & Biographical Trap',
        whyTempting: 'Both "myth" and "author" have everyday literary meanings.',
        refutation: 'Barthes analyzes modern mass media (wrestling, detergent ads, magazine covers) as myth and rejects biographical criticism as confining.',
      },
      1: {
        trapName: 'Literalist Lexicon Trap',
        whyTempting: 'Structuralism maps stable codes.',
        refutation: 'Barthes’s transition toward post-structuralism emphasizes plural, irreducible intertextual play over single fixed meanings.',
      },
      2: {
        trapName: 'Censorship Caricature',
        whyTempting: '"Death of the Author" sounds rhetorically extreme.',
        refutation: 'Barthes speaks metaphorically about dethroning the biographical author as the sole sovereign arbiter of textual meaning.',
      },
    },
  },

  // --- SET II: ADVANCED (Q74–Q87) ---
  {
    id: 'schools-q74',
    number: 74,
    tier: 'Advanced',
    subfield: 'hellenistic-schools',
    topic: 'Stoicism: Seneca on Propatheiai vs. Passions',
    sourceAnchor: 'Seneca, On Anger (De Ira) II.1–4; Letters 57 & 71',
    stem: 'In De Ira II.1–4 and Letters 57, why does Seneca distinguish "pre-passions" (propatheiai / primus motus) from genuine Stoic passions (pathē)?',
    options: [
      'Because pre-passions are mild virtuous feelings that the Stoic sage deliberately cultivates to sustain righteous indignation',
      'Because involuntary first shocks—such as blanching or flinching at thunder—lack rational assent, whereas passions occur only when reason ratifies a false value judgment',
      'Because Seneca breaks from Stoicism to endorse Aristotle’s Peripatetic doctrine of moderate anger (metriopatheia)',
      'Because pre-passions originate in supernatural spirits whereas true passions stem purely from bodily diet',
    ],
    correctIndex: 1,
    correctExplanation:
      'Answering Peripatetic critics who pointed out that even sages startle at danger or turn pale in storms, Seneca distinguishes the involuntary bodily impulse (primus motus / propatheia) from full passion: genuine anger or fear begins only when the ruling center gives rational assent (assensus) to the impression that an injury requires vengeance or flight.',
    teachingTakeaway:
      'Seneca preserves Stoic apatheia against realism-based objections by isolating automatic physiological reflexes outside voluntary rational assent.',
    distractorAnalysis: {
      0: {
        trapName: 'Righteous-Anger Trap',
        whyTempting: 'Many classical thinkers treated mild indignation as helpful to courage.',
        refutation: 'Seneca vigorously rejects even "moderate" anger throughout De Ira, insisting pre-passions are strictly involuntary reflexes, not endorsed virtues.',
      },
      2: {
        trapName: 'Peripatetic Compromise Trap',
        whyTempting: 'Admitting sages feel involuntary shocks looks like accepting Aristotelian emotion.',
        refutation: 'Seneca explicitly polemicizes against Peripatetic metriopatheia in Book I and Book II of De Ira, keeping true passions wholly excluded from the sage.',
      },
      3: {
        trapName: 'Galenic Humoral Reduction',
        whyTempting: 'Ancient medical texts linked temperament to bodily humors.',
        refutation: 'While Stoics accept corporeal soul-pneuma, Seneca’s criterion separating first shock from passion is rational assent, not diet or spirits.',
      },
    },
  },
  {
    id: 'schools-q75',
    number: 75,
    tier: 'Advanced',
    subfield: 'hellenistic-schools',
    topic: 'Academic Skepticism: Arcesilaus’s Akatalēpsia Critique',
    sourceAnchor: 'Sextus Empiricus, Against the Mathematicians VII.150–158; Cicero, Academica II.77',
    stem: 'How did Arcesilaus use Zeno’s own Stoic premises to argue for universal suspension of judgment (epochē) and akatalēpsia?',
    options: [
      'He claimed sensory perceptions are always false illusions caused by Democritean dreams',
      'He rejected Socratic dialectic and offered positive dogmatic treatises proving knowledge is impossible',
      'He argued no true impression differs intrinsically from a possible false lookalike, forcing the consistent Stoic sage—who never holds mere opinion—to suspend assent completely',
      'He urged Stoics to replace rational assent with Epicurean atomic swerves as the criterion of truth',
    ],
    correctIndex: 2,
    correctExplanation:
      'Dialectically adopting Zeno’s own commitment that the sage never gives weak assent (never opines, doxazein) and requires a kataleptic impression that could not arise from what is not, Arcesilaus argued indistinguishable false impressions (dreams, identical eggs/twins) refute katalepsis—leaving suspension of assent as the only wise stance.',
    teachingTakeaway:
      'Arcesilaus practiced ad hominem dialectical refutation: he turned the Stoics’ own strict epistemic ideal against them rather than preaching negative dogma.',
    distractorAnalysis: {
      0: {
        trapName: 'Blanket Illusionism Trap',
        whyTempting: 'Skeptics criticize sense-impressions.',
        refutation: 'Arcesilaus did not claim every sense-impression is false—only that true impressions cannot be infallibly distinguished by an internal mark from false duplicates.',
      },
      1: {
        trapName: 'Dogmatic Treatise Trap',
        whyTempting: 'Later Academics like Clitomachus wrote down Academic arguments.',
        refutation: 'Arcesilaus wrote nothing and revived Socrates’s oral elenchus, arguing on both sides of questions without asserting positive theses.',
      },
      3: {
        trapName: 'Epicurean Borrowing Trap',
        whyTempting: 'Epicureans opposed Stoic logic and fate.',
        refutation: 'Arcesilaus targeted Epicurean sensory infallibility just as much as Stoic katalepsis.',
      },
    },
  },
  {
    id: 'schools-q76',
    number: 76,
    tier: 'Advanced',
    subfield: 'rationalism-empiricism',
    topic: 'Rationalism: Spinoza’s Monism Proof & Human Bondage',
    sourceAnchor: 'Spinoza, Ethics Part I, Props. 5, 11–15 & Part IV, Preface, Props. 2–4',
    stem: 'In Spinoza’s Ethics, how does his Part I proof that no substance other than God can exist connect to his Part IV account of "human bondage"?',
    options: [
      'Because only one infinite substance (Deus sive Natura) exists, finite humans are dependent parts of nature whose power is limited by external causes—making bondage impotence before passive affects',
      'Because humans possess an autonomous Cartesian soul substance completely outside natural causal laws yet enslaved by a rebellious physical body',
      'Because God creates thousands of independent finite substances whose conflicting wills cause moral evil',
      'Because Spinoza denies humans possess conatus, arguing salvation requires annihilating all desire to persist in being',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Ethics IP5–15, Spinoza proves there cannot be two substances with the same attribute and an infinite substance encompasses all attributes, leaving finite humans as dependent modes (IVP4) necessarily exposed to stronger external causes; "human bondage" (IV Preface) is thus our inability to moderate passive passions solely by our limited conatus until guided by active reason.',
    teachingTakeaway:
      'Spinoza links ontology directly to ethics: once humans stop imagining themselves as a "dominion within a dominion," freedom becomes understanding natural necessity.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Dominion Trap',
        whyTempting: 'Descartes treats the will as unlimited and separable from bodily mechanisms.',
        refutation: 'Spinoza mocks the Cartesian "dominion within a dominion" in the Preface to Ethics Part III, insisting human affects follow the universal laws of nature.',
      },
      2: {
        trapName: 'Leibnizian Pluralism Intrusion',
        whyTempting: 'Leibniz posits infinitely many finite substances (monads).',
        refutation: 'Ethics IP14–15 rigorously excludes any substance besides God or Nature.',
      },
      3: {
        trapName: 'Schopenhauerian Asceticism Trap',
        whyTempting: 'Both Spinoza and Schopenhauer critique blind passion.',
        refutation: 'Spinoza identifies virtue explicitly with acting from one’s own conatus—seeking one’s own advantage under the guidance of reason (IVP18S–24).',
      },
    },
  },
  {
    id: 'schools-q77',
    number: 77,
    tier: 'Advanced',
    subfield: 'rationalism-empiricism',
    topic: 'Rationalism: Malebranche’s Occasionalism & Vision in God',
    sourceAnchor: 'Nicolas Malebranche, The Search After Truth III.2.6 & VI.2.3 (1674–1675)',
    stem: 'In The Search After Truth (VI.2.3), why does Nicolas Malebranche conclude that God is the sole true cause ("occasionalism") and that we "see all things in God"?',
    options: [
      'Because finite physical bodies transfer an invisible physical fluid ("influx") upon collision without divine laws',
      'Because finite human minds invent eternal geometric truths arbitrarily by sensory habit',
      'Because Malebranche denies extended matter exists at all, reducing the physical world to human hallucinations',
      'Because a true cause requires a necessary connection between will and effect—found solely in an omnipotent God, with finite events serving only as occasional cues',
    ],
    correctIndex: 3,
    correctExplanation:
      'Anticipating Hume’s skepticism about causal power, Malebranche (VI.2.3) argues we perceive no necessary connection between one billiard ball striking another and its motion, nor between our willing an arm to move and muscle contraction; only an omnipotent Creator whose will entails effects is a true cause, while our minds perceive eternal intelligible ideas directly in God.',
    teachingTakeaway:
      'Malebranche bridges Descartes and Hume: he accepts Hume’s critique of observable causal necessity in nature, yet resolves it theocentrically via divine occasionalism.',
    distractorAnalysis: {
      0: {
        trapName: 'Scholastic Influx Trap',
        whyTempting: 'Medieval and early modern Aristotelians explained causation via physical influx.',
        refutation: 'Malebranche explicitly rejects physical influx between finite substances as unintelligible and idolatrous.',
      },
      1: {
        trapName: 'Psychologistic Nominalism Trap',
        whyTempting: 'Empiricists reduce concepts to sensory custom.',
        refutation: 'Malebranche argues infinite, universal ideas (like geometry) cannot be produced by finite souls and therefore reside in God’s Logos.',
      },
      2: {
        trapName: 'Berkeleyan Immaterialism Trap',
        whyTempting: 'Berkeley admired aspects of Malebranche and also invoked God.',
        refutation: 'Malebranche retained Cartesian extended matter (known via faith in scripture), whereas Berkeley eliminated matter altogether.',
      },
    },
  },
  {
    id: 'schools-q78',
    number: 78,
    tier: 'Advanced',
    subfield: 'idealism-critique',
    topic: 'Kantian Idealism: Second Analogy of Experience',
    sourceAnchor: 'Immanuel Kant, Critique of Pure Reason A189/B232–A211/B256',
    stem: 'In the Second Analogy of Experience, how does Kant distinguish an objective sequence of events (a ship sailing downstream) from a merely subjective sequence of perceptions (looking around a stationary house)?',
    options: [
      'Only the house perception is located inside space and time, whereas the moving ship occurs purely in noumenal reality',
      'The distinction rests purely on Humean psychological habit formed after observing dozens of ships and houses',
      'In apprehending a stationary house, the order of perceptions is reversible and optional; in apprehending an objective event (change), the sequence is irreversible and determined by a causal rule',
      'Objective succession requires directly sensing an occult causal power flowing from the river into the ship',
    ],
    correctIndex: 2,
    correctExplanation:
      'Kant argues that all perceptual apprehension happens successively in time; therefore, distinguishing an objective alteration (ship upstream then downstream) from a merely subjective tour of coexisting parts (roof then basement of a house) is possible only if the event’s sequence is necessitated by an antecedent rule—the category of causality.',
    teachingTakeaway:
      'Against Hume’s claim that causality is inferred *after* observing objective sequences, Kant’s Second Analogy argues causal rule-governedness makes experience of objective events possible in the first place.',
    distractorAnalysis: {
      0: {
        trapName: 'Noumenal Event Confusion',
        whyTempting: 'Kant separates phenomena from noumena.',
        refutation: 'Both the ship and the house are spatial-temporal phenomena; Kant’s contrast operates strictly inside empirical appearances.',
      },
      1: {
        trapName: 'Humean Reduction Trap',
        whyTempting: 'Hume explains causal expectation by repeated habit.',
        refutation: 'The Second Analogy is Kant’s direct transcendental refutation of Hume, grounding objective time-order in an a priori principle of understanding.',
      },
      3: {
        trapName: 'Pre-Critical Powers Trap',
        whyTempting: 'Early modern rationalists spoke of active forces.',
        refutation: 'Kant agrees with Hume that we never directly sense an occult power; causality functions as a rule-governed transcendental relation among appearances.',
      },
    },
  },
  {
    id: 'schools-q79',
    number: 79,
    tier: 'Advanced',
    subfield: 'idealism-critique',
    topic: 'Kantian Idealism: Resolution of the Third Antinomy',
    sourceAnchor: 'Immanuel Kant, Critique of Pure Reason A444/B472–A451/B479, A532/B560–A558/B586',
    stem: 'How does Kant resolve the Third Antinomy—the apparent contradiction between causal determinism in nature and causality through human freedom?',
    options: [
      'By sacrificing Newtonian determinism in physics and asserting uncaused physical miracles interrupt empirical space-time',
      'By applying Transcendental Idealism: empirical character is wholly determined within phenomenal causal chains, while the agent’s intelligible character may ground spontaneous causality outside temporal conditions',
      'By conceding that moral responsibility is an illusion invented by practical reason to preserve civil order',
      'By reducing human freedom to Spinozist recognition that every mental choice is necessitated by prior brain motions',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike the Mathematical Antinomies (where both Thesis and Antithesis are false), the Dynamical Third Antinomy permits both to be true in different respects: in appearances, every event has an empirical cause without exception; yet as a non-temporal intelligible agent, reason can initiate a series from itself without violating empirical natural law.',
    teachingTakeaway:
      'Kant’s "transcendental compatibilism" refuses both hard determinism and physical indeterminism by splitting empirical character (phenomena) from intelligible character (noumena).',
    distractorAnalysis: {
      0: {
        trapName: 'Libertarian Gap Trap',
        whyTempting: 'Libertarian free will often posits physical indeterminism.',
        refutation: 'Kant insists natural causality admits zero gaps or miracles within empirical appearances—doing so would destroy the unity of experience.',
      },
      2: {
        trapName: 'Fictionalist Ethics Trap',
        whyTempting: 'Kant denies speculative proof of freedom in the First Critique.',
        refutation: 'Kant establishes the reality of freedom practically via the "fact of reason" in the Second Critique, never treating morality as a useful fiction.',
      },
      3: {
        trapName: 'Compatibilist Empiricism Trap',
        whyTempting: 'Hume and Leibniz defended compatibilism within one single causal order.',
        refutation: 'Kant mocks purely empirical psychological freedom (like a turnspit winding itself up) as the "wretched subterfuge" of compatibilism in the Second Critique.',
      },
    },
  },
  {
    id: 'schools-q80',
    number: 80,
    tier: 'Advanced',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: Peirce’s Semiotics & Fallibilism',
    sourceAnchor: 'C.S. Peirce, Collected Papers CP 1.141–175 (Fallibilism) & CP 2.247–249 (Icon, Index, Symbol)',
    stem: 'In C.S. Peirce’s triadic semiotics, how do Icons, Indices, and Symbols differ in how they signify their objects, and how does this pair with his fallibilism?',
    options: [
      'An Icon signifies by likeness, an Index by real causal or physical connection, and a Symbol by conventional habit or law—all embedded in ongoing fallible interpretation open to revision',
      'An Icon signifies solely by arbitrary social decree, an Index by abstract resemblance, and a Symbol by direct physical impact on the retina',
      'Icons and Indices yield absolute Cartesian infallibility, whereas only Symbols require empirical testing',
      'Peirce restricts Symbols exclusively to religious poetry while limiting science to non-linguistic Icons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Peirce’s second trichotomy classifies signs by object-relation: Icons (e.g., diagrams, portraits) resemble their object; Indices (e.g., weathervanes, smoke, pointing fingers) bear an existential physical link to it; Symbols (e.g., words, algebraic variables) operate through general habit or convention—yet because all thought proceeds through signs (no unmediated Cartesian intuition), every empirical claim remains fallibilistic.',
    teachingTakeaway:
      'Peirce unites semiotics and fallibilism: because we have no windowless direct intuition outside sign-interpretation, inquiry advances through self-correcting communal testing.',
    distractorAnalysis: {
      1: {
        trapName: 'Semiotics Permutation Trap',
        whyTempting: 'All three terms name sign-types in Peirce’s taxonomy.',
        refutation: 'This scrambles their definitions: physical/causal connection defines the Index, likeness defines the Icon, and conventional rule defines the Symbol.',
      },
      2: {
        trapName: 'Cartesian Intuitionism Trap',
        whyTempting: 'Indices involve direct causal contact with real objects.',
        refutation: 'Peirce explicitly rejects infallible intuitive certainty ("Questions Concerning Certain Faculties Claimed for Man"); even indexical experiences require fallible interpretation.',
      },
      3: {
        trapName: 'Poetic Dichotomy Trap',
        whyTempting: 'In literary studies "symbol" often implies metaphor or religion.',
        refutation: 'For Peirce, natural language words, scientific predicates, and mathematical propositions are primarily Symbols.',
      },
    },
  },
  {
    id: 'schools-q81',
    number: 81,
    tier: 'Advanced',
    subfield: 'pragmatism-positivism',
    topic: 'Logical Positivism: Schlick’s "Positivism and Realism"',
    sourceAnchor: 'Moritz Schlick, "Positivism and Realism" (Erkenntnis 3, 1932)',
    stem: 'In "Positivism and Realism," how does Vienna Circle founder Moritz Schlick refute the charge that logical empiricism reduces physical reality to Berkeleyan solipsism ("only private sense-data exist")?',
    options: [
      'By restoring Cartesian substance dualism and proving mind-independent matter via God’s non-deception',
      'By declaring that unobservable atoms and stars do not exist at all and are mere convenient fictions',
      'By adopting Hegelian Absolute Idealism in which empirical science unfolds within World-Spirit',
      'By distinguishing metaphysical "real-in-itself" pseudo-questions from empirical reality: statements about physical objects are fully real and meaningful whenever verifiable through experiential relations',
    ],
    correctIndex: 3,
    correctExplanation:
      'Schlick clarifies that Mach’s slogan "only the given is real" invites fatal confusion with subjective idealism: logical empiricism never denies the reality of stars, electrons, or other minds; rather, it clarifies that asserting "X is real" empirically means X participates in lawful, intersubjectively verifiable connections of experience, whereas transcendent "reality-in-itself" beyond every possible test is meaningless.',
    teachingTakeaway:
      'Schlick’s "empirical realism without metaphysics" defends everyday and scientific realism while dissolving the traditional realism-vs-idealism dispute as a pseudo-problem.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Apologetics Trap',
        whyTempting: 'Descartes defends external realism against skepticism.',
        refutation: 'Schlick rejects metaphysical substance proofs as meaningless pseudo-statements.',
      },
      1: {
        trapName: 'Crude Instrumentalism Trap',
        whyTempting: 'Early Machian positivism leaned toward treating atoms as mere computational fictions.',
        refutation: 'Schlick explicitly defends realistic truth-claims about unobservable scientific entities when embedded in verifiable lawlike relations.',
      },
      2: {
        trapName: 'Speculative Idealist Trap',
        whyTempting: 'Hegel also rejected the unknowable thing-in-itself.',
        refutation: 'Schlick’s Vienna Circle program sharply opposed German speculative idealism in favor of scientific empiricism.',
      },
    },
  },
  {
    id: 'schools-q82',
    number: 82,
    tier: 'Advanced',
    subfield: 'existentialism',
    topic: 'Existentialism: Heidegger on Das Man & Angst',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §§27, 35–38, 40',
    stem: 'In Being and Time (§§27, 40), how do "the They" (Das Man) and the fundamental attunement of Angst (anxiety) play opposite structural roles in Dasein’s existence?',
    options: [
      'Das Man elevates Dasein to heroic moral autonomy, while Angst tempts Dasein into cowardly social conformity',
      'Das Man refers to external political dictators, while Angst is a medical neurosis cured by relaxing hobbies',
      'Das Man absorbs Dasein into tranquilized, leveled-down everydayness ("idle talk"), while objectless Angst collapses worldly familiarity and individuates Dasein toward authentic choice',
      'Heidegger argues Dasein can permanently escape Das Man once it adopts universal Kantian moral maxims',
    ],
    correctIndex: 2,
    correctExplanation:
      'In everyday "falling" (Verfallen), Dasein understands itself through the anonymous public standard of Das Man ("one says," "one does"), dispersing responsibility; unlike fear—which always fears some specific entity within the world—Angst discloses nothingness/uncanniness (Unheimlichkeit) as worldly significance slips away, confronting Dasein individually with its own free potentiality-for-being.',
    teachingTakeaway:
      'Heideggerian Angst is not clinical panic about an object; it is an ontological wake-up call stripping away borrowed everyday alibis.',
    distractorAnalysis: {
      0: {
        trapName: 'Role Reversal Trap',
        whyTempting: 'Conformity provides emotional reassurance while anxiety feels destabilizing.',
        refutation: 'Heidegger treats Das Man as inauthentic evasion and Angst as the crucial existential clearing for authenticity.',
      },
      1: {
        trapName: 'Political-Clinical Literalism',
        whyTempting: '"The They" sounds like a ruling clique and "anxiety" sounds psychiatric.',
        refutation: 'Das Man is an existentiale (universal structure of Dasein’s sociality), not a specific group of elites, and Angst is ontological rather than pathological.',
      },
      3: {
        trapName: 'Permanent Escape & Kantian Trap',
        whyTempting: 'Authenticity sounds like leaving everyday society permanently.',
        refutation: 'Heidegger stresses authenticity is an existentiell modification of Das Man—Dasein never floats free of shared public meanings altogether.',
      },
    },
  },
  {
    id: 'schools-q83',
    number: 83,
    tier: 'Advanced',
    subfield: 'existentialism',
    topic: 'Existentialism: Sartre’s Transcendence of the Ego & Anguish',
    sourceAnchor: 'Jean-Paul Sartre, The Transcendence of the Ego (1936); Being and Nothingness, Part I Ch. 1',
    stem: 'Why does Sartre argue in The Transcendence of the Ego (against Husserl) that the "I" or Ego is NOT an inhabitant inside pre-reflective consciousness?',
    options: [
      'Because consciousness is actually an unconscious neurological reflex occurring entirely inside brain tissue',
      'Because pre-reflective consciousness is pure impersonal intentionality directed outward; the Ego appears only retroactively as a transcendent object constructed by reflection—exposing freedom to vertiginous anguish',
      'Because the Ego is an immortal Cartesian substance controlling pre-reflective awareness before any perceptual contact with things',
      'Because Husserl denied intentionality altogether and Sartre restored Kant’s noumenal thing-in-itself as the inner subject',
    ],
    correctIndex: 1,
    correctExplanation:
      'Breaking with Husserl’s later transcendental Ego, Sartre argues that when absorbed in running after a streetcar or reading a book, there is consciousness-of-the-streetcar without any "I" lurking behind it; the Ego is an external ("transcendent") synthesis formed by second-order reflection, stripping away any fixed inner personality that could guarantee our future choices.',
    teachingTakeaway:
      'Eliminating an inner Ego-core explains Sartrean anguish: nothing inside your past personality can force your next choice—you are perpetually responsible for reinventing yourself.',
    distractorAnalysis: {
      0: {
        trapName: 'Neuro-Behaviorist Reduction',
        whyTempting: 'Sartre denies an inner Cartesian "I" inside consciousness.',
        refutation: 'Sartre remains a phenomenologist who insists on pre-reflective self-awareness (non-positional consciousness of itself), opposing materialist reduction.',
      },
      2: {
        trapName: 'Substantialist Ego Trap',
        whyTempting: 'Descartes treated "I" as an underlying thinking substance.',
        refutation: 'The entire thesis of The Transcendence of the Ego is that the "I" is out in the world as an object *for* consciousness, not its hidden substance.',
      },
      3: {
        trapName: 'Husserl Inversion Trap',
        whyTempting: 'Sartre criticizes Husserl.',
        refutation: 'Sartre credits Husserl’s doctrine of intentionality as the very insight that renders a transcendental Ego superfluous.',
      },
    },
  },
  {
    id: 'schools-q84',
    number: 84,
    tier: 'Advanced',
    subfield: 'structuralism-critical',
    topic: 'Structuralism: Lévi-Strauss on Bricolage & Binary Myth',
    sourceAnchor: 'Claude Lévi-Strauss, The Savage Mind (1962), Ch. 1 ("The Science of the Concrete")',
    stem: 'In The Savage Mind, why does Claude Lévi-Strauss compare mythic thought to the work of a "bricoleur" rather than an engineer?',
    options: [
      'Because mythic thought works like a handyman recombining finite inherited perceptual signs and binary oppositions (raw/cooked, nature/culture) rather than inventing abstract concepts ex nihilo',
      'Because indigenous societies lack logical rationality and build practical tools purely by chaotic trial and error',
      'Because the bricoleur rejects all structural binary contrasts in favor of random stream-of-consciousness poetry',
      'Because Lévi-Strauss argues modern physics is less systematic and rigorous than pre-literate totemism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Lévi-Strauss refuses evolutionary condescension toward "primitive" thought: both mythic bricolage and modern engineering represent genuine "science of the concrete" vs. abstract concept-engineering, differing only in strategy—the bricoleur builds coherent binary structures out of an already-meaningful repertoire of sensible elements ("good to think").',
    teachingTakeaway:
      'Bricolage dignifies mythic and totemic classification as rigorous structural logic operating through concrete sensory binaries rather than deficient pre-logical superstition.',
    distractorAnalysis: {
      1: {
        trapName: 'Lévy-Bruhl "Pre-Logical" Trap',
        whyTempting: 'Earlier anthropology labeled indigenous thought "pre-logical" or chaotic.',
        refutation: 'The Savage Mind was written explicitly to refute Lévy-Bruhl by revealing strict combinatory logic inside totemic and mythic systems.',
      },
      2: {
        trapName: 'Post-Structuralist Freeplay Trap',
        whyTempting: 'Derrida later expands bricolage in "Structure, Sign, and Play."',
        refutation: 'For Lévi-Strauss, mythic bricolage remains tightly governed by universal unconscious binary structures of the human mind.',
      },
      3: {
        trapName: 'Romantic Anti-Science Trap',
        whyTempting: 'Lévi-Strauss praises indigenous botanical knowledge highly.',
        refutation: 'He presents mythic thought and modern abstract science as two parallel, equally valid strategic levels of scientific inquiry, not a hierarchy reversing modern physics.',
      },
    },
  },
  {
    id: 'schools-q85',
    number: 85,
    tier: 'Advanced',
    subfield: 'structuralism-critical',
    topic: 'Post-Structuralism: Foucault’s Épistémè',
    sourceAnchor: 'Michel Foucault, The Order of Things (Les Mots et les Choses, 1966), Preface & Ch. 2–9',
    stem: 'What does Michel Foucault mean by an "épistémè" in The Order of Things?',
    options: [
      'The explicit political ideology consciously endorsed by monarchs and parliaments during a given century',
      'A timeless Platonic paradigm of valid logic shared identically across every human civilization',
      'A strictly biological brain structure dictating universal innate grammar across all humans',
      'The unconscious historical a priori—the underlying grid of rules determining how signs, order, and objects of knowledge are organized in an epoch',
    ],
    correctIndex: 3,
    correctExplanation:
      'Archaeology in The Order of Things excavates the deep epistemic conditions beneath surface disputes: Foucault shows how the Renaissance épistémè (resemblance), the Classical épistémè (taxonomic representation), and the Modern épistémè (history, life, labor, language, and "Man") silently govern what can even count as a candidate for truth.',
    teachingTakeaway:
      'An épistémè is not a shared opinion or theory; it is the deeper historical rule-grid defining the space in which rival theories of an era disagree.',
    distractorAnalysis: {
      0: {
        trapName: 'Conscious Ideology Trap',
        whyTempting: 'Intellectual history often studies explicit manifestos and state ideologies.',
        refutation: 'Foucault stresses the épistémè operates below conscious reflection—shared equally by opposing thinkers of the same era (like Ricardo and Marx).',
      },
      1: {
        trapName: 'Ahistorical Kantianism Trap',
        whyTempting: 'Foucault borrows the phrase "historical a priori" from Kantian idiom.',
        refutation: 'Unlike Kant’s universal timeless categories, Foucault’s épistémès undergo abrupt, contingent historical ruptures between epochs.',
      },
      2: {
        trapName: 'Chomskyan Nativism Trap',
        whyTempting: 'Both Chomsky and structuralists examine deep generative rules.',
        refutation: 'Foucault rejects universal biological human nature, treating even "Man" as a recent contingent historical invention.',
      },
    },
  },
  {
    id: 'schools-q86',
    number: 86,
    tier: 'Advanced',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Nishida’s Logic of Basho (Three Topoi)',
    sourceAnchor: 'Nishida Kitarō, "Basho" (Place / Topos, 1926), From the Acting to the Seeing',
    stem: 'In Nishida Kitarō’s "Logic of Basho," how are the three ascending fields (basho / topoi) ordered from most derivative to ultimate ground?',
    options: [
      'Absolute Nothingness → Relative Nothingness → Field of Being',
      'Field of Being (empirical objects) → Logical Form → Cartesian Material Substratum',
      'Field of Being (natural objects/subject-logic) → Field of Relative Nothingness (opposed consciousness) → Field of Absolute Nothingness (true non-dual self-awareness)',
      'Empirical Sensation → Pure Kantian Categories → Substantial Aristotelian Ousia',
    ],
    correctIndex: 2,
    correctExplanation:
      'Inverting Aristotelian subject-centered logic ("that which becomes grammatical subject and never predicate"), Nishida maps reality through ever-broader enveloping fields (basho): the Field of Being (natural objects under judgment), the Field of Relative Nothingness (subjective consciousness opposing objects as "not-things"), and finally Absolute Nothingness (Zettai Mu), the unobjectifiable predicate-place encompassing both subject and object.',
    teachingTakeaway:
      'Nishida’s "logic of predicate" shifts priority from what a substance *is* to the open contextual horizon (basho) in which subjects and objects mutually appear.',
    distractorAnalysis: {
      0: {
        trapName: 'Topos Direction Reversal',
        whyTempting: 'Lists the exact three correct Nishida terms.',
        refutation: 'This reverses Nishida’s hierarchy: Absolute Nothingness is the ultimate enveloping ground, not a derivative surface layer above Being.',
      },
      1: {
        trapName: 'Western Materialist Reduction',
        whyTempting: 'Western metaphysics often grounds appearances in material substratum.',
        refutation: 'Nishida explicitly critiques grounding reality in substantial matter or grammatical subjects.',
      },
      3: {
        trapName: 'Aristotelian-Kantian Regression',
        whyTempting: 'Nishida engages both Aristotle and Kant directly in the Basho essay.',
        refutation: 'Nishida diagnoses Aristotelian substance and Kantian consciousness-in-general as incomplete earlier fields surpassed by Absolute Nothingness.',
      },
    },
  },
  {
    id: 'schools-q87',
    number: 87,
    tier: 'Advanced',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Tanabe’s Logic of Species',
    sourceAnchor: 'Tanabe Hajime, "The Logic of Species" (Shu no Ronri, 1934–1940)',
    stem: 'Why does Tanabe Hajime introduce the "species" (shu—historical, cultural, and social community) as the dialectical mediator in his Logic of Species?',
    options: [
      'To defend pure biological racism and justify absolute obedience to uncritical ethnic state power',
      'To critique philosophies that leap directly between universal humanity (genus) and abstract individuals without mediating through concrete historical societies',
      'To eliminate individual moral agency altogether in favor of static Confucian family hierarchies',
      'To replace Nishida’s social philosophy with Cartesian solipsism grounded in private introspection',
    ],
    correctIndex: 1,
    correctExplanation:
      'Tanabe argues that classical liberal individualism jumps straight from the singular individual (ko) to abstract universal mankind (rui), ignoring concrete historical/linguistic communities (shu / species); yet if the species becomes absolutized without self-negation, it turns tyrannical—requiring ongoing negative mediation between individual freedom, species, and universal genus.',
    teachingTakeaway:
      'Tanabe’s Logic of Species tries to walk a razor’s edge between rootless cosmopolitan abstraction and totalitarian ethno-nationalism—a tension whose wartime failure later drove his turn to Metanoetics.',
    distractorAnalysis: {
      0: {
        trapName: 'Wartime Polemical Caricature',
        whyTempting: 'Some scholars criticized Tanabe’s 1930s writings for flirting with Japanese state-identity themes.',
        refutation: 'Philosophically, Tanabe explicitly insisted the species must be continuously negated by individual conscience and universal genus—never idolized as an absolute substance.',
      },
      2: {
        trapName: 'Collectivist Erasure Trap',
        whyTempting: 'Focusing on social mediation sounds anti-individualist.',
        refutation: 'Tanabe insists individual moral negation is indispensable to prevent the species from calcifying into closed authoritarianism.',
      },
      3: {
        trapName: 'Cartesian Atomism Trap',
        whyTempting: 'Individuality is one pole of Tanabe’s triad.',
        refutation: 'Tanabe argues the solitary ego is an abstraction impossible outside socio-historical linguistic mediation.',
      },
    },
  },

  // --- SET II: EXPERT (Q88–Q100) ---
  {
    id: 'schools-q88',
    number: 88,
    tier: 'Expert',
    subfield: 'hellenistic-schools',
    topic: 'Pyrrhonism: Aenesidemus’s Ten Modes',
    sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism I.36–163; Diogenes Laertius IX.78–88',
    stem: 'How do Aenesidemus’s Ten Modes (tropoi) generate suspension of judgment (epochē) without relying on Agrippa’s later purely formal trilemma?',
    options: [
      'By marshaling concrete experiential relativity—across animal species, human sense organs, dispositions, positions, admixtures, and customs—to show no perceiver occupies an unmediated neutral vantage point',
      'By deducing logically from Euclid’s axioms that every visual perception must be geometrically distorted',
      'By appealing to Plato’s allegory of the cave to claim physical bodies are inferior copies of eternal Forms',
      'By demonstrating that language has zero referential meaning and therefore cannot state any philosophical claim',
    ],
    correctIndex: 0,
    correctExplanation:
      'Preserved in Sextus Empiricus (PH I.36–163), the Ten Modes attributed to Aenesidemus work empirically/dialectically from conflicting appearances: because honey tastes sweet to the healthy and bitter to the jaundiced, and towers look round from afar yet square up close, any attempt to crown one perceiver or cultural custom as the true judge faces an undecidable dispute.',
    teachingTakeaway:
      'Whereas Agrippa’s Five Modes formalize structural justification failures, Aenesidemus’s Ten Modes weaponize concrete perceptual and cultural relativity to induce equipollence.',
    distractorAnalysis: {
      1: {
        trapName: 'Geometrical Dogmatism Trap',
        whyTempting: 'Distance and angle (Mode 5) involve optical perspective.',
        refutation: 'Pyrrhonists refuse to elevate Euclidean geometry as a dogmatic standard above perception; they simply juxtapose conflicting appearances.',
      },
      2: {
        trapName: 'Platonic Two-Worlds Confusion',
        whyTempting: 'Both Plato and Pyrrhonists note sensory flux and relativity.',
        refutation: 'Pyrrhonists reject Plato’s positive metaphysics of transcendent Forms as just another dogmatic claim.',
      },
      3: {
        trapName: 'Linguistic Nihilism Trap',
        whyTempting: 'Later post-structuralists problematize linguistic reference.',
        refutation: 'Aenesidemus relies on intelligible everyday reports of how things appear (phainomena) to balance opposing views.',
      },
    },
  },
  {
    id: 'schools-q89',
    number: 89,
    tier: 'Expert',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Mill’s Syllogism Critique & Canons of Induction',
    sourceAnchor: 'John Stuart Mill, A System of Logic (1843), II.iii.2 & III.viii',
    stem: 'In A System of Logic, why does John Stuart Mill argue that every syllogism commits a "petitio principii" (begging the question), and what positive role does he assign it?',
    options: [
      'Syllogisms commit a formal contradiction in Aristotle’s Barbara figure and must be banned from all scientific reasoning',
      'Syllogisms derive universal truth from innate Cartesian axioms, making empirical Canons of Induction wholly redundant',
      'The major premise ("All men are mortal") already presupposes the conclusion ("Socrates is mortal"), so all real inference runs from particulars to particulars while the syllogism acts as a deductive register/check',
      'Mill rejects inductive reasoning as circular and defends pure rationalist deduction across physics and morality',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Book II.iii.2, Mill challenges Aristotelian syllogistic discovery: if "Socrates is mortal" were still genuinely doubtful, we could not yet be entitled to assert "All men are mortal." Real inferential discovery proceeds inductively from observed particulars (codified in Mill’s Canons: Agreement, Difference, Joint Method, Residues, Concomitant Variations), while the general premise serves as a memorandum and consistency check.',
    teachingTakeaway:
      'Mill radicalizes empiricism into logic itself: general laws summarize observed particular sequences rather than supplying independent deductive engines of new knowledge.',
    distractorAnalysis: {
      0: {
        trapName: 'Formal Invalidity Misreading',
        whyTempting: 'Calling syllogisms "question-begging" sounds like declaring them logically invalid.',
        refutation: 'Mill accepts syllogisms as formally valid; his critique is *epistemic*—concerning whether they generate *new* knowledge beyond their premises.',
      },
      1: {
        trapName: 'Rationalist Innatism Inversion',
        whyTempting: 'Major premises look like universal rational truths.',
        refutation: 'Mill was a fierce anti-innatist empiricist who grounded even mathematics and logic in inductive experience.',
      },
      3: {
        trapName: 'Anti-Inductive Reversal',
        whyTempting: 'Hume questioned inductive justification.',
        refutation: 'Mill devotes Book III of A System of Logic to systematizing causal induction via his Five Methods (Canons).',
      },
    },
  },
  {
    id: 'schools-q90',
    number: 90,
    tier: 'Expert',
    subfield: 'idealism-critique',
    topic: 'German Idealism: Fichte’s Tathandlung & Aufforderung',
    sourceAnchor: 'J.G. Fichte, Wissenschaftslehre (1794), §1; Foundations of Natural Right (1796), §3',
    stem: 'In Fichte’s Jena philosophy, how do his concepts of "Tathandlung" (Fact-Act) and "Aufforderung" (summons) prevent his self-positing "I" from collapsing into egoistic solipsism?',
    options: [
      'Tathandlung proves an unconscious material brain generates the ego, while Aufforderung describes gravitational attraction',
      'Tathandlung is a passive sensory impression from Locke’s outer world, while Aufforderung is divine revelation in scripture',
      'Fichte defines the "I" as an individual empirical ego who creates physical stars and mountains through solitary daydreaming',
      'The first principle is active self-positing activity (Tathandlung) rather than a static object (Tatsache), and finite self-consciousness can awaken to free agency only through a free summons (Aufforderung) from another rational subject',
    ],
    correctIndex: 3,
    correctExplanation:
      'Against Reinhold’s attempt to ground philosophy in a static fact of consciousness (Tatsache), Fichte begins with the pure self-reverting activity of subjectivity (Tathandlung: "the I posits itself"); crucially, in Foundations of Natural Right (§3), he demonstrates that an actual finite rational self cannot recognize its own freedom unless another free intelligence issues an Aufforderung (ethical/educational summons) inviting free response rather than forcing mechanical causality.',
    teachingTakeaway:
      'Fichte’s notorious "I" is neither a solipsistic private ego nor a world-creator by whim: finite selfhood is inherently intersubjective, awakened only by another free subject.',
    distractorAnalysis: {
      0: {
        trapName: 'Naturalistic Reduction Trap',
        whyTempting: 'Dogmatism explains consciousness by material causes.',
        refutation: 'Fichte sharply contrasts Idealism (starting from free self-activity) with Dogmatism (reducing free agency to mechanical things).',
      },
      1: {
        trapName: 'Lockean-Theological Hybrid',
        whyTempting: 'Fichte later wrote on religion and addressed Kant’s legacy.',
        refutation: 'Tathandlung explicitly opposes passive empirical reception, and Aufforderung is a transcendental condition of interpersonal right and education.',
      },
      2: {
        trapName: 'Solipsistic Caricature Trap',
        whyTempting: 'Even contemporaries mocked "the I posits the Not-I" as subjective ego-megalomania.',
        refutation: 'Fichte distinguishes the absolute structure of subjectivity from individual finite selves and proves intersubjectivity is necessary for self-consciousness.',
      },
    },
  },
  {
    id: 'schools-q91',
    number: 91,
    tier: 'Expert',
    subfield: 'idealism-critique',
    topic: 'British Idealism: Bradley’s Regress of Relations',
    sourceAnchor: 'F.H. Bradley, Appearance and Reality (1893), Ch. III ("Relation and Quality")',
    stem: 'In Appearance and Reality (Ch. III), how does F.H. Bradley deploy his famous "regress of relations" to defend Absolute Idealism against pluralistic realism?',
    options: [
      'He argues that physical objects are identical to their mathematical coordinates in Newtonian space',
      'He argues that if a relation R is treated as an independent entity linking terms A and B externally, R itself requires a further relation R′ to bind it to A and B ad infinitum—proving relational thought belongs to mere appearance',
      'He demonstrates that all linguistic predicates are meaningless emotive exclamations without logical structure',
      'He asserts that external relations exist independently as Platonic Forms completely detached from any finite terms',
    ],
    correctIndex: 1,
    correctExplanation:
      'Bradley targets pluralist common sense: if qualities A and B are genuinely distinct and external relation R connects them, then R is either nothing to A (leaving them unrelated) or a third real thing requiring a new link R′ between A and R, generating an infinite vicious regress; therefore relational discursive intellect gives only "appearance," pointing to a non-relational holistic Absolute.',
    teachingTakeaway:
      'Bradley’s Regress spurred Bertrand Russell and G.E. Moore to revolt against British Idealism by asserting external relations as primitive logical facts.',
    distractorAnalysis: {
      0: {
        trapName: 'Newtonian Coordinate Trap',
        whyTempting: 'Spatial relations are prominent in Chapter IV.',
        refutation: 'Bradley subjects space, time, causation, and self alike to his relational regress critique as mere appearances.',
      },
      2: {
        trapName: 'Positivist Emotivism Anachronism',
        whyTempting: 'Both Bradley and Ayer attack naive metaphysics.',
        refutation: 'Bradley defends speculative metaphysics of the Absolute, never reducing propositions to emotive noises.',
      },
      3: {
        trapName: 'Russellian Inversion',
        whyTempting: 'Early Russell defended subsistent external relations.',
        refutation: 'Asserting external relations as independent entities is the exact pluralist thesis Bradley’s regress tries to demolish.',
      },
    },
  },
  {
    id: 'schools-q92',
    number: 92,
    tier: 'Expert',
    subfield: 'pragmatism-positivism',
    topic: 'Logical Positivism: Carnap’s Elimination of Metaphysics',
    sourceAnchor: 'Rudolf Carnap, "The Elimination of Metaphysics Through Logical Analysis of Language" (Erkenntnis 2, 1932)',
    stem: 'Why does Rudolf Carnap diagnose Heidegger’s sentence "The Nothing itself nothings" (Das Nichts selbst nichtet) as a pseudo-statement (Scheinsatz) rather than a false empirical claim?',
    options: [
      'Because Heidegger violates logical syntax by treating the negative existential quantifier ("nothing") as if it were a grammatical proper noun denoting a mysterious object, producing syntactic nonsense',
      'Because Carnap verified empirically in Vienna laboratories that nothingness moves too slowly to be measured',
      'Because German grammar lacks any valid word corresponding to existential negation',
      'Because Carnap agrees with Heidegger’s ontology of Angst while rejecting only Heidegger’s literary metaphor style',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his 1932 Erkenntnis paper, Carnap distinguishes empirical falsehoods (meaningful but false) from metaphysical pseudo-statements formed either from meaningless words or logical-syntactical violations: in symbolic logic, "nothing is outside" expresses universal negation (¬∃x Outside(x)), so turning "nothing" into a substantive subject that performs an action ("nothings") produces a grammatically disguised non-proposition.',
    teachingTakeaway:
      'Carnap treats metaphysics not as mistaken science or poetic heresy, but as a confusion of surface natural-language grammar with logical syntax—expressing an "attitude toward life" without cognitive truth-value.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Falsity Confusion',
        whyTempting: 'People assume positivists claim metaphysical propositions are empirically false.',
        refutation: 'Carnap insists pseudo-statements are *neither true nor false*—they fail the prior syntactic and semantic conditions required to make a truth-claim at all.',
      },
      2: {
        trapName: 'Linguistic Nationalism Trap',
        whyTempting: 'Carnap analyzes a German sentence from "What Is Metaphysics?".',
        refutation: 'Carnap’s critique applies equally to English, Latin, or Greek metaphysical noun-substantivizations of logical operators.',
      },
      3: {
        trapName: 'Hidden Agreement Trap',
        whyTempting: 'Carnap grants metaphysics expresses a "Lebensgefühl" (attitude toward life) like music.',
        refutation: 'Calling metaphysics inferior music ("musicians without musical ability") rejects Heidegger’s philosophical claims completely rather than endorsing them.',
      },
    },
  },
  {
    id: 'schools-q93',
    number: 93,
    tier: 'Expert',
    subfield: 'existentialism',
    topic: 'Existentialism: Beauvoir on Immanence vs. Transcendence',
    sourceAnchor: 'Simone de Beauvoir, The Second Sex (1949), Introduction & Vol. II Part I',
    stem: 'How does Simone de Beauvoir adapt Sartrean ontology in The Second Sex using the pair "immanence" and "transcendence"?',
    options: [
      'She argues women possess an innate biological essence suited to immanence while men possess an innate essence suited to transcendence',
      'She calls domestic maintenance "transcendence" because repetitive housework guarantees eternal biological survival of the species',
      'She claims absolute liberation requires humans to shed physical bodies completely and become pure Cartesian thoughts',
      'She argues patriarchal institutions systematically confine women to repetitive, static maintenance ("immanence") while reserving open world-shaping projects ("transcendence") for men—turning oppression into a structural mutilation of freedom',
    ],
    correctIndex: 3,
    correctExplanation:
      'While every human consciousness ontologically unites facticity and transcendence, Beauvoir explains in the Introduction to The Second Sex that concrete patriarchal laws, myths, and domestic division of labor force women back into cycles of mere repetition and maintenance (immanence), denying them equal institutional horizons to project creative freedom into the open future (transcendence).',
    teachingTakeaway:
      'Beauvoir transforms existentialism from abstract individual freedom into material feminist critique: freedom can be concretely stifled or "mutilated" when social structures lock half of humanity in immanence.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Essentialism Trap',
        whyTempting: 'Traditionalists equated female reproductive biology with domestic destiny.',
        refutation: 'Beauvoir emphatically rejects any biological destiny fixing gender hierarchy, attributing woman’s confinement in immanence to social and historical production.',
      },
      1: {
        trapName: 'Term Inversion Trap',
        whyTempting: 'Species survival is often praised as noble.',
        refutation: 'In Beauvoir’s technical lexicon, repetitive maintenance of life without new creation defines *immanence*, whereas creative risk and world-building define *transcendence*.',
      },
      2: {
        trapName: 'Anti-Embodiment Trap',
        whyTempting: 'Beauvoir vividly describes bodily burdens like painful pregnancy and menstruation in patriarchal contexts.',
        refutation: 'Drawing on Merleau-Ponty, Beauvoir treats the lived body as our very grasp on the world—seeking liberated embodied reciprocity, never disembodied minds.',
      },
    },
  },
  {
    id: 'schools-q94',
    number: 94,
    tier: 'Expert',
    subfield: 'existentialism',
    topic: 'Existentialism: Camus on the Absurd & Philosophical Suicide',
    sourceAnchor: 'Albert Camus, The Myth of Sisyphus (1942), "An Absurd Reasoning"',
    stem: 'In The Myth of Sisyphus, why does Albert Camus charge thinkers like Kierkegaard, Chestov, and Husserl with "philosophical suicide"?',
    options: [
      'Because they advocated literal self-destruction as the sole noble response to cosmic meaninglessness',
      'Because they denied that human beings possess any natural desire for rational clarity or unity',
      'Because after lucidly diagnosing the Absurd clash between human longing for meaning and a silent world, they leap into transcendent illusions (divine paradox or eternal essences) that erase one pole of the Absurd',
      'Because they collapsed philosophy into pure empirical physics without addressing human mortality',
    ],
    correctIndex: 2,
    correctExplanation:
      'For Camus, the Absurd resides neither in the universe alone nor in the human mind alone, but strictly in their confrontation ("this divorce between the mind that desires and the world that disappoints"). Leaping into Kierkegaard’s absurd Christian faith or Husserl’s timeless essences resolves the tension prematurely ("philosophical suicide"), whereas lucid revolt sustains the tension without false consolation.',
    teachingTakeaway:
      'Camus’s Absurd is a *relational* impasse requiring two poles—lucid human longing and an indifferent world—so erasing either pole betrays absurd lucidity.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Suicide Conflation',
        whyTempting: 'The book opens famously by calling suicide the "one truly serious philosophical problem."',
        refutation: 'Camus argues rigorously *against* literal suicide as capitulating to the Absurd; "philosophical suicide" specifically names intellectual leaps of faith that evade absurd lucidity.',
      },
      1: {
        trapName: 'Nihilistic Indifference Trap',
        whyTempting: 'Absurdism rejects ultimate cosmic purpose.',
        refutation: 'Camus emphasizes our irrepressible "nostalgia for unity" and clarity—without that longing, the Absurd could not even arise.',
      },
      3: {
        trapName: 'Scientistic Assimilation Trap',
        whyTempting: 'Camus expresses skepticism about grand metaphysical systems.',
        refutation: 'Kierkegaard, Chestov, and Husserl are existential/phenomenological thinkers focused deeply on meaning and existence, not naive physicalists.',
      },
    },
  },
  {
    id: 'schools-q95',
    number: 95,
    tier: 'Expert',
    subfield: 'structuralism-critical',
    topic: 'Post-Structuralism: Derrida on the Supplement in Rousseau',
    sourceAnchor: 'Jacques Derrida, Of Grammatology (1967), Part II, Ch. 2 ("...That Dangerous Supplement...")',
    stem: 'In Of Grammatology, what double logic does Derrida uncover in Jean-Jacques Rousseau’s complaint that writing is merely a "dangerous supplement" to natural spoken presence?',
    options: [
      'Rousseau successfully proves that unmediated natural speech requires no external signs whatsoever',
      'A supplement both adds onto a supposedly complete natural origin and substitutes for an inner lack—exposing that the "pure origin" already depended on supplementation from the start',
      'Derrida defends Rousseau’s moral condemnation of writing as an unnatural corruption of authentic politics',
      'Derrida argues printing presses physically destroyed all pre-modern oral poetry across Europe',
    ],
    correctIndex: 1,
    correctExplanation:
      'Reading Rousseau’s Confessions and Essay on the Origin of Languages, Derrida exploits the French double meaning of supplément ("addition" and "replacement"): Rousseau treats writing and imagination as secondary corrupting extras added to self-present nature, yet admits in the same texts that speech and presence fail without them—revealing a chain of "originary supplementarity" with no pure unmediated ground.',
    teachingTakeaway:
      'Derrida’s reading does not mock Rousseau from outside; it reads Rousseau’s own metaphors closely to show the text deconstructs its own nostalgia for pure origin.',
    distractorAnalysis: {
      0: {
        trapName: 'Logocentric Endorsement Trap',
        whyTempting: 'Rousseau explicitly tries to argue speech is primary and natural.',
        refutation: 'Derrida demonstrates why Rousseau’s own arguments contradict that claim and reveal absence/mediation already inside speech.',
      },
      2: {
        trapName: 'Rousseauian Assimilation Trap',
        whyTempting: 'Derrida spends hundreds of pages sympathetically unpacking Rousseau.',
        refutation: 'Deconstruction subverts Rousseau’s binary hierarchy (nature/speech over culture/writing) rather than endorsing his condemnation of writing.',
      },
      3: {
        trapName: 'Media History Literalism',
        whyTempting: 'Historical literacy studies trace print displacing oral culture.',
        refutation: 'Derrida is analyzing the metaphysics of presence and sign-structure, not writing an empirical media history of printing.',
      },
    },
  },
  {
    id: 'schools-q96',
    number: 96,
    tier: 'Expert',
    subfield: 'structuralism-critical',
    topic: 'Critical Theory: Horkheimer’s Traditional vs. Critical Theory',
    sourceAnchor: 'Max Horkheimer, "Traditional and Critical Theory" (Zeitschrift für Sozialforschung, 1937)',
    stem: 'In his programmatic 1937 manifesto, how does Max Horkheimer distinguish "Critical Theory" from "Traditional Theory" (spanning Descartes through logical positivism)?',
    options: [
      'Traditional Theory examines economic class dynamics, whereas Critical Theory calculates pure mathematical physics axioms',
      'Critical Theory rejects all empirical social science and historical facts in favor of solitary poetic intuition',
      'Traditional Theory accepts existing capitalism uncritically unless proved mathematically inconsistent, whereas Critical Theory abandons all standards of rational critique',
      'Traditional Theory treats theory as neutral deductive mirroring detached from social labor, whereas Critical Theory reflects on its own historical situatedness to emancipate humans from domination',
    ],
    correctIndex: 3,
    correctExplanation:
      'Horkheimer shows that Traditional Theory—modelled on Descartes’s Discourse and modern positivism—takes the social division of labor for granted, storing neutral "facts" as mere instruments inside the status quo; Critical Theory recognizes that both perceived facts and theorists’ concepts are historically mediated by social praxis and aims reflexively at human emancipation.',
    teachingTakeaway:
      'Frankfurt School Critical Theory differs from orthodox positivism not by rejecting empirical rigor, but by refusing to pretend inquiry stands outside history and power.',
    distractorAnalysis: {
      0: {
        trapName: 'Role Reversal Trap',
        whyTempting: 'Both terms describe scientific-philosophical paradigms.',
        refutation: 'Mathematical-deductive detachment characterizes Traditional Theory; historical/economic reflexivity characterizes Critical Theory.',
      },
      1: {
        trapName: 'Anti-Empirical Caricature',
        whyTempting: 'Critical theorists fiercely criticized naive positivism.',
        refutation: 'Horkheimer directed the Institute for Social Research using interdisciplinary empirical surveys alongside Hegelian-Marxian philosophy.',
      },
      2: {
        trapName: 'Irrationalist Misreading',
        whyTempting: 'Critics sometimes confuse Critical Theory with relativistic skepticism.',
        refutation: 'Horkheimer grounds Critical Theory explicitly in Enlightenment reason’s unrealized promise of rational self-determination.',
      },
    },
  },
  {
    id: 'schools-q97',
    number: 97,
    tier: 'Expert',
    subfield: 'structuralism-critical',
    topic: 'Critical Theory: Habermas’s Three Validity Claims',
    sourceAnchor: 'Jürgen Habermas, The Theory of Communicative Action (1981), Vol. 1, Ch. I & III',
    stem: 'According to Jürgen Habermas, what three distinct, criticizable validity claims does a speaker implicitly raise in every communicative speech act aimed at mutual understanding?',
    options: [
      'Propositional truth (about the objective world), normative rightness (about the shared social world), and expressive truthfulness/sincerity (about the speaker’s subjective world)',
      'Empirical verification, emotional applause, and economic profitability within free markets',
      'Syntactic grammar, etymological purity, and sovereign legal force backed by police',
      'Aesthetic sublimity, religious orthodoxy, and logical tautology immune to intersubjective challenge',
    ],
    correctIndex: 0,
    correctExplanation:
      'Distinguishing communicative action (reaching uncoerced agreement) from strategic action (manipulating others for success), Habermas analyzes how ordinary speech connects to three worlds via three redeemable validity claims: truth (objective facts), rightness (legitimate interpersonal norms), and sincerity/truthfulness (authentic inner intention).',
    teachingTakeaway:
      'Habermas rescues Critical Theory from Horkheimer and Adorno’s bleak impasse by locating emancipatory reason inside the pragmatic presuppositions of everyday dialogue.',
    distractorAnalysis: {
      1: {
        trapName: 'Strategic Market Reduction',
        whyTempting: 'Habermas analyzes market systems in Volume 2.',
        refutation: 'Profitability and strategic manipulation belong to instrumental/systemic rationality, which Habermas sharply opposes to communicative validity.',
      },
      2: {
        trapName: 'Sovereign Legalism Trap',
        whyTempting: 'Normative rightness relates to law and social order.',
        refutation: 'Communicative validity rests on the "unforced force of the better argument," never coercive force.',
      },
      3: {
        trapName: 'Dogmatic Immunity Trap',
        whyTempting: 'Some traditions treat foundational claims as beyond question.',
        refutation: 'Habermas stresses that all three validity claims are inherently fallible and open to rational critique and redemption in discourse.',
      },
    },
  },
  {
    id: 'schools-q98',
    number: 98,
    tier: 'Expert',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Tanabe’s Philosophy as Metanoetics (Zangedō)',
    sourceAnchor: 'Tanabe Hajime, Philosophy as Metanoetics (Zangedō toshite no tetsugaku, 1946), Preface & Ch. 1',
    stem: 'In Philosophy as Metanoetics (1946), why does Tanabe Hajime abandon Kantian autonomous critique (self-power / jiriki) in favor of "metanoetics" (zangedō / tariki)?',
    options: [
      'Because he concluded postwar science had solved all existential guilt automatically without philosophical reflection',
      'Because he advocated returning blindly to unreflective medieval dogmas prior to modern philosophy',
      'Because historical catastrophe and reason’s own antinomies shatter the autonomous ego—turning reason’s self-surrender ("repentance") into resurrection through Other-Power (tariki) of Absolute Nothingness',
      'Because he embraced Sartre’s thesis that autonomous human freedom invents all moral values solely by self-effort',
    ],
    correctIndex: 2,
    correctExplanation:
      'Wracked by moral failure during Japan’s wartime militarism and the collapse of self-reliant rationalism, Tanabe draws on Shinran’s Pure Land Buddhism (tariki / Other-Power) and Kantian antinomies: when autonomous reason (jiriki) breaks down on its own contradictions and guilt, its radical repentance (zange) triggers an "Absolute Critique" wherein Absolute Nothingness mediates and resurrects the shattered self.',
    teachingTakeaway:
      'Tanabe’s Metanoetics is a "philosophy that is not a philosophy"—reason’s humility in discovering that true transformation arises through absolute self-surrender (tariki) rather than egoistic mastery.',
    distractorAnalysis: {
      0: {
        trapName: 'Scientistic Optimism Trap',
        whyTempting: 'Postwar rebuilding emphasized technological recovery.',
        refutation: 'Tanabe writes out of profound existential and historical crisis, seeing technical reason as unable to heal human radical evil.',
      },
      1: {
        trapName: 'Anti-Philosophical Fideism Trap',
        whyTempting: 'Drawing on Shinran’s Pure Land faith looks like abandoning philosophy for theology.',
        refutation: 'Tanabe explicitly preserves philosophical critique by pushing Kantian self-critique past itself into "Absolute Critique" (reason dying and reviving conceptually).',
      },
      3: {
        trapName: 'Jiriki Voluntarism Trap',
        whyTempting: 'Existentialism stresses radical self-responsibility.',
        refutation: 'Tanabe explicitly critiques self-asserting autonomous agency (jiriki) as incapable of overcoming its own hubris without tariki.',
      },
    },
  },
  {
    id: 'schools-q99',
    number: 99,
    tier: 'Expert',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Nishitani from Nihility to Śūnyatā',
    sourceAnchor: 'Nishitani Keiji, Religion and Nothingness (1961), Ch. 1–3',
    stem: 'In Religion and Nothingness, why does Nishitani Keiji regard modern Western nihilism ("nihility" / kyomu in Nietzsche and Sartre) as an incomplete threshold rather than true Emptiness (Śūnyatā)?',
    options: [
      'Because Western nihilists still cling to conventional Christian dogma rather than questioning traditional metaphysics',
      'Because nihility remains a relative nothingness tethered negatively to ego-consciousness (an abyss *faced by* a subject), whereas breaking through to Śūnyatā empties both the abyss and the clinging self',
      'Because Nishitani denies human mortality or existential despair ever arise in genuine philosophical inquiry',
      'Because Śūnyatā means returning to naive unreflective realism that never questions ordinary ego-attachments',
    ],
    correctIndex: 1,
    correctExplanation:
      'Nishitani traces a three-field spiritual conversion: (1) everyday consciousness/reason split into subject and object; (2) the field of nihility (kyomu), where the Great Doubt and modern nihilism expose everything as meaningless void—yet still stood over against an observing subject ("my" freedom or will); (3) the breakthrough to Śūnyatā (Emptiness), which empties nihility itself so ordinary things shine forth in their own non-substantial "suchness."',
    teachingTakeaway:
      'For Nishitani, nihilism is only defeated *from within* by pushing emptiness all the way through—until emptiness itself is emptied into concrete everyday affirmation.',
    distractorAnalysis: {
      0: {
        trapName: 'Traditionalist Misreading',
        whyTempting: 'Nishitani engages Christian mysticism deeply.',
        refutation: 'Nishitani explicitly praises Nietzsche and Sartre for courageously shattering conventional metaphysics and uncovering the abyss of nihility.',
      },
      2: {
        trapName: 'Optimistic Bypass Trap',
        whyTempting: 'Emptiness sounds peaceful.',
        refutation: 'Nishitani insists one can only reach Śūnyatā by passing *through* the existential crisis of the "Great Doubt" and encounter with death.',
      },
      3: {
        trapName: 'Pre-Reflective Regression Trap',
        whyTempting: 'In Zen, mountains return to being mountains at the end.',
        refutation: 'Returning to everyday things on the field of Śūnyatā occurs after the double negation of ego and nihility, fundamentally transformed from naive realism.',
      },
    },
  },
  {
    id: 'schools-q100',
    number: 100,
    tier: 'Expert',
    subfield: 'kyoto-comparative',
    topic: 'Comparative Philosophy: Stoic Citadel vs. Kyoto Non-Duality',
    sourceAnchor: 'Epictetus, Discourses I.1 & Enchiridion 1; Nishida Kitarō, Last Writings; Nishitani, Religion and Nothingness Ch. 3',
    stem: 'How does Kyoto School non-duality (basho / Śūnyatā) fundamentally differ from Stoic inner freedom (prohairesis / the "inner citadel") despite both aiming at equanimity amid impermanence?',
    options: [
      'Stoicism relies exclusively on irrational bodily desires, whereas Kyoto philosophy rejects meditation in favor of abstract logic',
      'Stoicism teaches humans to love external wealth unconditionally, whereas Kyoto philosophy mandates ascetic starvation',
      'Both schools defend an identical Cartesian ego-substance enduring permanently after biological death',
      'Stoicism secures freedom by fortifying a sovereign rational boundary separating inner assent from externals, whereas Kyoto non-duality dissolves the sovereign ego-fortress into self-emptying openness',
    ],
    correctIndex: 3,
    correctExplanation:
      'Stoicism wins invulnerability by drawing a bright fortress wall between prohairesis ("up to us") and all external indifferents ("not up to us"), grounded in a materialist cosmic Logos; by contrast, Nishida and Nishitani follow Mahāyāna non-duality (anatman / kenōsis), showing that clinging even to an autonomous "inner rational citadel" sustains subtle subject-object duality—true peace arises when the ego empties itself completely into the world.',
    teachingTakeaway:
      'Comparative diagnosis highlights a structural divergence: Stoic peace fortifies the rational self inside a providential cosmos, while Kyoto peace dissolves the self-other boundary altogether.',
    distractorAnalysis: {
      0: {
        trapName: 'School Inversion Trap',
        whyTempting: 'Both contrast reason, desire, and spiritual training.',
        refutation: 'Stoicism centers strict rationalism (prohairesis), and Kyoto philosophy draws deeply on Zen praxis alongside conceptual logic.',
      },
      1: {
        trapName: 'Asceticism Caricature',
        whyTempting: 'Stoics allow preferred indifferents and Buddhists warn against craving.',
        refutation: 'Stoics deny wealth is good, and Mahāyāna/Kyoto non-duality rejects extreme ascetic self-mortification in favor of awakened engagement.',
      },
      2: {
        trapName: 'Substantial Soul Projection',
        whyTempting: 'Both talk about enduring spiritual freedom.',
        refutation: 'Stoics hold individual soul-pneuma eventually dissolves back into cosmic fire, and Kyoto philosophy explicitly rejects any permanent substantial ego (anatman).',
      },
    },
  },

  // ============================================================================
  // SET III (Q101–Q150): TEXT-ANCHORED OBJECTIONS, CLASHES & SUBTLE TRAPS
  // Tiers: 10 Basic (Q101–110), 13 Intermediate (Q111–123),
  //        14 Advanced (Q124–137), 13 Expert (Q138–150)
  // ============================================================================

  // --- SET III: BASIC (Q101–Q110) ---
  {
    id: 'schools-q101',
    number: 101,
    tier: 'Basic',
    subfield: 'hellenistic-schools',
    topic: 'Cynicism: Kosmopolitēs vs. Polis Allegiance',
    sourceAnchor: 'Diogenes Laertius, Lives of Eminent Philosophers VI.63, VI.72',
    stem: 'When Diogenes of Sinope answered "Where are you from?" by declaring "I am a citizen of the cosmos" (kosmopolitēs), what stance was he expressing toward Greek city-state conventions?',
    options: [
      'A campaign to establish a unified world empire governed by Macedonian monarchs',
      'Devotion to civic patriotism and traditional aristocratic offices inside Athens',
      'A negative rejection of local civic borders, artificial class hierarchies, and parochial polis law (nomos) in favor of nature',
      'An Epicurean contract guaranteeing legal property rights across Mediterranean trading ports',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Diogenes Laertius VI.63 and VI.72, Diogenes coins kosmopolitēs primarily as a radical negation ("only true commonwealth is that which is as wide as the universe"), repudiating local citizenship, marriage laws, and hereditary pride as unnatural fictions—before later Stoics turned cosmopolitanism into a positive civic ideal.',
    teachingTakeaway:
      'Cynic cosmopolitanism begins as radical critique—denying that local polis prestige binds a free person—before Zeno and Marcus Aurelius construct positive Stoic world-citizenship.',
    distractorAnalysis: {
      0: {
        trapName: 'Imperialist Projection',
        whyTempting: 'Alexander the Great conquered across borders during Diogenes’s lifetime.',
        refutation: 'Diogenes famously told Alexander to "stand out of my sunlight," mocking political empire and royal glory.',
      },
      1: {
        trapName: 'Civic Loyalty Inversion',
        whyTempting: 'Plato and Aristotle rooted human flourishing inside the polis.',
        refutation: 'Diogenes was an exile from Sinope who systematically attacked Athenian patriotic snobbery.',
      },
      3: {
        trapName: 'Epicurean Contract Trap',
        whyTempting: 'Epicurus defines justice as a mutual pact not to harm or be harmed.',
        refutation: 'Epicureans avoided public citizenship ("live unnoticed"), whereas Diogenes confronted citizens directly in the marketplace.',
      },
    },
  },
  {
    id: 'schools-q102',
    number: 102,
    tier: 'Basic',
    subfield: 'hellenistic-schools',
    topic: 'Epicureanism vs. Cyrenaics: Katastematic & Kinetic Limits',
    sourceAnchor: 'Diogenes Laertius II.87–90, X.136–137; Epicurus, Principal Doctrines 3',
    stem: 'How does Epicurus’s view of the "limit" of pleasure clash directly with Aristippus and the Cyrenaic school?',
    options: [
      'Epicurus holds the removal of all pain marks the highest limit (katastematic pleasure), whereas Cyrenaics call painlessness a numb "state of a sleeper" and prize active sensory stimulation (kinetic pleasure)',
      'Cyrenaics insist only mental serenity counts as pleasure, whereas Epicurus urges maximizing violent physical thrills',
      'Both schools agree equally that bodily pain is indifferent to happiness as long as one remains virtuous',
      'Epicurus defines pleasure as political glory, while Cyrenaics treat pleasure as eternal mathematical contemplation',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Diogenes Laertius II.87–90 and X.136–137 (plus Principal Doctrine 3), Aristippus’s Cyrenaics argue pleasure is strictly a smooth kinetic motion and equate mere absence of pain with a corpse or sleeper; Epicurus reverses this, holding that once pain is removed (aponia / ataraxia), pleasure reaches its natural limit and can only be varied, not increased.',
    teachingTakeaway:
      'Knowing the Cyrenaic vs. Epicurean clash destroys the popular confusion that treats Epicurus as a seeker of endless sensual thrills.',
    distractorAnalysis: {
      1: {
        trapName: 'School Inversion Trap',
        whyTempting: 'Both schools are ancient hedonists.',
        refutation: 'This swaps their positions cleanly: Cyrenaics prioritize active bodily kinetic pleasure, while Epicurus prioritizes calm katastematic stability.',
      },
      2: {
        trapName: 'Stoic Intrusion Trap',
        whyTempting: 'Hellenistic ethics frequently debates pain.',
        refutation: 'Treating pain as indifferent to happiness is Stoic, not hedonist; both Epicureans and Cyrenaics agree pain is intrinsically bad.',
      },
      3: {
        trapName: 'Civic-Platonist Hybrid',
        whyTempting: 'Ancient schools debated fame vs contemplation.',
        refutation: 'Neither hedonistic school equates the telos with civic fame or Platonic mathematics.',
      },
    },
  },
  {
    id: 'schools-q103',
    number: 103,
    tier: 'Basic',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Locke on Molyneux’s Problem',
    sourceAnchor: 'John Locke, An Essay Concerning Human Understanding II.ix.8',
    stem: 'In Locke’s discussion of Molyneux’s Problem, why does Locke agree that a blind-from-birth person who suddenly gains sight could NOT immediately identify a cube versus a sphere by vision alone?',
    options: [
      'Because geometric shapes exist only as Berkeleyan tactile illusions that vanish once eyes open',
      'Because visual geometry is an innate rationalist axiom requiring years of formal deductive study',
      'Because eyes cannot perceive three-dimensional depth until Kantian categories awaken at puberty',
      'Because touch and sight supply distinct sensory ideas, and correlating a 2D shaded visual appearance with 3D tactile shape requires learned experiential association',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Essay II.ix.8, William Molyneux asks whether a man born blind who knows sphere and cube by touch could name them on first sight without touching them; Locke answers "No," arguing that visual experience initially presents flat arrays of light and color whose habitual connection to tactile solidity and corners must be learned through judgment and experience.',
    teachingTakeaway:
      'Molyneux’s Problem tests pure empiricism’s core claim: different sensory modalities do not automatically share pre-experiential geometric translation.',
    distractorAnalysis: {
      0: {
        trapName: 'Illusionist Misreading',
        whyTempting: 'Berkeley also answered "No" to Molyneux’s Problem.',
        refutation: 'Locke affirms real primary qualities (solidity, extension) in bodies—he denies only immediate unlearned visual-tactile cross-identification.',
      },
      1: {
        trapName: 'Leibnizian Answer Swap',
        whyTempting: 'Leibniz answered a qualified "Yes" in New Essays II.ix.8!',
        refutation: 'Leibniz argued shared rational geometry lets the mind deduce which has corners; Locke answered "No" precisely because he rejected innate geometric bridges.',
      },
      2: {
        trapName: 'Kantian Developmental Myth',
        whyTempting: 'Spatial perception involves Kantian intuition.',
        refutation: 'Locke treats visual depth association as learned perceptual judgment from experience, not delayed maturation of Kantian categories.',
      },
    },
  },
  {
    id: 'schools-q104',
    number: 104,
    tier: 'Basic',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Berkeley’s Master Argument',
    sourceAnchor: 'George Berkeley, Principles of Human Knowledge §23; Three Dialogues, First Dialogue',
    stem: 'What paradox does George Berkeley’s "Master Argument" confront his opponent with when challenging them to conceive an unperceived tree in a solitary park?',
    options: [
      'Trees lack visual color at night when human retinas receive zero photons',
      'In the very act of conceiving an "unperceived" tree, you yourself are perceiving or framing it in your mind—making an unconceived object impossible to conceive',
      'Physical trees actually possess hidden souls capable of perceiving their own leaves',
      'Language lacks any word capable of referring to objects located outside buildings',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Principles §23 and the First Dialogue, Berkeley stakes his whole case on a mental experiment: try to conceive a house or tree existing totally independently of any mind; you immediately realize that while picturing it, you are conceiving it—so "an idea or thing existing unthought of" looks like a direct contradiction.',
    teachingTakeaway:
      'Later realists accuse the Master Argument of confusing the *act* of conceiving (which requires a mind) with the *content* conceived (which need not include being conceived).',
    distractorAnalysis: {
      0: {
        trapName: 'Darkness Optics Trap',
        whyTempting: 'Color perception depends on light.',
        refutation: 'Berkeley’s argument works even in bright noon light—it is conceptual/epistemic rather than optical.',
      },
      2: {
        trapName: 'Panpsychist Attribution',
        whyTempting: 'Leibniz attributed low-level perception to all monads.',
        refutation: 'Berkeley insists trees and stones are purely passive "unthinking things" incapable of perceiving.',
      },
      3: {
        trapName: 'Semantic Limitation Trap',
        whyTempting: 'Berkeley criticizes abstract general nouns.',
        refutation: 'Berkeley argues the impossibility lies in conceiving existence apart from any mind whatsoever, not in architectural vocabulary.',
      },
    },
  },
  {
    id: 'schools-q105',
    number: 105,
    tier: 'Basic',
    subfield: 'idealism-critique',
    topic: 'Hegelian Idealism: Empty Formalism Critique of Kant (Moralität vs. Sittlichkeit)',
    sourceAnchor: 'G.W.F. Hegel, Elements of the Philosophy of Right (1820), §§135–145',
    stem: 'In Elements of the Philosophy of Right (§§135–145), what is Hegel’s primary objection to Kantian abstract morality (Moralität) prior to concrete ethical life (Sittlichkeit)?',
    options: [
      'Kant’s Universal Law test is an empty formalism: almost any maxim can avoid strict logical self-contradiction unless concrete social institutions like property or family are already presupposed',
      'Kant relies excessively on sensory bodily emotions rather than pure universal practical reason',
      'Kant’s ethics encourages citizens to obey local customs blindly without consulting conscience',
      'Hegel argues moral obligations are meaningless illusions invented by feudal lords to restrain workers',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Philosophy of Right §135, Hegel praises Kant for elevating autonomy, yet argues pure non-contradiction produces zero concrete duties on its own: "no property" contains no logical contradiction unless one already presupposes the social institution of property—showing abstract Moralität must be grounded in shared institutional Sittlichkeit (family, civil society, state).',
    teachingTakeaway:
      'Hegel does not discard individual conscience (Moralität); he argues conscience turns arbitrary or empty unless embedded within concrete social practices (Sittlichkeit).',
    distractorAnalysis: {
      1: {
        trapName: 'Empiricist Misattribution',
        whyTempting: 'Hume grounded ethics in sentiment.',
        refutation: 'Kant rigorously excluded empirical inclination from moral worth—which is precisely why Hegel finds Kant’s pure formal reason too abstract.',
      },
      2: {
        trapName: 'Conventionalist Reversal',
        whyTempting: 'Sittlichkeit involves concrete social institutions.',
        refutation: 'It is Kant who demanded abstract universal critique independent of custom, not uncritical conformity.',
      },
      3: {
        trapName: 'Cynical Ideology Trap',
        whyTempting: 'Later Marxists critiqued bourgeois morality as class ideology.',
        refutation: 'Hegel treats ethical life (Sittlichkeit) positively as the actualization of human freedom, not a feudal trick.',
      },
    },
  },
  {
    id: 'schools-q106',
    number: 106,
    tier: 'Basic',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: James’s Radical Empiricism ("Pure Experience")',
    sourceAnchor: 'William James, Essays in Radical Empiricism (1912), "Does ‘Consciousness’ Exist?" (1904)',
    stem: 'In "Does ‘Consciousness’ Exist?" and his Essays in Radical Empiricism, how does William James dissolve the traditional Cartesian split between "inner mind" and "outer physical object"?',
    options: [
      'By declaring consciousness is an illusion and reducing all lived experience strictly to unfeeling physical atoms',
      'By arguing physical objects are hallucinations conjured inside an immaterial soul substance',
      'By treating reality as one neutral primal flux ("pure experience"), where the same room functions as "physical object" or "mental thought" depending solely on which relational context we sort it into',
      'By reviving Kant’s unknowable thing-in-itself as the hidden cause behind both consciousness and matter',
    ],
    correctIndex: 2,
    correctExplanation:
      'James denies "consciousness" as an ethereal container-entity while emphatically affirming lived experiencing: one undivided "pure experience" (like seeing a painted room) serves simultaneously in two functional biographies—taken with architectural materials it counts as physical reality, taken with personal memories and emotions it counts as subjective thought.',
    teachingTakeaway:
      'James’s Radical Empiricism ("relations themselves are directly experienced") anticipates neutral monism while inspiring Nishida Kitarō’s concept of junsui keiken.',
    distractorAnalysis: {
      0: {
        trapName: 'Eliminative Materialism Trap',
        whyTempting: 'Asking "Does ‘Consciousness’ Exist?" sounds like eliminativism.',
        refutation: 'James explicitly clarifies he denies consciousness only as an *entity/stuff*, affirming thoughts and experiential relations as utterly real.',
      },
      1: {
        trapName: 'Subjective Idealist Trap',
        whyTempting: 'Radical empiricism sounds close to Berkeley.',
        refutation: 'James insists pure experience is neutral—neither exclusively mental nor exclusively material until sorted functionally.',
      },
      3: {
        trapName: 'Kantian Dualism Trap',
        whyTempting: 'Kant mediated rationalism and empiricism.',
        refutation: 'Radical empiricism rejects any non-experienced transcendent entities or unknowable noumena beyond experience.',
      },
    },
  },
  {
    id: 'schools-q107',
    number: 107,
    tier: 'Basic',
    subfield: 'pragmatism-positivism',
    topic: 'Neopragmatism: Rorty’s Mirror of Nature Critique',
    sourceAnchor: 'Richard Rorty, Philosophy and the Mirror of Nature (1979), Ch. 1 & Ch. 7',
    stem: 'In Philosophy and the Mirror of Nature, why does Richard Rorty urge philosophers to abandon the metaphor of mind as a "Mirror of Nature"?',
    options: [
      'Because modern cameras and microscopes mirror physical nature far more accurately than human philosophers can',
      'Because treating knowledge as passive accurate representation inside a "glassy essence" breeds insoluble skepticism and wrongly installs philosophy as cultural tribunal over all inquiry',
      'Because Rorty thinks natural science should be replaced entirely by literary novels and medieval theology',
      'Because Descartes proved that clear and distinct innate mirrors already match God’s objective reality infallibly',
    ],
    correctIndex: 1,
    correctExplanation:
      'Tracing the ocular "mirror" metaphor from Plato and Descartes through Kant and analytic epistemology, Rorty argues that conceiving truth as exact mental copying of non-linguistic reality generates foundationalist illusions; replacing epistemology with "hermeneutics" and conversation treats justification as a social practice among peers rather than polishing a metaphysical mirror.',
    teachingTakeaway:
      'Rorty shifts philosophy from an adjudicating tribunal claiming timeless foundations ("epistemology") to an edifying voice in ongoing cultural conversation.',
    distractorAnalysis: {
      0: {
        trapName: 'Technological Literalism Trap',
        whyTempting: 'Optical devices appear in metaphors of perception.',
        refutation: 'Rorty critiques representationalist epistemology conceptually, not human optical precision compared to lenses.',
      },
      2: {
        trapName: 'Anti-Science Caricature',
        whyTempting: 'Rorty champions literature and calls physics one vocabulary among others.',
        refutation: 'Rorty deeply respects physics for prediction and control; he denies only that scientific success proves reality speaks in one privileged metaphysical vocabulary.',
      },
      3: {
        trapName: 'Cartesian Endorsement Trap',
        whyTempting: 'Descartes is a central hero-antagonist of the book.',
        refutation: 'Rorty diagnoses Descartes’s invention of the inner "mind" as the primary source of the Mirror metaphor he seeks to dismantle.',
      },
    },
  },
  {
    id: 'schools-q108',
    number: 108,
    tier: 'Basic',
    subfield: 'existentialism',
    topic: 'Existentialism: Nietzsche on Noble vs. Slave Morality',
    sourceAnchor: 'Friedrich Nietzsche, On the Genealogy of Morality (1887), First Essay §§2–10',
    stem: 'In the First Essay of On the Genealogy of Morality, what psychological reversal marks the "slave revolt in morality"?',
    options: [
      'Noble aristocrats freely donate their wealth out of utilitarian calculation to maximize general welfare',
      'Both noble and slave moralities originate identically in Kantian universal respect for rational dignity',
      'Powerless subjects spontaneously create triumphant heroic art without feeling envy toward rulers',
      'Driven by creative ressentiment, the oppressed brand the powerful as "evil" first and retroactively define their own weakness and obedience as "good"',
    ],
    correctIndex: 3,
    correctExplanation:
      'Nietzsche contrasts two value-creations: Master/Noble morality originates in overflowing self-affirmation ("I am good," therefore the timid/low is merely "bad" / contemptible); Slave morality needs an external hostile world first—fueled by ressentiment, it invents moralized "evil" to condemn strength and re-labels forced meekness as voluntary virtue ("good").',
    teachingTakeaway:
      'Nietzsche’s genealogy shows "good/bad" and "good/evil" are not neutral synonyms—they encode radically different psychological origins (affirmative vs. reactive).',
    distractorAnalysis: {
      0: {
        trapName: 'Utilitarian Genealogy Trap',
        whyTempting: 'Nietzsche opens Essay I by critiquing English "moral psychologists" (like Paul Rée and utilitarians).',
        refutation: 'Nietzsche mocks utilitarian claims that "good" originated from useful altruistic actions appreciated by recipients.',
      },
      1: {
        trapName: 'Kantian Universalism Trap',
        whyTempting: 'Traditional ethics presupposes one universal moral origin.',
        refutation: 'Nietzsche rejects single-origin morality explicitly in favor of historical conflict between distinct value systems.',
      },
      2: {
        trapName: 'Ressentiment Denial Trap',
        whyTempting: 'Nietzsche credits the slave revolt with making humanity "deep" and subtle.',
        refutation: 'Even though slave morality deepened human interiority, Nietzsche explicitly roots its birth in reactive envy and ressentiment.',
      },
    },
  },
  {
    id: 'schools-q109',
    number: 109,
    tier: 'Basic',
    subfield: 'structuralism-critical',
    topic: 'Post-Structuralism: Deleuze & Guattari’s Rhizome',
    sourceAnchor: 'Gilles Deleuze & Félix Guattari, A Thousand Plateaus (1980), Introduction ("Rhizome")',
    stem: 'In A Thousand Plateaus, why do Deleuze and Guattari contrast the "rhizome" with the classical "tree" (arborescent) model of thought?',
    options: [
      'A tree forces knowledge into vertical roots, central trunks, and binary branches, whereas a rhizome connects any point horizontally to any other without a central hierarchy or single origin',
      'Tree models foster chaotic political revolution, while rhizomes restore rigid authoritarian monarchies',
      'Rhizomes represent pure immaterial Platonic Forms detached from earthly biology and history',
      'Tree structures belong solely to postmodern art, whereas rhizomes describe medieval Aristotelian syllogisms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Deleuze and Guattari characterize dominant Western metaphysics, linguistics (Chomskyan deep-structure trees), and psychoanalysis as "arborescent"—anchored in single foundational roots and hierarchical binary splits; by contrast, a rhizome (like crabgrass, ginger, or burrows) features multiplicity, non-hierarchical entry points, and rupture-recovery lines of flight.',
    teachingTakeaway:
      'The rhizome offers an anti-foundationalist model of knowledge, politics, and identity built on lateral connections rather than top-down trunks or single roots.',
    distractorAnalysis: {
      1: {
        trapName: 'Political Polarity Reversal',
        whyTempting: 'Both terms organize social and conceptual networks.',
        refutation: 'Deleuze and Guattari explicitly tie arborescent logic to state control and hierarchical power, and rhizomes to nomadic subversion.',
      },
      2: {
        trapName: 'Platonist Inversion Trap',
        whyTempting: 'Philosophical models often invoke abstract forms.',
        refutation: 'Deleuze fiercely opposes transcendent Platonism in favor of radical immanence and concrete material assemblages.',
      },
      3: {
        trapName: 'Historical Era Inversion',
        whyTempting: 'Classical tree diagrams like Porphyry’s tree go back to antiquity.',
        refutation: 'Porphyry’s Aristotelian taxonomy is a classic arborescent system, whereas Deleuze and Guattari advance rhizomatics as a contemporary alternative.',
      },
    },
  },
  {
    id: 'schools-q110',
    number: 110,
    tier: 'Basic',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Why Zettai Mu Differs from Nihilism',
    sourceAnchor: 'Nishitani Keiji, Religion and Nothingness (1961), Ch. 2–3; Nishida Kitarō, "Basho"',
    stem: 'Why do Kyoto School philosophers insist that "Absolute Nothingness" (Zettai Mu) is NOT nihilistic despair or mere empty non-existence?',
    options: [
      'Because Zettai Mu affirms that eternal physical atoms survive unchanged forever beneath illusory minds',
      'Because Zettai Mu refers strictly to a transcendent anthropomorphic Creator deity governing heaven externally',
      'Because relative nothingness simply negates being into empty void, whereas Absolute Nothingness is the non-substantial, open ground enabling all concrete things to shine forth in interdependent affirmation',
      'Because Kyoto philosophers agree nothing matters morally and therefore endorse hedonistic escapism',
    ],
    correctIndex: 2,
    correctExplanation:
      'Translating Mahāyāna Śūnyatā ("emptiness") into dialogue with Western ontology, Kyoto thinkers stress that Absolute Nothingness (Zettai Mu) stands beyond the binary of "being vs. non-being": unlike nihilistic absence (relative nothingness), it is not a blank void destroying things, but the selfless open field allowing mountains, trees, and persons to exist dynamically without rigid ego-clinging.',
    teachingTakeaway:
      'Think of Absolute Nothingness not as "nothing exists," but as "no fixed self-sufficient substance"—an openness that makes real relational presence possible.',
    distractorAnalysis: {
      0: {
        trapName: 'Atomistic Eternalism Trap',
        whyTempting: 'Rejecting nihilism can sound like asserting indestructible material particles.',
        refutation: 'Mahāyāna and Kyoto thought reject eternal self-existent atoms (svabhāva) just as firmly as nihilism.',
      },
      1: {
        trapName: 'Theistic Creator Trap',
        whyTempting: 'Nishida and Nishitani borrow Christian mystics like Eckhart.',
        refutation: 'Nishitani specifically contrasts a reified supreme Being with the non-objectifiable "Godhead" or Śūnyatā beyond creator-creature dualism.',
      },
      3: {
        trapName: 'Ethical Indifference Trap',
        whyTempting: 'Western readers routinely conflate "nothingness" with moral nihilism.',
        refutation: 'For Nishida, Tanabe, and Nishitani, realizing Absolute Nothingness awakens active compassion (karuṇā) and ethical responsibility rather than apathy.',
      },
    },
  },
  // --- SET III: INTERMEDIATE (Q111–Q123) ---
  {
    id: 'schools-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: 'hellenistic-schools',
    topic: 'Hellenistic Clash: Stoic Providence vs. Epicurean Anti-Teleology',
    sourceAnchor: 'Cicero, De Natura Deorum I–II; Lucretius, De Rerum Natura V.156–234',
    stem: 'In Cicero’s De Natura Deorum (Books I–II), why do Epicureans attack the Stoic doctrine of cosmic providence (pronoia)?',
    options: [
      'Epicureans argue providence fails because Aristotle proved the cosmos was designed solely by an Unmoved Mover without atoms',
      'Epicureans object that a providential creator implies labor, anxiety, and cosmic flaws incompatible with divine bliss—explaining order instead via endless random atomic collisions',
      'Epicureans claim cosmic providence exists but applies strictly to Roman senators and never to Greek citizens',
      'Epicureans assert that the world has no physical structure whatsoever and exists only as a skeptical dream',
    ],
    correctIndex: 1,
    correctExplanation:
      'In De Natura Deorum Book I (and Lucretius DRN V), the Epicurean Velleius mocks Stoic teleology on two grounds: (1) burdening blissful gods with administrative labor and care destroys divine ataraxia, and (2) the vast wastelands, deserts, diseases, and predators on Earth testify against benevolent design—whereas infinite time plus colliding atoms naturally produce temporary stable worlds.',
    teachingTakeaway:
      'The Stoic-Epicurean physics clash directly determines ethics: Stoics ground calm in trusting rational cosmic providence, while Epicureans win calm by expelling divine interference altogether.',
    distractorAnalysis: {
      0: {
        trapName: 'Peripatetic Hybrid Trap',
        whyTempting: 'Aristotle also opposed atomism and defended cosmic teleology.',
        refutation: 'Epicureans reject Aristotelian teleology and unmoved movers as completely as Stoic providence.',
      },
      2: {
        trapName: 'Civic Favoritism Misreading',
        whyTempting: 'Cicero was a Roman statesman.',
        refutation: 'Epicureans deny divine governance over *any* mortal affairs, Greek or Roman alike.',
      },
      3: {
        trapName: 'Skeptical Illusionism Trap',
        whyTempting: 'Academic skeptics also critique Stoic theology in Book III.',
        refutation: 'Epicureans are committed materialist realists about atoms and void, never treating the physical cosmos as a dream.',
      },
    },
  },
  {
    id: 'schools-q112',
    number: 112,
    tier: 'Intermediate',
    subfield: 'kyoto-comparative',
    topic: 'Comparative Philosophy: Nishida’s Pure Experience vs. Descartes’s Cogito',
    sourceAnchor: 'Nishida Kitarō, An Inquiry into the Good (1911), Ch. 1–4; Descartes, Meditations II',
    stem: 'How does Nishida Kitarō’s starting point in "pure experience" (junsui keiken) critique Descartes’s "Cogito, ergo sum"?',
    options: [
      'Nishida argues Descartes never doubted sensory illusions radically enough to discover innate geometric ideas',
      'Nishida claims empirical psychology proves thinking does not exist at all in human beings',
      'Nishida concludes Descartes proved God exists prior to experiencing finite worldly sensations',
      'Nishida argues Descartes turns a secondary reflective inference ("I think") into an isolated ego-substance standing behind experience, whereas pre-reflective pure experience precedes any "I"',
    ],
    correctIndex: 3,
    correctExplanation:
      'In An Inquiry into the Good, Nishida observes that Descartes’s Cogito already reflects backward onto lived thought and posits an enduring substantial "I" (res cogitans) as owner of ideas; for Nishida, the true bedrock is immediate, undivided pure experience in which there is simply seeing or acting prior to fabricating a substantial "I" over against an object.',
    teachingTakeaway:
      'While both Descartes and Nishida seek an indubitable experiential bedrock, Descartes stops at a substantial thinking subject, whereas Nishida pushes deeper to subject-object unity.',
    distractorAnalysis: {
      0: {
        trapName: 'Rationalist Innatism Trap',
        whyTempting: 'Descartes used radical doubt to reach innate truths.',
        refutation: 'Nishida criticizes Cartesian intellectualism for projecting reflective dualism onto primal experience, not for under-valuing innate geometry.',
      },
      1: {
        trapName: 'Behaviorist Erasure Trap',
        whyTempting: 'Nishida deconstructs the substantial ego.',
        refutation: 'Nishida places lived consciousness at the very core of reality rather than denying thought exists.',
      },
      2: {
        trapName: 'Sequence Inversion Trap',
        whyTempting: 'God plays an epistemological role in Meditation III.',
        refutation: 'Descartes proves the Cogito in Meditation II before proving God in Meditation III, and Nishida targets the Cogito’s ego-reification directly.',
      },
    },
  },
  {
    id: 'schools-q113',
    number: 113,
    tier: 'Intermediate',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Hume on Miracles (Enquiry X)',
    sourceAnchor: 'David Hume, An Enquiry Concerning Human Understanding, Section X ("Of Miracles")',
    stem: 'In Section X of the Enquiry ("Of Miracles"), why does David Hume argue that human testimony can rarely, if ever, establish the occurrence of a miracle?',
    options: [
      'Because a miracle is by definition a violation of a law of nature backed by uniform past experience, so believing testimony requires judging the falsehood of the witness more miraculous than the event',
      'Because Hume demonstrates deductively a priori that an omnipotent God lacks the metaphysical capacity to alter natural laws',
      'Because eyewitness testimony is inherently invalid in all historical and courtroom inquiries without exception',
      'Because Spinoza proved mathematically that miracles are logically identical to squared circles',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hume constructs an epistemic probability balance in Enquiry X: a law of nature rests on firm, unalterable uniform experience ("a full proof"), whereas human testimony is frequently distorted by enthusiasm, gullibility, and conflicting religious narratives; thus a wise person proportions belief to evidence, weighing the unlikelihood of a natural law violation against the far more familiar likelihood of witness error or deceit.',
    teachingTakeaway:
      'Hume’s argument against miracles is epistemic rather than dogmatically metaphysical: he does not say miracles are logically impossible, only that empirical probability favors rejecting miracle-testimony.',
    distractorAnalysis: {
      1: {
        trapName: 'A Priori Impossibility Trap',
        whyTempting: 'Hume’s conclusion strongly challenges miracle-based theology.',
        refutation: 'True to his Fork, Hume denies we can demonstrate natural uniformity a priori; his argument pits uniform empirical evidence against weaker empirical testimony.',
      },
      2: {
        trapName: 'Blanket Testimony Skepticism',
        whyTempting: 'Part II surveys human credulity and false witnesses.',
        refutation: 'Hume relies heavily on reliable historical testimony for ordinary events (like Queen Elizabeth’s existence), rejecting testimony only when it runs counter to uniform natural laws.',
      },
      3: {
        trapName: 'Spinozist Confusion',
        whyTempting: 'Spinoza did criticize miracles in Tractatus Theologico-Politicus Ch. 6 on necessitarian grounds.',
        refutation: 'Calling miracles logically impossible like squared circles belongs to rationalist necessitarianism, not Hume’s probabilistic empiricism.',
      },
    },
  },
  {
    id: 'schools-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: 'idealism-critique',
    topic: 'Kantian Idealism: Aesthetic vs. Newton & Leibniz on Space',
    sourceAnchor: 'Immanuel Kant, Critique of Pure Reason A23/B38–A40/B57; Prolegomena §13',
    stem: 'How does Kant’s Transcendental Aesthetic mediate the classic dispute between Newton (absolute space) and Leibniz (relational space)?',
    options: [
      'Kant agrees with Newton that space is a real non-relational container existing independently of all minds and objects',
      'Kant agrees with Leibniz that space is merely an intellectual confusion derived from perceiving relations among monads',
      'Kant rejects both Newtonian substantival reality-in-itself and Leibnizian empirical abstraction—arguing space is a subjective a priori intuition yet objectively valid for all physical appearances',
      'Kant claims Euclidean geometry is an approximate empirical guess derived from measuring wooden rulers',
    ],
    correctIndex: 2,
    correctExplanation:
      'In the Transcendental Aesthetic (and earlier in "Incongruent Counterparts"), Kant notes Newton’s absolute space explains handedness (left vs. right glove) yet creates an absurd eternal "non-entity" competing with God, while Leibniz’s relationalism cannot ground the necessity of Euclidean geometry; treating space as our pure a priori form of outer intuition secures geometric necessity while keeping space transcendentally ideal.',
    teachingTakeaway:
      'Kant’s "Transcendental Idealism + Empirical Realism" solves Newton vs. Leibniz by making space mind-dependent in its transcendental origin yet non-arbitrary and shared across all outer phenomena.',
    distractorAnalysis: {
      0: {
        trapName: 'Newtonian Realist Collapse',
        whyTempting: 'Kant’s physics builds directly on Newtonian mechanics.',
        refutation: 'Kant explicitly criticizes Newtonians for reifying absolute space as an eternal self-subsisting reality independent of human sensibility.',
      },
      1: {
        trapName: 'Leibnizian Relationalist Collapse',
        whyTempting: 'Kant also denies space is a thing-in-itself.',
        refutation: 'Kant attacks Leibniz’s relationalism for reducing geometry to empirical relations and obscuring the sharp distinction between sensibility and understanding.',
      },
      3: {
        trapName: 'Millian Empiricism Trap',
        whyTempting: 'Later empiricists denied geometric necessity.',
        refutation: 'Kant insists Euclidean geometry is synthetic a priori and strictly universal across all possible outer experience.',
      },
    },
  },
  {
    id: 'schools-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: 'idealism-critique',
    topic: 'German Idealism: Schelling’s Naturphilosophie',
    sourceAnchor: 'F.W.J. Schelling, Ideas for a Philosophy of Nature (1797), Intro; System of Transcendental Idealism (1800)',
    stem: 'What distinctive philosophical thesis does F.W.J. Schelling announce with his famous dictum "Nature should be Mind made visible, Mind the invisible Nature"?',
    options: [
      'Physical nature is dead mechanical matter devoid of developmental organization until humans stamp subjective ideas onto it',
      'Fichte rightly reduced nature to a mere lifeless moral obstacle ("Not-I") created solely to test human duty',
      'Natural science must abandon physical experimentation and rely exclusively on deductive poetry',
      'Nature is not dead inert stuff opposed to spirit; rather, nature itself is dynamic, unconscious productive intelligence evolving progressively toward human self-consciousness',
    ],
    correctIndex: 3,
    correctExplanation:
      'Breaking from Fichte’s subordination of nature to an inert "Not-I" check, Schelling’s Naturphilosophie conceives nature and mind as two poles of one self-organizing Absolute: magnetism, electricity, chemical affinity, and living organisms display unconscious productivity ("slumbering spirit") ascending into conscious reflection in human thought.',
    teachingTakeaway:
      'Schelling bridges Kant/Fichte’s subjective idealism and Hegel’s objective idealism by restoring real, dynamic interiority to nature itself.',
    distractorAnalysis: {
      0: {
        trapName: 'Mechanistic Dualism Trap',
        whyTempting: 'Descartes and Newtonian mechanism treated matter as inert extension.',
        refutation: 'Schelling explicitly targets Newtonian-Cartesian dead mechanism as unable to account for living organisms and self-organization.',
      },
      1: {
        trapName: 'Fichtean Assimilation Trap',
        whyTempting: 'Schelling began as Fichte’s close ally.',
        refutation: 'Schelling’s Naturphilosophie marked his decisive break with Fichte’s treating nature as merely a passive moral obstacle.',
      },
      2: {
        trapName: 'Anti-Empirical Romantic Caricature',
        whyTempting: 'Schelling influenced German Romanticism deeply.',
        refutation: 'Schelling actively engaged contemporary physics, chemistry, Galvanism, and biology (Kielmeyer, Galvani, Lavoisier) to synthesize philosophy with empirical science.',
      },
    },
  },
  {
    id: 'schools-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: 'idealism-critique',
    topic: 'American Idealism: Royce’s World & Individual / Loyalty',
    sourceAnchor: 'Josiah Royce, The World and the Individual (1899–1901); The Philosophy of Loyalty (1908), Lecture III',
    stem: 'In The Philosophy of Loyalty, how does American Absolute Idealist Josiah Royce reconcile individual moral freedom with his cosmic idealism?',
    options: [
      'By requiring individuals to surrender personal conscience completely to whichever tribal dictator holds military power',
      'By defining ethical integrity as "loyalty to loyalty"—willing devotion to a shared cause that respects and fosters every other person’s capacity for free loyalty rather than destroying it',
      'By adopting James’s radical pluralism and denying the Absolute Consciousness exists at all',
      'By arguing finite human choices are illusory shadows cast by an impersonal deterministic machine',
    ],
    correctIndex: 1,
    correctExplanation:
      'Against William James’s charge that Absolute Idealism swallows individual agency into a "block universe," Royce argues in The World and the Individual and The Philosophy of Loyalty that each finite self uniquely fulfills one irreplaceable purpose inside the Absolute; ethically, true loyalty avoids fanaticism by embracing "loyalty to loyalty"—cherishing causes that cultivate rather than crush others’ loyal devotion.',
    teachingTakeaway:
      'Royce’s "loyalty to loyalty" bridges Absolute Idealism and American pragmatism by uniting communal belonging with anti-fanatical respect for others’ moral agency.',
    distractorAnalysis: {
      0: {
        trapName: 'Blind Obedience Trap',
        whyTempting: 'In ordinary English, "loyalty" often suggests uncritical allegiance to tribe or boss.',
        refutation: 'Royce explicitly warns against predatory, sectarian loyalties (like warlords or gangs) using his second-order test of *loyalty to loyalty*.',
      },
      2: {
        trapName: 'Jamesian Collapse Trap',
        whyTempting: 'Royce and James debated daily at Harvard as best friends and philosophical rivals.',
        refutation: 'While Royce integrated pragmatic elements ("absolute pragmatism"), he consistently defended the Absolute against James’s pluralism.',
      },
      3: {
        trapName: 'Spinozist Fatalism Trap',
        whyTempting: 'Monistic idealisms are often accused of erasing individual freedom.',
        refutation: 'Royce insisted the Absolute is an all-inclusive, purposive community of distinct free individuals, not an impersonal deterministic machine.',
      },
    },
  },
  {
    id: 'schools-q117',
    number: 117,
    tier: 'Intermediate',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: Dewey’s Problematic Situation vs. Formal Logic',
    sourceAnchor: 'John Dewey, Logic: The Theory of Inquiry (1938), Ch. 6 ("The Pattern of Inquiry") & Ch. 8',
    stem: 'In Logic: The Theory of Inquiry, how does John Dewey reinterpret the status of traditional formal logic relative to an unsettled "problematic situation"?',
    options: [
      'Logical forms are not eternal timeless blueprints governing reality from outside; they are functional instruments forged and refined within inquiry to resolve indeterminate situations',
      'Formal deductive logic holds absolute infallible authority completely independent of biological or social problem-solving',
      'Dewey recommends discarding syllogisms and mathematics altogether because emotional intuition settles practical conflicts faster',
      'A problematic situation is merely a private confused mood inside the inquirer’s skull unrelated to environmental conditions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dewey defines inquiry as the controlled transformation of an objectively indeterminate, disrupted situation into a unified determinate whole: logical rules and deductive forms originate as generalized habits from past successful inquiries—valuable precisely as tools ("operational instruments") guiding future experimental resolution.',
    teachingTakeaway:
      'Dewey naturalizes and historicizes logic: validity is earned by how logical forms actually empower inquiry, not inherited from a Platonic heaven.',
    distractorAnalysis: {
      1: {
        trapName: 'Platonist/Fregean Logicism Trap',
        whyTempting: 'Analytic logic views formal axioms as timeless and context-free.',
        refutation: 'Dewey explicitly critiques treating logical forms as antecedent eternal archetypes separate from ongoing empirical inquiry.',
      },
      2: {
        trapName: 'Anti-Rationalist Caricature',
        whyTempting: 'Dewey criticizes rigid formalists.',
        refutation: 'Dewey values mathematical and symbolic tools highly once understood instrumentally inside scientific and social inquiry.',
      },
      3: {
        trapName: 'Subjectivist Mood Trap',
        whyTempting: '"Doubt" sounds psychological.',
        refutation: 'Dewey insists it is the *situation itself* (organism-environment transaction) that is objectively precarious or conflicted, not merely private feelings.',
      },
    },
  },
  {
    id: 'schools-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: 'pragmatism-positivism',
    topic: 'Logical Positivism: Neurath’s Boat & Protocol Sentences',
    sourceAnchor: 'Otto Neurath, "Protocol Sentences" (Erkenntnis 3, 1932)',
    stem: 'What epistemological lesson does Vienna Circle philosopher Otto Neurath convey with his celebrated metaphor of sailors rebuilding their ship at sea?',
    options: [
      'Science rests upon incorrigible, private first-person sense-datum reports that can never be revised once spoken',
      'Empirical inquiry must halt completely until philosophers build an infallible dry-dock foundation from pure logic',
      'There is no external bedrock outside ongoing intersubjective science; even basic physicalist protocol sentences remain fallible and mutually revisable inside the web of knowledge',
      'Scientific laws should be accepted purely by majority vote in parliament without checking empirical observation statements',
    ],
    correctIndex: 2,
    correctExplanation:
      'In the Protocol Sentence debate against Moritz Schlick’s quest for unshakeable experiential affirmations (Konstatierungen), Neurath writes: "We are like sailors who have to rebuild their ship on the open sea, without ever being able to dismantle it in dry-dock and reconstruct it from the best components." Every observation-report ("Otto’s protocol at 3:17...") is formulated in public physicalist language and remains open to revision if it clashes with coherent scientific laws.',
    teachingTakeaway:
      'Neurath introduced holistic coherentism and anti-foundationalism *inside* Logical Positivism—foreshadowing Quine’s "web of belief" decades later.',
    distractorAnalysis: {
      0: {
        trapName: 'Schlickian Foundationalism Trap',
        whyTempting: 'Early Vienna Circle writers like Schlick and early Carnap sought incorrigible experiential foundations.',
        refutation: 'Neurath’s boat was crafted explicitly to reject Schlick’s incorrigible private foundations.',
      },
      1: {
        trapName: 'Cartesian Dry-Dock Trap',
        whyTempting: 'Descartes advocated tearing down all beliefs to rebuild from rock.',
        refutation: 'Neurath explicitly declares there is *no* dry-dock—we can only repair planks while floating inside our inherited language and science.',
      },
      3: {
        trapName: 'Arbitrary Conventionalism Trap',
        whyTempting: 'Rejecting infallible foundations sounds relativistic.',
        refutation: 'Neurath insisted on disciplined intersubjective physicalist protocols and empirical consistency, never political whims.',
      },
    },
  },
  {
    id: 'schools-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: 'existentialism',
    topic: 'Existentialism: Kierkegaard’s Sickness Unto Death',
    sourceAnchor: 'Søren Kierkegaard (Anti-Climacus), The Sickness Unto Death (1849), Part I.A–C',
    stem: 'In The Sickness Unto Death, why does Anti-Climacus insist that even an outwardly cheerful person who feels zero sadness may nevertheless be in "despair"?',
    options: [
      'Because despair is a biological chemical deficiency invisible to ordinary self-reflection',
      'Because despair is an ontological misrelation in the spirit—failing to relate oneself authentically to oneself and to the transcendent Power (God) that grounded the self',
      'Because Kierkegaard defines despair as losing wealth, social prestige, or physical health',
      'Because only Hegelian systematic philosophers who master abstract logic can escape despair permanently',
    ],
    correctIndex: 1,
    correctExplanation:
      'Opening with the famous dense definition of the self as "a relation that relates itself to itself," Anti-Climacus diagnoses despair not as temporary mood-melancholy, but as spiritual disequilibrium: spiritlessness (ignorance of having a self), despairingly *not* willing to be oneself (weakness/conformity), or despairingly *willing* to be oneself defiantly apart from God.',
    teachingTakeaway:
      'For Kierkegaard, the most dangerous form of despair is "not being conscious of being in despair"—living absorbed in social success without ever becoming an authentic self.',
    distractorAnalysis: {
      0: {
        trapName: 'Medical Clinical Reduction',
        whyTempting: 'The title uses "sickness," and modern usage equates despair with depression.',
        refutation: 'Kierkegaard explicitly differentiates spiritual despair (a structural flaw of self-relation) from medical illness or subjective sadness.',
      },
      2: {
        trapName: 'External Fortune Trap',
        whyTempting: 'People commonly say they despair over losing money or love.',
        refutation: 'Anti-Climacus explains that when someone despairs over losing an earthly thing, they are actually despairing over *themselves*—unable to bear being a self stripped of that idol.',
      },
      3: {
        trapName: 'Hegelian Intellectualism Trap',
        whyTempting: 'The opening lines sound dialectically Hegelian.',
        refutation: 'Kierkegaard satirizes systematic professors who build palaces of thought while living spiritually in a doghouse next door.',
      },
    },
  },
  {
    id: 'schools-q120',
    number: 120,
    tier: 'Intermediate',
    subfield: 'existentialism',
    topic: 'Christian Existentialism: Gabriel Marcel on Problem vs. Mystery',
    sourceAnchor: 'Gabriel Marcel, Being and Having (1935); The Mystery of Being, Vol. I (1950)',
    stem: 'How does French existentialist Gabriel Marcel distinguish a "problem" from a "mystery" in Being and Having?',
    options: [
      'A problem involves obscure religious rituals, whereas a mystery is any difficult algebraic equation awaiting proof',
      'Problems exist solely in ancient philosophy, whereas modern science dissolved all mysteries into facts',
      'A mystery is simply an unsolvable glitch caused by poor vocabulary that logical analysis can eliminate',
      'A problem stands wholly external before a detached spectator (like repairing an engine), whereas a mystery is a reality (like love, embodiment, or being) in which the questioner is personally implicated',
    ],
    correctIndex: 3,
    correctExplanation:
      'Marcel contrasts the sphere of "having" and "problem" (instrumental technical puzzles where data sit cleanly outside an interchangeable observer) with "being" and "mystery" ("a problem which encroaches upon its own data"): when asking about the meaning of my own embodiment, fidelity, or love, I cannot step outside myself as a neutral technician.',
    teachingTakeaway:
      'For Marcel, a mystery is not an ignorance waiting for a clever trick—it is an inexhaustible existential reality we participate in rather than manipulate from outside.',
    distractorAnalysis: {
      0: {
        trapName: 'Colloquial Term Inversion',
        whyTempting: 'Everyday speech calls puzzles "mysteries" and math tasks "problems."',
        refutation: 'Marcel flips casual usage: math equations are *problems* precisely because they sit cleanly before detached analysis, whereas lived existence is *mystery*.',
      },
      1: {
        trapName: 'Comtean Positivism Trap',
        whyTempting: 'Scientistic narratives claim science replaces mystery.',
        refutation: 'Marcel warns specifically against reducing human dignity and love ("being") to technical calculation ("having").',
      },
      2: {
        trapName: 'Wittgensteinian/Carnapian Confusion',
        whyTempting: 'Analytic philosophy dissolves "pseudo-problems."',
        refutation: 'Marcel defends mystery as ontologically profound and worthy of "secondary reflection," never linguistic error.',
      },
    },
  },
  {
    id: 'schools-q121',
    number: 121,
    tier: 'Intermediate',
    subfield: 'structuralism-critical',
    topic: 'Critical Theory: Habermas’s Colonization of the Lifeworld',
    sourceAnchor: 'Jürgen Habermas, The Theory of Communicative Action, Vol. 2 (1981), Ch. VIII',
    stem: 'What social pathology does Jürgen Habermas diagnose under the phrase "colonization of the lifeworld"?',
    options: [
      'The intrusion of systemic steering media—money and administrative bureaucratic power—into communicative domains like family, education, and civic solidarity, eroding shared meaning and legitimacy',
      'The complete disappearance of capitalist markets and state laws in post-industrial democracies',
      'The historical domination of medieval scientific laboratories by Catholic monastic orders',
      'The replacement of formal mathematical physics by ordinary everyday storytelling in modern universities',
    ],
    correctIndex: 0,
    correctExplanation:
      'Distinguishing the communicative "lifeworld" (shared cultural meanings, social norms, and personal identity reproduced via dialogue) from functional "systems" (market economy steered by money and state bureaucracy steered by power), Habermas warns that modern pathologies arise when market commodification and juridical-bureaucratic administration invade areas that can only flourish through uncoerced mutual understanding.',
    teachingTakeaway:
      'Habermas does not reject markets or modern administration outright—he argues systemic efficiency turns destructive only when it overruns communicative spheres of life.',
    distractorAnalysis: {
      1: {
        trapName: 'Utopian Erasure Trap',
        whyTempting: 'Critical theory critiques capitalism.',
        refutation: 'Colonization describes the *overexpansion* of markets and bureaucracy, not their disappearance.',
      },
      2: {
        trapName: 'Historical Era Misplacement',
        whyTempting: 'The word "colonization" evokes early modern empires.',
        refutation: 'Habermas uses "colonization" metaphorically for modern capitalist-welfare-state societies in Volume 2 of Theory of Communicative Action.',
      },
      3: {
        trapName: 'Reverse Invasion Trap',
        whyTempting: 'Both "lifeworld" and "system" interact.',
        refutation: 'Habermas’s worry is *system* overrunning *lifeworld*, never communicative storytelling overtaking physics.',
      },
    },
  },
  {
    id: 'schools-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Nishida’s Action-Intuition (Kōi-teki Chokkan)',
    sourceAnchor: 'Nishida Kitarō, "Action-Intuition" (Kōi-teki Chokkan, 1937), Philosophical Essays Vol. 2',
    stem: 'In Nishida Kitarō’s later philosophy, what does "action-intuition" (kōi-teki chokkan) mean, and what false dichotomy does it overcome?',
    options: [
      'It elevates purely passive mystical trance above all physical work and artistic creation',
      'It overcomes the divide between passive sensory empiricism and detached intellectualism: we know the historical world by embodied making ("acting") that simultaneously transforms how we perceive ("seeing")',
      'It reduces human consciousness entirely to blind Pavlovian stimulus-response reflexes without intuition',
      'It maintains that only mathematical deduction reveals truth while physical hands hinder thought',
    ],
    correctIndex: 1,
    correctExplanation:
      'Moving beyond his early inward-sounding "pure experience," mature Nishida develops action-intuition: like a sculptor chiseling stone or a painter applying brush to canvas, human bodily making (poiēsis) is simultaneously a responsive seeing—we act from within the historical world, and the world reshapes our intuition through our very deeds.',
    teachingTakeaway:
      'Action-intuition links Kyoto philosophy to embodied phenomenology and pragmatism: seeing and doing are inseparable aspects of historical creativity.',
    distractorAnalysis: {
      0: {
        trapName: 'Quietist Mysticism Trap',
        whyTempting: '"Intuition" sounds passive and contemplative.',
        refutation: 'Nishida specifically hyphenates *action* with *intuition* to stress bodily creative engagement in history and craft.',
      },
      2: {
        trapName: 'Behaviorist Reduction Trap',
        whyTempting: 'Emphasizing physical action resembles behaviorism.',
        refutation: 'Nishida views action as creative, self-aware historical formation, directly opposing mechanical stimulus-response determinism.',
      },
      3: {
        trapName: 'Cartesian Intellectualism Trap',
        whyTempting: 'Western rationalism often distrusted bodily labor.',
        refutation: 'Nishida insists genuine knowledge arises through embodied historical praxis ("from the made to the making"), not disembodied intellect.',
      },
    },
  },
  {
    id: 'schools-q123',
    number: 123,
    tier: 'Intermediate',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Nishitani’s Circuminsessional Interpenetration (Egō)',
    sourceAnchor: 'Nishitani Keiji, Religion and Nothingness (1961), Ch. 4 ("The Standpoint of Śūnyatā")',
    stem: 'In Chapter 4 of Religion and Nothingness, what does Nishitani Keiji’s concept of "circuminsessional interpenetration" (egō) describe on the field of Śūnyatā?',
    options: [
      'Every finite entity remains an isolated windowless Leibnizian monad unable to touch any other',
      'Individual differences melt into a blurred cosmic soup where distinct trees, stars, and persons cease to exist',
      'Every concrete thing simultaneously occupies the center as "master" gathering all things into itself and stands as "servant" emptying itself to support every other thing',
      'Only enlightened monks achieve interdependence, while ordinary physical objects remain independent substances',
    ],
    correctIndex: 2,
    correctExplanation:
      'Drawing on Huayan Buddhism’s Indra’s Net and Christian Trinitarian perichōrēsis ("circuminsession"), Nishitani uses egō to capture how emptiness (Śūnyatā) avoids both atomistic isolation and flat pantheism: because every thing lacks rigid self-substance (svabhāva), a single flower is at once absolute center (master) and utterly relational support (servant) to the entire cosmos.',
    teachingTakeaway:
      'Circuminsessional interpenetration explains why emptiness in Kyoto philosophy intensifies rather than erases the unique "suchness" of each concrete thing.',
    distractorAnalysis: {
      0: {
        trapName: 'Windowless Monad Trap',
        whyTempting: 'Leibniz also wrote that each monad mirrors the whole universe.',
        refutation: 'Leibniz’s monads are isolated substances with no direct interaction ("no windows"); Nishitani’s egō is mutual non-substantial self-emptying *among* things.',
      },
      1: {
        trapName: 'Undifferentiated Monism Trap',
        whyTempting: 'Critics often equate Eastern non-duality with erasing distinct particulars.',
        refutation: 'Nishitani emphasizes that on the field of Śūnyatā, fire remains genuinely fire (hot, burning) and water remains water—non-duality preserves vivid particularity.',
      },
      3: {
        trapName: 'Elitist Dualism Trap',
        whyTempting: 'Monastic realization is part of Zen practice.',
        refutation: 'Egō is the ontological reality of *all* dharmas (rocks, blossoms, humans), not a privilege restricted to meditators.',
      },
    },
  },

  // --- SET III: ADVANCED (Q124–Q137) ---
  {
    id: 'schools-q124',
    number: 124,
    tier: 'Advanced',
    subfield: 'hellenistic-schools',
    topic: 'Stoic Psychology Clash: Seneca vs. Chrysippus on Passions',
    sourceAnchor: 'Seneca, De Ira II.1–4; Galen, On the Doctrines of Hippocrates and Plato IV–V',
    stem: 'How does Seneca’s explicit two-stage model of emotion in De Ira II.1–4 refine—and differ in emphasis from—Chrysippus’s strictly monistic account of passions?',
    options: [
      'Seneca asserts animals possess full rational judgment capable of genuine Stoic moral virtue and anger',
      'Chrysippus posited an irrational Platonic part of the soul, whereas Seneca denied passions involve any cognitive assent whatsoever',
      'Seneca agrees with Posidonius that passions cannot be prevented by reason, abandoning apatheia altogether',
      'While Chrysippus treats passion as a single corrupted rational judgment of the hēgemonikon, Seneca isolates involuntary pre-passions (primus motus) prior to assent to explain sudden startles without conceding to Peripatetics',
    ],
    correctIndex: 3,
    correctExplanation:
      'Chrysippus defended psychological monism against Plato and Posidonius by insisting every passion simply *is* a mistaken rational judgment (assent that something is good/bad and merits impulse). Critics objected that sudden tears, blushing, or jumping at loud noises outrun rational deliberation; Seneca preserves Stoic cognitive monism in De Ira II.1–4 by cleanly separating the involuntary physical "first movement" (before assent) from true anger (which requires voluntary mental ratification).',
    teachingTakeaway:
      'Seneca’s pre-passion distinction protects Chrysippus’s cognitive theory of emotion from empirical counterexamples without surrendering to Platonic-Posidonian irrational soul-parts.',
    distractorAnalysis: {
      0: {
        trapName: 'Animal Rationality Misreading',
        whyTempting: 'Seneca discusses fierce lions and boars in De Ira I.',
        refutation: 'Seneca explicitly insists wild beasts lack reason and therefore experience impulses analogous to anger rather than true rational passions.',
      },
      1: {
        trapName: 'Psychologist Inversion Trap',
        whyTempting: 'Posidonius revived Plato’s tripartite soul inside the Middle Stoa.',
        refutation: 'It was Posidonius—not Chrysippus—who posited irrational soul-forces; Chrysippus was the staunch intellectualist monist.',
      },
      2: {
        trapName: 'Fatalist Capitulation Trap',
        whyTempting: 'Seneca acknowledges involuntary first shocks cannot be prevented by philosophy.',
        refutation: 'Seneca insists the sage *can* refuse rational assent after the first shock, maintaining complete apatheia against genuine passions.',
      },
    },
  },
  {
    id: 'schools-q125',
    number: 125,
    tier: 'Advanced',
    subfield: 'hellenistic-schools',
    topic: 'Academic Skepticism: Carneades’ Three Grades of Pithanon',
    sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism I.227–229 & Against the Mathematicians VII.166–189',
    stem: 'How does Carneades’ three-grade criterion of the "persuasive/plausible" (pithanon) answer the Stoic objection that Academics cannot act coherently without kataleptic certainty?',
    options: [
      'By guiding practical choice via ascending tests of plausibility—(1) merely persuasive, (2) persuasive and consistent/undiverted by surrounding impressions, (3) thoroughly scrutinized—without dogmatically asserting truth',
      'By admitting Stoic kataleptic impressions are infallible on weekdays while suspending judgment only on metaphysical holidays',
      'By adopting Pyrrhonian passive acquiescence to impulses without ever checking surroundings or testing appearances',
      'By replacing sensory appearances with probabilistic Bayesian calculations based on mathematical axioms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Against Stoic complaints that rejecting katalepsis leaves life paralyzed, Carneades distinguishes pragmatic plausibility (pithanon) from dogmatic truth-assent: on ordinary low-stakes matters a persuasive impression suffices; entering a dark room looking for a coil/snake calls for checking consistency with adjacent impressions (unreversed / aperispastos) and closely poking or scrutinizing every detail (diexōdeumenē) proportional to stakes.',
    teachingTakeaway:
      'Carneades pioneers calibrated practical fallibilism: rational prudence depends on how thoroughly an appearance survives cross-examination, never on Stoic infallibility.',
    distractorAnalysis: {
      1: {
        trapName: 'Part-Time Dogmatism Trap',
        whyTempting: 'Carneades uses different grades depending on stakes.',
        refutation: 'Carneades never concedes Stoic katalepsis at any time; even the highest third grade yields practical persuasion, not infallible truth.',
      },
      2: {
        trapName: 'Pyrrhonian Assimilation Trap',
        whyTempting: 'Both Carneades and Sextus live without dogmatic knowledge-claims.',
        refutation: 'Sextus explicitly criticizes Carneades in PH I.226–231 precisely for embracing active testing and degrees of rational persuasion rather than simple passive phainomena.',
      },
      3: {
        trapName: 'Modern Formal Probability Trap',
        whyTempting: 'Cicero translates pithanon as "probabile."',
        refutation: 'Carneades’ pithanon means "persuasive/convincing to a careful inquirer," not mathematical frequency probability.',
      },
    },
  },
  {
    id: 'schools-q126',
    number: 126,
    tier: 'Advanced',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Locke’s Sortal Identity & Reid’s Transitivity Objection',
    sourceAnchor: 'Locke, Essay II.xxvii.6–21; Thomas Reid, Essays on the Intellectual Powers III.6',
    stem: 'How does Locke’s sortal distinction between "man" and "person" generate the Prince-and-Cobbler puzzle—and what famous logical problem does Thomas Reid’s "Brave Officer" expose in Locke’s memory criterion?',
    options: [
      'Locke equates "man" and "person" identically, and Reid argues souls vanish every night during dreamless sleep',
      'Reid objects that Locke ignores bodily DNA, while Locke insists human DNA alone preserves moral accountability',
      'Locke separates biological human ("man") from conscious agent ("person"), letting consciousness swap bodies, while Reid’s Brave Officer shows direct memory isn’t transitive—making an old general identical to the officer and the officer to the boy, yet not the general to the boy',
      'Locke holds only immaterial souls carry personal identity, while Reid defends Humean bundle theory of perceptions',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Essay II.xxvii.15, Locke argues that if the Prince’s consciousness enters the Cobbler’s body, the resulting individual is the same *man* (biological organism) as the Cobbler yet the same *person* as the Prince. Thomas Reid famously counters with the Brave Officer: an old general remembers capturing a banner as a young officer, and the young officer remembered being flogged as a boy, yet the general forgot the boy’s flogging—meaning Locke’s direct-memory link violates the transitivity of numerical identity (A=B and B=C yet A≠C).',
    teachingTakeaway:
      'Reid’s Brave Officer paradox remains the classic logical pressure-test forcing neo-Lockeans to shift from direct memory to overlapping chains of psychological connectedness.',
    distractorAnalysis: {
      0: {
        trapName: 'Sortal Collapse Trap',
        whyTempting: 'Most readers treat "human being" and "person" as synonyms.',
        refutation: 'Separating *substance*, *man* (same living animal life), and *person* (same forensic consciousness) is the centerpiece of Locke’s Essay II.xxvii.',
      },
      1: {
        trapName: 'Anachronistic Genetics Trap',
        whyTempting: 'Modern forensics identifies bodies via DNA.',
        refutation: 'Locke and Reid wrote centuries before genetics, and Locke expressly argued biological continuity makes the same *man* rather than the same *person*.',
      },
      3: {
        trapName: 'Position Reversal Trap',
        whyTempting: 'Reid and Hume were both Scottish philosophers debating identity.',
        refutation: 'Reid sharply attacked *both* Locke and Hume’s bundle theory, defending an indivisible enduring soul/self directly intuited by common sense.',
      },
    },
  },
  {
    id: 'schools-q127',
    number: 127,
    tier: 'Advanced',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Hume’s Mitigated vs. Pyrrhonian Skepticism',
    sourceAnchor: 'David Hume, An Enquiry Concerning Human Understanding, Section XII ("Of the Academical or Sceptical Philosophy")',
    stem: 'In Section XII of the Enquiry, why does David Hume reject excessive "Pyrrhonian" skepticism while endorsing "mitigated" (Academical) skepticism?',
    options: [
      'Because Hume discovers Cartesian clear and distinct proofs refuting external-world skepticism definitively',
      'Because Pyrrhonian suspension cannot endure against natural instinct and daily action—whereas mitigated skepticism curbs dogmatism and confines inquiry to experience and mathematical relations',
      'Because Hume agrees with Bishop Berkeley that unperceived matter is logically self-contradictory',
      'Because Pyrrhonians enthusiastically defended rationalist theology whereas Hume favored dogmatic atheism',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Enquiry XII, Hume concedes that Pyrrhonian arguments admit no purely rational refutation ("they admit of no answer and produce no conviction"), yet nature instantly dispels extreme doubt the moment we step out of the study into backgammon and conversation; the durable fruit of passing through Pyrrhonism is "mitigated" or Academic skepticism—humble modesty in claims and limiting inquiry to relations of quantity/number and matters of fact.',
    teachingTakeaway:
      'Hume’s famous book-burning finale ("commit it then to the flames") follows directly from his mitigated Academic skepticism rather than dogmatic materialism.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Victory Trap',
        whyTempting: 'Section XII opens by discussing Cartesian antecedent doubt.',
        refutation: 'Hume immediately dismisses Cartesian antecedent doubt as impossible to cure once indulged—arguing reason cannot defeat skepticism on its own.',
      },
      2: {
        trapName: 'Berkeleyan Assimilation Trap',
        whyTempting: 'Hume praises Berkeley’s arguments against primary/secondary qualities in XII.i.',
        refutation: 'Hume calls Berkeley’s arguments "merely skeptical" (unanswerable yet unconvincing), stopping short of endorsing immaterialist idealism.',
      },
      3: {
        trapName: 'Theological Reversal Trap',
        whyTempting: 'Hume attacked religious dogmatism in Sections X–XI.',
        refutation: 'Pyrrhonians suspended judgment on divine metaphysics too; Hume’s critique of Pyrrhonism targets its practical unlivability, not religious sympathy.',
      },
    },
  },
  {
    id: 'schools-q128',
    number: 128,
    tier: 'Advanced',
    subfield: 'idealism-critique',
    topic: 'Hegelian Idealism: Unhappy Consciousness',
    sourceAnchor: 'G.W.F. Hegel, Phenomenology of Spirit, Ch. IV.B ("Unhappy Consciousness")',
    stem: 'In Hegel’s Phenomenology of Spirit, what internal contradiction defines the "Unhappy Consciousness" emerging after Stoicism and Skepticism?',
    options: [
      'It believes physical wealth alone produces happiness and chases endless sensory luxury',
      'It achieves absolute mutual recognition within a harmonious democratic state and ceases all inquiry',
      'It abolishes religion completely and replaces spiritual longing with Newtonian physics',
      'It internalizes the Master-Slave split inside one divided self—identifying itself as miserable changeable dust while projecting all truth and agency onto an unreachable transcendent "Unchangeable"',
    ],
    correctIndex: 3,
    correctExplanation:
      'After Stoicism retreats inward and Skepticism turns self-contradictory by asserting emptiness while living practically, the Unhappy Consciousness (associated historically with medieval ascetic Christianity) absorbs both halves of the contradiction into one psyche: it yearns for the Unchangeable Absolute yet degrades its own finite labor and body as worthless, until realizing reason connects finite self and absolute through concrete world-participation.',
    teachingTakeaway:
      'Hegel’s Unhappy Consciousness traces religious self-alienation dialectically before Feuerbach and Marx—showing alienation persists until consciousness recognizes itself in actual Reason.',
    distractorAnalysis: {
      0: {
        trapName: 'Hedonistic Inversion Trap',
        whyTempting: '"Unhappy" sounds like someone missing earthly pleasure.',
        refutation: 'The Unhappy Consciousness practices fierce self-mortification and fasting—despising earthly bodily existence, not chasing luxury.',
      },
      1: {
        trapName: 'End-of-History Trap',
        whyTempting: 'Mutual recognition resolves the Master-Slave tension later in Spirit.',
        refutation: 'Unhappy Consciousness appears early in Chapter IV as an acutely *alienated* pre-Reason shape, long before Spirit’s reconciliation.',
      },
      2: {
        trapName: 'Enlightenment Anticipation Trap',
        whyTempting: 'Newtonian reason appears later in Observing Reason (Ch. V).',
        refutation: 'Unhappy Consciousness is profoundly devotional and self-abasing, the dialectical predecessor that collapses into Reason.',
      },
    },
  },
  {
    id: 'schools-q129',
    number: 129,
    tier: 'Advanced',
    subfield: 'idealism-critique',
    topic: 'German Idealism: Schelling’s Freedom Essay (Ground vs. Existence)',
    sourceAnchor: 'F.W.J. Schelling, Philosophical Investigations into the Essence of Human Freedom (1809)',
    stem: 'In his 1809 Freedom Essay, why does Schelling reject classical rationalist definitions of evil as merely "privation" (lack of perfection) and redefine human freedom?',
    options: [
      'Because true freedom is the real, positive capacity for both good and evil—rooted in the tension between dark unruly "ground" (Grund) and illuminating rational "existence" (Existenz)',
      'Because Schelling adopts strict Spinozist determinism and declares both good and evil illusory names for pleasure and pain',
      'Because evil originates in an independent evil god wholly outside the Absolute',
      'Because humans are purely good by biological nature and never freely choose destructive egoism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Responding to Leibnizian-Spinozist systems that reduce evil to mere absence/finitude or deny real freedom, Schelling distinguishes within God and nature between the dark, yearning "ground" of particularity (Grund) and radiant rational "existence" (Existenz): in humans, this bond becomes separable, allowing a genuine positive choice to invert the order by elevating selfish particularity over universal love—making evil real and freedom tragic.',
    teachingTakeaway:
      'Schelling’s Freedom Essay anticipates existentialism (Kierkegaard and Heidegger): freedom is not harmless rational choice of the best, but a dizzying abyss open to real evil.',
    distractorAnalysis: {
      1: {
        trapName: 'Spinozist Pantheism Trap',
        whyTempting: 'The Freedom Essay opens by confronting the Pantheism Controversy and Spinoza.',
        refutation: 'Schelling explicitly insists pantheism need not collapse into Spinozist fatalism; he writes the essay specifically to save real human freedom and real evil.',
      },
      2: {
        trapName: 'Manichaean Dualism Trap',
        whyTempting: 'Treating evil as positive sounds like cosmic dualism.',
        refutation: 'Schelling rejects Manichaeism (two co-eternal gods); evil arises inside human freedom inverting the relation between Ground and Existence.',
      },
      3: {
        trapName: 'Rousseauian Optimism Trap',
        whyTempting: 'Enlightenment thinkers often blamed evil solely on faulty laws.',
        refutation: 'Schelling emphasizes a profound, unsettling positive root of human evil confronting every free agent.',
      },
    },
  },
  {
    id: 'schools-q130',
    number: 130,
    tier: 'Advanced',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: Peirce’s Scholastic Realism vs. James’s Nominalism',
    sourceAnchor: 'C.S. Peirce, Collected Papers CP 5.93–101 (1903 Harvard Lectures) & CP 5.453',
    stem: 'Why did C.S. Peirce insist that pragmatism requires "scholastic realism" about general laws—and fault William James for drifting toward nominalism?',
    options: [
      'Because Peirce wanted pragmatism to revive medieval Aristotelian astronomy against modern physics',
      'Because Peirce rejected experimental testing completely and reduced reality to private sensory flashes',
      'Because unless general laws ("would-bes") operate genuinely in nature beyond individual events, scientific prediction and the Pragmatic Maxim’s conditional habits collapse into accidental coincidences',
      'Because James believed Platonic Forms float eternally in heaven while Peirce denied general concepts exist',
    ],
    correctIndex: 2,
    correctExplanation:
      'In his 1903 Harvard Lectures (and "Issues of Pragmaticism"), Peirce held up a stone and declared he knew it would fall if released—arguing that real laws ("Thirdness" / counterfactual "would-bes") genuinely govern nature; reducing general laws to mere human names or particular Jamesian sensations ("nominalism") would render scientific laws arbitrary summaries with zero predictive necessity.',
    teachingTakeaway:
      'Unlike stereotypical "anti-metaphysical" pragmatism, Peirce’s pragmaticism is staunchly realist about real natural laws and counterfactual habits.',
    distractorAnalysis: {
      0: {
        trapName: 'Medieval Astronomy Literalism',
        whyTempting: '"Scholastic" refers to medieval Schoolmen like Duns Scotus.',
        refutation: 'Peirce adopted Scotus’s *epistemological/metaphysical realism* about universals/generals, never medieval geocentrism.',
      },
      1: {
        trapName: 'Nominalist Inversion',
        whyTempting: 'William James focused closely on immediate individual experiences.',
        refutation: 'Reducing reality to private sensory flashes is precisely the *nominalism* Peirce attacked in James and British empiricists.',
      },
      3: {
        trapName: 'Platonist Swap Trap',
        whyTempting: 'Both realism and Platonism affirm non-nominalist reality.',
        refutation: 'Peirce was the realist about generals while James leaned nominalistic/empiricist—and Peirce still grounded generals in real natural habits rather than detached Platonic heavens.',
      },
    },
  },
  {
    id: 'schools-q131',
    number: 131,
    tier: 'Advanced',
    subfield: 'pragmatism-positivism',
    topic: 'Logical Empiricism: Carnap’s Internal vs. External Questions',
    sourceAnchor: 'Rudolf Carnap, "Empiricism, Semantics, and Ontology" (1950)',
    stem: 'In "Empiricism, Semantics, and Ontology," how does Rudolf Carnap distinguish "internal" from "external" existence questions regarding abstract entities like numbers or properties?',
    options: [
      'Internal questions require mystical intuition, whereas external questions can be settled decisively by laboratory microscopes',
      'Internal questions are answered logically or empirically inside an accepted linguistic framework, whereas external questions ("Do numbers really exist outside any framework?") are pragmatic choices about whether to adopt the framework',
      'Carnap endorses Platonic realism on external questions, proving mathematical objects inhabit a transcendent realm independently of language',
      'Carnap bans mathematicians and physicists from talking about numbers or propositions lest they fall into Hegelian metaphysics',
    ],
    correctIndex: 1,
    correctExplanation:
      'Carnap resolves Quinean nominalist anxieties by distinguishing questions posed *within* a linguistic framework (e.g., "Is there a prime number > 100?"—trivially analytic/empirical inside the number-framework) from *external* ontological questions ("Are there numbers really?"), which lack theoretical cognitive content unless reinterpreted as practical decisions about whether the number-framework is efficient and fruitful for science.',
    teachingTakeaway:
      'Carnap allows scientists to speak freely of numbers, classes, and properties without committing to Platonist metaphysics—treating ontology choice as pragmatic engineering.',
    distractorAnalysis: {
      0: {
        trapName: 'Mystical-Empirical Swap',
        whyTempting: 'Carnap uses "external" and "internal" metaphorically.',
        refutation: 'Neither type uses mystical intuition or microscopes on abstracta; internal questions use framework rules, while external questions are practical convenience decisions.',
      },
      2: {
        trapName: 'Platonist Attribution Trap',
        whyTempting: 'Carnap defends using abstract mathematical vocabulary.',
        refutation: 'Carnap explicitly rejects Platonist realism as a pseudo-assertion alongside nominalism whenever treated as an external theoretical claim.',
      },
      3: {
        trapName: 'Prohibitionist Nominalism Trap',
        whyTempting: 'Positivists banned metaphysics.',
        refutation: 'Carnap writes ESO specifically so empiricists can safely *accept* abstract semantic and mathematical frameworks without becoming Platonists.',
      },
    },
  },
  {
    id: 'schools-q132',
    number: 132,
    tier: 'Advanced',
    subfield: 'existentialism',
    topic: 'Existentialism: Heidegger on Being-Toward-Death',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §§50–53',
    stem: 'In Being and Time (§§50–53), what does Heidegger mean by authentic "Being-toward-death" (Sein-zum-Tode), and how does it differ from ordinary fear of biological demise?',
    options: [
      'It prescribes morbid brooding over calendars and literal suicide to escape Das Man’s triviality',
      'It denotes the future medical moment when heartbeat ceases, understood identically to an animal perishing',
      'It promises personal immortality of the Cartesian soul outside temporality once Dasein achieves authentic faith',
      'It means owning death as Dasein’s ownmost, non-relational, un-outstrippable possibility ("possibility of impossibility")—individuating choices across a finite whole life',
    ],
    correctIndex: 3,
    correctExplanation:
      'Heidegger distinguishes mere biological "perishing" and clinical "demise" from existential Being-toward-death: unlike a future event waiting down a hallway (which Das Man pacifies by saying "everyone dies eventually, not me right now"), authentic anticipation faces death as a constant non-relational horizon nobody else can die for me—shattering trivial conformity and freeing Dasein to choose its finite possibilities resolutely.',
    teachingTakeaway:
      'Being-toward-death is not gloomy fixation on funerals; it is existential ownership of finitude that clarifies what truly matters in living now.',
    distractorAnalysis: {
      0: {
        trapName: 'Morbid Suicide Trap',
        whyTempting: '"Anticipation of death" sounds dark or self-destructive.',
        refutation: 'Heidegger explicitly distinguishes authentic running-ahead-in-thought (Vorlaufen) from brooding over demise or hastening biological suicide.',
      },
      1: {
        trapName: 'Biological Demise Reduction',
        whyTempting: 'Everyday language uses "death" solely for clinical expiration.',
        refutation: 'Heidegger devotes §§47–49 to separating existential *Tod* from biological perishing (*Verenden*) and medical demise (*Ableben*).',
      },
      2: {
        trapName: 'Immortality Escape Trap',
        whyTempting: 'Traditional philosophy tied death meditation to afterlife preparation.',
        refutation: 'Heidegger brackets afterlife speculation methodologically, analyzing death strictly as Dasein’s finite ontological limit.',
      },
    },
  },
  {
    id: 'schools-q133',
    number: 133,
    tier: 'Advanced',
    subfield: 'existentialism',
    topic: 'Existential Marxism: Sartre’s Practico-Inert',
    sourceAnchor: 'Jean-Paul Sartre, Critique of Dialectical Reason, Vol. 1 (1960), Book I–II',
    stem: 'In his later Critique of Dialectical Reason, what does Sartre name the "practico-inert," and how does it explain historical alienation?',
    options: [
      'Past free human praxis sedimented into worked matter, tools, and institutions that subsequently constrain living agents as alien necessity and unintended counter-finality',
      'An innate biological lethargy preventing human infants from exercising Sartrean choice prior to linguistic training',
      'A purely theoretical category of Husserlian pure mathematics completely divorced from material scarcity',
      'The transcendent Hegelian World-Spirit guiding revolutionary groups effortlessly toward communist harmony',
    ],
    correctIndex: 0,
    correctExplanation:
      'Integrating existentialism with historical materialism, Sartre shows how free praxis stamps itself onto physical matter and institutions—which absorb human activity and recoil back upon people as heavy inertia and "counter-finality" (as when Chinese peasants individually clear forests for farmland, only for deforested soil to cause catastrophic floods destroying everyone’s harvest).',
    teachingTakeaway:
      'The practico-inert bridges early Sartre’s radical freedom with social constraint: our chains are forged not by dead metaphysical destiny, but by past human labor congealed in matter.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Laziness Literalism',
        whyTempting: '"Inert" sounds like passive physical laziness.',
        refutation: 'Sartre uses "practico-inert" dialectically for active human *praxis* frozen into externalized material and institutional inertia.',
      },
      2: {
        trapName: 'Pure Phenomenology Trap',
        whyTempting: 'Early Sartre drew heavily on Husserl.',
        refutation: 'The Critique of Dialectical Reason is grounded explicitly in material scarcity, labor, geography, and economics.',
      },
      3: {
        trapName: 'Teleological Optimism Trap',
        whyTempting: 'Marxist dialectics are often stereotyped as automatic progress.',
        refutation: 'The practico-inert explains alienation, bureaucratic seriality, and tragic counter-finality—never effortless automatic progress.',
      },
    },
  },
  {
    id: 'schools-q134',
    number: 134,
    tier: 'Advanced',
    subfield: 'structuralism-critical',
    topic: 'Post-Structuralism: Deleuze’s Dogmatic Image of Thought',
    sourceAnchor: 'Gilles Deleuze, Difference and Repetition (1968), Ch. 3 ("The Image of Thought")',
    stem: 'In Chapter 3 of Difference and Repetition, why does Gilles Deleuze critique the "dogmatic image of thought" inherited from Aristotle, Descartes, and Kant?',
    options: [
      'Because classical philosophers forgot to verify their claims through Vienna Circle laboratory protocols',
      'Because he wants philosophy to embrace arbitrary factual errors and logical fallacies',
      'Because it models thinking on placid "recognition" and "common sense" (subordinating difference to identity), assuming thought naturally loves truth instead of requiring a shocking encounter to force thinking',
      'Because Deleuze champions Cartesian innate clearness and Kantian fixed categories as the supreme goal of philosophy',
    ],
    correctIndex: 2,
    correctExplanation:
      'Deleuze diagnoses eight interconnected postulates of the "dogmatic image of thought": treating thinking as an innate natural goodwill ("everybody knows..."), modeling cognition on mundane recognition of identical objects ("this is a table"), and viewing mere factual error as thought’s chief obstacle while ignoring deep stupidity and conformist cliché. Genuine thought arises only when violent encounter with an unassimilable sign forces faculties beyond recognition.',
    teachingTakeaway:
      'For Deleuze, "difference in itself" cannot be grasped if philosophy reduces novelty to copies of prior identical concepts.',
    distractorAnalysis: {
      0: {
        trapName: 'Positivist Projection Trap',
        whyTempting: 'Deleuze criticizes traditional metaphysics.',
        refutation: 'Deleuze does not appeal to Vienna Circle verificationism; he practices radical transcendental empiricism and metaphysical creation of concepts.',
      },
      1: {
        trapName: 'Irrationalist Error Trap',
        whyTempting: 'Deleuze critiques treating "error" as thought’s sole negative.',
        refutation: 'Deleuze calls error a trivial schoolboy slip compared to deeper cultural stupidity (bêtise)—not because he wants false beliefs, but to uncover higher problems.',
      },
      3: {
        trapName: 'Representationalist Reversal',
        whyTempting: 'Descartes and Kant are central to Chapter 3.',
        refutation: 'Deleuze targets Descartes ("everybody knows what thinking means") and Kantian common sense as exemplary architects of the representational image he rejects.',
      },
    },
  },
  {
    id: 'schools-q135',
    number: 135,
    tier: 'Advanced',
    subfield: 'structuralism-critical',
    topic: 'Critical Theory: Adorno’s Negative Dialectics (Non-Identity)',
    sourceAnchor: 'Theodor W. Adorno, Negative Dialectics (1966), Introduction & Part II',
    stem: 'In Negative Dialectics, what central error does Theodor Adorno attack in Hegelian "identity thinking," and how does negative dialectics respond?',
    options: [
      'Hegel neglected mathematical symbolic logic, so Adorno replaces dialectics with Carnapian syntax analysis',
      'Concepts inevitably fall short of the singular objects they classify ("objects do not go into their concepts without leaving a remainder"); negative dialectics uses concepts critically to expose that non-identical gap rather than forcing final synthesis',
      'Adorno rejects all conceptual thinking in favor of silent intuition completely divorced from language and history',
      'Adorno demonstrates that capitalist commodity exchange realizes Hegel’s Absolute Spirit peacefully',
    ],
    correctIndex: 1,
    correctExplanation:
      'After Auschwitz shattered confidence in redemptive historical synthesis, Adorno breaks with Hegelian "negation of the negation" yielding positive totality: identifying a particular purely under a concept or exchange-value mutilates what is unique and suffering in it ("the non-identical"). Negative dialectics refuses to abandon concepts (we can only think conceptually), instead turning conceptual critique relentlessly against conceptual hubris ("to use the strength of the subject to break through the fallacy of constitutive subjectivity").',
    teachingTakeaway:
      'Adorno’s Negative Dialectics keeps dialectics open without Hegelian closure: honoring the unassimilated "non-identical" remainder against totalizing systems and exchange equivalence.',
    distractorAnalysis: {
      0: {
        trapName: 'Analytic Positivist Swap',
        whyTempting: 'Adorno debated Karl Popper in the Positivismusstreit.',
        refutation: 'Adorno fiercely criticized logical positivism as uncritical fetishism of given facts—never embracing Carnapian syntax.',
      },
      2: {
        trapName: 'Anti-Conceptual Mysticism Trap',
        whyTempting: 'Critiquing conceptual identity sounds like abandoning concepts.',
        refutation: 'Adorno explicitly warns against Heideggerian anti-conceptual jargon; philosophy can only reach the non-identical *through* concepts critiquing themselves.',
      },
      3: {
        trapName: 'Affirmative Capitalism Inversion',
        whyTempting: 'Adorno draws a structural parallel between conceptual identity and market equivalence.',
        refutation: 'Adorno compares commodity exchange ("making unequal things equal") to identity thinking as a *shared pathology*, never an ideal fulfillment.',
      },
    },
  },
  {
    id: 'schools-q136',
    number: 136,
    tier: 'Advanced',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Nishida’s Absolutely Contradictory Self-Identity',
    sourceAnchor: 'Nishida Kitarō, "The Unity of Opposites" / Last Writings (1939–1945)',
    stem: 'What does late Nishida Kitarō formulate with the paradoxical phrase "absolutely contradictory self-identity" (zettai mujun-teki jiko dōitsu)?',
    options: [
      'A concrete historical reality wherein irreducibly opposing poles—one and many, individual freedom and universal world, life and death—remain genuinely distinct without merging yet mutually constitute one another in ongoing self-negation',
      'A proposal to abolish Aristotle’s principle of non-contradiction inside elementary arithmetic and engineering',
      'A Spinozist claim that finite individuals are illusions wholly swallowed into one static geometric substance',
      'A logical contradiction proving philosophical inquiry is futile and must surrender to arbitrary political force',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rejecting both dualistic separation (which leaves individual and world mutually unintelligible) and flat monism (which dissolves finite individuals into an undifferentiated whole), Nishida uses zettai mujun-teki jiko dōitsu to express how the historical world’s creative continuity holds irreducible opposites together *as* opposites: every finite individual acts freely from itself precisely insofar as it negates and expresses the shared world.',
    teachingTakeaway:
      'Nishida’s "unity of opposites" preserves tension rather than erasing it: individual and world, subject and object, coexist without collapsing into either atomism or static monism.',
    distractorAnalysis: {
      1: {
        trapName: 'Formal-Logic Confusion',
        whyTempting: '"Contradictory identity" sounds like asserting 2 = 3.',
        refutation: 'Nishida addresses the ontological structure of lived history and selfhood (where life constantly contains death), not denying consistency in formal arithmetic.',
      },
      2: {
        trapName: 'Static Monism Trap',
        whyTempting: '"Self-identity" sounds like Parmenidean or Spinozist oneness.',
        refutation: 'Nishida explicitly insists the *many* remain irreducible active individuals rather than illusory ripples in a static substance.',
      },
      3: {
        trapName: 'Irrationalist Surrender Trap',
        whyTempting: 'Paradoxical wording frustrates surface reading.',
        refutation: 'Nishida articulates a disciplined dialectical logic of the concrete historical world, opposing unthinking dogmatism.',
      },
    },
  },
  {
    id: 'schools-q137',
    number: 137,
    tier: 'Advanced',
    subfield: 'kyoto-comparative',
    topic: 'Comparative Philosophy: Kantian Autonomy vs. Nishida’s Inquiry into the Good',
    sourceAnchor: 'Nishida Kitarō, An Inquiry into the Good (1911), Part III–IV; Kant, Groundwork',
    stem: 'In Parts III and IV of An Inquiry into the Good, why does Nishida Kitarō critique Kant’s ethics of autonomous moral duty as an incomplete stage pointing toward religious unity?',
    options: [
      'Because Nishida rejects all moral responsibility and endorses Nietzschean master morality instead',
      'Because Kant bases morality solely on utilitarian pleasure calculations rather than universal respect',
      'Because Kant’s austere separation between rational duty ("ought") and natural inclination traps the self in endless dualistic struggle, whereas true good culminates in selfless love uniting subject and world',
      'Because Nishida proves moral duty comes strictly from following local civic etiquette blindly without inner sincerity',
    ],
    correctIndex: 2,
    correctExplanation:
      'While admiring Kant’s elevation of moral autonomy above selfish utilitarian calculation, Nishida argues in Parts III–IV of An Inquiry into the Good that Kantian formalism retains a dualism between stern commanding reason and resistant natural impulse, leaving the moral agent forever striving against an external "ought." True self-realization blossoms into selfless love and religious consciousness where egoistic opposition melts away.',
    teachingTakeaway:
      'Nishida respects Kant’s anti-hedonism yet criticizes moral dualism: where Kant stops at agonistic duty, Nishida sees ethics opening naturally into self-emptying love.',
    distractorAnalysis: {
      0: {
        trapName: 'Immoralist Confusion',
        whyTempting: 'Critiquing Kantian moralism looks like rejecting morality.',
        refutation: 'Nishida explicitly seeks a *deeper* realization of moral goodness grounded in sincere unity of will, never immoralism.',
      },
      1: {
        trapName: 'Utilitarian Misattribution',
        whyTempting: 'Part III surveys diverse Western ethical theories including utilitarianism.',
        refutation: 'Nishida himself critiques Benthamite utilitarianism sharply in Part III and recognizes Kant as a strict deontologist.',
      },
      3: {
        trapName: 'Conformist Etiquette Trap',
        whyTempting: 'East Asian thought is sometimes stereotyped as purely outer ritualism.',
        refutation: 'Nishida emphasizes deep inner sincerity ("self-realization of pure experience"), rejecting mechanical conformity to social customs.',
      },
    },
  },

  // --- SET III: EXPERT (Q138–Q150) ---
  {
    id: 'schools-q138',
    number: 138,
    tier: 'Expert',
    subfield: 'hellenistic-schools',
    topic: 'Early Stoa: Cleanthes vs. Chrysippus on Phantasia',
    sourceAnchor: 'Sextus Empiricus, Against the Mathematicians VII.228–231, VII.372–373',
    stem: 'In the internal Stoic debate recorded by Sextus Empiricus, why did Chrysippus reject Cleanthes’ literal wax-seal definition of a sensory impression (phantasia) as a physical indentation (typōsis)?',
    options: [
      'Because Chrysippus abandoned Stoic corporealism and declared the ruling soul (hēgemonikon) an immaterial Platonic spirit',
      'Because literal wax-stamping implies new shapes wipe out previous ones—destroying memory and simultaneous complex perceptions—so Chrysippus redefined phantasia as qualitative alteration (heteroiōsis) of soul-pneuma',
      'Because Cleanthes argued impressions enter only through written books while Chrysippus restricted them to vision',
      'Because Chrysippus adopted Academic skepticism and denied any impression could accurately match physical reality',
    ],
    correctIndex: 1,
    correctExplanation:
      'Zeno called an impression a "stamping" (typōsis) in the soul; Cleanthes took this literally like a signet ring pressing ridges and hollows into wax. Chrysippus objected (Sextus M VII.228–231) that if the hēgemonikon literally received geometric reliefs, simultaneous triangle-and-square impressions or accumulated memories would obliterate one another—just as air can simultaneously transmit many different voices without destroying each other, soul-pneuma undergoes qualitative alteration (heteroiōsis).',
    teachingTakeaway:
      'Chrysippus’s shift from literal wax-impression (typōsis) to qualitative alteration (heteroiōsis) preserves Stoic materialism while solving the cognitive problem of memory and multi-feature perception.',
    distractorAnalysis: {
      0: {
        trapName: 'Immaterialist Escape Trap',
        whyTempting: 'Rejecting wax-indentation sounds like rejecting physicalism.',
        refutation: 'Chrysippus remains a strict materialist: qualitative alteration (heteroiōsis) still occurs inside corporeal soul-pneuma.',
      },
      2: {
        trapName: 'Media Confusion Trap',
        whyTempting: 'Typōsis relates etymologically to type and printing.',
        refutation: 'The debate concerns sense-perception and memory inside the soul, not written books.',
      },
      3: {
        trapName: 'Skeptical Defection Trap',
        whyTempting: 'Sextus Empiricus reports the disagreement.',
        refutation: 'Sextus uses this internal dispute to taunt Stoics, whereas Chrysippus refined the definition specifically to *defend* Stoic empiricist epistemology.',
      },
    },
  },
  {
    id: 'schools-q139',
    number: 139,
    tier: 'Expert',
    subfield: 'hellenistic-schools',
    topic: 'Epicurean Canonics vs. Democritean Skepticism',
    sourceAnchor: 'Epicurus, Principal Doctrines 23–24; Lucretius, De Rerum Natura IV.469–521',
    stem: 'Why does Epicurean Canonics insist that "all sensations (aisthēseis) are true" against Democritus’s skeptical verdict that sensible qualities exist merely "by convention"?',
    options: [
      'Because Epicurus claims human eyes never misjudge distant tower shapes or broken oars in water even after rational inference',
      'Because Epicurus denies atoms exist altogether and accepts naive commonsense colors as irreducible substances',
      'Because Democritus defended infallible divine revelations while Epicurus relied solely on mathematical deduction',
      'Because raw sensation is an irrational passive impact registering real incoming eidōla without adding judgment—error enters via mind-added opinion (doxa), and rejecting all senses leaves reason no criterion',
    ],
    correctIndex: 3,
    correctExplanation:
      'Resolving the paradox of Democritean atomism ("by convention sweet, in truth atoms and void"), which threatened to saw off the empirical branch science sits on, Epicurus and Lucretius (DRN IV.469–521, KD 23–24) distinguish passive sensation from mental opinion (prosdoxazomenon): eyes really receive blunted eidōla from a distant square tower (appearing rounded), and error occurs only when reason rashly adds "the stone tower itself is round." Rejecting all sense-reports leaves reason self-refuted without any foot-rule (kanōn).',
    teachingTakeaway:
      'Epicurean "all sensations are true" does not claim every perceptual *judgment* is infallible; it preserves raw sensory reception as the non-negotiable anchor against skeptical collapse.',
    distractorAnalysis: {
      0: {
        trapName: 'Naive Judgment Fallacy',
        whyTempting: 'Saying "all sensations are true" sounds absurdly naive about optical illusions.',
        refutation: 'Lucretius explicitly analyzes optical illusions (square towers looking round, bent oars) to show the *mind’s* hasty inference errs, not the passive sensory contact.',
      },
      1: {
        trapName: 'Anti-Atomist Misreading',
        whyTempting: 'Epicurus rejects Democritus’s skepticism.',
        refutation: 'Epicurus adopts atomism fully from Democritus while modifying atomic weight, swerve, and epistemological Canonics.',
      },
      2: {
        trapName: 'Position Swap Trap',
        whyTempting: 'Democritus and Epicurus were both atomists.',
        refutation: 'Democritus coined the famous skeptical lament ("in reality we know nothing"); Epicurus defended empirical trust in sensation.',
      },
    },
  },
  {
    id: 'schools-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'rationalism-empiricism',
    topic: 'Rationalism: Spinoza’s Ratio vs. Scientia Intuitiva',
    sourceAnchor: 'Spinoza, Ethics Part II, Prop. 40 Schol. 2 & Part V, Props. 25–36',
    stem: 'In Spinoza’s Ethics, what exact epistemic and ethical difference separates "reason" (ratio, second kind of knowledge) from "intuitive knowledge" (scientia intuitiva, third kind)?',
    options: [
      'Ratio relies on fallible hearsay and imagination, whereas scientia intuitiva deduces universal rules purely from sensory induction',
      'Scientia intuitiva offers mystical revelation contradicting geometry, whereas ratio operates inside Cartesian pineal-gland mechanics',
      'Both are necessarily true, yet ratio grasps universal properties via common notions, whereas scientia intuitiva proceeds directly from God’s formal attributes to the singular essence of an individual thing',
      'Ratio suffices for supreme blessedness (beatitudo) on its own, making the third kind an optional poetic ornament in Part V',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Ethics IIP40S2, Spinoza illustrates all three kinds using the Rule of Three (finding the fourth proportional): the first kind (opinion/imagination) relies on hearsay or blind habit; the second kind (ratio) derives the answer validly via Euclid’s general proof ("common notions" true of all bodies); the third kind (scientia intuitiva) sees at a glance how the singular number-relation follows from God’s attributes—which in Part V (VP25–36) generates intellectual love of God (amor Dei intellectualis) and highest blessedness.',
    teachingTakeaway:
      'Unlike ratio’s abstract generalities, scientia intuitiva grasps *individual* things directly in their eternal necessity within God—uniting rational rigor with singular affective transformation.',
    distractorAnalysis: {
      0: {
        trapName: 'First-Kind Confusion',
        whyTempting: 'Empiricists associate "reason" with inductive generalization.',
        refutation: 'Hearsay and confused sensory association belong to Spinoza’s *first* kind of knowledge (imagination), whereas *ratio* is strictly adequate and necessarily true.',
      },
      1: {
        trapName: 'Anti-Geometric Mysticism Trap',
        whyTempting: '"Intuitive" sounds non-rational or mystical.',
        refutation: 'Spinoza insists scientia intuitiva is an intellectual, fully rational grasp illustrated by immediate mathematical proportional insight.',
      },
      3: {
        trapName: 'Part V Minimizing Trap',
        whyTempting: 'Part IV already presents the Free Person guided by ratio.',
        refutation: 'In Part VP25–33, Spinoza explicitly states the mind’s highest striving and greatest contentment arise strictly from the *third* kind of knowledge.',
      },
    },
  },
  {
    id: 'schools-q141',
    number: 141,
    tier: 'Expert',
    subfield: 'rationalism-empiricism',
    topic: 'Rationalism: Leibniz on Compossibility & Best Possible World',
    sourceAnchor: 'G.W. Leibniz, Theodicy §§8–10; Monadology §§53–55; Letter to Bourguet',
    stem: 'How does Leibniz’s concept of "compossibility" protect his "best of all possible worlds" thesis against both Spinozist necessitarianism and naive Panglossian optimism?',
    options: [
      'Not all individually possible substances can coexist coherently in one world ("incompossibility"), so God chooses the world maximizing total perfection and variety-with-order rather than eliminating every local imperfection',
      'God could easily create a single world containing every possible perfection with zero evil or limitation, yet chooses slight suffering merely to test mortals',
      'Every logically possible individual already exists necessarily inside this world just as Spinoza argued in Ethics IP16',
      'Leibniz concedes God did not know which world was best prior to creation and improved it piecemeal afterward',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because each monad’s complete individual concept mirrors its entire universe, certain possible individuals cannot belong to the same harmony (e.g., Judas repenting vs. Judas betraying belong to mutually incompatible total worlds—they are not *compossible*). God’s wisdom surveys infinitely many maximal compossible worlds and freely chooses the single world maximizing essences/order-with-richness—which permits local evils only when inextricably bound up with greater global harmony.',
    teachingTakeaway:
      'Voltaire’s Candide satirized Leibniz by assuming "best" meant "painless"; Leibniz meant mathematically optimal compossible richness governed by simple universal laws.',
    distractorAnalysis: {
      1: {
        trapName: 'Unconstrained Omnipotence Trap',
        whyTempting: 'Critics ask why an omnipotent God couldn’t just remove Judas’s sin while keeping everything else good.',
        refutation: 'Changing one predicate alters the entire world’s interconnected harmony; removing a precondition can yield a less perfect total world overall.',
      },
      2: {
        trapName: 'Spinozist Plenitude Trap',
        whyTempting: 'Both Leibniz and Spinoza hold rationalist views of divine perfection.',
        refutation: 'Spinoza’s Ethics IP16 asserts everything conceivable actually exists; Leibniz introduces *compossibility* explicitly to keep infinitely many possible worlds *unactualized*, saving divine free choice.',
      },
      3: {
        trapName: 'Trial-and-Error Creation Trap',
        whyTempting: 'Modern process theology imagines an evolving deity.',
        refutation: 'Leibniz insists God chooses with omniscient foresight once at creation (pre-established harmony), mocking Newtonian "watch-winding" interventions.',
      },
    },
  },
  {
    id: 'schools-q142',
    number: 142,
    tier: 'Expert',
    subfield: 'idealism-critique',
    topic: 'German Idealism: Fichte’s Critique of Kant’s Thing-in-Itself',
    sourceAnchor: 'J.G. Fichte, Second Introduction to the Wissenschaftslehre (1797), §§5–6',
    stem: 'In the Second Introduction to the Wissenschaftslehre, what fatal self-contradiction does Fichte diagnose in orthodox Kantian interpreters who retain the "thing-in-itself" (Ding an sich) as the cause of sensations?',
    options: [
      'They failed to notice Kant secretly embraced Berkeley’s theological immaterialism in the B-edition Refutation of Idealism',
      'They illegitimately apply the category of causality—which Kant himself restricted strictly to phenomenal appearances—to a transcendent thing-in-itself beyond all possible experience',
      'They confused Kant’s synthetic a priori judgments with Humean habits of association',
      'They reduced all human moral duty to Epicurean atomic swerves outside space and time',
    ],
    correctIndex: 1,
    correctExplanation:
      'Echoing and sharpening Jacobi’s famous dictum ("Without the thing-in-itself one cannot enter the Critique, and with it one cannot remain inside"), Fichte targets Kantians like Reinhold who invoke an external Ding an sich affecting sensibility to produce raw sensory content: since Kant’s Transcendental Analytic restricts causality strictly to objects of possible experience, claiming a noumenal thing *causes* impressions violates Kant’s own foundational restriction.',
    teachingTakeaway:
      'Fichte’s elimination of the external thing-in-itself marks the pivot from Kantian Critical Idealism to Post-Kantian German Idealism.',
    distractorAnalysis: {
      0: {
        trapName: 'Berkeleyan Attribution Trap',
        whyTempting: 'Early reviewers (Garve-Feder) accused Kant of Berkeleyanism.',
        refutation: 'Kant explicitly repudiated Berkeley in the B-edition Refutation of Idealism; Fichte’s critique turns on *causality*, not Berkeleyan ideas.',
      },
      2: {
        trapName: 'Humean Conflation Trap',
        whyTempting: 'Causality is the key term.',
        refutation: 'Reinhold and Jacobi were not confusing Kant with Hume—they took Kant’s own phenomenal restriction on causality and exposed its clash with transcendent affection.',
      },
      3: {
        trapName: 'Hellenistic Anachronism Trap',
        whyTempting: 'Both involve freedom and determinism.',
        refutation: 'Fichte’s Second Introduction conducts an internal transcendental critique of post-Kantian epistemology, wholly unrelated to Epicurean atomism.',
      },
    },
  },
  {
    id: 'schools-q143',
    number: 143,
    tier: 'Expert',
    subfield: 'pragmatism-positivism',
    topic: 'Neopragmatism: Rorty’s Liberal Ironism',
    sourceAnchor: 'Richard Rorty, Contingency, Irony, and Solidarity (1989), Ch. 4 ("Private Irony and Liberal Hope")',
    stem: 'In Contingency, Irony, and Solidarity, how does Richard Rorty hold together "liberalism" and "ironism" without claiming metaphysical foundations for human rights?',
    options: [
      'By separating private ironist self-creation (recognizing one’s "final vocabulary" is historically contingent) from public liberal solidarity anchored in shared sensitivity to cruelty and humiliation rather than universal rational truth',
      'By deducing universal human rights from Kant’s Categorical Imperative and Habermas’s discourse ethics as metaphysically necessary',
      'By arguing liberal politics must impose ironic philosophical skepticism forcibly on every citizen’s private faith',
      'By defining cruelty as an objective Platonic Form directly intuited through Peirce’s scholastic realism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rorty borrows Judith Shklar’s definition of liberals as those who think "cruelty is the worst thing we do," and defines an ironist as one who faces radical doubts about her own "final vocabulary" knowing no neutral metaphysical court can ground it; rather than synthesizing private sublime self-fashioning (Nietzsche/Nabokov/Derrida) with public justice into one philosophical system, Rorty keeps private irony and public solidarity distinct—expanding empathy through novels and journalism rather than metaphysics.',
    teachingTakeaway:
      'Rorty’s liberal ironism abandons the quest to fuse private perfection and public justice into one foundational theory, trusting historical imagination and anti-cruelty solidarity instead.',
    distractorAnalysis: {
      1: {
        trapName: 'Kantian-Habermasian Synthesis Trap',
        whyTempting: 'Habermas also defends liberal democratic solidarity post-metaphysically.',
        refutation: 'Rorty explicitly breaks with both Kantian universal reason and Habermas’s universal validity claims as residual foundationalism.',
      },
      2: {
        trapName: 'Public Irony Confusion',
        whyTempting: 'Rorty calls the ideal citizen a "liberal ironist."',
        refutation: 'Rorty explicitly argues public solidarity does *not* require citizens to share ironic metaphysical skepticism—private irony belongs to self-creation, while public discourse centers avoiding cruelty.',
      },
      3: {
        trapName: 'Platonist Realism Trap',
        whyTempting: 'Rorty treats avoiding cruelty very seriously.',
        refutation: 'Rorty calls himself an anti-essentialist nominalist, rejecting Platonic Forms and Peircean scholastic realism alike.',
      },
    },
  },
  {
    id: 'schools-q144',
    number: 144,
    tier: 'Expert',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Logic of Sokuhi ("Is / Is-Not")',
    sourceAnchor: 'Nishida Kitarō, "The Logic of Place and the Religious Worldview" (1945); Nishitani, Religion and Nothingness Ch. 4',
    stem: 'Why do Nishida Kitarō and D.T. Suzuki invoke the Mahāyāna Diamond Sutra logic of sokuhi ("A is not-A; therefore it is A") in Kyoto School ontology?',
    options: [
      'To claim everyday propositions in formal science and bookkeeping hold simultaneously true and false by arbitrary whim',
      'To endorse a Hegelian progressive timeline where A turns into not-A centuries later and merges into a third higher state',
      'To argue that concrete nouns like "fire" and "self" represent eternal unchanging substances beneath shifting illusions',
      'To articulate non-substantial dependent co-origination: a concrete thing exists authentically ("is A") solely insofar as it has no fixed self-nature ("is not-A") and empties itself into relational interdependence',
    ],
    correctIndex: 3,
    correctExplanation:
      'Adopted from Prajñāpāramitā/Diamond Sutra formulas ("Buddha taught that no-dharmas are dharmas; therefore they are called dharmas") and formalized by D.T. Suzuki and late Nishida, the logic of sokuhi expresses simultaneous negation-and-affirmation: fire *is* truly fire (burns, gives warmth) precisely because it lacks an isolated self-subsistent essence ("not-fire" apart from oxygen, wood, and conditions). It expresses non-dual emptiness rather than trivial logical incoherence.',
    teachingTakeaway:
      'The logic of sokuhi ("A is non-A, therefore A") is Kyoto philosophy’s signature shorthand for how radical emptiness (Śūnyatā) grounds concrete affirmation.',
    distractorAnalysis: {
      0: {
        trapName: 'Dialetheist Whim Trap',
        whyTempting: 'Saying "A is not-A" superficially resembles violating Aristotle’s Law of Non-Contradiction.',
        refutation: 'Sokuhi operates on two levels—denying fixed substantial essence (*svabhāva*) while affirming dependent conventional identity—never licensing random empirical falsehoods.',
      },
      1: {
        trapName: 'Temporal Hegelianism Trap',
        whyTempting: 'Both Hegel and Kyoto thinkers use dialectical negation.',
        refutation: 'Sokuhi describes simultaneous ontological interdependence (inverse correspondence / emptiness) rather than a sequential historical synthesis.',
      },
      2: {
        trapName: 'Substantialist Essentialism Trap',
        whyTempting: 'The conclusion affirms "therefore it *is* A."',
        refutation: 'Traditional eternalist essences are precisely what "is not-A" negates before returning A in emptiness.',
      },
    },
  },
  {
    id: 'schools-q145',
    number: 145,
    tier: 'Expert',
    subfield: 'existentialism',
    topic: 'Existentialism: Nietzsche’s Perspectivism (Genealogy III.12)',
    sourceAnchor: 'Friedrich Nietzsche, On the Genealogy of Morality (1887), Third Essay §12',
    stem: 'In On the Genealogy of Morality III.12, why does Nietzsche reject the ideal of "pure, will-less, painless, timeless knowledge" WITHOUT sliding into "all perspectives are equally true"?',
    options: [
      'He argues perspective is an illusion and restores a Cartesian God’s-eye view through mathematical physics',
      'He restricts perspectivism solely to poetry and music while leaving natural science strictly non-perspectival',
      'He calls an "eye turned in no particular direction" absurd, yet insists the more varied eyes and active affects we enlist toward a thing, the fuller and more "objective" our concept becomes',
      'He asserts every individual prejudice is infallible and forbids criticizing errors in interpretation',
    ],
    correctIndex: 2,
    correctExplanation:
      'Critiquing Schopenhauerian and ascetic ideals of "pure, will-less contemplation," Nietzsche writes in Genealogy III.12: "There is *only* a perspective seeing, *only* a perspective ‘knowing’; and the *more* affects we allow to speak about one thing, the *more* eyes, different eyes, we can use to observe one thing, the more complete will our ‘concept’ of this thing, our ‘objectivity,’ be." Eliminating affects altogether would castrate the intellect rather than purify it.',
    teachingTakeaway:
      'Nietzschean perspectivism redefines objectivity *additively* (multiplying disciplined viewpoints) rather than subtractively (stripping away every viewpoint into an impossible "view from nowhere").',
    distractorAnalysis: {
      0: {
        trapName: 'Ascetic Absolutism Trap',
        whyTempting: 'Nietzsche uses the word "objectivity" in quotation marks.',
        refutation: 'Nietzsche explicitly ridicules "contemplation without interest" and an eye turned in no direction as nonsensical contradictions.',
      },
      1: {
        trapName: 'Two-Cultures Split Trap',
        whyTempting: 'Readers often quarantine perspectivism inside aesthetics.',
        refutation: 'Nietzsche extends perspectivism explicitly to *all* knowing ("*only* a perspective knowing"), including physics and psychology.',
      },
      3: {
        trapName: 'Equal-Validity Relativism Trap',
        whyTempting: 'Denying one absolute perspective is routinely caricatured as "every opinion is equally valid."',
        refutation: 'Nietzsche ranks interpretations rigorously—comparing richer, multi-affectively tested inquiry against narrow, life-denying ressentiment distortions.',
      },
    },
  },
  {
    id: 'schools-q146',
    number: 146,
    tier: 'Expert',
    subfield: 'existentialism',
    topic: 'Existentialism: Heidegger’s Care (Sorge) & Sartre’s Situation',
    sourceAnchor: 'Martin Heidegger, Being and Time §41; Jean-Paul Sartre, Being and Nothingness, Part IV Ch. 1.3',
    stem: 'Compare Heidegger’s tripartite structure of "Care" (Sorge) in Being and Time §41 with Sartre’s account of radical responsibility under "coefficients of adversity" in Being and Nothingness IV.1.3: what subtle misconception do BOTH thinkers refute?',
    options: [
      'Both show human agency is causally omnipotent and can bend physical mountains or past history arbitrarily by sheer willpower',
      'Both reduce human existence to passive mechanical thrownness where future projection and freedom are impossible',
      'Both argue authentic responsibility belongs exclusively to isolated geniuses who never dwell alongside worldly entities or situations',
      'Both reject "omnipotent willpower" voluntarism: Heidegger grounds future projection in "thrownness" (facticity) and falling, while Sartre insists freedom doesn’t control physical obstacles ("coefficients of adversity"), only the meaning and stance chosen toward them',
    ],
    correctIndex: 3,
    correctExplanation:
      'Heidegger defines Care (Sorge) as "ahead-of-itself-Being-already-in-(the-world) as Being-alongside-(entities encountered within-the-world)"—inseparably fusing free projection (existentiality), unchosen historical/bodily facticity (thrownness), and everyday absorption (falling). Parallelly, Sartre explains in IV.1.3 ("Freedom and Responsibility") that declaring myself "responsible for the war" does not mean I magically caused or control external "coefficients of adversity" (like rock cliffs or wars); rather, freedom always exists *in situation*—choosing what meaning and action to take in face of brute resistance.',
    teachingTakeaway:
      'Neither Heidegger nor Sartre preaches omnipotent fantasy freedom: existential agency always projects *within* unchosen thrownness and stubborn material resistance.',
    distractorAnalysis: {
      0: {
        trapName: 'Superman Voluntarism Caricature',
        whyTempting: 'Sartre’s phrase "man is condemned to be free" sounds like omnipotence.',
        refutation: 'Sartre explicitly defines freedom not as "obtaining what one wishes" (causal power) but as "determining oneself to wish" amid unyielding coefficients of adversity.',
      },
      1: {
        trapName: 'Fatalist Thrownness Collapse',
        whyTempting: 'Heidegger stresses that Dasein never chose its own birth or epoch.',
        refutation: 'Thrownness is always paired with "ahead-of-itself" existential projection inside Care—never passive mechanical determinism.',
      },
      2: {
        trapName: 'Worldless Individualism Trap',
        whyTempting: 'Existentialism prizes individual authenticity.',
        refutation: 'Care explicitly includes Being-already-in-a-world alongside things and others, and Sartre insists consciousness is always situated in a world.',
      },
    },
  },
  {
    id: 'schools-q147',
    number: 147,
    tier: 'Expert',
    subfield: 'structuralism-critical',
    topic: 'Post-Structuralism: Foucault’s "Death of Man"',
    sourceAnchor: 'Michel Foucault, The Order of Things (1966), Ch. 9–10',
    stem: 'What exactly does Michel Foucault signify in the famous closing sentence of The Order of Things predicting that "man would be erased, like a face drawn in sand at the edge of the sea"?',
    options: [
      'A pessimistic biological prophecy that nuclear war or ecological collapse will wipe out Homo sapiens soon',
      'The historical disappearance of a specific modern epistemic figure ("Man" as the post-Kantian empirico-transcendental doublet), not biological extinction or hatred of real people',
      'An existentialist celebration proclaiming Sartrean sovereign human consciousness will triumph eternally',
      'A structuralist proof that human languages have stopped evolving since the nineteenth century',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Chapter 9 ("Man and His Doubles") and Chapter 10, Foucault argues that before the late eighteenth century "Man" did not exist as an object-and-ground of knowledge: the Classical épistémè knew representation without an anthropological foundation, whereas Modernity invented Man as an unstable "empirico-transcendental doublet" (simultaneously an empirical object studied by biology/economics/linguistics and the transcendental source making those sciences possible). As language returns to center stage in modern structural thought, that specific post-Kantian configuration may dissolve.',
    teachingTakeaway:
      'Foucault’s "anti-humanism" targets the unstable Kantian-anthropological epistemic category of "Man," never human beings’ concrete dignity or biological survival.',
    distractorAnalysis: {
      0: {
        trapName: 'Apocalyptic Literalism Trap',
        whyTempting: 'The poetic beach metaphor sounds like human extinction.',
        refutation: 'Foucault is diagnosing archaeological shifts in epistemic frameworks ("before the end of the eighteenth century, man did not exist"), not biological extinction.',
      },
      2: {
        trapName: 'Sartrean Humanism Reversal',
        whyTempting: 'Sartre famously defended existentialism as a humanism.',
        refutation: 'The Order of Things was widely read as a direct structuralist/archaeological blow against Sartrean sovereign subjectivity.',
      },
      3: {
        trapName: 'Linguistic Stasis Trap',
        whyTempting: 'Foucault discusses philology and modern literature in Chapter 10.',
        refutation: 'Foucault emphasizes the *re-emergence* and autonomous dispersion of language breaking out of classical representation, not linguistic freezing.',
      },
    },
  },
  {
    id: 'schools-q148',
    number: 148,
    tier: 'Expert',
    subfield: 'structuralism-critical',
    topic: 'Post-Structuralism: Derrida’s Deconstruction of Saussure',
    sourceAnchor: 'Jacques Derrida, Of Grammatology (1967), Part I, Ch. 2 ("Linguistics and Grammatology")',
    stem: 'In Of Grammatology (Part I, Ch. 2), how does Jacques Derrida turn Ferdinand de Saussure’s own linguistic premises against Saussure’s subordination of writing to speech?',
    options: [
      'If linguistic signs are arbitrary and carry meaning solely via negative differences without positive terms, then spoken signs already depend on the spacing, repeatability, and non-presence ("arche-writing") Saussure blamed on external writing',
      'Derrida demonstrates phonetically that written alphabetic letters actually preceded human vocal cords historically by millennia',
      'Derrida rejects Saussure’s arbitrariness principle completely and restores Cratylus’s natural resemblance between words and things',
      'Derrida proves spoken utterances convey pure self-present mental intentions transparently without any differential trace',
    ],
    correctIndex: 0,
    correctExplanation:
      'While praising Saussure for dismantling natural sign-essences via arbitrariness and pure difference, Derrida notes Saussure inconsistently attacks writing as an unnatural "tyranny" contaminating living speech—and yet uses writing as his prime analogy for differential linguistic structure! If no positive self-identical phoneme or concept exists outside differential referral and trace, then spoken language already exhibits the very structure of writing ("arche-writing"), refuting phonocentrism from inside.',
    teachingTakeaway:
      'Deconstruction works parasitically from within: Derrida uses Saussure’s radical insight ("differences without positive terms") to dismantle Saussure’s residual logocentrism.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Prehistory Misreading',
        whyTempting: 'Saying writing precedes speech sounds like an archaeological claim about Sumerian tablets.',
        refutation: 'Derrida explicitly distinguishes *arche-writing* (the transcendental/structural condition of all sign systems) from empirical historical script.',
      },
      2: {
        trapName: 'Cratylan Regression Trap',
        whyTempting: 'Derrida critiques Saussure.',
        refutation: 'Derrida *deepens* Saussure’s anti-naturalism rather than retreating to natural word-object resemblance.',
      },
      3: {
        trapName: 'Logocentric Inversion Trap',
        whyTempting: 'Phonocentrism champions living voice as pure presence.',
        refutation: 'Pure self-present vocal intention is precisely the metaphysical myth Derrida deconstructs throughout Of Grammatology and Speech and Phenomena.',
      },
    },
  },
  {
    id: 'schools-q149',
    number: 149,
    tier: 'Expert',
    subfield: 'structuralism-critical',
    topic: 'Critical Theory: Horkheimer & Adorno on Instrumental Reason',
    sourceAnchor: 'Max Horkheimer & Theodor W. Adorno, Dialectic of Enlightenment (1944/1947), Ch. 1 ("The Concept of Enlightenment")',
    stem: 'In the opening chapter of Dialectic of Enlightenment, why do Max Horkheimer and Theodor Adorno claim that "myth is already enlightenment, and enlightenment reverts to mythology"?',
    options: [
      'Because they urge humanity to abandon scientific medicine and return to ancient Homeric polytheistic sacrifices',
      'Because Enlightenment thinkers mistakenly believed ancient Greek myths were literal reports of empirical laboratory experiments',
      'Because Enlightenment reduces reason to mathematical-instrumental domination over nature—which flattens qualitative singularity into interchangeable equivalence and ends up subjugating humans to blind social machinery like fatalistic myth',
      'Because Habermas demonstrated that communicative speech acts cannot function without mythic religious symbols',
    ],
    correctIndex: 2,
    correctExplanation:
      'Written during WWII exile, Dialectic of Enlightenment traces a tragic self-undermining: ancient myth already tried to name and master threatening nature, while modern Enlightenment disenchanted the world through formal calculative mastery—yet by stripping reason of substantive ends (objective reason) and reducing thought to pure means-end domination ("anything that does not conform to calculation is suspect"), instrumental reason turns human beings into standardized objects inside totalitarianism and the Culture Industry.',
    teachingTakeaway:
      'Horkheimer and Adorno do not reject Enlightenment out of anti-modern nostalgia; they perform immanent critique so Enlightenment can reflect on its own blind drive to dominate.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Modern Primitivism Trap',
        whyTempting: 'Calling enlightenment "mythic" sounds like rejecting science altogether.',
        refutation: 'In their Preface, Horkheimer and Adorno insist freedom in society is *inseparable* from enlightenment thinking—seeking to save enlightenment from self-destruction.',
      },
      1: {
        trapName: 'Literal Historiography Confusion',
        whyTempting: 'They analyze Homer’s Odyssey in Excursus I.',
        refutation: 'Their thesis concerns structural logic of domination and calculative equivalence, not claims about Enlightenment scholars misreading Homer as lab notes.',
      },
      3: {
        trapName: 'Habermasian Anachronism Trap',
        whyTempting: 'Habermas is the second-generation Frankfurt School heir.',
        refutation: 'Habermas actually *criticized* Dialectic of Enlightenment in The Philosophical Discourse of Modernity for exaggerating totalizing critique of reason.',
      },
    },
  },
  {
    id: 'schools-q150',
    number: 150,
    tier: 'Expert',
    subfield: 'kyoto-comparative',
    topic: 'Comparative Philosophy: Heidegger’s Nothingness vs. Nishitani’s Śūnyatā',
    sourceAnchor: 'Nishitani Keiji, Religion and Nothingness (1961), Ch. 3; The Self-Overcoming of Nihilism (1949), Ch. 8',
    stem: 'In Religion and Nothingness and The Self-Overcoming of Nihilism, why does Nishitani Keiji argue that even Martin Heidegger’s "Nothingness" (das Nichts) stops one step short of true Śūnyatā?',
    options: [
      'Because Heidegger reduced Being and Nothingness entirely to physicalist Vienna Circle protocol sentences',
      'Because Nishitani accepts Descartes’s immortal res cogitans while criticizing Heidegger for questioning substantial souls',
      'Because Heidegger never confronted existential Angst or mortality in Being and Time, focusing purely on abstract mathematics',
      'Because Heidegger still frames Nothingness as the negative veil or horizon *around* Being and Dasein’s finite existence, whereas Śūnyatā empties Being and Dasein equally from within without reifying "Nothing" as an eerie backdrop',
    ],
    correctIndex: 3,
    correctExplanation:
      'Having studied directly under Heidegger in Freiburg, Nishitani credits Heidegger with shattering Western substance-metaphysics by revealing how Dasein holds itself out into Nothingness (das Nichts) in Angst; yet Nishitani diagnoses a subtle trace of reification—because Heidegger still speaks of Nothingness as a mysterious "something" encountered *by* Dasein as the shadow/veil of Being, rather than piercing through to absolute Emptiness (Śūnyatā), where "emptiness is itself form" and everyday life shines wholly free of ontological grasping.',
    teachingTakeaway:
      'Nishitani’s engagement with Heidegger exemplifies Kyoto School comparative rigor: honoring Western existential ontology while pressing beyond Being-vs-Nothingness duality into non-substantial Śūnyatā.',
    distractorAnalysis: {
      0: {
        trapName: 'Positivist Assimilation Trap',
        whyTempting: 'Carnap attacked Heidegger’s "Nothing" in 1932.',
        refutation: 'Heidegger fiercely opposed positivism, and Nishitani engages Heidegger’s existential phenomenology empathetically rather than via logical syntax.',
      },
      1: {
        trapName: 'Cartesian Reversal Trap',
        whyTempting: 'Both discuss the subject’s relation to world.',
        refutation: 'Nishitani follows Buddhist non-self (anatman) and rejects Cartesian soul-substances even more radically than Heidegger.',
      },
      2: {
        trapName: 'Heidegger Neglect Caricature',
        whyTempting: 'Makes Heidegger sound like a formal logician.',
        refutation: 'Being-toward-death and Angst are famously central to Being and Time—which is precisely why Nishitani respects Heidegger as the deepest Western threshold toward Śūnyatā.',
      },
    },
  },
];

