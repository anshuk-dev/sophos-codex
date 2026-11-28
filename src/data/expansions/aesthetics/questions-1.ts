import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'aes-q51',
    number: 51,
    tier: 'Basic',
    subfield: SF.RASA_GLOBAL,
    topic: 'Vibhāvas: Ālambana vs. Uddīpana',
    sourceAnchor: 'Bharata, Nāṭyaśāstra, Ch. 6–7',
    stem: 'In classical Sanskrit rasa theory, how do ālambana-vibhāva and uddīpana-vibhāva differ as determinants of an aesthetic mood?',
    options: [
      'Ālambana is the primary supporting object or character toward whom emotion arises, while uddīpana comprises enhancing environmental stimuli like moonlight or music.',
      'Ālambana refers to involuntary physical symptoms like trembling, while uddīpana refers to deliberate dramatic dialogues.',
      'Ālambana designates the spectator’s personal memory, while uddīpana designates the playwright’s didactic moral.',
      'Ālambana denotes the dominant stable emotion (sthāyibhāva), while uddīpana denotes fleeting accessory feelings (vyabhicāribhāvas).',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vibhāvas are the objective dramatic determinants (causes/occasions) of rasa. Ālambana-vibhāva is the foundational person or object (e.g., Śakuntalā for Duṣyanta), whereas uddīpana-vibhāva consists of the intensifying circumstances (e.g., spring breezes, gardens, garlands) that inflame or deepen the mood.',
    teachingTakeaway:
      'Think of ālambana as the target/anchor of the feeling and uddīpana as the atmospheric amplifier on stage.',
    distractorAnalysis: {
      1: {
        trapName: 'Conflating Determinants with Responses',
        whyTempting: 'Trembling and dialogues both occur visibly on stage in Bharata’s system.',
        refutation: 'Physical symptoms like trembling or pallor are anubhāvas (or sāttvikabhāvas), not vibhāvas.',
      },
      2: {
        trapName: 'Psychologizing the Stage World',
        whyTempting: 'Modern readers associate aesthetic triggers with private spectator memories.',
        refutation: 'Rasa theory locates vibhāvas in the artistic presentation itself rather than the viewer’s egoistic biography.',
      },
      3: {
        trapName: 'Mixing Vibhāva with Bhāva',
        whyTempting: 'All these Sanskrit terms end in -bhāva or interact in the Rasa Sūtra.',
        refutation: 'Sthāyibhāvas and vyabhicāribhāvas are inner affective states, whereas vibhāvas are their external situational triggers.',
      },
    },
  },
  {
    id: 'aes-q52',
    number: 52,
    tier: 'Basic',
    subfield: SF.RASA_GLOBAL,
    topic: 'Sāttvikabhāvas in Dramatic Performance',
    sourceAnchor: 'Bharata, Nāṭyaśāstra, Ch. 7',
    stem: 'Why does Bharata isolate eight "sāttvikabhāvas" (such as horripilation, tears, trembling, and stupefaction) from ordinary voluntary bodily gestures?',
    options: [
      'They are purely comic exaggerations reserved exclusively for farce (prahasana).',
      'They arise involuntarily from genuine inner absorption (sattva) rather than deliberate mechanical imitation.',
      'They represent metaphysical illusions that spectators must ignore in order to perceive plot structure.',
      'They are linguistic tropes confined to silent Sanskrit prose narration.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sāttvikabhāvas (eight in number: stupor, perspiration, horripilation, broken voice, trembling, pallor, tears, and swooning) are psychosomatic responses springing from a concentrated, sympathetic mind (sattva), making an actor’s performance appear organically alive rather than merely contrived.',
    teachingTakeaway:
      'Sāttvika signs bridge inner affective truth and outer bodily expression without deliberate calculation.',
    distractorAnalysis: {
      0: {
        trapName: 'Genre Restriction Error',
        whyTempting: 'Exaggerated physical reactions often appear in comedy.',
        refutation: 'Tears, trembling, and stupor are central across tragic, heroic, and erotic rasas, not just farce.',
      },
      2: {
        trapName: 'Anti-Theatrical Misreading',
        whyTempting: 'Translating sattva without context can make it sound purely contemplative or abstract.',
        refutation: 'Bharata prizes sāttvikabhāvas as indispensable expressive signs on stage, not distractions.',
      },
      3: {
        trapName: 'Textual Reductionism',
        whyTempting: 'Later poetics focused heavily on poetry rather than live performance.',
        refutation: 'Sāttvikabhāvas belong specifically to psychophysical acting (abhinaya) in the Nāṭyaśāstra.',
      },
    },
  },
  {
    id: 'aes-q53',
    number: 53,
    tier: 'Basic',
    subfield: SF.RASA_GLOBAL,
    topic: 'Sthāyibhāva vs. Vyabhicāribhāva',
    sourceAnchor: 'Bharata, Nāṭyaśāstra, Ch. 6–7',
    stem: 'In Bharata’s emotional psychology, how does a "sthāyibhāva" (durable emotion) differ from the thirty-three "vyabhicāribhāvas" (transitory states)?',
    options: [
      'A sthāyibhāva is a fleeting distraction caused by bad acting, whereas vyabhicāribhāvas constitute the main theme.',
      'Vyabhicāribhāvas belong only to antagonists, while sthāyibhāvas belong only to divine characters.',
      'A sthāyibhāva acts like a king or steady ocean that endures through a work, while vyabhicāribhāvas are passing waves like envy, doubt, or longing that nourish it.',
      'Sthāyibhāvas are solely cognitive beliefs without any bodily expression, whereas vyabhicāribhāvas are purely muscular.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Bharata compares the sthāyibhāva (such as rati/love, śoka/grief, utsāha/vigor) to a sovereign surrounded by attendants: the thirty-three vyabhicāribhāvas (anxiety, joy, jealousy, fatigue, etc.) rise and subside around the durable mood, intensifying rather than replacing it.',
    teachingTakeaway:
      'Only a sthāyibhāva can mature into a full rasa; transitory emotions serve as its shifting weather.',
    distractorAnalysis: {
      0: {
        trapName: 'Inverting Hierarchy',
        whyTempting: 'Knowing there are 33 vyabhicāribhāvas might make them seem larger or more central than 8 sthāyibhāvas.',
        refutation: 'Numeric plurality indicates accessory variety, not supremacy; the sthāyibhāva is the sovereign core.',
      },
      1: {
        trapName: 'Character-Type Partition',
        whyTempting: 'Sanskrit dramaturgy classifies hero types carefully.',
        refutation: 'Protagonists regularly experience transitory states like doubt, longing, and despair on the way to rasa.',
      },
      3: {
        trapName: 'Cartesian Mind-Body Split',
        whyTempting: 'Distinguishing "durable" from "transitory" can be misread as "mental" vs. "bodily."',
        refutation: 'Both are mental-affective states expressed through gestures and signs; the distinction is structural durability.',
      },
    },
  },
  {
    id: 'aes-q54',
    number: 54,
    tier: 'Basic',
    subfield: SF.RASA_GLOBAL,
    topic: 'The Sahṛdaya (Ideal Spectator)',
    sourceAnchor: 'Ānandavardhana & Abhinavagupta, Dhvanyāloka-Locana',
    stem: 'What does the Sanskrit aesthetic term "sahṛdaya" (literally "of like heart") designate?',
    options: [
      'A rigid censor who enforces Vedic meter and rejects emotional display.',
      'A sympathetically attuned reader or spectator whose purified sensibility resonates effortlessly with poetic suggestion.',
      'A purely naive audience member with zero prior literary or emotional experience.',
      'The stage director responsible for lighting and musical accompaniment.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Abhinavagupta defines the sahṛdaya as one whose "mind-mirror" has been polished through sustained engagement with poetry and life so that they possess heart-attunement (hṛdaya-saṃvāda) and can realize rasa rather than merely parse grammar.',
    teachingTakeaway:
      'Aesthetic meaning in Sanskrit poetics requires an active, cultivated, emotionally resonant partner: the sahṛdaya.',
    distractorAnalysis: {
      0: {
        trapName: 'Grammarian Reduction',
        whyTempting: 'Sanskrit literary criticism includes rigorous technical grammarians.',
        refutation: 'Ānandavardhana explicitly contrasts rigid grammarians and logicians—who miss dhvani—with the sahṛdaya.',
      },
      2: {
        trapName: 'Romanticizing Ignorance',
        whyTempting: 'Spontaneous feeling might sound best preserved in someone completely untrained.',
        refutation: 'Abhinavagupta stresses repeated poetic practice (abhyāsa) to polish the heart-mirror.',
      },
      3: {
        trapName: 'Confusing Sahṛdaya with Sūtradhāra',
        whyTempting: 'Both are central Sanskrit theatrical figures.',
        refutation: 'The sūtradhāra is the stage manager/director; the sahṛdaya is the sensitive connoisseur.',
      },
    },
  },
  {
    id: 'aes-q55',
    number: 55,
    tier: 'Basic',
    subfield: SF.RASA_GLOBAL,
    topic: 'Motoori Norinaga on Mono no Aware',
    sourceAnchor: 'Motoori Norinaga, Poetics of The Tale of Genji',
    stem: 'How does the Edo-period thinker Motoori Norinaga characterize "mono no aware" in relation to literature like The Tale of Genji?',
    options: [
      'As an austere Confucian sermon demanding the suppression of romantic longing.',
      'As a deep, tender sensitivity to the poignant fleetingness and emotional resonance of things.',
      'As a mathematical symmetry governing haiku syllable counts.',
      'As militant patriotic resolve triumphing over grief.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Motoori Norinaga championed mono no aware—being deeply moved by the poignant beauty and impermanence of things—as the true soul of Japanese court literature, deliberately opposing moralizing Buddhist or Neo-Confucian readings of Genji.',
    teachingTakeaway:
      'Mono no aware turns vulnerability before impermanence into a refined aesthetic capacity rather than a moral flaw.',
    distractorAnalysis: {
      0: {
        trapName: 'Confucian Moralization Trap',
        whyTempting: 'Edo scholars often interpreted classics through Confucian didacticism.',
        refutation: 'Norinaga explicitly attacked Confucian moralizing as blind to Genji’s delicate emotional core.',
      },
      2: {
        trapName: 'Formalist Syllabic Reduction',
        whyTempting: 'Japanese poetry is well known for 5-7-5 or 5-7-5-7-7 meter.',
        refutation: 'Mono no aware is an affective responsiveness to things, not a prosodic rule.',
      },
      3: {
        trapName: 'Stoic/Samurai Projection',
        whyTempting: 'Other Edo ideals stressed stoic self-mastery.',
        refutation: 'Norinaga argued that genuinely feeling sorrow or longing ("female-like" softness) is more authentically human than forced stoicism.',
      },
    },
  },
  {
    id: 'aes-q56',
    number: 56,
    tier: 'Basic',
    subfield: SF.RASA_GLOBAL,
    topic: 'Tanizaki & Wabi-Sabi Aesthetics',
    sourceAnchor: 'Jun’ichirō Tanizaki, In Praise of Shadows (1933)',
    stem: 'What aesthetic value does Jun’ichirō Tanizaki defend in In Praise of Shadows against modern Western bright-lighting ideals?',
    options: [
      'Clinical white illumination that strips wooden rooms of all patina and mystery.',
      'Subtle dimness, weathered patina, and half-lit recesses where lacquerware and aged surfaces glow quietly.',
      'Polished chrome and plate glass reflecting noon sunlight.',
      'Monochrome photographic transparency without architectural ornament.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Aligned with the wabi-sabi appreciation of age, imperfection, and quiet depth, Tanizaki argues that traditional Japanese architecture, paper shoji, and gold-flecked lacquerware depend on calibrated shadow and tarnish rather than harsh floodlighting.',
    teachingTakeaway:
      'Where glossy clarity flattens surfaces, shadow and patina invite imaginative depth.',
    distractorAnalysis: {
      0: {
        trapName: 'Reversing the Polemic',
        whyTempting: 'Both bright illumination and shadow are discussed extensively in the essay.',
        refutation: 'Tanizaki critiques clinical illumination as destructive to traditional Japanese aesthetic atmospheres.',
      },
      2: {
        trapName: 'Modernist Glass Confusion',
        whyTempting: 'Tanizaki was writing during 1930s architectural modernism.',
        refutation: 'Chrome and bright glass represent precisely the Westernizing aesthetic he resists.',
      },
      3: {
        trapName: 'Mixing Scruton into Tanizaki',
        whyTempting: 'Light and photography both involve optics.',
        refutation: 'Photographic transparency is Kendall Walton’s term, unrelated to Tanizaki’s architectural essay.',
      },
    },
  },
  {
    id: 'aes-q57',
    number: 57,
    tier: 'Basic',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Plato’s Ion: Inspiration vs. Techne',
    sourceAnchor: 'Plato, Ion, 533d–536d',
    stem: 'In Plato’s dialogue Ion, why does Socrates compare the rhapsode and lyric poet to iron rings suspended from a magnet?',
    options: [
      'To prove that poets possess encyclopedic technical expertise (techne) in chariot-driving and generalship.',
      'To illustrate that genuine poetic utterance flows through divine possession (theia mania) rather than rule-governed craft knowledge.',
      'To argue that visual painting attracts spectators more powerfully than oral recitation.',
      'To claim that audience applause is strictly measurable by physical geometry.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Using the Heraclean stone (magnet) analogy, Socrates argues that the Muse inspires the poet, who transmits enthusiasm to the rhapsode and onward to the audience. Because Ion can recite Homer brilliantly yet fails on other poets, his gift is divine dispensation rather than rational techne.',
    teachingTakeaway:
      'In Plato’s Ion, poetic power is charismatic contagion, not transferable epistemic mastery.',
    distractorAnalysis: {
      0: {
        trapName: 'Adopting Ion’s Refuted Boast',
        whyTempting: 'Ion initially claims Homer makes him an expert in generalship and crafts.',
        refutation: 'Socrates systematically dismantles that claim, showing charioteers and doctors hold those technai.',
      },
      2: {
        trapName: 'Importing Republic X Painting',
        whyTempting: 'Republic X pairs poets with painters.',
        refutation: 'Ion’s magnet analogy tracks inspiration along the chain Muse -> poet -> rhapsode -> listener, not visual painting.',
      },
      3: {
        trapName: 'Physicalizing the Metaphor',
        whyTempting: 'A magnet is a physical object.',
        refutation: 'The magnet illustrates non-rational psychic transmission, not geometric measurement.',
      },
    },
  },
  {
    id: 'aes-q58',
    number: 58,
    tier: 'Basic',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Plato’s Philebus on Pure Geometric Beauty',
    sourceAnchor: 'Plato, Philebus, 51b–d',
    stem: 'How does Socrates in Plato’s Philebus characterize "pure" beauty of simple shapes, straight lines, and clear musical tones?',
    options: [
      'As entirely deceptive illusions that can never bring unmixed pleasure.',
      'As inherently and eternally beautiful in themselves, free of prior painful lack or craving.',
      'As inferior to tragic lamentation because pure forms lack narrative suspense.',
      'As purely subjective whims that vary arbitrarily with bodily hunger.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike Plato’s suspicion of tragic imitation in the Republic, Philebus 51b–d praises the beauty of circles, straight lines, pure colors, and clear single notes as intrinsically beautiful—yielding unmixed pleasures independent of painful appetite or relative comparison.',
    teachingTakeaway:
      'Plato is not blanketly anti-aesthetic: Philebus lays an early cornerstone for geometric and formalist purity.',
    distractorAnalysis: {
      0: {
        trapName: 'Overgeneralizing Republic X',
        whyTempting: 'Students often assume Plato rejects every sensible beauty everywhere.',
        refutation: 'Philebus explicitly carves out non-mimetic geometric and acoustic purities as blameless pleasures.',
      },
      2: {
        trapName: 'Tragic Bias',
        whyTempting: 'Tragedy involves mixed pleasure-pain.',
        refutation: 'Plato ranks unmixed pleasures of pure form above mixed pleasures like scratching an itch or weeping at tragedy.',
      },
      3: {
        trapName: 'Appetitive Collapse',
        whyTempting: 'Philebus investigates pleasure broadly, including bodily desire.',
        refutation: 'Pure geometric beauty is precisely Socrates’ counterexample to pleasures rooted in bodily lack.',
      },
    },
  },
  {
    id: 'aes-q59',
    number: 59,
    tier: 'Basic',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Aristotle’s Concept of Hamartia',
    sourceAnchor: 'Aristotle, Poetics, Ch. 13 (1453a)',
    stem: 'In Chapter 13 of Aristotle’s Poetics, what does "hamartia" signify in the downfall of the best kind of tragic protagonist?',
    options: [
      'Pure, calculated moral wickedness that makes the hero deserve torment.',
      'A grave error of judgment or tragic misstep—often rooted in ignorance—rather than sheer villainy.',
      'Supernatural possession that absolves every character of agency.',
      'A purely verbal slip of grammar during the chorus’s opening ode.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Aristotle insists the finest tragic protagonist is neither faultlessly saintly (whose ruin merely shocks) nor wicked (whose ruin feels merely just), but an admired yet flawed person undone by a consequential error or miscalculation (hamartia), such as Oedipus acting in ignorance.',
    teachingTakeaway:
      'Hamartia is tragic misjudgment, not Victorian "sinful character flaw" or sheer evil.',
    distractorAnalysis: {
      0: {
        trapName: 'Moralizing Villainy',
        whyTempting: 'Later moralistic translations rendered hamartia as "sin" or "vice."',
        refutation: 'Aristotle explicitly disqualifies utterly depraved protagonists because their fall cannot arouse pity.',
      },
      2: {
        trapName: 'Fatalistic Erasure of Agency',
        whyTempting: 'Greek tragedies involve prophecies and gods.',
        refutation: 'Hamartia links disaster intelligibly to human choice and ignorance within causal probability.',
      },
      3: {
        trapName: 'Over-literal Linguistic Reading',
        whyTempting: 'Hamartia means "missing the mark" in archery.',
        refutation: 'In Poetics 13 it applies to fateful action and plot reversal, not choral grammar.',
      },
    },
  },
  {
    id: 'aes-q60',
    number: 60,
    tier: 'Basic',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Peripeteia & Anagnōrisis in Complex Plots',
    sourceAnchor: 'Aristotle, Poetics, Ch. 10–11',
    stem: 'Why does Aristotle prize a tragic plot where "peripeteia" (reversal) and "anagnōrisis" (recognition) coincide, as in Sophocles’s Oedipus Tyrannus?',
    options: [
      'Because coincidence and divine intervention replace causal necessity.',
      'Because the hero’s attempt to secure a good outcome directly triggers truth-discovery and catastrophe by probable necessity.',
      'Because the chorus interrupts the dialogue to explain the moral lesson directly.',
      'Because simple episodic plots prevent audiences from feeling fear.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Poetics Ch. 11, Aristotle hails Oedipus because the messenger’s effort to reassure Oedipus simultaneously reveals his parentage (anagnōrisis) and flips his fortune into ruin (peripeteia), maximizing tragic wonder without arbitrary coincidence.',
    teachingTakeaway:
      'Complex tragic plot locks discovery and reversal into a single causal hinge.',
    distractorAnalysis: {
      0: {
        trapName: 'Deus ex Machina Confusion',
        whyTempting: 'Surprising twists often look like external coincidence.',
        refutation: 'Aristotle criticizes episodic plots and mechanical stage gods; complex plots derive reversal from prior events.',
      },
      2: {
        trapName: 'Didactic Chorus Error',
        whyTempting: 'The chorus comments on tragic action.',
        refutation: 'Peripeteia and anagnōrisis are structural turns within the action (praxis), not choral lectures.',
      },
      3: {
        trapName: 'Inverting Simple vs. Complex',
        whyTempting: 'Both plot types appear in Ch. 10.',
        refutation: 'Aristotle rates episodic plots worst and complex plots uniting recognition and reversal best.',
      },
    },
  },
  {
    id: 'aes-q61',
    number: 61,
    tier: 'Basic',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Horace’s Utile Dulci',
    sourceAnchor: 'Horace, Ars Poetica, ll. 333–344',
    stem: 'What twin aim of poetry does Horace famously synthesize in the Ars Poetica ("aut prodesse volunt aut delectare poetae")?',
    options: [
      'To reject both civic instruction and pleasure in favor of pure esoteric form.',
      'To combine delight/pleasure (dulce) with moral and practical instruction (utile).',
      'To eliminate meter so prose history supersedes epic verse.',
      'To subordinate visual painting strictly below instrumental music.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Horace writes that poets aim either to benefit (prodesse/utile) or to please (delectare/dulce), and that the poet who wins every vote blends the useful with the sweet—charming and instructing the reader together.',
    teachingTakeaway:
      'Horatian classicism rejects the false dilemma between aesthetic pleasure and educational value.',
    distractorAnalysis: {
      0: {
        trapName: 'Retrojecting Aestheticism',
        whyTempting: 'Modern "art for art’s sake" separates beauty from instruction.',
        refutation: 'Horace predates autonomism and explicitly pairs pleasure with civic benefit.',
      },
      2: {
        trapName: 'Prose-Over-Verse Inversion',
        whyTempting: 'Horace discusses genre decorum extensively.',
        refutation: 'Ars Poetica is itself a verse treatise defending metrical craft and decorum.',
      },
      3: {
        trapName: 'Ut Pictura Poesis Distortion',
        whyTempting: 'Horace also coined "ut pictura poesis" ("as is painting, so is poetry").',
        refutation: 'Horace draws a productive analogy between painting and poetry rather than subordinating painting to music.',
      },
    },
  },
  {
    id: 'aes-q62',
    number: 62,
    tier: 'Basic',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Plotinus’s Anti-Symmetry Argument',
    sourceAnchor: 'Plotinus, Enneads I.6.1',
    stem: 'Why does Plotinus reject the Stoic-classical definition of beauty solely as "symmetry of parts with agreeable color"?',
    options: [
      'Because symmetry cannot explain why simple, undivided phenomena—such as sunlight, lightning, gold, or moral virtue—are beautiful.',
      'Because symmetric objects are universally ugly and evoke disgust.',
      'Because color perception belongs exclusively to animals rather than humans.',
      'Because geometric proportion only exists in tragic drama, never in architecture.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Enneads I.6.1, Plotinus argues that if beauty required composite parts in mutual proportion, nothing simple—a single color, sunlight, a flash of lightning, or an undivided virtue—could be beautiful, and a symmetrical corpse or vicious face could falsely count as beautiful.',
    teachingTakeaway:
      'Plotinus shifts beauty from external part-to-part geometry to inner unifying radiance (participation in Form).',
    distractorAnalysis: {
      1: {
        trapName: 'Overstating the Rejection',
        whyTempting: 'Critiquing a sufficient condition sounds like total condemnation.',
        refutation: 'Plotinus admits composite things can show proportion, but denies symmetry is beauty’s essence.',
      },
      2: {
        trapName: 'Sensory Denial',
        whyTempting: 'Neoplatonism elevates the intelligible above the sensible.',
        refutation: 'Plotinus uses visible light and gold precisely to prove sensible simples already exhibit beauty.',
      },
      3: {
        trapName: 'Genre Displacement',
        whyTempting: 'Aristotle applied proportion/magnitude to tragic plot.',
        refutation: 'Plotinus specifically addresses Stoic visual aesthetics of bodily parts and architectural proportion.',
      },
    },
  },
  {
    id: 'aes-q63',
    number: 63,
    tier: 'Basic',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Baumgarten’s Cognitio Sensitiva',
    sourceAnchor: 'Alexander Baumgarten, Aesthetica (1750), §1',
    stem: 'When Alexander Baumgarten coined the modern discipline "aesthetics" in 1750, how did he define its domain?',
    options: [
      'As a branch of moral theology forbidding sensory pleasure.',
      'As the science of sensitive cognition (cognitio sensitiva)—the perfection of sensory perception parallel to rational logic.',
      'As the institutional sociology of eighteenth-century art auctions.',
      'As the purely mechanical acoustics of string vibration.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing from Greek aisthēsis (sense perception), Baumgarten defined aesthetics in Aesthetica §1 as the "science of sensitive cognition" (scientia cognitionis sensitivae)—an analogue to reason dedicated to the rich, clear-but-confused perfection of sensory appearance (beauty).',
    teachingTakeaway:
      'Before narrowing to "philosophy of art," aesthetics began as the epistemology of rich sensory knowing.',
    distractorAnalysis: {
      0: {
        trapName: 'Ascetic Inversion',
        whyTempting: 'Leibnizian-Wolffian rationalism ranked intellect above sense.',
        refutation: 'Baumgarten elevated sensory cognition as having its own distinct perfection rather than forbidding it.',
      },
      2: {
        trapName: 'Anachronistic Sociology',
        whyTempting: 'Art markets existed in 18th-century Europe.',
        refutation: 'Institutional art theory is a 20th-century development (Danto, Dickie), not Baumgarten’s epistemological project.',
      },
      3: {
        trapName: 'Narrowing to Physics',
        whyTempting: 'Perception studies often intersect acoustics.',
        refutation: 'Baumgarten covers poetry, rhetoric, and sensory representation broadly as lower-faculty cognition.',
      },
    },
  },
  {
    id: 'aes-q64',
    number: 64,
    tier: 'Basic',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Burke on Delight vs. Positive Pleasure',
    sourceAnchor: 'Edmund Burke, A Philosophical Enquiry (1757), Part I, §IV',
    stem: 'In Edmund Burke’s Enquiry, how does "delight" (associated with the sublime) differ from "positive pleasure"?',
    options: [
      'Delight is the intense relief felt when pain or mortal danger is held at a safe distance, whereas positive pleasure arises independently of prior pain.',
      'Delight belongs strictly to culinary sweetness, while positive pleasure belongs strictly to tragic terror.',
      'Delight requires conceptual mathematical proof, while positive pleasure is purely instinctive.',
      'Delight and positive pleasure are identical synonyms in Burke’s vocabulary.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Burke strictly distinguishes positive pleasure (which does not depend on removing distress) from "delight"—the distinctive sensation accompanying the diminution or suspended threat of pain and terror, which grounds our attraction to the sublime.',
    teachingTakeaway:
      'Burkean sublime delight is not mild beauty; it is terror safely buffered from destroying us.',
    distractorAnalysis: {
      1: {
        trapName: 'Swapping the Categories',
        whyTempting: 'Both terms name rewarding affective states.',
        refutation: 'Sweetness and smooth beauty yield positive pleasure; terror at safe remove yields sublime delight.',
      },
      2: {
        trapName: 'Rationalizing Burke’s Empiricism',
        whyTempting: 'Kant later treats the Mathematical Sublime.',
        refutation: 'Burke is an empiricist physiological theorist; neither delight nor pleasure rests on conceptual proof.',
      },
      3: {
        trapName: 'Ignoring Technical Terminology',
        whyTempting: 'In everyday English "delight" and "pleasure" look interchangeable.',
        refutation: 'Burke devotes Part I §IV explicitly to separating the two as technical terms.',
      },
    },
  },
  {
    id: 'aes-q65',
    number: 65,
    tier: 'Basic',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Burke’s Contrast of Beautiful and Sublime Qualities',
    sourceAnchor: 'Edmund Burke, A Philosophical Enquiry (1757), Part III, §XXVII',
    stem: 'Which pairing accurately reflects Edmund Burke’s empirical contrast between the Beautiful and the Sublime?',
    options: [
      'Beauty is small, smooth, delicate, and linked to social affection; the Sublime is vast, rugged, obscure, and linked to self-preservation.',
      'Beauty is terrifying, jagged, and pitch-black; the Sublime is miniature, pastel, and soothing.',
      'Beauty requires human artifice exclusively; the Sublime can occur only inside museum galleries.',
      'Beauty appeals purely to pure intellect without nerves; the Sublime appeals purely to linguistic grammar.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Part III §XXVII, Burke summarizes beauty’s sensory marks—comparative smallness, smoothness, gradual variation, delicacy, and mild bright colors—rooting them in the social passions, against the sublime’s vastness, obscurity, power, and ruggedness rooted in self-preservation.',
    teachingTakeaway:
      'Burke splits aesthetics along two physiological drives: social love (beauty) versus survival-facing awe (sublime).',
    distractorAnalysis: {
      1: {
        trapName: 'Polarity Reversal',
        whyTempting: 'Recalls the features cleanly but swaps the labels.',
        refutation: 'Small, smooth, and pastel-delicate describe Burke’s Beautiful, whereas terrifying obscurity describes his Sublime.',
      },
      2: {
        trapName: 'Gallery Exclusion Error',
        whyTempting: 'Modern aesthetics often centers galleries.',
        refutation: 'Burke draws most sublime examples—storms, oceans, precipices—from raw nature and Miltonic poetry.',
      },
      3: {
        trapName: 'Intellectualist Distortion',
        whyTempting: 'Eighteenth-century philosophy discusses reason vs. sense.',
        refutation: 'Burke famously links both beauty (relaxing bodily fibers) and sublimity (tensing fibers) to nervous physiology.',
      },
    },
  },
  {
    id: 'aes-q66',
    number: 66,
    tier: 'Basic',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Kant’s Second Moment: Subjective Universality',
    sourceAnchor: 'Immanuel Kant, Critique of the Power of Judgment, §§6–9',
    stem: 'In the Second Moment of Kant’s Analytic of the Beautiful, what distinguishes a judgment of taste from a purely private judgment of the Agreeable ("I like canary wine")?',
    options: [
      'Taste relies on a strict logical syllogism proving that an object satisfies a concept.',
      'Taste demands universal agreement from all judges ("this rose is beautiful") even though it is grounded in feeling rather than a concept.',
      'Taste merely averages consumer preferences through empirical polling.',
      'Taste applies only to moral duties rather than perceptible forms.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because a pure judgment of taste is disinterested—free of private appetite—the subject recognizes no private inclination behind the liking and thus speaks with a "universal voice," imputing the same pleasure to everyone without subsumming the object under a determinate concept.',
    teachingTakeaway:
      'Kant’s paradox in the Second Moment: universal normative claim without conceptual proof.',
    distractorAnalysis: {
      0: {
        trapName: 'Rationalist Concept Rule',
        whyTempting: 'Universal validity usually requires objective concepts in Kant’s epistemology.',
        refutation: 'Kant defines the Beautiful as what pleases universally *without a concept*, separating taste from logical cognition.',
      },
      2: {
        trapName: 'Sociological Averaging',
        whyTempting: 'In §7 Kant notes people tolerate private disagreement over wine.',
        refutation: 'Imputing agreement is a normative demand ("ought"), not an empirical prediction of majority votes.',
      },
      3: {
        trapName: 'Moral Collapse',
        whyTempting: 'Moral imperatives also demand universal assent.',
        refutation: 'The Good pleases through a concept of reason and interest; beauty pleases without concept or interest.',
      },
    },
  },
  {
    id: 'aes-q67',
    number: 67,
    tier: 'Basic',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Kant’s Third Moment: Purposiveness Without a Purpose',
    sourceAnchor: 'Immanuel Kant, Critique of the Power of Judgment, §§10–17',
    stem: 'What does Kant mean in the Third Moment by calling beauty "the form of purposiveness of an object, insofar as it is perceived in it without representation of an end (purpose)"?',
    options: [
      'Beautiful objects look completely chaotic and randomly assembled.',
      'The object’s sensory design looks as if purposefully organized for harmonious human cognition, yet without serving any external utility or determinate concept.',
      'Beautiful objects must always perform a practical household function efficiently.',
      'Artists never intentionally design artworks.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Purposiveness without a purpose (Zweckmäßigkeit ohne Zweck) means an object’s formal arrangement fits our cognitive powers (imagination and understanding) as though designed for their free play, yet without any specific concept of what the object is for or ought to be.',
    teachingTakeaway:
      'Look for "design-like harmony minus utility or blueprint": that is Kant’s Third Moment.',
    distractorAnalysis: {
      0: {
        trapName: 'Missing the Form of Purposiveness',
        whyTempting: '"Without a purpose" sounds like disorder or randomness.',
        refutation: 'Kant keeps purposiveness of *form*—internal coherence suited to cognition—while dropping external ends.',
      },
      2: {
        trapName: 'Functionalist Reduction',
        whyTempting: 'Utility often feels "purposive."',
        refutation: 'Practical utility is external purposiveness (the useful), which Kant contrasts with free beauty.',
      },
      3: {
        trapName: 'Biographical Denial',
        whyTempting: 'Conflates artistic intention with the object’s formal purposiveness.',
        refutation: 'Kant addresses how the object appears in aesthetic reflection, not whether a human artist had plans.',
      },
    },
  },
  {
    id: 'aes-q68',
    number: 68,
    tier: 'Basic',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Edward Bullough on Psychical Distance',
    sourceAnchor: 'Edward Bullough, "‘Psychical Distance’ as a Factor in Art and an Aesthetic Principle" (1912)',
    stem: 'In Edward Bullough’s famous fog-at-sea example, what happens when "psychical distance" drops too close ("under-distancing") versus stretches too far ("over-distancing")?',
    options: [
      'Under-distancing plunges the spectator into practical panic or crude literalism; over-distancing leaves the experience dry, remote, and lifeless.',
      'Under-distancing improves artistic appreciation maximally; over-distancing reveals moral truth.',
      'Both extremes produce identical mystical enlightenment.',
      'Under-distancing applies solely to landscape architecture; over-distancing applies solely to opera.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bullough’s "antinomy of distance" urges "the utmost decrease of Distance without its disappearance": too little distance (a jealous husband watching Othello as real) collapses art into raw life-anxiety, while too much distance renders the work cold, improbable, or academic.',
    teachingTakeaway:
      'Aesthetic framing requires an optimal sweet spot—engaged enough to feel deeply, distanced enough to bracket practical panic.',
    distractorAnalysis: {
      1: {
        trapName: 'Zero-Distance Bias',
        whyTempting: 'Immersive realism makes minimal distance look desirable.',
        refutation: 'Zero distance at sea leaves you terrified of shipwreck, incapable of appreciating the fog’s eerie veil.',
      },
      2: {
        trapName: 'Collapsing the Antinomy',
        whyTempting: 'Both are errors of calibration.',
        refutation: 'Under-distancing is hyper-personal/practical; over-distancing is coldly detached.',
      },
      3: {
        trapName: 'Arbitrary Medium Split',
        whyTempting: 'Bullough discusses drama, painting, and nature.',
        refutation: 'Distance is a psychological stance applicable across every art and natural scene.',
      },
    },
  },
  {
    id: 'aes-q69',
    number: 69,
    tier: 'Basic',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Hanslick on Tonally Moving Forms',
    sourceAnchor: 'Eduard Hanslick, On the Musically Beautiful (1854), Ch. 1–3',
    stem: 'What central claim defines Eduard Hanslick’s musical formalism in On the Musically Beautiful?',
    options: [
      'Absolute instrumental music has no content beyond "tonally moving forms" (tönend bewegte Formen) and cannot represent determinate emotions.',
      'Pure instrumental music achieves value only when paired with an operatic libretto explaining its story.',
      'Music’s sole legitimate function is to arouse biographical sadness in listeners.',
      'Melody and counterpoint are subordinate to moral theology.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Attacking mid-19th-century "aesthetics of feeling," Hanslick insists that music lacks the conceptual apparatus to depict specific emotions like love or anger; its beauty is specifically musical—self-contained patterns of rhythm, harmony, and tonally moving form.',
    teachingTakeaway:
      'Hanslick’s slogan—"tonally moving forms"—grounds musical formalism against emotion-representation.',
    distractorAnalysis: {
      1: {
        trapName: 'Wagnerian Inversion',
        whyTempting: 'Wagner’s program-music aesthetics dominated Hanslick’s era.',
        refutation: 'Hanslick was Wagner’s chief formalist critic, championing pure instrumental music over programmatic drama.',
      },
      2: {
        trapName: 'Affective Arousal Trap',
        whyTempting: 'Listeners do feel moved by music.',
        refutation: 'Hanslick treats felt listener emotion as a secondary psychological effect, not the aesthetic content of the work.',
      },
      3: {
        trapName: 'Didactic Reduction',
        whyTempting: 'Ancient thinkers linked musical modes to moral character.',
        refutation: 'Hanslick defends musical autonomy independent of moral or religious doctrine.',
      },
    },
  },
  {
    id: 'aes-q70',
    number: 70,
    tier: 'Basic',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Tolstoy’s Infection Theory of Art',
    sourceAnchor: 'Leo Tolstoy, What Is Art? (1897), Ch. 5 & Ch. 15–16',
    stem: 'According to Leo Tolstoy’s What Is Art?, what makes an activity genuinely "art" (regardless of its high or low institutional prestige)?',
    options: [
      'Its adherence to elite academic rules of beauty and disinterested contemplation.',
      'The artist’s deliberate transmission of a sincerely experienced feeling so that audiences are "infected" and united with the artist and one another.',
      'Its commercial market success in Parisian salons.',
      'Its total independence from human emotion and shared moral consciousness.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Tolstoy defines art as human communication of feeling: an artist evokes a genuinely lived emotion through lines, colors, sounds, or words, "infecting" receivers so they share that exact feeling—while reserving highest greatness for art transmitting feelings aligned with universal human brotherhood.',
    teachingTakeaway:
      'Tolstoy pairs an egalitarian expressionism ("infection" by sincere feeling) with a strict moral-religious standard of greatness.',
    distractorAnalysis: {
      0: {
        trapName: 'Confusing Tolstoy with Kant/Bell',
        whyTempting: 'Tolstoy discusses beauty theories at length in early chapters.',
        refutation: 'Tolstoy explicitly rejects "beauty" and elite taste as decadent upper-class idols.',
      },
      2: {
        trapName: 'Salon Prestige Trap',
        whyTempting: 'Tolstoy surveys fashionable European art.',
        refutation: 'He condemns salon art—and even late Beethoven and Wagner—as counterfeit elitist imitation.',
      },
      3: {
        trapName: 'Formalist Misattribution',
        whyTempting: 'Both Hanslick and Tolstoy wrote 19th-century manifestos.',
        refutation: 'Tolstoy stands diametrically opposed to formalist autonomy: art without emotional contagion is failed craft.',
      },
    },
  },
  {
    id: 'aes-q71',
    number: 71,
    tier: 'Basic',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Collingwood’s Amusement Art vs. Art Proper',
    sourceAnchor: 'R. G. Collingwood, The Principles of Art (1938), Ch. 4–6',
    stem: 'In R. G. Collingwood’s Principles of Art, why does "amusement art" (such as a thrilling murder mystery written to scare and entertain) fail to qualify as "art proper"?',
    options: [
      'Because amusement art uses words or music rather than stone sculpture.',
      'Because amusement art operates as a craft aimed at stimulating and discharging a pre-planned emotion inside the amusement frame rather than exploratively clarifying an initially vague feeling.',
      'Because amusement art is always morally wicked and illegal.',
      'Because Collingwood believes only silent meditation counts as art.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Collingwood classifies both magical art (arousing emotion for practical life) and amusement art (arousing emotion merely to enjoy the thrill inside make-believe) as means-end crafts ("false art"). Art proper is an open-ended imaginative clarification of emotion through expression.',
    teachingTakeaway:
      'Arousing a predetermined thrill = craft/amusement; discovering what you feel by articulating it = art proper.',
    distractorAnalysis: {
      0: {
        trapName: 'Medium Exclusion Error',
        whyTempting: 'Different arts appear across Collingwood’s book.',
        refutation: 'Literature and music can certainly be art proper; the boundary is functional (craft vs. clarification), not medium-based.',
      },
      2: {
        trapName: 'Tolstoyan Moralizing Confusion',
        whyTempting: 'Tolstoy condemned elite entertainment morally.',
        refutation: 'Collingwood grants amusement art can be pleasant and harmless; it simply isn’t art proper (unless an imbalance turns escapist).',
      },
      3: {
        trapName: 'Solipsistic Misreading',
        whyTempting: 'Collingwood emphasizes imaginative creation in the artist’s mind.',
        refutation: 'Expression for Collingwood relies on public sensuous language/gesture and collaboration with audience.',
      },
    },
  },
  {
    id: 'aes-q72',
    number: 72,
    tier: 'Basic',
    subfield: SF.FORM_EXPRESSION,
    topic: 'John Dewey on "An Experience"',
    sourceAnchor: 'John Dewey, Art as Experience (1934), Ch. 1–3',
    stem: 'Why does John Dewey attack the "museum conception of art" and analyze aesthetics through the concept of "an experience"?',
    options: [
      'To relocate art inside a continuous rhythmic arc of live creature-environment interaction that reaches a fulfilling consummation, rather than isolating artworks on museum pedestals.',
      'To abolish all paintings and orchestras in favor of industrial factory assembly lines.',
      'To prove that aesthetic experience is totally disconnected from bodily hunger, perception, and emotion.',
      'To argue that fragmentary, distracted boredom is the highest aesthetic state.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Art as Experience, Dewey contrasts routine fragmented drift ("humdrum" or "anaesthetic" experience) with "an experience"—a unified episode (a decisive meal, storm, conversation, or painting) whose parts build cumulatively toward integral fulfillment. Museum pedestals sever art from everyday vitality.',
    teachingTakeaway:
      'Dewey bridges life and museum: "art" names the heightened, unified consummation already nascent in lived experience.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Art Caricature',
        whyTempting: 'Critiquing museums sounds anti-gallery.',
        refutation: 'Dewey loves paintings and symphonies; he opposes only segregating them from organic life.',
      },
      2: {
        trapName: 'Disembodied Kantian Projection',
        whyTempting: 'Traditional aesthetics stresses disinterested detachment.',
        refutation: 'Dewey explicitly builds aesthetics out of biological rhythm, effort, resistance, and fulfillment.',
      },
      3: {
        trapName: 'Confusing Aesthetic with Anaesthetic',
        whyTempting: 'Dewey contrasts both terms directly in Chapter 3.',
        refutation: 'Loose, slack distraction is Dewey’s definition of the *anaesthetic*, the exact opposite of "an experience."',
      },
    },
  },
  {
    id: 'aes-q73',
    number: 73,
    tier: 'Basic',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Clive Bell on Descriptive Painting vs. Significant Form',
    sourceAnchor: 'Clive Bell, Art (1914), Part I',
    stem: 'Why does Clive Bell downgrade Victorian "descriptive painting" (such as Frith’s Paddington Station) as not genuine visual art in his strict sense?',
    options: [
      'Because such works convey narrative information and everyday human drama rather than moving us through pure relations of lines and colors (significant form).',
      'Because Victorian canvases were painted too carefully to survive archival storage.',
      'Because narrative illustration lacks moral instruction for working-class viewers.',
      'Because Bell holds that only abstract music—never painting—can achieve significant form.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bell argues that using line and color merely as signs to convey historical anecdotes, psychological drama, or photographic likeness produces "descriptive painting" evoking ordinary life emotions, whereas authentic visual art (like Cézanne or Byzantine mosaics) uses line and color strictly for significant form.',
    teachingTakeaway:
      'Bell’s dividing line: illustrations borrow life-interest; genuine art triggers pure formal aesthetic emotion.',
    distractorAnalysis: {
      1: {
        trapName: 'Material Conservation Error',
        whyTempting: 'Paintings are physical objects.',
        refutation: 'Bell’s objection is conceptual and aesthetic, not technical craft conservation.',
      },
      2: {
        trapName: 'Moralizing Misattribution',
        whyTempting: 'Victorian critics like Ruskin tied art to moral truth.',
        refutation: 'Bell is an anti-moralist Bloomsbury formalist rejecting narrative and didactic content alike.',
      },
      3: {
        trapName: 'Medium Exclusion Error',
        whyTempting: 'Formalism fits instrumental music naturally.',
        refutation: 'Bell’s primary focus in Art (1914) is specifically visual painting and Post-Impressionism.',
      },
    },
  },
  {
    id: 'aes-q74',
    number: 74,
    tier: 'Basic',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Morris Weitz’s Anti-Essentialist Challenge',
    sourceAnchor: 'Morris Weitz, "The Role of Theory in Aesthetics" (1956)',
    stem: 'Drawing on Wittgenstein’s notion of "family resemblance," what conclusion does Morris Weitz draw about traditional philosophical attempts to define "art"?',
    options: [
      'Art is an "open concept" lacking necessary and sufficient conditions, because artistic creativity constantly stretches boundaries and invents unprecedented forms.',
      'Art can be exhaustively defined by the single necessary and sufficient property of mimesis.',
      'Every existing artwork is literally created by one biological family.',
      'Philosophers should ban new avant-garde experiments so definitions remain fixed.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Weitz argues in 1956 that "art," like Wittgenstein’s "game," is an open concept whose application conditions must stay expandable to welcome unforeseeable innovations; real definitions falsely close an inherently creative concept, functioning instead as disguised honorific recommendations.',
    teachingTakeaway:
      'Weitz turned aesthetics away from essence-hunting until Danto and Dickie countered with non-exhibited relational definitions.',
    distractorAnalysis: {
      1: {
        trapName: 'Returning to Essentialism',
        whyTempting: 'Mimesis was the oldest proposed essence.',
        refutation: 'Weitz specifically uses mimesis, formalism, and expressionism as failed closed theories.',
      },
      2: {
        trapName: 'Literalizing "Family Resemblance"',
        whyTempting: 'Wittgenstein’s metaphor uses "family."',
        refutation: '"Family resemblance" means overlapping networks of similarities without one shared core, not biological kinship.',
      },
      3: {
        trapName: 'Prescriptive Reversal',
        whyTempting: 'Weitz discusses honorific/evaluative uses of "art."',
        refutation: 'Weitz celebrates open innovation rather than restricting avant-garde practice.',
      },
    },
  },
  {
    id: 'aes-q75',
    number: 75,
    tier: 'Basic',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Shift in Dickie’s Institutional Theory (1974 vs. 1984)',
    sourceAnchor: 'George Dickie, Art and the Aesthetic (1974) vs. The Art Circle (1984)',
    stem: 'Why did George Dickie revise his 1974 "conferral of status" definition of art into the interlocking network model of The Art Circle (1984)?',
    options: [
      'Critics showed that "conferring status" sounded like an overly formal ceremonial decree that left non-institutional "first art" and solitary creation unexplained.',
      'Dickie converted to Clive Bell’s pure formalism and abandoned social context altogether.',
      'Dickie decided that artworks must always be financially profitable.',
      'Critics proved that photography cannot count as an artifact.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In 1974 Dickie spoke of an agent "conferring the status of candidate for appreciation" on an artifact—an idiom evoking formal legal christening. In 1984 (The Art Circle), he replaced status-conferral with an un-ceremonial relational network where an artist creates an artifact of a kind to be presented to an artworld public.',
    teachingTakeaway:
      '1974 = formal "status conferral"; 1984 = informal, explicitly circular institutional role-system.',
    distractorAnalysis: {
      1: {
        trapName: 'Formalist Conversion Myth',
        whyTempting: 'Many theorists shift camps over a decade.',
        refutation: 'Dickie remained staunchly institutionalist; he refined social-relational mechanics rather than turning formalist.',
      },
      2: {
        trapName: 'Market Reduction',
        whyTempting: '"Artworld" is often misread commercially.',
        refutation: 'Financial profit plays no definitional role in either 1974 or 1984.',
      },
      3: {
        trapName: 'Medium-Specific Distractor',
        whyTempting: 'Artifactuality was debated around ready-mades and driftwood.',
        refutation: 'The key shift between 1974 and 1984 was dropping "conferral of status," not disqualifying photography.',
      },
    },
  },
  {
    id: 'aes-q76',
    number: 76,
    tier: 'Basic',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Goodman on Forgery and Present Aesthetic Difference',
    sourceAnchor: 'Nelson Goodman, Languages of Art (1968), Ch. 3 ("Art and Authenticity")',
    stem: 'How does Nelson Goodman argue against critics who say a visually indistinguishable forgery of a Rembrandt painting must have the exact same aesthetic value right now?',
    options: [
      'Knowing a canvas is a forgery alters how one looks and establishes a perceptual difference I may learn to detect tomorrow, so present provenance shapes my aesthetic visual practice.',
      'Every forgery immediately changes chemical color the instant a critic doubts it.',
      'Paintings are allographic works like symphonies, so copying a Rembrandt creates another genuine instance.',
      'Aesthetic value depends exclusively on the price paid at auction.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Languages of Art Ch. 3, Goodman argues that even if I cannot tell the original Lucretia from a forgery today, the fact that I *might* train my eye to discern them—and that knowing the difference guides how I scan brushstroke, contrast, and technique—makes authenticity aesthetically relevant here and now.',
    teachingTakeaway:
      'In autographic art, "cannot tell them apart right now" does not mean "aesthetically identical."',
    distractorAnalysis: {
      1: {
        trapName: 'Magical Physicalism',
        whyTempting: 'Makes physical difference easy to picture.',
        refutation: 'Goodman assumes the two canvases stay visually indistinguishable to the untrained naked eye at t0.',
      },
      2: {
        trapName: 'Autographic/Allographic Inversion',
        whyTempting: 'Goodman does argue exact copies of scores count as genuine instances.',
        refutation: 'Painting is *autographic* precisely because history of production matters and exact copying yields a fake, not a valid instance.',
      },
      3: {
        trapName: 'Economic Cynicism',
        whyTempting: 'Forgeries shatter market prices.',
        refutation: 'Goodman gives an epistemological-perceptual argument about learning to see, not a financial one.',
      },
    },
  },
  {
    id: 'aes-q77',
    number: 77,
    tier: 'Basic',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Wollheim’s Critique of the Physical-Object Hypothesis',
    sourceAnchor: 'Richard Wollheim, Art and Its Objects (1980), §§1–19',
    stem: 'Why does Richard Wollheim reject the blanket claim that all artworks are identical to physical objects?',
    options: [
      'Because works like novels and musical compositions are not identifiable with any single physical copy or performance without absurd consequences.',
      'Because paintings and marble sculptures are pure hallucinations with no physical canvas or stone.',
      'Because only digital NFTs exist aesthetically.',
      'Because physical properties never matter to visual appreciation.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Wollheim points out that Ulysses or Beethoven’s Fifth cannot be a single paper copy or concert performance (destroying one copy does not destroy Ulysses, and no copy has all its attributes, e.g., weight vs. rhythm); he distinguishes singular physical arts from type-token arts.',
    teachingTakeaway:
      'Burning one printed copy doesn’t burn Hamlet—proof that not all artworks are concrete physical particulars.',
    distractorAnalysis: {
      1: {
        trapName: 'Collingwood/Croce Idealist Trap',
        whyTempting: 'Idealists really did treat artworks as purely mental objects.',
        refutation: 'Wollheim also critiques idealist mentalism, holding that paintings and sculptures involve concrete physical particulars.',
      },
      2: {
        trapName: 'Anachronistic Tech Projection',
        whyTempting: 'Digital media highlight non-material tokens.',
        refutation: 'Wollheim’s examples are classical literature, symphonies, engravings, and paintings.',
      },
      3: {
        trapName: 'Dualist Separation',
        whyTempting: 'Separating type from token can look anti-material.',
        refutation: 'Even for paintings, Wollheim insists physical pigment and surface are central to "twofold" seeing-in.',
      },
    },
  },
  {
    id: 'aes-q78',
    number: 78,
    tier: 'Basic',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Scruton on Causal vs. Intentional Representation in Photography',
    sourceAnchor: 'Roger Scruton, "Photography and Representation" (1981)',
    stem: 'Why does Roger Scruton argue that an "ideal photograph" cannot be a genuine representational artwork in the way a painting is?',
    options: [
      'Because the ideal photograph stands in a purely causal relation to its subject rather than expressing an intentional thought about it through every depicted detail.',
      'Because cameras use glass lenses, which were invented after the Renaissance.',
      'Because photographs are always black-and-white and therefore lack color symbolism.',
      'Because paintings cannot depict real historical people.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Scruton contrasts painting—an intentional relation where every line manifests how the artist sees and thinks of the subject—with ideal photography, a causal mechanism recording light bouncing off an actual object, so our aesthetic interest goes through the photo to the subject rather than to representational thought.',
    teachingTakeaway:
      'Scruton’s provocation: painting shows intentional thought about X; ideal photography causally records X itself.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Contingency Fallacy',
        whyTempting: 'Optical devices like camera obscura existed early on.',
        refutation: 'Scruton’s argument concerns causal vs. intentional structure, not invention dates.',
      },
      2: {
        trapName: 'Color Blindness Distractor',
        whyTempting: 'Early art photography favored monochrome.',
        refutation: 'Color photography remains equally causal in Scruton’s ideal sense.',
      },
      3: {
        trapName: 'Subject-Matter Restriction',
        whyTempting: 'Photographers shoot actual people.',
        refutation: 'Portrait paintings clearly depict real historical people while retaining full intentional control.',
      },
    },
  },
  {
    id: 'aes-q79',
    number: 79,
    tier: 'Basic',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Colin Radford’s Paradox of Fiction Triad',
    sourceAnchor: 'Colin Radford, "How Can We Be Moved by the Fate of Anna Karenina?" (1975)',
    stem: 'Which three individually plausible claims generate the classic "Paradox of Fiction" formulated by Colin Radford?',
    options: [
      '(1) We genuinely feel pity/fear for fictional characters; (2) genuine emotion requires believing its object exists; (3) we know fictional characters do not exist.',
      '(1) All fiction is boring; (2) all readers lie; (3) authors must personally suffer every plot event.',
      '(1) Only comedies arouse laughter; (2) tragedies require supernatural monsters; (3) music has no words.',
      '(1) Paintings are physical objects; (2) novels are types; (3) forgeries lack aesthetic value.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Radford’s inconsistent triad pairs: (P1) audiences genuinely experience emotional responses to fictional characters; (P2) experiencing genuine emotion requires believing the object exists and suffers; and (P3) competent audiences do not believe Anna Karenina exists—forcing theorists to deny or modify one claim.',
    teachingTakeaway:
      'Every theory of fiction (Radford’s irrationalism, Walton’s quasi-emotions, Carroll’s thought theory) targets one limb of this triad.',
    distractorAnalysis: {
      1: {
        trapName: 'Cynical Fabrication',
        whyTempting: 'Uses dramatic-sounding universal generalizations.',
        refutation: 'Radford assumes deep, sincere reader empathy for Anna Karenina.',
      },
      2: {
        trapName: 'Genre Soup',
        whyTempting: 'Mixes tragedy, comedy, and music.',
        refutation: 'The paradox of fiction concerns existential belief vs. emotion, not genre divisions.',
      },
      3: {
        trapName: 'Ontological Shift',
        whyTempting: 'Raises genuine aesthetic puzzles from the prior subfield.',
        refutation: 'Type/token and forgery debates belong to ontology, not Radford’s emotion-belief paradox.',
      },
    },
  },
  {
    id: 'aes-q80',
    number: 80,
    tier: 'Basic',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Carroll’s Thought Theory of Fictional Emotion',
    sourceAnchor: 'Noël Carroll, The Philosophy of Horror (1990), Ch. 2',
    stem: 'How does Noël Carroll’s "thought theory" resolve the Paradox of Fiction without reducing viewer responses to mere "quasi-emotions"?',
    options: [
      'By claiming that genuinely entertaining an unasserted thought-content (e.g., picturing Anna’s despair) suffices to cause real emotion without believing it actually occurred.',
      'By claiming spectators briefly suffer psychotic delusions that actors on stage really die.',
      'By denying that audiences ever feel physiological arousal during films.',
      'By equating novels with peer-reviewed scientific textbooks.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rejecting Radford’s belief requirement (P2), Carroll argues that human cognition allows unasserted mental representations—imagining standing on a skyscraper ledge triggers real vertigo even when you know you are safe—so genuinely felt pity or horror needs only entertained thoughts, not existence beliefs.',
    teachingTakeaway:
      'Carroll saves genuine emotions (rejecting P2) rather than downgrading them to Waltonian quasi-emotions (rejecting P1).',
    distractorAnalysis: {
      1: {
        trapName: 'Illusion Theory Trap',
        whyTempting: 'Coleridge’s "willing suspension of disbelief" is often confused with momentary belief.',
        refutation: 'If spectators believed Dracula were real, they would flee the theater and call police, not eat popcorn.',
      },
      2: {
        trapName: 'Hyper-Intellectualizing Thought Theory',
        whyTempting: '"Thought theory" sounds bloodless and detached.',
        refutation: 'Carroll insists real, visceral emotions with real physiological chills arise from vivid thought-contents.',
      },
      3: {
        trapName: 'Collapsing Fiction into Non-Fiction',
        whyTempting: 'Non-fiction raises beliefs directly.',
        refutation: 'Thought theory specifically explains how *non-believed* fictions still move us.',
      },
    },
  },
  {
    id: 'aes-q81',
    number: 81,
    tier: 'Basic',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Walton on Fictional Truth and Props',
    sourceAnchor: 'Kendall Walton, Mimesis as Make-Believe (1990), Ch. 1–2',
    stem: 'In Kendall Walton’s Mimesis as Make-Believe, what defines a proposition as "fictional" (true in a fictional world)?',
    options: [
      'It is prescribed/mandated to be imagined by a prop (such as a novel’s text, painting, or game rule) within a game of make-believe.',
      'It happens to be literally true in the author’s historical diary.',
      'Any stray daydream a reader privately invents while ignoring the text.',
      'It is endorsed by a majority vote of literary professors.',
    ],
    correctIndex: 0,
    correctExplanation:
      'For Walton, artworks function like children’s tree stumps acting as "bears" in make-believe: a painting or novel is a *prop* governed by shared principles of generation that mandate what appreciators *ought* to imagine, making it fictional (objectively true-in-the-work) regardless of stray daydreams.',
    teachingTakeaway:
      'Fictionality = objective prescription to imagine generated by props and conventions.',
    distractorAnalysis: {
      1: {
        trapName: 'Biographical Literalism',
        whyTempting: 'Many novels draw on biographical facts.',
        refutation: 'Literal historical truth is neither necessary nor sufficient for what a fiction prescribes us to imagine.',
      },
      2: {
        trapName: 'Subjective Daydream Collapse',
        whyTempting: 'Make-believe involves imagination.',
        refutation: 'Walton sharply contrasts public, prop-mandated fictional truth with private unguided fantasy.',
      },
      3: {
        trapName: 'Institutional Polling Substitution',
        whyTempting: 'Critics argue over ambiguous texts.',
        refutation: 'Walton anchors fictionality in props and shared generative principles, not academic polling.',
      },
    },
  },
  {
    id: 'aes-q82',
    number: 82,
    tier: 'Basic',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Noël Carroll’s Definition of Art-Horror Monsters',
    sourceAnchor: 'Noël Carroll, The Philosophy of Horror (1990), Ch. 1',
    stem: 'Which two joint conditions define a monster capable of eliciting "art-horror" in Noël Carroll’s framework?',
    options: [
      'The entity is both physically threatening (dangerous) and impure (culturally/categorically interstitial, evoking disgust).',
      'The entity is completely invisible and purely mathematical.',
      'The entity is morally sympathetic and physically harmless.',
      'The entity appears only in non-fiction historical documentaries.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on anthropologist Mary Douglas’s analysis of impurity, Carroll defines art-horror’s object as an impossible-by-science monster combining threat (fear) and categorical impurity—such as undead zombies blurring alive/dead or werewolf/fly hybrids blurring species boundaries (disgust).',
    teachingTakeaway:
      'Horror = Threat + Categorical Impurity (fear fused with visceral disgust).',
    distractorAnalysis: {
      1: {
        trapName: 'Abstract Threat Misreading',
        whyTempting: 'Uncanny horror often hides the monster.',
        refutation: 'Even hidden monsters provoke horror via impurity; pure mathematical entities lack physical threat and disgust.',
      },
      2: {
        trapName: 'Confusing Horror with Tragic Pathos',
        whyTempting: 'Frankenstein’s creature evokes sympathy alongside fear.',
        refutation: 'A purely harmless, sympathetic figure produces pity or comedy, never art-horror.',
      },
      3: {
        trapName: 'Genre/Non-Fiction Swap',
        whyTempting: 'Real-world atrocities produce natural horror.',
        refutation: 'Carroll distinguishes "natural horror" (e.g., ecological disaster) from "art-horror" built around impossible monsters.',
      },
    },
  },
  {
    id: 'aes-q83',
    number: 83,
    tier: 'Basic',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'The Acquaintance Principle in Aesthetic Judgment',
    sourceAnchor: 'Richard Wollheim, Art and Its Objects (1980); Malcolm Budd (2003)',
    stem: 'What does the "Acquaintance Principle" require for legitimate aesthetic judgment?',
    options: [
      'Judgments of aesthetic value must rest on the judge’s own first-hand perceptual experience of the work (or an exact surrogate), rather than blind deference to expert testimony.',
      'You must personally know the living artist as a close friend before admiring their work.',
      'Reading a one-sentence Wikipedia summary suffices to ground an authoritative aesthetic verdict.',
      'First-hand listening is unnecessary once a score’s harmonic chord chart is memorized.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Wollheim’s Acquaintance Principle holds that aesthetic judgments cannot be transferred wholesale via testimony the way scientific facts are: you cannot legitimately declare a symphony sublime purely because three trusted critics told you so without hearing it yourself.',
    teachingTakeaway:
      'Scientific facts travel easily by testimony; aesthetic verdicts demand first-person perceptual encounter.',
    distractorAnalysis: {
      1: {
        trapName: 'Social Acquaintance Pun',
        whyTempting: 'In ordinary English "acquaintance" means knowing a person.',
        refutation: 'In aesthetics, acquaintance refers to direct perceptual engagement with the artwork, not friendship with the creator.',
      },
      2: {
        trapName: 'Testimony Optimism',
        whyTempting: 'Summary descriptions convey plot and style facts.',
        refutation: 'Descriptive summaries cannot substitute for direct perceptual appreciation under the principle.',
      },
      3: {
        trapName: 'Abstract Score Substitution',
        whyTempting: 'Trained musicians can imagine music from scores.',
        refutation: 'Even score-reading works only insofar as the musician hears the work internally in auditory imagination, not via non-perceptual chord data alone.',
      },
    },
  },
  {
    id: 'aes-q84',
    number: 84,
    tier: 'Basic',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Allen Carlson’s Natural Environmental Model',
    sourceAnchor: 'Allen Carlson, Aesthetics and the Environment (2000), Ch. 3–4',
    stem: 'How does Allen Carlson’s "natural environmental model" determine the proper aesthetic appreciation of wild landscapes?',
    options: [
      'By applying ecological, geological, and biological knowledge of how natural environments operate, analogous to art-historical categories for artworks.',
      'By framing wild forests strictly as flat postcard compositions ("landscape model").',
      'By treating clouds and boulders as completely disconnected from natural history ("object model").',
      'By requiring every wilderness area to contain classical stone ruins.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Expanding Kendall Walton’s categories-of-art insight to nature, Carlson rejects both the detached Object Model (treating a rock out of context like a gallery sculpture) and the Scenery/Landscape Model (flattening nature into framed 2D views), urging Scientific Cognitivism grounded in natural sciences.',
    teachingTakeaway:
      'For Carlson, ecology and geology do for nature appreciation what art history does for painting appreciation.',
    distractorAnalysis: {
      1: {
        trapName: 'Landscape Scenery Model Trap',
        whyTempting: 'Picturesque scenery appreciation is intuitively familiar.',
        refutation: 'Carlson explicitly critiques the Scenery Model for misrepresenting dynamic, multi-sensory environments as static framed pictures.',
      },
      2: {
        trapName: 'Isolated Object Model Trap',
        whyTempting: 'Collectors admire driftwood on mantelpieces.',
        refutation: 'De-contextualizing natural items strips away the organic ecosystem relations that Carlson treats as essential.',
      },
      3: {
        trapName: 'Picturesque Artifice Requirement',
        whyTempting: '18th-century picturesque theorists loved ruined abbeys in gardens.',
        refutation: 'Carlson’s model appreciates untamed natural systems on their own scientific terms.',
      },
    },
  },
  {
    id: 'aes-q85',
    number: 85,
    tier: 'Basic',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Arnold Berleant’s Aesthetics of Engagement',
    sourceAnchor: 'Arnold Berleant, The Aesthetics of Environment (1992)',
    stem: 'What traditional Kantian assumption does Arnold Berleant’s "aesthetics of engagement" reject in environmental appreciation?',
    options: [
      'The assumption that aesthetic appreciation requires disinterested, spectatorial separation between a distanced subject and a framed object.',
      'The claim that oceans, forests, and cities engage human senses.',
      'The idea that environments have perceptual qualities like sound and smell.',
      'The possibility of any continuity between human bodies and ecosystems.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Berleant argues that natural and built environments surround us rather than standing opposite us on a pedestal: paddling a river or walking a forest requires participatory, multisensory somatic immersion rather than cool objectifying distance.',
    teachingTakeaway:
      'Engagement replaces the "balcony spectator" with the immersed bodily participant.',
    distractorAnalysis: {
      1: {
        trapName: 'Reversing Berleant’s Thesis',
        whyTempting: 'Mentions multisensory environments directly.',
        refutation: 'Berleant embraces multisensory engagement; what he rejects is Kantian contemplative separation.',
      },
      2: {
        trapName: 'Sensory Denial Trap',
        whyTempting: 'Distancing models prioritize sight and hearing.',
        refutation: 'Berleant explicitly restores touch, smell, temperature, and bodily movement.',
      },
      3: {
        trapName: 'Dualist Attribution',
        whyTempting: 'Descartes separated mind and body.',
        refutation: 'Berleant stresses ecological continuity between perceiver and environment, rejecting Cartesian/Kantian separation.',
      },
    },
  },
  {
    id: 'aes-q86',
    number: 86,
    tier: 'Basic',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Yuriko Saito’s Everyday Aesthetics',
    sourceAnchor: 'Yuriko Saito, Everyday Aesthetics (2007), Ch. 1 & Ch. 5',
    stem: 'What neglect in traditional analytic aesthetics does Yuriko Saito’s Everyday Aesthetics aim to correct?',
    options: [
      'Aesthetics’ over-fixation on fine art and museum "spectator-object" masterpieces at the expense of ordinary chores, weather, packaging, tidiness, and civic life.',
      'The failure of philosophers to memorize Baroque violin concertos.',
      'A supposed excess of philosophical writing about laundry folding and teacup chips.',
      'The absence of formalist geometry in 20th-century painting.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Saito shows that everyday aesthetic choices—how we care for clothing, react to overcast sky, design packaging, or organize a workspace—quietly govern human well-being, consumption, and sustainability far more pervasively than occasional gallery visits.',
    teachingTakeaway:
      'Everyday aesthetics moves aesthetics from Sunday gallery trips into Monday morning habits and ecological choices.',
    distractorAnalysis: {
      1: {
        trapName: 'Returning to Fine-Art Canon',
        whyTempting: 'Baroque concertos are canonical aesthetic examples.',
        refutation: 'Saito expands *beyond* fine-art masterpieces rather than calling for deeper fine-art scholarship.',
      },
      2: {
        trapName: 'Inverting the Historical Record',
        whyTempting: 'Uses everyday items Saito actually discusses.',
        refutation: 'Routine chores and domestic objects were precisely what traditional aesthetics ignored.',
      },
      3: {
        trapName: 'Formalist Misdirection',
        whyTempting: 'Geometry belongs to art theory.',
        refutation: 'Formalism was already extensively theorized; everyday care and practicality were not.',
      },
    },
  },
  {
    id: 'aes-q87',
    number: 87,
    tier: 'Basic',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Carolyn Korsmeyer on Gustatory Taste',
    sourceAnchor: 'Carolyn Korsmeyer, Making Sense of Taste (1999)',
    stem: 'Why were smell and gustatory taste historically demoted below sight and hearing in Western philosophical aesthetics—and how does Carolyn Korsmeyer respond?',
    options: [
      'Traditional theorists deemed proximal bodily senses "subjective, greedy, and non-cognitive"; Korsmeyer shows food and flavor carry rich symbolic, cognitive, cultural, and expressive meaning.',
      'Traditional theorists prized cooking above painting; Korsmeyer argues food should be banned from aesthetics.',
      'Sight and hearing cannot transmit cultural traditions; only cooking can.',
      'Gustatory flavor is completely devoid of conceptual or cultural variation.',
    ],
    correctIndex: 0,
    correctExplanation:
      'From Plato and Kant onward, sight and hearing were ranked "higher" because they preserve physical distance and disinterested form, whereas taste/smell involve literal bodily consumption. Korsmeyer argues that culinary traditions, ritual meals, and expressive flavors function cognitively and symbolically like art.',
    teachingTakeaway:
      'Korsmeyer challenges the traditional sensory hierarchy by proving literal taste operates symbolically and cognitively.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical & Argument Inversion',
        whyTempting: 'Uses the exact opposition between sight and culinary taste.',
        refutation: 'Historically cooking was excluded; Korsmeyer is its primary modern philosophical defender.',
      },
      2: {
        trapName: 'Reverse Chauvinism',
        whyTempting: 'Overcorrects in favor of food.',
        refutation: 'Korsmeyer argues for including proximal senses alongside sight/hearing, not denying cultural power to painting or music.',
      },
      3: {
        trapName: 'Pure Physiological Reduction',
        whyTempting: 'Flavor depends on taste buds.',
        refutation: 'Korsmeyer demonstrates cultural, ceremonial, and narrative significance in food.',
      },
    },
  },
  {
    id: 'aes-q88',
    number: 88,
    tier: 'Basic',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Plato’s Moral Censorship in Republic II–III',
    sourceAnchor: 'Plato, Republic, Books II–III (377b–403c)',
    stem: 'On what grounds does Socrates propose strict moral censorship of Homer’s myths and certain musical modes in Books II–III of the Republic?',
    options: [
      'Because poetic stories portraying gods as deceitful or weeping—and soft, plaintive musical modes—corrupt young guardians’ moral character through habitual imitation.',
      'Because Homer used archaic meter that no citizen in Athens could understand.',
      'Because poetry and music have zero psychological influence on citizens’ emotions.',
      'Because Plato prefers tyrannical cruelty over justice in education.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Long before Republic X’s metaphysical critique, Books II–III advance a civic-pedagogical argument: because young minds absorb character models through repeated mimetic identification and musical rhythm, Callipolis must banish stories showing weeping heroes or squabbling gods in favor of courage and moderation.',
    teachingTakeaway:
      'Republic II–III bans bad poetry precisely because art powerfully shapes character, not because art is trivial.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Obsolescence Myth',
        whyTempting: 'Homeric Greek differed from Attic prose.',
        refutation: 'Homer was the central educational textbook of Athens—excessively influential, not incomprehensible.',
      },
      2: {
        trapName: 'Impotence Fallacy',
        whyTempting: 'People censor what they dismiss.',
        refutation: 'Plato insists music and poetry penetrate deep into the soul’s recesses (401d), making regulation urgent.',
      },
      3: {
        trapName: 'Political Inversion',
        whyTempting: 'Modern readers recoil at censorship.',
        refutation: 'Plato justifies regulation paternalistically for civic virtue and justice, however illiberal it appears today.',
      },
    },
  },
  {
    id: 'aes-q89',
    number: 89,
    tier: 'Intermediate',
    subfield: SF.RASA_GLOBAL,
    topic: 'Kuntaka’s Vakrokti (Oblique/Artful Utterance)',
    sourceAnchor: 'Kuntaka, Vakroktijīvita, Unmeṣa 1',
    stem: 'How does the Kashmiri poetician Kuntaka define "vakrokti" as the vital essence (jīvita) of poetry?',
    options: [
      'As strictly literal, flat scientific reporting devoid of any imaginative turn.',
      'As an artistic, striking turn of expression (vaidagdhya-bhaṅgī-bhaṇiti) diverging creatively from ordinary mundane speech across phonetic, lexical, grammatical, and structural levels.',
      'As pure stage lighting and costume design without poetic language.',
      'As ungrammatical gibberish intended to confuse spectators.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Vakroktijīvita, Kuntaka rehabilitates vakrokti ("curved" or "artful utterance") not as a minor verbal quibble but as poetry’s defining lifeblood—skillful creative deviation across six levels (from syllable alliteration to whole-plot composition) producing aesthetic delight in the sahṛdaya.',
    teachingTakeaway:
      'Where literal speech delivers prose facts, Kuntaka’s vakrokti transforms every level of language into artful obliquity.',
    distractorAnalysis: {
      0: {
        trapName: 'Svabhāvokti / Scientific Prose Confusion',
        whyTempting: 'Sanskrit poetics debates natural description (svabhāvokti).',
        refutation: 'Literal flat reporting lacks the creative turn (vakra) Kuntaka makes essential to poetry.',
      },
      2: {
        trapName: 'Theatrical Props Error',
        whyTempting: 'Drama combines verse and staging.',
        refutation: 'Kuntaka analyzes poetic speech (śabda and artha), though one level covers dramatic episode structure.',
      },
      3: {
        trapName: 'Pejorative "Crooked" Reading',
        whyTempting: 'Literally "vakra" means crooked or bent.',
        refutation: 'In Kuntaka, "vakra" honors graceful, luminous artistry rather than faulty grammar.',
      },
    },
  },
  {
    id: 'aes-q90',
    number: 90,
    tier: 'Intermediate',
    subfield: SF.RASA_GLOBAL,
    topic: 'Dhvani vs. Guṇībhūta-vyaṅgya',
    sourceAnchor: 'Ānandavardhana, Dhvanyāloka, Uddyota 1 & 3',
    stem: 'In Ānandavardhana’s three-tier classification of poetry, how does "guṇībhūta-vyaṅgya" (subordinated suggestion) differ from premier "dhvani" poetry?',
    options: [
      'In guṇībhūta-vyaṅgya, suggested meaning is clearly present yet remains secondary/subordinate to the charm of the literal expressed sense, rather than dominating it.',
      'In guṇībhūta-vyaṅgya, there is no suggested meaning whatsoever.',
      'In guṇībhūta-vyaṅgya, the poet uses only non-verbal dance movements.',
      'Guṇībhūta-vyaṅgya is ranked higher than dhvani because literal figures shine brightest.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ānandavardhana divides poetry into (1) dhvani (best: suggested sense surpasses literal sense), (2) guṇībhūta-vyaṅgya (medium: suggested sense adorns or serves a dazzling literal figure), and (3) citra-kāvya (lowest: ornate verbal/ideational fireworks with negligible suggestion).',
    teachingTakeaway:
      'Dhvani = suggestion on the throne; guṇībhūta-vyaṅgya = suggestion serving as jewel to literal charm.',
    distractorAnalysis: {
      1: {
        trapName: 'Collapsing into Citra-kāvya',
        whyTempting: 'Both sit below top-tier dhvani.',
        refutation: 'Complete or near-total absence of suggestion characterizes citra-kāvya (tier 3), not guṇībhūta-vyaṅgya (tier 2).',
      },
      2: {
        trapName: 'Dance/Word Split',
        whyTempting: 'Abhinaya also suggests emotions.',
        refutation: 'All three tiers classify verbal poetry (kāvya).',
      },
      3: {
        trapName: 'Inverting Ānandavardhana’s Ranking',
        whyTempting: 'Old alaṅkāra theorists prioritized literal ornaments.',
        refutation: 'Ānandavardhana explicitly ranks dominant suggestion (dhvani) first and subordinate suggestion second.',
      },
    },
  },
  {
    id: 'aes-q91',
    number: 91,
    tier: 'Intermediate',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Katharsis Debates: Medical Purgation vs. Cognitive Clarification',
    sourceAnchor: 'Aristotle, Poetics Ch. 6; Politics VIII.7; Jacob Bernays / Leon Golden / Martha Nussbaum',
    stem: 'How does Jacob Bernays’s influential 19th-century medical reading of Aristotelian "katharsis" contrast with Leon Golden’s or Martha Nussbaum’s cognitive "clarification" reading?',
    options: [
      'Bernays reads katharsis homeopathically as a therapeutic physiological discharge/relief of pent-up pity and fear, whereas clarification views read it as intellectual-moral illumination of life’s vulnerabilities.',
      'Bernays treats katharsis as silent mathematical contemplation, while Nussbaum treats it as bloody gladiator spectacle.',
      'Bernays argues Aristotle hated tragedy, while Golden argues Plato invented katharsis.',
      'Both agree Aristotle never used the word "katharsis" anywhere in his writings.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on Politics VIII.7 (where ecstatic music heals agitated souls through homeopathic discharge), Bernays interpreted tragic katharsis medically as a pleasurable purging/relief of excess emotion; conversely, Golden and Nussbaum stress root meanings around "clearing up" or illuminating tragic patterns and moral significance.',
    teachingTakeaway:
      'Three classic senses of katharsis battle in Aristotle scholarship: medical purgation (Bernays), moral purification (Lessing), and cognitive clarification (Golden/Nussbaum).',
    distractorAnalysis: {
      1: {
        trapName: 'Caricaturing Both Positions',
        whyTempting: 'Uses vivid contrasts that sound dramatic.',
        refutation: 'Bernays focuses on Hippocratic-style affective discharge, not math; Nussbaum focuses on moral fragility, not gladiators.',
      },
      2: {
        trapName: 'Scholarly Attribution Scramble',
        whyTempting: 'Plato and Aristotle are constant foils.',
        refutation: 'Plato uses katharsis philosophically (Phaedo), but Bernays and Golden both interpret Aristotle’s Poetics Ch. 6.',
      },
      3: {
        trapName: 'Textual Fabrication',
        whyTempting: 'Katharsis appears only once in Poetics.',
        refutation: 'It famously appears in Poetics 1449b28 and Politics 1341b38.',
      },
    },
  },
  {
    id: 'aes-q92',
    number: 92,
    tier: 'Intermediate',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Hegel’s Tragic Collision in Sophocles’s Antigone',
    sourceAnchor: 'G. W. F. Hegel, Lectures on Aesthetics (Part III, Dramatic Poetry)',
    stem: 'Why does Hegel consider Sophocles’s Antigone the supreme model of ancient tragedy?',
    options: [
      'Because Antigone and Creon each embody a genuine, one-sided ethical power (family/divine law vs. state/civil law) whose collision must break both one-sidedness claims to reconcile ethical substance.',
      'Because Antigone is purely angelic and Creon is a cartoon villain with zero civic justification.',
      'Because neither character acts out of any principled conviction.',
      'Because the play ends happily with a double wedding.',
    ],
    correctIndex: 0,
    correctExplanation:
      'For Hegel, true tragedy is not good fighting pure evil (which is melodrama), nor arbitrary bad luck, but a conflict where two independently legitimate spiritual powers (kinship piety and civic order) collide because each claims exclusive totality—shattering the individuals while affirming their underlying unity.',
    teachingTakeaway:
      'Hegelian tragedy = right versus right in one-sided collision, not right versus villainy.',
    distractorAnalysis: {
      1: {
        trapName: 'Melodramatic Polarity',
        whyTempting: 'Modern readings often sympathize wholly with Antigone against Creon.',
        refutation: 'Hegel insists Creon genuinely upholds civic order against treason just as Antigone upholds family piety; both err only by absolute one-sidedness.',
      },
      2: {
        trapName: 'Amoral Fate Trap',
        whyTempting: 'Greek tragedy involves fate and family curses.',
        refutation: 'Hegel’s tragic heroes are fiercely principled ethical agents, not passive puppets.',
      },
      3: {
        trapName: 'Generic Error',
        whyTempting: 'Some later Greek plays like Iphigenia in Tauris avert disaster.',
        refutation: 'Antigone ends in multiple suicides and civic ruin.',
      },
    },
  },
  {
    id: 'aes-q93',
    number: 93,
    tier: 'Intermediate',
    subfield: SF.TASTE_SUBLIME,
    topic: 'George Dickie’s Critique of the Myth of the Aesthetic Attitude',
    sourceAnchor: 'George Dickie, "The Myth of the Aesthetic Attitude" (1964)',
    stem: 'What central target does George Dickie attack in his famous 1964 essay "The Myth of the Aesthetic Attitude"?',
    options: [
      'The claim that aesthetic appreciation requires a special mental stance of "psychical distance" or "disinterested attention," arguing instead that there are only ordinary cases of paying close attention versus being distracted.',
      'The existence of public art museums and concert halls.',
      'The claim that paintings possess colors and shapes.',
      'The possibility of discussing plays with friends.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Examining Stolnitz and Bullough, Dickie contends that putative examples of "interested" or "under-distanced" looking—like the jealous husband watching Othello or a critic reading for structure—are really just cases of *not paying attention* to the play, so "disinterested attention" reduces simply to attending closely vs. getting distracted.',
    teachingTakeaway:
      'Dickie’s razor: there is no special "aesthetic attention" mode—only attending to the work versus daydreaming about outside concerns.',
    distractorAnalysis: {
      1: {
        trapName: 'Institutional Contradiction',
        whyTempting: 'Dickie is famous for institutionalism.',
        refutation: 'Dickie champions institutional contexts precisely to replace dubious internal "attitude" psychology.',
      },
      2: {
        trapName: 'Perceptual Denial Trap',
        whyTempting: 'Critiquing aesthetic states sounds anti-perceptual.',
        refutation: 'Dickie assumes ordinary sensory attention to colors, plots, and sounds works fine without special attitudinal filters.',
      },
      3: {
        trapName: 'Conversational Skepticism',
        whyTempting: 'Debates over taste can seem futile.',
        refutation: 'Dickie’s critique is directed strictly at psychological attitude theories (Bullough, Stolnitz, Vivas), not critical dialogue.',
      },
    },
  },
  {
    id: 'aes-q94',
    number: 94,
    tier: 'Intermediate',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Schiller’s Living Form and Aesthetic State',
    sourceAnchor: 'Friedrich Schiller, On the Aesthetic Education of Man (1795), Letters 14–15 & 27',
    stem: 'In Friedrich Schiller’s Aesthetic Education, what is the specific object of the mediating Play Drive (Spieltrieb) that unites matter and form?',
    options: [
      '"Living form" (lebende Gestalt)—beauty experienced as sensuous life harmonized freely with rational law.',
      'Purely abstract logical tautologies detached from emotion.',
      'Unrestrained sensory impulse dominating rational law.',
      'Strict obedience to external coercive state policing.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Schiller pairs the Sensuous Drive (whose object is sheer life/change) and the Form Drive (whose object is static rational shape/law). The Play Drive synthesizes both into "living form" (lebende Gestalt)—i.e., beauty—producing inner freedom where inclination and duty harmonize.',
    teachingTakeaway:
      'Sensuous Drive (life) + Form Drive (shape) = Play Drive’s object: "living form" (beauty).',
    distractorAnalysis: {
      1: {
        trapName: 'Isolating the Form Drive',
        whyTempting: 'Rational law belongs to Schiller’s Formtrieb.',
        refutation: 'Abstract law without sensuous feeling leaves humanity cold and incomplete; Play Drive requires both.',
      },
      2: {
        trapName: 'Isolating the Sensuous Drive',
        whyTempting: 'Passion and immediacy drive vitality.',
        refutation: 'Raw sensory impulse without form constitutes the unmediated Stofftrieb, enslaving reason.',
      },
      3: {
        trapName: 'Authoritarian Politics Trap',
        whyTempting: 'Schiller wrote in response to the French Revolution’s Terror.',
        refutation: 'Schiller argues external coercive state power fails unless citizens cultivate internal freedom through aesthetic education.',
      },
    },
  },
  {
    id: 'aes-q95',
    number: 95,
    tier: 'Intermediate',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Sibley on Negative vs. Positive Condition-Governing',
    sourceAnchor: 'Frank Sibley, "Aesthetic Concepts" (1959)',
    stem: 'While Frank Sibley denies that non-aesthetic features positively entail an aesthetic term (e.g., "pale pastel curves" never guarantee "delicacy"), what limited logical connection does he allow?',
    options: [
      'Aesthetic properties may be negatively condition-governed or rule-excluding in extreme cases (e.g., garish neon hues may preclude "delicacy"), yet no finite recipe suffices positively.',
      'Aesthetic judgments are mathematically entailed once five geometric angles are measured.',
      'Aesthetic properties have zero connection whatsoever to non-aesthetic physical features.',
      'Only professional museum curators are allowed to utter non-aesthetic descriptions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sibley carefully notes that although non-aesthetic properties never supply sufficient conditions ("if X has thin curving lines, it must be graceful")—meaning taste is required—certain extreme non-aesthetic features can rule out an aesthetic label or make its application absurd (e.g., blaring bright neon clashing blocks being called "delicate").',
    teachingTakeaway:
      'Sibley’s asymmetry: non-aesthetic properties never *prove* an aesthetic trait, though extreme cases can rule some out.',
    distractorAnalysis: {
      1: {
        trapName: 'Generalist Rule Trap',
        whyTempting: 'Symmetry suggests both positive and negative rules exist.',
        refutation: 'Sibley’s core thesis is precisely that there are no positively sufficient condition-rules for aesthetic concepts.',
      },
      2: {
        trapName: 'Complete Dualism Trap',
        whyTempting: 'Denying entailment can sound like total independence.',
        refutation: 'Sibley insists aesthetic features *depend* on and are supported by non-aesthetic features; they just aren’t rule-governed.',
      },
      3: {
        trapName: 'Gatekeeping Misreading',
        whyTempting: 'Sibley calls taste a special sensitivity.',
        refutation: 'Ordinary perceivers constantly describe non-aesthetic features like colors, lines, and notes.',
      },
    },
  },
  {
    id: 'aes-q96',
    number: 96,
    tier: 'Intermediate',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Kivy and Davies on Contour Theories of Musical Expressiveness',
    sourceAnchor: 'Peter Kivy, The Corded Shell (1980); Stephen Davies, Musical Meaning and Expression (1994)',
    stem: 'How do "contour" (or appearance-emotionalism) theorists like Peter Kivy and Stephen Davies explain why pure instrumental music can sound sad without anyone—composer or listener—literally feeling sad?',
    options: [
      'Musical motion presents dynamic auditory contours—slow tempo, downward steps, subdued timbre—resembling the behavioral posture and vocal cadence of a sad person ("sad-looking" like a St. Bernard’s face).',
      'Instrumental melodies secretly encode Morse code letters spelling emotion words.',
      'Every piece of sad music contains hidden subliminal spoken narration.',
      'Music expresses sadness solely because listeners agree by arbitrary coin flip.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rather than treating music as discharging the composer’s diary feelings or necessarily infecting listeners with gloom, Kivy and Davies treat "sadness" as an emergent appearance-property: music shares dynamic movement-contours with human expressive posture and speech, much as a weeping willow or basset hound looks sad without feeling sad.',
    teachingTakeaway:
      'Contour theory: music *exhibits* emotion-characteristics in its movement like a basset hound’s face, rather than *harboring* or *arousing* literal grief.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Code Error',
        whyTempting: 'Language conveys meaning through conventional codes.',
        refutation: 'Contour resemblance rests on structural isomorphism with human motion/voice, not arbitrary ciphers.',
      },
      2: {
        trapName: 'Subliminal Content Fiction',
        whyTempting: 'Vocal music includes lyrics.',
        refutation: 'Both Kivy and Davies explicitly analyze *pure instrumental* ("absolute") music without lyrics.',
      },
      3: {
        trapName: 'Pure Conventionalism',
        whyTempting: 'Major/minor associations vary somewhat across history.',
        refutation: 'Contour theorists ground expressiveness largely in natural cross-modal resemblance to bodily and vocal gait.',
      },
    },
  },
  {
    id: 'aes-q97',
    number: 97,
    tier: 'Intermediate',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Kendall Walton on Photographic Transparency',
    sourceAnchor: 'Kendall Walton, "Transparent Pictures: On the Nature of Photographic Realism" (1984)',
    stem: 'What bold thesis does Kendall Walton advance under the label "photographic transparency" in contrast to handmade paintings?',
    options: [
      'Through photographs we literally *see* the photographed past objects themselves (indirectly, via a prosthetic optical-causal chain), whereas through paintings we only see a representation.',
      'Photographs are physically invisible sheets of glass unless backlit.',
      'Every photograph automatically lies about reality more than oil painting.',
      'Photographs possess zero aesthetic qualities and cannot hang in galleries.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Comparing photographs to eyeglasses, mirrors, and telescopes, Walton argues that photography extends human sight because what appears in the image is counterfactually controlled by the photographed scene rather than the photographer’s beliefs—so looking at a photo of one’s late grandmother is literally seeing her (indirectly).',
    teachingTakeaway:
      'Mirror/telescope -> photo = seeing the thing itself via causal counterfactual dependence; painting = seeing mediated through the painter’s belief.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Material "Transparent" Pun',
        whyTempting: 'Translucent slides/negatives are physically see-through.',
        refutation: '"Transparent" for Walton is epistemic/perceptual ("seeing *through* the medium to the subject"), applying even to opaque paper prints.',
      },
      2: {
        trapName: 'Photoshop Anachronism',
        whyTempting: 'Digital manipulation easily fakes images.',
        refutation: 'Walton writes about mechanical optical-causal photographs; heavy manual retouching degrades pure transparency into painting-like mediation.',
      },
      3: {
        trapName: 'Conflating Walton with Scruton',
        whyTempting: 'Both distinguish photos sharply from paintings via causal mechanism.',
        refutation: 'Scruton denies *ideal* photography can be representational art; Walton affirms photographic artistry while arguing photos are *transparent* perceptual aids.',
      },
    },
  },
  {
    id: 'aes-q98',
    number: 98,
    tier: 'Intermediate',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Levinson’s Indicated-Type Musical Ontology',
    sourceAnchor: 'Jerrold Levinson, "What a Musical Work Is" (1980)',
    stem: 'How does Jerrold Levinson define a musical work so that Beethoven genuinely *created* his Fifth Symphony rather than merely discovering an eternal sound structure?',
    options: [
      'As an *indicated type*—a sound-and-performing-means structure as *indicated by composer X at historical time t*, making historical context and instruments essential.',
      'As a physical stack of ink-stained orchestral manuscript paper.',
      'As an uncreated Platonic universal existing prior to the Big Bang.',
      'As whatever single live recording sells the most vinyl copies.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Contra pure sonicism/Platonism, Levinson argues that musical works are initiated/indicated types: Beethoven’s Quintet is not merely an eternal sequence of pitches, but that sound structure *together with specified performance means (strings, horns, etc.) as indicated by Beethoven in Vienna around 1808*—preserving artistic creation and historicized aesthetic properties.',
    teachingTakeaway:
      'Pure sound type = eternal and uncreated; Levinson’s "indicated type" anchors the sound structure to composer, instruments, and history.',
    distractorAnalysis: {
      1: {
        trapName: 'Score-as-Work Fallacy',
        whyTempting: 'Autograph scores are precious museum artifacts.',
        refutation: 'Burning Beethoven’s manuscript doesn’t annihilate the Fifth Symphony as long as performances and copies survive.',
      },
      2: {
        trapName: 'Pure Platonist Target',
        whyTempting: 'This is Julian Dodd’s (and Peter Kivy’s) rival theory.',
        refutation: 'Levinson specifically crafts "indicated types" to *defeat* eternal timeless Platonism.',
      },
      3: {
        trapName: 'Token-Over-Type Reduction',
        whyTempting: 'Recordings are concrete audible instances.',
        refutation: 'A recording is one performance-token of the work, not the repeatable musical work itself.',
      },
    },
  },
  {
    id: 'aes-q99',
    number: 99,
    tier: 'Intermediate',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Wimsatt & Beardsley’s Affective Fallacy',
    sourceAnchor: 'W. K. Wimsatt & Monroe Beardsley, "The Affective Fallacy" (1949)',
    stem: 'What interpretive error do Wimsatt and Beardsley target as "the Affective Fallacy" alongside the Intentional Fallacy?',
    options: [
      'Confusing what a poem *is* and *means* with its psychological results—what it makes an individual reader feel, shiver over, or tear up about.',
      'Reading a poem aloud carefully to analyze meter and diction.',
      'Refusing to interview the poet’s surviving cousins.',
      'Treating a poem as a self-contained verbal artifact open to public analysis.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whereas the Intentional Fallacy confuses a poem with its *origin* in the author’s mind, the Affective Fallacy confuses a poem with its *effects* on an arbitrary reader’s nervous system (sweat, tears, private associations), ending in impressionistic relativism instead of public textual criticism.',
    teachingTakeaway:
      'Intentional Fallacy = author-origin trap; Affective Fallacy = reader-symptom trap; New Criticism holds the center: the text itself.',
    distractorAnalysis: {
      1: {
        trapName: 'New Critical Method Itself',
        whyTempting: 'Close reading involves attending to linguistic texture.',
        refutation: 'Analyzing meter, diction, and irony is exactly the objective textual criticism Wimsatt and Beardsley advocate.',
      },
      2: {
        trapName: 'Intentional Fallacy Reversal',
        whyTempting: 'Refusing biographical interviews relates to the *Intentional* Fallacy.',
        refutation: 'Biographical interviews belong to authorial origin, not reader reception.',
      },
      3: {
        trapName: 'Textual Autonomy Misreading',
        whyTempting: 'Uses New Critical terminology directly.',
        refutation: 'Treating the poem as a public verbal structure is the *cure* for the Affective Fallacy, not the error.',
      },
    },
  },
  {
    id: 'aes-q100',
    number: 100,
    tier: 'Intermediate',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'David Lewis on Truth in Fiction',
    sourceAnchor: 'David Lewis, "Truth in Fiction" (1978)',
    stem: 'In David Lewis’s possible-worlds semantics for fiction, why can we infer that Sherlock Holmes has two nostrils and lives closer to Paddington Station than to Peking—even though Conan Doyle never wrote either sentence explicitly?',
    options: [
      'Because fictional truth relies on background "reality" or "mutual-belief" assumptions imported into the closest worlds where the story is told as known fact.',
      'Because readers may freely insert any futuristic detail, such as Holmes owning an iPhone.',
      'Because nothing unprinted in the text can ever be true in a fiction.',
      'Because Conan Doyle secretly signed an appendix mentioning Holmes’s nostrils.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Lewis analyzes fictional truth via counterfactuals over worlds where the fiction is told as known fact rather than fiction, holding fixed either real-world background facts (Analysis 1) or the overt mutual beliefs of the author’s community (Analysis 2)—explaining why 1890s Victorian geography and human anatomy carry over silently.',
    teachingTakeaway:
      'Fictional worlds aren’t tiny islands of bare printed sentences; they inherit background world-knowledge via closest-world semantics.',
    distractorAnalysis: {
      1: {
        trapName: 'Anachronistic Free-For-All',
        whyTempting: 'Unspecified details sound open.',
        refutation: 'Adding an iPhone violates both Victorian reality and mutual beliefs, departing gratuitously from closest background worlds.',
      },
      2: {
        trapName: 'Strict Explicitism Trap',
        whyTempting: 'Makes fictional truth tidy and easily verifiable.',
        refutation: 'Strict explicitism would leave Holmes without blood, lungs, or gravity unless printed—rendering stories incomprehensible.',
      },
      3: {
        trapName: 'Empirical Hoax Distractor',
        whyTempting: 'Doyle wrote many Holmes stories.',
        refutation: 'Lewis explicitly constructs the two-nostril example precisely because Doyle never stated it.',
      },
    },
  },
  {
    id: 'aes-q101',
    number: 101,
    tier: 'Intermediate',
    subfield: SF.RASA_GLOBAL,
    topic: 'Bhaṭṭa Lollaṭa’s Utpatti-vāda (Production Theory)',
    sourceAnchor: 'Abhinavagupta, Abhinavabhāratī on Nāṭyaśāstra 6.31',
    stem: 'How did the early commentator Bhaṭṭa Lollaṭa interpret Bharata’s Rasa Sūtra before Śaṅkuka and Abhinavagupta criticized his account?',
    options: [
      'Rasa is an illusory logical inference drawn strictly from painted stage scenery.',
      'Rasa is directly annihilated by actors so spectators experience blank sleep.',
      'Rasa is literally *produced* (utpatti) primarily in the historical hero (like Rāma) and secondarily attributed to the actor through the fusion of determinants, consequents, and transitory states.',
      'Rasa exists solely inside written Sanskrit grammar manuals without relation to emotion.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Bhaṭṭa Lollaṭa advocated utpatti-vāda (or upaciti-vāda, causal intensification): the durable emotion (sthāyibhāva) originates in the original character (anukārya, e.g., Rāma), is nourished to peak intensity by vibhāvas and vyabhicāribhāvas, and is imputed to the skillful actor—leaving the spectator’s own direct aesthetic tasting insufficiently explained.',
    teachingTakeaway:
      'Lollaṭa locates real rasa in the depicted hero/actor via causal intensification, which Abhinavagupta rejects because spectators cannot relish an emotion trapped inside someone else.',
    distractorAnalysis: {
      0: {
        trapName: 'Conflating Lollaṭa with Śaṅkuka',
        whyTempting: 'Śaṅkuka’s inference theory uses the painted-horse analogy (citraturaganyāya).',
        refutation: 'Inference (anumiti-vāda) is Śaṅkuka’s rival view, explicitly criticizing Lollaṭa’s causal production theory (utpatti-vāda).',
      },
      1: {
        trapName: 'Misreading Śāntarasa Quietism',
        whyTempting: 'Quietude can look like emotional elimination.',
        refutation: 'Lollaṭa focuses on intensifying emotions to full pitch, not blank unconsciousness.',
      },
      3: {
        trapName: 'Grammatical Reductionism',
        whyTempting: 'Early debates drew heavily on Mīmāṃsā and grammar.',
        refutation: 'Lollaṭa interprets dramatic psychology on stage, not bare dictionary semantics.',
      },
    },
  },
  {
    id: 'aes-q102',
    number: 102,
    tier: 'Intermediate',
    subfield: SF.RASA_GLOBAL,
    topic: 'Rasābhāsa (Semblance of Rasa)',
    sourceAnchor: 'Ānandavardhana, Dhvanyāloka 2.3; Viśvanātha, Sāhityadarpaṇa 3.262–265',
    stem: 'What phenomenon do classical Sanskrit poeticians designate by the term "rasābhāsa" (semblance or counterfeit of rasa)?',
    options: [
      'A flawless performance of heroic rasa between equal royal lovers.',
      'Purely acoustic alliteration devoid of any suggested emotion.',
      'Literal scientific prose describing botanical anatomy.',
      'An aesthetic mood triggered in an improper, unbalanced, or socially incongruous vessel—such as unrequited passion, multi-partner lust, or animal/sub-reflective longing—creating comic/ironic edge alongside beauty.',
    ],
    correctIndex: 3,
    correctExplanation:
      'When an emotion breaches social, ethical, or dramatic propriety (anaucitya)—like Rāvaṇa’s one-sided lust for Sītā or passionate declarations directed toward inanimate mountains—it produces rasābhāsa ("mere semblance of rasa"), which still delights connoisseurs obliquely through tragic irony or humor.',
    teachingTakeaway:
      'Propriety (aucitya) separates pure rasa from rasābhāsa, where misdirected desire undermines full sympathetic identification.',
    distractorAnalysis: {
      0: {
        trapName: 'Describing Pure Rasa Instead',
        whyTempting: 'Mutual royal romance is standard śṛṅgāra-rasa.',
        refutation: 'Flawless, reciprocated appropriateness produces genuine rasa, not its mere semblance (ābhāsa).',
      },
      1: {
        trapName: 'Confusing Rasābhāsa with Citra-kāvya',
        whyTempting: 'Both sit below ideal rasa-dhvani.',
        refutation: 'Mere ornamental alliteration without emotional depth is citra-kāvya, not rasābhāsa.',
      },
      2: {
        trapName: 'Non-Poetic Substitution',
        whyTempting: 'Prose treatises lack rasa.',
        refutation: 'Rasābhāsa is an evocative poetic phenomenon (e.g., Kālidāsa’s love-struck Yakṣa addressing a cloud), not dry botany.',
      },
    },
  },
  {
    id: 'aes-q103',
    number: 103,
    tier: 'Intermediate',
    subfield: SF.RASA_GLOBAL,
    topic: 'Camatkāra (Aesthetic Wonder)',
    sourceAnchor: 'Abhinavagupta, Abhinavabhāratī; Viśvanātha, Sāhityadarpaṇa 3.2–3',
    stem: 'What does "camatkāra" denote in Abhinavagupta’s and Viśvanātha’s accounts of rasāsvāda (aesthetic tasting)?',
    options: [
      'A purely commercial fee charged at the entrance to royal amphitheaters.',
      'A jarring stage accident that breaks theatrical illusion.',
      'The luminous flash of unobstructed aesthetic wonder and self-dissolving savoring (akin to unbroken bliss, brahmāsvāda-sahodara) as barriers vanish.',
      'A strict grammatical rule regulating Sanskrit compound nouns.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Abhinavagupta links camatkāra etymologically to uninterrupted mental savoring (carvaṇā / bhuñjānatā): when practical anxieties dissolve, consciousness rests in luminous, self-delighting wonder—later echoed in Viśvanātha’s dictum calling camatkāra the life-breath (prāṇa) of rasa, akin to tasting spiritual bliss.',
    teachingTakeaway:
      'Camatkāra captures the breathless "ah!" of aesthetic wonder—neither ordinary sensory itch nor doctrinal theology, yet twin-brother to contemplative bliss.',
    distractorAnalysis: {
      0: {
        trapName: 'Economic Literalism',
        whyTempting: 'Plays had royal patronage.',
        refutation: 'Camatkāra is an interior experiential phenomenon of consciousness, not ticketing.',
      },
      1: {
        trapName: 'Vighna Inversion',
        whyTempting: 'Disruptions break aesthetic absorption.',
        refutation: 'Disruptions are *vighnas* (obstacles); camatkāra is the unobstructed flash once vighnas clear.',
      },
      3: {
        trapName: 'Vyākaraṇa Confusion',
        whyTempting: 'Sanskrit poetics constantly borrows grammatical terminology.',
        refutation: 'Samāsa rules govern grammar; camatkāra governs experiential savoring.',
      },
    },
  },
  {
    id: 'aes-q104',
    number: 104,
    tier: 'Intermediate',
    subfield: SF.RASA_GLOBAL,
    topic: 'Zeami Motokiyo on Yūgen and Hana',
    sourceAnchor: 'Zeami Motokiyo, Fūshikaden & Kakyō',
    stem: 'In Zeami Motokiyo’s treatises on Noh theater, how do "hana" (the flower) and "yūgen" (profound grace) work together in supreme performance?',
    options: [
      'Hana means throwing real cherry blossoms onto the audience, while yūgen means loud comic shouting.',
      'Hana designates rigid mechanical repetition of youth regardless of the actor’s aging body.',
      'Yūgen prohibits all musical flutes and masks as impure distractions.',
      'Yūgen names subtle, shadowed elegance and mysterious depth beyond surface statement, while hana is the ever-fresh allure and surprise achieved through lifelong disciplined mastery ("when the flower is the mind").',
    ],
    correctIndex: 3,
    correctExplanation:
      'For Zeami, temporary youthful beauty is only a "fleeting flower"; true hana arises from deep artistic mastery ("knowing the flower" through hidden preparation, secrecy, and timing), animating yūgen—aristocratic, understated grace whose beauty lingers like misty hills or a blossom seen through twilight.',
    teachingTakeaway:
      'Zeami’s yūgen is quiet, inexhaustible depth; hana is the trained miracle of captivating novelty across every stage of life.',
    distractorAnalysis: {
      0: {
        trapName: 'Comic Literalism',
        whyTempting: 'Noh interludes (kyōgen) are comic.',
        refutation: 'Yūgen epitomizes quiet, refined poetic elegance, the polar opposite of boisterous shouting.',
      },
      1: {
        trapName: 'Youthful-Body Misreading',
        whyTempting: 'Zeami starts Fūshikaden by noting young actors have natural charm.',
        refutation: 'Zeami explicitly distinguishes fleeting physical youth ("temporary flower") from true enduring hana cultivated even in old age.',
      },
      2: {
        trapName: 'Puritanical Noh Distortion',
        whyTempting: 'Noh is austere compared to Kabuki.',
        refutation: 'Masks, flutes (fue), drums, and slow chant are indispensable vehicles of yūgen in Noh.',
      },
    },
  },
  {
    id: 'aes-q105',
    number: 105,
    tier: 'Intermediate',
    subfield: SF.RASA_GLOBAL,
    topic: 'Xie He’s First Law: Qiyun Shengdong',
    sourceAnchor: 'Xie He, Guhua Pinlu (Six Principles of Painting, c. 500 CE)',
    stem: 'Why has Xie He’s first principle of Chinese painting, "qiyun shengdong" (spirit resonance and life-motion), historically outranked mere anatomical likeness?',
    options: [
      'Because Daoist-Confucian aesthetics sought ink-brush spontaneity capturing the cosmic vital breath (qi) animating mountains and figures rather than dead photographic copying.',
      'Because Chinese artists lacked any pigments capable of painting human faces.',
      'Because Xie He argued all landscapes should be drawn exclusively with mechanical compasses and rulers.',
      'Because spirit resonance meant strictly copying Western Renaissance linear perspective.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Wait—let’s check! Across Xie He’s Six Principles, qiyun shengdong stands supreme above bone-method brushwork and correspondence to form: painting succeeds not by copying static dead appearances, but by channeling vital cosmic energy (qi) through the artist’s cultivated mind-hand into living resonance.',
    teachingTakeaway:
      'Xie He’s hierarchy: spirit-resonance (qiyun) animates form; mere surface resemblance without qi is painterly craft, not high art.',
    distractorAnalysis: {
      1: {
        trapName: 'Technical Deficit Myth',
        whyTempting: 'Ink monochrome became iconic later.',
        refutation: 'Rich mineral pigments and courtly portraiture flourished before and during Xie He’s Six Dynasties era.',
      },
      2: {
        trapName: 'Ruler-Work Confusion (Jiehua)',
        whyTempting: 'Architectural jiehua used rulers.',
        refutation: 'Later literati critics explicitly downgraded rigid ruled-line painting below spontaneous qi-infused brushwork.',
      },
      3: {
        trapName: 'Chronological Impossibility',
        whyTempting: 'Perspective is a major painting technique.',
        refutation: 'Xie He wrote c. 500 CE, nearly a millennium before Florentine linear perspective.',
      },
    },
  },
  {
    id: 'aes-q106',
    number: 106,
    tier: 'Intermediate',
    subfield: SF.RASA_GLOBAL,
    topic: 'Rūpa Gosvāmī’s Bhaktirasa Revolution',
    sourceAnchor: 'Rūpa Gosvāmī, Bhaktirasāmṛtasindhu (1541)',
    stem: 'How did the sixteenth-century Gauḍīya Vaiṣṇava aesthetician Rūpa Gosvāmī transform classical Sanskrit rasa theory in his Bhaktirasāmṛtasindhu?',
    options: [
      'By abolishing all nine traditional rasas in favor of purely silent algebraic logic.',
      'By forbidding music, dance, and romantic poetry as spiritually dangerous.',
      'By elevating *bhakti* (devotional love toward Kṛṣṇa, rooted in Kṛṣṇa-rati) from a minor *bhāva* into the supreme master-rasa encompassing five primary relational modes.',
      'By translating Aristotle’s Poetics directly into Bengali prose.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Where earlier theorists like Mammaṭa classed devotion to deities merely as a subordinate *bhāva* (deva-viṣayā rati) incapable of full rasa status, Rūpa Gosvāmī inverted the hierarchy: Kṛṣṇa-rati becomes the supreme durable emotion yielding five primary bhaktirasas (śānta, dāsya, sakhya, vātsalya, mādhurya) and seven secondary rasas.',
    teachingTakeaway:
      'Rūpa Gosvāmī moves bhakti from a subordinate literary emotion to the ontological summit of all rasas.',
    distractorAnalysis: {
      0: {
        trapName: 'Nyāya-Navya Confusion',
        whyTempting: 'Bengal simultaneously hosted Navya-Nyāya formal logic.',
        refutation: 'Rūpa Gosvāmī builds an intensely affective devotional poetics, not algebraic logic.',
      },
      1: {
        trapName: 'Puritanical Misreading of Bhakti',
        whyTempting: 'Many ascetic traditions shunned erotic poetry.',
        refutation: 'Mādhurya-bhakti celebrates Kṛṣṇa-rāsa-līlā music, dance, and romantic yearning at its highest summit.',
      },
      3: {
        trapName: 'Anachronistic Western Influence',
        whyTempting: 'Rūpa systematized drama and poetics rigorously.',
        refutation: 'His framework builds squarely on Bharata, Bhoja, and Abhinavagupta, not Aristotle.',
      },
    },
  },
  {
    id: 'aes-q107',
    number: 107,
    tier: 'Intermediate',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Diotima’s Ladder of Beauty in Plato’s Symposium',
    sourceAnchor: 'Plato, Symposium, 210a–212a',
    stem: 'In Diotima’s famous speech in Plato’s Symposium, how does erotic desire (eros) ascend the "Ladder of Beauty"?',
    options: [
      'It remains permanently fixated on possessing one single physical body out of jealous attachment.',
      'It descends from abstract mathematics down into comic farce and animal appetite.',
      'It moves upward from love of one beautiful body, to all physical beauty, to beauty of souls, laws, and sciences, culminating in sudden contemplation of the Form of Beauty Itself.',
      'It rejects visible bodies completely from step one without ever experiencing sensory attraction.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Diotima sketches an educational dialectic of eros: starting with one lovely body, the lover recognizes shared bodily beauty across many, advances to beauty of character/souls, civic institutions, and kinds of knowledge, before beholding Beauty Itself—eternal, unmixed, and free of decay.',
    teachingTakeaway:
      'Unlike Republic X’s suspicion of illusion, Symposium treats sensible beauty as the indispensable lowest rung leading toward intelligible Form.',
    distractorAnalysis: {
      0: {
        trapName: 'Stuck on Rung One',
        whyTempting: 'Alcibiades exemplifies fixation on Socrates’ individual charm.',
        refutation: 'Diotima warns specifically that clinging solely to one body traps eros at the bottom rung.',
      },
      1: {
        trapName: 'Inverting the Ascent',
        whyTempting: 'Reverses Plato’s hierarchy.',
        refutation: 'The ladder moves consistently upward from sensible particulars toward intelligible truth.',
      },
      3: {
        trapName: 'Skipping Sensible Initiation',
        whyTempting: 'Platonism is often caricatured as hating the body from the outset.',
        refutation: 'Diotima insists genuine philosophical eros *begins* with physical beauty in youth.',
      },
    },
  },
  {
    id: 'aes-q108',
    number: 108,
    tier: 'Intermediate',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Aristotle: Poetry Is More Philosophical Than History',
    sourceAnchor: 'Aristotle, Poetics, Ch. 9 (1451b)',
    stem: 'Why does Aristotle declare in Poetics Chapter 9 that poetry is "more philosophical and more serious" (philosophōteron kai spoudaioteron) than history?',
    options: [
      'Because historians never verify dates or eyewitness testimonies.',
      'Because poets always write strictly in hexameter while historians write in prose.',
      'Because history records particular contingent things that happened ("what Alcibiades did"), whereas poetry portrays universals—what kinds of people probably or necessarily do.',
      'Because poetry invents arbitrary impossibilities disconnected from human character.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Aristotle distinguishes meter from poetic essence (Herodotus put in verse would still be history!). History chronicles contingent facts ("what happened"), whereas tragic/epic plot selects and structures events according to probability and necessity, revealing universal patterns of human action.',
    teachingTakeaway:
      'Universality via causal probability—not verse meter—makes poetry philosophical for Aristotle.',
    distractorAnalysis: {
      0: {
        trapName: 'Methodological Cynicism',
        whyTempting: 'Ancient histories blended speeches and rumor.',
        refutation: 'Even completely accurate factual chronicle remains "history" rather than universal poetry in Aristotle’s view.',
      },
      1: {
        trapName: 'The Meter Trap',
        whyTempting: 'Poetics discusses epic and iambic verse.',
        refutation: 'Aristotle explicitly refutes the verse test using Empedocles (physics in verse) and Herodotus-in-verse.',
      },
      3: {
        trapName: 'Fantasy Free-For-All',
        whyTempting: '"Inventing" sounds unbound by rules.',
        refutation: 'Universal poetry is strictly disciplined by "what is probable or necessary," not random whimsy.',
      },
    },
  },
  {
    id: 'aes-q109',
    number: 109,
    tier: 'Intermediate',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Aristotle on Cognitive Delight in Mimesis',
    sourceAnchor: 'Aristotle, Poetics, Ch. 4 (1448b)',
    stem: 'How does Aristotle explain why human beings take intense pleasure in realistic depictions of repulsive things—such as corpses or vile beasts—that would distress them in real life?',
    options: [
      'Spectators possess a cruel sadistic instinct toward dead bodies.',
      'Mimetic depictions erase all visual detail so nothing repulsive remains recognizable.',
      'Humans are naturally drawn to imitation because recognizing "this is that" constitutes an active cognitive delight of learning and inference.',
      'Religious priests force audiences to applaud grim paintings out of civic duty.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Poetics Ch. 4, Aristotle anchors art in two natural instincts: imitation and learning. Seeing an accurate likeness of a beast or corpse sparks cognitive inference ("Ah, this figure represents *that*!"), delivering the universal human pleasure of understanding—complemented, where the subject is unfamiliar, by admiration for craftsmanship.',
    teachingTakeaway:
      'Before Freud or modern horror theorists, Aristotle roots painful-subject pleasure in cognitive recognition ("this is that").',
    distractorAnalysis: {
      0: {
        trapName: 'Psychological Sadism Trap',
        whyTempting: 'Schadenfreude exists in real crowds.',
        refutation: 'Aristotle explicitly characterizes this pleasure as philosophical/cognitive *learning*, common even to non-philosophers.',
      },
      1: {
        trapName: 'Sanitization Error',
        whyTempting: 'Beautification softens harsh motifs.',
        refutation: 'Aristotle specifies *extremely exact* depictions (akribōs eirgasmenas) of unsightly subjects.',
      },
      3: {
        trapName: 'Coercive Ritual Explanation',
        whyTempting: 'Tragedy occurred at religious festivals.',
        refutation: 'Ch. 4 gives a universal naturalistic anthropology from childhood onward, not ritual coercion.',
      },
    },
  },
  {
    id: 'aes-q110',
    number: 110,
    tier: 'Intermediate',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Plotinus on Phidias and Intelligible Archetypes',
    sourceAnchor: 'Plotinus, Enneads V.8.1',
    stem: 'How does Plotinus reverse Plato’s Republic X condemnation of visual artists as "mere imitators of sensible shadows" in Enneads V.8?',
    options: [
      'By conceding art is worthless except when it paints accurate portraits of horses.',
      'By banning marble sculpture in favor of oral epic recitation.',
      'By claiming artists never look at intellect and rely solely on random hand tremors.',
      'By arguing great artists like Phidias do not merely copy visible bodies, but ascend directly to the formative rational principles (logoi/archetypes) from which nature itself derives.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Enneads V.8.1, Plotinus argues that Phidias’s bronze/ivory Zeus did not copy any earthly mortal model; instead, Phidias intuited what Zeus would look like if he chose to appear to human eyes, tapping the intelligible Forms directly and even supplementing nature’s deficiencies.',
    teachingTakeaway:
      'Plotinus rescues fine art from Plato’s "third remove": the true artist bypasses sensory copies and gazes into the Intelligible.',
    distractorAnalysis: {
      0: {
        trapName: 'Surrendering to Republic X',
        whyTempting: 'Plotinus is deeply loyal to Plato.',
        refutation: 'Plotinus subtly rescues art *from* Plato’s Republic X by invoking the intelligible vision praised in Phaedrus/Symposium.',
      },
      1: {
        trapName: 'Iconoclastic Misreading',
        whyTempting: 'Neoplatonists privilege the immaterial.',
        refutation: 'Plotinus cites Phidias’s Zeus sculpture specifically as proof of art’s intelligible dignity.',
      },
      2: {
        trapName: 'Anti-Intellectualist Distortion',
        whyTempting: 'Plato’s Ion mocked poetic madness.',
        refutation: 'Plotinus grounds Phidias’s art in rational *logoi* and Intellect (*Nous*), not blind chance.',
      },
    },
  },
  {
    id: 'aes-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Hegel’s Three Art-Forms: Symbolic, Classical, Romantic',
    sourceAnchor: 'G. W. F. Hegel, Lectures on Aesthetics, Part II',
    stem: 'In Hegel’s historical philosophy of art, how do the Symbolic, Classical, and Romantic art-forms differ in the fit between spiritual Idea and sensuous material?',
    options: [
      'Symbolic art achieves perfect equilibrium; Classical art fails to find a body; Romantic art precedes Egyptian pyramids.',
      'All three forms coexist only inside medieval Gothic stained glass.',
      'Symbolic art strains after an unclear Idea in overwhelming material excess; Classical art achieves exact harmonious unity in the sculpted human form; Romantic art overflows sensuous bounds into interior spirit.',
      'Hegel uses these labels strictly to classify musical key signatures.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Hegel maps Spirit’s self-expression across three stages: (1) Symbolic (e.g., Egyptian pyramids/sublime enigmas), where material overwhelms an indeterminate Idea; (2) Classical (Greek sculpture), where Idea and perfected human form reach exact equilibrium; (3) Romantic (Christian/modern painting, music, poetry), where infinite subjective inwardness transcends any bodily mold.',
    teachingTakeaway:
      'Symbolic = Idea searching for shape; Classical = Idea matching shape; Romantic = Idea overflowing shape.',
    distractorAnalysis: {
      0: {
        trapName: 'Scrambling the Triad',
        whyTempting: 'Uses Hegel’s exact three labels.',
        refutation: 'Classical Greek sculpture—not Symbolic—is Hegel’s sole moment of complete Idea-form equilibrium.',
      },
      1: {
        trapName: 'Medieval Collapse',
        whyTempting: 'Gothic cathedrals look symbolic and romantic.',
        refutation: 'Hegel covers world history from ancient Near East through Greece to modern European literature.',
      },
      3: {
        trapName: 'Musicological Narrowing',
        whyTempting: '"Classical" and "Romantic" are also music-period terms.',
        refutation: 'In Hegel’s Aesthetics they name sweeping metaphysical epochs of all art, not tonal harmony.',
      },
    },
  },
  {
    id: 'aes-q112',
    number: 112,
    tier: 'Intermediate',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Schopenhauer on Tragedy and Resignation of the Will',
    sourceAnchor: 'Arthur Schopenhauer, The World as Will and Representation, Vol. I §51',
    stem: 'Why does Arthur Schopenhauer rank tragedy at the pinnacle of poetic art in Volume I of The World as Will and Representation?',
    options: [
      'Because tragedy proves poetic justice always rewards virtuous citizens with wealth.',
      'Because tragedy optimizes cheerful bourgeois morale for industrial trade.',
      'Because tragedy hides human suffering behind dazzling comic puns.',
      'Because tragedy reveals the unspeakable self-conflict of the Will-to-Live—even destroying innocent characters through ordinary circumstance—leading the hero and spectator toward resignation.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Rejecting shallow poetic justice, Schopenhauer argues that tragedy’s true subject is the terrible tragedy of existence itself: suffering arises not just from monsters, but from ordinary conflicting wills and chance, shattering illusions of worldly happiness and turning consciousness toward quiet resignation (turning away from the Will).',
    teachingTakeaway:
      'Where Hegel sees reconciled ethical collision, Schopenhauer sees tragedy unmasking existence’s blind suffering to prompt resignation.',
    distractorAnalysis: {
      0: {
        trapName: 'Poetic-Justice Illusion',
        whyTempting: 'Didactic critics demanded virtuous triumphs.',
        refutation: 'Schopenhauer scorns "poetic justice" as shallow optimism unfaithful to tragic truth.',
      },
      1: {
        trapName: 'Utilitarian Morale Projection',
        whyTempting: '19th-century Victorian culture valued edifying uplift.',
        refutation: 'Schopenhauerian pessimism rejects worldly progress and bourgeois optimism.',
      },
      2: {
        trapName: 'Comic Diversion Error',
        whyTempting: 'Comedy masks pain in laughter.',
        refutation: 'Tragedy forces clear-eyed confrontation with agony and mortality.',
      },
    },
  },
  {
    id: 'aes-q113',
    number: 113,
    tier: 'Intermediate',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Hutcheson’s Internal Sense of Beauty',
    sourceAnchor: 'Francis Hutcheson, An Inquiry into the Original of Our Ideas of Beauty and Virtue (1725)',
    stem: 'Before Kant, how did the British empiricist Francis Hutcheson characterize the faculty by which we perceive beauty?',
    options: [
      'As slow deductive calculation performed through Euclidean axioms.',
      'As conscious pursuit of financial profit when bidding on estates.',
      'As an immediate, disinterested "internal sense" triggered automatically by the objective ratio of *uniformity amidst variety*.',
      'As arbitrary whim that has no regular causal connection to sensory pattern.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In 1725—the first systematic modern British treatise on aesthetics—Hutcheson argued beauty is not grasped by reasoned utility or self-interest, but immediately felt by a distinct "internal sense" whenever objects exhibit "uniformity amidst variety" (e.g., regular polygons, branching plants, harmonic themes).',
    teachingTakeaway:
      'Hutcheson bridges British empiricism and Kant: beauty is an immediate, disinterested internal sense tracking uniformity amidst variety.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Rationalism Trap',
        whyTempting: 'Hutcheson uses geometric polygons as examples.',
        refutation: 'Hutcheson insists even children feel beauty immediately *before* learning Euclid; a sense operates without prior syllogisms.',
      },
      1: {
        trapName: 'Self-Interest Reduction',
        whyTempting: 'Mandeville and Hobbes reduced motives to egoism.',
        refutation: 'Hutcheson explicitly argues no promise of profit makes an ugly polygon look beautiful—marking early *disinterestedness*.',
      },
      3: {
        trapName: 'Radical Relativism Trap',
        whyTempting: 'Lockean secondary qualities feel subjective.',
        refutation: 'Hutcheson anchors aesthetic pleasure reliably in uniformity amidst variety across normal perceivers.',
      },
    },
  },
  {
    id: 'aes-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Kant’s Fourth Moment: Exemplary Necessity & Sensus Communis',
    sourceAnchor: 'Immanuel Kant, Critique of the Power of Judgment, §§18–22',
    stem: 'In the Fourth Moment of the Analytic of the Beautiful, what kind of necessity does a pure judgment of taste claim?',
    options: [
      'Absolute theoretical necessity derived strictly from causal laws of physics.',
      'Conditional empirical prediction based on consumer survey averages.',
      'Exemplary, conditioned necessity: judging a particular instance as an example of a universal rule one cannot state conceptually, presupposing a shared *sensus communis*.',
      'Coercive legal necessity enforced by royal academy censors.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Unlike mathematical certainty (apodictic necessity) or empirical statistics, taste claims *exemplary necessity*: the single beautiful work stands as an example of an unformulable universal standard, making assent obligatory *provided* we presuppose a shared *sensus communis* (common cognitive proportion of imagination and understanding).',
    teachingTakeaway:
      'Taste’s necessity is neither logical proof nor sociological polling—it is *exemplary*, resting on a shared human capacity for cognitive free play.',
    distractorAnalysis: {
      0: {
        trapName: 'Scientific Law Assimilation',
        whyTempting: 'Kant’s First Critique establishes apodictic physical laws.',
        refutation: 'Taste is non-cognitive and subjective, ruling out theoretical/apodictic deduction.',
      },
      1: {
        trapName: 'Psychological Generalization',
        whyTempting: 'Looks cautious and empiricist.',
        refutation: 'In §18 Kant insists taste says everyone *ought* to agree, not merely that most probably will.',
      },
      3: {
        trapName: 'Institutional Authority Error',
        whyTempting: 'Academies issued rigid rules.',
        refutation: 'Taste demands autonomous personal judgment (§32–33), never submission to academy decrees.',
      },
    },
  },
  {
    id: 'aes-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Kant on Genius vs. Scientific Discovery (Newton vs. Homer)',
    sourceAnchor: 'Immanuel Kant, Critique of the Power of Judgment, §§46–49',
    stem: 'Why does Kant deny the title of "genius" (Genie) to Isaac Newton—despite admiring Newton’s Principia—while granting it to Homer or Wieland?',
    options: [
      'Because Newton made mathematical mistakes in gravity calculations.',
      'Because Kant personally disliked physics and astronomy.',
      'Because Newton never learned ancient Greek.',
      'Because scientific discoveries follow learnable conceptual rules that can be taught step-by-step from Euclid to Newton, whereas artistic genius creates original exemplary rules ("aesthetic ideas") without a teachable formula.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In §47, Kant distinguishes "great minds" in science from artistic "genius": Newton can lay bare every deductive step of his proofs for capable students to learn and replicate, whereas no poet can explain mechanically how their imagination invents inexhaustible "aesthetic ideas" that inspire emulation rather than imitation.',
    teachingTakeaway:
      'Science scales by explicit teachable steps; Kantian genius is nature giving an original rule to fine art through the artist.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Error Fiction',
        whyTempting: 'Later relativity revised Newton.',
        refutation: 'Kant deeply revered Newtonian physics in his Critique of Pure Reason.',
      },
      1: {
        trapName: 'Anti-Science Caricature',
        whyTempting: 'Critiquing Newtonian "genius" sounds dismissive.',
        refutation: 'Kant calls Newton an immense mind whose work actually *progresses* cumulatively above Homer’s, precisely because science is communicable by rules.',
      },
      2: {
        trapName: 'Biographical Irrelevance',
        whyTempting: 'Homer wrote in Greek.',
        refutation: 'The distinction rests strictly on rule-teachability vs. aesthetic originality.',
      },
    },
  },
  {
    id: 'aes-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Kant §59: Beauty as the Symbol of Morality',
    sourceAnchor: 'Immanuel Kant, Critique of the Power of Judgment, §59',
    stem: 'How can beauty serve as "the symbol of morality" in §59 of Kant’s Third Critique without destroying beauty’s autonomy and disinterestedness?',
    options: [
      'By requiring every painting and flower to wear an explicit written sermon.',
      'By strictly subordinating aesthetic taste to moral utilitarian consequences.',
      'Through *symbolic hypotyposis* (indirect analogy): both aesthetic and moral judgment display structural parallels—immediacy, disinterestedness, freedom, and universal validity.',
      'By claiming aesthetic beauty literally proves a soul’s moral goodness automatically.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In §59, Kant distinguishes schematic from symbolic presentation: no sensible intuition directly matches moral freedom, so reflection transfers the *form* of moral judgment onto beauty by structural analogy—we call colors "innocent" or trees "majestic" because beauty pleases immediately, freely, disinterestedly, and universally, preparing taste for moral feeling.',
    teachingTakeaway:
      'Beauty symbolizes morality by *structural analogy* of judgment (free, disinterested, universal), never by didactic preaching.',
    distractorAnalysis: {
      0: {
        trapName: 'Didactic Moralism Trap',
        whyTempting: 'Symbols often sound like allegories or parables.',
        refutation: 'Allegorical sermons reduce art to concept-bound *adherent* or didactic instruction rather than pure symbolic resonance.',
      },
      1: {
        trapName: 'Utilitarian Collapse',
        whyTempting: 'Links morality with practical ends.',
        refutation: 'Neither Kantian ethics nor Kantian beauty is utilitarian; both reject consequentialist interest.',
      },
      3: {
        trapName: 'Empirical Saintliness Myth',
        whyTempting: 'Conflates taste with virtue.',
        refutation: 'Kant famously notes in §42 that connoisseurs of fine art can remain vain and morally corrupt.',
      },
    },
  },
  {
    id: 'aes-q117',
    number: 117,
    tier: 'Intermediate',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Gadamer on Play (Spiel) vs. Aesthetic Consciousness',
    sourceAnchor: 'Hans-Georg Gadamer, Truth and Method (1960), Part I',
    stem: 'Why does Hans-Georg Gadamer critique Kantian-derived "aesthetic consciousness" (ästhetisches Bewusstsein) and reconstruct art’s ontology around "play" (Spiel)?',
    options: [
      'To reduce tragic dramas to trivial childhood toys with zero cognitive truth.',
      'To confine art even more tightly inside isolated, timeless museum display cases.',
      'To replace subjective spectator detachment—which strips works from world and history—with an ontological event where players and audience are drawn into the work’s own truth-claim and "transformation into structure."',
      'To eliminate interpretation altogether in favor of neurochemical scans.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Gadamer argues "aesthetic differentiation" falsely abstracts "pure aesthetic quality" away from religious, moral, and historical meaning. Drawing on *Spiel* (a to-and-fro movement that plays its players rather than standing as an object over against a detached subject), he shows artworks achieve "transformation into structure" (*Verwandlung ins Gebilde*), disclosing truth about reality.',
    teachingTakeaway:
      'For Gadamer, the artwork is not a passive museum trophy inspected by a sovereign subject; it is a play-world you enter that addresses and transforms you.',
    distractorAnalysis: {
      0: {
        trapName: 'Trivializing "Play"',
        whyTempting: 'English "play" sounds frivolous.',
        refutation: 'Gadamer explicitly warns against reducing *Spiel* to subjective leisure amusement; sacred ritual and tragedy exemplify *Spiel*.',
      },
      1: {
        trapName: 'Reversing Gadamer’s Critique',
        whyTempting: '"Aesthetic consciousness" produces the imaginary museum.',
        refutation: 'Gadamer attacks aesthetic differentiation precisely *for* severing art into sterile museums.',
      },
      3: {
        trapName: 'Scientistic Projection',
        whyTempting: 'Modern philosophy of mind studies neural states.',
        refutation: 'Gadamer is a hermeneutic philosopher arguing historical-linguistic understanding cannot be replaced by natural-science reduction.',
      },
    },
  },
  {
    id: 'aes-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Jerome Stolnitz’s Aesthetic Attitude Definition',
    sourceAnchor: 'Jerome Stolnitz, Aesthetics and Philosophy of Art Criticism (1960)',
    stem: 'How did Jerome Stolnitz formulate his influential (later hotly contested) definition of the "aesthetic attitude"?',
    options: [
      'As strictly analytical parsing of art-market investment values.',
      'As disinterested and sympathetic attention to and contemplation of any object of awareness whatever, for its own sake alone.',
      'As total emotional apathy combined with moral outrage.',
      'As looking exclusively at museum-authenticated oil paintings.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Stolnitz’s canonical 1960 formula defined the aesthetic attitude as "disinterested and sympathetic attention to and contemplation of any object of awareness whatever, for its own sake alone"—broadening aesthetics to any object so attended, which George Dickie attacked four years later.',
    teachingTakeaway:
      'Stolnitz’s formula—"disinterested and sympathetic attention for its own sake"—is the classic foil for Dickie’s 1964 critique.',
    distractorAnalysis: {
      0: {
        trapName: 'Practical-Interest Trap',
        whyTempting: 'Investment collectors study artworks closely.',
        refutation: 'Stolnitz uses investment-focused looking as his textbook example of *non-aesthetic* interested attention.',
      },
      2: {
        trapName: 'Conflating Disinterested with Apathetic',
        whyTempting: '"Disinterested" sounds indifferent.',
        refutation: 'Stolnitz explicitly pairs "disinterested" with "*sympathetic* attention," demanding openness to the object’s terms.',
      },
      3: {
        trapName: 'Artifact Restriction Error',
        whyTempting: 'Many theorists limit aesthetics to art.',
        refutation: 'Stolnitz deliberately specifies "*any* object of awareness whatever"—clouds, engines, ruins, or paintings.',
      },
    },
  },
  {
    id: 'aes-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Clement Greenberg on Modernist Medium Specificity',
    sourceAnchor: 'Clement Greenberg, "Modernist Painting" (1960)',
    stem: 'According to art critic Clement Greenberg, what defines the core project of "Modernist" painting from Manet through Abstract Expressionism?',
    options: [
      'Using trompe-l’oeil illusions to pretend the canvas is an open window onto literary mythology.',
      'Treating painting as indistinguishable from stage theater and sculpture.',
      'Each art employs its own unique methods to criticize itself from within—so modernist painting strips away sculptural illusion to foreground its inescapable two-dimensional *flatness*.',
      'Abandoning visual media altogether in favor of conceptual phone memos.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Invoking Kant’s self-criticism model, Greenberg argues that to avoid degrading into entertainment, each medium must isolate what is unique and irreducible to itself: for painting, the flat surface, shape of the support, and properties of pigment—turning 2D flatness from an awkward limit into an explicit artistic affirmation.',
    teachingTakeaway:
      'Greenbergian modernism: painting purifies itself by embracing flat canvas honesty rather than faking 3D sculptural space.',
    distractorAnalysis: {
      0: {
        trapName: 'Pre-Modern Academic Realism',
        whyTempting: 'Renaissance painting celebrated Albertian window illusionism.',
        refutation: 'Greenberg views "art concealing art" via 3D illusion as Old Master aesthetics overthrown by Manet and modernism.',
      },
      1: {
        trapName: 'Theatrical Fusion Confusion',
        whyTempting: 'Michael Fried and Greenberg debated Minimalism’s theatricality.',
        refutation: 'Both Greenberg and Fried fiercely opposed blurring medium borders into sculpture-theater.',
      },
      3: {
        trapName: 'Post-Modern Conceptual Shift',
        whyTempting: '1960s Conceptualism emerged alongside late Greenberg.',
        refutation: 'Dematerialized Conceptualism rejected Greenberg’s optical medium-purism.',
      },
    },
  },
  {
    id: 'aes-q120',
    number: 120,
    tier: 'Intermediate',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Walton’s Standard, Variable, and Contra-Standard Features',
    sourceAnchor: 'Kendall Walton, "Categories of Art" (1970)',
    stem: 'In Kendall Walton’s "Categories of Art," what distinguishes a *contra-standard* feature from a *standard* or *variable* feature relative to an artistic category?',
    options: [
      'A standard feature is completely illegal, while a contra-standard feature is required by copyright law.',
      'Contra-standard features disqualify a work from ever appearing in galleries.',
      'A contra-standard feature tends to disqualify an object from a category (creating shock, awkwardness, or vibrant tension), whereas standard features define expected category norms and variable features determine expressive content within the category.',
      'Variable features never affect how a work looks or sounds.',
    ],
    correctIndex: 2,
    correctExplanation:
      'For a classical bronze bust, uniform bronze color and immobility are *standard* (invisible as expressive quirks), facial posture is *variable* (carries expression), and blinking eyes or bright painted lips would be *contra-standard* (jarring, threatening category membership or forcing a new category like kinetic sculpture).',
    teachingTakeaway:
      'Standard = taken-for-granted medium baseline; Variable = expressive dial; Contra-standard = category-breaking shock.',
    distractorAnalysis: {
      0: {
        trapName: 'Legalistic Fabrication',
        whyTempting: '"Standard" sounds regulatory.',
        refutation: 'Walton’s taxonomy is perceptual-stylistic, not statutory copyright law.',
      },
      1: {
        trapName: 'Permanent Exclusion Error',
        whyTempting: '"Tending to disqualify" sounds fatal.',
        refutation: 'Contra-standard features frequently become celebrated shock tactics or inaugurate *new* artistic categories.',
      },
      3: {
        trapName: 'Inverting Variable vs. Standard',
        whyTempting: 'All three terms interact.',
        refutation: 'It is *standard* features that tend to recede into perceptual background, while *variable* features actively drive aesthetic character.',
      },
    },
  },
  {
    id: 'aes-q121',
    number: 121,
    tier: 'Intermediate',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Levinson’s Persona Theory of Musical Expressiveness',
    sourceAnchor: 'Jerrold Levinson, "Musical Expressiveness" (1996)',
    stem: 'How does Jerrold Levinson’s "persona theory" modify pure contour theories (like Peter Kivy’s) to account for intense, subtle, or complex emotions in instrumental music?',
    options: [
      'It holds that listeners must read the composer’s private diary before every symphony.',
      'It claims musical expressiveness is an objective acoustic decibel threshold.',
      'It posits that music is expressive of an emotion insofar as listeners readily hear it as the *literal expression of that emotion by an indefinite fictional persona* imagined as the music’s agent.',
      'It argues instrumental music cannot express emotions beyond cheerfulness.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Levinson worries that static resemblance contours (like a basset hound face) cannot explain complex trajectories like hopefulness turning into stoic resignation across a Beethoven movement. Thus he argues listeners naturally animate music imaginatively as the expressive utterance/gestural behavior of an indeterminate musical *persona*.',
    teachingTakeaway:
      'Contour theorists hear emotion-looks; Levinson hears an imagined *persona* actually living and expressing that emotional arc.',
    distractorAnalysis: {
      0: {
        trapName: 'Biographical Literalism',
        whyTempting: '"Persona" might look like the composer’s real biography.',
        refutation: 'Levinson insists the musical persona is indefinite and *imagined* within the music—distinct from the real historical composer.',
      },
      1: {
        trapName: 'Physical Reductionism',
        whyTempting: 'Loudness correlates loosely with vigor.',
        refutation: 'Expressiveness for Levinson requires imaginative anthropomorphic hearing, not mere decibel readouts.',
      },
      3: {
        trapName: 'Underestimating Musical Range',
        whyTempting: 'Hanslick doubted complex emotions in music.',
        refutation: 'Levinson introduces the persona specifically to explain *more* subtle and narratively rich emotions (grief, triumph, yearning).',
      },
    },
  },
  {
    id: 'aes-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Susanne Langer’s Presentational Symbolism',
    sourceAnchor: 'Susanne K. Langer, Philosophy in a New Key (1942) & Feeling and Form (1953)',
    stem: 'How does Susanne Langer distinguish artistic "presentational symbolism" from ordinary scientific or verbal "discursive symbolism"?',
    options: [
      'Discursive symbols obey neither grammar nor vocabulary, whereas art reduces feeling to pure algebra.',
      'Presentational symbols can express feeling only by translating music into English footnotes.',
      'Langer argues music is meaningless sensory noise identical to street traffic.',
      'Discursive symbols convey concepts sequentially through dictionary units and syntax, whereas presentational symbols articulate the dynamic morphology of human feeling simultaneously as an indivisible organic whole.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Philosophy in a New Key and Feeling and Form, Langer argues that language ("discursive symbolism") strings together discrete, dictionary-defined units linearly, leaving the inner rhythm of felt life ineffable—whereas art creates "presentational symbols" whose interdependent elements display the temporal morphology of feeling all at once.',
    teachingTakeaway:
      'Discursive = word-by-word sequential reference; Presentational = non-verbal organic form mirroring the rhythmic life of feeling.',
    distractorAnalysis: {
      0: {
        trapName: 'Reversing Discursive Structure',
        whyTempting: 'Associates formal syntax loosely with math.',
        refutation: 'Discursive language specifically relies on dictionary units and grammatical syntax; art lacks a fixed vocabulary.',
      },
      1: {
        trapName: 'Verbal Translation Trap',
        whyTempting: 'Program notes often accompany concerts.',
        refutation: 'Langer insists presentational symbols express precisely what *cannot* be paraphrased adequately in prose.',
      },
      2: {
        trapName: 'Anti-Symbolic Reduction',
        whyTempting: 'Non-discursive sounds "non-meaningful" to strict positivists.',
        refutation: 'Langer explicitly pushes back against logical positivism by proving non-discursive art is still genuinely *symbolic*.',
      },
    },
  },
  {
    id: 'aes-q123',
    number: 123,
    tier: 'Intermediate',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Monroe Beardsley’s Three General Canons of Evaluation',
    sourceAnchor: 'Monroe C. Beardsley, Aesthetics: Problems in the Philosophy of Criticism (1958)',
    stem: 'Which triad constitutes Monroe Beardsley’s "general canons" of objective aesthetic evaluation—standards he claims always count toward an artwork’s value across media?',
    options: [
      'Financial auction price, celebrity fame, and political orthodoxy.',
      'Moral didacticism, biographical fidelity, and religious piety.',
      'Unity (coherence and completeness), complexity (richness of internal differences), and intensity of regional human-affective quality.',
      'Exact photographic accuracy, bright color saturation, and symmetrical framing.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Defending objective critical reasons against pure relativism without relying on extrinsic biographical or moral norms, Beardsley argues all positive aesthetic reasons boil down to three primary canons: unity, complexity, and intensity of regional quality (vitality, poignancy, or dramatic force).',
    teachingTakeaway:
      'Beardsley’s critical triad—Unity, Complexity, Intensity—aims to anchor objective evaluation wholly inside the work’s experienced structure.',
    distractorAnalysis: {
      0: {
        trapName: 'Extrinsic Sociology Trap',
        whyTempting: 'Fame and price drive gallery attention.',
        refutation: 'Beardsley is an aesthetic autonomist/instrumentalist focused on internal experiential capacity, not market hype.',
      },
      1: {
        trapName: 'Heteronomous Moral/Biographical Trap',
        whyTempting: 'Traditional critics praised pious lessons.',
        refutation: 'Beardsley treats moral preachiness and biography as *external* non-aesthetic criteria.',
      },
      3: {
        trapName: 'Classical Mimetic Narrowing',
        whyTempting: 'Symmetry and accuracy sound formal.',
        refutation: 'Asymmetrical modernist paintings and dissonant music can still score high on Beardsleyan unity, complexity, and intensity.',
      },
    },
  },
  {
    id: 'aes-q124',
    number: 124,
    tier: 'Intermediate',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Moderate Intentionalism on Titles & Aesthetic Character',
    sourceAnchor: 'Jerrold Levinson, "Titles" (1985); Stephen Davies, Definitions of Art',
    stem: 'Why do moderate contextualists and intentionalists (such as Jerrold Levinson and Stephen Davies) insist that a painting’s or composition’s artist-given title belongs internally to its aesthetic properties?',
    options: [
      'Because titles legally guarantee museum insurance payouts.',
      'Because titles only serve librarians indexing exhibition catalogs and never alter perception.',
      'Because artists legally must explain every line of their painting in the title.',
      'Because a non-arbitrary title actively focuses, frames, and alters which features appear central, ironic, or expressive—just as "Untitled" deliberately resists determinate framing.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Contra radical formalism that strips off titles as external labels, Levinson demonstrates that calling a monochrome canvas "Red Square" versus "Drowning Martyr" versus "Untitled" transforms the perceptual weights, ironic tension, and expressive import actually experienced in the work.',
    teachingTakeaway:
      'Titles aren’t mere luggage tags on finished art; they operate as perceptual lenses tuning what the work expresses.',
    distractorAnalysis: {
      0: {
        trapName: 'Cataloging/Legal Reduction',
        whyTempting: 'Archivists do need unique names.',
        refutation: 'Legal indexing doesn’t explain why switching a title transforms irony, sadness, or formal emphasis.',
      },
      1: {
        trapName: 'Strict Formalist Dismissal',
        whyTempting: 'Clive Bell treated titles as irrelevant literary crutches.',
        refutation: 'Levinson and Davies explicitly refute pure formalism by showing titles reshape perceptual aesthetic experience itself.',
      },
      2: {
        trapName: 'Over-Literal Intentionalism',
        whyTempting: 'Some artists choose cryptic or playful titles.',
        refutation: 'A title directs or destabilizes framing without having to spell out a literal prose plot.',
      },
    },
  },
  {
    id: 'aes-q125',
    number: 125,
    tier: 'Intermediate',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Maurice Mandelbaum on Non-Exhibited Relational Properties',
    sourceAnchor: 'Maurice Mandelbaum, "Family Resemblances and Generalization Concerning the Arts" (1965)',
    stem: 'How did Maurice Mandelbaum challenge Morris Weitz’s claim that artworks share no common defining essence—merely overlapping "family resemblances"?',
    options: [
      'By discovering a single hidden pigment color present in every symphony, poem, and sculpture.',
      'By conceding that definitions of art are forever impossible in any language.',
      'By insisting that every artwork must be made out of Carrara marble.',
      'By arguing Weitz looked solely at *exhibited* surface traits while overlooking *non-exhibited relational properties*—just as biological family resemblance itself depends on non-visual genetic ancestry.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Mandelbaum pointed out a decisive flaw in Wittgenstein’s and Weitz’s metaphor: members of a real biological family share a common essence—genetic descent—even if no single facial feature appears in all of them! Likewise, artworks may share non-exhibited relational properties (creator intentions, institutional roles, or cultural contexts), reopening essentialist definitions (Danto, Dickie, Levinson).',
    teachingTakeaway:
      'Mandelbaum’s pivot saved philosophical definitions of art: stop hunting shared surface shapes and look for shared relational ancestry.',
    distractorAnalysis: {
      0: {
        trapName: 'Surface-Trait Relapse',
        whyTempting: 'A hidden visual cue sounds like an essence.',
        refutation: 'Mandelbaum explicitly grants Weitz that *exhibited* visual/auditory traits lack a single common core.',
      },
      1: {
        trapName: 'Surrendering to Weitz',
        whyTempting: 'Mandelbaum and Weitz debate closely.',
        refutation: 'Mandelbaum wrote his 1965 paper specifically to *refute* Weitz’s neo-Wittgensteinian skepticism.',
      },
      2: {
        trapName: 'Material Absurdity',
        whyTempting: 'Marble is classic sculpture material.',
        refutation: 'Mandelbaum seeks relational conditions across all arts, not one physical stone.',
      },
    },
  },
  {
    id: 'aes-q126',
    number: 126,
    tier: 'Intermediate',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Goodman on Syntactic Density vs. Finite Differentiation',
    sourceAnchor: 'Nelson Goodman, Languages of Art (1968), Ch. 4 ("The Theory of Notation")',
    stem: 'Why does Nelson Goodman classify an unnotated oil painting as belonging to a *dense* symbol system, whereas a standard Western musical score belongs to an *articulate* (notational) system?',
    options: [
      'Because oil paintings are physically heavier than sheet music.',
      'Because musical scores prohibit exact copying by printing presses.',
      'Because in a painting every infinitesimal shift in pigment thickness or contour can constitute a distinct symbol (syntactic/semantic density), whereas a musical score relies on disjoint, finitely differentiated characters (e.g., C# vs. D) permitting exact score-equivalence.',
      'Because oil paintings lack any representational or expressive meaning.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Goodman constructs a strict formal theory of notation: a score must be syntactically *disjoint* and *finitely differentiated* (between two notes on a staff there isn’t an infinite continuum of ambiguous intermediate characters), enabling allographic identity across accurate copies. Sketches and paintings lack finite differentiation—every micro-nuance counts—making them syntactically/semantically dense and autographic.',
    teachingTakeaway:
      'Articulate (disjoint, finitely differentiated) = allographic score; Dense (continuous, non-differentiated) = autographic canvas/sketch.',
    distractorAnalysis: {
      0: {
        trapName: 'Physical Weight Confusion',
        whyTempting: '"Dense" in physics means mass per volume.',
        refutation: 'Goodman’s "density" is purely logical/semiotic (between any two symbols lies a third symbol), never physical mass.',
      },
      1: {
        trapName: 'Inverting Copyability',
        whyTempting: 'Both scores and prints get reproduced.',
        refutation: 'Scores *enable* exact allographic copying precisely because discrete notational characters resist ambiguity.',
      },
      3: {
        trapName: 'Semantic Nihilism Trap',
        whyTempting: 'Density sounds chaotic.',
        refutation: 'Goodman holds paintings are intensely meaningful and *replete* symbol systems, just non-notational ones.',
      },
    },
  },
  {
    id: 'aes-q127',
    number: 127,
    tier: 'Intermediate',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Amie Thomasson’s Artifactualism & Authoritative Intention',
    sourceAnchor: 'Amie L. Thomasson, "The Ontology of Art" (2004) & Ordinary Objects',
    stem: 'How does Amie Thomasson’s "artifactualist" ontology defend ordinary realism about artworks (like novels, paintings, and musical pieces) without postulating mysterious eternal Platonic forms?',
    options: [
      'By claiming artworks dissolve into pure hallucinations whenever readers close their eyes.',
      'By equating every artwork exclusively with raw chemical atoms untouched by mind.',
      'By declaring all artworks to be timeless numbers existing outside human history.',
      'By treating artworks as genuine public *cultural artifacts* brought into existence through creators’ largely successful intentions under shared historical-kind practices, rather than mind-independent natural kinds.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Rejecting both eliminativism (nothing exists beyond paint molecules) and Platonism (works sit eternally in abstract heaven), Thomasson argues artworks are abstract or concrete *human-made artifacts*: their identity and persistence conditions are fixed conceptually by the practices and creator intentions governing that art kind.',
    teachingTakeaway:
      'Artifactualism steers between Platonism (uncreated eternal forms) and physical reductionism (mere ink/canvas blobs).',
    distractorAnalysis: {
      0: {
        trapName: 'Subjective Idealism Trap',
        whyTempting: 'Mind-dependence sounds private.',
        refutation: 'Cultural artifacts remain public, intersubjective entities persisting even when no one happens to look at them.',
      },
      1: {
        trapName: 'Eliminative Materialism',
        whyTempting: 'Physical lumps clearly exist.',
        refutation: 'Thomasson opposes eliminativism by defending higher-level cultural artifact kinds.',
      },
      2: {
        trapName: 'Platonic Realism Target',
        whyTempting: 'Kivy and Dodd defend musical Platonism.',
        refutation: 'Thomasson explicitly rejects eternal Platonism because artifacts are *created in time* by artists.',
      },
    },
  },
  {
    id: 'aes-q128',
    number: 128,
    tier: 'Intermediate',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Sherri Irvin on Artist’s Sanction in Contemporary Art',
    sourceAnchor: 'Sherri Irvin, "The Artist’s Sanction in Contemporary Art" (2005)',
    stem: 'In Sherri Irvin’s ontology of contemporary installation and conceptual art, what critical role does "the artist’s sanction" play when an exhibition displays replaceable everyday materials (like Félix González-Torres’s candy piles)?',
    options: [
      'It obligates museums to arrest any viewer who touches the artwork.',
      'It forbids museums from ever replacing spoiled fruit or melted ice under any circumstances.',
      'It fixes the work’s exact constitutive boundaries, permitted display variations, and replaceable versus fixed material parameters through public authoritative stipulations.',
      'It proves contemporary installation works have no ontological identity at all.',
    ],
    correctIndex: 2,
    correctExplanation:
      'When two curators face identical piles of wrapped candies or rotting butter, physical inspection alone cannot reveal whether viewers may eat the candies or whether spoiled butter must be replaced or left decaying. Irvin shows the artist’s *publicly accessible sanction* (directives, instructions, prior approvals) constitutes the artwork’s normative boundaries and persistence rules.',
    teachingTakeaway:
      'In contemporary installation art, the artwork’s edges and conservation rules are drawn by the *artist’s sanction*, not mere physical glue.',
    distractorAnalysis: {
      0: {
        trapName: 'Traditional Museum Taboo',
        whyTempting: 'Touching artworks is normally banned.',
        refutation: 'González-Torres’s candy-spill works explicitly invite viewers to take and eat a piece, then replenish the pile.',
      },
      1: {
        trapName: 'Rigid Physical Conservation Trap',
        whyTempting: 'Classical painting conservation preserves original paint.',
        refutation: 'Irvin contrasts works sanctioning decay (Anya Gallaccio) with works sanctioning fresh replacement.',
      },
      3: {
        trapName: 'Ontological Nihilism',
        whyTempting: 'Ephemeral installations look unfixed.',
        refutation: 'Irvin uses artist’s sanction specifically to prove such works *do* possess crisp, determinate ontological parameters.',
      },
    },
  },
  {
    id: 'aes-q129',
    number: 129,
    tier: 'Intermediate',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Roman Ingarden on Literary Strata & Indeterminacy',
    sourceAnchor: 'Roman Ingarden, The Literary Work of Art (1931)',
    stem: 'In Polish phenomenologist Roman Ingarden’s ontology of the literary work, what are "places of indeterminacy" (Unbestimmtheitsstellen) and how does the reader engage them?',
    options: [
      'Printing typos left accidentally by sloppy typesetters.',
      'Chapters deliberately left blank so readers write the ending themselves.',
      'Secret hidden puzzles solvable only by reading backward.',
      'Inevitable unstated aspects of represented objects (e.g., the exact eye color of a character if never mentioned) that the active reader imaginatively fills in during *concretization*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Ingarden models the literary work as a purely intentional, schematic four-stratum structure (sound, meaning units, schematized aspects, represented objectivities). Because finite words cannot exhaustively specify every detail of a person or room, the work contains structural *spots of indeterminacy* which each reader aesthetically completes ("concretizes") within textually permitted bounds.',
    teachingTakeaway:
      'The literary work itself is schematic (full of Unbestimmtheitsstellen); each aesthetic reading performs a fresh *concretization*.',
    distractorAnalysis: {
      0: {
        trapName: 'Editorial Defect Confusion',
        whyTempting: 'Typos are gaps in text accuracy.',
        refutation: 'Ingarden treats indeterminacy as *essential* to linguistic representation itself, even in flawless texts.',
      },
      1: {
        trapName: 'Literal Blank-Page Gimmick',
        whyTempting: 'Experimental novels play with blank pages.',
        refutation: 'Spots of indeterminacy pervade *every* descriptive sentence (e.g., "an old man walked in" leaves nose shape and shoe laces unspecified).',
      },
      2: {
        trapName: 'Cryptographic Distractor',
        whyTempting: 'Mysteries involve hidden clues.',
        refutation: 'Concretization is ordinary imaginative completion, not secret decoding.',
      },
    },
  },
  {
    id: 'aes-q130',
    number: 130,
    tier: 'Intermediate',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Denis Dutton on Forgery as Misrepresented Artistic Achievement',
    sourceAnchor: 'Denis Dutton, "Artistic Crimes: The Problem of Forgery in the Arts" (1979)',
    stem: 'How does Denis Dutton explain why discovering that a dazzling "Vermeer" was painted in the 1930s by Han van Meegeren genuinely diminishes its artistic value?',
    options: [
      'Because oil paint manufactured in the 1930s always fades within ten years.',
      'Because critics refuse to admire works unless they are at least three hundred years old.',
      'Because artworks are rightly appreciated as human *performances* overcoming historical problems and technical risks—so misattributing an easy derivative imitation as a groundbreaking 17th-century triumph falsifies the achievement.',
      'Because Dutton adopts Clive Bell’s view that history and origin are aesthetically irrelevant.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Analogous to discovering a "four-minute mile" was achieved on a hidden moped or by cutting across the infield, Dutton contends aesthetic appraisal evaluates artworks as historical human *performances* (what problems were solved, what conventions broke new ground, what skill was shown). Van Meegeren’s pastiche represents an utterly different—and far lesser—artistic achievement than a genuine 17th-century Vermeer breakthrough.',
    teachingTakeaway:
      'Dutton’s achievement model: art appreciation tracks *what was done* in historical context, not just what raw pixels hit the retina.',
    distractorAnalysis: {
      0: {
        trapName: 'Material Decay Trap',
        whyTempting: 'Forgers sometimes bake resin to fake age.',
        refutation: 'Even if chemically indestructible, a forgery misrepresents historical achievement.',
      },
      1: {
        trapName: 'Antiquarian Bias Caricature',
        whyTempting: 'Older antiques fetch high prices.',
        refutation: 'Dutton honors contemporary breakthroughs too; the issue is *genuine historical novelty* versus retrospective imitation.',
      },
      3: {
        trapName: 'Reversing Dutton’s Target',
        whyTempting: 'Bell is famous in forgery discussions.',
        refutation: 'Dutton explicitly *attacks* formalist ahistoricism (Beardsley, Bell) using his performance-achievement thesis.',
      },
    },
  },
  {
    id: 'aes-q131',
    number: 131,
    tier: 'Intermediate',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Tamar Gendler on "Cantian" vs. "Wontian" Imaginative Resistance',
    sourceAnchor: 'Tamar Szabó Gendler, "The Puzzle of Imaginative Resistance" (2000)',
    stem: 'In Tamar Szabó Gendler’s analysis of imaginative resistance (when a story asserts something morally perverse like "and so murdering the innocent newborn was completely righteous"), what distinguishes her "wontian" diagnosis from a "cantian" diagnosis?',
    options: [
      'Readers cannot parse English grammar whenever moral adjectives appear.',
      'Authors secretly erase morally sensitive chapters prior to printing.',
      'Only Kantian philosophers feel uncomfortable with violent plots.',
      'Readers *could* conceptually suppose the moral falsehood in isolation, yet *will not* "play along" imaginatively because doing so risks exporting abhorrent real-world moral frameworks back from the fiction ("pop-out").',
    ],
    correctIndex: 3,
    correctExplanation:
      'Where "cantians" (like Kendall Walton) emphasize conceptual impossibility—moral claims supervene tightly on non-moral facts so twisting them breaks coherence—Gendler defends a predominantly "wontian" view: readers refuse ("won’t") to cooperate imaginatively when a text demands endorsing perverse moral judgments, experiencing a jarring "pop-out" effect that draws attention to an unreliable narrator or author.',
    teachingTakeaway:
      'Cantian = imaginative gridlock ("can’t conceive it"); Gendler’s Wontian = normative refusal ("won’t endorse perverse exportation").',
    distractorAnalysis: {
      0: {
        trapName: 'Syntactic Failure Myth',
        whyTempting: 'Resistance happens mid-sentence.',
        refutation: 'The sentence is grammatically spotless and semantically clear—making our refusal philosophically puzzling.',
      },
      1: {
        trapName: 'Censorship Distortion',
        whyTempting: 'Editorial suppression happens historically.',
        refutation: 'Imaginative resistance occurs inside the mind of a reader actually reading the printed words.',
      },
      2: {
        trapName: 'Pun on "Kantian"',
        whyTempting: '"Cantian" sounds identical to "Kantian" aloud!',
        refutation: 'Gendler coined "cantian" from "can’t" (cannot imagine) versus "wontian" from "won’t" (refuses to imagine)—nothing to do with Immanuel Kant.',
      },
    },
  },
  {
    id: 'aes-q132',
    number: 132,
    tier: 'Intermediate',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'E. D. Hirsch Jr. on Meaning vs. Significance',
    sourceAnchor: 'E. D. Hirsch Jr., Validity in Interpretation (1967)',
    stem: 'How does E. D. Hirsch Jr. preserve objective interpretive validity against radical reader-response relativism using the distinction between "meaning" and "significance"?',
    options: [
      '"Meaning" is whatever emotional mood a reader feels today, while "significance" is the dictionary etymology.',
      'Both "meaning" and "significance" change arbitrarily every time a new generation reads Hamlet.',
      '"Meaning" is the determinate, stable verbal intention willed by the author through linguistic norms, whereas "significance" names the ever-changing relation of that fixed meaning to present readers, values, or historical contexts.',
      'Meaning belongs solely to scientific papers, while poetry only has significance.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Validity in Interpretation, Hirsch argues that without a fixed determinate object, criticism has no criterion of error. He locates stable *meaning* in the author’s willed verbal type ("what the text says"), while welcoming legitimate historical, political, or personal evolution under *significance* ("how that meaning matters to us now").',
    teachingTakeaway:
      'Hirsch’s split: Meaning stays anchored to authorial verbal intent; Significance evolves across history.',
    distractorAnalysis: {
      0: {
        trapName: 'Inverting Meaning and Significance',
        whyTempting: 'Uses Hirsch’s exact pair of terms.',
        refutation: 'Reader moods/relations belong to *significance*; fixed verbal intention belongs to *meaning*.',
      },
      1: {
        trapName: 'Radical Hermeneutic Collapse',
        whyTempting: 'Some deconstructive readers deny fixed meaning altogether.',
        refutation: 'Hirsch specifically builds this distinction to *rescue* stable meaning from total historical flux.',
      },
      3: {
        trapName: 'Positivist Exclusion',
        whyTempting: 'Logical positivists segregated cognitive vs. emotive speech.',
        refutation: 'Hirsch applies the meaning/significance distinction across all literary and legal interpretation.',
      },
    },
  },
  {
    id: 'aes-q133',
    number: 133,
    tier: 'Intermediate',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Gregory Currie on Simulation Theory & Fiction',
    sourceAnchor: 'Gregory Currie, "The Moral Psychology of Fiction" (1995); Arts and Minds (2004)',
    stem: 'In Gregory Currie’s cognitive account of narrative fiction, how does "offline mental simulation" explain both empathy with fictional characters and moral learning from novels?',
    options: [
      'Fiction implants literal false eyewitness memories inside human skulls.',
      'Readers shut down all emotional systems and analyze plots purely as Boolean logic gates.',
      'Simulation replaces real-world human sympathy with robotic apathy.',
      'Engaging fiction runs real-world belief, desire, and planning mechanisms "offline" (decoupled from immediate action), allowing safe rehearsal of alternative perspectives and emotional calibration.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Adapting cognitive science’s simulation theory of mindreading, Currie argues that narrative make-believe engages our ordinary perceptual, emotional, and practical reasoning engines *offline*—shielded from bodily flight-or-fight output—letting us test-drive unfamiliar dilemmas, widen imaginative sympathy, and refine moral discernment.',
    teachingTakeaway:
      'Fiction acts as a low-risk cognitive flight simulator running real emotion/empathy engines offline.',
    distractorAnalysis: {
      0: {
        trapName: 'Delusional Confusion Trap',
        whyTempting: 'Vivid immersion blurs lines briefly.',
        refutation: 'Running mechanisms *offline* specifically keeps fictional inputs quarantined from literal belief-action systems.',
      },
      1: {
        trapName: 'Cold Logicism',
        whyTempting: '"Cognitive" sounds purely deductive.',
        refutation: 'Currie emphasizes emotional and somatic simulation, not detached Boolean calculation.',
      },
      2: {
        trapName: 'Anti-Empathy Distortion',
        whyTempting: 'Artificial "simulation" sounds cold or fake.',
        refutation: 'For Currie, mental simulation *is* the natural mechanism behind human empathy and moral imagination.',
      },
    },
  },
  {
    id: 'aes-q134',
    number: 134,
    tier: 'Intermediate',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Jenefer Robinson’s Deeper than Reason',
    sourceAnchor: 'Jenefer Robinson, Deeper than Reason: Emotion and its Role in Literature, Music, and Art (2005)',
    stem: 'What sequence does Jenefer Robinson defend in Deeper than Reason regarding how literary works and music elicit deep emotional understanding?',
    options: [
      'Cool intellectual reflection must arrive first and completely block non-cognitive bodily startle.',
      'Music and novels never trigger bodily arousal—only abstract semantic deductions.',
      'Rapid, non-cognitive "affective appraisals" trigger bodily emotion *before* slower cognitive monitoring updates, refines, and illuminates what the work reveals—making raw feeling itself an instrument of literary discovery.',
      'Emotional responses are irrelevant accidents that readers should medicate away before reading.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Drawing on Joseph LeDoux’s affective neuroscience alongside romantic criticism, Robinson argues that emotion is an ongoing process starting with fast automatic bodily appraisal (sweating, tears, startle at fictional betrayal or dissonant chords) followed by reflective cognitive monitoring—so weeping at *Anna Karenina* teaches us subtle moral truths we would miss through detached clinical analysis.',
    teachingTakeaway:
      'Robinson flips hyper-intellectualism: fast bodily emotional appraisal leads our slow intellect to discover deep literary insight.',
    distractorAnalysis: {
      0: {
        trapName: 'Hyper-Cognitivist Inversion',
        whyTempting: 'Judgmental emotion theories put propositional beliefs first.',
        refutation: 'Robinson explicitly critiques purely belief-based cognitivism by highlighting sub-propositional affective appraisals.',
      },
      1: {
        trapName: 'Formalist Bloodlessness',
        whyTempting: 'Hanslick dismissed physiological shivers.',
        refutation: 'Robinson devotes major chapters to physiological startle and affective entrainment in music and fiction.',
      },
      3: {
        trapName: 'Stoic Suppression Error',
        whyTempting: 'Old-school New Critics feared the Affective Fallacy.',
        refutation: 'Robinson rehabilitates reader emotion as an indispensable epistemic probe rather than a fallacy.',
      },
    },
  },
  {
    id: 'aes-q135',
    number: 135,
    tier: 'Intermediate',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Robert Hopkins on Aesthetic Testimony ("Unavailability")',
    sourceAnchor: 'Robert Hopkins, "How to Be a Pessimist about Aesthetic Testimony" (2011)',
    stem: 'How does Robert Hopkins distinguish his nuanced "unavailability pessimism" about aesthetic testimony from blunt epistemic skepticism?',
    options: [
      'By insisting art critics always lie intentionally about every exhibition.',
      'By claiming aesthetic properties do not exist and all taste is meaningless noise.',
      'By arguing aesthetic opinions are legally banned from courtrooms.',
      'By granting that expert testimony *can* justify belief ("this film is brilliant"), while explaining why forming genuine aesthetic *judgment* by mere deference still violates the deeper norm of first-hand appreciation ("unavailable to borrow").',
    ],
    correctIndex: 3,
    correctExplanation:
      'Unlike blunt skeptics who say testimony yields zero knowledge, Hopkins grants testimony can transmit justified true belief about aesthetic facts ("Rembrandt’s Night Watch is dramatic"). Yet aesthetic *judgment* (a distinct normative practice requiring personally grasping how features merit admiration) cannot properly be borrowed second-hand—explaining why parroting a critic’s verdict feels fraudulent.',
    teachingTakeaway:
      'Hopkins’s insight: testimony gives you *belief* about art’s goodness, yet cannot supply authentic *aesthetic judgment* without first-hand encounter.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Cynicism Distractor',
        whyTempting: 'Critics can have bad incentives.',
        refutation: 'Even with 100% honest, infallible experts, Hopkins argues second-hand aesthetic judgment remains inappropriate.',
      },
      1: {
        trapName: 'Non-Cognitivist Nihilism',
        whyTempting: 'Skepticism about testimony often pairs with subjectivism.',
        refutation: 'Hopkins allows genuine aesthetic truth and knowledge, separating knowledge-transmission from legitimate judgment-norms.',
      },
      2: {
        trapName: 'Legalistic Fabrication',
        whyTempting: '"Testimony" is a legal word.',
        refutation: 'In epistemology, "testimony" means telling/believing others’ assertions generally.',
      },
    },
  },
  {
    id: 'aes-q136',
    number: 136,
    tier: 'Intermediate',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Noël Carroll’s Moderate Moralism',
    sourceAnchor: 'Noël Carroll, "Moderate Moralism" (1996)',
    stem: 'What distinguishes Noël Carroll’s "Moderate Moralism" from both Radical Autonomism and strong Ethicism regarding narrative art?',
    options: [
      'It claims moral evaluation should replace every artistic standard including prose and rhythm.',
      'It holds that moral virtues or flaws never affect a work’s aesthetic value under any circumstances.',
      'It insists every great novel must end with an explicit church sermon.',
      'It argues that *some* artworks require moral engagement for their uptake, so a moral defect that blocks audience absorption (e.g., asking us to admire sadistic cruelty) *can* constitute an aesthetic flaw—without claiming *every* moral flaw is automatically an aesthetic flaw.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Against Radical Autonomism ("morality never affects aesthetic value") and Gaut’s invariant Ethicism ("every prescribed immoral attitude is an aesthetic defect"), Carroll’s Moderate Moralism holds that narrative works recruit real moral emotions (pity, outrage, admiration) as constitutive design elements; when a morally grotesque prescription repels sensitive readers and derails intended emotional uptake, that moral defect becomes an aesthetic failure.',
    teachingTakeaway:
      'Moderate Moralism: morality doesn’t dominate all art, yet when moral uptake is part of a story’s engine, moral failure breaks the engine.',
    distractorAnalysis: {
      0: {
        trapName: 'Extreme Moralism Collapse',
        whyTempting: 'Tolstoy subordinated art to moral-religious test.',
        refutation: 'Carroll explicitly labels his view *moderate* to preserve formal and non-moral aesthetic virtues.',
      },
      1: {
        trapName: 'Radical Autonomism Swap',
        whyTempting: 'Autonomism is Moderate Moralism’s direct opponent.',
        refutation: 'Denying moral-aesthetic interaction defines Radical Autonomism, not Moderate Moralism.',
      },
      2: {
        trapName: 'Didactic Caricature',
        whyTempting: 'Moralism often evokes heavy-handed preaching.',
        refutation: 'Carroll notes heavy-handed sermons are themselves *aesthetic flaws*, whereas subtle tragic works deepen moral perception naturally.',
      },
    },
  },
  {
    id: 'aes-q137',
    number: 137,
    tier: 'Intermediate',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Matthew Kieran’s Cognitive Immoralism',
    sourceAnchor: 'Matthew Kieran, "Forbidden Knowledge: The Challenge of Immoralism" (2003)',
    stem: 'What counterintuitive thesis does Matthew Kieran defend under "Cognitive Immoralism" against standard moralist assumptions?',
    options: [
      'Audiences should imitate every villain’s crimes after finishing a novel.',
      'Aesthetic value has zero connection to human understanding or cognition.',
      'An artwork’s *morally defective* or transgressive perspective can sometimes enhance its *aesthetic* value by expanding cognitive understanding of perverse motives and emotional complexity that pure moralizing excludes.',
      'Only completely harmless nursery rhymes possess high artistic merit.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Challenging both Ethicism and Moderate Moralism, Kieran contends that works inviting imaginative engagement with morally flawed or repellent attitudes (e.g., cruelty, obsessive lust, cynicism in Dostoevsky, Bacon, or Humbert Humbert) can deepen our experiential insight into human darkness—so a work can be artistically *better* in virtue of its moral transgression rather than merely *in spite of* it.',
    teachingTakeaway:
      'Immoralism doesn’t endorse real-world crime; it argues artistic transgression can deliver genuine cognitive-aesthetic depth.',
    distractorAnalysis: {
      0: {
        trapName: 'Action-Endorsement Error',
        whyTempting: '"Immoralism" sounds like encouraging vice.',
        refutation: 'Kieran analyzes imaginative understanding in art, never advocating real-life cruelty.',
      },
      1: {
        trapName: 'Anti-Cognitivist Trap',
        whyTempting: 'Formalists separate art from knowledge.',
        refutation: 'Kieran’s position is explicitly *cognitive* immoralism—relying on cognitive gain to validate aesthetic merit.',
      },
      3: {
        trapName: 'Saccharine Inversion',
        whyTempting: 'Reverses Kieran’s entire thesis.',
        refutation: 'Kieran argues squeaky-clean moralism often produces shallow, naive art.',
      },
    },
  },
  {
    id: 'aes-q138',
    number: 138,
    tier: 'Intermediate',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Anne W. Eaton on Rough Heroes & Moral Ambivalence',
    sourceAnchor: 'Anne W. Eaton, "Robust Immoralism" (2012)',
    stem: 'How does Anne W. Eaton use "rough heroes" (like Milton’s Satan or Tony Soprano) to defend "Robust Immoralism" against Berys Gaut’s Ethicism?',
    options: [
      'She argues rough heroes fail aesthetically because audiences always despise them from page one.',
      'She claims narrative television lacks any aesthetic properties whatsoever.',
      'She proposes censoring every anti-hero from modern fiction.',
      'She shows such works deliberately make a deeply vicious protagonist charming and compelling, so their aesthetic triumph depends on creating genuine moral-sympathetic tension rather than failing whenever we feel conflicted.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In "Robust Immoralism," Eaton distinguishes ordinary villains from "rough heroes"—characters whose grave vices are neither sanitized nor hidden, yet the work crafts intense admiration and sympathy toward them, trapping viewers in painful moral-aesthetic ambivalence. That deliberate tension *is* a major artistic achievement, contradicting Ethicism’s claim that inviting pro-attitudes toward vice is always an aesthetic defect.',
    teachingTakeaway:
      'Rough heroes don’t succeed *despite* seducing our sympathy for a monster; that unsettling moral-aesthetic split *is* their signature achievement.',
    distractorAnalysis: {
      0: {
        trapName: 'Ethicist Reply Misattributed',
        whyTempting: 'Ethicists try to explain away rough heroes as condemning their vice.',
        refutation: 'Eaton emphasizes works that genuinely seduce sympathy toward unapologetic vice without simply condemning it safely.',
      },
      1: {
        trapName: 'Medium Elitism',
        whyTempting: 'Classical aesthetics ignored TV series.',
        refutation: 'Eaton famously analyzes *The Sopranos* alongside *Paradise Lost* and *Lolita*.',
      },
      2: {
        trapName: 'Moral Censorship Confusion',
        whyTempting: 'Critiquing harmful tropes sounds censorious.',
        refutation: 'Eaton analyzes anti-hero success aesthetically while separately examining feminist critiques of eroticized sexual violence.',
      },
    },
  },
  {
    id: 'aes-q139',
    number: 139,
    tier: 'Intermediate',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Thomas Leddy vs. Yuriko Saito on Everyday Aesthetics',
    sourceAnchor: 'Thomas Leddy, The Extraordinary in the Ordinary (2012); Yuriko Saito, Aesthetics of the Familiar (2017)',
    stem: 'What theoretical contrast divides Thomas Leddy from Yuriko Saito within contemporary Everyday Aesthetics?',
    options: [
      'Leddy focuses strictly on classical marble ruins, while Saito only studies Broadway opera.',
      'Leddy denies that everyday objects can ever have aesthetic qualities.',
      'Saito prohibits any discussion of Japanese tea ceremonies or packaging.',
      'Leddy highlights "aura" and heightened *extraordinary* moments transforming ordinary things (closer to art experience), whereas Saito insists on keeping mundane familiarity—routines, messiness, and quiet practical care—centered without turning them into mini-artworks.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Inside Everyday Aesthetics, Leddy’s "The Extraordinary in the Ordinary" seeks quasi-artistic heightened "aura" (e.g., sunlight catching spilled coffee in a poetic moment). Saito cautions that forcing ordinary chores into "extraordinary epiphany" strips away the very mundanity—comfort, care, repair, tidiness—that makes everyday aesthetics distinct from fine art.',
    teachingTakeaway:
      'Leddy seeks the *extraordinary shimmer* inside ordinary life; Saito defends the *genuinely ordinary* without gallery-fying it.',
    distractorAnalysis: {
      0: {
        trapName: 'Fine-Art Reversal',
        whyTempting: 'Ruins and opera are classic aesthetics topics.',
        refutation: 'Both Leddy and Saito are leading founders of *everyday* aesthetics beyond fine art.',
      },
      1: {
        trapName: 'Everyday Denial Trap',
        whyTempting: 'Makes Leddy seem opposed to the subfield.',
        refutation: 'Leddy strongly affirms everyday aesthetics; the debate is *how* to characterize it (extraordinary aura vs. routine familiarity).',
      },
      2: {
        trapName: 'Ignoring Saito’s Primary Cases',
        whyTempting: 'Tea and packaging are central to Saito.',
        refutation: 'Saito uses Japanese packaging, laundry, and care ethics as her flagship examples.',
      },
    },
  },
  {
    id: 'aes-q140',
    number: 140,
    tier: 'Intermediate',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Emily Brady’s Integrated Aesthetic Model for Nature',
    sourceAnchor: 'Emily Brady, Aesthetics of the Natural Environment (2003)',
    stem: 'How does Emily Brady’s "Integrated Aesthetic" chart a middle course between Allen Carlson’s strict scientific cognitivism and subjective arousal views of nature?',
    options: [
      'It replaces nature appreciation entirely with indoor botanical museum dioramas.',
      'It asserts that ecological ignorance improves aesthetic appreciation.',
      'It synthesizes multisensory perception, disinterestedness, and disciplined *aesthetic imagination* (exploratory, projective, ampliative, revelatory) alongside—without strictly requiring—scientific knowledge.',
      'It claims only poetic mythologies—never ecology—belong to environmental taste.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Worried that Carlson’s pure scientific cognitivism shuts out untrained lovers of nature and ignores creative imaginative play, Brady defends an "Integrated Aesthetic": non-prejudiced, disinterested sensory immersion enriched by four disciplined modes of imagination (guarded against kitschy anthropomorphism) while allowing ecological insight as helpful rather than mandatory.',
    teachingTakeaway:
      'Brady integrates sense, Kantian disinterestedness, and disciplined imagination so nature aesthetics neither flattens into a science quiz nor drifts into fantasy.',
    distractorAnalysis: {
      0: {
        trapName: 'Indoor Artifact Substitution',
        whyTempting: 'Museum displays offer scientific context.',
        refutation: 'Brady insists on real, dynamic outdoors sensory encounter.',
      },
      1: {
        trapName: 'Anti-Knowledge Caricature',
        whyTempting: 'Resisting strict science prerequisites looks anti-scientific.',
        refutation: 'Brady welcomes scientific facts when integrated perceptually; she only denies science is *necessary* for every authentic nature judgment.',
      },
      3: {
        trapName: 'Anthropomorphic Fantasy Trap',
        whyTempting: 'Imagination can invent myths.',
        refutation: 'Brady explicitly rules out Disneyfied or narcissistic projections as inappropriate imaginative distortion.',
      },
    },
  },
  {
    id: 'aes-q141',
    number: 141,
    tier: 'Advanced',
    subfield: SF.RASA_GLOBAL,
    topic: 'Mammaṭa’s Defense of Vyañjanā Against Tātparya-śakti',
    sourceAnchor: 'Mammaṭa, Kāvyaprakāśa, Ullāsa 2 & 5',
    stem: 'In Ullāsa 5 of the Kāvyaprakāśa, how does Mammaṭa refute Mīmāṃsaka opponents (such as Abhihitānvayavādins) who claim poetic suggestion (vyañjanā) is merely "tātparya-śakti" (sentence-purport power)?',
    options: [
      'By conceding that tātparya explains every poetic resonance and abandoning dhvani theory completely.',
      'By insisting poetry never constructs complete grammatical sentences.',
      'By arguing Sanskrit sentences have no syntactic relation between individual word-meanings.',
      'Because tātparya-śakti exhausts itself once it synthesizes literal word-meanings into a unified primary sentence meaning, whereas vyañjanā operates *afterward*—even across different knowers, contexts, and non-verbal gestures—to suggest meanings contradictory or surplus to the sentence’s literal purport.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Mammaṭa preserves the dhvani synthesis systematically against Mīmāṃsā and Nyāya rivals: tātparya-śakti merely explains how discrete literal word senses (padārtha) link into a coherent sentence-sense (vākyārtha). Once that syntactic task finishes, *vyañjanā* generates fresh suggested meanings (e.g., an ironic warning opposite to a literal invitation) conditioned by speaker, addressee, tone, and context—proving it an irreducible linguistic power.',
    teachingTakeaway:
      'Tātparya builds the literal sentence out of words; Mammaṭa shows vyañjanā launches poetic suggestion *beyond* the completed literal sentence.',
    distractorAnalysis: {
      0: {
        trapName: 'Surrendering Dhvani',
        whyTempting: 'Mammaṭa engaged Mīmāṃsā heavily.',
        refutation: 'Mammaṭa became the canonical textbook *defender* of Ānandavardhana and Abhinavagupta’s dhvani school.',
      },
      1: {
        trapName: 'Syntactic Absurdity',
        whyTempting: 'Some avant-garde verse breaks syntax.',
        refutation: 'Classical Sanskrit kāvya showcases exquisitely rigorous grammar.',
      },
      2: {
        trapName: 'Ignoring Mīmāṃsā Debate',
        whyTempting: 'Conflates Abhihitānvayavāda with atomism.',
        refutation: 'Mammaṭa accepts tātparya for ordinary prose sentence-unification while carving out vyañjanā beyond it.',
      },
    },
  },
  {
    id: 'aes-q142',
    number: 142,
    tier: 'Advanced',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Nietzsche on Euripides and "Aesthetic Socratism"',
    sourceAnchor: 'Friedrich Nietzsche, The Birth of Tragedy (1872), §§11–15',
    stem: 'In The Birth of Tragedy, why does Nietzsche accuse Euripides and Socrates of killing authentic Attic tragedy?',
    options: [
      'Because Euripides introduced excessively wild drunken dithyrambs that banned spoken dialogue.',
      'Because Euripides replaced tragic wisdom with blind Homeric myth without rational argument.',
      'Because Euripides—guided by "aesthetic Socratism" ("to be beautiful everything must be intelligible")—replaced Aeschylean/Sophoclean mythic-musical mystery with moralizing rationalism, explanatory prologues, and bourgeois cleverness.',
      'Because Socrates wrote longer choral tragedies than Sophocles.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Nietzsche portrays Socrates as the prototype of "theoretical man," whispering through Euripides’s plays: "everything must be conscious to be beautiful." By shifting from the Dionysian musical chorus to rationalized domestic debate, justifying prologues, and deus ex machina solutions, Euripides severed the Apollonian-Dionysian bond and inaugurated optimistic dialectic.',
    teachingTakeaway:
      'Nietzsche’s villain isn’t chaos—it is Euripidean/Socratic *rationalistic optimism* demanding conscious clarity where tragic myth needs Dionysian abyss.',
    distractorAnalysis: {
      0: {
        trapName: 'Dionysian Excess Reversal',
        whyTempting: 'Euripides wrote *The Bacchae* about Dionysus!',
        refutation: 'Nietzsche reads *The Bacchae* ironically as Euripides’ late, tormented recantation of his lifelong anti-Dionysian rationalism.',
      },
      1: {
        trapName: 'Archaic Misattribution',
        whyTempting: 'Greek tragedies draw on Homeric myths.',
        refutation: 'Nietzsche praises *earlier* tragedy (Aeschylus/Sophocles) for mythic depth, condemning Euripides for domesticating myth.',
      },
      3: {
        trapName: 'Biographical Error',
        whyTempting: 'Plato mentions Socrates writing verses in prison (*Phaedo*).',
        refutation: 'Socrates wrote no tragic dramas; Nietzsche treats him as an anti-tragic philosophical force.',
      },
    },
  },
  {
    id: 'aes-q143',
    number: 143,
    tier: 'Advanced',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Lyotard on the Postmodern Sublime',
    sourceAnchor: 'Jean-François Lyotard, "Answering the Question: What Is Postmodernism?" (1982)',
    stem: 'How does Jean-François Lyotard distinguish *modern* nostalgia from the *postmodern* sublime in avant-garde art?',
    options: [
      'Postmodernism simply copies Victorian floral wallpaper for cozy nostalgia.',
      'Postmodernism abandons Kant’s Third Critique entirely in favor of classical Greek proportion.',
      'Both modern and postmodern art exist only to deliver comfortable consumer consensus.',
      'Where modern art evokes the unpresentable as a *missing content* mourned within familiar comforting form, the *postmodern* sublime invokes the unpresentable *within presentation itself*—inventing new rules rather than soothing with nostalgic beauty.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In his celebrated essay appended to *The Postmodern Condition*, Lyotard adapts Kant’s sublime (where imagination fails to present a rational Idea): modern works like Proust still console readers with recognizable formal unity despite nostalgic loss, whereas postmodern works (like Joyce or Barnett Newman) shatter pre-established rules so the work *is* the event of presenting that an unpresentable exists.',
    teachingTakeaway:
      'Modern = mourning lost totality inside recognizable form; Lyotard’s Postmodern = sublime experimentation forging new un-pre-ruled presentations.',
    distractorAnalysis: {
      0: {
        trapName: 'Architectural Pastiche Confusion',
        whyTempting: 'Charles Jencks’s postmodern architecture used eclectic historical ornament.',
        refutation: 'Lyotard explicitly *attacks* nostalgic eclectic pastiche ("slackening") as counterfeit postmodernism.',
      },
      1: {
        trapName: 'Anti-Kantian Error',
        whyTempting: 'Postmodernists often critique Enlightenment rationalism.',
        refutation: 'Lyotard explicitly relies *on* Kant’s Analytic of the Sublime (especially §29) to theorize avant-garde rupture.',
      },
      2: {
        trapName: 'Comfort-Consensus Reversal',
        whyTempting: 'Pop art engages consumer media.',
        refutation: 'Lyotard defines the postmodern avant-garde precisely as *resisting* easy therapeutic taste and market consensus.',
      },
    },
  },
  {
    id: 'aes-q144',
    number: 144,
    tier: 'Advanced',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Aesthetic Supervenience & Asymmetrical Dependence',
    sourceAnchor: 'Frank Sibley (1959); Jerrold Levinson, "Aesthetic Supervenience" (1984); Nick Zangwill',
    stem: 'What modal thesis is asserted by standard "aesthetic supervenience," and why does it matter for aesthetic realism debates?',
    options: [
      'Non-aesthetic physical properties supervene strictly upon moral virtue alone.',
      'Two completely physically identical artworks can freely display totally opposite colors and rhythms.',
      'Every aesthetic property can be reduced without remainder to a short algebraic formula.',
      'There can be no aesthetic difference between two objects (held in the same historical-contextual category) without some underlying non-aesthetic difference—combining dependency on base facts with non-reducibility to simple rules.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Aesthetic supervenience ("no aesthetic difference without a subvening non-aesthetic/contextual difference") secures rational discipline in criticism without forcing reductionism: if one painting is "balanced" and another "garish," some variation in pigment, line, or contextual history must underlie the difference, even though no finite physical recipe positively entails gracefulness.',
    teachingTakeaway:
      'Supervenience = "fix the non-aesthetic + contextual base, and you fix the aesthetic facts"—grounding objectivity without formulaic reduction.',
    distractorAnalysis: {
      0: {
        trapName: 'Direction Reversal',
        whyTempting: 'Supervenience is an asymmetric relation.',
        refutation: 'Aesthetic properties supervene *on* non-aesthetic/structural properties, not vice versa.',
      },
      1: {
        trapName: 'Denying Supervenience Altogether',
        whyTempting: 'Danto’s indiscernibles seem to share physical surfaces.',
        refutation: 'Supervenience includes *contextual/relational* non-aesthetic differences (artist intent, history), preserving supervenience even for Brillo Boxes.',
      },
      2: {
        trapName: 'Confusing Supervenience with Reduction',
        whyTempting: 'Both link aesthetic to physical.',
        refutation: 'Philosophy of mind and aesthetics invoke supervenience precisely to keep *dependency* while *rejecting* reductive rule-translation.',
      },
    },
  },
  {
    id: 'aes-q145',
    number: 145,
    tier: 'Advanced',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Julian Dodd’s Defense of Timeless Sonic Platonism',
    sourceAnchor: 'Julian Dodd, Works of Music: An Essay in Ontology (2007)',
    stem: 'How does Julian Dodd defend pure "timeless sonic Platonism" against the objection that composers genuinely *create* (rather than discover) musical works like Beethoven’s Ninth?',
    options: [
      'He argues Beethoven’s Ninth exists only inside physical vinyl records pressed after 1920.',
      'He denies Beethoven ever lived or wrote symphonies.',
      'He embraces the "discovery" view via *sonicism*: musical works are eternal, unstructured sound-sequence types instantiated in time—calling Beethoven’s writing of the score "creative discovery" rather than literal ex nihilo bringing-into-existence.',
      'He accepts Levinson’s historical indicated-type ontology completely.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Bit-the-bullet Platonism: Dodd argues that because eternal sound-types don’t come into existence in 1824, musical *creation* is actually imaginative *discovery* and *notation* of a hitherto unheard eternal sound-sequence—maintaining that genuine musical works are strictly audible sound-types ("sonicism") and defending apparent historical originality as an epistemic achievement.',
    teachingTakeaway:
      'Levinson protects *creation* via historical indicated types; Dodd accepts *discovery* to protect clean, parsimonious type-token Platonism.',
    distractorAnalysis: {
      0: {
        trapName: 'Concrete Nominalism',
        whyTempting: 'Vinyl records are physical sound bearers.',
        refutation: 'Dodd is an explicit realist about *abstract eternal types*, opposing nominalism.',
      },
      1: {
        trapName: 'Biographical Fabrication',
        whyTempting: 'Denying creation can sound absurd.',
        refutation: 'Dodd honors Beethoven’s genius as supreme creative *discovery* of an eternal sound-structure.',
      },
      3: {
        trapName: 'Swapping Ontological Rivals',
        whyTempting: 'Dodd and Levinson engage directly in the same debate.',
        refutation: 'Dodd’s book *Works of Music* is the flagship refutation of Levinson’s contextual/indicated-type theory.',
      },
    },
  },
  {
    id: 'aes-q146',
    number: 146,
    tier: 'Advanced',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Actual vs. Hypothetical Intentionalism (Carroll vs. Levinson)',
    sourceAnchor: 'Noël Carroll ("Art, Intention, and Conversation") vs. Jerrold Levinson ("Intention and Interpretation in Literature")',
    stem: 'In literary interpretation, how does Jerrold Levinson’s "Hypothetical Intentionalism" differ from Noël Carroll’s "Modest Actual Intentionalism"?',
    options: [
      'Actual intentionalists consult no textual evidence whatsoever, whereas hypothetical intentionalists ignore grammar.',
      'Hypothetical intentionalism treats all texts as randomly generated by computers with zero author hypothesis.',
      'Actual intentionalism rejects authorial intention completely, whereas hypothetical intentionalism relies solely on private diaries.',
      'Modest actual intentionalism identifies a work’s meaning with the *actual* author’s intention insofar as the text supports it, whereas hypothetical intentionalism identifies it with the *best epistemically warranted hypothesis* formed by an ideal historically situated audience—even if private diaries contradict it.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Both camps preserve public textual constraint against Humpty-Dumpty excesses. Yet if a poet privately wrote "by blue I meant green" in a never-published journal, Carroll’s modest actual intentionalist checks whether the public poem can bear that intent, while Levinson’s hypothetical intentionalist excludes private diaries as inadmissible evidence—grounding work-meaning strictly in the best public-evidence attribution of an idealized historical reader.',
    teachingTakeaway:
      'Modest Actual Intentionalism = actual author intent compatible with the text; Hypothetical Intentionalism = best *publicly licensed* hypothesis about the author.',
    distractorAnalysis: {
      0: {
        trapName: 'Caricaturing Modest Intentionalism',
        whyTempting: 'Extreme ("Humpty-Dumpty") intentionalism really did ignore textual bounds.',
        refutation: 'Carroll explicitly adds "*modest*": an actual intention fails unless the public language of the text can sustain it.',
      },
      1: {
        trapName: 'Post-Structuralist Misattribution',
        whyTempting: 'Barthes’s "Death of the Author" drops author constructs.',
        refutation: 'Levinson’s hypothetical intentionalist *needs* an author-concept—just an epistemically constructed ideal-public one.',
      },
      2: {
        trapName: 'Direct Inversion',
        whyTempting: 'Mixes up the two labels cleanly.',
        refutation: 'Private diaries belong strictly to *actual* intentionalist evidence; hypothetical intentionalism restricts evidence to public cultural context.',
      },
    },
  },
  {
    id: 'aes-q147',
    number: 147,
    tier: 'Advanced',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Kendall Walton on Imaginative Resistance & Supervenience',
    sourceAnchor: 'Kendall Walton, "Morals in Fiction and Fictional Morality" (1994)',
    stem: 'How does Kendall Walton explain why we gladly imagine flying wizards or time-traveling DeLoreans in fiction, yet hit "imaginative resistance" when a story declares an unprovoked murder of a baby morally admirable?',
    options: [
      'Because physics laws are totally irrelevant to stories, whereas laws are enforced by literary guilds.',
      'Because fictional worlds must always match real-world scientific physics perfectly.',
      'Because audiences enjoy evil deeds in fairy tales too much to pause.',
      'Because moral properties *supervene tightly on non-moral descriptive facts* by conceptual necessity—so once an author fixes all the gruesome descriptive facts of an infanticide, they lack authority to arbitrarily decree "and it was virtuous" without destroying our conceptual grip.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Anticipating the "cantian" line, Walton traces imaginative resistance to supervenience: we know what it would look like for gravity to fail, yet moral predicates like "morally virtuous" are constitutively anchored to descriptive facts (harm, innocence, cruelty). Demanding that a reader judge brutal infanticide "right" while keeping all descriptive cruelty fixed causes conceptual failure—and an author’s fiat can’t override supervenience rules.',
    teachingTakeaway:
      'Authors own fictional *facts* (wizards, time travel); Walton argues they don’t own the *supervenience links* binding moral judgments to those facts.',
    distractorAnalysis: {
      0: {
        trapName: 'Guild Regulation Fiction',
        whyTempting: 'Sounding official distracts from conceptual necessity.',
        refutation: 'The obstacle is logical/conceptual supervenience, not literary censorship.',
      },
      1: {
        trapName: 'Sci-Fi Exclusion Error',
        whyTempting: 'Hard sci-fi respects physics.',
        refutation: 'Walton explicitly grants we effortlessly imagine *wildly impossible* non-moral fictions (talking mice, time travel).',
      },
      2: {
        trapName: 'Sadistic Incoherence',
        whyTempting: 'Audiences enjoy villainous plots.',
        refutation: 'Audiences enjoy fictional *depictions* of villains precisely when the work frames them as wicked or tragic, not when the narrator demands endorsing cruelty as righteous.',
      },
    },
  },
  {
    id: 'aes-q148',
    number: 148,
    tier: 'Advanced',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Allen Carlson’s Positive Aesthetics Thesis',
    sourceAnchor: 'Allen Carlson, "Nature and Positive Aesthetics" (1984 / 2000)',
    stem: 'What controversial claim defines Allen Carlson’s "Positive Aesthetics" regarding pristine, untouched natural environments?',
    options: [
      'All natural objects become beautiful only after landscape architects sculpt them into geometric hedges.',
      'Every natural environment looks equally boring until painted by Constable.',
      'All untouched, virgin nature—from swamps and deserts to decaying carcasses—is essentially aesthetically good when appreciated properly in light of ecological and evolutionary science, leaving negative natural aesthetics primarily to human despoliation.',
      'Nature is aesthetically valuable only when it maximizes cheerful vacation comfort.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Drawing an analogy with art criticism (where placing a work in its right art-historical category reveals coherence and order), Carlson argues that natural sciences discover unity, adaptive order, and functional elegance throughout wild ecosystems—even in bog swamps or predator-prey carnage—supporting Positive Aesthetics: nature’s pristine order is fundamentally aesthetically positive.',
    teachingTakeaway:
      'Positive Aesthetics: swamps and maggots look "ugly" only through anthropocentric tourist bias; ecological understanding reveals deep natural order.',
    distractorAnalysis: {
      0: {
        trapName: 'Formal Garden Reduction',
        whyTempting: 'Topiary gardens impose visual order.',
        refutation: 'Carlson argues *untouched* natural environments possess inherent scientific-ecological beauty without human manicure.',
      },
      1: {
        trapName: 'Picturesque Art Dependency',
        whyTempting: 'Landscape painting shaped tourist taste.',
        refutation: 'Carlson rejects judging raw nature through painting conventions ("Scenery Model").',
      },
      3: {
        trapName: 'Hedonic Comfort Confabulation',
        whyTempting: 'Sunny beaches feel pleasant.',
        refutation: 'Positive Aesthetics defends rugged, uncomfortable, or fierce ecosystems (tundra, fire-adapted forests) just as strongly as meadows.',
      },
    },
  },
  {
    id: 'aes-q149',
    number: 149,
    tier: 'Advanced',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Benjamin: Aestheticizing Politics vs. Politicizing Art',
    sourceAnchor: 'Walter Benjamin, "The Work of Art in the Age of Mechanical Reproduction" (1936), Epilogue',
    stem: 'What stark political-aesthetic antithesis closes Walter Benjamin’s famous Epilogue to the Artwork Essay?',
    options: [
      'Modern cinema can never influence political mass movements.',
      'All political engagement ruins aesthetic beauty and must retreat to monastic isolation.',
      'Photography restores feudal aura in service of conservative monarchies.',
      'Fascism culminates in *aestheticizing politics* (turning war and mass destruction into intoxicating spectacle), whereas communism responds by *politicizing art* (using reproducible media for critical collective emancipation).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Citing Marinetti’s Futurist glorification of war as "metalized" spectacle, Benjamin warns that fascism channels alienated masses into self-destruction by turning politics itself into sublime aesthetic intoxication ("Fiat ars—pereat mundus"). Against aestheticized violence, Benjamin urges politicizing art through democratized film and montage.',
    teachingTakeaway:
      'Benjamin’s famous closing warning: when mass politics becomes sublime spectacle ("aestheticizing politics"), war becomes the endgame.',
    distractorAnalysis: {
      0: {
        trapName: 'Neutral Technology Myth',
        whyTempting: 'Cameras look mechanically objective.',
        refutation: 'Benjamin analyzes cinema explicitly as a decisive ideological battleground for mass perception.',
      },
      1: {
        trapName: 'L’Art Pour L’Art Misreading',
        whyTempting: 'Benjamin discusses *l’art pour l’art* as a precursor theology of art.',
        refutation: 'He diagnoses "art for art’s sake" as precisely the fetishized lineage fascism secretly exploits when aestheticizing war.',
      },
      2: {
        trapName: 'Aura Reversal',
        whyTempting: 'Monarchs used ceremonial portraits.',
        refutation: 'Benjamin argues mechanical reproduction *shatters* cultic aura, though fascism tries artificially to re-stage mass ritual.',
      },
    },
  },
  {
    id: 'aes-q150',
    number: 150,
    tier: 'Advanced',
    subfield: SF.RASA_GLOBAL,
    topic: 'Mahimabhaṭṭa’s Kāvyānumiti Critique of Dhvani',
    sourceAnchor: 'Mahimabhaṭṭa, Vyaktiviveka, Vimarśa 1–3',
    stem: 'How did the Nyāya-influenced critic Mahimabhaṭṭa attempt to dismantle Ānandavardhana’s entire *dhvani* theory in his Vyaktiviveka?',
    options: [
      'By praising Abhinavagupta’s vyañjanā as the fourth irreducible linguistic power.',
      'By insisting poetry conveys zero cognitive meaning whatsoever.',
      'By claiming musical accompaniment completely replaces Sanskrit words in kāvya.',
      'By arguing that every so-called "suggested meaning" (vyaṅgyārtha) is actually grasped through lightning-fast poetic inference (*kāvyānumiti*) from literal signs serving as logical probans (hetu), making vyañjanā redundant.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Vyaktiviveka, Mahimabhaṭṭa concedes the delight and existence of unstated poetic meaning, yet denies it requires a distinct semantic power (*vyañjanā*). Using Nyāya inference (anumāna), he contends the literal statement operates as a logical sign (*liṅga/hetu*) from which connoisseurs instantaneously *infer* the implied sense—a reduction Mammaṭa later refutes by showing non-invariant poetic suggestions lack universal logical concomitance (*vyāpti*).',
    teachingTakeaway:
      'Mahimabhaṭṭa accepts unstated poetic meaning yet tries to reduce *suggestion* (dhvani) to rapid *inference* (anumāna); Mammaṭa replies poetry lacks invariant *vyāpti*.',
    distractorAnalysis: {
      0: {
        trapName: 'Confusing Opponent with Ally',
        whyTempting: 'Both wrote brilliant 11th-century Kashmiri treatises.',
        refutation: 'Mahimabhaṭṭa wrote *Vyaktiviveka* explicitly as an attack *against* Ānandavardhana’s dhvani.',
      },
      1: {
        trapName: 'Semantic Nihilism',
        whyTempting: 'Denying vyañjanā looks like denying implied meaning.',
        refutation: 'Mahimabhaṭṭa warmly appreciates implied poetic meaning; he disputes only the *epistemic/semantic mechanism* (inference vs. suggestion).',
      },
      2: {
        trapName: 'Musical Replacement Fiction',
        whyTempting: 'Drama pairs music with verse.',
        refutation: 'Vyaktiviveka is an exacting logical-linguistic critique of verbal *kāvya*.',
      },
    },
  },
];

