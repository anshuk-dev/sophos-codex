import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  // ================= SET II: BASIC (Q51 - Q60) =================
  {
    id: 'west-q51',
    number: 51,
    tier: 'Basic',
    subfield: 'presocratics-eleatics',
    topic: 'Milesian Archai: Anaximenes’s Aer',
    sourceAnchor: 'Anaximenes, DK 13 A5, B2',
    stem: 'How did Anaximenes of Miletus improve upon Thales’s and Anaximander’s accounts of the cosmic archē by proposing air (aēr)?',
    options: [
      'He declared air to be completely static and unchangeable, anticipating Parmenides.',
      'He specified a concrete quantitative mechanism—rarefaction and condensation—to explain how one determinate substance transforms into fire, wind, cloud, water, earth, and stone.',
      'He argued that air is purely immaterial mind (nous) existing outside physical space.',
      'He posited four eternal elements—earth, water, air, and fire—instead of a single root principle.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Anaximenes retained a determinate observable archē (like Thales’s water) while giving a testable physical mechanism for qualitative change: rarefaction heats air into fire, and successive condensation turns it into wind, cloud, water, earth, and stone (DK 13 A5).',
    teachingTakeaway:
      'Anaximenes turns Milesian monism into quantitative physics: density changes (rarefaction/condensation) generate qualitative variety.',
    distractorAnalysis: {
      0: {
        trapName: 'Eleatic Retrojection',
        whyTempting: 'Both Milesians and Eleatics are lumped under "early Greek monism."',
        refutation: 'Anaximenes’s aēr is perpetually in motion and constantly transforming; static Being belongs to Parmenides.',
      },
      2: {
        trapName: 'Anaxagorean Confusion',
        whyTempting: 'Anaximenes compares cosmic aēr to the breath-soul (psychē) that holds us together (B2).',
        refutation: 'Breath-air for Anaximenes remains bodily and material, whereas Anaxagoras separates unmixed Nous much later.',
      },
      3: {
        trapName: 'Pluralist Anachronism',
        whyTempting: 'Classical physics famously uses four elements.',
        refutation: 'Four-element pluralism was invented after Parmenides by Empedocles, not by Milesian material monists.',
      },
    },
  },
  {
    id: 'west-q52',
    number: 52,
    tier: 'Basic',
    subfield: 'presocratics-eleatics',
    topic: 'Pythagorean Number and Harmonia',
    sourceAnchor: 'Philolaus, DK 44 B1–B6; Aristotle, Metaphysics A.5',
    stem: 'What foundational shift in explanatory method do the Pythagoreans (and Philolaus) introduce compared to the Ionian material monists?',
    options: [
      'They reject sensory geometry and declare all mathematical proportions illusory.',
      'They claim the cosmos originates randomly from atomic collisions in infinite void.',
      'They locate the intelligible essence of things not in a base material stuff, but in formal numerical ratios, limit (peras), and harmonia.',
      'They replace cosmological inquiry exclusively with civic rhetoric and legal convention.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Discovering that musical intervals (octave 2:1, fifth 3:2, fourth 4:3) depend on exact whole-number ratios, Pythagoreans shifted focus from "what stuff is it made of?" to "what formal structure, limit (peras), and proportion (harmonia) orders it?" (Philolaus DK 44 B1, B6).',
    teachingTakeaway:
      'Ionians ask "what stuff?"; Pythagoreans ask "what structural ratio?"—the birthplace of mathematical form.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Mathematical Inversion',
        whyTempting: 'Some later skeptics doubted geometry.',
        refutation: 'Pythagoreans revered mathematical structure as the very key to cosmic intelligibility.',
      },
      1: {
        trapName: 'Atomist Swap',
        whyTempting: 'Democritean atoms also invoke geometric shape.',
        refutation: 'Random void-collisions belong to Leucippus and Democritus, whereas Pythagoreans stress purposeful cosmic harmonia.',
      },
      3: {
        trapName: 'Sophistic Confusion',
        whyTempting: 'The shift to civic rhetoric happened in 5th-century Athens.',
        refutation: 'Sophists like Gorgias and Protagoras—not Pythagoreans—turned away from cosmology toward nomos and rhetoric.',
      },
    },
  },
  {
    id: 'west-q53',
    number: 53,
    tier: 'Basic',
    subfield: 'plato-aristotle',
    topic: 'Socratic Elenchus and Aporia',
    sourceAnchor: 'Plato, Euthyphro 11b–e; Apology 21b–23b',
    stem: 'In Plato’s early Socratic dialogues, what positive philosophical purpose does ending in aporia (perplexity) after an elenchus serve?',
    options: [
      'It clears away false conceit of knowledge (double ignorance), motivating genuine cooperative inquiry toward universal definitions.',
      'It proves that moral terms like piety and courage have no objective meaning whatsoever.',
      'It demonstrates that sense perception is superior to logical cross-examination.',
      'It reveals secret Pythagorean number theorems hidden beneath ordinary Greek grammar.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Socratic refutation (elenchus) exposes contradictions within an interlocutor’s beliefs, curing the illusion of knowing what one does not know (Apology 21d) and turning the soul from unexamined opinion toward seeking universal definitions (e.g., Euthyphro 6d–e).',
    teachingTakeaway:
      'Socratic aporia is diagnostic purgation, not nihilistic despair: humility is the doorway to logos.',
    distractorAnalysis: {
      1: {
        trapName: 'Sophistic Relativism Trap',
        whyTempting: 'Repeated failure to define a virtue can look like semantic nihilism.',
        refutation: 'Socrates insists throughout the early dialogues that virtue is real and objective even when interlocutors fail to articulate its essence.',
      },
      2: {
        trapName: 'Empiricist Misreading',
        whyTempting: 'Socrates frequently cites craftsmen and everyday examples.',
        refutation: 'He uses craft analogies to seek intelligible accounts (logoi), never to elevate raw sense perception over reason.',
      },
      3: {
        trapName: 'Neoplatonic Esotericism',
        whyTempting: 'Later Platonists read Pythagorean number symbolism into Plato.',
        refutation: 'Early aporetic dialogues focus on ethical definitions through cross-examination, not hidden arithmetic doctrines.',
      },
    },
  },
  {
    id: 'west-q54',
    number: 54,
    tier: 'Basic',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Tripartite Soul',
    sourceAnchor: 'Plato, Republic IV, 435c–444e',
    stem: 'In Republic Book IV, how does Plato establish that the human soul has three distinct parts (reason, spirit, and appetite)?',
    options: [
      'By dissecting human brains and tracing three separate nerve pathways from the heart.',
      'By appealing to Homer’s authority on the three Greek gods of the underworld.',
      'By arguing that each sense organ corresponds to one of three moral virtues.',
      'By applying the Principle of Non-Contradiction to cases of internal psychic conflict, such as feeling thirsty while simultaneously forbidding oneself to drink.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Plato argues (436b–439e) that the same thing cannot do or undergo opposites in the same respect at the same time; hence when appetite urges drinking and reason restrains it (or Leontius’s spirit rebukes his eye-appetite), distinct psychic principles must be at work.',
    teachingTakeaway:
      'Internal conflict is Plato’s evidence for psychic complexity: one unified simple part cannot pull toward and away from X at once.',
    distractorAnalysis: {
      0: {
        trapName: 'Galenic Anachronism',
        whyTempting: 'Later antiquity (Galen) mapped Plato’s tripartite soul onto brain, heart, and liver physiology.',
        refutation: 'In Republic IV, Plato argues strictly from psychic opposition and behavioral phenomena, not anatomical dissection.',
      },
      1: {
        trapName: 'Poetic Authority Trap',
        whyTempting: 'Socrates quotes Homer’s Odysseus rebuking his heart at 441b.',
        refutation: 'Homer is cited only as illustrative confirmation after the Principle of Opposites has already grounded the partition.',
      },
      2: {
        trapName: 'Sensory Faculty Confusion',
        whyTempting: 'Aristotle later catalogs sensory faculties in De Anima.',
        refutation: 'Reason (logistikon), spirit (thumoeides), and appetite (epithumētikon) are motivational-cognitive sources, not sense organs.',
      },
    },
  },
  {
    id: 'west-q55',
    number: 55,
    tier: 'Basic',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Epicurus’s Tetrapharmakos and Hedonism',
    sourceAnchor: 'Epicurus, Letter to Menoeceus 127–132; Principal Doctrines 1–4',
    stem: 'What does Epicurus identify as the highest good (telos) of human life, distinguishing his philosophy from extravagant sensual indulgence?',
    options: [
      'Political fame and civic honors achieved through military conquest.',
      'Katastematic (static) pleasure consisting in freedom from bodily pain (aponia) and tranquility of soul (ataraxia).',
      'Maximizing intense kinetic luxuries regardless of future painful consequences.',
      'Complete suppression of all emotions through strict devotion to Stoic fate.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his Letter to Menoeceus (131–132), Epicurus explicitly denies that he preaches the pleasures of prodigals; the pinnacle of pleasure is simply the absence of bodily pain (aponia) and mental disturbance (ataraxia), secured by sober prudence and simple living.',
    teachingTakeaway:
      'Epicurean "pleasure" is subtraction of pain and anxiety, not multiplication of luxury.',
    distractorAnalysis: {
      0: {
        trapName: 'Aristotelian/Roman Honor Trap',
        whyTempting: 'Civic virtue dominated Greco-Roman public life.',
        refutation: 'Epicurus counseled "live unnoticed" (lathe biōsas), viewing political ambition as a prime source of anxiety.',
      },
      2: {
        trapName: 'Cyrenaic Conflation',
        whyTempting: 'Aristippus and the Cyrenaics identified the good with intense kinetic bodily moments.',
        refutation: 'Epicurus specifically criticized Cyrenaic hedonism because intense cravings breed anxiety and painful hangovers.',
      },
      3: {
        trapName: 'Stoic Swap',
        whyTempting: 'Both schools value inner tranquility.',
        refutation: 'Epicureans reject Stoic Providence and teleological fate, grounding freedom in atomic indeterminacy (clinamen) and prudence.',
      },
    },
  },
  {
    id: 'west-q56',
    number: 56,
    tier: 'Basic',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Stoic Indifferents (Adiaphora)',
    sourceAnchor: 'Diogenes Laertius 7.101–107; Epictetus, Enchiridion 1',
    stem: 'In Stoic ethics, how are health, wealth, and social reputation classified relative to moral virtue?',
    options: [
      'They are genuine moral goods essential for achieving eudaimonia alongside virtue.',
      'They are intrinsic evils that a sage must actively destroy in order to be free.',
      'They are "indifferents" (adiaphora)—specifically "preferred indifferents" (proēgmena)—that do not add to happiness but are rationally selectable according to nature.',
      'They belong to the Epicurean void and possess no physical existence.',
    ],
    correctIndex: 2,
    correctExplanation:
      'For the Stoics, virtue alone is good (agathon) and vice alone is bad (kakon). Health, wealth, and life itself are adiaphora with respect to eudaimonia, yet within indifferents, health and wealth are naturally "preferred" (proēgmena) over sickness and poverty.',
    teachingTakeaway:
      'Stoics distinguish moral goodness (only virtue) from natural selection-value (preferred indifferents like health).',
    distractorAnalysis: {
      0: {
        trapName: 'Peripatetic Compromise',
        whyTempting: 'Aristotle and the Peripatetics argued that severe misfortune or poverty can mar eudaimonia.',
        refutation: 'Orthodox Stoics fiercely rejected the Peripatetic claim, insisting virtue alone is sufficient for happiness even on the rack.',
      },
      1: {
        trapName: 'Cynic Asceticism Trap',
        whyTempting: 'Stoicism grew out of Cynicism, which treated conventional wealth with contempt.',
        refutation: 'Unlike extreme Cynics, Zeno and Chrysippus affirmed rational selection of preferred indifferents when virtue is uncompromised.',
      },
      3: {
        trapName: 'Metaphysical Category Error',
        whyTempting: 'Stoics do recognize incorporeals like void outside the cosmos.',
        refutation: 'Indifferents are an axiological/ethical category concerning what contributes to eudaimonia, not an ontological denial of bodies.',
      },
    },
  },
  {
    id: 'west-q57',
    number: 57,
    tier: 'Basic',
    subfield: 'medieval-scholasticism',
    topic: 'Augustine’s Privation Account of Evil',
    sourceAnchor: 'Augustine, Confessions VII.12; Enchiridion §§11–14',
    stem: 'How does Augustine resolve the Problem of Evil against Manichaean dualism using Neoplatonic metaphysics?',
    options: [
      'He argues that evil is not a positive created substance, but a privation or corruption of goodness (privatio boni) rooted in disordered finite will.',
      'He asserts that an independent evil deity co-eternally battles God for control of matter.',
      'He denies that moral evil or human suffering occurs anywhere in the created universe.',
      'He holds that God directly creates evil natures to test human souls.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on Plotinus via Marius Victorinus, Augustine argues (Confessions VII.12) that insofar as anything exists, it is good; evil has no independent essence or efficient cause (City of God XII.7), being rather a parasitic lack/corruption (privatio boni) of due good.',
    teachingTakeaway:
      'As blindness is a lack in an eye rather than a substance, evil is a wound in a good being, not a counter-God.',
    distractorAnalysis: {
      1: {
        trapName: 'Manichaean Relapse',
        whyTempting: 'Augustine spent nine years as a Manichaean Hearer before his conversion.',
        refutation: 'Confessions VII records precisely his intellectual liberation *from* Manichaean two-substance dualism.',
      },
      2: {
        trapName: 'Illusionist Misreading',
        whyTempting: '"Evil has no substance" sounds like saying "evil does not exist."',
        refutation: 'A privation is tragically real as a defect (like a broken bone or perverse choice), even though it is not an independent thing.',
      },
      3: {
        trapName: 'Divine Authorship Trap',
        whyTempting: 'Strong doctrines of divine sovereignty might seem to make God author of evil.',
        refutation: 'Augustine carefully traces moral evil to the deficient free will turning from higher to lower goods, exonerating God.',
      },
    },
  },
  {
    id: 'west-q58',
    number: 58,
    tier: 'Basic',
    subfield: 'early-modern',
    topic: 'Francis Bacon’s Four Idols of the Mind',
    sourceAnchor: 'Francis Bacon, Novum Organum I.38–68',
    stem: 'In Francis Bacon’s Novum Organum, what do the "Idols of the Marketplace" (Idola Fori) specifically diagnose?',
    options: [
      'Unquestioned allegiance to sweeping philosophical systems like Aristotle’s syllogistic.',
      'Perceptual biases shared universally by the entire human species.',
      'Idiosyncratic prejudices arising from an individual’s private temperament and upbringing.',
      'Confusions forced upon the intellect by imprecise, inherited words and everyday linguistic habits.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Bacon classifies four systematic sources of cognitive distortion: Tribe (species-wide human nature), Cave (individual temperament/education), Marketplace (ill-defined words arising from human commerce/speech), and Theater (received philosophical dogmas).',
    teachingTakeaway:
      'Tribe = human nature; Cave = private bias; Marketplace = bewitching language; Theater = staged philosophical systems.',
    distractorAnalysis: {
      0: {
        trapName: 'Idols of the Theater Swap',
        whyTempting: 'Both Marketplace and Theater are social/cultural.',
        refutation: 'Philosophical dogmas ("staged plays") are Idols of the Theater (I.44), whereas linguistic traps are Idols of the Marketplace (I.43).',
      },
      1: {
        trapName: 'Idols of the Tribe Swap',
        whyTempting: 'Language is spoken by humans generally.',
        refutation: 'Inborn species-wide tendencies (like seeing more regularity than exists) are Idols of the Tribe (I.41).',
      },
      2: {
        trapName: 'Idols of the Cave Swap',
        whyTempting: 'People use words differently.',
        refutation: 'Individual idiosyncrasies and narrow reading habits belong to each person’s private Cave (I.42).',
      },
    },
  },
  {
    id: 'west-q59',
    number: 59,
    tier: 'Basic',
    subfield: 'kant-german-idealism',
    topic: 'Kant’s Formula of Humanity',
    sourceAnchor: 'Kant, Groundwork of the Metaphysics of Morals Ak. 4:429',
    stem: 'Why does Kant’s Formula of Humanity state "never *merely* as a means, but always at the same time as an end," rather than forbidding using people as means altogether?',
    options: [
      'Because utilitarian calculations sometimes allow sacrificing innocent people for social happiness.',
      'Because everyday cooperation legitimately uses others’ services (e.g., a postal clerk or baker), provided we respect their rational agency through honest consent and never treat them as mere tools.',
      'Because Kant thinks animals and inanimate rocks also possess moral dignity equal to persons.',
      'Because moral worth depends entirely on sympathetic feelings rather than rational respect.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kant adds the crucial qualifier "merely" (bloß) at Ak. 4:429 because social life requires relying on others’ skills; what morality forbids is bypassing or subverting their autonomous rational consent (via deception, coercion, or exploitation), reducing a person with dignity (Würde) to a priced thing.',
    teachingTakeaway:
      'The word "merely" distinguishes mutual cooperative service (permissible) from deceptive/coercive instrumentalization (impermissible).',
    distractorAnalysis: {
      0: {
        trapName: 'Consequentialist Override',
        whyTempting: 'Saying "not always forbidden" might sound like a consequentialist exception.',
        refutation: 'Kant’s deontology strictly forbids treating anyone merely as a means even for great aggregate utility.',
      },
      2: {
        trapName: 'Scope Expansion Error',
        whyTempting: 'Modern environmental ethics extends intrinsic ends broadly.',
        refutation: 'For Kant, only rational beings capable of autonomous moral law-giving have absolute worth (dignity) as ends in themselves.',
      },
      3: {
        trapName: 'Sentimentalist Swap',
        whyTempting: 'Hume and Smith ground ethics in sympathy.',
        refutation: 'Kant explicitly subordinates empirical inclination and feeling to rational respect (Achtung) for moral personhood.',
      },
    },
  },
  {
    id: 'west-q60',
    number: 60,
    tier: 'Basic',
    subfield: 'early-analytic',
    topic: 'Moore’s Naturalistic Fallacy and Open Question',
    sourceAnchor: 'G. E. Moore, Principia Ethica §§10–14',
    stem: 'What does G. E. Moore’s "Open Question Argument" seek to prove against attempts to define moral goodness in natural or metaphysical terms (e.g., "good = pleasurable")?',
    options: [
      'That ethical sentences are meaningless emotional expressions lacking truth values.',
      'That pleasure is inherently evil and plays no part in a good human life.',
      'That for any natural property N, it always remains an intelligible, open question whether N is itself good—showing "good" is a simple, indefinable non-natural property.',
      'That analytic truths can only be known by empirical laboratory experiments.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Moore argues (Principia Ethica §13) that whereas "Is a bachelor an unmarried man?" is a closed, trivial question, "Is what maximizes pleasure (or evolutionary survival) good?" remains substantively open—meaning "good" cannot be analytically identical to any natural or metaphysical property.',
    teachingTakeaway:
      'Closed question = definitional identity; Open question = non-identity—leaving "good" simple and indefinable like "yellow."',
    distractorAnalysis: {
      0: {
        trapName: 'Emotivist Leap',
        whyTempting: 'A. J. Ayer and C. L. Stevenson later adapted Moore’s critique into non-cognitivism.',
        refutation: 'Moore himself was a staunch moral realist and intuitionist: moral judgments are objectively true or false about non-natural properties.',
      },
      1: {
        trapName: 'Anti-Hedonist Overstatement',
        whyTempting: 'Moore refutes Bentham and Mill’s equation of good with pleasure.',
        refutation: 'Moore distinguishes "being pleasant" from "being identical in meaning to good"; he readily admits pleasure is one good thing among others.',
      },
      3: {
        trapName: 'Empiricist Confusion',
        whyTempting: 'Naturalists appeal to empirical observation.',
        refutation: 'The Open Question Argument is a conceptual/semantic test of synonymy, not an empirical experiment.',
      },
    },
  },

  // ================= SET II: INTERMEDIATE (Q61 - Q73) =================
  {
    id: 'west-q61',
    number: 61,
    tier: 'Intermediate',
    subfield: 'presocratics-eleatics',
    topic: 'Heraclitus: Unity of Opposites and Logos',
    sourceAnchor: 'Heraclitus, DK 22 B1, B12, B50, B51',
    stem: 'Why does Heraclitus assert in Fragment B12 ("On those stepping into rivers staying the same other and other waters flow") and B51 that cosmic flux actually preserves stability?',
    options: [
      'Because invariant Logos—the balanced measure and tension between opposites like bow and lyre—sustains the identity of a river precisely through regulated ongoing flow.',
      'Because nothing remains identical for even two instants, making all human language impossible.',
      'Because rivers are purely mental illusions projected by sleeping human minds.',
      'Because cosmic Fire turns permanently into solid stone and ceases changing.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rather than preaching chaotic randomness (Plato’s Cratylean caricature), Heraclitus emphasizes measured exchange (DK 22 B30, B90) and hidden attunement through opposite tension (B51): the river *stays the same* river precisely because fresh waters keep flowing under Logos.',
    teachingTakeaway:
      'Flux + Logos = dynamic equilibrium: stop the water’s flow and the river ceases to be a river.',
    distractorAnalysis: {
      1: {
        trapName: 'Cratylean Radicalization Trap',
        whyTempting: 'Aristotle reports Cratylus went beyond Heraclitus to say one cannot step in the same river even once.',
        refutation: 'Actual fragments like B12 ("potamoisi toisin autoisin"—into the *same* rivers) explicitly preserve structured continuity.',
      },
      2: {
        trapName: 'Subjectivist Projection',
        whyTempting: 'Heraclitus contrasts private dream-worlds with the shared waking cosmos (B89).',
        refutation: 'For Heraclitus, Logos is the objective public order of nature, not subjective dream-projection.',
      },
      3: {
        trapName: 'Eleatic Freeze Error',
        whyTempting: 'Fire undergoes elemental transformations into sea and earth (B31).',
        refutation: 'Fire kindles and goes out "in measures" reciprocally; it never freezes permanently into Parmenidean stillness.',
      },
    },
  },
  {
    id: 'west-q62',
    number: 62,
    tier: 'Intermediate',
    subfield: 'presocratics-eleatics',
    topic: 'Empedocles’s Post-Eleatic Pluralism',
    sourceAnchor: 'Empedocles, DK 31 B8, B12, B17',
    stem: 'How does Empedocles respect Parmenides’s strict ban on absolute generation and destruction while still explaining visible biological birth and death?',
    options: [
      'By claiming visible bodies emerge purely out of absolute nothingness through divine miracles.',
      'By accepting Parmenides’s conclusion that human senses utterly fabricate birth, growth, and plants.',
      'By asserting that only geometric numbers exist while physical elements are mental constructs.',
      'By positing four eternal, ungenerated "roots" (earth, water, air, fire) plus Love and Strife, reducing seeming birth and death to mere mixture and separation of changeless elements.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In DK 31 B8–B12, Empedocles accepts Parmenides’s Eleatic principle that nothing comes from or passes into non-being; instead, four eternal roots (rhizōmata) obey Eleatic constancy while Love (Philia) and Strife (Neikos) mix and separate them to produce apparent mortals.',
    teachingTakeaway:
      'Pluralists concede Eleatic changelessness at the fundamental level, relocating change to *recombination*.',
    distractorAnalysis: {
      0: {
        trapName: 'Ex Nihilo Contradiction',
        whyTempting: 'Common sense equates birth with something brand new coming to be.',
        refutation: 'Empedocles B12 explicitly insists nothing can come to be from what is not.',
      },
      1: {
        trapName: 'Pure Eleatic Surrender',
        whyTempting: 'Melissus took this uncompromising route against sense perception.',
        refutation: 'Empedocles defends the senses (B3) as genuine witnesses once reason interprets birth as mixing.',
      },
      2: {
        trapName: 'Pythagorean Number Swap',
        whyTempting: 'Empedocles has Pythagorean sympathies regarding transmigration.',
        refutation: 'His physical ontology centers on four corporeal roots moved by Love and Strife, not arithmetic limits.',
      },
    },
  },
  {
    id: 'west-q63',
    number: 63,
    tier: 'Intermediate',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Doctrine of the Mean',
    sourceAnchor: 'Aristotle, Nicomachean Ethics II.6–7, 1106a26–1107a27',
    stem: 'Why does Aristotle emphasize that ethical virtue hits a "mean relative to us" (meson pros hēmas) rather than an objective arithmetic mean?',
    options: [
      'Because moral virtue is purely subjective, allowing each culture to invent contradictory virtues.',
      'Because appropriate emotion and action depend on concrete context, role, and agent capacity (e.g., Milo the wrestler’s ration vs. a beginner’s), though some acts like murder have no virtuous mean.',
      'Because Aristotle believes ethical decisions should split every bad action in half to achieve moderation.',
      'Because mathematical reasoning plays zero role in practical wisdom (phronēsis).',
    ],
    correctIndex: 1,
    correctExplanation:
      'At EN 1106a36–b7, Aristotle contrasts the arithmetic mean (6 between 2 and 10) with the relative-to-us mean: optimal action hits the right amount at the right time, toward the right person, for the right reason—and certain passions/acts (spite, adultery, theft, murder) are intrinsically bad with no virtuous mean (1107a9–17).',
    teachingTakeaway:
      'Relative to us ≠ relativistic: a doctor prescribes an objective dose tailored to the patient, not "mild moderation in murder."',
    distractorAnalysis: {
      0: {
        trapName: 'Cultural Relativism Slide',
        whyTempting: 'The phrase "relative to us" sounds like Protagorean subjectivism.',
        refutation: 'Objective situational appropriateness judged by the phronimos governs Aristotle’s mean, not personal whim.',
      },
      2: {
        trapName: 'Compromise Caricature',
        whyTempting: 'Casual readers treat the mean as lukewarm moderation.',
        refutation: 'Aristotle stresses that virtue is an *extreme* in excellence (1107a6–8) and explicitly excludes intrinsically vicious acts from any mean.',
      },
      3: {
        trapName: 'Anti-Rational Trap',
        whyTempting: 'Aristotle separates phronēsis from mathematical epistēmē.',
        refutation: 'Proportion and rational deliberation (orthos logos) remain central to practical wisdom even without geometric proof.',
      },
    },
  },
  {
    id: 'west-q64',
    number: 64,
    tier: 'Intermediate',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Regress Argument in Posterior Analytics',
    sourceAnchor: 'Aristotle, Posterior Analytics I.2–3, II.19',
    stem: 'In Posterior Analytics I.3 and II.19, how does Aristotle avoid both an infinite regress of demonstrations and vicious circularity in scientific knowledge (epistēmē)?',
    options: [
      'By admitting all foundational axioms rest on arbitrary dogmatic conventions.',
      'By asserting that deductive syllogisms prove their own premises through valid mood conversion.',
      'By grounding demonstrative science in non-demonstrable first principles (archai) grasped via intellectual insight (nous) developing out of repeated sense perception and induction (epagōgē).',
      'By adopting Pyrrhonian suspension of judgment regarding all universal causal truths.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In APo I.3, Aristotle refutes skeptics who think everything must be proven (infinite regress) and those who allow circular proof; in II.19 (99b–100b), he explains how perception -> memory -> experience -> induction (epagōgē) culminates in nous grasping the indemonstrable primary universal truths.',
    teachingTakeaway:
      'Demonstrative epistēmē stands on non-demonstrable *nous*—reason’s direct grasp of essences awakened by empirical induction.',
    distractorAnalysis: {
      0: {
        trapName: 'Conventionalist Fallacy',
        whyTempting: 'Modern axiomatics often treats axioms as chosen postulates.',
        refutation: 'For Aristotle, genuine first principles must be true, primary, immediate, better known, and naturally explanatory (APo I.2, 71b21).',
      },
      1: {
        trapName: 'Circular Demonstration Trap',
        whyTempting: 'Some opponents in APo I.3 championed mutual circular proof.',
        refutation: 'Aristotle explicitly rejects circular proof because a premise must be prior and better known than its conclusion (72b25–32).',
      },
      3: {
        trapName: 'Agrippan Surrender',
        whyTempting: 'Aristotle anticipates the exact trilemma later named after Agrippa.',
        refutation: 'Unlike Pyrrhonists, Aristotle solves the trilemma with foundational rational intuition (nous).',
      },
    },
  },
  {
    id: 'west-q65',
    number: 65,
    tier: 'Intermediate',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Stoic Katalepsis vs. Academic Skepticism',
    sourceAnchor: 'Cicero, Academica II.18, II.77; Sextus Empiricus, Adv. Math. VII.247–252',
    stem: 'What exact epistemological criterion separates Stoic "kataleptic impressions" (phantasiai kataleptikai) from ordinary perceptual impressions, and how did Arcesilaus and Carneades attack it?',
    options: [
      'Kataleptic impressions carry a self-certifying structural clarity stamped by an actual object such that no false object could produce an identical impression—which Academics attacked using indistinguishable twins, eggs, and dreams.',
      'Kataleptic impressions occur only during divine sleep, which Academics refuted by waking subjects.',
      'Kataleptic impressions are purely innate geometric axioms, which Academics denied via empirical variance.',
      'Kataleptic impressions are unconceptualized raw feelings that require no rational assent whatsoever.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Zeno defined a kataleptic impression as arising from what is, stamped in exact conformity with it, and of such a sort as could not arise from what is not; Arcesilaus and Carneades targeted that third clause with indistinguishability cases (identical eggs, twins, madness, dreams).',
    teachingTakeaway:
      'Stoics demand infallible causal fidelity ("could not come from what is not"); Academics counter with identical-looking counterfeit cases.',
    distractorAnalysis: {
      1: {
        trapName: 'Dream-State Inversion',
        whyTempting: 'Dreams play a role in Academic objections.',
        refutation: 'Academics used dreams as counterexamples *against* katalepsis, not as its source.',
      },
      2: {
        trapName: 'Rationalist Swap',
        whyTempting: 'Stoics do talk about common notions (koinai ennoiai).',
        refutation: 'Kataleptic impressions are sensory or rational graspings of concrete real states of affairs, not mere innate axioms.',
      },
      3: {
        trapName: 'Assent Omission',
        whyTempting: 'Impressions precede assent in Stoic psychology.',
        refutation: 'While impressions precede assent, genuine *katalēpsis* (cognition) occurs precisely when reason assents to a kataleptic impression.',
      },
    },
  },
  {
    id: 'west-q66',
    number: 66,
    tier: 'Intermediate',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Pyrrhonian Epochē vs. Academic Skepticism',
    sourceAnchor: 'Sextus Empiricus, Outlines of Pyrrhonism (PH) I.1–12, I.226–235',
    stem: 'According to Sextus Empiricus, what sharp methodological difference separates genuine Pyrrhonian skeptics from the "Academic" skeptics of Plato’s New Academy?',
    options: [
      'Pyrrhonists accept Plato’s Theory of Forms while Academics reject all philosophy.',
      'Academics use sense perception exclusively while Pyrrhonists trust only deductive syllogisms.',
      'Pyrrhonists refuse to live by appearances, whereas Academics participate in civic customs.',
      'Academics dogmatically assert that knowledge is impossible (negative dogmatism), whereas Pyrrhonists keep investigating and suspend judgment (epochē) on both truth and unknowability.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Sextus opens PH I.1–4 by contrasting dogmatists (who claim truth is found), Academics like Clitomachus/Carneades (who declare truth cannot be apprehended—negative dogmatism), and Pyrrhonists (zētētikoi), who neither affirm nor deny even the thesis that nothing can be known.',
    teachingTakeaway:
      'Academic skeptic: "Nothing can be known." Pyrrhonist: "Even on whether anything can be known, I suspend judgment."',
    distractorAnalysis: {
      0: {
        trapName: 'Academy Confusion',
        whyTempting: 'Plato founded the Old Academy around the Forms.',
        refutation: 'Sextus criticizes the *skeptical* New Academy (Arcesilaus, Carneades, Clitomachus), not Plato’s Forms directly here.',
      },
      1: {
        trapName: 'Method Inversion',
        whyTempting: 'Skeptics use dialectical modes.',
        refutation: 'Both schools deploy dialectical counter-arguments against dogmatic epistemology; neither privileges syllogisms as infallible.',
      },
      2: {
        trapName: 'Apraxia Charge Misattribution',
        whyTempting: 'Stoics leveled the "inaction" (apraxia) objection against skeptics.',
        refutation: 'Sextus explicitly details the fourfold Pyrrhonian observance of appearances (PH I.21–24), allowing ordinary life without dogmatic belief.',
      },
    },
  },
  {
    id: 'west-q67',
    number: 67,
    tier: 'Intermediate',
    subfield: 'medieval-scholasticism',
    topic: 'Avicenna’s Floating Man Thought Experiment',
    sourceAnchor: 'Avicenna (Ibn Sīnā), al-Shifāʾ, De Anima I.1, V.7',
    stem: 'What philosophical point does Avicenna’s "Floating Man" (suspended in empty air with limbs separated and senses blocked) demonstrate?',
    options: [
      'That human beings possess innate knowledge of Aristotelian astrophysics prior to sense experience.',
      'That the self-aware soul (al-nafs) affirms its own existence directly while utterly unaware of any bodily organ, proving its essence is distinct from corporeal body.',
      'That gravity does not operate inside a genuine Aristotelian void.',
      'That human consciousness collapses completely without constant sensory stimulation.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Avicenna asks the reader to imagine a mature human created instantaneously suspended in void with no limb touching another and no sensation; she would still affirm her own existence ("anniyyatahu") without affirming hands, brain, or body—pointing (tanbīh) to the soul’s non-bodily essence.',
    teachingTakeaway:
      'Five centuries before Descartes’s Cogito, Avicenna uses sensory deprivation to separate the essence of the self from body.',
    distractorAnalysis: {
      0: {
        trapName: 'Innate Physics Trap',
        whyTempting: 'Avicenna’s Active Intellect illuminates universal intelligible forms.',
        refutation: 'The Floating Man establishes self-awareness of the individual soul, not scientific knowledge of astronomy.',
      },
      2: {
        trapName: 'Physics Misreading',
        whyTempting: 'Medieval Arabic physics debated void and natural place.',
        refutation: 'The suspended void setting is an epistemic isolation device to turn off touch and sight, not a claim about gravitational physics.',
      },
      3: {
        trapName: 'Behaviorist/Lockean Reversal',
        whyTempting: 'Modern empiricists expect consciousness to go blank without sensory input.',
        refutation: 'Avicenna concludes the exact opposite: primary self-presence persists even when every external sensory channel is blocked.',
      },
    },
  },
  {
    id: 'west-q68',
    number: 68,
    tier: 'Intermediate',
    subfield: 'medieval-scholasticism',
    topic: 'Anselm vs. Gaunilo on the Lost Island',
    sourceAnchor: 'Gaunilo, On Behalf of the Fool §§6–7; Anselm, Reply to Gaunilo §3',
    stem: 'How does Anselm respond in his Reply (Responsio) to Gaunilo’s parody proving the real existence of the "most excellent conceivable island"?',
    options: [
      'He concedes Gaunilo refuted Proslogion II and switches strictly to cosmological proofs from motion.',
      'He accepts that the most perfect island must exist somewhere in the Atlantic Ocean.',
      'He explains that the Ontological Argument applies uniquely to "that than which nothing greater can be thought," whose non-existence is strictly inconceivable—whereas a finite island can always be conceived as not existing or surpassed.',
      'He claims Gaunilo committed an equivocation between Arabic and Latin words for "island."',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Reply §3, Anselm rejects the parity between an island and God: any island—however superlative—is bounded in space and time and lacks necessary existence, so its non-existence can be coherently conceived, whereas the non-existence of "that than which a greater cannot be thought" cannot be thought consistently.',
    teachingTakeaway:
      'Maximally great *island* ≠ Maximally great *being*: finite kinds have no intrinsic upper bound and no necessary existence.',
    distractorAnalysis: {
      0: {
        trapName: 'Thomistic Retraction Myth',
        whyTempting: 'Later Aquinas favored cosmological "Five Ways" over Anselm’s proof.',
        refutation: 'Anselm never retracted Proslogion II–III; he doubled down on modal necessity in his Reply.',
      },
      1: {
        trapName: 'Parody Acceptance Trap',
        whyTempting: 'Anselm humorously promises to find Gaunilo’s lost island if Gaunilo shows how the logic transfers.',
        refutation: 'That remark in Reply §3 is dripping with irony precisely because the logic does *not* transfer.',
      },
      3: {
        trapName: 'Linguistic Strawman',
        whyTempting: 'Medieval scholasticism obsessed over Latin terminology.',
        refutation: 'Gaunilo and Anselm both wrote in Latin; the rebuttal turns on modal conceivability and intrinsic greatness.',
      },
    },
  },
  {
    id: 'west-q69',
    number: 69,
    tier: 'Intermediate',
    subfield: 'early-modern',
    topic: 'Hobbes’s Mechanistic Materialism and Nominalism',
    sourceAnchor: 'Thomas Hobbes, Leviathan I.1–5',
    stem: 'In Leviathan Chapters 4–5, how does Thomas Hobbes explain universal concepts and human reasoning within a strictly mechanistic, corporeal universe?',
    options: [
      'Universals exist solely as general *names* (labels) applied to multiple resembling bodies, and reasoning is literally "reckoning"—adding and subtracting sequences of names.',
      'Universals are immaterial Platonic archetypes illuminated directly in the pineal gland.',
      'Reason is an incorporeal immortal substance entirely independent of bodily motion and speech.',
      'Universal truths arise from direct mystical intuition into God’s infinite intellect.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hobbes asserts uncompromising materialism ("nothing is universal but names," Leviathan I.4) and computational nominalism: "REASON... is nothing but reckoning (that is, adding and subtracting) of the consequences of general names agreed upon" (I.5).',
    teachingTakeaway:
      'For Hobbes, ontology = bodies in motion; semantics = nominalism; reason = verbal computation.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Hybridization',
        whyTempting: 'Hobbes corresponded critically with Descartes (Third Objections).',
        refutation: 'Hobbes flatly rejected Descartes’s incorporeal mind and innate Platonic/Cartesian ideas as "absurd speech."',
      },
      2: {
        trapName: 'Dualist Attribution',
        whyTempting: 'Early modern rationalists held reason to be immaterial.',
        refutation: 'In his Third Objections to Descartes, Hobbes argued a thinking thing may perfectly well be a material body in motion.',
      },
      3: {
        trapName: 'Malebranchean Confusion',
        whyTempting: 'Malebranche championed Vision in God shortly afterward.',
        refutation: 'Hobbes dismissed claims of direct insight into immaterial divine essences as meaningless jargon.',
      },
    },
  },
  {
    id: 'west-q70',
    number: 70,
    tier: 'Intermediate',
    subfield: 'early-modern',
    topic: 'Malebranche’s Occasionalism',
    sourceAnchor: 'Nicolas Malebranche, Search After Truth VI.2.3',
    stem: 'What central philosophical thesis defines Nicolas Malebranche’s "Occasionalism" regarding finite physical and mental causation?',
    options: [
      'Finite billiard balls possess independent active force that acts without divine involvement.',
      'Bodies never interact even occasionally because physical space does not exist.',
      'Free human choices automatically override God’s universal laws whenever needed.',
      'No finite creature possesses true efficient causal power; finite events serve only as "occasions" upon which God, the sole true cause, produces the subsequent effect according to general laws.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Malebranche argued (anticipating Hume’s critique of necessary connection) that we observe no necessary tie between two finite bodies or between mind and arm; because conserving creation is continuous creation and true causation requires necessary connection, God alone is the true efficient cause.',
    teachingTakeaway:
      'Occasionalism preserves lawful regularity while denying finite causal power: creatures are occasions, God is the sole mover.',
    distractorAnalysis: {
      0: {
        trapName: 'Aristotelian/Newtonian Realism',
        whyTempting: 'Common sense attributes active impact force to moving bodies.',
        refutation: 'Malebranche specifically targets scholastic/Aristotelian "secondary powers" as disguised paganism.',
      },
      1: {
        trapName: 'Berkeleyan Denial of Matter',
        whyTempting: 'Malebranche influenced Berkeley deeply.',
        refutation: 'Malebranche did not deny material extension; he denied its causal efficacy, whereas Berkeley denied material substance itself.',
      },
      2: {
        trapName: 'Libertarian Intervention Trap',
        whyTempting: 'Malebranche sought to preserve human moral responsibility.',
        refutation: 'For Malebranche, human freedom lies in directing consent/attention among ideas rather than injecting physical force into nature.',
      },
    },
  },
  {
    id: 'west-q71',
    number: 71,
    tier: 'Intermediate',
    subfield: 'kant-german-idealism',
    topic: 'Kant’s Transcendental Aesthetic: Space and Time',
    sourceAnchor: 'Kant, Critique of Pure Reason A22–41/B37–58',
    stem: 'In the Transcendental Aesthetic, why does Kant argue that Space and Time are "a priori intuitions" (Anschauungen) rather than discursive general concepts (Begriffe)?',
    options: [
      'Because we represent only one all-encompassing single Space and single Time whose parts are limitations within an infinite whole, rather than instances falling under an abstract general class.',
      'Because Space and Time are learned inductively by measuring wooden rulers and water clocks.',
      'Because Space and Time exist as absolute empty Newtonian containers independent of all perceiving subjects.',
      'Because concepts cannot apply to physical motion whereas intuitions govern pure ethics.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In the Metaphysical Exposition (A24–25/B39–40), Kant proves Space and Time are intuitions, not concepts: a concept has instances *under* it, whereas all particular spaces/times are parts *within* one singular infinite Space/Time; further, geometry relies on synthetic spatial construction.',
    teachingTakeaway:
      'Concept: instances fall *under* it (many dogs). Intuition: parts sit *inside* one singular whole (spaces inside Space).',
    distractorAnalysis: {
      1: {
        trapName: 'Empiricist Abstraction Trap',
        whyTempting: 'Locke and Hume derive space and time from experienced sensory relations.',
        refutation: 'Kant argues we cannot even represent objects as "outside me" or "successive" without presupposing Space and Time beforehand.',
      },
      2: {
        trapName: 'Newtonian Substantivalism Trap',
        whyTempting: 'Kant admired Newtonian mechanics.',
        refutation: 'Kant explicitly rejects Newton’s "two eternal and infinite non-entities" (A39/B56) in favor of transcendental ideality.',
      },
      3: {
        trapName: 'Faculty Scramble',
        whyTempting: 'Kant separates theoretical intuition from practical freedom.',
        refutation: 'Both concepts (of the understanding) and intuitions (of sensibility) collaborate to yield mathematical and physical knowledge.',
      },
    },
  },
  {
    id: 'west-q72',
    number: 72,
    tier: 'Intermediate',
    subfield: 'kant-german-idealism',
    topic: 'Fichte’s Tathandlung (Self-Positing I)',
    sourceAnchor: 'J. G. Fichte, Science of Knowledge (Wissenschaftslehre 1794) Part I, §§1–3',
    stem: 'Why does J. G. Fichte replace Kant’s dualism of the knowing subject and the unknowable "thing-in-itself" (Ding an sich) with the self-positing Act-Deed (Tathandlung)?',
    options: [
      'Because Fichte wanted to return epistemology to Lockean empirical sensation.',
      'Because Fichte held that matter is more fundamental than consciousness and produces thoughts mechanically.',
      'Because an unknowable thing-in-itself affecting the mind violates Kant’s own restriction of causality to phenomena, whereas free self-consciousness ("I = I") grounds all theoretical and practical positing.',
      'Because Fichte believed formal logic (A = A) operates entirely outside human subjectivity.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Following Jacobi’s famous dilemma ("without the thing-in-itself one cannot enter the Critique, with it one cannot stay"), Fichte argues that positing an external causal Ding an sich illegitimately extends causality beyond appearances; philosophy must begin from pure self-positing activity (Tathandlung).',
    teachingTakeaway:
      'Fichte turns Kant’s noumenal remainder into an internal "check" (Anstoß) generated within the I’s practical striving.',
    distractorAnalysis: {
      0: {
        trapName: 'Empiricist Inversion',
        whyTempting: 'Eliminating things-in-themselves might sound like Humean phenomenalism.',
        refutation: 'Fichte develops radical post-Kantian transcendental idealism rooted in autonomous practical freedom, the opposite of passive empiricism.',
      },
      1: {
        trapName: 'Spinozistic Dogmatism Swap',
        whyTempting: 'Fichte contrasts two fundamental options: Idealism vs. Dogmatism (materialist determinism).',
        refutation: 'Fichte explicitly condemns "Dogmatism" because dead matter can never explain first-person self-consciousness.',
      },
      3: {
        trapName: 'Logical Platonism Error',
        whyTempting: 'Fichte begins §1 by examining the logical principle A = A.',
        refutation: 'He uses A = A only as a clue to uncover the deeper grounding act of the "I" that judges A = A.',
      },
    },
  },
  {
    id: 'west-q73',
    number: 73,
    tier: 'Intermediate',
    subfield: 'early-analytic',
    topic: 'Russell: Knowledge by Acquaintance vs. Description',
    sourceAnchor: 'Bertrand Russell, The Problems of Philosophy (1912) ch. 5',
    stem: 'In Russell’s epistemological framework, what distinguishes "knowledge by acquaintance" from "knowledge by description"?',
    options: [
      'Knowledge by acquaintance is direct, non-inferential cognitive presence to an item (like sense-data or universals), whereas knowledge by description knows an object indirectly as "the so-and-so" via truths composed of acquainted terms.',
      'Knowledge by acquaintance applies solely to historical figures like Julius Caesar, while description applies only to geometry.',
      'Knowledge by acquaintance requires reading an encyclopedia article carefully, whereas description is immediate sensory awareness.',
      'Both terms are identical synonyms for Cartesian clear and distinct innate ideas.',
    ],
    correctIndex: 0,
    correctExplanation:
      'For Russell, we have direct acquaintance with immediate sense-data, introspected mental states, and universals, without any intermediary truth-judgment; physical objects and historical persons like Bismarck or Caesar are known only by description ("the X that..."), whose ultimate building blocks must still be items of acquaintance.',
    teachingTakeaway:
      'Russell’s Principle of Acquaintance: every understandable proposition must ultimately be built from constituents we are directly acquainted with.',
    distractorAnalysis: {
      1: {
        trapName: 'Direct Reversal',
        whyTempting: 'Both categories appear together in ch. 5.',
        refutation: 'Julius Caesar is Russell’s paradigm example of someone we know *only* by description ("the Roman general who crossed the Rubicon"), never by acquaintance.',
      },
      2: {
        trapName: 'Everyday Language Confusion',
        whyTempting: 'In ordinary English we say we are "acquainted" with a city or person.',
        refutation: 'Russell’s technical "acquaintance" is stricter than social familiarity: we aren’t even directly acquainted with tables, only their sense-data.',
      },
      3: {
        trapName: 'Rationalist Assimilation',
        whyTempting: 'Russell admits acquaintance with a priori universals.',
        refutation: 'Russellian acquaintance also covers fleeting empirical sense-data and rejects Descartes’s innate substance metaphysics.',
      },
    },
  },

  // ================= SET II: ADVANCED (Q74 - Q87) =================
  {
    id: 'west-q74',
    number: 74,
    tier: 'Advanced',
    subfield: 'presocratics-eleatics',
    topic: 'Zeno’s Paradox of Plurality (Measure)',
    sourceAnchor: 'Zeno of Elea, DK 29 B1–B2 (apud Simplicius)',
    stem: 'In Zeno’s "Paradox of Plurality" (if what-is consists of many basic units), what contradictory conclusion does he derive about their spatial size?',
    options: [
      'That the many units must be infinitely fast and infinitely slow simultaneously.',
      'That the many units must equal exactly four elements of Empedocles.',
      'That the many units must be neither countable nor mathematically odd.',
      'That the ultimate parts must simultaneously be so small as to have zero magnitude (indivisible) and so large as to make any composite body infinitely great (if each part has positive thickness).',
    ],
    correctIndex: 3,
    correctExplanation:
      'In DK 29 B1–B2, Zeno argues: if an ultimate unit is truly simple/indivisible, it lacks parts and thus has zero size—so adding infinitely many adds up to zero; yet if it has positive size, it has front and back parts separable again ad infinitum, yielding infinitely many positive parts whose sum is infinite magnitude.',
    teachingTakeaway:
      'Zeno’s measure paradox sets up the dilemma of the continuum later answered by Democritean indivisible atoms (physical cut) and measure theory (uncountable sets).',
    distractorAnalysis: {
      0: {
        trapName: 'Stadium Paradox Swap',
        whyTempting: 'Zeno’s Stadium paradox turns on relative speeds.',
        refutation: 'The Stadium attacks motion; B1–B2 specifically target static *plurality* and spatial magnitude.',
      },
      1: {
        trapName: 'Pluralist Retrojection',
        whyTempting: 'Pluralists responded to Eleatics.',
        refutation: 'Zeno was defending Parmenidean monism against *any* pluralist ontology, not endorsing four roots.',
      },
      2: {
        trapName: 'Pythagorean Parity Confusion',
        whyTempting: 'Pythagoreans analyzed odd and even numbers.',
        refutation: 'Zeno’s B1–B2 dilemma specifically exploits spatial divisibility and addition of positive vs. zero magnitudes.',
      },
    },
  },
  {
    id: 'west-q75',
    number: 75,
    tier: 'Advanced',
    subfield: 'presocratics-eleatics',
    topic: 'Anaxagoras’s Homoiomeries and Nous',
    sourceAnchor: 'Anaxagoras, DK 59 B1, B4, B11–B12',
    stem: 'Why does Anaxagoras insist that "in everything there is a portion of everything" EXCEPT Mind (Nous), which remains strictly unmixed?',
    options: [
      'Because Anaxagoras wanted to reconcile Parmenides’s ban on generation ("how could hair come from not-hair?") with nutritional change while preserving Mind’s total sovereign knowledge and power over cosmic rotation.',
      'Because Mind is composed solely of ultra-fine fiery atoms incapable of touching water.',
      'Because he thought every visible stone visibly glows with golden color.',
      'Because only Mind undergoes birth and death while physical stuffs do not.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Puzzled by how bread turns into bone and hair without ex nihilo creation (DK 59 B10), Anaxagoras holds that seeds of all stuffs pre-exist in every mixture ("everything in everything," B6, B11), named by its predominant ingredient—while Nous alone must be unmixed (B12) so nothing limits its discernment and causal mastery.',
    teachingTakeaway:
      'Why is bread able to nourish hair? Because hair-portions are already latent in bread; why can Nous rule all? Because it is unmixed with any partial stuff.',
    distractorAnalysis: {
      1: {
        trapName: 'Atomist Soul Materialization',
        whyTempting: 'Democritus later made soul out of fine spherical fire-atoms.',
        refutation: 'Anaxagoras calls Nous "finest and purest" (B12) precisely to insist it is completely unmixed—not an atomic blend.',
      },
      2: {
        trapName: 'Predominance Principle Neglect',
        whyTempting: 'If gold is in stone, shouldn’t stones look gold?',
        refutation: 'Anaxagoras explicitly explains in B12 that each thing appears as whatever constituent predominates quantitatively in it.',
      },
      3: {
        trapName: 'Mortal Mind Reversal',
        whyTempting: 'Some Pre-Socratics treat human cognition as ephemeral.',
        refutation: 'Nous for Anaxagoras is infinite, autonomous, and eternal ("it is now where all other things are," B14), initiating cosmic rotation.',
      },
    },
  },
  {
    id: 'west-q76',
    number: 76,
    tier: 'Advanced',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Sophist: Greatest Kinds and Not-Being',
    sourceAnchor: 'Plato, Sophist 254b–260c',
    stem: 'How does the Eleatic Stranger in Plato’s Sophist commit "parricide" against Father Parmenides to explain how false statements are logically possible?',
    options: [
      'By declaring that absolute non-existence (to mēdamōs on) actually exists inside empty physical space.',
      'By abandoning Forms altogether and adopting Protagorean relativism where every statement is true.',
      'By reinterpreting "what-is-not" (to mē on) in predication not as absolute nothingness, but as relational Difference (thateron) among the Five Greatest Kinds—allowing "Theaetetus flies" to state something *different* from what-is about Theaetetus.',
      'By banning negative sentences from Greek philosophy as grammatical illusions.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Sophist 254d–263d, the Eleatic Stranger distinguishes five Greatest Kinds (Being, Motion, Rest, Sameness, Difference). Saying "Motion is not Rest" means Motion participates in Difference relative to Rest—not total non-existence. Likewise a false logos ("Theaetetus flies") says things *that are* (flying exists!), just *different* from the ones that are about Theaetetus.',
    teachingTakeaway:
      '"Not-X" ≠ "Nothingness"; "Not-X" = "Other-than-X." This relational semantics rescues negation and falsehood from Parmenides.',
    distractorAnalysis: {
      0: {
        trapName: 'Democritean Solution Confusion',
        whyTempting: 'Atomists made Void ("what-is-not") real in space.',
        refutation: 'Plato’s Sophist solves predication and falsehood via logical/ontological communion among Forms (symplokē eidōn), not physical void.',
      },
      1: {
        trapName: 'Sophistic Surrender Trap',
        whyTempting: 'Protagoras denied the possibility of false belief.',
        refutation: 'Refuting the sophist’s claim that falsehood is impossible is the *entire point* of the Sophist dialogue.',
      },
      3: {
        trapName: 'Eleatic Submission',
        whyTempting: 'Parmenides banned "is not."',
        refutation: 'The Stranger explicitly commits "parricide" (241d) against Parmenides to vindicate meaningful negative statements.',
      },
    },
  },
  {
    id: 'west-q77',
    number: 77,
    tier: 'Advanced',
    subfield: 'plato-aristotle',
    topic: 'Aristotle on Akrasia (Weakness of Will)',
    sourceAnchor: 'Aristotle, Nicomachean Ethics VII.3, 1146b31–1147b19',
    stem: 'How does Aristotle’s account of akrasia (weakness of will) in Nicomachean Ethics VII.3 refine—rather than simply discard—Socrates’s famous denial that anyone acts knowingly against the better?',
    options: [
      'He distinguishes *possessing* universal moral knowledge from *exercising* it actively in the concrete practical syllogism, showing appetite clouds perception of the minor premise ("this sweet thing here is unhealthy") like sleep or drunkenness.',
      'He agrees fully with Socrates that no human being has ever succumbed to temptation while knowing a prohibition.',
      'He argues reason is a passive slave with zero cognitive input during practical deliberation.',
      'He explains akrasia as temporary demonic possession external to human character.',
    ],
    correctIndex: 0,
    correctExplanation:
      'At EN VII.3 (1147a10–b17), Aristotle avoids calling Socrates flatly wrong: the akratic agent has the universal major premise ("sweets are bad for me") stored dispositionally, yet passion disrupts actualization of the perceptual minor premise ("this here is sweet-forbidden"), yielding a competing appetitive syllogism ("everything sweet is pleasant; this is sweet").',
    teachingTakeaway:
      'Akrasia isn’t clear-eyed rejection of universal knowledge; it’s knowing universally while appetite hijacks the particular minor premise.',
    distractorAnalysis: {
      1: {
        trapName: 'Pure Socratic Intellectualism',
        whyTempting: 'Aristotle says Socrates’s view gets something right at the very end of VII.3.',
        refutation: 'Aristotle explicitly criticizes Socrates at VII.2 (1145b27) for "conflicting starkly with the appearances" (phainomena).',
      },
      2: {
        trapName: 'Humean Projection',
        whyTempting: 'Hume famously called reason the slave of the passions.',
        refutation: 'For Aristotle, rational *boulesis* and practical syllogism genuinely command action in virtuous and continent agents.',
      },
      3: {
        trapName: 'Poetic Externalization',
        whyTempting: 'Homeric characters blame Ate or gods for folly.',
        refutation: 'Aristotle analyzes akrasia strictly via internal psychological conflict and culpable character habits.',
      },
    },
  },
  {
    id: 'west-q78',
    number: 78,
    tier: 'Advanced',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Stoic Oikeiōsis (Moral Appropriation)',
    sourceAnchor: 'Hierocles (apud Stobaeus); Cicero, De Finibus III.16–22; Diogenes Laertius 7.85–86',
    stem: 'What role does the Stoic concept of oikeiōsis ("appropriation" or "becoming akin") play in bridging infant biological instinct to universal cosmopolitan justice?',
    options: [
      'It trains citizens to love only their blood relatives while treating foreigners as natural enemies.',
      'It requires erasing all attachment to bodily survival through solitary monastic fasting.',
      'It argues morality is an unnatural social contract invented to restrain predatory instincts.',
      'It traces how primary impulse to preserve one’s own constitution matures through reason into recognizing rational order itself—and progressively drawing concentric circles of strangers inward into kinship.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Stoics reject Epicurus’s claim that infants seek pleasure first (DL 7.85); rather, nature endears each creature to its own constitution (oikeiōsis). As reason matures, the agent comes to prize rational consistency (homologia) above mere biological preservation and (as Hierocles visualizes) pulls outer human circles inward toward family.',
    teachingTakeaway:
      'Oikeiōsis turns self-concern upside-out: maturing reason expands "mine" from body -> family -> fellow rational citizens of the cosmos.',
    distractorAnalysis: {
      0: {
        trapName: 'Parochial Inversion',
        whyTempting: 'Oikos means "household," suggesting familial preference.',
        refutation: 'Hierocles’s concentric circles expressly aim to expand familial concern outward to *all* humanity (cosmopolitanism).',
      },
      1: {
        trapName: 'Anti-Natural Asceticism',
        whyTempting: 'Late Stoics downplay bodily luxuries.',
        refutation: 'Oikeiōsis begins by affirming nature’s basic drive for self-preservation as genuine natural appropriateness.',
      },
      2: {
        trapName: 'Hobbesian/Glauconian Contract Swap',
        whyTempting: 'Contractarianism derives justice from fear of harm.',
        refutation: 'Stoics argue social affinity and cosmopolitan justice grow organically out of human *nature*, not artificial fear.',
      },
    },
  },
  {
    id: 'west-q79',
    number: 79,
    tier: 'Advanced',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Plotinus’s One Beyond Being and Intellect',
    sourceAnchor: 'Plotinus, Enneads V.1.8, V.3.10–13, VI.9.3',
    stem: 'Why does Plotinus insist that the First Principle—the One (to Hen)—cannot be identified even with Aristotle’s self-thinking Mind (Nous) or Plato’s totality of Forms?',
    options: [
      'Because any thinking intellect necessarily involves a duality between thinker and object thought, whereas whatever is truly first and unconditionally simple must transcend all multiplicity, form, and determinate Being.',
      'Because Plotinus rejected Plato’s Republic and declared intelligence an accidental evil.',
      'Because the One is simply the physical sun in the astronomical sky.',
      'Because Plotinus adopted Epicurean materialism regarding ultimate reality.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Adapting Plato’s Republic 509b ("beyond being"—epekeina tēs ousias) and Parmenides First Hypothesis, Plotinus argues in Enneads V.3 and VI.9 that even Nous ("thinking thinking itself") contains a subject-object split and a plurality of Forms; hence the absolute source must be strictly non-composite One beyond determinate Being.',
    teachingTakeaway:
      'No duality can be ultimate: even "I think myself" splits subject from object, so the One stands above Nous and Being.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Platonic Misreading',
        whyTempting: 'Placing the One above Intellect might look like downgrading Plato’s Forms.',
        refutation: 'Plotinus reveres Intellect/Forms as the second hypostasis and explicitly draws his "beyond being" principle from Plato’s Republic VI.',
      },
      2: {
        trapName: 'Literal Solar Confusion',
        whyTempting: 'Plato and Plotinus constantly use the sun as an analogy for emanative light.',
        refutation: 'The physical sun is a bodily image of the intelligible Good/One, never the transcendent One itself.',
      },
      3: {
        trapName: 'Materialist Inversion',
        whyTempting: 'Both systems predate modern dualism.',
        refutation: 'Plotinus relentlessly refutes Stoic and Epicurean materialism throughout the Enneads (e.g., IV.7).',
      },
    },
  },
  {
    id: 'west-q80',
    number: 80,
    tier: 'Advanced',
    subfield: 'medieval-scholasticism',
    topic: 'Al-Ghazālī’s Critique of Necessary Causation',
    sourceAnchor: 'Al-Ghazālī, Tahāfut al-Falāsifa (Incoherence of the Philosophers), 17th Discussion',
    stem: 'What is Al-Ghazālī’s primary philosophical target in the famous Seventeenth Discussion ("On Causality and Miracles") of The Incoherence of the Philosophers?',
    options: [
      'The legitimacy of deductive Aristotelian syllogisms in geometry.',
      'The existence of any regular empirical succession in everyday physical observations.',
      'The claim that natural things like fire and cotton possess an *intrinsic, logically necessary* causal connection preventing God from ever suspending ordinary natural sequences (e.g., miracles).',
      'The belief that God is an omnipotent rational creator.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Al-Ghazālī argues against Ibn Sīnā’s necessitarianism: observation only registers *concomitance* (burning happens *at* contact with fire, *ʿinda*hu), never *necessary production* (*bi-hi*). Because cotton-fire non-burning is logically consistent, God may preserve regular custom (*ʿāda*) normally while remaining free to suspend it.',
    teachingTakeaway:
      'Observation shows "fire *with* burning," never "fire *must* burn": contingency preserves divine freedom against necessitarianism.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Logic Myth',
        whyTempting: 'People misread "Incoherence of the Philosophers" as anti-rational.',
        refutation: 'Al-Ghazālī warmly endorsed Aristotelian logic (writing Miʿyār al-ʿIlm) and attacked only specific Aristotelian-Neoplatonic metaphysical dogmas.',
      },
      1: {
        trapName: 'Chaotic World Misreading',
        whyTempting: 'Denying necessary natural powers sounds like denying order.',
        refutation: 'Al-Ghazālī affirms stable God-ordained empirical regularity (*ʿāda* / custom) sufficient for ordinary science and practical life.',
      },
      3: {
        trapName: 'Theological Inversion',
        whyTempting: 'He debated religious philosophers.',
        refutation: 'Protecting God’s voluntary omnipotence and miracles against Avicenna’s eternal necessary emanation is Al-Ghazālī’s explicit goal.',
      },
    },
  },
  {
    id: 'west-q81',
    number: 81,
    tier: 'Advanced',
    subfield: 'medieval-scholasticism',
    topic: 'Averroes on Revelation, Taʾwīl, and Single Truth',
    sourceAnchor: 'Averroes (Ibn Rushd), Faṣl al-Maqāl (Decisive Treatise)',
    stem: 'In his Decisive Treatise (Faṣl al-Maqāl), how does Averroes resolve apparent conflicts between demonstrated philosophical truth and revealed scripture—and why is the Latin "Double Truth" accusation historically inaccurate?',
    options: [
      'Because "truth cannot contradict truth": when rigorous demonstration conflicts with literal scripture, scripture’s inner meaning must be interpreted allegorically (taʾwīl) by qualified scholars—never holding two contradictory propositions true simultaneously.',
      'Because Averroes explicitly taught that a proposition can be logically false in philosophy yet literally true in theology.',
      'Because Averroes ordered philosophers to abandon Aristotle whenever scripture uses physical metaphors.',
      'Because he urged ordinary uneducated citizens to learn metaphysics before practicing religious law.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Averroes famously proclaims "Truth does not oppose truth, but agrees with it and bears witness to it" (Faṣl al-Maqāl §18). Different pedagogical methods (demonstrative, dialectical, rhetorical) address different capacities; literal discrepancies call for scholarly allegorical interpretation (*taʾwīl*), never contradicting truth.',
    teachingTakeaway:
      'One truth, three pedagogical registers: Averroes harmonizes revelation and reason through *taʾwīl* rather than splitting truth in two.',
    distractorAnalysis: {
      1: {
        trapName: '1277 Parisian Distortion',
        whyTempting: 'Bishop Tempier condemned the supposed "Double Truth" doctrine in 1277, blaming Averroists.',
        refutation: 'Neither Averroes nor Siger of Brabant ever affirmed "Double Truth"; Averroes explicitly upholds single non-contradictory truth.',
      },
      2: {
        trapName: 'Literalist Fideism Swap',
        whyTempting: 'Some theologians demanded literal reading over philosophy.',
        refutation: 'Averroes treats demonstrative science as compulsory where possible, requiring literal scripture to yield to *taʾwīl*.',
      },
      3: {
        trapName: 'Pedagogical Flattening',
        whyTempting: 'Enlightenment thinkers democratized philosophy.',
        refutation: 'Averroes strictly warns *against* exposing subtle allegorical *taʾwīl* to non-demonstrative audiences lest it undermine moral trust.',
      },
    },
  },
  {
    id: 'west-q82',
    number: 82,
    tier: 'Advanced',
    subfield: 'medieval-scholasticism',
    topic: 'Maimonides’s Negative Theology',
    sourceAnchor: 'Moses Maimonides, Guide of the Perplexed I.51–60',
    stem: 'Why does Moses Maimonides argue in The Guide of the Perplexed that literal positive essential attributes (like "God is wise" or "God is powerful") threaten divine unity?',
    options: [
      'Because Maimonides holds that God possesses finite physical limbs that change over time.',
      'Because Maimonides believes words have univocal identical meaning whether said of rocks or of God.',
      'Because Judaism forbids studying logic, leaving silence as a purely irrational leap.',
      'Because any positive essential predicate introduces real composition between subject and attribute—so we must read them either as attributes of *action* (what God produces) or as *negations* removing imperfection.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Guide I.51–58, Maimonides contends that positive essential attributes either imply multiple distinct realities inside God (violating absolute simplicity) or reduce God to creaturely categories (pure equivocation); thus "God is living/wise" negates deadness/ignorance (apophatic) or describes cosmic effects (attributes of action).',
    teachingTakeaway:
      'Maimonidean negative theology clears anthropomorphic idols by denying defects rather than describing God’s inner essence.',
    distractorAnalysis: {
      0: {
        trapName: 'Anthropomorphic Inversion',
        whyTempting: 'Biblical verses describe God’s hand or anger.',
        refutation: 'Part I of Maimonides’s Guide systematically decodes biblical corporeal terms to *eliminate* literal physicality.',
      },
      1: {
        trapName: 'Scotistic Univocity Swap',
        whyTempting: 'Duns Scotus later argued for univocal concepts of being.',
        refutation: 'Maimonides takes the opposite extreme from univocity (and even from Aquinas’s analogy): absolute equivocation of essential terms (Guide I.56).',
      },
      2: {
        trapName: 'Anti-Rational Fideism',
        whyTempting: 'Apophatic silence can sound anti-intellectual.',
        refutation: 'Maimonides treats rigorous logical demonstration and scientific study as essential prerequisites for true knowledge of God.',
      },
    },
  },
  {
    id: 'west-q83',
    number: 83,
    tier: 'Advanced',
    subfield: 'early-modern',
    topic: 'Spinoza’s Conatus Doctrine',
    sourceAnchor: 'Spinoza, Ethics IIIp6–p9, IVp18s',
    stem: 'How does Spinoza’s doctrine of conatus ("each thing, as far as it can by its own power, strives to persevere in its being") break with Aristotelian teleology?',
    options: [
      'It holds that striving belongs only to conscious human souls choosing transcendent supernatural ends.',
      'It derives striving non-teleologically from a finite mode’s actual essence expressing God’s infinite power—functioning like physical inertia rather than pulling toward future final causes.',
      'It asserts that bodies naturally strive toward annihilation and rest at the center of the earth.',
      'It limits conatus strictly to biological organisms, excluding stones, ideas, and states.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Ethics IIIp6–7, conatus is nothing over and above the "actual essence" of any finite mode (mind or body), expressing God’s active power: just as nothing destroys itself from within (IIIp4), each mode resists external destruction inertially without appealing to future Aristotelian final causes (which Ethics I Appendix condemns as anthropocentric projections).',
    teachingTakeaway:
      'Spinoza’s conatus is ontological inertia, not Aristotelian longing for a cosmic finish line.',
    distractorAnalysis: {
      0: {
        trapName: 'Voluntaristic Dualism',
        whyTempting: 'In English "striving" sounds like conscious deliberate effort.',
        refutation: 'Spinoza applies conatus universally to every finite mode ("unaquaeque res"), human or non-human, without libertarian choice.',
      },
      2: {
        trapName: 'Peripatetic Natural Place Error',
        whyTempting: 'Aristotelian earth falls toward the cosmos center to rest.',
        refutation: 'Spinoza adopts Cartesian inertial physics (IIp13 Lemmas) where every state persists until acted upon externally.',
      },
      3: {
        trapName: 'Vitalist Restriction',
        whyTempting: 'Self-preservation is easiest to picture in animals.',
        refutation: 'Because Nature is unified under IIIp6, conatus characterizes every mode—ideas, physical bodies, and political collectives alike.',
      },
    },
  },
  {
    id: 'west-q84',
    number: 84,
    tier: 'Advanced',
    subfield: 'early-modern',
    topic: 'Thomas Reid’s Critique of the Way of Ideas',
    sourceAnchor: 'Thomas Reid, Inquiry into the Human Mind VI.20; Essays on the Intellectual Powers II.7–14',
    stem: 'What foundational premise shared by Descartes, Locke, Berkeley, and Hume does Thomas Reid diagnose as the root engine generating external-world skepticism?',
    options: [
      'The belief that inductive probability can guide practical survival.',
      'The assumption that human memory preserves past sensory impressions reliably.',
      'The "Theory of Ideas" (representationalism): claiming the *immediate* objects of perception and thought are inner mental images ("ideas") rather than external physical things themselves.',
      'The assertion that mathematics deals with necessary relations among quantities.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Reid identifies a single shared culprit across Early Modern philosophy from Descartes to Hume: the assumption that the mind never perceives trees or tables directly, only inner proxy "ideas." Once you erect that inner veil, Locke struggles to infer causes, Berkeley discards matter, and Hume dissolves the mind itself—so Reid dismantles the veil via direct realism.',
    teachingTakeaway:
      'Skepticism wasn’t Hume’s perverse invention; Reid shows it is the logical consequence of Locke and Descartes’s "Way of Ideas."',
    distractorAnalysis: {
      0: {
        trapName: 'Practical Trust Inversion',
        whyTempting: 'Reid appeals to "Common Sense" principles of human nature.',
        refutation: 'Reid endorses trusting natural inductive and perceptual faculties as reliable starting points, not as sources of skepticism.',
      },
      1: {
        trapName: 'Memory Skepticism Swap',
        whyTempting: 'Reid discusses memory in Essays III.',
        refutation: 'Reid defends memory as an immediate direct epistemic faculty alongside perception, opposing the "idea-veil" shared by Locke and Hume.',
      },
      3: {
        trapName: 'Mathematical Detour',
        whyTempting: 'Reid himself worked extensively on geometry of visibles.',
        refutation: 'His skeptical diagnosis targets the representational "Ideal System," not mathematical certainty.',
      },
    },
  },
  {
    id: 'west-q85',
    number: 85,
    tier: 'Advanced',
    subfield: 'kant-german-idealism',
    topic: 'Kant’s First Analogy: Persistence of Substance',
    sourceAnchor: 'Kant, Critique of Pure Reason A182–189/B224–232',
    stem: 'In the First Analogy of Experience, why does Kant argue that something permanent (Substanz) must persist through all observable change in appearances?',
    options: [
      'Because time itself cannot be perceived directly, so distinguishing objective simultaneous coexistence from objective temporal succession (alteration rather than sheer replacement) requires a persistent substratum as the measure of time.',
      'Because empirical chemistry had already proved conservation of mass in Lavoisier’s experiments.',
      'Because Cartesian minds are immortal immaterial substances detectable in outer sense.',
      'Because pure mathematics forbids any object from changing spatial coordinates.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Our apprehension of appearances is always successive (moving eye across a house or watching a log burn). Since empty time itself isn’t an object of perception, Kant proves we can only determine objective duration, coexistence, and alteration (as changing states of an enduring thing) relative to a permanent substrate of the real in appearance (Substanz).',
    teachingTakeaway:
      'Only the permanent can alter: without an enduring substratum, you wouldn’t perceive *change*—just disconnected pop-ups out of nothing.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Induction Collapse',
        whyTempting: 'Kant aligns the First Analogy with conservation of matter.',
        refutation: 'As a synthetic a priori principle of pure understanding, the First Analogy is a transcendental condition *enabling* physics, not an empirical chemistry result.',
      },
      2: {
        trapName: 'Paralogism Trap',
        whyTempting: 'Rational psychologists inferred an immortal soul-substance.',
        refutation: 'Kant’s Paralogisms dismantle that inference; permanent substance in the First Analogy is strictly phenomenal (extended persistent matter), not a bare mental soul.',
      },
      3: {
        trapName: 'Eleatic Stasis Misreading',
        whyTempting: 'Parmenides used permanence to deny change.',
        refutation: 'Kant argues the exact reverse: persistence of substance is the necessary *condition* making objective empirical change intelligible.',
      },
    },
  },
  {
    id: 'west-q86',
    number: 86,
    tier: 'Advanced',
    subfield: 'kant-german-idealism',
    topic: 'Schelling’s Naturphilosophie and Identity Philosophy',
    sourceAnchor: 'F. W. J. Schelling, Ideas for a Philosophy of Nature (1797); System of Transcendental Idealism (1800)',
    stem: 'How does Schelling’s early Naturphilosophie correct what he regarded as the one-sidedness of Fichte’s subjective idealism?',
    options: [
      'By declaring nature to be merely an unconscious dead obstacle posited solely for human moral exertion.',
      'By returning to Newtonian corpuscular mechanism devoid of organic teleology.',
      'By denying human consciousness any autonomy in knowing nature.',
      'By treating nature not as dead "Not-I," but as autonomous living self-organizing productivity ("visible Spirit") complementary to mind ("invisible Nature"), both grounded in absolute Identity.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Whereas Fichte treated nature instrumentally as inert resistance (Nicht-Ich) for the finite ego’s striving, Schelling develops Naturphilosophie alongside transcendental philosophy: both show how unconscious productivity in nature dynamically ascends through polarity toward conscious spirit—rooted in an Absolute Indifference/Identity of subject and object.',
    teachingTakeaway:
      'Fichte: Nature is merely the I’s gym equipment. Schelling: Nature is slumbering Spirit awakening into self-consciousness.',
    distractorAnalysis: {
      0: {
        trapName: 'Fichtean Confusion',
        whyTempting: 'Fichte and early Schelling were allies at Jena.',
        refutation: 'Treating nature as a mere moral obstacle is precisely the Fichtean reduction Schelling rebelled against.',
      },
      1: {
        trapName: 'Mechanistic Reductionism',
        whyTempting: 'Schelling studied contemporary physics, chemistry, and electricity closely.',
        refutation: 'He reinterpreted magnetic, electrical, and organic phenomena dynamically against dead billiard-ball mechanism.',
      },
      2: {
        trapName: 'Deterministic Fatalism',
        whyTempting: 'Schelling admired Spinoza’s substance.',
        refutation: 'Schelling fused Spinozistic organic unity with Kantian-Fichtean freedom, preserving artistic and moral creativity.',
      },
    },
  },
  {
    id: 'west-q87',
    number: 87,
    tier: 'Advanced',
    subfield: 'early-analytic',
    topic: 'Frege’s Concept/Object Asymmetry and Anti-Psychologism',
    sourceAnchor: 'Gottlob Frege, "On Concept and Object" (1892); Foundations of Arithmetic §x',
    stem: 'Why does Frege insist in "On Concept and Object" that concepts are fundamentally "unsaturated" (ungesättigt) functions, and why does that generate the famous "concept horse" paradox?',
    options: [
      'Because concepts are vague private mental pictures floating in human brains.',
      'Because a concept is essentially predicative/incomplete—needing an object-argument to yield a truth-value—so any grammatical singular term like "the concept horse" paradoxically designates an *object*, not a concept.',
      'Because Frege believed ordinary English nouns cannot refer to physical animals at all.',
      'Because concepts and objects are completely interchangeable terms with identical logical grammar.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Frege models concepts mathematically on functions like `() is a horse`: it has an empty slot (`ungesättigt`) waiting for a saturated object (`Bucephalus`). Yet because singular noun phrases ("the concept horse") behave grammatically as saturated names of objects, Frege famously concedes that language strains to talk about concepts without turning them into objects.',
    teachingTakeaway:
      'Saturated Object (`Caesar`) + Unsaturated Concept (`() conquered Gaul`) = Truth-Value; never put a concept into an object’s slot unchanged.',
    distractorAnalysis: {
      0: {
        trapName: 'Psychologism Relapse',
        whyTempting: 'Everyday English calls mental notions "concepts."',
        refutation: 'Frege relentlessly fought psychologism: concepts are objective logical functions, utterly independent of private mental images.',
      },
      2: {
        trapName: 'Anti-Realist Linguistic Trap',
        whyTempting: 'The paradox mentions "horse."',
        refutation: 'Frege has zero trouble referring to physical horses; the puzzle specifically affects metalinguistic talk about the *concept* itself.',
      },
      3: {
        trapName: 'Symmetric Term-Logic Error',
        whyTempting: 'Traditional Aristotelian term logic treats subject and predicate symmetrically (both "terms").',
        refutation: 'Frege’s revolutionary breakthrough was replacing symmetric term logic with asymmetric function-argument analysis.',
      },
    },
  },

  // ================= SET II: EXPERT (Q88 - Q100) =================
  {
    id: 'west-q88',
    number: 88,
    tier: 'Expert',
    subfield: 'presocratics-eleatics',
    topic: 'Melissus of Samos’s Modification of Parmenides',
    sourceAnchor: 'Melissus of Samos, DK 30 B2–B7, B9',
    stem: 'How does Melissus of Samos crucially alter Parmenides’s characterization of What-Is (to eon) in fragments B2–B4 and B9?',
    options: [
      'He reintroduces cosmic Fire and Water as cyclical elemental archai.',
      'He claims What-Is is a finite sphere occupying a small corner of infinite empty space.',
      'He infers from the impossibility of coming-to-be and limits ("nothing external could bound it") that What-Is must be spatially *infinite* (apeiron) as well as temporally eternal and incorporeal (lacking thickness/parts).',
      'He abandons Eleatic monism altogether to defend Leucippus’s atoms.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Whereas Parmenides described What-Is as "like the bulk of a well-rounded ball" (DK 28 B8.43—bounded in completeness), Melissus argues (DK 30 B2–B4) that having no beginning or end in time implies having no spatial limits either (otherwise empty non-being would bound it!), making What-Is spatially infinite (apeiron), one, motionless, and (B9) free of bodily thickness/parts.',
    teachingTakeaway:
      'Parmenides: timelessly invariant like a complete sphere. Melissus: literally infinitely extended through infinite time, with no parts.',
    distractorAnalysis: {
      0: {
        trapName: 'Ionian Regression',
        whyTempting: 'Melissus hailed from Ionian Samos, near Miletus.',
        refutation: 'Despite his Ionian origin, Melissus defended strict Eleatic monism and dismissed sensory elements completely (B8).',
      },
      1: {
        trapName: 'Void-Bounded Confusion',
        whyTempting: 'Democritus placed finite spheres in infinite void.',
        refutation: 'Melissus explicitly rejected void (B7.7) precisely to deduce spatial infinity against boundedness.',
      },
      3: {
        trapName: 'Atomist Inversion',
        whyTempting: 'Melissus’s argument "if there were many, each would have to be like the One" (B8) historically inspired atomism.',
        refutation: 'Melissus used B8 as a *reductio* against plurality; Leucippus inverted that reductio into atoms.',
      },
    },
  },
  {
    id: 'west-q89',
    number: 89,
    tier: 'Expert',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Parmenides: Sail Dilemma and Two-Worlds Separation',
    sourceAnchor: 'Plato, Parmenides 130e–135c',
    stem: 'In Plato’s Parmenides (133a–135c), what "greatest difficulty" (megistē aporia) follows if Forms exist strictly "in themselves" (auto kath’ hauto) wholly isolated from our sensible world?',
    options: [
      'Relative Forms (like Mastership/Slavery) correlate solely with each other and human knowledge correlates solely with human truths, severing us from knowing the Forms—and even severing God’s Form of Knowledge from knowing human affairs.',
      'Sensible particulars immediately swallow the Forms like physical sails ripped in half.',
      'Every Form dissolves into random Heraclitean flux inside water.',
      'Only mathematical numbers remain knowable while ethical Forms turn into linguistic conventions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'After the Sail Dilemma (whole-vs.-part participation, 131a–c) and Third Man Regresses (132a–133a), Parmenides springs the "Two-Worlds" isolation crisis (133b–134e): if Forms relate purely to Forms (Master-itself to Slave-itself) and human tokens relate solely to tokens, then human knowledge cannot reach Forms—and divine Knowledge-itself cannot know our mortal realm.',
    teachingTakeaway:
      'Extreme separation (khōrismos) makes Forms both epistemically unreachable by humans and causally blind to particulars.',
    distractorAnalysis: {
      1: {
        trapName: 'Sail Analogy Conflation',
        whyTempting: 'The Sail Analogy appears just two pages earlier at 131b–c.',
        refutation: 'The Sail Analogy targets spatial whole/part participation; the "greatest difficulty" (133a–134e) is specifically epistemic/relational isolation.',
      },
      2: {
        trapName: 'Cratylus Distortion',
        whyTempting: 'Plato warns at 135c that without Forms, all discourse perishes.',
        refutation: 'Parmenides does not turn Forms into flux; he warns that without revising participation, strict isolation makes Forms unknowable.',
      },
      3: {
        trapName: 'Middle-Late Split Error',
        whyTempting: 'Plato explores mathematical intermediates and ontology later in Philebus.',
        refutation: 'The 133a–134e aporia hits *all* separated Forms indiscriminately—Mastership, Knowledge, Justice, Beauty alike.',
      },
    },
  },
  {
    id: 'west-q90',
    number: 90,
    tier: 'Expert',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Metaphysics Theta: Kinēsis vs. Energeia',
    sourceAnchor: 'Aristotle, Metaphysics IX (Θ).6, 1048b18–35',
    stem: 'Using the grammatical aspect test in Metaphysics Θ.6 ("one is seeing and at the same time has seen"), how does Aristotle distinguish energeia (actuality/activity) from kinēsis (process/motion)?',
    options: [
      'Kinēsis happens instantaneously outside time, whereas energeia always takes hours to finish.',
      'Energeia belongs only to dead physical stones, whereas kinēsis belongs exclusively to God.',
      'Kinēsis and energeia are identical synonyms for physical locomotion across space.',
      'Kinēsis is incomplete and ceases upon reaching an external end (while building a house, you have not yet built it), whereas energeia contains its end within itself and is complete at every instant (seeing, thinking, living well).',
    ],
    correctIndex: 3,
    correctExplanation:
      'In the celebrated passage at Met. Θ.6 (1048b18–35), Aristotle distinguishes incomplete motions (learning, slimming, walking, house-building—where present continuous excludes perfect completed state) from self-contained *energeiai* (seeing, understanding, living well, being happy), where "at the same time one sees and has seen."',
    teachingTakeaway:
      'Kinēsis aims outside itself and dies when finished; energeia *is* its own completion at every living moment (crucial for eudaimonia & God!).',
    distractorAnalysis: {
      0: {
        trapName: 'Temporal Inversion',
        whyTempting: 'Aristotle notes elsewhere that seeing doesn’t unfold through successive incomplete parts.',
        refutation: 'House-building (kinēsis) requires extended temporal stages to reach completion; energeia does not need to wait until an endpoint to count as complete.',
      },
      1: {
        trapName: 'Prime Mover Reversal',
        whyTempting: 'Aristotle’s God is pure actuality.',
        refutation: 'Because God is pure *energeia* (living contemplative activity) without *kinēsis* (incomplete change), the option reverses Aristotle’s theology.',
      },
      2: {
        trapName: 'Colloquial Equivocation',
        whyTempting: 'In Physics III, Aristotle loosely connects kinēsis with incomplete entelecheia.',
        refutation: 'Metaphysics Θ.6 sharply divides incomplete *kinēsis* from complete *energeia* precisely to prevent this conflation.',
      },
    },
  },
  {
    id: 'west-q91',
    number: 91,
    tier: 'Expert',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Stoic Incorporeal Lekta (Sayables)',
    sourceAnchor: 'Sextus Empiricus, Against the Mathematicians VIII.11–12; Diogenes Laertius 7.63',
    stem: 'Within Stoic ontology—which holds that only bodies (sōmata) can act or be acted upon—what ontological status and semantic role belongs to a lekton ("sayable")?',
    options: [
      'It is a microscopic corporeal breath-particle vibrating inside the listener’s eardrum.',
      'It is an *incorporeal* (asōmaton) subsisting according to a rational impression—serving as the objective propositional meaning (distinct from spoken physical sound and physical referent) that alone is true or false.',
      'It is a transcendent Platonic Form dwelling outside space and time in heaven.',
      'It is a meaningless grunt uttered before rational language developed.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sextus (M VIII.11–12) preserves the Stoic semantic triad: the spoken utterance (*sēmainon*, a physical body of air), the external object (*tynchanon*, e.g. Dion himself, a physical body), and the signified *lekton* ("that which is signified"—an incorporeal *asōmaton* subsisting with rational thought). Only complete lekta (axiōmata) bear truth-values.',
    teachingTakeaway:
      'Greek and barbarian hear the same physical sound (*phōnē*), yet only the Greek grasps the incorporeal *lekton*—precursor to Frege’s Sinn/proposition!',
    distractorAnalysis: {
      0: {
        trapName: 'Physical Sound Conflation',
        whyTempting: 'Stoics are strict corporealists about causes and speech.',
        refutation: 'The *spoken sound* is a corporeal pneuma-body, precisely why Stoics had to classify the *lekton* (along with void, place, time) as one of four *incorporeals*.',
      },
      2: {
        trapName: 'Platonic Realism Swap',
        whyTempting: 'Both Platonic Forms and Fregean senses are non-physical meanings.',
        refutation: 'Stoics ridiculed transcendent Forms; incorporeal lekta merely "subsist" (hyphistasthai) dependent on rational impressions, not as self-standing cosmic archetypes.',
      },
      3: {
        trapName: 'Pre-Linguistic Error',
        whyTempting: 'Impressions occur in infants and animals.',
        refutation: 'Stoics explicitly restrict lekta to *rational* impressions capable of being articulated in propositional speech.',
      },
    },
  },
  {
    id: 'west-q92',
    number: 92,
    tier: 'Expert',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Proclus’s Triadic Causation',
    sourceAnchor: 'Proclus, Elements of Theology §§25–39',
    stem: 'How does Proclus’s triadic law of causation (monē, proodos, epistrophē) explain why emanation from a higher principle neither depletes the cause nor disconnects the effect?',
    options: [
      'The cause empties itself completely into the effect and ceases to exist once creation ends.',
      'Effects separate from their causes permanently and achieve full perfection by ignoring their source.',
      'Every productive effect simultaneously *remains* rooted in its cause (monē), *proceeds* outward in likeness/difference (proodos), and *reverts* back toward its source for perfection (epistrophē).',
      'Only corporeal physical gears transmit motion mechanically from higher to lower spheres.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Elements of Theology Prop. 35, Proclus synthesizes Plotinian emanation into a timeless structural triad: remaining (monē) preserves undiminished identity in the cause; procession (proodos) produces distinct plurality through likeness; reversion (epistrophē) turns the effect back to its source as its good, completing a metaphysical circuit.',
    teachingTakeaway:
      'Remaining + Procession + Reversion = Proclus’s closed ontological circle: nothing leaves home completely, and nothing fulfills itself without turning back.',
    distractorAnalysis: {
      0: {
        trapName: 'Zero-Sum Depletion Trap',
        whyTempting: 'Physical pouring empties a pitcher.',
        refutation: 'Proclus (§§26–27) proves intelligible causes produce *undiminished* solely through superabundance while remaining unchanged.',
      },
      1: {
        trapName: 'Linear Alienation Error',
        whyTempting: 'Biological offspring walk away from parents.',
        refutation: 'Without *epistrophē* (reversion), Proclus argues an effect could never attain unity, intelligibility, or its own good.',
      },
      3: {
        trapName: 'Stoic/Epicurean Physicalism',
        whyTempting: 'Aristotelian celestial spheres move concentrically.',
        refutation: 'Proclus explicitly limits corporeal separation to matter while arguing incorporeal causation is non-spatial and triadic.',
      },
    },
  },
  {
    id: 'west-q93',
    number: 93,
    tier: 'Expert',
    subfield: 'medieval-scholasticism',
    topic: 'Avicenna’s Modal Distinction: Necessary in Itself vs. Through Another',
    sourceAnchor: 'Avicenna (Ibn Sīnā), Metaphysics of al-Shifāʾ I.6–7, VIII.3–4',
    stem: 'In Avicenna’s modal metaphysics, how can the created cosmos (or eternal celestial intellects) be simultaneously "contingent in itself" yet "necessary through another"?',
    options: [
      'Considered solely by its own essence, a finite thing’s existence or non-existence is neither impossible nor required (contingent in itself), yet once its complete sufficient cause (ultimately the Necessary Existent in itself) exists, it exists necessarily through another.',
      'Because Avicenna holds that created things generate their own existence out of absolute nothingness.',
      'Because "necessary through another" means temporally generated at a first moment in time after pre-existing void.',
      'Because Avicenna denies any real distinction between essence (māhiyya) and existence (wujūd) in creatures.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Metaphysics I.6–7, Avicenna anchors the Proof of the Truthful (Burhān al-Ṣiddīqīn) in a three-way modal partition: impossible in itself, contingent/possible in itself (mumkin al-wujūd bi-dhātihi), and necessary in itself (Wājib al-wujūd bi-dhātihi). Any contingent whose cause actually exists becomes *necessary through another* (*bi-ghayrihi*), harmonizing eternal emanation with radical ontological dependence.',
    teachingTakeaway:
      'Ontological contingency ≠ temporal beginning: even an eternal cosmos needs a Necessary Existent if its essence doesn’t entail its own existence.',
    distractorAnalysis: {
      1: {
        trapName: 'Self-Causation Absurdity',
        whyTempting: 'Eternal entities appear self-sufficient.',
        refutation: 'If a contingent thing existed *through itself*, it would already be Necessary in itself—eliminating the distinction Avicenna proves.',
      },
      2: {
        trapName: 'Kalām Temporal Creation Swap',
        whyTempting: 'Al-Ghazālī equated contingency/creation with temporal origination (hudūth).',
        refutation: 'Avicenna explicitly severed modal contingency (dependence on an external cause) from having a temporal start.',
      },
      3: {
        trapName: 'Averroistic Reversal',
        whyTempting: 'Averroes fiercely attacked Avicenna’s essence-existence distinction as a conceptual confusion.',
        refutation: 'Distinguishing *māhiyya* (whatness) from *wujūd* (existence) in all non-divine things is Avicenna’s signature thesis.',
      },
    },
  },
  {
    id: 'west-q94',
    number: 94,
    tier: 'Expert',
    subfield: 'medieval-scholasticism',
    topic: 'Peter Abelard’s Status Theory of Universals',
    sourceAnchor: 'Peter Abelard, Logica Ingredientibus (Glosses on Porphyry)',
    stem: 'How does Peter Abelard’s semantic "status" solution answer Porphyry’s question about universals ("Socrates and Plato agree in being human") without turning humanity into a real shared thing (res)?',
    options: [
      'He concludes that "human" is a mere meaningless puff of vocal wind (flatus vocis) with no objective basis.',
      'He teaches that one identical invisible Platonic substance simultaneously inhabits both Socrates and Plato.',
      'He claims only written ink marks on parchment count as universals, not spoken words or concepts.',
      'He distinguishes *things* from the *condition/status* ("being a human") in which Socrates and Plato agree—which is not an extra shared thing, yet provides an objective cause for imposing a universal name.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Refuting both Roscelin’s crude vocalism and William of Champeaux’s material-essence realism ("every thing is strictly particular"), Abelard argues in Logica Ingredientibus that Socrates and Plato agree in "being human" (*esse hominem*), which he calls their *status*—not a common *res* (thing), yet a real non-arbitrary likeness grounding common predication.',
    teachingTakeaway:
      'Socrates and Plato don’t share a mysterious cosmic *thing* called Humanity; they agree in a *state of affairs* (*status*: being human).',
    distractorAnalysis: {
      0: {
        trapName: 'Roscelinian Caricature',
        whyTempting: 'Abelard studied under Roscelin and is often mislabeled an extreme nominalist.',
        refutation: 'Abelard explicitly refutes Roscelin by insisting universal *sermones* (meaningful words) carry objective semantic causes (*status*).',
      },
      1: {
        trapName: 'William of Champeaux Trap',
        whyTempting: 'William was Abelard’s famous Parisian opponent.',
        refutation: 'Abelard demolished William’s material-essence realism by showing it makes Socrates and Plato literally identical—and simultaneously healthy and sick.',
      },
      2: {
        trapName: 'Anti-Conceptual Reduction',
        whyTempting: 'Medieval terminists analyzed spoken, written, and mental terms.',
        refutation: 'Abelard emphasizes the cognitive *intellectus* (conception by abstraction) paired with *sermo* and objective *status*.',
      },
    },
  },
  {
    id: 'west-q95',
    number: 95,
    tier: 'Expert',
    subfield: 'medieval-scholasticism',
    topic: 'William of Ockham’s Suppositio Theory',
    sourceAnchor: 'William of Ockham, Summa Logicae I.63–66',
    stem: 'How does William of Ockham use the medieval distinction between *personal*, *simple*, and *material* supposition (suppositio) to dismantle Platonic realism as a semantic confusion?',
    options: [
      'By showing that in "Man is a species," the subject has *simple supposition* (standing for a mental concept, not an extra-mental real universal)—whereas realists falsely assume it has *personal supposition* for a shared Platonic nature.',
      'By proving that all nouns in Latin sentences refer exclusively to ink shapes on paper (*material supposition*).',
      'By declaring that mental concepts in the soul are utterly incapable of signifying individual things.',
      'By showing that Duns Scotus’s common natures exist inside rocks independently of thought.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Summa Logicae I.64, Ockham classifies supposition: *personal* ("Man runs"—standing for individual humans Socrates, Plato), *simple* ("Man is a species"—standing for the mental concept/intention of the soul, *not* a real universal), and *material* ("Man has three letters"—standing for the spoken/written word itself). Realists confuse simple supposition with personal reference to an exotic cosmic object.',
    teachingTakeaway:
      'Realism is a syntax error: treating a word standing for a *mental concept* (simple supposition) as naming a *ghostly metaphysical entity*.',
    distractorAnalysis: {
      1: {
        trapName: 'Material-Only Overgeneralization',
        whyTempting: 'Both simple and material supposition are non-personal.',
        refutation: 'Material supposition applies to metalinguistic remarks about the *word-token* ("Man is a noun"); taxonomic statements ("Man is a species") use *simple* supposition for concepts.',
      },
      2: {
        trapName: 'Natural Sign Denial',
        whyTempting: 'Conventional spoken words vary by language.',
        refutation: 'For Ockham, mental concepts are *natural signs* that intrinsically signify all matching external particulars in personal supposition.',
      },
      3: {
        trapName: 'Scotistic Realism Swap',
        whyTempting: 'Scotus defended *natura communis* with less-than-numerical unity.',
        refutation: 'Ockham specifically attacks Scotus’s common nature and formal distinction as incoherent violations of ontological parsimony.',
      },
    },
  },
  {
    id: 'west-q96',
    number: 96,
    tier: 'Expert',
    subfield: 'early-modern',
    topic: 'Descartes’s Fourth Replies on the Real Distinction',
    sourceAnchor: 'Descartes, Fourth Set of Objections and Replies (Arnauld), AT VII 201–203, 220–225',
    stem: 'How does Descartes answer Antoine Arnauld’s objection (comparing mind-without-body to conceiving a right triangle while doubting the Pythagorean theorem) in the Fourth Replies?',
    options: [
      'He concedes Arnauld refuted the Real Distinction and withdraws Meditation VI.',
      'He replies that the Cogito already proved God cannot deceive us into doubting mathematical theorems.',
      'He distinguishes *inadequate/incomplete abstraction* (understanding a triangle partially without its angle-sum property) from conceiving a *complete thing* (res completa): he grasps mind *positively* as a complete thinking thing independently of extension, not merely ignorantly.',
      'He argues that geometrical triangles are actually physical material bodies made of pineal spirits.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Arnauld worried that Descartes merely proved *epistemic* ignorance (I know I think, don’t yet know if I’m extended—like knowing a triangle is right-angled while doubting `a² + b² = c²`). Descartes replies (AT VII 220–225) that you *cannot* clearly conceive a complete right triangle while positively excluding the Pythagorean property—whereas mind and body are conceived completely via mutually exclusive principal attributes (thought vs. extension).',
    teachingTakeaway:
      'Real Distinction isn’t "I don’t notice body"; it is "I grasp thinking as a *complete* essence wholly independent of extension."',
    distractorAnalysis: {
      0: {
        trapName: 'Concession Myth',
        whyTempting: 'Arnauld’s objections were the sharpest Descartes received.',
        refutation: 'While Descartes respected Arnauld deeply, he vigorously defended Meditation VI’s Real Distinction proof in the Fourth Replies.',
      },
      1: {
        trapName: 'Circular Theology Dodge',
        whyTempting: 'Descartes relies on divine veracity in Meditation VI.',
        refutation: 'Arnauld’s triangle analogy challenges the *clarity and completeness* of our concepts, prior to divine power separating them.',
      },
      3: {
        trapName: 'Hobbesian Inversion',
        whyTempting: 'Descartes defines geometric figures via extension.',
        refutation: 'Geometrical essences are immutable true natures (Meditation V), not pineal animal spirits.',
      },
    },
  },
  {
    id: 'west-q97',
    number: 97,
    tier: 'Expert',
    subfield: 'early-modern',
    topic: 'Leibniz on PSR, Moral Necessity, and Infinite Analysis',
    sourceAnchor: 'Leibniz, Monadology §§31–38, 53–55; Theodicy §§230–235',
    stem: 'How does Leibniz’s Principle of Sufficient Reason (PSR) avoid collapsing divine creation into Spinozistic blind logical necessity while banning brute unexplained facts?',
    options: [
      'By distinguishing *metaphysical necessity* (whose opposite implies contradiction) from *moral necessity* (God’s free, infinitely rational choice of the *best* among infinite logically possible worlds).',
      'By insisting God chooses the universe completely at random via an arbitrary blind decree of will (Scotistic/Cartesian voluntarism).',
      'By abandoning the Principle of Sufficient Reason in all contingent historical truths.',
      'By conceding that every logically possible world actually exists simultaneously in space.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Leibniz pairs the Principle of Contradiction (governing necessary truths of reason) with PSR (governing contingent truths of fact, Monadology §§31–36). Other worlds (say, without sin or where Judas stays loyal) remain *logically possible* (non-contradictory), so God isn’t compelled blindly like Spinoza’s God; yet PSR explains *why* this world exists: God’s wisdom morally inclines without logically necessitating the Best.',
    teachingTakeaway:
      'Spinoza: only one world is logically possible. Leibniz: infinitely many worlds are logically possible, and PSR explains why Goodness selects *this* one.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Voluntarism Trap',
        whyTempting: 'Descartes held God created eternal truths by indifferent will.',
        refutation: 'Leibniz fiercely opposed arbitrary "indifference of equilibrium" because an unmotivated choice violates PSR.',
      },
      2: {
        trapName: 'PSR Abandonment Error',
        whyTempting: 'Contingency might seem to require an uncaused gap.',
        refutation: 'For Leibniz, PSR holds *without exception* ("no fact can be real or true without a sufficient reason"), applying specifically to contingent truths!',
      },
      3: {
        trapName: 'Lewisian Modal Realism Swap',
        whyTempting: 'Leibniz is the grandfather of possible-worlds semantics.',
        refutation: 'Possible worlds for Leibniz exist solely as concepts inside God’s understanding; only the single Best world is actualized.',
      },
    },
  },
  {
    id: 'west-q98',
    number: 98,
    tier: 'Expert',
    subfield: 'kant-german-idealism',
    topic: 'Kant’s Third Critique: Natural Ends and Teleological Antinomy',
    sourceAnchor: 'Kant, Critique of the Power of Judgment §§64–78',
    stem: 'In the Critique of Teleological Judgment (§§64–78), how does Kant resolve the Antinomy between mechanical explanation of nature and teleological judgment of living organisms (Naturzwecke)?',
    options: [
      'He proves empirically that tiny vitalistic souls physically push molecules inside oak trees.',
      'He concludes biological organs are literal miracles violating Newtonian mechanics.',
      'He argues mechanistic physics completely reduces self-reproducing organisms to billiard-ball determinism.',
      'He reframes both principles as *regulative maxims* of reflective judgment ("judge mechanically as far as possible, yet judge organisms *as if* designed") rather than contradictory *constitutive* metaphysical claims about things-in-themselves.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Unlike a watch (whose parts work externally), an organism is simultaneously "cause and effect of itself" (§64: growth, repair, reproduction), baffling pure bottom-up mechanism (§75: "never a Newton of a blade of grass"). Kant resolves the Antinomy (§§70–78) by treating mechanism and teleology as complementary *regulative* guides for our discursive intellect, while leaving room for a unified supersensible ground.',
    teachingTakeaway:
      'Constitutive contradiction -> Regulative partnership: pursue mechanical causes everywhere, while using purposiveness heuristically to identify living systems.',
    distractorAnalysis: {
      0: {
        trapName: 'Hylozoism / Vitalism Trap',
        whyTempting: 'Kant calls organisms "self-organizing beings."',
        refutation: 'Kant explicitly rejects hylozoism (life injected into inert matter) at §65 and §73 as ruining natural science.',
      },
      1: {
        trapName: 'Supernatural Intervention Error',
        whyTempting: 'Purposiveness evokes intelligent design.',
        refutation: 'Kant’s teleology is *immanent* heuristic fitness for scientific investigation, never empirical invocation of divine miracles.',
      },
      2: {
        trapName: 'Mechanical Reductionism',
        whyTempting: 'Kant is a champion of Newtonian physics in the First Critique.',
        refutation: 'In §75 Kant famously insists human reason can *never* hope to explain even a blade of grass solely by blind mechanical laws.',
      },
    },
  },
  {
    id: 'west-q99',
    number: 99,
    tier: 'Expert',
    subfield: 'kant-german-idealism',
    topic: 'Hegel’s Science of Logic: Being, Nothing, Becoming',
    sourceAnchor: 'Hegel, Science of Logic (Doctrine of Being, Book I, Section 1, Chapter 1)',
    stem: 'Why does Hegel’s Science of Logic assert that completely indeterminate "Pure Being" immediately passes over into "Nothing," and why is "Becoming" (Werden) their first concrete truth?',
    options: [
      'Because Hegel embraces mystical nihilism claiming nothing in the universe genuinely exists.',
      'Because "Pure Being" stripped of every determinate quality has zero content to think or distinguish—so thinking pure immediacy collapses into Nothing, and the restless vanishing of each into the other *is* Becoming.',
      'Because Parmenides already proved Becoming is logically impossible.',
      'Because Hegel starts logic from empirical sense-data of physical apples decaying.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Beginning without presuppositions, thought tries to think sheer "Being, pure being, without any further determination" (SL 21.68). Precisely because it lacks all contrast, structure, or predicate, there is literally *nothing* there to intuit or distinguish from "Nothing"—yet Pure Being and Pure Nothing are meant oppositely, and their immediate mutual vanishing *is* Becoming (Werden), stabilizing next into Determinate Being (*Dasein*).',
    teachingTakeaway:
      'Totally featureless "Being" = "Nothing" in content; only *determinate* difference (Werden -> Dasein) sustains real thinkability.',
    distractorAnalysis: {
      0: {
        trapName: 'Nihilist Misreading',
        whyTempting: 'Equating Being and Nothing sounds like existential nihilism.',
        refutation: 'Becoming immediately preserves *both* Being and Nothing as sublated moments (*Aufhebung*), launching determinate reality (*Dasein*).',
      },
      2: {
        trapName: 'Eleatic Freeze Trap',
        whyTempting: 'Hegel explicitly references Parmenides in the Remarks to Chapter 1.',
        refutation: 'Hegel dialectically *overturns* Parmenides’s static Being by showing pure abstraction turns into its opposite unless mediated by Becoming.',
      },
      3: {
        trapName: 'Empiricist Confusion',
        whyTempting: 'Becoming in everyday speech refers to physical growth.',
        refutation: 'The *Science of Logic* moves strictly in pure conceptual thought-determinations (*Denkbestimmungen*), long before empirical nature or decay.',
      },
    },
  },
  {
    id: 'west-q100',
    number: 100,
    tier: 'Expert',
    subfield: 'early-analytic',
    topic: 'Wittgenstein’s Rule-Following Paradox',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations §§185–202',
    stem: 'In Wittgenstein’s famous rule-following discussion ("add 2" leading a pupil to write 1004 after 1000), what mistake dissolves the paradox that "every course of action can be made out to accord with the rule"?',
    options: [
      'Postulating an unerring private Platonic mental intuition that whispers the correct step inside the mind.',
      'Accepting Kripke’s conclusion that no meaningful mathematical statements can ever be true.',
      'Recognizing that grasping a rule is ultimately *not* an inner act of interpretation (which only breeds another rule needing interpretation), but a mastery of a shared normative *practice* ("obeying a rule" as a custom/technique).',
      'Replacing ordinary arithmetic entirely with behavioral stimulus-response conditioning devoid of normative correctness.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In PI §198–202, Wittgenstein diagnoses the infinite regress of mental "interpretations": any mental formula, diagram, or sign can be variously interpreted. Yet §201 pivots immediately: "What this shows is that there is a way of grasping a rule which is *not* an interpretation, but which is exhibited in what we call \'obeying the rule\' and \'going against it\' in actual cases"—i.e., a shared customary practice.',
    teachingTakeaway:
      'Stop looking for a magical super-interpretation inside your head; rule-following lives in public normative technique and shared forms of life.',
    distractorAnalysis: {
      0: {
        trapName: 'Mental Talismans / Platonist Myth',
        whyTempting: 'We feel as though the whole infinite series were somehow already laid out mentally.',
        refutation: 'Wittgenstein dismantles mental-rail Platonism in §§191–197: no mental image self-applies without practice.',
      },
      1: {
        trapName: 'Semantic Nihilism Attribution',
        whyTempting: 'Saul Kripke framed PI §201 as a dramatic skeptical paradox requiring a "skeptical solution."',
        refutation: 'Even Kripke rejects semantic nihilism; and Wittgenstein’s own §201 sentence 2 says the *skeptical paradox* rested on a misunderstanding ("every interpretation hangs in the air").',
      },
      3: {
        trapName: 'Crude Behaviorism Trap',
        whyTempting: 'Emphasizing public behavior sounds like Skinnerian behaviorism.',
        refutation: 'Wittgenstein insists on *normativity* ("obeying and going against," custom/practice) rather than mere causal stimulus-response habits.',
      },
    },
  },
  // ================= SET III: BASIC (Q101 - Q110) =================
  {
    id: 'west-q101',
    number: 101,
    tier: 'Basic',
    subfield: 'presocratics-eleatics',
    topic: 'Thales: Water as Archē and Hylozoism',
    sourceAnchor: 'Thales, DK 11 A12, A22 (apud Aristotle, Metaphysics A.3, De Anima I.5)',
    stem: 'What philosophical significance does Aristotle see in Thales of Miletus declaring water the archē and noting that "all things are full of gods" (citing amber and magnets)?',
    options: [
      'Thales initiated natural philosophy by seeking a single immanent, living physical principle (hylozoism) within nature rather than explaining events via anthropomorphic Homeric myths.',
      'Thales believed Olympic deities literally swam inside rivers in physical human form.',
      'Thales reduced all living things to inert, dead billiard balls incapable of self-motion.',
      'Thales rejected empirical observation of nourishment and moisture completely.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Aristotle honors Thales as the founder of natural philosophy (Metaphysics 983b20) for seeking a continuous material substrate (*archē*) grounded in observation of moisture, seeds, and nutrition. Yet Thales’s hylozoism—inferring from magnets moving iron that even stones possess motive *psychē* ("all things are full of gods," De Anima 411a7)—explains change internally without dualism.',
    teachingTakeaway:
      'Thales replaces Homer’s warring sky-gods with living, self-moving physical nature (hylozoism).',
    distractorAnalysis: {
      1: {
        trapName: 'Mythic Regression Trap',
        whyTempting: 'The phrase "full of gods" sounds polytheistic.',
        refutation: 'As De Anima 405a19 clarifies, Thales used "gods/soul" (*psychē*) to describe natural internal power of motion (magnetism), breaking with Hesiodic myth.',
      },
      2: {
        trapName: '17th-Century Mechanist Anachronism',
        whyTempting: 'Early modern materialism views matter as dead and inert.',
        refutation: 'Milesian monists hadn’t separated dead matter from living soul yet—matter itself was alive (hylozoism).',
      },
      3: {
        trapName: 'Eleatic Retrojection',
        whyTempting: 'Later Eleatics dismissed sense perception.',
        refutation: 'Aristotle explicitly notes Thales drew his water-hypothesis from empirical observation that nourishment and seeds are moist.',
      },
    },
  },
  {
    id: 'west-q102',
    number: 102,
    tier: 'Basic',
    subfield: 'presocratics-eleatics',
    topic: 'Xenophanes on Anthropomorphic Theology and Epistemic Humility',
    sourceAnchor: 'Xenophanes of Colophon, DK 21 B11, B15–16, B23–26, B34',
    stem: 'Why does Xenophanes remark that "if horses or lions had hands to draw, horses would draw gods like horses, and Ethiopians make their gods dark while Thracians make theirs blue-eyed and red-haired"?',
    options: [
      'To defend Hesiod’s genealogy of the twelve Olympians as literally accurate.',
      'To advocate pure atheism denying any divine cosmic intelligence whatsoever.',
      'To prove human sense perception gives infallible absolute truth about the gods.',
      'To expose anthropomorphic projection in popular religion and argue for a single, non-human supreme God who shakes all things effortlessly by thought alone.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In DK 21 B11–16, Xenophanes satirizes cultural and species-centric projection in Homer and Hesiod, arguing positively (B23–26) for "one god, greatest among gods and men, neither in shape nor thought like mortals," unmoving and governing by mind—paired with fallibilist humility (B34: mortals attain opinion, not direct certainty, on hidden ultimate matters).',
    teachingTakeaway:
      'Xenophanes’s thought-experiment turns anthropology into theology critique: mortals invent gods in their own image.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Inversion',
        whyTempting: 'Xenophanes cites Homer and Hesiod frequently.',
        refutation: 'In B11 he sharply condemns Homer and Hesiod for attributing theft, adultery, and deceit to the gods.',
      },
      1: {
        trapName: 'Atheism Conflation',
        whyTempting: 'Attacking popular gods got philosophers accused of impiety.',
        refutation: 'B23–26 affirm a transcendent, unified, all-knowing, non-anthropomorphic deity.',
      },
      2: {
        trapName: 'Dogmatic Rationalism Error',
        whyTempting: 'Xenophanes pioneered philosophical theology.',
        refutation: 'Fragment B34 explicitly distinguishes direct verified knowledge from mortal *dokos* (conjecture/seeming) on cosmic/divine truths.',
      },
    },
  },
  {
    id: 'west-q103',
    number: 103,
    tier: 'Basic',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Argument from Imperfect Equality (Phaedo)',
    sourceAnchor: 'Plato, Phaedo 74a–77a',
    stem: 'In Plato’s Phaedo, how does Socrates use "equal sticks and stones" to prove our souls knew the Form of Equality prior to birth (Recollection / Anamnēsis)?',
    options: [
      'Physical sticks never resemble each other in any way, so sensory memory is impossible.',
      'Equal sticks appear equal in one respect or to one viewer and unequal to another, yet we judge them *deficient* relative to the changeless Form of Equality Itself—a standard sense perception alone never delivers.',
      'Every child memorizes Euclidean geometry axioms immediately inside the womb.',
      'Sensible equality is strictly more perfect and changeless than conceptual Equality.',
    ],
    correctIndex: 1,
    correctExplanation:
      'At Phaedo 74a–75d, Socrates observes that equal sticks fall short of Equality Itself (which never looks unequal from another angle). Recognizing that sensible things *strive toward* yet fall short of a standard presupposes prior acquaintance with the Form of Equality before sense perception began.',
    teachingTakeaway:
      'You cannot recognize a ruler as "crooked" without already holding an implicit standard of straightness; imperfect sensible copies point back to Forms.',
    distractorAnalysis: {
      0: {
        trapName: 'Total Dissimilarity Error',
        whyTempting: 'Forms differ radically from particulars.',
        refutation: 'Socrates relies specifically on *resemblance* triggering recollection (like Simmias’s lyre recalling Simmias), not complete absence of likeness.',
      },
      2: {
        trapName: 'Crass Innate Proposition Myth',
        whyTempting: 'Recollection is often caricatured as memorizing formulas in utero.',
        refutation: 'Phaedo 75e–76c emphasizes *forgetting* at birth and latent epistemic capacity reawakened through questioning and sensory reminders.',
      },
      3: {
        trapName: 'Empiricist Inversion',
        whyTempting: 'Concrete wooden sticks look vivid and solid.',
        refutation: 'Plato’s entire argument turns on sensible equality suffering relativity/compresence of opposites while Equality Itself does not.',
      },
    },
  },
  {
    id: 'west-q104',
    number: 104,
    tier: 'Basic',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Soul as Form and Final Cause of the Body',
    sourceAnchor: 'Aristotle, De Anima II.1–4, 412a27–415b28',
    stem: 'How does Aristotle’s hylomorphism define the relationship between soul (psychē) and living body in De Anima II.1?',
    options: [
      'The soul is an alien ghost trapped temporarily inside a corpse-like body waiting to escape.',
      'The soul is a purely material puff of hot fire-atoms circulating through veins.',
      'The soul is the "first actuality" (entelecheia), formal organization, and functional end (final cause) of a natural body having life potentially—related to body as seeing is to the eye.',
      'Only human beings possess souls; plants and non-human animals function mechanically without psychē.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In De Anima II.1 (412a27–413a5), Aristotle rejects both Plato’s trapped-ghost dualism and Democritean materialism: the soul is the *form* (first actuality) of an organic body. Just as cutting-power is the essence of an axe and sight is the actuality of an eye, soul and body are one living substance—separable only conceptually (with the possible exception of pure *nous*).',
    teachingTakeaway:
      'If the eye were an animal, sight would be its soul: soul isn’t a passenger inside a body, it is the body’s living functional organization.',
    distractorAnalysis: {
      0: {
        trapName: 'Orphic-Phaedo Dualism Trap',
        whyTempting: 'Plato’s Phaedo portrays body as a prison-tomb (*sōma sēma*).',
        refutation: 'Aristotle expressly criticizes Pythagorean/Platonic theories that cram any soul into any body without structural fitness (De Anima 407b20–26).',
      },
      1: {
        trapName: 'Democritean/Stoic Materialism',
        whyTempting: 'Aristotle ties soul closely to bodily heat and organs.',
        refutation: 'Soul for Aristotle is *form/actuality*, not corporeal stuff ("not a body, though something belonging to a body," 414a20).',
      },
      3: {
        trapName: 'Cartesian Animal-Automaton Anachronism',
        whyTempting: 'Descartes later restricted souls to rational humans.',
        refutation: 'Aristotle’s tripartite biological taxonomy assigns nutritive soul to plants, perceptual/locomotive soul to animals, and rational soul to humans.',
      },
    },
  },
  {
    id: 'west-q105',
    number: 105,
    tier: 'Basic',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Epicurus and Lucretius on the Fear of Death',
    sourceAnchor: 'Epicurus, Letter to Menoeceus 124–127; Lucretius, De Rerum Natura III.830–977',
    stem: 'What logical basis underlies Epicurus’s famous dictum "Death is nothing to us" and Lucretius’s "Symmetry Argument"?',
    options: [
      'Death ends all sensation, so no experiencing subject remains to suffer harm—and non-existence after death mirrors the infinite pre-natal non-existence we never found horrifying.',
      'Human souls survive bodily decay forever in an afterlife paradise free of suffering.',
      'Reincarnation ensures every person lives infinite future lives in superior bodies.',
      'Medicine invented by Epicureans can physically extend atomic human bodies indefinitely.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Epicurus defines good and evil purely in terms of felt sensation (*aisthēsis*); because death dissolves soul-atoms and extinguishes all sensation, "when we exist, death is not; and when death exists, we are not" (Menoeceus 125). Lucretius reinforces this (DRN III.972–977) by noting post-mortem non-existence is symmetric with the infinite eons before birth.',
    teachingTakeaway:
      'No subject + no sensation = no harm; post-mortem non-being is just the mirror image of pre-natal non-being.',
    distractorAnalysis: {
      1: {
        trapName: 'Platonic/Christian Afterlife Swap',
        whyTempting: 'Many philosophies console against death via immortality.',
        refutation: 'Epicureans deny afterlife explicitly precisely to cure dread of Tartarus and divine punishment.',
      },
      2: {
        trapName: 'Pythagorean Metempsychosis Trap',
        whyTempting: 'Empedocles and Pythagoreans taught transmigration.',
        refutation: 'Lucretius Book III mounts over twenty physiological arguments *against* soul survival or transmigration.',
      },
      3: {
        trapName: 'Immortalism Misreading',
        whyTempting: 'Epicurus calls living wisely "like a god among men."',
        refutation: 'Epicurean godlikeness lies in finite *ataraxia* (quality of time), not escaping bodily mortality (PD 19–20).',
      },
    },
  },
  {
    id: 'west-q106',
    number: 106,
    tier: 'Basic',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Cynic vs. Stoic Cosmopolitanism',
    sourceAnchor: 'Diogenes Laertius 6.63, 6.72; Epictetus, Discourses I.9; Marcus Aurelius IV.4',
    stem: 'When Diogenes of Sinope declared himself "a citizen of the world" (kosmopolitēs), how did his Cynic cosmopolitanism differ from later Stoic cosmopolitanism?',
    options: [
      'Cynics insisted every citizen must conquer foreign empires to build one global monarchy.',
      'Stoics rejected universal brotherhood altogether and praised narrow city-state xenophobia.',
      'Both Cynics and Stoics urged retreating into silent Epicurean gardens outside all politics.',
      'Cynics used "citizen of the cosmos" negatively to mock local conventions (nomos) in radical minimalism, whereas Stoics built a positive civic duty to serve the rational cosmic community of gods and humans.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Diogenes the Cynic coined *kosmopolitēs* (DL 6.63) primarily to repudiate local polis citizenship, coinage, and artificial hierarchy in favor of stripped-down *physis* (nature). Stoics inherited the term through Crates and Zeno, transforming it into positive duty: because all rational beings share one divine *Logos*, justice obligates civic participation and global moral kinship.',
    teachingTakeaway:
      'Cynic cosmopolitanism = "I belong to no parochial city." Stoic cosmopolitanism = "Every human shares one rational cosmic city and owes mutual service."',
    distractorAnalysis: {
      0: {
        trapName: 'Imperialist Anachronism',
        whyTempting: 'Alexander the Great famously met Diogenes.',
        refutation: 'Diogenes famously told Alexander to "step out of my sunlight" (DL 6.38), despising military empire.',
      },
      1: {
        trapName: 'Parochial Reversal',
        whyTempting: 'Roman Stoics like Cato and Marcus Aurelius served Rome.',
        refutation: 'Marcus Aurelius explicitly writes "My city and country, so far as I am Antoninus, is Rome, but so far as I am a man, it is the world" (Meditations VI.44).',
      },
      2: {
        trapName: 'Epicurean Quietism Swap',
        whyTempting: 'Diogenes lived outside luxury in a storage jar.',
        refutation: 'Stoics explicitly command active political duty ("the sage will engage in politics unless hindered," DL 7.121), opposing Epicurean withdrawal.',
      },
    },
  },
  {
    id: 'west-q107',
    number: 107,
    tier: 'Basic',
    subfield: 'medieval-scholasticism',
    topic: 'Boethius on Eternity and Future Contingents',
    sourceAnchor: 'Boethius, Consolation of Philosophy V.4–6',
    stem: 'How does Boethius reconcile God’s infallible foreknowledge with genuine human free choice in Book V of The Consolation of Philosophy?',
    options: [
      'By denying God knows contingent future human choices until after they occur.',
      'By distinguishing timeless divine *eternity* ("the whole, simultaneous, and perfect possession of boundless life," tota simul) from temporal *perpetuity*, so God "sees" free future acts eternally as present without causally forcing them.',
      'By concluding human free will is an illusion because God decrees every event deterministically.',
      'By adopting Cicero’s dilemma that either foreknowledge or human freedom must be sacrificed.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Consolation V.6, Boethius distinguishes *aeternitas* (God’s timeless "eternal present," *tota simul*) from *sempiternitas* (endless temporal duration). Just as my watching a chariot-driver steer right now does not *compel* her steering (conditional necessity, not absolute necessity), God’s timeless present vision leaves finite human choices genuinely contingent.',
    teachingTakeaway:
      'God’s knowledge isn’t "pre-vision" from yesterday forcing tomorrow; it is timeless present sight (*tota simul*) leaving contingency intact.',
    distractorAnalysis: {
      0: {
        trapName: 'Open Theism Swap',
        whyTempting: 'Boethius explicitly reviews Cicero’s worry that foreknowledge destroys freedom.',
        refutation: 'Boethius emphatically preserves infallible divine omniscience while reframing *how* eternity knows temporal events.',
      },
      2: {
        trapName: 'Hard Determinist Trap',
        whyTempting: 'Boethius uses the word "necessity" in his solution.',
        refutation: 'He draws the famous distinction between *simple necessity* (mortality of humans) and *conditional necessity* (if I see you walking, you must be walking while doing so—without forcing your choice).',
      },
      3: {
        trapName: 'Ciceronian Dilemma Surrender',
        whyTempting: 'Cicero’s De Fato/De Divinatione posed the exact dilemma.',
        refutation: 'Book V of the Consolation is specifically written to *refute* Cicero’s dilemma by upgrading the account of eternity and epistemology.',
      },
    },
  },
  {
    id: 'west-q108',
    number: 108,
    tier: 'Basic',
    subfield: 'early-modern',
    topic: 'Spinoza: Natura Naturans vs. Natura Naturata',
    sourceAnchor: 'Spinoza, Ethics Ip29s',
    stem: 'In Spinoza’s Ethics Part I, Proposition 29 Scholium, what do the twin Latin phrases Natura Naturans ("naturing Nature") and Natura Naturata ("natured Nature") denote?',
    options: [
      'Two completely separate cosmic substances—an immaterial transcendent Creator above and an alien physical universe below.',
      'Good moral angels versus fallen sinful demons.',
      'Two aspects of the single infinite Substance: *Natura Naturans* is God/Substance considered as free active cause (the attributes), while *Natura Naturata* is the entire infinite and finite system of dependent modes.',
      'Human artifice and civilization versus untouched wilderness.',
    ],
    correctIndex: 2,
    correctExplanation:
      'At Ethics Ip29s, Spinoza adapts this medieval/Renaissance scholastic distinction to his immanent monism: *Natura Naturans* refers to Substance and its eternal active attributes (Extension and Thought as self-causing cause), while *Natura Naturata* refers to everything following necessarily from God’s nature—the infinite and finite modes.',
    teachingTakeaway:
      'Same single Deus sive Natura viewed from two directions: active generating Essence (*Naturans*) and generated modal Expression (*Naturata*).',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian/Scholastic Two-Substance Trap',
        whyTempting: 'Traditional theology separates uncreated Creator from created universe.',
        refutation: 'Spinoza rejects two substances (Ip14–15): all things are *in* God as immanent cause (Ip18), not outside God.',
      },
      1: {
        trapName: 'Moralistic Dualism',
        whyTempting: 'Earlier Renaissance texts contrasted active creative grace with fallen matter.',
        refutation: 'Ethics I Appendix rejects moral dualism and anthropocentric good/evil categories in fundamental ontology.',
      },
      3: {
        trapName: 'Rousseauian Nature-Culture Misreading',
        whyTempting: '"Nature" in modern ethics often contrasts wilderness with technology.',
        refutation: 'In Spinoza’s metaphysics, artifacts, cities, and human thoughts belong equally to *Natura Naturata*.',
      },
    },
  },
  {
    id: 'west-q109',
    number: 109,
    tier: 'Basic',
    subfield: 'kant-german-idealism',
    topic: 'Kant: Public vs. Private Use of Reason in Enlightenment',
    sourceAnchor: 'Kant, "An Answer to the Question: What is Enlightenment?" (1784), Ak. 8:35–38',
    stem: 'Why does Kant’s essay "What is Enlightenment?" reverse ordinary modern English expectations by insisting the *public* use of reason must always be free while the *private* use may be strictly limited?',
    options: [
      'Because "public use" means addressing the whole reading world in one’s own capacity as a scholar (e.g., an officer publishing critiques of military policy), whereas "private use" means executing an entrusted civil or official post.',
      'Because Kant wanted citizens to whisper political critiques strictly inside private family bedrooms.',
      'Because only university professors possess rational dignity while ordinary soldiers lack autonomy.',
      'Because public religious preaching must never be subjected to scholarly examination.',
    ],
    correctIndex: 0,
    correctExplanation:
      'At Ak. 8:37–38, Kant defines *private* use as reasoning inside a specific civil office or contract (a tax collector, soldier, or pastor fulfilling a particular employer’s mandate—here obedience preserves order), whereas *public* use is speaking freely as a scholar before the universal reading public ("the world at large"), where critique must remain unrestricted for humanity’s maturity (*Sapere aude!*).',
    teachingTakeaway:
      'Official desk = "private" (bounded role); Universal republic of letters = "public" (unbounded scholarly critique).',
    distractorAnalysis: {
      1: {
        trapName: 'Everyday English Inversion',
        whyTempting: 'Today "private" suggests domestic secrecy while "public" suggests government office.',
        refutation: 'Kant literally flips those meanings: a government job serves a *partial* ("private") constituency, while published authorship addresses the *universal* public.',
      },
      2: {
        trapName: 'Elitist Exclusion Error',
        whyTempting: 'Kant uses the word "scholar" (*Gelehrter*).',
        refutation: 'Any citizen—pastor, officer, or taxpayer—can step out of official role and address the public *as* a scholar.',
      },
      3: {
        trapName: 'Censorship Concession',
        whyTempting: 'Kant allows Frederick the Great to demand civil obedience ("Argue as much as you will, but obey!").',
        refutation: 'Kant explicitly insists clergymen and scholars must remain free to publish rational critiques of church creeds before the public.',
      },
    },
  },
  {
    id: 'west-q110',
    number: 110,
    tier: 'Basic',
    subfield: 'early-analytic',
    topic: 'Wittgenstein’s Family Resemblance',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations §§65–71',
    stem: 'What anti-essentialist point does Wittgenstein illustrate in Philosophical Investigations §§66–67 with his celebrated example of "games" (board games, card games, ball games, ring-a-ring-a-roses)?',
    options: [
      'That the word "game" is hopelessly ambiguous and should be purged from rigorous science.',
      'That every single game secretly shares one hidden Platonic essence—competition between two losers.',
      'That games cannot be played unless players first memorize a formal closed dictionary definition.',
      'That concepts need not share a single common essence across all instances; instead, they exhibit an overlapping network of similarities ("family resemblances"), like fibers twisted into a thread.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Rejecting Socratic/Tractarian essentialism ("Don’t say: \'There must be something common, or they wouldn’t be called games\'—but *look and see*!"), Wittgenstein shows in PI §§66–67 that some games involve winning/losing, some amusement, some skill, some luck, linked by overlapping crisscrossed traits like family features or spun thread fibers without one single continuous strand.',
    teachingTakeaway:
      '"Don’t think, but look!": overlapping crisscrossing fibers hold a concept together without any single hidden essence.',
    distractorAnalysis: {
      0: {
        trapName: 'Tractarian Eliminationism',
        whyTempting: 'Frege and early Wittgenstein demanded sharp boundaries for concepts.',
        refutation: 'Late Wittgenstein celebrates blurred concepts (§71: "stand roughly here") as fully functional in ordinary life without needing ideal precision.',
      },
      1: {
        trapName: 'Essentialist Fallback',
        whyTempting: 'Socratic questions always hunt for the one shared feature (*eidos*).',
        refutation: 'Solitaire, ring-around-the-rosie, and chess quickly refute "competition between losers" or any single universal trait.',
      },
      2: {
        trapName: 'Intellectualist Rule Myth',
        whyTempting: 'Board games have written rulebooks.',
        refutation: 'Wittgenstein cites bouncing a ball against a wall or improvised play to show rigid pre-memorized rules are unnecessary.',
      },
    },
  },

  // ================= SET III: INTERMEDIATE (Q111 - Q123) =================
  {
    id: 'west-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: 'presocratics-eleatics',
    topic: 'Parmenides: Way of Truth vs. Way of Opinion (Doxa)',
    sourceAnchor: 'Parmenides, DK 28 B1.28–32, B8.50–61',
    stem: 'Why does the goddess in Parmenides’s poem devote the entire second half (the "Way of Opinion" / Doxa) to a detailed two-element cosmology of Light and Night after declaring What-Is strictly one and changeless?',
    options: [
      'Because she forgot her own logical deductions halfway through the poem.',
      'To display the *best possible* deceptive mortal framework ("so no mortal judgment may ever overtake you"), exposing the hidden dualist error—positing two named opposites (Light and Night) when one shouldn’t be named outside Being.',
      'Because Parmenides actually thought Light and Night were more fundamental than What-Is.',
      'Because she intended Light and Night to convert Eleatic monists back to Homeric poetry.',
    ],
    correctIndex: 1,
    correctExplanation:
      'At B8.50–61, the goddess signals the transition from trustworthy reasoning (*alētheia*) to deceptive mortal *doxa*: mortals went astray by making up their minds to name *two* forms (Light and Night), neither of which truly reduces to pure Being. By presenting the cleanest possible mortal cosmology, she equips the youth to out-argue every rival physical system while recognizing its illusory root.',
    teachingTakeaway:
      'Parmenides’s Doxa is a diagnostic masterclass: even the *most plausible* cosmology collapses because it introduces dualistic contrast ("Night is not Light").',
    distractorAnalysis: {
      0: {
        trapName: 'Composition Seam Theory',
        whyTempting: 'Older philology struggled to explain why two halves coexisted.',
        refutation: 'Parmenides’s goddess explicitly announces both halves in the Proem (B1.28–32) and marks the exact logical pivot at B8.50–54.',
      },
      2: {
        trapName: 'Two-Level Realism Misreading',
        whyTempting: 'Plato treats opinion as knowledge of becoming rather than sheer error.',
        refutation: 'The goddess bluntly calls the Doxa "deceptive ordering of my words" (B8.52) with no genuine trustworthiness (*pistis alēthēs*, B1.30).',
      },
      3: {
        trapName: 'Mythic Reversion',
        whyTempting: 'The poem uses Homeric hexameter and mythological goddesses.',
        refutation: 'Doxa gives naturalistic astronomy (moonlight reflected from sun, spherical earth, mixing embryology), not Homeric mythology.',
      },
    },
  },
  {
    id: 'west-q112',
    number: 112,
    tier: 'Intermediate',
    subfield: 'presocratics-eleatics',
    topic: 'Democritus: By Convention (Nomōi) vs. In Reality (Eteēi)',
    sourceAnchor: 'Democritus, DK 68 B9, B125 (apud Sextus Empiricus and Galen)',
    stem: 'What epistemic tension arises from Democritus’s famous fragment B9 ("By convention sweet, by convention bitter, by convention hot... in reality atoms and void"), as highlighted in B125?',
    options: [
      'Democritus abandons atomism completely and accepts sensible qualities as ultimate substances.',
      'Democritus agrees with Protagoras that every gustatory sensation is equally true in reality.',
      'The intellect criticizes the senses as "bastard" (mere convention), yet the senses reply in B125: "Wretched mind, do you overthrow us after getting your own evidence from us?"',
      'Void is classified as a conventional illusion while sweetness is an indivisible physical atom.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In DK 68 B9–B11 and B125 (preserved by Galen), Democritus distinguishes "legitimate" (*gnēsiē*) judgment of intellect (grasping atoms and void) from "bastard" (*skotiē*) sensory reports (sweet, hot, color). Yet B125 candidly stages the senses rebuking mind: if reason utterly discredits sensory evidence, it saws off the empirical branch it sits on.',
    teachingTakeaway:
      'Primary/secondary quality reductions always face Democritus’s B125 paradox: how can theory refute the very senses that confirm theory?',
    distractorAnalysis: {
      0: {
        trapName: 'Naive Realist Reversal',
        whyTempting: 'B125 defends the senses against total dismissal.',
        refutation: 'Democritus still explains sweet/bitter reductively via atomic shapes striking tongues; B125 warns against radical Pyrrhonian skepticism.',
      },
      1: {
        trapName: 'Protagorean Conflation',
        whyTempting: 'Democritus’s fellow Abderite Protagoras used honey tasting bitter to the sick.',
        refutation: 'Unlike Protagoras’s "man is the measure," Democritus insists reality (*eteēi*) is strictly observer-independent atoms and void.',
      },
      3: {
        trapName: 'Term Inversion',
        whyTempting: 'Both "sweet" and "void" appear in B9.',
        refutation: 'B9 places sweet/color on the *nomōi* (convention) side and *atoma kai kenon* (atoms and void) on the *eteēi* (truth/reality) side.',
      },
    },
  },
  {
    id: 'west-q113',
    number: 113,
    tier: 'Intermediate',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Republic II: Glaucon’s Challenge & Ring of Gyges',
    sourceAnchor: 'Plato, Republic II, 357a–367e',
    stem: 'In Republic Book II, why does Glaucon invoke the Ring of Gyges and strip the perfectly just person of all good reputation while crowning the unjust person with praise?',
    options: [
      'To force Socrates to prove justice belongs to the highest class of goods—valued *both* for its own intrinsic effect on the soul and for its consequences—rather than being a reluctant contractual compromise.',
      'To convince Socrates that unjust tyranny is superior to philosophy.',
      'To argue that magical rings actually exist in Lydia and distort civic justice.',
      'To prove human beings are naturally altruistic even without education or philosophy.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Glaucon classifies goods into three kinds (357b–d): intrinsic goods (harmless joy), mixed goods valued *both* for themselves and results (health, sight, knowledge), and burdensome instrumental goods (medicine, gymnastics). Playing devil’s advocate (358c), he uses Gyges’s invisibility ring to test whether justice is merely an instrumental social truce or intrinsically healthy for the soul regardless of reputation.',
    teachingTakeaway:
      'Gyges’s Ring removes external rewards and punishments so only the *internal* psychic worth of justice remains on trial.',
    distractorAnalysis: {
      1: {
        trapName: 'Thrasymachus-Glaucon Confusion',
        whyTempting: 'Glaucon delivers a ruthless speech praising injustice.',
        refutation: 'Glaucon explicitly says he does *not* believe injustice is better (358c, 361e); he revives Thrasymachus’s argument to hear Socrates truly refute it.',
      },
      2: {
        trapName: 'Mythic Literalism',
        whyTempting: 'The Ring story comes from Lydian folklore.',
        refutation: 'It functions purely as a philosophical thought-experiment isolating moral motivation from social surveillance.',
      },
      3: {
        trapName: 'Optimistic Naturalism Swap',
        whyTempting: 'Socrates ultimately defends justice as natural harmony.',
        refutation: 'Glaucon’s challenge highlights the cynical egoist hypothesis ("anyone given invisibility would cheat") that Socrates must dismantle over Books II–IX.',
      },
    },
  },
  {
    id: 'west-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Categories: Fourfold Ontological Square',
    sourceAnchor: 'Aristotle, Categories chs. 2, 5 (1a20–2b6)',
    stem: 'In Aristotle’s Categories, how do the two fundamental relations "said-of a subject" (predicable classification) and "present-in a subject" (inherence) define a *primary substance* (prōtē ousia) like an individual human?',
    options: [
      'It is both said-of a subject and present-in a subject.',
      'It is present-in a subject without being said-of any subject.',
      'It is said-of a subject (like the species "human") while not present-in a subject.',
      'It is *neither* present-in a subject *nor* said-of a subject—serving as the ultimate independent bearer on which all secondary substances and accidents ontologically depend.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Categories ch. 2 crosses "said-of" (universal vs. particular) with "in a subject" (accident vs. substance): (1) universal substance ("human") is said-of, not in; (2) particular accident (this specific white patch) is in, not said-of; (3) universal accident ("knowledge") is both; (4) primary substance (individual Socrates or this horse) is *neither* said-of *nor* in—everything else is said-of or in primary substances (2b5–6).',
    teachingTakeaway:
      'Primary substance = the bedrock ontological subject (individual Socrates): neither an abstract kind nor a floating property.',
    distractorAnalysis: {
      0: {
        trapName: 'Universal Accident Box',
        whyTempting: 'Categories mixes four combinations symmetrically.',
        refutation: 'Both said-of and present-in defines universal accidents (like "grammar" or "color"), not substances.',
      },
      1: {
        trapName: 'Individual Accident Box',
        whyTempting: 'Individualized tokens appear primary.',
        refutation: 'Present-in without being said-of characterizes individual non-substantial *tropes/accidents* (e.g., Socrates’s particular pallor), which cannot exist without Socrates.',
      },
      2: {
        trapName: 'Secondary Substance Confusion',
        whyTempting: 'Species ("human") and genus ("animal") are called substances.',
        refutation: 'Aristotle expressly demotes species and genera to *secondary* substances (deuterai ousiai) in Categories 5 precisely because they are said-of individual primary substances.',
      },
    },
  },
  {
    id: 'west-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Epicurean Atomic Swerve (Clinamen)',
    sourceAnchor: 'Lucretius, De Rerum Natura II.216–293; Cicero, De Fato 22–23',
    stem: 'What two distinct problems does Epicurus’s postulation of an uncaused minimal atomic swerve (clinamen) solve that Democritus’s strictly deterministic atomism could not?',
    options: [
      'Why eternal atoms turn into incorporeal mathematical points and how Stoic fate rules the stars.',
      'How uniformly falling atoms in infinite void ever collide to form compounds at all, and how human volition escapes strict Democritean causal determinism.',
      'How planetary gods steer thunderbolts deliberately and punish impious mortals.',
      'Why water turns into air through qualitative Aristotelian forms.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In De Rerum Natura II.216–293, Lucretius gives two explicit grounds for the *clinamen*: (1) because weight pulls all atoms straight downward at equal speed in void (II.225–242), without a minimal spontaneous swerve at an uncertain time and place they would fall forever like raindrops without colliding; (2) without breaking the chain of fate (*fati foedera*), free voluntary action (*libera voluntas*) would be impossible.',
    teachingTakeaway:
      'No swerve = parallel rain with zero worlds + iron fatalism; one tiny uncaused nudge seeds both cosmos and agency.',
    distractorAnalysis: {
      0: {
        trapName: 'Eleatic/Stoic Mix-Up',
        whyTempting: 'Stoic fate appears in Cicero’s De Fato alongside Epicurus.',
        refutation: 'Epicurus invented the swerve explicitly to *defeat* Stoic/Democritean fate, and atoms remain extended minimal bodies, never dimensionless points.',
      },
      2: {
        trapName: 'Superstitious Teleology',
        whyTempting: 'Thunderbolts appear in Lucretius.',
        refutation: 'Epicurean physics rejects divine intervention and teleological cosmic management entirely (Lucretius DRN VI).',
      },
      3: {
        trapName: 'Peripatetic Qualities Error',
        whyTempting: 'Aristotelian physics distinguishes elements by hot/cold/wet/dry.',
        refutation: 'Epicureans eliminate qualitative essence-shifts, reducing everything to invariant atomic shape, size, weight, and collisions.',
      },
    },
  },
  {
    id: 'west-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Stoic Compatibilism: Chrysippus’s Cylinder',
    sourceAnchor: 'Cicero, De Fato 39–43; Aulus Gellius, Attic Nights VII.2',
    stem: 'How does Chrysippus use the analogy of pushing a cylinder down a hill to preserve human moral responsibility inside a deterministic Stoic cosmos?',
    options: [
      'He argues that a human soul can magically cancel fate through uncaused random swerves inside the mind.',
      'He concedes humans are zero-agency puppets whose sins should never be blamed or praised.',
      'He distinguishes external *auxiliary/initiating causes* (pushing the cylinder / receiving an impression) from the *principal/perfecting internal cause* (its own roundness / our own character-driven rational assent).',
      'He restricts determinism solely to physical stones while exempting human reason from causality.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Answering the "Lazy Argument" and anti-determinist libertarians (Cicero, De Fato 41–43), Chrysippus distinguishes causes: an external push initiates motion, just as an external sensory impression prompts us; yet *whether* the cylinder rolls (and whether *we* assent) depends primarily on internal nature (*rotunditas* / our soul’s rational disposition)—"in our power" (*eph’ hēmin*) even though wholly within the causal nexus of Fate.',
    teachingTakeaway:
      'External impression = the push; your character/reason = the cylinder’s shape. Fate operates *through* your own agency, not around it.',
    distractorAnalysis: {
      0: {
        trapName: 'Epicurean Swerve Attribution',
        whyTempting: 'Cicero pairs Chrysippus and Epicurus right next to each other in De Fato.',
        refutation: 'Chrysippus mocks Epicurus’s uncaused swerve as destroying cosmic rationality and causal order.',
      },
      1: {
        trapName: 'Hard Fatalist Surrender',
        whyTempting: 'Chrysippus insists everything occurs by fate.',
        refutation: 'He specifically rejects fatalism/incompatibilism precisely to defend moral praise, blame, and character reform.',
      },
      3: {
        trapName: 'Cartesian Mind Exemption',
        whyTempting: 'Dualists carve out an un-caused spiritual enclave.',
        refutation: 'Stoic fate encompasses every physical *pneuma* event—including human minds—making Chrysippus the archetype of classical compatibilism.',
      },
    },
  },
  {
    id: 'west-q117',
    number: 117,
    tier: 'Intermediate',
    subfield: 'medieval-scholasticism',
    topic: 'Augustine’s Divine Illumination',
    sourceAnchor: 'Augustine, De Magistro 11.38–12.40; De Trinitate XII.15',
    stem: 'Why does Augustine argue in De Magistro ("The Teacher") that human teachers cannot literally transfer truth from their minds into students via spoken words, requiring "divine illumination"?',
    options: [
      'Because spoken words merely prompt students to look inward at immutable intelligible truths (e.g., mathematical or moral norms) irradiated in the rational soul by Christ, the Inner Teacher.',
      'Because Augustine holds that human beings inherit all geometric theorems empirically from sensory touch alone.',
      'Because Augustine thinks spoken language is entirely useless for social communication.',
      'Because finite minds actually become identical in substance with God’s infinite essence.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In De Magistro, Augustine argues that signs/words can point toward things we already know or prompt inquiry, yet we judge their *truth* only by consulting an immutable, public standard (like `7 + 3 = 10` or justice) shining inside the mind—neither invented by teacher nor built from fleeting sensible bodies, but illuminated by eternal Truth.',
    teachingTakeaway:
      'Words are signposts; immutable Truth is the inner sunlight enabling the student’s eye to verify whether the teacher spoke truly.',
    distractorAnalysis: {
      1: {
        trapName: 'Empiricist Abstraction Confusion',
        whyTempting: 'Aquinas later replaces illumination mostly with Aristotelian active-intellect abstraction.',
        refutation: 'Augustine explicitly rejects deriving eternal necessary norms solely from mutable corporeal sense objects.',
      },
      2: {
        trapName: 'Anti-Linguistic Overstatement',
        whyTempting: 'De Magistro stresses limits of signs.',
        refutation: 'Augustine treats words as indispensable *admonitio* (reminders/prompts) directing attention inward, not useless.',
      },
      3: {
        trapName: 'Ontologism / Pantheism Error',
        whyTempting: 'Saying the soul sees truth in eternal Light can sound like seeing God’s essence directly.',
        refutation: 'Unlike Malebranche’s later Vision in God, Augustine stresses creaturely illumination as a created reflective participation, preserving Creator-creature distinction.',
      },
    },
  },
  {
    id: 'west-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: 'medieval-scholasticism',
    topic: 'Aquinas’s Analogy of Being (Analogia Entis)',
    sourceAnchor: 'Thomas Aquinas, Summa Theologiae Ia, q.13, a.5',
    stem: 'In Summa Theologiae Ia q.13 a.5, why does Thomas Aquinas reject *both* strict univocity and pure equivocation in religious language ("God is good / wise"), proposing *analogy* instead?',
    options: [
      'Because Aquinas believes human terms apply strictly identically (univocally) to stones, cats, and God.',
      'Because Aquinas denies humans can ever speak meaningfully about God in rational theology.',
      'Because Aquinas defines "good" purely as a subjective emotional outburst lacking truth value.',
      'Because pure univocity pulls God down into a creaturely genus, while pure equivocation renders human knowledge and reasoning about God completely empty; *analogia* preserves real proportional likeness grounded in creation without reducing God to finite measure.',
    ],
    correctIndex: 3,
    correctExplanation:
      'At ST Ia q.13 a.5, Aquinas steers a middle path between Scotistic univocity and Maimonidean pure equivocation: predicates like "good" and "wise" signify perfections existing pre-eminently and simply in God (way of eminence) and derivatively/participatorily in creatures (order of one to another, *analogia*). Thus words neither flatten God to finite creatures nor sever all causal likeness.',
    teachingTakeaway:
      'Univocity shrinks God to creaturely size; pure equivocation blinds reason; *analogy* links creaturely perfection to its infinite source.',
    distractorAnalysis: {
      0: {
        trapName: 'Scotistic Univocity Retrojection',
        whyTempting: 'Duns Scotus later defended univocity of being.',
        refutation: 'Aquinas explicitly argues in Ia q.13 a.5 that *nothing* is predicated univocally of God and creatures.',
      },
      1: {
        trapName: 'Extreme Apophatic Collapse',
        whyTempting: 'Aquinas values negative theology (*via negativa*).',
        refutation: 'Aquinas rejects Maimonides’s view (Ia q.13 a.2) that affirmative names merely negate defects; we genuinely name God *substantially* though imperfectly.',
      },
      2: {
        trapName: 'Modern Non-Cognitivist Anachronism',
        whyTempting: 'Logical positivists dismissed theology as emotive.',
        refutation: 'Aquinas treats theological predication as strictly truth-apt and grounded in causal participation.',
      },
    },
  },
  {
    id: 'west-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: 'early-modern',
    topic: 'Locke on Personal Identity: Prince and Cobbler',
    sourceAnchor: 'John Locke, An Essay Concerning Human Understanding II.27.9–16',
    stem: 'Why does John Locke distinguish the identity of a *human being* ("man") from that of a *person* through his famous Prince-and-Cobbler soul-swap thought experiment (Essay II.27.15)?',
    options: [
      'To prove personal identity requires continuity of biological DNA and skeletal shape above all.',
      'To show "person" is a *forensic* term tied to self-reflective consciousness and memory—so wherever the Prince’s consciousness enters (even a Cobbler’s body), *that* same moral person goes, even if the biological "man" differs.',
      'To argue that immaterial Cartesian souls automatically remember every past life without gaps.',
      'To refute moral accountability by denying any person ever persists across sleep.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Essay II.27, Locke introduces sortal relativity: oak identity is shared life-organization; "man" identity is continuous animal body; *person* identity is continuity of reflexive *consciousness* extending backward via memory. If the Prince’s consciousness wakes in the Cobbler’s body, he is the *same person* as the Prince (responsible for the Prince’s deeds), though the *same man* (biological animal) as the Cobbler.',
    teachingTakeaway:
      'Locke separates biological *human* (body-continuity) from moral *person* (conscious memory-continuity).',
    distractorAnalysis: {
      0: {
        trapName: 'Animalism Swap',
        whyTempting: 'Locke explicitly defines *man* via continuous living bodily organism (II.27.6).',
        refutation: 'Locke distinguishes *man* from *person* specifically to argue *person* follows consciousness rather than biological animal body.',
      },
      2: {
        trapName: 'Cartesian Substance Reliance',
        whyTempting: 'Locke mentions "soul" in the Prince-Cobbler vignette.',
        refutation: 'Locke explicitly argues (II.27.13–14) that *same immaterial substance* guarantees neither sameness of person nor without-consciousness continuity (Day-man vs. Night-man).',
      },
      3: {
        trapName: 'Radical Skepticism Misreading',
        whyTempting: 'Thomas Reid raised the Brave Officer paradox against Locke’s memory test.',
        refutation: 'Locke defends continuity across ordinary sleep precisely to establish forensic justice ("person is a forensic term," II.27.26).',
      },
    },
  },
  {
    id: 'west-q120',
    number: 120,
    tier: 'Intermediate',
    subfield: 'early-modern',
    topic: 'Hume on Miracles and Testimony',
    sourceAnchor: 'David Hume, An Enquiry Concerning Human Understanding, Section X',
    stem: 'What exact epistemic balance governs David Hume’s famous argument against accepting testimony for miracles in Section X of the Enquiry?',
    options: [
      'Hume proves a priori that violations of natural laws are logically contradictory and metaphysically impossible.',
      'Hume concedes religious scripture overrides all empirical laws of physics whenever witnesses are sincere.',
      'Because a miracle is by definition a violation of an invariant, maximally confirmed law of nature, a wise observer must proportion belief to evidence—requiring stronger proof against the miracle than the probability that human witnesses lied or erred.',
      'Hume holds that no historical testimony about ordinary events like Roman wars can ever be trusted.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Hume does *not* claim miracles are logically impossible (his fork lets matters of fact fail without contradiction!). Rather, a miracle pits maximal uniform empirical evidence (natural law) directly against fallible human witness testimony: "no testimony is sufficient to establish a miracle, unless the testimony be of such a kind, that its falsehood would be more miraculous, than the fact, which it endeavours to establish" (Enquiry X.1).',
    teachingTakeaway:
      'Hume’s critique of miracles is *probabilistic*, not logical: compare "did Nature break a universal law?" vs. "did excited witnesses misperceive or exaggerate?"',
    distractorAnalysis: {
      0: {
        trapName: 'A Priori Impossibility Trap',
        whyTempting: 'Spinoza argued miracles are metaphysically impossible.',
        refutation: 'As an empiricist, Hume allows any matter of fact (even a dead person rising) is *logically conceivable*; his argument is strictly epistemic/evidential.',
      },
      1: {
        trapName: 'Fideistic Reversal',
        whyTempting: 'Hume closes Enquiry X with ironic praise of faith ("whoever is moved by Faith...").',
        refutation: 'That closing remark is razor-sharp irony: faith succeeds *despite* natural testimony and reason, not through empirical proof.',
      },
      3: {
        trapName: 'Global Testimony Skepticism',
        whyTempting: 'Hume questions miracle reports.',
        refutation: 'Hume explicitly defends ordinary historical testimony (e.g., an Indian prince doubting ice, or Caesar crossing the Rubicon) when aligned with analogical natural regularity.',
      },
    },
  },
  {
    id: 'west-q121',
    number: 121,
    tier: 'Intermediate',
    subfield: 'kant-german-idealism',
    topic: 'Kant: Contradiction in Conception vs. Contradiction in Will',
    sourceAnchor: 'Kant, Groundwork of the Metaphysics of Morals Ak. 4:421–424',
    stem: 'How does Kant’s Universal Law test distinguish *perfect* duties (like forbidding false promises) from *imperfect* duties (like mutual aid / charity)?',
    options: [
      'A maxim violating a perfect duty destroys itself as a logical *contradiction in conception* when universalized (universal lying promises abolish trust itself), whereas violating an imperfect duty yields a *contradiction in the will* (rational agents cannot consistently will universal non-assistance when they themselves need help).',
      'Perfect duties apply only to God, whereas imperfect duties apply solely to flawed finite humans.',
      'Violating a perfect duty maximizes overall pain, while violating an imperfect duty maximizes pleasure.',
      'Imperfect duties are merely optional polite suggestions without genuine moral obligation.',
    ],
    correctIndex: 0,
    correctExplanation:
      'At Groundwork 4:422–424, Kant tests four maxims: suicide and deceitful borrowing collapse into *contradictions in conception* (a world where everyone makes false promises destroys the very institution of promising needed for the maxim to work—generating strict *perfect* duties). Neglecting talents and refusing mutual aid *can* be coherently conceived as universal laws of nature, yet no rational agent can *will* them consistently without undermining means to any ends (*contradiction in will* -> wide *imperfect* duties).',
    teachingTakeaway:
      'Contradiction in Conception = breaks the game’s very possibility (strict perfect duty). Contradiction in Will = cuts off universal agency support (wide imperfect duty).',
    distractorAnalysis: {
      1: {
        trapName: 'Divine-Human Split Error',
        whyTempting: '"Perfect" sounds superhuman.',
        refutation: 'Both perfect and imperfect duties bind all rational finite agents; "perfect" means exceptionless determinate prohibition/command (*narrow*), not angelic perfection.',
      },
      2: {
        trapName: 'Rule-Utilitarian Misreading',
        whyTempting: '"What if everyone did that?" looks consequentialist.',
        refutation: 'Kant’s contradiction test checks *rational coherence of agency and intention*, not aggregate utility outcomes.',
      },
      3: {
        trapName: 'Supererogatory Reduction',
        whyTempting: 'Imperfect duties leave latitude in *how much* or *when* to help.',
        refutation: 'Kant insists mutual aid and self-cultivation are genuine *obligatory* duties; latitude concerns execution, not whether to adopt the end at all.',
      },
    },
  },
  {
    id: 'west-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'kant-german-idealism',
    topic: 'Hegel: Moralität vs. Sittlichkeit',
    sourceAnchor: 'Hegel, Elements of the Philosophy of Right §§105–157',
    stem: 'Why does Hegel argue in the Philosophy of Right that Kantian subjective morality (Moralität) remains empty and prone to self-righteousness unless anchored in Ethical Life (Sittlichkeit)?',
    options: [
      'Because Hegel believes individual conscience should be crushed by totalitarian tyranny.',
      'Because Kant encouraged agents to ignore universalizability completely in favor of selfish whims.',
      'Because Moralität focuses solely on abstract inner intention ("no contradiction") outside social norms, whereas Sittlichkeit embodies freedom objectively inside concrete institutions (Family, Civil Society, State) where duty and personal identity reconcile.',
      'Because Moralität belongs strictly to ancient Athens while Sittlichkeit applies only to medieval monasteries.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Hegel honors Kantian *Moralität* for securing modern subjective conscience and autonomy (§105–140), yet charges its universalizability test with "empty formalism" (§135): almost any institution (like private property or theft) is internally consistent unless substantive social content is already presupposed! *Sittlichkeit* (§142ff.) fulfills subjective freedom within rational, mutually recognizable institutions (Family, Civil Society, constitutional State).',
    teachingTakeaway:
      'Kantian *Moralität* tests abstract individual maxims in a vacuum; Hegelian *Sittlichkeit* grounds concrete freedom inside living rational institutions.',
    distractorAnalysis: {
      0: {
        trapName: 'Popperian Totalitarian Caricature',
        whyTempting: 'Karl Popper accused Hegel of statolatry.',
        refutation: 'Hegel’s *Sittlichkeit* expressly incorporates modern subjective rights, conscience, property, and Civil Society (§§182–256), never erasing individual freedom.',
      },
      1: {
        trapName: 'Moralitat Misstatement',
        whyTempting: 'Critics accuse Moralität of arbitrariness.',
        refutation: 'Kant championed universalizability; Hegel argued *formal* universalizability lacks determinate content without institutional contexts.',
      },
      3: {
        trapName: 'Historical Reversal',
        whyTempting: 'Greek polis exemplified immediate custom (*ethos*).',
        refutation: 'Modern *Sittlichkeit* integrates *both* ancient communal solidarity *and* modern Kantian subjective reflection.',
      },
    },
  },
  {
    id: 'west-q123',
    number: 123,
    tier: 'Intermediate',
    subfield: 'early-analytic',
    topic: 'Moore’s Proof of an External World & the Moorean Shift',
    sourceAnchor: 'G. E. Moore, "Proof of an External World" (1939); "A Defence of Common Sense" (1925)',
    stem: 'Why did G. E. Moore famously hold up his hands ("Here is one hand... and here is another; therefore at least two external things exist")—and how does this "Moorean Shift" challenge external-world skepticism?',
    options: [
      'Moore tried to prove mathematically from pure logic that dreaming is conceptually impossible.',
      'Moore contended we are far *more certain* of concrete everyday truths ("Here is a hand") than of any abstruse skeptical epistemological premise (like "knowledge requires ruling out Evil Demons")—so Modus Tollens flips against the skeptic’s premise rather than against our hands.',
      'Moore admitted he could not prove his hands existed without first proving Descartes’s benevolent God.',
      'Moore argued hands are purely mental Berkeleian sense-data rather than objects in physical space.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Moore’s proof looks hilariously simple until one grasps his epistemic hierarchy: if a skeptic argues `P1: If I know I have hands, I know I am not a dream/brain-in-vat; P2: I don’t know I’m not dreaming; C: Therefore I don’t know I have hands`, Moore flips the valid Modus Ponens into a Modus Tollens ("Moorean Shift"): because "I know I have hands" enjoys vastly higher epistemic certainty than the skeptic’s arcane `P2` or closure principle, we reject `P2` instead.',
    teachingTakeaway:
      'One philosopher’s Modus Ponens is another’s Modus Tollens: Moore weighs common-sense certainty *against* skeptical premises—and common sense wins.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Deductive Confusion',
        whyTempting: 'Moore explicitly calls his argument a "rigorous proof."',
        refutation: 'Moore openly admits he *cannot prove* the premise "Here is one hand" from first axioms—yet he insists we *know* many things we cannot formally prove.',
      },
      2: {
        trapName: 'Cartesian Theological Detour',
        whyTempting: 'Descartes anchored external-world certainty in God.',
        refutation: 'Moore reverses Descartes: immediate perceptual certainty stands on its own feet without metaphysical theology.',
      },
      3: {
        trapName: 'Phenomenalist Misattribution',
        whyTempting: 'Earlier Moore defended sense-data.',
        refutation: 'In "Proof of an External World," hands are explicitly defined as objects "met with in space" existing *independently* of our perception.',
      },
    },
  },

  // ================= SET III: ADVANCED (Q124 - Q137) =================
  {
    id: 'west-q124',
    number: 124,
    tier: 'Advanced',
    subfield: 'presocratics-eleatics',
    topic: 'Zeno’s Dichotomy vs. Aristotle’s Potential Infinity',
    sourceAnchor: 'Aristotle, Physics VI.9 (239b11–18), VIII.8 (263a4–b9)',
    stem: 'In Physics VIII.8, why does Aristotle ultimately judge his own earlier solution to Zeno’s Dichotomy ("finite time also has infinitely many halves") insufficient unless paired with the distinction between *potential* and *actual* infinity?',
    options: [
      'Because Aristotle later converted to Eleatic monism and accepted that Achilles never catches the tortoise.',
      'Because matching spatial halves to temporal halves still leaves unclear how a runner *completes* an actually infinite set of distinct completed tasks—so Aristotle replies that the continuum is only *potentially* infinitely divisible, never actually divided unless physically halted.',
      'Because Aristotle discovered modern Cantor transfinite cardinals and infinite convergent series.',
      'Because Zeno’s runner leaps telepathically across spatial gaps in zero time.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Physics VI.2, Aristotle initially dismissed Zeno by pointing out time is as infinitely divisible as distance (233a21–31). Yet in Physics VIII.8 (263a15–b9), Aristotle realizes that only answers the *time-limit* worry, not the *counting/actualizing* worry: a continuous uninterrupted run does *not* actually carve the track into infinitely many separate endpoints—those halves exist purely *potentially* unless a runner physically stops and restarts at each midpoint.',
    teachingTakeaway:
      'Cutting a line infinitely in thought ≠ running infinitely many actual stop-and-go segments: continuity is unbroken potentiality, not a heap of actualized cuts.',
    distractorAnalysis: {
      0: {
        trapName: 'Eleatic Surrender Trap',
        whyTempting: 'Aristotle admits Physics VI’s reply wasn’t deep enough.',
        refutation: 'Aristotle revises *how* he refutes Zeno in Physics VIII.8, never abandoning real physical motion.',
      },
      2: {
        trapName: 'Modern Measure-Theory Anachronism',
        whyTempting: 'Today we resolve convergent sums via `Σ (1/2)^n = 1`.',
        refutation: 'Aristotle strictly rejected *actual* completed mathematical infinities; real limits awaited Cauchy/Weierstrass/Cantor.',
      },
      3: {
        trapName: 'Discrete Quantized Motion Error',
        whyTempting: 'Atomist critics of continuity posited indivisible minimal jumps.',
        refutation: 'Aristotle championed smooth unbroken continuity (*syneches*) against atomic jumps in Physics VI.1.',
      },
    },
  },
  {
    id: 'west-q125',
    number: 125,
    tier: 'Advanced',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Philebus: Fourfold Ontology of Mixture',
    sourceAnchor: 'Plato, Philebus 16c–31a',
    stem: 'In Plato’s late dialogue Philebus (23c–30e), what four ontological classes explain how determinate reality, health, music, and good human lives come into being?',
    options: [
      'The Unlimited (apeiron—continuous more-and-less), Limit (peras—exact mathematical ratio), the Mixture produced by imposing Limit on Unlimited, and Reason (Nous) as the organizing efficient Cause.',
      'Earth, Water, Air, and Fire arranged by Empedoclean Love and Strife.',
      'Sensory perception, opinion, memory, and pure rhetorical persuasion.',
      'Atoms, infinite void, downward weight, and random swerve.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Philebus 23c–27c, Plato bridges Pythagorean number-harmony and Forms: the *Unlimited* (*apeiron*, hotter/colder, higher/lower pitch, pleasure/pain lacking intrinsic bound) receives *Limit* (*peras*, mathematical proportion 2:1, equality) to generate harmonious *Mixtures* (health, music, seasons, the mixed good life)—orchestrated by *Reason/Nous* as cosmic and psychic Cause.',
    teachingTakeaway:
      'Unlimited raw continuum + Mathematical Limit + Rational Cause = Harmonious Mixture (Plato’s late bridge between Forms and empirical cosmos).',
    distractorAnalysis: {
      1: {
        trapName: 'Empedoclean Four Roots Trap',
        whyTempting: 'Fourfold taxonomies evoke Empedocles.',
        refutation: 'Philebus 23c uses abstract Pythagorean-Platonic principles (*peras/apeiron/meikton/aitia*), not four physical elements.',
      },
      2: {
        trapName: 'Epistemic State Swap',
        whyTempting: 'Republic VI and Theaetetus classify cognitive states.',
        refutation: 'Philebus 23c explicitly enumerates four classes of "everything now existing in the universe" (ontological, not mere opinions).',
      },
      3: {
        trapName: 'Atomist Substitution',
        whyTempting: 'Greek physics used *apeiron* void.',
        refutation: 'Plato rejects mechanical atomism and assigns *Nous* (teleological Reason) as the supreme Cause.',
      },
    },
  },
  {
    id: 'west-q126',
    number: 126,
    tier: 'Advanced',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Prime Mover as Final Cause (Metaphysics Λ.7)',
    sourceAnchor: 'Aristotle, Metaphysics XII (Λ).7, 1072a26–1072b30',
    stem: 'How does Aristotle’s Unmoved First Mover (Prōton Kinoun Akinēton) generate eternal circular celestial motion without suffering any physical push-back or alteration itself?',
    options: [
      'By exerting physical gravitational force from the center of the earth outward.',
      'By periodically exploding into cosmic fire every ten thousand years.',
      'By deliberately planning to rescue sinful human souls inside history.',
      'By moving the outermost heaven not mechanically as a pushed lever, but *as an object of love and thought* (hōs erōmenon)—an immaterial pure actuality ("thinking thinking itself") inspiring eternal emulation.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Metaphysics Λ.7 (1072b3), Aristotle faces a physics puzzle: every physical pusher gets pushed back and changes! His brilliant solution: an object of desire (*orekton*) and intelligibility (*noēton*) moves the lover *without being moved itself*. The Prime Mover—pure immaterial *energeia*, "thinking thinking itself" (*noēsis noēseōs*)—moves the cosmos as ultimate Final Cause ("like a beloved," *hōs erōmenon*).',
    teachingTakeaway:
      'Pushing changes the pusher; *inspiring love/emulation* moves the cosmos cleanly without infecting the Prime Mover with potentiality.',
    distractorAnalysis: {
      0: {
        trapName: 'Newtonian Force Anachronism',
        whyTempting: 'Physics invokes attractive forces.',
        refutation: 'Aristotle explicitly assigns the Prime Mover zero magnitude/extension and places cosmic desire in the outermost starry sphere, not Earth’s center.',
      },
      1: {
        trapName: 'Stoic Conflagration Trap',
        whyTempting: 'Aristotle’s cosmos is eternal.',
        refutation: 'Aristotle insists the cosmos has always existed and will never perish or burn periodically.',
      },
      2: {
        trapName: 'Abrahamic Providence Retrojection',
        whyTempting: 'Aquinas and Maimonides adapted Aristotle’s Unmoved Mover for biblical God.',
        refutation: 'Aristotle’s own Prime Mover thinks *only* of the highest object—itself (*noēsis noēseōs*, Λ.9)—not contingent human history.',
      },
    },
  },
  {
    id: 'west-q127',
    number: 127,
    tier: 'Advanced',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Epictetus on Prohairesis and the Dichotomy of Control',
    sourceAnchor: 'Epictetus, Enchiridion 1; Discourses I.1, I.17, II.5',
    stem: 'In Epictetus’s Stoicism, what exact faculty constitutes one’s true moral self—"up to us" (eph’ hēmin) and invulnerable even to tyrants—and why does the Dichotomy of Control exclude bodily health and reputation?',
    options: [
      'Physical musculature, because disciplined athletes never succumb to bodily pain.',
      'Prohairesis (moral purpose / faculty of rational assent and choice), because external outcomes, bodies, and reputations depend on external causes beyond guaranteed command, whereas how we judge and assent to impressions lies wholly within prohairesis.',
      'Private bank accounts hidden beyond imperial Roman taxation.',
      'Passive acceptance of every cruel social injustice without ever trying to act virtuously.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Epictetus opens Enchiridion 1 by dividing everything into what is "up to us" (*eph’ hēmin*—belief/judgment, impulse, desire, aversion: functions of *prohairesis*) and what is "not up to us" (body, property, reputation, office). Not even Zeus can force *prohairesis* to assent against its own judgment (Discourses I.1.23); hence chains bind a leg, never moral purpose.',
    teachingTakeaway:
      'You don’t own outcomes, applause, or even your body’s health—you own *prohairesis*, your rational assent and intention.',
    distractorAnalysis: {
      0: {
        trapName: 'Physicalist Misreading',
        whyTempting: 'Stoics call the mind *pneuma* (subtle breath).',
        refutation: 'Epictetus famously challenges tyrants: "Chain my leg! You cannot chain my *prohairesis*."',
      },
      2: {
        trapName: 'External Resource Fallacy',
        whyTempting: 'People mistake control over money for personal security.',
        refutation: 'Property sits right near the top of Epictetus’s list of externals *not* up to us.',
      },
      3: {
        trapName: 'Quietistic Fatalism Myth',
        whyTempting: 'Accepting events calmly sounds passive.',
        refutation: 'Epictetus stresses *active* civic integrity (Discourses I.2: Helvidius Priscus defying Vespasian while accepting exile/death calmly).',
      },
    },
  },
  {
    id: 'west-q128',
    number: 128,
    tier: 'Advanced',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Plotinus: Contemplation (Theōria) as Production in Enneads III.8',
    sourceAnchor: 'Plotinus, Enneads III.8 ("On Nature and Contemplation and the One")',
    stem: 'In Plotinus’s Enneads III.8, what startling reversal links quiet intellectual contemplation (theōria) to cosmic physical making (poiēsis) in nature?',
    options: [
      'Nature stops contemplating completely and uses noisy mechanical blacksmith tools to forge biological species.',
      'Only human artisans practice contemplation while plants and stars operate blindly without form.',
      'All making is an overflow/shadow of contemplation (*theōria*): just as the One emanates Nous and Soul pours form into matter not by deliberate anxious craftsmanship, even natural growth in plants is silent, effortless downward contemplation.',
      'Contemplation destroys physical bodies instantly upon turning inward toward the One.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Beginning playfully ("Suppose we said everything—rational animals, plants, the earth—strives for contemplation!"), Enneads III.8 establishes a metaphysical law: true creative productivity (*poiēsis*) is never anxious deliberation or manual tinkering; rather, *action is a weakened form of contemplation* (III.8.4), and higher fullness automatically overflows outward as a radiant trace (*theōrēma*) of inner vision.',
    teachingTakeaway:
      'In Plotinus, making isn’t superior to contemplation—Nature grows leaves silently because physical making *is* silent overflow of contemplation.',
    distractorAnalysis: {
      0: {
        trapName: 'Demiurgic Craft Literalism',
        whyTempting: 'Plato’s Timaeus depicts a Craftsman calculating choices.',
        refutation: 'Plotinus explicitly criticizes literal anthropomorphic tinkering (III.2, III.8.2): Nature acts silently without levers, calculation, or hands.',
      },
      1: {
        trapName: 'Cartesian Mechanism Projection',
        whyTempting: 'Modern science strips plants of psychē/thought.',
        refutation: 'Plotinus assigns low-grade living *theōria* even to vegetal World-Soul shaping trees silently.',
      },
      3: {
        trapName: 'Gnostic World-Hatred Confusion',
        whyTempting: 'Plotinus urges turning inward away from sensory distraction.',
        refutation: 'Enneads II.9 ("Against the Gnostics") fiercely defends the physical cosmos as a beautiful living image generated by contemplative World-Soul.',
      },
    },
  },
  {
    id: 'west-q129',
    number: 129,
    tier: 'Advanced',
    subfield: 'medieval-scholasticism',
    topic: 'Aquinas on Divine Simplicity',
    sourceAnchor: 'Thomas Aquinas, Summa Theologiae Ia, q.3, aa.1–8',
    stem: 'In Summa Theologiae Ia q.3, what radical metaphysical identity follows from Aquinas’s demonstration of Divine Simplicity ("in God there is no composition whatsoever")?',
    options: [
      'Not only does God lack bodily parts, matter-form composition, and substance-accident distinction, God’s very essence *is* His own act of existence (Ipsum Esse Subsistens)—so God does not *have* wisdom or goodness, God *is* His own subsistent Wisdom and Existence.',
      'God is a simple single subatomic particle floating inside empty physical space.',
      'God’s essence differs sharply from God’s existence just like every finite creature’s.',
      'Because God is simple, God possesses zero knowledge, power, or relational creativity.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In ST Ia q.3, Aquinas systematically eliminates every creaturely composition in God: no bodily parts (a.1), no matter-form (a.2), no individual-nature gap (a.3), no essence-existence split (a.4: God is *Ipsum Esse Subsistens*), no genus-difference (a.5), no substance-accidents (a.6). Thus all perfections (wisdom, justice, power, life) are ontologically identical inside God’s single indivisible act of Being.',
    teachingTakeaway:
      'Creatures *have* existence, wisdom, and size as composite parts; the First Cause *is* pure subsistent Existence without parts.',
    distractorAnalysis: {
      1: {
        trapName: 'Spatial Atomism Confusion',
        whyTempting: '"Simple" in physics means indivisible particle.',
        refutation: 'ST Ia q.3 a.1 explicitly bars corporeality and spatial extension; divine simplicity is *metaphysical non-composition*, especially act/potency and essence/existence.',
      },
      2: {
        trapName: 'Creaturely Projection',
        whyTempting: 'Aquinas distinguishes *essentia* and *esse* in De Ente et Essentia.',
        refutation: 'That distinction marks *finite creatures*; q.3 a.4 proves God is the unique exception whose essence *is* His *esse*.',
      },
      3: {
        trapName: 'Barren Monolith Caricature',
        whyTempting: 'Saying "no accidents or distinct parts" sounds featureless.',
        refutation: 'For Aquinas, simplicity signals *infinite fullness* (pure Act lacking limiting potency), not impoverished poverty of being.',
      },
    },
  },
  {
    id: 'west-q130',
    number: 130,
    tier: 'Advanced',
    subfield: 'medieval-scholasticism',
    topic: 'Peter Abelard’s Ethics of Intention (Scito te ipsum)',
    sourceAnchor: 'Peter Abelard, Ethics (Scito te ipsum) Part I',
    stem: 'Why does Peter Abelard argue in Scito te ipsum ("Know Yourself") that an external bodily deed (such as giving alms or even killing in total ignorance) has zero intrinsic moral goodness or guilt apart from *consent* (consensus)?',
    options: [
      'Because Abelard preached antinomianism allowing monks to commit any external crime freely.',
      'Because Abelard believed external physical bodies do not exist outside human imagination.',
      'Because Abelard thought natural involuntary desires (e.g., craving forbidden fruit before consenting) already constitute full mortal sin.',
      'Because identically described outward acts can stem from opposite intentions (two people hang the same criminal—one out of judicial duty, one out of private hatred); thus moral merit and sin lie strictly in inner rational *consent* and *intention* before God.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Scito te ipsum, Abelard draws a razor-sharp triad: natural inclination (*suggestio/vitium*), rational *consent* (*consensus* to act against or with God’s known will), and outward physical execution (*actio*). Experiencing a natural temptation isn’t yet sin, and executing the outer action adds no extra moral guilt once full *consent* is given (though civil courts judge external deeds for deterrence); merit rests wholly on whether one’s *intentio* genuinely aligns with objective good.',
    teachingTakeaway:
      'Temptation ≠ Sin; Outer Deed alone ≠ Merit. Moral weight lives strictly in inner rational *consent* and *intention*.',
    distractorAnalysis: {
      0: {
        trapName: 'Subjectivist Caricature',
        whyTempting: 'Bernard of Clairvaux attacked Abelard for supposedly making good intentions excuse bad deeds.',
        refutation: 'Abelard explicitly insists an intention isn’t good merely because the agent *thinks* it is good; it must objectively accord with divine reason (avoiding culpable negligence).',
      },
      1: {
        trapName: 'Berkeleian Anachronism',
        whyTempting: 'Elevating inner consent over outer acts diminishes bodily acts.',
        refutation: 'Abelard calls outer deeds morally *indifferent in themselves*—not unreal physically!',
      },
      2: {
        trapName: 'Temptation-Sin Conflation',
        whyTempting: 'Augustinian traditions worried over unruly desires (*concupiscentia*).',
        refutation: 'Abelard makes a celebrated point: feeling natural appetite (e.g. hunger or desire) is a raw trial enabling virtue—sin occurs *only* upon rational *consent*.',
      },
    },
  },
  {
    id: 'west-q131',
    number: 131,
    tier: 'Advanced',
    subfield: 'early-modern',
    topic: 'Spinoza: Mind as Idea of the Body',
    sourceAnchor: 'Spinoza, Ethics IIp11–13, IIIp2s',
    stem: 'If Spinoza’s "mind" and "body" are one and the same individual thing conceived under two distinct attributes (IIp7s, IIp21s), why does Spinoza warn in Ethics IIIp2 against saying "the mind commands the arm to move"?',
    options: [
      'Because Spinoza actually restores Cartesian pineal gland causation in Book III.',
      'Because modes of Thought can only be causally explained by other modes of Thought, and modes of Extension strictly by other modes of Extension—so a "free mental decree" and the corresponding "bodily appetite" are the *exact same event* under two attributes, not cross-attribute pushing.',
      'Because Spinoza denies that human bodies ever move in accordance with mechanical physics.',
      'Because human minds possess zero ideas corresponding to bodily affections.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Spinoza strictly enforces the "Causal/Conceptual Barrier" between attributes (IIp6, IIIp2): Extension never acts on Thought and Thought never pushes Extension. Instead, Mind *is* the idea of its actually existing Body (IIp13); what feels like a voluntary decision in consciousness *is* simultaneously the complex physical brain/body configuration under Extension (IIIp2s)—eliminating Descartes’s impossible pineal collision.',
    teachingTakeaway:
      'Dual-aspect identity with causal parallelism: your "decision" doesn’t *cause* your neurons to fire—it *is* the mental attribute of that exact bodily modification.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Relapse',
        whyTempting: 'Ethics V still speaks metaphorically of mind’s power over passions.',
        refutation: 'Ethics V Preface explicitly mocks Descartes’s pineal-gland hypothesis as obscurer than occult qualities.',
      },
      2: {
        trapName: 'Anti-Mechanist Error',
        whyTempting: 'Spinoza stresses mental freedom in Ethics V.',
        refutation: 'Spinoza insists in IIIp2s that nobody yet knows all that the *body alone* can do strictly by the laws of corporeal nature!',
      },
      3: {
        trapName: 'Body-Blind Mind Trap',
        whyTempting: 'Rationalists value pure intellect over sense.',
        refutation: 'Ethics IIp13 defines the very *object* of the human mind as nothing other than the human body.',
      },
    },
  },
  {
    id: 'west-q132',
    number: 132,
    tier: 'Advanced',
    subfield: 'early-modern',
    topic: 'Locke on Nominal Essence vs. Real Essence',
    sourceAnchor: 'John Locke, An Essay Concerning Human Understanding III.3.15–18, III.6',
    stem: 'Why does John Locke argue in Essay Book III that biological classifications like "gold" or "horse" sort individuals by *nominal essence* rather than *real essence*?',
    options: [
      'Because Locke proves real microscopic atomic constitutions of gold do not exist at all.',
      'Because human senses directly perceive each substance’s hidden corpuscular structure, rendering nominal names redundant.',
      'Because humans remain ignorant of hidden insensible corpuscular microstructures (*real essences*), so we bundle observable qualities (yellow, malleable, soluble in aqua regia) into abstract general ideas (*nominal essences*) that govern our words.',
      'Because Aristotle proved biological species are eternal unchanging Platonic forms fixed in heaven.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Locke separates *real essence* (the unknown insensible corpuscular constitution causing observable properties, Essay III.3.15) from *nominal essence* (the abstract complex idea we attach to a general word like "gold" or "man"). Because nature produces gradual borderline cases ("changelings," hybrids) and our senses stop at surface traits, our species-boundaries follow *nominal* sorting conventions—not eternal fixed Aristotelian substantial forms.',
    teachingTakeaway:
      'Nature has real micro-structures (*real essence*), yet human taxonomy draws borderlines using observable feature-bundles (*nominal essence*).',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Realist Radicalization',
        whyTempting: 'Locke says species are "the workmanship of the understanding."',
        refutation: 'Locke explicitly *affirms* real unknown corpuscular constitutions ("real essences") underlying observable regularities—against pure conventionalism.',
      },
      1: {
        trapName: 'Microscopic Omniscience Error',
        whyTempting: 'Today we know gold’s atomic number 79.',
        refutation: 'Locke stressed 17th-century human sensory limits (Essay IV.3.25) precisely to show why everyday species-sorting relies on nominal, not real, essences.',
      },
      3: {
        trapName: 'Scholastic Relapse',
        whyTempting: 'Aristotelian essence language uses "essence."',
        refutation: 'Book III.6 is a sustained polemic *against* scholastic real immutable substantial forms.',
      },
    },
  },
  {
    id: 'west-q133',
    number: 133,
    tier: 'Advanced',
    subfield: 'kant-german-idealism',
    topic: 'Kant: Transcendental Idealism vs. Empirical Realism',
    sourceAnchor: 'Kant, Critique of Pure Reason A369–378; Prolegomena §§13, 49',
    stem: 'How can Kant simultaneously maintain that he is a *Transcendental Idealist* AND an *Empirical Realist*, fiercely distinguishing his system from Berkeley’s "dogmatic idealism"?',
    options: [
      'Space, time, and physical objects are mere *appearances* relative to human sensibility when viewed *transcendentally* (not things-in-themselves), yet within empirical experience extended bodies in space are just as genuinely real and non-illusory as inner mental states (*empirical realism*).',
      'Empirical objects exist solely as private dreams while things-in-themselves are directly seen through telescopes.',
      'Kant accepts Berkeley’s claim that extended matter in space is logically self-contradictory.',
      'Transcendental Idealism claims God continuously generates illusions to deceive empirical physicists.',
    ],
    correctIndex: 0,
    correctExplanation:
      'At A370–375 and Prolegomena §13 Notes II–III, Kant rejects the conflation of *appearance* (Erscheinung) with *illusion* (Schein). Space and time are *transcendentally ideal* (nothing apart from human forms of intuition), yet *empirically real* (objectively valid for every possible human outer experience, governed by strict causal laws and independent of private fancy—unlike Berkeley, who degraded bodies to mere sensory ideas).',
    teachingTakeaway:
      'Appearance ≠ Illusion: empirical reality stands on solid objective physics inside space-time, even though space-time isn’t a feature of things-in-themselves.',
    distractorAnalysis: {
      1: {
        trapName: 'Dream-Illusion Confusion',
        whyTempting: 'Calling space "ideal" makes it sound like a dream.',
        refutation: 'Kant’s Refutation of Idealism (B274–279) proves inner temporal experience actually *presupposes* genuinely existing outer spatial objects.',
      },
      2: {
        trapName: 'Berkeleyan Assimilation',
        whyTempting: 'Garve and Feder’s 1782 Göttingen review famously lumped Kant with Berkeley.',
        refutation: 'Kant added the Prolegomena Appendix and 1787 Refutation of Idealism specifically to crush that misreading.',
      },
      3: {
        trapName: 'Cartesian Deceiver Projection',
        whyTempting: 'Early modern epistemology worried over systematic deception.',
        refutation: 'For Kant, our sensibility and understanding provide the *only* standard of empirical truth, not divine deception.',
      },
    },
  },
  {
    id: 'west-q134',
    number: 134,
    tier: 'Advanced',
    subfield: 'kant-german-idealism',
    topic: 'Hegel’s Doppelsatz: "What is Rational is Actual"',
    sourceAnchor: 'Hegel, Philosophy of Right Preface (1820); Encyclopedia Logic §6',
    stem: 'Why did Hegel protest in Encyclopedia Logic §6 against critics who read his famous Philosophy of Right dictum—"What is rational is actual (wirklich), and what is actual is rational"—as reactionary blessing of every corrupt existing regime?',
    options: [
      'Because Hegel meant to incite immediate violent Jacobin revolution against all European governments.',
      'Because Hegel held that Prussian tax laws are logically derived mathematical theorems.',
      'Because Hegel denied that any concrete historical institutions exist outside pure abstract thought.',
      'Because in Hegel’s technical Logic, *Actuality* (Wirklichkeit) denotes not every contingent brute passing *existence* (Existenz/Dasein—like bad laws or rotten rulers), but only essence that has rationally realized itself in genuine historical necessity.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Encyclopedia §6, Hegel sharply rebukes lazy readers who equate *Wirklichkeit* (Actuality) with mere observable "what happens to exist right now" (*Dasein/Existenz*): an arbitrary caprice, evil deed, or decaying corrupt state certainly *exists*, yet lacks true *Actuality* because it is out of step with rational freedom—and philosophy grasps the rational core already struggling into historical actuality.',
    teachingTakeaway:
      'Existenz (mere empirical fact, including bad states) ≠ Wirklichkeit (rational essence made real): Hegel distinguishes enduring rationality from passing corruption.',
    distractorAnalysis: {
      0: {
        trapName: 'Jacobin Inversion',
        whyTempting: 'Left Hegelians read the Doppelsatz dynamically as a demand to *make* the world rational.',
        refutation: 'While dynamic, Hegel expressly rejects utopian "oughts" imposed by abstract Jacobin destruction ("the owl of Minerva flies at dusk").',
      },
      1: {
        trapName: 'Geometric Rationalism Trap',
        whyTempting: 'Spinoza wrote Ethics in geometric order.',
        refutation: 'Hegel explicitly separates contingent empirical details (exact prison sentences or tax rates) from rational philosophical necessity.',
      },
      2: {
        trapName: 'Acosmism / Idealist Caricature',
        whyTempting: 'Critics accuse absolute idealism of erasing empirical existence.',
        refutation: 'Hegel’s Philosophy of Right devotes over 300 paragraphs to concrete courts, police, corporations, markets, and parliaments.',
      },
    },
  },
  {
    id: 'west-q135',
    number: 135,
    tier: 'Advanced',
    subfield: 'early-analytic',
    topic: 'Russell’s Logical Atomism and Negative Facts',
    sourceAnchor: 'Bertrand Russell, The Philosophy of Logical Atomism (1918), Lectures I–III',
    stem: 'During his 1918 Logical Atomism lectures, why did Bertrand Russell famously shock his Harvard/London audiences (causing "nearly a riot") by insisting on the reality of *negative facts* (e.g., "that Charles I did not die in his bed")?',
    options: [
      'Because Russell wanted to resurrect Parmenides’s void as an invisible dark gas.',
      'Because if every true atomic proposition requires an objective truth-making *fact* in the world, then "¬p" ("Socrates is not alive") cannot be made true merely by positive facts alone without adding a totality/negative fact ruling out any other positive states.',
      'Because Russell rejected negation symbols from Principia Mathematica completely.',
      'Because Russell identified truth purely with subjective human disbelief inside psychology.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Lecture III of Philosophy of Logical Atomism, Russell adopts strict correspondence truth-making: every simple true sentence needs an objective *fact*. If the world listed only positive facts (`a is red`, `b is cold`), nothing in that positive list alone says *that’s all*—nor directly grounds why `"Socrates is not alive"` is objectively true! Hence Russell reluctantly accepted irreducible *negative facts* (or general "that’s all" facts).',
    teachingTakeaway:
      'Correspondence truth-making meets negation: a mere catalog of positive facts cannot entail `"there are no unicorns"` without a negative/totality fact.',
    distractorAnalysis: {
      0: {
        trapName: 'Pre-Socratic Void Confusion',
        whyTempting: 'Negative facts sound like "non-being."',
        refutation: 'Russellian facts aren’t spooky missing objects ("nothingness"); they are structured objective *obtaining states of affairs* (`¬Fa`) making false positive claims false.',
      },
      2: {
        trapName: 'Connective Elimination Error',
        whyTempting: 'Wittgenstein’s Tractatus argued logical constants don’t represent objects.',
        refutation: 'Russell retained negation inside atomic/molecular correspondence truth-making precisely in contrast to Wittgenstein’s view.',
      },
      3: {
        trapName: 'Psychologistic Inversion',
        whyTempting: 'Demos suggested explaining `"not p"` via incompatibility of beliefs.',
        refutation: 'Russell fiercely attacked Demos’s "incompatibility" dodge as circularly sneaking negation back in inside objective facts.',
      },
    },
  },
  {
    id: 'west-q136',
    number: 136,
    tier: 'Advanced',
    subfield: 'early-analytic',
    topic: 'Wittgenstein’s Tractatus: Picture Theory & Saying vs. Showing',
    sourceAnchor: 'Ludwig Wittgenstein, Tractatus Logico-Philosophicus 2.1–4.1212, 6.54',
    stem: 'In Wittgenstein’s Tractatus Logico-Philosophicus, why can a proposition depict an atomic state of affairs—yet *cannot* depict its own shared "logical form" (4.121)?',
    options: [
      'Because logical form is a physical object located solely in Vienna.',
      'Because Wittgenstein accepts Frege’s view that logical sentences name abstract truth-objects.',
      'Because a picture must share *logical form* with reality in order to depict anything at all; trying to picture logical form itself would require standing *outside* logic—so logical form can only *show itself* (zeigend), never be *said* (gesagt).',
      'Because ordinary language sentences never have truth conditions.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In TLP 2.17–2.18 and 4.12–4.1212, every picture mirrors reality by sharing *pictorial/logical form*. Yet a picture cannot depict *its own* form of representation: you cannot step outside logic to describe how logic hooks onto the world ("What *can* be shown *cannot* be said," 4.1212). This drives TLP 6.54’s famous ladder: even the Tractatus’s own propositions are strictly elucidatory *Unsinn* (nonsense) to be kicked away once one sees the world aright.',
    teachingTakeaway:
      'You can say *what* facts obtain inside logical space, never step outside logical space to describe how language mirrors reality; that only *shows itself*.',
    distractorAnalysis: {
      0: {
        trapName: 'Physicalist Parody',
        whyTempting: 'Pictures in everyday life are physical photos.',
        refutation: 'Logical form in TLP is structural isomorphism of possibilities of combination, not a physical artifact.',
      },
      1: {
        trapName: 'Fregean Name-Assimilation',
        whyTempting: 'Frege famously treated true/false sentences as names of The True and The False.',
        refutation: 'TLP 3.14–3.144 emphatically *rejects* Frege: propositions are articulate facts/pictures, *not* composite names of truth-values.',
      },
      3: {
        trapName: 'Late-Wittgenstein Retrojection',
        whyTempting: 'PI shifts focus to non-descriptive language-games.',
        refutation: 'TLP treats bipolar truth-conditions ("how things stand if true," 4.024) as the very essence of senseful propositions.',
      },
    },
  },
  {
    id: 'west-q137',
    number: 137,
    tier: 'Advanced',
    subfield: 'presocratics-eleatics',
    topic: 'Pythagorean Crisis of Incommensurability',
    sourceAnchor: 'Aristotle, Prior Analytics I.23 (41a26–30); Plato, Theaetetus 147d–148b',
    stem: 'Why did the mathematical discovery that the diagonal and side of a unit square (`√2`) are *incommensurable* (cannot be expressed as any ratio of whole integers) strike a devastating blow to early Pythagorean number-cosmology?',
    options: [
      'Because early Pythagoreans identified extended cosmic reality with discrete integer-number points and rational ratios (*logoi*), yet geometry forced irrational magnitudes that resist whole-number arithmetic.',
      'Because it proved geometric triangles do not exist in physical carpentry.',
      'Because Hippasus demonstrated mathematically that `1 + 1 = 3` in base ten.',
      'Because it convinced Plato to ban mathematics entirely from the Academy curriculum.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Early Pythagoreanism held "all things are number" (*arithmos*, conceived as discrete whole-integer units/pebbles). Proving by *reductio ad absurdum* (cited at Aristotle, Prior Analytics 41a26: assuming `d/s` reduced to lowest integers makes an integer simultaneously odd and even) showed continuous geometric magnitude cannot reduce to discrete whole-number ratios—catalyzing Eudoxus’s theory of proportions and Plato’s separation of geometry from arithmetic.',
    teachingTakeaway:
      'Discrete integers (`p/q`) failed to measure even a square’s diagonal (`√2`), shattering naive "everything is integer-ratios" ontology.',
    distractorAnalysis: {
      1: {
        trapName: 'Pragmatic Confusion',
        whyTempting: 'Carpenters only approximate diagonals.',
        refutation: 'The crisis was strictly *theoretical*: exact geometric existence (`√2`) exceeds rational integers.',
      },
      2: {
        trapName: 'Arithmetic Absurdity',
        whyTempting: 'The proof uses odd/even contradiction.',
        refutation: 'The contradiction comes from assuming `√2 = p/q` in lowest terms, not rejecting elementary addition.',
      },
      3: {
        trapName: 'Anti-Mathematical Myth',
        whyTempting: 'Incommensurability shocked Pythagoreans.',
        refutation: 'Plato made geometry *mandatory* at the Academy ("Let no one ignorant of geometry enter") and celebrated Theaetetus’s work on irrationals!',
      },
    },
  },

  // ================= SET III: EXPERT (Q138 - Q150) =================
  {
    id: 'west-q138',
    number: 138,
    tier: 'Expert',
    subfield: 'presocratics-eleatics',
    topic: 'Gorgias’s On Non-Being (Eleatic Parody)',
    sourceAnchor: 'Gorgias of Leontini, DK 82 B3 (Sextus M VII.65–87; Pseudo-Aristotle MXG)',
    stem: 'In On Not-Being (or On Nature), how does the Sophist Gorgias weaponize Eleatic logic *against* Parmenides and Melissus in his famous threefold thesis?',
    options: [
      'He proves empirically that fire, water, and earth are eternal corporeal substances.',
      'He accepts Parmenides’s Being as completely knowable and instantly communicable through spoken words.',
      'He rejects rhetoric completely in favor of silent mystical contemplation of the One.',
      'He argues sequentially: (1) Nothing exists (neither Being nor Not-Being can be neither eternal nor generated, neither one nor many); (2) even if something exists, it is unknowable (thought does not entail existence—we can think chariots racing on the sea); (3) even if knowable, it cannot be communicated (speech transmits words/sounds, never the external colored/real thing itself).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Gorgias (DK 82 B3) flips Eleatic deduction into a playful yet formidable *reductio*: playing Parmenides against Melissus ("if it is eternal it is unlimited, if unlimited it is nowhere, so nothing!"), severing Parmenides B3’s link between thinking and being via fictional imaginings ("chariots on the sea"), and driving a wedge between spoken auditory signs (*logos*) and non-auditory external things.',
    teachingTakeaway:
      'Gorgias turns Eleatic deduction upside down: if pure Eleatic strictures hold, you don’t get the One—you get radical ontological, epistemic, and linguistic skepticism.',
    distractorAnalysis: {
      0: {
        trapName: 'Empedoclean Swap',
        whyTempting: 'Gorgias actually studied under Empedocles in Sicily.',
        refutation: 'In *On Non-Being*, Gorgias uses pure Eleatic *reductio* arguments rather than Empedoclean four-root cosmology.',
      },
      1: {
        trapName: 'Eleatic Alignment Error',
        whyTempting: 'Gorgias mimics Parmenides’s exact title (*Peri Physeōs*) and terminology.',
        refutation: 'Every step of B3 systematically attacks *both* Being and communication, reversing Parmenides’s conclusions.',
      },
      2: {
        trapName: 'Anti-Rhetorical Inversion',
        whyTempting: 'Claiming speech cannot transmit reality sounds anti-rhetorical.',
        refutation: 'Severing logos from absolute truth actually liberated Gorgianic *rhetoric* (*Encomium of Helen*) as pure persuasive craft (*peithō*).',
      },
    },
  },
  {
    id: 'west-q139',
    number: 139,
    tier: 'Expert',
    subfield: 'plato-aristotle',
    topic: 'Plato’s Timaeus: Reason (Nous) Persuading Necessity (Anankē)',
    sourceAnchor: 'Plato, Timaeus 47e–56c',
    stem: 'Why does Timaeus call the physical cosmos a "mixed offspring of Reason (Nous) and Necessity (Anankē)" (Timaeus 48a), rather than either pure intelligent design or blind mechanical chance?',
    options: [
      'Because the Demiurge creates matter ex nihilo by pure command without any pre-existing constraints.',
      'Because Reason (*Nous*) does not create chaos from nothing; instead it "persuades" the pre-existing erratic wandering material causes (*Anankē* / Receptacle) toward optimal mathematical beauty—like the two right-triangle building blocks—yet residual physical limits (e.g., fragile thin skulls protecting agile brains) persist.',
      'Because *Anankē* means conscious evil demons sabotaging the cosmos.',
      'Because Reason fails completely, leaving the stars in meaningless random disorder.',
    ],
    correctIndex: 1,
    correctExplanation:
      'At Timaeus 47e–48b and 75a–d, Plato rejects omnipotent ex nihilo creation *and* Democritean blind chance. The Demiurge works like a master craftsman confronting stubborn timber (*Anankē*, physical "auxiliary causes" lacking teleology on their own): Reason *persuades* Necessity for the best possible copy of the Eternal Model, yet material trade-offs explain why a thick unbreakable skull would ruin thin perceptual intelligence.',
    teachingTakeaway:
      'Plato’s cosmology isn’t effortless miracle-making; it’s *craftsmanship under constraint*: Reason coaxing stubborn material Necessity toward order.',
    distractorAnalysis: {
      0: {
        trapName: 'Ex Nihilo Anachronism',
        whyTempting: 'Later Christian readers aligned Timaeus with Genesis.',
        refutation: 'Timaeus explicitly begins with pre-existing disorderly chaotic motions inside the Receptacle (*chōra*, 30a, 52d) rather than *ex nihilo*.',
      },
      2: {
        trapName: 'Manichaean Evil-Matter Error',
        whyTempting: 'Later Gnostics demonized *Anankē* and matter.',
        refutation: 'In Timaeus 48a, Necessity is simply the *wandering causal constraint* ("auxiliary cause") of physical stuffs, malleable to persuasion, not an evil deity.',
      },
      3: {
        trapName: 'Atomist Surrender',
        whyTempting: '"Wandering cause" sounds purely chaotic.',
        refutation: 'Timaeus emphasizes repeatedly that *Nous* *overrules* and persuades Necessity "for the most part" (48a) into mathematical regular polygons.',
      },
    },
  },
  {
    id: 'west-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'plato-aristotle',
    topic: 'Aristotle’s Metaphysics Zeta: Z.13 & Z.17',
    sourceAnchor: 'Aristotle, Metaphysics VII (Z).13 (1038b8–1039a23), Z.17 (1041a6–b33)',
    stem: 'Why does Aristotle conclude in Metaphysics Z.13 that "no universal is substance," yet shift in Z.17 to redefine substance as a "principle and cause of being"—how do Z.13 and Z.17 reconcile?',
    options: [
      'Aristotle contradicts himself irreconcilably and admits Plato’s transcendent separated Forms were right after all.',
      'Aristotle turns substance into an amorphous heap of unordered material elements like Empedocles’s fire and earth.',
      'Because a *generic universal* predicable of many things fails to be a determinate "this" (*tode ti*), whereas the *individual/immanent substantial form* in Z.17 is *not* a mere heap-element (letter B or A), but the unifying formal-final *cause* making flesh/bones into *one* syllable or living human.',
      'Because in Z.17 "substance" applies only to logical grammatical predicates, never biological organisms.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Z.13, Aristotle crushes Platonic realism: whatever is common/predicable of many (*katholou*) cannot be *ousia* of each particular (otherwise Socrates would contain many actual substances like Animal and Bipedal!). In Z.17, Aristotle pivots: don’t treat Form as one more material "element" (like syllables `b` + `a` needing glue ad infinitum); treat Form as *structural principle and causal why* ("why are these bricks and timbers a house?" -> its organizing essence/form).',
    teachingTakeaway:
      'Form isn’t another brick added to the pile (Z.17) nor a vague shared adjective (Z.13); Form is the dynamic organizing *cause* unifying matter into one individual.',
    distractorAnalysis: {
      0: {
        trapName: 'Aporetic Collapse Myth',
        whyTempting: 'Zeta is famously called Aristotle’s most tortuous book.',
        refutation: 'Z.17 explicitly launches "another fresh starting-point" (*allēn archēn*, 1041a6) specifically designed to resolve the earlier Z.13–16 impasse.',
      },
      1: {
        trapName: 'Element-Heap Reduction',
        whyTempting: 'Z.17 uses the syllable `BA` composed of letters `B` and `A`.',
        refutation: 'Aristotle uses `BA` specifically to *refute* heap-reduction: a syllable isn’t `B` + `A` alone, any more than flesh is mere fire + earth (1041b11–33).',
      },
      3: {
        trapName: 'Linguistic Nominalism Swap',
        whyTempting: 'Zeta analyzes "saying something of something."',
        refutation: 'Aristotle’s paradigm substances in Z.17 and H.2 are real biological organisms, thresholds, and houses—not mere grammatical tags.',
      },
    },
  },
  {
    id: 'west-q141',
    number: 141,
    tier: 'Expert',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Epicurus’s Canonica: "All Perceptions Are True"',
    sourceAnchor: 'Epicurus, Principal Doctrines 23–24; Lucretius IV.379–521; Sextus M VII.203–216',
    stem: 'What seemingly paradoxical claim does Epicurus mean in his Canonica when he famously defends the slogan "Every sense-impression (aisthēsis) is true (alēthēs)"—even when a square tower looks round from afar?',
    options: [
      'A sense organ is completely irrational/non-interpretive (*alogos*) and passively registers the real physical stream of atomic films (*eidōla*) actually hitting the eye (a distant tower’s films *have* blunted corners in transit)—error enters only when *opinion* (doxa) jumps to judge the distant object itself is round.',
      'A square stone tower physically morphs its bricks into a cylinder whenever an observer walks half a mile back.',
      'Epicurus agrees with Protagoras that nothing has a mind-independent atomic shape.',
      'Sense organs construct active deductive syllogisms before reporting colors to the soul.',
    ],
    correctIndex: 0,
    correctExplanation:
      'If even one perception were false without a higher criterion, skepticism would triumph completely (PD 23, Lucretius IV.480). So Epicurus isolates *aisthēsis* strictly as passive mechanical contact with incoming *eidōla* (atomic films): because *aisthēsis* adds nothing and subtracts nothing, it infallibly reports what struck the organ ("the incoming image really has rounded edges!"). Error belongs strictly to premature cognitive *opinion* (*prosdoxazomenon*) about the distant source.',
    teachingTakeaway:
      'Sensation never lies because it never *judges*—it just prints the incoming film-impact; your *interpretation* creates the illusion.',
    distractorAnalysis: {
      1: {
        trapName: 'Physical Morphing Absurdity',
        whyTempting: 'If the sensation is "true," it might sound like the brick tower really turns round.',
        refutation: 'Lucretius (IV.353–363) explicitly explains the *air friction* blunts the traveling *eidōla*’s corners while the tower itself stays square.',
      },
      2: {
        trapName: 'Protagorean Relativism Swap',
        whyTempting: '"All impressions are true" sounds like "man is the measure."',
        refutation: 'For Epicurus, atomic shapes are strictly objective (*eteēi*); *alēthēs* means "real/faithful causal registration of incoming films," not "every conflicting opinion is true."',
      },
      3: {
        trapName: 'Stoic Intellectualization',
        whyTempting: 'Stoics allow reason into adult perceptual assent.',
        refutation: 'Epicurus explicitly defines *aisthēsis* as *alogos* (non-rational/non-inferential, DL 10.31) precisely to shield it from error.',
      },
    },
  },
  {
    id: 'west-q142',
    number: 142,
    tier: 'Expert',
    subfield: 'hellenistic-neoplatonism',
    topic: 'Plotinus on Eternity and Time (Enneads III.7)',
    sourceAnchor: 'Plotinus, Enneads III.7 ("On Eternity and Time")',
    stem: 'In Enneads III.7, why does Plotinus reject Aristotle’s definition of time ("the number/measure of motion") and instead define Time as "the life of the Soul in its movement from one stage of life to another"?',
    options: [
      'Because Plotinus claims physical celestial spheres stand completely motionless across history.',
      'Because Plotinus reduces time strictly to a human psychological hallucination lacking cosmic reality.',
      'Because Plotinus denies any distinction between timeless Eternity (*aiōn*) and unfolding Time (*chronos*).',
      'Because Aristotle’s "number of motion" tells us *how we measure* time rather than *what time itself is*, whereas Plotinus grounds Time ontologically: Soul, restless to unfold Intellect’s simultaneous Eternity (*aiōn*) piecemeal, produces sequential temporal life as Eternity’s moving image.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Enneads III.7.9–11, Plotinus runs an exhaustive dialectic against Aristotelian, Stoic, and Epicurean theories of time: numbering motion presupposes time (what if motion stops or speeds vary? III.7.9). Following Plato’s Timaeus ("a moving image of eternity"), Plotinus diagnoses the *genesis* of Time: Eternity is the total concentrated Life of Intellect (*Nous*) all-at-once; Soul, possessing an unquiet (*polypragmōn*) desire to express that richness sequentially, *temporalizes itself*, producing cosmos and time together.',
    teachingTakeaway:
      'Intellect lives Eternity *all-at-once*; Soul lives Time *chapter-by-chapter*—not measured by clocks, but generating the very succession clocks count.',
    distractorAnalysis: {
      0: {
        trapName: 'Eleatic Denial',
        whyTempting: 'Plotinus criticizes linking time’s essence to cosmic planetary motion.',
        refutation: 'Plotinus fully affirms planetary rotation; he simply treats celestial motion as *in* time and *measuring* time, not generating what time *is*.',
      },
      1: {
        trapName: 'Subjective Illusion Error',
        whyTempting: '"Life of the Soul" sounds like private individual introspection (later Augustine).',
        refutation: 'In Enneads III.7.11, it is the cosmic *World-Soul*—prior to individual human watches—that generates real cosmic Time.',
      },
      2: {
        trapName: 'Eternity-Time Collapse',
        whyTempting: 'Plotinus defines both Eternity and Time as "Life."',
        refutation: 'Eternity is the unextended simultaneous Life of *Nous* (III.7.3); Time is the *stretched-out* (*diastasis*) sequential Life of *Soul* (III.7.11).',
      },
    },
  },
  {
    id: 'west-q143',
    number: 143,
    tier: 'Expert',
    subfield: 'medieval-scholasticism',
    topic: 'Anselm’s De Veritate: Truth as Rectitudo',
    sourceAnchor: 'Anselm of Canterbury, De Veritate §§2–11',
    stem: 'In his dialogue De Veritate, how does Anselm unify the truth of spoken propositions, the truth of moral will, and the truth of sensory/ontological essences under one single concept?',
    options: [
      'By declaring all statements true whenever a church bishop declares them useful.',
      'By defining truth across every domain as *rectitudo* ("rightness perceptible only to the mind")—doing/signifying what a thing *ought* to do according to supreme Truth.',
      'By restricting "truth" exclusively to syntactic grammatical accuracy in spoken Latin.',
      'By claiming human wills possess zero freedom to deviate from cosmic necessity.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In De Veritate §§2–11, Anselm distinguishes two "rightnesses" in language (merely signifying *correctly* grammatically vs. signifying *that-which-is* as speech was made to do) and widens *rectitudo* to thought, willing, action, senses, and essences: everything is "true" when it realizes the rightness (*rectitudo*) ordered for it by Supreme Truth—culminating in justice itself as "rightness of will kept for its own sake" (§12).',
    teachingTakeaway:
      'Anselm unites epistemology, ontology, and ethics under *rectitudo*: true speech, true things, and just wills all hit their teleological rightness.',
    distractorAnalysis: {
      0: {
        trapName: 'Authoritarian Pragmatism',
        whyTempting: 'Anselm was Archbishop of Canterbury.',
        refutation: 'De Veritate is a pure philosophical dialogue arguing from rational *rectitudo* and correspondence, never mere institutional authority.',
      },
      2: {
        trapName: 'Narrow Semantic Reduction',
        whyTempting: 'De Veritate starts with truth of propositions in §2.',
        refutation: '§2 immediately moves beyond propositional syntax to truth of opinion, will, action, senses, and being of things (§7–11).',
      },
      3: {
        trapName: 'Hard Determinism Error',
        whyTempting: 'Natural fire "does truth" necessarily by heating.',
        refutation: 'Anselm explicitly contrasts fire’s non-free necessity with rational wills freely preserving *rectitudo* for its own sake (§5, §12).',
      },
    },
  },
  {
    id: 'west-q144',
    number: 144,
    tier: 'Expert',
    subfield: 'medieval-scholasticism',
    topic: 'Aquinas: Per Se vs. Per Accidens Causal Series',
    sourceAnchor: 'Thomas Aquinas, Summa Theologiae Ia, q.2 a.3 (First Way) & q.46 a.2 ad 7',
    stem: 'Why does Thomas Aquinas concede that an infinite backwards chain of fathers begetting sons (*per accidens* causal series) might be philosophically possible if the world were eternal—yet maintain an infinite regress in the First/Second Ways (*per se* causal series) is strictly impossible?',
    options: [
      'Because Aquinas forgot his own arguments between Question 2 and Question 46.',
      'Because fathers don’t rely on *concurrent* causal dependency to stay alive, whereas a stick moving a stone *right now* (*per se* ordered simultaneous series) transmits causal actuality only insofar as a non-instrumental First Mover acts at that very moment.',
      'Because Aquinas proved purely by Aristotelian physics that the universe began 6,000 years ago.',
      'Because Aquinas rejects efficient causality altogether in Question 46.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A classic misreading thinks Aquinas claims "you can’t have an infinite timeline going back to the Big Bang." In ST Ia q.46 a.2, Aquinas explicitly states reason alone *cannot* disprove an eternal universe! Why then do the First and Second Ways ban infinite regress? Because they trace *essentially ordered* (*per se*) simultaneous dependence (stick moved *now* by hand moved *now* by muscles -> ultimately Unmoved Pure Act), not temporally stretched *per accidens* ancestor chains.',
    teachingTakeaway:
      'Horizontal timeline of ancestors (*per accidens*): Aquinas says an infinite past can’t be disproved by reason alone! Vertical present dependency (*per se*): needs an Unmoved Anchor right *now*.',
    distractorAnalysis: {
      0: {
        trapName: 'Self-Contradiction Myth',
        whyTempting: 'Q.2 bans infinite regress while Q.46 allows eternal world.',
        refutation: 'Q.46 a.2 ad 7 explicitly reconciles both by distinguishing *per accidens* temporal chains from *per se* simultaneous metaphysical subordination.',
      },
      2: {
        trapName: 'Bonaventurian Confusion',
        whyTempting: 'Bonaventure *did* argue philosophical reason disproves an eternal past.',
        refutation: 'Aquinas famously broke with Bonaventure (and Kalām arguments) in *De Aeternitate Mundi*, holding temporal beginning is known by revelation alone.',
      },
      3: {
        trapName: 'Occasionalist Attribution',
        whyTempting: 'Vertical divine dependency sounds sweeping.',
        refutation: 'Aquinas fiercely defends genuine secondary efficient causation in creatures (SCG III.69) alongside concurrent divine primary causality.',
      },
    },
  },
  {
    id: 'west-q145',
    number: 145,
    tier: 'Expert',
    subfield: 'medieval-scholasticism',
    topic: 'Scotus’s Univocity of Being Argument',
    sourceAnchor: 'John Duns Scotus, Ordinatio I, d.3, p.1, qq.1–2',
    stem: 'What famous epistemic "certain-vs.-doubtful" argument does John Duns Scotus deploy to prove against Aquinas and Henry of Ghent that "being" (*ens*) must possess a single *univocal* concept common to God and creatures?',
    options: [
      'A philosopher can be completely *certain* that God is a *being* while still *doubting* whether God is finite or infinite, created or uncreated—which is impossible unless the concept of *being* is conceptually distinct and univocal across both modes.',
      'Humans possess direct beatific vision of God’s infinite essence in this earthly life.',
      'Because "being" is a mere empty noise with completely unrelated meanings for Creator and creature.',
      'Because Aristotle proved "being" is a univocal highest logical genus above substance and quantity.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Ordinatio I.d3, Scotus argues: no mind can simultaneously be *certain* and *uncertain* about the exact same concept. Yet we know *certainly* from natural theology that the First Cause is a "being," while philosophers debate (doubt) whether it is material/immaterial or finite/infinite! Therefore "being" cannot merely break into two wholly different concepts (pure analogy/equivocity); it must be *univocal*—differing in *intrinsic mode* (infinite vs. finite), not conceptual core.',
    teachingTakeaway:
      'If "being" meant two utterly different things for finite vs. infinite, you couldn’t be sure God is a *being* while unsure if the cosmos is finite or infinite.',
    distractorAnalysis: {
      1: {
        trapName: 'Ontologism Trap',
        whyTempting: 'Univocity asserts positive conceptual continuity with God.',
        refutation: 'Scotus explicitly *denies* we intuitively grasp God’s essence directly in this life (*pro statu isto*), motivating univocity precisely to rescue natural theology.',
      },
      2: {
        trapName: 'Maimonidean Equivocity Swap',
        whyTempting: 'Scotus defines univocity carefully.',
        refutation: 'Saying "being" is pure unrelated noise is *equivocity*, the exact view Scotus attacks because it destroys every metaphysical syllogism about God.',
      },
      3: {
        trapName: 'Genus Fallacy Trap',
        whyTempting: 'Aquinas used Aristotle’s proof that "being is not a genus" (Met. B.3) to refute univocity.',
        refutation: 'Scotus *agrees* "being" is not a genus! He argues univocal *being* transcends genera and splits via *intrinsic intensity modes* (finite vs. infinite), not genus + differentia.',
      },
    },
  },
  {
    id: 'west-q146',
    number: 146,
    tier: 'Expert',
    subfield: 'early-modern',
    topic: 'Spinoza’s Infinite Modes and the Acosmism Debate',
    sourceAnchor: 'Spinoza, Ethics Ip16, Ip21–23, Letter 64 (to Schuller)',
    stem: 'In Letter 64 and Ethics Ip21–23, how does Spinoza bridge the gulf between eternal, infinite Attributes (Extension, Thought) and finite perishable bodies or minds?',
    options: [
      'Through sudden temporal decrees where God miraculously pops individual finite rocks out of nothing.',
      'By declaring finite things completely non-existent (literal Eleatic acosmism) even inside Nature.',
      'By borrowing Leibniz’s pre-established harmony among windowless monads.',
      'Through *immediate* and *mediate infinite modes* (e.g., Motion-and-Rest and the "face of the whole universe" / *facies totius universi* under Extension; Infinite Intellect under Thought), mediating eternal invariant laws into ever-changing finite modal configurations.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Because whatever follows *directly* from an infinite absolute Attribute must itself be eternal and infinite (Ip21–22), finite things cannot arise straight out of an Attribute alone (Ip28: each finite mode is caused by another finite mode *ad infinitum*). In Letter 64, Spinoza identifies *immediate* infinite modes (absolute infinite intellect; motion and rest) and *mediate* infinite modes ("the face of the whole universe," *facies totius universi*), sustaining invariant cosmic structure across all finite modal flux.',
    teachingTakeaway:
      'Infinite Attribute -> Eternal Laws (*infinite modes*) -> Interlocking Finite Modes: Spinoza avoids sudden miracle jumps between the Infinite and finite.',
    distractorAnalysis: {
      0: {
        trapName: 'Voluntaristic Creation Trap',
        whyTempting: 'Cartesian physics invokes God injecting a fixed quantity of motion at creation.',
        refutation: 'Spinoza flatly rejects temporal creation and divine arbitrary will (Ip17s, Ip33s2).',
      },
      1: {
        trapName: 'Hegelian Acosmism Overstatement',
        whyTempting: 'Hegel famously accused Spinoza of "acosmism" (dissolving finite cosmos into Substance).',
        refutation: 'Spinoza himself affirms finite modes as genuinely real expressions (*conatus*, *facies totius universi*), though ontologically dependent *in alio*.',
      },
      2: {
        trapName: 'LeibnizianPluralism Swap',
        whyTempting: 'Both rationalists preserve universal mathematical harmony.',
        refutation: 'Leibniz posited infinitely many distinct substances (*monads*) expressly to reject Spinoza’s single-substance monism.',
      },
    },
  },
  {
    id: 'west-q147',
    number: 147,
    tier: 'Expert',
    subfield: 'early-modern',
    topic: 'Berkeley’s De Motu: Scientific Instrumentalism',
    sourceAnchor: 'George Berkeley, De Motu §§17–42, 66–72; Principles §§101–109',
    stem: 'In De Motu (1721), how does George Berkeley evaluate Newtonian theoretical terms like "gravitational attraction," "centripetal force," and "absolute space"?',
    options: [
      'He accepts Newtonian absolute space and real occult forces acting inside inert material atoms.',
      'He rejects Newtonian physics as useless superstition and forbids astronomers from predicting planetary orbits.',
      'He treats them *instrumentalistically* as invaluable "mathematical hypotheses" for calculating observable phenomena—while denying they refer to real active physical causes or entities inside dead bodies.',
      'He argues gravitational force is literally an Aristotelian substantial form inside heavy stones.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Anticipating Ernst Mach and 20th-century anti-realism/instrumentalism in philosophy of science, Berkeley writes in De Motu §§17, 39, 67 that terms like "force," "gravity," and "attraction" resemble geometric lines and parallelograms of velocities: extraordinarily useful *calculating rules* summarizing empirical regularities, yet devoid of genuine causal agency (which belongs exclusively to Mind/Spirit).',
    teachingTakeaway:
      'Keep Newton’s math, drop Newton’s metaphysics: Berkeley turns "force" and "gravity" from hidden causes into predictive mathematical bookkeeping.',
    distractorAnalysis: {
      0: {
        trapName: 'Newtonian Realism Trap',
        whyTempting: 'Berkeley praised Newton’s mathematical genius deeply.',
        refutation: 'De Motu and Principles §§110–117 mount one of the era’s sharpest attacks on Newtonian *absolute space* and occult physical forces.',
      },
      1: {
        trapName: 'Anti-Scientific Caricature',
        whyTempting: 'Rejecting "matter" sounds anti-physics.',
        refutation: 'Berkeley enthusiastically defended empirical natural science as decoding God’s "universal language of nature" (Principles §108).',
      },
      3: {
        trapName: 'Scholastic Relapse',
        whyTempting: 'Critics accused Newton’s "gravity" of reviving scholastic occult qualities.',
        refutation: 'Berkeley agrees occult physical qualities are empty *if* taken metaphysically, hence his instrumentalist reinterpretation.',
      },
    },
  },
  {
    id: 'west-q148',
    number: 148,
    tier: 'Expert',
    subfield: 'kant-german-idealism',
    topic: 'Kant’s Antinomy of Taste (Third Critique)',
    sourceAnchor: 'Kant, Critique of the Power of Judgment §§55–57',
    stem: 'How does Kant resolve the "Antinomy of Taste" (§56–57) between the Thesis ("taste is *not* based on concepts, otherwise one could prove beauty by rules") and Antithesis ("taste *must* rest on concepts, otherwise we could not claim universal agreement")?',
    options: [
      'He concedes beauty is purely subjective private preference like preferring Canary wine over beer.',
      'He rules that aesthetic beauty is strictly determined by deductive mathematical rules of proportion.',
      'He solves it by ambiguity in "concept": judgments of taste do *not* rest on *determinate* empirical/rational concepts (hence no proof!), yet *do* point toward an *indeterminate* concept of the supersensible substrate of humanity—justifying arguing (*streiten*) without proving (*disputieren*).',
      'He discards the free play of imagination and understanding in favor of moral didacticism.',
    ],
    correctIndex: 2,
    correctExplanation:
      'At KU §§56–57, Kant distinguishes *disputieren* (deciding by determinate conceptual proofs—impossible in aesthetics) from *streiten* (legitimately arguing and expecting others’ agreement). Thesis means "not based on *determinate* concepts"; Antithesis means "grounded in an *indeterminate* concept of the supersensible unity of cognitive faculties," preserving both aesthetic freedom and subjective universal validity (*sensus communis*).',
    teachingTakeaway:
      'No *determinate* rule proves a rose or symphony beautiful (free play!), yet an *indeterminate* shared ground lets us genuinely argue over taste rather than shrugging.',
    distractorAnalysis: {
      0: {
        trapName: 'Agreeable Reduction Error',
        whyTempting: '"Everyone has their own taste" is Kant’s own cited proverb in §56.',
        refutation: 'Kant introduces that proverb specifically for the merely *agreeable* (Canary wine, §7), fiercely contrasting it with universal validity of the *beautiful*.',
      },
      1: {
        trapName: 'Baumgarten/Wolffian Rationalism',
        whyTempting: 'Earlier German aesthetics defined beauty as confused perfection.',
        refutation: 'KU §15 expressly refutes reducing beauty to objective conceptual perfection or fixed rules.',
      },
      3: {
        trapName: 'Moralizing Reduction',
        whyTempting: 'Kant links beauty to morality as "symbol of the morally good" (§59).',
        refutation: 'Free beauty (§§1–16) requires strict *disinterestedness* independent of moral or practical concepts.',
      },
    },
  },
  {
    id: 'west-q149',
    number: 149,
    tier: 'Expert',
    subfield: 'kant-german-idealism',
    topic: 'Hegel: Force and the Understanding / Inverted World',
    sourceAnchor: 'Hegel, Phenomenology of Spirit §§132–165',
    stem: 'Why does Hegel stage the "Inverted World" (verkehrte Welt) at the climax of "Force and the Understanding" before Consciousness flips into Self-Consciousness?',
    options: [
      'To expose the futility of splitting reality into a static transcendent "supersensible beyond" behind sensory appearances: once law is grasped as dynamic inner *inversion/difference within* appearance itself, the split collapses and consciousness recognizes *itself* (Life / Self-Consciousness) behind the curtain.',
      'To defend a literal upside-down Platonic heaven where sweet things are sour and criminals are saints.',
      'To affirm Newton’s occult gravitational forces as ultimate unknowable Kantian things-in-themselves.',
      'To advise scientists to stop formulating mathematical laws of electricity and magnetism.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In PhS §§149–165, the Understanding tries first to unify changing sensory phenomena behind a calm "Supersensible World of Laws" (like gravity)—only to discover that concrete law must account for polarity and change ("the same repels itself, the unequal attracts": electrical poles, punishment vs. crime), conjuring an "Inverted World" opposite to appearance. Grasping *difference-in-identity* inside this world dissolves the two-world curtain—showing "we ourselves are what stands behind the curtain" (§165).',
    teachingTakeaway:
      'The curtain hiding the "beyond" hides *nothing* unless *we* step behind it to see (§165): lawful appearance needs no ghostly duplicate realm.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Fantasy Misreading',
        whyTempting: 'Hegel actually gives colorful examples ("what is black in the first is white in the second").',
        refutation: 'Those inversions are *reductio/dialectical steps* mocking static two-world metaphysics so appearance and essence reunite as inner dynamic self-relation.',
      },
      2: {
        trapName: 'Kantian Dualism Relapse',
        whyTempting: 'Hegel explicitly targets Kant’s unknowable *Ding an sich* behind appearances here.',
        refutation: 'Hegel demolishes the unknowable beyond rather than affirming it.',
      },
      3: {
        trapName: 'Anti-Science Misreading',
        whyTempting: 'Hegel critiques Newtonian "Force" reification.',
        refutation: 'Hegel criticizes tautological "dormitive-virtue" metaphysics of Forces (explaining lightning by "electrical force"), not empirical physics itself.',
      },
    },
  },
  {
    id: 'west-q150',
    number: 150,
    tier: 'Expert',
    subfield: 'early-analytic',
    topic: 'Frege: Sinn vs. Private Vorstellung (Idea)',
    sourceAnchor: 'Gottlob Frege, "Über Sinn und Bedeutung" ("On Sense and Reference," 1892)',
    stem: 'In "On Sense and Reference," how does Frege distinguish the *sense* (Sinn) of "the Moon" from a subjective mental *idea* (Vorstellung) using his celebrated telescope analogy?',
    options: [
      'Sense and mental idea are identical subjective images locked inside each speaker’s skull.',
      'The Moon itself is the private mental idea, whereas the telescope lens is the reference.',
      'Only physical rocks like the Moon exist objectively; senses are fleeting subjective retinal flashes.',
      'The Moon is the *reference* (Bedeutung); the optical image inside the telescope’s objective glass is objective, perspectival, and publicly shareable—modeling *Sinn*—whereas the private retinal image belonging uniquely to one viewer’s eye is the *Vorstellung*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Frege carefully wards off psychologism in 1892 via a crisp three-layer analogy: (1) Moon = external *Bedeutung* (Reference); (2) optical real image projected onto the telescope lens = *Sinn* (Sense: one-sided perspective, yet wholly *objective* and graspable by any observer stepping up to the eyepiece); (3) private subjective retinal image = *Vorstellung* (Idea: unshareably mine, incapable of grounding public science or shared communication).',
    teachingTakeaway:
      'Moon = *Bedeutung*; Public Telescope Image = *Sinn* (objective yet perspectival); Private Retina = *Vorstellung* (incommunicable psychology).',
    distractorAnalysis: {
      0: {
        trapName: 'Lockean Idea Conflation',
        whyTempting: 'Locke called linguistic meanings "ideas in the mind."',
        refutation: 'Frege explicitly invented the *Sinn* vs. *Vorstellung* split to rescue meaning from Locke’s private subjectivism.',
      },
      1: {
        trapName: 'Object-Image Scramble',
        whyTempting: 'Both Moon and lens appear in the telescope.',
        refutation: 'The Moon is the physical referent (*Bedeutung*), never a private *Vorstellung*.',
      },
      2: {
        trapName: 'Direct Reference Reduction',
        whyTempting: 'Later Millians/Kripkeans downplay Fregean senses.',
        refutation: 'Frege treats *Sinn* ("the Third Realm" in *Der Gedanke*) as completely objective, public, and indispensable to cognitive significance.',
      },
    },
  },
];
