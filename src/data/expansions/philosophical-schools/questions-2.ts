import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  // SET IV: BASIC (Q151–Q159) — 9 Questions
  {
    id: 'schools-q151',
    number: 151,
    tier: 'Basic',
    subfield: 'hellenistic-schools',
    topic: 'Epicureanism: Justice as Reciprocal Compact',
    sourceAnchor: 'Epicurus, Principal Doctrines (Kyriai Doxai) 31–38',
    stem: 'In Principal Doctrines 31–38, how does Epicurus explain the origin and nature of justice?',
    options: [
      'As an eternal, unchanging Platonic Form independent of human history',
      'As a divine commandment issued directly by Olympian deities to enforce piety',
      'As a mutual pact not to harm or be harmed, valid where and while it serves utility',
      'As an innate rational imperative valid regardless of social consequences',
    ],
    correctIndex: 2,
    correctExplanation:
      'Epicurus writes in KD 31 and 33 that justice is "nothing in itself," but a pledge of reciprocal utility in social dealings not to harm or be harmed—losing its validity if laws cease to prove mutually advantageous (KD 37–38).',
    teachingTakeaway:
      'Epicurean justice is conventionalist and instrumental rather than eternal or intrinsic: contracts exist to secure communal peace for ataraxia.',
    distractorAnalysis: {
      0: {
        trapName: 'Platonic Essentialism Trap',
        whyTempting: 'Classical Greek philosophy often treats justice as a transcendent eternal reality.',
        refutation: 'KD 33 explicitly denies that justice is anything in itself apart from human agreements.',
      },
      1: {
        trapName: 'Divine Command Intrusion',
        whyTempting: 'Ancient laws were frequently attributed to the gods.',
        refutation: 'Epicurean gods live blissfully in the intermundia and neither legislate nor punish human affairs.',
      },
      3: {
        trapName: 'Kantian/Stoic Deontology Trap',
        whyTempting: 'Moral philosophy often treats justice as unconditional duty.',
        refutation: 'Epicurus insists in KD 37 that a law lacking mutual utility ceases to possess the nature of justice.',
      },
    },
  },
  {
    id: 'schools-q152',
    number: 152,
    tier: 'Basic',
    subfield: 'hellenistic-schools',
    topic: 'Stoicism: Marcus Aurelius on Cosmopolis & Inner Citadel',
    sourceAnchor: 'Marcus Aurelius, Meditations IV.3–4, VIII.48',
    stem: 'In Marcus Aurelius’s Meditations, how do the concepts of the "inner citadel" (hēgemonikon) and cosmic citizenship fit together?',
    options: [
      'Retreating inward frees the rational ruling center from passion so one can fulfill shared civic duties in the cosmic polis',
      'Withdrawing to the inner citadel requires abandoning all political responsibility toward fellow humans',
      'Cosmic citizenship means obeying local custom uncritically without consulting universal reason',
      'The inner citadel is a mystical soul-trance that leaves the physical body completely insensible',
    ],
    correctIndex: 0,
    correctExplanation:
      'Marcus urges withdrawing into one’s own rational ruling center (IV.3, VIII.48) precisely to restore equanimity and recall that, because all humans share universal logos, we are fellow citizens of one cosmic city (IV.4) obligated to act for the common good.',
    teachingTakeaway:
      'Stoic inward retreat is not antisocial escapism; calming the hēgemonikon equips the agent to serve the cosmopolis without resentment.',
    distractorAnalysis: {
      1: {
        trapName: 'Epicurean Retreat Conflation',
        whyTempting: 'Epicurus advised "live unnoticed" (lathe biosas) away from politics.',
        refutation: 'As both Stoic and Roman emperor, Marcus insists humans are made for cooperation like upper and lower rows of teeth (II.1).',
      },
      2: {
        trapName: 'Relativist Conformity Trap',
        whyTempting: 'Marcus speaks respectfully of civic duty and Roman identity.',
        refutation: 'For Marcus, universal rational law (logos) outranks parochial conventions whenever they conflict.',
      },
      3: {
        trapName: 'Neoplatonic Ecstasy Confusion',
        whyTempting: 'Later Roman antiquity features Plotinian mystical ascent.',
        refutation: 'Marcus describes practical cognitive self-correction within everyday imperial life, not ecstatic trance.',
      },
    },
  },
  {
    id: 'schools-q153',
    number: 153,
    tier: 'Basic',
    subfield: 'rationalism-empiricism',
    topic: 'Rationalism: Descartes on Objective vs. Formal Reality',
    sourceAnchor: 'Descartes, Meditations on First Philosophy III (AT VII 40–42)',
    stem: 'In Meditation III, how does Descartes distinguish an idea’s "formal reality" from its "objective reality"?',
    options: [
      'Formal reality belongs only to geometric figures, whereas objective reality belongs to sensory illusions',
      'Formal reality is mind-independent physical truth, whereas objective reality is public consensus',
      'Formal reality belongs to false ideas, whereas objective reality belongs exclusively to innate mathematical axioms',
      'Formal reality is the idea’s existence as a mode of thinking, whereas objective reality is the degree of perfection it represents',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Meditation III, Descartes argues that every idea considered purely as a mental modification shares the same modest "formal reality," whereas ideas differ radically in their "objective reality"—the representational content or degree of perfection exhibited by what they depict (e.g., God vs. a stone).',
    teachingTakeaway:
      'In early modern terminology, "objective" meant "present to the mind as an object of representation," the reverse of modern usage.',
    distractorAnalysis: {
      0: {
        trapName: 'Platonic Geometry Trap',
        whyTempting: 'Descartes famously discusses geometric essences in Meditation V.',
        refutation: 'Formal and objective reality apply to all ideas in Meditation III, not solely geometry vs. illusions.',
      },
      1: {
        trapName: 'Modern "Objective" Anachronism',
        whyTempting: 'Today "objective" means mind-independent and factual.',
        refutation: 'Descartes uses "objective reality" specifically for representational content inside an idea, not mind-independent consensus.',
      },
      2: {
        trapName: 'Cartesian Error Confusion',
        whyTempting: 'Meditation IV addresses true versus false judgments.',
        refutation: 'Descartes introduces formal vs. objective reality in Meditation III before his Meditation IV theory of error.',
      },
    },
  },
  {
    id: 'schools-q154',
    number: 154,
    tier: 'Basic',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Hume’s Copy Principle & Missing Shade of Blue',
    sourceAnchor: 'Hume, An Enquiry Concerning Human Understanding II (SBN 17–21)',
    stem: 'What does Hume’s "Copy Principle" assert, and how does he react to the thought experiment of the "missing shade of blue"?',
    options: [
      'All ideas copy prior impressions, except innate ideas of substance; the shade confirms innate geometry',
      'All simple ideas derive from antecedent impressions, yet he admits the missing shade as a singular, negligible counterexample',
      'Impressions are weak copies of ideas, and the missing shade refutes empiricism altogether',
      'Complex ideas cannot be formed by imagination, so the missing shade proves divine illumination',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Enquiry II, Hume argues that all simple ideas are fainter copies of antecedent sensory or reflective impressions, yet candidly concedes that someone shown a gradient of blues with one shade omitted could imagine that missing shade—dismissing it as too singular to overturn his general maxim.',
    teachingTakeaway:
      'Hume’s famous admission shows his intellectual honesty and empiricist modesty: the Copy Principle is an empirical generalization rather than an infallible dogma.',
    distractorAnalysis: {
      0: {
        trapName: 'Lockean Substance Blend',
        whyTempting: 'Locke also discussed ideas of substance.',
        refutation: 'Hume rejects innate ideas and treats the idea of substance as an ungrounded fiction of imagination.',
      },
      2: {
        trapName: 'Copy Direction Reversal',
        whyTempting: 'Hume compares lively impressions with faint ideas.',
        refutation: 'Hume reverses the pair here: ideas copy impressions, not vice versa, and he refuses to abandon the principle over one anomaly.',
      },
      3: {
        trapName: 'Malebranchean Illumination Trap',
        whyTempting: 'Early modern rationalists invoked divine illumination.',
        refutation: 'Hume explicitly treats the imagination as freely combining simple ideas (like golden mountains), with the missing shade as a rare exception.',
      },
    },
  },
  {
    id: 'schools-q155',
    number: 155,
    tier: 'Basic',
    subfield: 'idealism-critique',
    topic: 'Hegelian Idealism: Civil Society vs. the State',
    sourceAnchor: 'Hegel, Elements of the Philosophy of Right §§182–260',
    stem: 'In Hegel’s Elements of the Philosophy of Right, how does "Civil Society" (bürgerliche Gesellschaft) differ from the rational "State" within Ethical Life (Sittlichkeit)?',
    options: [
      'Civil society is an ancient feudal hierarchy, whereas the State abolishes all private property',
      'Civil society represents pure religious contemplation, whereas the State governs only foreign wars',
      'Civil society is the arena of particular self-interest and market exchange, whereas the State realizes conscious universal freedom',
      'Civil society belongs exclusively to Abstract Right, whereas the State belongs to subjective Moralität',
    ],
    correctIndex: 2,
    correctExplanation:
      'Within Sittlichkeit (family, civil society, state), Hegel characterizes civil society as the "system of needs" where individuals pursue particular economic ends under market interdependence, whereas the rational State integrates particularity with conscious universal citizenship and law.',
    teachingTakeaway:
      'Unlike liberal contract theorists who collapse the state into an instrument for market security, Hegel elevates the State as the ethical realization of shared freedom.',
    distractorAnalysis: {
      0: {
        trapName: 'Marxist Projection Trap',
        whyTempting: 'Marx later analyzed Hegel’s Philosophy of Right and advocated abolishing private bourgeois property.',
        refutation: 'Hegel preserves private property (from Abstract Right) and market exchange within a regulated constitutional State.',
      },
      1: {
        trapName: 'Two-Kingdoms Confusion',
        whyTempting: 'Religion and politics are distinct spheres in Hegel.',
        refutation: 'Civil society is explicitly economic, judicial, and corporate life—not religious contemplation.',
      },
      3: {
        trapName: 'Architectonic Misplacement',
        whyTempting: 'Abstract Right and Morality are the first two parts of Philosophy of Right.',
        refutation: 'Both Civil Society and the State are subsections of Part III, Ethical Life (Sittlichkeit), following Family.',
      },
    },
  },
  {
    id: 'schools-q156',
    number: 156,
    tier: 'Basic',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: Peirce’s Three Categories',
    sourceAnchor: 'Peirce, Collected Papers 1.300–353; Harvard Lectures (1903)',
    stem: 'In Charles Sanders Peirce’s phaneroscopy (doctrine of categories), what do Firstness, Secondness, and Thirdness respectively designate?',
    options: [
      'Qualitative immediacy, dyadic brute resistance/fact, and triadic mediation/law or habit',
      'Sensory illusion, deductive tautology, and mystical intuition of the Absolute',
      'Thesis, antithesis, and synthesis in Hegelian historical dialectic',
      'Biological survival, economic utility, and subjective emotional comfort',
    ],
    correctIndex: 0,
    correctExplanation:
      'Peirce’s three universal categories classify phenomena into Firstness (monadic qualitative possibility, like pure redness), Secondness (dyadic struggle, shock, or brute existence), and Thirdness (triadic mediation, generality, signs, habits, and natural laws).',
    teachingTakeaway:
      'Peirce’s Thirdness underwrites both his semiotics (sign–object–interpretant) and his anti-nominalist realism about real laws.',
    distractorAnalysis: {
      1: {
        trapName: 'Rationalist/Positivist Blend',
        whyTempting: 'Threefold epistemic divisions appear across philosophy.',
        refutation: 'Peirce’s categories are phenomenological and logical valence classes, not illusion vs. tautology vs. mysticism.',
      },
      2: {
        trapName: 'Hegelian Triad Confusion',
        whyTempting: 'Peirce admired Hegel’s triadic ambition and often compared their systems.',
        refutation: 'Peirce explicitly criticized Hegel for neglecting brute Secondness (irreducible existence and resistance) in favor of Thirdness.',
      },
      3: {
        trapName: 'Vulgar Pragmatism Trap',
        whyTempting: 'Popular stereotypes reduce pragmatism to survival and comfort.',
        refutation: 'Phaneroscopy analyzes logical-phenomenological structures of any appearance, not evolutionary utility.',
      },
    },
  },
  {
    id: 'schools-q157',
    number: 157,
    tier: 'Basic',
    subfield: 'existentialism',
    topic: 'Nietzsche: The Three Metamorphoses',
    sourceAnchor: 'Nietzsche, Thus Spoke Zarathustra, Part I ("On the Three Metamorphoses")',
    stem: 'In Nietzsche’s Thus Spoke Zarathustra, what do the camel, the lion, and the child symbolize in the "Three Metamorphoses" of the spirit?',
    options: [
      'Unquestioning submission to authority, passive stoic resignation, and return to Christian innocence',
      'Reverent bearing of inherited burdens, defiant negation of "Thou shalt," and creative affirmation of new values',
      'Animal appetite, rational prudence, and civic obedience in Plato’s tripartite soul',
      'Pre-historical barbarism, feudal chivalry, and industrial capitalism',
    ],
    correctIndex: 1,
    correctExplanation:
      'Zarathustra depicts the spirit first as the reverence-bearing camel taking on heavy moral burdens, then as the lion conquering the dragon "Thou shalt" to win freedom ("I will"), and finally as the child—innocence, forgetting, a new beginning and sacred "Yes" capable of creating values.',
    teachingTakeaway:
      'The lion can destroy old tables of values but cannot create new ones; creative value-positing requires the playful affirmation of the child.',
    distractorAnalysis: {
      0: {
        trapName: 'Moralizing Ending Trap',
        whyTempting: '"Child" sounds like biblical childlike meekness.',
        refutation: 'Nietzsche’s child symbolizes creative play and innocent self-affirmation beyond Christian sin and asceticism.',
      },
      2: {
        trapName: 'Platonic Tripartition Trap',
        whyTempting: 'Plato also used animal/mythic metaphors for three soul parts.',
        refutation: 'Nietzsche explicitly reverses Platonism; the child represents dynamic becoming and value-creation, not civic obedience.',
      },
      3: {
        trapName: 'Historical Materialism Trap',
        whyTempting: 'Three-stage historical arcs evoke Marx or Comte.',
        refutation: 'The Three Metamorphoses trace an existential-psychological transformation of the spirit, not economic modes of production.',
      },
    },
  },
  {
    id: 'schools-q158',
    number: 158,
    tier: 'Basic',
    subfield: 'structuralism-critical',
    topic: 'Structuralism: Saussure’s Sign & Synchronic System',
    sourceAnchor: 'Ferdinand de Saussure, Course in General Linguistics (1916), Part I–II',
    stem: 'According to Ferdinand de Saussure, why is the linguistic sign "arbitrary," and how does a sign acquire its linguistic value?',
    options: [
      'Individual speakers may invent any word privately at whim without social convention',
      'Words resemble physical objects pictorially, fixing value through natural imitation',
      'Language is studied purely as historical etymology across centuries rather than a structured present state',
      'No natural bond links signifier to signified; value arises purely from differential relations within a synchronic system',
    ],
    correctIndex: 3,
    correctExplanation:
      'Saussure defines the sign as a two-sided psychic unit uniting sound-image (signifier) and concept (signified): their link is unmotivated/arbitrary (established socially rather than naturally), and each sign’s value emerges strictly through negative differences from other signs in a synchronic system (langue).',
    teachingTakeaway:
      'In Saussure’s famous slogan, in language there are only differences without positive terms—grounding structuralism across anthropology and literary theory.',
    distractorAnalysis: {
      0: {
        trapName: 'Private Voluntarism Trap',
        whyTempting: '"Arbitrary" sounds like "up to personal choice."',
        refutation: 'Saussure stresses that precisely because the sign is unmotivated, speakers inherit langue as a binding collective institution they cannot alter at whim.',
      },
      1: {
        trapName: 'Cratylist Naturalism Trap',
        whyTempting: 'Onomatopoeia seems to imitate sounds naturally.',
        refutation: 'Saussure dismisses marginal onomatopoeia and rejects the view of language as a nomenclature mirroring pre-existing things.',
      },
      2: {
        trapName: 'Diachronic Priority Trap',
        whyTempting: 'Nineteenth-century philology was overwhelmingly historical.',
        refutation: 'Saussure’s breakthrough was prioritizing synchronic system analysis over historical diachronic etymology.',
      },
    },
  },
  {
    id: 'schools-q159',
    number: 159,
    tier: 'Basic',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Nishida’s Pure Experience',
    sourceAnchor: 'Nishida Kitarō, An Inquiry into the Good (Zen no Kenkyū, 1911), Ch. 1–4',
    stem: 'In An Inquiry into the Good, how does Nishida Kitarō characterize "pure experience" (junsui keiken) relative to the subject–object distinction?',
    options: [
      'As a Cartesian deduction performed by an isolated ego doubting sensory impressions',
      'As passive raw sensory data waiting inside a brain before conscious synthesis',
      'As the undivided, direct experience prior to the reflective split into knowing subject and known object',
      'As a Kantian noumenal thing-in-itself forever inaccessible to human awareness',
    ],
    correctIndex: 2,
    correctExplanation:
      'Drawing on William James while forging an original East–West synthesis, Nishida argues in Chapter 1 of An Inquiry into the Good that pure experience is immediate awareness—like seeing color or hearing sound before adding judgments such as "I see red"—prior to subject-object bifurcation.',
    teachingTakeaway:
      'For Nishida, subject and object are secondary reflective abstractions carved out of an originally unified, dynamic pure experience.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Subjectivism Trap',
        whyTempting: 'Nishida begins by examining consciousness directly.',
        refutation: 'Cartesian doubt presupposes an isolated thinking subject ("I") over against objects, precisely the dualism Nishida rejects.',
      },
      1: {
        trapName: 'Neuro-Empiricist Trap',
        whyTempting: 'Pure experience sounds like unconceptualized sense data.',
        refutation: 'Nishida insists pure experience is already meaningful, concrete unity—not dead mechanical stimuli inside a brain.',
      },
      3: {
        trapName: 'Kantian Noumenon Confusion',
        whyTempting: 'Pure experience lies beneath ordinary subject-object categories.',
        refutation: 'Unlike Kant’s unknowable thing-in-itself, pure experience is the most intimately lived, directly present reality.',
      },
    },
  },

  // SET IV: INTERMEDIATE (Q160–Q172) — 13 Questions
  {
    id: 'schools-q160',
    number: 160,
    tier: 'Intermediate',
    subfield: 'hellenistic-schools',
    topic: 'Stoicism: Kathēkon vs. Katorthōma',
    sourceAnchor: 'Stobaeus, Eclogae II.85–86, 96–97; Cicero, De Finibus III.58–59',
    stem: 'What distinguishes a Stoic "appropriate action" (kathēkon) from a "perfect right action" (katorthōma)?',
    options: [
      'A kathēkon is an action defensible by reason and accordant with nature, whereas a katorthōma is performed from the sage’s stable, virtuous disposition',
      'A kathēkon violates civic laws, whereas a katorthōma obeys social convention unreflectively',
      'A kathēkon brings bodily pleasure, whereas a katorthōma always requires painful martyrdom',
      'Only gods perform kathēkonta, whereas ordinary mortals can easily attain katorthōmata daily',
    ],
    correctIndex: 0,
    correctExplanation:
      'Stoics define kathēkon as an activity consistent with nature that admits of a reasonable justification (e.g., honoring parents, caring for health), performable by non-sages; a katorthōma possesses all the numbers of virtue because it flows from the sage’s unerring, harmonious rational soul.',
    teachingTakeaway:
      'Two agents can perform the exact same outward deed (e.g., returning a deposit), yet it is a kathēkon for the progressor and a katorthōma only for the sage.',
    distractorAnalysis: {
      1: {
        trapName: 'Cynic Lawlessness Trap',
        whyTempting: 'Early Stoics inherited elements of Cynic unconventionality.',
        refutation: 'Kathēkon explicitly includes fulfilling natural social and familial obligations rationally.',
      },
      2: {
        trapName: 'Ascetic Martyrdom Trap',
        whyTempting: 'Stoics praise Cato and Socrates.',
        refutation: 'Virtuous katorthōmata normally align with preferred indifferents like life and health unless virtue demands sacrifice.',
      },
      3: {
        trapName: 'Scope Reversal Trap',
        whyTempting: 'Both Greek terms sound technical and elevated.',
        refutation: 'The reverse is true: ordinary mortals perform kathēkonta constantly, whereas sages performing katorthōmata are vanishingly rare.',
      },
    },
  },
  {
    id: 'schools-q161',
    number: 161,
    tier: 'Intermediate',
    subfield: 'hellenistic-schools',
    topic: 'Epicureanism: Prolēpsis in Canonics',
    sourceAnchor: 'Diogenes Laertius X.31–34; Epicurus, Letter to Herodotus 37–38',
    stem: 'In Epicurean canonics (epistemology), what epistemic function does a "preconception" (prolēpsis) serve?',
    options: [
      'It is an innate Platonic memory of disembodied Forms grasped before birth',
      'It is a stored, clear general conception formed from repeated sensations that grounds word meaning and enables inquiry',
      'It is a skeptical trope designed to induce suspension of judgment on natural phenomena',
      'It is a deductive syllogism proving that atoms must swerve voluntarily',
    ],
    correctIndex: 1,
    correctExplanation:
      'According to Diogenes Laertius X.33, Epicurus calls prolēpsis a "memory of what has often appeared from outside"—a self-evident general grasp (e.g., of "horse" or "blessed deity") built up from repeated sensory impressions that fixes linguistic reference and avoids Meno’s paradox of inquiry.',
    teachingTakeaway:
      'Prolēpsis lets Epicurus explain universal concepts empirically without admitting Plato’s innate Forms or Stoic innate seeds of virtue.',
    distractorAnalysis: {
      0: {
        trapName: 'Platonic Anamnesis Trap',
        whyTempting: 'Epicureans use prolēpsis to solve the same Meno inquiry puzzle Plato solved with recollection.',
        refutation: 'Epicurus strictly derives prolēpseis from repeated physical sensory impressions, rejecting disembodied pre-existence.',
      },
      2: {
        trapName: 'Skeptical Confusion',
        whyTempting: 'All Hellenistic schools debated criteria of truth.',
        refutation: 'Prolēpsis is one of Epicurus’s positive criteria of truth (alongside sensations and feelings), not a skeptical device.',
      },
      3: {
        trapName: 'Clinamen Conflation',
        whyTempting: 'Atomic swerve is a famous Epicurean doctrine.',
        refutation: 'Prolēpsis belongs to Epicurus’s theory of concepts and language (canonics), not atomic kinetics.',
      },
    },
  },
  {
    id: 'schools-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'rationalism-empiricism',
    topic: 'Rationalism: Princess Elisabeth’s Objection to Descartes',
    sourceAnchor: 'Correspondence between Princess Elisabeth and Descartes, May–June 1643 (AT III 661–668)',
    stem: 'What fundamental metaphysical objection did Princess Elisabeth of Bohemia press against Descartes’s mind–body dualism in their 1643 correspondence?',
    options: [
      'She argued that extended matter does not exist and only God’s ideas are real',
      'She objected that animals possess immortal rational souls identical to humans',
      'She denied that the Cogito could establish the existence of thinking at the moment of doubt',
      'She asked how an immaterial, unextended soul can determine bodily motion when physical contact requires extension',
    ],
    correctIndex: 3,
    correctExplanation:
      'In her May 1643 letter, Elisabeth argued that because every determination of bodily motion seems to require impulse and contact between extended surfaces, an unextended res cogitans cannot intelligibly push the pineal gland or animal spirits—an impasse Descartes’s analogy to scholastic "heaviness" failed to satisfy.',
    teachingTakeaway:
      'Elisabeth exposed the Achilles’ heel of Cartesian interactionism—directly motivating Spinoza’s parallelism, Malebranche’s occasionalism, and Leibniz’s harmony.',
    distractorAnalysis: {
      0: {
        trapName: 'Berkeleyan Anticipation Trap',
        whyTempting: 'Idealism also arises in response to Cartesian dualism.',
        refutation: 'Elisabeth accepted physical extension and mechanistic contact physics, questioning precisely how mind could move matter.',
      },
      1: {
        trapName: 'Animal-Mind Controversy',
        whyTempting: 'Descartes’s beast-machine doctrine drew heavy criticism.',
        refutation: 'Elisabeth’s May–June 1643 letters specifically press the causal interaction problem for human volition and bodily motion.',
      },
      2: {
        trapName: 'Epistemic Doubt Misattribution',
        whyTempting: 'Gassendi and Hobbes attacked Meditation II.',
        refutation: 'Elisabeth targeted Meditation VI’s real distinction and mind-body union rather than the Cogito itself.',
      },
    },
  },
  {
    id: 'schools-q163',
    number: 163,
    tier: 'Intermediate',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Berkeley on Visual Language & Active Spirit',
    sourceAnchor: 'Berkeley, New Theory of Vision §§140–148; Principles of Human Knowledge §§2, 27, 89',
    stem: 'Why does Berkeley distinguish active "spirits" (esse est percipere) from passive sensory ideas, and how does this connect to his "divine visual language"?',
    options: [
      'Spirits are passive bundles of visual sensations, whereas ideas actively cause our motions',
      'Visual and tangible ideas are completely identical in essence, so sight directly measures physical distance',
      'Spirits are active perceiving substances known by notions rather than ideas, while God correlates heterogeneous sight and touch like a regular language',
      'Visual ideas reveal mind-independent material geometry directly without needing habitual experience',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Principles §§2 and 27, Berkeley emphasizes that spirits are active perceiving agents ("to be is to perceive") of which we have an active notion rather than a passive idea; in New Theory of Vision (§§140–148), sight and touch share zero common ideas, so God links them uniformly as a "divine visual language" guiding action.',
    teachingTakeaway:
      'Berkeley is NOT a Humean bundle theorist of the self: he keeps active spiritual substances while replacing "matter" with God’s lawful linguistic ordering of ideas.',
    distractorAnalysis: {
      0: {
        trapName: 'Humean Bundle Intrusion',
        whyTempting: 'Students often lump Berkeley and Hume together on mental substance.',
        refutation: 'Unlike Hume, Berkeley insists an active perceiving spirit is required to support passive ideas.',
      },
      1: {
        trapName: 'Homogeneity Trap',
        whyTempting: 'Everyday sight feels like seeing tangible shapes directly.',
        refutation: 'Berkeley’s heterogeneity thesis argues visual color-patches and tangible resistance share no common nature (answering Molyneux’s question negatively).',
      },
      3: {
        trapName: 'Cartesian Optics Trap',
        whyTempting: 'Descartes explained distance vision via innate natural geometry.',
        refutation: 'Berkeley explicitly attacks innate geometric optics, arguing we learn to interpret visual cues empirically like reading words.',
      },
    },
  },
  {
    id: 'schools-q164',
    number: 164,
    tier: 'Intermediate',
    subfield: 'idealism-critique',
    topic: 'Kantian Critique: Autonomy, Heteronomy & Highest Good',
    sourceAnchor: 'Kant, Groundwork II (Ak. 4:432–444); Critique of Practical Reason (Ak. 5:110–132)',
    stem: 'In Kant’s moral philosophy, why is basing morality on happiness or divine reward "heteronomy," yet how does the Highest Good (summum bonum) still reintroduce happiness?',
    options: [
      'Moral law binds autonomously via self-legislation regardless of desire, yet pure practical reason demands proportionality between virtue and happiness as a rational postulate',
      'Autonomy means choosing any personal desire freely, while heteronomy means following universal moral rules',
      'Kant discards autonomy in the Second Critique and concedes that fear of divine punishment motivates moral duty',
      'The Highest Good requires maximizing total social pleasure first and treating virtue solely as a useful tool',
    ],
    correctIndex: 0,
    correctExplanation:
      'Any principle grounding obligation in empirical inclination or external reward/punishment yields heteronomy (Groundwork 4:441). Yet in the Dialectic of the Second Critique, Kant argues that complete practical reason aims at the Highest Good—virtue as supreme condition combined with happiness proportional to worthiness—grounding postulates of immortality and God.',
    teachingTakeaway:
      'Virtue must never be motivated by happiness, yet moral reason cannot remain coherent if a moral universe forever divorces worthiness from happiness.',
    distractorAnalysis: {
      1: {
        trapName: 'Autonomy Inversion',
        whyTempting: 'Colloquially "autonomy" means doing whatever one wants.',
        refutation: 'For Kant, acting merely on unexamined personal desires is heteronomy; autonomy is giving oneself universal rational law.',
      },
      2: {
        trapName: 'Theological Voluntarism Trap',
        whyTempting: 'Kant postulates God’s existence in the Second Critique.',
        refutation: 'Kant explicitly warns that morality grounds religion rather than vice versa; acting out of fear of punishment lacks moral worth.',
      },
      3: {
        trapName: 'Utilitarian Reversal',
        whyTempting: 'Utilitarianism also prizes happiness.',
        refutation: 'Kant explicitly distinguishes the supreme good (virtue alone) from the complete good (virtue + proportional happiness), never reducing virtue to a mere means.',
      },
    },
  },
  {
    id: 'schools-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: 'idealism-critique',
    topic: 'Hegelian Idealism: Cunning of Reason & Owl of Minerva',
    sourceAnchor: 'Hegel, Lectures on the Philosophy of History, Intro; Philosophy of Right, Preface',
    stem: 'How do Hegel’s two famous metaphors—the "Cunning of Reason" (List der Vernunft) and the "Owl of Minerva"—characterize historical progress and philosophical comprehension?',
    options: [
      'Philosophy dictates utopian blueprints before history unfolds, while individual passions are irrelevant',
      'Reason advances indirectly through finite actors’ private passions, while philosophy grasps a historical epoch’s rational meaning only in retrospect',
      'Historical agents consciously foresee the ultimate goal of Spirit, while philosophy predicts future revolutions scientifically',
      'Reason uses divine miracles to override human politics whenever rulers ignore philosophical treatises',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the Philosophy of History, the "Cunning of Reason" lets particular individuals (e.g., Caesar) pursue self-interested aims that unwittingly realize universal Spirit; in the Philosophy of Right Preface, the Owl of Minerva spreads its wings only at dusk, meaning philosophy comprehends a form of life after it has matured.',
    teachingTakeaway:
      'Hegel pairs historical immanence with epistemic modesty: philosophers are neither prophets nor social engineers, but interpreters of lived actuality.',
    distractorAnalysis: {
      0: {
        trapName: 'Utopian Blueprint Trap',
        whyTempting: 'Readers often assume idealists construct ideal utopias like Plato’s Republic.',
        refutation: 'Hegel invokes the Owl of Minerva explicitly to reject issuing instructions on how the world ought to be.',
      },
      2: {
        trapName: 'Prophetic Historicism Trap',
        whyTempting: 'Popper criticized Hegel as a deterministic prophet of future history.',
        refutation: 'Both metaphors emphasize retroactive comprehension (dusk) and unintended systemic outcomes of finite passions.',
      },
      3: {
        trapName: 'Transcendent Intervention Trap',
        whyTempting: '"Cunning of Reason" sounds like providential micromanagement.',
        refutation: 'Reason’s cunning operates strictly through immanent human passions and institutions, never external miracles.',
      },
    },
  },
  {
    id: 'schools-q166',
    number: 166,
    tier: 'Intermediate',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: James’s Dynamic Theory of Truth',
    sourceAnchor: 'William James, Pragmatism (1907), Lecture VI',
    stem: 'In Lecture VI of Pragmatism, what does William James mean by declaring that "the truth of an idea is not a stagnant property inherent in it; truth happens to an idea"?',
    options: [
      'A statement literally changes historical facts retroactively whenever a community votes to believe it',
      'Logical truths like 2 + 2 = 4 fluctuate from Tuesday to Wednesday depending on personal mood',
      'An idea becomes true and is made true by events through an ongoing process of empirical verification and fruitful leading',
      'An idea is true simply because believing it yields temporary emotional consolation without testing',
    ],
    correctIndex: 2,
    correctExplanation:
      'James argues against static copy-correspondence that truth is an active event ("verity" = verification): a hypothesis proves true insofar as it guides us seamlessly through sensory reality, integrates smoothly with previously funded truths, and withstands experiential checks.',
    teachingTakeaway:
      'For James, "truth happens" describes the dynamic process of validation ("cash-value" in experience), not arbitrary subjectivism.',
    distractorAnalysis: {
      0: {
        trapName: 'Constructivist Relativism Trap',
        whyTempting: '"Made true by events" sounds like inventing facts by voting.',
        refutation: 'James distinguishes factual reality (which resists us) from truth (a dynamic relation of an idea successfully working within experience).',
      },
      1: {
        trapName: 'Anti-Rationalist Caricature',
        whyTempting: 'James emphasizes temporal change and contingency.',
        refutation: 'In Lecture VI, James explicitly affirms eternal relations among pure mental objects/mathematics as stable constraints.',
      },
      3: {
        trapName: 'Russell’s Wishful-Thinking Caricature',
        whyTempting: 'Bertrand Russell mocked James as equating truth with comfort.',
        refutation: 'James explicitly warns that ideas contradicting sensible facts or existing verified truths fail pragmatically despite comfort.',
      },
    },
  },
  {
    id: 'schools-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: Jane Addams’s Social Ethics',
    sourceAnchor: 'Jane Addams, Democracy and Social Ethics (1902), Newer Ideals of Peace (1907) & Twenty Years at Hull-House (1910)',
    stem: 'How do Jane Addams’s Hull-House practice and Newer Ideals of Peace exemplify a distinctive feminist-pragmatist philosophy?',
    options: [
      'She grounds social reform in "sympathetic knowledge"—reciprocal learning across class and immigrant lines rather than abstract charity or militarism',
      'She argues that settlement workers possess a priori moral intuitions requiring no dialogue with neighborhood residents',
      'She advocates Social Darwinist competition as the sole engine of urban industrial progress',
      'She rejects democratic institutions in favor of benevolent aristocratic philanthropy',
    ],
    correctIndex: 0,
    correctExplanation:
      'A collaborator and mutual influence with John Dewey, Addams argued that moral insight grows out of engaged, reciprocal experience ("sympathetic understanding") in diverse industrial neighborhoods—replacing paternalistic philanthropy and martial "older ideals" with cooperative civic democracy.',
    teachingTakeaway:
      'Addams’s "lateral progress" insists moral truth is forged collaboratively across lived differences rather than handed down by detached experts.',
    distractorAnalysis: {
      1: {
        trapName: 'Paternalist Expert Trap',
        whyTempting: 'Reformers were often elite university graduates.',
        refutation: 'Addams repeatedly critiques the "charity visitor" who applies rigid middle-class maxims instead of learning from working neighbors.',
      },
      2: {
        trapName: 'Spencerian Inversion',
        whyTempting: 'Late-19th-century Chicago featured intense Social Darwinist debate.',
        refutation: 'Addams vigorously opposed militarism and cutthroat Darwinism, championing solidarity and mutual aid.',
      },
      3: {
        trapName: 'Anti-Democratic Misreading',
        whyTempting: 'Hull-House began as a philanthropic initiative.',
        refutation: 'Addams explicitly transformed philanthropy into a participatory "social democracy" where democracy is a rule of lived association.',
      },
    },
  },
  {
    id: 'schools-q168',
    number: 168,
    tier: 'Intermediate',
    subfield: 'existentialism',
    topic: 'Existentialism: Kierkegaard on Anxiety & Freedom',
    sourceAnchor: 'Kierkegaard (Vigilius Haufniensis), The Concept of Anxiety (1844), Ch. 1–2',
    stem: 'In The Concept of Anxiety, how does Kierkegaard distinguish "anxiety" (Angest) from ordinary "fear," and why is anxiety called "the dizziness of freedom"?',
    options: [
      'Fear is inherited genetically from Adam, whereas anxiety occurs only in animals lacking spirit',
      'Fear targets a definite external object or threat, whereas anxiety is an ambiguous "sympathetic antipathy" before nothingness—the sheer possibility of one’s own freedom',
      'Fear paralyzes choice completely, whereas anxiety guarantees rational certainty about God’s will',
      'Anxiety is simply repressed sexual guilt curable through Hegelian systematic philosophy',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vigilius Haufniensis defines fear as directed at something definite, whereas anxiety’s object is "nothing"—the vertiginous awareness of freedom’s possibility ("being able") prior to the qualitative leap into sin or decisive commitment.',
    teachingTakeaway:
      'Anxiety is not merely pathology for Kierkegaard; it is the indispensable school of possibility awakening spirit to freedom.',
    distractorAnalysis: {
      0: {
        trapName: 'Naturalist Inversion',
        whyTempting: 'The book examines hereditary sin.',
        refutation: 'Kierkegaard insists animals do NOT feel existential anxiety because they lack self-conscious spirit synthesizing finite and infinite.',
      },
      2: {
        trapName: 'Certainty Projection',
        whyTempting: 'Anxiety is sometimes linked to religious awakening.',
        refutation: 'Anxiety precedes choice in vertigo and trembling; it never delivers comforting deductive certainty.',
      },
      3: {
        trapName: 'Freudian-Hegelian Mashup',
        whyTempting: 'Freud later wrote on anxiety, and Kierkegaard engages Hegel.',
        refutation: 'Kierkegaard rejects both reductive determinism and Hegelian mediation, insisting a qualitative leap cannot be explained by logic alone.',
      },
    },
  },
  {
    id: 'schools-q169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'existentialism',
    topic: 'Nietzsche: End of the "True World" Fable',
    sourceAnchor: 'Nietzsche, Twilight of the Idols ("How the ‘True World’ Finally Became a Fable")',
    stem: 'What is the culminating philosophical moral of Nietzsche’s six-stage history in "How the ‘True World’ Finally Became a Fable"?',
    options: [
      'Abolishing the transcendent "true world" (Plato, Christianity, Kant) simultaneously abolishes the degraded "apparent world," freeing earthly becoming',
      'Once Plato’s "true world" is refuted, humanity must accept Kant’s unknowable thing-in-itself as consolation',
      'Only positive empirical science remains as the new transcendent "true world" governing morality',
      'Eliminating the "true world" leaves behind purely illusory sensory shadows with zero meaning',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Twilight of the Idols, Nietzsche traces the metaphysical "true world" from Plato through Christianity, Kantian unknowability, and positivist dismissal—concluding at Stage 6 ("Incipit Zarathustra"): "With the true world we have also abolished the apparent one!" because "mere appearance" only existed by contrast with a fabricated beyond.',
    teachingTakeaway:
      'Nietzsche is not reversing Platonism by crowning "mere appearances" above Forms; dissolving the dualism restores innocence to immanent earthly life.',
    distractorAnalysis: {
      1: {
        trapName: 'Kantian Stopping Point',
        whyTempting: 'Kant appears explicitly in Nietzsche’s six stages.',
        refutation: 'Kant represents Stage 3 ("pale, Nordic, Königsbergian")—still clinging to an obligation from an unknowable beyond that Stages 4–6 overcome.',
      },
      2: {
        trapName: 'Positivist Endpoint Trap',
        whyTempting: 'Positivism ("cockcrow of positivism") rejects metaphysics at Stage 4.',
        refutation: 'Nietzsche pushes past Stage 4 positivism to Stage 6 ("Noon; moment of shortest shadow"), rejecting scientistic dogmatism too.',
      },
      3: {
        trapName: 'Nihilistic Trap',
        whyTempting: 'Destroying transcendent meaning triggers nihilism.',
        refutation: 'Calling earthly reality "mere illusion" presupposes the vanished metaphysical yardstick; Zarathustra marks joyful affirmation.',
      },
    },
  },
  {
    id: 'schools-q170',
    number: 170,
    tier: 'Intermediate',
    subfield: 'structuralism-critical',
    topic: 'Post-Structuralism: Barthes on Readerly/Writerly & Punctum',
    sourceAnchor: 'Roland Barthes, S/Z (1970) & Camera Lucida (1980)',
    stem: 'How do Barthes’s contrasts between "readerly" vs. "writerly" texts (S/Z) and "studium" vs. "punctum" (Camera Lucida) parallel one another?',
    options: [
      'Both privilege passive, predictable consumption of stable authorial codes over disruptive reader engagement',
      'Writerly texts (scriptible) and the punctum break open closed cultural codes—making the addressee an active producer or personally wounded witness',
      'Readerly texts and the punctum belong exclusively to avant-garde abstract cinema',
      'Both dichotomies argue that mechanical photography preserves objective reality without semiotic framing',
    ],
    correctIndex: 1,
    correctExplanation:
      'In S/Z, the classic "readerly" (lisible) text positions the reader as a passive consumer of fixed meaning, whereas the "writerly" (scriptible) text invites plural co-production; similarly in Camera Lucida, "studium" denotes polite cultural interest in coded scenes, while "punctum" is the uncoded detail that pricks and wounds the viewer.',
    teachingTakeaway:
      'Across both literary semiotics and photography, Barthes tracks where singular experience or plural play exceeds predictable ideological codes.',
    distractorAnalysis: {
      0: {
        trapName: 'Hierarchy Inversion',
        whyTempting: 'Both pairs contrast conventional reception with active/singular encounter.',
        refutation: 'Barthes champions the writerly over the readerly and treats the punctum as uniquely piercing beyond general studium.',
      },
      2: {
        trapName: 'Genre Misalignment',
        whyTempting: 'Avant-garde art exemplifies writerly difficulty.',
        refutation: 'The readerly describes traditional realist novels (like Balzac’s Sarrasine before Barthes’s plural deconstruction), while punctum occurs in ordinary photographs.',
      },
      3: {
        trapName: 'Naive Realism Trap',
        whyTempting: 'Barthes calls photography a "message without a code" in early essays.',
        refutation: 'Both S/Z and Camera Lucida analyze cultural coding (studium/readerly) precisely to show how plural play or affective shock ruptures it.',
      },
    },
  },
  {
    id: 'schools-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: 'structuralism-critical',
    topic: 'Critical Theory: Horkheimer on Objective vs. Subjective Reason',
    sourceAnchor: 'Max Horkheimer, Eclipse of Reason (1947), Ch. 1 ("Means and Ends")',
    stem: 'In Eclipse of Reason, what catastrophic shift does Max Horkheimer diagnose in the triumph of "subjective" (instrumental) reason over "objective" reason?',
    options: [
      'Reason is reduced to calculating efficient means toward arbitrary ends, abandoning rational judgment about whether ends themselves are just or humane',
      'Modern scientists rely too heavily on Aristotelian final causes instead of mathematical efficiency',
      'Objective reason completely eliminated subjective human emotions from modern democracy',
      'Technological efficiency automatically guarantees universal moral enlightenment and political freedom',
    ],
    correctIndex: 0,
    correctExplanation:
      'Horkheimer contrasts classical "objective reason" (Plato, Aristotle, Kant’s universal moral rationality—inhering in reality and capable of evaluating ultimate ends) with modern "subjective/formalized reason," which becomes purely instrumental calculation indifferent to the rationality or barbarism of the ends it serves.',
    teachingTakeaway:
      'When reason refuses to adjudicate ends as "mere value preferences," totalitarian efficiency can harness scientific rationality without internal contradiction.',
    distractorAnalysis: {
      1: {
        trapName: 'Teleological Inversion',
        whyTempting: 'Eclipse of Reason discusses classical metaphysics.',
        refutation: 'Horkheimer argues modern science purged final causes, leaving reason stripped of normative content about ends.',
      },
      2: {
        trapName: 'Stoic/Rationalist Misreading',
        whyTempting: '"Objective reason" sounds cold and anti-emotional.',
        refutation: 'Horkheimer warns that the *eclipse* of objective reason surrenders ends to blind irrational appetite and propaganda.',
      },
      3: {
        trapName: 'Enlightenment Optimism Trap',
        whyTempting: 'Classical Enlightenment linked scientific progress to moral progress.',
        refutation: 'Writing after Auschwitz and Hiroshima, Horkheimer shows technical efficiency readily serves domination.',
      },
    },
  },
  {
    id: 'schools-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Nishida on Self-Awareness (Jikaku)',
    sourceAnchor: 'Nishida Kitarō, Intuition and Reflection in Self-Awareness (1917); From the Acting to the Seeing (1927)',
    stem: 'How does Nishida’s concept of "self-awareness" (jikaku) bridge the divide between immediate intuition and conceptual reflection?',
    options: [
      'By declaring that intuitive experience is irrational and must be silenced by mathematical logic',
      'By borrowing Kant’s noumenal ego as an unknowable substance behind mental states',
      'By showing consciousness reflects upon itself within its own living act, like a self-mirroring infinite system',
      'By reducing human self-consciousness to mechanical stimulus-response conditioning',
    ],
    correctIndex: 2,
    correctExplanation:
      'Inspired by Josiah Royce’s self-representative system (a map containing itself) and Fichte’s Tathandlung, Nishida develops jikaku as the self’s living awareness in which reflecting and intuition are united in a dynamic self-mirroring act—anticipating his turn in From the Acting to the Seeing from voluntarist acting toward the enveloping place (basho).',
    teachingTakeaway:
      'In jikaku, knowing is not a spectator staring at a static mental object, but consciousness illuminating itself from within its own activity.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Intuitionist Misreading',
        whyTempting: 'Western rationalism often pits logic against intuition.',
        refutation: 'Nishida explicitly integrates intuition and reflection as twin moments of one self-aware process.',
      },
      1: {
        trapName: 'Kantian Substance Intrusion',
        whyTempting: 'Nishida engages Neo-Kantianism closely.',
        refutation: 'Nishida critiques Kantian epistemology precisely for treating the knowing subject as an abstract formal limit rather than lived self-awareness.',
      },
      3: {
        trapName: 'Behaviorist Reduction',
        whyTempting: 'Psychology shifted toward behaviorism in the 1910s–1920s.',
        refutation: 'Nishida opposes mechanical naturalism, grounding reality in living self-aware consciousness and later basho.',
      },
    },
  },

  // SET IV: ADVANCED (Q173–Q187) — 15 Questions
  {
    id: 'schools-q173',
    number: 173,
    tier: 'Advanced',
    subfield: 'hellenistic-schools',
    topic: 'Stoicism: Pneuma & Tensile Motion (Tonos)',
    sourceAnchor: 'Alexander of Aphrodisias, De Mixtione 223–224; Nemesius, De Natura Hominis 70–71 (SVF II.439–451)',
    stem: 'In Stoic physics, how does pneuma (breath/spirit) unify and qualify passive matter throughout the cosmos?',
    options: [
      'It permeates matter via "total blending" (krasis di’ holōn), sustaining coherence and qualities through simultaneous outward and inward tensile motion (tonos)',
      'It remains an immaterial Platonic soul hovering externally above passive atoms without touching them',
      'It occupies empty void pockets between indivisible Epicurean corpuscles to trigger random swerves',
      'It creates qualities by separating the four elements permanently into isolated cosmic layers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Stoic physics rejects void inside the cosmos and insists only bodies can act; active pneuma (a blend of fire and air) interpenetrates passive earth and water completely (krasis di’ holōn), exercising a two-way tensile motion (tonos: outward expansion creating magnitude/qualities, inward return creating unity) across levels from hexis to logos.',
    teachingTakeaway:
      'Stoic tonos explains physical stability, organic life, and rational soul as different tension-grades of one corporeal cosmic breath.',
    distractorAnalysis: {
      1: {
        trapName: 'Platonic Dualism Trap',
        whyTempting: 'Pneuma translates as "spirit," evoking incorporeal mind.',
        refutation: 'Stoics are strict corporealists: both pneuma and the human soul are physical bodies.',
      },
      2: {
        trapName: 'Epicurean Atomism Intrusion',
        whyTempting: 'Both schools belong to Hellenistic physics.',
        refutation: 'Stoics deny internal void inside the cosmos and uphold a continuous plenum rather than indivisible atoms.',
      },
      3: {
        trapName: 'Empedoclean Separation Trap',
        whyTempting: 'Stoics adopt the four classical elements.',
        refutation: 'Total blending preserves unified co-extension without dissolving either active pneuma or passive matter into isolated strata.',
      },
    },
  },
  {
    id: 'schools-q174',
    number: 174,
    tier: 'Advanced',
    subfield: 'hellenistic-schools',
    topic: 'Hellenistic Ethics: Antiochus vs. Stoics in Cicero De Finibus',
    sourceAnchor: 'Cicero, De Finibus III.41–44, IV.14–23, IV.56–61',
    stem: 'In Cicero’s De Finibus Book IV, what core philosophical critique does Cicero (following Antiochus of Ascalon) level against Cato’s orthodox Stoic defense in Book III?',
    options: [
      'That Stoics borrowed Peripatetic ethics while merely renaming external goods "preferred indifferents," leaving Zeno with no coherent ground to value them',
      'That Stoics secretly copied Epicurus’s garden hedonism by treating bodily pleasure as the sole good',
      'That Stoics wrongly endorsed Aristotle’s view that external misfortune destroys the sage’s happiness',
      'That Stoics refused to recognize virtue as having any place in the happy life',
    ],
    correctIndex: 0,
    correctExplanation:
      'Speaking for Antiochus’s syncretic "Old Academy" in Book IV, Cicero charges Zeno with verbal theft: whereas Aristotle/Theophrastus honestly counted health and civic goods as minor genuine goods contributing to the *most* blessed life (beata vs. beatissima), Stoics call them "preferred indifferents" yet simultaneously claim they add zero value to eudaimonia.',
    teachingTakeaway:
      'The De Finibus III–IV clash highlights whether a single-value ethics (virtue alone) can coherently guide worldly selection among indifferents.',
    distractorAnalysis: {
      1: {
        trapName: 'School Target Error',
        whyTempting: 'Cicero attacks Epicureanism sharply in De Finibus Books I–II.',
        refutation: 'Books III–IV pit Stoicism against Antiochus’s Academic-Peripatetic pluralism, not Epicurean pleasure.',
      },
      2: {
        trapName: 'Position Reversal Trap',
        whyTempting: 'Both schools debate external misfortunes.',
        refutation: 'It is Peripatetics who worry misfortune mars complete happiness, whereas Stoics insist virtue suffices even on the rack.',
      },
      3: {
        trapName: 'Virtue Denial Absurdity',
        whyTempting: 'Critics accuse opponents of weakening virtue.',
        refutation: 'Everyone in Books III–IV agrees Cato’s Stoicism treats virtue as the *only* good; the debate is whether anything else is *also* good.',
      },
    },
  },
  {
    id: 'schools-q175',
    number: 175,
    tier: 'Advanced',
    subfield: 'rationalism-empiricism',
    topic: 'Rationalism: Spinoza’s Three Kinds of Knowledge & Amor Dei',
    sourceAnchor: 'Spinoza, Ethics IIp40s2, Vp25–36',
    stem: 'In Spinoza’s Ethics, how do the three kinds of knowledge culminate in the "intellectual love of God" (amor Dei intellectualis) in Part V?',
    options: [
      'Imagination (opinion) yields inadequate ideas, whereas reason (common notions) and intuitive science grasp particular essences in God, producing eternal intellectual joy',
      'Reason and intuitive science discard mathematics to embrace prophetic revelation and biblical miracles',
      'Imagination delivers adequate knowledge of divine essence, whereas reason produces passive bondage to passions',
      'Amor Dei intellectualis is a mutual personal affection between a transcendent Creator and a disembodied soul',
    ],
    correctIndex: 0,
    correctExplanation:
      'In IIp40s2, Spinoza ranks cognition into (1) imaginatio/opinion (fragmentary, inadequate ideas), (2) ratio (adequate knowledge via common notions of physics/geometry), and (3) scientia intuitiva (directly grasping the essence of singular things from God’s attributes)—which in Part V (Vp32–36) generates amor Dei intellectualis, the mind’s joyful contemplation of itself and nature under a species of eternity.',
    teachingTakeaway:
      'For Spinoza, liberation is cognitive: replacing passive inadequate ideas with adequate comprehension transforms passive bondage into active intellectual joy.',
    distractorAnalysis: {
      1: {
        trapName: 'Theological Revelation Trap',
        whyTempting: 'Spinoza discusses prophecy at length in the Theological-Political Treatise.',
        refutation: 'Spinoza explicitly assigns prophecy and miracles to imaginatio (first kind of knowledge), far below philosophical ratio and intuitive science.',
      },
      2: {
        trapName: 'Epistemic Order Reversal',
        whyTempting: 'Art and imagination feel vivid and immediate.',
        refutation: 'Spinoza explicitly identifies imaginatio as the sole source of falsity and passive bondage (IIp35, IIp41).',
      },
      3: {
        trapName: 'Anthropomorphic Theism Trap',
        whyTempting: '"Love of God" sounds like standard devotional mysticism.',
        refutation: 'Spinoza’s God has no human-like personal passions (Vp17); amor Dei intellectualis is God’s own self-affirmation expressed through adequate human ideas.',
      },
    },
  },
  {
    id: 'schools-q176',
    number: 176,
    tier: 'Advanced',
    subfield: 'rationalism-empiricism',
    topic: 'Rationalism: Leibniz on Necessary vs. Contingent Truths',
    sourceAnchor: 'Leibniz, Monadology §§33–37; On Contingency (1689)',
    stem: 'How does Leibniz avoid Spinozistic necessitarianism while still maintaining that in every true proposition ("Caesar crossed the Rubicon") the predicate is contained in the subject?',
    options: [
      'He denies the Principle of Sufficient Reason for all free human actions',
      'He distinguishes necessary truths (reducible to identity in finite steps) from contingent truths (requiring infinite analysis rooted in God’s free choice of the best)',
      'He adopts Epicurean uncaused atomic swerves inside human minds',
      'He limits subject-predicate containment strictly to abstract mathematics and excludes empirical history',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Monadology §§33–37 and On Contingency, Leibniz distinguishes truths of reasoning (whose denial yields contradiction in a finite logical proof) from truths of fact (whose complete individual concept involves an infinite series of cosmic relations)—inclinatory rather than logically necessitating, grounded in God’s moral choice of the best possible world.',
    teachingTakeaway:
      'By pairing infinite analysis with the Principle of the Best, Leibniz preserves logical containment ("in-esse") without collapsing into Spinoza’s blind necessity.',
    distractorAnalysis: {
      0: {
        trapName: 'Libertarian Exemption Trap',
        whyTempting: 'Defending free will often leads thinkers to limit PSR.',
        refutation: 'Leibniz insists PSR holds universally without exception (Monadology §§32, 36); reasons incline without necessitating.',
      },
      2: {
        trapName: 'Indeterminist Swerve Intrusion',
        whyTempting: 'Clinamen was a classic anti-fatalist device.',
        refutation: 'Leibniz fiercely rejects "liberty of indifference" or uncaused equilibrium as violating PSR.',
      },
      3: {
        trapName: 'Humean Fork Projection',
        whyTempting: 'Hume later restricted analytic containment to relations of ideas.',
        refutation: 'Leibniz explicitly applies his predicate-in-subject principle (praedicatum inest subjecto) to all truths, including Caesar’s history.',
      },
    },
  },
  {
    id: 'schools-q177',
    number: 177,
    tier: 'Advanced',
    subfield: 'kyoto-comparative',
    topic: 'Comparative: Pyrrhonian Epochē vs. Kyoto Zettai Mu',
    sourceAnchor: 'Sextus Empiricus, PH I.8–30; Nishitani, Religion and Nothingness Ch. 3–4; Nāgārjuna, MMK XXIV',
    stem: 'What crucial philosophical difference separates Pyrrhonian epochē (suspension of judgment) from Kyoto School Absolute Nothingness (Zettai Mu / śūnyatā)?',
    options: [
      'Pyrrhonism suspends epistemic judgment among unresolved appearances, whereas Kyoto śūnyatā transforms existential self-attachment into non-dual emptiness (prajñā)',
      'Pyrrhonism proves an eternal Brahman-like substance exists, whereas Kyoto thinkers deny all everyday experience',
      'Kyoto thinkers adopt Academic negative dogmatism ("nothing can be known"), whereas Pyrrhonists affirm divine illumination',
      'Both traditions reject Buddhist meditation in favor of formal Aristotelian syllogisms',
    ],
    correctIndex: 0,
    correctExplanation:
      'While both deploy fierce dialectical negation against dogmatic reification (as Nishitani notes alongside Nāgārjuna’s Madhyamaka), Pyrrhonian epochē remains a therapeutic epistemic pause among phenomenal appearances without claiming insight into reality’s ground, whereas Kyoto Zettai Mu (grounded in Zen/Mahāyāna śūnyatā) effects an existential death-and-awakening revealing mutual co-origination.',
    teachingTakeaway:
      'Pyrrhonism suspends belief horizontally to leave dogmas undecided; Kyoto śūnyatā empties ego-centered substantiality to realize non-dual interpenetration.',
    distractorAnalysis: {
      1: {
        trapName: 'Substance-Nihilism Inversion',
        whyTempting: 'Eastern philosophies are frequently conflated with Vedāntic substance monism or illusionism.',
        refutation: 'Neither Pyrrhonism nor Kyoto Zen posits an unchanging Brahman-substance, and Nishitani explicitly affirms ordinary mountain-and-river existence as emptiness itself.',
      },
      2: {
        trapName: 'Negative Dogmatism Swap',
        whyTempting: 'Both criticize dogmatic knowledge claims.',
        refutation: 'Sextus defines Pyrrhonism against Academic negative dogmatism, while Kyoto śūnyatā is positive-experiential awakening (wisdom/prajñā), not mere skepticism.',
      },
      3: {
        trapName: 'Scholastic Aristotelian Trap',
        whyTempting: 'Aristotle appears in Nishida’s logic.',
        refutation: 'Nishida actively overturns Aristotelian subject-logic, and both Zen and Pyrrhonism critique dogmatic syllogistic metaphysics.',
      },
    },
  },
  {
    id: 'schools-q178',
    number: 178,
    tier: 'Advanced',
    subfield: 'idealism-critique',
    topic: 'Kantian Critique: Transcendental Idealism & Empirical Realism',
    sourceAnchor: 'Kant, Critique of Pure Reason A369–373 (Fourth Paralogism, A-edition)',
    stem: 'Why does Kant insist in A369–373 that his "transcendental idealism" is the sole guarantor of "empirical realism" regarding spatial objects?',
    options: [
      'Because treating spatial bodies as mind-independent things-in-themselves forces us to infer external matter skeptically from inner representations, whereas transcendental idealism makes them directly known appearances',
      'Because transcendental idealism eliminates space and time as illusions so only immaterial minds exist',
      'Because empirical realism proves our senses directly mirror unknowable noumena without conceptual categories',
      'Because Kant accepts Descartes’s method of proving external bodies through divine non-deception',
    ],
    correctIndex: 0,
    correctExplanation:
      'In A369–373, Kant argues that the "transcendental realist" treats outer objects as things-in-themselves beyond sensibility—rendering their existence dubiously inferred ("empirical idealism"). By contrast, transcendental idealism holds that spatial bodies are appearances within outer intuition, securing immediate, non-inferential empirical reality.',
    teachingTakeaway:
      'For Kant, transcendental idealism and empirical realism are two sides of one coin; the real skeptic-generator is transcendental realism.',
    distractorAnalysis: {
      1: {
        trapName: 'Berkeleyan Dogmatic Idealism Trap',
        whyTempting: '"Idealism" is often equated with denying spatial objects.',
        refutation: 'Kant calls Berkeley’s position "dogmatic idealism" and distinguishes it sharply from his empirical realism of outer intuition.',
      },
      2: {
        trapName: 'Naive Realism Trap',
        whyTempting: '"Empirical realism" sounds like unmediated mirroring of things-in-themselves.',
        refutation: 'Empirical realism applies strictly to spatial phenomena structured by our forms of intuition, never noumena.',
      },
      3: {
        trapName: 'Cartesian Borrowing Trap',
        whyTempting: 'Descartes also responds to outer-world skepticism.',
        refutation: 'Kant classifies Descartes as a "problematic idealist" precisely because he relies on dubious causal inference and divine benevolence.',
      },
    },
  },
  {
    id: 'schools-q179',
    number: 179,
    tier: 'Advanced',
    subfield: 'idealism-critique',
    topic: 'German Idealism: Fichte’s Anstoß & Vocation of Man',
    sourceAnchor: 'Fichte, Science of Knowledge (1794), Part II–III; The Vocation of Man (1800), Book III',
    stem: 'In Fichte’s Wissenschaftslehre, what is the "Anstoß" (check), and how does The Vocation of Man resolve the threat of nihilistic idealism?',
    options: [
      'The Anstoß is an external physical atom colliding with the pineal gland, resolved by mechanistic physics',
      'The Anstoß is an immanent check on the I’s infinite striving eliciting self-limitation, while The Vocation of Man anchors reality in moral faith (Glaube) and conscience',
      'The Anstoß is an unknowable Kantian thing-in-itself, and The Vocation of Man returns to pre-critical Spinozist fatalism',
      'The Anstoß is divine predestination, and Fichte denies human beings can act freely in nature',
    ],
    correctIndex: 1,
    correctExplanation:
      'Fichte eliminates Kant’s external thing-in-itself by explaining the Not-I through an immanent "check" (Anstoß) encountered within the I’s outward striving, forcing reflection to posit an objective world; in The Vocation of Man (1800), when pure theoretical knowledge ("Book II") dissolves the world into dreamlike representations, practical conscience and moral faith ("Book III") reveal the real arena of duty.',
    teachingTakeaway:
      'For Fichte, we do not act morally because we first theoretically prove a world exists; practical vocation and conscience anchor our conviction of a real world.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Physics Trap',
        whyTempting: 'Anstoß literally means a push or impact.',
        refutation: 'Fichte uses Anstoß transcendentally for an internal check on pure activity, never a mechanical collision.',
      },
      2: {
        trapName: 'Book I Regression Trap',
        whyTempting: 'Spinozist determinism is famously portrayed in Book I ("Doubt") of The Vocation of Man.',
        refutation: 'Fichte stages Book I’s determinism precisely to overcome it through idealist freedom and Book III’s moral faith.',
      },
      3: {
        trapName: 'Fatalist Inversion',
        whyTempting: 'Limiting the I sounds like denying freedom.',
        refutation: 'Fichte insists the Anstoß is the very condition allowing freedom to become concrete self-conscious agency.',
      },
    },
  },
  {
    id: 'schools-q180',
    number: 180,
    tier: 'Advanced',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: Dewey’s Reflex Arc Critique',
    sourceAnchor: 'John Dewey, "The Reflex Arc Concept in Psychology" (1896)',
    stem: 'Why does John Dewey attack the classical "stimulus–idea–response" reflex arc model in his landmark 1896 paper?',
    options: [
      'Because he believes nervous systems operate through immaterial Cartesian souls without bodily organs',
      'Because stimulus, central processing, and motor response are functional phases inside an ongoing sensorimotor coordination rather than disjoint external entities',
      'Because he argues human infants lack all sensory receptors prior to linguistic schooling',
      'Because he defends Wundtian introspection as superior to all empirical behavioral psychology',
    ],
    correctIndex: 1,
    correctExplanation:
      'Using the child-and-candle example, Dewey argues the "stimulus" is not an inert external light hitting a passive eye: looking/reaching is already a unified sensorimotor circuit where seeing-the-flame and touching-burning reconstitute the act’s meaning—exposing the hidden Cartesian dualism surviving inside mechanistic psychology.',
    teachingTakeaway:
      'Dewey’s 1896 essay launched functionalism and transactional pragmatism: organism and environment co-constitute experience as one continuous circuit.',
    distractorAnalysis: {
      0: {
        trapName: 'Substance Dualist Misreading',
        whyTempting: 'Dewey accuses psychology of covert Cartesian dualism.',
        refutation: 'Dewey rejects Cartesian mind-body dualism in favor of naturalistic biological-functional continuity.',
      },
      2: {
        trapName: 'Tabula Rasa Absurdity',
        whyTempting: 'Dewey emphasizes active learning.',
        refutation: 'Dewey explicitly presupposes native organic coordination and impulse in the child reaching toward the candle.',
      },
      3: {
        trapName: 'Introspectionist Trap',
        whyTempting: 'Early psychology debated structuralism vs. functionalism.',
        refutation: 'Dewey critiques both atomistic introspectionism and mechanistic reflex-arc atomism as artificial abstractions from unified conduct.',
      },
    },
  },
  {
    id: 'schools-q181',
    number: 181,
    tier: 'Advanced',
    subfield: 'pragmatism-positivism',
    topic: 'Logical Positivism: Neurath’s Physicalism vs. Schlick',
    sourceAnchor: 'Otto Neurath, "Protocol Sentences" (1932); Moritz Schlick, "On the Foundation of Knowledge" (1934)',
    stem: 'What was the core epistemological dispute between Otto Neurath and Moritz Schlick inside the Vienna Circle’s "protocol sentence debate"?',
    options: [
      'Neurath defended incorrigible private sensory foundations, whereas Schlick advocated Marxist historicism',
      'Schlick rejected all observational verification, whereas Neurath relied on Cartesian innate axioms',
      'Both agreed that metaphysical statements about the Absolute are empirically verifiable through physics',
      'Neurath held that revisable physicalist protocol sentences form a coherent web ("rebuilding our ship at sea"), whereas Schlick insisted non-revisable observation affirmations (Konstatierungen) ground knowledge',
    ],
    correctIndex: 3,
    correctExplanation:
      'In "Protocol Sentences," Neurath rejects foundational certainty—even observation reports are fallible physicalist sentences open to revision inside the whole ship of science—whereas Schlick objects that pure coherentism lacks an anchor in reality, pointing to present-tense "Affirmations" (Konstatierungen) as direct points of contact.',
    teachingTakeaway:
      'The Vienna Circle was far from monolithic: Neurath’s physicalist coherentism directly anticipated Quine’s holism against Schlick’s phenomenalistic foundationalism.',
    distractorAnalysis: {
      0: {
        trapName: 'Position Swap Trap',
        whyTempting: 'Both were leading Vienna Circle positivists.',
        refutation: 'This swaps their roles completely: Schlick defended private phenomenal foundations, while Neurath was the physicalist coherentist.',
      },
      1: {
        trapName: 'Anti-Empiricist Absurdity',
        whyTempting: 'Schlick criticized naive "protocol sentence" accounts.',
        refutation: 'Both were strict empiricists rejecting innate rationalist axioms; their disagreement concerned *how* observation anchors science.',
      },
      2: {
        trapName: 'Metaphysical Inclusion Trap',
        whyTempting: 'Neurath wrote on unified science.',
        refutation: 'Both remained united in rejecting traditional metaphysics as cognitively meaningless.',
      },
    },
  },
  {
    id: 'schools-q182',
    number: 182,
    tier: 'Advanced',
    subfield: 'existentialism',
    topic: 'Heidegger: Alētheia & Truth in Being and Time §44',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §44',
    stem: 'In Being and Time §44, how does Heidegger relate the traditional definition of truth as "correspondence" (adaequatio) to primordial truth as "alētheia" (uncoveredness)?',
    options: [
      'He rejects correspondence as utterly false in science and replaces it with pure poetic relativism',
      'He argues propositional correspondence is derivative: assertions can match objects only because Dasein’s disclosedness already uncovers beings within a meaningful world',
      'He equates alētheia with Descartes’s clear and distinct innate mathematical ideas',
      'He contends correspondence holds only for divine minds, whereas humans remain trapped in total untruth',
    ],
    correctIndex: 1,
    correctExplanation:
      'In §44, Heidegger does not discard correspondence outright; rather, he asks what makes agreement between assertion and thing possible—demonstrating that an assertion’s "pointing-out" depends on Dasein’s prior existential disclosedness (Erschlossenheit) and beings’ uncoveredness (Entdecktheit / alētheia), alongside inevitable falling into "untruth" (concealment).',
    teachingTakeaway:
      'For Heidegger, truth is not first a property of sentences matching mental pictures to objects, but the opening/uncovering of a world in which things can show up.',
    distractorAnalysis: {
      0: {
        trapName: 'Relativist Dismissal Trap',
        whyTempting: 'Heidegger critiques traditional epistemology relentlessly.',
        refutation: 'Heidegger explicitly calls correspondence valid at its derivative level ("only insofar as Dasein is, is there truth"), not empty relativism.',
      },
      2: {
        trapName: 'Cartesian Assimilation Trap',
        whyTempting: 'Clearness sounds like uncovering.',
        refutation: 'Heidegger targets the Cartesian subject-object representation model as covering over primordial Being-in-the-world.',
      },
      3: {
        trapName: 'Gnostic Despair Trap',
        whyTempting: 'Heidegger writes that Dasein is equally "in untruth."',
        refutation: 'Equiprimordial "untruth" refers to Dasein’s fallen covering-over and concealment alongside disclosure, not divine exclusion.',
      },
    },
  },
  {
    id: 'schools-q183',
    number: 183,
    tier: 'Advanced',
    subfield: 'existentialism',
    topic: 'Existentialism: Beauvoir’s Typology of Failed Freedom',
    sourceAnchor: 'Simone de Beauvoir, The Ethics of Ambiguity (1947), Part II',
    stem: 'In Part II of The Ethics of Ambiguity, how do the "serious man" and the "nihilist" represent opposite pathologies of existential freedom?',
    options: [
      'The serious man treats contingent social values as absolute ready-made idols to dodge choice, while the nihilist rejects all value creation once those idols collapse',
      'The serious man devotes himself playfully to artistic invention, while the nihilist blindly obeys institutional orthodoxy',
      'Both figures achieve genuine moral freedom by sacrificing present individuals to future revolutionary progress',
      'The serious man denies physical reality exists, while the nihilist affirms Kant’s Categorical Imperative',
    ],
    correctIndex: 0,
    correctExplanation:
      'Beauvoir’s Part II sketches progressive flights from ambiguity: after the "sub-man" (fearful apathy), the "serious man" loses himself in unconditional external causes (money, party, religion) pretending values exist like rocks; disillusioned seriousness flips into the "nihilist," who sees idols are empty yet refuses to assume responsibility for creating human meaning.',
    teachingTakeaway:
      'Nihilism is not the opposite of dogmatism for Beauvoir—it is merely disappointed seriousness still demanding pre-made absolute guarantees.',
    distractorAnalysis: {
      1: {
        trapName: 'Figure Reversal Trap',
        whyTempting: 'The typology pairs several contrasting attitudes.',
        refutation: 'Blind obedience to ready-made idols defines the serious man, not the nihilist; playful action belongs closer to the adventurer or artist.',
      },
      2: {
        trapName: 'Stalinist Sacrifice Trap',
        whyTempting: 'Part III discusses revolutionary violence and historical future.',
        refutation: 'Beauvoir explicitly condemns both the serious fanatics and nihilists who treat living individuals as expendable pawns.',
      },
      3: {
        trapName: 'Kantian-Idealist Scramble',
        whyTempting: 'Values vs. reality sound epistemological.',
        refutation: 'Beauvoir’s typology diagnoses ethical stances toward situated human freedom, not Berkeleyan idealism or Kantian formalism.',
      },
    },
  },
  {
    id: 'schools-q184',
    number: 184,
    tier: 'Advanced',
    subfield: 'structuralism-critical',
    topic: 'Foucault: Scientia Sexualis & the Repressive Hypothesis',
    sourceAnchor: 'Michel Foucault, The History of Sexuality, Vol. 1 (1976), Parts I–III',
    stem: 'Why does Michel Foucault reject the "Repressive Hypothesis" in Volume 1 of The History of Sexuality?',
    options: [
      'Because he argues Victorian society never regulated sexual behavior through prisons, schools, or medicine',
      'Because he claims Western modernity produced a proliferation of confessional discourses (scientia sexualis) that actively constructed "sexuality"',
      'Because he defends Freud’s libido theory as an ahistorical biological constant suppressed solely by capitalism',
      'Because he contends ancient Greek ars erotica required mandatory psychiatric confession before priests',
    ],
    correctIndex: 1,
    correctExplanation:
      'Foucault challenges the story that power merely silenced sex since the 17th century: instead, modernity engineered an explosion of incitement to speak—evolving Christian confession into medical, psychiatric, and demographic scientia sexualis that invented sexual identities ("the homosexual" as a species) rather than merely repressing a pre-given drive.',
    teachingTakeaway:
      'Power doesn’t only say "no"; through confession and expertise (scientia sexualis), it manufactures the very "true self" we think we are liberating.',
    distractorAnalysis: {
      0: {
        trapName: 'Permissiveness Misreading',
        whyTempting: 'Rejecting the Repressive Hypothesis sounds like saying Victorians were carefree.',
        refutation: 'Foucault documents intense Victorian medical and pedagogical policing—his point is that it was *productive* and discursive, not silent suppression.',
      },
      2: {
        trapName: 'Freudo-Marxist Trap',
        whyTempting: 'Wilhelm Reich and Herbert Marcuse fused Freud and Marx around sexual repression.',
        refutation: 'Reich and Marcuse are precisely the targets of Foucault’s critique of the Repressive Hypothesis.',
      },
      3: {
        trapName: 'Ars Erotica Inversion',
        whyTempting: 'Foucault contrasts scientia sexualis with ars erotica in Part III.',
        refutation: 'Ars erotica transmits pleasure-secrets through a master without confessional truth-extraction; confession belongs to Western scientia sexualis.',
      },
    },
  },
  {
    id: 'schools-q185',
    number: 185,
    tier: 'Advanced',
    subfield: 'structuralism-critical',
    topic: 'Critical Theory: Adorno on Minima Moralia & Culture Industry',
    sourceAnchor: 'Theodor W. Adorno, Minima Moralia (1951) §18; Dialectic of Enlightenment ("The Culture Industry")',
    stem: 'What does Adorno diagnose through "pseudo-individualization" in the Culture Industry and his aphorism "Wrong life cannot be lived rightly" in Minima Moralia?',
    options: [
      'Standardized mass culture markets minor stylistic variations as authentic freedom, while structural social damage prevents purely private moral purity',
      'Popular entertainment genuinely empowers consumers to overthrow capitalism through creative jazz improvisation',
      'Individuals can easily escape systemic commodification simply by cultivating private bourgeois manners at home',
      'Adorno rejects all avant-garde art as equally compromised propagandistic amusement',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Dialectic of Enlightenment (with Horkheimer) and "On Popular Music," Adorno argues the Culture Industry pre-digests cultural products and masks assembly-line standardization behind illusory personal choices ("pseudo-individualization"); in Minima Moralia §18, "Wrong life cannot be lived rightly" expresses how thoroughly damaged totality implicates even private decency.',
    teachingTakeaway:
      'Adorno refuses both cheerful consumer populism ("mass culture is empowering") and naive lifestyle moralism ("just live ethically on your own").',
    distractorAnalysis: {
      1: {
        trapName: 'Cultural Populism Inversion',
        whyTempting: 'Later cultural studies celebrated consumer resistance.',
        refutation: 'Adorno notoriously argued standardized jazz syncopation and formulaic pop reinforce passive conformity rather than emancipation.',
      },
      2: {
        trapName: 'Private Sanctuary Trap',
        whyTempting: 'Minima Moralia reflects intimately on domestic life in exile.',
        refutation: 'Adorno writes "Wrong life cannot be lived rightly" precisely to deny that private virtue can remain untouched by broken social structures.',
      },
      3: {
        trapName: 'Total Art Rejection Trap',
        whyTempting: 'Adorno is deeply pessimistic about mass culture.',
        refutation: 'In Philosophy of New Music and Aesthetic Theory, Adorno fiercely defends autonomous modernist art (Schoenberg, Beckett, Kafka) for resisting commodification.',
      },
    },
  },
  {
    id: 'schools-q186',
    number: 186,
    tier: 'Advanced',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Nishida’s Logic of Basho',
    sourceAnchor: 'Nishida Kitarō, From the Acting to the Seeing ("Basho", 1926)',
    stem: 'How does Nishida Kitarō’s "Logic of Basho" (logic of place) invert Aristotelian subject-logic and overcome Kantian consciousness-in-general?',
    options: [
      'It elevates Aristotle’s primary substance (hypokeimenon) into an absolute transcendent creator outside human predicates',
      'It reduces all logical judgments to mechanical stimulus-response conditioning inside brain neurons',
      'It confines knowledge strictly within Kantian phenomenal categories without questioning the knowing subject',
      'It locates ultimate grounding in the enveloping "predicate" (the basho of Absolute Nothingness) rather than a grammatical subject-substance',
    ],
    correctIndex: 3,
    correctExplanation:
      'Aristotle defined primary substance as that which is always a grammatical subject and never a predicate; Nishida reverses this by asking what "place" (basho) allows subject and predicate—or knower and known—to be determined at all. Ascending beyond the basho of being and relative consciousness, he arrives at the predicate-basho of Absolute Nothingness that encompasses the knowing ego rather than standing opposed as an object.',
    teachingTakeaway:
      'Nishida shifts philosophy from asking "what substance underlies properties?" to "in what enveloping place (basho) do beings and consciousness appear?"',
    distractorAnalysis: {
      0: {
        trapName: 'Aristotelian Hyper-Inflation',
        whyTempting: 'Nishida explicitly discusses Aristotle’s hypokeimenon in "Basho."',
        refutation: 'Nishida cites Aristotle’s subject-definition precisely to criticize its objectifying bias and pivot toward predicate-logic.',
      },
      1: {
        trapName: 'Physicalist Reduction Trap',
        whyTempting: 'Basho literally means "place," sounding spatial or neural.',
        refutation: 'Nishida’s basho is a logical-ontological horizon (culminating in Absolute Nothingness), not physical brain space.',
      },
      2: {
        trapName: 'Neo-Kantian Containment Trap',
        whyTempting: 'Nishida engaged Rickert and Lask closely while formulating basho.',
        refutation: 'Nishida breaks past Neo-Kantian "consciousness-in-general" by showing it remains a relative field grounded in Absolute Nothingness.',
      },
    },
  },
  {
    id: 'schools-q187',
    number: 187,
    tier: 'Advanced',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Nishitani on Consciousness, Nihility & Śūnyatā',
    sourceAnchor: 'Nishitani Keiji, Religion and Nothingness (1961), Ch. 1–4',
    stem: 'In Religion and Nothingness, how does Nishitani Keiji differentiate the field of "nihility" (kyomu) from the field of "śūnyatā" (absolute emptiness)?',
    options: [
      'Nihility is positive religious bliss, whereas śūnyatā is despair over the death of God',
      'Both fields prove that everyday physical tables and mountain rivers are complete illusions',
      'Nihility remains a relative nothingness opposing being from behind consciousness, whereas śūnyatā empties even nihility into non-dual interpenetration',
      'Nihility belongs exclusively to medieval Christian mysticism, whereas śūnyatā is Cartesian rationalism',
    ],
    correctIndex: 2,
    correctExplanation:
      'Nishitani traces three standpoints: (1) consciousness (ego facing external objects), (2) nihility (where meaning collapses into a dark abyss opposing being—exemplified by Nietzsche and Sartre), and (3) śūnyatā (absolute emptiness, which "empties" even the dualism between being and nothingness so that each singular thing emerges in true selfhood and mutual circuminsession).',
    teachingTakeaway:
      'Nihility still reifies "nothingness" as a haunting void outside things; śūnyatā empties that opposition so ordinary reality shines forth as it truly is.',
    distractorAnalysis: {
      0: {
        trapName: 'Field Reversal Trap',
        whyTempting: 'Both terms refer to "nothingness" in English.',
        refutation: 'This reverses Nishitani’s exact progression: existential despair belongs to nihility, while liberation occurs on the field of śūnyatā.',
      },
      1: {
        trapName: 'Illusionist Misreading',
        whyTempting: '"Emptiness" is routinely misheard as denying concrete phenomena.',
        refutation: 'Nishitani explicitly affirms that on the field of śūnyatā, fire burns and water flows on their own home-ground without ego-projection.',
      },
      3: {
        trapName: 'Tradition Mismatch',
        whyTempting: 'Nishitani discusses Meister Eckhart and Descartes extensively in Ch. 1–3.',
        refutation: 'Descartes represents the field of consciousness, Nietzsche/Sartre represent nihility, and Mahāyāna Buddhism grounds śūnyatā.',
      },
    },
  },

  // SET IV: EXPERT (Q188–Q200) — 13 Questions
  {
    id: 'schools-q188',
    number: 188,
    tier: 'Expert',
    subfield: 'hellenistic-schools',
    topic: 'Stoicism: Lekta & the Four Incorporeals',
    sourceAnchor: 'Sextus Empiricus, Against the Mathematicians VIII.11–12, X.218; Diogenes Laertius VII.63',
    stem: 'In Stoic ontology, why do "sayables" (lekta) alongside void, place, and time "subsist" (hyphistanai) as incorporeals (asōmata) rather than "exist" (einai) as bodies?',
    options: [
      'Because Stoics consider lekta to be eternal immaterial Platonic Forms governing physical matter',
      'Because only bodies can act or be acted upon, while a lekton is the non-bodily semantic content subsisting in accordance with a rational impression',
      'Because Stoics deny that spoken words or vocal sounds have any physical corporeal reality',
      'Because lekta exist exclusively inside the Epicurean atomic void beyond the cosmos',
    ],
    correctIndex: 1,
    correctExplanation:
      'Strict Stoic corporealists allow only bodies to "exist" (einai) because only bodies possess causal efficacy. In Sextus M VIII.11–12, the Stoics distinguish three linked items: the physical vocal signifier (sound), the physical external object (referent), and the incorporeal lekton (meaning/proposition)—which "subsists" (hyphistanai) along with void, place, and time.',
    teachingTakeaway:
      'By inventing incorporeal lekta ("sayables"), Stoics pioneered propositional semantics without sacrificing thoroughgoing physicalism about causal power.',
    distractorAnalysis: {
      0: {
        trapName: 'Platonist Form Trap',
        whyTempting: 'Incorporeal truth-bearers sound like Platonic Forms or Fregean senses.',
        refutation: 'Stoics explicitly demote Platonic Ideas to mere mental figments (ennoēmata), whereas lekta subsist dependent on rational impressions.',
      },
      2: {
        trapName: 'Sound-Incorporeal Error',
        whyTempting: 'Language feels abstract and non-physical.',
        refutation: 'Sextus M VIII.11 explicitly reports that Stoics classify the uttered vocal sound (phōnē) as a struck-air *body*—only its meaning (lekton) is incorporeal.',
      },
      3: {
        trapName: 'Epicurean Void Conflation',
        whyTempting: 'Void is indeed one of the four Stoic incorporeals.',
        refutation: 'While Stoics place infinite void *outside* the spherical cosmos, lekta subsist wherever rational minds form articulated impressions.',
      },
    },
  },
  {
    id: 'schools-q189',
    number: 189,
    tier: 'Expert',
    subfield: 'rationalism-empiricism',
    topic: 'Rationalism: Malebranche on General Laws & Finite Wills',
    sourceAnchor: 'Nicolas Malebranche, Search After Truth VI.2.iii; Treatise on Nature and Grace I.12–18',
    stem: 'In Nicolas Malebranche’s occasionalist system, how do God’s "general wills" (volontés générales) and finite human wills jointly explain natural evils and moral responsibility?',
    options: [
      'God suspends physical laws constantly via ad hoc miracles whenever finite bodies collide',
      'Finite minds generate new physical kinetic energy independently, relieving God of natural evil',
      'God governs cosmos and grace by simple general laws whose occasionalistic application yields incidental harms, while finite wills consent freely to natural impulses',
      'God possesses zero causal efficacy over bodies, delegating mechanical motion entirely to autonomous finite atoms',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Search After Truth VI.2.iii, Malebranche argues only an omnipotent will establishes a necessary connection between cause and effect, making God the sole true cause; in Treatise on Nature and Grace, God’s wisdom requires acting by the simplest general laws (volontés générales), explaining rain on barren rocks without piecemeal malice, while finite wills remain free only to suspend or give consent to God-given impulses toward the good.',
    teachingTakeaway:
      'Malebranche defends divine perfection not by denying occasionalism, but by tying God’s wisdom to lawlike simplicity rather than constant particular interventions.',
    distractorAnalysis: {
      0: {
        trapName: 'Leibnizian Caricature Trap',
        whyTempting: 'Leibniz mocked occasionalism as invoking a "perpetual miracle."',
        refutation: 'Malebranche explicitly defines general laws (volontés générales) in sharp contrast to particular miraculous interventions (volontés particulières).',
      },
      1: {
        trapName: 'Cartesian Energy Creation Trap',
        whyTempting: 'Descartes preserved limited mind-body direction.',
        refutation: 'Malebranche denies finite minds any real physical causal power whatsoever—even moving one’s own arm is occasioned by volition and executed by God.',
      },
      3: {
        trapName: 'Deist Atomism Inversion',
        whyTempting: 'Early modern mechanism emphasized autonomous physical laws.',
        refutation: 'Occasionalism holds the exact opposite: finite bodies are utterly impotent, and God alone exerts real causal force.',
      },
    },
  },
  {
    id: 'schools-q190',
    number: 190,
    tier: 'Expert',
    subfield: 'rationalism-empiricism',
    topic: 'Rationalism: Leibniz on Vis Viva & Law of Continuity',
    sourceAnchor: 'Leibniz, "Brief Demonstration of a Notable Error of Descartes" (1686); New Essays Preface',
    stem: 'How does Leibniz’s "Brief Demonstration" (1686) paired with his Law of Continuity dismantle Descartes’s conservation law of "quantity of motion" (mv)?',
    options: [
      'It demonstrates that physical forces do not exist and all colliding bodies vanish into ideal perceptions',
      'It proves Galileo’s law of fall conserves momentum only in a vacuum while violating continuity during rest',
      'It defends Descartes’s mv formula against Newtonian gravity by adding spiritual monadic momentum',
      'It shows using Galileo’s law of fall that equal work-capacity conserves vis viva (mv²) rather than mv, and Cartesian impact rules leap discontinuously',
    ],
    correctIndex: 3,
    correctExplanation:
      'Leibniz shows that a 1-lb body falling 4 feet acquires the same capacity to lift weight (work) as a 4-lb body falling 1 foot, yet their velocities go as √4 : √1 = 2 : 1, yielding Cartesian mv values of 2 vs. 4 while mv² (vis viva, "living force") remains equal (4 vs. 4). He further proves Descartes’s collision rules violate the Law of Continuity ("nature makes no leaps") when moving from equal masses to infinitesimally unequal ones.',
    teachingTakeaway:
      'Leibniz’s vis viva critique helped establish kinetic energy conservation and revealed that Cartesian geometric extension alone cannot ground physical dynamics.',
    distractorAnalysis: {
      0: {
        trapName: 'Phenomenalist Overstatement',
        whyTempting: 'Leibniz treats space and matter as well-founded phenomena.',
        refutation: 'At the phenomenal level of physics, Leibniz insists derivative active force (vis viva) is robustly real and measurable.',
      },
      1: {
        trapName: 'Galilean Mismatch',
        whyTempting: 'Leibniz indeed deploys Galileo’s law of falling bodies (h ∝ v²).',
        refutation: 'Galileo’s law supports mv² conservation and exposes why Descartes’s scalar mv fails.',
      },
      2: {
        trapName: 'Cartesian Apologetics Inversion',
        whyTempting: 'Both Descartes and Leibniz were Continental rationalists.',
        refutation: 'Leibniz explicitly titled his 1686 paper "A Notable Error of Descartes" to refute Cartesian mechanics.',
      },
    },
  },
  {
    id: 'schools-q191',
    number: 191,
    tier: 'Expert',
    subfield: 'idealism-critique',
    topic: 'Kantian Critique: The Paralogisms of Pure Reason',
    sourceAnchor: 'Kant, Critique of Pure Reason A341/B399–B428 ("Of the Paralogisms of Pure Reason")',
    stem: 'In Kant’s Transcendental Dialectic, what precise logical fallacy (sophisma figurae dictionis) invalidates rational psychology’s proof that the soul is an enduring substance?',
    options: [
      'Inferring from sensory observation of brains that consciousness must be material extension',
      'Assuming empirical psychology uses mathematical calculus illicitly to measure inner sensations',
      'Equivocating on "subject"—sliding from the "I" as bare logical subject of every thought to the soul as a real metaphysical substance',
      'Confusing Descartes’s ontological proof of God with Spinoza’s attribute of Thought',
    ],
    correctIndex: 2,
    correctExplanation:
      'Kant diagnoses the First Paralogism as an equivocation on the middle term: the major premise uses "substance" as an object given in intuition that exists only as subject; the minor premise merely notes that the "I" of apperception is always the formal logical subject of judgment—yielding no intuition of a persisting, simple, immortal soul-substance.',
    teachingTakeaway:
      'The formal "I think" is an indispensable epistemic condition of judging, never an empirical or intellectual intuition of an immortal Cartesian substance.',
    distractorAnalysis: {
      0: {
        trapName: 'Materialist Paralogism Swap',
        whyTempting: 'Kant criticizes materialism in the Paralogisms too.',
        refutation: 'Rational psychology’s error is spiritualist dogmatism (inferring an immaterial soul-substance), though Kant rejects dogmatic materialism equally.',
      },
      1: {
        trapName: 'Anticipations of Perception Confusion',
        whyTempting: 'Kant discusses intensive magnitudes of sensation elsewhere (and doubts psychology can be mathematical science in Metaphysical Foundations).',
        refutation: 'The Paralogisms specifically expose syllogistic equivocations in rationalist metaphysics of the soul.',
      },
      3: {
        trapName: 'Ideal of Pure Reason Swap',
        whyTempting: 'Both the Paralogisms and the Ideal appear in the Transcendental Dialectic.',
        refutation: 'Ontological proofs of God belong to the Ideal of Pure Reason (Ch. 3), whereas rational psychology is targeted in the Paralogisms (Ch. 1).',
      },
    },
  },
  {
    id: 'schools-q192',
    number: 192,
    tier: 'Expert',
    subfield: 'idealism-critique',
    topic: 'German Idealism: Schelling’s Identity & Munich Critique of Hegel',
    sourceAnchor: 'Schelling, Presentation of My System (1801); On the History of Modern Philosophy (Munich Lectures, 1833–34)',
    stem: 'How does Schelling’s Identity Philosophy define the Absolute, and what fundamental charge does his later Munich critique press against Hegel’s Logic?',
    options: [
      'The Absolute is subjective human ego alone, and Hegel failed by abandoning Fichte’s practical conscience',
      'The Absolute is physical matter in motion, and Hegel wrongly reduced science to empirical induction',
      'Identity Philosophy treats Spirit as purely unknowable noumenon, and Hegel corrected Schelling via moral postulates',
      'The Absolute is the total indifference of subject and object, while Hegel’s dialectic captures only rational essence ("what" things are), missing positive existence ("that" they exist)',
    ],
    correctIndex: 3,
    correctExplanation:
      'In his 1801 Identity Philosophy, Schelling identifies the Absolute as pure indifference neither solely subjective nor objective (overcoming Fichte’s subjective idealism). Later, in his Munich and Berlin lectures, Schelling brands Hegel’s system "merely negative philosophy"—a self-enclosed web of logical concepts ("whatness"/essence) incapable of crossing into real actuality ("thatness"/existence), demanding a "positive philosophy" grounded in unprethinkable Being.',
    teachingTakeaway:
      'Schelling’s late distinction between negative conceptual necessity and positive factual existence directly inspired Kierkegaard, Marx, and existentialism.',
    distractorAnalysis: {
      0: {
        trapName: 'Fichtean Regression Trap',
        whyTempting: 'Early Schelling began as Fichte’s brilliant ally.',
        refutation: 'Schelling broke from Fichte precisely in his Philosophy of Nature and Identity Philosophy to escape ego-centrism.',
      },
      1: {
        trapName: 'Crude Materialist Inversion',
        whyTempting: 'Schelling’s Naturphilosophie took physical nature seriously.',
        refutation: 'Schelling criticized Hegel for over-rationalizing nature into logic, not for being empirical.',
      },
      2: {
        trapName: 'Kantian Noumenal Mashup',
        whyTempting: '"Indifference" sounds vague or unknowable (Hegel’s "night in which all cows are black").',
        refutation: 'Schelling held the Absolute is known through intellectual intuition, and his Munich critique targets Hegel rather than praising Hegelian correction.',
      },
    },
  },
  {
    id: 'schools-q193',
    number: 193,
    tier: 'Expert',
    subfield: 'pragmatism-positivism',
    topic: 'Logical Positivism: Carnap’s Aufbau & Principle of Tolerance',
    sourceAnchor: 'Rudolf Carnap, Der logische Aufbau der Welt (1928) §§64–67; Logical Syntax of Language (1934) §17',
    stem: 'Why did Carnap adopt "methodological solipsism" in the Aufbau yet later champion the "Principle of Tolerance" in The Logical Syntax of Language?',
    options: [
      'He genuinely believed no other minds existed in 1928, then converted to Christian spiritualism in 1934',
      'The Aufbau’s autopsychological basis was a conventional epistemic reconstruction rather than ontological solipsism, prefiguring his view that any explicit formal syntax is permissible',
      'He argued that only classical Aristotelian syllogistic logic captures the true metaphysical essence of reality',
      'Methodological solipsism banned mathematical logic from science, until Gödel forced him to reinstate syntax',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the Aufbau, Carnap adopts an autopsychological basis ("elementary experiences") strictly as a formal constructional order reflecting epistemic priority ("methodological solipsism"), explicitly noting a physicalistic basis is equally valid. In Logical Syntax §17, he generalizes this conventionalism into the Principle of Tolerance ("In logic, there are no morals"): philosophers are free to build any language system whose syntactic rules are clearly stated.',
    teachingTakeaway:
      'Carnap’s empiricism was never dogmatic ontology; both his construction systems and his logical syntax treated linguistic frameworks as pragmatic tools.',
    distractorAnalysis: {
      0: {
        trapName: 'Ontological Solipsism Confusion',
        whyTempting: 'The phrase "solipsism" invites literal metaphysical readings.',
        refutation: 'Carnap carefully prefixed it with "methodological" precisely to disclaim any ontological denial of other minds or physical bodies.',
      },
      2: {
        trapName: 'Logical Absolutism Inversion',
        whyTempting: 'Carnap was a master mathematical logician.',
        refutation: 'The Principle of Tolerance explicitly rejects any "one true logic," admitting intuitionistic, classical, or modal calculi alike.',
      },
      3: {
        trapName: 'Anti-Logic Scramble',
        whyTempting: 'Gödel’s incompleteness theorem deeply influenced Carnap’s shift toward syntax.',
        refutation: 'The Aufbau itself was titled "The *Logical* Structure of the World" and used Whitehead-Russell logic throughout.',
      },
    },
  },
  {
    id: 'schools-q194',
    number: 194,
    tier: 'Expert',
    subfield: 'pragmatism-positivism',
    topic: 'Logical Empiricism: Carnap on Internal vs. External Questions',
    sourceAnchor: 'Rudolf Carnap, "Empiricism, Semantics, and Ontology" (1950)',
    stem: 'In "Empiricism, Semantics, and Ontology" (1950), how does Carnap defend quantifying over abstract entities (numbers, propositions) against charges of Platonic metaphysics?',
    options: [
      'By reviving Plato’s intellectual intuition to prove numbers subsist in a transcendent heaven',
      'By eliminating all mathematics from physics so science refers solely to concrete physical particles',
      'By distinguishing "internal" existence questions within an adopted framework from "external" practical questions about whether adopting that framework is expedient',
      'By agreeing with Quine that adopting a mathematical language commits one ontologically to realist Platonism',
    ],
    correctIndex: 2,
    correctExplanation:
      'Carnap distinguishes internal questions ("Is there a prime number greater than 100?"—answered analytically within the number-framework) from external questions ("Do numbers really exist independently of any framework?"). As a theoretical metaphysical question, the external version is meaningless; properly understood, it is a pragmatic decision about whether adopting the number-framework serves science fruitfully.',
    teachingTakeaway:
      'Carnap’s internal/external split lets empiricists use abstract mathematical semantics freely without buying into metaphysical realism.',
    distractorAnalysis: {
      0: {
        trapName: 'Platonist Concession Trap',
        whyTempting: 'Carnap defends speaking freely about numbers and properties.',
        refutation: 'Carnap explicitly rejects traditional metaphysical Platonism as a pseudo-problem born of misreading external questions as factual.',
      },
      1: {
        trapName: 'Strict Nominalist Confusion',
        whyTempting: 'Nelson Goodman and early Quine pursued nominalism.',
        refutation: 'Carnap wrote ESO precisely to show nominalistic bans on abstract linguistic frameworks are unnecessary.',
      },
      3: {
        trapName: 'Quinean Collapse Trap',
        whyTempting: 'Quine’s critique of the analytic/synthetic distinction targets Carnap’s external/internal boundary.',
        refutation: 'That describes Quine’s attack on Carnap ("On What There Is" / "Two Dogmas"), not Carnap’s own defense in ESO.',
      },
    },
  },
  {
    id: 'schools-q195',
    number: 195,
    tier: 'Expert',
    subfield: 'existentialism',
    topic: 'Heidegger: Critique of Sartre in Letter on Humanism',
    sourceAnchor: 'Martin Heidegger, "Letter on ‘Humanism’" (1947)',
    stem: 'In his "Letter on Humanism" (1947), why does Heidegger argue that Sartre’s slogan "existence precedes essence" fails to overcome traditional metaphysics?',
    options: [
      'Because Sartre denied human freedom and collapsed into deterministic Marxist materialism',
      'Because Heidegger insists human essence precedes existence in Plato’s realm of eternal Forms',
      'Because Sartre ignored language altogether and wrote purely formal symbolic logic',
      'Because merely reversing a metaphysical hierarchy (existentia over essentia) leaves the underlying metaphysical framework and forgetfulness of Being intact',
    ],
    correctIndex: 3,
    correctExplanation:
      'Replying to Jean Beaufret, Heidegger acknowledges Sartre’s brilliance yet observes that inverting "essence precedes existence" into "existence precedes essence" merely flips two classical metaphysical categories (essentia and existentia). Sartre still interprets human beings as a self-making subject rather than thinking Dasein’s Ek-sistenz as standing in the clearing of Being.',
    teachingTakeaway:
      'For Heidegger, anti-essentialism and humanism remain trapped inside metaphysics so long as they take Being for granted and center human subjectivity.',
    distractorAnalysis: {
      0: {
        trapName: 'Determinist Misattribution',
        whyTempting: 'Sartre later engaged Marxism deeply.',
        refutation: 'Heidegger criticizes Sartre’s Existentialism Is a Humanism precisely for clinging to subject-centered humanist metaphysics, not determinism.',
      },
      1: {
        trapName: 'Platonist Reversal Trap',
        whyTempting: 'Heidegger says Dasein’s "essence" lies in its Ek-sistenz.',
        refutation: 'Heidegger decisively rejects timeless Platonic essentia; by "Ek-sistenz" he means ecstatic standing-out into the truth of Being.',
      },
      2: {
        trapName: 'Analytic Mischaracterization',
        whyTempting: 'Heidegger calls language the "house of Being."',
        refutation: 'Sartre’s work is phenomenological-existential, never formal symbolic logic.',
      },
    },
  },
  {
    id: 'schools-q196',
    number: 196,
    tier: 'Expert',
    subfield: 'existentialism',
    topic: 'Existentialism: Kierkegaard vs. Hegel on the Individual',
    sourceAnchor: 'Kierkegaard, Concluding Unscientific Postscript (1846), Part II; The Point of View',
    stem: 'What foundational objection does Kierkegaard (as Climacus) urge against Hegel’s world-historical system regarding ethics and existing human beings?',
    options: [
      'An abstract logical system can comprehend past history objectively, yet leaves out the existing individual’s concrete ethical-religious responsibility and "what it means to die"',
      'Hegel forgot to include ancient Greece and Christianity inside his Phenomenology of Spirit',
      'Kierkegaard argues that the world-historical crowd always possesses higher spiritual truth than any single person',
      'Kierkegaard demands constructing an even larger, infallible deductive logic of existence',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Concluding Unscientific Postscript, Climacus concedes a logical system is possible—whereas an "existential system" is impossible for a mortal, still-becoming human being. Subordinating "that single individual" (hiin Enkelte) to world-historical necessity breeds comic forgetfulness of one’s own concrete existence, decision, and ethical accountability before God.',
    teachingTakeaway:
      'Kierkegaard exposes the comic contradiction of a philosopher building a crystal palace of Absolute Spirit while living next door in a humble shed of existential evasion.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Omission Error',
        whyTempting: 'Critics often attack historical omissions.',
        refutation: 'Hegel covers Greece and Christianity extensively; Kierkegaard attacks the *systematic standpoint* itself, not missing chapters.',
      },
      2: {
        trapName: 'Crowd Inversion Trap',
        whyTempting: 'Hegel values communal Sittlichkeit.',
        refutation: 'Kierkegaard famously writes "The crowd is untruth"—insisting truth exists only in the singular individual’s appropriation.',
      },
      3: {
        trapName: 'Super-System Misreading',
        whyTempting: 'Kierkegaard maps existential stages carefully (aesthetic, ethical, religious).',
        refutation: 'Climacus explicitly insists an existential system exists only for God, never for finite existing thinkers.',
      },
    },
  },
  {
    id: 'schools-q197',
    number: 197,
    tier: 'Expert',
    subfield: 'structuralism-critical',
    topic: 'Post-Structuralism: Derrida’s Speech and Phenomena',
    sourceAnchor: 'Jacques Derrida, Speech and Phenomena (La Voix et le phénomène, 1967), Ch. 1–6',
    stem: 'In Speech and Phenomena, how does Derrida deconstruct Husserl’s distinction between "expression" (Ausdruck) and "indication" (Anzeichen) in solitary mental life?',
    options: [
      'He proves Husserl secretly plagiarized Saussure’s Course in General Linguistics',
      'He confirms that silent inner monologue achieves pure unmediated auto-affection immune to empirical signs',
      'He shows that even silent inner "hearing-oneself-speak" relies on temporal retention and repeatable signs, infecting pure presence with indication and différance',
      'He argues phenomenology should abandon consciousness altogether for Skinnerian behaviorism',
    ],
    correctIndex: 2,
    correctExplanation:
      'Husserl’s First Logical Investigation tries to isolate pure meaningful "expression" in silent interior monologue where the speaker supposedly needs no empirical "indication" because meanings are immediately present. Derrida shows—using Husserl’s own lectures on internal time-consciousness—that even silent auto-affection requires temporal spacing (retention/protention) and repeatable representation (Vorstellung), preventing pure self-presence.',
    teachingTakeaway:
      'Derrida’s reading of Husserl is internal deconstruction: Husserl’s own theory of time-consciousness undoes his dream of pristine pre-signifying presence.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Priority Absurdity',
        whyTempting: 'Derrida discusses both Husserl and Saussure in 1967.',
        refutation: 'Husserl’s Logical Investigations (1900–01) predated Saussure’s posthumous Course (1916).',
      },
      1: {
        trapName: 'Husserlian Affirmation Error',
        whyTempting: 'Derrida describes Husserl’s phenomenological voice sympathetically.',
        refutation: 'Derrida diagnoses s’entendre-parler ("hearing oneself speak") as the apex of phonocentric metaphysics of presence, then deconstructs its purity.',
      },
      3: {
        trapName: 'Behaviorist Reduction Trap',
        whyTempting: 'Rejecting pure interiority sounds behavioristic.',
        refutation: 'Derrida develops arche-writing and trace, never Skinnerian stimulus-response behaviorism.',
      },
    },
  },
  {
    id: 'schools-q198',
    number: 198,
    tier: 'Expert',
    subfield: 'structuralism-critical',
    topic: 'Post-Structuralism: Deleuze’s Nietzsche and Philosophy',
    sourceAnchor: 'Gilles Deleuze, Nietzsche and Philosophy (1962), Ch. 1–3 & 5',
    stem: 'In Nietzsche and Philosophy, why does Gilles Deleuze frame Nietzsche’s thought as a radical anti-Hegelian philosophy of force and affirmation?',
    options: [
      'Because Deleuze claims Nietzsche defended Hegelian Aufhebung as the engine of Dionysian tragedy',
      'Because Deleuze argues reactive slave forces possess greater creative vitality than active noble forces',
      'Because Deleuze reads eternal recurrence as a mechanical repetition of identical Hegelian states',
      'Because Hegelian dialectic operates through reactive negation ("negation of negation"), whereas Nietzschean forces affirm difference directly without needing an opposite to negate',
    ],
    correctIndex: 3,
    correctExplanation:
      'Deleuze argues Nietzsche never compromised with Hegel’s dialectic: Hegelian contradiction and Aufhebung belong to the slave’s reactive "no" ("you are evil, therefore I am good"), whereas Nietzsche’s active force affirms its own difference joyfully ("I am good, and so on"), turning eternal recurrence into a selective principle that weeds out half-hearted reactive negation.',
    teachingTakeaway:
      'For Deleuze, Hegelian negation mistakes the labor of contradiction for creation; true critique is affirmative difference, not reactive resentment.',
    distractorAnalysis: {
      0: {
        trapName: 'Synthetic Reconciliation Trap',
        whyTempting: 'French philosophy after Kojève frequently synthesized Nietzsche and Hegel.',
        refutation: 'Deleuze’s 1962 book is explicitly an anti-Kojève, anti-Hegelian manifesto insisting Nietzsche and Hegel are irreconcilable.',
      },
      1: {
        trapName: 'Active/Reactive Inversion',
        whyTempting: 'Slave morality undeniably triumphed historically.',
        refutation: 'Deleuze stresses reactive forces triumph only by *separating* active forces from what they can do—never by genuine creation.',
      },
      2: {
        trapName: 'Eternal Sameness Trap',
        whyTempting: 'Eternal recurrence sounds like literal repetition of identical cycles.',
        refutation: 'Deleuze famously interprets eternal recurrence as the return of *difference* and selective becoming, never the return of the Same.',
      },
    },
  },
  {
    id: 'schools-q199',
    number: 199,
    tier: 'Expert',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Tanabe’s Critique of Nishida’s Basho',
    sourceAnchor: 'Tanabe Hajime, "Looking Up to Professor Nishida’s Teaching" (1930); Logic of Species (1934–39)',
    stem: 'What philosophical objection led Tanabe Hajime to break with his mentor Nishida Kitarō’s "Logic of Basho" and develop his "Logic of Species"?',
    options: [
      'Tanabe objected that Nishida was too preoccupied with Marxist political economy and neglected Zen meditation',
      'Tanabe argued Nishida’s intuitive basho collapses concrete historical praxis and socio-cultural mediation into contemplative mysticism',
      'Tanabe demanded returning to pre-Kantian Cartesian dualism to save empirical natural science',
      'Tanabe rejected all reference to Buddhist philosophy in favor of strict Vienna Circle positivism',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his pivotal 1930 critique, Tanabe praised Nishida’s brilliance yet warned that positing an all-encompassing basho of Absolute Nothingness risked turning philosophy into aesthetic-mystical intuition—bypassing the stubborn negativity of historical action, society, and national/cultural particularity ("species"), which Tanabe tried to mediate via Absolute Dialectics.',
    teachingTakeaway:
      'The Nishida–Tanabe debate pits direct intuitive self-awareness in basho against dialectical historical mediation through concrete social species.',
    distractorAnalysis: {
      0: {
        trapName: 'Political Inversion',
        whyTempting: 'Both engaged socio-political questions in interwar Japan.',
        refutation: 'Tanabe pushed *toward* concrete socio-historical mediation ("species"), criticizing Nishida as overly contemplative.',
      },
      2: {
        trapName: 'Cartesian Regression Trap',
        whyTempting: 'Tanabe valued Neo-Kantian science and math early on.',
        refutation: 'Tanabe developed Hegelian-Buddhist "Absolute Mediation," rejecting Cartesian substantialism equally with Nishida.',
      },
      3: {
        trapName: 'Positivist Misattribution',
        whyTempting: 'Tanabe wrote carefully on philosophy of science and mathematics.',
        refutation: 'Tanabe’s mature work draws deeply on Pure Land Buddhism (Shinran) and Zen alongside Kant and Hegel.',
      },
    },
  },
  {
    id: 'schools-q200',
    number: 200,
    tier: 'Expert',
    subfield: 'kyoto-comparative',
    topic: 'Comparative: Hegelian Aufhebung vs. Nishida’s Self-Identity',
    sourceAnchor: 'Nishida Kitarō, "The Logic of the Place of Nothingness and the Religious Worldview" (1945); Hegel, Science of Logic',
    stem: 'How does Nishida’s "self-identity of absolute contradictories" (zettai mujun-teki jiko dōitsu) fundamentally diverge from Hegel’s dialectical Aufhebung?',
    options: [
      'Nishida collapses contradictories into static Parmenidean sameness, whereas Hegel keeps contradictories permanently irreconciled',
      'Both thinkers agree that finite historical states completely absorb and satisfy the absolute spiritual longing of individuals',
      'Hegelian Aufhebung synthesizes opposites upward toward rational unity, whereas Nishida’s contradictories remain irreducibly opposed simultaneously inside Absolute Nothingness',
      'Hegel relies on Pure Land religious faith, whereas Nishida grounds his logic purely in Aristophanic comedy',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Hegel’s dialectic, opposition moves teleologically upward into a higher conceptual synthesis (Aufhebung) that resolves contradiction in rational totality. In Nishida’s mature logic, one and many, life and death, finite self and Absolute stand in non-sublatable, simultaneous mutual negation ("self-identity of absolute contradictories") mediated only by the formless basho of Absolute Nothingness.',
    teachingTakeaway:
      'Hegel resolves contradiction by progressive upward sublation; Nishida lets absolute contradiction stand horizontally at every present moment ("eternal now").',
    distractorAnalysis: {
      0: {
        trapName: 'Direction Swap Trap',
        whyTempting: '"Self-identity" sounds like Parmenidean static unity.',
        refutation: 'Nishida insists the contradictories remain *absolutely* contradictory without collapsing into a neutral third or static identity.',
      },
      1: {
        trapName: 'Statist Assimilation Trap',
        whyTempting: 'Both wrote during eras of intense nationalism.',
        refutation: 'In his 1945 essay, Nishida explicitly subordinates every historical state to the transcendent judgment of religious inverse correspondence.',
      },
      3: {
        trapName: 'Tradition Scramble',
        whyTempting: 'Pure Land Buddhism indeed shaped Kyoto School thought.',
        refutation: 'Pure Land tariki belongs to Tanabe and Nishida’s late essays—not Hegel’s Science of Logic.',
      },
    },
  },

  // SET V: BASIC (Q201–Q209) — 9 Questions
  {
    id: 'schools-q201',
    number: 201,
    tier: 'Basic',
    subfield: 'hellenistic-schools',
    topic: 'Cynicism: Shamelessness, Crates & Hipparchia',
    sourceAnchor: 'Diogenes Laertius, Lives of Eminent Philosophers VI.69, VI.85–98',
    stem: 'In Diogenes Laertius Book VI, what philosophical lesson do Diogenes’s shamelessness (anaideia) and the marriage of Crates and Hipparchia of Maroneia demonstrate?',
    options: [
      'That Cynics revered Athenian aristocratic etiquette as essential to moral virtue',
      'That virtue depends on accumulating civic wealth so philosophers can host lavish banquets',
      'That Cynics banned women entirely from participating in rigorous philosophical training',
      'That living according to nature (physis) exposes conventional social shame (nomos) and gender restrictions as arbitrary illusions',
    ],
    correctIndex: 3,
    correctExplanation:
      'Book VI preserves Cynic "defacing the currency" (paracharattein to nomisma): Diogenes’s shamelessness (performing harmless natural functions openly) exposes artificial social taboos, while Crates and Hipparchia enact "dog-marriage" (kynogamia) based on equal philosophical askēsis—with Hipparchia publicly defending her right to abandon the loom for philosophy.',
    teachingTakeaway:
      'Cynic shock-tactics were embodied philosophy: testing every inherited social taboo against the spare standard of natural self-sufficiency (autarkeia).',
    distractorAnalysis: {
      0: {
        trapName: 'Conventionalist Inversion',
        whyTempting: 'Greek schools often valued civic decorum.',
        refutation: 'Cynicism was built explicitly around flouting polite nomos in favor of radical physis.',
      },
      1: {
        trapName: 'Wealth Endorsement Absurdity',
        whyTempting: 'Crates came from an affluent Theban family.',
        refutation: 'Crates famously gave away his fortune to live in voluntary poverty with a cloak and wallet.',
      },
      2: {
        trapName: 'Gender Exclusion Trap',
        whyTempting: 'Most ancient schools were male-dominated.',
        refutation: 'Hipparchia of Maroneia stands in Book VI as one of antiquity’s most celebrated female philosophers, debating Theodorus on equal footing.',
      },
    },
  },
  {
    id: 'schools-q202',
    number: 202,
    tier: 'Basic',
    subfield: 'rationalism-empiricism',
    topic: 'Rationalism: Spinoza’s Critique of Teleology',
    sourceAnchor: 'Spinoza, Ethics Part I, Appendix',
    stem: 'In the Appendix to Part I of the Ethics, how does Spinoza diagnose the widespread human belief that nature operates for "final causes" (purposes)?',
    options: [
      'As an anthropocentric projection: humans act for goals while ignorant of what determines their desires, then imagine nature and gods arranged everything for human use',
      'As a genuine scientific axiom confirmed by Euclidean geometry and physics',
      'As an innate clear and distinct truth implanted directly by God to motivate scientific discovery',
      'As an empirically verified biological fact about rocks, storms, and earthquakes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Spinoza argues in Ethics I Appendix that because people are conscious of their appetites yet ignorant of the causes determining them, they imagine themselves completely free and project purposive intention onto all of nature—inventing gods who arrange eyes for seeing and crops for eating, turning "asylum of ignorance" into theology.',
    teachingTakeaway:
      'Spinoza’s critique of final causes dismantles cosmic anthropocentrism: nature acts from eternal necessity, never for human convenience.',
    distractorAnalysis: {
      1: {
        trapName: 'Aristotelian Confusion',
        whyTempting: 'Aristotle placed final causes at the center of physics.',
        refutation: 'Spinoza argues final causes invert nature, mistaking effects for causes and undermining geometric necessity.',
      },
      2: {
        trapName: 'Cartesian Providentialism Trap',
        whyTempting: 'Descartes also limited human speculation into divine ends in physics.',
        refutation: 'Spinoza denies *any* divine purposes altogether—not merely human ignorance of God’s purposes.',
      },
      3: {
        trapName: 'Physico-Theological Trap',
        whyTempting: 'Spinoza points to earthquakes and storms in the Appendix.',
        refutation: 'Spinoza cites storms, diseases, and earthquakes precisely to mock teleology—showing harms hit good and wicked alike.',
      },
    },
  },
  {
    id: 'schools-q203',
    number: 203,
    tier: 'Basic',
    subfield: 'idealism-critique',
    topic: 'Idealism: Josiah Royce’s Meanings & Beloved Community',
    sourceAnchor: 'Josiah Royce, The World and the Individual (1899–1901), Vol. I; The Problem of Christianity (1913)',
    stem: 'In Josiah Royce’s Absolute Idealism, how are an idea’s "internal meaning" and "external meaning" related, and what does the "Beloved Community" signify?',
    options: [
      'External meaning fulfills an idea’s own internal purpose within an all-inclusive Mind, while the Beloved Community realizes loyal interpretive fellowship',
      'Internal meaning is private linguistic nonsense, whereas external meaning refers to unconscious physical atoms',
      'The Beloved Community requires citizens to abandon all personal loyalties in favor of isolated Stoic self-sufficiency',
      'Royce insists that human ideas can never genuinely refer to anything beyond a solitary solipsist’s mind',
    ],
    correctIndex: 0,
    correctExplanation:
      'In The World and the Individual, Royce argues an idea’s "internal meaning" (its conscious purpose/plan) cannot refer to a completely alien "external meaning"; its external object is the complete fulfillment of its own intent within the Absolute Knower. In The Problem of Christianity, influenced by Peirce’s triadic signs, he reimagines spiritual unity as the "Beloved Community" bound by interpretive loyalty.',
    teachingTakeaway:
      'Royce fused Absolute Idealism with Peirce’s semiotics: truth is fulfilled purpose, and genuine individuality flourishes through loyal community.',
    distractorAnalysis: {
      1: {
        trapName: 'Materialist Positivism Trap',
        whyTempting: 'Contrast between internal/external sounds like subjective emotion vs. physical fact.',
        refutation: 'Royce was a leading opponent of reductive materialism, grounding reality in conscious purpose and Mind.',
      },
      2: {
        trapName: 'Atomistic Individualism Trap',
        whyTempting: 'American philosophy celebrates individualism.',
        refutation: 'Royce developed "loyalty to loyalty" specifically to unite individual autonomy with devoted communal interpretation.',
      },
      3: {
        trapName: 'Solipsist Misreading',
        whyTempting: 'Idealists are often accused of locking minds inside private ideas.',
        refutation: 'Royce proves internal purpose points intrinsically outward toward shared intersubjective and Absolute realization.',
      },
    },
  },
  {
    id: 'schools-q204',
    number: 204,
    tier: 'Basic',
    subfield: 'pragmatism-positivism',
    topic: 'Logical Positivism: Ayer’s Emotivism & Analyticity',
    sourceAnchor: 'A.J. Ayer, Language, Truth and Logic (1936), Ch. 4 & Ch. 6',
    stem: 'In Language, Truth and Logic, how does A.J. Ayer account for the status of mathematical/logical truths alongside ethical sentences like "Stealing money is wrong"?',
    options: [
      'Mathematical truths report empirical inductive patterns, while moral judgments state verifiable facts about social utility',
      'Both mathematics and ethics express eternal synthetic a priori truths grasped by rational intuition',
      'Both mathematics and ethics are literally meaningless gibberish indistinguishable from metaphysical poetry',
      'Logical truths are true purely by linguistic convention (tautologies), whereas ethical judgments express emotional feelings and exhortations without truth-value',
    ],
    correctIndex: 3,
    correctExplanation:
      'Challenging Mill’s empiricism about logic, Ayer (Ch. 4) holds necessary logical/mathematical truths are analytic tautologies true solely by linguistic definitions—saying nothing empirical about the world. In Ch. 6, his emotivism ("boo/hurrah" theory) argues moral claims neither express empirical propositions nor carry truth-value; rather, they evince moral feelings and seek to arouse action in others.',
    teachingTakeaway:
      'Ayer avoids throwing out logic with metaphysics via conventional analyticity, while shrinking moral claims to non-cognitive expressions of feeling.',
    distractorAnalysis: {
      0: {
        trapName: 'Millian-Utilitarian Mashup',
        whyTempting: 'Mill defended both empirical math and utilitarian ethics.',
        refutation: 'Ayer explicitly devotes Ch. 4 to refuting Mill’s view of math and Ch. 6 to refuting utilitarian/subjectivist reductions of "good."',
      },
      1: {
        trapName: 'Kantian-Intuitionist Trap',
        whyTempting: 'G.E. Moore defended moral intuitionism and Kant defended synthetic a priori math.',
        refutation: 'Ayer’s book is a direct Vienna-Circle-inspired demolition of both Kantian synthetic a priori claims and Moorean intuitionism.',
      },
      2: {
        trapName: 'Indiscriminate Nonsense Trap',
        whyTempting: 'Positivism famously branded metaphysics meaningless.',
        refutation: 'Ayer explicitly rescues logic/math as indispensable linguistic tautologies and recognizes emotive/command functions of ethics.',
      },
    },
  },
  {
    id: 'schools-q205',
    number: 205,
    tier: 'Basic',
    subfield: 'existentialism',
    topic: 'Nietzsche: Amor Fati & Eternal Recurrence',
    sourceAnchor: 'Nietzsche, The Gay Science §§276, 341; Ecce Homo ("Why I Am So Clever" §10)',
    stem: 'What existential ideal does Nietzsche capture by the Latin phrase "amor fati" ("love of fate"), especially alongside the thought experiment of eternal recurrence?',
    options: [
      'Resigned Stoic endurance that numbs emotions so suffering feels indifferent',
      'Passive fatalism recommending no creative action since cosmic history repeats deterministically',
      'Affirming every joy, struggle, and necessary flaw of one’s existence so wholeheartedly that one wills its exact infinite return',
      'Believing a benevolent providence arranges earthly trials to reward saints in an afterlife',
    ],
    correctIndex: 2,
    correctExplanation:
      'In The Gay Science §276 ("For the New Year") and Ecce Homo, Nietzsche defines amor fati as wanting nothing to be different—neither forward nor backward—not merely enduring necessity, still less concealing it, but loving it; in §341, the demon’s test of eternal recurrence asks whether you could bless every moment of your life recurring identically forever.',
    teachingTakeaway:
      'Amor fati goes beyond cold Stoic resignation ("putting up with fate") to joyous, wholehearted affirmation of finite earthly existence.',
    distractorAnalysis: {
      0: {
        trapName: 'Stoic Endurance Conflation',
        whyTempting: 'Epictetus and Marcus Aurelius also urge accepting fate.',
        refutation: 'Nietzsche explicitly opposes Stoic apatheia and emotion-suppression, calling amor fati passionate *love* rather than cool endurance.',
      },
      1: {
        trapName: 'Lazy Fatalism Trap',
        whyTempting: 'Eternal recurrence sounds like cosmic clockwork fatalism.',
        refutation: 'In §341, the demon poses an existential ethical weight ("how well disposed would you have to become to yourself and to life") driving maximal creative transformation.',
      },
      3: {
        trapName: 'Christian Theodicy Trap',
        whyTempting: 'Providential optimism also affirms suffering as meaningful.',
        refutation: 'Nietzsche repudiates transcendent redemption or afterlife compensation in favor of immanent life-affirmation.',
      },
    },
  },
  {
    id: 'schools-q206',
    number: 206,
    tier: 'Basic',
    subfield: 'existentialism',
    topic: 'Sartre: Abandonment, Anguish, Despair & Original Project',
    sourceAnchor: 'Sartre, Existentialism Is a Humanism (1946); Being and Nothingness IV.2',
    stem: 'In Existentialism Is a Humanism, what do Sartre’s technical terms "abandonment" (délaissement) and "despair" (désespoir) specifically mean?',
    options: [
      'Chronic clinical depression caused by realizing human life has no political utility',
      'Giving up on social solidarity because other people inevitably act in bad faith',
      'Accepting Catholic grace after despairing of secular rational philosophy',
      'Recognizing that without God no cosmic excuses exist ("abandonment"), and limiting action to probabilities within our control ("despair")',
    ],
    correctIndex: 3,
    correctExplanation:
      'Sartre defines "abandonment" strictly as the consequence of atheism: God does not exist, so humans find no pre-written values or excuses and are "condemned to be free" via their original project. "Despair" (forlornness/désespoir) does not mean quietism, but confining reliance strictly to what depends on our will and realistic probabilities rather than wishing for guarantees.',
    teachingTakeaway:
      'Sartre’s "anguish, abandonment, despair" are not symptoms of hopeless passivity—they are structural conditions of lucid, responsible action.',
    distractorAnalysis: {
      0: {
        trapName: 'Psychological Depression Trap',
        whyTempting: 'Everyday English equates "anguish" and "despair" with gloom.',
        refutation: 'Sartre calls existentialism an optimistic doctrine of action and explicitly separates technical ontological terms from neurotic gloom.',
      },
      1: {
        trapName: 'Anti-Political Quietism Trap',
        whyTempting: 'Both Christian and Communist critics accused Sartre of quietism.',
        refutation: 'Sartre insists despair demands active engagement (citing political comrades) precisely without waiting for cosmic guarantees.',
      },
      2: {
        trapName: 'Kierkegaardian Leap Intrusion',
        whyTempting: 'Kierkegaard also analyzes despair and abandonment before faith.',
        refutation: 'Sartre’s existentialism is explicitly atheistic—abandonment means precisely the absence of divine guarantees.',
      },
    },
  },
  {
    id: 'schools-q207',
    number: 207,
    tier: 'Basic',
    subfield: 'structuralism-critical',
    topic: 'Structuralism: Lévi-Strauss on Kinship & Myth',
    sourceAnchor: 'Claude Lévi-Strauss, The Elementary Structures of Kinship (1949); The Raw and the Cooked (1964)',
    stem: 'How does Claude Lévi-Strauss apply Saussurean structuralism to kinship systems and indigenous myths?',
    options: [
      'He analyzes kinship exogamy and myths as rule-governed unconscious systems of exchange and binary oppositions rather than isolated customs',
      'He explains tribal myths solely as irrational childish mistakes about astronomy and weather',
      'He proves kinship structures evolve purely from conscious individual economic contracts in modern cities',
      'He argues every myth has one literal historical origin in ancient Mediterranean empires',
    ],
    correctIndex: 0,
    correctExplanation:
      'In The Elementary Structures of Kinship, Lévi-Strauss treats the universal incest prohibition as the threshold from nature to culture establishing reciprocal exogamous exchange between groups; in The Raw and the Cooked, he decodes Amerindian myths as combinatorial transformations of unconscious binary oppositions (raw/cooked, nature/culture) operating like linguistic phonology.',
    teachingTakeaway:
      'For Lévi-Strauss, myths and kinship do not mirror primitive confusion—they enact rigorous, unconscious structural logics across human cultures.',
    distractorAnalysis: {
      1: {
        trapName: 'Frazerian Primitivism Trap',
        whyTempting: 'Early Victorian anthropology treated myth as failed pre-science.',
        refutation: 'Lévi-Strauss explicitly champions the "savage mind" (la pensée sauvage) as every bit as logically sophisticated as modern science.',
      },
      2: {
        trapName: 'Utilitarian Individualism Trap',
        whyTempting: 'Reciprocal exchange evokes market contracts.',
        refutation: 'Lévi-Strauss locates kinship rules in unconscious collective structural codes rather than conscious individual profit calculation.',
      },
      3: {
        trapName: 'Diffusionist Origin Trap',
        whyTempting: 'Historical linguistics traced Indo-European roots.',
        refutation: 'Like Saussure, Lévi-Strauss prioritizes synchronic structural relations over single historical diffusion myths.',
      },
    },
  },
  {
    id: 'schools-q208',
    number: 208,
    tier: 'Basic',
    subfield: 'structuralism-critical',
    topic: 'Critical Theory: Habermas’s Public Sphere',
    sourceAnchor: 'Jürgen Habermas, The Structural Transformation of the Public Sphere (1962)',
    stem: 'In The Structural Transformation of the Public Sphere, what transition does Habermas trace from the eighteenth-century bourgeois public sphere to modern mass media?',
    options: [
      'Ancient Athenian democracy survived intact inside modern television broadcasting corporations',
      'Social media algorithms perfected the universal rational-critical consensus begun in Enlightenment salons',
      'An arena where private citizens debated public authority rationally ("rational-critical debate") degenerated into passive consumption and manipulative PR ("refeudalization")',
      'Coffeehouses excluded political discussion entirely to focus strictly on private religious meditation',
    ],
    correctIndex: 2,
    correctExplanation:
      'Habermas traces the rise of coffeehouses, journals, and salons where private citizens bracketed status to critique state power through rational-critical argument—only for late-capitalist commercialization, state-society fusion, and staged public relations to "refeudalize" the public sphere into spectacle-driven passive consumption.',
    teachingTakeaway:
      'Habermas’s "refeudalization" warns that when commercial PR replaces open civic debate, citizens revert from active arguers to applauding spectators.',
    distractorAnalysis: {
      0: {
        trapName: 'Classical Continuity Trap',
        whyTempting: 'Habermas begins by contrasting the Greek polis oikos/agora.',
        refutation: 'Habermas argues the modern *bourgeois* public sphere was historically novel—emerging between private civil society and the modern state.',
      },
      1: {
        trapName: 'Whig Media Optimism Trap',
        whyTempting: 'Mass literacy and media expanded audience reach.',
        refutation: 'Habermas diagnoses commercial mass media as eroding critical debate into manipulated publicity.',
      },
      3: {
        trapName: 'Apolitical Salon Error',
        whyTempting: 'Salons began with literary criticism.',
        refutation: 'Habermas shows literary debate in coffeehouses and salons functioned precisely as the training ground for political critique of absolutism.',
      },
    },
  },
  {
    id: 'schools-q209',
    number: 209,
    tier: 'Basic',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Nishitani’s Self-Overcoming of Nihilism',
    sourceAnchor: 'Nishitani Keiji, The Self-Overcoming of Nihilism (1949), Ch. 1, 3 & 8',
    stem: 'Why does Nishitani Keiji study Nietzsche, Max Stirner, and Heidegger so closely in The Self-Overcoming of Nihilism?',
    options: [
      'To endorse Western technological dominance as the ultimate cure for Asian spiritual traditions',
      'To diagnose European nihilism from within as an unavoidable threshold that must be traversed toward Buddhist emptiness (śūnyatā)',
      'To argue that Japan never encountered modern nihilism and can ignore Western philosophy completely',
      'To prove Nietzsche’s Will to Power is identical to Christian scholastic natural theology',
    ],
    correctIndex: 1,
    correctExplanation:
      'Written during postwar crisis, The Self-Overcoming of Nihilism contends that nihilism is not merely a Western disease—modernization forces Japanese thinkers to confront it deeply. Yet Nishitani reads Nietzsche’s active nihilism, Stirner’s ego-abyss, and Heidegger’s existential nothingness as incomplete thresholds pointing toward overcoming nihilism *through* nihilism into Mahāyāna emptiness.',
    teachingTakeaway:
      'Nishitani refuses nostalgic retreat from modernity: nihilism cannot be bypassed by pious dogma—it must be passed through until it empties itself.',
    distractorAnalysis: {
      0: {
        trapName: 'Technocratic Capitulation Trap',
        whyTempting: 'Postwar Japan rapidly embraced Western technology.',
        refutation: 'Nishitani diagnoses scientism and mechanistic mastery as compounding nihilism unless grounded in śūnyatā.',
      },
      2: {
        trapName: 'Cultural Isolationism Trap',
        whyTempting: 'Some postwar thinkers urged rejecting Westernization.',
        refutation: 'Nishitani insists European nihilism has become Japan’s own existential problem that East Asian thought must confront directly.',
      },
      3: {
        trapName: 'Theological Assimilation Trap',
        whyTempting: 'Nietzsche engages Christian morality intensely.',
        refutation: 'Nietzsche’s Will to Power is explicitly anti-scholastic and anti-theistic, serving for Nishitani as a partial step beyond Christian metaphysics.',
      },
    },
  },

  // SET V: INTERMEDIATE (Q210–Q222) — 13 Questions
  {
    id: 'schools-q210',
    number: 210,
    tier: 'Intermediate',
    subfield: 'hellenistic-schools',
    topic: 'Epicureanism: Lucretius on Void & Simulacra',
    sourceAnchor: 'Lucretius, De Rerum Natura I.329–397, IV.26–109; Epicurus, Letter to Herodotus 46–50',
    stem: 'In De Rerum Natura, how does Lucretius prove the existence of void (inane), and how do atomic "simulacra" (eidōla) explain sensory perception and dreams?',
    options: [
      'Void allows light rays to bend around an Aristotelian spherical Earth, while simulacra are immaterial soul-memories',
      'Void exists inside God’s mind alone, while simulacra are Platonic geometric projections emitted by stars',
      'Void is proved by bodily motion and weight differences across equal volumes, while simulacra are thin atomic films shed continuously from object surfaces',
      'Void explains why atoms lack weight altogether, while simulacra travel infinitely slowly through dense solid iron',
    ],
    correctIndex: 2,
    correctExplanation:
      'In DRN I.329–397, Lucretius proves void exists because without empty space bodies could not yield to allow motion, and a ball of wool weighs less than an equal-sized ball of lead only because it contains more void. In Book IV (mirroring Epicurus’s Letter to Herodotus 46–50), ultra-fine atomic films (simulacra/eidōla) continuously peel off object surfaces and strike eyes or sleeping minds—explaining sight, mirrors, and even ghostly dreams materialistically.',
    teachingTakeaway:
      'Epicurean physics turns ghosts and dreams from terrifying supernatural omens into stray atomic films striking the subtle material mind.',
    distractorAnalysis: {
      0: {
        trapName: 'Aristotelian-Dualist Mashup',
        whyTempting: 'Aristotle and Plato dominate ancient physics.',
        refutation: 'Lucretius fiercely attacks Aristotle’s plenum (anti-void) and denies immaterial souls altogether.',
      },
      1: {
        trapName: 'Neoplatonic Intrusion',
        whyTempting: 'Simulacra sound like ethereal astral images.',
        refutation: 'Simulacra are literally corporeal surface layers of atoms traveling swiftly through void.',
      },
      3: {
        trapName: 'Weightless Atom Error',
        whyTempting: 'Democritus may not have assigned downward weight to atoms.',
        refutation: 'Epicurus and Lucretius explicitly assign inherent weight (gravitas) to atoms causing their downward rain, and emphasize simulacra move with immense speed.',
      },
    },
  },
  {
    id: 'schools-q211',
    number: 211,
    tier: 'Intermediate',
    subfield: 'hellenistic-schools',
    topic: 'Epicureanism: Philodemus on Natural Anger (Orgē)',
    sourceAnchor: 'Philodemus of Gadara, On Anger (Peri Orgēs, PHerc. 182), cols. 37–46',
    stem: 'In On Anger (Peri Orgēs), how does the Epicurean Philodemus depart from Stoic total eradication of anger (apatheia)?',
    options: [
      'He accepts that the sage briefly feels measured "natural anger" (orgē) at intentional harm for self-defense, while rejecting destructive "empty rage" (thymos)',
      'He advocates cultivating passionate military fury (thymos) as the core virtue of Roman civic courage',
      'He argues anger is always a false cognitive assent to external indifferents that sages never experience',
      'He encourages vengeful retaliation as intrinsically pleasant whenever social rank is insulted',
    ],
    correctIndex: 0,
    correctExplanation:
      'Discovered in the Herculaneum papyri, Philodemus’s On Anger splits anger into two kinds: "empty/vain rage" (thymos/kenē orgē), a violent, distorted appetite for sweet revenge incompatible with ataraxia, versus brief, restrained "natural anger" (physikē orgē)—a natural bite (dēgmos) registering intentional injury purely to deter harm and correct offenders without pleasure in retaliation.',
    teachingTakeaway:
      'Philodemus nuances Epicurean therapy: unlike Stoics who extirpate every passion, Epicureans recognize calm, instrumental boundaries against harm.',
    distractorAnalysis: {
      1: {
        trapName: 'Peripatetic/Heroic Courage Trap',
        whyTempting: 'Aristotle and Homer sometimes valued spirited thymos as a spur to courage.',
        refutation: 'Philodemus explicitly uses thymos/kenē orgē for the pathological, destructive extreme Epicureans must eradicate.',
      },
      2: {
        trapName: 'Stoic Orthodoxy Intrusion',
        whyTempting: 'That is Seneca’s exact position in De Ira!',
        refutation: 'Philodemus directly opposes Chrysippus and Stoics by permitting measured natural orgē in the sage.',
      },
      3: {
        trapName: 'Vengeance Hedonism Trap',
        whyTempting: 'Epicureans value pleasure.',
        refutation: 'Philodemus stresses that desiring vengeance as sweet is the hallmark of corrupt, empty anger incompatible with tranquility.',
      },
    },
  },
  {
    id: 'schools-q212',
    number: 212,
    tier: 'Intermediate',
    subfield: 'rationalism-empiricism',
    topic: 'Rationalism: Descartes’s True and Immutable Natures',
    sourceAnchor: 'Descartes, Meditations on First Philosophy V (AT VII 63–68)',
    stem: 'In Meditation V, what does Descartes’s triangle example illustrate about "true and immutable natures," and how does it support his ontological proof of God?',
    options: [
      'Geometric triangles are empirical generalizations copied from wooden rulers, proving God’s existence inductively',
      'True and immutable natures are arbitrary linguistic fictions invented by geometers like winged horses',
      'Even if no triangular physical objects existed, a triangle has an unchangeable essence independent of my whim—just as supreme perfection includes necessary existence in God’s essence',
      'Triangles exist only in extended matter, proving God must likewise be an extended spatial body',
    ],
    correctIndex: 2,
    correctExplanation:
      'Before re-establishing physical bodies in Meditation VI, Descartes notes in Meditation V that when he imagines a triangle—even if none exists outside his thought—its determinate properties (angles summing to two right angles) are neither invented by him nor abstracted from sense; similarly, inspecting God’s true and immutable nature reveals necessary existence belongs inseparably to perfection, just as mountain belongs to valley.',
    teachingTakeaway:
      'Descartes separates real mathematical/divine essences ("true and immutable natures") from arbitrary chimeric inventions like a winged horse.',
    distractorAnalysis: {
      0: {
        trapName: 'Empiricist Abstraction Trap',
        whyTempting: 'Locke and Mill explain geometry empirically.',
        refutation: 'Descartes insists he may never have seen a geometrically perfect straight line or triangle—their natures are innate.',
      },
      1: {
        trapName: 'Conventionalist Misreading',
        whyTempting: 'Hobbes and Gassendi objected that essences depend on human definitions.',
        refutation: 'Descartes explicitly contrasts unalterable true natures against fictitious combinations like a hippogriff or winged horse.',
      },
      3: {
        trapName: 'Spinozist Corporealism Trap',
        whyTempting: 'Spinoza later attributes extension to God.',
        refutation: 'Descartes rigorously excludes bodily extension from God’s essence.',
      },
    },
  },
  {
    id: 'schools-q213',
    number: 213,
    tier: 'Intermediate',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Hume’s Reconciling Project (Compatibilism)',
    sourceAnchor: 'Hume, An Enquiry Concerning Human Understanding VIII.i–ii (SBN 80–103)',
    stem: 'In Section VIII of the Enquiry ("Of Liberty and Necessity"), why does Hume argue the age-old free-will debate is largely "merely verbal," and how does he reconcile liberty with necessity?',
    options: [
      'By adopting Cartesian libertarian free will outside all causal motivation',
      'By abandoning moral praise and blame altogether as pre-scientific superstitions',
      'By claiming human choices are purely uncaused random chance events',
      'By defining necessity as regular conjunction plus inference, and liberty as acting uncoerced according to one’s own will—showing morality actually requires causal link to character',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hume’s "reconciling project" strips "necessity" of occult metaphysical compulsion (leaving constant conjunction of motives and actions) and defines "liberty" as power of acting or not acting according to determinations of the will (contrasted with external chains/coercion, not causal laws). Far from destroying responsibility, causal connection between character and action is indispensable for moral praise and blame.',
    teachingTakeaway:
      'Hume’s compatibilism flips the traditional worry: if choices were truly uncaused ("liberty of indifference"), agents would be unblamable randomness.',
    distractorAnalysis: {
      0: {
        trapName: 'Libertarian Misreading',
        whyTempting: 'Many defenders of liberty reject causal determinism.',
        refutation: 'Hume explicitly rejects "liberty of indifference" (uncaused choice) as equivalent to pure chance.',
      },
      1: {
        trapName: 'Hard Determinist Erasure Trap',
        whyTempting: 'Hard determinists reject moral responsibility.',
        refutation: 'Hume argues moral praise and blame presuppose that durable motives reliably cause actions.',
      },
      2: {
        trapName: 'Epicurean Chance Trap',
        whyTempting: 'Lucretius invoked indeterministic swerves.',
        refutation: 'Hume famously writes that liberty opposed to necessity is identical to "chance," which everyone admits is incoherent for character-based agency.',
      },
    },
  },
  {
    id: 'schools-q214',
    number: 214,
    tier: 'Intermediate',
    subfield: 'idealism-critique',
    topic: 'Kantian Critique: Regulative vs. Constitutive Ideas',
    sourceAnchor: 'Kant, Critique of Pure Reason A642/B670–A668/B696 (Appendix to the Transcendental Dialectic)',
    stem: 'Why does Kant warn against "constitutive" use of reason’s ideas (soul, cosmos, God) while defending their indispensable "regulative" use in natural science?',
    options: [
      'Constitutive use applies to empirical physics, whereas regulative use proves God exists with mathematical certainty',
      'Constitutive use turns ideas into transcendent objects beyond possible experience, whereas regulative use guides empirical research as heuristic ideals of systematic unity',
      'Regulative ideas are dangerous illusions that scientists must banish completely from chemistry and biology',
      'Constitutive use belongs to practical ethics, whereas regulative use proves Cartesian substance dualism',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike categories of the understanding—which are *constitutive* of objects within possible experience—ideas of pure reason exceed all possible intuition. Treating them constitutively generates dialectical illusions (Paralogisms, Antinomies); using them *regulatively* (like an imaginary focal point, focus imaginarius) directs scientists "as if" nature forms a maximally unified, continuous, law-governed whole.',
    teachingTakeaway:
      'Reason’s ideas fail as metaphysical telescopes into things-in-themselves, yet succeed as methodological compasses driving scientific unification.',
    distractorAnalysis: {
      0: {
        trapName: 'Role Swap Trap',
        whyTempting: 'Constitutive vs. regulative are easily reversed.',
        refutation: 'Categories of understanding are constitutive of empirical objects; reason’s transcendent ideas may only be used regulatively, never constitutively.',
      },
      2: {
        trapName: 'Positivist Purge Trap',
        whyTempting: 'Kant criticizes transcendental illusion relentlessly.',
        refutation: 'Kant explicitly insists regulative ideas are not merely optional fictions—they are indispensable for bringing understanding’s rules into systematic coherence.',
      },
      3: {
        trapName: 'Dualist Misplacement',
        whyTempting: 'The soul is one of Kant’s three ideas of reason.',
        refutation: 'Viewing the mind "as if" it were a simple soul is purely heuristic for psychology, explicitly *barring* Cartesian metaphysical proof.',
      },
    },
  },
  {
    id: 'schools-q215',
    number: 215,
    tier: 'Intermediate',
    subfield: 'idealism-critique',
    topic: 'Absolute Idealism: Bradley’s Degrees of Truth & Absolute',
    sourceAnchor: 'F.H. Bradley, Appearance and Reality (1893), Ch. 2–3, 14, 24',
    stem: 'In Appearance and Reality, why does F.H. Bradley contend that relational judgments yield only "degrees of truth" rather than absolute truth?',
    options: [
      'Because he endorses logical atomism and treats external relations as ultimate independent facts',
      'Because he believes truth depends purely on pragmatic biological survival value',
      'Because discursive thought splits reality into terms and relations generating an infinite regress ("Bradley’s regress"), falling short of non-relational Absolute Experience',
      'Because sensory perceptions are totally chaotic and admit no coherent comparisons whatsoever',
    ],
    correctIndex: 2,
    correctExplanation:
      'Bradley argues that any relational scheme (A related by R to B) collapses into contradiction: if R is nothing to A and B it fails to relate them, yet if R needs another link R’ to bind it to A, an infinite regress ensues. Hence all finite, relational "appearances" are partially defective, yet exhibit higher or lower *degrees* of truth according to how much coherence and comprehensiveness they capture relative to one non-relational Absolute Experience.',
    teachingTakeaway:
      'Bradley’s attack on external relations provoked Russell and Moore’s analytic revolt—making Bradley’s regress a foundational foil of 20th-century analytic philosophy.',
    distractorAnalysis: {
      0: {
        trapName: 'Analytic Revolt Inversion',
        whyTempting: 'Russell and Moore are famously linked with Bradley’s era at Oxford/Cambridge.',
        refutation: 'Logical atomism and external relations were Russell and Moore’s anti-Bradleyan rebellion, the exact opposite of Bradley’s holism.',
      },
      1: {
        trapName: 'Pragmatist Assimilation Trap',
        whyTempting: 'Bradley fiercely debated William James and F.C.S. Schiller.',
        refutation: 'Bradley rejected pragmatic truth criteria, insisting coherence and non-contradiction within Absolute Experience define reality.',
      },
      3: {
        trapName: 'Radical Skepticism Trap',
        whyTempting: 'Calling finite categories "appearance" sounds skeptical.',
        refutation: 'Bradley explicitly affirms "Appearance" is real in varying degrees—the Absolute lives in and through its appearances, not in nihilistic chaos.',
      },
    },
  },
  {
    id: 'schools-q216',
    number: 216,
    tier: 'Intermediate',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: James’s Pluralistic Universe vs. Monism',
    sourceAnchor: 'William James, A Pluralistic Universe (1909), Lectures I–II & VIII',
    stem: 'In A Pluralistic Universe, what fundamental flaw does William James diagnose in Hegelian and Roycean "Absolute Monism"?',
    options: [
      'Absolute monism grants too much chaotic independence to individual feelings and local environments',
      'Absolute monism relies too heavily on Darwinian evolution and statistical probability',
      'Absolute monism denies that human minds can ever think conceptually about whole systems',
      'Absolute monism treats all finite parts as eternally sealed inside an unchanging "block universe," making novelty, real moral evil, and genuine time illusory',
    ],
    correctIndex: 3,
    correctExplanation:
      'James contrasts his "synechistic pluralism" (where parts connect externally in an open, unfinished universe with real risk and novelty) against the "all-form" of Absolute Idealism—charging that an eternal all-knower "block universe" turns time, struggle, and real evil into solved optical illusions inside an already-finished Whole.',
    teachingTakeaway:
      'James’s pluralistic empiricism chooses an open, unfinished, risky cosmos ("each-form") over a tidy, eternally completed "block universe" ("all-form").',
    distractorAnalysis: {
      0: {
        trapName: 'Role Reversal Trap',
        whyTempting: 'Both pluralism and monism debate unity vs. multiplicity.',
        refutation: 'Granting independence to parts describes James’s pluralism, not Hegelian/Roycean monism.',
      },
      1: {
        trapName: 'Darwinian Misattribution',
        whyTempting: 'Pragmatism deeply absorbed Darwinian evolutionary contingency.',
        refutation: 'Evolutionary novelty and probability belong to James and Peirce, contradicting timeless Hegelian-Roycean totality.',
      },
      2: {
        trapName: 'Epistemic Inversion',
        whyTempting: 'James criticizes "vicious intellectualism" in the same lectures.',
        refutation: 'Absolute monists *claim* conceptual reason grasps the Whole; it is James who restricts conceptual logic in favor of lived "compounding of consciousness."',
      },
    },
  },
  {
    id: 'schools-q217',
    number: 217,
    tier: 'Intermediate',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: Dewey on The Public and Its Problems',
    sourceAnchor: 'John Dewey, The Public and Its Problems (1927), Ch. 1 & 4–5',
    stem: 'In The Public and Its Problems, how does John Dewey define "the public," and why does industrial modernity cause its "eclipse"?',
    options: [
      'A public forms whenever indirect, widespread consequences of private actions affect non-participants needing shared regulation, but modern complexity fragments communication',
      'A public is an eternal biological race united by bloodline, eclipsed solely by foreign immigration',
      'A public means strictly government bureaucrats, whereas ordinary citizens should leave complex policy to Lippmann’s technocratic experts',
      'A public exists only inside classical Athenian town halls and cannot function in industrial democracies',
    ],
    correctIndex: 0,
    correctExplanation:
      'Answering Walter Lippmann’s technocratic skepticism about voters, Dewey defines a "public" functionally: when transactions generate indirect consequences beyond immediate participants (e.g., pollution, market shocks), affected strangers constitute a public needing officials. Modern industrial interdependence creates a "Great Society" lacking the local communication and shared inquiry needed to turn it into an organized "Great Community."',
    teachingTakeaway:
      'Dewey answers technocracy with communicative democracy: the cure for a bewildered public is richer shared inquiry and local media, not elite rule.',
    distractorAnalysis: {
      1: {
        trapName: 'Ethnic Essentialism Trap',
        whyTempting: 'Nationalists defined publics by blood or soil.',
        refutation: 'Dewey rejects essentialist origins, defining the public dynamically by shared indirect causal consequences.',
      },
      2: {
        trapName: 'Lippmann Technocracy Trap',
        whyTempting: 'The book directly engages Walter Lippmann’s Public Opinion and The Phantom Public.',
        refutation: 'Technocratic rule by experts is Lippmann’s proposal, which Dewey critiques as incapable of knowing where the shoe pinches.',
      },
      3: {
        trapName: 'Nostalgic Luddism Trap',
        whyTempting: 'Dewey praises face-to-face local community in Ch. 5.',
        refutation: 'Dewey does not call to abolish modern industry; he demands transforming industrial "Great Society" into a communicative "Great Community."',
      },
    },
  },
  {
    id: 'schools-q218',
    number: 218,
    tier: 'Intermediate',
    subfield: 'existentialism',
    topic: 'Existentialism: Camus’s The Rebel & Mesure',
    sourceAnchor: 'Albert Camus, The Rebel (L’Homme révolté, 1951), Intro, Ch. 1 & Ch. 5 ("Thought at the Meridian")',
    stem: 'How does Albert Camus transition in The Rebel from the solitary absurd of The Myth of Sisyphus to his solidarity slogan "I rebel—therefore we exist"?',
    options: [
      'By embracing Marxist-Leninist revolutionary terror as necessary to construct an absolute future utopia',
      'By retreating to Christian asceticism and renouncing all political resistance against injustice',
      'By recognizing that authentic rebellion says "no" to oppression in the name of a shared human limit (mesure), affirming common dignity without justifying murder',
      'By abandoning the absurd completely and adopting Hegelian absolute historical determinism',
    ],
    correctIndex: 2,
    correctExplanation:
      'Camus argues that while absurd contemplation leaves murder morally indifferent, the slave who rebels ("thus far and no further") implicitly affirms a shared human value transcending individual ego: "I rebel—therefore we exist." True rebellion respects *mesure* (limits/moderation), opposing both nihilistic terrorism and Hegelian/Stalinist historicism that sacrifices present lives to an absolute future end.',
    teachingTakeaway:
      'For Camus, genuine revolt builds solidarity around limits (*mesure*), whereas ideological revolution betrays revolt by claiming absolute license to kill.',
    distractorAnalysis: {
      0: {
        trapName: 'Sartrean Rupture Misreading',
        whyTempting: 'Sartre and Jeanson attacked Camus precisely over revolutionary violence.',
        refutation: 'Camus wrote The Rebel explicitly to *condemn* Leninist-Stalinist justification of ideological murder—sparking his famous break with Sartre.',
      },
      1: {
        trapName: 'Quietist Pacifism Trap',
        whyTempting: 'Condemning murder sounds like total non-resistance.',
        refutation: 'Camus affirms active revolt against oppression (even acknowledging tragic dilemmas of resistance), refusing only ideological absolutes that consecrate murder.',
      },
      3: {
        trapName: 'Hegelian Assimilation Trap',
        whyTempting: 'Camus devotes a huge section of The Rebel to Hegel and Marx.',
        refutation: 'Camus indicts Hegelian historicism for deifying historical success at the expense of living human limits.',
      },
    },
  },
  {
    id: 'schools-q219',
    number: 219,
    tier: 'Intermediate',
    subfield: 'existentialism',
    topic: 'Existentialism: Marcel on Reflection, Mystery & Availability',
    sourceAnchor: 'Gabriel Marcel, Being and Having (1935); The Mystery of Being (1951), Vol. I',
    stem: 'In Gabriel Marcel’s existential phenomenology, what distinguishes "secondary reflection" and "mystery" from "primary reflection" and "problem"?',
    options: [
      'Primary reflection relies on mystical faith, whereas secondary reflection constructs empirical physics experiments',
      'Primary reflection analyzes an external "problem" detached from the inquirer, whereas secondary reflection recuperates lived participation in a "mystery" through availability (disponibilité)',
      'A mystery is simply an unsolved scientific puzzle awaiting future technological data',
      'Availability (disponibilité) means viewing other persons instrumentally as inventories of useful skills',
    ],
    correctIndex: 1,
    correctExplanation:
      'Marcel contrasts a *problem*—something laid out objectively in front of me that technical *primary reflection* dissects ("having")—with a *mystery* (embodiment, love, fidelity), a sphere where the boundary between "in me" and "before me" breaks down. *Secondary reflection* heals that abstraction by restoring participatory presence and spiritual openness (*disponibilité*) toward others.',
    teachingTakeaway:
      'For Marcel, a mystery is not an ignorance waiting to be solved—it is an existential reality you cannot step outside of to inspect as an indifferent spectator.',
    distractorAnalysis: {
      0: {
        trapName: 'Mode Reversal Trap',
        whyTempting: 'Both "primary" and "secondary" sound like progressive technical refinement.',
        refutation: 'It is *primary* reflection that abstracts objectively into detached problems, while *secondary* reflection recovers concrete participation.',
      },
      2: {
        trapName: 'Puzzle-Mystery Conflation',
        whyTempting: 'Everyday English treats "mystery" as an unsolved puzzle.',
        refutation: 'Marcel explicitly distinguishes a *problem* (which disappears once solved) from a *mystery* (which implicates the questioner permanently).',
      },
      3: {
        trapName: 'Indisponibilité Inversion',
        whyTempting: '"Available" in business means ready for utility.',
        refutation: 'Reducing persons to functional inventories exemplifies self-enclosed *indisponibilité*, the exact opposite of Marcel’s loving openness.',
      },
    },
  },
  {
    id: 'schools-q220',
    number: 220,
    tier: 'Intermediate',
    subfield: 'structuralism-critical',
    topic: 'Post-Structuralism: Foucault on Governmentality & Self-Care',
    sourceAnchor: 'Michel Foucault, Security, Territory, Population (1977–78); The Care of the Self (1984)',
    stem: 'How do Foucault’s later concepts of "governmentality" and "technologies of the self" nuance his earlier focus on coercive disciplinary institutions?',
    options: [
      'Governmentality analyzes power as guiding free populations ("conduct of conducts"), while technologies of the self examine ethical self-fashioning practices',
      'Governmentality abandons all historical analysis of power to endorse neoliberal free-market deregulation',
      'Technologies of the self prove that an invariant ahistorical Cartesian ego stands completely outside power relations',
      'Foucault concludes that ancient Greek care of the self was identical to modern psychiatric confession',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his late Collège de France lectures, Foucault defines "governmentality" as the "conduct of conducts"—structuring the field of possible actions of free subjects through political economy and security apparatuses rather than raw physical confinement. Complementarily, "technologies of the self" study ancient Greek/Roman arts of living (diaries, self-examination, askēsis) by which subjects actively constitute themselves ethically.',
    teachingTakeaway:
      'Late Foucault moves beyond prisons and clinics to show how modern rule governs *through* freedom—and how ethical self-work can resist normalization.',
    distractorAnalysis: {
      1: {
        trapName: 'Neoliberal Endorsement Trap',
        whyTempting: 'Foucault famously analyzed German ordoliberalism and American human-capital neoliberalism in The Birth of Biopolitics.',
        refutation: 'Analyzing neoliberal governmentality as a historical rationality of rule is diagnostic genealogy, not ideological endorsement.',
      },
      2: {
        trapName: 'Sovereign Subject Trap',
        whyTempting: 'Late Foucault gives renewed attention to ethical agency.',
        refutation: 'Even ancient self-care operates through socially transmitted "technologies" and practices—never an ahistorical autonomous ego.',
      },
      3: {
        trapName: 'Confession Equivalence Trap',
        whyTempting: 'Both involve self-examination and truth-telling.',
        refutation: 'Foucault explicitly contrasts Greco-Roman self-mastery (*askēsis*) and aesthetic self-stylization with Christian-modern hermeneutics of deciphering hidden sinful desire.',
      },
    },
  },
  {
    id: 'schools-q221',
    number: 221,
    tier: 'Intermediate',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Nishida’s Inverse Correspondence',
    sourceAnchor: 'Nishida Kitarō, "The Logic of the Place of Nothingness and the Religious Worldview" (1945)',
    stem: 'What religious-philosophical relationship does Nishida Kitarō designate by "inverse correspondence" (gyaku-taiō) between the finite self and the Absolute?',
    options: [
      'Gradual moral self-improvement by which humans ascend directly into divine perfection without crisis',
      'Total annihilation of individual personhood into an unconscious cosmic ocean devoid of ethical relation',
      'A deductive geometric equivalence matching Spinoza’s parallelism of Mind and Extension',
      'A paradoxical encounter in which the finite self meets the Absolute only at the utmost limit of its own finitude, sin, and self-negation',
    ],
    correctIndex: 3,
    correctExplanation:
      'In his final essay (1945), Nishida rejects continuous pantheistic ascent: because the finite self is thoroughly mortal and contradictory, it encounters the truly Absolute (Absolute Nothingness / Amida / God) not by becoming divine through moral pride, but inversely—at the deepest realization of its own existential nothingness and death ("through death to life").',
    teachingTakeaway:
      'Inverse correspondence preserves infinite difference inside intimacy: the Absolute embraces the finite precisely through mutual self-negation rather than smooth continuity.',
    distractorAnalysis: {
      0: {
        trapName: 'Pelagian Moral Ascent Trap',
        whyTempting: 'Many philosophies link ethics to gradual spiritual ascent.',
        refutation: 'Nishida explicitly argues religion begins where purely moral self-power breaks down in existential despair and finitude.',
      },
      1: {
        trapName: 'Oceanic Monism Trap',
        whyTempting: 'Eastern traditions are often caricatured as dissolving individual identity.',
        refutation: 'Inverse correspondence keeps the finite individual and the Absolute in irreducible personal-existential encounter ("I and Thou").',
      },
      2: {
        trapName: 'Spinozist Parallelism Confusion',
        whyTempting: 'Nishida engaged Spinoza closely.',
        refutation: 'Parallelism relates Thought and Extension inside one substance, whereas gyaku-taiō relates finite self and transcendent-immanent Absolute.',
      },
    },
  },
  {
    id: 'schools-q222',
    number: 222,
    tier: 'Intermediate',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Tanabe’s Philosophy as Metanoetics',
    sourceAnchor: 'Tanabe Hajime, Philosophy as Metanoetics (Zangedō toshite no tetsugaku, 1946), Preface & Ch. 1',
    stem: 'Why does Tanabe Hajime describe his Philosophy as Metanoetics (zangedō) as an "Absolute Critique" going beyond Kant’s Critique of Pure Reason?',
    options: [
      'Because Tanabe claims mathematical physics reveals noumenal reality without any antinomies',
      'Because Kant’s autonomous reason remains trapped in self-power (jiriki) antinomies until reason surrenders in repentance (zange) to Other-power (tariki)',
      'Because Tanabe eliminates Kantian practical morality in favor of Machiavellian statecraft',
      'Because Kant relied on Pure Land Buddhism, whereas Tanabe restores Descartes’s Cogito',
    ],
    correctIndex: 1,
    correctExplanation:
      'Written after Japan’s wartime catastrophe, Tanabe argues Kantian critique lets reason judge itself solely from self-power (jiriki), leaving reason’s antinomies unbroken. In "Absolute Critique," reason confronts its utter historical impotence, undergoes radical repentance (metanoia/zange), and is transformed—dying and rising anew—through Shinran’s Pure Land Other-power (tariki) as non-philosophical philosophy.',
    teachingTakeaway:
      'Metanoetics turns philosophical failure itself into the pivot of awakening: reason becomes authentic only by dying to self-sufficiency.',
    distractorAnalysis: {
      0: {
        trapName: 'Dogmatic Scientism Trap',
        whyTempting: 'Tanabe wrote extensively on physics and math earlier.',
        refutation: 'Metanoetics insists reason shatters on real historical antinomies rather than attaining scientific omniscience.',
      },
      2: {
        trapName: 'Realpolitik Inversion',
        whyTempting: 'Tanabe’s wartime Logic of Species was entangled with nationalist debates.',
        refutation: 'Metanoetics (1946) represents Tanabe’s profound postwar repentance and ethical break against state idolatry.',
      },
      3: {
        trapName: 'Tradition Reversal Trap',
        whyTempting: 'Both thinkers are juxtaposed in Ch. 1.',
        refutation: 'Shinran’s Pure Land Buddhism belongs to Tanabe’s zangedō, whereas autonomous critical reason belongs to Kant.',
      },
    },
  },

  // SET V: ADVANCED (Q223–Q236) — 14 Questions
  {
    id: 'schools-q223',
    number: 223,
    tier: 'Advanced',
    subfield: 'hellenistic-schools',
    topic: 'Stoicism: Aristo of Chios’s Heterodoxy on Indifferents',
    sourceAnchor: 'Sextus Empiricus, M XI.64–67; Cicero, De Finibus IV.43, IV.69; Diogenes Laertius VII.160',
    stem: 'Why did the heterodox early Stoic Aristo of Chios reject Zeno’s division of indifferents into "preferred" (proēgmena) and "dispreferred" (apoproēgmena)?',
    options: [
      'Because Aristo argued bodily wealth and health are genuine intrinsic goods equal to moral virtue',
      'Because Aristo converted to Epicureanism and prioritized bodily aponia over civic virtue',
      'Because Aristo insisted treating anything outside virtue and vice as "preferred" reintroduces Peripatetic error, leaving pure indifference (adiaphoria) as the sole telos',
      'Because Aristo thought only formal Stoic logic mattered and abandoned ethics altogether',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Sextus M XI.64–67 and Cicero De Finibus IV.43, Aristo argues that assigning selective value (axia) to health over sickness undermines Zeno’s claim that virtue alone is good—for example, if a tyrant forces healthy men to serve while sparing the sick, sickness is preferable in that situation. Thus Aristo strips away logic and physics, leaving absolute indifference toward everything between virtue and vice.',
    teachingTakeaway:
      'Aristo’s radical rigor shows why orthodox Stoicism had to invent "preferred indifferents": without them, everyday prudent action loses general criteria.',
    distractorAnalysis: {
      0: {
        trapName: 'Peripatetic Reversal Trap',
        whyTempting: 'Aristo attacked Zeno’s categories alongside Antiochus.',
        refutation: 'Aristo moved *away* from Peripatetic external goods even further than Zeno—denying even *selective* value to health.',
      },
      1: {
        trapName: 'Hedonist Inversion',
        whyTempting: 'Aristo rejected Stoic physics and logic like Epicurus downplayed logic.',
        refutation: 'Aristo remained an austere rigorist closer to Cynicism, never an Epicurean hedonist.',
      },
      3: {
        trapName: 'Subject Swap Trap',
        whyTempting: 'Stoics divided philosophy into logic, physics, and ethics.',
        refutation: 'Diogenes Laertius VII.160 reports Aristo *discarded* physics and logic ("like spiderwebs") to focus solely on ethics.',
      },
    },
  },
  {
    id: 'schools-q224',
    number: 224,
    tier: 'Advanced',
    subfield: 'hellenistic-schools',
    topic: 'Hellenistic Skepticism: Sextus PH I.226–235 vs. Carneades',
    sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism I.226–235',
    stem: 'In Outlines of Pyrrhonism I.226–235, how does Sextus Empiricus distinguish the Pyrrhonist’s adherence to appearances (phainomena) from Carneades’s Academic reliance on the "plausible" (pithanon)?',
    options: [
      'Pyrrhonists calculate statistical probabilities to confirm which theory is closer to truth, whereas Academics reject all practical action',
      'Carneades relies on Stoic kataleptic certainty in emergencies, whereas Pyrrhonists follow Platonic recollection',
      'Both schools secretly agree that sensory appearances faithfully reveal hidden atomic essences',
      'Carneades grades impressions by epistemic plausibility and gives a kind of assent/inclination, whereas Pyrrhonists yield passively without opinion (adoxastōs)',
    ],
    correctIndex: 3,
    correctExplanation:
      'In PH I.226–235, Sextus acknowledges both schools follow appearances in practical life, yet marks a sharp difference: Carneades’s New Academy arranges impressions in a hierarchy of plausibility (pithanon—persuasive, tested, undiverted) involving positive credence and strong affective inclination, whereas Pyrrhonists passively yield to everyday appearances and customs without assenting to degrees of probable truth.',
    teachingTakeaway:
      'Carneades acts by *evaluating* impressions as credibly truth-like; the Pyrrhonist acts by *undergoing* appearances without any truth-evaluation.',
    distractorAnalysis: {
      0: {
        trapName: 'School Inversion Trap',
        whyTempting: 'Both "plausible" and "appearances" sound like fallibilism.',
        refutation: 'Grading plausibility belongs to Carneades, not Sextus; Sextus explicitly refuses to rank impressions as closer to reality.',
      },
      1: {
        trapName: 'Stoic Capitulation Trap',
        whyTempting: 'Carneades debated Chrysippus and Antipater constantly.',
        refutation: 'Carneades was the fiercest ancient critic of Stoic kataleptic impressions, inventing pithanon as an alternative.',
      },
      2: {
        trapName: 'Dogmatic Atomism Trap',
        whyTempting: 'Epicureans trusted sensory impressions as true reports of atoms.',
        refutation: 'Both Pyrrhonists and Academics suspend judgment on hidden atomic essences.',
      },
    },
  },
  {
    id: 'schools-q225',
    number: 225,
    tier: 'Advanced',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Locke on Limits of Knowledge & Thinking Matter',
    sourceAnchor: 'Locke, Essay Concerning Human Understanding IV.iii.6, IV.iii.26–29',
    stem: 'In Book IV, Chapter iii of the Essay, what famously controversial conclusion does John Locke draw from our ignorance of real essences regarding cohesion and "thinking matter"?',
    options: [
      'That Cartesian dualism proves deductively with mathematical certainty that matter can never think',
      'That we cannot know what binds solid corpuscles together or rule out by reason alone that God might "superadd" thought to fitly disposed matter',
      'That human beings possess innate knowledge of atomic cohesion directly through intellectual intuition',
      'That Locke endorses Hobbesian reductive materialism and denies the immortality of the soul',
    ],
    correctIndex: 1,
    correctExplanation:
      'In IV.iii.6 and IV.iii.26, Locke emphasizes the narrow bounds of human scientia: we have no idea what cements corpuscular parts together ("cohesion") or connects primary shapes with secondary sensations; moreover, while thinking matter seems unlikely, we cannot prove by reason alone that omnipotent God could not "superadd" a faculty of thinking to a system of matter fitly disposed.',
    teachingTakeaway:
      'Locke’s epistemic humility shocked orthodox Cartesians and Anglicans (like Stillingfleet): materialism remained unrefuted by pure reason alone.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Dogmatism Trap',
        whyTempting: 'Locke personally leaned toward immaterial soul substance as more probable.',
        refutation: 'Locke explicitly denies *demonstrative certainty* that matter cannot think in IV.iii.6.',
      },
      2: {
        trapName: 'Rationalist Physics Trap',
        whyTempting: 'Locke admired Newton’s Principia and Boyle’s chemistry.',
        refutation: 'Locke insists our ignorance of insensible corpuscular constitutions bars a demonstrative science of bodies.',
      },
      3: {
        trapName: 'Hobbesian Assimilation Trap',
        whyTempting: 'Critics accused Locke of opening the door to Hobbes and Spinoza.',
        refutation: 'Locke insists faith and probability still favor an immaterial spirit—he asserts epistemic modesty, not dogmatic materialism.',
      },
    },
  },
  {
    id: 'schools-q226',
    number: 226,
    tier: 'Advanced',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Hume on Sympathy & Artificial Virtues',
    sourceAnchor: 'Hume, A Treatise of Human Nature III.1.2, III.2.1–2, III.3.1',
    stem: 'In Book III of the Treatise, how does Hume’s psychological mechanism of "sympathy" work, and why does he classify justice (property/promise-keeping) as an "artificial" rather than "natural" virtue?',
    options: [
      'Sympathy is an innate rational deduction of Kantian duty, and justice is natural because humans love strangers equally to kin',
      'Sympathy operates only inside written legal contracts, whereas benevolence is wholly artificial',
      'Sympathy proves moral distinctions arise from deductive reason alone rather than sentiment',
      'Sympathy converts an idea of another’s passion into a lively impression, while justice is "artificial" because it presupposes human conventions rather than immediate unmediated instinct',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hume explains sympathy mechanically: observing signs of another’s pain or joy forms an idea that association (resemblance, contiguity) enlivens into a shared felt impression. Unlike natural virtues (e.g., parental affection or kindness, motivated by immediate instinct whose every single act is good), justice (respecting property/promises) is an "artificial" virtue—not arbitrary or fake, but dependent on a conventional rule-scheme whose overall practice benefits society even when an isolated honest act (returning gold to a miser) feels harmful.',
    teachingTakeaway:
      'For Hume, "artificial" in ethics means *convention-mediated*, not fake: property and promise-keeping require an invented social practice to make sense.',
    distractorAnalysis: {
      0: {
        trapName: 'Kantian-Stoic Scramble',
        whyTempting: 'Both reason and universal benevolence sound noble.',
        refutation: 'Hume famously insists human benevolence is partial ("limited generosity") and reason is the slave of passions.',
      },
      1: {
        trapName: 'Natural/Artificial Reversal',
        whyTempting: 'People treat justice as fundamental and pity as sentimental.',
        refutation: 'Hume reverses that expectation: benevolence is a *natural* virtue, whereas property justice is *artificial* (conventional).',
      },
      2: {
        trapName: 'Moral Rationalism Trap',
        whyTempting: 'Sympathy uses cognitive inference from signs.',
        refutation: 'In III.1.1–2, Hume proves moral distinctions derive from moral *sense/sentiment* enlivened by sympathy, never reason alone.',
      },
    },
  },
  {
    id: 'schools-q227',
    number: 227,
    tier: 'Advanced',
    subfield: 'idealism-critique',
    topic: 'German Idealism: Fichte on the Body & Interpersonal Right',
    sourceAnchor: 'J.G. Fichte, Foundations of Natural Right (1796), §§3–6',
    stem: 'In Foundations of Natural Right, why does Fichte argue that individual self-consciousness and legal right (Recht) require both another rational being’s "summons" (Aufforderung) and an articulated physical body?',
    options: [
      'Because Fichte borrows Hobbesian war of all against all where bodies solely threaten survival without mutual recognition',
      'Because legal right is derived purely from solitary Cartesian introspection prior to encountering any physical world',
      'Because an agent becomes conscious of free efficacy only when summoned by another free being to self-limit within a shared physical sphere embodied in an articulated organism',
      'Because Fichte treats human bodies as dispensable illusions unnecessary for moral or legal agency',
    ],
    correctIndex: 2,
    correctExplanation:
      'Before Hegel’s Master-Slave chapter, Fichte deduced intersubjectivity transcendentally in 1796: to posit itself as an individual free agent rather than an empty infinite I, the subject must receive an external "summons" (Aufforderung) from another free rationality inviting free self-determination—requiring a mutually recognizable, articulated physical body (Leib) as the medium of free external efficacy and mutual legal restraint.',
    teachingTakeaway:
      'Fichte pioneered transcendental intersubjectivity and embodiment: no isolated ego can become self-conscious without another embodied freedom summoning it.',
    distractorAnalysis: {
      0: {
        trapName: 'Hobbesian Reduction Trap',
        whyTempting: 'Fichte later invokes coercive state enforcement to guarantee mutual trust.',
        refutation: 'At the foundational transcendental level (§§3–4), Fichte grounds recognition in a non-coercive rational summons, not brute fear of death.',
      },
      1: {
        trapName: 'Solipsistic Ego Trap',
        whyTempting: 'Fichte’s 1794 Wissenschaftslehre starts from the "I = I."',
        refutation: 'In Natural Right (1796), Fichte explicitly argues "the human being becomes a human being only among human beings."',
      },
      3: {
        trapName: 'Disembodied Idealism Trap',
        whyTempting: 'German Idealism is often accused of ignoring physical matter.',
        refutation: 'Section 5–6 of Foundations of Natural Right contains one of philosophy’s first transcendental deductions of the living articulated body.',
      },
    },
  },
  {
    id: 'schools-q228',
    number: 228,
    tier: 'Advanced',
    subfield: 'idealism-critique',
    topic: 'Comparative: Kant vs. Hume on Causation',
    sourceAnchor: 'Kant, Critique of Pure Reason A189/B232–A211/B256 (Second Analogy); Hume, Enquiry IV–VII',
    stem: 'In the Second Analogy of Experience, how does Kant refute Hume’s claim that causal necessity is merely a subjective habit formed after observing constant conjunction?',
    options: [
      'Kant argues we cannot even distinguish objective irreversible event-succession (a ship drifting downstream) from subjective order of perception (viewing parts of a house) without presupposing a priori causal rule',
      'Kant contends that causal necessity is analytically contained in the dictionary definition of every empirical event',
      'Kant insists humans directly perceive an occult physical "necessary connection" power inside billiard balls through sensory vision',
      'Kant concedes Hume is right about empirical physics while saving causation strictly for noumenal free wills',
    ],
    correctIndex: 0,
    correctExplanation:
      'Using his famous contrast between viewing a stationary house (where perceptual order is arbitrary/reversible) and watching a ship sail downstream (where the sequence of states is objective and irreversible), Kant demonstrates that even *perceiving* objective temporal succession presupposes the synthetic a priori category of causality ordering representations under a necessary rule—rather than arising *after* repeated habit.',
    teachingTakeaway:
      'Kant turns the tables on Hume: you cannot first observe "objective sequences" and later add causal habit, because causal rules make objective sequences observable at all.',
    distractorAnalysis: {
      1: {
        trapName: 'Analytic Rationalism Trap',
        whyTempting: 'Descartes and Spinoza treated causation as conceptually rational.',
        refutation: 'Kant explicitly agrees with Hume that "Every alteration has a cause" is NOT analytic—he defends it as *synthetic* a priori.',
      },
      2: {
        trapName: 'Pre-Critical Realism Trap',
        whyTempting: 'Causal powers are intuitive.',
        refutation: 'Kant agrees with Hume that no sensory impression of causal force exists; necessity enters via transcendental rule-governance.',
      },
      3: {
        trapName: 'Humean Surrender Trap',
        whyTempting: 'Kant restricts theoretical knowledge to phenomena.',
        refutation: 'Kant explicitly defends strict universal causal necessity across *phenomenal* nature (physics), reserving noumenal freedom for practical reason.',
      },
    },
  },
  {
    id: 'schools-q229',
    number: 229,
    tier: 'Advanced',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: Peirce’s Critical Common-Sensism',
    sourceAnchor: 'C.S. Peirce, "Issues of Pragmaticism" (1905), CP 5.438–452',
    stem: 'How does Peirce’s "Critical Common-sensism" combine Thomas Reid’s Scottish common sense with scientific fallibilism?',
    options: [
      'It elevates every folk prejudice into an exact, unchangeable Cartesian axiom immune to historical change',
      'It demands Cartesian hyperbolical paper-doubt before anyone can trust perceptual instincts',
      'It asserts common-sense instincts apply only to moral religion while science rejects all instinctive beliefs',
      'It recognizes indubitable yet vague instinctive beliefs honed by evolution, while remaining open to critical revision wherever novel experience upsets them',
    ],
    correctIndex: 3,
    correctExplanation:
      'In "Issues of Pragmaticism," Peirce revises Reid’s Common-sensism along pragmaticist lines: unlike Descartes’s artificial "paper doubt," inquiry starts from real beliefs we cannot genuinely doubt (practical acritical certainties like "fire burns"). Yet unlike dogmatic common-sense realists, Peirce emphasizes these instincts are *vague* (leaving open exact articulation) and historically fallible whenever unusual industrial/scientific experience forces revision.',
    teachingTakeaway:
      'Critical common-sensism avoids both Cartesian theatrical skepticism and Reid’s static dogmatism: instinctive certainties are real starting points, yet vague and revisable.',
    distractorAnalysis: {
      0: {
        trapName: 'Uncritical Reid Trap',
        whyTempting: 'Thomas Reid defended fixed first principles of common sense.',
        refutation: 'Peirce explicitly inserts "*Critical*" to reject static infallibility, stressing vagueness and historical evolution of instincts.',
      },
      1: {
        trapName: 'Cartesian Paper-Doubt Trap',
        whyTempting: 'Descartes made universal doubt the gateway to philosophy.',
        refutation: 'Peirce repeatedly attacks Cartesian methodic doubt as self-deceptive "make-believe" ("let us not pretend to doubt in philosophy what we do not doubt in our hearts").',
      },
      2: {
        trapName: 'Two-Magisteria Split',
        whyTempting: 'Peirce often contrasts practical instinct ("vital matters") with theoretical science.',
        refutation: 'Scientific inquiry itself depends on background acritical perceptual/abductive instincts—not a wall dividing science from common sense.',
      },
    },
  },
  {
    id: 'schools-q230',
    number: 230,
    tier: 'Advanced',
    subfield: 'pragmatism-positivism',
    topic: 'Neopragmatism: Rorty’s Behaviorism & Liberal Irony',
    sourceAnchor: 'Richard Rorty, Philosophy and the Mirror of Nature (1979); Contingency, Irony, and Solidarity (1989)',
    stem: 'In Philosophy and the Mirror of Nature and Contingency, Irony, and Solidarity, what unite Rorty’s "epistemological behaviorism" and his figure of the "liberal ironist"?',
    options: [
      'Justification rests on Skinnerian laboratory conditioning of pigeons, while liberal ironists reject all human solidarity',
      'Justification is social conversational practice rather than mirroring non-human Truth, and the liberal ironist doubts her own contingent "final vocabulary" while hating cruelty',
      'Human minds mirror eternal Platonic essences directly, giving ironists objective foundations to prove cruelty wrong',
      'Philosophy serves as the supreme foundational tribunal adjudicating every natural science’s correspondence to Reality',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on Sellars’s attack on the Myth of the Given and Quine’s holism, Rorty’s "epistemological behaviorism" holds that truth/justification are explained by what social peers let us get away with saying rather than mental mirroring of an intrinsic Reality. In Contingency, Irony, and Solidarity, the "liberal ironist" combines private recognition that her "final vocabulary" is historically contingent with public liberal commitment (following Judith Shklar) that cruelty is the worst thing we do.',
    teachingTakeaway:
      'Rorty drops the "Mirror of Nature" without dropping political decency: solidarity grows from imaginative empathy against cruelty, not metaphysical foundations.',
    distractorAnalysis: {
      0: {
        trapName: 'Skinnerian Literalism Trap',
        whyTempting: '"Behaviorism" evokes Watson and Skinner’s stimulus-response psychology.',
        refutation: 'Rorty explicitly defines "epistemological behaviorism" in Sellarsian-Wittgensteinian terms as anti-foundationalist social justification, not psychological behaviorism.',
      },
      2: {
        trapName: 'Mirror Metaphor Inversion',
        whyTempting: 'The title features "Mirror of Nature."',
        refutation: 'Rorty wrote the book specifically to *shatter* the ocular mirror-of-nature metaphor inherited from Plato, Descartes, and Kant.',
      },
      3: {
        trapName: 'Foundational Tribunal Trap',
        whyTempting: 'Kant cast philosophy as the court of reason.',
        refutation: 'Rorty urges philosophy to step down from foundational "epistemology" to edifying "hermeneutics" and conversation.',
      },
    },
  },
  {
    id: 'schools-q231',
    number: 231,
    tier: 'Advanced',
    subfield: 'existentialism',
    topic: 'Existentialism: Kierkegaard’s Philosophical Fragments',
    sourceAnchor: 'Kierkegaard (Johannes Climacus), Philosophical Fragments (1844), Ch. 1–2',
    stem: 'In Philosophical Fragments, how does Johannes Climacus contrast the "Socratic" model of learning truth with the Christian model of "The Moment" (Øieblikket)?',
    options: [
      'In the Socratic model truth comes solely from external empirical experiment, whereas The Moment relies on innate recollection',
      'Both models agree that every human learner naturally possesses the inward condition to recognize truth independently',
      'In the Socratic model the teacher is an absolute Savior, whereas in The Moment any historical teacher is a forgettable accidental occasion',
      'In the Socratic model the teacher is merely a midwife prompting recollection of innate truth, whereas in The Moment the God-Teacher must supply both the truth and the very condition for receiving it',
    ],
    correctIndex: 3,
    correctExplanation:
      'Climacus contrasts the Socratic hypothesis (where the learner already possesses the truth internally via recollection and the teacher is a dispensable midwife/occasion) with the non-Socratic hypothesis: if the learner is in "untruth" through his own fault (sin), the teacher cannot merely remind him—the God in time (The Moment) must bestow both the truth and the lost condition (faith) to grasp it.',
    teachingTakeaway:
      'Philosophical Fragments sharpens the existential fork between Socratic immanence (truth already within us) and Christian paradox (transformation from outside).',
    distractorAnalysis: {
      0: {
        trapName: 'Model Swap Trap',
        whyTempting: 'Both models examine how a learner transitions from ignorance to truth.',
        refutation: 'Recollection belongs to the Socratic/Platonic model, not the Christian Moment.',
      },
      1: {
        trapName: 'Immanence Collapse Trap',
        whyTempting: 'Idealists like Hegel absorb Christianity into innate human rationality.',
        refutation: 'Climacus stresses that in the Moment hypothesis, the learner lacks the condition altogether ("untruth").',
      },
      2: {
        trapName: 'Teacher Role Reversal',
        whyTempting: 'Socrates was famously reverenced by Plato’s students.',
        refutation: 'Climacus stresses Socrates is merely an accidental midwife, whereas the Teacher of the Moment has decisive eternal significance.',
      },
    },
  },
  {
    id: 'schools-q232',
    number: 232,
    tier: 'Advanced',
    subfield: 'existentialism',
    topic: 'Heidegger: Care Temporality (Ekstases) & Destruktion',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §§6, 65',
    stem: 'In Being and Time §65 and §6, how do the three "ekstases" of Care-temporality (Zeitlichkeit) and the "Destruktion" of ontology work together?',
    options: [
      'Temporality is an endless linear chain of present "now" points, and Destruktion burns all ancient philosophy books as useless',
      'Future and past are illusions inside Descartes’s mind, and Destruktion builds an eternal logical system',
      'Care’s ecstatic unity projects ahead-of-itself (future) into already-being-in (past) alongside entities (present), while Destruktion dismantles substance-centered "presence-at-hand" misconceptions of Being',
      'Ekstases belong exclusively to mystical trance states outside time, while Destruktion recovers Aristotelian substance metaphysics',
    ],
    correctIndex: 2,
    correctExplanation:
      'In §65, Heidegger reveals the ontological meaning of Care (Sorge) as ecstatic temporality: Dasein is not trapped in a sequence of clock "nows," but stands outside itself in three unified ekstases—projecting future possibilities (ahead-of-itself), taking up thrownness (having-been), and making-present equipment/beings. In §6, "Destruktion" positively loosens the calcified tradition of equating Being with static present-at-hand "now"-presence (ousia/substance) back to lived temporal experience.',
    teachingTakeaway:
      'Heidegger’s Destruktion is constructive retrieval, not demolition: exposing how Western metaphysics froze temporal Being into static "present" substance.',
    distractorAnalysis: {
      0: {
        trapName: 'Vulgar Time & Demolition Trap',
        whyTempting: '"Destruktion" sounds like destruction, and clock time is intuitive.',
        refutation: 'Heidegger explicitly rejects both "vulgar" clock-now time and negative demolition of the tradition.',
      },
      1: {
        trapName: 'Cartesian Idealism Trap',
        whyTempting: 'Augustine and Kant locate time inside consciousness.',
        refutation: 'Dasein’s ecstatic temporality is ontological Being-in-the-world, not inner mental contents.',
      },
      3: {
        trapName: 'Mystical Substance Inversion',
        whyTempting: '"Ekstasis" resembles mystical ecstasy.',
        refutation: 'Heidegger uses Greek ekstasis literally for "standing-outside-itself" in finite temporal horizons—explicitly critiquing static Aristotelian ousia.',
      },
    },
  },
  {
    id: 'schools-q233',
    number: 233,
    tier: 'Advanced',
    subfield: 'structuralism-critical',
    topic: 'Post-Structuralism: Derrida’s "Structure, Sign, and Play"',
    sourceAnchor: 'Jacques Derrida, "Structure, Sign, and Play in the Discourse of the Human Sciences" (1966)',
    stem: 'In "Structure, Sign, and Play," what structural contradiction does Derrida expose in classical metaphysics’s concept of a "center," and how does he critique Lévi-Strauss’s "bricolage"?',
    options: [
      'A classical center dissolves language completely into mathematical chaos, whereas Lévi-Strauss successfully recovers pure unmediated tribal origins',
      'A classical center supposedly anchors freeplay from inside yet escapes structural play itself, and Lévi-Strauss still betrays Rousseauian nostalgia for a lost origin rather than affirming Nietzschean play',
      'Derrida defends classical centered structures against Lévi-Strauss’s chaotic post-structuralist relativism',
      'Derrida urges anthropologists to abandon bricolage and invent an engineering meta-language entirely outside inherited signs',
    ],
    correctIndex: 1,
    correctExplanation:
      'Derrida points out the paradox of the classical "center": it is inside the structure yet governs it from outside, escaping structurality—an "unthought" desire for reassuring presence (archē/telos). Once the "event" of rupture recognizes no fixed transcendental center ("everything became discourse"), Lévi-Strauss brilliantly embraces bricolage (borrowing worn conceptual tools), yet still mourns lost innocent fullness—contrasted with Nietzschean joyful affirmation of play without security.',
    teachingTakeaway:
      'Derrida’s 1966 lecture marks the hinge from structuralism to post-structuralism: accepting that every "engineer" is always already a bricoleur without nostalgic mourning.',
    distractorAnalysis: {
      0: {
        trapName: 'Role Reversal Trap',
        whyTempting: 'Both Derrida and Lévi-Strauss critique Eurocentric illusions.',
        refutation: 'Derrida explicitly flags Lévi-Strauss’s nostalgic Rousseauian ethnocentrism rather than praising recovery of pure origins.',
      },
      2: {
        trapName: 'Order Inversion',
        whyTempting: 'Derrida carefully respects Lévi-Strauss’s rigor.',
        refutation: 'Derrida is the post-structuralist pushing past Lévi-Strauss’s residual structuralist nostalgia for a centered/organic origin.',
      },
      3: {
        trapName: 'Engineer Myth Trap',
        whyTempting: 'Lévi-Strauss contrasts the bricoleur with the engineer.',
        refutation: 'Derrida calls the pure "engineer" who constructs language from scratch a theological myth—everyone is a bricoleur.',
      },
    },
  },
  {
    id: 'schools-q234',
    number: 234,
    tier: 'Advanced',
    subfield: 'structuralism-critical',
    topic: 'Critical Theory: Odysseus & the Sirens',
    sourceAnchor: 'Max Horkheimer & Theodor W. Adorno, Dialectic of Enlightenment (1944/1947), Excursus I',
    stem: 'In Dialectic of Enlightenment, what does Odysseus binding himself to the mast while plugging his rowers’ ears with wax symbolize?',
    options: [
      'Ancient Greek liberation of working-class laborers from aristocratic mythology',
      'Pure aesthetic harmony between scientific rationality and unrepressed sensory pleasure',
      'The triumph of romantic irrationality over cold calculating modern science',
      'How Enlightenment self-preservation masters mythic nature through cunning self-repression, splitting intellectual mastery from deafened manual labor',
    ],
    correctIndex: 3,
    correctExplanation:
      'Horkheimer and Adorno read Homer’s Odyssey as the primal history of bourgeois subjectivity: Odysseus outwits the Sirens’ lethal natural allure only by turning domination inward (repressing his own desires while tied to the mast—aestheticizing pleasure into powerless contemplation) and outward (deafening his rowers to toil blindly without hearing the beauty they steer past).',
    teachingTakeaway:
      'The Sirens episode encapsulates the dialectic of enlightenment: mastering external myth exacts internal repression and class division.',
    distractorAnalysis: {
      0: {
        trapName: 'Labor Emancipation Inversion',
        whyTempting: 'Odysseus saves the crew’s lives.',
        refutation: 'The plugged-eared rowers embody exploited labor alienated from both pleasure and self-governance while carrying the master.',
      },
      1: {
        trapName: 'Harmonious Synthesis Trap',
        whyTempting: 'Odysseus hears the song without dying.',
        refutation: 'Odysseus hears the Sirens *only* as neutralized concert pleasure while bound immobile—illustrating alienated bourgeois art, not true reconciliation.',
      },
      2: {
        trapName: 'Romantic Triumph Trap',
        whyTempting: 'The Sirens represent alluring mythic song.',
        refutation: 'Odysseus’s trick is precisely *cunning instrumental reason* (List) conquering myth while reproducing mythic sacrifice inward.',
      },
    },
  },
  {
    id: 'schools-q235',
    number: 235,
    tier: 'Advanced',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Nishitani on Science, Mechanization & Time',
    sourceAnchor: 'Nishitani Keiji, Religion and Nothingness (1961), Ch. 5–6',
    stem: 'In Chapters 5–6 of Religion and Nothingness, how does Nishitani analyze modern scientific mechanization and teleology—and what vision of time emerges on the field of śūnyatā?',
    options: [
      'Mechanized science empties the cosmos of divine teleology into nihility, yet śūnyatā restores existential historicity through "circular-open" time where every moment holds eternal weight',
      'Modern science eliminates nihilism completely by proving Newtonian mechanics reflects cosmic purpose',
      'Śūnyatā returns humanity to passive pre-modern cyclical fatalism where human free action has zero significance',
      'Nishitani endorses replacing all empirical scientific laws with pure Zen meditation practices',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nishitani traces how modern mechanistic science dissolves pre-modern teleological cosmos into purposeless laws—revealing nihility beneath technological power ("mechanization" of life and human willpower). Overcoming both closed ancient cyclical fatalism and linear progressivist eschatology, Nishitani sketches "circular-open" time on the field of śūnyatā: each singular finite instant is simultaneously utterly transient, unrepeatable, and open to the infinite.',
    teachingTakeaway:
      'Nishitani links technology and nihilism deeply: scientific mastery strips nature of purpose, forcing us to discover open historicity without metaphysical illusions.',
    distractorAnalysis: {
      1: {
        trapName: 'Scientistic Optimism Trap',
        whyTempting: 'Science solved countless material problems.',
        refutation: 'Nishitani argues scientific objectification deepens nihilism by reducing both world and subject to manipulable mechanisms.',
      },
      2: {
        trapName: 'Closed Cycle Trap',
        whyTempting: 'Buddhism is often associated with endless samsaric cycles.',
        refutation: 'Nishitani carefully distinguishes *circular-open* historicity in Mahāyāna (combining linear singularity and eternal recurrence) from closed cyclical fate.',
      },
      3: {
        trapName: 'Anti-Science Luddism Trap',
        whyTempting: 'Nishitani sharply critiques scientism.',
        refutation: 'Nishitani recognizes scientific reason as legitimate within its domain, insisting only that it be situated on the deeper horizon of emptiness.',
      },
    },
  },
  {
    id: 'schools-q236',
    number: 236,
    tier: 'Advanced',
    subfield: 'kyoto-comparative',
    topic: 'Comparative: Sartre’s Néant vs. Nishitani’s Śūnyatā',
    sourceAnchor: 'Sartre, Being and Nothingness I.1; Nishitani, Religion and Nothingness Ch. 1 & 3',
    stem: 'Why does Nishitani Keiji classify Jean-Paul Sartre’s "nothingness" (le néant) as still trapped on the standpoint of nihility rather than Absolute Nothingness (śūnyatā)?',
    options: [
      'Because Sartre treats nothingness as an objective material substance stored inside physical atoms',
      'Because Sartre ignores human freedom and adopts Spinoza’s deterministic Substance monism',
      'Because Sartre anchors nothingness inside the negating ego-consciousness ("for-itself") as a relative void set over against inert being-in-itself',
      'Because Sartre embraces Pure Land religious surrender to Other-power rather than atheistic freedom',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Ch. 1 and 3 of Religion and Nothingness, Nishitani praises Sartre for exposing the nothingness within consciousness (for-itself secreting néant), yet argues Sartre’s nothingness remains bound to Cartesian-existential ego-subjectivity: consciousness still views itself as a self-enclosed center confronting an alien, viscous "being-in-itself," whereas śūnyatā empties even the ego-center so subject and object interpenetrate non-dually.',
    teachingTakeaway:
      'Sartre’s néant liberates the subject from fixed essence *at the cost* of an eternal duel with inert things; śūnyatā empties the ego itself.',
    distractorAnalysis: {
      0: {
        trapName: 'Materialist Confusion',
        whyTempting: 'Sartre contrasts being-in-itself with nothingness.',
        refutation: 'Sartre explicitly defines néant as non-substantial consciousness ("being-for-itself"), never a physical atom.',
      },
      1: {
        trapName: 'Determinist Inversion',
        whyTempting: 'Sartre writes heavily about inert facticity.',
        refutation: 'Sartre champions radical freedom ("condemned to be free"), diametrically opposed to Spinozist determinism.',
      },
      3: {
        trapName: 'Religious Misattribution',
        whyTempting: 'Kyoto thinkers engage Pure Land tariki.',
        refutation: 'Sartre is resolutely atheistic and centers self-projecting human freedom—the exact antithesis of Pure Land surrender.',
      },
    },
  },

  // SET V: EXPERT (Q237–Q250) — 14 Questions
  {
    id: 'schools-q237',
    number: 237,
    tier: 'Expert',
    subfield: 'hellenistic-schools',
    topic: 'Pyrrhonism: Aenesidemus’s Eight Causal Modes',
    sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism I.180–186',
    stem: 'What distinctive philosophical target do the Eight Modes of Aenesidemus (PH I.180–186) attack, in contrast to the Ten Modes of sensory relativity?',
    options: [
      'They refute only Stoic ethical paradoxes about whether all sins are equal',
      'They establish Epicurean atomic swerves as the sole certain cause of motion',
      'They prove mathematically that sensory perceptions are always completely infallible',
      'They dismantle dogmatic "aetiologies" (causal explanations) that infer non-evident underlying causes from appearances selectively or inconsistently',
    ],
    correctIndex: 3,
    correctExplanation:
      'While the Ten Modes target conflicting sensory impressions and Agrippa’s Five Modes target general justification, Sextus preserves Aenesidemus’s Eight Modes specifically against dogmatic *aetiologists* (physicists/doctors proposing hidden causes): exposing how they infer unseen entities with no warrant in appearances, cherry-pick one plausible cause among many equally viable ones, assign disorderly causes to orderly events, and accept only data fitting private hypotheses.',
    teachingTakeaway:
      'Aenesidemus’s Eight Modes form a razor-sharp ancient philosophy-of-science critique of underdetermination and ad hoc causal postulation.',
    distractorAnalysis: {
      0: {
        trapName: 'Domain Confusion Trap',
        whyTempting: 'Sextus critiques Stoic ethics extensively in PH Book III.',
        refutation: 'The Eight Modes (PH I.180–186) explicitly target *etiological* (causal-explanatory) dogmatism in physics and medicine.',
      },
      1: {
        trapName: 'Dogmatic Atomism Trap',
        whyTempting: 'Epicureans argued for multiple equally viable explanations of celestial phenomena.',
        refutation: 'Pyrrhonists criticize Epicurean atomic causes too as dogmatic assertions about non-evident things.',
      },
      2: {
        trapName: 'Infallibilism Absurdity',
        whyTempting: 'Epicurus famously held all sensations are true.',
        refutation: 'Pyrrhonists accept passive appearances without declaring them infallible truths about hidden realities.',
      },
    },
  },
  {
    id: 'schools-q238',
    number: 238,
    tier: 'Expert',
    subfield: 'hellenistic-schools',
    topic: 'Stoicism: Chrysippus’s Refutation of the Lazy Argument',
    sourceAnchor: 'Cicero, On Fate (De Fato) 28–30',
    stem: 'In Cicero’s De Fato 28–30, how does Chrysippus refute the fatalistic "Lazy Argument" (argos logos) claiming calling a doctor is pointless if recovery is already fated?',
    options: [
      'By conceding that fate bypasses ordinary human actions so prayers alone heal the sick',
      'By distinguishing simple fated facts from "co-fated" (confatalia) chains: recovery is fated *together with* calling the doctor rather than independently of it',
      'By introducing an uncaused Epicurean atomic swerve inside the sick patient’s soul',
      'By denying that future contingent propositions have truth-values prior to occurring',
    ],
    correctIndex: 1,
    correctExplanation:
      'The Lazy Argument assumes fate determines outcomes ("you will recover") unconditionally whether you act or not. Chrysippus replies by introducing *confatalia* (co-fated events): just as Milo cannot be fated to win at Olympia without having an opponent, you are not fated to recover simpliciter—rather, calling the doctor and recovering are linked together within the very same causal tapestry of fate.',
    teachingTakeaway:
      'Chrysippus separates determinism from fatalism: fate operates *through* your deliberate choices and actions, never around them.',
    distractorAnalysis: {
      0: {
        trapName: 'Fatalist Capitulation Trap',
        whyTempting: 'Determinism is routinely conflated with passive fatalism.',
        refutation: 'Chrysippus invented *confatalia* specifically to prove Stoic determinism demands active prudent action, not laziness.',
      },
      2: {
        trapName: 'Epicurean Swerve Intrusion',
        whyTempting: 'Carneades and Epicurus attacked Stoic fate.',
        refutation: 'Chrysippus strictly rejects uncaused events; *confatalia* works entirely within unbroken causal determinism.',
      },
      3: {
        trapName: 'Aristotelian Sea-Battle Confusion',
        whyTempting: 'Aristotle (De Interpretatione 9) and Carneades debated future bivalence.',
        refutation: 'Chrysippus famously *defended* strict bivalence (every proposition about the future is already true or false) against Epicurus and Aristotle.',
      },
    },
  },
  {
    id: 'schools-q239',
    number: 239,
    tier: 'Expert',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Mill on Permanent Possibilities of Sensation',
    sourceAnchor: 'John Stuart Mill, An Examination of Sir William Hamilton’s Philosophy (1865), Ch. XI',
    stem: 'How does J.S. Mill’s phenomenalism in An Examination of Sir William Hamilton’s Philosophy explain the mind-independent stability of physical objects like Calcutta when nobody in London is perceiving it?',
    options: [
      'By reviving Locke’s unknowable material substratum to support qualities between perceptions',
      'By claiming God continuously perceives every physical molecule inside Berkeley’s immaterialist cosmos',
      'By defining matter as a "Permanent Possibility of Sensation"—a reliable lawlike bundle of conditional sensory expectations',
      'By agreeing with Hamilton that human beings possess an infallible direct intuition of external non-ego matter',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rejecting both Hamilton’s intuitionist realism and Lockean hidden substratum, Mill defines matter strictly within empiricist experience as a "Permanent Possibility of Sensation": saying Calcutta exists right now means that if I board a ship and sail there (antecedent conditions), I would reliably receive the connected visual and tactile sensations of Calcutta.',
    teachingTakeaway:
      'Mill anticipates twentieth-century phenomenalism: talk of unobserved physical things translates into stable subjunctive conditionals about possible perceptions.',
    distractorAnalysis: {
      0: {
        trapName: 'Lockean Substratum Regression',
        whyTempting: 'Both Locke and Mill are British Empiricists.',
        refutation: 'Mill explicitly rejects unperceivable material substratum as unintelligible metaphysics.',
      },
      1: {
        trapName: 'Berkeleyan Theological Trap',
        whyTempting: 'Mill praised Berkeley’s anti-materialist arguments heavily.',
        refutation: 'Mill replaces Berkeley’s theological guarantee (God constantly perceiving things) with secular counterfactual regularity of sensation.',
      },
      3: {
        trapName: 'Hamiltonian Realism Trap',
        whyTempting: 'Hamilton’s name appears in the book’s title.',
        refutation: 'Mill wrote the *Examination* precisely to demolish Hamilton’s Scottish Common-Sense "Natural Realism."',
      },
    },
  },
  {
    id: 'schools-q240',
    number: 240,
    tier: 'Expert',
    subfield: 'rationalism-empiricism',
    topic: 'Empiricism: Mill on Connotation & Utilitarian Distinctions',
    sourceAnchor: 'J.S. Mill, A System of Logic I.ii.5; Utilitarianism Ch. 2 & Ch. 4',
    stem: 'How do Mill’s logical distinction between "denotation" and "connotation" (System of Logic I.ii) and his ethical distinctions in Utilitarianism Ch. 2 & 4 operate?',
    options: [
      'Proper names connote essences while common nouns only denote; in ethics, all pleasures differ purely by quantitative duration',
      'Connotation depends on Platonic Forms, while Utilitarianism Ch. 4 deduces moral obligation purely a priori without appealing to actual human desires',
      'Denotation applies exclusively to mathematical numbers, while Ch. 2 treats poetry and push-pin as equal in value',
      'Proper names denote without connoting attributes (unlike connotative general terms), while Utilitarianism Ch. 2 separates higher-quality pleasures and Ch. 4 grounds "desirable" in what is actually desired',
    ],
    correctIndex: 3,
    correctExplanation:
      'In System of Logic I.ii.5, Mill distinguishes "connotative" names (like "white" or "man," which *denote* subjects and *connote* implied attributes) from non-connotative proper names (like "Dartmouth," which merely tag an individual regardless of whether the Dart river silts up). In Utilitarianism Ch. 2, he breaks with Benthamite pure quantity via qualitative "higher pleasures" judged by competent witnesses; in Ch. 4, he famously argues the sole empirical proof that happiness is desirable is that people actually desire it.',
    teachingTakeaway:
      'Mill’s radical empiricism spans semantics and ethics: proper names tag particulars directly without fixed essences, and value claims rest on lived human desire and competent experience.',
    distractorAnalysis: {
      0: {
        trapName: 'Semantic-Ethical Inversion',
        whyTempting: 'Modern descriptivists (Frege/Russell) gave names descriptive senses, and Bentham valued pure quantity.',
        refutation: 'Mill held proper names are *non-connotative* (influencing Kripke’s direct reference!), and explicitly rejected Bentham’s purely quantitative hedonism.',
      },
      1: {
        trapName: 'Rationalist Assimilation Trap',
        whyTempting: 'G.E. Moore accused Mill’s Ch. 4 "proof" of committing the naturalistic fallacy.',
        refutation: 'Mill explicitly rejects a priori intuitionism, grounding ethics empirically in human psychology—not Platonic essences.',
      },
      2: {
        trapName: 'Benthamite Push-Pin Trap',
        whyTempting: 'Bentham famously compared push-pin to poetry.',
        refutation: 'In Utilitarianism Ch. 2, Mill explicitly repudiates Bentham’s slogan ("better to be Socrates dissatisfied than a fool satisfied").',
      },
    },
  },
  {
    id: 'schools-q241',
    number: 241,
    tier: 'Expert',
    subfield: 'idealism-critique',
    topic: 'Hegelian Idealism: Inverted World & "Spirit Is a Bone"',
    sourceAnchor: 'Hegel, Phenomenology of Spirit §§156–165 ("Force and Understanding") & §§340–346 ("Observing Reason")',
    stem: 'What shared dialectical lesson unites Hegel’s "Inverted World" (§§156–165) and his critique of phrenology’s claim "the being of Spirit is a bone" (§§340–346)?',
    options: [
      'Both passages celebrate empirical phrenology and Newtonian supersensible forces as the summit of Absolute Knowing',
      'Both expose the collapse of static two-world or reductive objectifications: hidden essences invert into appearances, and free Spirit refuses reduction to inert thinghood',
      'Both prove that conscious human freedom can be measured accurately by skull bumps and brain volume',
      'Both defend Kant’s unknowable thing-in-itself as forever detached from human conceptual comprehension',
    ],
    correctIndex: 1,
    correctExplanation:
      'In "Force and Understanding," trying to anchor shifting appearances in a tranquil supersensible realm of laws forces that beyond to invert into an "Inverted World" (where sweet is sour, vengeance is pardon)—revealing inner essence and outer appearance are one self-differentiating Infinity. Similarly, in "Observing Reason," reductionist phrenology ("the being of Spirit is a bone") pushes empirical naturalism to a self-refuting comic extreme, forcing Spirit to grasp itself as self-constituting social action rather than a dead skull.',
    teachingTakeaway:
      'For Hegel, neither a ghostly "beyond" behind phenomena nor crude biological thing-reduction can capture living, self-interpreting Spirit.',
    distractorAnalysis: {
      0: {
        trapName: 'Satire Missed Trap',
        whyTempting: 'Hegel quotes Gall’s craniology at impressive length.',
        refutation: 'Hegel’s "the being of Spirit is a bone" is an *infinite judgment* meant as reductio ad absurdum—comparing reducing mind to skull with reducing "the self to a thing."',
      },
      2: {
        trapName: 'Neuro-Phrenological Trap',
        whyTempting: 'Modern materialism equates mind with cranial/neural structures.',
        refutation: 'Hegel explicitly diagnoses phrenology as Observing Reason’s worst category mistake—collapsing dynamic agency into inert spatial bone.',
      },
      3: {
        trapName: 'Kantian Dualism Trap',
        whyTempting: 'Both discuss appearance vs. supersensible reality.',
        refutation: 'The Inverted World specifically demolishes Kant’s static divide between appearance and unknowable supersensible beyond.',
      },
    },
  },
  {
    id: 'schools-q242',
    number: 242,
    tier: 'Expert',
    subfield: 'idealism-critique',
    topic: 'Comparative: Hegel vs. Spinoza ("Substance Must Become Subject")',
    sourceAnchor: 'Hegel, Phenomenology of Spirit, Preface §17; Science of Logic (Doctrine of Essence)',
    stem: 'When Hegel declares in the Preface to the Phenomenology (§17) that "everything turns on grasping and expressing the True, not only as Substance, but equally as Subject," what deficit in Spinoza is he targeting?',
    options: [
      'Spinoza denied that God exists and championed an atomistic pluralism of finite material bodies',
      'Spinoza relied too heavily on historical dialectic and human subjectivity rather than geometry',
      'Spinoza failed to distinguish Thought from Extension as distinct attributes of nature',
      'Spinoza’s single Substance swallows all finite determinations passively like a motionless abyss rather than self-mediating through determinate negation and self-consciousness',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hegel deeply respected Spinoza ("to be a philosopher, one must first be a Spinozist"), yet diagnosed his substance monism as an immobile, Eastern-like "abyss of annihilation" where finite modes merely vanish without genuine internal negativity, self-reflexive subjectivity, or historical self-development. Grasping the True equally as *Subject* means the Absolute is living self-mediation—becoming itself through alienating and returning to itself in Spirit.',
    teachingTakeaway:
      'Hegel transforms Spinoza’s static Substance into historical, self-conscious Subject: truth is not a finished geometric axiom, but the whole process of self-development.',
    distractorAnalysis: {
      0: {
        trapName: 'Atomist Misattribution',
        whyTempting: 'Spinoza was accused of atheism across Europe.',
        refutation: 'Hegel explicitly defends Spinoza from crude atheism charges, calling him an *acosmist* who dissolved finite things into God/Substance.',
      },
      1: {
        trapName: 'Dialectical Inversion Trap',
        whyTempting: 'Both wrote monumental metaphysical systems.',
        refutation: 'Hegel criticizes Spinoza precisely for using static *geometric* ("mos geometricus") external proofs instead of living dialectical self-movement.',
      },
      2: {
        trapName: 'Cartesian Collapse Error',
        whyTempting: 'Spinoza unified attributes in one substance.',
        refutation: 'Spinoza carefully preserved Thought and Extension as conceptually distinct infinite attributes; Hegel critiques how finite modes relate to Substance.',
      },
    },
  },
  {
    id: 'schools-q243',
    number: 243,
    tier: 'Expert',
    subfield: 'pragmatism-positivism',
    topic: 'Pragmatism: Peirce’s Tychism, Synechism & Agapism',
    sourceAnchor: 'C.S. Peirce, The Monist Cosmological Series (1891–1893), CP 6.7–317',
    stem: 'In Peirce’s evolutionary cosmology from The Monist essays, how do "tychism," "synechism," and "agapism" synthesize an anti-mechanistic metaphysics?',
    options: [
      'Tychism affirms real objective chance, synechism affirms cosmic continuity and evolving habits/laws, and agapism affirms purposive evolutionary growth through sympathetic attraction',
      'Tychism defends strict Newtonian Laplacean determinism, synechism splits reality into disconnected atoms, and agapism endorses ruthless Darwinian selfishness',
      'All three terms prove cosmic laws are timeless unchanging Platonic rules unaffected by historical evolution',
      'Peirce coined these terms solely to reject scientific cosmology as meaningless positivistic metaphysics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Against rigid nineteenth-century mechanical determinism ("necessitarianism"), Peirce proposes: (1) *tychism*—real, irreducible spontaneity/chance explains cosmic novelty and law-diversification; (2) *synechism*—the regulative doctrine that continuity pervades reality (rejecting unbridgeable Cartesian dualisms or brute inexplicable atoms, viewing natural laws as evolved habits of cosmos); and (3) *agapism*—evolutionary growth driven not purely by blind chance or violent struggle, but sympathetic/teleological attraction ("evolutionary love").',
    teachingTakeaway:
      'Peirce’s cosmology extends his pragmatism to nature itself: even physical laws are fallible, evolving cosmic habits emerging from spontaneity toward continuity.',
    distractorAnalysis: {
      1: {
        trapName: 'Triplet Inversion Trap',
        whyTempting: 'Technical Greek labels are easy to mix up.',
        refutation: 'Every clause here is inverted: tychism (from tychē, chance) opposes Laplacean determinism, synechism opposes discrete atomism, and agapism opposes brutal Spencerian struggle.',
      },
      2: {
        trapName: 'Eternal Law Trap',
        whyTempting: 'Peirce was a scholastic realist about general laws.',
        refutation: 'Peirce insists laws themselves *evolve* over cosmic time from initial chaos into solidified habits.',
      },
      3: {
        trapName: 'Positivist Assimilation Trap',
        whyTempting: 'Peirce’s Pragmatic Maxim sounded verificationist to Vienna Circle readers.',
        refutation: 'Unlike logical positivists, Peirce enthusiastically built an expansive evolutionary metaphysics ("scientific metaphysics").',
      },
    },
  },
  {
    id: 'schools-q244',
    number: 244,
    tier: 'Expert',
    subfield: 'pragmatism-positivism',
    topic: 'Logical Positivism: Schlick’s Konstatierungen ("Affirmations")',
    sourceAnchor: 'Moritz Schlick, "On the Foundation of Knowledge" ("Über das Fundament der Erkenntnis", 1934)',
    stem: 'In "On the Foundation of Knowledge" (1934), why does Moritz Schlick distinguish fleeting present-tense "Affirmations" (Konstatierungen) from ordinary recorded scientific protocol sentences?',
    options: [
      'Because Konstatierungen are deductive mathematical axioms written permanently into logic textbooks',
      'Because Konstatierungen express ethical value judgments that cannot be empirically verified or falsified',
      'Because Konstatierungen ("Here now yellow") are non-recordable instant acts of comparing hypothesis to direct experience, where understanding meaning and verifying truth coincide',
      'Because Schlick agrees with Neurath that no observational contact with reality exists outside language coherence',
    ],
    correctIndex: 2,
    correctExplanation:
      'Facing Neurath’s charge that even protocol sentences are fallible linguistic artifacts, Schlick concedes recorded past reports ("Otto observed blue at 3:15") can be doubted—yet anchors empirical knowledge in instantaneous present-tense *Konstatierungen* containing indexicals ("Here now blue"). They cannot be preserved as lasting scientific bricks, yet at the exact flash of utterance their meaning cannot be understood without simultaneously seeing whether they are true—supplying the joyous contact-point confirming predictions.',
    teachingTakeaway:
      'Schlick’s Konstatierungen are flash-contacts rather than permanent foundational axioms—showing how desperately foundationalist empiricism struggled against Neurath’s holism.',
    distractorAnalysis: {
      0: {
        trapName: 'Axiomatic Confusion',
        whyTempting: 'Foundations sound like fixed written axioms.',
        refutation: 'Schlick explicitly insists Konstatierungen *vanish* the moment they are spoken because indexicals like "here" and "now" cannot stay fixed on paper.',
      },
      1: {
        trapName: 'Emotivist Mix-Up',
        whyTempting: 'Vienna Circle emotivism addressed non-cognitive utterances.',
        refutation: 'Konstatierungen are quintessential *observational* empirical affirmations ("Here now two black points coincide"), not moral feelings.',
      },
      3: {
        trapName: 'Neurathian Capitulation Trap',
        whyTempting: 'Both belonged to the Vienna Circle.',
        refutation: 'Schlick wrote the 1934 essay explicitly *against* Neurath’s coherence theory ("otherwise any consistent fairy tale would be true").',
      },
    },
  },
  {
    id: 'schools-q245',
    number: 245,
    tier: 'Expert',
    subfield: 'existentialism',
    topic: 'Existential Marxism: Sartre’s Critique of Dialectical Reason',
    sourceAnchor: 'Jean-Paul Sartre, Critique of Dialectical Reason, Vol. 1 (1960), Books I–II',
    stem: 'In Sartre’s Critique of Dialectical Reason, how do "scarcity" (rareté), the "practico-inert," and "seriality" culminate in the revolutionary "fused group"?',
    options: [
      'Capitalist wealth eliminates scarcity permanently, allowing atomized commuters in seriality to govern themselves effortlessly',
      'The practico-inert is Sartre’s early term for unreflective ego-free consciousness in Being and Nothingness',
      'Fused groups maintain eternal spontaneous solidarity without ever hardening back into institutions or bureaucratic terror',
      'Human praxis inscribed into matter ("practico-inert") under scarcity alienates people into passive "seriality," until shared external danger sparks spontaneous reciprocal praxis in a fused group',
    ],
    correctIndex: 3,
    correctExplanation:
      'Synthesizing existentialism with Marxism, Sartre traces how free individual praxis works on matter and gets returned against agents as alienated counter-finality (the "practico-inert" under conditions of material *scarcity*), dispersing people into passive, interchangeable *seriality* (e.g., isolated commuters waiting for a bus). When an acute shared threat strikes (e.g., troops surrounding Paris in July 1789), serial isolation dissolves into the *fused group*, where each person acts as a "regulatory third party" uniting collective freedom.',
    teachingTakeaway:
      'Late Sartre shifts from solitary ontological freedom to material-historical dialectics: solidarity flares in the fused group yet constantly risks re-ossifying into institutions.',
    distractorAnalysis: {
      0: {
        trapName: 'Post-Scarcity Harmony Trap',
        whyTempting: 'Marxism looks forward to post-scarcity communism.',
        refutation: 'Sartre insists historical class conflict and alienation thus far remain structured pervasively by material scarcity (rareté).',
      },
      1: {
        trapName: '1943 Terminology Confusion',
        whyTempting: 'Sartre retained a phenomenological anchor.',
        refutation: 'Inert matter absorbing past human labor and deflecting future praxis is *practico-inert* (1960), completely distinct from pure consciousness (*pour-soi*, 1943).',
      },
      2: {
        trapName: 'Utopian Permanence Trap',
        whyTempting: 'Sartre celebrates the storming of the Bastille vividly.',
        refutation: 'Sartre’s tragic dialectic shows fused groups inevitably face the "pledge," institutionalization, bureaucracy, and renewed alienation.',
      },
    },
  },
  {
    id: 'schools-q246',
    number: 246,
    tier: 'Expert',
    subfield: 'existentialism',
    topic: 'Nietzsche vs. Schopenhauer on Suffering & Will',
    sourceAnchor: 'Nietzsche, The Birth of Tragedy §§1–7 & The Gay Science §370; Schopenhauer, World as Will and Representation IV',
    stem: 'How does Nietzsche’s mature Dionysian philosophy invert Schopenhauer’s pessimistic diagnosis of suffering and the Will?',
    options: [
      'Schopenhauer celebrates suffering as proof of divine providence, whereas Nietzsche recommends ascetic withdrawal from earthly desires',
      'Schopenhauer concludes that because willing guarantees endless suffering, salvation lies in negating the Will (resignation), whereas Nietzsche affirms tragedy and suffering as stimulants to life-creating power',
      'Both thinkers agree that Christian monastic asceticism is the highest aesthetic victory over human suffering',
      'Nietzsche retains Schopenhauer’s unknowable Kantian thing-in-itself while denying tragic art has any existential role',
    ],
    correctIndex: 1,
    correctExplanation:
      'Early inspired by Schopenhauer’s honest anti-theodicy (the world as blind, insatiable Will generating pain), Nietzsche breaks decisively with Schopenhauer’s "Buddhist/Christian" moral conclusion in Book IV of WWR: where Schopenhauer seeks quietive resignation and negation of the Will-to-live, Nietzsche’s Dionysian pessimism (GS §370, Twilight) treats suffering and contradiction not as an indictment against existence, but as material for tragic affirmation and superabundant life.',
    teachingTakeaway:
      'Schopenhauer and Nietzsche share a tragic premise ("existence entails immense suffering") yet reach opposite verdicts: quietive Will-denial vs. Dionysian Yes-saying.',
    distractorAnalysis: {
      0: {
        trapName: 'Position Swap Trap',
        whyTempting: 'Both write intensely about suffering and asceticism.',
        refutation: 'This reverses them completely: Schopenhauer is the arch-pessimist urging ascetic Will-negation, while Nietzsche mocks ascetic withdrawal.',
      },
      2: {
        trapName: 'Ascetic Alliance Trap',
        whyTempting: 'Young Nietzsche praised Schopenhauer’s honesty.',
        refutation: 'In On the Genealogy of Morality Essay III, Nietzsche devotes a blistering critique against Schopenhauer’s praise of ascetic resignation.',
      },
      3: {
        trapName: 'Early Kantian Retention Trap',
        whyTempting: 'The Birth of Tragedy used Schopenhauerian-Kantian terms ("primordial unity") that Nietzsche later criticized.',
        refutation: 'Even in Birth of Tragedy tragic art is central ("only as an aesthetic phenomenon is existence justified"), and mature Nietzsche rejects the thing-in-itself completely.',
      },
    },
  },
  {
    id: 'schools-q247',
    number: 247,
    tier: 'Expert',
    subfield: 'structuralism-critical',
    topic: 'Deleuze & Guattari: Deterritorialization & Plane of Immanence',
    sourceAnchor: 'Gilles Deleuze & Félix Guattari, Anti-Oedipus (1972); A Thousand Plateaus (1980); What Is Philosophy? (1991)',
    stem: 'In Deleuze and Guattari’s philosophy, how do "deterritorialization" and the "plane of immanence" challenge hierarchical arborescent metaphysics and capitalist/Oedipal coding?',
    options: [
      'Deterritorialization forces desiring-production strictly inside the nuclear family triangle ("Mommy-Daddy-Me")',
      'The plane of immanence restores a transcendent Platonic Idea hovering vertically above material multiplicity',
      'Deleuze and Guattari defend Hegel’s dialectical state as the absolute endpoint of rhizomatic becoming',
      'A rhizomatic plane of immanence rejects transcendent vertical hierarchies, while capitalism unleashes relative deterritorialization only to reterritorialize flows onto axioms of profit',
    ],
    correctIndex: 3,
    correctExplanation:
      'Deleuze and Guattari contrast tree-like ("arborescent") transcendent hierarchies with non-hierarchical horizontal "rhizomes" laid out on a Spinoza-inspired "plane of immanence" (rejecting any transcendent One above becoming). In Anti-Oedipus and A Thousand Plateaus, *deterritorialization* uncouples flows of desire, signs, or bodies from fixed territories—yet capitalism performs only *relative* deterritorialization, immediately *reterritorializing* freed flows onto private property, Oedipal family neurosis, and monetary axiomatics rather than *absolute* creative lines of flight.',
    teachingTakeaway:
      'For Deleuze & Guattari, liberation is not merely smashing boundaries (capitalism already deterritorializes!), but avoiding reactionary reterritorialization on a plane of immanence.',
    distractorAnalysis: {
      0: {
        trapName: 'Oedipal Reversal Trap',
        whyTempting: 'Anti-Oedipus engages Freudian psychoanalysis extensively.',
        refutation: 'Deleuze & Guattari coined *Anti-Oedipus* specifically to dismantle psychoanalysis’s reduction of social desiring-production to "Mommy-Daddy-Me."',
      },
      1: {
        trapName: 'Transcendence Inversion',
        whyTempting: 'Philosophical planes sound abstract and Platonic.',
        refutation: 'The *plane of immanence* explicitly repudiates every transcendent principle (One, God, Ego) standing above or outside reality.',
      },
      2: {
        trapName: 'Hegelian Reconciliation Trap',
        whyTempting: 'Both analyze capitalism and historical dynamics.',
        refutation: 'Deleuze was relentlessly anti-Hegelian, rejecting dialectical state synthesis in favor of positive multiplicity and nomadic lines of flight.',
      },
    },
  },
  {
    id: 'schools-q248',
    number: 248,
    tier: 'Expert',
    subfield: 'structuralism-critical',
    topic: 'Critical Theory: Habermas’s Discourse Ethics & Performative Contradiction',
    sourceAnchor: 'Jürgen Habermas, Moral Consciousness and Communicative Action (1983); The Philosophical Discourse of Modernity (1985)',
    stem: 'How do Habermas’s Universalization Principle (U) and Discourse Principle (D) operate, and what charge of "performative contradiction" does he level against Foucault and Derrida?',
    options: [
      'Principle (D) lets single philosophers deduce norms in private monologue, while Foucault and Derrida are accused of relying too heavily on Kantian universalism',
      'Principle (U) declares any norm valid if it maximizes aggregate Benthamite pleasure regardless of minority consent',
      'Only norms acceptable to all affected in rational discourse (D) whose universal observance’s foreseeable consequences everyone can freely accept (U) are valid—while post-structuralists implicitly use rational argument to undermine reason itself',
      'Habermas abandons Enlightenment communicative rationality completely to endorse Lyotard’s fragmentation of language games',
    ],
    correctIndex: 2,
    correctExplanation:
      'Habermas dialogizes Kant’s Categorical Imperative: under (D), only norms meeting approval from all affected participants in practical discourse claim validity; (U) specifies that a norm is valid only if all can freely accept the consequences and side effects of its general observance for everyone’s interests. In Philosophical Discourse of Modernity, Habermas charges Horkheimer/Adorno, Foucault, and Derrida with "performative contradiction"—deploying rational argumentation and implicit validity claims to declare reason itself merely masked power or illusion.',
    teachingTakeaway:
      'Habermas locates normative grounding not in a solitary Kantian conscience or transcendent metaphysics, but in the inescapable presuppositions of arguing honestly with others.',
    distractorAnalysis: {
      0: {
        trapName: 'Monological Kantian Trap',
        whyTempting: 'Habermas explicitly builds on Kantian deontology.',
        refutation: 'Habermas faults Kant specifically for *monological* universalizability inside one mind, replacing it with actual/ideal intersubjective discourse.',
      },
      1: {
        trapName: 'Utilitarian Assimilation Trap',
        whyTempting: 'Principle (U) explicitly mentions "consequences and side effects."',
        refutation: 'Unlike utilitarianism, (U) requires free *intersubjective consent* of every affected participant ("for the satisfaction of everyone’s interests"), banning sacrificial aggregation.',
      },
      3: {
        trapName: 'Postmodern Capitulation Trap',
        whyTempting: 'Habermas engages postmodernism deeply.',
        refutation: 'Habermas famously defends modernity as an "unfinished project" against both Lyotard and French post-structuralism.',
      },
    },
  },
  {
    id: 'schools-q249',
    number: 249,
    tier: 'Expert',
    subfield: 'kyoto-comparative',
    topic: 'Kyoto School: Tanabe on Memento Mori & Death-Communion',
    sourceAnchor: 'Tanabe Hajime, "Memento Mori" / "Existenz, Love, and Praxis" (1947–1959)',
    stem: 'In his late post-Metanoetics essays ("Memento Mori" and "Existenz, Love, and Praxis"), how does Tanabe Hajime reinterpret death relative to Heidegger’s "Being-toward-death"?',
    options: [
      'Whereas Heidegger analyzes death chiefly as an individual’s ownmost solitary possibility, Tanabe stresses dialectical "death-resurrection" forging ethical communion between the living and the dead',
      'Tanabe reduces death purely to a meaningless biological failure outside philosophical reflection',
      'Tanabe endorses literal suicide as the most authentic existential verification of Pure Land faith',
      'Tanabe claims Heidegger copied his analysis of anxiety and death directly from Meiji-era Zen texts',
    ],
    correctIndex: 0,
    correctExplanation:
      'After the devastation of WWII and the death of his wife, Tanabe shifted philosophy from an ontology of life ("philosophy of life") to an existential meditation on death (*Memento Mori*). Critiquing Heidegger’s "Being-toward-death" as overly focused on solitary individual anticipation, Tanabe develops a Buddhist-Christian dialectic of death-and-resurrection in which confronting absolute negation opens existential love, mourning, and ethical communion binding the living with the dead.',
    teachingTakeaway:
      'Late Tanabe rewrites existentialism’s death-theme from solitary heroics into shared mourning, repentance, and cross-generational solidarity.',
    distractorAnalysis: {
      1: {
        trapName: 'Biologistic Dismissal Trap',
        whyTempting: 'Naturalism views death purely medically.',
        refutation: 'Tanabe calls death the decisive existential axis of authentic human existence ("philosophy as learning how to die").',
      },
      2: {
        trapName: 'Literal Self-Harm Misreading',
        whyTempting: 'Talk of "dying to self" in Zen/Pure Land can sound morbid.',
        refutation: 'Tanabe explicitly clarifies existential "death-resurrection" as ethical-spiritual self-negation in living service, condemning reckless destruction of life.',
      },
      3: {
        trapName: 'Historical Plagiarism Fiction',
        whyTempting: 'Tanabe studied directly under Heidegger in Freiburg (1922–24).',
        refutation: 'While Tanabe engaged Heidegger early on, he never made absurd claims that Being and Time plagiarized Meiji texts.',
      },
    },
  },
  {
    id: 'schools-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'kyoto-comparative',
    topic: 'Comparative: Spinoza’s Substance vs. Nishida’s Non-Substantive Basho',
    sourceAnchor: 'Spinoza, Ethics Part I; Nishida Kitarō, "Basho" (1926) & Last Writings (1945)',
    stem: 'Despite both rejecting transcendent creator-dualism in favor of radical immanence, what fundamental ontological divide separates Spinoza’s "Deus sive Natura" from Nishida’s "Basho of Absolute Nothingness"?',
    options: [
      'Spinoza treats reality as chaotic indeterminacy lacking laws, whereas Nishida defends Cartesian mind–body substance dualism',
      'Spinoza models ultimate reality as an affirmative, fully positive infinite Substance ("Being"), whereas Nishida’s Basho is a self-negating, formless "Nothingness" that cannot be objectified as an underlying substratum',
      'Both systems deny any distinction between finite individuals and the infinite whole, eliminating moral agency',
      'Nishida grounds Absolute Nothingness in Euclidean axiomatic geometry, whereas Spinoza rejects deductive logic for Zen kōans',
    ],
    correctIndex: 1,
    correctExplanation:
      'Comparing Spinoza and Kyoto School thinkers illuminates a subtle East–West hinge: both dissolve an external anthropomorphic Creator-God outside the world. Yet Spinoza remains within Western substance ontology—defining Deus sive Natura as supremely positive, self-caused infinite *Being* from which modes follow geometrically—whereas Nishida’s Basho of Absolute Nothingness cannot be named as an infinite "thing" or underlying subject-substance; it realizes itself solely by emptying itself into concrete historical, mutually contradictory finite individuals.',
    teachingTakeaway:
      'Immanence is not monolithic: Spinoza’s immanence is positive infinite *Substance*; Nishida’s immanence is self-emptying *Nothingness* ("place").',
    distractorAnalysis: {
      0: {
        trapName: 'Dualist Scramble Trap',
        whyTempting: 'Both engaged Descartes intensely.',
        refutation: 'Spinoza is the supreme rationalist determinist of lawlike order, while Nishida rejects Cartesian substance dualism utterly.',
      },
      2: {
        trapName: 'Flat Equivalence Trap',
        whyTempting: 'Both sound like non-dual immanentism.',
        refutation: 'Spinoza’s geometric necessity differs profoundly from Nishida’s creative historical "poiesis" and inverse correspondence of finite individuals.',
      },
      3: {
        trapName: 'Method Reversal Trap',
        whyTempting: 'Both "geometry" and "kōans" play roles in these thinkers’ traditions.',
        refutation: 'Spinoza wrote Ethics "demonstrated in geometric order," while Nishida draws on Mahāyāna/Zen paradoxes rather than Euclidean axioms.',
      },
    },
  },
];
