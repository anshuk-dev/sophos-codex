import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  // ================= SET IV: BASIC (Q151 - Q159) =================
  {
    id: 'west-q151',
    number: 151,
    tier: 'Basic',
    subfield: 'presocratics-eleatics',
    topic: 'Anaximander’s Cosmic Law and Opposites',
    sourceAnchor: 'Anaximander, DK 12 B1 (apud Simplicius)',
    stem: 'What does the oldest surviving philosophical sentence in Greek—Anaximander’s fragment B1 ("things pay penalty and retribution to each other for their injustice according to the assessment of Time")—express?',
    options: [
      'A personal prayer begging Zeus to punish immoral human criminals in Miletus.',
      'A self-regulating cosmic equilibrium in which encroaching elemental opposites (like summer heat and winter cold) reciprocally give way under natural temporal law rather than divine whim.',
      'The claim that physical space is filled with indivisible geometric Democritean atoms.',
      'The assertion that physical reality never undergoes seasonal or elemental change.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Anaximander projects civic/legal reciprocity (*dikē* and *tisis*) onto nature: whenever one elemental power (hot/dry) overreaches at the expense of its opposite (cold/wet), temporal cosmic law restores balance reciprocally, eliminating arbitrary mythical intervention.',
    teachingTakeaway:
      'Anaximander turns civic justice into natural law: cosmic seasons balance opposites through measured temporal compensation.',
    distractorAnalysis: {
      0: {
        trapName: 'Anthropomorphic Religion Swap',
        whyTempting: 'Words like "penalty" and "injustice" sound moral-religious.',
        refutation: 'Anaximander uses courtroom metaphors to describe *impersonal physical cycles* of natural powers in the cosmos.',
      },
      2: {
        trapName: 'Atomist Anachronism',
        whyTempting: 'Anaximander calls his source *apeiron* (boundless).',
        refutation: 'Atoms and void arose over a century later with Leucippus and Democritus in response to Parmenides.',
      },
      3: {
        trapName: 'Eleatic Projection',
        whyTempting: 'His *apeiron* itself is eternal and ageless.',
        refutation: 'Unlike Parmenides’s motionless Being, Anaximander’s *apeiron* generates eternal cyclic change among opposites.',
      },
    },
  },
  {
    id: 'west-q152',
    number: 152,
    tier: 'Basic',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Euthyphro Dilemma',
    sourceAnchor: 'Plato, Euthyphro 10a–11b',
    stem: 'What logical dilemma does Socrates pose in Plato’s Euthyphro against defining piety simply as "what all the gods love"?',
    options: [
      'Either piety requires animal sacrifice, or the Athenian courts lack authority to prosecute.',
      'Either the gods do not exist at all, or every human action is equally pious.',
      'Either something is pious *because* the gods love it (making morality arbitrary divine whim), or the gods love it *because* it is inherently pious (showing piety has an objective standard independent of being loved).',
      'Either Socrates is older than Euthyphro, or knowledge is identical to sensory perception.',
    ],
    correctIndex: 2,
    correctExplanation:
      'At Euthyphro 10a–11b, Socrates separates *being loved* (a passive relational state resulting from someone’s attitude) from *being pious* (an intrinsic essence grounding why it merits love). Saying "it is loved because it is pious" implies "loved by the gods" is merely an external *attribute* (*pathos*), not the essence (*ousia*) of piety.',
    teachingTakeaway:
      'Euthyphro’s fork separates *ground* from *symptom*: is value created by divine preference, or recognized by it?',
    distractorAnalysis: {
      0: {
        trapName: 'Dramatic Context Distraction',
        whyTempting: 'Euthyphro is prosecuting his father at court.',
        refutation: 'The dialogue’s central conceptual dilemma concerns the explanatory priority between divine approval and objective goodness.',
      },
      1: {
        trapName: 'Atheistic Leap',
        whyTempting: 'Critics accused Socrates of impiety.',
        refutation: 'Socrates does not deny the gods; he asks how divine love relates to objective moral order.',
      },
      3: {
        trapName: 'Theaetetus Import',
        whyTempting: 'Perception vs. knowledge is famous in Plato.',
        refutation: 'That debate belongs to the *Theaetetus*, not Euthyphro 10a.',
      },
    },
  },
  {
    id: 'west-q153',
    number: 153,
    tier: 'Basic',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Three Types of Friendship (Philia)',
    sourceAnchor: 'Aristotle, Nicomachean Ethics VIII.2–4, 1155b17–1157b5',
    stem: 'In Nicomachean Ethics Book VIII, what distinguishes Aristotle’s highest form of friendship ("complete friendship" / teleia philia) from friendships of utility and pleasure?',
    options: [
      'Complete friendship loves the friend *for their own sake* and virtuous character rather than treating the friend incidentally as a source of personal profit or fleeting pleasure.',
      'Complete friendship forbids friends from ever helping each other financially or enjoying each other’s company.',
      'Complete friendship exists solely between strangers who never speak or spend time together.',
      'Complete friendship is based purely on blood kinship without rational choice.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Aristotle identifies three objects of love: the useful, the pleasant, and the good. Utility and pleasure friendships dissolve quickly when circumstances change because each person loves the *benefit* rather than the friend. In complete character friendship (EN VIII.3), virtuous friends wish each other good for the other’s own sake—while naturally remaining mutually pleasant and helpful too.',
    teachingTakeaway:
      'Utility/pleasure = loving *what I get* from you; complete philia = loving *who you are*—which ends up bringing utility and pleasure along with it.',
    distractorAnalysis: {
      1: {
        trapName: 'Puritanical Exclusion Trap',
        whyTempting: 'Sharply contrasting virtue with utility sounds anti-benefit.',
        refutation: 'Aristotle explicitly notes (1156b13–24) that complete character friendships *also* embody the highest pleasure and reliability.',
      },
      2: {
        trapName: 'Universal Benevolence Conflation',
        whyTempting: 'Goodwill (*eunoia*) can apply to strangers.',
        refutation: 'Aristotle insists *philia* requires lived reciprocity and "eating a peck of salt together" (*syzēn*, 1156b26).',
      },
      3: {
        trapName: 'Natural Kinship Reduction',
        whyTempting: 'Aristotle discusses parental love in VIII.12.',
        refutation: 'Complete friendship is chosen *prohairesis* between equals admiring each other’s virtue.',
      },
    },
  },
  {
    id: 'west-q154',
    number: 154,
    tier: 'Basic',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Epicurus’s Taxonomy of Desires',
    sourceAnchor: 'Epicurus, Letter to Menoeceus 127–128; Principal Doctrines 29',
    stem: 'Into what three operational categories does Epicurus classify human desires to guide prudent choice toward ataraxia?',
    options: [
      'Rational virtues, civic honors, and military conquests.',
      'Natural appetites, divine revelations, and Stoic indifferents.',
      'Sensory impressions, mathematical axioms, and Platonic Forms.',
      'Natural and necessary (food, shelter, friendship), natural and unnecessary (luxury delicacies), and vain/empty (fame, unlimited wealth, immortality).',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Letter to Menoeceus 127 and PD 29, Epicurus teaches a therapeutic calculus: satisfy natural-necessary desires (easy to obtain, eliminating pain), enjoy natural-unnecessary pleasures lightly without dependency, and eliminate empty (*kenai*) desires bred by false social opinions because they have no natural limit.',
    teachingTakeaway:
      'Natural needs have easy bounds ("bread and water rival Zeus"); socially bred cravings ("fame and wealth") are bottomless traps.',
    distractorAnalysis: {
      0: {
        trapName: 'Aristotelian/Roman Civic Overlap',
        whyTempting: 'Civic honors are central to Greek politics.',
        refutation: 'Epicurus explicitly consigns fame and political crowns to *empty* desires that ruin peace of mind.',
      },
      1: {
        trapName: 'Stoic Taxonomy Swap',
        whyTempting: 'Both schools triage desires.',
        refutation: 'Epicureans reject Stoic Providence and *adiaphora* terminology.',
      },
      2: {
        trapName: 'Epistemological Category Error',
        whyTempting: 'Epicurus also has a Canon of truth-criteria.',
        refutation: 'Menoeceus 127 classifies *desires* (*epithymiai*), not epistemic faculties.',
      },
    },
  },
  {
    id: 'west-q155',
    number: 155,
    tier: 'Basic',
    subfield: 'medieval-scholasticism',
    topic: 'Porphyry’s Three Questions on Universals',
    sourceAnchor: 'Porphyry, Isagoge 1.9–16 (via Boethius)',
    stem: 'What famous triad of metaphysical questions left unanswered at the start of Porphyry’s Isagoge set the medieval Latin Problem of Universals in motion?',
    options: [
      'Whether God created the world in time, whether prime matter is infinite, and whether planets have souls.',
      'Regarding genera and species ("animal," "human"): (1) do they subsist in reality or only in bare thoughts? (2) if subsistent, are they corporeal or incorporeal? (3) are they separated from sensibles or placed inside them?',
      'Whether faith contradicts geometry, whether syllogisms have four figures, and whether kings outrank bishops.',
      'Whether angels occupy physical space, whether miracles violate logic, and whether memory resides in the heart.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because Porphyry wanted his introduction to Aristotle’s Categories to stay beginner-friendly, he famously bracketed three deep questions about universals (genera/species): subsistence vs. mere concepts, corporeality vs. incorporeality, and Platonic separation vs. Aristotelian immanence. Boethius’s commentary ignited five centuries of medieval debate.',
    teachingTakeaway:
      'Porphyry’s three unanswered questions = the exact checklist dividing Realists, Conceptualists, and Nominalists from Boethius to Ockham.',
    distractorAnalysis: {
      0: {
        trapName: 'Creation-Eternity Swap',
        whyTempting: 'World-eternity was another huge medieval debate.',
        refutation: 'Creation-eternity stems from Aristotle’s Physics/De Caelo and Philoponus/Avicenna, not the opening of Porphyry’s Isagoge.',
      },
      2: {
        trapName: 'Church-State Conflation',
        whyTempting: 'Medieval thinkers debated papacy vs. empire.',
        refutation: 'Porphyry wrote as a 3rd-century Neoplatonist logician introducing Aristotle’s Categories long before medieval Christendom.',
      },
      3: {
        trapName: 'Quodlibetal Grab-Bag',
        whyTempting: 'Later scholastics wrote quodlibets on angels and miracles.',
        refutation: 'Porphyry’s Isagoge 1.9–16 focuses exclusively on the ontological status of predicable kinds (genera and species).',
      },
    },
  },
  {
    id: 'west-q156',
    number: 156,
    tier: 'Basic',
    subfield: 'early-modern',
    topic: 'Locke’s Critique of Innate Principles',
    sourceAnchor: 'John Locke, An Essay Concerning Human Understanding I.2–4',
    stem: 'In Book I of An Essay Concerning Human Understanding, how does John Locke refute the "universal consent" argument for innate speculative and moral principles?',
    options: [
      'He proves infants silently understand non-contradiction in Latin before learning English.',
      'He accepts innate moral truths while denying innate logical axioms.',
      'He argues first that universal consent proves nothing if an empirical learning path explains it—and second that children, "idiots," and disparate cultures actually lack awareness of abstract logical laws and uniform moral rules.',
      'He declares that sensory perception never supplies simple ideas of color or heat.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Locke mounts a two-pronged attack (Essay I.2): even if everyone agreed on "whatever is, is," shared sensory/rational experience explains it without innate imprinting (I.2.3); moreover, actual children and uninstructed minds show no grasp of abstract axioms (I.2.5), while cross-cultural anthropology shows moral rules vary wildly and lack self-evidence (I.3). To say an axiom is "in the mind implicitly" before being known is self-contradictory unless it merely means a bare *capacity* to learn (I.2.5).',
    teachingTakeaway:
      'Capacity to know ≠ pre-printed innate propositions: Locke’s white paper (*tabula rasa*) starts with faculties, not pre-loaded beliefs.',
    distractorAnalysis: {
      0: {
        trapName: 'Dispositional Innatism Trap',
        whyTempting: 'Leibniz later defended unconscious/virtual innate dispositions.',
        refutation: 'Locke explicitly attacks "imprinted on the soul without being perceived" as unintelligible ("no proposition can be said to be in the mind which it never yet knew," I.2.5).',
      },
      1: {
        trapName: 'Half-Lockean Error',
        whyTempting: 'Locke thinks morality is *demonstrable* like geometry.',
        refutation: 'Book I rejects *both* innate speculative principles (I.2) and innate practical/moral principles (I.3).',
      },
      3: {
        trapName: 'Rationalist Reversal',
        whyTempting: 'Descartes distrusted sensory qualities.',
        refutation: 'Book II of Locke’s Essay builds *all* knowledge out of simple ideas from Sensation and Reflection.',
      },
    },
  },
  {
    id: 'west-q157',
    number: 157,
    tier: 'Basic',
    subfield: 'early-modern',
    topic: 'Hume’s Is-Ought Gap',
    sourceAnchor: 'David Hume, A Treatise of Human Nature III.1.1 (SB 469–470)',
    stem: 'What logical fallacy does David Hume expose in his famous "Is-Ought" passage at the end of Treatise Book III, Part 1, Section 1?',
    options: [
      'Moving abruptly in moral arguments from purely descriptive propositions ("is" / "is not") to normative prescriptions ("ought" / "ought not") without justifying how an entirely new relation of obligation follows.',
      'Assuming that empirical observation can confirm physical cause and effect.',
      'Claiming that human passions play any role in motivating moral action.',
      'Confusing deductive geometry with probabilistic arithmetic.',
    ],
    correctIndex: 0,
    correctExplanation:
      'At Treatise III.1.1 (SB 469), Hume notes that moralists routinely discuss facts about God or human affairs ("is/is not") and suddenly switch without explanation to obligations ("ought/ought not"). Because "ought" expresses a wholly distinct normative sentiment/relation not contained in bare factual premises, no purely descriptive deduction yields an "ought" without a bridging normative premise or sentiment.',
    teachingTakeaway:
      '"No ought from an is alone": you cannot extract a normative duty from purely factual premises without smuggled normative assumptions.',
    distractorAnalysis: {
      1: {
        trapName: 'Induction Collapse',
        whyTempting: 'Hume is also famous for the Problem of Induction.',
        refutation: 'Induction moves from observed past "is" to unobserved future "is"; the Is-Ought gap concerns *factual* descriptions vs. *normative* prescriptions.',
      },
      2: {
        trapName: 'Anti-Sentimentalist Inversion',
        whyTempting: 'Hume rejects rationalist moral deductions.',
        refutation: 'Hume’s *own* positive moral theory grounds "ought" precisely in human moral *sentiment* (sympathy), rejecting pure reason alone.',
      },
      3: {
        trapName: 'Hume’s Fork Overlap',
        whyTempting: 'Hume’s Fork distinguishes Relations of Ideas from Matters of Fact.',
        refutation: 'Treatise III.1.1 targets factual-to-moral transitions, building on his argument that reason alone is inert (III.1.1).',
      },
    },
  },
  {
    id: 'west-q158',
    number: 158,
    tier: 'Basic',
    subfield: 'kant-german-idealism',
    topic: 'Kant’s Formula of Autonomy and Kingdom of Ends',
    sourceAnchor: 'Kant, Groundwork of the Metaphysics of Morals Ak. 4:431–439',
    stem: 'Why does Kant introduce the "Formula of Autonomy" and "Kingdom of Ends" alongside Universal Law and Humanity in the Groundwork?',
    options: [
      'To subordinate moral obligation to external divine threats of eternal punishment or reward.',
      'To empower rulers to impose positive statutes regardless of rational consent.',
      'To argue that empirical happiness is the supreme source of moral duty.',
      'To show moral agents are bound *only* to universal laws of their own rational will-giving (autonomy, not heteronomy), uniting all rational beings as co-legislating members and ends in an ideal moral commonwealth.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Previous moral theories (divine-command fear, empirical sympathy, utility) all failed through *heteronomy*—subjecting the will to an external incentive. Kant’s Formula of Autonomy (Ak. 4:431) explains *why* the moral law binds unconditionally: our own pure practical reason co-legislates it in an ideal Kingdom of Ends (Reich der Zwecke).',
    teachingTakeaway:
      'Autonomy = self-legislation by pure practical reason; Heteronomy = taking orders from desire, fear, or outside authority.',
    distractorAnalysis: {
      0: {
        trapName: 'Theological Heteronomy Trap',
        whyTempting: 'Kant later postulates God in the Second Critique.',
        refutation: 'In Groundwork 4:443, grounding duty in divine will/fear is explicitly condemned as *heteronomy* that corrupts moral purity.',
      },
      1: {
        trapName: 'Legal Positivism Swap',
        whyTempting: 'The word "legislation" suggests state statutes.',
        refutation: 'Kingdom of Ends legislation tests moral maxims by universal rational acceptability, not arbitrary sovereign decrees.',
      },
      2: {
        trapName: 'Eudaimonist Relapse',
        whyTempting: 'Happiness belongs in Kant’s Highest Good.',
        refutation: 'Groundwork 4:442 explicitly classifies basing morality on one’s own happiness as empirical *heteronomy*.',
      },
    },
  },
  {
    id: 'west-q159',
    number: 159,
    tier: 'Basic',
    subfield: 'early-analytic',
    topic: 'Wittgenstein: Meaning as Use vs. Augustinian Picture',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations §§1–5, §43',
    stem: 'What philosophical error does Wittgenstein diagnose at the very opening of Philosophical Investigations (§§1–43) through Augustine’s scene of learning words by ostension?',
    options: [
      'The failure of grammar textbooks to use modern German spelling.',
      'The temptation to treat *every* word’s meaning as a simple object it names or stands for ("Slab!", numbers, "now," "not"), ignoring the vast diversity of roles words play in practical language-games ("meaning is use").',
      'The mistaken belief that physical objects like builders’ slabs actually exist.',
      'The claim that children learn language through social interaction rather than private isolation.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In PI §§1–43, Wittgenstein shows that the "Augustinian picture" (every word names an object; sentences combine names) fits only a narrow slice of language like concrete nouns ("apple"). Five red apples? "Five" and "red" and "!" or "help!" function in totally different *language-games*; for a huge class of cases, "the meaning of a word is its use in the language" (§43).',
    teachingTakeaway:
      'Words aren’t uniformly name-tags pinned onto museum items; they are diverse tools inside a toolbox (§11) shaped by living use.',
    distractorAnalysis: {
      0: {
        trapName: 'Pedantic Orthography Error',
        whyTempting: 'Grammar appears throughout PI.',
        refutation: '"Grammar" for Wittgenstein means deep conceptual rules of linguistic use, not schoolbook punctuation.',
      },
      2: {
        trapName: 'Idealism Attribution',
        whyTempting: 'Wittgenstein critiques naive reference.',
        refutation: 'The builders’ language-game (§2) treats physical slabs, pillars, and beams as completely real public tools.',
      },
      3: {
        trapName: 'Social-Learning Inversion',
        whyTempting: 'Wittgenstein later rejects private language.',
        refutation: 'Wittgenstein strongly *affirms* social training and shared forms of life; what he critiques in Augustine is the *universal naming/ostension* model of meaning.',
      },
    },
  },

  // ================= SET IV: INTERMEDIATE (Q160 - Q172) =================
  {
    id: 'west-q160',
    number: 160,
    tier: 'Intermediate',
    subfield: 'presocratics-eleatics',
    topic: 'Parmenides B8: Arguments Against Coming-to-Be',
    sourceAnchor: 'Parmenides, DK 28 B8.6–21',
    stem: 'In Fragment B8.6–10, what two deductive reasons does Parmenides give to prove What-Is could never have come into being at some past moment?',
    options: [
      'Because historical records from Miletus were burned in war, and clocks weren’t invented yet.',
      'Because cosmic Fire naturally burns out every ten thousand years.',
      'Because it could not arise from What-Is-Not (unspeakable/nothing cannot produce something), nor could any sufficient trigger ("what need?") compel it to spring up *sooner rather than later* out of nothing.',
      'Because Plato’s Demiurge already eternally constructed visible stars out of Receptacle.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In DK 28 B8.6–10, Parmenides deploys both *ex nihilo nihil fit* ("not from what is not, for it is neither sayable nor thinkable that it is not") and an early Principle of Sufficient Reason ("what necessity would have driven it to grow later rather than sooner, beginning from nothing?"). Thus it must either wholly be or not at all.',
    teachingTakeaway:
      'Parmenides B8 combines "nothing comes from nothing" with "why *then* rather than earlier?"—the first explicit appeal to Sufficient Reason in Western philosophy.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Historiography Confusion',
        whyTempting: 'Early Greeks debated chronology.',
        refutation: 'Parmenides argues strictly a priori from pure logic (*logos*), never empirical historical archives.',
      },
      1: {
        trapName: 'Heraclitean/Stoic Ekpyrōsis Trap',
        whyTempting: 'Stoics and maybe Heraclitus envisioned periodic conflagrations.',
        refutation: 'Parmenides B8.21 explicitly banishes *all* coming-to-be and perishing forever.',
      },
      3: {
        trapName: 'Timaeus Anachronism',
        whyTempting: 'Plato wrote Timaeus as a tribute/response to Eleatic cosmology.',
        refutation: 'The Demiurge and Receptacle were Plato’s post-Parmenidean construction a century later.',
      },
    },
  },
  {
    id: 'west-q161',
    number: 161,
    tier: 'Intermediate',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Symposium: Diotima’s Ladder of Love',
    sourceAnchor: 'Plato, Symposium 209e–212a',
    stem: 'In Diotima’s Ladder of Love (Symposium 210a–212a), what critical shift occurs as the philosophical lover ascends from loving beautiful bodies to loving laws, sciences, and finally Beauty Itself (auto to kalon)?',
    options: [
      'Love matures from narrow possessive attachment to fleeting physical particulars toward disinterested contemplation of universal intelligible order—culminating in eternal, unmixed Beauty Itself free of birth, decay, or relativity.',
      'The lover discovers that physical bodies are strictly more permanent and real than mathematical beauty.',
      'Diotima advises abandoning all rational inquiry in favor of blind sensual intoxication.',
      'Beauty Itself turns out to be a relative social convention varying between Athens and Sparta.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Diotima traces an epistemic-erotic ascent (Symposium 210a–211d): one beautiful body -> beauty shared across all bodies -> beauty of souls above bodies -> beauty of civic practices/laws -> beauty of sciences -> the "vast sea of beauty" -> sudden vision of *auto to kalon* (unchanging, absolute, self-same Form of Beauty), enabling one to give birth to true virtue rather than mere images.',
    teachingTakeaway:
      'Platonic *erōs* isn’t cold prudery; it is redirected desire climbing from mortal images up to changeless intelligible Beauty.',
    distractorAnalysis: {
      1: {
        trapName: 'Ascent Reversal',
        whyTempting: 'The ladder begins at physical bodies.',
        refutation: 'Body-beauty is explicitly treated as the lowest, fleeting rung ("how small a thing" compared to soul and knowledge, 210c).',
      },
      2: {
        trapName: 'Alcibiades Caricature',
        whyTempting: 'A drunken Alcibiades crashes the party right afterward.',
        refutation: 'Alcibiades’s comic entrance dramatizes un-transformed sensual attachment *contrasted* with Socrates’s philosophical ascent.',
      },
      3: {
        trapName: 'Sophistic Relativism Trap',
        whyTempting: 'Symposium features conflicting speeches by Phaedrus, Pausanias, Aristophanes.',
        refutation: 'Diotima expressly denies Beauty Itself is "beautiful in one respect and ugly in another, or to some and not others" (211a).',
      },
    },
  },
  {
    id: 'west-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Critique of Plato’s Form of the Good',
    sourceAnchor: 'Aristotle, Nicomachean Ethics I.6, 1096a11–1097a14',
    stem: 'Why does Aristotle criticize Plato’s transcendent "Form of the Good" in Nicomachean Ethics I.6 before famously saying both Plato and truth are dear, yet truth must come first?',
    options: [
      'Because Aristotle believes human beings should pursue wickedness rather than goodness.',
      'Because Aristotle holds that a transcendent Form of the Good exists only inside the stars, inaccessible to doctors.',
      'Because Aristotle accepts Plato’s separation (*khōrismos*) of Forms in ethics while rejecting it solely in physics.',
      'Because "good" is predicated across *all* categories (substance, quality, time, quantity)—so there is no single univocal essence—and even if a separate Form existed, it would be practically useless for a doctor or carpenter healing *this* patient.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In EN I.6, Aristotle deploys both ontological and practical critiques: (1) "good" is spoken of in as many ways as "being" (God/mind in substance, virtue in quality, mean in quantity, opportunity in time), ruling out one univocal Idea over all; (2) separating Good Itself adds nothing over "good" in reality (white isn’t whiter for being eternal); (3) practical crafts and ethics seek an *achievable* human good (*prakton agathon*), not a transcendent Form.',
    teachingTakeaway:
      'Multivocal "good" across categories + "even if the Form existed, how does it help the physician treat this patient?" = immanent practical ethics.',
    distractorAnalysis: {
      0: {
        trapName: 'Immoralist Absurdity',
        whyTempting: 'Rejecting *the* Good sounds like rejecting goodness.',
        refutation: 'Aristotle immediately replaces Plato’s separate Form with *eudaimonia*, the highest achievable human good.',
      },
      1: {
        trapName: 'Astral Theology Trap',
        whyTempting: 'Aristotle praises divine stars in Metaphysics Lambda.',
        refutation: 'Even the Prime Mover is rejected as the direct template of civic human crafts in EN I.6 (1096b32–1097a14).',
      },
      2: {
        trapName: 'Domain Exception Error',
        whyTempting: 'Ethics deals with ideals.',
        refutation: 'Aristotle’s anti-separation (*khōrismos*) critique runs consistently across *both* Metaphysics A.9/M-N and Ethics I.6.',
      },
    },
  },
  {
    id: 'west-q163',
    number: 163,
    tier: 'Intermediate',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Stoic Propositional Logic vs. Aristotelian Term Logic',
    sourceAnchor: 'Sextus Empiricus, PH II.156–158; Diogenes Laertius 7.79–81',
    stem: 'What revolutionary logical advance did Chrysippus and the Stoics achieve beyond Aristotle’s categorical syllogistic?',
    options: [
      'They discarded formal validity rules altogether in favor of mystical poetry.',
      'They built a *propositional* logic operating over truth-functional connectives ("if... then," "both... and," exclusive "either... or") and five basic undemonstrated inference rules like Modus Ponens and Modus Tollens.',
      'They discovered modern higher-order predicate calculus with nested polyadic quantifiers.',
      'They proved every valid argument must consist solely of three universal "All A are B" terms.',
    ],
    correctIndex: 1,
    correctExplanation:
      'While Aristotle’s *Prior Analytics* analyzed relations between *terms* ("All humans are mortal"), Chrysippus founded *propositional logic* taking whole propositions (*axiōmata*, e.g., "If it is day, it is light") linked by negation, conjunction, conditional, and exclusive disjunction, grounded in five *anapodeiktoi* (Modus Ponens, Modus Tollens, Negated Conjunction, Disjunctive Syllogisms).',
    teachingTakeaway:
      'Aristotle: logic of *terms/classes* ("All S are P"). Stoics: logic of *whole propositions* ("If p then q; p; therefore q").',
    distractorAnalysis: {
      0: {
        trapName: 'Literary Stoicism Stereotype',
        whyTempting: 'Later Roman Stoics (Seneca, Marcus) emphasized ethics over logic.',
        refutation: 'Early Greek Stoa under Chrysippus produced over 300 books of hyper-rigorous formal logic.',
      },
      2: {
        trapName: 'Fregean Anachronism',
        whyTempting: 'Modern symbolic logic merges propositional and predicate calculi.',
        refutation: 'Nested quantifiers ("for all x there exists y") awaited Frege’s *Begriffsschrift* (1879); Stoics pioneered *propositional* connectives.',
      },
      3: {
        trapName: 'Aristotelian Reduction',
        whyTempting: 'Peripatetics insisted all proofs reduce to Aristotelian moods.',
        refutation: 'Stoic hypothetical arguments like Modus Ponens famously resist clean reduction to Aristotelian "All A are B" term moods.',
      },
    },
  },
  {
    id: 'west-q164',
    number: 164,
    tier: 'Intermediate',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Agrippa’s Five Modes of Skepticism',
    sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism I.164–177',
    stem: 'How do the three structural modes inside Agrippa’s Five Modes (Infinite Regress, Hypothesis, and Circularity—the "Agrippan Trilemma") force a dogmatist into suspension of judgment (epochē)?',
    options: [
      'By claiming human memory lasts only five seconds before erasing every premise.',
      'By appealing solely to optical illusions like bent oars in water (which belong to Aenesidemus’s Ten Modes).',
      'By challenging any justification offered for a disputed claim: either the reason itself needs a further reason forever (regress), rests on an unargued arbitrary assumption (hypothesis), or assumes the very point under dispute (circularity).',
      'By proving logically that God deliberately deceives geometricians.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Sextus (PH I.164–169) pairs Dispute (*diaphōnia*) and Relativity (*pros ti*) with the three-horned logical trap (Agrippan Trilemma): ask a dogmatist "how do you know P?"—their justification must either regress *ad infinitum*, stop at an arbitrary dogmatic *hypothesis*, or loop back in a *vicious circle* (*diallelus*), leaving epochē as the only non-dogmatic stance.',
    teachingTakeaway:
      'Every justification attempt hits Agrippa’s fork: Infinite chain, Arbitrary stop, or Vicious circle (today called Münchhausen’s Trilemma).',
    distractorAnalysis: {
      0: {
        trapName: 'Psychological Memory Trap',
        whyTempting: 'Time limits human reasoning.',
        refutation: 'Agrippa’s trilemma is an *a priori structural* challenge to inferential justification regardless of memory span.',
      },
      1: {
        trapName: 'Ten Modes Confusion',
        whyTempting: 'Sextus lists Aenesidemus’s Ten Modes just before Agrippa’s Five.',
        refutation: 'Bent oars and jaundiced eyes belong to Aenesidemus’s sensory *Relativity* tropes (PH I.36–163); Regress/Hypothesis/Circularity form Agrippa’s dialectical trilemma.',
      },
      3: {
        trapName: 'Cartesian Demon Anachronism',
        whyTempting: 'Descartes later invoked an Evil Demon.',
        refutation: 'Pyrrhonian skeptics never posit a metaphysical demon; they use purely internal dialectical consistency against dogmatists.',
      },
    },
  },
  {
    id: 'west-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: 'medieval-scholasticism',
    topic: 'Aquinas on Natural Law and Synderesis',
    sourceAnchor: 'Thomas Aquinas, Summa Theologiae Ia-IIae, q.94, a.2',
    stem: 'In Aquinas’s Treatise on Law (ST Ia-IIae q.94 a.2), what is the foundational first self-evident precept of Natural Law parallel to the Principle of Non-Contradiction in speculative reason?',
    options: [
      '"Good is to be done and pursued, and evil is to be avoided"—under which practical reason grasps human goods corresponding to natural inclinations (survival, family, truth, civic society).',
      '"Every positive statute enacted by a temporal king must be obeyed blindly regardless of justice."',
      '"Maximize quantitative sensory pleasure while disregarding rational human nature."',
      '"Human moral conscience is an arbitrary cultural habit learned solely from positive civil code."',
    ],
    correctIndex: 0,
    correctExplanation:
      'At ST Ia-IIae q.94 a.2, Aquinas draws an exact parallel: just as theoretical reason’s first self-evident principle is "the same thing cannot be affirmed and denied" (grounded in *being*), practical reason’s first precept grasped by *synderesis* is "good is to be done and pursued, and evil avoided" (grounded in *the good*). All concrete natural-law precepts flesh out ordered human inclinations toward life, procreation/education, knowing truth (especially God), and living in society.',
    teachingTakeaway:
      'Speculative first axiom = Non-Contradiction (Being); Practical first axiom = Pursue Good, Avoid Evil (Natural Law).',
    distractorAnalysis: {
      1: {
        trapName: 'Legal Positivist Reversal',
        whyTempting: 'Aquinas discusses Human Law in q.95.',
        refutation: 'Aquinas explicitly quotes Augustine in q.95 a.2 & q.96 a.4: an unjust human law violating natural law is "an act of violence rather than a law" (*magis violentia quam lex*).',
      },
      2: {
        trapName: 'Utilitarian Hedonism Swap',
        whyTempting: 'Pleasure accompanies natural functioning.',
        refutation: 'Aquinas grounds natural law in objective *teleological human flourishing*, rejecting Epicurean or Benthamite reductions to pleasure.',
      },
      3: {
        trapName: 'Conventionalist Relativism',
        whyTempting: 'Aquinas admits secondary precepts can vary in rare cases or get clouded by bad customs (q.94 a.4–6).',
        refutation: 'Primary precepts of natural law (*synderesis*) are universal, immutable, and stamped in human practical rationality itself.',
      },
    },
  },
  {
    id: 'west-q166',
    number: 166,
    tier: 'Intermediate',
    subfield: 'medieval-scholasticism',
    topic: 'Scotus’s Haecceitas vs. Aquinas’s Designated Matter',
    sourceAnchor: 'John Duns Scotus, Ordinatio II, d.3, p.1, qq.1–6',
    stem: 'Why did John Duns Scotus reject Thomas Aquinas’s claim that "matter signed by quantity" (materia signata) individuates substances—and what did Scotus propose instead?',
    options: [
      'Scotus denied individual substances exist at all, claiming only one universal World-Soul exists.',
      'Scotus held that proper names alone create individuality purely by human convention.',
      'Scotus returned to Plato’s transcendent separated Ideas inside heaven.',
      'Because quantity is an accident (and accidents presuppose an already individual substance), while immaterial angels lack matter yet differ individually; thus Scotus posited a positive individuating principle, *haecceitas* ("thisness"), formally distinct from common nature.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Ordinatio II.d3, Scotus dismantles Aquinas’s individuation-by-matter: (1) accidents like dimensive quantity cannot confer primary numerical unity on substance without circularity; (2) angels (separate forms without matter) must either form single-member species (Aquinas’s odd fix) or have non-material individuation. Scotus instead posits *haecceitas*—an ultimate positive formal reality contracting the common nature to *this* irreproducible individual.',
    teachingTakeaway:
      'Aquinas: Socrates ≠ Plato because different chunks of matter. Scotus: matter is passive and accidents follow substance—each individual owns an irreproducible *haecceitas* ("thisness").',
    distractorAnalysis: {
      0: {
        trapName: 'Averroist Monopsychism Confusion',
        whyTempting: 'Scotus defended *natura communis* against nominalists.',
        refutation: 'Far from erasing individuals, Scotus elevated radical individuality (*haecceitas*) above Aquinas’s view that matter individuates.',
      },
      1: {
        trapName: 'Ockhamist Anticipation',
        whyTempting: 'Ockham wrote soon after Scotus at Oxford.',
        refutation: 'Ockham rejected both Aquinas’s matter and Scotus’s *haecceitas*, claiming everything real is self-individuating without an added principle.',
      },
      2: {
        trapName: 'Extreme Realism Attribution',
        whyTempting: 'Scotus’s *natura communis* sounds Platonic.',
        refutation: 'Scotus explicitly places *natura communis* inside singular things in the world (with less-than-numerical unity), never as separated Platonic Forms.',
      },
    },
  },
  {
    id: 'west-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: 'early-modern',
    topic: 'Descartes: Substance Dualism vs. Mind-Body Union',
    sourceAnchor: 'Descartes, Meditation VI (AT VII 81); Letter to Elisabeth, May 21, 1643',
    stem: 'In Meditation VI, why does Descartes famously reject Plato’s metaphor that the mind sits inside the body "merely as a sailor in a ship"?',
    options: [
      'Because Descartes suddenly converts to Spinozistic monism in Meditation VI and cancels Meditation II.',
      'Because pain, hunger, and thirst are not purely intellectual observations ("a sailor merely sees hull damage"), but confused modes of awareness arising from a substantial *union* and intermingling of mind and body.',
      'Because Descartes believes the human mind is made of microscopic maritime fluid.',
      'Because sailors cannot perceive physical ships without using innate mathematical theorems.',
    ],
    correctIndex: 1,
    correctExplanation:
      'At AT VII 81, Descartes points out that if a mind were merely *housed* in a body like a pilot in a ship, when the body gets injured I wouldn’t *feel pain*—I would coolly detect mechanical damage with pure intellect like a sailor spotting a cracked hull. Pain, hunger, and thirst testify to a genuine *substantial union* (later listed to Elisabeth as a third primitive notion alongside thought and extension).',
    teachingTakeaway:
      'Real Distinction (distinct essences) ≠ Mere Pilot-in-Ship: sensory pain proves mind and body form a genuine *intermingled union* in earthly life.',
    distractorAnalysis: {
      0: {
        trapName: 'Dualism Retraction Myth',
        whyTempting: 'Acknowledging "substantial union" sounds anti-dualist.',
        refutation: 'Meditation VI explicitly argues for *both* the Real Distinction (mind can exist without body, AT VII 78) and their de facto tight union (AT VII 81).',
      },
      2: {
        trapName: 'Animal Spirits Confusion',
        whyTempting: 'Descartes invokes subtle bodily "animal spirits" in pineal physiology.',
        refutation: 'Animal spirits are purely *extended material blood particles*; the mind itself remains strictly unextended *res cogitans*.',
      },
      3: {
        trapName: 'Innate Geometry Distractor',
        whyTempting: 'Descartes explains visual depth via natural geometry.',
        refutation: 'The sailor-ship contrast specifically addresses *qualitative bodily sensations* (pain, hunger, thirst), not optical trigonometry.',
      },
    },
  },
  {
    id: 'west-q168',
    number: 168,
    tier: 'Intermediate',
    subfield: 'early-modern',
    topic: 'Berkeley: Esse est Percipi and Divine Continuity',
    sourceAnchor: 'George Berkeley, Principles §§3–6, §§29–33; Three Dialogues II–III',
    stem: 'How does George Berkeley’s immaterialism explain why a tree in a quad continues existing when no human or animal looks at it, without sliding into Lockean material substratum?',
    options: [
      'By admitting invisible material atoms keep vibrating inside absolute Newton space.',
      'By concluding the tree literally blinks out of reality into absolute nothingness every time humans blink.',
      'By holding that sensible objects are *ideas* constantly perceived and steadily ordered by an infinite perceiving Mind (God)—preserving external objectivity while eliminating unperceived "matter."',
      'By asserting trees are illusions dreamt by a single solipsistic human ego.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Berkeley’s idealism ("esse est percipi aut percipere") banishes Lockean inert material substance ("I know not what") as self-contradictory; yet he rejects solipsism and intermittent vanishing (Principles §§29–33, Dialogues II): ideas of sense exhibit vividness and lawful steadiness *not* produced by my finite will, revealing an infinite omniscient Spirit (God) who sustains and presents the sensible world to finite minds.',
    teachingTakeaway:
      'Berkeley doesn’t abolish the real tree—he removes the unperceivable Lockean "pin-cushion" behind it and grounds physical law in God’s steady perceptual order.',
    distractorAnalysis: {
      0: {
        trapName: 'Lockean/Newtonian Relapse',
        whyTempting: 'Physics treats atoms and space as real.',
        refutation: 'Berkeley relentlessly attacks *both* Lockean material substratum and Newtonian absolute space (Principles §§110–117).',
      },
      1: {
        trapName: 'Intermittency Caricature',
        whyTempting: 'A famous limerick mocks "No one about in the Quad -> the tree stops existing."',
        refutation: 'Ronald Knox’s famous reply limerick reflects Berkeley’s real view: "...Yours faithfully, God" always perceives it.',
      },
      3: {
        trapName: 'Solipsist Trap',
        whyTempting: '"To be is to be perceived" can sound like "only *my* mind exists."',
        refutation: 'Berkeley insists my finite mind cannot alter laws of nature at will, proving other finite spirits and an infinite Spirit exist externally to me.',
      },
    },
  },
  {
    id: 'west-q169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'early-modern',
    topic: 'Hume’s Bundle Theory and Appendix Confession',
    sourceAnchor: 'David Hume, Treatise I.4.6 ("Of Personal Identity") and Appendix (SB 633–636)',
    stem: 'After dissolving the substantial Cartesian self into a "bundle or collection of different perceptions" in Treatise I.4.6, what honest structural crisis does Hume confess in his Appendix?',
    options: [
      'That two principles he cannot renounce conflict—all distinct perceptions are distinct existences, yet the mind never perceives any *real connection* among distinct existences—leaving him unable to explain what unites successive perceptions into one bundle.',
      'That he secretly discovered an immortal immaterial Cartesian soul during deeper introspection.',
      'That causal impressions actually prove the existence of substance through necessary deductive demonstration.',
      'That memory fails to produce any feeling of personal continuity whatsoever.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In the celebrated Appendix (SB 635–636), Hume admits his account of personal identity is "very defective": his empiricism treats every perception as a distinct separable existence, and his causal critique bars finding real inherent bonds among distinct existences—yet mere subjective feelings of resemblance/causation don’t cleanly explain what binds *these* perceptions into one single conscious bundle rather than another.',
    teachingTakeaway:
      'Hume’s integrity in the Appendix reveals the deepest crack in Bundle Theory: if perceptions are isolated beads, what strings *this* necklace together?',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Recantation Myth',
        whyTempting: 'Hume confesses failure in the Appendix.',
        refutation: 'Hume never retreats to Cartesian soul-substance; he says the "labyrinth" stems from *keeping* his strict distinct-perceptions empiricism.',
      },
      2: {
        trapName: 'Rationalist Reversal',
        whyTempting: 'Hume discusses causation in personal identity.',
        refutation: 'Hume still insists no demonstrative necessary connection exists between distinct objects.',
      },
      3: {
        trapName: 'Memory Erasure Error',
        whyTempting: 'Hume critiques Locke’s memory criterion.',
        refutation: 'Hume readily agrees in I.4.6 that memory produces the *belief/fiction* of identity via resemblance and causation; his Appendix puzzle is ontological unity of consciousness.',
      },
    },
  },
  {
    id: 'west-q170',
    number: 170,
    tier: 'Intermediate',
    subfield: 'kant-german-idealism',
    topic: 'Kant’s Transcendental Dialectic: Regulative Ideas',
    sourceAnchor: 'Kant, Critique of Pure Reason A642–668/B670–696',
    stem: 'After dismantling traditional speculative metaphysics of Soul, World-Whole, and God as dialectical illusions, why does Kant still defend those Three Ideas of Reason in the Appendix to the Transcendental Dialectic?',
    options: [
      'Because Kant secretly concedes rational theology actually proved God’s existence constitutively.',
      'Because without believing in immortal ghosts, Newtonian physics breaks down experimentally.',
      'Because speculative reason may legitimately invent contradictory myths whenever convenient.',
      'Because used *regulatively* (as heuristic "focus imaginarius" ideals rather than *constitutive* knowledge claims), the Ideas push natural science toward maximal systematic unity, simplicity, and completeness.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Transcendental illusion is natural and unavoidable (like the moon looking bigger near the horizon), and becomes error only when we mistake subjective maxims for objective *constitutive* objects. Properly *regulative* ("as if" unity of mental faculties, complete natural taxonomy, purposeful systematic world order), Reason’s Ideas serve as indispensable heuristic engines guiding empirical science.',
    teachingTakeaway:
      'Ideas of Reason are terrible *maps of transcendent things* (constitutive failure), yet indispensable *compasses for inquiry* (regulative triumph).',
    distractorAnalysis: {
      0: {
        trapName: 'Pre-Critical Relapse',
        whyTempting: 'Kant saves a vital role for the Idea of God.',
        refutation: 'The Appendix strictly forbids claiming *constitutive* knowledge of God’s existence; only moral faith in the Second Critique grounds belief.',
      },
      1: {
        trapName: 'Empirical Dependency Confusion',
        whyTempting: 'Mechanics uses causality.',
        refutation: 'Newtonian mechanics rests on the *Understanding’s* Categories and Analogies, not speculative rational psychology of immortal souls.',
      },
      2: {
        trapName: 'Pragmatic Fictionalism Overstatement',
        whyTempting: 'Vaihinger later turned Kant’s "as if" into pure fictionalism.',
        refutation: 'Regulative maxims are non-arbitrary structural imperatives of Reason demanding systematic scientific unity, not free-floating convenient myths.',
      },
    },
  },
  {
    id: 'west-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: 'kant-german-idealism',
    topic: 'Hegel: Stoicism, Skepticism, and Unhappy Consciousness',
    sourceAnchor: 'Hegel, Phenomenology of Spirit §§197–230',
    stem: 'In the Phenomenology of Spirit, why does the Bondman’s newly won Stoic freedom ("free on the throne or in chains") inevitably collapse through Skepticism into the "Unhappy Consciousness"?',
    options: [
      'Because Stoicism secures only abstract *interior* indifference while leaving the external world untouched; Skepticism then actively negates every external claim yet contradicts its own practical living, splitting consciousness painfully against itself between changeable mortal self and distant Unchangeable ideal.',
      'Because Stoic emperors like Marcus Aurelius banned reading Epictetus in Rome.',
      'Because Hegel believes physical labor permanently prevents anyone from ever thinking philosophically.',
      'Because the Master forcibly conquers Stoic philosophy using formal Aristotelian syllogisms.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Stoicism retreats from external chains into pure abstract thought ("I am free in thought regardless of my social status"), losing concrete engagement with reality (§200). Skepticism makes that negation explicit by refuting every determinate sensory and moral certainty—yet ends up practicing a performative contradiction (living practically by what it verbally denies, §205). That split becomes explicit inside one divided self as the *Unhappy Consciousness* (§207), yearning across an abyss for an alienated Unchangeable Beyond.',
    teachingTakeaway:
      'Stoicism = aloof inner independence; Skepticism = dizzying denial of everything; Unhappy Consciousness = realizing *you yourself* are the contradictory split.',
    distractorAnalysis: {
      1: {
        trapName: 'Biographical Literalism',
        whyTempting: 'Hegel alludes to Marcus Aurelius ("on the throne") and Epictetus ("in chains").',
        refutation: 'Hegel invokes them to illustrate the structural inadequacy of Stoic *abstract interiority*, not historical censorship.',
      },
      2: {
        trapName: 'Labor Inversion',
        whyTempting: 'Bondsman starts in forced labor.',
        refutation: 'In Hegel’s dialectic (§195–196), formative *labor* is precisely what empowers the Bondsman to attain Stoic thought.',
      },
      3: {
        trapName: 'Master Re-dominance Error',
        whyTempting: 'Master-Slave precedes Stoicism.',
        refutation: 'After the Master-Slave reversal, the Master drops out as an existential dead end; Stoicism develops *beyond* both into universal thought.',
      },
    },
  },
  {
    id: 'west-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: 'early-analytic',
    topic: 'Frege’s Begriffsschrift: Multiple Generality',
    sourceAnchor: 'Gottlob Frege, Begriffsschrift (1879) Preface & §§11–12',
    stem: 'What chronic logical limitation of Aristotle’s subject-predicate syllogistic did Frege’s Begriffsschrift (1879) overcome by uniting variables and quantifiers?',
    options: [
      'Aristotle’s inability to represent valid inferences involving simple singular names like "Socrates."',
      'Aristotle’s total ignorance of Modus Ponens in Stoic geometry.',
      'Traditional term logic’s inability to formalize *multiple generality* and relational scope—such as distinguishing "Every person loves someone" (∀x∃y Lxy) from "There is someone whom every person loves" (∃y∀x Lxy).',
      'The impossibility of ever drawing Venn diagrams for "All A are B."',
    ],
    correctIndex: 2,
    correctExplanation:
      'By replacing fixed Subject-Predicate grammar with Function-Argument structure and nested quantifier scopes, Frege’s *Begriffsschrift* finally formalized relational inferences central to mathematics (e.g., continuity vs. uniform continuity: ∀ε∃δ vs. ∃δ∀ε) and solved multi-quantifier scope ambiguities utterly beyond Aristotelian categorical syllogisms.',
    teachingTakeaway:
      '∀x∃y ≠ ∃y∀x: Frege’s quantifier-variable engine unlocked relational mathematics where Aristotelian Subject-Predicate logic got stuck.',
    distractorAnalysis: {
      0: {
        trapName: 'Singular Term Error',
        whyTempting: 'Aristotelian textbooks debated singular vs. universal terms.',
        refutation: 'Socratic singular syllogisms were routinely handled in medieval scholastic extensions; *polyadic relational scope* was the genuine impasse.',
      },
      1: {
        trapName: 'Propositional Misattribution',
        whyTempting: 'Frege also includes propositional axioms in Begriffsschrift Part I.',
        refutation: 'Chrysippus had already mastered propositional logic; Frege’s unprecedented leap was *quantified predicate/relational logic*.',
      },
      3: {
        trapName: 'Diagrammatic Distractor',
        whyTempting: 'Frege actually invented a 2D tree-like logical notation.',
        refutation: 'Euler/Venn circles handle monadic categorical propositions easily; they break down on nested polyadic quantifiers.',
      },
    },
  },
  // ================= SET IV: ADVANCED (Q173 - Q187) =================
  {
    id: 'west-q173',
    number: 173,
    tier: 'Advanced',
    subfield: 'presocratics-eleatics',
    topic: 'Zeno’s Stadium (Moving Rows) Paradox',
    sourceAnchor: 'Aristotle, Physics VI.9, 239b33–240a18',
    stem: 'What hidden target in the geometry of space and time does Zeno’s Fourth Paradox ("The Stadium" / Moving Rows) attack that differs from the Dichotomy and Achilles?',
    options: [
      'It attacks *atomistic/discrete* models of space and time (composed of indivisible minima) by showing a moving block passes twice as many opposing-moving blocks as stationary blocks in one "atomic instant," forcing an indivisible instant to split in half.',
      'It assumes space and time are infinitely divisible continua.',
      'It proves motionless stones accelerate faster than flying arrows.',
      'It argues relative velocity is identical in every inertial reference frame.',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Dichotomy and Achilles refute *infinite divisibility* of space/time, the Arrow and Stadium refute the opposite horn—*indivisible spatial/temporal quanta*! If two equal rows `B` and `C` move past stationary row `A` at equal opposite speeds in one minimal atomic time `t`, a point of `C` passes one `A`-unit yet *two* `B`-units, implying `t` must be half of `t` (splitting the "indivisible" instant).',
    teachingTakeaway:
      'Zeno runs a pincer attack: Dichotomy/Achilles crush *continuous* space-time; Arrow/Stadium crush *discrete/quantized* space-time.',
    distractorAnalysis: {
      1: {
        trapName: 'Continuum Horn Swap',
        whyTempting: 'Zeno’s most famous paradoxes target infinite subdivision.',
        refutation: 'The Stadium specifically targets discrete indivisible minimal units (*minima*), completing Zeno’s symmetric dilemma.',
      },
      2: {
        trapName: 'Arrow Confusion',
        whyTempting: 'The Arrow also uses instants.',
        refutation: 'The Arrow treats one object motionless in a single "now"; the Stadium contrasts *relative opposing velocities* of three rows.',
      },
      3: {
        trapName: 'Relativity Confusion',
        whyTempting: 'Aristotle criticizes Zeno for ignoring relative vs. stationary velocity.',
        refutation: 'If instants are genuinely indivisible, even relative motion cannot cross *half* an instant to pass one `B`-unit before the second—unless time isn’t discrete.',
      },
    },
  },
  {
    id: 'west-q174',
    number: 174,
    tier: 'Advanced',
    subfield: 'presocratics-eleatics',
    topic: 'Democritus’s "No More This Than That" (Ou Mallon) Principle',
    sourceAnchor: 'Democritus, DK 68 A38, A49; Simplicius, Physics 28.4–27',
    stem: 'How do Leucippus and Democritus invert the Eleatic principle of sufficient reason ("no more this than that" / ou mallon) to justify infinite void, infinite atomic shapes, and infinite worlds?',
    options: [
      'They conclude from indifference that nothing can exist anywhere at all.',
      'They claim there is only one uniquely privileged spherical shape allowed inside a single finite cosmos.',
      'They accept Parmenides’s conclusion that void is strictly impossible and unthinkable.',
      'Because there is no sufficient reason why "what-is" (body) should exist *more* than "what-is-not" (void), or why atoms should take one shape rather than another, or occupy one spot rather than infinite space—infinite shapes, void, and myriad worlds all obtain.',
    ],
    correctIndex: 3,
    correctExplanation:
      'While Parmenides used sufficient-reason indifference ("why sooner than later?" / "why more here than there?") to lock Being into uniform immobility, Leucippus and Democritus invert *ou mallon* into a principle of *plenitude*: lacking any cosmic preference for body over void, triangle over hook, or here over there, reality contains *all* atomic shapes across infinite void and infinite worlds.',
    teachingTakeaway:
      'Parmenides uses "no reason why X rather than Y" to ban variety; Atomists invert it to license *everything* symmetrically across infinite worlds.',
    distractorAnalysis: {
      0: {
        trapName: 'Pyrrhonian Ou Mallon Swap',
        whyTempting: 'Pyrrhonian skeptics later used *ou mallon* ("no more this than that") to suspend belief.',
        refutation: 'Democritus uses *ou mallon* ontologically as an engine of infinite physical realization, not skeptical suspension (Sextus PH I.213 expressly notes this difference!).',
      },
      1: {
        trapName: 'Timaeus Geometry Swap',
        whyTempting: 'Plato restricts elemental atoms to five regular polyhedra inside one finite spherical cosmos.',
        refutation: 'Democritus insists there are infinitely many atomic shapes and infinitely many worlds (*apeiroi kosmoi*), criticizing finite limits.',
      },
      2: {
        trapName: 'Eleatic Orthodoxy Trap',
        whyTempting: 'Democritus borrows indivisibility and uncreatedness from Eleatic Being.',
        refutation: 'Democritus famously declared "what-is-not [void] exists no less than what-is [full atoms]" (DK 68 B156).',
      },
    },
  },
  {
    id: 'west-q175',
    number: 175,
    tier: 'Advanced',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Timaeus Receptacle (Chōra) vs. Aristotle’s Matter',
    sourceAnchor: 'Plato, Timaeus 48e–52d; Aristotle, Physics IV.2 (209b11–16)',
    stem: 'In Plato’s Timaeus, why is the third cosmic kind—the Receptacle (chōra, "nurse of all becoming")—said to be "grasped without sensation by a kind of bastard reasoning" (nothos logismos)?',
    options: [
      'Because it is a concrete observable gold ring whose physical shape can be felt directly by touch.',
      'Because to receive every sensible quality cleanly like an odorless perfume-base, the Receptacle must itself lack *all* positive forms/qualities—so it is neither an intelligible Form nor a perceptible body, appearing halfway between spatial place and Aristotelian matter.',
      'Because chōra is identical to Plato’s highest Good Itself in Republic VI.',
      'Because Timaeus declares spatial extension a deceptive waking hallucination.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Timaeus 48e–52d, Plato adds a third kind between changeless Forms and fleeting copies: the Receptacle (*chōra*, likened to an odorless perfume oil, soft wax, or gold molded into shifting triangles). Since any intrinsic quality would distort the copies stamped in it, *chōra* is qualityless spatial matrix—neither intuited by pure intellect (like Forms) nor sensed directly (like fire/water), hence grasped by "bastard reasoning."',
    teachingTakeaway:
      'Perfume-base and blank wax must have no scent or stamp of their own; *chōra* is Plato’s pre-Aristotelian blend of pure Space and receptive Substrate.',
    distractorAnalysis: {
      0: {
        trapName: 'Gold Analogy Literalism',
        whyTempting: 'Timaeus uses molded gold (50a) as an illustration.',
        refutation: 'Gold still has determinate material traits; Timaeus warns *chōra* itself is invisible and completely shapeless (51a).',
      },
      2: {
        trapName: 'Highest-Lowest Confusion',
        whyTempting: 'Both the Good and *chōra* evade ordinary literal definition.',
        refutation: 'The Form of the Good is "beyond being" in supreme luminous perfection, whereas *chōra* is the amorphous lower nurse of spatial becoming.',
      },
      3: {
        trapName: 'Eleatic Illusionism Trap',
        whyTempting: 'Copies flicker transiently across *chōra*.',
        refutation: 'Timaeus insists *chōra* "exists always and does not admit of destruction" (52a), anchoring the reality of physical becoming.',
      },
    },
  },
  {
    id: 'west-q176',
    number: 176,
    tier: 'Advanced',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Physics II.8 Defense of Immanent Teleology',
    sourceAnchor: 'Aristotle, Physics II.8, 198b10–199b33',
    stem: 'In Physics II.8, how does Aristotle defeat Empedocles’s proto-selectionist objection ("front teeth grow sharp by material necessity and just happen to tear food well, just as rain falls to cool vapor rather than to sprout crops")?',
    options: [
      'By appealing to an omnipotent personal designer deliberating consciously inside every acorn.',
      'By conceding animal anatomy arises strictly from blind random mutations across deep geological time.',
      'By arguing that regular, functional biological order ("always or for the most part" producing sharp incisors in front and flat molars behind for nutrition) cannot be coincidental—exhibiting *immanent* purposive nature without needing conscious deliberation.',
      'By denying that mechanical causes (matter and heat) play any necessary role in embryology.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Aristotle’s Physics II.8 sets out the classic challenge to natural teleology: doesn’t rain fall from condensation and merely coincide with crop growth? Aristotle draws a strict dichotomy: things happen *either* by coincidence *or* for an end. Coincidences are rare exceptions; teeth consistently organizing front-sharp/back-flat *always or for the most part* to preserve life reveals built-in natural *telos*—and he notes art often doesn’t deliberate either (spiders spin webs teleologically without deliberating, 199a20–30).',
    teachingTakeaway:
      'Teleology ≠ conscious planning: regularity for the organism’s good (*always or for the most part*) separates immanent nature from sheer luck.',
    distractorAnalysis: {
      0: {
        trapName: 'Paleyan/Demiurgic Anachronism',
        whyTempting: 'Christian Aristotelians merged Physics II with divine design.',
        refutation: 'Aristotle expressly says nature works teleologically *without* deliberating (199b26–29), unlike human craftspeople.',
      },
      1: {
        trapName: 'Darwinian Retrojection',
        whyTempting: 'Empedocles’s "man-faced ox-progeny" looks strikingly proto-Darwinian.',
        refutation: 'Aristotle explicitly *rejects* Empedoclean blind survival-of-the-lucky-monsters as incapable of explaining species stability ("man begets man").',
      },
      3: {
        trapName: 'Anti-Materialist Error',
        whyTempting: 'Teleology opposes pure materialism.',
        refutation: 'Physics II.9 carefully defends *hypothetical necessity*: you *also* need iron to make a saw, though wood-cutting (*telos*) explains why iron is shaped into teeth.',
      },
    },
  },
  {
    id: 'west-q177',
    number: 177,
    tier: 'Advanced',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Carneades’s Fallibilist Criterion (The Pithanon)',
    sourceAnchor: 'Sextus Empiricus, M VII.166–189; Cicero, Academica II.98–104',
    stem: 'Responding to the Stoic objection that radical skepticism paralyzes all human action (the apraxia charge), what practical three-tiered criterion did Academic skeptic Carneades propose?',
    options: [
      'Acting upon "persuasive/plausible" impressions (*pithanē phantasia*) graded by checking (1) mere persuasiveness, (2) uncontradicted coherence with surrounding impressions, and (3) active thorough inspection—yielding practical fallibilist confidence without dogmatic certainty.',
      'Returning secretly to infallible Stoic *katalepsis* while hiding it from public students.',
      'Flipping a coin before every moral choice because all impressions are equally irrational.',
      'Refusing to eat or walk until mathematical deductive certainty is proven for bread.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Carneades (preserved in Sextus M VII.166–189) answered Stoic *apraxia* attacks without conceding certainty: though no impression guarantees infallibility, life safely follows *pithanai phantasiai* ("persuasive/plausible impressions")—tested in critical stakes by surrounding coherence (*aperispastos*, e.g. checking a coiled rope in bright light with a stick) and active scrutiny (*diexōdeumenē*).',
    teachingTakeaway:
      'Fallibilist verification replaces infallible certainty: test the "snake" in good light and poke it with a stick—enough to walk safely, never infallible dogma.',
    distractorAnalysis: {
      1: {
        trapName: 'Secret Dogmatism Rumor',
        whyTempting: 'Augustine and Sextus mention rumors that Arcesilaus/Carneades hid Platonic esotericism.',
        refutation: 'Carneades’s *pithanon* was explicitly a *non-dogmatic practical guideline* (*epochē* of firm assent still applies), not secret Stoic certainty.',
      },
      2: {
        trapName: 'Arbitrary Randomism',
        whyTempting: 'Equipollence balances opposing arguments.',
        refutation: 'Carneades specifically ranked evidence levels systematically rather than trusting random coin-flips.',
      },
      3: {
        trapName: 'Apraxia Caricature',
        whyTempting: 'Anti-skeptics invented stories of skeptics walking off cliffs.',
        refutation: 'The *pithanon* doctrine was invented *precisely* to refute that caricature and explain reasonable everyday action.',
      },
    },
  },
  {
    id: 'west-q178',
    number: 178,
    tier: 'Advanced',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Plotinus on Matter as Privation and Evil',
    sourceAnchor: 'Plotinus, Enneads I.8 ("On What Are and Whence Come Evils"), II.4',
    stem: 'How does Plotinus treat lower prime Matter (hylē) as the ultimate source of evil (Enneads I.8) *without* sliding into Persian/Gnostic dualism of two eternal cosmic Gods?',
    options: [
      'He elevates Matter into an independent uncreated evil creator equal in power to the One.',
      'He declares that physical stars, planets, and healthy human bodies are intrinsically evil.',
      'He affirms Aristotle’s view that physical prime matter is intrinsically good potentiality desiring form.',
      'He defines absolute Matter as pure *privation* (sterēsis)—total lack of measure, form, and limit at the vanishing edge of emanation’s light—acting as an inert dark mirror rather than a rival active substance.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Enneads I.8 and II.4, Plotinus walks a tightrope between Gnostic dualism and Stoic/Aristotelian optimism: Matter is not a positive rival god creating bad things, yet neither is it neutral potency! As the final lowest residue where emanation’s light fades completely, absolute Matter is *unmeasuredness itself* (*ametria*), pure lack/non-being; Soul becomes morally evil not because bodies exist, but when it turns away from Intellect to sink into Matter’s formlessness.',
    teachingTakeaway:
      'Darkness isn’t an anti-flashlight fighting light; Plotinian Matter is simply where the One’s radiant Form reaches zero—pure *unmeasure*, not a rival deity.',
    distractorAnalysis: {
      0: {
        trapName: 'Manichaean/Plutarchian Dualism',
        whyTempting: 'Calling Matter "primary evil" (*prōton kakon*, I.8.3) sounds dualistic.',
        refutation: 'Plotinus derives even Matter’s bare possibility from the ultimate procession out of the One (II.4, III.4.1), rejecting two first principles.',
      },
      1: {
        trapName: 'Gnostic Cosmos-Hatred',
        whyTempting: 'Plotinus blames Matter for bodily corruption.',
        refutation: 'Enneads II.9 fiercely defends the visible heavens and embodied beauty as noble reflections of Soul and Intellect.',
      },
      2: {
        trapName: 'Aristotelian Alignment Error',
        whyTempting: 'Plotinus uses Aristotle’s word *sterēsis* (privation).',
        refutation: 'In II.4.14–16, Plotinus explicitly *breaks* with Aristotle: Aristotelian matter is *accidentally* deprived while awaiting form, whereas Plotinus makes *hylē* *essentially* pure privation itself.',
      },
    },
  },
  {
    id: 'west-q179',
    number: 179,
    tier: 'Advanced',
    subfield: 'medieval-scholasticism',
    topic: 'Avicenna vs. Averroes on the Active Intellect and Monopsychism',
    sourceAnchor: 'Avicenna, De Anima V.5–7; Averroes, Long Commentary on De Anima III.5; Aquinas, De Unitate Intellectus',
    stem: 'What bitter controversy erupted in 13th-century Paris over Averroes’s interpretation of Aristotle’s Active and Material Intellects (De Anima III.5), contrasting sharply with both Avicenna and Aquinas?',
    options: [
      'Averroes claimed only animals possess immortal rational souls while humans lack intellect.',
      'Averroes argued that *both* the Active Intellect and the receptive Material/Possible Intellect are single, numerically *one* transcendent separated substance shared by all humanity ("monopsychism"), threatening individual personal immortality and personal thinking.',
      'Averroes denied that Aristotle ever discussed an Active Intellect in De Anima.',
      'Avicenna taught that every human individual shares a single unified brain across history.',
    ],
    correctIndex: 1,
    correctExplanation:
      'While Avicenna made only the *Active Intellect* (the Tenth Celestial Intelligence, *Dator Formarum*) single and transcendent while keeping each human’s *rational soul/possible intellect* individually immortal, Averroes’s Long Commentary on De Anima III went further: since any immaterial intellect cannot be individuated by matter, *both* Active and Possible Intellects must be unique transcendent substances—meaning "I think" only via transient connection (*ittisāl*) with sensory phantasms, prompting Aquinas’s fierce rebuttal *De Unitate Intellectus* ("*Hic homo intelligit*": *this individual human* genuinely understands!).',
    teachingTakeaway:
      'Avicenna: one cosmic Active Wi-Fi router, many individual immortal laptops. Averroes: only ONE shared cosmic CPU ("monopsychism")—leaving individual immortality in crisis.',
    distractorAnalysis: {
      0: {
        trapName: 'Sub-Human Reversal',
        whyTempting: 'Averroes distinguishes animal *cogitativa* from transcendent intellect.',
        refutation: 'Averroes elevates universal human thought above bodily mortality, never granting animals immortal intellects.',
      },
      2: {
        trapName: 'Textual Denial Error',
        whyTempting: 'De Anima III.5 is notoriously short and obscure.',
        refutation: 'Averroes wrote three massive commentaries specifically decoding Aristotle’s De Anima III.4–5.',
      },
      3: {
        trapName: 'Avicenna-Averroes Swap',
        whyTempting: 'Both Arabic Aristotelians share a single transcendent *Active Intellect*.',
        refutation: 'Avicenna’s Floating Man explicitly defends an *individual* immaterial self/soul for each human, opposing Averroistic monopsychism.',
      },
    },
  },
  {
    id: 'west-q180',
    number: 180,
    tier: 'Advanced',
    subfield: 'medieval-scholasticism',
    topic: 'Ockham’s Rejection of Species in Medio (Direct Realism)',
    sourceAnchor: 'William of Ockham, Ordinatio I, d.27, q.3; Reportatio II, qq.12–13',
    stem: 'Why does William of Ockham deploy his Razor to eliminate Thomas Aquinas’s and Duns Scotus’s cognitive "intelligible and sensible species" (mediating representational likenesses)?',
    options: [
      'Because Ockham denies human minds can ever know external individual trees or stones directly.',
      'Because Ockham believes Platonic Forms float physically through sunlight between objects and eyes.',
      'Because multiplying invisible proxy "species" between knower and known is unnecessary and generates a veil threatening skepticism—whereas "intuitive cognition" directly grasps singular existing objects unmediated, and repeated acts leave natural *habits* rather than leftover mental pictures.',
      'Because Ockham adopted Berkeleian idealism denying physical bodies exist.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Scholastics like Aquinas posited *species sensibiles* and *species intelligibiles* as causal formal likenesses bridging object and intellect. Ockham strikes them down (*frustra fit per plura...*): an object + faculty suffices to produce direct *intuitive cognition* (*notitia intuitiva*) of individual existing things! Leaving behind representational proxy-pictures risks blocking knowledge of external objects (anticipating Reid’s later attack on Descartes/Locke’s "ideas").',
    teachingTakeaway:
      'Ockham cuts out the cognitive middleman: no flying "species" proxies needed when mind directly registers individual things via intuitive cognition.',
    distractorAnalysis: {
      0: {
        trapName: 'Skeptical Projection',
        whyTempting: 'Ockham discusses God’s power to cause intuitive cognition without an existing object (*de potentia Dei absoluta*).',
        refutation: 'Naturally (*de potentia ordinata*), intuitive cognition is Ockham’s rock-solid *direct realist* foundation for certain contingent empirical truth ("Socrates is white").',
      },
      1: {
        trapName: 'Epicurean Eidōla Conflation',
        whyTempting: 'Democritean *eidōla* literally fly through air.',
        refutation: 'Ockham specifically attacks *any* posited mediating *species*—physical or intentional—as redundant.',
      },
      3: {
        trapName: 'Idealist Anachronism',
        whyTempting: 'Ockham calls mental concepts *signa* (signs).',
        refutation: 'Ockham is a committed realist about individual external physical substances and qualities.',
      },
    },
  },
  {
    id: 'west-q181',
    number: 181,
    tier: 'Advanced',
    subfield: 'early-modern',
    topic: 'Spinoza’s Three Kinds of Knowledge',
    sourceAnchor: 'Spinoza, Ethics IIp40s2, Vp25–38',
    stem: 'In Spinoza’s Ethics IIp40s2, how does the highest third kind of knowledge—*scientia intuitiva* (intuitive knowledge)—improve upon the second kind (*ratio* / discursive reason) through his "Rule of Three" mathematical example (`1 : 2 :: 3 : x`)?',
    options: [
      'Whereas *ratio* arrives at `6` step-by-step by invoking Euclid’s general theorem about proportional products, *scientia intuitiva* grasps the concrete essential proportion between the specific numbers `1, 2, 3` and `6` directly at a single glance—just as grasping a singular human essence directly as rooted in God’s attributes produces the intellectual love of God.',
      '*Scientia intuitiva* relies purely on hearsay, superstition, and vague sensory imagination.',
      '*Ratio* yields false conclusions whereas *scientia intuitiva* rejects logic altogether.',
      '*Scientia intuitiva* perceives miracles violating the laws of geometry.',
    ],
    correctIndex: 0,
    correctExplanation:
      'At IIp40s2, Spinoza illustrates three grades with finding the fourth proportional (`1 : 2 :: 3 : ?`): (1) *Imaginatio* / opinion (memorizing a merchant’s rule of thumb blindly or guessing); (2) *Ratio* (adequate knowledge via common notions and Euclidean demonstrations); (3) *Scientia intuitiva* (proceeding from adequate idea of God’s attributes directly to the singular essence of things—seeing immediately why `1:2` yields `3:6`). In Ethics V, only this third intuitive grasp of *particulars* *sub specie aeternitatis* yields supreme joy (*amor Dei intellectualis*).',
    teachingTakeaway:
      'Imaginatio = hearsay/habit; Ratio = universal scientific laws; Scientia intuitiva = seeing *this* singular thing glowing inside eternity.',
    distractorAnalysis: {
      1: {
        trapName: 'Tier-1 Inversion',
        whyTempting: 'The word "intuitive" can sound like gut hunch.',
        refutation: 'Hearsay and confused memory define the lowest *first* kind (*imaginatio*); *scientia intuitiva* presupposes *ratio* and is maximally adequate.',
      },
      2: {
        trapName: 'Anti-Rationalist Leap',
        whyTempting: 'Intuition often contrasts with reason in Romantics.',
        refutation: 'Spinoza stresses both *ratio* and *scientia intuitiva* are necessarily true (IIp41) and never conflict.',
      },
      3: {
        trapName: 'Supernatural Mysticism Trap',
        whyTempting: 'Ethics V speaks of eternity and intellectual love of God.',
        refutation: 'Spinoza’s God is *Deus sive Natura*; intuitive knowledge strictly traces necessary geometric-natural essence, never miracles.',
      },
    },
  },
  {
    id: 'west-q182',
    number: 182,
    tier: 'Advanced',
    subfield: 'early-modern',
    topic: 'Leibniz’s Veined Marble Metaphor vs. Locke’s Tabula Rasa',
    sourceAnchor: 'G. W. Leibniz, New Essays on Human Understanding (Preface, 1704)',
    stem: 'In the Preface to his New Essays on Human Understanding, why does Leibniz counter John Locke’s "blank slate" (tabula rasa) with the analogy of a *veined block of marble* rather than a smooth uniform slab?',
    options: [
      'To prove human brains are physically sculpted out of inorganic calcium carbonate.',
      'To admit Locke was right that experience writes all knowledge onto a completely passive empty mind.',
      'To argue children are born actively reciting Euclid’s Elements aloud at birth.',
      'To model *dispositional innatism*: just as hidden veins predispose marble to reveal Hercules under the sculptor’s chisel, innate ideas and necessary principles exist virtually as active tendencies needing sensory experience only to awaken and clarify them.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Responding directly to Locke’s *Essay* Book I critique ("if innate truths existed, infants would consciously perceive them!"), Leibniz concedes no fully conscious explicit axioms shine in infants—yet argues that *tabula rasa* cannot explain necessary universal truths (arithmetic, logic, identity) since sensory induction yields only contingent samples! The soul comes pre-structured with active "veins" (inclinations, habits, *petites perceptions*) that sensory blows chisel into clear consciousness.',
    teachingTakeaway:
      'Smooth blank slate fails to explain necessity; *veined marble* captures *virtual/dispositional* innatism awakened by experience.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Materialism Error',
        whyTempting: 'Hobbes localized thought in corporeal matter.',
        refutation: 'Leibniz’s monads are strictly immaterial perceptive forces; marble is strictly a pedagogical analogy.',
      },
      1: {
        trapName: 'Lockean Capitulation',
        whyTempting: 'Leibniz adds *"nisi intellectus ipse"* ("except the intellect itself") to the empiricist maxim.',
        refutation: 'That famous qualification expressly *defeats* Locke’s pure blank-slate empiricism by making the intellect’s native architecture innate.',
      },
      2: {
        trapName: 'Crass Occurrent Innatism Trap',
        whyTempting: 'Locke targeted naive occurrent-awareness innatism.',
        refutation: 'Leibniz avoids Locke’s trap precisely by distinguishing latent *dispositional* veins from active occurrent awareness.',
      },
    },
  },
  {
    id: 'west-q183',
    number: 183,
    tier: 'Advanced',
    subfield: 'early-modern',
    topic: 'Hume’s Compatibilism: Liberty of Spontaneity vs. Indifference',
    sourceAnchor: 'David Hume, An Enquiry Concerning Human Understanding, Section VIII ("Of Liberty and Necessity")',
    stem: 'In Section VIII of the Enquiry, how does David Hume mount his "reconciling project" showing that moral responsibility *requires* causal necessity rather than contradicting it?',
    options: [
      'He rejects causal necessity altogether and defends uncaused random "liberty of indifference."',
      'He argues liberty properly means "power of acting or not acting according to the determinations of the will" (*liberty of spontaneity*), and that blaming/praising an agent makes sense *only* if actions flow regularly from durable character motives rather than pure chance.',
      'He contends human beings have zero moral responsibility unless Cartesian immaterial souls break physical laws.',
      'He limits causal necessity exclusively to inanimate billiard balls while exempting all human social motives.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hume softens "necessity" to observed constant conjunction plus mental custom, then shows human life already relies on causal regularity of motives (a prisoner trusts the jailer’s self-interest as firmly as stone walls!). Calling freedom uncaused chance (*liberty of indifference*) would destroy responsibility—how could you blame a saint for one accidental uncaused murder if actions didn’t stem from enduring character? Thus *liberty of spontaneity* harmonizes cleanly with universal necessity.',
    teachingTakeaway:
      'Random uncaused action isn’t freedom—it’s pure luck! Responsibility needs your actions to follow causally from *your character*.',
    distractorAnalysis: {
      0: {
        trapName: 'Libertarian Inversion',
        whyTempting: 'In everyday talk "liberty" opposes determinism.',
        refutation: 'In *Treatise* II.3.1–2 and *Enquiry* VIII, Hume sharply distinguishes good "liberty of spontaneity" from incoherent "liberty of indifference."',
      },
      2: {
        trapName: 'Incompatibilist Dualism',
        whyTempting: 'Descartes and Reid posited non-determined free agency.',
        refutation: 'Hume explicitly denies both Cartesian mind-substance and libertarian contra-causal freedom.',
      },
      3: {
        trapName: 'Domain Dualism Error',
        whyTempting: 'Early modern thinkers sometimes exempted minds from physics.',
        refutation: 'Enquiry VIII.1 famously argues moral evidence (motives -> acts) has the exact same epistemic footing as physical evidence (fire -> heat).',
      },
    },
  },
  {
    id: 'west-q184',
    number: 184,
    tier: 'Advanced',
    subfield: 'kant-german-idealism',
    topic: 'Kant’s Paralogisms of Pure Reason',
    sourceAnchor: 'Kant, Critique of Pure Reason A341–405 / B399–432',
    stem: 'What systematic logical fallacy do the "Paralogisms of Pure Reason" expose in Descartes’s and rational psychology’s inference from "I think" to "I am a simple, numerically identical, immaterial, immortal soul-substance"?',
    options: [
      'A deductive violation of Modus Tollens denying that thoughts actually occur in consciousness.',
      'An empirical oversight caused by ignoring 18th-century neuroscience of the brain.',
      'An equivocation (*sophisma figurae dictionis*) confusing the purely formal, logical unity of the "I think" as grammatical subject of consciousness with metaphysical intuition of an enduring simple *object/substance* given in experience.',
      'An admission that material brains scientifically produce thought through blind chemistry.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In the Paralogisms (esp. B406–413), Kant diagnoses a subtle middle-term shift: `P1` uses "subject" as pure *logical condition* of judgment ("in thinking I must always take myself as subject, never a predicate of another"); `P2` illicitly slides into "substance" as a *real persistent object* given under the Category of Substance! Because inner sense gives no spatial permanent intuition (A350/B407), the bare empty representation "I" yields zero speculative metaphysics of an immortal soul.',
    teachingTakeaway:
      'Logical Subject of consciousness ("I think") ≠ Metaphysical Substance: you can’t infer an immortal ghost just from the grammar of self-awareness.',
    distractorAnalysis: {
      0: {
        trapName: 'Cogito Denial Misreading',
        whyTempting: 'Kant attacks Descartes’s *Res Cogitans*.',
        refutation: 'Kant endorses the minimal *empirical* fact "I think" (B422n) as transcendental apperception—rejecting only its illegitimate leap into substantial soul-metaphysics.',
      },
      1: {
        trapName: 'Neuro-Empirical Reduction',
        whyTempting: 'Modern materialism appeals to brain science.',
        refutation: 'Kant explicitly guards against *materialism* too (B419–420): rational psychology fails equally whether you try to prove soul-immateriality *or* materialist reduction.',
      },
      3: {
        trapName: 'Dogmatic Materialist Trap',
        whyTempting: 'Refuting Cartesian spiritualism looks like materialism.',
        refutation: 'Kant argues Critical Philosophy leaves room for practical moral immortality while checking both dogmatic spiritualism and dogmatic materialism.',
      },
    },
  },
  {
    id: 'west-q185',
    number: 185,
    tier: 'Advanced',
    subfield: 'kant-german-idealism',
    topic: 'Kant’s Postulates of Pure Practical Reason',
    sourceAnchor: 'Kant, Critique of Practical Reason Ak. 5:107–134',
    stem: 'Why does Kant reintroduce Freedom, Immortality of the Soul, and God as *Postulates of Pure Practical Reason* in the Second Critique after barring speculative proofs of them in the First Critique?',
    options: [
      'Because moral duty commands promoting the Highest Good (perfect virtue paired proportionally with happiness), whose possibility requires unconditional moral Freedom, endless moral striving (Immortality), and a moral cosmic Author (God)—yielding *moral practical faith* without expanding theoretical science.',
      'Because Kant realized his First Critique Transcendental Dialectic had contained fatal logical flaws.',
      'Because without fear of hellfire, Kant concluded morality reduces entirely to self-interested egoism.',
      'Because practical postulates turn theology into an empirical branch of Newtonian physics.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Critique of Practical Reason (5:110–132), Kant notes virtue makes us *worthy* of happiness, yet in natural causality virtue does not guarantee happiness—threatening the Highest Good (*summum bonum*) with impossibility unless Reason postulates Immortality (endless asymptotic sanctification) and God (harmonizing natural happiness with moral worth). Crucially, these are subjective-universal *practical postulates* presupposed by duty ("ought implies can"), never theoretical knowledge claims.',
    teachingTakeaway:
      'Speculative proofs crash into illusions; yet moral duty’s commitment to the *Highest Good* rationally authorizes practical hope in Freedom, Immortality, and God.',
    distractorAnalysis: {
      1: {
        trapName: 'Retraction Myth',
        whyTempting: 'Bringing back God and Immortality looks like reversing Critique I.',
        refutation: 'Kant famously stated in the 1787 Preface (Bxxx): "I had to deny *knowledge* in order to make room for *faith*." Both Critiques form one unified plan.',
      },
      2: {
        trapName: 'Heteronomous Prudential Swap',
        whyTempting: 'Happiness re-enters via the Highest Good.',
        refutation: 'Kant tirelessly clarifies (5:109–110) that virtue remains the *sole supreme ground* of duty; happiness isn’t the motive, only the morally proportionate completion.',
      },
      3: {
        trapName: 'Theoretical Extension Error',
        whyTempting: 'Postulates sound like geometric axioms.',
        refutation: 'At 5:134–138, Kant insists practical postulates give *no* theoretical insight into God’s nature or scientific mechanics.',
      },
    },
  },
  {
    id: 'west-q186',
    number: 186,
    tier: 'Advanced',
    subfield: 'kant-german-idealism',
    topic: 'Hegel: Spurious (Bad) Infinity vs. True Infinity',
    sourceAnchor: 'Hegel, Science of Logic (Doctrine of Being); Encyclopedia Logic §§93–95',
    stem: 'What fatal flaw does Hegel diagnose in what he mocks as the "spurious" or "bad" infinite (schlechte Unendlichkeit)—and how does his "True Infinite" overcome it?',
    options: [
      'The bad infinite counts numbers up to exactly one million and stops.',
      'The bad infinite treats infinity purely as a spatial circle while True Infinity is an endless straight line.',
      'Hegel concludes all mathematical infinities are contradictory illusions that must be discarded.',
      'The bad infinite endlessly pushes a limit farther away (`n, n+1, n+2...`), ironically trapping itself *outside* the finite and thus remaining *bounded* by the finite—whereas True Infinity returns into itself as dynamic self-determination embracing and sublating the finite.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Encyclopedia §§94–95, Hegel flips traditional imagery: an endless straight line adding `finite + 1` forever (`schlechte Unendlichkeit`) isn’t genuinely infinite! Why? Because placing the Infinite "over there" beyond the Finite turns the Finite into an external boundary limiting the Infinite—making the "Infinite" merely *another finite*! True Infinity (symbolized by a *circle* returning to itself) isn’t an unreachable Beyond; it is the whole self-mediating process through which finite moments belong to one self-determining Whole.',
    teachingTakeaway:
      'Bad infinite = endless line (`always one step beyond`, permanently bounded by what it flees). True infinite = closed self-relating circle uniting infinite and finite.',
    distractorAnalysis: {
      0: {
        trapName: 'Finite Cutoff Misreading',
        whyTempting: 'Bad infinity is defective.',
        refutation: 'The bad infinite goes on *endlessly* (`ad infinitum`); Hegel’s point is precisely that "endless dreary repetition" fails genuine infinity.',
      },
      1: {
        trapName: 'Symbol Inversion',
        whyTempting: 'Both line and circle appear in Science of Logic.',
        refutation: 'Hegel explicitly compares *bad* infinity to an endless straight line and *True* infinity to a circle bent back into itself (SL 21.136).',
      },
      2: {
        trapName: 'Anti-Calculus Error',
        whyTempting: 'Hegel critiques naive infinitesimals.',
        refutation: 'In long Remarks on Calculus in Science of Logic, Hegel praises true infinite ratios (`dy/dx`) over crude static atomistic limits.',
      },
    },
  },
  {
    id: 'west-q187',
    number: 187,
    tier: 'Advanced',
    subfield: 'early-analytic',
    topic: 'Russell’s Three Puzzles in "On Denoting"',
    sourceAnchor: 'Bertrand Russell, "On Denoting" (Mind, 1905)',
    stem: 'In his landmark 1905 paper "On Denoting," what three logical puzzles does Bertrand Russell test his Theory of Descriptions against (including "George IV wished to know whether Scott was the author of Waverley")?',
    options: [
      'Zeno’s Achilles, Anselm’s Ontological Argument, and Hume’s Missing Shade of Blue.',
      '(1) Substitutivity in propositional attitudes ("George IV wished to know whether Scott was the author of *Waverley*"), (2) Law of Excluded Middle for non-denoting phrases ("The present King of France is bald" vs. "...not bald"), and (3) true negative existentials ("The golden mountain does not exist").',
      'Kripke’s rigid designators, Wittgenstein’s private language, and Quine’s Gavagai.',
      'Aristotle’s Sea Battle, Kant’s Antinomy of Taste, and Moore’s Open Question.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Russell explicitly tests *On Denoting* against three classic semantic puzzles: (1) Since `Scott = the author of Waverley`, why isn’t "George IV wished to know whether Scott was Scott" equivalent? (Scope ambiguity over the existential quantifiers!); (2) Neither "The King of France is bald" nor "is not bald" looks true if taken subject-predicate, threatening Excluded Middle (solved via primary vs. secondary scope of negation!); (3) How can "A exists/doesn’t exist" be meaningful without naming a ghostly object `A`? (Eliminated by existential quantification!).',
    teachingTakeaway:
      'Quantifiers + Scope dissolve all three puzzles: George IV doubted an existential uniqueness claim, and "The King of France is not bald" has two distinct negation scopes.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Grab-Bag',
        whyTempting: 'All are famous puzzles.',
        refutation: 'None of those three is the 1905 semantic triad in *On Denoting*.',
      },
      2: {
        trapName: 'Post-1950 Anachronism',
        whyTempting: 'All three are analytic language puzzles.',
        refutation: 'Kripke (1970s), PI (1953), and Quine (1960) appeared decades after Russell’s 1905 paper.',
      },
      3: {
        trapName: 'Cross-Subfield Mix-Up',
        whyTempting: 'Sea Battle involves bivalence like Excluded Middle.',
        refutation: 'Aristotle’s Sea Battle concerns future contingents; Russell’s Excluded Middle puzzle targets empty definite descriptions.',
      },
    },
  },

  // ================= SET IV: EXPERT (Q188 - Q200) =================
  {
    id: 'west-q188',
    number: 188,
    tier: 'Expert',
    subfield: 'presocratics-eleatics',
    topic: 'Parmenides Fragment B3: Thinking and Being',
    sourceAnchor: 'Parmenides, DK 28 B2, B3, B6.1, B8.34–36',
    stem: 'Why do contemporary scholars (such as Burnyeat, Curd, and Sedley) reject reading Parmenides’s cryptic Fragment B3 ("for the same thing is there for thinking [noein] and for being [einai]") as an early anticipation of Berkeleian mental idealism ("to be is to be thought by a mind")?',
    options: [
      'Because Parmenides actually wrote B3 in praise of Homeric dream-poetry.',
      'Because Parmenides explicitly claimed trees vanish whenever human observers fall asleep.',
      'Because the dative/infinitive Greek grammar (*noein* and *einai*) aligns with B2 and B8.34—stating that *only* genuine Being can be coherently thought/known (not that Being depends on minds for existence), blocking subjective idealism.',
      'Because *noein* in Archaic Greek meant physical digestion of air in the lungs.',
    ],
    correctIndex: 2,
    correctExplanation:
      'While Neoplatonists (Plotinus) and 19th-century idealists read B3 (*to gar auto noein estin te kai einai*) as "thinking and being are identical," Greek syntax ("the same thing is available *for* thinking and *for* being") paired with B8.34 ("without What-Is... you will not find thinking") reveals an *epistemic-semantic realist* thesis: genuine thought requires real Being as its object—not-being cannot be thought—never that minds manufacture Being.',
    teachingTakeaway:
      'Parmenides isn’t Berkeley ("things exist because minded"); he argues the reverse realism ("thought succeeds only when anchored in objective What-Is").',
    distractorAnalysis: {
      0: {
        trapName: 'Poetic Trivialization',
        whyTempting: 'Parmenides writes in epic hexameter.',
        refutation: 'B3 states a foundational deductive premise linking ontology (*einai*) and epistemology (*noein*).',
      },
      1: {
        trapName: 'Berkeleian Projection',
        whyTempting: '"Thinking = Being" reads tantalizingly like *esse est percipi*.',
        refutation: 'Myles Burnyeat ("Idealism and Greek Philosophy") showed ancient Eleatics lacked Cartesian-Berkeleian subjective mind-dependence completely.',
      },
      3: {
        trapName: 'Crude Materialist Etymology',
        whyTempting: 'Empedocles later linked blood around the heart with *noēma*.',
        refutation: 'Parmenides sharply divorces non-spatial logical *noein* from errant bodily sensation (B7).',
      },
    },
  },
  {
    id: 'west-q189',
    number: 189,
    tier: 'Expert',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Theaetetus 184–186: Refutation of Knowledge = Perception',
    sourceAnchor: 'Plato, Theaetetus 184b–187a',
    stem: 'In Theaetetus 184b–186e, what decisive final argument refutes the definition "knowledge is perception" even *after* granting momentary Protagorean infallibility?',
    options: [
      'Sense organs are mere *instruments* through which the *soul itself* perceives color/sound—and the soul *alone*, without any bodily sense organ, investigates "common terms" (*koina*: being, sameness, difference, likeness, number, good), without grasping *being* (*ousia*) and *truth*, knowledge is impossible.',
      'Eye doctors in Athens proved human eyes cannot distinguish white from black.',
      'Socrates shows every perceptual organ simultaneously hears colors and sees sounds.',
      'Because dreams are indistinguishable from waking life, no soul can ever grasp truth.',
    ],
    correctIndex: 0,
    correctExplanation:
      'At 184b–186e, Socrates delivers the knock-out blow: eyes and ears are merely tools *through which* (*di’ hōn*) one unified soul perceives. Crucial objective predicates—*being* (that both sound and color *are*), *difference*, *sameness*, *number*, *beauty*, *goodness*—cannot enter through any dedicated bodily organ! Only the soul’s own reflective judgment (*doxazein* / *episkopein*) grasps *ousia* (being/truth), and without grasping *being*, there can be no knowledge.',
    teachingTakeaway:
      'Eyes register red; ears register C-sharp—only the *soul itself* judges "red *is* *different* from C-sharp," proving perception alone isn’t knowledge.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Defect Distractor',
        whyTempting: 'Earlier 158a discusses color-blindness and dreams.',
        refutation: 'By 184b Plato leaves empirical illusions behind to expose perception’s *structural conceptual inability* to judge *ousia* (being/truth).',
      },
      2: {
        trapName: 'Cross-Modal Confusion',
        whyTempting: 'Socrates asks *what* grasps both sound and color together (185a).',
        refutation: 'Socrates insists sight *cannot* hear and hearing *cannot* see—precisely proving neither organ grasps their shared "being" and "two-ness."',
      },
      3: {
        trapName: 'Academic Skeptic Relapse',
        whyTempting: 'Dream-skepticism opens the earlier Protagoras section (158b).',
        refutation: 'At 186e, Socrates affirms that the soul *can* grasp truth and being via active reasoning, shifting the dialogue immediately to "true belief."',
      },
    },
  },
  {
    id: 'west-q190',
    number: 190,
    tier: 'Expert',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Elenctic Defense of Non-Contradiction (Metaphysics Γ.4)',
    sourceAnchor: 'Aristotle, Metaphysics IV (Γ).3–4, 1005b8–1007b18',
    stem: 'Why does Aristotle refuse to offer a direct deductive *proof* of the Principle of Non-Contradiction (PNC) in Metaphysics Γ.4, opting instead for "demonstration by refutation" (elenchtikōs apodeixai)?',
    options: [
      'Because Aristotle believes PNC is merely an optional linguistic habit humans could drop.',
      'Because demanding a *direct* proof of the ultimate first axiom triggers infinite regress—instead, Aristotle forces the denier to *signify one determinate thing* (say "human"), showing that meaningful speech itself commits them to PNC ("not-human" cannot mean the same!).',
      'Because Aristotle accepts Heraclitean contradictions as strictly true in empirical physics.',
      'Because Aristotle thinks formal logic applies solely to divine stars, not earthly substances.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Since PNC ("the same attribute cannot at the same time belong and not belong to the same subject in the same respect," 1005b19) is the firmest of all principles (*bebaiotatē archē*), trying to deduce it directly from prior premises is circular or regressive (*apaideusia*, 1006a6). So Aristotle challenges the opponent simply to *say something meaningful* (*sēmainein ti*): if "human" signifies "two-footed animal" and also "not-human," determinate meaning dissolves—forcing the opponent either to obey PNC or stay silent like a vegetable (1006a14–15).',
    teachingTakeaway:
      'You can’t deduce the floor beneath all deduction—yet anyone who opens their mouth to *deny* PNC must already mean *this* rather than *not-this*.',
    distractorAnalysis: {
      0: {
        trapName: 'Conventionalist Error',
        whyTempting: 'Aristotle starts Γ.4 from linguistic signification.',
        refutation: 'Aristotle argues linguistic determinacy immediately entails real *essentialist* determinacy (*ousia*, 1007a20), not mere convention.',
      },
      2: {
        trapName: 'Dialetheist Attribution',
        whyTempting: 'Heraclitus is discussed in Γ.5.',
        refutation: 'Γ.5 diagnoses Heraclitean/Protagorean defenders as confusing *potentiality* (matter potentially opposites) with simultaneous *actuality*.',
      },
      3: {
        trapName: 'Scope-Splitting Myth',
        whyTempting: 'Sublunary vs. celestial domains differ in Aristotle’s physics.',
        refutation: 'Metaphysics Γ studies *being qua being*, so PNC governs every entity universally without exception.',
      },
    },
  },
  {
    id: 'west-q191',
    number: 191,
    tier: 'Expert',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Stoic Cosmic Conflagration (Ekpyrōsis) & Eternal Recurrence',
    sourceAnchor: 'SVF II.596–632; Nemesius, On Human Nature 38',
    stem: 'Why did early Stoics (Zeno, Cleanthes, Chrysippus) affirm periodic Cosmic Conflagration (ekpyrōsis) followed by exact Eternal Recurrence of identical Socrateses and historical events?',
    options: [
      'Because the Stoics borrowed Epicurean random atomic swerves creating slightly altered worlds each cycle.',
      'Because cosmic Providence (*Logos*) cannot improve upon the *optimal* rational sequence once executed—so after every cycle resolves back into pure active designing Fire (*ekpyrōsis*), the exact same maximally rational world must unfold identically again.',
      'Because Stoics denied cosmic Providence and attributed history to blind cyclic accidents.',
      'Because Aristotle’s *De Caelo* explicitly demanded periodic burning of the heavens.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Stoic cosmology combines two premises: (1) cosmic cycles periodically consume all differentiated elements back into pure creative Fire (*pyr technikon* / Zeus alone, *ekpyrōsis*); (2) since divine *Logos* operates by deterministic rational optimality ("the best possible order"), restarting from identical divine Fire necessarily reproduces the *exact same* best sequence down to Socrates drinking hemlock (provoking Panaetius’s later dissent rejecting *ekpyrōsis*).',
    teachingTakeaway:
      'Optimal Providence + Deterministic Physics = Eternal Recurrence: if this world is the single best rational plan, restarting yields the exact same script.',
    distractorAnalysis: {
      0: {
        trapName: 'Epicurean Multiple-Worlds Swap',
        whyTempting: 'Epicureans also had countless worlds regenerating.',
        refutation: 'Epicurean infinite worlds exist simultaneously across infinite void with random variations; Stoics have *one* single cosmos recycling identically in succession.',
      },
      2: {
        trapName: 'Blind Fate Confusion',
        whyTempting: 'Eternal return sounds bleakly fatalistic (later Nietzsche).',
        refutation: 'Ancient Stoic eternal recurrence was driven specifically by *optimistic teleological Providence* ("Zeus cannot choose a worse plan").',
      },
      3: {
        trapName: 'Aristotelian Attribution',
        whyTempting: 'Aristotle and Stoics share teleology.',
        refutation: 'Aristotle *ferociously rejected* world-destruction and *ekpyrōsis* (*De Caelo* I.10–12), insisting the cosmos is eternally ungenerated and indestructible.',
      },
    },
  },
  {
    id: 'west-q192',
    number: 192,
    tier: 'Expert',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Sextus Empiricus’s Self-Refutation Reply ("Purgative Drug")',
    sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism I.206; Against the Logicians II (M VIII).480–481',
    stem: 'How does Sextus Empiricus disarm the classic Stoic *peritropē* ("turning the tables" / self-refutation) charge—"if you prove no demonstration exists, your very argument refutes itself"?',
    options: [
      'He concedes Pyrrhonism is logically self-contradictory and becomes a Stoic dogmatist.',
      'He asserts skeptic slogans ("no more this than that") are infallible eternal metaphysical axioms immune to doubt.',
      'He compares skeptical arguments to *fire consuming its own fuel*, a *ladder kicked away* after climbing, and a *purgative drug* (*kathartikon*) that flushes itself out along with dogmatic humors—acting therapeutically, not asserting positive truth.',
      'He bans spoken words completely and communicates solely by pointing his finger like Cratylus.',
    ],
    correctIndex: 2,
    correctExplanation:
      'At PH I.14–15, I.206, and M VIII.480–481, Sextus anticipates Wittgenstein’s TLP 6.54 by two millennia: skeptical *phōnai* ("not more," "nothing is apprehended") apply to *themselves* too ("circumscribing themselves") like a laxative drug that expels both dogmatic toxins and itself, or kicking down a ladder once climbed to the roof. The Pyrrhonist *reports* present balanced impressions rather than affirming dogmatic theses.',
    teachingTakeaway:
      'Skeptical arguments aren’t sacred dogmas; they’re medical purgatives that flush out dogmatic fever and vanish along with it.',
    distractorAnalysis: {
      0: {
        trapName: 'Surrender Myth',
        whyTempting: 'Self-refutation feels fatal to skepticism.',
        refutation: 'Sextus warmly *welcomes* self-inclusion ("we don’t exempt our own slogans!"), stripping Stoic refutation of any dogmatic target.',
      },
      1: {
        trapName: 'Negative Dogmatist Trap',
        whyTempting: 'Slogans look like bold assertions.',
        refutation: 'PH I.187–208 explains every Pyrrhonian formula merely expresses a current *pathos* (how things appear to the speaker right now), never an assertion about reality.',
      },
      3: {
        trapName: 'Cratylean Silence Swap',
        whyTempting: 'Aristotle reports Cratylus stopped speaking and only wagged his finger.',
        refutation: 'Sextus uses rich articulate language constantly in his massive surviving treatises while following ordinary civic speech without dogma.',
      },
    },
  },
  {
    id: 'west-q193',
    number: 193,
    tier: 'Expert',
    subfield: 'medieval-scholasticism',
    topic: '1277 Parisian Condemnations & Divine Omnipotence',
    sourceAnchor: 'Stephen Tempier, Condemnation of 1277 (Articles 34, 49, 147); Boethius of Dacia',
    stem: 'What transformative philosophical impact did Bishop Étienne Tempier’s 1277 Parisian Condemnations (affirming God’s *absolute power* / *potentia Dei absoluta* against strict Aristotelian natural necessitarianism) exert on late medieval science and metaphysics?',
    options: [
      'By forbidding philosophers from equating Aristotle’s cosmic limits with absolute logical impossibility (e.g., "God could not create multiple worlds or move the cosmos in a straight line"), 1277 liberated medieval thinkers to analyze counterfactual physics, void, and inertial space beyond Aristotle.',
      'It permanently ended all university logic and physics teaching across medieval Europe.',
      'It forced Aquinas and Scotus to embrace Averroistic eternal necessitarianism.',
      'It canonized Aristotle’s Physics as infallible scripture equal to the Gospels.',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Tempier aimed primarily at radical Arts masters ("Latin Averroists") limiting divine power to Aristotelian cosmology (single finite cosmos, no vacuum, no eternal accidents without substance), Pierre Duhem and modern medievalists note a striking irony: banning Aristotelian *necessitarianism* spurred 14th-century Oxford and Paris masters (Ockham, Buridan, Oresme) to investigate *secundum imaginationem* ("what if God made void, rectilinear cosmic motion, or other worlds?")—laying conceptual foundations for inertial physics!',
    teachingTakeaway:
      'Paradoxically, curbing Aristotle’s "only one closed world is possible" in 1277 opened the floodgates of counterfactual physics (*potentia absoluta* thought experiments).',
    distractorAnalysis: {
      1: {
        trapName: 'Dark-Ages Destruction Myth',
        whyTempting: 'Church condemnations sound purely repressive.',
        refutation: 'The 14th century right after 1277 saw the golden age of Oxford Calculators, Buridan’s impetus, and Oresme’s kinematics.',
      },
      2: {
        trapName: 'Averroist Reversal',
        whyTempting: 'Averroists were prominent in 1277.',
        refutation: '1277 explicitly *targeted and condemned* Averroistic necessitarianism and monopsychism.',
      },
      3: {
        trapName: 'Aristotelian Dogma Error',
        whyTempting: 'Aquinas integrated Aristotle deeply.',
        refutation: '1277 sharply humbled Aristotelian authority by insisting nature is contingent upon free divine omnipotence.',
      },
    },
  },
  {
    id: 'west-q194',
    number: 194,
    tier: 'Expert',
    subfield: 'medieval-scholasticism',
    topic: 'Duns Scotus on Synchronic Contingency',
    sourceAnchor: 'John Duns Scotus, Lectura I, d.39, qq.1–5; Ordinatio I, d.39',
    stem: 'How does John Duns Scotus revolutionize modal theory with his concept of *synchronic contingency* against traditional Aristotelian "statistical/diachronic" necessity ("whatever is, when it is, necessarily is")?',
    options: [
      'He argues free choice only means changing your mind tomorrow after being fully forced today.',
      'He concludes God has zero alternative possible creations because divine essence necessitates this exact universe.',
      'He denies the Principle of Non-Contradiction allows any non-actual possibility to be logically consistent.',
      'He distinguishes logical *instant of nature* from temporal instant: at the very *same moment* `t1` that a will actually wills `A`, it retains a genuine real power *for the opposite* (`willing not-A` at `t1`)—grounding radical contingency without contradiction.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Aristotle’s *De Interpretatione* 9 tied contingency to shifting across *different times* (today sitting, tomorrow standing), threatening determinism for any *present* act ("necessary when it is"). In Lectura I.d39, Scotus pioneers *synchronic contingency*: though "willing A and willing not-A *at once*" (composed sense) is contradictory, "a will willing A at `t` *has the power at `t`* to will not-A instead" (divided sense)—unlocking modern possible-worlds modality!',
    teachingTakeaway:
      'Diachronic freedom = "I could do different *tomorrow*." Scotus’s Synchronic Contingency = "At the very instant I choose A, real alternative B remains open."',
    distractorAnalysis: {
      0: {
        trapName: 'Diachronic Aristotelian Trap',
        whyTempting: 'Change over time was the standard medieval model before Scotus.',
        refutation: 'Scotus specifically argued changing tomorrow fails to make *today’s* choice contingent at the moment of willing.',
      },
      1: {
        trapName: 'Avicennian Necessitarian Swap',
        whyTempting: 'Avicenna made divine emanation necessary.',
        refutation: 'Scotus invented synchronic contingency specifically to guard *both* divine and human radical freedom against Graeco-Arabic necessitarianism.',
      },
      2: {
        trapName: 'Megarian Actualism Error',
        whyTempting: 'Diodorus Cronus collapsed possibility into actual past/present/future truth.',
        refutation: 'Scotus destroys Megarian actualism by grounding non-actual possibilities directly in real modal power at the instant of choice.',
      },
    },
  },
  {
    id: 'west-q195',
    number: 195,
    tier: 'Expert',
    subfield: 'early-modern',
    topic: 'Descartes on the Free Creation of Eternal Truths',
    sourceAnchor: 'Descartes, Letters to Mersenne (April–May 1630, AT I 145–153); Sixth Replies §6',
    stem: 'Why did Descartes shock both medieval Thomists and Leibniz by claiming in his 1630 Letters to Mersenne that God freely *created* even the eternal truths of mathematics (`2 + 2 = 4`, radii of a circle equal) just like a king promulgating laws?',
    options: [
      'Because Descartes doubted whether `2 + 2` reliably equals `4` inside human arithmetic textbooks.',
      'Because Descartes held that making eternal truths uncreated Fate independent of God would subject God like Jupiter to the Styx—so even mathematical necessity depends on God’s unified immutable will, though unchangingly willed from eternity.',
      'Because Descartes believed God frequently reverses mathematical theorems on Thursdays to confuse scientists.',
      'Because Descartes thought mathematical truths are invented purely by human social convention.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Breaking sharply with Aquinas and Suárez (and provoking Leibniz’s horror in Theodicy §§180–189), Descartes insists at AT I 145: "To say these truths are independent of God is to talk of Him as if He were Jupiter or Saturn and to subject Him to the Styx and the Fates." God’s intellect and will are utterly identical, freely establishing eternal truths—*not* capriciously revoking them tomorrow, because God’s *immutability* guarantees `2+2=4` stays eternally valid for our created minds.',
    teachingTakeaway:
      'God didn’t consult a pre-existing math textbook before creating; God freely *authored* `2+2=4`—and His immutability keeps it binding.',
    distractorAnalysis: {
      0: {
        trapName: 'Arithmetic Skepticism Confusion',
        whyTempting: 'Meditation I temporarily suspends `2 + 3 = 5` under the Demon.',
        refutation: 'In Meditation V and 1630 Letters, Descartes holds created eternal truths are completely immutable and certain to human reason once God’s veracity is known.',
      },
      2: {
        trapName: 'Arbitrary Caprice Caricature',
        whyTempting: 'Leibniz accused Descartes of making God’s decrees arbitrary.',
        refutation: 'Descartes explicitly tells Mersenne (AT I 146) God willed them *immutably* from eternity, forbidding capricious temporal reversals.',
      },
      3: {
        trapName: 'Hobbesian Conventionalism Swap',
        whyTempting: 'Hobbes tied mathematical truth to human definitions.',
        refutation: 'Descartes’s Fifth Meditation asserts true and immutable natures depend on God’s eternal decree, not arbitrary human word-stipulations.',
      },
    },
  },
  {
    id: 'west-q196',
    number: 196,
    tier: 'Expert',
    subfield: 'early-modern',
    topic: 'Spinoza on Judgment: Volition = Intellect (Ethics IIp49)',
    sourceAnchor: 'Spinoza, Ethics IIp48–p49 & Scholium',
    stem: 'How does Spinoza’s Ethics IIp49 directly dismantle Descartes’s Meditation IV explanation of human error ("error occurs when our infinite free Will outruns finite Intellect")?',
    options: [
      'By proving human beings have two distinct wills—one purely corporeal and one divine.',
      'By conceding Descartes’s faculty psychology works in geometry but fails in theology.',
      'By arguing there is *no* separate universal faculty of Will distinct from particular ideas: every idea by its very nature *involves affirmation or negation* (imagining a winged horse affirms wings unless checked by stronger conflicting ideas)—so will and intellect are *one and the same*.',
      'By adopting Hume’s view that error stems solely from chaotic animal passions outside reason.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Meditation IV, Descartes treated Intellect as passive screen-viewing and Will as a separate free muscle choosing "yes/no/withhold." Spinoza explodes this faculty-box in IIp48–49: "Will" and "Intellect" are bare universals (like "stoniness"); actually there exist only *particular ideas*, each inherently affirmative unless inhibited by broader knowledge! A child dreaming of a winged horse automatically believes it exists until waking perceptions contradict it—suspending judgment isn’t a free-floating Will-lever, just competing clear ideas halting assent.',
    teachingTakeaway:
      'Ideas aren’t mute dead paintings awaiting an inner Will-stamp; every idea *automatically* presses forward as belief unless checked by counter-evidence.',
    distractorAnalysis: {
      0: {
        trapName: 'Dual-Will Invention',
        whyTempting: 'Some medieval thinkers split sensory appetite from rational will.',
        refutation: 'Spinoza rejects separate general *voluntas* faculties altogether ("*Voluntas et intellectus unum et idem sunt*," IIp49c).',
      },
      1: {
        trapName: 'Domain Exception Error',
        whyTempting: 'IIp49 begins with a geometric triangle example.',
        refutation: 'The triangle proof (`angles = 2 right angles`) demonstrates the universal identity of *every* affirmation with its idea across all domains.',
      },
      3: {
        trapName: 'Humean Anachronism',
        whyTempting: 'Both oppose rationalist libertarian will.',
        refutation: 'For Spinoza, suspension and affirmation remain cognitive functions of *ideas* themselves, not blind Humean passion over inert reason.',
      },
    },
  },
  {
    id: 'west-q197',
    number: 197,
    tier: 'Expert',
    subfield: 'early-modern',
    topic: 'Kant’s Diagnosis of Hume’s Oversigh: Pure Mathematics',
    sourceAnchor: 'Kant, Critique of Pure Reason B19–20; Prolegomena §4–5',
    stem: 'In the B-Introduction to the Critique of Pure Reason and Prolegomena §4, why does Kant remark that David Hume would never have succumbed to causal skepticism had he noticed the *synthetic a priori* status of *pure mathematics* (`7 + 5 = 12`)?',
    options: [
      'Because Hume carelessly assumed mathematical truths are merely analytic *relations of ideas* (discoverable by non-contradiction alone)—had Hume seen geometry and arithmetic are *synthetic a priori*, he would have realized pure reason *does* validly synthesize concepts a priori beyond mere tautology, saving metaphysics-of-nature.',
      'Because Hume explicitly rejected arithmetic and denied `7 + 5 = 12` could be known without empirical counting.',
      'Because Kant agreed with Hume that mathematics is merely empirical inductive generalization from pebbles.',
      'Because Kant proved causal physics is strictly *analytic* a priori just like `all bachelors are unmarried`.',
    ],
    correctIndex: 0,
    correctExplanation:
      'At Prolegomena §2c and §4 (and CPR B14–20), Kant honors Hume as the sharpest challenger of metaphysics—yet pinpoints why Hume stopped too soon: Hume’s Fork forced everything non-empirical into analytic "Relations of Ideas," assuming `7 + 5 = 12` and Euclidean proofs are trivial contradictions-if-denied. Showing `7 + 5 = 12` and "straight line is shortest" are *synthetic* yet *a priori* proves pure intuition/reason legitimately grounds necessary non-analytic synthesis—and causal principles stand on the exact same *synthetic a priori* footing!',
    teachingTakeaway:
      'Hume’s Fork had no drawer for *synthetic a priori*: proving math sits in that missing drawer cracks open the door to rescue objective causation.',
    distractorAnalysis: {
      1: {
        trapName: 'Millian Projection onto Hume',
        whyTempting: 'J. S. Mill later treated arithmetic as empirical induction.',
        refutation: 'Hume’s *Enquiry* IV.1 explicitly treats algebra, geometry, and arithmetic as demonstrative certainty ("Relations of Ideas").',
      },
      2: {
        trapName: 'Empiricist Inversion of Kant',
        whyTempting: 'Kant uses fingers/dots in his `7 + 5` illustration (B15).',
        refutation: 'Kant invokes fingers/dots to represent *pure a priori intuition of time/space*, expressly declaring mathematical propositions *a priori* (never empirical).',
      },
      3: {
        trapName: 'Analytic Physics Error',
        whyTempting: 'Kant rescues necessary causal laws.',
        refutation: 'Kant agrees completely with Hume that "every event has a cause" is *not* analytic (B13)—which is why it must be *synthetic a priori*.',
      },
    },
  },
  {
    id: 'west-q198',
    number: 198,
    tier: 'Expert',
    subfield: 'kant-german-idealism',
    topic: 'Kant’s Transcendental Schematism of the Categories',
    sourceAnchor: 'Kant, Critique of Pure Reason A137–147/B176–187',
    stem: 'In the Schematism chapter ("of the most difficult" chapters of the First Critique), what temporal mediating function turns the abstract logical category of *Cause and Effect* into a rule applicable to sensible experience?',
    options: [
      'A private mental snapshot of one single exploding cannonball stored in visual memory.',
      'An innate Cartesian blueprint etched directly on the brain’s pineal gland.',
      'A purely grammatical Latin tense rule divorced from time intuition.',
      'The *transcendental schema* produced by productive imagination—namely, *necessary rule-governed temporal succession* of the manifold in Time—bridging homogeneous pure Categories and heterogeneous empirical sensations.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Pure categories (like ground/consequence or substance/accident) are purely intellectual and totally *heterogeneous* from sensory intuitions (how can you *see* "logical ground" in a red patch?). Kant solves this subsumption problem (A138/B177) via a mediating "third thing" homogeneous with both: *Time* (universal form of all inner sense), shaped by productive imagination into *transcendental schemata*—so logical ground/consequence becomes *regular necessary succession in time* (Causality), and logical subject becomes *permanence in time* (Substance).',
    teachingTakeaway:
      'Image = particular snapshot (one dog). Schema = general construction recipe in Time (dog-drawing rule; cause = rule-governed temporal sequence).',
    distractorAnalysis: {
      0: {
        trapName: 'Image vs. Schema Confusion',
        whyTempting: 'Everyday speech confuses mental "schema" with "image."',
        refutation: 'At A140–141/B179–180, Kant famously warns no *single image* of a triangle or thousand can ever match the universal concept—only a *rule-schema* can!',
      },
      1: {
        trapName: 'Cartesian Physiological Error',
        whyTempting: 'Imagination involves synthesis.',
        refutation: 'Transcendental imagination is a pure non-empirical cognitive faculty, never brain physiology.',
      },
      2: {
        trapName: 'De-Temporalized Logic Trap',
        whyTempting: 'Categories derive from logical table of judgments.',
        refutation: 'Schematism’s entire point is injecting *Time-determination* (*Zeitbestimmung*) into timeless logical concepts so they apply to empirical nature.',
      },
    },
  },
  {
    id: 'west-q199',
    number: 199,
    tier: 'Expert',
    subfield: 'kant-german-idealism',
    topic: 'Hegel’s Speculative Proposition (Spekulativer Satz)',
    sourceAnchor: 'Hegel, Phenomenology of Spirit Preface §§60–66',
    stem: 'In the Preface to the Phenomenology of Spirit (§§60–66), why does Hegel claim ordinary readers stumble over philosophical sentences like "God is Being" or "The Actual is the Universal"?',
    options: [
      'Because Hegel intentionally hides doctrines in arbitrary German puns to avoid censorship.',
      'Because ordinary predicative thinking treats the grammatical *Subject* as a fixed inert peg onto which external *Predicates* get hung—whereas a *speculative proposition* dissolves the static Subject into its Predicate, bouncing thought back and forth dialectically.',
      'Because Hegel believes subject and predicate never interact inside genuine logic.',
      'Because ordinary language cannot express universal propositions at all.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In PhS §§60–65, Hegel analyzes why philosophical propositions feel dizzying: in ordinary judgment ("The rose is red"), we picture a passive peg ("rose") resting comfortably underneath optional tags ("red"). In a speculative proposition ("God is Being" or "The actual is universal"), the predicate expresses the *very essence/substance* of the subject, shattering the passive peg and rebounding thought back onto how Subject and Predicate mutually produce each other as dynamic rhythm.',
    teachingTakeaway:
      'Ordinary sentence = passive coat-rack (`Rose`) holding coats (`red`). Speculative sentence = the coat turns out to be the rack’s own essence, overturning one-way grammar.',
    distractorAnalysis: {
      0: {
        trapName: 'Obscurantism Cynicism',
        whyTempting: 'Schopenhauer accused Hegel of deliberate gibberish.',
        refutation: 'Hegel devotes §§60–66 carefully to explaining the *structural semantic difference* between representational predication and conceptual identity-in-difference.',
      },
      2: {
        trapName: 'Atomistic Grammar Error',
        whyTempting: 'Speculative propositions break ordinary grammar.',
        refutation: 'They break *fixed static separation*, forcing *maximum dynamic interaction* between subject and predicate.',
      },
      3: {
        trapName: 'Ineffability Mysticism Trap',
        whyTempting: 'Ordinary grammar strains under dialectic.',
        refutation: 'Hegel insists the speculative *Begriff* expresses itself completely through articulated conceptual movement—not wordless mysticism.',
      },
    },
  },
  {
    id: 'west-q200',
    number: 200,
    tier: 'Expert',
    subfield: 'early-analytic',
    topic: 'Frege’s Julius Caesar Problem (Foundations of Arithmetic)',
    sourceAnchor: 'Gottlob Frege, The Foundations of Arithmetic (Grundlagen, 1884) §§56–68',
    stem: 'In The Foundations of Arithmetic (§56 and §66), why does Gottlob Frege famously raise the "Julius Caesar Problem" ("we can never decide by these definitions whether Julius Caesar is a number")?',
    options: [
      'Because historians in Berlin disagreed about the exact Roman calendar year of Caesar’s death.',
      'Because Frege thought Roman generals had discovered non-Euclidean geometry.',
      'Because contextual or inductive definitions of numbers (like Hume’s Principle: "`Nx:Fx = Nx:Gx` iff `F` and `G` are equinumerous") settle *within-kind* equality between two numbers, yet leave *cross-sortal* identity ("is the number `0` identical to Julius Caesar?") completely undetermined—motivating explicit *extensions of concepts*.',
      'Because Frege wanted to prove proper names like "Julius Caesar" lack both sense and reference.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Frege tries defining directions via line-parallelism and numbers via equinumerosity (Hume’s Principle: `Nx:Fx = Nx:Gx <-> F ≈ G`, §63)—only to hit a devastating snag (§66): that principle tells us when `the number of F’s = the number of G’s`, yet gives zero criterion for `"the number of moons = England"` or `"0 = Julius Caesar"`! Therefore Frege turns (§68) to explicit definition via *extensions* of equinumerous concepts (which unfortunately later relied on Basic Law V).',
    teachingTakeaway:
      'Equivalence criteria tell you when two *numbers* match, never whether a *person* equals a number—that gap forced Frege toward concept-extensions.',
    distractorAnalysis: {
      0: {
        trapName: 'Historiographical Literalism',
        whyTempting: 'Caesar is a historical figure.',
        refutation: 'Caesar is simply Frege’s whimsical placeholder for *any arbitrary non-mathematical object* (he also uses "England" in §66).',
      },
      1: {
        trapName: 'Mathematical History Distractor',
        whyTempting: 'Frege wrote extensively on geometry.',
        refutation: 'The Caesar problem is a foundational *logicist/semantic* problem about incomplete contextual identity definitions.',
      },
      3: {
        trapName: 'Empty-Name Confusion',
        whyTempting: 'Frege analyzed empty names like "Odysseus" in 1892.',
        refutation: 'In *Grundlagen* §56, Julius Caesar is assumed to be a perfectly real, concrete historical object contrasting with abstract numbers.',
      },
    },
  },

  // ================= SET V: BASIC (Q201 - Q209) =================
  {
    id: 'west-q201',
    number: 201,
    tier: 'Basic',
    subfield: 'presocratics-eleatics',
    topic: 'Heraclitus: Shared Waking Cosmos vs. Private Sleep',
    sourceAnchor: 'Heraclitus, DK 22 B2, B89 (apud Plutarch)',
    stem: 'What philosophical rebuke does Heraclitus aim at ordinary people when he writes in Fragment B89 that "for those who are awake there is one common cosmos, whereas each sleeper turns aside into a private world"?',
    options: [
      'Even though the rational cosmic Logos is public and common to all (*xynos*), most humans live sleepwalking inside private opinions and stubborn illusions as if they owned a personal wisdom.',
      'Heraclitus teaches that dream experiences reveal deeper cosmic reality than waking philosophy.',
      'Heraclitus argues that every person’s private sensory opinion creates a literally separate physical universe.',
      'Heraclitus instructs disciples to stay awake 24 hours a day by avoiding sleep physiologically.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Linking B2 ("Although the Logos is common, the many live as though they had a private understanding") with B89, Heraclitus contrasts objective public order (*xynos*, the shared waking cosmos) with parochial human egoism and dogmatic prejudice—calling unreflective people "absent while present" (B34) like sleepers lost in private dreams.',
    teachingTakeaway:
      'Heraclitean *Logos* is common daylight; dogmatic private opinion is philosophical sleepwalking.',
    distractorAnalysis: {
      1: {
        trapName: 'Dream-Revelation Inversion',
        whyTempting: 'Later ancients studied prophetic dreams.',
        refutation: 'Heraclitus uses "sleepers" pejoratively as his paradigm of cognitive blindness to the common Logos.',
      },
      2: {
        trapName: 'Protagorean Relativism Trap',
        whyTempting: '"Each has a private world" sounds relativistic.',
        refutation: 'Heraclitus mocks private dream-worlds specifically to insist on *one* objective common reality (*hen panta*).',
      },
      3: {
        trapName: 'Physiological Literalism',
        whyTempting: 'Heraclitus discusses soul moisture and death in sleep (B26).',
        refutation: 'In B2 and B89, "waking" vs. "sleeping" are epistemological metaphors for philosophical attentiveness vs. uncritical slumber.',
      },
    },
  },
  {
    id: 'west-q202',
    number: 202,
    tier: 'Basic',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Cave Return: Why Philosophers Must Rule',
    sourceAnchor: 'Plato, Republic VII, 519c–521b',
    stem: 'In Republic Book VII, why must the enlightened philosophers who have escaped the Cave and beheld the Form of the Good be *compelled* to descend back down into shadows to govern the city?',
    options: [
      'Because philosophers crave political wealth, applause, and luxurious palaces.',
      'Because once outside the Cave, philosophers forget all knowledge of justice unless reminded by prisoners.',
      'Because philosophers lose their rational faculties permanently if they stay in sunlight too long.',
      'Because in the ideal Kallipolis, philosophers were nurtured and educated by the city for the common good—so justice requires repaying that civic debt precisely because those most reluctant to rule govern best without partisan greed.',
    ],
    correctIndex: 3,
    correctExplanation:
      'When Glaucon asks if forcing philosophers back down into the dark Cave harms them (519d), Socrates gives two answers (520a–521b): (1) Unlike accidental self-taught philosophers in corrupt cities, Kallipolis *deliberately bred and educated* them as queen-bees for the whole hive, so returning is just reciprocity; (2) precisely because true philosophers prize wisdom over political power, they won’t fight selfishly for office ("the city whose rulers are least eager to rule is best governed").',
    teachingTakeaway:
      'Reluctance to rule proves fitness to rule: Kallipolis’s philosophers descend out of civic justice, not lust for power.',
    distractorAnalysis: {
      0: {
        trapName: 'Thrasymachean Inversion',
        whyTempting: 'Ordinary politicians seek wealth and power.',
        refutation: 'Socrates insists true philosophers look down on political honors (521b), ruling strictly from duty.',
      },
      1: {
        trapName: 'Amnesia Myth',
        whyTempting: 'Going back into the dark temporarily dazzles their eyes (516e).',
        refutation: 'Temporary visual adjustment to shadows isn’t forgetting the Forms—their memory of true Justice guides their legislation (520c).',
      },
      2: {
        trapName: 'Sun-Burn Literalism',
        whyTempting: 'The sun hurts the prisoner’s eyes initially.',
        refutation: 'By 516b the freed prisoner gazes steadily at the Sun itself in supreme flourishing (*eudaimonia*), wishing never to leave!',
      },
    },
  },
  {
    id: 'west-q203',
    number: 203,
    tier: 'Basic',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Poetics: Poetry More Philosophical Than History',
    sourceAnchor: 'Aristotle, Poetics ch. 9 (1451a36–b11)',
    stem: 'Why does Aristotle declare in Poetics Chapter 9—directly answering Plato’s banishment of poets—that poetry is "more philosophical and more serious" than history?',
    options: [
      'Because poets use rhythmic Greek meter whereas Herodotus wrote prose.',
      'Because history records particular contingent events ("what Alcibiades did or suffered"), whereas tragedy reveals *universal* patterns of human action ("what kinds of things a certain sort of person will probably or necessarily say or do").',
      'Because poets never study human character or causal plot structure.',
      'Because ancient Greek historians fabricated more myths than Homer and Sophocles.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Against Plato’s charge in Republic X that poets merely copy twice-removed particulars and stir irrational emotion, Aristotle’s *Poetics* rehabilitates *mimēsis*: history sticks to *particulars* (what actually happened in 415 BCE), whereas well-crafted drama traces *universals* (*katholou*)—showing probable/necessary causal arcs of character and error (*hamartia*), thereby imparting genuine moral-emotional insight (*catharsis*).',
    teachingTakeaway:
      'History = "what happened to Alcibiades"; Tragedy = "what *sort of fate* probable necessity brings to *such a character*"—making art cognitive, not trivial copying.',
    distractorAnalysis: {
      0: {
        trapName: 'Meter Fallacy',
        whyTempting: 'Colloquially verse defines poetry.',
        refutation: 'Aristotle explicitly rejects meter as the criterion in Ch. 1 and Ch. 9: putting Herodotus into verse would still be *history*, not poetry!',
      },
      2: {
        trapName: 'Irrational Inspiration Myth',
        whyTempting: 'Plato’s Ion portrays poets as possessed without craft.',
        refutation: 'Poetics 6–14 analyzes plot (*mythos*) as the "soul of tragedy" governed by tight probable/necessary causal structure.',
      },
      3: {
        trapName: 'Factual Reliability Reversal',
        whyTempting: 'Ancient histories contained legends.',
        refutation: 'Aristotle explicitly characterizes history by *factual particularity* ("what actually happened"), contrasting it with poetic *universal probability*.',
      },
    },
  },
  {
    id: 'west-q204',
    number: 204,
    tier: 'Basic',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Stoic Theory of Passions (Pathē) as Judgments',
    sourceAnchor: 'Chrysippus (apud Galen, PHP IV–V); Stobaeus II.88–90; Seneca, On Anger II.1–4',
    stem: 'How does orthodox Stoic psychology (Zeno and Chrysippus) fundamentally reinterpret destructive emotions like grief, rage, and panic (*pathē*) compared to Plato’s irrational "Appetite" part of the soul?',
    options: [
      'Stoics teach passions come purely from an animal belly-demon fighting reason from below.',
      'Stoics welcome fierce vengeful anger as an essential fuel for soldiers’ courage.',
      'Passions are not distinct irrational beasts below reason, but *erroneous voluntary judgments of reason itself*—falsely assenting that an indifferent external event (wealth lost, insult) is truly good or evil and demands excessive impulse.',
      'Passions are wholly involuntary biological reflexes like blinking when a fist approaches.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rejecting Plato’s tripartite soul, Chrysippus maintains a *monistic* rational ruling center (*hēgemonikon*): there is no separate beast below reason to blame! Grief and rage *are* false value-judgments (assenting to "something truly bad has happened AND it is fitting for my soul to contract/lash out"). Because passions are faulty beliefs rather than instinctual drives, philosophical therapy can genuinely heal them—whereas Seneca distinguishes initial involuntary shocks (*propatheiai*, like blushing/flinching) from actual *assented* passion.',
    teachingTakeaway:
      'Plato: inner horses pulling against reason. Chrysippus: one unified reason stumbling into false value judgments—so changing your judgment cures the passion.',
    distractorAnalysis: {
      0: {
        trapName: 'Platonic/Posidonian Partition',
        whyTempting: 'Both Plato and later dissident Stoic Posidonius split the soul into irrational drives vs. reason.',
        refutation: 'Galen explicitly pits Chrysippus’s strict *rational-judgment monism* against Plato and Posidonius.',
      },
      1: {
        trapName: 'Peripatetic Moderate-Anger Swap',
        whyTempting: 'Aristotle argued righteous anger (*orgē*) aids courage.',
        refutation: 'Seneca’s *De Ira* fiercely attacks Aristotle’s "moderate anger," insisting rage destroys rational self-command.',
      },
      3: {
        trapName: 'Propatheiai Conflation',
        whyTempting: 'Even a Stoic sage goes pale in a sudden storm at sea (Seneca, Ep. 57; Gellius 19.1).',
        refutation: 'Stoics carefully distinguish involuntary first movements (*propatheiai* / pre-passions) from full *pathē*, which require rational *assent*.',
      },
    },
  },
  {
    id: 'west-q205',
    number: 205,
    tier: 'Basic',
    subfield: 'medieval-scholasticism',
    topic: 'Aquinas’s Fifth Way (Natural Teleology)',
    sourceAnchor: 'Thomas Aquinas, Summa Theologiae Ia, q.2, a.3 (Fifth Way)',
    stem: 'What phenomenon launches Aquinas’s "Fifth Way" (from the governance of things) in the Summa Theologiae—and why is it distinct from William Paley’s later "Watchmaker" analogy?',
    options: [
      'Unintelligent natural bodies (like acorns, flames, or planetary motions) lack cognition yet consistently act toward optimal determinate ends ("almost always, in the same way")—requiring an intelligent cosmic Orderer to direct their *intrinsic natural tendencies*, unlike assembling dead external mechanical watch-gears.',
      'Finding a stray bronze pocket-watch on a barren Scottish heath and inferring a human craftsman.',
      'Observing that every physical object moves solely at random without any natural tendencies.',
      'Noticing that contingent rocks must eventually turn into nothingness over infinite past time.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Aquinas’s Fifth Way builds directly on *Aristotelian intrinsic natural teleology*: non-rational things (fire heating, plants sprouting roots downward) consistently hit advantageous targets rather than acting by sheer luck. Yet "what lacks intelligence cannot move toward an end unless directed by some being endowed with knowledge and intelligence, as the arrow is shot by the archer"—grounding *immanent* natures in divine Wisdom rather than Paley’s *extrinsic* lifeless watch-parts.',
    teachingTakeaway:
      'Paley’s Watch = lifeless passive gears pushed externally. Aquinas’s Fifth Way = *intrinsic natural inclinations* of acorns and atoms directed like arrows by an intelligent Archer.',
    distractorAnalysis: {
      1: {
        trapName: 'Paley Watchmaker Anachronism',
        whyTempting: 'Both are called "teleological arguments."',
        refutation: 'The pocket-watch analogy belongs to 18th-century William Paley (1802), resting on *extrinsic mechanistic* design rather than Aquinas’s *intrinsic Aristotelian forms*.',
      },
      2: {
        trapName: 'Teleology Inversion',
        whyTempting: 'Randomness opposes teleology.',
        refutation: 'Aquinas explicitly contrasts regular purposeful action (*semper vel frequentius*) with *chance* (*a casu*), denying nature moves randomly.',
      },
      3: {
        trapName: 'Third Way Confusion',
        whyTempting: 'Contingency/nothingness belongs to the Five Ways.',
        refutation: 'That premise drives Aquinas’s *Third Way* (from possibility and necessity), whereas the Fifth Way argues from *teleological governance*.',
      },
    },
  },
  {
    id: 'west-q206',
    number: 206,
    tier: 'Basic',
    subfield: 'early-modern',
    topic: 'Descartes: Dream Argument vs. Evil Demon',
    sourceAnchor: 'Descartes, Meditation I (AT VII 18–23)',
    stem: 'In Meditation I, why is the Dream Argument alone insufficient for Descartes’s "hyperbolic doubt," requiring him to invent the Evil Demon (malin génie) hypothesis?',
    options: [
      'Because dreams prove that external chairs and tables exist definitely outside consciousness.',
      'Because the Dream Argument collapses immediately once Descartes pinches his arm.',
      'Because Descartes wanted to prove theology contradicts basic Euclidean arithmetic.',
      'Because simple universal elements—like extension, shape, quantity, and basic arithmetic (`2 + 3 = 5`, square having 4 sides)—remain true "whether I am awake or asleep," requiring the Evil Demon to cast doubt even on basic math and logic.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Meditation I steps upward through three concentric doubt waves: (1) Senses sometimes deceive on tiny/distant objects; (2) Dream Argument undermines *particular* sensory scenes ("sitting by the fire in a dressing gown")—yet just as painters need real basic colors even for mythical sirens, geometry and arithmetic (`2 + 3 = 5`) hold even inside dreams! Only Wave (3)—an omnipotent Deceiver / Evil Demon—shakes simple a priori mathematical truths.',
    teachingTakeaway:
      'Senses doubt -> knocks out distant perception; Dream doubt -> knocks out particular physical situations; Evil Demon -> knocks out even `2 + 3 = 5`.',
    distractorAnalysis: {
      0: {
        trapName: 'Dream Realism Error',
        whyTempting: 'Descartes says dreams borrow colors from waking shapes.',
        refutation: 'Dreams borrow *general simplest natures* (color, extension, number), never guaranteeing particular chairs or waking bodies exist.',
      },
      1: {
        trapName: 'Crude Empiricist Dismissal',
        whyTempting: 'Dr. Johnson kicked a stone; common sense pinches arms.',
        refutation: 'Descartes notes one can *dream* pinching oneself or nodding off with equal vividness (AT VII 19)!',
      },
      2: {
        trapName: 'Fideistic Sabotage Trap',
        whyTempting: 'Evil Demon uses divine omnipotence against math.',
        refutation: 'The Demon is a *methodological thought-experiment* cleared away in Meditations III–V by proving a non-deceiving God secures mathematics.',
      },
    },
  },
  {
    id: 'west-q207',
    number: 207,
    tier: 'Basic',
    subfield: 'early-modern',
    topic: 'Locke and the Molyneux Problem',
    sourceAnchor: 'John Locke, An Essay Concerning Human Understanding II.9.8',
    stem: 'What philosophical question about sensory ideas and cross-modal spatial geometry did William Molyneux pose to John Locke in the famous "Molyneux Problem" (Essay II.9.8)?',
    options: [
      'Whether optical illusions prove extended material matter does not exist anywhere.',
      'Whether a person born blind who distinguishes a cube from a sphere by *touch* could immediately tell by *sight* alone which is the sphere and which is the cube upon suddenly gaining vision.',
      'Whether blind individuals can understand Kant’s Categorical Imperative without seeing colors.',
      'Whether infants are born knowing the Latin mathematical names of geometrical solids.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Essay II.9.8, Molyneux asks whether a newly sighted adult who knew cube vs. sphere solely by touch could immediately name them visually without touching them first. Both Molyneux and Locke answered *no*: because visual experience of flat light-and-shadow patches only acquires 3D spatial depth significance through learned habitual correlation (*judgment*) with tactile movement—contrasting with rationalists like Leibniz, who answered *yes* via innate geometry.',
    teachingTakeaway:
      'Molyneux’s test probes empiricism vs. rationalism directly: must sight and touch learn to translate via habit (Locke/Berkeley), or do they share innate geometric concepts (Leibniz)?',
    distractorAnalysis: {
      0: {
        trapName: 'Berkeleian Immaterialist Leap',
        whyTempting: 'Berkeley later used Molyneux’s negative answer in *New Theory of Vision*.',
        refutation: 'Locke himself remained a physical-matter realist; Molyneux’s question asks strictly about *cross-sensory recognition*, not whether matter exists.',
      },
      2: {
        trapName: 'Moral-Sensory Category Error',
        whyTempting: 'Kant is discussed alongside empiricism.',
        refutation: 'Molyneux’s 1688–1693 problem exclusively concerns perceptual transfer between *tactile* and *visual* spatial shape ideas.',
      },
      3: {
        trapName: 'Linguistic Naming Confusion',
        whyTempting: 'The thought experiment asks if the person can "name" cube and sphere.',
        refutation: 'Assume they know what "cube" and "sphere" mean by touch; the puzzle is perceptual conceptual equivalence, not vocabulary memorization.',
      },
    },
  },
  {
    id: 'west-q208',
    number: 208,
    tier: 'Basic',
    subfield: 'kant-german-idealism',
    topic: 'Kant: Moral Worth (Aus Pflicht vs. Pflichtmäßig)',
    sourceAnchor: 'Kant, Groundwork of the Metaphysics of Morals Ak. 4:397–399',
    stem: 'In Groundwork Section I, why does Kant deny genuine *moral worth* (moralischer Wert) to an honest shopkeeper who never overcharges inexperienced customers solely to protect his commercial reputation?',
    options: [
      'Because Kant believes charging fair prices is immoral unless the shopkeeper loses money.',
      'Because Kant argues merchants should break promises whenever inclination shifts.',
      'Because the shopkeeper acts merely *in accordance with duty* (*pflichtmäßig*) out of prudent self-interest rather than *from duty* (*aus Pflicht*) out of pure respect for the moral law.',
      'Because Kant equates moral worth strictly with overflowing emotional warmth and natural sympathy.',
    ],
    correctIndex: 2,
    correctExplanation:
      'At Groundwork 4:397–398, Kant separates *legality* (external conformity with duty, *pflichtmäßig*) from *morality* (acting *from duty*, *aus Pflicht*). The prudent shopkeeper does the right outer thing (fair pricing), yet his underlying motive is prudence/profit; if cheating silently promised higher profit, prudence wouldn’t stop him! Only acting from respect for duty itself carries unconditional moral worth.',
    teachingTakeaway:
      'Doing the right thing because it pays = *merely conforming to duty* (prudent legality). Doing it *because it is right* = *from duty* (moral worth).',
    distractorAnalysis: {
      0: {
        trapName: 'Schillerian Ascetic Parody',
        whyTempting: 'Friedrich Schiller famously joked that Kant demands hating your friends to serve them morally.',
        refutation: 'Kant expressly says fair pricing and helpfulness *accord* with duty and deserve praise; they simply lack distinctive *moral worth* until motivated by duty (not by requiring pain!).',
      },
      1: {
        trapName: 'Immoralist Inversion',
        whyTempting: 'Critiquing the shopkeeper looks like criticizing honesty.',
        refutation: 'Kant treats honest pricing as strictly obligatory—he is probing the *motive* of moral worth, not endorsing dishonesty.',
      },
      3: {
        trapName: 'Sympathy-Worth Confusion',
        whyTempting: 'Kant’s sympathetic philanthropist (4:398) seems naturally noble.',
        refutation: 'Kant explicitly pairs the sympathetic helper with the prudent shopkeeper: natural tender sympathy is amiable and commendable, yet lacks distinctive *moral worth* because inclination is contingent.',
      },
    },
  },
  {
    id: 'west-q209',
    number: 209,
    tier: 'Basic',
    subfield: 'early-analytic',
    topic: 'Russell’s Theory of Types',
    sourceAnchor: 'Bertrand Russell, "Mathematical Logic as Based on the Theory of Types" (1908); Principia Mathematica',
    stem: 'How did Bertrand Russell’s Theory of Types repair logicism in Principia Mathematica after Russell’s Paradox wrecked Frege’s naive set comprehension?',
    options: [
      'By abandoning mathematics entirely and accepting intuitionistic mysticism.',
      'By stratifying individuals, sets/functions of individuals, and sets of sets into a strict hierarchy of *types* (forbidding `x ∈ x` as grammatically ill-typed nonsense rather than a well-formed predicate).',
      'By deleting the universal quantifier `∀` from predicate logic.',
      'By asserting that the paradoxical set `R` simultaneously belongs and does not belong to itself.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because naive set comprehension let any condition `{x | ¬(x ∈ x)}` define a set—producing `R ∈ R <-> ¬(R ∈ R)`—Russell’s Theory of Types imposes a Vicious Circle Principle: no totality can contain members definable only in terms of that totality itself. Individuals belong to Type 0, properties of individuals to Type 1, properties of Type-1 properties to Type 2, etc.—making `R ∈ R` or `¬(x ∈ x)` strictly *ungrammatical/meaningless* rather than false.',
    teachingTakeaway:
      'Types stop self-reference at the syntax gate: a set of Type `n+1` can only take members of Type `n`, never itself.',
    distractorAnalysis: {
      0: {
        trapName: 'Logicist Surrender Myth',
        whyTempting: 'Frege grew disillusioned late in life.',
        refutation: 'Russell and Whitehead wrote the monumental three-volume *Principia Mathematica* expressly to *rescue* Frege’s logicist derivation of arithmetic.',
      },
      2: {
        trapName: 'Quantifier Elimination Error',
        whyTempting: 'Russell restricted unrestricted quantification over *all* objects.',
        refutation: '*Principia* retains universal and existential quantifiers thoroughly—simply restricting each variable to range over a single determinate *type*.',
      },
      3: {
        trapName: 'Dialetheist Anachronism',
        whyTempting: 'Modern paraconsistent logicians (e.g., Graham Priest) explore true contradictions.',
        refutation: 'Russell treated classical consistency as inviolable and engineered Type Theory expressly to *prevent* contradiction.',
      },
    },
  },

  // ================= SET V: INTERMEDIATE (Q210 - Q222) =================
  {
    id: 'west-q210',
    number: 210,
    tier: 'Intermediate',
    subfield: 'presocratics-eleatics',
    topic: 'Anaximenes’s Breath-Soul Analogy (DK 13 B2)',
    sourceAnchor: 'Anaximenes, DK 13 B2 (apud Aetius)',
    stem: 'What philosophical parallel between human biology and cosmology does Anaximenes assert in his surviving Fragment B2 ("Just as our soul, being air, holds us together, so breath and air encompass the whole world")?',
    options: [
      'A strict Cartesian dualism separating immaterial human minds from physical atmospheric wind.',
      'An Atomist reduction of wind to indivisible solid spheres falling through void.',
      'An Eleatic proof that breathing air is a deceptive sensory illusion.',
      'A microcosm-macrocosm link: the same physical life-breath (*pneuma / aēr*) that unifies and animates a living body also sustains, encompasses, and orders the living cosmos as a whole.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Fragment B2 offers one of the earliest explicit microcosm-macrocosm analogies in Western thought: linking observable human *psychē* (literally "breath/life" whose exit marks death) to cosmic *aēr* ("breath/air"). By uniting life, unity ("holds us together," *synkratei*), and cosmic boundary in one material principle, Anaximenes explains both physiological animation and cosmic governance without supernatural dualism.',
    teachingTakeaway:
      'Your lungs breathe cosmic *aēr*; as breath unifies body, ambient *aēr* unifies the living cosmos—archaic Greek hylozoism at peak clarity.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Dualism Retrojection',
        whyTempting: 'Soul (*psychē*) sounds immaterial today.',
        refutation: 'B2 explicitly identifies soul *as* air ("being air," *aēr ousa*)—utterly material/hylozoist rather than dualistic.',
      },
      1: {
        trapName: 'Democritean Anachronism',
        whyTempting: 'Democritus later equated soul with fine spherical fire-atoms.',
        refutation: 'Anaximenes’s *aēr* is a continuous monistic archē transforming by density, pre-dating atomic void by a century.',
      },
      2: {
        trapName: 'Parmenidean Illusionism',
        whyTempting: 'Ionian and Eleatic Pre-Socratics often blur together in memory.',
        refutation: 'Milesian naturalism treats air and sensory breathing as completely real starting evidence.',
      },
    },
  },
  {
    id: 'west-q211',
    number: 211,
    tier: 'Intermediate',
    subfield: 'presocratics-eleatics',
    topic: 'Empedocles’s Cosmic Cycle: Love (Philia) and Strife (Neikos)',
    sourceAnchor: 'Empedocles, DK 31 B17, B26, B35',
    stem: 'Why does Empedocles state in Fragment B17 that biological mortals come to be and pass away *twice* within each complete cosmic cycle of Love (Philia) and Strife (Neikos)?',
    options: [
      'Because mortals exist *only* at the two extremes: total fusion in the Sphere and total separation.',
      'Because neither total Love (blending all four roots into a single homogeneous Sphere) nor total Strife (sorting all four roots into pure isolated layers) permits complex organisms—mortal mixtures thrive only during the *intermediate phases* of both Love’s unification and Strife’s separation.',
      'Because Empedocles denies Love and Strife ever alternate in dominance over time.',
      'Because every living organism secretly splits into two identical twins halfway through life.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In DK 31 B17 and B26–35, Empedocles outlines a rhythmic cosmic oscillation between two opposite sterile extremes: complete reign of *Philia* produces the tranquil divine *Sphairos* (roots fused homogeneously, no separate trees or mortals), while complete reign of *Neikos* pulls earth, water, air, and fire into concentric unmixed strata! Therefore complex biological worlds emerge *twice* per cycle: once as Strife breaks up the Sphere, and once as Love blends separated elements back toward unity.',
    teachingTakeaway:
      'Pure Love = featureless cosmic blender (Sphere). Pure Strife = unmixed element layers. Life needs the creative tension *between* both extremes.',
    distractorAnalysis: {
      0: {
        trapName: 'Extreme-Phase Reversal',
        whyTempting: 'Love sounds life-giving, so one imagines life peaks inside the Sphere of pure Love.',
        refutation: 'Total homogeneous blending in the *Sphairos* dissolves distinct limbs and organs just as fatally as total separation under Strife!',
      },
      2: {
        trapName: 'Static Balance Confusion',
        whyTempting: 'Heraclitus maintains static measure without cosmic swings.',
        refutation: 'Empedocles B17 explicitly describes an eternal alternating cycle ("at one time growing to be one... at another growing apart").',
      },
      3: {
        trapName: 'Biological Cloning Myth',
        whyTempting: '"Born twice" sounds like individual reincarnation.',
        refutation: 'While Empedocles’s *Purifications* teaches soul-transmigration, B17’s "double birth and passing away of mortal things" describes the *two cosmic zoogonies* per Great Year.',
      },
    },
  },
  {
    id: 'west-q212',
    number: 212,
    tier: 'Intermediate',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Meno: True Belief vs. Knowledge (Statues of Daedalus)',
    sourceAnchor: 'Plato, Meno 96e–98c',
    stem: 'In Plato’s Meno (97a–98b), how does Socrates explain why *knowledge* (epistēmē) is vastly more prized than *true belief* (orthē doxa) even when true belief gets us to Larissa equally well?',
    options: [
      'Because true belief is always factually false in practical life.',
      'Because true belief comes solely from deceptive poetic inspiration and never matches reality.',
      'Because untethered true opinions run away like untied statues of Daedalus under questioning, whereas knowledge binds them fast through "working out the reason why" (aitias logismos).',
      'Because only Philosopher-Kings are allowed to travel to Larissa.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Responding to Meno’s puzzle—if a guide with mere *true belief* knows the right road to Larissa just as accurately as one with *knowledge*, why value knowledge more?—Socrates compares true opinions to Daedalus’s famously lifelike statues: splendid *while* they stay put, yet prone to bolt when cross-examined! Tethering them by *aitias logismos* ("an explanatory account of the reason why," anchored in recollection) converts fragile belief into stable *epistēmē*.',
    teachingTakeaway:
      'True belief = right answer without knowing *why* (easily shaken by sophistry). Knowledge = true belief *tethered by explanatory reason*.',
    distractorAnalysis: {
      0: {
        trapName: 'False-Belief Conflation',
        whyTempting: 'Plato elsewhere sharply contrasts *doxa* with truth.',
        refutation: 'At Meno 97b, Socrates explicitly grants that *orthē doxa* is just as practically reliable for getting to Larissa *for as long as it remains*.',
      },
      1: {
        trapName: 'Poetic-Only Reduction',
        whyTempting: 'Meno 99c–d compares inspired statesmen to poets and soothsayers.',
        refutation: 'That analogy illustrates *why* politicians lack teachable reason, not that true belief itself fails to match reality.',
      },
      3: {
        trapName: 'Republic Cross-Over Distractor',
        whyTempting: 'Philosopher-Kings govern Plato’s Republic.',
        refutation: 'Meno 97a–98c concerns the epistemological distinction between *epistēmē* and *orthē doxa*, not Republic political hierarchy.',
      },
    },
  },
  {
    id: 'west-q213',
    number: 213,
    tier: 'Intermediate',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Politics I.2: Zōon Politikon and Logos',
    sourceAnchor: 'Aristotle, Politics I.2, 1253a1–39',
    stem: 'Why does Aristotle prove humans are uniquely "political animals" (zōon politikon) above bees and herding cattle by contrasting human speech (logos) with mere animal voice (phōnē)?',
    options: [
      'Because animal *phōnē* merely signals immediate pleasure and pain, whereas human *logos* exists by nature to deliberate collectively over the advantageous and harmful—and therefore the *just* and *unjust*, which binds household and polis together.',
      'Because Aristotle believes bees and ants possess higher rational language than human citizens.',
      'Because Aristotle treats the polis as an unnatural violent contract invented solely to restrain selfish predators.',
      'Because humans living totally isolated in forests flourish even better without civic language.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Politics I.2 (1253a7–18), Aristotle notes other animals live in hives and herds using *phōnē* (voice) to express pleasant or painful alarms. Only humans possess *logos* (reasoned speech), because Nature makes nothing in vain: *logos* specifically reveals moral/civic distinctions—just vs. unjust, good vs. bad—making the *polis* prior in nature to isolated individuals, since an isolated self-sufficient solitary is "either a beast or a god" (1253a29).',
    teachingTakeaway:
      'Animals cry pain (*phōnē*); humans debate justice (*logos*). Language itself proves our natural flourishing requires civic life.',
    distractorAnalysis: {
      1: {
        trapName: 'Bee-Superiority Inversion',
        whyTempting: 'Aristotle compares humans to bees and gregarious animals at 1253a8.',
        refutation: 'He declares humans political *more than* (*mallon*) any bee precisely because bees lack *logos* about justice.',
      },
      2: {
        trapName: 'Hobbesian Contract Retrojection',
        whyTempting: 'Sophists and Hobbes view the state as artificial convention (*nomos*).',
        refutation: 'Politics I.2 famously defends the polis as existing *by nature* (*physei*), opposing Sophistic artificial-contract theories.',
      },
      3: {
        trapName: 'Romantic Solitude Myth',
        whyTempting: 'Aristotle values solitary philosophical contemplation in EN X.',
        refutation: 'Even the contemplative sage remains biologically and educationally dependent on the polis; a human completely outside society by nature is "a beast or a god."',
      },
    },
  },
  {
    id: 'west-q214',
    number: 214,
    tier: 'Intermediate',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Epicurus on Justice as Mutual Non-Harm Contract',
    sourceAnchor: 'Epicurus, Principal Doctrines (Kyriai Doxai) 31–38',
    stem: 'How does Epicurus account for the nature and origin of civic justice in Principal Doctrines 31–38 without positing an eternal Platonic Form of Justice?',
    options: [
      'He declares justice a divine decree handed down by Zeus to punish wicked nations.',
      'He follows Stoic cosmology by grounding justice in universal cosmic *Logos* uniting gods and rocks.',
      'He teaches that a wise Epicurean sage should break laws freely whenever undetected.',
      'He defines natural justice purely pragmatically as a reciprocal "pledge of mutual advantage" neither to harm nor to be harmed—so laws that lose mutual utility cease to be just.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In PD 31–38, Epicurus pioneers social contract naturalism: "Natural justice is a pledge of mutual expediency, to prevent one from harming or being harmed by another" (PD 31). Creatures incapable of making agreements (non-human animals, isolated tribes) have neither justice nor injustice; and whenever social circumstances shift so a law no longer yields mutual benefit, it loses the character of justice (PD 37–38). Meanwhile, wise people still obey laws because fear of eventual detection destroys *ataraxia* (PD 34–35).',
    teachingTakeaway:
      'No cosmic Form of Justice: Epicurean justice is a pragmatic mutual non-aggression pact protecting *ataraxia*—and bad outdated laws lose legitimacy when utility vanishes.',
    distractorAnalysis: {
      0: {
        trapName: 'Divine Command Swap',
        whyTempting: 'Traditional Greek poetry tied *Dikē* to Zeus.',
        refutation: 'Epicurean gods live blissfully indifferent in the *intermundia*, never legislating or policing human courts (PD 1).',
      },
      1: {
        trapName: 'Stoic Cosmopolitan Confusion',
        whyTempting: 'Both Hellenistic schools value law and community.',
        refutation: 'Stoics ground natural law in rational cosmic Providence, whereas Epicurus uses secular utilitarian mutualism.',
      },
      2: {
        trapName: 'Gyges Egoist Misreading',
        whyTempting: 'Pragmatic contracts tempt Glaucon’s Gyges-ring objection ("cheat if unseen!").',
        refutation: 'In Vatican Sayings 7 & PD 34–35, Epicurus argues secret crime is *never* safe from lifelong anxiety over discovery—directly sabotaging *ataraxia*.',
      },
    },
  },
  {
    id: 'west-q215',
    number: 215,
    tier: 'Intermediate',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Marcus Aurelius on Cosmic Sympathy and Amor Fati',
    sourceAnchor: 'Marcus Aurelius, Meditations II.1, IV.23, V.8, VII.9',
    stem: 'What metaphysical conviction enables Marcus Aurelius in his Meditations to welcome even illness, exile, and irritating colleagues ("O Universe, everything that harmonizes with you harmonizes with me")?',
    options: [
      'A strict belief in Epicurean random atomic collisions devoid of purpose.',
      'Stoic *sympatheia* and cosmic Providence: the universe is one living rational organism governed by *Logos*, so whatever befalls a rational part fits the health of the Whole—and unjust humans merely err through ignorance.',
      'Belief that physical pain does not register at all in Stoic bodily nerves.',
      'Hope that Roman imperial soldiers can conquer death through military triumph.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on Chrysippus and Epictetus, Marcus anchors Stoic resilience in cosmic *sympatheia* ("all things are interwoven with one another in a sacred bond," VII.9): just as Asclepius prescribes bitter medicine for a patient’s health, cosmic Nature weaves every personal trial for the cosmos’s total harmony (V.8). Likewise, waking each dawn knowing others act wrongly out of ignorance of good/evil prevents anger because all rational beings share one cooperative nature (II.1).',
    teachingTakeaway:
      'Stoic acceptance isn’t grim resignation to blind luck; it’s trusting your role inside one rational living Whole (*sympatheia*).',
    distractorAnalysis: {
      0: {
        trapName: 'Providence vs. Atoms Dilemma',
        whyTempting: 'Marcus repeatedly writes "either Providence or atoms" (IV.3, IX.28).',
        refutation: 'Marcus uses that disjunction rhetorically to show Stoicism wins *either way*, while his own heartfelt metaphysics fiercely embraces *Providence*.',
      },
      2: {
        trapName: 'Insensibility Caricature',
        whyTempting: '"Stoic" popularly means feeling zero pain.',
        refutation: 'Marcus vividly acknowledges bodily agony and mortality while separating involuntary physical pain from rational *moral harm*.',
      },
      3: {
        trapName: 'Imperial Hubris Error',
        whyTempting: 'Marcus wrote *Meditations* on military campaigns along the Danube.',
        refutation: 'He famously diminishes military conquest as "a spider proud of catching a fly" (X.10), reminding himself of fleeting mortality.',
      },
    },
  },
  {
    id: 'west-q216',
    number: 216,
    tier: 'Intermediate',
    subfield: 'medieval-scholasticism',
    topic: 'Augustine’s Si Fallor, Sum vs. Descartes’s Cogito',
    sourceAnchor: 'Augustine, City of God XI.26; De Trinitate X.10; Descartes, Letter to Colvius (1640)',
    stem: 'How does Augustine’s anti-skeptical argument "If I am mistaken, I am" (*Si enim fallor, sum* — City of God XI.26) compare and contrast with Descartes’s later Cogito?',
    options: [
      'Augustine’s argument literally launches Descartes’s physical mind-body interaction via the pineal gland.',
      'Augustine uses "If I err, I am" to conclude that human reason can never discover any eternal truth.',
      'Both show self-existence is performatively undeniable even by radical skeptical doubt, yet Augustine uses it to anchor trinitarian memory/understanding/love and ascend to eternal divine Truth—without erecting Descartes’s representational "veil of ideas" or methodical isolation.',
      'Augustine copied the Cogito verbatim after reading Descartes’s Meditations in Hippo.',
    ],
    correctIndex: 2,
    correctExplanation:
      'When Mersenne and Arnauld pointed out the striking parallel between *Si fallor, sum* (City of God XI.26; *De Libero Arbitrio* II.3; *De Trinitate* X.10) and *Cogito, ergo sum*, Descartes warmly acknowledged Augustine’s priority (Letter to Colvius, Nov 1640) while stressing his own radically different *use*: Augustine refutes Academic skepticism to point inward toward the Triune God and eternal truths, whereas Descartes deploys the Cogito as an Archimedean foundation to separate immaterial *res cogitans* cleanly from extended *res extensa* and rebuild mechanistic physics.',
    teachingTakeaway:
      'Shared anti-skeptical gem ("even doubting proves I exist"), divergent goals: Augustine climbs toward the Trinity; Descartes clears ground for dualist mathematical physics.',
    distractorAnalysis: {
      0: {
        trapName: 'Pineal Physiology Anachronism',
        whyTempting: 'Descartes linked Cogito to dualism.',
        refutation: 'Augustine never invoked the pineal gland or Cartesian mechanistic animal spirits.',
      },
      1: {
        trapName: 'Skeptical Inversion',
        whyTempting: 'Augustine wrote *Contra Academicos*.',
        refutation: '*Si fallor, sum* specifically *defeats* Academic skepticism by establishing indubitable certainty.',
      },
      3: {
        trapName: 'Chronological Inversion',
        whyTempting: 'Both formulations sound nearly identical.',
        refutation: 'Augustine wrote in the late 4th / early 5th century CE—over twelve centuries before Descartes (1637–1641)!',
      },
    },
  },
  {
    id: 'west-q217',
    number: 217,
    tier: 'Intermediate',
    subfield: 'medieval-scholasticism',
    topic: 'Anselm’s Motto: Faith Seeking Understanding (Fides Quaerens Intellectum)',
    sourceAnchor: 'Anselm of Canterbury, Proslogion Chapter 1 & Monologion Preface',
    stem: 'What methodological relationship between Christian faith and philosophical reason does Anselm express in Proslogion Chapter 1 with his famous motto *fides quaerens intellectum* ("faith seeking understanding")?',
    options: [
      'Trusting lived faith provides the starting horizon (*credo ut intelligam*), yet reason then investigates independently by necessary rational arguments (*sola ratione*)—seeking *why* what is believed must hold, rather than blindly replacing argument with Bible quotes.',
      'Philosophy must first destroy all religious faith before reason can think clearly.',
      'Reason should remain wholly passive and forbid inquiring into divine existence.',
      'Anselm proves all Christian doctrines solely by empirical laboratory experiments.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Anselm stands neither for anti-rational fideism nor secular rationalism: while faith opens desire and orientation ("Unless I believe, I shall not understand," quoting Isaiah 7:9 LXX), Anselm demands *necessary reasons* (*rationes necessariae*) *sola ratione*—for example, proving God’s existence in Proslogion II–III against "the Fool" *without* citing scripture as premises.',
    teachingTakeaway:
      '*Fides quaerens intellectum*: faith motivates the quest, yet the demonstration itself walks on strict rational feet (*sola ratione*) even an atheist Fool can follow.',
    distractorAnalysis: {
      1: {
        trapName: 'Descartes-Methodic-Doubt Swap',
        whyTempting: 'Methodic doubt suspends inherited beliefs.',
        refutation: 'Anselm never suspends faith in prayer (Proslogion 1 is literally a prayer!), yet still constructs pure non-scriptural logical proofs.',
      },
      2: {
        trapName: 'Tertullian Fideism Trap',
        whyTempting: 'Some patristic/medieval figures distrusted dialectic.',
        refutation: 'Anselm passionately defended rational theology against anti-dialecticians like Peter Damian and Gaunilo.',
      },
      3: {
        trapName: 'Empirical Science Anachronism',
        whyTempting: '"Seeking understanding" sounds scientific.',
        refutation: 'Anselm’s *rationes necessariae* are strictly a priori conceptual/metaphysical proofs, never empirical induction.',
      },
    },
  },
  {
    id: 'west-q218',
    number: 218,
    tier: 'Intermediate',
    subfield: 'early-modern',
    topic: 'Hobbes’s State of Nature and the Leviathan Sovereign',
    sourceAnchor: 'Thomas Hobbes, Leviathan XIII–XVII',
    stem: 'Why does Thomas Hobbes argue in Leviathan Chapter 13 that rational human beings—even *without* innate evil malice—inevitably spiral into a "war of every man against every man" in the State of Nature?',
    options: [
      'Because humans are born with divine innate knowledge of Lockean property rights.',
      'Because Hobbes assumes only aristocrats possess intelligence while peasants want chaos.',
      'Because humans are purely benevolent saints who simply misplace agricultural tools.',
      'Because rough physical and mental equality breeds three rational conflict triggers—*competition* (scarcity), *diffidence* (pre-emptive distrust since anyone can kill anyone), and *glory* (reputation)—making covenants without a common sword mere empty words.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Leviathan XIII–XIV, Hobbes derives conflict structurally rather than from innate diabolical depravity: roughly equal vulnerability ("even the weakest has strength enough to kill the strongest") + scarce goods + fear of pre-emptive strike (*diffidence*) + status (*glory*) lock everyone into a classic Prisoner’s Dilemma where striking first is individually rational, making life "solitary, poor, nasty, brutish, and short" until everyone transfers right-to-self-defense to an undivided Sovereign.',
    teachingTakeaway:
      'Hobbesian war isn’t cartoonish evil; it’s structural distrust: without a common referee with a sword, mutual pre-emption becomes rational survival.',
    distractorAnalysis: {
      0: {
        trapName: 'Lockean State-of-Nature Swap',
        whyTempting: 'Locke’s State of Nature already contains binding natural property rights.',
        refutation: 'Hobbes expressly denies justice, injustice, or mine-and-thine property exist in the State of Nature prior to a common Sovereign (Lev. XIII).',
      },
      1: {
        trapName: 'Aristocratic Inequality Error',
        whyTempting: 'Monarchies rely on nobles.',
        refutation: 'Hobbes opens Ch. 13 by asserting radical *natural equality* of human power and wit as the very root of mutual insecurity!',
      },
      2: {
        trapName: 'Rousseauian Inversion',
        whyTempting: 'Rousseau later idealized peaceful solitary "noble savages."',
        refutation: 'Hobbes paints the exact opposite baseline to argue urgent absolute sovereignty is needed.',
      },
    },
  },
  {
    id: 'west-q219',
    number: 219,
    tier: 'Intermediate',
    subfield: 'early-modern',
    topic: 'Spinoza’s Tractatus Theologico-Politicus: Freedom of Thought',
    sourceAnchor: 'Spinoza, Tractatus Theologico-Politicus (TTP, 1670) Chapter 20',
    stem: 'In Chapter 20 of his Tractatus Theologico-Politicus, what bold conclusion does Spinoza draw from psychology and natural right regarding state censorship of philosophical opinion?',
    options: [
      'That the state must forcibly execute any citizen who doubts state church dogmas.',
      'That because no human can surrender inner mental judgment even if willing, attempting to police thought breeds hypocrisy and rebellion—so "the true aim of the state is in reality *freedom*" (*libertas philosophandi*).',
      'That democratic republics cannot survive unless all citizens agree on identical metaphysics.',
      'That Hobbes’s Sovereign rightfully dictates mathematical truth and religious conscience alike.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Diverging sharply from Hobbes’s sovereign control over public doctrine, Spinoza argues in TTP Ch. 20 ("in a free republic every man may think what he likes, and say what he thinks") on both natural-power and stability grounds: sovereigns cannot literally control people’s inner minds; outlawing speech turns honest critical thinkers into martyrs and fuels sectarian fury, whereas safeguarding *libertas philosophandi* stabilizes peace, science, and genuine civic virtue.',
    teachingTakeaway:
      'Unlike Hobbes’s Leviathan, Spinoza’s state doesn’t exist just to stop violence—its true end is *freedom* to think and speak without destabilizing peace.',
    distractorAnalysis: {
      0: {
        trapName: 'Authoritarian Orthodoxy Trap',
        whyTempting: 'Spinoza’s TTP defends a strong civil sovereign over outward public worship (Ch. 19).',
        refutation: 'Ch. 19 governs outward *ceremonial acts*, while Ch. 20 passionately defends total freedom of inner *thought and speech* (*except* seditious acts).',
      },
      2: {
        trapName: 'Uniformity Myth',
        whyTempting: '17th-century Europe feared religious pluralism caused civil war.',
        refutation: 'Spinoza specifically argues in Ch. 20 that *enforced ideological uniformity*—not pluralism—provokes civil strife.',
      },
      3: {
        trapName: 'Hobbesian Conflation',
        whyTempting: 'Spinoza read Hobbes carefully and adapted natural right = natural power (*jus sive potentia*).',
        refutation: 'As Spinoza famously wrote to Jarig Jelles (Ep. 50), his crucial difference from Hobbes is keeping natural right *intact* inside civil society—making democracy most natural.',
      },
    },
  },
  {
    id: 'west-q220',
    number: 220,
    tier: 'Intermediate',
    subfield: 'kant-german-idealism',
    topic: 'Kant’s 2×2 Matrix: Analytic/Synthetic vs. A Priori/A Posteriori',
    sourceAnchor: 'Kant, Critique of Pure Reason A6–10/B10–14',
    stem: 'In Kant’s fourfold classification crossing Analytic/Synthetic with A Priori/A Posteriori judgments, why is the "Analytic A Posteriori" quadrant empty?',
    options: [
      'Because Kant defines empirical experience solely as tautological verbal definitions.',
      'Because analytic judgments require laboratory microscopes to confirm their predicates.',
      'Because an *analytic* judgment already discovers its predicate inside the subject-concept solely via the Principle of Non-Contradiction—needing zero appeal to empirical experience (*a posteriori*).',
      'Because *synthetic* judgments cannot ever be known universally or necessarily.',
    ],
    correctIndex: 2,
    correctExplanation:
      'At A6–10/B10–14, Kant distinguishes two axes: logical containment (Analytic = predicate covertly contained in subject, e.g., "all bodies are extended"; Synthetic = predicate *adds* genuinely new information, e.g., "all bodies are heavy") and epistemic source (*A priori* = independent of experience, marked by strict necessity & universality; *A posteriori* = empirical). Because an analytic truth is established purely by conceptual analysis/non-contradiction, calling it *a posteriori* (dependent on sensory verification) is pointless—leaving three real categories, with *Synthetic A Priori* as Kant’s revolutionary discovery.',
    teachingTakeaway:
      'Analytic = conceptual unpacking (automatically *a priori*). Synthetic = informative amplification (either empirical *a posteriori* OR Kant’s prized *synthetic a priori*).',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Tautology Swap',
        whyTempting: 'Empiricists later blurred analytic and empirical.',
        refutation: 'Kant strictly restricts *a posteriori* judgments to contingent *synthetic* experience ("this rose is red," "gold melts at X").',
      },
      1: {
        trapName: 'Observational Confusion',
        whyTempting: 'In everyday talk "analyzing" a chemical sample uses a lab.',
        refutation: 'Kantian *analytic* judgment unpacks *concepts* logically, never chemical samples physically.',
      },
      3: {
        trapName: 'Humean Fork Relapse',
        whyTempting: 'Hume restricted necessity to analytic Relations of Ideas.',
        refutation: 'Kant’s entire First Critique asks "How are *synthetic a priori* judgments possible?" specifically to defend necessary synthetic truths.',
      },
    },
  },
  {
    id: 'west-q221',
    number: 221,
    tier: 'Intermediate',
    subfield: 'kant-german-idealism',
    topic: 'Hegel’s Mutual Recognition (Anerkennung)',
    sourceAnchor: 'Hegel, Phenomenology of Spirit §§178–184',
    stem: 'In the opening of Hegel’s "Self-Consciousness" chapter (§178), why does "Self-consciousness achieve its satisfaction only in another self-consciousness"—causing solitary Mastery and physical Desire to fail?',
    options: [
      'Because biological hunger and smashing physical things merely destroys the object temporarily, whereas stable self-certainty requires *mutual free recognition* (Anerkennung) from an *independent equal* who freely recognizes you.',
      'Because Hegel thinks physical food and tools are wholly imaginary illusions.',
      'Because true recognition succeeds best when one combatant kills the opponent immediately in a duel.',
      'Because consciousness ceases to exist completely unless two brains fuse telepathically.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In PhS §§174–184, raw Desire tries to prove its sovereign centrality by consuming/negating external objects (eating an apple)—only to stay trapped in endless renewed hunger! Yet killing an opponent also destroys the very witness who could confirm you. True stable self-consciousness requires another living self-consciousness that *freely negates itself* in recognizing you—an asymmetric failure in Master/Slave (forced recognition from a degraded slave isn’t worth having!) driving toward reciprocal egalitarian *Anerkennung*.',
    teachingTakeaway:
      'Consuming objects leaves hunger; conquering slaves ruins the witness. Only *free mutual recognition* among equals satisfies self-consciousness.',
    distractorAnalysis: {
      1: {
        trapName: 'Idealistic Solipsism Trap',
        whyTempting: 'Hegel places Desire inside Spirit’s development.',
        refutation: 'Hegel treats natural Life and material objects as robustly real—Desire’s failure is *existential/epistemic* (it can’t yield durable recognition), not illusory.',
      },
      2: {
        trapName: 'Lethal Duel Misreading',
        whyTempting: 'The Struggle to the Death follows at §187.',
        refutation: 'Hegel expressly notes (§188) that actual *death* solves nothing ("gives no satisfaction") because the dead corpse can no longer recognize the victor!',
      },
      3: {
        trapName: 'Mind-Meld Mysticism',
        whyTempting: '"I that is We and We that is I" (§177) sounds mystical.',
        refutation: 'Hegelian Spirit (*Geist*) preserves distinct free individuals mediated by shared norms and institutions, not telepathic melting.',
      },
    },
  },
  {
    id: 'west-q222',
    number: 222,
    tier: 'Intermediate',
    subfield: 'early-analytic',
    topic: 'Wittgenstein on Philosophy as Grammatical Therapy (PI §§109–133)',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations §§109, 116, 124–133',
    stem: 'Why does the later Wittgenstein declare in Philosophical Investigations §109 that "we may not advance any kind of theory... Philosophy is a battle against the bewitchment of our intelligence by means of language"?',
    options: [
      'Because Wittgenstein wants philosophers to quit thinking carefully about science and adopt poetry.',
      'Because philosophical puzzles already depend on hidden empirical discoveries awaiting quantum physics.',
      'Because Wittgenstein accepts Russell’s Logical Atomism as the final complete metaphysical theory.',
      'Because traditional metaphysical quandaries ("what is time?", "where do numbers live?") are *conceptual knots* tangled by misleading grammatical analogies—solved not by inventing deeper hidden entities, but by assembling ordinary reminders (*assembling reminders*, §127) bringing words back from metaphysical to everyday use.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In PI §§109–133, Wittgenstein draws a sharp line between natural science (which discovers new hidden empirical facts and builds causal hypotheses) and philosophy: "Philosophy simply puts everything before us, and neither explains nor deduces anything" (§126). Because philosophical disquiet ("I don’t know my way about," §123) stems from taking superficial grammar literally ("thinking" treated like an ethereal process beside "digesting"), the cure is showing the fly the way out of the fly-bottle (§309) through perspicuous survey (*übersichtliche Darstellung*).',
    teachingTakeaway:
      'Late Wittgenstein = *therapy*, not super-physics: untangle the grammatical illusion ("I know my way about now"), and the metaphysical ghost vanishes.',
    distractorAnalysis: {
      0: {
        trapName: 'Irrationalist Quietism Parody',
        whyTempting: '"Leave everything as it is" (§124) sounds anti-intellectual.',
        refutation: 'Wittgenstein carefully dissects logic, math, and psychology with surgical rigor—opposing *scientistic theory-building* in philosophy, not rigor.',
      },
      1: {
        trapName: 'Scientistic Confusion',
        whyTempting: 'Modern naturalism merges philosophy with empirical science.',
        refutation: 'PI §109 explicitly denies philosophical problems are empirical scientific gaps ("not empirical problems; solved by looking into the workings of our language").',
      },
      2: {
        trapName: 'Early-Late Collapse',
        whyTempting: 'Even TLP 4.112 said philosophy is an activity, not a doctrine.',
        refutation: 'PI §23 and §97–108 explicitly *dismantle* the Tractatus’s crystalline Logical Atomism ("pictures held us captive," §115).',
      },
    },
  },

  // ================= SET V: ADVANCED PART 1 (Q223 - Q228) =================
  {
    id: 'west-q223',
    number: 223,
    tier: 'Advanced',
    subfield: 'presocratics-eleatics',
    topic: 'Parmenides’s "Well-Rounded Sphere" (DK 28 B8.42–49)',
    sourceAnchor: 'Parmenides, DK 28 B8.42–49',
    stem: 'Why do most modern historians of Greek philosophy interpret Parmenides’s closing description of What-Is—"like the bulk of a well-rounded ball, equally balanced from the center in every direction" (B8.43–44)—as an analogical image rather than a literal physical globe?',
    options: [
      'Because Parmenides’s goddess literally measured the radius of cosmic Earth in miles.',
      'Because the text says "*like* (*enalinkion*) the bulk of a well-rounded ball," immediately clarifying it expresses invariant *symmetry, completeness, and resistance to degrees of being* ("not slightly more here or less there"), whereas a literal finite sphere inside nothing raises Melissus’s puzzle of external bounds.',
      'Because Parmenides actually thought Being changes shape daily from cube to sphere.',
      'Because "ball" in Archaic Greek meant an invisible musical harmony.',
    ],
    correctIndex: 1,
    correctExplanation:
      'At B8.42–49, Parmenides carefully writes *enalinkion* ("resembling / *like* the mass of a well-rounded sphere") and anchors the comparison explicitly in ontological *invariance*: neither larger nor smaller in any direction, "for neither is there Not-Being that could stop it from reaching its like, nor could What-Is be more here and less there" (B8.46–48). Interpreting it as modal/ontological completeness avoids saddling Parmenides with a literal spatial ball surrounded by nothingness (which Melissus later criticized).',
    teachingTakeaway:
      'Parmenides says "*like* a well-rounded sphere" to convey invariant completeness without gaps or degrees—a logical symmetry simile, not astronomy.',
    distractorAnalysis: {
      0: {
        trapName: 'Geographic Literalism',
        whyTempting: 'Parmenides’s Doxa cosmology actually pioneers spherical astronomy.',
        refutation: 'In the Way of Truth B8.43, the simile describes non-generative *What-Is* ("inviolate, equal to itself on every side"), not the planet Earth.',
      },
      2: {
        trapName: 'Dynamic Morphing Error',
        whyTempting: 'Empedocles’s *Sphairos* periodically dissolves under Strife.',
        refutation: 'Parmenides’s What-Is remains eternally "held fast in the bonds of a limit" (B8.26, 31) without ever shifting.',
      },
      3: {
        trapName: 'Pythagorean Harmonia Swap',
        whyTempting: 'Pythagoreans linked spherical cosmos with musical harmony.',
        refutation: '*Sphairē* literally denotes a solid geometric sphere/ball used here purely as an invariance simile (*enalinkion*).',
      },
    },
  },
  {
    id: 'west-q224',
    number: 224,
    tier: 'Advanced',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Republic V: Knowledge, Opinion, and "Rolling Between"',
    sourceAnchor: 'Plato, Republic V, 476d–480a',
    stem: 'In Republic Book V (476d–480a), why does Socrates conclude that the "lovers of sights and sounds" (connoisseurs of theater and sensory particulars) possess *opinion* (doxa) rather than *knowledge* (epistēmē)?',
    options: [
      'Because any sensible beautiful sight or just law also inevitably appears ugly or unjust in another comparison/context—so particulars "roll around between what-is and what-is-not," matching fallible *doxa*, whereas infallible *epistēmē* tracks unchanging Forms.',
      'Because sensory particulars possess zero reality whatsoever and belong purely to absolute nothingness.',
      'Because Socrates bans philosophers from ever listening to music or visiting Athens’s theater.',
      'Because *epistēmē* and *doxa* share the exact same objects, differing only in speaker confidence.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In the celebrated Two-Worlds/Two-Objects argument of Republic V (476e–479e), Socrates pairs faculties with distinct objects: *epistēmē* (infallible knowledge) tracks "what wholly is" (the single immutable Form of Beauty Itself); *agnōsia* (ignorance) tracks total nothingness; and *doxa* (fallible opinion, brighter than ignorance yet darker than knowledge) tracks sensible many-ness ("the many beautiful things") which simultaneously appear beautiful in one comparison and ugly in another—"rolling around between" (*metaxy*) pure being and pure non-being.',
    teachingTakeaway:
      'Forms = unconditionally F (Knowledge). Nothingness = utterly not-F (Ignorance). Sensible particulars = F-and-not-F depending on context (Opinion).',
    distractorAnalysis: {
      1: {
        trapName: 'Eleatic Nihilism Collapse',
        whyTempting: 'Socrates downgrades sensible sights below Forms.',
        refutation: 'Republic V *explicitly* refuses to equate sensible things with "what-is-not" (which gets assigned to total ignorance); particulars stand *between* being and not-being (478d).',
      },
      2: {
        trapName: 'Puritanical Ban Trap',
        whyTempting: 'Plato critiques theater lovers at 475d–476b.',
        refutation: 'He criticizes them *epistemologically* for refusing to acknowledge *the Beautiful Itself* behind the many beautiful melodies, not for appreciating music.',
      },
      3: {
        trapName: 'Meno-Stage Conflation',
        whyTempting: 'In *Meno* 98a and contemporary epistemology, knowledge and belief can take the same proposition.',
        refutation: 'In *Republic* V (477b–478b), Plato argues distinctly that different cognitive powers (*dynameis*) like sight vs. hearing—and *epistēmē* vs. *doxa*—cannot have identical objects!',
      },
    },
  },
  {
    id: 'west-q225',
    number: 225,
    tier: 'Advanced',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Physics I.7–8 Solution to Parmenides',
    sourceAnchor: 'Aristotle, Physics I.7–8, 189b30–191b34',
    stem: 'In Physics I.8, how does Aristotle dissolve Parmenides’s Eleatic dilemma ("nothing can come to be either from what-is—since it already is—or from what-is-not—ex nihilo!")?',
    options: [
      'By embracing Democritus’s empty void and indivisible eternal atoms.',
      'By conceding that real substantial change is impossible and accepting Eleatic stasis.',
      'By distinguishing *underlying persisting substrate* (matter, e.g., bronze or an unmusical person) from *privation* (unmusical/unshaped) and *form* (musical/statue)—showing a statue comes to be *per se* from persisting bronze and *per accidens* from privation, *not* from absolute nothingness, alongside potency vs. actuality.',
      'By declaring all verbal sentences containing negative verbs logically meaningless.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Physics I.7–8, Aristotle diagnoses Parmenides’s fallacy as treating "what-is-not" as *absolute* nothingness (*haplōs mē on*) instead of *relative privation* (*sterēsis*) residing in an enduring substrate (*hypokeimenon*)! When an unmusical person becomes musical, she doesn’t pop out of absolute zero (contradiction); *human* persists (*being in potentiality* musical) while swapping *privation* (unmusical) for *form* (musical)—satisfying Eleatic scruples cleanly via his triad Matter-Form-Privation.',
    teachingTakeaway:
      'Change isn’t "Nothing -> Something"; it is "Persisting Subject + Lacking Form (*privation*) -> Persisting Subject + Acquired Form" (Matter/Privation/Form + Potency/Act).',
    distractorAnalysis: {
      0: {
        trapName: 'Democritean Swap',
        whyTempting: 'Both Democritus and Aristotle answered Parmenides.',
        refutation: 'Aristotle rejects indivisible physical atoms and void completely (Physics IV.6–9, VI.1), solving Parmenides with hylomorphic potency/act instead.',
      },
      1: {
        trapName: 'Eleatic Surrender',
        whyTempting: 'Aristotle honors Parmenides’s logic ("nothing comes from sheer nothing").',
        refutation: 'Physics I.2 expressly rejects Melissus and Parmenides as violating the bedrock empirical axiom of physics ("natural things are in motion," 185a12).',
      },
      3: {
        trapName: 'Semantic Elimination Error',
        whyTempting: 'Parmenides outlawed negative "is not" paths.',
        refutation: 'Aristotle retains negative predications via *privation* and *potentiality*, explaining *how* they work sensibly.',
      },
    },
  },
  {
    id: 'west-q226',
    number: 226,
    tier: 'Advanced',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Plotinus’s Critique of Stoic Symmetry in Aesthetics (Enneads I.6)',
    sourceAnchor: 'Plotinus, Enneads I.6.1–3 ("On Beauty")',
    stem: 'In his famous opening treatise Enneads I.6 ("On Beauty"), how does Plotinus refute the standard Stoic/classical theory that beauty consists strictly in *good proportion and symmetry of parts* (symmetria)?',
    options: [
      'He argues ugly monster faces have superior mathematical symmetry compared to Greek statues.',
      'He accepts Stoic symmetry as the complete, exhaustive definition of both physical and moral beauty.',
      'He proves empirically that musical chords have zero mathematical ratios.',
      'He points out that simple non-composite things (pure sunlight, gold, lightning, single colors, and virtuous acts or theorems) are undeniably beautiful without having parts—proving beauty is *radiance of intelligible Form* shining through unified matter rather than mere spatial ratio.',
    ],
    correctIndex: 3,
    correctExplanation:
      'At Enneads I.6.1–2, Plotinus delivers a lethal counterexample cascade against Stoic *symmetria*: (1) if beauty required harmonious *parts*, then simple parts (pure light, a brilliant star, a single musical note, gold) could never be beautiful—yet they obviously are! (2) Even worse, an ugly vicious person can have symmetrical limbs, or a living face beat a symmetrical corpse! Thus Plotinus defines beauty metaphysically: *participation in intelligible Form* unifying scattered matter and sparking soul’s recognition.',
    teachingTakeaway:
      'Pure sunlight and noble character lack mechanical "parts" yet radiate beauty—so Plotinus defines beauty as luminous *Form* unifying matter, not dead geometric symmetry.',
    distractorAnalysis: {
      0: {
        trapName: 'Grotesque Paradox Error',
        whyTempting: 'Symmetrical things can still lack soul/vital beauty.',
        refutation: 'Plotinus never says monsters are more symmetrical; he points out a *live* face with slight asymmetry beats a lifeless symmetrical statue (VI.7.22)!',
      },
      1: {
        trapName: 'Stoic Endorsement Trap',
        whyTempting: 'Plotinus discusses symmetry in detail in I.6.1.',
        refutation: 'He recites the Stoic *symmetria* formula solely to refute its sufficiency at the very start of the treatise.',
      },
      2: {
        trapName: 'Anti-Pythagorean Overstatement',
        whyTempting: 'Rejecting symmetry sounds anti-mathematical.',
        refutation: 'Plotinus still honors proportion as *one manifestation* of Form in composites—merely denying it captures simple beauty and *intelligible* beauty.',
      },
    },
  },
  {
    id: 'west-q227',
    number: 227,
    tier: 'Advanced',
    subfield: 'medieval-scholasticism',
    topic: 'Aquinas on Truth (Adaequatio Rei et Intellectus)',
    sourceAnchor: 'Thomas Aquinas, Quaestiones Disputatae de Veritate q.1, a.1–2; ST Ia q.16',
    stem: 'In Aquinas’s famous definition of truth as "conformity of thing and intellect" (*adaequatio rei et intellectus*), what crucial asymmetry separates human knowledge from divine knowledge regarding *which measures which*?',
    options: [
      'Both human and divine intellects passively receive truth from brute pre-existing physical rocks.',
      'Natural things *measure* the human intellect (making human judgments true by conforming to reality), whereas the *divine* creative intellect *measures* natural things (making things "ontologically true" insofar as they imitate God’s artisan exemplars).',
      'Human minds freely invent reality arbitrarily while God passively learns facts after creation.',
      'Aquinas restricts truth strictly to spoken grammar, denying things themselves can be called "true" in any sense.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In De Veritate q.1 a.2 and ST Ia q.16 a.1, Aquinas reveals the double vector of *adaequatio*: just as a house sits *between* the architect’s blueprint and a visiting surveyor’s mind, natural things sit between God’s creative Mind and our receptive intellect. Things are *measured by* God’s practical art (hence *ontological truth*: real gold vs. fool’s gold imitates divine essence), whereas natural things *measure* our human speculative intellect!',
    teachingTakeaway:
      'Architect’s mind -> House -> Visitor’s mind: God’s intellect causes real things (*measured by* God); real things cause human knowledge (*measuring* us).',
    distractorAnalysis: {
      0: {
        trapName: 'Subordinating God to Creatures',
        whyTempting: 'Correspondence realism usually puts physical reality first.',
        refutation: 'Aquinas emphatically denies God learns passively from finite stones (ST Ia q.14 a.8: "God’s knowledge is the *cause* of things").',
      },
      2: {
        trapName: 'Kantian Copernican Anachronism',
        whyTempting: 'Kant later had human mind legislate rules to appearances.',
        refutation: 'Aquinas insists human theoretical reason is *measured by* independent natural objects, never dictating essences to them.',
      },
      3: {
        trapName: 'Modern Semantic Narrowing',
        whyTempting: 'Analytic logic limits truth exclusively to propositions/sentences.',
        refutation: 'Aquinas explicitly preserves *ontological truth* ("every being is true," *ens et verum convertuntur*) analogically grounded in conformity to divine Intellect.',
      },
    },
  },
  {
    id: 'west-q228',
    number: 228,
    tier: 'Advanced',
    subfield: 'early-modern',
    topic: 'Malebranche’s "Vision in God"',
    sourceAnchor: 'Nicolas Malebranche, The Search After Truth III.2.6; Dialogues on Metaphysics I–II',
    stem: 'Why does Nicolas Malebranche argue in The Search After Truth that human minds cannot produce or contain the universal geometric idea of a triangle inside themselves, and must instead behold "Intelligible Extension" directly *in God*?',
    options: [
      'Because geometric triangles are empirical ink marks perceived strictly by physical eyeballs.',
      'Because Malebranche denies human beings possess any conscious ideas of squares or circles.',
      'Because a finite created human soul cannot internally contain *infinite*, eternal, immutable mathematical truths (like infinite divisibility and infinitely many geometric shapes)—which belong strictly to God’s infinite Wisdom as the "place of spirits."',
      'Because Malebranche accepted Locke’s empirical *tabula rasa* derivation of mathematical concepts.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Search After Truth III.2.1–6, Malebranche exhaustively eliminates rival accounts of ideas (bodies can’t shoot invisible pictures; finite souls can’t create ideas ex nihilo; God didn’t create billions of spare innate stamps). Since geometric ideas (e.g., *Intelligible Extension*, encompassing every possible figure and infinite truth publicly shared by all minds at once) are infinite, necessary, and eternal, they can subsist *nowhere except in God’s own Reason*, illuminating all finite minds ("we see all things in God").',
    teachingTakeaway:
      'Your finite temporary skull can’t hold *infinite* geometry; so Malebranche plugs every mind directly into God’s infinite "Intelligible Extension."',
    distractorAnalysis: {
      0: {
        trapName: 'Empiricist Reduction',
        whyTempting: 'Diagrams use ink.',
        refutation: 'Malebranche insists no imperfect smudged ink triangle could ever ground infinite exact Euclidean necessity.',
      },
      1: {
        trapName: 'Skeptical Denial Error',
        whyTempting: 'Critics accused Malebranche of obscuring human agency.',
        refutation: 'Malebranche passionately affirms humans *genuinely perceive and prove* exact geometric ideas—precisely by participating in divine Reason.',
      },
      3: {
        trapName: 'Lockean Swap',
        whyTempting: 'Locke wrote an entire critique *Examination of Malebranche’s Opinion*!',
        refutation: 'Locke and Malebranche represent opposite poles on ideas: empirical abstraction vs. Platonic-Augustinian "Vision in God."',
      },
    },
  },
  {
    id: 'west-q229',
    number: 229,
    tier: 'Advanced',
    subfield: 'early-modern',
    topic: 'Leibniz vs. Occasionalism: The Two Clocks Analogy',
    sourceAnchor: 'Leibniz, New System of Nature (1695) & Postscript/Clarification (1696)',
    stem: 'In his famous "Two Clocks" analogy comparing three accounts of mind-body agreement (influx, occasionalism, pre-established harmony), why does Leibniz criticize Malebranche’s occasionalism as invoking a perpetual miracle (*deus ex machina*)?',
    options: [
      'Because occasionalism claims mechanical clocks never lose time even without divine assistance.',
      'Because making God continuously step in at every single thought and arm-movement like an unskillful clockmaker constantly nudging two clocks degrades divine Wisdom—whereas *pre-established harmony* builds two precision-crafted independent substances that agree naturally by their own internal laws.',
      'Because Leibniz defends physical Cartesian pineal-gland *influx* between two clocks.',
      'Because Leibniz agrees with Spinoza that clocks are actually one single extended substance.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his 1696 Postscript to *New System*, Leibniz illustrates three ways two clocks stay synchronized: (1) crude *influx* (a physical rod linking gears—impossible across immaterial mind and extended body); (2) *occasionalism* (an artisan constantly adjusting both dials manually at every tick—a perpetual *deus ex machina* robbing finite creatures of native active force!); (3) *pre-established harmony* (God’s supreme craftsmanship designs each windowless monad’s internal law from creation so mind and body track each other automatically without perpetual intervention).',
    teachingTakeaway:
      'Influx = impossible mechanical link. Occasionalism = perpetual divine micromanagement. Pre-established Harmony = flawless initial craftsmanship granting creatures genuine internal force.',
    distractorAnalysis: {
      0: {
        trapName: 'Autonomy Inversion',
        whyTempting: 'Harmony stresses lawfulness.',
        refutation: 'It is *pre-established harmony* (not occasionalism) that lets each clock keep perfect time by its own internal spring/law.',
      },
      2: {
        trapName: 'Influx Endorsement Error',
        whyTempting: 'Influx is one of the three clocks.',
        refutation: 'Leibniz agrees completely with Malebranche that Cartesian mind-body *influx* is wholly unintelligible across heterogeneous attributes.',
      },
      3: {
        trapName: 'Spinozist Collapse',
        whyTempting: 'One clock vs. two synchronized clocks.',
        refutation: 'Leibniz preserves *plurality* of infinitely many distinct individual substances (*monads*), opposing Spinoza’s one-substance monism.',
      },
    },
  },
  {
    id: 'west-q230',
    number: 230,
    tier: 'Advanced',
    subfield: 'early-modern',
    topic: 'Thomas Reid: Sensation vs. Perception (Smelling a Rose)',
    sourceAnchor: 'Thomas Reid, An Inquiry into the Human Mind II.2–9; Essays on the Intellectual Powers II.16',
    stem: 'Using the everyday example of smelling a rose, what sharp structural contrast does Thomas Reid draw between *sensation* and *perception* to dismantle Berkeley’s and Hume’s idealism?',
    options: [
      'Both sensation and perception are identical private inner mental ideas with zero external reference.',
      'Perception is merely a faint faded memory copy of a vivid sensory sensation.',
      'Sensation proves only God’s intellect causes rose-aromas without physical rose bushes existing.',
      '*Sensation* has no object distinct from the conscious feeling itself ("the pleasant feeling exists only while felt"), whereas *perception* immediately carries a distinct external object (a real chemical quality of the physical rose) paired with an irresistible natural belief in its external existence.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Inquiry II and Essays II.16, Reid pinpoints the fatal equivocation in Locke and Berkeley ("smell of a rose"): English uses one word for *both* (1) the pleasant olfactory feeling in a sentient mind (*sensation*, which indeed exists only while felt—no feeling exists unperceived!), and (2) the enduring external chemical power/quality *of* the rose (*perception*, accompanied by direct conception and belief without inferring through an inner picture-veil). Confusing sensation with perception spawned Berkeley’s "nothing exists unperceived."',
    teachingTakeaway:
      'Pain/smell-feeling (*sensation*) exists only in a mind; the pin’s sharpness or rose’s aroma-source (*perception*) points directly outward to external reality without inner proxy ideas.',
    distractorAnalysis: {
      0: {
        trapName: 'Humean Collapse',
        whyTempting: 'Hume blurred impressions and external objects.',
        refutation: 'Reid’s entire Common Sense philosophy rests on prizing apart *sensation* (no separate object) from *perception* (direct external object).',
      },
      1: {
        trapName: 'Impressions-vs-Ideas Confusion',
        whyTempting: 'Hume distinguished lively impressions from faint ideas.',
        refutation: 'That distinction is *Hume’s* intensity scale; Reid’s sensation/perception distinction is *intentionality* (feeling-only vs. external-object-directed).',
      },
      2: {
        trapName: 'Berkeleian Reduction',
        whyTempting: 'Reid respects Berkeley’s brilliance closely.',
        refutation: 'Reid uses rose-smell and pin-pricks specifically to *refute* Berkeley’s conflation of external physical qualities with felt sensations.',
      },
    },
  },
  {
    id: 'west-q231',
    number: 231,
    tier: 'Advanced',
    subfield: 'kant-german-idealism',
    topic: 'Kant’s Transcendental Deduction: Unity of Apperception',
    sourceAnchor: 'Kant, Critique of Pure Reason A95–130, B129–169',
    stem: 'What central argumentative role does the "Transcendental Unity of Apperception" play across both the A- and B-editions of Kant’s Transcendental Deduction of the Categories?',
    options: [
      'It proves empirically from introspective memory that every human soul survives physical death.',
      'It establishes that for manifold sensory representations to belong together to *one* unified self-consciousness ("be *my* representations"), they must be synthesized according to universal rule-governed *Categories*—so the conditions of self-consciousness simultaneously constitute objective experience.',
      'It restricts the Categories solely to empty formal logic detached from spatial and temporal intuition.',
      'It concedes Hume was right that causation is merely subjective habit without objective necessity.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the notoriously tough Transcendental Deduction (esp. B131–145), Kant reverses Hume: even to attribute scattered sensory impressions to *one* continuous consciousness ("The *I think* must be able to accompany all my representations"), the manifold cannot merely drift past like unlinked beads; it must be actively combined (*synthesis*) under the rule-structure of Judgment—which *are* the Categories (Substance, Causality, Community)! Hence Categories aren’t arbitrary mental lenses; they are preconditions of *any* unified coherent experience of an objective world.',
    teachingTakeaway:
      'No objective rule-bound world -> no unified "I think" tracking it! Apperception and Categorial objectivity stand or fall together.',
    distractorAnalysis: {
      0: {
        trapName: 'Paralogism Trap',
        whyTempting: 'Both talk about the "I think."',
        refutation: 'Kant explicitly warns (B157–158, B406) that *transcendental* apperception gives *zero* knowledge of an immortal soul-substance (that error is a Paralogism!).',
      },
      2: {
        trapName: 'Empty Formalism Misreading',
        whyTempting: 'Categories originate in logical forms of judgment.',
        refutation: 'The B-Deduction’s entire second half (§§24–26) proves Categories apply concretely *to all objects given in human space-time intuition*.',
      },
      3: {
        trapName: 'Humean Capitulation',
        whyTempting: 'Kant credits Hume with waking him.',
        refutation: 'The Transcendental Deduction is Kant’s rigorous *refutation* of Hume’s reduction of causal/substantial order to blind associative custom.',
      },
    },
  },
  {
    id: 'west-q232',
    number: 232,
    tier: 'Advanced',
    subfield: 'kant-german-idealism',
    topic: 'Fichte’s Anstoß (Check) and the Primacy of the Practical',
    sourceAnchor: 'J. G. Fichte, Foundation of the Entire Wissenschaftslehre (1794) §§4–5',
    stem: 'In Fichte’s 1794 Wissenschaftslehre, how does the concept of an "Anstoß" (check/impetus) preserve realistic constraint *without* reintroducing Kant’s unknowable thing-in-itself (Ding an sich)?',
    options: [
      'By claiming the infinite I literally invents physical mountains out of conscious arbitrary whim.',
      'By bringing back Descartes’s pineal gland and mechanical external corpuscles.',
      'By explaining objective limitation not as an alien external thing pushing a passive mind, but as an internal felt *resistance/check* encountered only by an already-active *practical striving* I—turning resistance into the spur for moral and cognitive self-overcoming.',
      'By declaring practical moral striving wholly illusory compared to passive theoretical contemplation.',
    ],
    correctIndex: 2,
    correctExplanation:
      'If the I is pure self-positing activity (*Tathandlung*), why does it feel constrained by a world of hard rocks and external duties (*Nicht-Ich*)? In §§4–5, Fichte resolves the tension via *practical primacy*: theoretical representation alone hits an impasse trying to explain what limits the I; only because the I *practically strives* outward into infinity does it register a limit (*Anstoß*, a check/bump like a bouncing ball hitting an obstacle). Unlike Kant’s external *Ding an sich*, the *Anstoß* exists *solely in relation to practical striving* as its boundary and moral calling.',
    teachingTakeaway:
      'A parked car feels no speed limit; only *forward practical striving* encounters the *Anstoß* (world-resistance), grounding reality inside agency without a ghostly *Ding an sich*.',
    distractorAnalysis: {
      0: {
        trapName: 'Subjective Solipsism Caricature',
        whyTempting: 'Critics (Schelling, Hegel) accused Fichte of swallowing nature inside the ego.',
        refutation: 'Fichte specifically introduced the irreducible *Anstoß* to insist the finite I *cannot* spin the world out of arbitrary subjective fancy.',
      },
      1: {
        trapName: 'Pre-Critical Mechanist Relapse',
        whyTempting: '*Anstoß* translates literally as "push/impulse."',
        refutation: 'Fichte explicitly rejects "Dogmatic" causal influx from matter into consciousness.',
      },
      3: {
        trapName: 'Theoretical Primacy Reversal',
        whyTempting: 'Part II of WL precedes Part III.',
        refutation: 'Fichte famously declares theoretical reason *impossible* without grounding it in *practical reason/striving* (Part III, §5).',
      },
    },
  },
  {
    id: 'west-q233',
    number: 233,
    tier: 'Advanced',
    subfield: 'kant-german-idealism',
    topic: 'Hegel’s Aufhebung (Dialectical Sublation)',
    sourceAnchor: 'Hegel, Science of Logic (Remark on "Aufheben"); Encyclopedia Logic §96',
    stem: 'Why does Hegel seize on the double/triple meaning of the ordinary German verb *aufheben* ("sublate") to capture how dialectical transitions move from lower categories to higher truth?',
    options: [
      'Because *aufheben* means simultaneously *to cancel/negate* one-sided isolation, *to preserve* its genuine essential core, and *to elevate* it into a richer higher unity—showing history and logic accumulate truth instead of merely discarding mistakes.',
      'Because *aufheben* means purely destructive annihilation leaving zero trace of earlier concepts.',
      'Because Hegel uses *aufheben* to prove Fichte, Schelling, and Kant contributed nothing true to philosophy.',
      'Because *aufheben* refers strictly to lifting heavy stones upward in empirical Newtonian mechanics.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a celebrated Remark in the Science of Logic (21.94–95), Hegel delights that German *aufheben* holds opposing senses ("to clear away / abolish" AND "to keep / preserve," plus "lift up"): a blossom refutes the bud, yet fruit refutes the blossom—not as barren destruction (*abstract negation*), but as *determinate negation* (*Aufhebung*) preserving earlier truths as integrated moments within a higher concrete totality.',
    teachingTakeaway:
      'Cancel + Preserve + Elevate = *Aufhebung*: Hegel’s dialectic never throws away earlier insights like trash; it digests and integrates them.',
    distractorAnalysis: {
      1: {
        trapName: 'Abstract Negation Trap',
        whyTempting: 'Pop summaries equate negation with mere refutation.',
        refutation: 'Hegel distinguishes *abstract* negation (leaving empty zero, like Skepticism) from dialectical *determinate* negation (*Aufhebung*, preserving content).',
      },
      2: {
        trapName: 'Anti-Historical Hubris',
        whyTempting: 'Hegel critiques Kant, Fichte, and Schelling sharply.',
        refutation: 'In *Lectures on the History of Philosophy*, Hegel honors prior philosophies precisely as sublated essential moments preserved inside modern Spirit.',
      },
      3: {
        trapName: 'Literal Mechanics Error',
        whyTempting: '"Heben" literally means "lift."',
        refutation: 'Hegel invokes the everyday German idiom deliberately as a *speculative philosophical term* for conceptual integration.',
      },
    },
  },
  {
    id: 'west-q234',
    number: 234,
    tier: 'Advanced',
    subfield: 'early-analytic',
    topic: 'Frege: Truth-Values as the Reference of Sentences',
    sourceAnchor: 'Gottlob Frege, "On Sense and Reference" ("Über Sinn und Bedeutung," 1892)',
    stem: 'In "On Sense and Reference," why does Frege shock readers by concluding that the *reference* (Bedeutung) of an entire true declarative sentence is the abstract object **The True** (and of any false sentence, **The False**), while its *sense* (Sinn) is a *Thought* (Gedanke)?',
    options: [
      'Because Frege believes all true sentences express literally identical subjective thoughts.',
      'Because Frege assumes sentences lack truth-values unless accompanied by visual sense-data.',
      'Because Frege treats "The True" as an arbitrary physical planet orbiting Jupiter.',
      'Because applying compositionality and Leibniz’s substitution law ("Morning Star" -> "Evening Star") changes the expressed *Thought/Sense*, yet leaves the sentence’s *truth-value* invariant—showing truth-value alone behaves as the sentence’s invariant referent (*Bedeutung*).',
    ],
    correctIndex: 3,
    correctExplanation:
      'In 1892, Frege notes that swapping co-referential names ("Morning Star is a planet" -> "Evening Star is a planet") changes the *Thought* (*Sinn*) because someone may believe one and doubt the other, yet cannot change the *Bedeutung* of the whole! What stays invariant across *all* co-referential swaps—and explains why we care whether `"Odysseus landed at Ithaca"` has reference at all once we ask if it’s true—is strictly the sentence’s truth-value (The True or The False).',
    teachingTakeaway:
      'Sense of a sentence = objective *Thought* (why two true equations can teach different things). Reference of a sentence = *Truth-Value* (what stays constant when swapping equal names).',
    distractorAnalysis: {
      0: {
        trapName: 'Sense-Reference Collapse',
        whyTempting: 'Equating reference across all true sentences feels counterintuitive.',
        refutation: 'Frege preserves distinct cognitive content via infinitely many distinct *Senses* (*Thoughts*), even though true sentences converge on *The True*.',
      },
      1: {
        trapName: 'Verificationist Anachronism',
        whyTempting: 'Logical positivists tied truth to sense verification.',
        refutation: 'Frege’s semantic realism assigns truth-values objectively regardless of human verification.',
      },
      2: {
        trapName: 'Physical Object Confusion',
        whyTempting: 'Frege calls The True and The False "objects" (*Gegenstände*).',
        refutation: 'For Frege, abstract logical objects (truth-values, numbers) are completely non-spatial, non-physical inhabitants of logic.',
      },
    },
  },
  {
    id: 'west-q235',
    number: 235,
    tier: 'Advanced',
    subfield: 'early-analytic',
    topic: 'Moore’s Paradox (Assertion vs. Belief)',
    sourceAnchor: 'G. E. Moore, "Russell’s Theory of Descriptions" (1944); Wittgenstein, PI Part II §x',
    stem: 'What pragmatic-semantic puzzle did G. E. Moore discover with sentences of the form "It is raining outside, *but I don’t believe it is raining*" ("Moore’s Paradox")?',
    options: [
      'The sentence is a formal logical contradiction (`p ∧ ¬p`) that can never possibly be true in reality.',
      'The proposition *could easily be true* (raining while I mistakenly doubt it), yet *asserting* it sincerely in the first-person present tense is absurd—because asserting `p` expresses/implies believing `p`, creating a pragmatic self-defeat rather than semantic falsehood.',
      'The sentence proves nobody can ever be mistaken about outdoor meteorology.',
      'The sentence violates Russell’s Theory of Descriptions due to an empty definite phrase.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Moore noted a striking asymmetry: "It is raining, though *he* doesn’t believe it" or "It was raining, though I *didn’t* believe it" are completely normal; only the 1st-person present *"p, and I don’t believe p"* feels absurd even though *logically consistent* (`Raining ∧ ¬Bel(I, Raining)` can easily happen whenever I’m indoors misinformed!). Its absurdity exposes a *pragmatic/normative* condition of assertion: sincerely asserting `p` expresses belief in `p`, colliding with explicitly denying you hold that belief.',
    teachingTakeaway:
      'Logically possible (`rain + my ignorance`) ≠ Assertible ("It’s raining and I don’t believe it"): Moore exposed the pragmatic norms governing assertion.',
    distractorAnalysis: {
      0: {
        trapName: 'Semantic Contradiction Confusion',
        whyTempting: 'Saying Moorean sentences sounds blatantly contradictory.',
        refutation: 'In third person ("It’s raining, though John doesn’t believe it"), the exact same state of affairs is plainly consistent and often true!',
      },
      2: {
        trapName: 'Infallibility Inversion',
        whyTempting: 'Epistemic privilege over one’s own beliefs appears here.',
        refutation: 'Moore’s example highlights *fallibility* about outer rain paired with self-contradiction in *speech-act commitment*.',
      },
      3: {
        trapName: 'Description-Puzzle Mix-Up',
        whyTempting: 'Moore wrote about Moore’s Paradox inside a volume on Russell.',
        refutation: '"It is raining" uses no non-denoting definite descriptions; the puzzle stems from first-person *assertion vs. belief*.',
      },
    },
  },
  {
    id: 'west-q236',
    number: 236,
    tier: 'Advanced',
    subfield: 'early-analytic',
    topic: 'Wittgenstein’s Tractatus: Logic as Tautology & Value Outside the World',
    sourceAnchor: 'Ludwig Wittgenstein, Tractatus Logico-Philosophicus 4.46–4.461, 6.1, 6.4–6.522',
    stem: 'Why does Wittgenstein’s Tractatus place both logical tautologies (`p ∨ ¬p`) and ethical/aesthetic imperatives *outside* the realm of factual contingent propositions ("the world of facts")—though for completely opposite reasons?',
    options: [
      'Because Wittgenstein thought logic and ethics are equally worthless subjective nonsense.',
      'Because tautologies depict empirical laboratory facts while ethics mirrors mathematical equations.',
      'Tautologies are *sinnlos* (sense-less / zero-content scaffolding true unconditionally for every possible world, saying nothing about how facts stand), whereas ethics is *transcendental* and higher ("in the world everything is as it is, so no value lies *in* facts"), capable only of *showing* itself.',
      'Because ethics reduces strictly to evolutionary sociology inside TLP 6.4.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Wittgenstein draws a razor-sharp line in TLP 4.461 vs. 6.41–6.421: genuine *bipolar* senseful propositions say how contingent reality goes if true and if false. Logical truths (`p ∨ ¬p`) are *sinnlos* (empty of factual content because they cancel out all truth-conditions, leaving no contingent state ruled out), whereas ethical/aesthetic values cannot be *accidental facts* in the world ("If there is any value that does have value, it must lie outside the whole sphere of what happens," 6.41)—hence ethics is *transcendental* and inexpressible in factual propositions.',
    teachingTakeaway:
      'Logic = *sinnlos* (scaffolding inside language, zero empirical content). Ethics = *higher/transcendental* (value stands outside contingent factual propositions).',
    distractorAnalysis: {
      0: {
        trapName: 'Logical Positivist Dismissal',
        whyTempting: 'Vienna Circle positivists praised TLP 6.54 and dismissed ethics as meaningless.',
        refutation: 'Wittgenstein wrote angrily to Ficker that the entire *point* of the Tractatus was *ethical*—keeping value untouched by crude factual positivism!',
      },
      1: {
        trapName: 'Fact-Value Collapse',
        whyTempting: 'TLP treats logic and math closely.',
        refutation: 'TLP 6.11 explicitly declares propositions of logic say *nothing* about empirical facts, and 6.41 explicitly exiles value from facts.',
      },
      3: {
        trapName: 'Naturalist Reduction',
        whyTempting: 'Psychology and biology study behavior empirically.',
        refutation: 'TLP 6.4312–6.52 explicitly dismisses scientific psychology and naturalism as missing the ethical/mystical entirely.',
      },
    },
  },

  // ================= SET V: EXPERT (Q237 - Q250) =================
  {
    id: 'west-q237',
    number: 237,
    tier: 'Expert',
    subfield: 'presocratics-eleatics',
    topic: 'Parmenides B8.38–41 on Mortal Naming',
    sourceAnchor: 'Parmenides, DK 28 B8.38–41, B19',
    stem: 'In Fragment B8.38–41, why does Parmenides dismiss "coming to be and perishing, being and not being, changing place and exchanging bright color" as *mere names* (onomata) laid down by mortals?',
    options: [
      'Because Parmenides accepted Heraclitean linguistic relativity where any word means its opposite.',
      'Because mortal naming presupposes *reference to non-being* (both coming-to-be and changing place/color require transitioning between *what-is* and *what-is-not*), whereas only *What-Is* satisfies genuine reference (*to eon*), making change-terms empty convention.',
      'Because Parmenides believed the Greek alphabet contained too few vowels to name colors.',
      'Because mortal words accurately describe true ontological becoming beneath motionless Being.',
    ],
    correctIndex: 1,
    correctExplanation:
      'At B8.38–41, Parmenides traces ordinary sensory vocabulary ("born and dying," "changing place," "altering bright color") back to mortals’ foundational linguistic delusion: believing words refer genuinely to shifting mixed being-and-not-being! Because true thought and speech must anchor solely in invariant What-Is (B8.34–38), mortal terms for genesis, locomotion, and color-alteration lack real ontological referents—they are mere conventional *names* (*onomata*, B19) lacking truth.',
    teachingTakeaway:
      'For Parmenides, naming "birth" or "red turning pale" relies on *not-being*; strip out not-being, and mortal physics turns into empty *names*.',
    distractorAnalysis: {
      0: {
        trapName: 'Heraclitean Relativism Swap',
        whyTempting: 'Heraclitus plays with opposite names ("bow/life").',
        refutation: 'Parmenides B6 sharply attacks "two-headed mortals" who blend being and non-being like Heraclitus.',
      },
      2: {
        trapName: 'Phonetic Trivialization',
        whyTempting: 'Textual fragments sometimes discuss letters.',
        refutation: 'Parmenides’s critique is strictly *metaphysical-semantic* (absence of reference for non-being), not alphabetic.',
      },
      3: {
        trapName: 'Nominal-Realist Reversal',
        whyTempting: 'Some interpret Doxa positively.',
        refutation: 'B8.38–41 explicitly calls mortal change-words bare names "believing them to be true"—contrasting them against real trustworthy What-Is.',
      },
    },
  },
  {
    id: 'west-q238',
    number: 238,
    tier: 'Expert',
    subfield: 'presocratics-eleatics',
    topic: 'Anaxagoras on Infinite Divisibility vs. Zeno’s Measure Paradox',
    sourceAnchor: 'Anaxagoras, DK 59 B3, B5, B6',
    stem: 'How does Anaxagoras’s famous Fragment B3 ("Nor of the small is there a smallest, but always a smaller—for what-is cannot cease to be") respond directly to Zeno’s Paradox of Plurality without halting at indivisible physical atoms?',
    options: [
      'He concedes Zeno proved physical magnitudes sum to infinite size unless cut at Democritean atoms.',
      'He restricts division strictly to four finite geometric steps matching Empedocles.',
      'He declares infinite subdivision reduces every stone completely into zero-magnitude nothingness.',
      'He turns Zeno’s "no limit to smallness" into an *anti-annihilation shield*: because nothing can be cut down to absolute nothing ("what-is cannot not be"), matter stays infinitely divisible as a continuous blend where even the tiniest part still contains every seed ("the great and small are equal in number").',
    ],
    correctIndex: 3,
    correctExplanation:
      'Likely replying directly to Zeno DK 29 B1–B3, Anaxagoras turns infinite divisibility on its head in DK 59 B3: Zeno argued cutting indefinitely must reach zero-size units or infinite sum. Anaxagoras denies division ever bottoms out at *zero* ("for it is impossible for what-is not to be" by cutting!) AND avoids infinite magnitude by never treating parts as detached pre-summed discrete bricks—both large and small portions share the exact same infinite richness of ingredients ("equal in multitude," B3, B6).',
    teachingTakeaway:
      'Zeno: cutting forever hits zero or blows up to infinity. Anaxagoras: cutting forever never reaches *zero* ("nothingness can’t be created by a knife!"), keeping continuous richness at every scale.',
    distractorAnalysis: {
      0: {
        trapName: 'Democritean Atomist Confusion',
        whyTempting: 'Both Anaxagoras and Democritus responded to Zeno.',
        refutation: 'Atomists stopped division at physical *a-toma* ("uncuttables"); Anaxagoras famously insisted *there is no smallest* (infinite divisibility!).',
      },
      1: {
        trapName: 'Empedoclean Four-Limit Trap',
        whyTempting: 'Empedocles posited four elementary roots.',
        refutation: 'Anaxagoras rejected Empedocles’s finite elemental floor ("hot, cold, bright, dark, bone, hair" are infinitely divisible and mutually intermixed).',
      },
      2: {
        trapName: 'Zero-Collapse Error',
        whyTempting: 'Zeno B1 argued infinite parts reach zero size.',
        refutation: 'Anaxagoras DK 59 B3 expressly invokes Parmenidean conservation ("what-is cannot cease to exist by cutting") to rule out reaching zero!',
      },
    },
  },
  {
    id: 'west-q239',
    number: 239,
    tier: 'Expert',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Parmenides: Anatomy of the Third Man Regress',
    sourceAnchor: 'Plato, Parmenides 132a–b; Gregory Vlastos (1954 analysis)',
    stem: 'Which exact pair of implicit assumptions alongside "One-Over-Many" must operate inside Parmenides’s famous "Third Man Argument" (132a–b) to force an infinite regress of Forms of Largeness?',
    options: [
      'Physical atomism and Epicurean random atomic swerve.',
      'Aristotelian potentiality and Stoic propositional lekta.',
      '**Self-Predication** (the Form of Largeness is *itself* large) AND **Non-Identity** (nothing is large by virtue of itself, so a set containing `x` and `F-ness` requires a *new* distinct Form `F2` over them both).',
      'Kantian Space-Time intuition and Berkeleyan esse est percipi.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Parmenides 132a–b (and later analyzed formally by Aristotle and Gregory Vlastos), "One-Over-Many" alone does NOT produce a regress! Regress ignites only when you combine: (1) *One-Over-Many* (many `F` things share an `F`-Form); (2) *Self-Predication* (`Largeness Itself` is *itself* large, lining up alongside big physical tables as one more large thing); and (3) *Non-Identity* (if `x` is large, `x` cannot be the *same* as the Form explaining its largeness)—generating `Largeness-2`, `Largeness-3`, *ad infinitum*.',
    teachingTakeaway:
      'Break *either* Self-Predication ("Beauty isn’t one pretty girl among others; it’s *what being beautiful is*") *or* Non-Identity, and the Third Man regress stops cold.',
    distractorAnalysis: {
      0: {
        trapName: 'Hellenistic Anachronism',
        whyTempting: 'Atoms explain composites.',
        refutation: 'Parmenides 132a predates Epicurus and concerns Platonic Forms.',
      },
      1: {
        trapName: 'Post-Platonic Apparatus Error',
        whyTempting: 'Aristotle himself coined the nickname "Third Man" (*tritos anthrōpos*).',
        refutation: 'The formal regress inside *Parmenides* 132a rests on Self-Predication and Non-Identity, not Stoic *lekta*.',
      },
      3: {
        trapName: 'Modern Idealist Intrusion',
        whyTempting: 'Berkeley and Kant appear in Western suites.',
        refutation: 'Totally anachronistic to Plato’s *Parmenides* regress.',
      },
    },
  },
  {
    id: 'west-q240',
    number: 240,
    tier: 'Expert',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Posterior Analytics II.8–10: Definition & Causal Middle Term',
    sourceAnchor: 'Aristotle, Posterior Analytics II.8–10, 93a1–94a19',
    stem: 'In Posterior Analytics II.8–10, how does Aristotle link asking "what is it?" (definition / *ti esti*) to causal scientific demonstration ("why is it?" / *dioti*) via examples like eclipse and thunder?',
    options: [
      'A real scientific definition does not merely state a nominal dictionary formula; it embeds the *explanatory causal middle term* of a syllogism (e.g., thunder = "noise in clouds *caused by quenching of fire*," lunar eclipse = "privation of light *by Earth’s screening*"), turning a causal demonstration into a rearranged real definition.',
      'Aristotle holds that scientific definitions must never cite causes, sticking solely to superficial sensory noises.',
      'Aristotle concludes demonstrations and definitions are permanently unrelated branches of rhetoric.',
      'Aristotle treats mathematical definitions as contingent inductive polls taken across Athenian citizens.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Resolving the paradox of whether definitions can be demonstrated (APo II.3–8), Aristotle distinguishes nominal accounts ("noise in the clouds") from real causal definitions ("quenching of fire in the clouds," II.10, 94a5). In a scientific syllogism—`Quenching of fire produces noise; Cloud contains quenching of fire; therefore Cloud emits thunder-noise`—the *middle term* (`quenching of fire`) simultaneously explains *why* thunder happens AND reveals *what* thunder essentially is ("a definition differing from a demonstration only in arrangement," 94a1–2).',
    teachingTakeaway:
      'Superficial label: "thunder = loud sky noise." Scientific Aristotelian definition: "thunder = sky noise *via fire-quenching*"—packing the causal *why* right inside the *what*.',
    distractorAnalysis: {
      1: {
        trapName: 'Nominal-Only Reduction',
        whyTempting: 'APo II.10 acknowledges "nominal" definitions of what a word signifies.',
        refutation: 'Aristotle explicitly separates mere *nominal* accounts from full *real scientific definitions* revealing the *aitia* (cause).',
      },
      2: {
        trapName: 'Rhetoric-Science Divorce',
        whyTempting: 'APo II.3–7 emphasizes definitions aren’t *proved* cleanly like ordinary theorems.',
        refutation: 'APo II.8–10 immediately pivots to show *how* demonstration *exhibits* causal real essence without circular proof.',
      },
      3: {
        trapName: 'Dialectical Endoxa Confusion',
        whyTempting: 'Aristotle’s *Topics* starts from reputable opinions (*endoxa*).',
        refutation: 'Unlike *Topics*, *Posterior Analytics* governs strict demonstrative science (*epistēmē*) grounded in necessary essential causes.',
      },
    },
  },
  {
    id: 'west-q241',
    number: 241,
    tier: 'Expert',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Stoic "Total Blending" (Krasis di’ Holōn)',
    sourceAnchor: 'Chrysippus (apud Alexander of Aphrodisias, De Mixtione 216–218; SVF II.473)',
    stem: 'Why did the Stoics defend the startling physical doctrine of "total blending" (*krasis di’ holōn*—that two bodies like a drop of wine and the entire Mediterranean Sea can mutually co-occupy the exact same spatial place while retaining their identities)?',
    options: [
      'Because Stoics denied bodies possess physical three-dimensional extension altogether.',
      'Because Stoics borrowed Epicurean empty void gaps inside water to hide wine molecules.',
      'Because Stoics believed Aristotle already proved two bodies easily occupy identical space simultaneously.',
      'Because Stoic physics recognizes *only bodies* as causal agents—so to explain how divine active *pneuma* (and human soul) pervades, shapes, and holds together every micro-part of passive matter *without* leaving empty gaps or dissolving, *pneuma* must interpenetrate matter *through and through*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Because Stoics reject incorporeal souls *and* void inside the cosmos, they face a physics dilemma: how can rational *pneuma* (God/World-Soul/human soul) permeate every corner of bone, flesh, and earth to unify them (*tonos*)? Mere side-by-side juxtaposition (*parathesis*, like mixed wheat and barley) leaves inert gaps, while destructive fusion (*synchysis*, like drugs) destroys the components! So Chrysippus defended *krasis di’ holōn*—mutual co-extension preserving each substance’s properties even when stretched thin ("a drop of wine blending through the sea").',
    teachingTakeaway:
      'Corporealism + Zero internal void + Cosmic providence = *krasis*: active *pneuma* must interpenetrate passive matter *everywhere at once* like wine permeating water.',
    distractorAnalysis: {
      0: {
        trapName: 'Immaterialist Inversion',
        whyTempting: 'Co-occupation sounds ghostly.',
        refutation: 'Stoics famously *defined* body precisely via three-dimensional extension plus resistance (*antitypia*, DL 7.135)!',
      },
      1: {
        trapName: 'Atomist-Void Interpolation',
        whyTempting: 'Aristotle and Epicurus explain mixing via tiny pores/void.',
        refutation: 'Stoics flatly denied *any* void inside the cosmos (only infinite extra-cosmic void), forcing *krasis* instead of pore-juxtaposition.',
      },
      2: {
        trapName: 'Aristotelian Alignment Myth',
        whyTempting: 'Aristotle analyzed mixture in *De Generatione* I.10.',
        refutation: 'Aristotle *explicitly denied* two actual bodies can occupy the exact same place simultaneously (*Physics* IV.1, 209a6); Alexander wrote *De Mixtione* to roast Chrysippus on Aristotelian grounds.',
      },
    },
  },
  {
    id: 'west-q242',
    number: 242,
    tier: 'Expert',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Plotinus’s Daring Thesis of the "Undescended Soul"',
    sourceAnchor: 'Plotinus, Enneads IV.8.8 ("On the Descent of the Soul into Bodies"), V.1.10',
    stem: 'In Enneads IV.8.8 ("against the opinion of others"), what audacious psychological-metaphysical doctrine did Plotinus champion that later Neoplatonists like Iamblichus and Proclus firmly rejected?',
    options: [
      'That human souls cease existing completely at physical birth and are recreated after death.',
      'That the highest summit of every human individual soul *never descends* completely into the sensory body—always remaining anchored above in the intelligible world of Nous, making mystical return an awakening to what we already eternally are.',
      'That only Roman emperors possess undescended rational souls while ordinary citizens lack Intellect.',
      'That bodily sensations are vastly superior guides to truth than contemplation of Nous.',
    ],
    correctIndex: 1,
    correctExplanation:
      'At Enneads IV.8.8, Plotinus knowingly breaks with Platonic consensus ("Even if I must dare to state my own view more clearly against the opinion of others... not all our soul descends; something of it remains always in the intelligible realm!"). Whereas Plotinus grounds unmediated philosophical enlightenment in this *undescended intellect*, Iamblichus and Proclus (*Elements of Theology* Prop. 211) argued that *every* partial soul descends wholly—hence souls need ritual *theurgy* and divine graces to re-ascend rather than pure self-recovery.',
    teachingTakeaway:
      'Plotinus: your soul’s summit never left heaven—turn inward to wake up. Proclus/Iamblichus: the whole soul fell—you need external sacred ritual (*theurgy*) to climb back.',
    distractorAnalysis: {
      0: {
        trapName: 'Mortalist Error',
        whyTempting: 'Some Hellenistic schools denied soul survival.',
        refutation: 'Plotinus defends radical *pre-existence and immortality* of soul in Enneads IV.7.',
      },
      2: {
        trapName: 'Gnostic Elitism Swap',
        whyTempting: 'Gnostics divided humans into "pneumatics" vs. "hylics."',
        refutation: 'Plotinus attacks Gnostic elitism in II.9 and grants an undescended intelligible core to *every* human soul.',
      },
      3: {
        trapName: 'Empiricist Inversion',
        whyTempting: 'Embodied life absorbs attention downward.',
        refutation: 'IV.8.8 explains we fail to *notice* the undescended part precisely because bodily distractions drown out its quiet activity.',
      },
    },
  },
  {
    id: 'west-q243',
    number: 243,
    tier: 'Expert',
    subfield: 'medieval-scholasticism',
    topic: 'Avicenna on "Horseness Is Simply Horseness" (Natura Absoluta)',
    sourceAnchor: 'Avicenna (Ibn Sīnā), Metaphysics of al-Shifāʾ V.1–2; Aquinas, De Ente et Essentia ch. 3',
    stem: 'What landmark metaphysical distinction does Avicenna introduce in Metaphysics V.1 with his celebrated formula "Horseness (*equinitas*) considered purely in itself is simply horseness—neither one nor many, neither existing in singulars nor universal in the mind"?',
    options: [
      'He proves horses are merely illusory mental concepts without biological existence outside thought.',
      'He claims Platonic Forms gallop physically through an ethereal heavenly pasture.',
      'He affirms Aristotle’s view that every essence is inherently universal *prior* to entering human minds.',
      'He separates an essence’s *intrinsic quiddity* ("whatness," containing only animal + horse-traits) from *accidental existential modes* (universality in intellect, numerical particularity in concrete horses)—laying the foundation for both Aquinas and Duns Scotus.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Resolving Porphyry’s Universals puzzle in *Ilāhiyyāt* V.1, Avicenna asks: Is "horseness" universal or particular? Neither! If universality belonged to the definition of horseness itself, then *one individual horse* couldn’t exist (since universality = shared by many); conversely if particularity belonged to its essence, there could be only *one* horse! Considered absolutely (*secundum se*), essence implies neither universality nor singularity nor existence—it acquires *particularity* in extra-mental individuals and *universality* strictly when abstracted in an intellect.',
    teachingTakeaway:
      '"Is *horseness* one or many?" Wrong question! *Horseness itself* is neutral; it *becomes* many in stables and *becomes* one universal concept in thought.',
    distractorAnalysis: {
      0: {
        trapName: 'Nominalist Misreading',
        whyTempting: 'Denying universality outside the mind sounds nominalistic.',
        refutation: 'Avicenna firmly grounds objective shared essences (*māhiyya*) in real horses; only the logical form *of universality* arises in the intellect.',
      },
      1: {
        trapName: 'Hyper-Platonic Parody',
        whyTempting: 'Calling essence "considered in itself" sounds like a separated Platonic Form.',
        refutation: 'Avicenna explicitly clarifies in V.1–2 that *equinitas* never floats around separately outside concrete horses or minds!',
      },
      2: {
        trapName: 'Realist-Essence Inversion',
        whyTempting: 'Medieval realists claimed universals exist *in re*.',
        refutation: 'Avicenna specifically argues *universality* as predicable of many is *not* part of extra-mental essence itself—inspiring Aquinas’s *De Ente* ch. 3 and Scotus’s *natura communis*.',
      },
    },
  },
  {
    id: 'west-q244',
    number: 244,
    tier: 'Expert',
    subfield: 'medieval-scholasticism',
    topic: 'Averroes’s Rebuttal to Al-Ghazālī on Causal Natures',
    sourceAnchor: 'Averroes (Ibn Rushd), Tahāfut al-Tahāfut (Incoherence of the Incoherence), 17th Discussion',
    stem: 'In his famous counter-polemic *Tahāfut al-Tahāfut* (17th Discussion), what devastating *epistemic and semantic* consequence does Averroes argue follows if Al-Ghazālī denies genuine causal powers (*quwā*) inside created things like fire and water?',
    options: [
      'Averroes concedes Al-Ghazālī proved fire has zero natural capacity to burn dry cotton.',
      'Averroes argues denying causal powers allows every human language to communicate even more precisely.',
      'Because every thing’s essence/definition (*māhiyya*) and very name ("fire," "knife," "eye") is constituted by its characteristic specific *act* (burning, cutting, seeing)—stripping natures of real causal powers collapses *all distinct essences and intelligible science* into indistinguishable "nothingness" (*khilāf al-ʿaql*).',
      'Averroes claims Al-Ghazālī rejected God’s existence completely in the 17th Discussion.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Responding directly to Al-Ghazālī’s occasionalism ("cotton could burn beside ice or stay untouched inside roaring fire"), Averroes counters in *Tahāfut al-Tahāfut* 17th Discussion: "Logic implies the existence of causes and effects, and knowledge of these effects can only be rendered perfect through knowledge of their causes. Denial of cause implies the denial of knowledge, and denial of knowledge implies that nothing in this world can be really known." If "fire" need not heat or burn, "fire" ceases to have *any* determinate essence or stable meaning at all!',
    teachingTakeaway:
      'No distinct causal powers = no distinct essences = no scientific definitions: Averroes argues fire *isn’t* fire without its native power to burn.',
    distractorAnalysis: {
      0: {
        trapName: 'Occasionalist Capitulation',
        whyTempting: 'Averroes respects divine omnipotence on miracles outside philosophical dispute.',
        refutation: 'Averroes fiercely rejects occasionalism as philosophical sophistry (*safsaṭa*) that destroys both science and theology.',
      },
      1: {
        trapName: 'Semantic Preservation Myth',
        whyTempting: 'Al-Ghazālī kept ordinary empirical words via divine *habit* (*ʿāda*).',
        refutation: 'Averroes famously mocks "divine habit" as an empty word-mask ("habit" belongs to animate agents, not God or fire!) that undermines real definitions.',
      },
      3: {
        trapName: 'Atheism Strawman',
        whyTempting: 'Sharp polemics exaggerate charges.',
        refutation: 'Averroes knows Al-Ghazālī maximizes God’s exclusive causal agency; Averroes’s point is that erasing secondary causes leaves God ruling a pointless chaotic void without wisdom.',
      },
    },
  },
  {
    id: 'west-q245',
    number: 245,
    tier: 'Expert',
    subfield: 'medieval-scholasticism',
    topic: 'William of Ockham on Future Contingents & Foreknowledge',
    sourceAnchor: 'William of Ockham, Tractatus de Praedestinatione et de Praescientia Dei, qq.1–2',
    stem: 'In his *Treatise on Predestination and God’s Foreknowledge*, why does William of Ockham reject Duns Scotus’s explanation (that God knows future free acts via God’s own eternal predetermining will-decrees)—and what alternative does Ockham settle upon?',
    options: [
      'Ockham accepts Aristotle’s "Sea Battle" denial that future-contingent propositions possess any truth-value today.',
      'Ockham argues Scotus’s view destroys genuine human creaturely liberty by making God decide our sins first; instead Ockham holds future-contingent claims *are* determinately true or false, yet denies *any* human explanation can trace *how* God infallibly intuits them without necessitating human choice.',
      'Ockham denies God knows contingent human choices until humans actually execute them in time.',
      'Ockham retreats to Boethius’s view that God exists inside ordinary physical successive time.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *De Praedestinatione* qq.1–2, Ockham examines both Aquinas (timeless divine presence) and Scotus (God knows future contingents by inspecting His own free *will-decrees* determining what creatures will do). Ockham objects sharply: if God’s decree settles what Peter chooses before Peter chooses, human freedom collapses! Keeping strict bivalence ("either Peter will sin or he won’t") alongside real contingency ("it could be false, and then God wouldn’t have known it as true"—*Ockhamism*!), Ockham modestly admits we cannot grasp *how* infinite divine cognition infallibly knows uncoerced future truths.',
    teachingTakeaway:
      'Ockhamism: future free acts *do* have truth-values today, and God infallibly knows them—yet our future choice *counterfactually explains* what God knows, not divine decrees forcing our choice.',
    distractorAnalysis: {
      0: {
        trapName: 'Three-Valued/Truth-Gap Attribution',
        whyTempting: 'Aristotle’s Sea Battle famously floats truth-value indeterminacy.',
        refutation: 'While Peter Aureol adopted truth-gaps, Ockham (under Christian orthodoxy) firmly upheld bivalent truth for future contingents (*veritas determinata*) without fatalist necessity.',
      },
      2: {
        trapName: 'Open-Theism Retrojection',
        whyTempting: 'Saving creaturely freedom often tempts limiting omniscience.',
        refutation: 'Ockham explicitly affirms complete, infallible divine foreknowledge of *every* future contingent act.',
      },
      3: {
        trapName: 'Temporalized Boethius Error',
        whyTempting: 'Ockham criticized Boethius’s *tota simul* metaphor on how finite temporal things can be *present* to eternity.',
        refutation: 'Neither Boethius nor Ockham ever placed God inside physical sequential time; both affirmed God’s timeless eternal nature.',
      },
    },
  },
  {
    id: 'west-q246',
    number: 246,
    tier: 'Expert',
    subfield: 'early-modern',
    topic: 'Leibniz’s Infinite Analysis of Contingent Truths',
    sourceAnchor: 'Leibniz, Discourse on Metaphysics §§8, 13; On Contingency (1686); Monadology §§36–37',
    stem: 'If every true predicate ("crossed the Rubicon in 49 BCE") is already eternally contained inside Julius Caesar’s *Complete Individual Concept* (Discourse §8), how does Leibniz avoid turning "Caesar crossed the Rubicon" into a *logically necessary* truth like `2 + 2 = 4`?',
    options: [
      'He concedes contingent truths fail to have predicates inside their subjects.',
      'He declares Caesar possessed an uncaused Epicurean swerve outside God’s intellect.',
      'He admits Spinozistic necessitarianism is strictly true and contingency is merely human ignorance.',
      'By modeling contingent vs. necessary truths on *irrational vs. rational numbers*: necessary truths resolve to identities in *finite* logical steps, whereas contingent truths require an *infinite analysis* of the entire best cosmic series—grasped infallibly by God’s vision, never finitely reducible to contradiction.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *On Contingency* and *On Freedom* (c. 1686–1689), Leibniz deploys his brilliant mathematical analogy: just as rational fractions terminate cleanly while incommensurable ratios (`√2` or `π`) continue infinitely without ever equaling a finite fraction, necessary propositions reduce to `A = A` in *finite* proof steps—whereas any historical truth ("Caesar crossed the Rubicon") involves the infinitely interconnected best possible world chosen by God’s wisdom! Its opposite (`Caesar didn’t cross`) remains *logically non-contradictory* even though excluded by the complete world-plan.',
    teachingTakeaway:
      'Necessary truth = finite algebraic reduction to identity (`A = A`). Contingent truth = *infinite* holistic analysis anchored in God’s free choice of the Best.',
    distractorAnalysis: {
      0: {
        trapName: 'Predicate-Containment Abandonment',
        whyTempting: 'Giving up containment would easily save contingency.',
        refutation: 'Leibniz insists in Discourse §8 and Arnauld letters that *praedicatum inest subjecto* holds for **all** true propositions universally ("nothing happens without a reason").',
      },
      1: {
        trapName: 'Libertarian Indifference Swap',
        whyTempting: 'Arnauld accused Leibniz of destroying Caesar’s freedom.',
        refutation: 'Leibniz consistently mocks uncaused "indifference of equilibrium" as violating PSR.',
      },
      2: {
        trapName: 'Spinozist Collapse Myth',
        whyTempting: 'Russell famously argued Leibniz’s infinite-analysis escape fails secretly back into Spinoza.',
        refutation: 'Whatever critics think, Leibniz *explicitly rejected* Spinozistic necessitarianism and invented infinite analysis precisely to ground real contingency.',
      },
    },
  },
  {
    id: 'west-q247',
    number: 247,
    tier: 'Expert',
    subfield: 'early-modern',
    topic: 'Hume on Necessary Connection: Will vs. Billiard Balls',
    sourceAnchor: 'David Hume, Enquiry Concerning Human Understanding VII.1–2; Treatise I.3.14',
    stem: 'In Section VII of the Enquiry, why does David Hume reject Locke’s suggestion that we discover an inner impression of *causal power / necessary connection* directly inside voluntary bodily movement ("I will my arm to rise, and it obeys")?',
    options: [
      'Because introspection reveals *no* intelligible secret link between a mental volition and muscle contraction—we know *that* arm follows will only by constant empirical habit (never why volition moves my arm yet cannot move my liver or a paralyzed limb)—so the impression of necessity arises solely from *customary mental transition* after repeated conjunction.',
      'Because Hume denies human beings ever experience inner conscious volitions.',
      'Because Hume adopts Malebranche’s positive theological proof that God directly lifts human arms.',
      'Because Newtonian physics proved muscles move solely by immaterial Cartesian souls.',
    ],
    correctIndex: 0,
    correctExplanation:
      'After proving outward billiard-ball collisions show only sequence without inner power, Hume confronts Locke’s strongest countermove (Enquiry VII.1): surely we *feel* power directly when our own mind commands our arm or raises an idea? Hume destroys this in three blows: (1) mind-body union is the deepest mystery in nature—how can immaterial thought move heavy flesh? (2) Why can we command tongue and fingers yet not heart or liver? We only know by *experience*! (3) Anatomy shows volition first triggers obscure animal spirits/nerves we aren’t even aware of! Thus "power/necessary connection" comes *solely* from the felt customary transition of imagination in VII.2.',
    teachingTakeaway:
      'You don’t perceive *how* your thought lifts your fingers any more than how one billiard ball moves another—volition only looks familiar through repeated habit.',
    distractorAnalysis: {
      1: {
        trapName: 'Behaviorist Denial',
        whyTempting: 'Hume critiques volition-as-power.',
        refutation: 'Hume fully acknowledges conscious volitions as real mental impressions; he denies only that we perceive a *necessary causal tie* inside them.',
      },
      2: {
        trapName: 'Malebranchean Endorsement Trap',
        whyTempting: 'Hume immediately cites Malebranche’s occasionalist critique of finite power in VII.1!',
        refutation: 'Hume explicitly *rejects* Malebranche’s leap to divine occasionalism ("we are got into fairy land," VII.1) as equally lacking empirical impression of power!',
      },
      3: {
        trapName: 'Cartesian Physiology Error',
        whyTempting: 'Hume mentions "animal spirits" and nerves.',
        refutation: 'Hume cites hidden nerves and animal spirits specifically to prove our conscious will knows *nothing* of the intermediate mechanism!',
      },
    },
  },
  {
    id: 'west-q248',
    number: 248,
    tier: 'Expert',
    subfield: 'kant-german-idealism',
    topic: 'Kant’s Amphiboly Against Leibniz’s Identity of Indiscernibles',
    sourceAnchor: 'Kant, Critique of Pure Reason A263–264/B319–320 ("Amphiboly of Concepts of Reflection")',
    stem: 'In the "Amphiboly of Concepts of Reflection," how does Kant refute Leibniz’s Principle of the Identity of Indiscernibles using the simple example of *two identical drops of water*?',
    options: [
      'By claiming chemistry proves no two water drops can ever share identical molecular composition.',
      'By asserting Leibniz’s Identity of Indiscernibles holds strictly in empirical space while failing for pure concepts.',
      'By diagnosing Leibniz’s error as *intellectualizing appearances*: while two *concepts* sharing all predicates are identical, two *phenomenal* drops of water with identical intrinsic concepts remain genuinely numerically distinct solely by occupying **different locations in Space** (pure sensible intuition).',
      'By returning to Locke’s unperceived material substratum as the hidden individuator.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In the Amphiboly (A263–264/B319–320, also echoing his 1768 *Incongruent Counterparts* left-vs.-right hand argument), Kant charges Leibniz with *amphiboly*: confusing *pure concepts of understanding* with *sensible appearances*. If you reduce reality to conceptual predicates (monads lacking real space), two drops sharing all inner predicates collapse into one! But because *Sensibility* (Space and Time) is an irreducible non-conceptual source of knowledge, distinct spatial positions ("here vs. there") suffice to individuate two qualitatively identical drops!',
    teachingTakeaway:
      'Two identical water drops don’t differ *conceptually*—they differ *spatially*! Kant breaks Leibniz’s logicism by proving Space isn’t reducible to concepts.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Imperfection Dodge',
        whyTempting: 'Leibniz famously challenged court ladies to find two identical leaves (none matched under magnification!).',
        refutation: 'Kant answers with an *a priori transcendental* counterexample: even if two drops *were* completely identical internally, spatial location still individuates them!',
      },
      1: {
        trapName: 'Domain Reversal',
        whyTempting: 'Kant splits phenomena and noumena.',
        refutation: 'Kant explicitly says Leibniz’s principle holds *if* things are considered purely conceptually by Understanding (*noumena* conceptually), yet *fails* for appearances in *Space*!',
      },
      3: {
        trapName: 'Lockean Substratum Trap',
        whyTempting: 'Locke used unknown substratum to ground properties.',
        refutation: 'Kant’s individuator in A264/B320 is specifically pure intuition of *Space* (difference of outer places), not Lockean unknowable matter.',
      },
    },
  },
  {
    id: 'west-q249',
    number: 249,
    tier: 'Expert',
    subfield: 'kant-german-idealism',
    topic: 'Hegel’s Phenomenology: "The Spirit is a Bone" (Observing Reason)',
    sourceAnchor: 'Hegel, Phenomenology of Spirit §§340–346',
    stem: 'What philosophical climax does Hegel stage with the deliberately grotesque judgment of 19th-century phrenology—"The being of Spirit is a bone" (*Das Sein des Geistes ist ein Knochen*)—at the end of "Observing Reason"?',
    options: [
      'Hegel endorses Gall’s craniology as the supreme empirical science of human consciousness.',
      'It is an ironic *reductio ad absurdum* exposing crude reductive materialism ("reducing free self-consciousness to bumps on an inert skull"), yet simultaneously functioning as an unconscious "infinite judgment" forcing Reason past passive natural observation into *active self-realizing Spirit*.',
      'Hegel uses phrenology to prove human souls lack any physical embodiment in brains or skulls.',
      'Hegel recommends dissecting philosophers’ skulls after death to test Kant’s Categories.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Closing "Observing Reason" (§§340–346), Hegel skewers Gall’s phrenology: trying to read moral/intellectual freedom directly off dead cranial bumps reduces self-determining Spirit to an inert skull-bone—an "infinite judgment" pairing absolute opposites! Just as earlier the "Inverted World" collapsed external Supersensible Laws into Self-Consciousness, this crass "Spirit is a bone" shock shatters passive scientific observation of mind-as-object, propelling Reason forward into *Actualization of Rational Self-Consciousness through its own Activity* (Faust, Virtue, and Social Ethicality).',
    teachingTakeaway:
      '"Spirit is a bone" = Hegel’s deadpan satire of crude neuro-reductionism: treating free agency like an inert skull-bump blows up passive Reason and launches active Spirit.',
    distractorAnalysis: {
      0: {
        trapName: 'Phrenology Endorsement Myth',
        whyTempting: 'Hegel spends 30 pages dissecting physiognomy and phrenology.',
        refutation: 'Hegel ruthlessly mocks phrenology ("skull-feeling") as the absurd rock-bottom of *Observing Reason* (§344: equating highest mind with dead caput mortuum).',
      },
      2: {
        trapName: 'Anti-Embodiment Overstatement',
        whyTempting: 'Rejecting "Spirit is a skull-bump" sounds dualistic.',
        refutation: 'Hegel affirms genuine *bodily expression* in action, speech, and hands—what he rejects is reducing free *action* to passive static *bone-shapes*.',
      },
      3: {
        trapName: 'Empirical Cranial Science Error',
        whyTempting: 'Brain localization rose alongside phrenology.',
        refutation: 'Hegel explicitly contrasts living meaningful human *deeds* against searching for moral destiny in inert cranial osteology.',
      },
    },
  },
  {
    id: 'west-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'early-analytic',
    topic: 'Wittgenstein’s Beetle in a Box (PI §293)',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations §§293–304',
    stem: 'In Wittgenstein’s celebrated "Beetle in a Box" parable (Philosophical Investigations §293), why does the supposed private inner object "cancel out, whatever it is" when explaining how ordinary sensation words like "pain" carry public meaning?',
    options: [
      'Because Wittgenstein proves behavioristically that humans never actually feel subjective pain sensations.',
      'Because everyone secretly looks inside other people’s boxes through telepathic brain scans.',
      'Because insects cannot feel biological pain according to Tractatus Logico-Philosophicus.',
      'Because if every speaker’s word "beetle" only got meaning by pointing inside a private sealed box nobody else can ever inspect, the box’s contents could constantly change, differ across people, or even be *empty*—proving *inner private objects cannot function as the semantic currency* of shared pain-talk.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In PI §293, Wittgenstein runs an unforgettable *reductio* of the Cartesian/Lockean "object-and-designation" model of sensations: suppose each person owns a box nobody else can look inside, and calls whatever sits inside "beetle." Could "beetle" still play a shared public language role? Yes—*only* if the private inner item itself drops out of account as irrelevant ("it divides through," even if a box is empty!). Hence pain *isn’t* a nothing (§304: "It is not a *something*, but not a *nothing* either!"); what we must reject is the *grammar* that construes pain-words on the model of naming private museum beetles.',
    teachingTakeaway:
      'Pain isn’t "nothing" (anti-behaviorism!), yet its public meaning cannot come from pointing at an unshareable private object inside a locked box—the private beetle drops out of semantic calculation.',
    distractorAnalysis: {
      0: {
        trapName: 'Crude Behaviorism Trap',
        whyTempting: 'Dropping the private object sounds like denying felt pain.',
        refutation: 'Wittgenstein *expressly* rejects behaviorism right afterward in §§304–308 ("Are you not really a behaviorist in disguise?" — refusing to deny real pain, rejecting only the *private-object-naming grammar*).',
      },
      1: {
        trapName: 'Telepathic Inspection Error',
        whyTempting: 'Neuroscience peeks inside brains.',
        refutation: 'By hypothesis in §293, "no one can ever look into anyone else’s box"—and public English pain-talk worked millennia before fMRI anyway!',
      },
      2: {
        trapName: 'Literal Entomology Distractor',
        whyTempting: 'Beetles are insects.',
        refutation: '"Beetle" is strictly an epistemological/semantic thought-experiment for private inner mental items like sensations or colors.',
      },
    },
  },
];

