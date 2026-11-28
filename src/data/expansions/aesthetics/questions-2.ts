import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'aes-q151',
    number: 151,
    tier: 'Advanced',
    subfield: SF.RASA_GLOBAL,
    topic: 'Bhaṭṭa Nāyaka’s Three-Power Synthesis: Abhidhā, Bhāvakatva, Bhojakatva',
    sourceAnchor: 'Abhinavagupta, Abhinavabhāratī & Dhvanyāloka-Locana (citing Bhaṭṭa Nāyaka’s Hṛdayadarpaṇa)',
    stem: 'In Bhaṭṭa Nāyaka’s lost treatise as preserved by Abhinavagupta, why does poetic language require *bhāvakatva* (generalizing power) and *bhojakatva* (savoring power) beyond literal *abhidhā*?',
    options: [
      'Because abhidhā alone ties depicted feelings to private individuals (generating pain or jealousy), whereas bhāvakatva universalizes them (sādhāraṇīkaraṇa) so bhojakatva can relish them peacefully via sattva predominance.',
      'Because Sanskrit plays were performed silently without spoken dialogue.',
      'Because literal words only communicate legal taxation statutes.',
      'Because bhāvakatva means forcing actors to feel literal murderous rage on stage.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before Abhinavagupta folded everything into vyañjanā, Bhaṭṭa Nāyaka made the pivotal breakthrough of *sādhāraṇīkaraṇa* (universalization): literal abhidhā leaves Sītā belonging to Rāma, blocking spectator sharing. Bhāvakatva strips away narrow personal ego-boundaries, and bhojakatva awakens luminous sattva-bliss in the spectator.',
    teachingTakeaway:
      'Bhaṭṭa Nāyaka invented *sādhāraṇīkaraṇa* via two extra poetic powers; Abhinavagupta kept the insight while unifying both into *vyañjanā* (suggestion).',
    distractorAnalysis: {
      1: {
        trapName: 'Pantomime Distortion',
        whyTempting: 'Nāṭya involves dance gestures (abhinaya).',
        refutation: 'Nāyaka analyzes the three linguistic/poetic powers of dramatic *speech* alongside stage action.',
      },
      2: {
        trapName: 'Prose Narrowing',
        whyTempting: 'Abhidhā covers ordinary prose.',
        refutation: 'Abhidhā conveys ordinary literal poetic narratives too—it just fails to universalize emotion into aesthetic rasa.',
      },
      3: {
        trapName: 'Method-Acting Confusion',
        whyTempting: 'Early commentators discussed the actor’s personal emotion.',
        refutation: 'Nāyaka deliberately moves the locus of rasa-tasting (bhukti) into the *spectator’s* liberated consciousness.',
      },
    },
  },
  {
    id: 'aes-q152',
    number: 152,
    tier: 'Advanced',
    subfield: SF.RASA_GLOBAL,
    topic: 'Viśvanātha vs. Jagannātha on Defining Poetry',
    sourceAnchor: 'Viśvanātha, Sāhityadarpaṇa 1.3; Paṇḍitarāja Jagannātha, Rasagaṅgādhara 1',
    stem: 'How does Paṇḍitarāja Jagannātha’s definition of poetry ("ramaṇīyārtha-pratipādakaḥ śabdaḥ kāvyam") critique and broaden Viśvanātha’s famous formula ("vākyaṃ rasātmakam kāvyam")?',
    options: [
      'Jagannātha restricts poetry strictly to tragic dramas, excluding lyric verses.',
      'Jagannātha argues that defining poetry exclusively as "utterance ensouled by rasa" wrongly excludes brilliant vastudhvani and alaṅkāradhvani poems whose beauty lies in non-rasa suggestion, replacing rasa with *lokottara-āhlāda* (transworldly aesthetic charm).',
      'Viśvanātha rejects rasa completely in favor of dry syllogisms.',
      'Jagannātha defines poetry solely by correct metrical counting of long and short vowels.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Viśvanātha’s crisp maxim—"speech whose soul is rasa is poetry"—risked disqualifying descriptive or witty dhvani poems where rasa is absent or minimal. In the 17th-century Rasagaṅgādhara, Jagannātha widens the genus to any word-expression communicating *ramaṇīyārtha*—meaning yielding disinterested, transworldly contemplative pleasure (*lokottarāhlāda-janaka-jñāna-gocaratā*)—reconciling Ānandavardhana’s broader dhvani with rasa-centrism.',
    teachingTakeaway:
      'Viśvanātha crowns rasa alone as poetry’s soul; Jagannātha defines poetry by *disinterested transworldly delight* (*ramaṇīyatā*) accommodating both rasa and non-rasa beauty.',
    distractorAnalysis: {
      0: {
        trapName: 'Scope Inversion',
        whyTempting: 'Rasa originally centered on drama.',
        refutation: 'Jagannātha specifically *broadens* poetry’s scope beyond strict rasa-infused drama to embrace descriptive and intellectual poetry.',
      },
      2: {
        trapName: 'Reversing Viśvanātha',
        whyTempting: 'Both authors debate intensely.',
        refutation: 'Viśvanātha is the quintessential rasa-absolutist ("vākyaṃ rasātmakam kāvyam").',
      },
      3: {
        trapName: 'Prosodic Reduction',
        whyTempting: 'Sanskrit metrics (chandas) are strict.',
        refutation: 'Jagannātha defines poetry via *experiential disinterested charm* (*camatkāra/lokottarāhlāda*), not meter.',
      },
    },
  },
  {
    id: 'aes-q153',
    number: 153,
    tier: 'Advanced',
    subfield: SF.RASA_GLOBAL,
    topic: 'Abhinavagupta’s Alaukikatva (Trans-Ordinary Epistemic Status)',
    sourceAnchor: 'Abhinavagupta, Abhinavabhāratī on Nāṭyaśāstra 6.31',
    stem: 'Why does Abhinavagupta classify the cognition of rasa as *alaukika* ("extra-ordinary" or non-worldly), distinguishing it from perception, inference, memory, and illusion?',
    options: [
      'Because rasa involves supernatural magic tricks that violate gravity.',
      'Because rasa does not exist either prior to the play as a producible artifact (*kārya*) or as an independent factual object inferred by signs (*jñāpya*), emerging solely during active universalized savoring.',
      'Because spectators fall asleep and lose consciousness during theater.',
      'Because only gods in heaven—never human audiences—can experience rasa.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Analyzing epistemic categories (*pramāṇas*), Abhinavagupta rules out four ordinary diagnoses: seeing stage-Rāma isn’t literal direct perception of Rāma, nor false illusion (we don’t rush the stage), nor cold Nyāya inference from clues, nor private memory. Rasa *is* its own self-luminous, de-individuated savoring (*rasana*) existing nowhere outside the aesthetic encounter—hence *alaukika*.',
    teachingTakeaway:
      '*Alaukika* does not mean spooky mysticism; it means aesthetic experience defies the binary of ordinary factual belief vs. delusion.',
    distractorAnalysis: {
      0: {
        trapName: 'Supernatural Literalism',
        whyTempting: '"Extra-ordinary" sounds magical.',
        refutation: 'Abhinavagupta uses *alaukika* epistemologically for non-pragmatic, non-egoistic aesthetic tasting.',
      },
      2: {
        trapName: 'Lethargy Confusion',
        whyTempting: 'Suspending practical goals sounds sleepy.',
        refutation: 'Rasāsvāda is acutely alert, luminous *vitavighna-pratīti* (unobstructed awareness), not drowsiness.',
      },
      3: {
        trapName: 'Heavenly Exclusion',
        whyTempting: 'Nāṭyaśāstra has mythical origins.',
        refutation: 'Human *sahṛdayas* in terrestrial theaters are Abhinavagupta’s primary subjects.',
      },
    },
  },
  {
    id: 'aes-q154',
    number: 154,
    tier: 'Advanced',
    subfield: SF.RASA_GLOBAL,
    topic: 'The Sthāyibhāva Controversy Around Śāntarasa',
    sourceAnchor: 'Abhinavagupta, Abhinavabhāratī, Ch. 6 (Śāntarasa section)',
    stem: 'What candidate did Abhinavagupta reject—and what did he ultimately propose—as the durable *sthāyibhāva* underlying *śāntarasa* (the rasa of tranquility/peace)?',
    options: [
      'He rejected *nirveda* (transient world-weariness/despair) as a mere *vyabhicāribhāva* and grounded śāntarasa in *tattvajñāna / śama* (luminous equanimity born of Self-knowledge underlying all transient passions).',
      'He grounded śāntarasa in violent military rage (*krodha*).',
      'He concluded śāntarasa has zero sthāyibhāva because peace means complete brain death.',
      'He identified physical laziness (*ālasya*) as the sole root of śāntarasa.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Earlier defenders (like Udbhaṭa or Mammaṭa later) named *nirveda* (disenchantment/world-weariness) as śānta’s sthāyibhāva. Abhinavagupta objected that *nirveda* already appears in Bharata’s list of 33 fleeting *vyabhicāribhāvas* and can arise from mere poverty or heartbreak! Instead, he identifies true *śama* / *ātma-jñāna* (the tranquil baseline of self-awareness) as the foundational sthāyibhāva from which all eight passions rise and into which they subside.',
    teachingTakeaway:
      'Abhinavagupta separates bitter disenchantment (*nirveda*) from radiant equanimity (*śama/tattvajñāna*), making śānta the silent ground of all rasas.',
    distractorAnalysis: {
      1: {
        trapName: 'Raudra Swap',
        whyTempting: 'Krodha is a classic Bharata sthāyibhāva.',
        refutation: 'Krodha generates *raudra* (the furious rasa), the exact opposite of tranquil *śānta*.',
      },
      2: {
        trapName: 'Nihilistic Tranquility',
        whyTempting: 'Opponents argued cessation of desire leaves zero emotion to dramatize.',
        refutation: 'Abhinavagupta answered opponents by showing *śama* is luminous bliss and compassion, not blank unconsciousness.',
      },
      3: {
        trapName: 'Vyabhicārī Confusion',
        whyTempting: 'Ālasya (indolence) looks peaceful externally.',
        refutation: 'Ālasya is a dull transitory state (*tāmasic* lethargy), whereas *śama* is lucid spiritual clarity.',
      },
    },
  },
  {
    id: 'aes-q155',
    number: 155,
    tier: 'Advanced',
    subfield: SF.RASA_GLOBAL,
    topic: 'Bhoja’s Śṛṅgāra-prakāśa Monism',
    sourceAnchor: 'Bhoja of Dhārā, Śṛṅgāraprakāśa & Sarasvatīkaṇṭhābharaṇa',
    stem: 'How does King Bhoja’s *Śṛṅgāraprakāśa* radically unify Bharata’s plurality of eight or nine rasas?',
    options: [
      'By eliminating love (*śṛṅgāra*) entirely as spiritually toxic.',
      'By arguing there is ultimately *one* primordial Rasa—*Śṛṅgāra* redefined as *ahaṅkāra/abhimāna* (the soul’s self-luminous capacity for joyful self-experience and attachment)—of which all ordinary emotions are derivative modifications.',
      'By splitting rasa into sixty-four completely unrelated mathematical subsets.',
      'By equating rasa strictly with literal culinary spices in royal banquets.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike Bharata (8 rasas) or Abhinavagupta (who made *śānta* the summit), Bhoja advances a daring "rasa monism" in *Śṛṅgāraprakāśa*: true Śṛṅgāra is not merely erotic love between hero and heroine, but the fundamental *ahaṅkāra* (self-aware I-sense/vital self-cherishing) that allows any emotion—even grief or heroism—to become intensely relishable.',
    teachingTakeaway:
      'Two great monisms in Sanskrit aesthetics: Abhinavagupta’s *Śānta* (peace-ground) vs. Bhoja’s *Śṛṅgāra* (self-aware vital eros/ahaṅkāra).',
    distractorAnalysis: {
      0: {
        trapName: 'Ascetic Inversion',
        whyTempting: 'Śānta-absolutists subordinate eros.',
        refutation: 'Bhoja explicitly crowns *Śṛṅgāra*—not eliminates it—as the sole master-rasa.',
      },
      2: {
        trapName: 'Multiplicity Distortion',
        whyTempting: 'Bhoja does catalog dozens of literary varieties.',
        refutation: 'Philosophically, Bhoja reduces all multiplicity to *one* underlying *ahaṅkāra-śṛṅgāra*.',
      },
      3: {
        trapName: 'Culinary Literalism',
        whyTempting: 'Bharata uses the cooking/spice-blending metaphor.',
        refutation: 'Bhoja’s *ahaṅkāra* theory is deeply psychological-metaphysical, not gastronomic.',
      },
    },
  },
  {
    id: 'aes-q156',
    number: 156,
    tier: 'Advanced',
    subfield: SF.RASA_GLOBAL,
    topic: 'Guo Xi on Landscape Perspectives (Three Distances / San Yuan)',
    sourceAnchor: 'Guo Xi, Linquan Gaozhi (The Lofty Message of Forests and Streams, 11th c.)',
    stem: 'In Northern Song landscape theory (*Linquan Gaozhi*), why does Guo Xi articulate "Three Distances" (high distance *gaoyuan*, deep distance *shenyuan*, level distance *pingyuan*) rather than adopting single-point fixed linear perspective?',
    options: [
      'Because Chinese painters lacked geometry and could only paint flat cartoons.',
      'To forbid viewers from feeling as though they might walk inside a landscape.',
      'To invite a *wandering, shifting inner eye* so the viewer can "dwell and roam" (*keju keyou*) spiritually across towering peaks, winding valleys, and distant misty horizons within one scroll.',
      'Because Song emperors banned depicting mountains and water simultaneously.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Guo Xi explains that landscapes worthy of true contemplation invite the viewer to "look at, wander through, gaze upon, and dwell within" them. Rather than freezing the spectator to one mathematical keyhole station-point, combining *gaoyuan* (looking up), *shenyuan* (peering into folds), and *pingyuan* (gazing across horizons) moves consciousness organically through cosmic mountain-water space.',
    teachingTakeaway:
      'Single-point perspective freezes one stationary eye; Guo Xi’s *Three Distances* invites a wandering mind to inhabit cosmic depth.',
    distractorAnalysis: {
      0: {
        trapName: 'Eurocentric Deficit Myth',
        whyTempting: 'Assumes single-point perspective is the sole measure of spatial mastery.',
        refutation: 'Song artists deliberately synthesized shifting viewpoints to express cosmological wholeness rather than optical fixation.',
      },
      1: {
        trapName: 'Anti-Immersion Error',
        whyTempting: 'Distanced contemplation sounds aloof.',
        refutation: 'Guo Xi explicitly celebrates paintings where one feels able to *dwell and roam* inside the scene.',
      },
      3: {
        trapName: 'Imperial Taboo Fiction',
        whyTempting: 'Court censorship existed in some dynasties.',
        refutation: '"Mountain-water" (*shanshui*) literally defines classical Chinese landscape painting.',
      },
    },
  },
  {
    id: 'aes-q157',
    number: 157,
    tier: 'Advanced',
    subfield: SF.RASA_GLOBAL,
    topic: 'Zeami’s Riken no Ken (Detached Perception)',
    sourceAnchor: 'Zeami Motokiyo, Kakyō (A Mirror Held to the Flower)',
    stem: 'What paradox of actor self-awareness does Zeami capture in *Kakyō* with the principle "riken no ken" (seeing of detached perception)?',
    options: [
      'The master actor must watch their own performance as if from the audience’s seats—seeing even their unseen back (*ushiro-sugata*) in unified awareness—without letting self-conscious anxiety stiffen their flow.',
      'Actors should wear mirrors glued to their Noh masks to blind front-row patrons.',
      'Actors must keep their eyes tightly shut throughout the entire Noh drama.',
      'Performers should disregard how their body looks from any external vantage point.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Zeami contrasts *gaken* (narrow, ego-bound self-viewing from inside one’s own eyes) with *riken no ken* (detached seeing): the supreme Noh master places their awareness outside themselves, uniting actor-perspective and audience-perspective so posture, stillness, and even the actor’s back radiate effortless harmony.',
    teachingTakeaway:
      '*Riken no ken* turns audience perspective into an internal somatic compass without breaking flow.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal "Mirror" Pun',
        whyTempting: '*Kakyō* translates as "Mirror Held to the Flower."',
        refutation: 'The mirror is meditative/conceptual self-observation, never physical stage hardware.',
      },
      2: {
        trapName: 'Sensory Shutdown Myth',
        whyTempting: 'Noh looks meditative and slow.',
        refutation: 'Masks restrict peripheral vision, which is *why* Zeami demands expanded imaginative spatial awareness, not closed eyes.',
      },
      3: {
        trapName: 'Solipsistic Expressivism',
        whyTempting: 'Modern acting sometimes prizes pure internal feeling regardless of blocking.',
        refutation: 'Zeami insists internal feeling means nothing on stage unless harmonized with how the entire silhouette reads externally.',
      },
    },
  },
  {
    id: 'aes-q158',
    number: 158,
    tier: 'Advanced',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Plato’s Sophist: Eikastikē vs. Phantastikē Mimesis',
    sourceAnchor: 'Plato, Sophist, 235d–236c',
    stem: 'In Plato’s *Sophist*, how does the Eleatic Stranger split visual image-making (*eidōlopoiikē*) into *eikastikē* (likeness-making) versus *phantastikē* (semblance-making)?',
    options: [
      'Eikastikē uses bright oil paints, while phantastikē carves uncolored wood.',
      'Eikastikē reproduces the subject’s true mathematical proportions, whereas phantastikē deliberately distorts actual proportions (like colossal sculptures made top-heavy) so they merely *look* harmonious from a viewer’s crooked vantage point.',
      'Phantastikē accurately reflects eternal Forms, whereas eikastikē tells poetic lies.',
      'Both terms refer strictly to comic masks in Aristophanes.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Comparing colossal civic statues (whose upper limbs sculptors enlarged so they wouldn’t look foreshortened from street level), the Stranger distinguishes *eikastikē* (faithful proportional likeness) from *phantastikē* (deceptive perspective-trickery catering to subjective viewpoint—the visual analogue of Sophistic verbal illusion).',
    teachingTakeaway:
      'Even in technical aesthetics, Plato spots how optical foreshortening tricks (*phantastikē*) trade objective truth of measure for subjective appearance.',
    distractorAnalysis: {
      0: {
        trapName: 'Material/Medium Fabrication',
        whyTempting: 'Painting and woodcarving are both arts.',
        refutation: 'The split concerns proportional fidelity vs. perspectival distortion, not pigment vs. wood.',
      },
      2: {
        trapName: 'Term Inversion',
        whyTempting: 'Both Greek roots deal with images (*eikōn* vs. *phantasma*).',
        refutation: 'Likeness (*eikastikē*) preserves true measure; semblance (*phantastikē*) sacrifices true measure for optical illusion.',
      },
      3: {
        trapName: 'Comedy Narrowing',
        whyTempting: 'Aristophanes caricatures Socrates.',
        refutation: 'The Stranger uses monumental architectural sculpture as his primary illustration.',
      },
    },
  },
  {
    id: 'aes-q159',
    number: 159,
    tier: 'Advanced',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Aristotle on Plausible Impossibilities (Poetics Ch. 24–25)',
    sourceAnchor: 'Aristotle, Poetics, Ch. 24 (1460a26) & Ch. 25',
    stem: 'Why does Aristotle advise tragic and epic poets to prefer "probable impossibilities" (*adynata eikota*) over "improbable possibilities" (*dynata apithana*)?',
    options: [
      'Because historical accuracy outweighs dramatic conviction in every tragedy.',
      'Because audiences require scientific proof before believing any stage plot.',
      'Because artistic unity depends on felt narrative necessity and persuasive flow inside the poem, whereas a factually real fluke that feels contrived shatters dramatic belief.',
      'Because gods never appear in Greek tragedy.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Poetics Ch. 24–25, Aristotle grants that poets (like Homer) may weave foundational marvels—if presented persuasively—more legitimately than inserting an unlikely real-world coincidence whose sheer improbability breaks the audience’s sense of causal coherence; poetic error is primarily failing art’s own persuasive end, not straying from factual zoology or history.',
    teachingTakeaway:
      'Factual truth that feels fake breaks art; plausible marvel woven tightly into character and momentum keeps poetic faith alive.',
    distractorAnalysis: {
      0: {
        trapName: 'Historicism Trap',
        whyTempting: 'Accuracy sounds virtuous.',
        refutation: 'Aristotle explicitly excuses factual mistakes (e.g., painting a hind with horns) as *incidental* compared to failing poetic persuasion.',
      },
      1: {
        trapName: 'Scientific Literalism',
        whyTempting: 'Aristotle was a biologist and logician.',
        refutation: 'In *Poetics* 25 he explicitly warns critics *not* to judge poetry by the exact standards of politics, zoology, or physics.',
      },
      3: {
        trapName: 'Mythological Blindspot',
        whyTempting: 'Aristotle criticizes *deus ex machina* endings.',
        refutation: 'Gods appear widely in Greek tragedy (e.g., Athena in *Eumenides* and *Ajax*).',
      },
    },
  },
  {
    id: 'aes-q160',
    number: 160,
    tier: 'Advanced',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Aristotle’s Politics VIII: Three Uses of Music & Katharsis',
    sourceAnchor: 'Aristotle, Politics, Book VIII, Ch. 5–7 (1339a–1342b)',
    stem: 'In Book VIII of the *Politics*, what distinct modes and social functions of music does Aristotle carve out—providing the essential clue to tragic *katharsis*?',
    options: [
      'Only Dorian march music is permitted; all ecstatic Phrygian music must be deported from the city.',
      'Music serves purely for bodily physical fitness alongside wrestling.',
      'Music has three legitimate civic domains: character education (ethical melodies like Dorian), leisure/cultivation (*diagōgē*), and therapeutic emotional *katharsis* (using even passionate Phrygian melodies to relieve agitated souls).',
      'Music should be banned entirely unless citizens study flute professionally.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Whereas Plato’s *Republic* expelled lamenting and ecstatic modes outright, Aristotle (*Politics* VIII.7) distinguishes educational, leisure-intellectual, and kathartic ends: people prone to pity, fear, or religious frenzy find harmless, pleasurable relief (*katharsis*) when stirred by sacred/enthusiastic Phrygian melodies rather than stifling emotion.',
    teachingTakeaway:
      '*Politics* VIII.7 rescues passionate music from Platonic exile by assigning each mode its proper ethical, leisure, or cathartic office.',
    distractorAnalysis: {
      0: {
        trapName: 'Plato-Aristotle Conflation',
        whyTempting: 'Plato *did* ban mixed Lydian and soft modes in *Republic* III.',
        refutation: 'Aristotle explicitly criticizes Socrates in *Politics* VIII.7 for rejecting the ecstatic Phrygian mode needed for *katharsis*.',
      },
      1: {
        trapName: 'Gymnastics Confusion',
        whyTempting: 'Athenian schooling paired mousikē and gymnastikē.',
        refutation: 'Aristotle contrasts music’s psychological/leisure aims explicitly against gymnastics and purely useful skills.',
      },
      3: {
        trapName: 'Anti-Amateur Inversion',
        whyTempting: 'Aristotle discusses flute training carefully.',
        refutation: 'Aristotle rejects narrow *professional* virtuosity for free citizens while valuing broad musical education for judgment.',
      },
    },
  },
  {
    id: 'aes-q161',
    number: 161,
    tier: 'Advanced',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Longinus’s Five Sources of Sublimity (Hypsos)',
    sourceAnchor: 'Longinus, On the Sublime, Ch. 8–9',
    stem: 'How does Longinus divide the five sources of sublimity (*hypsos*) in *On the Sublime*—and what is his judgment on whether sublimity can be learned solely from rhetorical handbooks?',
    options: [
      'All five sources are mechanical figures of speech memorized from sophists, needing zero innate nobility of soul.',
      'Only aristocratic birth produces sublimity; stylistic craft contributes nothing.',
      'Grandeur of thought (*megalophrosynē*) and vehement inspired passion (*pathos*) are largely innate natural gifts ("sublimity is the echo of a great soul"), while figures of speech, noble diction, and dignified composition (*synthesis*) are teachable artistic craft (*techne*)—both indispensable together.',
      'Sublimity consists exclusively of avoiding silence and speaking as fast as possible.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Opening Ch. 2 against Caecilius’s view that genius is unteachable, Longinus insists nature and art must collaborate: the first two roots (capacity for great conceptions and powerful passion) come largely by natural endowment, whereas the remaining three (figures of thought/speech, elevated vocabulary, rhythmic arrangement) require disciplined *techne*—though he memorably adds that even sheer heroic silence (Ajax in the Underworld) can achieve *hypsos*.',
    teachingTakeaway:
      'Longinus unites genius and craft: two innate soul-roots + three artistic rhetoric-roots—and even towering silence can be sublime.',
    distractorAnalysis: {
      0: {
        trapName: 'Sophistic Technicism',
        whyTempting: 'Longinus analyzes rhetoric in fine detail.',
        refutation: 'Longinus mocks empty rhetorical tricks ("frigidity" and "puerility") devoid of genuine passion and noble thought.',
      },
      1: {
        trapName: 'Pure Naturism Distortion',
        whyTempting: '"Echo of a great soul" sounds purely innate.',
        refutation: 'Ch. 2 explicitly argues unruly nature without the bridle of *techne* slips into bombast (*tumidity*).',
      },
      3: {
        trapName: 'Silence Inversion',
        whyTempting: 'Rhetoric praises spoken eloquence.',
        refutation: 'Longinus’s famous Ch. 9 example of sublimity is Ajax’s *wordless silence* before Odysseus—higher than speech.',
      },
    },
  },
  {
    id: 'aes-q162',
    number: 162,
    tier: 'Advanced',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Nietzsche’s Self-Criticism & Art as Metaphysical Justification',
    sourceAnchor: 'Friedrich Nietzsche, The Birth of Tragedy (1872), §§5 & 24; "Attempt at a Self-Criticism" (1886)',
    stem: 'What provocative thesis does Nietzsche advance in *The Birth of Tragedy* when declaring that "only as an aesthetic phenomenon is existence and the world eternally justified"?',
    options: [
      'Meaningless suffering can never be morally or teleologically proven fair by Christian or Socratic optimism; instead, tragic art transforms existence’s terror into affirmative beauty and joyful artistic play.',
      'Every unethical crime becomes legally permissible once painted beautifully.',
      'Moral philosophy successfully proves the universe maximizes utilitarian pleasure.',
      'Human beings should follow Schopenhauer into total world-denying suicide.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Writing against both Christian moralism and Socratic optimism ("virtue guarantees knowledge and happiness"), Nietzsche contends human existence cannot be justified morally—horror and destruction hit innocent and guilty alike. Yet as a *tragic aesthetic spectacle* weaving Apollonian radiance over Dionysian abyss, art converts existential nausea into sublime affirmation of life.',
    teachingTakeaway:
      'Not "anything pretty excuses real-world cruelty," but: *only* an aesthetic tragic lens—not moralistic optimism—makes raw existence livable without illusion.',
    distractorAnalysis: {
      1: {
        trapName: 'Amoral Crime Excuse',
        whyTempting: 'Sounds like aestheticizing real injustice.',
        refutation: 'Nietzsche speaks metaphysically of *existence* as an artist’s world-play, not excusing petty personal crimes.',
      },
      2: {
        trapName: 'Socratic/Utilitarian Inversion',
        whyTempting: '"Justified" sounds like theodicy.',
        refutation: 'Nietzsche rejects all optimistic moral theodicies as cowardly evasions of tragedy.',
      },
      3: {
        trapName: 'Schopenhauerian Collapse',
        whyTempting: 'Young Nietzsche deeply admired Schopenhauer.',
        refutation: 'Even in *Birth of Tragedy*—and explicitly in the 1886 *Self-Criticism*—Nietzsche breaks with Schopenhauer’s *resignation*, championing Dionysian *affirmation* of life.',
      },
    },
  },
  {
    id: 'aes-q163',
    number: 163,
    tier: 'Advanced',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Plotinus’s Inner Sculptor & Soul-Conformity',
    sourceAnchor: 'Plotinus, Enneads I.6.9',
    stem: 'In the famous closing passage of *Enneads* I.6 ("On Beauty"), why does Plotinus command the seeker of beauty to "never stop carving your own statue"?',
    options: [
      'Because every Neoplatonic philosopher had to apprentice in an Athenian marble workshop.',
      'Because "like is known only by like": to behold pure intelligible Beauty, the eye itself must become sun-like by chiseling away moral vice, excess, and sensory fixation until inner virtue shines clearly.',
      'Because physical marble statues survive longer than mortal souls.',
      'Because Plotinus rejects interior contemplation in favor of outdoor civic monuments.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Echoing Plato’s *Phaedrus* and *Symposium*, Plotinus merges aesthetics with spiritual purification: an unrefined, vice-darkened soul cannot perceive spiritual radiance because perception requires kinship ("the eye could never see the sun unless it had become sun-like"). Carving away darkness from one’s own soul makes oneself the beauty one seeks to behold.',
    teachingTakeaway:
      'Plotinian aesthetics is transformative epistemology: you cannot simply inspect supreme beauty coldly—you must refine your soul into kinship with it.',
    distractorAnalysis: {
      0: {
        trapName: 'Vocational Literalism',
        whyTempting: 'Mentions chiseling a statue explicitly.',
        refutation: 'Plotinus draws a spiritual metaphor from Plato’s *Phaedrus* (carving the beloved’s statue in one’s soul).',
      },
      2: {
        trapName: 'Materialist Inversion',
        whyTempting: 'Stone outlives human flesh.',
        refutation: 'Plotinus treats physical marble as a fading shadow compared to the immortal soul.',
      },
      3: {
        trapName: 'Civic-Exterior Swap',
        whyTempting: 'Greek cities honored statues in agoras.',
        refutation: 'Plotinus’s entire *Enneads* I.6 urges turning *inward* ("shut your eyes and wake another vision").',
      },
    },
  },
  {
    id: 'aes-q164',
    number: 164,
    tier: 'Advanced',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Gadamer on Tragic Eleos, Phobos & Ecstatic Affirmation',
    sourceAnchor: 'Hans-Georg Gadamer, Truth and Method (1960), I.2.1.b ("The Example of the Tragic")',
    stem: 'How does Hans-Georg Gadamer reinterpret Aristotle’s tragic *eleos* (pity) and *phobos* (fear) to refute purely subjective psychological theories of aesthetic distance?',
    options: [
      'He reads both as selfish narcissistic anxiety over one’s personal bank account.',
      'He claims spectators sit safely outside tragic reality behind an invisible glass shield.',
      'He argues *eleos* and *phobos* are ecstatic modes of being gripped—drawing the spectator into *communal belonging* with tragic fate where horrified grief turns into affirmative recognition of our shared finitude ("yes, it is so!").',
      'He abolishes *eleos* and *phobos* in favor of Brechtian cold alienation only.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Truth and Method*, Gadamer criticizes distant "aesthetic consciousness" and overly medical or psychological readings of Aristotle: tragic *eleos* (overwhelming distress before undeserved ruin) and *phobos* (chilling shudder before impending doom) shatter self-protective detachment (*ekstasis*), yet reconcile spectator and cosmos in a deeper tragic affirmation of moral order and human finitude.',
    teachingTakeaway:
      'Gadamer turns tragic pity and fear from private "feeling-shivers" into ecstatic participation in shared human truth.',
    distractorAnalysis: {
      0: {
        trapName: 'Egoistic Distortion',
        whyTempting: 'Aristotle links fear to "someone like ourselves."',
        refutation: 'Gadamer stresses *ecstatic self-forgetting*—being swept out of narrow ego-concerns into universal truth.',
      },
      1: {
        trapName: 'Bullough Distance Conflation',
        whyTempting: 'Psychical distance uses the glass-wall safety image.',
        refutation: 'Gadamer explicitly attacks modern aesthetic-distance consciousness for insulating spectators from the work’s truth-claim.',
      },
      3: {
        trapName: 'Brechtian Swap',
        whyTempting: 'Brecht famously criticized Aristotelian empathy (*Verfremdungseffekt*).',
        refutation: 'Gadamer *defends* Aristotle’s tragic *eleos/phobos* against alienation-only models.',
      },
    },
  },
  {
    id: 'aes-q165',
    number: 165,
    tier: 'Advanced',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Kant §23: Why Beauty Requires Form While the Sublime Involves Formlessness',
    sourceAnchor: 'Immanuel Kant, Critique of the Power of Judgment, §23',
    stem: 'In §23 ("Transition from the faculty for judging the beautiful to that for judging the sublime"), how does Kant contrast the cognitive play of the Beautiful with the inner conflict of the Sublime?',
    options: [
      'Beauty rests on bounded sensory *form* yielding effortless harmonious play between imagination and understanding, whereas the sublime arises from *formlessness* and contrapurposiveness that overwhelms imagination yet awakens reason’s infinite supersensible vocation.',
      'Beauty induces terror and nausea, while the sublime induces cozy sleep.',
      'Both beauty and the sublime depend entirely on measurable geometric perfection.',
      'Kant insists the sublime resides literally inside volcanoes and storms rather than inside human reason.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In §23, Kant draws four sharp contrasts: natural beauty delights directly in limited *form*, promoting a feeling of life via smooth harmony between imagination and understanding; the sublime can attach to a *formless* abyss or tempest that initially thwarts and violates imagination ("negative pleasure" blending pain and awe), redirecting respect toward our own rational faculty of Ideas.',
    teachingTakeaway:
      'Beautiful = harmony of Imagination + Understanding (bounded form); Sublime = clash of Imagination + Reason (formlessness revealing rational infinitude).',
    distractorAnalysis: {
      1: {
        trapName: 'Polarity Reversal',
        whyTempting: 'Mixes up the affective signatures.',
        refutation: 'Positive restful delight defines beauty; initial awe/inhibition ("negative pleasure") defines the sublime.',
      },
      2: {
        trapName: 'Ignoring Formlessness',
        whyTempting: 'Traditional beauty prized geometry.',
        refutation: 'Kant explicitly specifies the sublime can be found in *formless* objects devoid of neat boundaries.',
      },
      3: {
        trapName: 'Objectivist Reification of the Sublime',
        whyTempting: 'We call the Alps "sublime."',
        refutation: 'Kant warns in §§23 & 28 that nature’s raw chaos is merely the occasion (*subreption*): true sublimity resides *in the mind of the judge* (reason), not in brute rock.',
      },
    },
  },
  {
    id: 'aes-q166',
    number: 166,
    tier: 'Advanced',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Kant §§56–57: Resolving the Antinomy of Taste via Indeterminate Concepts',
    sourceAnchor: 'Immanuel Kant, Critique of the Power of Judgment, §§56–57',
    stem: 'How does Kant resolve the Antinomy of Taste without retracting his earlier claim that beauty pleases "without a concept"?',
    options: [
      'By admitting taste really reduces to deductive mathematical axioms after all.',
      'By declaring all judgments of taste completely private whims with zero normative validity.',
      'By distinguishing *determinate concepts of the understanding* (which never prove beauty) from an *indeterminate rational concept of the supersensible substrate of appearances* (which grounds universal claimability without permitting logical dispute-proof).',
      'By letting empirical majority polls settle artistic disputes.',
    ],
    correctIndex: 2,
    correctExplanation:
      'The Antinomy pits Thesis ("taste is not based on concepts, else one could *dispute/prove*") against Antithesis ("taste *is* based on concepts, else one could not *contend* for universal agreement"). Kant shows both stand true once "concept" is disambiguated: Thesis means no *determinate empirical/understanding concept*; Antithesis points to an *indeterminate rational concept* of the supersensible substrate uniting nature and cognition.',
    teachingTakeaway:
      'Kant disambiguates "concept": taste lacks *determinate* proof-concepts, yet points toward an *indeterminate* supersensible ground of universal agreement.',
    distractorAnalysis: {
      0: {
        trapName: 'Rationalist Capitulation',
        whyTempting: 'Antithesis says taste involves a concept.',
        refutation: 'Kant strictly maintains no objective rule or syllogism can ever force someone to find a poem beautiful (§33).',
      },
      1: {
        trapName: 'Relativist Capitulation',
        whyTempting: 'Thesis denies conceptual proof.',
        refutation: 'Kant refuses pure relativism: we rightly *contend* (*streiten*) about taste expecting everyone’s consent.',
      },
      3: {
        trapName: 'Humean Polling Substitution',
        whyTempting: 'Empirical consensus tracks taste loosely.',
        refutation: 'Majority votes never ground a priori normative claims in Kant’s critical philosophy.',
      },
    },
  },
  {
    id: 'aes-q167',
    number: 167,
    tier: 'Advanced',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Burke vs. Kant on Obscurity and Grounding the Sublime',
    sourceAnchor: 'Edmund Burke, Enquiry II.iii–iv; Immanuel Kant, Critique of Judgment §§28–29 (General Remark)',
    stem: 'What fundamental methodological divide separates Edmund Burke’s account of the Sublime from Immanuel Kant’s in the Third Critique?',
    options: [
      'Burke grounds sublimity empirically in bodily nerve tension and psychological fear of physical obscurity/danger, whereas Kant insists such physiological explanation yields mere empirical anthropology incapable of justifying universal normative necessity—grounding the sublime instead in transcendent *freedom of reason*.',
      'Burke celebrates mathematical infinity while Kant only describes dark ghosts and monsters.',
      'Burke requires universal rational freedom, while Kant only measures pulse rates.',
      'Both agree sublimity depends entirely on calm pastoral meadows.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his General Remark after §29, Kant explicitly praises Burke as the foremost "empirical-physiological" observer of taste, yet argues Burke’s account of relaxed/tensed bodily fibers can only describe causal regularities—never explain why sublime judgment demands *everyone’s* rational assent. Kant roots that normative universality in human reason’s moral-supersensible superiority over nature.',
    teachingTakeaway:
      'Burke = empirical physiology of terror-at-a-distance; Kant = transcendental triumph of infinite reason over overwhelmed imagination.',
    distractorAnalysis: {
      1: {
        trapName: 'Thinker Swap',
        whyTempting: 'Reverses Burke and Kant cleanly.',
        refutation: 'Obscurity, night, ghosts, and physiological awe are Burke; Mathematical infinity vs. Dynamic power are Kant.',
      },
      2: {
        trapName: 'Pulse-Rate Inversion',
        whyTempting: 'Both mention bodily vs. rational factors.',
        refutation: 'Physiology belongs to Burke; rational freedom belongs to Kant.',
      },
      3: {
        trapName: 'Pastoral Beauty Confusion',
        whyTempting: 'Meadows represent idyllic charm.',
        refutation: 'Both theorists tie the sublime to storms, precipices, abysses, and overwhelming power—never placid meadows.',
      },
    },
  },
  {
    id: 'aes-q168',
    number: 168,
    tier: 'Advanced',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Hume on Blameless Diversity Among True Judges',
    sourceAnchor: 'David Hume, "Of the Standard of Taste" (1757), ¶¶28–33',
    stem: 'Even after establishing the joint verdict of qualified "true judges" as the standard of taste, what "two sources of variation" does David Hume admit can legitimately divide two equally flawless critics without error on either side?',
    options: [
      'Complete anatomical blindness and deliberate fraud.',
      'Differences in personal financial net worth and political party membership.',
      'Natural differences in age/temperament (e.g., ardent twenty-year-olds preferring Ovid vs. mature readers preferring Horace/Tacitus) and culturally ingrained manners/customs across eras.',
      'Whether critics studied Euclidean geometry in childhood.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In the closing paragraphs of "Of the Standard of Taste," Hume balances realism with pluralism: while bad critics fail through coarseness or prejudice, even two impeccable true judges may legitimately diverge in preference due to innocent *blameless differences* in age-temperament (warm passion vs. philosophical reflection) and local cultural customs—barring only genuine moral viciousness portrayed sympathetically.',
    teachingTakeaway:
      'Hume isn’t a rigid absolutist: true judges converge on general greatness while tolerating *blameless diversity* of age and custom (yet drawing a firm line against moral corruption).',
    distractorAnalysis: {
      0: {
        trapName: 'Disqualifying Defects',
        whyTempting: 'Hume discusses defective sensory organs (e.g., jaundice/fever).',
        refutation: 'Defects and bias explain *faulty* verdicts, not legitimate *blameless* divergence between true judges.',
      },
      1: {
        trapName: 'Sociological Cynicism',
        whyTempting: 'Class and politics shape taste empirically.',
        refutation: 'Prejudice toward party or self-interest is precisely what Hume demands true judges purge.',
      },
      3: {
        trapName: 'Euclidean Irrelevance',
        whyTempting: 'Hume discusses "good sense" and proportion.',
        refutation: 'Blameless variation specifically stems from *temperamental humors/age* and *cultural manners*.',
      },
    },
  },
  {
    id: 'aes-q169',
    number: 169,
    tier: 'Advanced',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Lyotard on Barnett Newman and "The Now"',
    sourceAnchor: 'Jean-François Lyotard, "The Sublime and the Avant-Garde" (1984)',
    stem: 'In "The Sublime and the Avant-Garde," what ontological question does Lyotard claim Barnett Newman’s minimalist zip-paintings confront head-on via the sublime?',
    options: [
      '"Is it happening?" (*Arrive-t-il?*)—suspending narrative expectation to confront the stark miracle of raw chromatic presence before conceptual categorization steps in.',
      '"How much will this canvas appreciate at Sotheby’s next autumn?"',
      '"Which ancient Roman battle does this red stripe depict?"',
      '"How quickly can spectators forget perceptual immediacy?"',
    ],
    correctIndex: 0,
    correctExplanation:
      'Reading Barnett Newman’s essay "The Sublime Is Now," Lyotard argues Newman abandons narrative story, historical allegory, and Renaissance illusion to strip painting down to pure pictorial presence—confronting the spectator’s anxiety before bare indeterminacy ("*Is it happening?*"—that something rather than nothing occurs *here and now*).',
    teachingTakeaway:
      'Lyotard’s Newman: avant-garde sublimity suspends conceptual storytelling to confront the bare existential tremor of *"Is it happening?"*',
    distractorAnalysis: {
      1: {
        trapName: 'Capitalist Market Target',
        whyTempting: 'Lyotard discusses capitalism’s demand for innovation at the essay’s end.',
        refutation: 'Lyotard contrasts authentic avant-garde sublime suspense against capitalist market packaging and quick consumption.',
      },
      2: {
        trapName: 'Classical History Painting',
        whyTempting: 'Newman wrote about ancient tragedy and myth.',
        refutation: 'Newman abandoned figurative historical narrative precisely to forge abstract immediate presence.',
      },
      3: {
        trapName: 'Inverting Immediacy',
        whyTempting: 'Abstract art looks cold at first glance.',
        refutation: 'Lyotard stresses intense perceptual immediacy—the shocking occurrence of the *Now* before concepts digest it.',
      },
    },
  },
  {
    id: 'aes-q170',
    number: 170,
    tier: 'Advanced',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Schiller on Naive vs. Sentimental Poetry',
    sourceAnchor: 'Friedrich Schiller, On Naive and Sentimental Poetry (1795–1796)',
    stem: 'How does Friedrich Schiller distinguish "naive" poets (e.g., Homer, Shakespeare, Goethe) from "sentimental" poets (e.g., Euripides, Schiller himself, modern elegists)?',
    options: [
      '"Naive" means childishly incompetent, while "sentimental" means overly tearful.',
      '"Naive" poets are unselfconsciously *at one with nature* and depict reality directly, whereas "sentimental" poets stand alienated by modern reflection and *seek lost nature* through longing, satire, or idyll.',
      'Naive poets write strictly in prose essays, while sentimental poets only sculpt marble.',
      'Schiller condemns all sentimental poetry as vastly inferior to ancient epic.',
    ],
    correctIndex: 1,
    correctExplanation:
      'For Schiller, "naive" does not mean simple-minded—it names the genius whose nature remains unbroken by reflective split, portraying objects seamlessly as they are. "Sentimental" marks modern reflective consciousness conscious of the chasm between real and ideal, striving back toward harmony via satire (denouncing reality’s fall), elegy (mourning lost nature), or idyll (envisioning ideal reconciliation).',
    teachingTakeaway:
      'Naive *is* nature directly; Sentimental *seeks* nature reflectively across three modes: satire, elegy, idyll.',
    distractorAnalysis: {
      0: {
        trapName: 'Colloquial Word Trap',
        whyTempting: 'Modern English uses "naive" as gullible and "sentimental" as mushy.',
        refutation: 'Both are exalted technical typologies of genius in Schiller’s aesthetics (Shakespeare is his prime "naive" master!).',
      },
      2: {
        trapName: 'Medium Error',
        whyTempting: 'Prose vs. verse distinctions abound.',
        refutation: 'Both categories classify poetic/literary consciousness, not prose vs. sculpture.',
      },
      3: {
        trapName: 'Classical Nostalgia Bias',
        whyTempting: 'Schiller greatly envied Goethe’s naive wholeness.',
        refutation: 'Schiller defends sentimental poetry’s distinct dignity—because its ideal infinite striving belongs to free modern reason, not inferior decay.',
      },
    },
  },
  {
    id: 'aes-q171',
    number: 171,
    tier: 'Advanced',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Schopenhauer on Beautiful vs. Sublime (Struggle Against the Will)',
    sourceAnchor: 'Arthur Schopenhauer, The World as Will and Representation, Vol. I §39',
    stem: 'In Schopenhauer’s §39, how does experiencing the Sublime differ dynamically from experiencing the Beautiful with respect to the restless Will-to-Live?',
    options: [
      'In beauty, the Will effortlessly drops away before welcoming forms; in the sublime, the object stands *actively hostile* to the human will (threatening death or crushing scale), requiring conscious, strenuous self-elevation above bodily terror into pure knowing.',
      'In the sublime, the spectator’s greedy bodily will intensifies into panic and flees.',
      'Beauty requires dangerous thunderclouds, whereas the sublime requires calm domestic teacups.',
      'Schopenhauer treats beauty and sublimity as utterly indistinguishable concepts.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Where a calm forest flower gently invites will-less contemplation without resistance (the Beautiful), a raging winter storm or star-strewn void threatens human survival or mocks human insignificance. Aesthetic sublimity demands a *conscious forcible tearing-away* from anxious personal willing so the "pure subject of knowing" gazes serenely upon the very force that could crush its body.',
    teachingTakeaway:
      'Schopenhauer’s contrast: Beauty = peaceful surrender of the Will; Sublime = heroic self-elevation *against* a hostile, threatening object.',
    distractorAnalysis: {
      1: {
        trapName: 'Collapsing Sublime into Raw Terror',
        whyTempting: 'Hostile danger naturally triggers flight.',
        refutation: 'When personal panic overwhelms contemplation, the sublime collapses back into ordinary fear (*unsublime* anxiety).',
      },
      2: {
        trapName: 'Reversing Examples',
        whyTempting: 'Swaps the classic aesthetic pairs.',
        refutation: 'Still sunlit nature illustrates Schopenhauerian beauty; threatening storms and frozen crags illustrate the sublime.',
      },
      3: {
        trapName: 'Monistic Flatten Trap',
        whyTempting: 'Both culminate in pure will-less knowing of Ideas.',
        refutation: 'Schopenhauer dedicates §39 specifically to distinguishing the smooth *entrance* into beauty from the struggled *elevation* into the sublime.',
      },
    },
  },
  {
    id: 'aes-q172',
    number: 172,
    tier: 'Advanced',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Zangwill’s Moderate Formalism vs. Waltonian Anti-Formalism',
    sourceAnchor: 'Nick Zangwill, The Metaphysics of Beauty (2001), Ch. 4–7',
    stem: 'How does Nick Zangwill’s "Moderate Formalism" answer Kendall Walton’s contextualist claim that *all* aesthetic properties depend on non-formal art-historical categories?',
    options: [
      'Zangwill denies that historical categories ever affect any artwork’s value.',
      'Zangwill concedes that pure *narrow* sensory formal properties are completely impossible anywhere.',
      'Zangwill grants that *some* artworks have non-formal representational/contextual aesthetic properties (tact, irony), yet preserves a core domain of *pure formal aesthetic properties* (e.g., abstract pattern, absolute music, bird plumage) supervening solely on sensory arrangement.',
      'Zangwill restricts formalism exclusively to Renaissance oil portraits.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Refusing Clive Bell’s extreme thesis ("representation is *never* aesthetically relevant"), Zangwill distinguishes *narrow formal properties* (determined wholly by sensory/spatial/timbral features) from *non-formal/contextual aesthetic properties* (requiring historical knowledge, like a parody’s wit or an architect’s structural daring). Against Walton’s "anti-formalism," Zangwill argues nature, decorative crafts, and absolute music genuinely host pure formal beauty.',
    teachingTakeaway:
      'Extreme Formalism = *only* form counts; Anti-Formalism = *context always* counts; Zangwill’s Moderate Formalism = *both* narrow formal and broad contextual properties count.',
    distractorAnalysis: {
      0: {
        trapName: 'Extreme Formalist Relapse',
        whyTempting: 'Clive Bell really did dismiss history and representation.',
        refutation: 'Zangwill calls his formalism *moderate* explicitly because he accepts representational and contextual aesthetic properties in many works.',
      },
      1: {
        trapName: 'Surrendering Formalism',
        whyTempting: 'Walton’s contextualism is persuasive.',
        refutation: 'Zangwill defends narrow formal properties tenaciously—especially in nature and abstract ornament.',
      },
      3: {
        trapName: 'Inverting Genre Fit',
        whyTempting: 'Renaissance portraits rely heavily on human expression and likeness.',
        refutation: 'Zangwill relies on pure natural beauty, abstract carpets, and absolute music as his clearest formalist fortresses.',
      },
    },
  },
  {
    id: 'aes-q173',
    number: 173,
    tier: 'Advanced',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Diagnosing Clive Bell’s Circularity Objection',
    sourceAnchor: 'Clive Bell, Art (1914); Noël Carroll, Philosophy of Art (1999)',
    stem: 'Why do modern aestheticians (like Noël Carroll and Monroe Beardsley) accuse Clive Bell’s definitions of "Significant Form" and "Aesthetic Emotion" of vicious circularity?',
    options: [
      'Because Bell literally painted only geometric circles on his canvases.',
      'Because Bell identifies "Significant Form" solely as whatever arouses the "aesthetic emotion," and defines "aesthetic emotion" solely as the peculiar feeling provoked by "Significant Form"—offering no independent criterion for either.',
      'Because Bell defined art through circular institutional artworld roles.',
      'Because Bell cited only circular ancient Greek theater designs.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Bell asserts every artwork shares Significant Form, verified by sensitive critics feeling Aesthetic Emotion—yet when pressed to distinguish authentic Aesthetic Emotion from mere admiration of clever ornament, or Significant Form from mere lines/colors, each term merely points back to the other without independent specification or falsifiability.',
    teachingTakeaway:
      'Bell’s circle: "How do I know it’s Significant Form?" -> "It gives Aesthetic Emotion." -> "How do I know it’s Aesthetic Emotion?" -> "It comes from Significant Form."',
    distractorAnalysis: {
      0: {
        trapName: 'Geometric Circle Pun',
        whyTempting: 'Formalism uses geometric figures.',
        refutation: '"Vicious circularity" is a logical definitional flaw, not a geometrical motif.',
      },
      2: {
        trapName: 'Confusing Bell with Dickie (1984)',
        whyTempting: 'George Dickie famously embraced *benign* circularity in *The Art Circle*!',
        refutation: 'Dickie’s explicit institutional circle relies on social roles; Bell’s vicious circle traps two internal terms ("form" and "emotion").',
      },
      3: {
        trapName: 'Architectural Misdirection',
        whyTempting: 'Ancient amphitheaters are circular.',
        refutation: 'Bell focused on Post-Impressionist painting, not Greek theater architecture.',
      },
    },
  },
  {
    id: 'aes-q174',
    number: 174,
    tier: 'Advanced',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Hanslick on Aesthetic Imagination vs. Pathological Listening',
    sourceAnchor: 'Eduard Hanslick, On the Musically Beautiful (1854), Ch. 5',
    stem: 'In Chapter 5 of *On the Musically Beautiful*, how does Hanslick distinguish genuine musical "aesthetic listening" from "pathological listening"?',
    options: [
      'Aesthetic listening carefully tracks musical structure, thematic transformation, and harmonic design via active imagination, whereas pathological listening passively surrenders to emotional trance, physical shivers, or private daydreaming.',
      'Pathological listening requires memorizing musical counterpoint scores.',
      'Aesthetic listening requires feeling overwhelmed to the point of fainting.',
      'Hanslick regards both modes as equally worthless.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Anticipating the Critique of Affective Fallacy, Hanslick contrasts active contemplation of musical form (*ästhetisches Hören*, where *Phantasie* follows melodic invention and development alertly) with passive somatic swooning (*pathologisches Hören*, treating music like intoxicating wine or chloroform that numbs active attention).',
    teachingTakeaway:
      'For Hanslick, using Beethoven as emotional background wallpaper is *pathological* listening; tracking thematic form with alert imagination is *aesthetic* listening.',
    distractorAnalysis: {
      1: {
        trapName: 'Swapping the Definitions',
        whyTempting: 'Academic score study sounds dry or "diseased" colloquially.',
        refutation: 'Hanslick uses "pathological" in Kant’s sense of *passive sensory/affective affection* (*pathos*), not intellectual study.',
      },
      2: {
        trapName: 'Romantic Swooning Ideal',
        whyTempting: '19th-century salons romanticized fainting over Chopin.',
        refutation: 'Hanslick mocks fainting and emotional intoxication as unmusical indulgence.',
      },
      3: {
        trapName: 'Nihilistic Dismissal',
        whyTempting: 'Formalist polemics sound severe.',
        refutation: 'Hanslick deeply revered music, reserving pure aesthetic listening as an elevated intellectual-perceptual joy.',
      },
    },
  },
  {
    id: 'aes-q175',
    number: 175,
    tier: 'Advanced',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Collingwood’s Idealism: Mental Tune vs. Public Vehicle',
    sourceAnchor: 'R. G. Collingwood, The Principles of Art (1938), Ch. 7 & Ch. 14',
    stem: 'Why does R. G. Collingwood controversially claim that a musical composition or poem is essentially an *imaginative mental creation* rather than the printed score or painted canvas—while still denying that art is locked inside silent solipsism?',
    options: [
      'Because he holds artists never bother painting or writing words at all.',
      'Because the physical paint or sound-waves serve merely as an intentional *imaginative-bodily language/artifact* enabling the audience to reconstruct the artist’s clarified imaginative experience ("collaborative expression").',
      'Because Collingwood believes audiences passively absorb art telepathically without reading or looking.',
      'Because he argues only sculptures cast in bronze count as artworks.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Collingwood’s "idealism" often gets caricatured as saying the artist imagines a whole symphony silently then walks away. Actually, Ch. 11–14 insist expression requires embodied sensuous activity (sketching, speaking, playing) to clarify the emotion *for* the artist and create an artifact enabling an active audience to co-express the same imaginative experience.',
    teachingTakeaway:
      'Collingwood locates art proper in the *clarified imaginative experience*, using physical paint/sound as the indispensable bridge for artist-audience collaboration.',
    distractorAnalysis: {
      0: {
        trapName: 'Caricature Idealism Trap',
        whyTempting: 'Early Ch. 7 ("tune in composer’s head") reads starkly out of context.',
        refutation: 'Collingwood explicitly devotes Ch. 12–14 to proving bodily painting and utterance are integral to imaginative creation.',
      },
      2: {
        trapName: 'Telepathic Communication Myth',
        whyTempting: 'Mind-to-mind sharing sounds mysterious.',
        refutation: 'Audience reconstruction relies strictly on public sensuous signs (paint, ink, sound), never telepathy.',
      },
      3: {
        trapName: 'Physicalist Reversal',
        whyTempting: 'Sculptures are undeniably solid.',
        refutation: 'Collingwood explicitly criticizes identifying any artwork solely with raw physical stuff.',
      },
    },
  },
  {
    id: 'aes-q176',
    number: 176,
    tier: 'Advanced',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Sibley on Critical Reason-Giving and Perceptual Guiding',
    sourceAnchor: 'Frank Sibley, "Aesthetic Concepts" (1959), Part II',
    stem: 'If aesthetic terms cannot be proven from non-aesthetic facts by strict logical rules, how does Frank Sibley characterize what art critics actually do when offering reasons ("Notice how the diagonal line draws the eye upward")?',
    options: [
      'Critics are simply expressing meaningless grunts of personal appetite.',
      'Critics secretly memorize hidden deductive syllogisms from physics.',
      'Critics use *perceptual guidance*—pointing, contrasting, repeating analogies, and metaphor—to help interlocutors *see for themselves* the emergent aesthetic quality in the non-aesthetic arrangement.',
      'Critics rely solely on biographical gossip to prove a work is delicate.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In the second half of "Aesthetic Concepts," Sibley analyzes seven practical moves critics employ (pointing to features, shifting contrast backgrounds, using evocative metaphors, repeating key phrases). None supplies deductive proof; all function as rhetorical/perceptual pointers turning the viewer’s attention so the aesthetic quality suddenly clicks into view.',
    teachingTakeaway:
      'Aesthetic reasons don’t *deduce* a verdict like math—they reorient perception until you directly notice the quality.',
    distractorAnalysis: {
      0: {
        trapName: 'Emotivist Boo/Hurrah Collapse',
        whyTempting: 'Ayer’s logical positivism reduced value judgments to grunts.',
        refutation: 'Sibley explicitly upholds rational critical justification—just perceptual guiding rather than rule-deduction.',
      },
      1: {
        trapName: 'Hidden-Rule Generalism',
        whyTempting: 'Critics cite physical lines and colors constantly.',
        refutation: 'Sibley insists citing non-aesthetic lines guides vision without ever forming a sufficient rule.',
      },
      3: {
        trapName: 'Biographical Irrelevance',
        whyTempting: 'Critics often mention artists’ lives.',
        refutation: 'Sibley’s seven critical methods focus squarely on perceptible features and perceptual comparisons.',
      },
    },
  },
  {
    id: 'aes-q177',
    number: 177,
    tier: 'Advanced',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Arthur Danto on Artistic vs. Mere Aesthetic Properties',
    sourceAnchor: 'Arthur Danto, The Transfiguration of the Commonplace (1981), Ch. 4',
    stem: 'In *The Transfiguration of the Commonplace*, why does Arthur Danto distinguish "artistic" properties (e.g., being daringly minimalist, ironic, or anti-heroic) from basic sensory "aesthetic" qualities in his Red Square thought experiment?',
    options: [
      'Because perceptually indiscernible red squares—an untouched canvas titled *Nirvana*, a psychological study, a painted Red Square by a Russian realist, and a minimalist *Red Square*—have *identical* sensory appearances yet radically different *artistic* meanings rooted in art-historical theory.',
      'Because red paint automatically changes chemical hue whenever an artist gives a title.',
      'Because Danto argues artworks have zero relation to philosophy or history.',
      'Because only non-visual music possesses artistic properties.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Danto imagines an entire gallery of identically painted monochrome red rectangles (Kierkegaard’s "Israelites Crossing the Red Sea," Giorgione’s lost canvas, a minimalist geometric square, an untitled primed ground). Because they look *perceptually identical*, any theory restricted to raw visible surface misses what makes each a distinct artwork—its embodied meaning (*aboutness*) mediated by an *atmosphere of artistic theory*.',
    teachingTakeaway:
      'Danto’s Red Square Gallery: identical sensory pixels can harbor opposing artistic properties (*ironic* vs. *religious* vs. *not art at all*).',
    distractorAnalysis: {
      1: {
        trapName: 'Magical Chromatic Shift',
        whyTempting: 'Makes differences visually easy.',
        refutation: 'The entire force of Danto’s indiscernibles method requires *zero* bare optical difference between the canvases.',
      },
      2: {
        trapName: 'Anti-Historical Formalism',
        whyTempting: 'Monochrome rectangles look hyper-formalist.',
        refutation: 'Danto is famous for saying "to see something as art requires something the eye cannot descry—an atmosphere of artistic theory, a knowledge of the history of art."',
      },
      3: {
        trapName: 'Medium Exclusion Error',
        whyTempting: 'Musical indiscernibles appear in Levinson/Borges.',
        refutation: 'Danto constructs his gallery specifically out of visual red paintings and Brillo boxes.',
      },
    },
  },
  {
    id: 'aes-q178',
    number: 178,
    tier: 'Advanced',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Roger Scruton on Architecture: Practical Reason & Detail vs. Abstract Sculpture',
    sourceAnchor: 'Roger Scruton, The Aesthetics of Architecture (1979)',
    stem: 'Why does Roger Scruton reject treating a building merely as a giant piece of abstract formalist sculpture?',
    options: [
      'Because architecture lacks visual surfaces and relies solely on odor.',
      'Because genuine architectural aesthetics is inseparable from *practical usefulness, site-context, public streetscape, and disciplined articulation of detail* (like classical orders and moldings)—so appreciating a building involves imagining inhabiting it.',
      'Because Scruton asserts only underground concrete bunkers qualify as beautiful architecture.',
      'Because sculptures never cast shadows in daylight.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *The Aesthetics of Architecture*, Scruton criticizes modernist functionalism *and* abstract sculptural formalism alike: a building stands in public civic space, bears real gravity, invites entry/use, and teaches visual proportion through cumulative humanly scaled moldings and facade rhythm rather than autonomous gallery shapes.',
    teachingTakeaway:
      'Architecture is public, habitable, weight-bearing civic order—never an oversized abstract sculpture dropped arbitrarily on a plaza.',
    distractorAnalysis: {
      0: {
        trapName: 'Sensory Absurdity',
        whyTempting: 'Architecture engages space and acoustics.',
        refutation: 'Visual rhythm, proportion, and shadow on facades are central to Scruton’s theory.',
      },
      2: {
        trapName: 'Brutalist Inversion',
        whyTempting: 'Brutalist concrete was controversial.',
        refutation: 'Scruton famously championed classical proportion, traditional stone detail, and street-level civility *against* bleak Brutalism.',
      },
      3: {
        trapName: 'Optical Denial',
        whyTempting: 'Shadows matter in moldings.',
        refutation: 'Both sculpture and architecture rely on light and shadow; the difference is utility, habitability, and civic site.',
      },
    },
  },
  {
    id: 'aes-q179',
    number: 179,
    tier: 'Advanced',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Wollheim’s Twofoldness vs. Gombrich’s Duck-Rabbit Switching',
    sourceAnchor: 'Richard Wollheim, Painting as an Art (1987), Ch. 2; E. H. Gombrich, Art and Illusion (1960)',
    stem: 'What precise phenomenological disagreement divides Richard Wollheim’s "twofoldness" of depiction from E. H. Gombrich’s "duck-rabbit" illusion model?',
    options: [
      'Wollheim claims spectators cannot simultaneously see paint surface and depicted scene, whereas Gombrich claims they always do.',
      'Gombrich holds spectators must alternate/switch back and forth between seeing flat canvas brushstrokes and seeing a 3D illusion (like flipping between duck and rabbit), whereas Wollheim argues genuine "seeing-in" holds *both* configurational (paint) and recognitional (subject) aspects simultaneously in one unified experience.',
      'Gombrich denies optical illusions exist anywhere in painting.',
      'Wollheim argues flat canvases contain real three-dimensional apples.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Art and Illusion*, Gombrich compared looking at a Velázquez painting to the duck-rabbit figure: you can inspect raw brushstrokes close-up or step back into the spatial illusion, but never perceive both simultaneously. Wollheim countered in *Painting as an Art* that authentic pictorial *seeing-in* requires *simultaneous twofold attention*—admiring Titian’s impasto *while* seeing the figure emerge from it, failing which becomes mere *trompe-l’oeil* trickery.',
    teachingTakeaway:
      'Gombrich = oscillating flip (brushstroke OR depicted room); Wollheim = simultaneous *twofoldness* (brushstroke AND depicted room together).',
    distractorAnalysis: {
      0: {
        trapName: 'Cleanly Swapped Positions',
        whyTempting: 'Cites both theorists and both terms.',
        refutation: 'Simultaneity is *Wollheim’s* thesis (twofoldness); alternation/switching is *Gombrich’s* thesis.',
      },
      2: {
        trapName: 'Inverting Art and Illusion',
        whyTempting: 'Look at the book title!',
        refutation: 'Gombrich’s entire book celebrates optical illusion (*Art and Illusion*).',
      },
      3: {
        trapName: 'Literal Material Mistake',
        whyTempting: '3D seeing-in feels vivid.',
        refutation: 'Twofoldness explicitly preserves awareness of the *flat marked surface* alongside the depicted 3D object.',
      },
    },
  },
  {
    id: 'aes-q180',
    number: 180,
    tier: 'Advanced',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Levinson’s Intentional-Historical Definition & First Art',
    sourceAnchor: 'Jerrold Levinson, "Defining Art Historically" (1979) & "Refining Art Historically" (1989)',
    stem: 'How does Jerrold Levinson’s historical definition of art handle both the "proprietary right" constraint and the puzzle of "ur-art" (the very first artworks)?',
    options: [
      'It holds that one’s neighbor can declare your un-owned bicycle an artwork without your consent, and "ur-art" is defined backward by contemporary museums.',
      'It abandons history altogether for Clive Bell’s ahistorical significant form.',
      'It requires the artist to hold a genuine *proprietary right* over the object (so you cannot unilaterally make the Eiffel Tower your artwork) and recursively treats the earliest "ur-art" as works created to be regarded in core ways ancestors to recognized art-regards.',
      'It restricts art exclusively to works registered with the U.S. Patent Office.',
    ],
    correctIndex: 2,
    correctExplanation:
      'To define "X is an artwork = X is an object intended by someone with proprietary right over X for regard-as-a-work-of-art (in ways prior artworks have been correctly regarded)," Levinson avoids Dickie’s institutional machinery via historical recursion—adding a base clause for *ur-art* (earliest Paleolithic works) anchored via shared enduring human art-regards (aesthetic contemplation, emotional expression, ritual representation) even before any official artworld existed.',
    teachingTakeaway:
      'Levinson solves Dickie’s "first-art problem" with historical recursion grounded in proprietary right + ancestral regard-patterns.',
    distractorAnalysis: {
      0: {
        trapName: 'Violating Proprietary Right',
        whyTempting: 'Duchamp appropriated a store-bought urinal.',
        refutation: 'Duchamp *bought* the urinal first! Levinson expressly includes proprietary right to stop someone turning the moon or someone else’s car into their private artwork.',
      },
      1: {
        trapName: 'Ahistorical Relapse',
        whyTempting: 'Ur-art predates written history.',
        refutation: 'Levinson’s signature project is *Intentional-Historical* definition.',
      },
      3: {
        trapName: 'Bureaucratic Parody',
        whyTempting: 'Proprietary right sounds legal.',
        refutation: 'Levinson uses ordinary ownership/authorization norms, not patent registration.',
      },
    },
  },
  {
    id: 'aes-q181',
    number: 181,
    tier: 'Advanced',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Gregory Currie’s Action-Type Ontology of Art',
    sourceAnchor: 'Gregory Currie, An Ontology of Art (1989)',
    stem: 'What startling ontological thesis does Gregory Currie defend in *An Ontology of Art* across painting, music, and literature alike?',
    options: [
      'All artworks are strictly concrete stones or sound-waves untouched by human action.',
      'Every genuine artwork—whether a painting, novel, or symphony—is an *action-type*: the type of action of *discovering/arriving at a particular structure via a specific heuristic path*.',
      'Artworks cease to exist whenever two copies are printed simultaneously.',
      'Only theatrical stage actors perform actions; painters produce static passive lumps.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Attempting a unified ontology across all arts (the "Instance Multiplicity Hypothesis"), Currie argues artworks aren’t static physical objects or bare sound structures: a Rembrandt painting or Beethoven quartet is the *event/action-type* of an artist discovering structure S via heuristic path H (explanatory context, technique, art-historical moves)—making even paintings theoretically multiple-instantiable if identical physical tokens arose via the exact same heuristic!',
    teachingTakeaway:
      'Currie’s Action-Type Theory: an artwork is not a static trophy *product*, but the repeatable *type of creative discovery-action* along a historical heuristic path.',
    distractorAnalysis: {
      0: {
        trapName: 'Physical Object Hypothesis',
        whyTempting: 'Common sense identifies paintings with canvases.',
        refutation: 'Currie explicitly overturns physical-object common sense in favor of his unified Action-Type ontology.',
      },
      2: {
        trapName: 'Singularity Distortion',
        whyTempting: 'Autographic arts look strictly singular.',
        refutation: 'Currie deliberately defends the *Instance Multiplicity Hypothesis*, arguing even paintings are action-types capable in principle of multiple instances.',
      },
      3: {
        trapName: 'Medium Splitting Trap',
        whyTempting: 'Performance arts look action-based while painting looks static.',
        refutation: 'Currie’s bold innovation is treating *every* art—including oil painting—as an action-type.',
      },
    },
  },
  {
    id: 'aes-q182',
    number: 182,
    tier: 'Advanced',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Lydia Goehr’s Imaginary Museum of Musical Works',
    sourceAnchor: 'Lydia Goehr, The Imaginary Museum of Musical Works (1992)',
    stem: 'Why does Lydia Goehr reject ahistorical analytic metaphysics of music (Platonism or nominalism) in *The Imaginary Museum of Musical Works*?',
    options: [
      'She argues J. S. Bach was actually a romantic novelist.',
      'She claims no composer ever wrote musical notation prior to 1900.',
      'She shows that the very "work-concept" (*Werktreue*—autonomous, repeatable, fully scored works demanding faithful compliance) emerged as a contingent *regulative concept* around 1800 rather than governing all medieval, Renaissance, or Baroque music-making.',
      'She reduces all classical symphonies to pure algorithmic software noise.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Bridging analytic ontology with historical musicology, Goehr demonstrates that before ~1800 (e.g., Bach recycling cantata movements across liturgical services, improvised Baroque continuos), musicians did not treat compositions as autonomous museum monuments governed by strict *Werktreue* ("truth to the work"). The "musical work" is a historically emergent regulative ideal crystallized around Beethoven.',
    teachingTakeaway:
      'Before asking eternally "what *is* a musical work?", Goehr asks *when* Western culture invented the work-concept as a museum norm (~1800).',
    distractorAnalysis: {
      0: {
        trapName: 'Biographical Absurdity',
        whyTempting: 'Goehr focuses heavily on Bach vs. Beethoven.',
        refutation: 'Goehr deeply analyzes Bach’s liturgical music-making—she just shows Bach lacked the 19th-century *Werktreue* museum concept.',
      },
      1: {
        trapName: 'Historical Error',
        whyTempting: 'Improvisation mattered in Baroque music.',
        refutation: 'Medieval and Renaissance notation existed for centuries; Goehr studies the *regulative authority* of scores, not the invention of notation.',
      },
      3: {
        trapName: 'Anachronistic Tech Distortion',
        whyTempting: 'Digital scores alter ontology today.',
        refutation: 'Goehr’s study centers on late-18th/19th-century European concert culture.',
      },
    },
  },
  {
    id: 'aes-q183',
    number: 183,
    tier: 'Advanced',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Goodman’s Five Symptoms & Repleteness vs. Density',
    sourceAnchor: 'Nelson Goodman, Languages of Art (1968), Ch. 6 ("Art and the Understanding")',
    stem: 'In Goodman’s famous contrast between an electrocardiogram trace and Hokusai’s ink drawing of Mount Fuji, what distinguishes *relative repleteness* from bare *syntactic/semantic density*?',
    options: [
      'Both graphs are completely articulate and discrete like typed musical scores.',
      'The ECG uses costly paper while Hokusai uses industrial graph paper.',
      'An ECG is semantically empty whereas Mount Fuji doesn’t exist in reality.',
      'While both curves can share the exact same squiggly line and *density*, the ECG treats only coordinate height/time as relevant, whereas Hokusai’s drawing is *replete*—every nuance of brush-thickness, ink-shading, texture, and paper-tint carries constitutive symbolic weight.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Goodman pairs two identical-looking jagged black curves: as a medical ECG, line thickness and paper sheen are noise; only vertical-horizontal plot coordinates read heartbeats. As a Hokusai woodblock, *every* visual feature—stroke width, fading ink wash, taper, negative white space—is activated symbolically. Thus *relative repleteness* (many constitutive feature-dimensions) separates aesthetic density from scientific graphs.',
    teachingTakeaway:
      'Same jagged curve: ECG ignores ink weight/texture (low repleteness); Hokusai activates every brushstroke thickness and shade (high repleteness).',
    distractorAnalysis: {
      0: {
        trapName: 'Misclassifying Curves as Discrete',
        whyTempting: 'Modern ECGs are digital.',
        refutation: 'Goodman explicitly sets up a continuous *dense* analog curve for both diagrams to isolate *repleteness*.',
      },
      1: {
        trapName: 'Material Cost Distractor',
        whyTempting: 'Ink and paper look similar.',
        refutation: 'The contrast is semiotic relevance within symbol systems, not paper price.',
      },
      2: {
        trapName: 'Reference Inversion',
        whyTempting: 'Abstract art lacks literal reference.',
        refutation: 'Both the ECG (heartbeat) and Hokusai (Mount Fuji) refer clearly; the difference is how many graphic properties carry meaning.',
      },
    },
  },
  {
    id: 'aes-q184',
    number: 184,
    tier: 'Advanced',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Dominic McIver Lopes’s Aesthetic Network Theory',
    sourceAnchor: 'Dominic McIver Lopes, Being for Beauty (2018)',
    stem: 'How does Dominic McIver Lopes’s "network theory" reconcile the universal presence of aesthetic practices with fierce pluralism across genres, cultures, and everyday crafts?',
    options: [
      'By reducing all aesthetic value globally to classical Viennese sonata rules.',
      'By declaring all aesthetic judgments hopelessly relativistic with zero normative reasons.',
      'By passing the normative "buck" to *aesthetic practices*: an aesthetic agent has reason to appreciate an item whenever doing so realizes values specific to a legitimate practice (e.g., jazz improvisation, birdwatching, gardening) within an interconnected social-normative network.',
      'By claiming aesthetic value exists only in non-human crystal rocks.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Being for Beauty*, Lopes rejects both universalist monism (forcing hip-hop, gardening, and frescoes under one "Beauty" essence) and nihilistic relativism. Instead, aesthetic reasons are anchored in diverse, overlapping *aesthetic practices*—each carrying internal competence standards and values—while normative authority passes from practice-specific goods rather than a mythical single "Aesthetic Quality."',
    teachingTakeaway:
      'Lopes’s buck-passing network theory: aesthetic objectivity is real yet *practice-indexed* across gardens, jazz, painting, and craft.',
    distractorAnalysis: {
      0: {
        trapName: 'Eurocentric Monism Trap',
        whyTempting: 'Classical aesthetics often generalized from European high art.',
        refutation: 'Lopes builds the network theory specifically to dismantle high-art monism.',
      },
      1: {
        trapName: 'Subjectivist Relativism',
        whyTempting: 'Pluralism often gets misread as "anything goes."',
        refutation: 'Lopes explicitly argues practice-based expertise generates *objective, binding normative reasons* against error.',
      },
      3: {
        trapName: 'Anti-Cultural Naturalism',
        whyTempting: 'Natural beauty matters too.',
        refutation: 'Lopes focuses squarely on human cultural and natural-appreciation *practices*.',
      },
    },
  },
  {
    id: 'aes-q185',
    number: 185,
    tier: 'Advanced',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Ontology of Readymades & Conceptual Instructions',
    sourceAnchor: 'Arthur Danto (1981); Timothy Binkley ("Piece: Contra Aesthetics", 1977)',
    stem: 'What anti-aesthetic challenge did Conceptual Art (like Sol LeWitt’s *Wall Drawings* or Duchamp’s *Fountain*) pose to classical aesthetics, as analyzed by Timothy Binkley?',
    options: [
      'It proved that all genuine art must still please the eye with lustrous oil paint.',
      'It severed "artwork" from *sensible aesthetic appearance* ("piece" vs. perceptual beauty), showing an artwork can be specified entirely by an idea, blueprint, or semantic gesture independent of retinal polish.',
      'It forced art museums to replace all curators with marble carvers.',
      'It demonstrated that urinal factories possess higher poetic genius than Picasso.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In "Piece: Contra Aesthetics" (1977), Binkley argued Marcel Duchamp and Conceptual artists exposed "art = aesthetic/perceptual beauty" as false: *L.H.O.O.Q.* or Sol LeWitt’s written wall-drawing instructions function primarily as *conceptual indexing/ideas* rather than delicate perceptual surfaces, separating "philosophy of art" cleanly from "theory of sensible beauty."',
    teachingTakeaway:
      'Binkley’s Conceptualism lesson: "artwork" and "perceptually aesthetic object" split apart—an artwork can be pure semantic specification.',
    distractorAnalysis: {
      0: {
        trapName: 'Retinal Formalist Holdout',
        whyTempting: 'Duchamp explicitly mocked "retinal art."',
        refutation: 'Conceptual art deliberately decouples art-status from pleasing retinal form.',
      },
      2: {
        trapName: 'Craft Restoration Fantasy',
        whyTempting: 'Traditional media persist today.',
        refutation: 'Conceptualism expanded *beyond* craft execution into instructional delegation (assistants drafting LeWitt walls).',
      },
      3: {
        trapName: 'Factory Confusion',
        whyTempting: 'Duchamp used a Mott Works urinal.',
        refutation: 'Danto and Binkley emphasize that the *identical factory urinal* stayed a mere plumbing fixture until Duchamp indexed/transfigured it.',
      },
    },
  },
  {
    id: 'aes-q186',
    number: 186,
    tier: 'Advanced',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Currie vs. Walton: Communicative Intent vs. Non-Communicative Props',
    sourceAnchor: 'Gregory Currie, The Nature of Fiction (1990) vs. Kendall Walton (1990)',
    stem: 'Why does Gregory Currie’s Gricean definition of fiction disagree with Kendall Walton’s purely functional "prop in a game of make-believe" definition over naturally occurring patterns (like cracks in a desert rock spelling out a story)?',
    options: [
      'Walton argues cracks in a rock can legitimately function as a *fictional prop* if people adopt rules to use them for make-believe, whereas Currie insists genuine *fiction* requires an author’s communicative *fictive utterance* intending readers to make-believe because they recognize that intent.',
      'Currie argues desert rocks are conscious literary geniuses.',
      'Walton prohibits children from pretending tree stumps are bears.',
      'Both agree only printed hardcover books published after 1800 count as fiction.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Mimesis as Make-Believe*, Walton adopts an institutional/functional stance: whether a story arose from a conscious novelist or random wind-eroded rock cracks, if a community treats it as prescribing imaginings, it becomes a *representational prop/fiction*. Currie (*The Nature of Fiction*) objects that *fiction* essentially involves Gricean communicative intent (*fictive utterance*): accidental marks cannot be fiction.',
    teachingTakeaway:
      'Walton = anything serving as a prop prescribing make-believe (even accidental rock cracks); Currie = requires authorial Gricean fictive intent.',
    distractorAnalysis: {
      1: {
        trapName: 'Animist Parody',
        whyTempting: 'Mentions rock cracks.',
        refutation: 'Currie uses accidental rocks specifically as his *counterexample* to Walton because rocks have no communicative mind!',
      },
      2: {
        trapName: 'Inverting Walton’s Flagship Example',
        whyTempting: 'Tree stumps as bears is Walton’s single most famous example.',
        refutation: 'Walton *welcomes* children’s bear-stumps; he divides props into ad hoc vs. enduring representational works.',
      },
      3: {
        trapName: 'Print-Era Anachronism',
        whyTempting: 'Modern novels are hardcover.',
        refutation: 'Both analyze oral storytelling, theater, visual art, and children’s games alike.',
      },
    },
  },
  {
    id: 'aes-q187',
    number: 187,
    tier: 'Advanced',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Walton on "Silly Questions" and Broken Principles of Generation',
    sourceAnchor: 'Kendall Walton, Mimesis as Make-Believe (1990), Ch. 4 ("Principles of Generation")',
    stem: 'What are "silly questions" in Kendall Walton’s account of fictional worlds (e.g., asking "How did Othello speak such magnificent Shakespearean blank verse in the heat of Venetian battle?" or "Why didn’t Charlie Chaplin fall off the silent monochrome screen?")?',
    options: [
      'Irreverent questions whose answer reveals hidden secret detective plots.',
      'Questions asked strictly by literary PhD committees during oral defenses.',
      'Inquiries that mechanically apply the Reality Principle to formal/medium conventions (meter, opera singing, silent film) where make-believe conventions intentionally block importing realistic explanations.',
      'Grammatical errors committed by translators of Greek tragedy.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Walton notes fictions silently block certain background inferences to protect artistic form: in opera, characters sing arias while dying of tuberculosis without anyone inside the story wondering "why is Mimi singing instead of coughing?" Asking "how did Othello learn iambic pentameter?" is a *silly question*—it mistakes a medium-level principle of generation for an in-world fictional fact.',
    teachingTakeaway:
      'Silly questions break fiction’s unwritten truce: they demand realistic causal explanations for formal conventions like opera singing or blank verse.',
    distractorAnalysis: {
      0: {
        trapName: 'Detective-Plot Misreading',
        whyTempting: 'Uncovering anomalies solves mysteries.',
        refutation: 'In *Hamlet*, "where was Hamlet when his father died?" is legitimate; "how did Othello compose blank verse?" misapplies reality to medium form.',
      },
      1: {
        trapName: 'Academic Satire Distractor',
        whyTempting: 'Colloquially "silly questions" sounds conversational.',
        refutation: 'It is Walton’s famous technical term in Ch. 4 for boundary-violating realism queries.',
      },
      3: {
        trapName: 'Translation Error Confusion',
        whyTempting: 'Shakespearean English sounds archaic.',
        refutation: 'The puzzle involves blank verse itself, even in Shakespeare’s original English.',
      },
    },
  },
  {
    id: 'aes-q188',
    number: 188,
    tier: 'Advanced',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Gendler on "Alief" vs. Belief in Imaginative & Fiction Engagement',
    sourceAnchor: 'Tamar Szabó Gendler, "Alief and Belief" (2008)',
    stem: 'How does Tamar Gendler’s concept of "alief" explain involuntary bodily terror—like gripping the rail atop the Grand Canyon Skywalk or recoiling at a horror film—despite full conscious belief that you are safe?',
    options: [
      'An "alief" is an innate, associative, behavior-priming cluster (representation + affect + motor readiness, e.g., "drop-far -> danger -> recoil!") operating automatically below reflective propositional belief.',
      'An "alief" is a slow deductive argument proving the glass bridge will crack.',
      'Gendler argues audiences actually lose all reflective belief and hallucinate real monsters.',
      'Alief applies only to rationalist mathematical proofs.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In "Alief and Belief," Gendler diagnoses belief-discordant behavior: stepping onto a transparent glass canyon floor, you *believe* the steel-glass holds safely, yet your visual system triggers an automatic *alief* ("high cliff! danger! freeze/recoil!"). Applied to fiction and implicit bias, alief explains why vivid fictional horror triggers real visceral recoil without requiring irrational beliefs.',
    teachingTakeaway:
      'Belief = reflective truth-tracking commitment; Gendler’s Alief = fast associative representational-affective-behavioral trigger ("see danger -> flinch!").',
    distractorAnalysis: {
      1: {
        trapName: 'Hyper-Rationalizing Alief',
        whyTempting: '"Alief" rhymes with "belief."',
        refutation: 'Alief is explicitly sub-doxastic, associative, and arational—not deductive proof.',
      },
      2: {
        trapName: 'Illusionist Collapse',
        whyTempting: 'Involuntary flinching looks like temporary belief.',
        refutation: 'Gendler shows belief remains 100% intact ("this is safe glass / a screen") *simultaneously* alongside the discordant alief.',
      },
      3: {
        trapName: 'Logical Domain Misplacement',
        whyTempting: 'Philosophical coinage often concerns logic.',
        refutation: 'Gendler studies embodied cognitive psychology, fiction, and implicit bias.',
      },
    },
  },
  {
    id: 'aes-q189',
    number: 189,
    tier: 'Advanced',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Paisley Livingston’s Partial Intentionalism ("Mesh Condition")',
    sourceAnchor: 'Paisley Livingston, Art and Intention (2005)',
    stem: 'What does Paisley Livingston’s "Partial Intentionalism" require before an author’s actual semantic intention successfully fixes a literary work’s meaning?',
    options: [
      'The author’s private mental wish succeeds unconditionally even if the printed text states the exact opposite.',
      'Authorial intentions should never be consulted under any circumstances.',
      'Only readers’ completely unconstrained inventions determine textual meaning.',
      'Actual effective intentions fix meaning only where they *mesh* harmoniously with the work’s realized textual/conventional structure—requiring a fit between what the artist meant and what the public text actually supports.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Refining actual intentionalism against Humpty-Dumpty counterexamples (saying "gleam" while privately intending "rhinoceros"), Livingston proposes *Partial Intentionalism*: an author’s realized semantic intention determines work-meaning only insofar as it *meshes* with the public linguistic and structural features achieved in the artifact—leaving unintended or failed meanings outside.',
    teachingTakeaway:
      'Livingston’s "mesh condition": authorial intention shapes meaning where intention and realized text genuinely align.',
    distractorAnalysis: {
      0: {
        trapName: 'Humpty-Dumpty Absolutism',
        whyTempting: 'Extreme intentionalism makes private mind sovereign.',
        refutation: 'Livingston explicitly rejects absolute intentionalism by requiring textual *mesh*.',
      },
      1: {
        trapName: 'Anti-Intentionalist Collapse',
        whyTempting: 'Wimsatt & Beardsley banned intention.',
        refutation: 'Livingston defends moderate/partial *actual* intentionalism against pure textualism.',
      },
      2: {
        trapName: 'Reader-Response Freeplay',
        whyTempting: 'Postmodern criticism centers reader invention.',
        refutation: 'Livingston grounds valid interpretation in historically real creator action constrained by the text.',
      },
    },
  },
  {
    id: 'aes-q190',
    number: 190,
    tier: 'Advanced',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Levinson on Utterance Meaning vs. Utterer’s Meaning',
    sourceAnchor: 'Jerrold Levinson, "Intention and Interpretation in Literature" (1992)',
    stem: 'How does Jerrold Levinson adapt Paul Grice’s distinction between *utterer’s meaning* and *utterance meaning* to defend Hypothetical Intentionalism?',
    options: [
      'He equates a poem with *utterer’s meaning* (whatever private thought flashed through the poet’s brain), ignoring public audience uptake.',
      'He treats literature as *utterance meaning*—what the work itself publicly conveys given linguistic conventions *and* the best grounded contextual hypothesis an ideal contemporary reader forms about the author’s communicative intent.',
      'He reduces poetry strictly to bare dictionary definitions (*sentence meaning*) devoid of irony or context.',
      'He claims only dead authors can generate utterance meaning.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Levinson places literary work-meaning cleanly between *word-sequence/sentence meaning* (too thin to catch irony, allusion, or genre) and *utterer’s meaning* (too private if unexpressed in the text): work-meaning is contextually situated *utterance meaning* anchored by an ideal historically informed reader’s best hypothesis regarding the author.',
    teachingTakeaway:
      'Not bare dictionary (*sentence meaning*) and not hidden diary (*utterer’s meaning*), but publicly warranted *utterance meaning*.',
    distractorAnalysis: {
      0: {
        trapName: 'Confusing Utterer’s with Utterance Meaning',
        whyTempting: 'Both terms come from Levinson’s Gricean taxonomy.',
        refutation: 'Private *utterer’s meaning* corresponds to Actual Intentionalism, which Levinson rejects in favor of *utterance meaning*.',
      },
      2: {
        trapName: 'Bare Sentence-Meaning Trap',
        whyTempting: 'Strict New Criticism leaned toward word-surface autonomy.',
        refutation: 'Levinson shows bare dictionary meanings miss irony, tone, and subtle historical allusion.',
      },
      3: {
        trapName: 'Posthumous Myth',
        whyTempting: 'Barthes talked of the "Death of the Author."',
        refutation: 'Ideal contemporary interpretation applies equally to living and historical authors.',
      },
    },
  },
  {
    id: 'aes-q191',
    number: 191,
    tier: 'Advanced',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Noël Carroll on Erotetic Narration: Suspense vs. Mystery',
    sourceAnchor: 'Noël Carroll, "Narrative Closure" & Theorizing the Moving Image (1996)',
    stem: 'In Noël Carroll’s "erotetic" theory of popular narrative (structured around implicit questions and answers), how does classic *suspense* differ structurally from *mystery*?',
    options: [
      'Mystery involves zero questions at all, while suspense involves only unsolved grammar puzzles.',
      'Both terms are completely synonymous in Carroll’s film theory.',
      'Mystery raises a *past-oriented* question whose answer was hidden ("who killed X?"), whereas *suspense* raises a sharply *future-oriented*, binary question with competing moral outcomes—typically where an unlikely undesirable danger threatens a sympathetic character.',
      'Suspense applies exclusively to non-fiction sports broadcasts.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Carroll analyzes narrative grip via *erotetic narration* (scenes posing macro- and micro-questions answered by later scenes). Whodunit *mystery* probes an already-completed hidden past event ("who poisoned the duke?"). *Suspense* projects forward to a stark two-outcome future ("will the hero disarm the bomb before it kills the innocents?") where evil seems far more probable than moral rescue.',
    teachingTakeaway:
      'Mystery asks "what already happened?"; Suspense asks "what is about to happen—and will the unlikely good outcome beat likely doom?"',
    distractorAnalysis: {
      0: {
        trapName: 'Question-Inversion',
        whyTempting: 'Mystery obviously involves puzzles.',
        refutation: 'Erotetic narration specifically means *both* mystery and suspense run on raised narrative questions.',
      },
      1: {
        trapName: 'Colloquial Synonym Collapse',
        whyTempting: 'Bookstores shelve "Mystery & Suspense" together.',
        refutation: 'Carroll differentiates them sharply by temporal direction (retrospective vs. prospective) and moral-probability asymmetry.',
      },
      3: {
        trapName: 'Fictional Exclusion Error',
        whyTempting: 'Sports really do generate suspense.',
        refutation: 'Carroll theorizes cinematic and literary *fiction* (and famously explains why even *repeated* viewings of suspense films still work via thought-attention!).',
      },
    },
  },
  {
    id: 'aes-q192',
    number: 192,
    tier: 'Advanced',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Berys Gaut’s Merited-Response Argument for Ethicism',
    sourceAnchor: 'Berys Gaut, "The Ethical Criticism of Art" (1998) & Art, Emotion and Ethics (2007)',
    stem: 'What logical bridge powers Berys Gaut’s "Merited-Response Argument" establishing that an artwork’s endorsement of a morally unmerited attitude is *always* (pro tanto) an aesthetic defect?',
    options: [
      'Artworks must legally obey contemporary government statutes to avoid arrest.',
      'Artworks prescribe emotional/attitudinal responses (amusement, sympathy, admiration); whether a prescribed response is *merited* depends partly on ethical criteria (e.g., cruelty is not genuinely amusing/admirable); failing to merit its prescribed response is an *aesthetic* failure of the work.',
      'Good artworks never try to evoke any emotions in viewers.',
      'Every immoral person is physically blind to color harmony.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gaut’s argument: (1) Artworks manifest attitudes and prescribe matching responses (e.g., laugh at racist mockery, admire sadism). (2) A prescribed response can be unmerited for ethical reasons—vile cruelty does not genuinely warrant amusement or admiration. (3) Because failing to earn the emotional uptake an artwork itself solicits is an aesthetic flaw (just like a "scary" horror film that isn’t scary), ethical defects in prescribed attitudes count *pro tanto* (other things equal) as aesthetic defects.',
    teachingTakeaway:
      'Gaut’s hook: just as an unfunny joke fails aesthetically because it prescribes *unmerited* laughter, art soliciting sympathy for cruelty fails *as art*—pro tanto.',
    distractorAnalysis: {
      0: {
        trapName: 'Legal Censorship Reduction',
        whyTempting: 'Moral evaluation is sometimes confused with banning books.',
        refutation: 'Gaut explicitly separates *aesthetic evaluation* from *legal censorship*, defending pro tanto artistic criticism rather than bans.',
      },
      2: {
        trapName: 'Pure Formalist Refusal',
        whyTempting: 'Radical autonomism disconnects art from feeling.',
        refutation: 'Even tragedies and comedies constitutively work by prescribing affective responses.',
      },
      3: {
        trapName: 'Biographical Character Fallacy',
        whyTempting: 'Conflates artist’s personal life with the artwork.',
        refutation: 'Ethicism evaluates attitudes *manifested inside the artwork itself*, not whether Wagner or Caravaggio lived saintly private lives.',
      },
    },
  },
  {
    id: 'aes-q193',
    number: 193,
    tier: 'Advanced',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Carroll vs. Gaut: "Sometimes" vs. "Always" Pro Tanto Defect',
    sourceAnchor: 'Noël Carroll, "Art and Ethical Criticism: An Overview" (2000)',
    stem: 'Why does Noël Carroll prefer *Moderate Moralism* ("moral flaws *can* sometimes be aesthetic flaws") over Berys Gaut’s *Ethicism* ("moral flaws in manifested attitudes are *always pro tanto* aesthetic defects")?',
    options: [
      'Carroll claims Gaut’s "always pro tanto" fails whenever a work’s morally dubious premise (like mild slapstick cruelty or light rogue charm) doesn’t practically impede uptake, or when formal brilliance outweighs a minor moral blemish unrelated to the work’s core design.',
      'Carroll defends *Radical Autonomism* denying ethics ever touches art.',
      'Gaut argues moral virtue makes a bad painting a masterpiece automatically.',
      'Carroll claims comedy can never involve morality at all.',
    ],
    correctIndex: 0,
    correctExplanation:
      'While both reject Radical Autonomism, Carroll resists Gaut’s universal rule ("*every* manifested moral flaw is pro tanto an aesthetic defect"): in certain farces, satire, or minor moral slippages, audiences aren’t asked to internalize deep ethical endorsement, so the moral slip may remain aesthetically neutral rather than an invariant aesthetic deduction.',
    teachingTakeaway:
      'Ethicism (Gaut) = universal invariant *pro tanto* link; Moderate Moralism (Carroll) = *contingent* link triggered when moral defects derail uptake.',
    distractorAnalysis: {
      1: {
        trapName: 'Autonomist Misclassification',
        whyTempting: 'Critiquing Ethicism from the flank looks autonomist.',
        refutation: 'Carroll explicitly co-founded modern *Moralism* against Radical Autonomism.',
      },
      2: {
        trapName: 'Inverting "Pro Tanto"',
        whyTempting: 'Moralism can sound like praising preachy propaganda.',
        refutation: 'Gaut explicitly stresses *pro tanto*—a morally virtuous yet clumsy novel remains aesthetically terrible overall.',
      },
      3: {
        trapName: 'Genre Blindness',
        whyTempting: 'Comedy bends moral rules playfully.',
        refutation: 'Carroll actually writes extensively on comic moral boundaries (e.g., cruel jokes failing to amuse morally sensitive listeners).',
      },
    },
  },
  {
    id: 'aes-q194',
    number: 194,
    tier: 'Advanced',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Daniel Jacobson’s Anti-Theoretical Immoralism',
    sourceAnchor: 'Daniel Jacobson, "In Praise of Immoral Art" (1997)',
    stem: 'What sharp reply does Daniel Jacobson offer to Berys Gaut’s Merited-Response Argument in "In Praise of Immoral Art"?',
    options: [
      'He argues moral values and aesthetic merit are utterly unrelated.',
      'He concedes every immoral artwork is automatically ugly.',
      'He distinguishes *moral meriting* from *aesthetic meriting*: a gripping, witty, or dangerously seductive work can *aesthetically* merit an imaginative response (like wicked laughter or horrified fascination) precisely *because* it violates strict moral propriety.',
      'He defends moral censorship of all satire and dark comedy.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Jacobson spots a subtle equivocation in Gaut’s premise ("an ethically unmerited response fails aesthetically"): in comedy, noir, or subversive poetry, what makes a line wickedly funny or thrilling *aesthetically* may be the very fact that it shouldn’t be endorsed *morally*! Reducing "aesthetically warranted" to "morally righteous" begs the question against immoralism.',
    teachingTakeaway:
      'Jacobson’s razor against Ethicism: *morally unmerited* ≠ *aesthetically unmerited*—a wicked joke or seductive anti-hero can triumph aesthetically precisely by crossing moral bounds.',
    distractorAnalysis: {
      0: {
        trapName: 'Autonomist Reduction',
        whyTempting: 'Opposes moralism.',
        refutation: 'Jacobson isn’t an autonomist—immoralism claims moral features *do* interact with aesthetic value, sometimes *positively*!',
      },
      1: {
        trapName: 'Capitulation to Ethicism',
        whyTempting: 'Moral intuition dislikes praising vice.',
        refutation: 'The essay is literally titled "In Praise of Immoral Art."',
      },
      3: {
        trapName: 'Censorship Reversal',
        whyTempting: 'Dark comedy provokes calls for censorship.',
        refutation: 'Jacobson defends transgressive dark humor and dangerous artworks against moralistic narrowing.',
      },
    },
  },
  {
    id: 'aes-q195',
    number: 195,
    tier: 'Advanced',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Yuriko Saito on Ethical Consequences of Everyday Design Aesthetics',
    sourceAnchor: 'Yuriko Saito, Everyday Aesthetics (2007), Ch. 2 & 5',
    stem: 'How does Yuriko Saito show that seemingly trivial everyday aesthetic preferences carry profound *moral and ecological* stakes?',
    options: [
      'She argues that loving museum oil paintings destroys biodiversity directly.',
      'She shows that consumer aesthetics—demanding spotless symmetrical green lawns, glossy unblemished supermarket fruit, or disposable "pristine new" packaging—actively drives chemical pollution, food waste, and sweatshop overconsumption.',
      'She insists ugly, crumbling, unsanitary cities are always morally superior.',
      'She claims aesthetics should stop studying consumer products and focus strictly on poetry.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saito traces environmental harm directly to unexamined "green lawn aesthetics" (pouring fertilizers and scarce desert water onto monoculture turf) and "cosmetic perfectionism" (trashing nutritious crooked produce or discarding repairable goods for sleek disposable chic)—arguing we need an *aesthetic shift* toward patina, repair, and ecological care.',
    teachingTakeaway:
      'Saito links everyday taste directly to sustainability: our bias for spotless monoculture lawns and pristine disposable packaging fuels ecological waste.',
    distractorAnalysis: {
      0: {
        trapName: 'Fine-Art Scapegoating',
        whyTempting: 'Oil paints contain toxins historically.',
        refutation: 'Saito targets mass *everyday* consumer habits (lawns, supermarkets, disposability), not easel painting.',
      },
      2: {
        trapName: 'Ugliness Worship Caricature',
        whyTempting: 'Critiquing glossy perfection sounds pro-decay.',
        refutation: 'Saito defends *care-based beauty* (mending, weathered wood, biodiversity), not civic neglect or filth.',
      },
      3: {
        trapName: 'Retreating to Poetics',
        whyTempting: 'Poetry feels harmless.',
        refutation: 'Saito explicitly urges *expanding* aesthetics into design, civic planning, and everyday consumption.',
      },
    },
  },
  {
    id: 'aes-q196',
    number: 196,
    tier: 'Advanced',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Parsons & Carlson on Functional Beauty in Nature and Artifacts',
    sourceAnchor: 'Glenn Parsons & Allen Carlson, Functional Beauty (2008)',
    stem: 'How do Glenn Parsons and Allen Carlson rehabilitate "Functional Beauty"—the idea that an object’s *function* can directly determine its genuine *aesthetic* beauty rather than merely external utility?',
    options: [
      'By claiming Kantian *free beauty* prohibits any functional object from ever being beautiful.',
      'By arguing a cheetah’s musculature or a racing yacht’s hull looks *beautiful in light of its evolved/designed proper function* ("looking fit for its purpose" through perceptual coherence and economy).',
      'By defining beauty purely as useless ornament glued onto non-working machines.',
      'By denying natural organisms possess biological functions.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Against rigid Kantian separation of utility from pure aesthetic beauty, Parsons and Carlson develop a theory of *proper function* (selected evolutionary history for organisms; intended design for artifacts): seeing an athlete, hawk wing, or suspension bridge *as* solving mechanical challenges cleanly yields authentic aesthetic appreciation—looking sleek, balanced, and potent precisely *because* its form embodies function.',
    teachingTakeaway:
      'Parsons & Carlson rescue utility from Kant’s "mere agreeable/useful" dungeon: perceptual fitness for proper function generates genuine *Functional Beauty*.',
    distractorAnalysis: {
      0: {
        trapName: 'Orthodox Kantian Objection',
        whyTempting: 'Kant’s §16 treats purpose-bound beauty merely as *adherent* or inferior.',
        refutation: 'Parsons & Carlson explicitly *challenge* Kant’s exclusion of function from true aesthetic beauty.',
      },
      2: {
        trapName: 'Ornament-Over-Structure Error',
        whyTempting: '19th-century ornament covered utilitarian frames.',
        refutation: 'Functional beauty locates elegance inside structural economy itself, not glued-on decoration.',
      },
      3: {
        trapName: 'Anti-Teleological Biology',
        whyTempting: 'Strict physics avoids teleology.',
        refutation: 'Parsons & Carlson rely explicitly on Larry Wright / Ruth Millikan etiological accounts of biological proper function.',
      },
    },
  },
  {
    id: 'aes-q197',
    number: 197,
    tier: 'Advanced',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Walter Benjamin on the Optical Unconscious & Distraction',
    sourceAnchor: 'Walter Benjamin, "The Work of Art in the Age of Mechanical Reproduction" (1936), §§XIII–XV',
    stem: 'What does Walter Benjamin mean by praising cinema’s "optical unconscious" and "reception in distraction" (*Rezeption in der Zerstreuung*)?',
    options: [
      'Cinema hypnotizes viewers into blind apathy incapable of noticing social oppression.',
      'Close-ups, slow motion, and rapid montage reveal micro-gestures invisible to unaided sight ("optical unconscious"), while collective habit-forming viewing ("tactile distraction" like architecture) rewires modern sensory perception better than reverent lonely museum gazing.',
      'Movie theaters should ban visual images and play silent radio broadcasts.',
      'Only solitary aristocratic contemplation preserves revolutionary consciousness.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Parallel to Freud’s psychoanalysis uncovering hidden psychic slips, Benjamin hails the camera’s zoom and slow motion for laying bare an "optical unconscious" of habitual bodily motion. Furthermore, rather than mourning the loss of lonely, quasi-religious absorption before an oil painting, Benjamin treats cinema’s shock-montage reception in collective distraction as training audiences for modern urban agency.',
    teachingTakeaway:
      'Benjamin flips elite aesthetics upside down: film’s *optical unconscious* + *collective tactile habit* outstrip solitary gallery reverence.',
    distractorAnalysis: {
      0: {
        trapName: 'Adorno Swap',
        whyTempting: 'Adorno *did* condemn cinema/jazz distraction as hypnotic regression!',
        refutation: 'This is the famous Frankfurt School split: *Adorno* hated culture-industry distraction; *Benjamin* saw progressive emancipatory potential in cinema’s tactile distraction.',
      },
      2: {
        trapName: 'Media Confabulation',
        whyTempting: 'Early cinema transitioned to sound.',
        refutation: 'Benjamin’s "optical unconscious" celebrates specifically *visual* camera lenses and editing.',
      },
      3: {
        trapName: 'Cultic Nostalgia Inversion',
        whyTempting: 'Aura demands solitary reverence.',
        refutation: 'Benjamin charts the democratic demise of cultic aristocratic contemplation in favor of mass cinema.',
      },
    },
  },
  {
    id: 'aes-q198',
    number: 198,
    tier: 'Expert',
    subfield: SF.RASA_GLOBAL,
    topic: 'Abhinavagupta’s Solution to the Tragic Paradox of Karuṇa-Rasa',
    sourceAnchor: 'Abhinavagupta, Abhinavabhāratī (on Nāṭyaśāstra Ch. 6) & Dhvanyāloka-Locana 1.18',
    stem: 'How does Abhinavagupta resolve the Sanskrit paradox of *karuṇa-rasa* (why witnessing grief-stricken tragedy yields luminous aesthetic bliss rather than personal depression), explicitly refuting Sāṅkhya dualist explanations?',
    options: [
      'He claims theatrical grief actually causes real mental agony (*duḥkha*), which audiences endure purely for moral self-punishment.',
      'He invokes the Sāṅkhya doctrine that *sattva, rajas,* and *tamas* stay equally painful in tragedy.',
      'He explains that through *sādhāraṇīkaraṇa* (stripping personal time, place, and ego-possession from grief’s determinants) and *tanmayībhavana* (absorptive identification), the spectator relishes pure unobstructed *self-awareness* tinted by compassion’s latent impression (*vāsanā*)—whose unobstructed resting-in-consciousness is intrinsically blissful (*ānanda*).',
      'He argues spectators laugh secretly at tragic heroes because actors break character.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Earlier commentators (echoing Sāṅkhya *triguṇa* mixtures or *Rāmachandra-Guṇacandra* later) worried tragic *śoka* (grief) contains pain (*duḥkha*). Abhinavagupta counters: real-world grief hurts because ego-clinging (*"my loss, my fear"*) constricts consciousness with *tamas/rajas*. Once theatrical framing removes all seven *vighnas* and universalizes grief’s determinants, the dormant empathetic trace (*vāsanā*) vibrates inside unobstructed, spacious consciousness (*saṃvid-viśrānti*), whose sheer unobstructed radiance is *ānanda*—turning grief into *karuṇa-rasa* without real trauma.',
    teachingTakeaway:
      'Ordinary grief hurts via *ego-contraction*; *karuṇa-rasa* shines as bliss because universalized compassion expands *unobstructed self-awareness*.',
    distractorAnalysis: {
      0: {
        trapName: 'Rāmachandra-Guṇacandra Dissent',
        whyTempting: 'Later Jain theorists (*Nāṭyadarpaṇa*) genuinely did hold karuṇa-rasa is painful (*duḥkhātmaka*)!',
        refutation: 'The question asks for *Abhinavagupta’s* position, which fiercely defends the non-painful blissful nature of *all* rasas including karuṇa.',
      },
      1: {
        trapName: 'Sāṅkhya Mixture Trap',
        whyTempting: 'Abhinavagupta cites Sāṅkhya critics directly before refuting them.',
        refutation: 'Abhinavagupta rejects the Sāṅkhya picture of *duḥkha-sukha* balance in favor of Kashmir Śaiva non-dual consciousness (*saṃvid*).',
      },
      3: {
        trapName: 'Comic Brechtian Projection',
        whyTempting: 'Self-conscious acting breaks tragedy.',
        refutation: 'Breaking illusion (*vighna*) destroys rasa entirely rather than generating blissful *karuṇa*.',
      },
    },
  },
  {
    id: 'aes-q199',
    number: 199,
    tier: 'Expert',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Kant’s §9 Temporal/Logical Priority Argument ("Key to the Critique of Taste")',
    sourceAnchor: 'Immanuel Kant, Critique of the Power of Judgment, §9',
    stem: 'In §9 of the Third Critique, why does Kant declare that the "universal communicability" of the mental state in free play *must precede* and ground the pleasure of taste—rather than pleasure preceding judgment?',
    options: [
      'Because if private pleasure preceded judging the object, that pleasure would be mere sensory *agreeableness* (*Angenehme*), possessing only private validity—contradicting taste’s universal claimability; hence only the *universal communicability of harmonious cognitive free play* can ground aesthetic pleasure.',
      'Because Kant thinks people must discuss a painting with ten strangers before they are physically capable of feeling pleasure.',
      'Because logical concepts always cause pleasure prior to any perceptual intuition.',
      'Because Kant denies pleasure plays any role whatsoever in aesthetic judgment.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Section 9 poses the foundational puzzle ("the key to the critique of taste"): If pleasure came first (P1) and then we merely judged "everyone should share this pleasure," that pleasure—arriving prior to cognition—would depend solely on sensory stimulation (private *agreeableness*), incapable of universal validity! Therefore, the *judging* (reflective harmonious free play of imagination and understanding, which alone is universally communicable) must logically/transcendentally ground the pleasure (*Lust*).',
    teachingTakeaway:
      'Kant §9’s structural reversal: not "I feel private pleasure -> then declare it beautiful," but "harmonious cognitive free play -> *is* felt as universally valid pleasure."',
    distractorAnalysis: {
      1: {
        trapName: 'Temporal Social-Chat Trap',
        whyTempting: '"Universal communicability" sounds like talking with friends.',
        refutation: '"Preceding" is *transcendental/logical grounding* inside one’s own judgment, not holding a committee debate first.',
      },
      2: {
        trapName: 'Determinate Concept Error',
        whyTempting: 'Cognition normally runs via concepts.',
        refutation: '§9 specifies *free play* of cognitive powers *without* any determinate concept.',
      },
      3: {
        trapName: 'Stoic/Aesthetic Anesthesia',
        whyTempting: 'Grounding pleasure in cognition sounds bloodless.',
        refutation: 'Kant calls the judgment of taste essentially *aesthetic*, meaning its determining ground is the *feeling of pleasure*—just a pleasure *grounded in* cognitive free play.',
      },
    },
  },
  {
    id: 'aes-q200',
    number: 200,
    tier: 'Expert',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Julian Dodd’s Sonicist Reply to Levinson’s Twin-Composer Argument',
    sourceAnchor: 'Julian Dodd, Works of Music (2007), Ch. 8 vs. Jerrold Levinson (1980)',
    stem: 'How does Julian Dodd’s "timbral sonicism" neutralize Jerrold Levinson’s Twin-Composer / Instrumental-Means counterexamples (such as a synthesizer reproducing identical acoustic waves to a traditional string quartet)?',
    options: [
      'Dodd admits identical sound-waves produced by a synthesizer and a cello belong to totally separate musical works because real causal instruments are essential.',
      'Dodd bans synthesizers from qualifying as musical instruments.',
      'Dodd claims aesthetic properties like "expressively strained" or "virtuosic" depend solely on *timbre* and *apparent* sound-production qualities audible in the acoustic sound-event itself, rather than actual causal history or physical finger-strain.',
      'Dodd argues musical scores determine work identity without any reference to sound.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Levinson argues that Paganini’s *Caprices* wouldn’t be "dazzlingly virtuosic" if identical pitches were effortless computer bleeps—proving real performing instruments are essential to musical work identity. Dodd’s *timbral sonicism* bites back: musical works are pure sound-types *including timbre*, and if a future synthesizer *sounds* completely indistinguishable from strained violin gut-strings (sharing *apparent* effortfulness), pure acoustic listening captures all properly *musical* properties—casting actual causal provenance outside work-identity.',
    teachingTakeaway:
      'Levinson: actual causal instruments determine virtuosity and work identity; Dodd: *audible timbre + apparent effort* suffice inside pure acoustic sonicism.',
    distractorAnalysis: {
      0: {
        trapName: 'Conceding Levinson’s Thesis',
        whyTempting: 'Intuition favors real instruments.',
        refutation: 'That concession *is* Levinson’s anti-sonicist instrumentalism, which Dodd explicitly rejects.',
      },
      1: {
        trapName: 'Instrument Snobbery Fiction',
        whyTempting: 'Classical purists complain about synths.',
        refutation: 'Dodd relies on hypothetical synth-replication precisely as a neutral ontological test.',
      },
      3: {
        trapName: 'Anti-Sonicist Formalism',
        whyTempting: 'Goodman grounded musical work-identity strictly in score compliance.',
        refutation: 'Dodd’s *sonicism* centers sound-events directly rather than reducing music to abstract score syntax.',
      },
    },
  },
  {
    id: 'aes-q201',
    number: 201,
    tier: 'Expert',
    subfield: SF.RASA_GLOBAL,
    topic: 'Abhinavagupta’s Reduction of Bhāvakatva and Bhojakatva into Vyañjanā',
    sourceAnchor: 'Abhinavagupta, Dhvanyāloka-Locana 2.4 & Abhinavabhāratī (on Nāṭyaśāstra 6.31)',
    stem: 'In dismantling Bhaṭṭa Nāyaka’s doctrine of two extra poetic powers (*bhāvakatva* and *bhojakatva*), how does Abhinavagupta assimilate Nāyaka’s *sādhāraṇīkaraṇa* insight back into Ānandavardhana’s *vyañjanā*?',
    options: [
      'He rejects *sādhāraṇīkaraṇa* altogether and restores Lollaṭa’s view that rasa exists only inside the historical king Rāma.',
      'He concedes *bhāvakatva* and *bhojakatva* are wholly independent Vedic grammatical powers.',
      'He denies poetic qualities (*guṇas*) and figures (*alaṅkāras*) assist universalization in any way.',
      'He demonstrates that universalization (*bhāvakatva*) needs no separate linguistic faculty because poetic *guṇas/alaṅkāras* and dramatic conventions automatically suspend private restrictions during *vyañjanā*, while *bhojakatva* is simply the self-luminous savoring (*rasanā*) itself rather than a distinct verbal power.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Abhinavagupta applies philosophical parsimony (*lāghava*) to Bhaṭṭa Nāyaka: he wholeheartedly adopts *sādhāraṇīkaraṇa* (universalization), yet rejects inventing two unattested linguistic faculties (*bhāvakatva* and *bhojakatva*). Poetic excellence (*guṇas*, meters, music, stage conventions) suffices to dissolve ego-boundaries within *vyañjanā*, and "tasting" (*bhukti/bhojakatva*) is simply the conscious event of *rasāsvāda* itself, not a separate semantic power of words.',
    teachingTakeaway:
      'Abhinavagupta keeps Bhaṭṭa Nāyaka’s *universalization* (*sādhāraṇīkaraṇa*) while applying Occam’s razor to eliminate *bhāvakatva* and *bhojakatva* as redundant semantic powers.',
    distractorAnalysis: {
      0: {
        trapName: 'Conflating Nāyaka Critique with Lollaṭa Relapse',
        whyTempting: 'Both Lollaṭa and Abhinavagupta appear in the same commentary section.',
        refutation: 'Abhinavagupta treats Lollaṭa’s *utpatti-vāda* as long-refuted; he embraces Nāyaka’s spectator-centered *sādhāraṇīkaraṇa*.',
      },
      1: {
        trapName: 'Adopting Nāyaka Against Abhinavagupta',
        whyTempting: 'Those two powers are Bhaṭṭa Nāyaka’s famous hallmarks.',
        refutation: 'Abhinavagupta explicitly critiques inventing ungrounded *śabda-śaktis* outside the *dhvani* triad.',
      },
      2: {
        trapName: 'Formal-Device Denial Trap',
        whyTempting: 'Dhvani outranks bare ornament (*alaṅkāra*).',
        refutation: 'Abhinavagupta credits *guṇas*, *alaṅkāras*, and stage music as indispensable aids (*upakāraka*) that effect *sādhāraṇīkaraṇa* without needing a new *śakti*.',
      },
    },
  },
  {
    id: 'aes-q202',
    number: 202,
    tier: 'Expert',
    subfield: SF.RASA_GLOBAL,
    topic: 'Ānandavardhana on Virodhi-Rasa-Samāveśa (Incompatible Rasas)',
    sourceAnchor: 'Ānandavardhana, Dhvanyāloka, Uddyota 3 (Kārikās 3.20–30)',
    stem: 'In Uddyota 3 of the *Dhvanyāloka*, how does Ānandavardhana prevent aesthetic rupture (*rasabhanga*) when naturally antagonistic rasas—such as *śṛṅgāra* (erotic) and *bībhatsa* (disgust), or *vīra* (heroic) and *bhayānaka* (terror)—appear in the same poem?',
    options: [
      'By declaring no single work may ever contain more than one rasa across all acts.',
      'By arranging one rasa strictly as dominant (*aṅgī*) and the incompatible rasa either as subordinate (*aṅga*) attached to a rival/foe or separated by an intervening mediating rasa (e.g., *adbhuta* or *vīra* bridging *śṛṅgāra* and *raudra*).',
      'By shifting incompatible rasas into silent stage footnotes.',
      'By replacing all opposed rasas with *citra-kāvya* puns.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because *bībhatsa* (revulsion) kills *śṛṅgāra* (love) if juxtaposed on the same locus simultaneously, Ānandavardhana formulates strict compositional remedies: (1) assign conflicting rasas to distinct substrata (hero’s valor vs. enemy’s terror); (2) keep one as subordinate *aṅga* feeding the main *aṅgī-rasa*; or (3) interpose a harmonizing buffer rasa (e.g., heroism bridging love and wrath) or shift focus to memory rather than jarring immediacy.',
    teachingTakeaway:
      'Opposite rasas clash only when colliding as equal rivals on one locus; subordination (*aṅgī/aṅga*), split substrata, and bridging rasas turn tension into symphony.',
    distractorAnalysis: {
      0: {
        trapName: 'Strict Mono-Rasa Dogma',
        whyTempting: 'Unity requires one dominant rasa (*aṅgī*).',
        refutation: 'Epic works like the *Mahābhārata* and *Rāmāyaṇa* weave almost every rasa around one supreme *aṅgī-rasa*.',
      },
      2: {
        trapName: 'Paratextual Evasion',
        whyTempting: 'Stage directions isolate elements.',
        refutation: 'Ānandavardhana solves *rasavirodha* internally within poetic architecture.',
      },
      3: {
        trapName: 'Lowering to Citra-Kāvya',
        whyTempting: 'Citra avoids deep rasa tension.',
        refutation: 'Complex epics preserve full *rasa-dhvani* mastery via harmonic subordination rather than retreating to wordplay.',
      },
    },
  },
  {
    id: 'aes-q203',
    number: 203,
    tier: 'Expert',
    subfield: SF.RASA_GLOBAL,
    topic: 'Mammaṭa’s Three-Step Proof That Vyañjanā Cannot Collapse into Lakṣaṇā',
    sourceAnchor: 'Mammaṭa, Kāvyaprakāśa, Ullāsa 2 & 5',
    stem: 'In proving that poetic suggestion (*vyañjanā*) is irreducible to secondary metaphorical indication (*lakṣaṇā*, e.g., "a hamlet on the Ganges"), what decisive structural asymmetry does Mammaṭa demonstrate?',
    options: [
      'Lakṣaṇā requires *no* blockage of literal sense whatsoever.',
      'Lakṣaṇā functions solely in prose mathematics, never in Sanskrit poetry.',
      'Vyañjanā operates without any words or gestures in silent solitude.',
      'Lakṣaṇā is triggered strictly by *mukhyārtha-bādha* (incompatibility of literal sense, like houses sitting in river-water) to yield "bank of the Ganges," whereas the *motive* (*prayojana*: "coolness and sanctity") *cannot* itself be conveyed by lakṣaṇā—since there is no incompatibility blocking "bank" and no infinite regress of lakṣaṇās is tolerable.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Mammaṭa’s master argument: *lakṣaṇā* requires three strict conditions—literal blockage (*mukhyārtha-bādha*), connection to literal sense (*tadyoga*), and convention or motive (*rūḍhi/prayojana*). In "hamlet on the Ganges," *lakṣaṇā* stops once it shifts from water to "riverbank." Yet the whole poetic reason the poet said "on the Ganges" instead of "on the bank"—to evoke *coolness and purity*—lacks literal blockage and lacks a further motive; only *vyañjanā* (suggestion) delivers that *prayojana* without vicious infinite regress.',
    teachingTakeaway:
      'Lakṣaṇā explains why "on the Ganges" shifts to "riverbank"; Mammaṭa proves only *vyañjanā* delivers *coolness & sanctity* without infinite regress.',
    distractorAnalysis: {
      0: {
        trapName: 'Dropping Mukhyārtha-bādha',
        whyTempting: 'Vyañjanā really does operate *without* literal blockage.',
        refutation: 'Literal blockage (*mukhyārtha-bādha*) is the defining first condition of *lakṣaṇā*, absent in *abhidhā-mūlā vyañjanā*.',
      },
      1: {
        trapName: 'Medium Exclusion',
        whyTempting: 'Mammaṭa cites common colloquial idioms.',
        refutation: 'Both prose and high *kāvya* abound in *lakṣaṇā* (metaphor/metonymy).',
      },
      2: {
        trapName: 'Anti-Verbal Distortion',
        whyTempting: 'Suggestion feels wordless.',
        refutation: 'Mammaṭa defends *śabda-niṣṭha* and *artha-niṣṭha* *vyañjanā* explicitly as a semantic power anchored in utterance and context.',
      },
    },
  },
  {
    id: 'aes-q204',
    number: 204,
    tier: 'Expert',
    subfield: SF.RASA_GLOBAL,
    topic: 'Rājaśekhara on Kārayitrī vs. Bhāvayitrī Pratibhā',
    sourceAnchor: 'Rājaśekhara, Kāvyamīmāṃsā, Ch. 4',
    stem: 'How does the tenth-century theorist Rājaśekhara bifurcate poetic genius (*pratibhā*) in *Kāvyamīmāṃsā* Chapter 4 to explain why brilliant connoisseurs and brilliant poets need not be identical individuals?',
    options: [
      'He divides *pratibhā* into grammatical memory and phonetic breath.',
      'He distinguishes *kārayitrī pratibhā* (productive creative imagination generating poems in the poet) from *bhāvayitrī pratibhā* (receptive, discerning imagination in the connoisseur that brings the poet’s vision to fruition).',
      'He limits *pratibhā* strictly to stage carpenters and costume tailors.',
      'He argues *pratibhā* is purely mechanical rule-following memorized from lexicons.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rājaśekhara’s landmark Chapter 4 distinction recognizes that literary vitality is co-created: *kārayitrī pratibhā* empowers the poet (natural, acquired, or mantra-aided) to conjure expressive forms, whereas *bhāvayitrī pratibhā* equips the true critic (*bhāvaka/sahṛdaya*) to discern, nourish, and realize the poem’s subtle intention—without which even a master’s verse withers unappreciated.',
    teachingTakeaway:
      'Poetic genius (*kārayitrī*) creates the world; receptive genius (*bhāvayitrī*) keeps that creation alive in discernment.',
    distractorAnalysis: {
      0: {
        trapName: 'Vyutpatti Confusion',
        whyTempting: 'Rājaśekhara discusses erudition (*vyutpatti*) alongside genius.',
        refutation: 'Erudition (*vyutpatti*) and practice (*abhyāsa*) complement *pratibhā*, whereas *kārayitrī/bhāvayitrī* split creative vs. appreciative genius.',
      },
      2: {
        trapName: 'Craft Reduction',
        whyTempting: 'Dramaturgy includes backstage artisans.',
        refutation: '*Kāvyamīmāṃsā* explicitly theorizes poetic and critical imagination.',
      },
      3: {
        trapName: 'Rule-Following Trap',
        whyTempting: 'Sanskrit treatises catalog dozens of rules.',
        refutation: '*Pratibhā* is spontaneous creative flash, explicitly contrasted with learned lexical memorization.',
      },
    },
  },
  {
    id: 'aes-q205',
    number: 205,
    tier: 'Expert',
    subfield: SF.RASA_GLOBAL,
    topic: 'Kuntaka’s Prabandha-Vakratā vs. Narrow Tropes',
    sourceAnchor: 'Kuntaka, Vakroktijīvita, Unmeṣa 4',
    stem: 'What elevated structural principle does Kuntaka analyze at the summit of his six-fold typology under *prabandha-vakratā* (whole-composition obliquity) in Unmeṣa 4 of *Vakroktijīvita*?',
    options: [
      'Inserting meaningless puns into every single line ending.',
      'Replacing all narrative plots with disconnected dictionary definitions.',
      'Restricting poetry exclusively to single-stanza epigrams (*muktaka*) without plot.',
      'Artfully transforming an entire inherited epic or myth (e.g., altering the emotional dominant, inventing turning-point episodes, or unifying episodes toward a culminating *rasa* and poetic vision, as Kālidāsa reworks the *Mahābhārata* story in *Abhijñānaśākuntalam*).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Far from confining *vakrokti* to micro-level wordplay, Kuntaka’s sixth and highest level (*prabandha-vakratā*) accounts for architectural invention across whole plays and epics: shifting a familiar myth’s central *rasa*, inventing Durvāsas’s curse-ring device to transform Duṣyanta’s forgetfulness from crude infidelity into tragic fate, or culminating a work in noble human insight.',
    teachingTakeaway:
      'Kuntaka’s *vakrokti* scales smoothly from phoneme music (*varṇa-vinyāsa-vakratā*) all the way up to mythic plot re-architecture (*prabandha-vakratā*).',
    distractorAnalysis: {
      0: {
        trapName: 'Micro-Trope Reduction',
        whyTempting: 'Pun/quibble (*śabda-vakrokti*) was Bhāmaha’s and older critics’ narrow sense of vakrokti.',
        refutation: 'Kuntaka explicitly expands *vakrokti* across six macro-structural layers culminating in whole-composition design.',
      },
      1: {
        trapName: 'Anti-Narrative Myth',
        whyTempting: '"Obliquity" sounds fragmentary.',
        refutation: '*Prabandha* specifically means unified sustained composition/plot.',
      },
      2: {
        trapName: 'Muktaka Trap',
        whyTempting: 'Sanskrit anthologies treasure isolated *muktakas*.',
        refutation: 'Whole-plot transformation (*prabandha-vakratā*) stands diametrically above single-stanza *muktaka* artistry in Unmeṣa 4.',
      },
    },
  },
  {
    id: 'aes-q206',
    number: 206,
    tier: 'Expert',
    subfield: SF.RASA_GLOBAL,
    topic: 'Wang Guowei’s Jingjie: Youwo zhi Jing vs. Wuwo zhi Jing',
    sourceAnchor: 'Wang Guowei, Renjian Cihua (Poetic Remarks in the Human World, 1908), §§1–7',
    stem: 'Synthesizing classical Chinese *ci* poetics with Schopenhauer and Kant, how does Wang Guowei distinguish "the realm with self" (*youwo zhi jing*) from "the selfless realm" (*wuwo zhi jing*)?',
    options: [
      'The realm with self reflects purely arrogant political propaganda, while the selfless realm removes all natural scenery.',
      'In *youwo zhi jing*, personal feeling colors external objects ("with tear-filled eyes I ask the flowers, yet flowers stay silent"); in *wuwo zhi jing* ("plucking chrysanthemums beneath the eastern hedge, calmly gazing at Southern Mountain"), ego dissolves peacefully into effortless contemplation of objects as they are.',
      'Both realms prohibit depicting human emotions altogether.',
      'Wang Guowei ranks *youwo* strictly inferior because Schopenhauer forbade all emotional poetry.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Opening *Renjian Cihua* with *jingjie* (resonant poetic world), Wang Guowei pairs two great ideals: in *youwo zhi jing*, turbulent longing projects human pathos onto nature (moving from desire/motion into stillness, akin to the *Sublime* / *zhuangmei*); in *wuwo zhi jing*, tranquil contemplation mirrors things effortlessly without ego-turbulence (moving from stillness into contemplation, akin to Schopenhauerian will-less *Beautiful* / *youmei*). Both achieve supreme poetic truth.',
    teachingTakeaway:
      'Wang Guowei’s synthesis: *youwo* (emotion coloring nature) and *wuwo* (selfless stillness mirroring nature) correspond respectively to sublime passion and tranquil beauty.',
    distractorAnalysis: {
      0: {
        trapName: 'Political/Anti-Nature Distortion',
        whyTempting: 'Wang wrote during late-Qing political turmoil.',
        refutation: 'Both *youwo* and *wuwo* describe lyrical-natural resonance (flowers, chrysanthemums, clouds), never partisan slogans.',
      },
      2: {
        trapName: 'Anti-Affective Misreading',
        whyTempting: '"Selfless" sounds emotionless.',
        refutation: 'Even *wuwo zhi jing* breathes serene poetic feeling (*Tao Yuanming*’s calm delight), while *youwo* thrives on piercing pathos.',
      },
      3: {
        trapName: 'Inverting Wang’s Equality Thesis',
        whyTempting: 'Schopenhauer prized will-lessness above ego-desire.',
        refutation: 'Wang deliberately preserves *both* realms as distinct peaks of Chinese poetry (e.g., Ouyang Xiu/Qin Guan vs. Tao Yuanming/Wei Yingwu), warning only against forced artificiality.',
      },
    },
  },
  {
    id: 'aes-q207',
    number: 207,
    tier: 'Expert',
    subfield: SF.RASA_GLOBAL,
    topic: 'Abhinavagupta’s Subsumption of Bhakti Under Śāntarasa',
    sourceAnchor: 'Abhinavagupta, Abhinavabhāratī (on Nāṭyaśāstra Ch. 6) vs. Rūpa Gosvāmī (1541)',
    stem: 'Before Rūpa Gosvāmī elevated *bhaktirasa* to independent primacy, why did Abhinavagupta decline to count devotional love of God (*bhakti*) as a separate tenth rasa?',
    options: [
      'Because Abhinavagupta was a strict materialist atheist who rejected all devotion.',
      'Because Bharata forbade mentioning divine names in Sanskrit drama.',
      'Because Abhinavagupta held that genuine selfless surrender and meditative love of the Supreme (*īśvarapraṇidhāna / bhakti*) serve as means or culminating facets of *tattvajñāna* and *śama*, thus falling naturally under *śāntarasa* (or *dharmavīra*) without adding a redundant tenth sthāyibhāva.',
      'Because Abhinavagupta classified religious devotion solely under comic *hāsya-rasa*.',
    ],
    correctIndex: 2,
    correctExplanation:
      'A devout Kashmir Śaiva mystic himself, Abhinavagupta hardly dismissed *bhakti*! Rather, in *Abhinavabhāratī*, he argues *bhakti* (and *prīti/sneha*) can be analyzed either as supportive auxiliaries (*vyabhicārī/upāya*) leading to *śāntarasa*’s liberation-quietude or subsumed within *vīra/śānta*—keeping Bharata’s finite *sthāyibhāva* taxonomy tight until later Gauḍīya Vaiṣṇava aesthetics reversed the subsumption.',
    teachingTakeaway:
      'Abhinavagupta folds *bhakti* quietly into *śānta* as an avenue to stillness; Rūpa Gosvāmī later flips the pyramid to make *bhakti* encompass *śānta*.',
    distractorAnalysis: {
      0: {
        trapName: 'Atheist Anachronism',
        whyTempting: 'Subordinating *bhakti* looks secular.',
        refutation: 'Abhinavagupta was one of India’s greatest Śaiva devotional philosophers and Tantric masters (*Tantrāloka*).',
      },
      1: {
        trapName: 'Historical Error',
        whyTempting: 'Confusion over dramatic rules.',
        refutation: 'Sanskrit drama opens traditionally with *nāndī* prayers invoking deities.',
      },
      3: {
        trapName: 'Absurd Classification',
        whyTempting: 'Tests knowledge of the nine canonical rasas.',
        refutation: 'Comic *hāsya* has nothing to do with *bhakti*; Abhinavagupta links *bhakti* specifically to *śānta* and *prīti*.',
      },
    },
  },
  {
    id: 'aes-q208',
    number: 208,
    tier: 'Expert',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Plato’s Timaeus & Laws: Cosmic Harmonia and Choral Cure',
    sourceAnchor: 'Plato, Timaeus 47c–e; Laws II (653c–673a)',
    stem: 'How do Plato’s late dialogues *Timaeus* and *Laws* Book II complicate a flat "Plato hated music and art" reading derived solely from *Republic* X?',
    options: [
      'They retract *Republic* X by welcoming tragic poets to invent false scandalous myths freely.',
      'They argue visual painting is superior to mathematics.',
      'They declare rhythm and music completely useless for civic character.',
      'They ground rhythm and *harmonia* cosmically as divine gifts allowing mortal souls’ disordered motions to re-attune to the World-Soul’s rational orbits (*Timaeus* 47d), making joyful festival *choreia* lifelong ethical medicine (*Laws* II).',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Timaeus* 47c–e, hearing and musical *harmonia* are not frivolous ear-candy—the Muses bestowed *harmonia* specifically because its mathematical motions are *akin to the revolutions of our own soul*, acting as an ally to restore inner order! Similarly, *Laws* II anchors civic education in three age-graded choruses where divine festival dance-song (*choreia*) permanently tunes pleasure to virtue.',
    teachingTakeaway:
      'Late Plato is not anti-musical: *Timaeus* and *Laws* anchor *harmonia* and choral dance in cosmic rationality and lifelong soul-therapy.',
    distractorAnalysis: {
      0: {
        trapName: 'Permissive Relapse',
        whyTempting: 'Late Plato softens toward choral festivals.',
        refutation: '*Laws* II & VII actually tighten state artistic supervision—even invoking Egyptian stylized stability—rather than permitting lawless tragic innovation.',
      },
      1: {
        trapName: 'Inverting Platonism',
        whyTempting: 'Draws on visual *Timaeus* geometry.',
        refutation: 'Mathematics/intelligible proportion remains higher than empirical craft throughout Plato.',
      },
      2: {
        trapName: 'Republic X Overgeneralization',
        whyTempting: 'Students extrapolate *Republic* X everywhere.',
        refutation: '*Timaeus* 47d explicitly praises *harmonia* as an indispensable philosophical corrective for disordered souls.',
      },
    },
  },
  {
    id: 'aes-q209',
    number: 209,
    tier: 'Expert',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Aristotle’s Poetics Ch. 14 Ranking of Tragic Pathos',
    sourceAnchor: 'Aristotle, Poetics, Ch. 14 (1453b–1454a)',
    stem: 'In Chapter 14 of the *Poetics*, how does Aristotle rank the four possible structures of tragic kin-harm (*pathos*) involving knowledge and action?',
    options: [
      'Worst: acting in ignorance and realizing afterward; Best: knowing the kin identity, intending to kill, and abruptly aborting at the last second.',
      'Worst: knowing the victim’s identity, intending the deed, and failing to execute it (shocking/repulsive without tragic *pathos*); Highest-ranked in Ch. 14: being *about to act in deadly ignorance* and recognizing kin just in time to prevent the irreversible horror (e.g., *Iphigenia in Tauris*), closely rivaled by acting in ignorance and discovering afterward (*Oedipus*).',
      'Aristotle insists kinfolk must never harm or threaten one another in tragedy.',
      'Aristotle rates accidental slapstick injury among strangers highest of all.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Poetics Ch. 14 constructs a precise 2×2 matrix (acting vs. not-acting × knowing vs. ignorant): (4th/worst) knowingly intending kin-murder then inexplicably stopping (*Haemon* in *Antigone*—repulsive without tragic suffering); (3rd) knowingly committing it (*Medea*—still good, though Ch. 14 prefers ignorance); (2nd) acting in ignorance and discovering afterward (*Oedipus*); (1st in Ch. 14) about to slay kin in ignorance and discovering just in time (*Cresphontes*, *Iphigenia*), combining intense pity/fear without hideous pollution! (Scholarly tension with Ch. 13’s unhappy-ending preference is famous.)',
    teachingTakeaway:
      'Poetics 14’s matrix isolates *ignorance + near-miss recognition* as supreme *pathos* without revolting pollution—explaining why knowing-yet-aborting ranks dead last.',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Order Reversal',
        whyTempting: 'Knowing-then-aborting sounds happy and humane.',
        refutation: 'Aristotle explicitly calls knowing-and-not-acting (*Antigone*’s Haemon scene) the *worst*—shocking (*miaron*) yet devoid of actual tragic *pathos*.',
      },
      2: {
        trapName: 'Stranger-Conflict Myth',
        whyTempting: 'Violence among enemies feels normal.',
        refutation: 'Ch. 14 explicitly states enemy-kills-enemy arouses little pity; supreme tragedy arises inside *philia* (kin/family bonds).',
      },
      3: {
        trapName: 'Comedy Confusion',
        whyTempting: 'Aristotle discusses painless deformity in Ch. 5.',
        refutation: 'Painless mishap defines *comedy*, never tragic *pathos*.',
      },
    },
  },
  {
    id: 'aes-q210',
    number: 210,
    tier: 'Expert',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Longinus on Poetic vs. Rhetorical Phantasia (Visualization)',
    sourceAnchor: 'Longinus, On the Sublime, Ch. 15',
    stem: 'In Chapter 15 of *On the Sublime*, how does Longinus distinguish *poetic* visualization (*phantasia*) from *oratorical/rhetorical* visualization?',
    options: [
      'Poetic *phantasia* aims exclusively at dry factual courtroom verification.',
      'Rhetorical *phantasia* invents winged monsters while poetry forbids metaphor.',
      'Longinus bans *phantasia* entirely from both prose and verse.',
      'Oratorical *phantasia* aims at *vivid factual clarity* (*enargeia*) to persuade judges calmly with probability, whereas poetic *phantasia* aims at *shocking astonishment* (*ekplēxis*)—transporting spectators into mythic wonder beyond literal truth (like Orestes seeing the Furies).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Longinus defines *phantasia* generally as vivid mental imaging that makes the speaker seem to behold what they describe and set it before listeners’ eyes. Yet in Ch. 15 he draws a crisp boundary: poetry enjoys mythical license whose goal is *ekplēxis* (astonishment/transport, e.g., Euripides’s Orestes crying out at unseen Furies), whereas courtroom/assembly oratory must stick to *enargeia* (vivid factual persuasiveness)—forgetting which turns an orator into a ludicrous fabulist.',
    teachingTakeaway:
      'Same faculty (*phantasia*), contrasting targets: Oratory seeks persuasive clarity (*enargeia*); Sublime Poetry seeks transport and awe (*ekplēxis*).',
    distractorAnalysis: {
      0: {
        trapName: 'Genre Inversion',
        whyTempting: 'Uses Longinus’s exact terms.',
        refutation: 'Factual clarity (*enargeia*) belongs to forensic/rhetorical *phantasia*, not sublime poetry.',
      },
      1: {
        trapName: 'Role Swap',
        whyTempting: 'Crosses rhetorical and poetic boundaries.',
        refutation: 'Longinus specifically warns *orators* against poetic fabling and *poets* against flat forensic dryness.',
      },
      2: {
        trapName: 'Iconoclastic Misreading',
        whyTempting: 'Plato distrusted *phantasma*.',
        refutation: 'Longinus dedicates Ch. 15 enthusiastically to *phantasia* as a prime engine of *hypsos*.',
      },
    },
  },
  {
    id: 'aes-q211',
    number: 211,
    tier: 'Expert',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Hegel on Ancient Substantial Tragedy vs. Modern Subjective Tragedy',
    sourceAnchor: 'G. W. F. Hegel, Lectures on Aesthetics, Part III (Dramatic Poetry)',
    stem: 'How does Hegel contrast ancient Greek tragedy (Sophocles) with modern romantic tragedy (Shakespeare’s *Hamlet* or *Macbeth*) regarding the locus of tragic conflict?',
    options: [
      'Modern tragedy abandons individual human characters to stage purely abstract geometrical shapes.',
      'Ancient Greeks wrote exclusively comedic satyr plays without serious conflict.',
      'Ancient heroes directly embody objective, *universal ethical powers* (family, polis, oath), whereas modern tragedy shifts gravity into *subjective inner personality*—indecisive reflection, idiosyncratic passion, and contingent external circumstance.',
      'Shakespearean heroes are completely devoid of inward reflection or personal motive.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Hegel’s *Aesthetics*, classical Attic heroes like Antigone or Orestes identify wholly with substantial ethical powers; modern romantic tragedy deepens inwardness: Hamlet agonizes inside reflective doubt, and Macbeth wrestles with subjective ambition rather than defending an objective civic institution—making modern tragic catastrophe arise out of subjective character colliding with contingent worlds.',
    teachingTakeaway:
      'Hegel’s historical shift in tragedy: Sophoclean collision of objective *ethical powers* -> Shakespearean drama of *subjective inward character*.',
    distractorAnalysis: {
      0: {
        trapName: 'Abstract Formalist Distortion',
        whyTempting: 'Modernism explored abstraction.',
        refutation: 'Hegel’s prime "modern" exemplar is Shakespearean human character drama, not abstract geometry.',
      },
      1: {
        trapName: 'Historical Error',
        whyTempting: 'Satyr plays accompanied tragic trilogies.',
        refutation: 'Greek tragic festivals culminated in profound ethical conflict.',
      },
      3: {
        trapName: 'Reversing Modern Inwardness',
        whyTempting: 'Antigone acts with decisive outward resolve.',
        refutation: 'Inward self-reflection (*Hamlet*’s soliloquies) is Hegel’s exact marker of *modern* romantic tragedy.',
      },
    },
  },
  {
    id: 'aes-q212',
    number: 212,
    tier: 'Expert',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Nietzsche on the Tragic Chorus & Principium Individuationis',
    sourceAnchor: 'Friedrich Nietzsche, The Birth of Tragedy (1872), §§1–8',
    stem: 'Why does Nietzsche insist in *The Birth of Tragedy* that Greek tragedy originated out of the Dionysian satyr chorus rather than out of democratic civic politics or mere spectator empathy?',
    options: [
      'Because the chorus served purely as an impartial parliamentary committee judging actors’ legal speeches.',
      'Because the ecstatic chorus shatters the Apollonian *principium individuationis* (illusion of separate ego boundaries), immersing spectators in the Primal Unity (*Ur-Eine*) so that the heroic stage vision appears as the chorus’s shared Apollonian dream-projection.',
      'Because satyrs invented realistic architectural stage scenery.',
      'Because the chorus aimed to eliminate music and dance from theater.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rejecting Schlegel’s reading of the chorus as the "ideal spectator" and civic-political readings, Nietzsche follows Schiller’s hint of a "living wall" sealing tragedy off from mundane reality: singing as ecstatic Dionysian satyrs, citizens surrender individual ego (*principium individuationis*) and *project* the Apollonian suffering god/hero upon the stage.',
    teachingTakeaway:
      'For Nietzsche, the tragic chorus isn’t a civic commentator sitting outside the play—it is the Dionysian vortex *generating* the Apollonian hero-vision.',
    distractorAnalysis: {
      0: {
        trapName: 'Schlegel’s "Ideal Spectator" Foil',
        whyTempting: 'Schlegel and modern critics link the chorus to civic reflection.',
        refutation: 'Nietzsche dedicates §7 explicitly to *attacking* Schlegel’s "ideal spectator" and democratic-counselor interpretations.',
      },
      2: {
        trapName: 'Scenographic Literalism',
        whyTempting: 'Vitruvius discussed satyric stage backdrops.',
        refutation: 'Nietzsche’s satyr chorus is existential-musical rapture shattering ego boundaries, not painted scenery.',
      },
      3: {
        trapName: 'Socratic-Euripidean Inversion',
        whyTempting: 'Later drama shrank choral song.',
        refutation: 'Nietzsche accuses Euripides and Socrates of *murdering* tragedy precisely by sidelining the musical chorus.',
      },
    },
  },
  {
    id: 'aes-q213',
    number: 213,
    tier: 'Expert',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Walter Benjamin on Attic Tragedy vs. Baroque Trauerspiel',
    sourceAnchor: 'Walter Benjamin, The Origin of German Tragic Drama (Trauerspiel, 1928)',
    stem: 'In *The Origin of German Tragic Drama*, how does Walter Benjamin distinguish classical Attic *Tragödie* from the 17th-century German Baroque *Trauerspiel* (mourning play)?',
    options: [
      'Attic tragedy centers on happy courtly weddings, while Baroque mourning plays abolish allegory.',
      'Both forms are completely identical manifestations of timeless Aristotelian *hamartia*.',
      'Benjamin classifies *Trauerspiel* solely as lighthearted puppet farce.',
      'Attic tragedy is grounded in *myth*, where the defiant hero’s noble *silence* outstrips decaying Olympian law, whereas Baroque *Trauerspiel* is grounded in *fallen creaturely history*, staging sovereign tyranny/martyrdom through melancholy *allegory* and ruins.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Criticizing Nietzsche and classical philology for muddling *Trauerspiel* into bad Aristotelian tragedy, Benjamin constructs a structural opposition: ancient *Tragödie* pits the hero against mythic fate (culminating in speechless heroic transcendence above mythic gods); Lutheran/Counter-Reformation Baroque *Trauerspiel* lacks mythic redemption—stuck in decaying immanent history, sovereigns succumb to melancholy among skulls and *allegorical* fragments.',
    teachingTakeaway:
      'Benjamin’s split: Tragedy = *mythic* sacrifice & heroic silence; Baroque *Trauerspiel* = *historical* creaturely ruin, sovereign intrigue, and *allegory*.',
    distractorAnalysis: {
      0: {
        trapName: 'Reversing Allegory',
        whyTempting: 'Baroque drama feels ornate.',
        refutation: 'Section III of Benjamin’s book is the modern philosophical locus classicus for *allegory* vs. Romantic *symbol* inside *Trauerspiel*.',
      },
      1: {
        trapName: 'Aristotelian Leveling',
        whyTempting: 'Tradition lumped all sad dramas under Aristotle.',
        refutation: 'Benjamin’s entire Habilitation thesis explodes the conflation of *Trauerspiel* with Greek tragedy.',
      },
      2: {
        trapName: 'Trivializing Trauerspiel',
        whyTempting: '"Spiel" translates as "play."',
        refutation: '*Trauerspiel* ("mourning play") confronts tyrannical violence, theological despair, and mortality.',
      },
    },
  },
  {
    id: 'aes-q214',
    number: 214,
    tier: 'Expert',
    subfield: SF.MIMESIS_TRAGEDY,
    topic: 'Martha Nussbaum on Tragedy and Moral Luck (Tychē)',
    sourceAnchor: 'Martha Nussbaum, The Fragility of Goodness (1986), Ch. 2–3 & Ch. 13',
    stem: 'Why does Martha Nussbaum argue in *The Fragility of Goodness* that Greek tragedy (such as Aeschylus’s *Agamemnon* and Euripides’s *Hecuba*) conveys a deep ethical truth Platonic rationalism tried to suppress?',
    options: [
      'Because tragedies prove human virtue is wholly immune to external misfortune and political betrayal.',
      'Because tragedy vividly dramatizes genuine *moral luck* (*tychē*) and non-harmonizable *tragic dilemmas*—showing that even good character (*ēthos*) remains vulnerable to catastrophe, conflicting duties, and moral corrosion when fortune collapses.',
      'Because tragic playwrights demanded complete abandonment of civic empathy.',
      'Because Nussbaum endorses Plato’s expulsion of tragedians from the ideal city.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Reading Aristotle’s *Poetics* alongside *Nicomachean Ethics*, Nussbaum shows that Platonic-Stoic dreams of *autarkeia* (invulnerable rational self-sufficiency) try to insulate goodness from fortune (*tychē*). Aeschylus’s Agamemnon trapped between two horrific curses, or Hecuba corrupted by unbearable bereavement, reveal that ethical goodness itself is fragile and exposed to contingent luck—requiring compassionate tragic *pity* rather than cold detachment.',
    teachingTakeaway:
      'Nussbaum’s moral defense of tragedy: *tychē* (luck) can confront virtuous agents with dirtied hands and unhealable loss—refuting Stoic-Platonic invulnerability.',
    distractorAnalysis: {
      0: {
        trapName: 'Adopting Stoic Invulnerability',
        whyTempting: 'Socrates claimed a good man cannot be harmed.',
        refutation: 'Nussbaum specifically pits Aristotelian-tragic *fragility* against Socratic-Stoic self-sufficiency.',
      },
      2: {
        trapName: 'Anti-Compassion Distortion',
        whyTempting: 'Stoics cooled down pity.',
        refutation: 'Nussbaum champions Aristotelian *eleos* (compassionate recognition of shared vulnerability).',
      },
      3: {
        trapName: 'Pro-Censorship Swap',
        whyTempting: 'Plato looms large in her early chapters.',
        refutation: 'Nussbaum’s sympathy rests squarely with Aristotle and Attic tragedy *against* Plato’s Middle-period rationalism.',
      },
    },
  },
  {
    id: 'aes-q215',
    number: 215,
    tier: 'Expert',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Kant §16: How Concepts Modify Adherent Beauty Internally',
    sourceAnchor: 'Immanuel Kant, Critique of the Power of Judgment, §16',
    stem: 'In §16 of the Third Critique, why does Kant remark that swirling *tā moko* spiral tattoos would look freely beautiful on an abstract surface yet seem objectionable on a human face—or why must a church’s ornamentation respect its sacred function?',
    options: [
      'Because human faces and churches are utterly incapable of any visual beauty whatsoever.',
      'Because all geometric spirals are universally ugly according to Kant.',
      'Because adherent beauty (*pulchritudo adhaerens*) simply adds two separate feelings together without one ever limiting the other.',
      'Because in *adherent beauty*, a background *concept of what the object ought to be* (rational perfection/human moral dignity or liturgical solemnity) internally *restricts* which free formal variations may coherently please us—requiring harmony between aesthetic play and rational purpose.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Kant’s §16 puzzles commentators: does adherent beauty merely sum a pure formal judgment + a separate perfection verdict, or does the concept *limit and reshape* formal play? Kant’s vivid examples (a playful summerhouse ornament looks frivolous on a church; decorative flourishes clash with human face-dignity) demonstrate an *internal constraint*: once a concept of an object’s end enters, form cannot violate that end without discordant aesthetic failure.',
    teachingTakeaway:
      'In Kant’s *adherent beauty*, purpose doesn’t sit harmlessly beside form; it sets normative boundaries on which visual flourishes fit the object.',
    distractorAnalysis: {
      0: {
        trapName: 'Beauty Exclusion Error',
        whyTempting: 'Only free beauty is "pure."',
        refutation: 'Kant explicitly praises humans, horses, and buildings as capable of rich *adherent* beauty.',
      },
      1: {
        trapName: 'Formalist Misreading',
        whyTempting: 'Critiquing facial spirals looks anti-spiral.',
        refutation: 'Kant praises spirals and *foliage on wallpaper* freely in the exact same paragraph—only objecting when placed over human facial dignity!',
      },
      2: {
        trapName: 'Crude Additive Interpretation',
        whyTempting: 'Some commentators propose an additive view.',
        refutation: 'The church/tattoo examples specifically expose why pure additive models fail: the perfection-concept *disqualifies* otherwise pretty flourishes.',
      },
    },
  },
  {
    id: 'aes-q216',
    number: 216,
    tier: 'Expert',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Kant §26: Apprehension vs. Comprehension in the Mathematical Sublime',
    sourceAnchor: 'Immanuel Kant, Critique of the Power of Judgment, §26',
    stem: 'What precise cognitive mechanism breaks down inside the imagination in Kant’s §26 account of the Mathematical Sublime (e.g., gazing at St. Peter’s Basilica or an immense mountain range)?',
    options: [
      'Logical arithmetic (*1, 2, 3...*) crashes immediately because human beings cannot count beyond ten.',
      'While sequential *apprehension* (*Auffassung*) can keep marching onward infinitely unit by unit, aesthetic *comprehension* (*Zusammenfassung*—gathering all partial impressions simultaneously into one intuitive whole) hits a strict threshold and collapses back into bewilderment, revealing Reason’s demand for absolute totality.',
      'The human eye loses all color vision when objects exceed fifty meters.',
      'Reason completely fails to frame the idea of infinity, leaving imagination victorious.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In §26, Kant isolates two imaginative operations: *apprehension* (running step-by-step from base to summit) proceeds effortlessly forever, whereas *comprehension* (holding earlier visual stages together simultaneously with new ones in one single intuition) hits a ceiling—the earlier partial views fade as the eye climbs! That painful collapse of *comprehension* awakens respect for *Reason*, which effortlessly thinks infinite totality as one Idea.',
    teachingTakeaway:
      'Mathematical Sublime hinge (§26): *Apprehension* climbs endlessly; simultaneous *Comprehension* (*Zusammenfassung*) snaps—proving Reason outscales Imagination.',
    distractorAnalysis: {
      0: {
        trapName: 'Arithmetic Collapse Error',
        whyTempting: 'Kant calls it the *Mathematical* Sublime.',
        refutation: 'Kant explicitly contrasts logical/mathematical *counting* (which scales endlessly via numbers) against *aesthetic* intuitive *comprehension*, which breaks down.',
      },
      2: {
        trapName: 'Physiological Optometry Trap',
        whyTempting: 'Distance blurs eyesight empirically.',
        refutation: 'Kant’s breakdown concerns *aesthetic synthesis of intuition*, not optical acuity.',
      },
      3: {
        trapName: 'Faculty Reversal',
        whyTempting: 'Uses the exact two faculties.',
        refutation: '*Imagination* fails to intuit totality, while *Reason* triumphs by demanding totality as an absolute Idea.',
      },
    },
  },
  {
    id: 'aes-q217',
    number: 217,
    tier: 'Expert',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Kant §§30–38: Why Only Free Natural Beauty Receives a Direct Deduction',
    sourceAnchor: 'Immanuel Kant, Critique of the Power of Judgment, §§30–38',
    stem: 'Why does Kant insist in §30 that *natural beauty*—unlike the natural Sublime—urgently requires a transcendental "Deduction" of its universal validity, and why can §38 deliver that Deduction smoothly for *free* beauty?',
    options: [
      'Because Kant forgot to write sections about nature in the Third Critique.',
      'Because the Sublime requires strict mathematical proof, whereas beauty is purely arbitrary.',
      'Because the Sublime reveals no outer purposeful *form* in nature (its ground lies already inside our own rational *mind* via "mere exposition"), whereas *beauty* appears to attribute subjective purposiveness to *external natural forms*—justified in §38 because taste relies solely on the *universal subjective conditions of judgment itself* shared by all cognizers.',
      'Because fine art paintings have zero relation to imagination and understanding.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Section 30 asks why the Sublime needs no separate Deduction beyond its "Exposition": since the Sublime concerns *formless* nature and directly reveals our *own mind’s* supersensible vocation, its subjective ground is already transparent. *Beauty*, however, attributes purposeful form to external objects without a concept! Section 38 deduces taste’s universality in one tight move: since pure taste rests solely on the *formal subjective condition of judgment in general* (harmony of imagination and understanding necessary for any human cognition), we may rightly demand that same harmony from everyone.',
    teachingTakeaway:
      'Sublime needs no Deduction (already manifestly about *mind*); Free Beauty gets §38’s Deduction because it exploits the minimal *subjective conditions of any human cognition*.',
    distractorAnalysis: {
      0: {
        trapName: 'Textual Ignorance',
        whyTempting: 'Later Hegelian aesthetics minimized nature.',
        refutation: 'Kant’s Third Critique centers *natural* beauty explicitly throughout §§1–42.',
      },
      1: {
        trapName: 'Proof/Arbitrary Swap',
        whyTempting: '"Deduction" sounds like proof.',
        refutation: 'Transcendental *Deduction* justifies normative *legitimacy* (*quid juris*), not rule-bound aesthetic proof.',
      },
      3: {
        trapName: 'Art-Cognition Denial',
        whyTempting: 'Deduction uses *pure* natural beauty as cleanest exemplar.',
        refutation: 'Fine art still engages imagination and understanding, just entangled with genius’s aesthetic ideas and concepts.',
      },
    },
  },
  {
    id: 'aes-q218',
    number: 218,
    tier: 'Expert',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Hume’s "Of Tragedy": The Conversion Hypothesis vs. Fontenelle',
    sourceAnchor: 'David Hume, "Of Tragedy" (1757)',
    stem: 'In "Of Tragedy," why does David Hume criticize Fontenelle’s theory that tragic pleasure is merely *weakened grief* softened by awareness of theatrical unreality—and what "conversion" mechanism replaces it?',
    options: [
      'Hume insists tragedy evokes only cold boredom.',
      'Hume argues audiences literally hallucinate every stage death as real.',
      'Hume agrees wholly with Fontenelle that weakening pain explains tragic delight completely.',
      'Hume points out real terrifying reports (like Cicero’s vivid *Verres* courtroom speeches) also delight without fiction; thus *passionate eloquence* does not merely dilute grief—it *captures and converts* the raw turbulent energy of sorrow/terror into an intensified, unified surge of aesthetic delight.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Reviewing Du Bos (escape from boredom) and Fontenelle (weakened pain turns sweet), Hume raises a sharp objection: weakening a real horror slightly still hurts! Moreover, real tragic history or courtroom oratory moves us vividly without fictional illusion. Hume’s "conversion" principle holds that when two passions arise together, the *dominant* artistic passion (delight in poetic genius, eloquence, rhythm) absorbs the subordinate melancholy passion and converts its sheer arousal-momentum into heightened aesthetic exhilaration—unless unmitigated gore overwhelms beauty and breaks conversion.',
    teachingTakeaway:
      'Hume’s Conversion Principle: eloquence doesn’t merely numb grief; it hijacks grief’s emotional horsepower to supercharge aesthetic delight.',
    distractorAnalysis: {
      0: {
        trapName: 'Du Bos Inversion',
        whyTempting: 'Du Bos argued *boredom* drives people to tragedy.',
        refutation: 'Hume critiques Du Bos’s *boredom* account as incomplete without artistic conversion.',
      },
      1: {
        trapName: 'Illusionist Relapse',
        whyTempting: 'Fontenelle relied on knowing it’s an illusion.',
        refutation: 'Hume’s counterexample of Cicero’s *real* prosecution of Verres proves theatrical fiction isn’t even necessary for eloquence-conversion.',
      },
      2: {
        trapName: 'Collapsing Hume into Fontenelle',
        whyTempting: 'Hume summarizes Fontenelle sympathetically first.',
        refutation: 'Hume explicitly pivots away from Fontenelle because *weakened* horror alone fails to explain intense tragic rapture.',
      },
    },
  },
  {
    id: 'aes-q219',
    number: 219,
    tier: 'Expert',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Hutcheson’s Internal Sense vs. Hume’s Projective Sentiment',
    sourceAnchor: 'Francis Hutcheson, Inquiry (1725) vs. David Hume, "Of the Standard of Taste" (1757) & Enquiry Concerning the Principles of Morals App. 1',
    stem: 'What philosophical shift separates Francis Hutcheson’s early empiricism from David Hume’s mature account regarding where beauty ontologically resides?',
    options: [
      'Hutcheson asserts beauty is a pure objective Euclidean number independent of human minds, while Hume makes beauty a priori rationalist truth.',
      'Hutcheson treats beauty as a Lockean-style *inner sensation/idea* reliably excited in normal minds by objective ratios (*uniformity amidst variety*), whereas Hume radicalizes empiricism into *sentiment projection* ("beauty is no quality in things themselves: it exists merely in the mind which contemplates them"), rescuing objectivity normatively through qualified *true judges*.',
      'Both philosophers claim beauty is a physical particle emitted by canvas paint.',
      'Hume defends innate Cartesian ideas of beauty, while Hutcheson rejects senses.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Writing under Lockean secondary-quality modeling, Hutcheson still spoke of "uniformity amidst variety" as an objective structural trigger mapped reliably onto our divinely implanted "internal sense." Hume’s famous sceptical-naturalist sentence ("beauty is no quality in things themselves") deepens the split between factual geometry (Circle!) and affective *sentiment*—leaving no physical essence of beauty in the object, only natural psychological dispositions disciplined intersubjectively by *true judges*.',
    teachingTakeaway:
      'Hutcheson = objective *uniformity-amidst-variety* triggering a uniform internal sense; Hume = projective *sentiment* stabilized socially by *true judges*.',
    distractorAnalysis: {
      0: {
        trapName: 'Rationalist Misattribution',
        whyTempting: 'Hutcheson relies on geometric examples.',
        refutation: 'Hutcheson is famously an empiricist *sentimentalist* (idea of beauty is felt passively by an internal sense), and Hume is the arch-empiricist anti-rationalist.',
      },
      2: {
        trapName: 'Materialist Parody',
        whyTempting: 'Secondary-quality analogies involve perception.',
        refutation: 'Both reject naive primary-quality materialism about beauty.',
      },
      3: {
        trapName: 'Cartesian Inversion',
        whyTempting: 'Hutcheson called the internal sense "natural."',
        refutation: 'Both Scottish thinkers explicitly opposed Cartesian rationalist innate ideas in favor of Lockean/empiricist experience.',
      },
    },
  },
  {
    id: 'aes-q220',
    number: 220,
    tier: 'Expert',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Schopenhauer: Aesthetic Cognition Outside the Principle of Sufficient Reason',
    sourceAnchor: 'Arthur Schopenhauer, The World as Will and Representation, Vol. I §§30–34',
    stem: 'In Schopenhauer’s epistemology, how does aesthetic contemplation achieve genuine knowledge of timeless *Platonic Ideas* while ordinary science and practical life stay blind to them?',
    options: [
      'Science relies purely on mystical trance while art calculates differential equations.',
      'Aesthetic contemplation maximizes selfish desire to sharpen Darwinian survival.',
      'Schopenhauer rejects Platonic Ideas completely as superstitious relics.',
      'Ordinary practical and scientific cognition stays bound by the *Principle of Sufficient Reason* (asking *where, when, why, for what use* relative to the Will), whereas aesthetic contemplation *breaks free of the Principle of Sufficient Reason*, holding a single object purely in its timeless *what* as a pure Will-less subject of knowing.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Book III of *The World as Will and Representation*, Schopenhauer contrasts *ratio/science* (which tracks endless causal, spatial, temporal, and motivational relations under the fourfold *Principle of Sufficient Reason*, always serving the Will) with *genius/aesthetic contemplation*, which asks *not* "why/how useful?" but gazes purely at *what* stands before it—dissolving individual space-time-interest so subject and timeless Platonic Idea become mirror-correlates.',
    teachingTakeaway:
      'Science chases endless *why/when/where* links under the Principle of Sufficient Reason; Schopenhauerian art halts the clock to gaze at the timeless *what* (the Idea).',
    distractorAnalysis: {
      0: {
        trapName: 'Inverting Science and Art',
        whyTempting: 'Swaps their exact methods.',
        refutation: 'For Schopenhauer, *science* tracks relational causal/mathematical laws while *art* achieves intuitive release from relational chains.',
      },
      1: {
        trapName: 'Will-Maximizing Error',
        whyTempting: 'Hunger sharpens animal perception.',
        refutation: 'Will-driven perception narrows vision strictly to utility, blinding us to timeless Ideas.',
      },
      2: {
        trapName: 'Platonism Denial',
        whyTempting: 'Schopenhauer critiques Kantian metaphysics elsewhere.',
        refutation: 'Schopenhauer explicitly integrates *Platonic Ideas* (as immediate adequate objectifications of the Will) at the very heart of Book III!',
      },
    },
  },
  {
    id: 'aes-q221',
    number: 221,
    tier: 'Expert',
    subfield: SF.TASTE_SUBLIME,
    topic: 'Theodor Adorno on Repressed Natural Beauty',
    sourceAnchor: 'Theodor W. Adorno, Aesthetic Theory (1970), "Natural Beauty"',
    stem: 'Why does Theodor Adorno accuse post-Hegelian aesthetics of repressing "natural beauty" (*Naturschönes*), and what paradoxical role does natural beauty play in *Aesthetic Theory*?',
    options: [
      'Adorno agrees with Hegel that natural scenery is lifelessly inferior to human artworks and should be ignored.',
      'Adorno reduces natural beauty to postcard tourist souvenirs celebrating idyllic rural nationalism.',
      'Adorno argues post-Kantian idealism repressed natural beauty out of human domination-pride ("Spirit respects only what Spirit itself made"); genuine natural beauty resists conceptual mastery like an unreadable script—making authentic modernist art an *imitation of natural beauty’s eloquent silence* rather than a copy of objects.',
      'Adorno believes only ecological textbooks count as aesthetic experience.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Reversing Hegel’s notorious dismissal of natural beauty in favor of Spirit-made art, Adorno diagnoses that dismissal as bourgeois subjectivity’s imperialist allergy to anything it didn’t manufacture! Yet Adorno doesn’t collapse into kitschy nature-worship (which turns nature into a consumer commodity): ungraspable natural beauty flashes a non-identical promise ("*more*" than mere existence), and great art imitates not nature’s scenery, but *natural beauty’s elusive non-conceptual speechlessness*.',
    teachingTakeaway:
      'Adorno rescues natural beauty from Hegel *and* from postcard kitsch: great art doesn’t copy landscapes—it mimics natural beauty’s *eloquent resistance to domination*.',
    distractorAnalysis: {
      0: {
        trapName: 'Conflating Adorno with Hegel',
        whyTempting: 'Adorno is deeply Hegelian.',
        refutation: 'On natural beauty, Adorno explicitly *attacks* Hegel and Schelling for erasing *Naturschönes* in favor of hubristic Spirit.',
      },
      1: {
        trapName: 'Blood-and-Soil Kitsch Trap',
        whyTempting: 'Romanticizing nature became reactionary ideology.',
        refutation: 'Adorno explicitly warns against nostalgic nature-kitsch and tourism ("cultured landscapes"), keeping natural beauty strictly negative and elusive.',
      },
      3: {
        trapName: 'Carlson Cognitivist Anachronism',
        whyTempting: 'Environmental aesthetics uses science.',
        refutation: 'Adorno’s *Naturschönes* resists scientific classification just as much as commercial kitsch.',
      },
    },
  },
  {
    id: 'aes-q222',
    number: 222,
    tier: 'Expert',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Clive Bell’s "Metaphysical Hypothesis" Behind Significant Form',
    sourceAnchor: 'Clive Bell, Art (1914), Part II ("Art and Life" / Metaphysical Hypothesis)',
    stem: 'Though famous solely as a formalist, what surprising "Metaphysical Hypothesis" does Clive Bell propose in Part II of *Art* to explain *why* pure significant form moves us so deeply?',
    options: [
      'Significant form merely reminds viewers nostalgically of comfortable living-room furniture.',
      'Pure forms carry secret evolutionary survival advantage for catching prey.',
      'Bell asserts significant form has zero metaphysical or emotional depth whatsoever.',
      'Significant form stirs profound aesthetic emotion because pure formal arrangements reveal the *artist’s ecstatic glimpse of "ultimate reality"* ("the thing in itself") shining through stripped-down pure appearances rather than everyday practical objects.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Often dropped from introductory excerpts, Bell’s "Metaphysical Hypothesis" speculates that Cézanne or ancient Chinese potters move us to rapturous ecstasy because when everyday utility-labels drop away, artists perceive things *as ends in themselves*—manifesting "ultimate reality" through pure formal relations, which explains why aesthetic emotion resembles religious mysticism!',
    teachingTakeaway:
      'Bell wasn’t a dry geometrician: beneath "Significant Form" lies a proto-mystical *Metaphysical Hypothesis* linking pure form to ultimate reality.',
    distractorAnalysis: {
      0: {
        trapName: 'Domestic Comfort Trivialization',
        whyTempting: 'Bloomsbury included interior design (Omega Workshops).',
        refutation: 'Bell compares aesthetic rapture to *religious ecstasy*, worlds apart from cozy furniture.',
      },
      1: {
        trapName: 'Evolutionary Adaptation Trap',
        whyTempting: 'Modern bio-aesthetics uses Darwin.',
        refutation: 'Bell explicitly opposes utilitarian evolutionary explanations of pure art.',
      },
      2: {
        trapName: 'Positivist Reduction of Bell',
        whyTempting: 'Intro textbooks print only Ch. 1 of *Art*.',
        refutation: 'Part II explicitly argues aesthetic emotion is a bridge to metaphysical reality.',
      },
    },
  },
  {
    id: 'aes-q223',
    number: 223,
    tier: 'Expert',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Zangwill: Aesthetic Supervenience vs. Response-Dependence',
    sourceAnchor: 'Nick Zangwill, The Metaphysics of Beauty (2001), Ch. 10–11',
    stem: 'Why does Nick Zangwill reject "response-dependent" theories of aesthetic properties (defining "beautiful" as "disposed to please ideal judges") even while embracing mind-independent *supervenience*?',
    options: [
      'Because he insists beauty is completely random and unrelated to physical form.',
      'Because response-dependence gets the *explanatory direction* backward: ideal judges feel pleasure *because* the work genuinely possesses mind-independent aesthetic properties grounded in non-aesthetic structure—not vice versa (making aesthetic realism prior to response).',
      'Because Zangwill thinks human judges never feel pleasure before artworks.',
      'Because response-dependence reduces beauty strictly to statistical sales figures.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Echoing Plato’s *Euthyphro* dilemma applied to aesthetics, Zangwill asks: "Is a painting delicate because ideal judges delight in seeing it as delicate, or do ideal judges delight in it *because* it is delicate?" Defending robust *aesthetic realism*, Zangwill argues aesthetic properties supervene on physical structure independently of viewer dispositions, serving as the *causal-rational explanation* for ideal critics’ responses rather than being constituted by them.',
    teachingTakeaway:
      'Zangwill’s aesthetic *Euthyphro*: ideal judges respond rightly *because* the work’s form genuinely realizes beauty; beauty isn’t constituted by their vote.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Supervenience Mistake',
        whyTempting: 'Critiquing response-dependence sounds subjectivist.',
        refutation: 'Zangwill is a staunch realist championing strict *supervenience* on physical structure.',
      },
      2: {
        trapName: 'Pleasure-Denial Trap',
        whyTempting: 'Realism separates property from response.',
        refutation: 'Zangwill agrees pleasure tracks beauty reliably; he disputes only *constitutive metaphysical priority*.',
      },
      3: {
        trapName: 'Market-Poll Strawman',
        whyTempting: 'Empirical popularity measures taste poorly.',
        refutation: 'Sophisticated dispositionalists invoke *idealized* Humean judges, yet Zangwill rejects even idealized response-dependence.',
      },
    },
  },
  {
    id: 'aes-q224',
    number: 224,
    tier: 'Expert',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Monroe Beardsley’s Five Criteria for Aesthetic Experience',
    sourceAnchor: 'Monroe Beardsley, "Aesthetic Experience" (1982)',
    stem: 'To rescue "aesthetic experience" against George Dickie’s skepticism without clinging to mysterious psychic distance, which five experiential criteria did late Monroe Beardsley propose (treating *object-directedness* plus at least three of the other four as sufficient)?',
    options: [
      'High monetary value, museum lighting, famous signatures, silent rooms, and academic lectures.',
      'Biographical gossip, moral indignation, political rage, physical fatigue, and nostalgia.',
      'Only pure sensory silence devoid of cognition or affect.',
      '*Object-directedness* (attention anchored in perceptual/formal qualities), *felt freedom* (release from practical strain), *detached affect* (moving emotion without personal peril), *active discovery* (imaginative pattern-making), and *wholeness* (sense of integrated personal fulfillment).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Responding directly to Dickie’s 1964–1974 assault on "attitude" and "unity of experience," Beardsley’s 1982 essay drops problematic talk of unified phenomenal "feeling-tone" and specifies a cluster profile: *object-directedness* is necessary, alongside at least three of *felt freedom, detached affect, active discovery*, and *wholeness*—marking an experience as distinctly *aesthetic* rather than practical or merely cognitive.',
    teachingTakeaway:
      'Beardsley’s 1982 cluster rescues aesthetic experience empirically: *object-directedness* + (*felt freedom, detached affect, active discovery, wholeness*).',
    distractorAnalysis: {
      0: {
        trapName: 'Institutional Context Substitution',
        whyTempting: 'Museums and fame belong to Dickie/Danto.',
        refutation: 'Beardsley’s criteria describe internal *phenomenological-cognitive character* of an experience, applicable anywhere.',
      },
      1: {
        trapName: 'Heteronomous/Aesthetic-Noise List',
        whyTempting: 'Viewers feel mixed reactions.',
        refutation: 'Beardsley explicitly characterizes aesthetic affect as *detached* from personal practical panic and extraneous gossip.',
      },
      2: {
        trapName: 'Mystical Blankness Trap',
        whyTempting: 'Detachment sounds passive.',
        refutation: 'Beardsley’s fourth criterion is *active discovery*—alert cognitive pattern synthesis.',
      },
    },
  },
  {
    id: 'aes-q225',
    number: 225,
    tier: 'Expert',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Arthur Danto on Style ("The Man Himself") vs. Manner & Rhetoric',
    sourceAnchor: 'Arthur Danto, The Transfiguration of the Commonplace (1981), Ch. 7 ("Metaphor, Expression, and Style")',
    stem: 'In the closing chapter of *The Transfiguration of the Commonplace*, how does Arthur Danto distinguish genuine artistic *style* (Buffon’s "style is the man himself") from learned artistic *manner* or conscious *rhetoric*?',
    options: [
      'Style is any fashionable graphic filter copied from a popular textbook.',
      'Style is the *immediate, unselfconscious manifestation* of the artist’s own way of seeing/representing the world (like effortless handwriting or physiognomy—which you *cannot* fake for yourself from outside), whereas *manner* is an adoptable external formula.',
      'Style exists strictly in clothing design, never in painting or prose.',
      'Rhetoric belongs purely to painting, while style belongs strictly to legal contracts.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Danto constructs an insightful asymmetry: a painter can adopt a *manner* deliberately (painting *like* Rembrandt or using Cubist facets as a tool), yet true *style* is *how* Rembrandt sees without standing outside his own eyes—transparent to contemporaries only retrospectively once history isolates his way of seeing as distinct! Copying Rembrandt’s "style" gives you Rembrandt’s *manner*, not your own genuine style.',
    teachingTakeaway:
      'Danto’s Ch. 7 distinction: *manner* can be put on like a coat; true *style* is the un-imitable physiognomy of the artist’s own world-representation.',
    distractorAnalysis: {
      0: {
        trapName: 'Conflating Style with Manner',
        whyTempting: 'Both look identical on surface canvas.',
        refutation: 'Adoptable textbook formulas are specifically Danto’s definition of *manner*, contrasted against unselfconscious *style*.',
      },
      2: {
        trapName: 'Fashion Literalism',
        whyTempting: 'Colloquial "style" means fashion.',
        refutation: 'Danto analyzes Rembrandt, Van Gogh, and literary *ekphrasis* via "the style is the man."',
      },
      3: {
        trapName: 'Category Scramble',
        whyTempting: 'Danto pairs rhetoric with style in Ch. 7.',
        refutation: 'Rhetoric (persuading an audience to adopt an attitude via metaphor/enthymeme) applies across poetry and visual art alike.',
      },
    },
  },
  {
    id: 'aes-q226',
    number: 226,
    tier: 'Expert',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Levinson on "Negative Emotional Rewards" in Sad Music',
    sourceAnchor: 'Jerrold Levinson, "Music and Negative Emotion" (1982)',
    stem: 'Rejecting the view that sad music never genuinely saddens attentive listeners, how does Jerrold Levinson explain why audiences actively seek out "sad-making" instrumental works like Barber’s *Adagio for Strings*?',
    options: [
      'Listeners suffer purely sadistic self-harm impulses with zero positive benefit.',
      'Listeners mistake sad music for cheerful dance melodies.',
      'Music cannot arouse any emotional contagion whatsoever.',
      'Experiencing music-induced sadness *detached from real-life personal loss* yields eight distinct rewards: *apprehending expression, emotional resolution/catharsis, savoring feeling safely, self-understanding, expressive potency, emotional communion with an imagined persona*, and *control*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Contra pure cognitivists (Kivy, who argue sad music merely *looks* sad without making normal listeners sad), Levinson accepts that empathic immersion with the music’s persona *can* induce genuine, albeit objectless, felt sadness—and inventories eight non-paradoxical rewards (emotional communion, savoring pure feeling without real-world dread, self-knowledge, expressive mastery) why we treasure that bittersweet experience.',
    teachingTakeaway:
      'Kivy solves sad music by saying listeners aren’t saddened; Levinson grants empathetic sadness and catalogs its *objectless communion and resolution rewards*.',
    distractorAnalysis: {
      0: {
        trapName: 'Masochism Caricature',
        whyTempting: 'Seeking painful art looks paradoxical.',
        refutation: 'Levinson shows real rewards of safe emotional communion and savoring make seeking sad music completely rational.',
      },
      1: {
        trapName: 'Auditory Confusion Myth',
        whyTempting: 'Major/minor cues differ subtly across cultures.',
        refutation: 'Barber’s *Adagio* is unmistakably mournful; its sorrowful quality is precisely why listeners seek it.',
      },
      2: {
        trapName: 'Extreme Kivy Cognitivism',
        whyTempting: 'Kivy famously denied music makes people literally sad ("emotivism").',
        refutation: 'Levinson wrote "Music and Negative Emotion" specifically to preserve listener emotional *arousal* alongside formal rewards.',
      },
    },
  },
  {
    id: 'aes-q227',
    number: 227,
    tier: 'Expert',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Richard Wollheim’s Trompe-l’Oeil Counterexample to Twofoldness',
    sourceAnchor: 'Richard Wollheim, Painting as an Art (1987), Ch. 2',
    stem: 'What counterintuitive consequence follows from Richard Wollheim’s *twofoldness* criterion when applied to radical *trompe-l’oeil* illusion paintings (like painted ceiling clouds that completely fool viewers into seeing open sky)?',
    options: [
      'Trompe-l’oeil represents the highest triumph of genuine pictorial art.',
      'Twofoldness demands viewers stand ten miles away so canvas texture disappears.',
      'Strict *trompe-l’oeil* momentarily *fails* to be pictorial representation (*seeing-in*) precisely insofar as it suppresses awareness of the marked flat surface—collapsing genuine twofold depiction into visual hallucination or mere real-object mistaking.',
      'Wollheim defines *trompe-l’oeil* as purely abstract non-figurative art.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Where Gombrich treated complete illusion (*trompe-l’oeil*) as the limit-ideal of realistic representation, Wollheim turns the tables: pictorial *representation* requires simultaneous awareness of *what is depicted* AND *the marked flat pigment surface* (twofoldness). While fooled by a *trompe-l’oeil* fly on a frame, you don’t *see a fly in paint*—you mistakenly think there *is* a real fly, disqualifying the illusion moment from authentic pictorial representation until the trick is spotted!',
    teachingTakeaway:
      'For Wollheim, fooling the eye completely (*trompe-l’oeil*) destroys pictorial *twofoldness*—reducing art from "seeing-in" to mere optical mistake.',
    distractorAnalysis: {
      0: {
        trapName: 'Gombrich/Classical Vasari Trap',
        whyTempting: 'Zeuxis’s grapes fooling birds is a classic trope.',
        refutation: 'Wollheim explicitly disqualifies Zeuxis-style total illusion from genuine twofold pictorial representation.',
      },
      1: {
        trapName: 'Distance-Collapse Error',
        whyTempting: 'Impressionism blends up-close brushwork from afar.',
        refutation: 'Even at proper viewing distance, Impressionist or Titian paintings maintain awareness of canvas marks alongside depth.',
      },
      3: {
        trapName: 'Abstract-Art Confusion',
        whyTempting: 'Abstract works lack depicted objects.',
        refutation: '*Trompe-l’oeil* is hyper-figurative illusion; paradoxically both pure abstraction (no object) and pure *trompe-l’oeil* (no visible surface) drop out of twofoldness from opposite sides!',
      },
    },
  },
  {
    id: 'aes-q228',
    number: 228,
    tier: 'Expert',
    subfield: SF.FORM_EXPRESSION,
    topic: 'Kendall Walton: Style Categories Shaping Expressive Properties',
    sourceAnchor: 'Kendall Walton, "Categories of Art" (1970)',
    stem: 'In Kendall Walton’s *Guernicas* thought experiment, why does a physically indistinguishable copy of Picasso’s *Guernica*—imagined within a society whose standard art category is bas-relief *guernicas* of varying protrusion depths—cease to appear violent, jagged, and anguished?',
    options: [
      'Because inhabitants of that society possess defective human color vision.',
      'Because the physical paint molecules change hue outside Paris.',
      'Because Picasso personally forbade foreigners from viewing Cubist paintings.',
      'Because flat surfaces are *standard* in painting (making jagged shapes expressive/variable) yet *contra-standard* or *flat-extremum* in relief *guernicas*—making Picasso’s flat canvas look *cold, stark, static, or lifelessly smoothed down* relative to 3D relief expectations.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Walton’s masterstroke against pure formalist empiricism: two visually/tactually identical objects have *opposite* aesthetic properties ("violent/explosive" vs. "cold/bland/stiff") purely because of which features sit as *standard* vs. *variable* in their rightful perceptual category! In painting, flatness is standard so dynamic shapes scream off the surface; in a 3D *guernicas* tradition of towering reliefs, *Guernica*’s 0-inch flatness dominates as stark stillness.',
    teachingTakeaway:
      'Same physical canvas, opposite aesthetic verdict: flatness vanishes as standard in *painting*, yet freezes the work as stark/rigid in 3D *guernicas*.',
    distractorAnalysis: {
      0: {
        trapName: 'Physiological Vision Error',
        whyTempting: 'Explains differing experiences crudely.',
        refutation: 'Both societies share identical eyes and brains; only their internalized *perceptual art-categories* differ.',
      },
      1: {
        trapName: 'Material Drift Fiction',
        whyTempting: 'Assumes aesthetic change requires physical change.',
        refutation: 'Walton’s thought experiment holds physical properties 100% identical to refute non-contextual supervenience.',
      },
      2: {
        trapName: 'Institutional Ban Myth',
        whyTempting: 'Uses Picasso’s real politics.',
        refutation: 'The puzzle is perceptual-stylistic categorization, not exhibition politics.',
      },
    },
  },
  {
    id: 'aes-q229',
    number: 229,
    tier: 'Expert',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Goodman & Elgin vs. Borges’s Pierre Menard on Literary Identity',
    sourceAnchor: 'Nelson Goodman & Catherine Z. Elgin, Reconceptions in Philosophy (1988), Ch. 3',
    stem: 'In Borges’s story *"Pierre Menard, Author of the Quixote,"* Menard independently produces word-for-word identical Spanish chapters to Cervantes’s *Don Quixote* in 1939. Why does this create a crisp clash between Arthur Danto and Nelson Goodman/Catherine Elgin?',
    options: [
      'Danto insists Menard’s text and Cervantes’s text are identical works, while Goodman claims neither counts as literature.',
      'Goodman & Elgin hold strict allographic *textual syntactic identity* (every exact spelling-copy *is* an instance of the same text-work, though *interpretations* of that text differ across history), whereas Danto treats Cervantes’s *Quixote* and Menard’s *Quixote* as *two distinct artworks* because their historical meanings diverge.',
      'Goodman rejects allographic notation in literature altogether.',
      'Both agree Menard plagiarized Cervantes illegally in Madrid.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Borges’s *Pierre Menard* is an exact test-tube experiment for allographic vs. contextual ontology! For Goodman & Elgin (*Reconceptions*), literary works are strictly *textual* allographic characters: any letter-for-letter replica *is* the same *text* (*Don Quixote*), even if Menard’s 20th-century *interpretation* renders its archaic prose ironically dazzling compared to Cervantes’s natural 17th-century idiom. Danto counters that because *meaning/aboutness* is constitutive of an *artwork*, Cervantes and Menard authored *two distinct artworks* sharing one text!',
    teachingTakeaway:
      'Same exact Spanish words (*Don Quixote*): Goodman & Elgin say *one* allographic text with *two interpretations*; Danto says *two distinct artworks*.',
    distractorAnalysis: {
      0: {
        trapName: 'Position Reversal',
        whyTempting: 'Swaps Danto and Goodman accurately.',
        refutation: '*Danto* insists Menard and Cervantes created *two distinct artworks*; *Goodman/Elgin* insist they produced instances of *one text*.',
      },
      2: {
        trapName: 'Autographic Misclassification',
        whyTempting: 'Contextual uniqueness looks autographic.',
        refutation: 'Goodman treats literature as paradigmatically *allographic* via finite alphabetic characters.',
      },
      3: {
        trapName: 'Missing Borges’s Premise',
        whyTempting: 'Copying identical words looks like plagiarism.',
        refutation: 'Borges’s premise explicitly stipulates Menard *did not copy* Cervantes—he recreated the lines independently from within 20th-century thought.',
      },
    },
  },
  {
    id: 'aes-q230',
    number: 230,
    tier: 'Expert',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Levinson’s Historical Context Objection Against Pure Sonicism',
    sourceAnchor: 'Jerrold Levinson, "What a Musical Work Is" (1980), Argument from Aesthetic Properties',
    stem: 'Apart from instrumentation, what second argument does Jerrold Levinson deploy against pure Sonicism (the view that two identically sounding compositions by composers in different eras are the *same* musical work)?',
    options: [
      'A purely historical score can never be performed twice in the same century.',
      'Modern concert halls possess worse acoustics than 18th-century palaces.',
      'Pure sound types have no pitch or rhythm at all.',
      'A sound-structure written by Carl Stamitz in 1755 (having *startlingly visionary/protomodern* dissonance) and an acoustically identical sound-structure written by Arnold Schoenberg in 1925 (sounding *conservatively nostalgic* after atonalism) possess *incompatible aesthetic properties*—so by Leibniz’s Law they cannot be the same work.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Applying Leibniz’s Law (Indiscernibility of Identicals): if X and Y differ in genuine aesthetic/artistic properties ("revolutionary/bizarre" in 1755 vs. "regressive/derivative" in 1925; or Bartók-influenced in 1940 vs. impossible-to-be-Bartók-influenced in 1800), then X ≠ Y even if their acoustic sound-type is 100% identical—proving composer identity and musico-historical context are essential to work identity.',
    teachingTakeaway:
      'Levinson’s Leibniz-Law knockout: identical notes written in 1755 ("radical") vs. 1925 ("tame cliché") carry incompatible artistic properties, refuting ahistorical sonicism.',
    distractorAnalysis: {
      0: {
        trapName: 'Performance-Repeatability Error',
        whyTempting: 'Ontology discusses repeatability.',
        refutation: 'Levinson affirms repeatable performances of *one* historically anchored work across centuries.',
      },
      1: {
        trapName: 'Acoustic Engineering Irrelevance',
        whyTempting: 'Room resonance alters sound.',
        refutation: 'Levinson’s thought experiment holds physical acoustics constant to isolate musico-historical context.',
      },
      2: {
        trapName: 'Caricaturing Sonicism',
        whyTempting: 'Abstract types feel quiet.',
        refutation: 'Sonicism explicitly defines works via pitch, rhythm, and timbre sound-structures.',
      },
    },
  },
  {
    id: 'aes-q231',
    number: 231,
    tier: 'Expert',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Amie Thomasson on Statues, Lumps, and Causal Overdetermination',
    sourceAnchor: 'Amie L. Thomasson, Ordinary Objects (2007), Ch. 1–2',
    stem: 'How does Amie Thomasson defend the coexistence of a bronze *statue* and the *lump of bronze* constituting it against the "causal exclusion" objection ("both cannot sit in the same spot causing the scale to read 500 kg without absurd double-counting")?',
    options: [
      'By arguing the statue and the lump are *co-located artifacts/objects sharing physical micro-constituents* rather than independent physical forces—so they no more compete causally than a single brick competes with its constituent clay molecules to break a window.',
      'By denying the physical lump of bronze weighs anything at all.',
      'By collapsing the statue into pure illusion so only bare electrons exist.',
      'By arguing bronze statues float effortlessly above physical scales.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Defending common-sense ontology of artworks against eliminativists (like Merricks or van Inwagen), Thomasson shows the "causal overdetermination" paradox commits a category error: the statue doesn’t add an *extra independent push* atop its bronze particles; it is constituted *by* those very physical parts, while carrying distinct *persistence and modal conditions* fixed by art-practice conventions (squashing destroys the statue while preserving the lump).',
    teachingTakeaway:
      'Thomasson’s constitution defense: statue and bronze lump don’t compete causally like two separate rocks; one *constitutes* the other with distinct modal/survival rules.',
    distractorAnalysis: {
      1: {
        trapName: 'Weight-Denial Absurdity',
        whyTempting: 'Attempts to avoid double-counting mass.',
        refutation: 'Both statue and lump share the *exact same* 500 kg mass without adding up to 1000 kg.',
      },
      2: {
        trapName: 'Eliminativist Capitulation',
        whyTempting: 'Merricks and van Inwagen really did eliminate statues!',
        refutation: 'Thomasson’s *Ordinary Objects* is explicitly built to *defeat* eliminativism and uphold genuine statue existence.',
      },
      3: {
        trapName: 'Magical Anti-Gravity',
        whyTempting: 'Satirizes abstract ontology.',
        refutation: 'Statues are concrete material artifacts governed completely by physical gravity.',
      },
    },
  },
  {
    id: 'aes-q232',
    number: 232,
    tier: 'Expert',
    subfield: SF.ONTOLOGY_INST,
    topic: 'George Dickie’s Defense of "Benign Circularity" in The Art Circle',
    sourceAnchor: 'George Dickie, The Art Circle (1984), Ch. 5',
    stem: 'When critics charged his revised 1984 Institutional Definition of Art ("an artist creates an artifact to present to an artworld public") with blatant logical circularity, how did George Dickie respond?',
    options: [
      'He apologized and withdrew his entire institutional theory in despair.',
      'He hid the circularity behind obscure Latin translations of Kant.',
      'He declared all logical circles mathematically invalid and switched to aesthetic hedonism.',
      'He openly embraced the circularity as *non-vicious and illuminating*: because institutional art concepts ("artist," "work," "artworld public," "artworld system") are mutually interdependent *inflected concepts*, tracing their whole circle accurately maps cultural reality rather than failing like a trivial tautology.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Unlike an empty tautology ("art is art"), Dickie’s five interlocking definitions map the real *social structure* of mutually defined roles: you cannot understand what a baseball *pitcher* is without *batter, umpire,* and *baseball*! Similarly, Dickie claims cultural institutions form an irreducible *circle* of mutually dependent roles—making his "inflected" circularity *informative and true to reality* rather than vicious.',
    teachingTakeaway:
      'Dickie’s bold counter-move in *The Art Circle*: just like "pawn/chessboard/checkmate," cultural roles define each other—so a *wide explanatory circle* illuminates rather than cheats.',
    distractorAnalysis: {
      0: {
        trapName: 'Imagined Retraction',
        whyTempting: 'Circular definitions normally force retreats.',
        refutation: 'Dickie proudly named his 1984 book *The Art Circle* precisely to own and defend circularity.',
      },
      1: {
        trapName: 'Obfuscation Myth',
        whyTempting: 'Thick prose hides flaws.',
        refutation: 'Dickie writes in famously plain, candid analytical English announcing his circularity up front.',
      },
      2: {
        trapName: 'Hedonist Conversion',
        whyTempting: 'Beardsley championed aesthetic experience.',
        refutation: 'Dickie remained a staunch anti-aesthetic-attitude institutionalist throughout his career.',
      },
    },
  },
  {
    id: 'aes-q233',
    number: 233,
    tier: 'Expert',
    subfield: SF.ONTOLOGY_INST,
    topic: 'David Davies: Art as Performance vs. Product-Focus',
    sourceAnchor: 'David Davies, Art as Performance (2004)',
    stem: 'What radical shift in aesthetic ontology does David Davies argue for under his "Performance Theory" of art—extending beyond even Gregory Currie’s Action-Type theory?',
    options: [
      'Only live stage theatre and concerts count as artworks; paintings are non-artistic tools.',
      'Every artwork (including a painting by Turner or novel by Joyce) is an *individual generative performance*—the dated *token event* wherein the artist manipulates a vehicular medium to articulate artistic content—rather than either an eternal action-type or the finished canvas product alone.',
      'Artworks are identical to audience applause after performances.',
      'Physical brushstrokes and artistic techniques play zero role in identifying an artwork.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Invoking his "Pragmatic Constraint" (art ontology must match legitimate critical practice, e.g., praising *how* Pollock dripped paint or Van Gogh worked wet-on-wet), Davies argues that critics judge the artist’s *generative achievement*—so the artwork itself is the *particular historical performance/event* of specifying a focus of appreciation via a medium, rather than an abstract repeatable *type* (Currie) or the inert leftover *object* (*focus of appreciation*).',
    teachingTakeaway:
      'Currie says an artwork is a repeatable *action-type*; David Davies says an artwork is the *singular historical generative performance* producing the focus-artifact.',
    distractorAnalysis: {
      0: {
        trapName: 'Stage-Performance Narrowing',
        whyTempting: '"Art as Performance" sounds like excluding painting.',
        refutation: 'Davies explicitly applies *performance ontology* across painting, sculpture, literature, and conceptual art.',
      },
      2: {
        trapName: 'Reception-Over-Creation Swap',
        whyTempting: 'Performance needs audiences.',
        refutation: 'Davies focuses on the *artist’s generative performance*, not audience applause.',
      },
      3: {
        trapName: 'Vehicular Medium Erasure',
        whyTempting: 'Idealists ignored the medium.',
        refutation: 'Manipulation of the *vehicular medium* (paint, clay, words) is constitutively central to Davies’s generative performance.',
      },
    },
  },
  {
    id: 'aes-q234',
    number: 234,
    tier: 'Expert',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Dominic McIver Lopes on Photography’s Artistic Control',
    sourceAnchor: 'Dominic McIver Lopes, "The Aesthetics of Photographic Transparency" (2003) & Four Arts of Photography (2016)',
    stem: 'How does Dominic McIver Lopes refute Roger Scruton’s claim that photography’s causal mechanism renders an ideal photograph incapable of intentional artistic representation?',
    options: [
      'By conceding photographs can never be artworks unless heavily airbrushed by hand with oil paint.',
      'By rejecting Kendall Walton’s transparency thesis as totally false.',
      'By insisting cameras literally possess conscious minds of their own.',
      'By showing *causal belief-independence* (tracking the scene directly) coexists with rich *mind-dependent photographic agency*—choosing lens, focal plane, shutter speed, lighting, and decisive timing to embody expressive visual thought *within* genuine transparent seeing.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Bridging Walton’s transparency and artistic aesthetics, Lopes argues Scruton falsely assumed causal transparency excludes intentional artistic control! A master photographer intentionally shapes depth-of-field, grain, framing, exposure, and timing so the viewer sees the subject *through* an intentionally curated formal perspective—delivering aesthetic interest *both* in the photographed object and in how the photographer renders it visible.',
    teachingTakeaway:
      'Lopes dissolves Scruton’s dichotomy: transparent optical causality doesn’t erase intentional artistic framing—it enables *seeing through an artist’s curated lens*.',
    distractorAnalysis: {
      0: {
        trapName: 'Conceding Scruton’s Painting Rule',
        whyTempting: 'Scruton claimed only painter-like manipulation grants art status.',
        refutation: 'Lopes explicitly defends *straight, un-airbrushed photography* as full-fledged artistic expression.',
      },
      1: {
        trapName: 'Anti-Transparency Misreading',
        whyTempting: 'Critics often attack Walton to defend photographic art.',
        refutation: 'Lopes accepts *both* photographic transparency (seeing through photos) *and* photographic artistry simultaneously!',
      },
      2: {
        trapName: 'Machine Animism',
        whyTempting: 'Mentions non-human photographic tracking.',
        refutation: 'Intentional artistry belongs squarely to the *human photographer* calibrating optical choices.',
      },
    },
  },
  {
    id: 'aes-q235',
    number: 235,
    tier: 'Expert',
    subfield: SF.ONTOLOGY_INST,
    topic: 'Mary Mothersill’s "First Thesis" and Particularist Realism',
    sourceAnchor: 'Mary Mothersill, Beauty Restored (1984), Ch. 5–6',
    stem: 'In *Beauty Restored*, why does Mary Mothersill treat her "First Thesis" (that there are *no general principles or laws of taste* connecting non-aesthetic properties to beauty) as wholly compatible with *genuine objective judgments of beauty*?',
    options: [
      'Because she proves beauty judgments are meaningless subjective sighs.',
      'Because she proposes an algorithmic formula ranking every painting from 1 to 100.',
      'Because individual standing judgments ("this particular painting is beautiful") remain *genuine true/false verdicts* grounded in directly perceived formal individuality (*aesthetic properties*)—just as particular moral or perceptual truths hold without universal mechanical recipes.',
      'Because she reduces beauty exclusively to majority box-office receipts.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Synthesizing Kant’s autonomy of taste with Hume’s critical earnestness, Mothersill distinguishes *anti-generalism* ("no law: all symmetric X are beautiful") from *subjectivism* ("no objective beauty"). Each artwork’s beauty hangs on a singular, irreproducible perceptual configuration (*aesthetic particularity*): you can genuinely know and justify *that* Bach’s Goldberg Variations are beautiful through attentive acquaintance without needing predictive beauty-laws.',
    teachingTakeaway:
      'Mothersill’s synthesis: *no general laws* (First Thesis) + *real objective beauty in particulars* ("particularist realism").',
    distractorAnalysis: {
      0: {
        trapName: 'Non-Cognitivist Collapse',
        whyTempting: 'Denying general laws often leads to relativism.',
        refutation: 'Mothersill spends the second half of *Beauty Restored* explicitly defending *genuine* cognitive verdicts of beauty against emotivism.',
      },
      1: {
        trapName: 'Birkhoff Aesthetic-Measure Trap',
        whyTempting: 'Mathematicians tried beauty formulas.',
        refutation: 'Her First Thesis directly *refutes* any beauty-law or algorithmic metric.',
      },
      3: {
        trapName: 'Commercial Relativism',
        whyTempting: 'Box-office data offer numbers.',
        refutation: 'Mothersill grounds beauty in disciplined perceptual acquaintance, never ticket sales.',
      },
    },
  },
  {
    id: 'aes-q236',
    number: 236,
    tier: 'Expert',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Walton: Spectator Participation in Reflexive Games of Make-Believe',
    sourceAnchor: 'Kendall Walton, Mimesis as Make-Believe (1990), Ch. 6–7',
    stem: 'In Kendall Walton’s solution to the Paradox of Fiction, why doesn’t a horror viewer ("Charles") merely watch the Green Slime movie like an outsider peering through binoculars at a fictional box?',
    options: [
      'Because Charles genuinely forgets he is sitting in a movie theater and calls the army.',
      'Because watching the screen turns Charles into a literal invisible ghost inside Hollywood.',
      'Because fictional works prohibit audience emotions entirely.',
      'Because Charles becomes a *reflexive participant inside an expanded game of make-believe* where the film serves as a prop and Charles’s *own real physiological shiver/sweat* becomes a prop making it *fictional that Charles himself is terrified of the Slime*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'People often reduce Walton’s view to "Charles only feels pretend-fear." More subtly, Ch. 6–7 explain how *reflexive* make-believe draws the audience *into* the game: Charles’s real heartbeat and tense adrenaline (quasi-fear) act as props inside his viewer-game, making it *fictional-in-Charles’s-game* that he is genuinely terrified of the approaching Slime—without ever requiring Charles to believe the Slime exists!',
    teachingTakeaway:
      'Walton doesn’t just say "Charles has fake fear": Charles’s *real* physical shiver becomes a prop making it *fictional that Charles is terrified* in his participatory game.',
    distractorAnalysis: {
      0: {
        trapName: 'Illusion Delusion Error',
        whyTempting: 'Real sweating looks like genuine belief.',
        refutation: 'Charles stays glued to his velvet seat eating popcorn—proving he does *not* believe the Slime threatens his life.',
      },
      1: {
        trapName: 'Literal World-Entry Absurdity',
        whyTempting: 'Mentions entering the fictional world.',
        refutation: 'Charles isn’t inside the *film’s own* world (the Slime doesn’t pursue "Charles the viewer"); Charles participates in his *audience-game* embracing both screen and himself.',
      },
      2: {
        trapName: 'Anesthesia Distortion',
        whyTempting: 'Calling fear "quasi-fear" sounds cold.',
        refutation: 'Walton emphasizes intense genuine autonomic arousal (*quasi-fear*) driving make-believe participation.',
      },
    },
  },
  {
    id: 'aes-q237',
    number: 237,
    tier: 'Expert',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Richard Moran on Imaginative Framing & Expression of Feeling',
    sourceAnchor: 'Richard Moran, "The Expression of Feeling in Imagination" (1994)',
    stem: 'How does Richard Moran critique both standard Paradox-of-Fiction solutions and early analyses of Imaginative Resistance by highlighting *dramatic perspective* ("imagining *with* an attitude")?',
    options: [
      'He argues spectators can only feel emotion when believing every word literally occurred in history.',
      'He shows engaging art isn’t merely entertaining isolated cold propositions in a mental box ("make-believe"); rather, we adopt an *expressive/evaluative point of view* toward things—and resist immoral fictions because stepping into a cruel *perspective* requires actually exercising real affective evaluations we refuse to endorse.',
      'He concludes human imagination is strictly restricted to visual photographs.',
      'He rejects metaphor as irrelevant to emotional engagement in literature.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In a landmark 1994 paper, Moran argued that treating imagination purely as "suppose-box proposition copying" misses *attitude-taking*: reading *Macbeth* or a metaphor doesn’t just list fictional sentences; it recruits our genuine perceptual framing, tone-sensitivity, and moral attitudes directly! That explains *both* why fictional horror moves us *without* existence beliefs and why we balk at adopting genuinely repugnant evaluative stances.',
    teachingTakeaway:
      'Moran shifts fiction from "listing propositions in a pretend-box" to *inhabiting an active evaluative perspective* that recruits real feeling.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal-Belief Relapse',
        whyTempting: 'Echoes Radford’s P2.',
        refutation: 'Moran specifically explains *real emotional power without factual belief* via imaginative framing and metaphor.',
      },
      2: {
        trapName: 'Visual Narrowing',
        whyTempting: 'Framing metaphors look visual.',
        refutation: 'Moran’s core cases are literary tragedy (*Macbeth*), lyric metaphor, and dramatic rhetoric.',
      },
      3: {
        trapName: 'Anti-Metaphor Inversion',
        whyTempting: 'Uses literal vs. figurative tension.',
        refutation: 'Moran uses *metaphor* ("seeing X as Y") as his central bridge showing how non-literal framing moves us powerfully.',
      },
    },
  },
  {
    id: 'aes-q238',
    number: 238,
    tier: 'Expert',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Brian Weatherson’s Four-Way Splitting of Imaginative Resistance',
    sourceAnchor: 'Brian Weatherson, "Morality, Fiction, and Possibility" (2004)',
    stem: 'Why does Brian Weatherson warn against lumping "the puzzle of imaginative resistance" into one single problem—and what crucial distinction does he draw between the *alethic* and *aesthetic* puzzles?',
    options: [
      'He denies anyone ever resists any sentence in any story.',
      'He claims moral sentences can easily be forced true inside stories while geometric squares cannot.',
      'He argues the *alethic puzzle* exclusively concerns grammar errors.',
      'The *alethic puzzle* asks why an author’s say-so fails to make deviant moral claims *true-in-the-story* (unlike flying donkeys), whereas the *aesthetic puzzle* asks why inserting such moral deviations *degrades the artwork aesthetically* even if the author intended a shocking twist.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Weatherson dissects four distinct puzzles buried inside "imaginative resistance": (1) *Imaginative* ("why can’t/won’t we picture it?"); (2) *Alethic* ("why doesn’t the narrator’s flat sentence *make* infanticide right-in-the-fiction, whereas writing *a donkey flew* makes it true-in-the-fiction?"); (3) *Phenomenological* ("why does it jar us abruptly?"); and (4) *Aesthetic* ("why does it mar the story unless reframed as an unreliable narrator?"). Separating them reveals no single blanket theory solves all four alone!',
    teachingTakeaway:
      'Weatherson’s fourfold split: *cant/wont* psychology ≠ *alethic* (why author fiat fails to fix truth-in-fiction) ≠ *phenomenological* jar ≠ *aesthetic* defect.',
    distractorAnalysis: {
      0: {
        trapName: 'Puzzle Denial',
        whyTempting: 'Extreme skeptics dismiss thought experiments.',
        refutation: 'Weatherson treats Gendler’s and Walton’s examples (*Death on a Walking Stick*) as deeply real multi-layered puzzles.',
      },
      1: {
        trapName: 'Reversing Authorial Authority',
        whyTempting: 'Swaps moral and logical/physical impossibility.',
        refutation: 'Weatherson shows conceptual impossibilities *like* round squares resist authorial fiat just like higher-level moral/aesthetic supervenience terms ("and the 5-line poem was breathtakingly epic").',
      },
      2: {
        trapName: 'Syntactic Misreading',
        whyTempting: '"Alethic" sounds linguistic.',
        refutation: '*Alethic* (from *alētheia*, truth) concerns *fictional truth-making*, not grammar.',
      },
    },
  },
  {
    id: 'aes-q239',
    number: 239,
    tier: 'Expert',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Currie & Livingston on Unreliable Narration & Implied Authors',
    sourceAnchor: 'Gregory Currie, Narratives and Narrators (2010); Wayne Booth, The Rhetoric of Fiction (1961)',
    stem: 'In aesthetic epistemology of narrative, how can a competent reader distinguish an *unreliable narrator* (e.g., Stevens in *The Remains of the Day* or Humbert Humbert) from mere *authorial incompetence or factual error*?',
    options: [
      'Readers simply flip a coin whenever two sentences disagree.',
      'By detecting *structural dramatic irony*: subtle internal contradictions, blind spots, and self-defeating excuses planted coherently by the *implied/actual author* as an intentional invitation to see *past* the narrator’s skewed account.',
      'Unreliable narration is impossible unless the author adds a footnote saying "Do not trust Chapter 3."',
      'Every first-person narrator in all literature is automatically 100% deceitful.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on Wayne Booth’s classic analysis and updating it philosophically, Currie and Livingston show unreliable narration creates a communicative triangulation: the narrator claims X, while *background evidence arranged by the author* (contradictions, evasion, tone discrepancy) cues the audience to infer *not-X* and grasp why the narrator deceives themselves or the listener—whereas clumsy unintentional plot holes lack that cohesive ironic design.',
    teachingTakeaway:
      'Unreliable narrator = authorial irony communicating *over the narrator’s head* via planted textual dissonance.',
    distractorAnalysis: {
      0: {
        trapName: 'Arbitrary Reader Guessing',
        whyTempting: 'Interpretations do debate reliability (e.g., *Turn of the Screw*).',
        refutation: 'Even ambiguous cases appeal strictly to patterns of internal textual evidence, not random coin flips.',
      },
      2: {
        trapName: 'Explicit Disclaimer Myth',
        whyTempting: 'Explicit framing makes unreliability obvious.',
        refutation: 'Classic unreliable narration works implicitly through ironic self-betrayal, rarely needing authorial disclaimers.',
      },
      3: {
        trapName: 'First-Person Cynicism',
        whyTempting: 'First-person voices sound subjective.',
        refutation: 'Many first-person narrators (e.g., Jane Eyre, Watson) are predominantly reliable witnesses.',
      },
    },
  },
  {
    id: 'aes-q240',
    number: 240,
    tier: 'Expert',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Aaron Meskin on Aesthetic Testimony Optimism',
    sourceAnchor: 'Aaron Meskin, "Aesthetic Testimony: What Can We Learn from Others About Beauty and Art?" (2004)',
    stem: 'How does Aaron Meskin’s "Optimism" push back against strong formulations of the Acquaintance Principle regarding aesthetic testimony?',
    options: [
      'He bans first-hand museum attendance entirely as epistemically useless.',
      'He insists anyone can compose symphonies just by reading Wikipedia.',
      'He grants no expert critic ever disagrees with another critic.',
      'He argues aesthetic testimony *reliably transmits aesthetic knowledge* in everyday life (especially via trusted connoisseurs and comparative reference), showing apparent taboos against deference arise from *Gricean conversational norms* ("claiming aesthetic beauty implies personal encounter") rather than epistemic impossibility.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Reversing pure Acquaintance Principle pessimism (Wollheim, Budd), Meskin notes we routinely learn real aesthetic facts from trusted critics ("Is that 4-hour opera dull or riveting?"). Why does bluntly saying "The new gallery show is sublime" without visiting feel weird? Meskin offers a *pragmatic Gricean diagnosis*: asserting an aesthetic verdict conversationally *implicates* first-hand acquaintance—just like "this truffle soup is delicious" implies you tasted it—even though *epistemic knowledge* via expert testimony itself remains valid!',
    teachingTakeaway:
      'Meskin’s pragmatic punch: testimony *can* transmit genuine aesthetic knowledge; saying "X is gorgeous" without seeing X merely violates a *conversational implicature*, not epistemology.',
    distractorAnalysis: {
      0: {
        trapName: 'Overstating Optimism',
        whyTempting: 'Opposing the Acquaintance Principle sounds anti-perception.',
        refutation: 'Meskin warmly affirms first-hand appreciation’s central *hedonic/experiential value*—he challenges only the *epistemic ban* on testimonial knowledge.',
      },
      1: {
        trapName: 'Skill vs. Knowledge Confusion',
        whyTempting: 'Mixes creation with testimonial belief.',
        refutation: 'Testimony transmits factual aesthetic verdicts, not compositional mastery.',
      },
      2: {
        trapName: 'Infallible-Expert Fiction',
        whyTempting: 'Optimism requires reliable sources.',
        refutation: 'Expert disagreement occurs in science, ethics, and history too without invalidating testimonial knowledge everywhere.',
      },
    },
  },
  {
    id: 'aes-q241',
    number: 241,
    tier: 'Expert',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'John Gibson’s Literary Humanism vs. Propositional Cognitivism',
    sourceAnchor: 'John Gibson, Fiction and the Weave of Life (2007)',
    stem: 'Why does John Gibson critique standard "propositional cognitivism" in literary aesthetics—even while defending literature’s profound cognitive value—in *Fiction and the Weave of Life*?',
    options: [
      'Because he holds novels have zero relation to real human life or values.',
      'Because he insists only mathematical physics supplies genuine knowledge.',
      'Because boiling *King Lear* or *Middlemarch* down to banal extractable "truisms" ("greed corrupts" or "love hurts") strips away literary *dramatization*—whereas literature illuminates how moral/human concepts *live inside concrete action and suffering* ("acknowledgment" rather than bare factual belief).',
      'Because he believes literary fiction teaches readers purely through explicit dictionary definitions.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Anti-cognitivists (like Jerome Stolnitz) mocked literary "knowledge" as trivial clichés ("*Pride and Prejudice* teaches stubborn pride misleads—so what?!"). Gibson concedes propositional extraction yields platitudes, yet rescues literary cognitivism via *dramatic acknowledgment* (inspired by Stanley Cavell and Wittgenstein): novels don’t prove new dry theorems; they show *what our concepts look like when lived out* in flesh-and-blood worldly consequence.',
    teachingTakeaway:
      'Gibson’s reply to Stolnitz’s "banal truisms" objection: literature doesn’t teach novel *propositions*—it brings ethical concepts alive inside the *weave of life*.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Cognitivist Collapse',
        whyTempting: 'Attacking propositional cognitivism sounds anti-cognitive.',
        refutation: 'Gibson is a leading defender of *humanist* literary cognitivism against pure formalism.',
      },
      1: {
        trapName: 'Scientistic Dismissal',
        whyTempting: 'Positivism prized physics exclusively.',
        refutation: 'Gibson explicitly expands understanding beyond empirical propositions into dramatic *acknowledgment*.',
      },
      3: {
        trapName: 'Lexical Reduction',
        whyTempting: 'Literature uses words.',
        refutation: 'Dictionaries explain word usage abstractly; novels dramatize concepts embedded in human action.',
      },
    },
  },
  {
    id: 'aes-q242',
    number: 242,
    tier: 'Expert',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Noël Carroll: "Price of Admission" Cognitive Theory of Horror Fascination',
    sourceAnchor: 'Noël Carroll, The Philosophy of Horror (1990), Ch. 4 ("Why Horror?")',
    stem: 'In Chapter 4 of *The Philosophy of Horror*, how does Noël Carroll solve the *Paradox of Horror* without claiming horror audiences secretly crave disgust or repressed trauma?',
    options: [
      'He argues horror films are secretly comedies intended solely for cheerful laughter.',
      'He relies strictly on Freudian unconscious wish-fulfillment and sexual repression.',
      'He claims spectators enjoy physical nausea as an intrinsic bodily pleasure.',
      'He argues horror works primarily via *erotetic cognitive curiosity* (discovering the impossible monster, proving its existence, and watching heroes deduce how to destroy it)—so repulsion/disgust is merely the tolerable *"price of admission"* paid to enjoy narrative curiosity and discovery.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Critiquing Freudian repression accounts (too narrow for collective fascination with mere cosmic monsters) and pure visceral thrills, Carroll highlights horror’s structural kinship with detective mystery: plots follow discovery, confirmation, and confrontation of the impossible unknown. Disgusting thrills remain unpleasant *in themselves*, yet we willingly pay that emotional "price of admission" because horror’s anomalous categorical violations intensely hook our narrative curiosity.',
    teachingTakeaway:
      'Carroll’s horror insight: nobody likes feeling disgusted for its own sake; disgust is the *tolerable price* paid for gripping cognitive curiosity about an impossible anomaly.',
    distractorAnalysis: {
      0: {
        trapName: 'Camp-Horror Reduction',
        whyTempting: 'Campy slashers provoke nervous laughter.',
        refutation: 'Genuine art-horror differs structurally from parody comedy in targeting fearful revulsion rather than comic incongruity.',
      },
      1: {
        trapName: 'Freudian Explanation Target',
        whyTempting: 'Psychoanalysis dominates horror film criticism.',
        refutation: 'Carroll devotes a substantial critique in Ch. 4 specifically *rejecting* universal Freudian repression as his general horror theory.',
      },
      2: {
        trapName: 'Direct-Pleasure Inversion',
        whyTempting: 'Sounds simpler than "price of admission."',
        refutation: 'Carroll insists genuine disgust stays *distressing*; fascination with the *unknown/anomaly* outweighs the distress inside safe fiction.',
      },
    },
  },
  {
    id: 'aes-q243',
    number: 243,
    tier: 'Expert',
    subfield: SF.FICTION_EPISTEMOLOGY,
    topic: 'Catherine Elgin: Non-Literal Exemplification & Understanding in Fiction',
    sourceAnchor: 'Catherine Z. Elgin, True Enough (2017), Ch. 10',
    stem: 'In Catherine Elgin’s epistemology (*True Enough*), how can literally false works of fiction (or stylized idealized caricatures and thought experiments) genuinely advance human *epistemic understanding*?',
    options: [
      'By deceiving readers into believing fictional characters walked down real streets.',
      'By functioning—just like scientific *idealizations* and fabric swatches—through *exemplification*: highlighting and affording epistemic access to subtle real-world patterns, structural tensions, or moral possibilities that cluttered real life obscures.',
      'Because Elgin declares factual scientific truth completely obsolete.',
      'By conveying information exclusively through exact statistical tables.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Extending Nelson Goodman’s *exemplification* ("a tailor’s fabric swatch exemplifies texture and weave without literally being a tailored suit"), Elgin shows that Jane Austen’s *Pride and Prejudice* or Einstein’s elevator thought experiment needn’t be *literally true* to be epistemically invaluable ("felicitous falsehoods"): by stripping away noisy real-world distractions, fiction *exemplifies* structural dynamics of self-deception, class pride, or ethical fragility, genuinely deepening *understanding*.',
    teachingTakeaway:
      'Elgin pairs science and fiction via *exemplification*: just like frictionless planes in physics, non-literal novels strip noise to *show forth* real patterns.',
    distractorAnalysis: {
      0: {
        trapName: 'Deception Error',
        whyTempting: 'Fictions look factually false.',
        refutation: 'Fiction’s epistemic power rests on recognized *felicitous falsehood* (exemplification), never tricking readers about history.',
      },
      2: {
        trapName: 'Truth-Relativism Caricature',
        whyTempting: '"True Enough" sounds anti-truth.',
        refutation: 'Elgin respects factual truth while arguing *understanding* (scientific models + art) legitimately uses idealizations and exemplifications beyond bare true propositions.',
      },
      3: {
        trapName: 'Statistical Misdirection',
        whyTempting: 'Science uses tables.',
        refutation: 'Novels advance non-propositional pattern discernment qualitatively.',
      },
    },
  },
  {
    id: 'aes-q244',
    number: 244,
    tier: 'Expert',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Adorno on Truth-Content (Wahrheitsgehalt) & Enigmatic Character',
    sourceAnchor: 'Theodor W. Adorno, Aesthetic Theory (1970), "Enigmaticalness, Truth Content, Metaphysics"',
    stem: 'How does Theodor Adorno relate an artwork’s "enigmatic character" (*Rätselcharakter*) to its historical "truth-content" (*Wahrheitsgehalt*) in *Aesthetic Theory*?',
    options: [
      'Truth-content is an explicit philosophical slogan tucked into the artwork’s concluding paragraph.',
      'Genuine art contains zero truth-content because art deals exclusively with idle amusement.',
      'Modernist artworks eliminate enigma completely through effortless consumer clarity.',
      'Artworks pose an insoluble *enigma* resisting smooth conceptual paraphrase—yet precisely through their fractured, autonomous *form*, they dialectically register objective historical suffering and unreconciled social contradiction as *truth-content* requiring philosophical criticism to unfold.',
    ],
    correctIndex: 3,
    correctExplanation:
      'For Adorno, great works (Beethoven’s late quartets, Kafka, Beckett) are not puzzles with hidden prose answers you extract and discard; their *Rätselcharakter* refuses both blind empirical reduction and glib message-hunting. Yet art isn’t meaningless play: *historical social antagonisms* sediment inside artistic form itself—producing a non-discursive *Wahrheitsgehalt* that only philosophical reflection can articulate *without* claiming to exhaust the artwork.',
    teachingTakeaway:
      'Adorno’s dialectic: art’s *truth-content* isn’t a hidden sermon—it lives inside *formal dissonance*, needing philosophy’s voice yet never dissolving into prose.',
    distractorAnalysis: {
      0: {
        trapName: 'Committed-Thesis Reduction',
        whyTempting: 'Sartre championed committed message-art.',
        refutation: 'Adorno famously critiqued Sartre and Brecht for reducing *Wahrheitsgehalt* to explicit ideological theses ("Committed Art").',
      },
      1: {
        trapName: 'Formalist Amnesia',
        whyTempting: 'Rejecting messages sounds purely formalist.',
        refutation: 'Adorno vehemently *insists* artworks possess objective historical truth (*Wahrheitsgehalt*) against shallow "art for art’s sake."',
      },
      2: {
        trapName: 'Culture-Industry Smoothness',
        whyTempting: 'Commercial art aims at instant clarity.',
        refutation: 'Effortless consumption defines Adorno’s degraded *culture industry*, the antithesis of enigmatic high modernism.',
      },
    },
  },
  {
    id: 'aes-q245',
    number: 245,
    tier: 'Expert',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Marcia Muelder Eaton on Intrinsic Moral-Aesthetic Integration',
    sourceAnchor: 'Marcia Muelder Eaton, Merit, Aesthetic and Ethical (2001)',
    stem: 'How does Marcia Muelder Eaton’s account of "aesthetic and ethical merit" move beyond simply tallying how moral flaws harm emotional uptake in artworks?',
    options: [
      'She argues moral merit and aesthetic merit belong to completely non-overlapping universes.',
      'She defends an *integrated, contextualist view* showing how "thick" evaluative concepts (*graceful dignity, poignant sincerity, pretentious cruelty*) and sustainable landscape stewardship unite moral perception and aesthetic sensitivity inside a single healthy cultural practice.',
      'She claims only medieval religious icons possess moral merit.',
      'She advocates banning all non-ecological abstract painting.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Expanding environmental aesthetics ("healthy ecosystems look subtly harmonious once understood") alongside literature and design, Eaton rejects rigid Kantian separation of aesthetic from ethical rationality: in real human flourishing, knowing *when* a monument, landscape, or story is *shallow, exploitative, or deeply humane* exercises intertwined aesthetic-moral discernment.',
    teachingTakeaway:
      'Eaton bridges environmental care and narrative ethics: healthy aesthetic taste often runs through *thick* moral-ecological concepts rather than sealed compartments.',
    distractorAnalysis: {
      0: {
        trapName: 'Autonomist Isolation',
        whyTempting: 'Formalists isolate aesthetic concepts.',
        refutation: 'Eaton explicitly rejects strict isolation between aesthetic and ethical value.',
      },
      2: {
        trapName: 'Iconographic Restriction',
        whyTempting: 'Religious art explicitly fuses ethics and aesthetics.',
        refutation: 'Eaton focuses prominently on modern civic landscapes, forestry, architecture, and contemporary fiction.',
      },
      3: {
        trapName: 'Censorship Caricature',
        whyTempting: 'Moral-ecological urgency sounds prescriptive.',
        refutation: 'Eaton expands integrated aesthetic criticism without advocating bans on abstract art.',
      },
    },
  },
  {
    id: 'aes-q246',
    number: 246,
    tier: 'Expert',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Noël Carroll’s "Being Moved by Nature" vs. Carlson’s Cognitivism',
    sourceAnchor: 'Noël Carroll, "On Being Moved by Nature: Between Religion and Natural History" (1993)',
    stem: 'What alternative appreciation model does Noël Carroll propose in "On Being Moved by Nature" as a sympathetic yet distinct companion to Allen Carlson’s scientific cognitivism?',
    options: [
      'He insists nature can only be appreciated through museum-mounted landscape paintings.',
      'He rejects emotional wonder before waterfalls as childish superstition.',
      'He claims scientific ecology prevents anyone from feeling moved by forests.',
      'He defends an *arousal model*: being viscerally *moved* by a towering waterfall’s scale, spray, and power—an ordinary, pre-scientific emotional response anchored in immediate perceptual features—remains a perfectly legitimate, objective mode of nature appreciation alongside scientific cognitivism.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Against Carlson’s insistence that proper nature appreciation *requires* scientific categories (geology, botany) to avoid subjectivity, Carroll asks: when an ordinary hiker stands awed beneath a thundering cascade, isn’t that visceral emotional uplift a *paradigm* authentic aesthetic response—anchored objectively in the waterfall’s real scale and power without needing hydro-geology coursework?',
    teachingTakeaway:
      'Carlson = Nature appreciation needs natural *science* (*Cognitivism*); Carroll = immediate visceral *awe* before real perceptual scale (*Arousal Model*) is equally valid.',
    distractorAnalysis: {
      0: {
        trapName: 'Scenery-Model Trap',
        whyTempting: 'Both criticize static framing.',
        refutation: 'Carroll explicitly affirms immersive multisensory awe right under the waterfall, not postcard painting.',
      },
      1: {
        trapName: 'Cognitivist Dismissal',
        whyTempting: 'Scientistic critics dismiss uninstructed emotion.',
        refutation: 'Carroll’s entire essay *defends* untutored emotional awe against cognitivist snobbery.',
      },
      2: {
        trapName: 'Anti-Science Inversion',
        whyTempting: 'Sets up science vs. emotion.',
        refutation: 'Carroll presents his arousal model as *coexisting pluralism* alongside Carlson’s scientific model, not forbidding ecology.',
      },
    },
  },
  {
    id: 'aes-q247',
    number: 247,
    tier: 'Expert',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Yuriko Saito’s Aesthetics of Care',
    sourceAnchor: 'Yuriko Saito, Aesthetics of Care: Practice in Everyday Life (2022)',
    stem: 'How does Yuriko Saito’s *Aesthetics of Care* bridge feminist care ethics, Japanese craft traditions (like *kintsugi* repair), and everyday aesthetic action?',
    options: [
      'By arguing that attentive, relational care for objects, built spaces, and persons—manifested through gentle mending, hospitality, and responsive maintenance—is itself an embodied *aesthetic practice* overcoming the detached spectator model.',
      'By declaring all damaged ceramics worthless trash that must immediately be replaced by factory plastics.',
      'By reducing care ethics strictly to formalist gallery curating.',
      'By asserting aesthetic sensitivity interferes fatally with moral empathy.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Uniting Nel Noddings / Joan Tronto’s care ethics with Japanese craft idioms (*monozukuri*, *kintsugi* gold-seam mending, tea-room hospitality), Saito shows that *caring* isn’t purely abstract moral duty: attentive maintenance, listening to a material’s grain, and noticing subtle wear cultivate embodied perceptual receptivity—making everyday care both ethically vital and aesthetically rich.',
    teachingTakeaway:
      'Saito’s synthesis: *repair, hospitality, and maintenance* show care ethics and everyday aesthetics share the same root—attentive, non-dominating responsiveness.',
    distractorAnalysis: {
      1: {
        trapName: 'Throwaway Consumerism Target',
        whyTempting: 'Modern markets discard cracked bowls.',
        refutation: '*Kintsugi* (celebrating scars rather than hiding or trashing broken bowls) directly opposes throwaway perfectionism.',
      },
      2: {
        trapName: 'Curatorial Narrowing',
        whyTempting: 'Conservators care for museum art.',
        refutation: 'Saito deliberately centers ordinary domestic and civic care *beyond* art museums.',
      },
      3: {
        trapName: 'Kantian Dualism Relapse',
        whyTempting: 'Detachment vs. empathy tension.',
        refutation: 'Saito argues attentive perceptual openness *enhances* rather than threatens empathetic moral responsiveness.',
      },
    },
  },
  {
    id: 'aes-q248',
    number: 248,
    tier: 'Expert',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Jacques Rancière on "The Distribution of the Sensible"',
    sourceAnchor: 'Jacques Rancière, The Politics of Aesthetics (2000/2004)',
    stem: 'What does Jacques Rancière mean by calling aesthetics inherently political prior to explicit protest slogans via "the distribution of the sensible" (*le partage du sensible*)?',
    options: [
      'Artists must always join official political parties to qualify as creators.',
      'Only propaganda posters count as genuine aesthetics.',
      'Aesthetics never touches power, class, or public speech.',
      'Every social order rests on a shared *sensory partition* determining who is seen, whose utterances register as rational speech versus mere animal noise, and what spaces/times are visible—so artistic disruptions (*dissensus*) literally reconfigure who can appear as a political subject.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Refusing both Walter Benjamin’s simple opposition ("aestheticized politics vs. politicized art") and sterile autonomism, Rancière locates politics *inside* aesthetics (*le partage du sensible*): before laws are debated, sensory regimes decide whose hands only labor by night and whose voices count in the assembly. By staging ordinary workers or ignored bodies under equal poetic dignity (*aesthetic regime of art*), art stages *dissensus*—remaking the perceptible common world.',
    teachingTakeaway:
      'Rancière’s *partage du sensible*: aesthetics isn’t decorated politics; it is the baseline sensory map deciding *who gets seen and heard as a speaking citizen*.',
    distractorAnalysis: {
      0: {
        trapName: 'Partisan Subordination Trap',
        whyTempting: 'Sounds like Sartre’s political commitment.',
        refutation: 'Rancière explicitly warns that didactic partisan messages often *leave the existing sensory order intact* while autonomous formal ruptures challenge it.',
      },
      1: {
        trapName: 'Propaganda Collapse',
        whyTempting: 'Explicit posters look obviously political.',
        refutation: 'Rancière prizes Flaubert’s indifferent prose and modernist disruptions over blunt propaganda posters.',
      },
      2: {
        trapName: 'Pure Autonomist Denial',
        whyTempting: 'Formalism separates art from politics.',
        refutation: 'Rancière shows even "pure aesthetic autonomy" functions historically as a radical egalitarian redistribution of sensory hierarchies.',
      },
    },
  },
  {
    id: 'aes-q249',
    number: 249,
    tier: 'Expert',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Carolyn Korsmeyer on "Savoring Disgust" & Aesthetic Revelation',
    sourceAnchor: 'Carolyn Korsmeyer, Savoring Disgust: The Foul and the Fair in Aesthetics (2011)',
    stem: 'Challenging Kant’s famous dictum in §48 of the Third Critique that "disgust is the *one* kind of ugliness that can never be represented in art without destroying aesthetic satisfaction," what thesis does Carolyn Korsmeyer defend in *Savoring Disgust*?',
    options: [
      'Kant was completely right: art containing rotting corpses, maggots, or visceral horror can never possess genuine aesthetic value.',
      'Audiences enjoy disgusting art strictly because they mistake foul substances for sweet desserts.',
      'Disgust completely disables all cognitive reflection whenever it occurs.',
      'Artistic *disgust* operates as a visceral *"magnetic"* cognitive-somatic shock—turning physical mortality, decay, and vulnerability into a poignant *"difficult"* aesthetic insight akin to a dark sublime rather than cancelling aesthetic worth.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Confronting Kant §48 and Lessing’s *Laocoön*, Korsmeyer examines Goya, Baudelaire’s *Une Charogne*, Rembrandt’s *Slaughtered Ox*, and horror cinema: unlike real-life raw vomiting, *artistically framed disgust* retains visceral bodily recoil while channeling it into stark revelation of finitude, fleshly mortality, or moral horror—yielding "aesthetic disgust" where recoil and cognitive fascination coalesce.',
    teachingTakeaway:
      'Kant §48 drew a hard taboo around *disgust*; Korsmeyer shows framed artistic disgust turns bodily recoil into dark, unforgettable cognitive-aesthetic truth.',
    distractorAnalysis: {
      0: {
        trapName: 'Adopting Kant §48 Against Korsmeyer',
        whyTempting: 'Kant §48’s anti-disgust rule is famous.',
        refutation: 'Korsmeyer wrote *Savoring Disgust* specifically to overturn Kant’s blanket exclusion of disgust from art.',
      },
      1: {
        trapName: 'Gustatory Sweetening Parody',
        whyTempting: 'Korsmeyer also wrote *Making Sense of Taste*.',
        refutation: 'Savoring disgust doesn’t sweeten foulness into candy—it preserves genuine visceral recoil while extracting dark aesthetic significance.',
      },
      2: {
        trapName: 'Anti-Cognitive Reduction',
        whyTempting: 'Raw nausea blocks calm thought.',
        refutation: 'Korsmeyer argues *framed* aesthetic disgust *awakens* piercing existential reflection on mortality and vulnerability.',
      },
    },
  },
  {
    id: 'aes-q250',
    number: 250,
    tier: 'Expert',
    subfield: SF.EVERYDAY_ETHICAL,
    topic: 'Dominic McIver Lopes on Aesthetic Injustice',
    sourceAnchor: 'Dominic McIver Lopes, Being for Beauty (2018) & Aesthetic Injustice essays (2022–2024)',
    stem: 'Building on Miranda Fricker’s concept of epistemic injustice, what phenomenon do Dominic McIver Lopes and contemporary social aestheticians diagnose as *aesthetic injustice*?',
    options: [
      'Any purely private disagreement where one friend prefers jazz and another prefers Bach.',
      'The minor annoyance of waiting in line for museum tickets.',
      'Systematic social deprivation or credibility-erasure—where marginalized groups are denied equal access to aesthetic practices, stripped of cultural heritage, or dismissed as lacking legitimate aesthetic expertise regarding their own traditions.',
      'Every time an avant-garde gallery displays monochrome canvases.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Connecting *Being for Beauty*’s network theory to social-epistemic ethics, Lopes (and collaborators like Thi Nguyen and Samantha Matherne) identifies *aesthetic injustice*: because aesthetic agency and shared beauty-practices are core components of human flourishing, institutional canons that systematically silence non-Western, folk, queer, or working-class aesthetic practices—or deny speakers testimonial credibility about their lived aesthetic traditions—inflict genuine moral-aesthetic harm.',
    teachingTakeaway:
      'Aesthetic injustice isn’t mere bad taste—it is *structural exclusion* from aesthetic authority, heritage, and expressive self-recognition.',
    distractorAnalysis: {
      0: {
        trapName: 'Blameless Preference Conflation',
        whyTempting: 'Different tastes conflict socially.',
        refutation: 'Innocent preference differences lack the structural power-asymmetry and credibility erasure defining injustice.',
      },
      1: {
        trapName: 'Trivializing Injustice',
        whyTempting: 'Connects inconvenience to museums.',
        refutation: 'Aesthetic injustice concerns systematic marginalization and heritage erasure, not ticket queues.',
      },
      3: {
        trapName: 'Anti-Modernist Pop Criticism',
        whyTempting: 'Avant-garde art feels alienating.',
        refutation: 'Unfamiliar artistic challenge isn’t structural oppression; aesthetic injustice tracks marginalized exclusion across institutions.',
      },
    },
  },
];

