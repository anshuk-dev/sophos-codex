import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedQuestionsPart2: ExamQuestion[] = [
  // ============================================================================
  // SET IV: Q151–Q200 (10 Basic, 13 Intermediate, 14 Advanced, 13 Expert)
  // ============================================================================
  {
    id: 'phen-q151',
    number: 151,
    tier: 'Basic',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Brentano: Descriptive Psychology (Psychognosie) vs. Genetic Psychology',
    sourceAnchor: 'Franz Brentano, Descriptive Psychology (lectures 1887–1891)',
    stem: 'How does Franz Brentano divide *descriptive psychology* (*Psychognosie*) from *genetic psychology* in his Vienna lectures?',
    options: [
      'Descriptive psychology traces childhood DNA inheritance, whereas genetic psychology maps adult grammar',
      'Descriptive psychology identifies the fundamental elements and universal laws of conscious mental phenomena from direct inner perception, whereas genetic psychology investigates the causal physiological and physical conditions under which those acts arise in organisms',
      'Genetic psychology relies strictly on phenomenology, whereas descriptive psychology uses brain dissection',
      'Brentano declares both forms of psychology impossible without Hegelian dialectics',
    ],
    correctIndex: 1,
    correctExplanation:
      'Brentano distinguishes exact, a priori-leaning *descriptive psychology* (cataloguing basic intentional acts and their parts prior to physiological explanation) from inductive *genetic psychology* (explaining causal brain/nerve antecedents)—directly inspiring Husserl’s early characterization of phenomenology as descriptive psychology.',
    teachingTakeaway:
      'Descriptive *Psychognosie* maps *what* conscious acts consist of; genetic psychology explains *what bodily causes* trigger them.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Genetics Wordplay',
        whyTempting: 'Modern English links "genetic" strictly with genes and heredity.',
        refutation: 'In 19th-century German philosophy, *genetic* meant *causal-developmental genesis*, not Mendelian DNA.',
      },
      2: {
        trapName: 'Method Reversal Trap',
        whyTempting: 'Both labels name real Brentanian projects.',
        refutation: 'Dissection and physiology belong to *genetic* psychology; pure descriptive insight belongs to *Psychognosie*.',
      },
      3: {
        trapName: 'Hegelian Intrusion',
        whyTempting: 'None.',
        refutation: 'Brentano was famously hostile to post-Kantian German Idealism, championing empirical Aristotelian rigor.',
      },
    },
  },
  {
    id: 'phen-q152',
    number: 152,
    tier: 'Basic',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Immanent vs. Transcendent Perception',
    sourceAnchor: 'Husserl, Ideas I (1913), §§38–44',
    stem: 'In *Ideas I* §§38–44, why does Husserl contrast *immanent perception* (reflecting on your own live act of joy or pain) with *transcendent perception* (seeing a red apple on a table)?',
    options: [
      'Immanent mental experiences are given directly without unseen rear sides or spatial profiles (*Abschattungen*), whereas transcendent physical objects can only ever appear one-sidedly through revisable spatial profiles',
      'Transcendent perception is infallible and exhaustive, whereas immanent experience is always illusory',
      'Immanent perception sees objects across outer space via telescopes',
      'Husserl claims transcendent physical apples are non-spatial mental feelings',
    ],
    correctIndex: 0,
    correctExplanation:
      'In §§38–44, Husserl draws a fundamental eidetic divide: a physical thing (*transcendent*) demands unending perspectival profiles (*Abschattungen*), whereas a streaming mental experience (*immanent*) has no hidden back-side or spatial angles.',
    teachingTakeaway:
      'Apples show one side at a time (*transcendent*); live conscious feelings have no rear hidden profile (*immanent*).',
    distractorAnalysis: {
      1: {
        trapName: 'Certainty Reversal',
        whyTempting: 'Physical things feel solid and obvious.',
        refutation: 'Husserl argues transcendent physical perception always carries open contingency, whereas immanent reflection grasps live existence immediately.',
      },
      2: {
        trapName: 'Spatial Literalism',
        whyTempting: '"Immanent" and "transcendent" sound topological.',
        refutation: 'Observing distant stars through telescopes is still *transcendent* spatial perception through profiles.',
      },
      3: {
        trapName: 'Idealistic Collapse',
        whyTempting: 'Phenomenology inspects appearances.',
        refutation: 'Husserl carefully preserves spatial transcendence as an essential structural contrast to mental immanence.',
      },
    },
  },
  {
    id: 'phen-q153',
    number: 153,
    tier: 'Basic',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: The Idea of Phenomenology (1907) & Cognitive Bridge Enigma',
    sourceAnchor: 'Husserl, The Idea of Phenomenology (1907 lectures), Lecture I–II',
    stem: 'In his 1907 Göttingen lectures *The Idea of Phenomenology*, what epistemological enigma motivates Husserl’s turn toward the phenomenological reduction?',
    options: [
      'Solving how an enclosed subjective act inside consciousness can genuinely reach and validate a *transcendent* object outside itself—without borrowing unexamined naturalistic claims from physics or psychology',
      'Calculating the exact weight of the human cerebral cortex',
      'Proving ancient Greek geometry was historically false',
      'Replacing philosophical logic with poetic theater',
    ],
    correctIndex: 0,
    correctExplanation:
      'Launching his transcendental turn in 1907, Husserl poses the riddle of transcendence: natural science naively assumes cognition hits external things, yet philosophy must bracket dogmatic "bridges" and inspect inside pure *givenness* how transcendent objectivity constitutes itself in consciousness.',
    teachingTakeaway:
      'The 1907 riddle: how does *immanent* thinking hit *transcendent* reality without begging the question via natural science?',
    distractorAnalysis: {
      1: {
        trapName: 'Neuroanatomical Reduction',
        whyTempting: 'Brain research studies consciousness.',
        refutation: 'Brain science operates inside the natural attitude, already assuming external physical objects.',
      },
      2: {
        trapName: 'Mathematical Skepticism',
        whyTempting: 'None.',
        refutation: 'Husserl defends geometric ideality throughout his career.',
      },
      3: {
        trapName: 'Aesthetic Drift',
        whyTempting: 'None.',
        refutation: 'Husserl’s 1907 lectures seek philosophy as rigorous foundational epistemology.',
      },
    },
  },
  {
    id: 'phen-q154',
    number: 154,
    tier: 'Basic',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Ideas II — Leib as Organ of Will',
    sourceAnchor: 'Husserl, Ideas II (1952), §§38–41',
    stem: 'Beyond merely feeling localized tactile sensations, how does Husserl characterize the lived body (*Leib*) in *Ideas II* §38 as the "organ of the will" (*Willensorgan*)?',
    options: [
      'As an inert external lever moved only indirectly by magnetic brain sparks',
      'As the only physical object directly responsive to voluntary practical "I can" (*Ich kann*) movement—allowing the free subject to intervene practically in the material world and orient perception kinesthetically',
      'As an illusion fabricated by voluntary daydreams',
      'As identical to an embalmed anatomical cadaver (*Körper*)',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Ideas II* §38, Husserl shows that unlike every other physical object I must push mechanically, my *Leib* is immediately responsive to voluntary kinesthetic "I can"—making embodied agency foundational before Merleau-Ponty.',
    teachingTakeaway:
      'Before Merleau-Ponty’s *corps propre*, Husserl’s *Ideas II* already defined *Leib* as the immediate *organ of "I can."* ',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Mechanism',
        whyTempting: 'Descartes modeled the body as a mechanical statue moved via the pineal gland.',
        refutation: 'Husserl rejects indirect mechanical steering: the lived body IS the immediate medium of voluntary motility.',
      },
      2: {
        trapName: 'Idealistic Denial',
        whyTempting: 'None.',
        refutation: 'Ideas II grounds real physical action in bodily agency.',
      },
      3: {
        trapName: 'Körper Collapse',
        whyTempting: 'Both German words translate as "body."',
        refutation: 'Husserl introduces *Willensorgan* precisely to divide living *Leib* from dead physical *Körper*.',
      },
    },
  },
  {
    id: 'phen-q155',
    number: 155,
    tier: 'Basic',
    subfield: SF.intersubjectivitySocial,
    topic: 'Alfred Schutz: Stock of Knowledge at Hand & Recipe Knowledge',
    sourceAnchor: 'Alfred Schutz, Collected Papers I (1962), "Common-Sense and Scientific Interpretation"',
    stem: 'In Alfred Schutz’s social phenomenology, what does the "stock of knowledge at hand" (*Wissensvorrat*)—including everyday "recipe knowledge"—provide to ordinary actors?',
    options: [
      'Scientifically axiomatized deductions verified in peer-reviewed physics journals',
      'A socially inherited reservoir of practical typifications and taken-for-granted recipes ("how to mail a letter, hail a cab, or greet a stranger") allowing effortless everyday navigation without pausing for philosophical doubt',
      'Inborn biological instincts coded exclusively in non-social genetics',
      'Secret private codes unusable by any other community member',
    ],
    correctIndex: 1,
    correctExplanation:
      'Schutz emphasizes that everyday knowledge isn’t chaotic ignorance nor systematic science—it is coherent, socially transmitted *recipe knowledge* organized around practical relevance (*pragmatic motive*) that holds until a crisis shatters routine expectations.',
    teachingTakeaway:
      'Everyday life runs smoothly on inherited social recipes (*stock of knowledge*)—good enough until unexpected crisis strikes.',
    distractorAnalysis: {
      0: {
        trapName: 'Scientistic Over-Intellectualization',
        whyTempting: '"Knowledge" often denotes scientific theory.',
        refutation: 'Schutz contrasts common-sense pragmatic *recipe knowledge* sharply with clear, distinct scientific ideal types.',
      },
      2: {
        trapName: 'Biological Instinct Reduction',
        whyTempting: 'Automatic habits look instinctive.',
        refutation: 'Schutz stresses 90%+ of our stock of knowledge is *socially derived* through language, upbringing, and culture.',
      },
      3: {
        trapName: 'Private Language Error',
        whyTempting: 'Individuals accumulate personal memories too.',
        refutation: 'The stock of knowledge functions socially precisely because typifications are intersubjectively shared.',
      },
    },
  },
  {
    id: 'phen-q156',
    number: 156,
    tier: 'Basic',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Mitsein & Solitude as Deficient Mode (§26)',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §26',
    stem: 'Why does Heidegger insist in §26 of *Being and Time* that even sitting utterly alone inside an empty cabin—or feeling fiercely lonely in a crowded city—still presupposes *Mitsein* (Being-with)?',
    options: [
      'Because *Mitsein* is a fundamental ontological structure of Dasein’s worldhood—so "being alone" or missing someone is only intelligible as a *deficient mode* of Being-with, never the absence of *Mitsein* itself',
      'Because Heidegger denies human beings can ever physically sit in an empty room',
      'Because invisible crowds always stand literally behind every cabin window',
      'Because *Mitsein* happens solely during formal parliamentary voting',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as darkness presupposes light or missing a hammer presupposes equipmentality, feeling lonely proves Dasein’s existence is constitutionally calibrated toward others (*Mitsein* and *Mitdasein*).',
    teachingTakeaway:
      'Even painful loneliness proves *Mitsein*—a rock isn’t "alone" because rocks aren’t structurally *Being-with*.',
    distractorAnalysis: {
      1: {
        trapName: 'Ontic Literalism',
        whyTempting: '"Being-with" sounds like physical crowding.',
        refutation: 'Heidegger explicitly separates ontic physical proximity (not sitting near anyone) from ontological *Mitsein*.',
      },
      2: {
        trapName: 'Hallucinatory Absurdity',
        whyTempting: 'None.',
        refutation: 'Heidegger is making a transcendental-ontological point, not claiming ghosts exist.',
      },
      3: {
        trapName: 'Political Reduction',
        whyTempting: 'Publicness connects to *das Man*.',
        refutation: '*Mitsein* precedes and grounds every civic or political institution.',
      },
    },
  },
  {
    id: 'phen-q157',
    number: 157,
    tier: 'Basic',
    subfield: SF.existentialEmbodied,
    topic: 'Merleau-Ponty: Impossibility of a Complete Reduction',
    sourceAnchor: 'Maurice Merleau-Ponty, Phenomenology of Perception (1945), Preface',
    stem: 'What does Merleau-Ponty mean by his celebrated line in the Preface to *Phenomenology of Perception*: "The most important lesson which the reduction teaches us is the impossibility of a complete reduction"?',
    options: [
      'That Husserl’s entire philosophical career was a worthless failure to be abandoned immediately',
      'That because we are fundamentally embodied, historical *Being-in-the-world* rather than disembodied spectators, stepping back via epoché never totally detaches us from our living grip on the world—instead, reduction loosens our familiarity just enough to make that inescapable world-bond visible',
      'That phenomenological writers are lazy and leave textbooks unfinished',
      'That complete reduction succeeds effortlessly the instant one closes both eyes',
    ],
    correctIndex: 1,
    correctExplanation:
      'Merleau-Ponty honors Husserl’s reduction while radicalizing it through existential embodiment: trying to bracket the world completely runs straight into our inextirpable worldly entanglement—exposing *être-au-monde* rather than creating a pure cosmic spectator.',
    teachingTakeaway:
      'Pulling back slightly from the world proves you can never leave it completely—turning Husserl’s *reduction* into a window on embodied existence.',
    distractorAnalysis: {
      0: {
        trapName: 'Total Rejection Error',
        whyTempting: '"Impossibility" sounds dismissive.',
        refutation: 'Merleau-Ponty calls the reduction’s *lesson* "the most important" insight of phenomenology, praising Husserl throughout the Preface.',
      },
      2: {
        trapName: 'Biographical Joke Trap',
        whyTempting: 'None.',
        refutation: 'Strict ontological necessity, not personal fatigue.',
      },
      3: {
        trapName: 'Cartesian Spectator Trap',
        whyTempting: 'Classical meditations close eyes.',
        refutation: 'Merleau-Ponty specifically refutes the illusion of total meditative detachment from bodily history.',
      },
    },
  },
  {
    id: 'phen-q158',
    number: 158,
    tier: 'Basic',
    subfield: SF.neurophenomenologyMind,
    topic: 'Zahavi: Critique of Narrative-Only Theories of Self',
    sourceAnchor: 'Dan Zahavi, Subjectivity and Selfhood (2005), Ch. 5',
    stem: 'Why does Dan Zahavi argue against pure narrativist philosophers (like Daniel Dennett or strong readings of Paul Ricoeur) who claim the self exists *solely* as an autobiographical story spun over time?',
    options: [
      'Because newborn infants, non-human animals, and severe amnesiacs lack sophisticated linguistic autobiographies yet unmistakably undergo painful, joyful, *first-personally lived* experiences—proving a pre-linguistic *minimal experiential self* must precede narrative storytelling',
      'Because human beings never tell biographical stories about their past lives',
      'Because stories exist exclusively in fictional library novels',
      'Because minimal selfhood requires scoring 100% on verbal IQ tests',
    ],
    correctIndex: 0,
    correctExplanation:
      'Zahavi affirms the rich ethical value of the *narrative self* while proving it cannot stand alone: before you can narrate "my childhood," experiences must already occur *first-personally* with minimal experiential *for-me-ness*.',
    teachingTakeaway:
      'Narrative needs a storyteller who already experiences firsthand—otherwise who owns the diary before words start?',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Narrative Strawman',
        whyTempting: 'Critiquing narrative-only models.',
        refutation: 'Zahavi defends a *hybrid two-tier* view endorsing both minimal selfhood and narrative selfhood.',
      },
      2: {
        trapName: 'Literary Literalism',
        whyTempting: 'None.',
        refutation: 'Philosophical narrativism studies real human autobiographical identity.',
      },
      3: {
        trapName: 'Intellectualist Reversal',
        whyTempting: 'Language requires cognitive maturity.',
        refutation: 'It is *narrative-only* accounts that over-intellectualize selfhood; minimal selfhood requires zero linguistic IQ.',
      },
    },
  },
  {
    id: 'phen-q159',
    number: 159,
    tier: 'Basic',
    subfield: SF.neurophenomenologyMind,
    topic: 'Varela, Thompson & Rosch: Enactivism vs. Representationalism',
    sourceAnchor: 'Varela, Thompson & Rosch, The Embodied Mind (1991), Ch. 8',
    stem: 'In the landmark 1991 manifesto *The Embodied Mind*, how does *enactivism* redefine cognition against classical computational representationalism?',
    options: [
      'Cognition is not passively reconstructing an inner mirror-picture of a pre-given external world inside a brain; rather, it is embodied action—a living organism *bringing forth* a meaningful world through continuous sensorimotor *structural coupling*',
      'Enactivism holds that brains are dead static hard drives passively copying light pixels',
      'Enactivism proves biological bodies play zero role in cognitive intelligence',
      'Enactivism reduces consciousness solely to medieval Aristotelian logic',
    ],
    correctIndex: 0,
    correctExplanation:
      'Synthesizing Merleau-Ponty, Buddhist *śūnyatā*/mindfulness phenomenology, and Maturana/Varela biology, *The Embodied Mind* pioneers *enaction*: mind and world co-emerge interactively via active sensorimotor loops rather than disembodied input–symbol–output pipelines.',
    teachingTakeaway:
      'Enaction trades "brain-as-camera copying a pre-set world" for "lived body *enacting* meaning through active coupling."',
    distractorAnalysis: {
      1: {
        trapName: 'Cognitivist Inversion',
        whyTempting: 'Describes standard computationalism.',
        refutation: 'Varela, Thompson, and Rosch explicitly frame enactivism as the direct rival to passive inner-mirror representationalism.',
      },
      2: {
        trapName: 'Disembodied Error',
        whyTempting: 'None.',
        refutation: 'The entire book literally champions *The Embodied Mind*.',
      },
      3: {
        trapName: 'Historical Mix-Up',
        whyTempting: 'None.',
        refutation: 'Draws explicitly on Merleau-Ponty, Husserl, and Madhyamaka/Abhidharma phenomenology.',
      },
    },
  },
  {
    id: 'phen-q160',
    number: 160,
    tier: 'Basic',
    subfield: SF.neurophenomenologyMind,
    topic: 'Pre-Reflective vs. Reflective Self-Awareness',
    sourceAnchor: 'Dan Zahavi, Subjectivity and Selfhood (2005), Ch. 1–2; Sartre (1943) Intro §III',
    stem: 'How does phenomenology distinguish *pre-reflective* self-awareness from *reflective* self-awareness during everyday tasks like riding a bicycle?',
    options: [
      'Pre-reflective self-awareness is a tacit, non-objectifying familiarity built directly into balancing and pedaling, whereas reflective self-awareness occurs when you step back explicitly to examine yourself ("Am I leaning too far left right now?")',
      'Pre-reflective self-awareness means unconscious sleepwalking without any felt experience',
      'Reflective self-awareness occurs exclusively in infants under one year old',
      'Both phrases mean turning around physically to check a glass mirror',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pre-reflective self-awareness precedes any subject–object split within your own mind; reflection *introduces* an attentional gap by taking a prior lived phase as an explicit thematic object—always arriving slightly "late" on top of pre-reflective awareness.',
    teachingTakeaway:
      'Pre-reflective = silent *living-through*; Reflective = stepping back to *inspect* what you’re living through.',
    distractorAnalysis: {
      1: {
        trapName: 'Unconscious Confusion',
        whyTempting: '"Pre-reflective" sounds "non-conscious."',
        refutation: 'Pre-reflective experience IS vivid conscious awareness—just without explicit self-objectifying scrutiny.',
      },
      2: {
        trapName: 'Developmental Inversion',
        whyTempting: 'None.',
        refutation: 'Infants exhibit *pre-reflective* minimal self-awareness before developing mature conceptual reflection.',
      },
      3: {
        trapName: 'Optical Literalism',
        whyTempting: '"Reflection" literally suggests mirrors.',
        refutation: 'Philosophical reflection denotes cognitive self-turning inside consciousness.',
      },
    },
  },
  {
    id: 'phen-q161',
    number: 161,
    tier: 'Intermediate',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Husserl: Reell vs. Intentional Content (LU V)',
    sourceAnchor: 'Husserl, Logical Investigations V (1901), §11 & §16',
    stem: 'In the Fifth Logical Investigation, what crucial distinction does Husserl draw between the *real* (*reell*) components of a conscious act and its *intentional* object/meaning?',
    options: [
      '*Reell* contents are literal temporal parts of the concrete mental episode occurring in real time (sensuous moments, act-quality, act-matter tokens), whereas the *ideal/intentional* object (e.g., Berlin, or the number 7) is NOT a real physical or psychological piece inside consciousness',
      '*Reell* means physical granite stones outside the brain, whereas intentional means brain neurons',
      'The number 7 sits literally as a tiny psychological *reell* fragment inside the act of counting',
      'Husserl argues acts contain zero temporal parts whatsoever',
    ],
    correctIndex: 0,
    correctExplanation:
      'Husserl coins the French-rooted technical term *reell* (immanent real temporal constituent of an actual mental stream, distinct from external *real* spatial nature) specifically to prove that transcendent objects and ideal truths are *intended by*, never *pieces stuffed inside*, consciousness.',
    teachingTakeaway:
      'Your concrete mental episode is *reell* (temporal stream-parts); the number 7 or Berlin you think about is *intentional* (never stuffed inside your head).',
    distractorAnalysis: {
      1: {
        trapName: 'Reell vs. Real Conflation',
        whyTempting: 'German *reell* looks identical to English "real" (*real*).',
        refutation: 'Husserl expressly differentiates *reell* (immanent temporal component of an experience) from *real* (spatio-temporal worldly object).',
      },
      2: {
        trapName: 'Psychologistic Containment',
        whyTempting: 'Thinking of 7 seems internal.',
        refutation: 'Putting ideal numbers inside psychological *reell* moments would collapse straight back into the psychologism refuted in the Prolegomena.',
      },
      3: {
        trapName: 'Non-Temporal Act Error',
        whyTempting: 'Ideal meanings are timeless.',
        refutation: 'Concrete psychological *acts* happen in lived internal time (*reell*), even when intending timeless idealities.',
      },
    },
  },
  {
    id: 'phen-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Eidetic Reduction to Eidos Ego (CM §34)',
    sourceAnchor: 'Husserl, Cartesian Meditations (1931), §34',
    stem: 'In §34 of *Cartesian Meditations*, why does Husserl insist the transcendental reduction must be paired with an *eidetic reduction* transforming "my factual ego" into the *eidos ego*?',
    options: [
      'Because describing *my own* contingent biography would yield mere empirical diary-notes; varying my ego freely in imagination uncovers universal necessary laws governing *any possible transcendental consciousness whatsoever*',
      'Because Husserl wanted to erase personal individuality so everyone becomes a cloned robot',
      'Because factual empirical memory is completely irrelevant to human life',
      'Because §34 restricts phenomenology strictly to analyzing geometric circles rather than consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even after epoché, describing solely *what Edmund Husserl happens to feel in 1929* remains contingent factuality; applying imaginative variation elevates transcendental description to universally valid *a priori* structural laws of subjectivity (*eidos ego*).',
    teachingTakeaway:
      'Transcendental reduction opens the stream of experience; eidetic reduction turns *my* stream into universal laws of *any possible* consciousness.',
    distractorAnalysis: {
      1: {
        trapName: 'De-Individuation Caricature',
        whyTempting: 'Universal essence sounds uniform.',
        refutation: 'Studying universal laws of ego-habituality leaves concrete individual monadic histories utterly distinct.',
      },
      2: {
        trapName: 'Biographical Dismissal Error',
        whyTempting: 'Eidetic philosophy brackets contingent fact.',
        refutation: 'Genetic and generative phenomenology deeply value concrete historical life, framed through essential invariants.',
      },
      3: {
        trapName: 'Geometry-Only Trap',
        whyTempting: 'Husserl frequently illustrates eidos using triangles.',
        refutation: 'CM §34 specifically performs eidetic variation on *conscious ego-life itself* ("any conceivable ego").',
      },
    },
  },
  {
    id: 'phen-q163',
    number: 163,
    tier: 'Intermediate',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Tree in Nature vs. Perceived Tree-Sense (Ideas I §89)',
    sourceAnchor: 'Husserl, Ideas I (1913), §§88–89',
    stem: 'Why does Husserl invoke his famous example in *Ideas I* §89 that "the tree plain and simple can burn up, resolve itself into chemical elements—whereas the *sense* of this perception cannot burn"?',
    options: [
      'To prove physical trees are hallucinations made of asbestos',
      'To separate the natural physical object subjected to empirical causal combustion from the *noematic sense* (the perceived tree strictly *qua* intended phenomenon), which endures intact for structural reflection even after epoché',
      'To argue conscious memories literally prevent forest fires',
      'To claim *noesis* and *noema* are both physical carbon compounds',
    ],
    correctIndex: 1,
    correctExplanation:
      'In §89, Husserl draws the razor distinguishing natural-attitude physics from phenomenological correlation: chemical combustion destroys worldly wood, yet the *intentional sense* ("blooming apple tree perceived in joy") has no chemical flammability and remains inspectable under bracketing.',
    teachingTakeaway:
      'Wood burns in fire; *meaning* ("tree-as-perceived") never catches fire—separating physical causality from noematic structure.',
    distractorAnalysis: {
      0: {
        trapName: 'Immaterial Illusion Trap',
        whyTempting: 'Contrasting non-burning sense with wood.',
        refutation: 'Husserl explicitly acknowledges real physical trees burn chemically in nature.',
      },
      2: {
        trapName: 'Magical Idealism Error',
        whyTempting: 'None.',
        refutation: 'Noematic description suspends causal claims rather than altering forest physics.',
      },
      3: {
        trapName: 'Physicalist Conflation',
        whyTempting: 'None.',
        refutation: 'The entire point of §89 is that intentional noematic sense is categorically non-chemical.',
      },
    },
  },
  {
    id: 'phen-q164',
    number: 164,
    tier: 'Intermediate',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Double Sensation (Doppelempfindung) & Empfindnisse',
    sourceAnchor: 'Husserl, Ideas II (1952), §36',
    stem: 'When your right hand touches your left hand in Husserl’s *Ideas II* §36, what crucial phenomenon distinguishes your lived body (*Leib*) from touching a wooden desk?',
    options: [
      'Localized sensings (*Empfindnisse*) arise doubly on *both* hands simultaneously—making the left hand simultaneously a touched physical thing AND a sensing lived body (*Doppelempfindung*), whereas the wooden desk emits zero reciprocal localized sensing back at itself',
      'The wooden desk whispers tactile sensations back to its own cellulose fibers',
      'Your left hand feels totally numb like dead marble whenever touched by your right hand',
      'Double sensation occurs exclusively through visual mirrors rather than touch',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vision cannot directly see its own eyeballs seeing, yet *touch* uniquely exhibits localized double sensations (*Empfindnisse* / *Doppelempfindung*)—allowing consciousness to constitute its own body from within as both sensible object and sensing *Leib*, inspiring Merleau-Ponty’s *chiasm*.',
    teachingTakeaway:
      'Touch a desk: only one side senses. Touch your own hand: *double sensation* (*Empfindnisse*) constitutes *Leib* as sensing-sensed.',
    distractorAnalysis: {
      1: {
        trapName: 'Panpsychist Projection',
        whyTempting: 'Later Merleau-Ponty speaks metaphorically of reciprocal *Flesh*.',
        refutation: 'Husserl §36 uses double-touch specifically to contrast animate *Leib* against non-sensing inanimate objects (*Körper*).',
      },
      2: {
        trapName: 'Anesthesia Fabrication',
        whyTempting: 'None.',
        refutation: 'Healthy touch produces unmistakable reversible sensation across both hands.',
      },
      3: {
        trapName: 'Visual Substitution Error',
        whyTempting: 'Eyes look at mirrors.',
        refutation: 'Husserl explicitly notes *sight lacks localized Empfindnisse*—making *touch* uniquely foundational for constituting *Leib*.',
      },
    },
  },
  {
    id: 'phen-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Crisis §2 — Positivism’s "Decapitation" of Philosophy',
    sourceAnchor: 'Husserl, The Crisis of European Sciences (1936), §§1–3',
    stem: 'In §2 of *The Crisis of European Sciences*, why does Husserl write that "merely fact-minded sciences make merely fact-minded people," accusing positivism of "decapitating" philosophy?',
    options: [
      'Because positivism reduces rationality solely to quantifying empirical facts and mathematical techniques—silencing foundational questions about human meaning, ethical value, and reason’s responsibility in history',
      'Because empirical physicists banned philosophy books from all public libraries in 1935',
      'Because Husserl wanted laboratory chemists to stop measuring atomic weights',
      'Because positivism invented Cartesian metaphysical substance dualism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Written against rising European irrationalism in the mid-1930s, *Crisis* §§1–3 argues that stripping reason down to instrumental fact-tallying abandons humanity’s deepest existential questions ("meaning or meaninglessness of whole human existence") to arbitrary myth and barbarism.',
    teachingTakeaway:
      'Facts alone tell you *how* instruments run, never *why* human existence matters—narrow scientism decapitates reason.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Fabrication',
        whyTempting: 'Nazi censorship actually hit Husserl personally in 1933–38.',
        refutation: 'Husserl’s phrase "decapitates philosophy" critiques intellectual *positivism*, not literal physical book bans.',
      },
      2: {
        trapName: 'Anti-Chemistry Strawman',
        whyTempting: 'Critiquing "fact-minded science" sounds hostile to labs.',
        refutation: 'Husserl praises modern empirical sciences’ rigor—attacking solely positivistic *exclusivism*.',
      },
      3: {
        trapName: 'Doctrinal Mismatch',
        whyTempting: 'None.',
        refutation: 'Positivism (Comte, Mach, Vienna Circle) bitterly rejected Cartesian metaphysics.',
      },
    },
  },
  {
    id: 'phen-q166',
    number: 166,
    tier: 'Intermediate',
    subfield: SF.intersubjectivitySocial,
    topic: 'Max Scheler: Four Ascending Value-Modalities',
    sourceAnchor: 'Max Scheler, Formalism in Ethics and Non-Formal Ethics of Values (1913–16), Part I Ch. 2 §5',
    stem: 'In Max Scheler’s *Formalism in Ethics*, what are the four ascending objective ranks of values grasped by intentional *preferring* (*Vorziehen*), from lowest to highest?',
    options: [
      'Sensory (pleasant/unpleasant) → Vital (noble/vulgar, health) → Spiritual (aesthetic beauty, justice, truth) → The Holy vs. Unholy',
      'Monetary price → Political popularity → Physical muscle strength → Sensory candy',
      'Utilitarian pleasure → Kantian contradiction → Biological instinct → Mathematical axioms',
      'Scheler argues all values sit on one completely flat horizontal plane',
    ],
    correctIndex: 0,
    correctExplanation:
      'Scheler proves objective ethical ranking via depth of fulfillment, indivisibility, and independence: sensory pleasure sits lowest, beneath vital vitality/courage, beneath spiritual truth/beauty/justice, crowned by sacred values of the Holy.',
    teachingTakeaway:
      'Scheler’s ladder of *Wertfühlen*: Pleasure < Vitality < Truth/Beauty/Justice < The Sacred.',
    distractorAnalysis: {
      1: {
        trapName: 'Bourgeois Inversion',
        whyTempting: 'Modern culture elevates wealth and power.',
        refutation: 'Scheler diagnoses prioritizing utilitarian/sensory goods over spiritual/vital ones as an *inversion* of the true *ordo amoris*.',
      },
      2: {
        trapName: 'Eclectic Mix-Up',
        whyTempting: 'Combines ethics traditions.',
        refutation: 'Scheler specifically builds an independent phenomenological taxonomy contrasting against both Kant and Mill.',
      },
      3: {
        trapName: 'Flat Egalitarianism Error',
        whyTempting: 'None.',
        refutation: 'Strict non-arbitrary hierarchical *ranking* (*Rangordnung*) is the structural spine of Scheler’s value-ethics.',
      },
    },
  },
  {
    id: 'phen-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: SF.intersubjectivitySocial,
    topic: 'Alfred Schutz: Reciprocity of Perspectives',
    sourceAnchor: 'Alfred Schutz, Collected Papers I (1962), pp. 11–12',
    stem: 'What two implicit idealizations constitute Alfred Schutz’s "general thesis of reciprocal perspectives" enabling strangers to take a common objective world for granted?',
    options: [
      'The *interchangeability of standpoints* ("if I stood where you stand, I’d see roughly what you see") and the *congruency of the systems of relevances* (bracketing biographical differences as practically irrelevant for the task at hand)',
      'Claiming two people occupy identical biological skulls and share identical childhood memories',
      'Demanding everyone prove Cartesian realism deductively before speaking at a bus stop',
      'Eliminating all individual perspective completely via hypnotism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because your *Here* is never literally my *Here* and your biography differs from mine, social coordination relies on two pragmatic idealizations: assuming we’d swap views if we swapped chairs, and treating private biographical quirks as irrelevant for shared action.',
    teachingTakeaway:
      'Everyday intersubjectivity assumes two quiet deals: "If I stood there I’d see it too," and "Our private pasts don’t derail this shared task."',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Identity Error',
        whyTempting: 'Reciprocity sounds like identical viewpoints.',
        refutation: 'Schutz stresses our biographical situations *actually remain unique*—which is precisely why pragmatic *idealizations* are needed.',
      },
      2: {
        trapName: 'Philosophical Skepticism Error',
        whyTempting: 'None.',
        refutation: 'Ordinary life operates via taken-for-granted practical trust, never formal Cartesian proof.',
      },
      3: {
        trapName: 'Hypnotic Fabrication',
        whyTempting: 'None.',
        refutation: 'Schutz analyzes everyday commonsense rational assumptions.',
      },
    },
  },
  {
    id: 'phen-q168',
    number: 168,
    tier: 'Intermediate',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Signs (Zeichen) Lighting Up Worldhood (§17)',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §17',
    stem: 'In §17 of *Being and Time*, why does Heidegger select an automobile turn-signal arrow (*Zeichen* / sign) as an illuminating special item of equipment?',
    options: [
      'Because a sign is an item of ready-to-hand equipment whose explicit purpose is *to indicate*—making the normally silent, backgrounded referential totality of streets, drivers, and caution suddenly stand out explicitly within practical coping itself',
      'Because Heidegger thinks every physical object in nature is a linguistic word',
      'Because turn signals demonstrate Cartesian pineal glands inside automobiles',
      'Because signs exist only as theoretical present-at-hand geometric vectors',
    ],
    correctIndex: 0,
    correctExplanation:
      'While most tools hide seamlessly inside use unless broken, a *sign* (like a flashing turn blinker or knot on a handkerchief) works *precisely by pointing out* the broader environmental network of safety, intersections, and fellow drivers so we orient practically.',
    teachingTakeaway:
      'A sign is a tool built specifically to *light up the surrounding world-web* cleanly without needing a broken hammer.',
    distractorAnalysis: {
      1: {
        trapName: 'Pan-Linguistic Reduction',
        whyTempting: 'Signs evoke semiotics and language.',
        refutation: 'Heidegger explicitly separates practical *Zeichen* (arrows, flags, boundary stones) from verbal linguistic assertions.',
      },
      2: {
        trapName: 'Cartesian Intrusion',
        whyTempting: 'None.',
        refutation: 'Signs operate entirely within engaged *In-der-Welt-sein*.',
      },
      3: {
        trapName: 'Vorhandenheit Misplacement',
        whyTempting: 'Signs make contexts explicit.',
        refutation: 'Heidegger insists signs *remain fundamentally ready-to-hand*—you brake or turn smoothly rather than staring at the blinker’s plastic chemistry.',
      },
    },
  },
  {
    id: 'phen-q169',
    number: 169,
    tier: 'Intermediate',
    subfield: SF.existentialEmbodied,
    topic: 'Merleau-Ponty: Speech Accomplishes Thought',
    sourceAnchor: 'Maurice Merleau-Ponty, Phenomenology of Perception (1945), Part I, Ch. 6',
    stem: 'How does Merleau-Ponty overturn the classical "container" model of language in *The Body as Expression, and Speech*?',
    options: [
      'By arguing speech is NOT an arbitrary acoustic label pasted onto a silent pre-formed thought inside the skull—rather, expressive *speech accomplishes thought*, discovering and crystallizing meaning *in* the bodily gesture of speaking itself',
      'By claiming human thoughts are wholly impossible unless typed on mechanical typewriters',
      'By endorsing Pavlovian conditioning where words are empty parrot-noises devoid of sense',
      'By proving deaf or silent thinkers lack intentional consciousness completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both empiricism (words = conditioned acoustic habits) and intellectualism (words = external tags on fully baked silent thoughts) miss living speech: just as an orator or writer discovers what she truly meant *while formulating the sentence*, speech is embodied meaning-gestation.',
    teachingTakeaway:
      'Speech doesn’t merely mail pre-wrapped thoughts; speaking *realizes and completes* thought as a bodily gesture.',
    distractorAnalysis: {
      1: {
        trapName: 'Technological Literalism',
        whyTempting: 'Merleau-Ponty uses the typewriter to explain bodily habit.',
        refutation: 'Expressive gesture spans voice, writing, painting, and sign.',
      },
      2: {
        trapName: 'Empiricist Inversion',
        whyTempting: 'Ch. 6 opens by surveying aphasia and behaviorist conditioning.',
        refutation: 'Merleau-Ponty refutes empty parrot-association models rigorously.',
      },
      3: {
        trapName: 'Auditory Ableism Error',
        whyTempting: '"Speech" (*parole*) sounds strictly vocal.',
        refutation: 'Merleau-Ponty grounds linguistic expression in *bodily gesture* universally—encompassing sign, music, and visual expression.',
      },
    },
  },
  {
    id: 'phen-q170',
    number: 170,
    tier: 'Intermediate',
    subfield: SF.alterityHermeneutics,
    topic: 'Gadamer: Aesthetics as Play (Spiel)',
    sourceAnchor: 'Hans-Georg Gadamer, Truth and Method (1960), Part I.2.1',
    stem: 'Why does Gadamer take the phenomenon of *play* (*Spiel*) as the ontological clue to understanding works of art in *Truth and Method*?',
    options: [
      'Because just as players do not invent a game solely inside private subjective brains—rather, the game draws players into its own back-and-forth rhythm—an artwork’s truth happens as an ongoing transformative *event* engaging its spectators, refuting Kantian "mere subjective aesthetic pleasure"',
      'Because Gadamer believes art is trivial childish amusement devoid of cognitive truth',
      'Because artists play dice randomly without craft or tradition',
      'Because aesthetic beauty exists solely inside detached museum temperature gauges',
    ],
    correctIndex: 0,
    correctExplanation:
      'Attacking "aesthetic differentiation" (treating art as mere subjective amusement divorced from real knowledge), Gadamer uses *Spiel* to show the artwork holds primacy over any single viewer’s private consciousness, revealing truth afresh in every performance or reading.',
    teachingTakeaway:
      'In Gadamer’s *Spiel*, you don’t merely judge an artwork from outside—the artwork plays *you* into a shared event of truth.',
    distractorAnalysis: {
      1: {
        trapName: 'Trivialization Error',
        whyTempting: 'English "play" sounds frivolous.',
        refutation: 'Gadamer explicitly writes play requires *sacred seriousness*—someone who refuses to play seriously spoils the game.',
      },
      2: {
        trapName: 'Aleatory Literalism',
        whyTempting: '"Game" suggests chance.',
        refutation: 'Gadamer analyzes structured rules, self-presentation (*Selbstdarstellung*), and transformation into structure (*Verwandlung ins Gebilde*).',
      },
      3: {
        trapName: 'Museum Alienation Error',
        whyTempting: 'Artworks hang in museums.',
        refutation: 'Gadamer fiercely critiques "aesthetic consciousness" for imprisoning art inside isolated museums stripped of world-truth.',
      },
    },
  },
  {
    id: 'phen-q171',
    number: 171,
    tier: 'Intermediate',
    subfield: SF.alterityHermeneutics,
    topic: 'Levinas: Metaphysical Desire vs. Biological Need',
    sourceAnchor: 'Emmanuel Levinas, Totality and Infinity (1961), Section I.A',
    stem: 'In the opening pages of *Totality and Infinity*, how does Emmanuel Levinas differentiate *Metaphysical Desire* (directed toward the Other/Infinite) from ordinary *Need* (like hunger or thirst)?',
    options: [
      '*Need* seeks to absorb and assimilate something lacking so satisfaction extinguishes the hunger, whereas *Metaphysical Desire* aims toward an unmasterable alterity beyond myself—so approaching the Other *deepens* rather than fills or extinguishes Desire',
      '*Need* applies solely to moral duties, whereas *Metaphysical Desire* means physical craving for chocolate',
      'Both phrases mean identical egoistic drives seeking total self-satisfaction',
      'Levinas insists biological needs like hunger are wicked illusions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Need starts in emptiness and returns everything to the self ("I eat the bread, turning it into me"); Metaphysical Desire arises out of an already nourished, satisfied ego summoned toward the radically Invisible Other—feeding on its own hunger rather than swallowing the Other.',
    teachingTakeaway:
      '*Need* swallows what it lacks until full; *Desire* for the Other grows *deeper* the closer you draw.',
    distractorAnalysis: {
      1: {
        trapName: 'Term Inversion Trap',
        whyTempting: 'Ordinary English uses "desire" for physical cravings.',
        refutation: 'Levinas strictly reserves *Desire* (*Désir*, capitalized) for ethical aspiration toward Infinity, contrasting it with biological *Need* (*Besoin*).',
      },
      2: {
        trapName: 'Egoistic Collapse',
        whyTempting: 'Both sound motivational.',
        refutation: 'Levinas uses this exact contrast to separate self-returning economy (*Need*) from self-transcending ethics (*Desire*).',
      },
      3: {
        trapName: 'Ascetic Misreading',
        whyTempting: 'He elevates Desire above Need.',
        refutation: 'Levinas celebrates satisfying bodily needs via joyful *jouissance* and insists feeding the hungry Other is concrete ethics.',
      },
    },
  },
  {
    id: 'phen-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: SF.neurophenomenologyMind,
    topic: 'Varela’s Neurophenomenology vs. Gallagher’s Front-Loaded Phenomenology',
    sourceAnchor: 'Shaun Gallagher, "Phenomenology and Experimental Design" (2003); Gallagher & Zahavi (2008)',
    stem: 'What pragmatic methodological difference distinguishes Shaun Gallagher’s *front-loaded phenomenology* from Francisco Varela’s original 1996 *neurophenomenology* protocol?',
    options: [
      'Varela’s method trains experimental subjects directly in disciplined first-person epoché/reporting during trials, whereas Gallagher’s *front-loaded* method embeds already-validated phenomenological distinctions (like agency vs. ownership) directly into experimental task contrasts without needing trained phenomenological participants',
      'Varela forbids neuroimaging completely, whereas Gallagher forbids speaking to subjects',
      'Front-loaded phenomenology relies exclusively on trained Tibetan monks in every trial',
      'Both methods yield results solely from philosophical armchairs without experimental labs',
    ],
    correctIndex: 0,
    correctExplanation:
      'While highly effective, Varela’s trained-observer protocol takes weeks of participant training; Gallagher’s *front-loaded* paradigm scales smoothly across clinical and neurotypical cohorts by letting phenomenological rigor structure task conditions upfront.',
    teachingTakeaway:
      'Varela trains the *participant* in phenomenology; Gallagher builds phenomenology straight into the *experiment design*.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Lab Strawman',
        whyTempting: 'None.',
        refutation: 'Both Varela and Gallagher actively integrate EEG/fMRI neuroimaging labs.',
      },
      2: {
        trapName: 'Protocol Swap Trap',
        whyTempting: 'Varela worked closely with contemplative practitioners and Antoine Lutz.',
        refutation: 'Requiring long contemplative training characterizes Varela-style *neurophenomenology* (not Gallagher’s front-loaded alternative).',
      },
      3: {
        trapName: 'Armchair Caricature',
        whyTempting: 'Classical phenomenology rarely ran fMRI scanners.',
        refutation: 'Both methodologies represent empirical-experimental breakthroughs in contemporary cognitive science.',
      },
    },
  },
  {
    id: 'phen-q173',
    number: 173,
    tier: 'Intermediate',
    subfield: SF.neurophenomenologyMind,
    topic: 'Claire Petitmengin: Evocation State in Micro-Phenomenology',
    sourceAnchor: 'Claire Petitmengin (2006); Bitbol & Petitmengin (2013)',
    stem: 'In Claire Petitmengin’s micro-phenomenological interviewing technique, what marks a genuine state of *evocation* (when an interviewee successfully re-inhabits a specific past experience)?',
    options: [
      'Slowing down speech, shifting eye gaze away from the interviewer into sensory distance, switching into present-tense concrete sensory verbs ("I feel... I hear..."), and describing *how* an experience unfolded rather than generalizing *why*',
      'Reciting an abstract psychological textbook summary fluently in fast past-tense generalizations',
      'Explaining what philosophers usually think about consciousness in general',
      'Inventing fictional future adventures never actually lived',
    ],
    correctIndex: 0,
    correctExplanation:
      'Petitmengin documents observable verbal and non-verbal markers (unfocused gaze, slowed cadence, present-tense sensory concreteness) signaling the subject has shifted out of conceptual commentary back into reliving a singular pre-reflective moment.',
    teachingTakeaway:
      'Gaze unfocuses, verbs flip to *present tense*, and abstract "I always think..." turns into *"Right here, I notice..."*—that’s evocation.',
    distractorAnalysis: {
      1: {
        trapName: 'Satellite-Judgment Trap',
        whyTempting: 'Articulate summaries sound reliable.',
        refutation: 'Fast past-tense generalizations are textbook *satellite judgments* concealing actual micro-lived texture.',
      },
      2: {
        trapName: 'Theoretical Drift',
        whyTempting: 'Philosophy classes prize general claims.',
        refutation: 'Micro-phenomenology deliberately anchors interviews in *one* singular dated experience.',
      },
      3: {
        trapName: 'Confabulation Error',
        whyTempting: 'Critics worry interviews prompt invented memories.',
        refutation: 'Content-free *how* prompts coupled with sensory-temporal cross-checking specifically prevent fabricated future tales.',
      },
    },
  },
  {
    id: 'phen-q174',
    number: 174,
    tier: 'Advanced',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Husserl: Objectifying vs. Non-Objectifying Acts (LU V §16–41)',
    sourceAnchor: 'Husserl, Logical Investigations V (1901), §§16, 37–41',
    stem: 'Why does Husserl revise Brentano’s slogan ("every mental act is either a presentation or founded on a presentation") into the Fifth Investigation thesis that non-objectifying acts (wishing, fearing, delighting) must be founded on *objectifying acts*?',
    options: [
      'Because a desire or joy cannot aim at thin air without an objectifying act (perceiving or judging *what* is desired or feared) supplying its intentional *matter*—meaning you cannot *fear* something without simultaneously apprehending that target via an objectifying presentation or judgment',
      'Because Husserl claims human beings never experience joy, fear, or desire',
      'Because objectifying acts exist solely inside pure physics rather than psychology',
      'Because wishing and fearing destroy all intentional directedness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Refining Brentano’s ambiguous term "presentation" (*Vorstellung*), Husserl isolates *objectifying acts* (both nominal presentations and propositional judgments) as the sole primary matter-providers enabling non-objectifying affective/volitional stances to intend an object.',
    teachingTakeaway:
      'To *fear* a storm or *wish* for spring, an underlying *objectifying act* must first present the storm or spring to fear or wish.',
    distractorAnalysis: {
      1: {
        trapName: 'Affective Erasure Error',
        whyTempting: 'Elevating objectifying acts sounds purely intellectual.',
        refutation: 'Husserl acknowledges rich affective and volitional life—analyzing strictly how feeling and willing *integrate* cognitive presentation.',
      },
      2: {
        trapName: 'Category Misplacement',
        whyTempting: '"Objectifying" sounds like physical objects.',
        refutation: 'Objectifying acts are *intentional mental acts* (perceiving, conceiving, judging).',
      },
      3: {
        trapName: 'Non-Intentionality Error',
        whyTempting: 'Some critics treat emotions as blind bodily throbs.',
        refutation: 'Husserl expressly argues genuine emotions *are* intentional—precisely via their founding objectifying base.',
      },
    },
  },
  {
    id: 'phen-q175',
    number: 175,
    tier: 'Advanced',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Transcendental Idealism vs. Berkeleyan Idealism',
    sourceAnchor: 'Husserl, Cartesian Meditations (1931), §41; Ideas I §55',
    stem: 'In *Cartesian Meditations* §41, how does Husserl prevent his self-declared *transcendental idealism* from collapsing into George Berkeley’s subjective *esse est percipi* ("to be is to be perceived")?',
    options: [
      'Husserl maintains physical objects exist inside the spatial transcendent world *as real unities of sense* that exceed any single finite mind’s actual perceptions—arguing only that the *meaning* "real transcendent being" cannot intelligibly signify something wholly unrelated in principle to *possible* intersubjective verification and constitution',
      'Husserl secretly concedes Berkeley was completely right that trees disappear when everyone blinks',
      'Husserl adopts mechanical materialism denying conscious subjectivity constitutes sense',
      'Husserl appeals to Berkeley’s divine mind continuously hallucinating mountains for humans',
    ],
    correctIndex: 0,
    correctExplanation:
      'Far from reducing mountains to private sensory patches inside my head, Husserl insists *transcendental* idealism explains *how* genuine mind-independent physical objectivity is constituted intersubjectively—while rejecting the contradictory notion of an in-principle *un-experienceable* "thing-in-itself."',
    teachingTakeaway:
      'Berkeley shrinks rocks into *inner sensations*; Husserl keeps rocks *publicly transcendent* while tying "being real" to possible intersubjective verification.',
    distractorAnalysis: {
      1: {
        trapName: 'Berkeleyan Collapse',
        whyTempting: 'Both use the label "idealism."',
        refutation: 'Husserl explicitly critiques psychological/subjective idealism (Berkeley and Hume) for collapsing transcendent spatiality into immanent mental impressions.',
      },
      2: {
        trapName: 'Materialist Overcorrection',
        whyTempting: 'Defending real trees sounds realist.',
        refutation: 'Husserl explicitly affirms *transcendental* idealism in §41, balancing realism inside the natural attitude with constitutional correlation under epoché.',
      },
      3: {
        trapName: 'Theological Shortcut Trap',
        whyTempting: 'Husserl mentions God briefly in *Ideas I* §58.',
        refutation: 'Husserl explicitly brackets theological hypotheses under epoché rather than relying on Berkeley’s God to hold furniture upright.',
      },
    },
  },
  {
    id: 'phen-q176',
    number: 176,
    tier: 'Advanced',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Neutrality Modification vs. Phantasy (Ideas I §111)',
    sourceAnchor: 'Husserl, Ideas I (1913), §111',
    stem: 'In §111 of *Ideas I*, why does Husserl sharply distinguish *phantasy* (imagining a centaur) from *pure neutrality modification* (suspending existence-positing on an observed painting or under epoché)?',
    options: [
      'Phantasy creates a *quasi-positing* imaginary world capable of indefinite playful variation and iteration (imagining someone imagining a dragon), whereas pure neutrality modification simply *neutralizes* an act once without producing a repeatable "make-believe" double',
      'Phantasy applies only to past historical facts, whereas neutrality creates fictional dragons',
      'Neutrality modification can be repeated infinitely inside itself (neutralizing a neutralized act), whereas phantasy cannot',
      'Husserl argues both terms refer identically to night dreaming',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a famously subtle §111 distinction: phantasy is *the neutrality modification of presentification (re-presentation)* admitting infinite nesting ("I imagine reading a novel about a wizard imagining a dragon"), whereas neutralizing a belief leaves *pure non-positing* that cannot be neutralized a second time.',
    teachingTakeaway:
      'You can *imagine* imagining a dragon (phantasy nests infinitely); you can’t *neutralize* an already neutralized bracket twice (§111).',
    distractorAnalysis: {
      1: {
        trapName: 'Role Reversal',
        whyTempting: 'Both suspend real worldly commitment.',
        refutation: 'Phantasy constructs quasi-fictional worlds; neutrality modification merely suspends positing on *given* phenomena.',
      },
      2: {
        trapName: 'Iteration Reversal Trap',
        whyTempting: '§111 hinges specifically on iterability (*Wiederholbarkeit*).',
        refutation: 'Husserl proves the exact reverse: *phantasy* iterates infinitely, while *neutrality* is a one-step off-switch that cannot be re-applied to itself.',
      },
      3: {
        trapName: 'Sleep Collapse',
        whyTempting: 'None.',
        refutation: '§111 analyzes waking intentional structures of art, fiction, and epoché.',
      },
    },
  },
  {
    id: 'phen-q177',
    number: 177,
    tier: 'Advanced',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Retroactive Crossing-Out (Durchstreichung) in Passive Synthesis',
    sourceAnchor: 'Husserl, Passive Synthesis (Hua XI), §§5–7; Experience and Judgment §21',
    stem: 'In Husserl’s famous wax-mannequin example (mistaking a lifelike shop-window wax figure for a real woman until noticing motionless glass eyes), what temporal reorganization occurs across the perceptual stream?',
    options: [
      'Conflicting sensory profiles trigger retroactive *crossing-out* (*Durchstreichung*): not only does the current perception flip to "wax mannequin," but the retained past phases get re-interpreted backward ("I was looking at wax all along, not a living person")',
      'Consciousness completely deletes the past five seconds of memory so you have amnesia',
      'Both "living woman" and "wax mannequin" exist simultaneously as equally valid physical truths',
      'Logical inference solves the mistake purely from dictionary definitions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Doubt initially leaves two competing perceptual apprehensions oscillating over the same mannequin; once closer profiles confirm "mannequin," *Durchstreichung* crosses out "human" retroactively across retained *Abschattungen* while keeping the identical spatial object-pole intact.',
    teachingTakeaway:
      'Discovering a "person" was a mannequin rewrites *even your retained past seconds* retroactively (*Durchstreichung*).',
    distractorAnalysis: {
      1: {
        trapName: 'Amnesia Distortion',
        whyTempting: '"Crossing-out" sounds like erasing memory.',
        refutation: 'Husserl stresses you *still remember* feeling fooled—you cross out its existential *validity*, never its occurrence.',
      },
      2: {
        trapName: 'Contradiction Tolerance Error',
        whyTempting: 'During brief hesitation, *doubt* holds both open.',
        refutation: 'Resolution specifically *negates* one interpretation in favor of harmonious perceptual consistency.',
      },
      3: {
        trapName: 'Dictionary Substitution',
        whyTempting: 'None.',
        refutation: 'The conflict happens pre-linguistically at the level of passive perceptual profiles.',
      },
    },
  },
  {
    id: 'phen-q178',
    number: 178,
    tier: 'Advanced',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: The Universal A Priori of Correlation (Crisis §48)',
    sourceAnchor: 'Husserl, The Crisis of European Sciences (1936), §48 (incl. famous Footnote)',
    stem: 'Why does Husserl describe the "universal *a priori* of correlation between experienced object and manners of givenness" in *The Crisis* §48 as his lifelong philosophical breakthrough dating back to 1898?',
    options: [
      'Because *every* conceivable kind of entity—stone, number, artwork, molecule, person—displays an essential lawful correlation between *what* it is and *how* consciousness can possibly experience and verify it, ending the false gap between "subjective mind" and "unrelated reality"',
      'Because he discovered statistical Pearson correlation coefficients in 1898',
      'Because objects create consciousness causally like radio transmitters',
      'Because §48 argues human experience correlates solely with chaotic illusions',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a deeply personal footnote to §48, Husserl recalls his 1898 shock upon grasping the *universal correlational a priori*: phenomenology never studies isolated subjects OR isolated bare objects, but the invariant *how-of-givenness* binding each object-region to its constitutive modes.',
    teachingTakeaway:
      'Husserl’s 1898 Eureka: *Object type* and *mode of givenness* always interlock in lawful correlation—never mind-without-world or world-without-access.',
    distractorAnalysis: {
      1: {
        trapName: 'Statistical Pun',
        whyTempting: '"Correlation" is standard statistics terminology.',
        refutation: 'Husserlian correlation is an *essential intentional a priori*, not empirical bivariate scatterplots.',
      },
      2: {
        trapName: 'Naturalistic Causality Trap',
        whyTempting: 'Perception involves physical light hitting eyes.',
        refutation: 'Correlation under epoché investigates *sense-constitution*, explicitly bracketing physical causal transmission models.',
      },
      3: {
        trapName: 'Skeptical Inversion',
        whyTempting: 'None.',
        refutation: 'Correlation secures objective reality’s intelligibility across every region of knowledge.',
      },
    },
  },
  {
    id: 'phen-q179',
    number: 179,
    tier: 'Advanced',
    subfield: SF.intersubjectivitySocial,
    topic: 'Edith Stein: Fourfold Stratification of the Human Person',
    sourceAnchor: 'Edith Stein, On the Problem of Empathy (1917), Ch. 3–4; Philosophy of Psychology and the Humanities (1922)',
    stem: 'In Edith Stein’s phenomenological anthropology (*On the Problem of Empathy* and *Individual and Community*), what distinguishes *psychic causality* from *spiritual motivation* (*Geist*) inside the human person?',
    options: [
      'The *psyche* experiences causal fluctuations in vital energy (exhaustion, irritability, mood swings), whereas the *spiritual person* (*Geist*) responds rationally and freely to *meaningful motives*—allowing a weary researcher to keep working out of dedication despite low vital energy',
      'Stein argues spiritual motivation means mediumistic séances communicating with ghosts',
      'Causal biology determines every rational choice with zero room for *Geist* motivation',
      'Stein reduces human persons solely to two layers: physical bones and chemical water',
    ],
    correctIndex: 0,
    correctExplanation:
      'Extending Husserl’s *Ideas II* (which Stein herself transcribed and edited!), Stein layers the person across physical *Körper*, living *Leib*, causal *psyche* (vital *Lebenskraft*), and free *Geist* governed by intelligible meaning-connections (*motivation*) rather than mechanical pushes.',
    teachingTakeaway:
      'Fatigue drains *psychic* vitality causally; meaning sparks *spiritual* motivation freely—why tired people still rise for justice.',
    distractorAnalysis: {
      1: {
        trapName: 'Occult Literalism',
        whyTempting: 'English "spiritual" suggests ghostly mysticism.',
        refutation: 'German *Geist* in Husserl, Stein, and Scheler denotes rational, cultural, aesthetic, and ethical meaning-responsiveness.',
      },
      2: {
        trapName: 'Naturalist Reduction',
        whyTempting: 'Psychology emphasizes causal drives.',
        refutation: 'Stein explicitly distinguishes causal *lifeforce* depletion from *motivated* intentional acts of *Geist*.',
      },
      3: {
        trapName: 'Physicalist Erasure',
        whyTempting: 'None.',
        refutation: 'Stein explicitly argues multi-layered non-reductionism across *Körper*, *Leib*, *Seele*, and *Geist*.',
      },
    },
  },
  {
    id: 'phen-q180',
    number: 180,
    tier: 'Advanced',
    subfield: SF.intersubjectivitySocial,
    topic: 'Max Scheler: Emotional Identification (Einsfühlung) vs. Mitgefühl',
    sourceAnchor: 'Max Scheler, The Nature of Sympathy (1923), Part I, Ch. 2 §3',
    stem: 'How does Max Scheler distinguish *emotional identification* (*Einsfühlung*—such as ritual Dionysian fusion or hypnotic absorption) from genuine *fellow-feeling* (*Mitgefühl*)?',
    options: [
      'In *Einsfühlung*, the boundary separating self and other dissolves temporarily into one submerged vital stream, whereas *Mitgefühl* strictly preserves conscious awareness of two distinct persons—recognizing your pain *as yours* even while caring deeply',
      '*Einsfühlung* is cold detached logic, whereas *Mitgefühl* is hypnotic crowd madness',
      'Scheler celebrates *Einsfühlung* as the highest form of ethical morality above love',
      'Both terms denote purely solitary sadness experienced alone in a locked room',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Nature of Sympathy*, Scheler classifies *Einsfühlung* (e.g., ecstatic cultic fusion, certain mother–infant or pathological hypnotic identifications) as an extreme limit of *vital* merger—useful for understanding archaic solidarity yet distinct from spiritual/personal *Mitgefühl* and love.',
    teachingTakeaway:
      '*Einsfühlung* melts two selves into one vital trance; *Mitgefühl* preserves two distinct faces meeting in care.',
    distractorAnalysis: {
      1: {
        trapName: 'Definition Reversal',
        whyTempting: 'German *Eins* ("one") vs *Mit* ("with").',
        refutation: '*Eins-fühlung* ("feeling-as-one") is the boundary-dissolving merger; *Mit-gefühl* ("feeling-with") preserves personal distance.',
      },
      2: {
        trapName: 'Value Hierarchy Error',
        whyTempting: 'Scheler analyzes *Einsfühlung* sympathetically as real vital experience.',
        refutation: 'Scheler warns explicitly against romanticizing *Einsfühlung* above personal spiritual love and moral *Mitgefühl*, noting identification stays rooted in sub-personal vital impulse.',
      },
      3: {
        trapName: 'Solitary Misreading',
        whyTempting: 'None.',
        refutation: 'Both are explicitly intersubjective affective phenomena.',
      },
    },
  },
  {
    id: 'phen-q181',
    number: 181,
    tier: 'Advanced',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Bewandtnis & The Ultimate Worum-willen (§18)',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §18',
    stem: 'In §18 of *Being and Time*, how does Heidegger prevent the practical chain of tool-references ("hammer *in-order-to* drive nails *in-order-to* build shelter *in-order-to*...") from spiraling into an infinite meaningless regress?',
    options: [
      'Every equipmental chain terminates ultimately in a *for-the-sake-of-which* (*Worum-willen*)—which is always a possible way for *Dasein itself* to exist (such as being a shelter-dweller, caregiver, or builder)—anchoring all instrumental usefulness in existential Care',
      'The chain terminates in a bare neutral present-at-hand physical atom',
      'The chain stops arbitrarily at whatever tool costs the most money',
      'Heidegger admits the regress is vicious and concludes equipment has zero real meaning',
    ],
    correctIndex: 0,
    correctExplanation:
      'While equipment exists *for* (*um-zu*) tasks, Dasein itself is never just a tool used for something higher—Dasein is the ultimate *Worum-willen* ("for-the-sake-of-which") whose self-interpretive existential projects confer significance on the entire workshop.',
    teachingTakeaway:
      'Tools point "in-order-to" other tools until hitting Dasein’s *for-the-sake-of-which* (*Worum-willen*)—ending instrumental regress in existential Care.',
    distractorAnalysis: {
      1: {
        trapName: 'Physicalist Foundation Trap',
        whyTempting: 'Physics seeks ultimate bottom particles.',
        refutation: 'Atoms are *Vorhandenheit* abstractions and cannot supply purposive practical intelligibility.',
      },
      2: {
        trapName: 'Economic Reduction',
        whyTempting: 'Workshops interact with commerce.',
        refutation: 'Market price presupposes Dasein’s existential projects rather than grounding them.',
      },
      3: {
        trapName: 'Nihilist Misreading',
        whyTempting: 'No external Platonic Good grounds the hammer.',
        refutation: '§18 proves significance IS coherent—precisely through Dasein’s self-anchoring *Worum-willen*.',
      },
    },
  },
  {
    id: 'phen-q182',
    number: 182,
    tier: 'Advanced',
    subfield: SF.existentialEmbodied,
    topic: 'Sartre: Concrete Relations with Others (Love, Masochism, Sadism, Hate)',
    sourceAnchor: 'Jean-Paul Sartre, Being and Nothingness (1943), Part III, Ch. 3',
    stem: 'In *Being and Nothingness* Part III Ch. 3, why does Sartre diagnose human intimacy—from romantic *love* to *desire*, *sadism*, and *hate*—as a tragic oscillating circle of frustration?',
    options: [
      'Because whether trying to absorb the Other’s freedom freely (*love/masochism*) or reduce the Other into helpless flesh (*desire/sadism*), each project tries incompatibly to master a free *subject* while still demanding *free* recognition—forcing each relation to collapse back into subject–object alienation',
      'Because Sartre thinks biological hormones dictate robotic mating habits without choice',
      'Because Sartre argues people have zero bodily interaction with one another',
      'Because loving relationships smoothly fuse two *pour-soi* freedoms into one harmonious divine consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'In love, I want the Other to choose me *freely* yet permanently as their absolute world-value—an impossible contradiction; flipping to desire/sadism tries reducing the Other to mere flesh, yet the moment they become pure meat, the free consciousness I wanted to conquer vanishes!',
    teachingTakeaway:
      'Sartre’s tragic loop: reduce the Other to a *thing* and nobody free remains to value you; let them stay *free* and they can always look away.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Determinism Error',
        whyTempting: 'Sartre analyzes sexual desire closely.',
        refutation: 'Sartre explicitly insists desire is an existential project of consciousness, never blind biological reflex.',
      },
      2: {
        trapName: 'Disembodied Error',
        whyTempting: 'None.',
        refutation: 'Part III Ch. 2–3 focuses intensely on caresses, incarnation, and flesh.',
      },
      3: {
        trapName: 'Hegelian Harmony Myth',
        whyTempting: 'Sartre adapts Hegel’s master–slave dialectic.',
        refutation: 'In *Being and Nothingness*, Sartre explicitly *rejects* peaceful mutual synthesis ("hell is other people" in *No Exit*), though Beauvoir and late Sartre open paths toward reciprocal solidarity.',
      },
    },
  },
  {
    id: 'phen-q183',
    number: 183,
    tier: 'Advanced',
    subfield: SF.alterityHermeneutics,
    topic: 'Paul Ricoeur: Living Metaphor & Split Reference',
    sourceAnchor: 'Paul Ricoeur, The Rule of Metaphor (La Métaphore vive, 1975), Studies 7–8',
    stem: 'In *The Rule of Metaphor*, why does Paul Ricoeur reject classical rhetoric’s view of metaphor as mere decorative word-substitution ("Achilles is a lion" = fancy synonym for "brave")?',
    options: [
      'Because genuine *living metaphor* creates new semantic meaning at the *sentence* level through creative tension ("is and is not"), suspending ordinary literal reference to open a *split reference* disclosing fresh aspects of reality',
      'Because Ricoeur claims poetic metaphors are purely illogical errors to be banned from philosophy',
      'Because metaphors operate strictly at the level of isolated single dictionary nouns',
      'Because metaphor eliminates all reference to reality completely, leaving pure empty sound',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bridging semantic philosophy and phenomenology, Ricoeur proves metaphor isn’t swapping one noun for another—it is an impertinent *predication* ("time is a beggar") whose literal clash births novel *seeing-as* illuminating previously unseen world possibilities.',
    teachingTakeaway:
      'Living metaphor isn’t verbal lipstick—it clashes literal meanings to open a *split reference* ("is and is not") revealing fresh truth.',
    distractorAnalysis: {
      1: {
        trapName: 'Positivist Dismissal Error',
        whyTempting: 'Logical positivists dismissed metaphor as emotive noise.',
        refutation: 'Ricoeur rigorously defends *metaphorical truth* as genuine ontological disclosure.',
      },
      2: {
        trapName: 'Word-Level Substitution Trap',
        whyTempting: 'Aristotle’s *Poetics* defined metaphor via noun transfer.',
        refutation: 'Ricoeur devotes Studies 1–3 specifically to moving *from word-rhetoric to sentence-semantics* (interaction theory).',
      },
      3: {
        trapName: 'Postmodern Anti-Reference Trap',
        whyTempting: 'Metaphor suspends *literal* correspondence.',
        refutation: 'Ricoeur insists suspending first-order literal reference unlocks *second-order* poetic/ontological reference, never erasing world-reference.',
      },
    },
  },
  {
    id: 'phen-q184',
    number: 184,
    tier: 'Advanced',
    subfield: SF.alterityHermeneutics,
    topic: 'Derrida: Introduction to Husserl’s Origin of Geometry',
    sourceAnchor: 'Jacques Derrida, Edmund Husserl’s Origin of Geometry: An Introduction (1962)',
    stem: 'In his landmark 1962 *Introduction to Husserl’s Origin of Geometry*, what paradox does Jacques Derrida uncover inside Husserl’s account of how mathematical idealities achieve timeless objectivity through written language?',
    options: [
      'To liberate geometry from one solitary inventor’s mortal mind into universal timeless objectivity, Husserl admits ideal sense *must* entrust itself to empirical written signs—meaning pure ideal truth intrinsically depends on factual, fragile linguistic inscription and potential equivocation',
      'Derrida proves Euclid stole geometry entirely from Mesopotamian astrologers without proof',
      'Derrida argues mathematical truths exist safely inside silent mental memory without ever needing speech or writing',
      'Derrida claims Husserl never read a single page of mathematics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before *Speech and Phenomena*, Derrida’s 1962 book pinpointed a profound tension already inside late Husserl: ideal *omnitime* requires external graphic preservation (*Schriftlichkeit*) to become shared across deaths—exposing ideality constitutively to historical risk, erasure, and *différance*.',
    teachingTakeaway:
      'Even eternal math needs fragile *written marks* to outlive its discoverer—opening ideality to historical drift.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical History Distractor',
        whyTempting: 'Book title says *Origin of Geometry*.',
        refutation: 'Both Husserl and Derrida focus strictly on *phenomenological/transcendental* origin of ideal sense, not empirical archaeology.',
      },
      2: {
        trapName: 'Pre-1936 Phonocentrism Error',
        whyTempting: 'Early Husserl privileged silent inner voice.',
        refutation: 'Husserl himself expressly introduces *writing* in 1936 as the decisive step constituting objective ideality—which Derrida highlights.',
      },
      3: {
        trapName: 'Biographical Falsehood',
        whyTempting: 'None.',
        refutation: 'Husserl earned his doctorate in mathematics (calculus of variations) under Karl Weierstrass.',
      },
    },
  },
  {
    id: 'phen-q185',
    number: 185,
    tier: 'Advanced',
    subfield: SF.neurophenomenologyMind,
    topic: 'Zahavi: Mirror Neurons vs. Phenomenological Empathy',
    sourceAnchor: 'Dan Zahavi, Self and Other (2014), Ch. 11; Gallagher & Zahavi (2008), Ch. 9',
    stem: 'Why do Dan Zahavi and Shaun Gallagher caution cognitive neuroscientists against claiming that premotor *mirror neurons* alone explain or constitute full human *empathy*?',
    options: [
      'Because automatic subpersonal motor-mirroring neither preserves self–other differentiation nor explains grasping *foreign* experiences you cannot motorically enact—at best providing subpersonal perceptual coupling rather than full intentional *Einfühlung*',
      'Because mirror neurons were proven physically nonexistent in all mammalian species',
      'Because phenomenology completely forbids referencing empirical neuroscience data',
      'Because full empathy requires shutting off all visual and auditory perception',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on Stein and Scheler, Zahavi notes that if mirror neurons simply fired identically when I act and watch you act, they’d blur self and other (*contagion*) rather than constituting empathetic recognition of *your* distinct perspective.',
    teachingTakeaway:
      'Subpersonal motor mirroring may *support* social perception, yet true empathy demands preserving *you vs. me* intentionally.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Denial Error',
        whyTempting: 'Mirror-neuron hype faced replication pushback.',
        refutation: 'Gallagher and Zahavi engage Rizzolatti’s mirror findings constructively—critiquing only exaggerated *simulationist* philosophical interpretations.',
      },
      2: {
        trapName: 'Anti-Neuroscience Strawman',
        whyTempting: 'Critiquing neural reduction.',
        refutation: 'Zahavi and Gallagher regularly co-author with empirical cognitive neuroscientists.',
      },
      3: {
        trapName: 'Sensory Deprivation Error',
        whyTempting: 'None.',
        refutation: 'Direct perceptual empathy relies centrally on seeing/hearing expressive gestures.',
      },
    },
  },
  {
    id: 'phen-q186',
    number: 186,
    tier: 'Advanced',
    subfield: SF.neurophenomenologyMind,
    topic: 'Thomas Fuchs: Varieties of Body Memory',
    sourceAnchor: 'Thomas Fuchs, "The Phenomenology of Body Memory" (2012)',
    stem: 'In Thomas Fuchs’s taxonomy of *body memory* (extending Merleau-Ponty and Bergson into psychiatry), how does *traumatic body memory* differ fundamentally from explicit autobiographical recollection?',
    options: [
      'Traumatic shock bypasses reflective narrative integration and inscribes itself directly into pre-reflective bodily readiness—triggering involuntary freezing, visceral panic, or contraction upon sensory cues *before* conscious narrative memory identifies the trigger',
      'Traumatic body memory exists purely as polite verbal dates recited from a calendar',
      'Fuchs limits body memory strictly to playing piano scales cleanly',
      'Traumatic memory destroys procedural habits without affecting emotional posture',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fuchs classifies procedural, situational, intercorporeal, incorporative, pain, and *traumatic* body memory: rather than looking backward at a past date, the traumatized *Leib* re-enacts protective avoidance directly inside present bodily space.',
    teachingTakeaway:
      'The body remembers without narrating: trauma resurfaces as immediate *present bodily contraction* before conscious recall.',
    distractorAnalysis: {
      1: {
        trapName: 'Declarative Memory Conflation',
        whyTempting: '"Memory" usually means factual dates.',
        refutation: 'Fuchs separates explicit *declarative* memory from implicit pre-reflective *body memory* (*Leibgedächtnis*).',
      },
      2: {
        trapName: 'Procedural-Only Narrowing',
        whyTempting: 'Piano and cycling are classic procedural habits.',
        refutation: 'Fuchs deliberately expands body memory beyond motor skills to include intercorporeal relational habits, pain, and trauma.',
      },
      3: {
        trapName: 'Affective Split Error',
        whyTempting: 'None.',
        refutation: 'Fuchs emphasizes trauma deeply grips lived bodily posture and resonance.',
      },
    },
  },
  {
    id: 'phen-q187',
    number: 187,
    tier: 'Advanced',
    subfield: SF.neurophenomenologyMind,
    topic: 'Depraz, Varela & Vermersch: Three Gestures of Epoché',
    sourceAnchor: 'Natalie Depraz, Francisco Varela & Pierre Vermersch, On Becoming Aware (2003), Ch. 1',
    stem: 'In *On Becoming Aware* (2003), what three pragmatic mental gestures operationalize the phenomenological *epoché* in real time according to Depraz, Varela, and Vermersch?',
    options: [
      '(1) *Suspension* (halting habitual naive judgments), (2) *Redirection* (turning attention from the external object *what* toward the lived experiential *how*), and (3) *Letting-go* (receptive openness allowing subtle impressions to emerge without forceful grasping)',
      '(1) Doubting God, (2) Calculating differential equations, and (3) Falling asleep',
      '(1) Suppressing sensory perception, (2) Reciting Latin axioms, and (3) Measuring blood glucose',
      '(1) Critiquing Plato, (2) Reading Heidegger backwards, and (3) Avoiding all introspection',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turning Husserl’s abstract programmatic epoché into a repeatable experiential practice across philosophy, cognitive labs, and meditation, *On Becoming Aware* breaks the act into *suspension*, attentional *redirection*, and receptive *letting-go* (*lâcher-prise*).',
    teachingTakeaway:
      'Operationalized epoché in 3 moves: *Suspend* automatic belief -> *Redirect* from "what" to "how" -> *Let go* receptively.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian-Sleep Parody',
        whyTempting: 'Epoché sounds meditative or Cartesian.',
        refutation: 'Operational epoché sustains alert waking presence completely free of sleep or theology.',
      },
      2: {
        trapName: 'Psychophysiological Mixture',
        whyTempting: 'Cognitive labs track physiology.',
        refutation: 'The three gestures describe *first-person attentional skill*, distinct from external biomarkers.',
      },
      3: {
        trapName: 'Anti-Experiential Trap',
        whyTempting: 'None.',
        refutation: 'The entire book builds practical training methods for disciplined first-person becoming aware.',
      },
    },
  },
  {
    id: 'phen-q188',
    number: 188,
    tier: 'Expert',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Mohanty & Føllesdal: Husserl’s Noematic Sinn vs. Frege’s Sinn',
    sourceAnchor: 'Dagfinn Føllesdal (1969); J.N. Mohanty, Husserl and Frege (1982)',
    stem: 'Even among interpreters who link Husserl and Gottlob Frege closely, what major structural scope difference distinguishes Husserl’s *noematic Sinn* from Frege’s linguistic *Sinn*?',
    options: [
      'Frege restricted *Sinn* strictly to linguistic expressions and objective non-mental thoughts, whereas Husserl extended *noematic sense* across *pre-linguistic* perception, imagination, emotion, and bodily kinesthesia—and rejected Frege’s radical anti-subjectivism by tying sense constitutively to noetic acts',
      'Frege applied *Sinn* solely to musical emotions, whereas Husserl confined noema purely to German grammar',
      'Husserl copied Frege’s *On Sense and Reference* (1892) before publishing *Philosophy of Arithmetic* (1891)',
      'Both philosophers denied objects have multiple modes of presentation ("Morning Star / Evening Star")',
    ],
    correctIndex: 0,
    correctExplanation:
      'J.N. Mohanty proved historically and conceptually that Husserl developed his content/object distinction independently alongside Frege in the 1890s—and went far wider by grounding linguistic meaning in pre-linguistic *perceptual noema* and intentional synthesis.',
    teachingTakeaway:
      'Frege’s *Sinn* governs linguistic thoughts; Husserl’s *noema* generalizes modes of givenness across *perception, emotion, and pre-verbal life*.',
    distractorAnalysis: {
      1: {
        trapName: 'Scope Inversion',
        whyTempting: 'Both discuss meaning and sense.',
        refutation: 'Frege strictly analyzed *linguistic/mathematical* sense; Husserl generalized to pre-linguistic perception.',
      },
      2: {
        trapName: 'Chronological Impossible Claim',
        whyTempting: 'Frege famously reviewed Husserl’s 1891 book critically in 1894.',
        refutation: 'Husserl could not copy an 1892 essay in 1891—and Mohanty showed Husserl’s anti-psychologism arose internally from 1894–1896 manuscripts.',
      },
      3: {
        trapName: 'Shared Premise Denial',
        whyTempting: 'Both disagreed on many things.',
        refutation: 'Both famously highlighted *distinct senses targeting one identical referent* (Victor over Jena / Vanquished at Waterloo; Morning/Evening Star).',
      },
    },
  },
  {
    id: 'phen-q189',
    number: 189,
    tier: 'Expert',
    subfield: SF.transcendentalEidetic,
    topic: 'Iso Kern: Three Ways to the Transcendental Reduction',
    sourceAnchor: 'Iso Kern, "The Three Ways to the Transcendental Phenomenological Reduction in the Philosophy of Edmund Husserl" (1962)',
    stem: 'In Iso Kern’s canonical classification of Husserl’s *three ways* into the transcendental reduction (*Cartesian Way*, *Intentional Psychology Way*, and *Ontology/Lifeworld Way*), why did mature Husserl increasingly favor the *Lifeworld Way* over the early *Cartesian Way*?',
    options: [
      'Because the *Cartesian Way* leaps abruptly via hyperbolic skepticism into an apparently worldless solitary ego (*Ideas I* §49 risk), whereas the *Lifeworld Way* starts cleanly inside our concrete shared historical world and questions how objective sciences themselves are constituted from it—avoiding solipsistic misunderstanding',
      'Because the *Lifeworld Way* abandons transcendental reduction completely in favor of behaviorism',
      'Because Husserl discovered Descartes never wrote the *Meditations*',
      'Because the *Intentional Psychology Way* forbids discussing memory or perception',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kern (1962) revealed why *Crisis* feels dramatically richer than *Ideas I*: the *Cartesian Way* achieves reduction in one dramatic stroke at the cost of making the Ego look detached and empty, whereas the *Lifeworld Way* guides readers gradually from shared science and everyday praxis into intersubjective constitution.',
    teachingTakeaway:
      'Kern’s 3 roads: *Cartesian* (fast but looks solipsistic) -> *Psychology* (parallelism trap) -> *Lifeworld* (deepest historical-intersubjective entry).',
    distractorAnalysis: {
      1: {
        trapName: 'Naturalistic Surrender',
        whyTempting: '*Lifeworld* begins with everyday praxis.',
        refutation: 'Husserl insists the Lifeworld Way *still performs the full transcendental epoché* (Crisis §39–40), never reverting to naive naturalism.',
      },
      2: {
        trapName: 'Historical Absurdity',
        whyTempting: 'None.',
        refutation: 'Husserl delivered his Paris Lectures praising Descartes’s inspiration in 1929.',
      },
      3: {
        trapName: 'Psychology Restriction Error',
        whyTempting: 'None.',
        refutation: 'The Intentional Psychology Way (via Brentano) examines perception, memory, and horizons directly before making the transcendental shift.',
      },
    },
  },
  {
    id: 'phen-q190',
    number: 190,
    tier: 'Expert',
    subfield: SF.transcendentalEidetic,
    topic: 'Aron Gurwitsch: Field of Consciousness (Theme, Field, Margin)',
    sourceAnchor: 'Aron Gurwitsch, The Field of Consciousness (1964), Part V–VI',
    stem: 'Integrating Husserlian phenomenology with Gestalt psychology and Sartre’s *Transcendence of the Ego*, how does Aron Gurwitsch structure every *Field of Consciousness*?',
    options: [
      'Into three functional zones—*Theme* (focal center of attention), *Thematic Field* (contextual background meaningfully relevant to the theme), and *Margin* (co-present irrelevant fringe like bodily posture or streaming time)—without positing a pure transcendental Ego pole behind the field',
      'Into three Cartesian substances: God, Soul, and Pineal Gland',
      'Into isolated atomic sensory pixels completely lacking figure-ground context',
      'Into Id, Ego, and Superego governed by unconscious repression',
    ],
    correctIndex: 0,
    correctExplanation:
      'Aron Gurwitsch—mentor to Alfred Schutz’s dialogue and major Gestalt phenomenologist—replaced Husserl’s ego-centered constitution with a non-egological *Gestalt-phenomenological field*: Theme, Thematic Field (intrinsic relevance), and Margin (mere co-presence).',
    teachingTakeaway:
      'Gurwitsch’s 3 zones: *Theme* (focus), *Thematic Field* (relevant context), and *Margin* (silent fringe of body & time)—with no inner Ego puppet.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Regression',
        whyTempting: 'Triadic classification.',
        refutation: 'Gurwitsch explicitly develops a non-egological Gestalt alternative to Cartesian dualism.',
      },
      2: {
        trapName: 'Atomistic Opposite',
        whyTempting: 'Empiricists used raw mosaic patches.',
        refutation: 'Gurwitsch was a leading champion of Gestalt holism against sensation-atomism.',
      },
      3: {
        trapName: 'Freudian Substitution',
        whyTempting: 'Another famous triad.',
        refutation: 'Gurwitsch maps conscious attentional organization, never Freudian drives.',
      },
    },
  },
  {
    id: 'phen-q191',
    number: 191,
    tier: 'Expert',
    subfield: SF.timePassiveLifeworld,
    topic: 'Late Husserl: Living Present (Lebendige Gegenwart) & C-Manuscripts',
    sourceAnchor: 'Husserl, Späte Texte über Zeitkonstitution (1929–1934 / Hua Mat VIII, C-Manuscripts); Klaus Held (1966)',
    stem: 'What paradoxical character did Husserl explore in his late *C-Manuscripts* regarding the deepest origin of time—the "standing-streaming living present" (*stehend-strömende lebendige Gegenwart*)?',
    options: [
      'The primal *Ur-Ich* (primal functioning I) stands identically as the timelessly enduring *standing* source ("nunc stans") out of which temporal streaming continuously wells up—meaning the ultimate source constituting objective time cannot itself be located as one dated object inside objective clock-time',
      'Late Husserl decided human time runs backward from future graves to childhood cradles',
      'Husserl concluded conscious time does not flow at all and everyone perceives frozen snapshots',
      'The C-Manuscripts reject the phenomenological reduction entirely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Klaus Held (*Lebendige Gegenwart*, 1966) uncovered how Husserl’s final C-Manuscripts confront the pre-temporal *Urprozess*: functioning subjectivity is paradoxically *standing* (always now, never receding into yesterday) yet ceaselessly *streaming*—marking phenomenology’s deepest boundary.',
    teachingTakeaway:
      'The fountain itself stays *now* (*standing*) while its waters pour endlessly (*streaming*)—the *Ur-Ich* isn’t one event inside clock-time.',
    distractorAnalysis: {
      1: {
        trapName: 'Sci-Fi Reversal',
        whyTempting: 'Temporal paradoxes invite sci-fi.',
        refutation: 'Husserl analyzes asymmetrical retentional sinking and protentional openness strictly forward.',
      },
      2: {
        trapName: 'Frozen Snapshot Error',
        whyTempting: '*Standing* sounds frozen.',
        refutation: 'The phrase is explicitly *stehend-strömend* ("standing-*streaming*")—uniting permanence of the source-now with ceaseless flux.',
      },
      3: {
        trapName: 'Methodological Rejection Error',
        whyTempting: 'Deep paradox challenges reflection.',
        refutation: 'The C-Manuscripts explicitly operate at the deepest level of radicalized transcendental reduction.',
      },
    },
  },
  {
    id: 'phen-q192',
    number: 192,
    tier: 'Expert',
    subfield: SF.intersubjectivitySocial,
    topic: 'Schutz’s Critique of Husserl’s Fifth Cartesian Meditation',
    sourceAnchor: 'Alfred Schutz, "The Problem of Transcendental Intersubjectivity in Husserl" (1957 / Collected Papers III)',
    stem: 'In his famous 1957 Royaumont essay critiquing *Cartesian Meditations* V, why did Alfred Schutz conclude that Husserl failed to derive genuine *transcendental* intersubjectivity out of a solitary sphere of ownness?',
    options: [
      'Schutz argued that isolating a "sphere of ownness" already secretly presupposes social language and shared meanings—and that the *alter ego* cannot be constituted inside a solitary transcendental sphere, proving intersubjectivity must be recognized directly as a fundamental datum of the *mundane Lebenswelt*',
      'Schutz claimed other people are biological machines lacking conscious minds altogether',
      'Schutz insisted Husserl ignored social institutions throughout *The Crisis* as well',
      'Schutz proposed proving other minds solely via Cartesian divine benevolence',
    ],
    correctIndex: 0,
    correctExplanation:
      'Respectfully parting with his master Husserl, Schutz argued in 1957 that transcendental egology reaches an impasse trying to build the "We" upward out of an "I": genuine sociology starts cleanly within the *mundane natural attitude* where shared *Umwelt* We-relations are already given.',
    teachingTakeaway:
      'Schutz’s respectful break: you can’t conjure "We" out of an artificially stripped-down solo "I"—start with shared *Lebenswelt* sociality directly.',
    distractorAnalysis: {
      1: {
        trapName: 'Solipsistic Misattribution',
        whyTempting: 'Schutz critiques Husserl’s *proof* of others.',
        refutation: 'Schutz treats other conscious subjects as unquestionable baseline reality inside the mundane social world.',
      },
      2: {
        trapName: 'Historical Error',
        whyTempting: 'None.',
        refutation: 'Schutz carefully engages *Crisis* alongside *Cartesian Meditations*, praising Husserl’s *Lebenswelt* turn.',
      },
      3: {
        trapName: 'Cartesian Theology Error',
        whyTempting: 'None.',
        refutation: 'Schutz keeps social phenomenology wholly grounded in everyday secular experience.',
      },
    },
  },
  {
    id: 'phen-q193',
    number: 193,
    tier: 'Expert',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Zeitlichkeit vs. Temporalität (Basic Problems of Phenomenology)',
    sourceAnchor: 'Martin Heidegger, The Basic Problems of Phenomenology (1927 / GA 24), §§19–22',
    stem: 'In his 1927 Marburg lecture course *The Basic Problems of Phenomenology* (intended to supply the missing Division I.3 "Time and Being" of *Being and Time*), how does Heidegger distinguish *Zeitlichkeit* from *Temporalität*?',
    options: [
      '*Zeitlichkeit* is Dasein’s existential ecstatic temporality (care’s self-projection), whereas *Temporalität* is temporality functioning as the *transcendental horizon* enabling the understanding of *Being itself* (e.g., how *Praesenz* lets equipmental readiness-to-hand show up)',
      'Both words mean identical mechanical quartz clock oscillations',
      '*Temporalität* measures biological aging in reptiles, while *Zeitlichkeit* applies only to planets',
      'Heidegger denies any connection between time and the meaning of Being',
    ],
    correctIndex: 0,
    correctExplanation:
      'GA 24 sketches the famous unpublished third division of *Being and Time*: moving from *Dasein’s* own ecstatic *Zeitlichkeit* to *Temporalität*—the horizontal schema (*Praesenz*, etc.) by virtue of which *Being* (not just Dasein!) becomes intelligible at all.',
    teachingTakeaway:
      '*Zeitlichkeit* = Dasein’s ecstatic living time; *Temporalität* = time functioning as the *horizon* disclosing Being itself.',
    distractorAnalysis: {
      1: {
        trapName: 'Synonym Collapse',
        whyTempting: 'Both German and Latin-derived words translate in English as "temporality."',
        refutation: 'Translators carefully capitalize or retain *Temporalität* specifically to mark GA 24’s technical step from Dasein to Being.',
      },
      2: {
        trapName: 'Biological Fabrication',
        whyTempting: 'None.',
        refutation: 'Heidegger’s Marburg lectures deal rigorously with fundamental ontology and Kant/Aristotle.',
      },
      3: {
        trapName: 'Title Contradiction',
        whyTempting: 'None.',
        refutation: 'Literally the title of his magnum opus is *Being and Time*—time IS the horizon of Being.',
      },
    },
  },
  {
    id: 'phen-q194',
    number: 194,
    tier: 'Expert',
    subfield: SF.heideggerOntology,
    topic: 'Later Heidegger: Strife of World & Earth (Origin of the Work of Art)',
    sourceAnchor: 'Martin Heidegger, "The Origin of the Work of Art" (1935/1950)',
    stem: 'In *"The Origin of the Work of Art"*, using Van Gogh’s peasant shoes and a Greek temple, what does Heidegger mean by saying great art sets into work the *strife between World and Earth*?',
    options: [
      '*World* is the open historical horizon of meaning, decisions, and light opened by a community, whereas *Earth* is the self-secluding, sheltering materiality (stone weight, paint color, grain) that resists total rational transparency—and art’s truth happens precisely in their reciprocal tension rather than sterile harmony',
      'World refers to Europe and Earth refers strictly to agricultural dirt',
      'Heidegger claims artworks imitate physical photographs passively like mirrors',
      'Artworks dissolve Earth completely into disembodied geometric concepts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Heidegger breaks with representational aesthetics ("copying pretty objects"): a Greek temple doesn’t copy anything—it opens a historical *World* for a people while letting granite’s heavy *Earth*-resistance shine forth *as* self-sheltering concealment (*aletheia* as clearing + concealing).',
    teachingTakeaway:
      'Great art stages the creative *strife* between revealing meaning (*World*) and sheltering impenetrable materiality (*Earth*).',
    distractorAnalysis: {
      1: {
        trapName: 'Agricultural Literalism',
        whyTempting: 'Van Gogh painted *peasant* shoes standing on soil.',
        refutation: 'Heidegger uses *Erde* ontologically for *self-concealing sheltering* across musical tone, marble, paint, and language alike.',
      },
      2: {
        trapName: 'Mimesis Trap',
        whyTempting: 'Traditional aesthetics treats art as imitation.',
        refutation: 'Heidegger explicitly rejects representational *mimesis* using the non-representational Greek temple.',
      },
      3: {
        trapName: 'Total Transparency Trap',
        whyTempting: 'Scientific analysis tries breaking rock open.',
        refutation: 'Heidegger notes smashing a stone open to analyze its weight destroys *Earth*’s sheltering mystery—only the artwork lets Earth emerge *as* self-concealing.',
      },
    },
  },
  {
    id: 'phen-q195',
    number: 195,
    tier: 'Expert',
    subfield: SF.existentialEmbodied,
    topic: 'Merleau-Ponty: Eye and Mind — Cézanne vs. Cartesian Optics',
    sourceAnchor: 'Maurice Merleau-Ponty, "Eye and Mind" (L’Œil et l’Esprit, 1961)',
    stem: 'In his celebrated final essay *"Eye and Mind"*, why does Merleau-Ponty contrast Paul Cézanne’s painting of Mont Sainte-Victoire directly against Descartes’s *Optics* (*Dioptrics*)?',
    options: [
      'Because Descartes treats vision as a disembodied mathematical perspective decoding flat projected signs inside a mental cockpit, whereas Cézanne paints *primordial lived depth*—where color, overlapping vibrations, and my moving body participate inside one shared visible Flesh',
      'Because Cézanne hated visual color and painted strictly blank white geometric squares',
      'Because Descartes denied geometric perspective exists in Renaissance architecture',
      'Because Merleau-Ponty argues painting exists purely inside auditory memory',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cartesian *Dioptrics* strips light and depth down to flat geometric geometry read intellectually by a soul; Cézanne’s trembling multiple contours and color-volumes recover the pre-objective birth of depth *before* linear perspective stabilizes it.',
    teachingTakeaway:
      'Descartes decodes vision like flat geometric blueprints; Cézanne paints *lived depth* pulsing between eye and mountain.',
    distractorAnalysis: {
      1: {
        trapName: 'Minimalist Fabrication',
        whyTempting: 'None.',
        refutation: 'Cézanne famously built form and depth *directly out of vibrating color modulations*.',
      },
      2: {
        trapName: 'Historical Reversal',
        whyTempting: 'Descartes lived shortly after Renaissance perspective.',
        refutation: 'Descartes *canonized* Renaissance linear projection inside philosophical optics—precisely what Merleau-Ponty critiques.',
      },
      3: {
        trapName: 'Modality Confusion',
        whyTempting: 'Merleau-Ponty discusses cross-sensory synesthesia elsewhere.',
        refutation: '*Eye and Mind* directly celebrates *painting and visible depth*.',
      },
    },
  },
  {
    id: 'phen-q196',
    number: 196,
    tier: 'Expert',
    subfield: SF.alterityHermeneutics,
    topic: 'Jean-Luc Marion: L’Adonné (The Gifted) & Anamorphosis',
    sourceAnchor: 'Jean-Luc Marion, Being Given (1997), Book III & Book V (§26)',
    stem: 'In Jean-Luc Marion’s *Being Given*, how does *l’adonné* ("the gifted") function like a prism or photographic *screen* when encountering a *saturated phenomenon*?',
    options: [
      'Instead of actively constructing or limiting phenomena via sovereign Kantian categories, *l’adonné* passively receives excessive givenness—functioning as the finite screen/resistance upon which invisible excess slows down and *phenomenalizes* into visibility, simultaneously birthing the subject *after* the gift',
      'It calculates deductive probabilities before allowing any intuition to appear',
      'It blocks all intuition completely so nothing ever appears to human consciousness',
      'It restores Descartes’s sovereign autonomous *cogito* as absolute master of experience',
    ],
    correctIndex: 0,
    correctExplanation:
      'Replacing the autonomous "I think" (nominative subject) with the *dative/accusative* receiver (*l’adonné*), Marion describes *anamorphosis* (turning to align with the phenomenon’s own angle) and the *screen*: without the receiver’s finite resistance, pure infinite excess would blind without ever showing.',
    teachingTakeaway:
      'The subject isn’t a sovereign projector anymore—*l’adonné* is the prism-screen making overwhelming givenness visible by receiving it.',
    distractorAnalysis: {
      1: {
        trapName: 'Kantian Regression',
        whyTempting: 'Categories filter experience.',
        refutation: 'Marion explicitly *inverts* Kant’s transcendental filtering subject into *l’adonné* constituted *by* excess.',
      },
      2: {
        trapName: 'Opacity Error',
        whyTempting: '"Screen" can mean blocking barrier.',
        refutation: 'Like a cinema projection screen, Marion’s resistance *renders visible* what would otherwise pass unperceived.',
      },
      3: {
        trapName: 'Sovereign Cogito Error',
        whyTempting: 'Marion studied Descartes brilliantly.',
        refutation: 'Marion explicitly deconstructs the sovereign nominative *ego* into the posterior *adonné*.',
      },
    },
  },
  {
    id: 'phen-q197',
    number: 197,
    tier: 'Expert',
    subfield: SF.alterityHermeneutics,
    topic: 'Derrida: Supplement & Iterability vs. Pure Presence (Ch. 7)',
    sourceAnchor: 'Jacques Derrida, Speech and Phenomena (1967), Ch. 6–7',
    stem: 'In the culminating chapters of *Speech and Phenomena*, what does Derrida mean by declaring "the supplement is already at the origin" (*supplément d’origine*) regarding Husserl’s ideal meanings and pure voice?',
    options: [
      'What Husserl treated as a secondary external add-on (*indication*, empirical writing, spatial spacing, non-presence) turns out to be structurally indispensable for any ideal meaning or self-presence to operate at all—meaning *iterability* (repeatability across absence) precedes pure presence rather than contaminating a pristine Eden',
      'Derrida recommends taking nutritional dietary supplements to sharpen philosophical memory',
      'Derrida proves Husserl’s *Logical Investigations* contain zero references to signs or grammar',
      'Derrida defends Husserl’s absolute purity of silent inner voice against writing',
    ],
    correctIndex: 0,
    correctExplanation:
      'For any sign or expression to mean something identically, it must remain *iterable* even when its original utterer dies or intuition vanishes—meaning absence, trace, and "supplementarity" inhabit the very core of Husserlian ideality from the start.',
    teachingTakeaway:
      'No pure Eden of zero-gap presence ever got corrupted later—the "external supplement" (*trace, iterability*) was always inside the origin.',
    distractorAnalysis: {
      1: {
        trapName: 'Dietary Wordplay',
        whyTempting: 'None.',
        refutation: 'Derrida adopts Rousseau’s philosophical term *supplément* ("an addition that substitutes for an original lack").',
      },
      2: {
        trapName: 'Textual Fabrication',
        whyTempting: 'None.',
        refutation: 'Investigation I and IV deal extensively with signs and grammar—precisely Derrida’s starting point.',
      },
      3: {
        trapName: 'Position Reversal',
        whyTempting: 'Derrida analyzes Husserl’s voice thesis sympathetically first.',
        refutation: 'Derrida’s central thesis directly *deconstructs* phonocentric pure auto-affection.',
      },
    },
  },
  {
    id: 'phen-q198',
    number: 198,
    tier: 'Expert',
    subfield: SF.neurophenomenologyMind,
    topic: 'Phenomenal–Intentional Inseparability (Zahavi & Kriegel)',
    sourceAnchor: 'Dan Zahavi (2005); Uriah Kriegel, Subjective Consciousness (2009); Phenomenal Intentionality',
    stem: 'Where do phenomenological thinkers like Dan Zahavi and Uriah Kriegel stand in the contemporary analytic dispute between *separatism* (phenomenality vs. intentionality are unrelated) and *Phenomenal Intentionality*?',
    options: [
      'Defending *inseparability* (phenomenal intentionality): far from intentionality being blind causal tracking and qualia being dumb wordless paint, genuine conscious intentionality *is* experientially lived, and every phenomenal character carries world-directed intentionality or self-manifesting *for-me-ness*',
      'Agreeing with hard separatists that qualia are meaningless paint blobs devoid of world-directedness',
      'Claiming intentionality occurs strictly inside non-conscious thermostats rather than minds',
      'Denying both consciousness and intentionality exist in human beings',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rejecting both reductive functionalist tracking theories of intentionality and atomistic "qualia" divorced from world-presentation, Zahavi bridges Husserl/Sartre with the contemporary *Phenomenal Intentionality* program—uniting "what it is like" and "aboutness."',
    teachingTakeaway:
      'Stop splitting "dumb qualia paint" from "blind causal pointers": conscious *phenomenality* and *intentionality* are two faces of one coin.',
    distractorAnalysis: {
      1: {
        trapName: 'Separatist Trap',
        whyTempting: 'Analytic philosophy of mind often separates Ned Block’s phenomenal qualia from cognitive intentionality.',
        refutation: 'Zahavi explicitly rejects artificial qualia-intentionality separatism.',
      },
      2: {
        trapName: 'Pan-Tracking Error',
        whyTempting: 'Dretske’s informational teleosemantics covers thermostats.',
        refutation: 'Phenomenological intentionality stresses original experiential *givenness*, rejecting purely mechanical thermostat tracking.',
      },
      3: {
        trapName: 'Eliminativist Collapse',
        whyTempting: 'None.',
        refutation: 'Both Zahavi and Kriegel are staunch anti-eliminativists.',
      },
    },
  },
  {
    id: 'phen-q199',
    number: 199,
    tier: 'Expert',
    subfield: SF.neurophenomenologyMind,
    topic: 'Parnas & Zahavi: Differential Phenomenology of Schizophrenia vs. Autism',
    sourceAnchor: 'Josef Parnas, Dan Zahavi & Peter Bovet (2002); Sass & Parnas (2003)',
    stem: 'Why have phenomenological psychiatrists (Parnas, Zahavi, Fuchs) emphasized structural differences between *schizophrenia spectrum* and *autism spectrum* disorders despite superficial behavioral overlaps in social withdrawal?',
    options: [
      'Behavior-only checklists miss underlying experiential differences: schizophrenia spectrum involves core fragmentation of pre-reflective minimal *ipseity* (hyperreflexivity, alienation of thoughts/body), whereas autism primarily affects fluid pre-reflective *intercorporeal resonance* and implicit social-pragmatic attunement while leaving core *for-me-ness* comparatively intact',
      'Because phenomenological psychiatry claims neither condition has any biological brain correlates',
      'Because autism involves constant vivid auditory thought-insertion hallucinations',
      'Because Parnas and Zahavi deny social difficulties ever appear in schizophrenia',
    ],
    correctIndex: 0,
    correctExplanation:
      'Illustrating why psychiatry *needs* phenomenology beyond surface DSM behavioral checklists, EASE interviews reveal that "withdrawn solitary behavior" conceals radically different experiential structures—a distinction vital for avoiding misdiagnosis and inappropriate antipsychotic treatment.',
    teachingTakeaway:
      'Same surface social withdrawal, different lived core: schizophrenia fractures *minimal ipseity*; autism alters *intercorporeal social attunement*.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Neurobiology Strawman',
        whyTempting: 'Critiquing shallow behavioral checklists.',
        refutation: 'Parnas is a clinical professor of psychiatry integrating EASE phenomenology directly with neurodevelopmental research.',
      },
      2: {
        trapName: 'Symptom Swap',
        whyTempting: 'Both can look aloof clinically.',
        refutation: 'Thought-insertion and passivity anomalies belong characteristically to *schizophrenia spectrum* ipseity disturbance, not autism.',
      },
      3: {
        trapName: 'Social Denial Error',
        whyTempting: 'None.',
        refutation: 'Loss of natural social *common sense* is central to both Blankenburg’s and Parnas’s analyses of schizophrenia.',
      },
    },
  },
  {
    id: 'phen-q200',
    number: 200,
    tier: 'Expert',
    subfield: SF.neurophenomenologyMind,
    topic: 'De Jaegher & Di Paolo: Participatory Sense-Making',
    sourceAnchor: 'Hanne De Jaegher & Ezequiel Di Paolo, "Participatory Sense-Making" (2007); Thompson (2007)',
    stem: 'How does Hanne De Jaegher and Ezequiel Di Paolo’s enactive concept of *participatory sense-making* extend phenomenological intersubjectivity beyond two separate skulls sending messages back and forth?',
    options: [
      'When two embodied subjects interact dynamically, the *interaction process itself* acquires temporary autonomous coordination (like two people trying to squeeze past each other in a narrow hallway), co-generating shared meanings neither individual intended alone',
      'It reduces social interaction to passive radio broadcasts received inside disembodied heads',
      'It claims biological interaction eliminates individual agency altogether permanently',
      'It restricts human sense-making strictly to silent written questionnaires',
    ],
    correctIndex: 0,
    correctExplanation:
      'Echoing Merleau-Ponty’s *intercorporeality*, De Jaegher & Di Paolo illustrate with the "corridor dance" (both stepping left-right together involuntarily!) how relational coupling creates a self-organizing interactive dynamic co-constituting social meaning.',
    teachingTakeaway:
      'Two dancers or pedestrians doing the hallway shuffle create an *autonomous interaction dynamic* generating meaning *between* bodies.',
    distractorAnalysis: {
      1: {
        trapName: 'Sender-Receiver Classic Model',
        whyTempting: 'Information theory treats communication as encoding/decoding packets between isolated skulls.',
        refutation: 'Participatory sense-making directly overthrows solitary packet-transmission models.',
      },
      2: {
        trapName: 'Individual-Erasure Overstatement',
        whyTempting: 'Stressing interaction’s autonomy sounds collective.',
        refutation: 'De Jaegher & Di Paolo explicitly define social interaction as preserving *the autonomy of each individual participant* alongside interactive coordination.',
      },
      3: {
        trapName: 'Static Textual Restriction',
        whyTempting: 'None.',
        refutation: 'Embodied vocal, rhythmic, and kinetic synchrony stand at the core of participatory sense-making.',
      },
    },
  },

  // ============================================================================
  // SET V: Q201–Q250 (9 Basic, 13 Intermediate, 14 Advanced, 14 Expert)
  // ============================================================================
  {
    id: 'phen-q201',
    number: 201,
    tier: 'Basic',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Husserl: Philosophy as Rigorous Science (1911) — Two Fronts',
    sourceAnchor: 'Edmund Husserl, Philosophy as Rigorous Science (1911)',
    stem: 'Against what two rival intellectual movements of his era does Husserl defend phenomenology in his 1911 manifesto *"Philosophy as Rigorous Science"* (*Philosophie als strenge Wissenschaft*)?',
    options: [
      '*Naturalism* (which tries reducing ideal norms and consciousness into physical/experimental natural facts) and *Historicism* (which reduces universal philosophical validity into relative historical worldviews)',
      'Stoicism and Medieval Alchemy',
      'Pure Mathematics and Euclidean Geometry',
      'Classical Tragedy and Opera',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his famous *Logos* essay (1911), Husserl attacks both *naturalism* (for naturalizing consciousness and ideas) and Diltheyan *historicism / Weltanschauung philosophy* (for relativizing timeless truth into cultural epochs), claiming only eidetic phenomenology secures genuine scientific rigor.',
    teachingTakeaway:
      'Husserl’s 1911 battle on two fronts: don’t *naturalize* ideas into neurons, and don’t *historicize* truth into cultural fashion.',
    distractorAnalysis: {
      1: {
        trapName: 'Chronological Misfit',
        whyTempting: 'None.',
        refutation: 'Husserl targeted contemporary 19th/20th-century academic scientism and Diltheyan historicism.',
      },
      2: {
        trapName: 'Discipline Inversion',
        whyTempting: 'None.',
        refutation: 'Husserl revered pure mathematics and geometry as exemplary eidetic sciences.',
      },
      3: {
        trapName: 'Aesthetic Distractor',
        whyTempting: 'None.',
        refutation: 'Husserl addresses philosophy’s scientific foundational crisis.',
      },
    },
  },
  {
    id: 'phen-q202',
    number: 202,
    tier: 'Basic',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Formal vs. Material/Regional Ontology (Ideas I §§5–10)',
    sourceAnchor: 'Husserl, Ideas I (1913), §§5–10',
    stem: 'In the opening chapters of *Ideas I*, how does Husserl distinguish *formal ontology* from *material (regional) ontologies*?',
    options: [
      '*Formal ontology* studies purely abstract structures applicable to *any object whatsoever* (unity, plurality, part/whole, relation, set), whereas *material ontologies* investigate the essential substantive categories governing specific concrete domains (e.g., spatial physical *Nature*, animate *Psyche*, or personal *Spirit*)',
      '*Formal ontology* studies courtroom etiquette, whereas *material ontology* studies cotton textiles',
      'Husserl claims formal logic and empirical physics have identical objects',
      'Regional ontologies forbid using eidetic essential insight',
    ],
    correctIndex: 0,
    correctExplanation:
      'Husserl ranks *mathesis universalis* (formal logic/mereology governing "something in general") alongside substantive regional eidetic sciences—proving every empirical science (physics, psychology, sociology) tacitly depends on the regional *eidos* of its domain.',
    teachingTakeaway:
      '*Formal ontology* = laws for *any* "something"; *Material ontology* = essential laws for *specific domains* like physical bodies or minds.',
    distractorAnalysis: {
      1: {
        trapName: 'Colloquial Pun',
        whyTempting: '"Formal" and "material" have everyday fabric/social senses.',
        refutation: 'Strictly technical ontological categories throughout Husserl’s corpus.',
      },
      2: {
        trapName: 'Science Collapse',
        whyTempting: 'Physics applies math heavily.',
        refutation: 'Husserl stresses formal logic applies content-neutrally, whereas physics rests on the *material* eidos of spatial extension and causality.',
      },
      3: {
        trapName: 'Method Reversal',
        whyTempting: 'Empirical sciences study facts.',
        refutation: 'Material/regional *ontologies* are *eidetic* a priori foundations *for* empirical sciences.',
      },
    },
  },
  {
    id: 'phen-q203',
    number: 203,
    tier: 'Basic',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Splitting of the Ego (Ichspaltung) in Epoché',
    sourceAnchor: 'Husserl, Cartesian Meditations (1931), §15',
    stem: 'In §15 of *Cartesian Meditations*, what does Husserl describe as the "splitting of the ego" (*Ichspaltung*) produced by phenomenological reflection?',
    options: [
      'A clinical psychiatric breakdown causing amnesia',
      'The methodological doubling whereby I remain the engaged worldly actor experiencing perceptions and desires, while *above* that natural flow a disinterested transcendental onlooker (*uninteressierter Zuschauer*) watches *how* my natural ego posits the world without joining in its naive belief',
      'Literally dividing one physical brain across two separate skulls',
      'Replacing consciousness with two unconscious robotic timers',
    ],
    correctIndex: 1,
    correctExplanation:
      'Phenomenological reflection does not eradicate ordinary life; rather, a reflective transcendental spectator steps above the ongoing natural-attitude ego to observe its belief-positings transparently without automatically endorsing them.',
    teachingTakeaway:
      '*Ichspaltung* lets you keep living experiences while a calm transcendental observer inspects *how* those beliefs operate.',
    distractorAnalysis: {
      0: {
        trapName: 'Psychiatric Literalism',
        whyTempting: '"Splitting of the ego" sounds like dissociative disorder.',
        refutation: 'In Husserl, *Ichspaltung* is a lucid voluntary methodological reflection, completely non-pathological.',
      },
      2: {
        trapName: 'Surgical Split-Brain Confusion',
        whyTempting: 'Neurophilosophy studies split-brain corpus callosotomy.',
        refutation: 'Husserl analyzes unified first-person methodological reflection under epoché.',
      },
      3: {
        trapName: 'Automaton Error',
        whyTempting: 'None.',
        refutation: 'Both poles remain thoroughly conscious.',
      },
    },
  },
  {
    id: 'phen-q204',
    number: 204,
    tier: 'Basic',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Körper vs. Leib in Ideas II',
    sourceAnchor: 'Husserl, Ideas II (1952), §§18, 36–42',
    stem: 'What foundational German distinction introduced systematically by Husserl in *Ideas II* (and later echoed by Merleau-Ponty) separates two irreducibly distinct dimensions of human embodiment?',
    options: [
      '*Körper* (the body considered externally as a spatio-temporal physical object among objects, measurable in kilograms) versus *Leib* (the animate lived body felt from within as center of orientation, sensation, and motor agency)',
      '*Körper* (immortal soul) versus *Leib* (sliced bread)',
      '*Körper* (speech) versus *Leib* (pure arithmetic)',
      'Husserl proves *Körper* and *Leib* are wholly unrelated substances incapable of ever coinciding',
    ],
    correctIndex: 0,
    correctExplanation:
      'German uniquely distinguishes *Körper* (physical body/corpse) from *Leib* (living animate body). In *Ideas II*, Husserl shows our own body appears simultaneously as a physical *Körper* subject to gravity AND our zero-point *Leib* hosting localized sensations and agency.',
    teachingTakeaway:
      'One body, two disclosures: measured mass on a hospital scale (*Körper*) vs. felt living center of action (*Leib*).',
    distractorAnalysis: {
      1: {
        trapName: 'German Orthography Pun',
        whyTempting: '*Laib* (with "ai") means loaf of bread in German!',
        refutation: '*Leib* (with "ei") means living body, and *Körper* means physical body—neither is an immaterial soul.',
      },
      2: {
        trapName: 'Linguistic Misattribution',
        whyTempting: 'None.',
        refutation: 'Both terms anchor Husserl’s phenomenology of *embodiment*.',
      },
      3: {
        trapName: 'Dualist Separation Error',
        whyTempting: 'Two contrasting words look like Cartesian two-substances.',
        refutation: 'Husserl’s *Ideas II* §36 double-touch explicitly proves my *Leib* and *Körper* are *two constitutive facets of one and the same intertwined body*.',
      },
    },
  },
  {
    id: 'phen-q205',
    number: 205,
    tier: 'Basic',
    subfield: SF.intersubjectivitySocial,
    topic: 'Max Scheler: Creative Love vs. Mere Empathy or Duty',
    sourceAnchor: 'Max Scheler, The Nature of Sympathy (1923), Part II',
    stem: 'In Part II of *The Nature of Sympathy*, why does Max Scheler elevate genuine *love* (*Liebe*) even above empathetic fellow-feeling (*Mitgefühl*)?',
    options: [
      'Because whereas fellow-feeling reacts passively to an existing sorrow or joy already felt by another, *love* is an active dynamic movement flashing open *higher unrealized value-possibilities* in the beloved ("becoming who you could be")',
      'Because love is blind emotional contagion erasing personal individuality',
      'Because Scheler defines love solely as obeying abstract universal Kantian duty grudgingly',
      'Because love requires feeling zero respect for truth or beauty',
    ],
    correctIndex: 0,
    correctExplanation:
      'Correcting claims that "love is blind," Scheler insists *hatred* blinds us to value whereas *genuine love* is the keenest clarifier of value—dynamically opening the beloved toward their highest personal vocation rather than merely mirroring present pain.',
    teachingTakeaway:
      'Empathy *registers* where someone hurts; Schelerian *love* opens *higher latent worth* waiting inside them.',
    distractorAnalysis: {
      1: {
        trapName: 'Contagion Confusion',
        whyTempting: 'Romantic passion feels sweeping.',
        refutation: 'Scheler rigorously separates blind *Einsfühlung/contagion* from value-disclosing personal love.',
      },
      2: {
        trapName: 'Kantian Substitution',
        whyTempting: 'Both discuss moral motivation.',
        refutation: 'Scheler opposes Kantian cold duty explicitly, arguing love moves far beyond formal rule-obedience.',
      },
      3: {
        trapName: 'Blind-Love Cliché',
        whyTempting: 'Famous proverb "love is blind."',
        refutation: 'Scheler argues *love is maximally clear-sighted* toward latent value; *ressentiment* and *hatred* blind us.',
      },
    },
  },
  {
    id: 'phen-q206',
    number: 206,
    tier: 'Basic',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Existence (Existenz) & Mineness (Jemeinigkeit) (§9)',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §9',
    stem: 'In §9 of *Being and Time*, what does Heidegger’s dual claim—"The ‘essence’ of Dasein lies in its *existence* (*Existenz*)" and Dasein is always characterized by *mineness* (*Jemeinigkeit*)—mean?',
    options: [
      'Dasein has no static pre-programmed property-essence like a rock (*existentia*); rather, who Dasein becomes is perpetually at stake in choices that belong irreducibly to *me* (authentic or inauthentic) rather than being interchangeable specimen traits',
      'Every human rock and hammer possesses personal *Existenz* and *Jemeinigkeit*',
      'Human individuals have zero unique responsibility because society automatically decides everything',
      'Existence means purely biological survival regardless of how one lives',
    ],
    correctIndex: 0,
    correctExplanation:
      'Reserving *Existenz* strictly for Dasein (while naming objects’ sheer factual presence *Vorhandenheit* / traditional *existentia*), Heidegger establishes that Dasein cannot be understood as a class-instance of a fixed essence—each Dasein must decide its own Being (*Jemeinigkeit*).',
    teachingTakeaway:
      'Stones have fixed essences plus bare existence; Dasein’s "essence" IS *having to choose its own existence* (*Jemeinigkeit*).',
    distractorAnalysis: {
      1: {
        trapName: 'Pan-Existential Overextension',
        whyTempting: 'Rocks "exist" in ordinary English.',
        refutation: '§9 explicitly restricts *Existenz* and *Jemeinigkeit* strictly to Dasein, contrasting them with present-at-hand rocks.',
      },
      2: {
        trapName: 'Fatalistic Surrender',
        whyTempting: '*Das Man* exerts strong conformity.',
        refutation: 'Even drifting inauthentically inside *das Man* remains *my own* existential responsibility precisely because of *Jemeinigkeit*.',
      },
      3: {
        trapName: 'Biological Reduction',
        whyTempting: 'None.',
        refutation: 'Heidegger contrasts ontological *Existenz* cleanly with biological metabolism.',
      },
    },
  },
  {
    id: 'phen-q207',
    number: 207,
    tier: 'Basic',
    subfield: SF.existentialEmbodied,
    topic: 'Merleau-Ponty: Habit as Bodily Understanding (Feather Hat & Typewriter)',
    sourceAnchor: 'Merleau-Ponty, Phenomenology of Perception (1945), Part I, Ch. 3',
    stem: 'What do Merleau-Ponty’s famous examples—a woman effortlessly ducking doorways without calculating the height of a tall feather on her hat, and an expert typist finding keys without looking or picturing coordinates—prove about *motor habit*?',
    options: [
      'That habit is neither blind mechanical muscle-conditioning nor conscious geometric calculation; it is *embodied understanding* ("knowledge in the hands") extending our body schema dynamically into hats, instruments, and keyboards',
      'That typists secretly solve trigonometric coordinate equations silently before pressing every letter',
      'That feathers possess nervous systems communicating with skulls',
      'That expert habits operate strictly in unconscious sleep outside awareness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Habit for Merleau-Ponty exemplifies *motor intentionality*: you can sit at an unfamiliar typewriter and type immediately without memorizing key-positions by alphabet—because the lived body grasps spatial possibilities directly as lived motor readiness.',
    teachingTakeaway:
      'Habits aren’t mindless reflexes or mental blueprints—habit is *lived bodily comprehension* expanding your *I can*.',
    distractorAnalysis: {
      1: {
        trapName: 'Intellectualist Trap',
        whyTempting: 'Typing looks rule-governed.',
        refutation: 'Ask an expert typist where "R" sits without moving their fingers—they often hesitate, proving knowledge lives in the *hands*, not explicit maps.',
      },
      2: {
        trapName: 'Animist Absurdity',
        whyTempting: 'None.',
        refutation: 'The feather extends the *person’s* spatial body schema.',
      },
      3: {
        trapName: 'Sleepwalking Error',
        whyTempting: 'Habits feel automatic.',
        refutation: 'Skilled musicians and typists remain vibrantly responsive to subtle tempo and context.',
      },
    },
  },
  {
    id: 'phen-q208',
    number: 208,
    tier: 'Basic',
    subfield: SF.alterityHermeneutics,
    topic: 'Gadamer: Historically Effected Consciousness (Wirkungsgeschichte)',
    sourceAnchor: 'Hans-Georg Gadamer, Truth and Method (1960), Part II.2.3',
    stem: 'What does Gadamer’s concept of *historically effected consciousness* (*wirkungsgeschichtliches Bewusstsein*) signify for philosophical and textual interpretation?',
    options: [
      'That we never observe history or classical texts from a godlike timeless balcony outside tradition—our own questions, concepts, and awareness are always already shaped by the ongoing *effective history* of the very past we interpret',
      'That human beings should memorize dates chronologically by rote without questioning meaning',
      'That modern physics works identically regardless of language or culture',
      'That historical traditions completely block anyone from ever learning anything new',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rather than seeing tradition as a dead museum piece behind glass, Gadamer insists historical texts continue shaping the interpreter’s own horizon (*Wirkungsgeschichte*)—making self-critical awareness of our finite situatedness essential to honest understanding.',
    teachingTakeaway:
      'You stand *downstream inside the river of history* even while studying its source—never floating outside history’s banks.',
    distractorAnalysis: {
      1: {
        trapName: 'Rote Antiquarianism',
        whyTempting: 'History involves dates.',
        refutation: 'Gadamer contrasts living *Wirkungsgeschichte* directly against sterile antiquarian chronology.',
      },
      2: {
        trapName: 'Natural-Science Drift',
        whyTempting: 'None.',
        refutation: 'Gadamer examines the human sciences (*Geisteswissenschaften*) and finite historical understanding.',
      },
      3: {
        trapName: 'Closed-Tradition Trap',
        whyTempting: 'Emphasizing effective history sounds deterministic.',
        refutation: 'Gadamer defines historically effected consciousness specifically as *openness* to experience and horizon-fusion.',
      },
    },
  },
  {
    id: 'phen-q209',
    number: 209,
    tier: 'Basic',
    subfield: SF.neurophenomenologyMind,
    topic: 'Gallagher & Zahavi: Primary vs. Secondary Intersubjectivity',
    sourceAnchor: 'Shaun Gallagher (2001); Gallagher & Zahavi, The Phenomenological Mind (2008), Ch. 9',
    stem: 'Borrowing developmental psychologist Colwyn Trevarthen’s framework into phenomenology, how do Gallagher and Zahavi distinguish *primary* from *secondary intersubjectivity* in human infancy?',
    options: [
      '*Primary intersubjectivity* (from birth) consists of direct dyadic face-to-face bodily attunement, vocal rhythm, and facial imitation, whereas *secondary intersubjectivity* (around 9–12 months) expands into triadic joint attention toward shared objects and practical contexts in the world',
      '*Primary intersubjectivity* means writing academic essays, whereas *secondary* means smiling at parents',
      'Both stages occur solely after children master formal false-belief logic at age five',
      'Infants experience zero intersubjective resonance until learning grammatical syntax',
    ],
    correctIndex: 0,
    correctExplanation:
      'Against intellectualist Theory-of-Mind paradigms claiming social understanding arrives around age four, Gallagher & Zahavi prove direct embodied co-presence begins at birth (dyadic *primary*) and matures smoothly into shared pragmatic world-referencing (triadic *secondary*) long before detached mindreading.',
    teachingTakeaway:
      '*Primary* = baby-and-parent face-to-face dance (dyadic); *Secondary* = pointing together at the puppy (triadic world-sharing).',
    distractorAnalysis: {
      1: {
        trapName: 'Chronological Swap',
        whyTempting: 'None.',
        refutation: 'Dyadic face-to-face imitation occurs *primary* from birth; verbal essays arrive many years later.',
      },
      2: {
        trapName: 'False-Belief Late-Arrival Trap',
        whyTempting: 'Classic developmental ToM focuses on 4-year-old Sally–Anne false-belief tests.',
        refutation: 'Gallagher uses primary/secondary intersubjectivity precisely to prove social understanding begins *years before* Sally–Anne passing.',
      },
      3: {
        trapName: 'Linguistic Exclusivism',
        whyTempting: 'None.',
        refutation: 'Both stages operate pre-linguistically via gesture, gaze-following, and affect.',
      },
    },
  },
  {
    id: 'phen-q210',
    number: 210,
    tier: 'Intermediate',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Husserl: Intimation (Kundgabe) vs. Ideal Meaning (Bedeutung)',
    sourceAnchor: 'Husserl, Logical Investigations I (1901), §7',
    stem: 'In §7 of the First Logical Investigation, when a speaker utters "It is raining," what does Husserl mean by distinguishing the *intimation* (*Kundgabe*) function of speech from its ideal *meaning* (*Bedeutung*)?',
    options: [
      'In communicative speech, the sound *indicates/intimates* to the listener that the speaker is currently undergoing a real empirical act of judging (*Kundgabe*), whereas the ideal *meaning* ("that it is raining") remains identically repeatable whether anyone happens to speak it right now or not',
      '*Kundgabe* means the weather outside, while *meaning* means the sound volume in decibels',
      'Husserl insists communicative speech has no repeatable meaning at all—only private feelings',
      'Both *Kundgabe* and *Bedeutung* evaporate unless printed inside leather books',
    ],
    correctIndex: 0,
    correctExplanation:
      'Husserl cleanly separates three layers in speech: (1) *Kundgabe* (the indicative clue telling you *my* inner judging is occurring now), (2) ideal *meaning* (the objective proposition shared across minds), and (3) the worldly state of affairs meant (*rain itself*).',
    teachingTakeaway:
      'Hearing me speak clues you in that *I’m thinking right now* (*Kundgabe*), while delivering the timeless *meaning* (*Bedeutung*) itself.',
    distractorAnalysis: {
      1: {
        trapName: 'Referent vs. Acoustic Mix-Up',
        whyTempting: 'Three elements exist in §7.',
        refutation: 'Weather is the *object/state of affairs*, decibels are physical sound, and *Kundgabe* is psychological act-indication.',
      },
      2: {
        trapName: 'Subjectivist Collapse',
        whyTempting: '*Kundgabe* reveals private mental acts.',
        refutation: 'Husserl defends *objective repeatable meaning* specifically *against* collapsing meaning into speaker psychology.',
      },
      3: {
        trapName: 'Print Literalism',
        whyTempting: 'None.',
        refutation: 'Spoken utterances carry full ideal *Bedeutung* long before writing.',
      },
    },
  },
  {
    id: 'phen-q211',
    number: 211,
    tier: 'Intermediate',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Descriptive vs. Axiomatic-Deductive Eidetic Science (Ideas I §72–75)',
    sourceAnchor: 'Husserl, Ideas I (1913), §§72–75',
    stem: 'Why does Husserl argue in §§72–75 of *Ideas I* that phenomenology must remain a *descriptive* eidetic science (like botanical morphology) rather than an *axiomatic-deductive* mathematical system like Euclidean geometry?',
    options: [
      'Because lived conscious streams consist of fluid, infinitely shading morphological essences ("vague" perceptual/emotional essences) that resist exact geometric idealization—requiring faithful intuitive *description* rather than premature deduction from rigid axioms',
      'Because Husserl disliked Euclidean geometry and doubted the Pythagorean theorem',
      'Because consciousness lacks *any* invariant eidetic structures whatsoever',
      'Because deductive reasoning violates the Principle of Non-Contradiction',
    ],
    correctIndex: 0,
    correctExplanation:
      'While both geometry and phenomenology are *eidetic* sciences, geometry deals in *exact* ideal limits (straight lines, perfect circles), whereas consciousness deals in *morphological/inexact* essences ("serrated," "dread," "horizon") best captured by faithful description rather than forced axiomatic formalization.',
    teachingTakeaway:
      'Phenomenology is eidetic *like* geometry yet descriptive *unlike* geometry—honoring fluid *morphological* essences over rigid exact axioms.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Math Fabrication',
        whyTempting: 'He rejects geometric axiomatization *for phenomenology*.',
        refutation: 'Husserl celebrates exact geometry inside *spatial science* while warning against misapplying axiomatic deduction to conscious life.',
      },
      2: {
        trapName: 'Anti-Eidetic Contradiction',
        whyTempting: '"Inexact" sounds non-essential.',
        refutation: '§§73–74 explicitly prove *morphological* essences are rigorous genuine *eide* even though non-exact.',
      },
      3: {
        trapName: 'Logical Absurdity',
        whyTempting: 'None.',
        refutation: 'Husserl defended formal logic’s necessity unconditionally.',
      },
    },
  },
  {
    id: 'phen-q212',
    number: 212,
    tier: 'Intermediate',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Transcendental Subjectivity Is Not a Brain-Box Ego',
    sourceAnchor: 'Husserl, Cartesian Meditations (1931), §8 & §11',
    stem: 'In §§8–11 of *Cartesian Meditations*, why does Husserl rebuke Descartes for interpreting the *ego cogito* as a little thinking substance (*substantia cogitans*) sitting inside the world?',
    options: [
      'Because treating the ego as one small mental "piece of the world" (*tag-end of the world*) rescued from doubt ignores the transcendental breakthrough: the whole spatio-temporal world—including brains and human souls—appears *for* and receives its sense *within* transcendental subjectivity',
      'Because Descartes denied consciousness exists altogether',
      'Because Husserl believes the thinking ego is located inside the physical spleen',
      'Because Descartes relied too heavily on Husserlian *eidetic variation*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Husserl calls Descartes’s move the fatal "transcendental realism" slip: Descartes used doubt to reach the *cogito*, then turned the *cogito* immediately into an enclosed *mens sive animus* inside the universe—trying absurdly to deduce the rest of the world causally from one small box.',
    teachingTakeaway:
      'Descartes turned *cogito* into a tiny *tag-end* sitting inside the world; Husserl reveals transcendental subjectivity as the *open field* where "world" appears.',
    distractorAnalysis: {
      1: {
        trapName: 'Skeptical Fabrication',
        whyTempting: 'None.',
        refutation: 'Descartes famously anchored Meditations II directly in *cogito, sum*.',
      },
      2: {
        trapName: 'Anatomical Absurdity',
        whyTempting: 'Descartes cited the pineal gland.',
        refutation: 'Husserl rejects locating transcendental subjectivity inside *any* bodily organ.',
      },
      3: {
        trapName: 'Anachronism Trap',
        whyTempting: 'None.',
        refutation: 'Descartes preceded Husserl by three centuries.',
      },
    },
  },
  {
    id: 'phen-q213',
    number: 213,
    tier: 'Intermediate',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Distant Sphere (Unconscious) & Affective Awakening',
    sourceAnchor: 'Husserl, Analyses Concerning Passive and Active Synthesis (Hua XI), §§33–38',
    stem: 'In Husserl’s genetic analyses of *Passive Synthesis*, what becomes of past experiences once they sink past living retention into the "empty distant sphere" (what Husserl calls the phenomenological *unconscious*)?',
    options: [
      'They survive sedimented at "zero affective force"—incapable of explicit attention until a new present similarity or affective resonance *awakens* (*Weckung*) them back into conscious memory',
      'They evaporate instantaneously from reality with zero trace ever recoverable',
      'They operate autonomously as sneaky Freudian homunculi censoring sexual wishes',
      'They turn immediately into objective geometric axioms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rather than invoking Freudian mechanical censors or erasing the past, Husserl accounts for the unconscious phenomenologically as *zero-degree affective prominence*: sedimented retentional pasts lie dormant until associative similarity in the living present radiates backward to *awaken* them.',
    teachingTakeaway:
      'Husserlian "unconscious" = faded memories resting at *zero salience* until present likeness *awakens* (*Weckung*) them back to light.',
    distractorAnalysis: {
      1: {
        trapName: 'Total Erasure Error',
        whyTempting: 'Fading past retention sounds like disappearance.',
        refutation: 'If past experiences vanished completely, involuntary associative recall (*déjà vu*, Proustian scent memories) would be impossible.',
      },
      2: {
        trapName: 'Freudian Substitution',
        whyTempting: 'Both discuss "the unconscious."',
        refutation: 'Husserl replaces Freud’s homuncular Censor with *gradations of affective allure and associative awakening*.',
      },
      3: {
        trapName: 'Formalist Drift',
        whyTempting: 'None.',
        refutation: 'Sedimented biographical experiences remain concrete historical episodes.',
      },
    },
  },
  {
    id: 'phen-q214',
    number: 214,
    tier: 'Intermediate',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Universal A Priori of the Lifeworld (Crisis §36)',
    sourceAnchor: 'Husserl, The Crisis of European Sciences (1936), §§36–37',
    stem: 'In §36 of *The Crisis*, why does Husserl argue that despite wild cultural differences between ancient villages and modern cities, the *Lifeworld* (*Lebenswelt*) still possesses its own rigorous *universal a priori* structure?',
    options: [
      'Because *any* conceivable human lifeworld—before any Galilean equations—still exhibits invariant essential structures of lived spatiality, temporal sequence, corporeal causality ("pushing/lifting"), and intersubjective sharing amenable to an *ontology of the lifeworld*',
      'Because every human culture uses identical metric units and Newton’s laws natively',
      'Because the lifeworld contains zero invariant structures and collapses into pure chaos',
      'Because §36 identifies the lifeworld exclusively with 20th-century Vienna',
    ],
    correctIndex: 0,
    correctExplanation:
      'Anticipating fears that *Lebenswelt* implies cultural relativism, Husserl stresses in §36 that beneath historically shifting traditions lies an invariant *structural a priori* (bodies occupy space, events flow temporally, tools resist force, others co-inhabit one world) grounding objective science.',
    teachingTakeaway:
      'Cultures vary wildly, yet *every* lifeworld shares an invariant *a priori* floor of lived space, time, force, and shared others.',
    distractorAnalysis: {
      1: {
        trapName: 'Scientistic Projection',
        whyTempting: 'Scientific laws are universal.',
        refutation: 'Husserl expressly contrasts pre-scientific intuitive spatiality/force against exact mathematical physics.',
      },
      2: {
        trapName: 'Relativist Misreading',
        whyTempting: 'Multiple cultural homeworlds differ sharply.',
        refutation: '§36 is explicitly devoted to proving *universal lifeworld invariance* beneath historical relativism.',
      },
      3: {
        trapName: 'Geographic Literalism',
        whyTempting: 'Husserl lectured in Vienna and Prague in 1935.',
        refutation: 'The *Lebenswelt a priori* spans all possible historical human societies.',
      },
    },
  },
  {
    id: 'phen-q215',
    number: 215,
    tier: 'Intermediate',
    subfield: SF.intersubjectivitySocial,
    topic: 'Edith Stein’s Critique of Max Scheler on "Inner Perception"',
    sourceAnchor: 'Edith Stein, On the Problem of Empathy (1917), Ch. 2 §5',
    stem: 'Why does Edith Stein reject Max Scheler’s claim that we grasp both our own experiences and another person’s experiences through a single neutral *inner perception* (*innere Wahrnehmung*)?',
    options: [
      'Because if I perceived *your* grief with the exact same direct primordial immediacy as my own toothache, the boundary between self and other would collapse—failing to explain how I experience your sadness unmistakably *as yours rather than mine*',
      'Because Stein argues humans possess no awareness of their own feelings at all',
      'Because Stein believes telepathic unity is everyday reality among strangers',
      'Because Scheler denied anyone can perceive sadness in a weeping face',
    ],
    correctIndex: 0,
    correctExplanation:
      'Although admiring Scheler’s critique of analogical inference, Stein sharpens the phenomenology of other minds: my inner awareness of *my* joy is *primordial*, whereas empathy gives *your* joy *non-primordially*—precisely marking the boundary between self and alter ego.',
    teachingTakeaway:
      'Stein’s correction of Scheler: you perceive the other’s grief directly, yes—yet *non-primordially as theirs*, never identically as your own.',
    distractorAnalysis: {
      1: {
        trapName: 'Self-Blindness Misreading',
        whyTempting: 'Critiquing Scheler’s "inner perception."',
        refutation: 'Stein fully endorses immediate inner self-awareness while confining *primordial* inner perception strictly to one’s own acts.',
      },
      2: {
        trapName: 'Telepathy Inversion',
        whyTempting: 'None.',
        refutation: 'Stein rejects telepathic fusion precisely to protect individuality.',
      },
      3: {
        trapName: 'Scheler Distortion',
        whyTempting: 'None.',
        refutation: 'Scheler famously argued we *do* perceive sadness directly in expressive tears—Stein disagrees only on calling it neutral "inner perception."',
      },
    },
  },
  {
    id: 'phen-q216',
    number: 216,
    tier: 'Intermediate',
    subfield: SF.intersubjectivitySocial,
    topic: 'Alfred Schutz: The Stranger & Breakdown of "Thinking as Usual"',
    sourceAnchor: 'Alfred Schutz, "The Stranger: An Essay in Social Psychology" (1944 / Collected Papers II)',
    stem: 'In Alfred Schutz’s celebrated 1944 essay *"The Stranger,"* why does an immigrant or newcomer notice hidden cultural assumptions inside an unfamiliar community that longtime insiders never see?',
    options: [
      'Because the newcomer cannot rely on the insider’s taken-for-granted *"thinking as usual"* recipes—turning automatic cultural habits into explicit, questionable, and sometimes baffling puzzles while forcing painful re-translation of the newcomer’s own stocks of knowledge',
      'Because newcomers arrive completely devoid of any prior cultural habits',
      'Because insiders speak exclusively via encrypted mathematics',
      'Because Schutz thinks newcomers lack perceptual awareness of physical buildings',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing directly on his own emigration from Vienna to New York, Schutz shows the Stranger experiences a natural sociological *epoché*: what insiders treat as "just obvious human nature" stands exposed as contingent, historically relative cultural typifications.',
    teachingTakeaway:
      'The *Stranger* triggers a lived sociological epoché—exposing invisible hometown customs precisely because automatic recipes jam.',
    distractorAnalysis: {
      1: {
        trapName: 'Blank-Slate Error',
        whyTempting: 'Newcomers feel lost.',
        refutation: 'The friction occurs *precisely because* the newcomer tries applying their *old home* recipes to a new group.',
      },
      2: {
        trapName: 'Literalism Trap',
        whyTempting: 'Foreign languages sound mysterious.',
        refutation: 'Even when speaking the same dictionary language, subtle unspoken cultural relevances trip up the Stranger.',
      },
      3: {
        trapName: 'Perceptual Absurdity',
        whyTempting: 'None.',
        refutation: 'Schutz analyzes social-cultural typification mismatches, not visual deficits.',
      },
    },
  },
  {
    id: 'phen-q217',
    number: 217,
    tier: 'Intermediate',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Care (Sorge) Preceding Theory & Volition (§41)',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §41',
    stem: 'Why does Heidegger argue in §41 of *Being and Time* that Care (*Sorge*) is ontologically *prior* to special psychological faculties like "willing," "wishing," "urge," and detached "knowing"?',
    options: [
      'Because willing, wishing, addiction-urge, and detached scientific curiosity are all derivative modifications of Dasein’s single unified structure: already thrown into a world, absorbed alongside entities, and ahead-of-itself projecting possibilities',
      'Because Care is simply one weak minor emotion felt strictly on Sundays',
      'Because knowing and willing belong exclusively to biological plants rather than Dasein',
      'Because Heidegger adopts faculty psychology dividing the soul into Reason, Spirit, and Appetite',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rejecting classical faculty psychology (trying to patch Care together out of "reason + desire + will"), Heidegger shows *Sorge* is the unified ontological ground out of which concrete acts of wishing, striving, and theoretical knowing differentiate.',
    teachingTakeaway:
      'You can’t assemble *Care* by gluing reason + desire together; wishing, willing, and knowing sprout *out* of Care.',
    distractorAnalysis: {
      1: {
        trapName: 'Emotional Trivialization',
        whyTempting: '"Care" sounds like gentle emotion.',
        refutation: '§41 specifies Care covers the *entire* existential-ontological structure of Dasein, including cold detachment and apathy.',
      },
      2: {
        trapName: 'Botanical Error',
        whyTempting: 'None.',
        refutation: 'Only Dasein exhibits *Sorge*; plants and stones lack existential projection.',
      },
      3: {
        trapName: 'Platonic Faculty Intrusion',
        whyTempting: 'Plato’s *Republic* famously uses Reason/Spirit/Appetite.',
        refutation: 'Heidegger expressly criticizes trying to derive existential wholeness by stacking classical faculties.',
      },
    },
  },
  {
    id: 'phen-q218',
    number: 218,
    tier: 'Intermediate',
    subfield: SF.existentialEmbodied,
    topic: 'Sartre: Second & Third Dimensions of the Body',
    sourceAnchor: 'Jean-Paul Sartre, Being and Nothingness (1943), Part III, Ch. 2',
    stem: 'In Sartre’s analysis of the body in *Being and Nothingness*, how does the *third* ontological dimension of the body differ from the *second* dimension ("the body-for-others")?',
    options: [
      'The second dimension is *my body as known/used as an object by the Other* (like an anatomist examining flesh), whereas the *third* dimension is *my own alienated experience* of living my body as an object-seen-by-the-Other—felt acutely in shyness, blushing, or medical patienthood',
      'The second dimension means invisible ghosts, while the third means healthy physical muscles',
      'Sartre claims human beings never experience embarrassment or shyness about their bodies',
      'Both the second and third dimensions exist strictly inside private dreams without other people',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sartre’s three bodily levels map cleanly: (1) *lived transparently* by me as I act; (2) *objectified* inside the Other’s perceptual field; and (3) *experienced by me* as slipping out of my grip into the Other’s judgment ("my body escaping me toward the Other’s gaze").',
    teachingTakeaway:
      'Level 1: *I live my hand typing*. Level 2: *You see my hand anatomically*. Level 3: *I awkwardly feel my hand watched by you*.',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Misreading',
        whyTempting: 'Three dimensions sound mystical.',
        refutation: 'All three are concrete ontological perspectives on the same single human body.',
      },
      2: {
        trapName: 'Emotional Denial',
        whyTempting: 'None.',
        refutation: 'Sartre analyzes shyness, blushing, and shame vividly as prime clues to Dimension 3.',
      },
      3: {
        trapName: 'Solipsistic Error',
        whyTempting: 'None.',
        refutation: 'Both Dimensions 2 and 3 fundamentally presuppose *being-for-others*.',
      },
    },
  },
  {
    id: 'phen-q219',
    number: 219,
    tier: 'Intermediate',
    subfield: SF.existentialEmbodied,
    topic: 'Beauvoir: Woman as "The Other" (The Second Sex Intro)',
    sourceAnchor: 'Simone de Beauvoir, The Second Sex (1949), Vol. I, Introduction',
    stem: 'In the Introduction to *The Second Sex*, what existential-phenomenological asymmetry separates *woman as "the Other"* from ordinary reciprocal rivalry between two travelers, nations, or rival classes?',
    options: [
      'Whereas rival nations or classes mutually mirror each other’s alterity symmetrically ("we call you foreigners, you call us foreigners"), patriarchy locks woman asymmetrically as the *inessential Other* defined relative to the male absolute Subject—often lacking a unified historical solidarity or shared past moment of origin',
      'Beauvoir asserts women enjoy complete reciprocal domination over men across every ancient civilization',
      'Beauvoir argues otherness exists exclusively between animals and trees, never humans',
      'Beauvoir denies Hegelian or Levinasian concepts of the Other play any role in gender oppression',
    ],
    correctIndex: 0,
    correctExplanation:
      'Synthesizing Hegel’s Master–Slave recognition, Sartre’s Look, and Levinas’s *Time and the Other* (while sharply critiquing Levinas for quietly anchoring the absolute Subject in the masculine!), Beauvoir uncovers why women were denied reciprocal subject-status.',
    teachingTakeaway:
      'Two rival towns call *each other* outsiders symmetrically; Beauvoir shows patriarchy freezes one half of humanity asymmetrically as *the Inessential Other*.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Inversion',
        whyTempting: 'None.',
        refutation: 'Vol. I Ch. 2–5 explicitly documents pervasive historical subordination.',
      },
      2: {
        trapName: 'Species Misplacement',
        whyTempting: 'None.',
        refutation: 'Beauvoir adopts existential-phenomenological alterity specifically to analyze human gender hierarchy.',
      },
      3: {
        trapName: 'Source Denial Error',
        whyTempting: 'Beauvoir writes independently.',
        refutation: 'She explicitly cites *both* Hegel’s master–slave dialectic and Levinas’s *Time and the Other* directly inside the Introduction.',
      },
    },
  },
  {
    id: 'phen-q220',
    number: 220,
    tier: 'Intermediate',
    subfield: SF.alterityHermeneutics,
    topic: 'Levinas: Death as Mystery vs. Heidegger’s Virile Possibility',
    sourceAnchor: 'Emmanuel Levinas, Time and the Other (1947), Part III; Totality and Infinity (1961), pp. 232–236',
    stem: 'In *Time and the Other*, why does Emmanuel Levinas sharply critique Heidegger’s portrayal of Being-toward-death as Dasein’s "ownmost possibility" (*Möglichkeit*)?',
    options: [
      'Because Heidegger’s resolute anticipation turns death into an active, virile, heroic project mastered by a solitary ego—whereas true dying marks the *impossibility of every possibility*, confronting me with an utterly passive, ungraspable alterity anticipating the Other’s approach',
      'Because Levinas claims biological human beings never physically die',
      'Because Levinas recommends ignoring mortality completely via shallow distraction',
      'Because Heidegger treated death solely as a humorous comedy rather than serious finitude',
    ],
    correctIndex: 0,
    correctExplanation:
      'Reversing Heidegger’s formula ("possibility of impossibility"), Levinas defines death in *Time and the Other* as *"impossibility of possibility"*: suffering and death overwhelm every active "I can," dismantling egoic virility and opening ethical relation to the ungraspable Other.',
    teachingTakeaway:
      'Heideggerian death steels the solitary *resolute* ego ("my ownmost possibility"); Levinasian death *shatters* egoic mastery ("impossibility of all my powers").',
    distractorAnalysis: {
      1: {
        trapName: 'Immortality Absurdity',
        whyTempting: 'None.',
        refutation: 'Mortality and physical vulnerability stand at the very center of Levinasian ethics.',
      },
      2: {
        trapName: '*Das Man* Inversion',
        whyTempting: 'None.',
        refutation: 'Levinas treats death and suffering with utmost gravity—putting the *Other’s* mortality above one’s own.',
      },
      3: {
        trapName: 'Tone Fabrication',
        whyTempting: 'None.',
        refutation: 'Heidegger analyzes death as Dasein’s deepest sobering crisis.',
      },
    },
  },
  {
    id: 'phen-q221',
    number: 221,
    tier: 'Intermediate',
    subfield: SF.alterityHermeneutics,
    topic: 'Jean-Luc Marion: Three Reductions ("So Much Reduction, So Much Givenness")',
    sourceAnchor: 'Jean-Luc Marion, Reduction and Givenness (1989), Ch. 6',
    stem: 'In *Reduction and Givenness*, how does Jean-Luc Marion situate his own rule—*"So much reduction, so much givenness"* (*autant de réduction, autant de donation*)—as a "third reduction" beyond Husserl and Heidegger?',
    options: [
      'Husserl reduced phenomena to *objectness* for consciousness and Heidegger reduced them to *Being* within Dasein’s horizon; Marion’s third reduction strips away even the conditions of objectness and Being so phenomena appear solely as unconditional *pure givenness*',
      'Marion abolishes reduction altogether and returns to naive uncritical naturalism',
      'Marion reduces all phenomena strictly into subatomic physics equations',
      'Marion argues Husserl and Heidegger agreed completely that givenness precedes consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Expanding Husserl’s slogan "so much appearance, so much being," Marion traces three historic phenomenological steps: (1) Husserl’s transcendental reduction (objects), (2) Heidegger’s existential reduction (Being), and (3) Marion’s reduction to *pure givenness* (*donation*) freed from prior conceptual rules.',
    teachingTakeaway:
      'Three reductions: Husserl (*Objects*) -> Heidegger (*Being*) -> Marion (*Pure Givenness* overflowing both).',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Reduction Caricature',
        whyTempting: 'Marion frees excess intuition.',
        refutation: 'Marion explicitly insists *only deeper radical reduction* unlocks pure givenness.',
      },
      2: {
        trapName: 'Physicalist Reduction Trap',
        whyTempting: 'None.',
        refutation: 'Pure physics represents Marion’s "poor" object-realm, opposite his saturated givenness.',
      },
      3: {
        trapName: 'Consensus Myth',
        whyTempting: 'All three work inside phenomenology.',
        refutation: 'Marion argues both Husserl (via object-horizon) and Heidegger (via Being-horizon) artificially constrained givenness.',
      },
    },
  },
  {
    id: 'phen-q222',
    number: 222,
    tier: 'Intermediate',
    subfield: SF.neurophenomenologyMind,
    topic: 'Varela & Petitmengin: Neurophenomenology of Epileptic Seizure Prodromes',
    sourceAnchor: 'Claire Petitmengin, Vincent Navarro & Michel Le Van Quyen (2006–2007); Varela (1996)',
    stem: 'How did Claire Petitmengin and neuroscientists (Le Van Quyen, Navarro) apply neurophenomenology practically to help patients with drug-resistant temporal-lobe epilepsy?',
    options: [
      'Micro-phenomenological interviews uncovered subtle pre-reflective bodily *prodromal sensations* hours or minutes before seizures that correlated tightly with pre-ictal EEG phase-desynchronization—enabling patients to recognize warning signs early and take preventive countermeasures',
      'Patients solved abstract calculus theorems to neutralize electrical brain surges',
      'Micro-phenomenology replaced anti-epileptic neurology entirely with literary poetry',
      'Interviews proved epileptic seizures produce zero changes in electrical EEG rhythms',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a celebrated empirical validation of Varela’s 1996 program, Petitmengin, Navarro, and Le Van Quyen (2006–2007) linked disciplined first-person prodrome reports directly to pre-ictal neural synchronization drops—yielding tangible clinical self-regulation tools.',
    teachingTakeaway:
      'Trained first-person *micro-phenomenology* + *EEG dynamics* helped epilepsy patients spot subtle warning prodromes before seizures struck.',
    distractorAnalysis: {
      1: {
        trapName: 'Rationalist Distractor',
        whyTempting: 'Cognitive tasks alter EEG.',
        refutation: 'Patients noticed subtle *pre-reflective affective/bodily* micro-shifts (like feeling oddly detached or dizzy), not calculus.',
      },
      2: {
        trapName: 'Anti-Clinical Strawman',
        whyTempting: 'None.',
        refutation: 'Conducted directly inside Paris hospital epilepsy neurology wards alongside EEG specialists.',
      },
      3: {
        trapName: 'Neural Denial Error',
        whyTempting: 'None.',
        refutation: 'The study specifically discovered *strong empirical correlation* between prodrome feelings and EEG phase dynamics.',
      },
    },
  },
  {
    id: 'phen-q223',
    number: 223,
    tier: 'Advanced',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Husserl: Degrees of Fulfillment & Ideal Limit of Evidenz (LU VI)',
    sourceAnchor: 'Husserl, Logical Investigations VI (1901), §§21–39',
    stem: 'In the Sixth Logical Investigation, how does Husserl explain *Evidenz* (truth-evidence) as an experiential *synthesis of identification* rather than a mysterious subjective "feeling of certainty"?',
    options: [
      '*Evidenz* occurs objectively when an empty signitive intention ("there’s a bird on the branch") coincides dynamically in a synthesis of *fulfillment* with direct intuitive givenness of that very state of affairs—moving along continuous gradations of fullness toward an ideal limit of total adequacy',
      '*Evidenz* is merely an emotional adrenaline thrill proving any loud hunch is infallible',
      '*Evidenz* happens exclusively when closing eyes to block all sensory intuition',
      'Husserl denies degrees of fulfillment exist, claiming all beliefs are purely binary all-or-nothing',
    ],
    correctIndex: 0,
    correctExplanation:
      'Refuting "feeling-of-truth" psychologism (where a stubborn fanatic’s strong hunch would count as *Evidenz*), Husserl defines *Evidenz* structurally as the experienced coincidence (*Deckung*) between *what is meant* and *what gives itself* in intuition.',
    teachingTakeaway:
      '*Evidenz* isn’t an emotional gut-thrill—it’s the *structural click* when intended meaning coincides directly with intuitive givenness.',
    distractorAnalysis: {
      1: {
        trapName: 'Feeling-Theory Trap',
        whyTempting: '19th-century psychologists like Sigwart called evidence a "feeling of conviction."',
        refutation: 'Husserl explicitly mocks the "feeling-of-evidence" theory in Prolegomena §51 and Inv. VI §39.',
      },
      2: {
        trapName: 'Anti-Intuitive Inversion',
        whyTempting: 'None.',
        refutation: 'Fulfillment *requires* intuitive givenness.',
      },
      3: {
        trapName: 'Binary Knowledge Trap',
        whyTempting: 'Formal truth-values are binary.',
        refutation: 'Investigation VI §§21–24 maps rich continuous *gradations of intuitive fullness* (*Fülle*) from blurry glimpses up to ideal adequacy.',
      },
    },
  },
  {
    id: 'phen-q224',
    number: 224,
    tier: 'Advanced',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Answering Comte’s Paradox on Reflection (Ideas I §79)',
    sourceAnchor: 'Husserl, Ideas I (1913), §§78–79',
    stem: 'In §79 of *Ideas I*, how does Husserl answer skeptics (like Auguste Comte) who claim phenomenological *reflection* destroys the lived experience it tries to observe because consciousness cannot step outside itself?',
    options: [
      'Thanks to *retention* in internal time-consciousness, a reflective glance does NOT need to jump out of the skull—it grasps the *just-elapsed* phase of an emotion or perception *still retained fresh in the living present* without splitting one simultaneous act in two',
      'Husserl concedes reflection is completely impossible and relies solely on brain autopsies',
      'Husserl installs a second separate biological brain inside the stomach to observe the head',
      'Husserl claims reflection completely creates fake memories with zero fidelity to original experience',
    ],
    correctIndex: 0,
    correctExplanation:
      'Comte’s famous anti-introspection paradox fails against Husserl’s retentional structure: because the just-finished phase of anger or joy lingers directly inside the living present’s retentional tail, reflection inspects it immediately—while admitting careful methodological cross-checks against subtle reflective distortion.',
    teachingTakeaway:
      'Husserl solves Comte’s paradox via *retention*: reflection catches the *just-elapsed* wave still gleaming inside the living present.',
    distractorAnalysis: {
      1: {
        trapName: 'Comtean Capitulation',
        whyTempting: 'Comte’s critique famously pushed behaviorism.',
        refutation: 'Husserl quotes Comte-style skepticism in §79 precisely to *refute* it.',
      },
      2: {
        trapName: 'Anatomical Absurdity',
        whyTempting: 'None.',
        refutation: 'Purely temporal-intentional solution.',
      },
      3: {
        trapName: 'Fabrication Skepticism',
        whyTempting: 'Reflection does modify pre-reflective flow into an object.',
        refutation: 'Husserl distinguishes reflective *modification of attitude* (turning toward a retained phase) from *falsifying invention*.',
      },
    },
  },
  {
    id: 'phen-q225',
    number: 225,
    tier: 'Advanced',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Intentional Explication (Auslegung) & Potentialities (CM §20)',
    sourceAnchor: 'Husserl, Cartesian Meditations (1931), §§19–20',
    stem: 'In §§19–20 of *Cartesian Meditations*, what distinguishes *intentional analysis* ("explication" / *Auslegung*) from ordinary empirical chemistry or lock-step deductive logic?',
    options: [
      'Intentional analysis uncovers the implicit *potentialities* and "silent horizons" coiled inside *every actual cogito* (what future perceptions would confirm or clash with this sense), rather than breaking an experience down into static dead chemical parts',
      'It decomposes conscious feelings chemically into carbon and oxygen atoms',
      'It bans examining any implicit expectations beyond flat instantaneous retinal pixels',
      'It deduces empirical botany strictly from two abstract geometric postulates',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike Locke’s "mental chemistry" gluing static idea-bricks together, Husserlian *intentional explication* unpacks *implied horizons* ("what else is meant without yet being seen?") lurking dynamically inside every act of consciousness.',
    teachingTakeaway:
      'Mental chemistry chops static bricks; intentional *explication* unfolds the *hidden horizons* packed silently inside every live experience.',
    distractorAnalysis: {
      1: {
        trapName: 'Lockean Mental-Chemistry Trap',
        whyTempting: 'Classical British empiricism used chemical metaphors.',
        refutation: 'CM §20 explicitly criticizes treating consciousness like static mental-element aggregates.',
      },
      2: {
        trapName: 'Pixel Literalism',
        whyTempting: 'None.',
        refutation: 'Horizons and potentialities are the absolute core of §19–20.',
      },
      3: {
        trapName: 'Deductive Rationalism Trap',
        whyTempting: 'None.',
        refutation: 'Intentional explication is intuitive horizontal unpacking, not deductive syllogizing.',
      },
    },
  },
  {
    id: 'phen-q226',
    number: 226,
    tier: 'Advanced',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Crisis §§10–14 — How Galileo Spawned Cartesian Dualism',
    sourceAnchor: 'Husserl, The Crisis of European Sciences (1936), §§10–14',
    stem: 'In §§10–14 of *The Crisis*, how does Husserl explain the historical birth of modern Cartesian *mind–body dualism* and psychological naturalism directly out of Galileo’s mathematical physics?',
    options: [
      'Once Galileo stripped mathematical "nature" down to pure quantitative geometry and expelled qualitative color, warmth, and meaning into "subjective mind," modern philosophy inherited a split universe—creating Cartesian dualism and prompting psychology to try imitating physics by measuring inner mental atoms',
      'Galileo personally wrote Descartes’s *Passions of the Soul* while imprisoned',
      'Cartesian dualism originated solely in ancient Mesopotamian astronomy without touching modern science',
      'Galileo insisted human minds were identical to quantitative spatial extension',
    ],
    correctIndex: 0,
    correctExplanation:
      'Husserl delivers a brilliant intellectual genealogy in §§10–14: by splitting reality into an objective mathematical *res extensa* outside and a residual subjective trash-bin (*res cogitans*) inside for exiled colors, pains, and values, physics unintentionally birthed the modern mind–body problem.',
    teachingTakeaway:
      'Exiling color and meaning out of "objective" mathematical physics forced modern philosophy to invent an isolated "mind-container" (*dualism*) to hold the leftovers.',
    distractorAnalysis: {
      1: {
        trapName: 'Biographical Fabrication',
        whyTempting: 'Both lived in early 17th-century Europe.',
        refutation: 'Descartes wrote *Passions of the Soul* (1649) independently, reacting conceptually to the new mechanistic physics.',
      },
      2: {
        trapName: 'Chronological Misfit',
        whyTempting: 'None.',
        refutation: 'Dualism in *its modern mechanistic mind-vs-extended-nature form* specifically tracks Galileo and Descartes.',
      },
      3: {
        trapName: 'Reversal Trap',
        whyTempting: 'Physicalists later reduced mind to extension.',
        refutation: 'Galileo exiled secondary qualities *out of* extended geometry into subjective sensation.',
      },
    },
  },
  {
    id: 'phen-q227',
    number: 227,
    tier: 'Advanced',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Kinestheses ("I Move") in Spatial Perception (Thing and Space / Ideas II)',
    sourceAnchor: 'Husserl, Thing and Space (1907 / Hua XVI) & Ideas II §18',
    stem: 'Why does Husserl argue in *Thing and Space* (1907) and *Ideas II* that a completely motionless, paralyzed camera-eye lacking *kinestheses* ("I move my eyes, head, and hands") could never constitute genuine 3D spatial depth?',
    options: [
      'Because 3D spatiality emerges constitutionally through *motivational "if–then" covariation* between voluntary bodily movement-feelings (*kinestheses*) and shifting visual/tactile appearances—revealing solid space as correlated with *I can* movement',
      'Because eyeballs dissolve physically unless constantly rotated every millisecond',
      'Because only walking marathon runners perceive colors accurately',
      'Because kinestheses exist solely inside abstract algebraic equations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Long before contemporary enactive sensorimotor theory (O’Regan & Noë), Husserl demonstrated that visual profiles (*hyle*) alone cannot yield 3D space without accompanying *kinesthetic* awareness ("if I turn left, profile B flows smoothly into C").',
    teachingTakeaway:
      'Motionless pixels stay flat; pairing sight with *"I move"* (*kinesthesia*) turns shifting profiles into solid 3D space.',
    distractorAnalysis: {
      1: {
        trapName: 'Physiological Absurdity',
        whyTempting: 'Retinal micro-saccades prevent adaptation.',
        refutation: 'Husserl’s point concerns *eidetic constitution of spatiality* ("if–then" sensorimotor horizons), not ocular tissue decay.',
      },
      2: {
        trapName: 'Athletic Overstatement',
        whyTempting: 'None.',
        refutation: 'Even tiny ocular and head kinestheses (or tactile finger scans) constitute spatial horizons.',
      },
      3: {
        trapName: 'Mathematical Literalism',
        whyTempting: 'None.',
        refutation: 'Kinesthesia is lived first-person bodily movement sensation.',
      },
    },
  },
  {
    id: 'phen-q228',
    number: 228,
    tier: 'Advanced',
    subfield: SF.intersubjectivitySocial,
    topic: 'Husserl: Personalities of a Higher Order (CM V §§56–58)',
    sourceAnchor: 'Husserl, Cartesian Meditations (1931), Meditation V §§56–58',
    stem: 'In the concluding sections of *Cartesian Meditations* V (§§56–58), how does Husserl bridge from basic dyadic pairing (*Paarung*) up to shared historical cultures and institutions ("personalities of a higher order")?',
    options: [
      'Through reciprocal empathy, communicative acts, and shared habitualities uniting monads into communicative communities (*Mitteilungsgemeinschaften*)—forming cultural worlds (language, law, art, science) that hold objective social validity beyond any single mortal individual',
      'By invoking an oversized mystical super-brain hovering physically above cities',
      'By erasing all individual egos inside totalitarian conformity',
      'By conceding social institutions possess zero relation to intentional subjectivity',
    ],
    correctIndex: 0,
    correctExplanation:
      'Far from stopping at one pair of bodies eyeing each other, §§56–58 explain how reciprocal communication builds layered *cultural worlds* (*Kulturwelten*) and communal habitualities functioning analogously to personal unity across generations.',
    teachingTakeaway:
      'Dyadic pairing -> communicative we-habits -> *personalities of a higher order* (communities carrying shared cultural worlds).',
    distractorAnalysis: {
      1: {
        trapName: 'Collective-Brain Literalism',
        whyTempting: '"Personalities of a higher order" sounds weirdly biological.',
        refutation: 'Husserl explicitly means *communicative intersubjective unity* (shared goals, traditions, institutions), never a giant literal brain.',
      },
      2: {
        trapName: 'Totalitarian Misreading',
        whyTempting: 'Early 20th-century organic state theories existed.',
        refutation: 'Husserl anchors higher-order communities firmly in irreducible *monadic plurality* and free ethical responsibility.',
      },
      3: {
        trapName: 'Anti-Social Strawman',
        whyTempting: 'None.',
        refutation: 'Meditation V explicitly builds social culture constitutionally upward from intersubjectivity.',
      },
    },
  },
  {
    id: 'phen-q229',
    number: 229,
    tier: 'Advanced',
    subfield: SF.intersubjectivitySocial,
    topic: 'Max Scheler: World-Openness (Weltoffenheit) vs. Animal Environment',
    sourceAnchor: 'Max Scheler, The Human Place in the Cosmos (Die Stellung des Menschen im Kosmos, 1928)',
    stem: 'In his late philosophical anthropology *The Human Place in the Cosmos* (1928), how does Max Scheler distinguish human *world-openness* (*Weltoffenheit*) from non-human animal *environment-boundedness* (*Umweltgebundenheit*)?',
    options: [
      'Whereas an animal reacts strictly within biological vital drives tied to its ecological niche (*Umwelt*), human *spirit* (*Geist*) possesses the ascetic power to say "no" to vital drives—detaching things from biological utility to encounter reality objectively *for its own sake* (*Weltoffenheit*)',
      'Human beings possess sharper night vision and physical strength than every predator',
      'Animals construct formal metaphysical theories while humans rely strictly on instinct',
      'Scheler argues *Geist* possesses immense brute physical energy stronger than gravity',
    ],
    correctIndex: 0,
    correctExplanation:
      'Synthesizing Jakob von Uexküll’s *Umwelt* theory with phenomenology, Scheler defines humanity’s distinctive spiritual act as *ideation* and "world-openness": stepping back from immediate survival urgency to contemplate pure truth, beauty, and moral worth.',
    teachingTakeaway:
      'Vital drives lock animals inside a biological *Umwelt*; *Geist* says "no" to immediate urge, opening universal *Weltoffenheit*.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Strength Inversion',
        whyTempting: 'Humans dominate ecosystems.',
        refutation: 'Scheler highlights human *biological fragility* paired with *spiritual world-openness*.',
      },
      2: {
        trapName: 'Species Swap',
        whyTempting: 'None.',
        refutation: 'Reversed completely.',
      },
      3: {
        trapName: 'Power-Dualism Trap',
        whyTempting: 'Cartesian spirits move matter directly.',
        refutation: 'Scheler famously argues *Geist* has *zero intrinsic blind energy* of its own—it directs reality solely by offering ideal meaning-guides (*Ideen*) to vital drives (*Drang*).',
      },
    },
  },
  {
    id: 'phen-q230',
    number: 230,
    tier: 'Advanced',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Inverting Kant’s "Scandal of Philosophy" (§43)',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §43a',
    stem: 'In §43a of *Being and Time*, how does Heidegger famously invert Immanuel Kant’s remark that it remains a "scandal of philosophy" that no conclusive deductive proof of the external world’s existence has yet been found?',
    options: [
      'Heidegger declares the *real* "scandal of philosophy" is not that such a proof is still missing, *but that such proofs are expected and attempted again and again*—since demanding proof already absurdly assumes a worldless isolated subject trapped inside a box',
      'Heidegger offers his own five-step Cartesian deduction proving rocks exist via God’s veracity',
      'Heidegger agrees Kantian skepticism succeeds in showing physical tables might never exist',
      'Heidegger claims Kant never wrote the *Critique of Pure Reason*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dasein *is* primordially *Being-in-the-world*: asking "How do I prove a world exists outside my inner mind?" commits the category mistake of slicing off Dasein’s world-openness first and begging for a ladder to climb back out of a fictional skull-prison.',
    teachingTakeaway:
      'The scandal isn’t lacking a proof of the external world—it’s *imagining we live inside a worldless skull needing one* (§43).',
    distractorAnalysis: {
      1: {
        trapName: 'Proof-Attempt Trap',
        whyTempting: 'Many epistemologists try answering Descartes head-on.',
        refutation: 'Heidegger *dissolves* the external-world problem ontologically rather than offering another inferential proof.',
      },
      2: {
        trapName: 'Skeptical Misreading',
        whyTempting: 'Refusing to offer a proof looks evasive.',
        refutation: 'Heidegger maintains worldly entities manifest directly *inside* Dasein’s disclosedness—so skepticism rests on a broken Cartesian premise.',
      },
      3: {
        trapName: 'Historical Absurdity',
        whyTempting: 'None.',
        refutation: 'Heidegger quotes Kant’s Preface to the B-edition of the *Critique of Pure Reason* explicitly in §43.',
      },
    },
  },
  {
    id: 'phen-q231',
    number: 231,
    tier: 'Advanced',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Anticipatory Resoluteness (Vorlaufende Entschlossenheit) (§62)',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §62',
    stem: 'In §62 of *Being and Time*, why must *resoluteness* (*Entschlossenheit*, owning up to ontological guilt) merge specifically with *anticipation* of death (*Vorlaufen*) to become authentic wholeness (*vorlaufende Entschlossenheit*)?',
    options: [
      'Because without confronting finite Being-toward-death, resoluteness risks idolizing current projects rigidly as absolute and eternal—whereas *anticipation* keeps Dasein soberly open to holding back nothing, withdrawing illusions of permanence so concrete action faces real finitude lucidly',
      'Because *vorlaufende Entschlossenheit* demands rushing blindly into reckless physical suicide',
      'Because anticipation dissolves resoluteness back into anonymous *das Man* chatter',
      'Because §62 rejects both guilt and death as irrelevant biological accidents',
    ],
    correctIndex: 0,
    correctExplanation:
      'Division II Ch. 1 analyzed *Being-toward-death* (anticipation); Ch. 2 analyzed *conscience/guilt* (resoluteness). Ch. 3 (§62) fuses them: only by running ahead toward death’s total non-relational finitude does resolute self-choice avoid fanatical dogmatism and embrace finite vulnerability.',
    teachingTakeaway:
      '*Resoluteness* commits to finite action; *anticipation* reminds that commitment of mortality—preventing dogmatic illusions of permanence.',
    distractorAnalysis: {
      1: {
        trapName: 'Suicide Literalism',
        whyTempting: '"Running ahead into death" (*Vorlaufen*) sounds suicidal.',
        refutation: 'Heidegger expressly bans literal suicide in §53—noting actualizing death destroys *possibility*, whereas *Vorlaufen* keeps finite possibilities vibrantly open.',
      },
      2: {
        trapName: '*Das Man* Inversion',
        whyTempting: 'None.',
        refutation: 'Anticipatory resoluteness is the exact structural counterpoint to *das Man* conformity.',
      },
      3: {
        trapName: 'Doctrinal Denial',
        whyTempting: 'None.',
        refutation: '§62 is the pivotal synthesis uniting Ch. 1 (death) and Ch. 2 (conscience/guilt).',
      },
    },
  },
  {
    id: 'phen-q232',
    number: 232,
    tier: 'Advanced',
    subfield: SF.existentialEmbodied,
    topic: 'Merleau-Ponty: Lighting & Perceptual Constancy vs. Unconscious Inference',
    sourceAnchor: 'Merleau-Ponty, Phenomenology of Perception (1945), Part II, Ch. 3 ("The Thing and the Natural World")',
    stem: 'Why does a white sheet of paper still look unmistakably *white* under dim yellowish candlelight—while black velvet under bright noon sunlight still looks *black* even when sending more raw photons to the retina—in Merleau-Ponty’s critique of Helmholtz?',
    options: [
      'Because illumination acts as a holistic *guiding level* (*niveau*) anchoring our gaze across the whole scene, letting our lived body grasp invariant object qualities directly rather than running subpersonal mathematical "unconscious inferences" dividing photon luminance by guessed brightness',
      'Because our conscious intellect silently computes reflectance equations with a calculator',
      'Because black velvet absorbs 100% of human memory while white paper emits invisible UV light',
      'Because color constancy is an optical myth and black velvet looks snow-white at noon',
    ],
    correctIndex: 0,
    correctExplanation:
      'Attacking Hermann von Helmholtz’s *unconscious inference* (an intellectualist crutch invented to rescue the constancy hypothesis), Merleau-Ponty shows *lighting itself* operates as a silent perceptual frame setting color norms effortlessly prior to intellectual calculation.',
    teachingTakeaway:
      'Room lighting sets an implicit bodily *horizon* (*niveau*), giving color constancy directly without secret mental algebra.',
    distractorAnalysis: {
      1: {
        trapName: 'Intellectualist Trap',
        whyTempting: 'Reflectance physics uses ratios.',
        refutation: 'Merleau-Ponty explicitly refutes intellectualist calculation—and even Helmholtz admitted the process isn’t conscious.',
      },
      2: {
        trapName: 'Physical Fabrication',
        whyTempting: 'None.',
        refutation: 'Strictly phenomenological explanation of gestalt color constancy.',
      },
      3: {
        trapName: 'Empirical Denial Error',
        whyTempting: 'Under viewing tubes isolating a single patch from its room context, color constancy *does* break down!',
        refutation: 'Merleau-Ponty cites Katz’s reduction-screen experiments *specifically* to prove holistic lighting horizons produce constancy.',
      },
    },
  },
  {
    id: 'phen-q233',
    number: 233,
    tier: 'Advanced',
    subfield: SF.existentialEmbodied,
    topic: 'Sartre: The Flirtatious Woman & Facticity/Transcendence Split',
    sourceAnchor: 'Jean-Paul Sartre, Being and Nothingness (1943), Part I, Ch. 2',
    stem: 'In Sartre’s second famous *Bad Faith* case study—a woman on a first date leaving her hand passive inside her companion’s grip while steering conversation toward lofty spiritual ideals—how does she invert the waiter’s strategy while remaining equally in bad faith?',
    options: [
      'Whereas the waiter collapses *transcendence* into rigid *facticity* ("I am purely an automated role"), she detaches pure *transcendence* away from her bodily *facticity*—treating her resting hand as an inert piece of unrelated meat (*en-soi*) so she can indefinitely postpone acknowledging his romantic invitation',
      'She demonstrates authentic Sartrean liberation by ignoring her body completely',
      'She collapses purely into animal instinct devoid of verbal speech',
      'Sartre cites the scene to endorse Platonic body–soul dualism as metaphysically true',
    ],
    correctIndex: 0,
    correctExplanation:
      'Together, Sartre’s waiter and first-date vignette expose *both* symmetrical traps of bad faith: pretending you are pure static facticity (waiter) vs. pretending your pure mind floats above your concrete bodily hand (*en-soi* meat left behind like an object).',
    teachingTakeaway:
      'Waiter plays *pure facticity* (robot); first-date vignette plays *disembodied transcendence* (ignoring her own hand)—both flee integrated choice.',
    distractorAnalysis: {
      1: {
        trapName: 'Authenticity Confusion',
        whyTempting: 'High-minded dialogue looks poised.',
        refutation: 'Sartre explicitly diagnoses her postponement ("keeping ambiguity alive to avoid deciding") as classic *mauvaise foi*.',
      },
      2: {
        trapName: 'Instinctive Reduction',
        whyTempting: 'None.',
        refutation: 'She actively engages refined intellectual conversation specifically to disarm the bodily moment.',
      },
      3: {
        trapName: 'Platonist Approval Error',
        whyTempting: 'She treats soul and body separately.',
        refutation: 'Sartre condemns her mind–hand divorce precisely as *self-deceptive dualism* violating lived bodily unity.',
      },
    },
  },
  {
    id: 'phen-q234',
    number: 234,
    tier: 'Advanced',
    subfield: SF.alterityHermeneutics,
    topic: 'Paul Ricoeur: Social Imagination — Ideology vs. Utopia',
    sourceAnchor: 'Paul Ricoeur, Lectures on Ideology and Utopia (1986) & From Text to Action',
    stem: 'In Paul Ricoeur’s hermeneutic social philosophy, how do *ideology* and *utopia* form two complementary, double-edged poles of cultural *social imagination*?',
    options: [
      '*Ideology* runs from healthy symbolic social integration down to distorted legitimation of power, whereas *utopia* runs from healthy subversion opening new possibilities ("nowhere" questioning what *is*) down to escapist pathological fantasy—making both indispensable and mutually corrective',
      '*Ideology* is always purely evil lies, whereas *utopia* always builds flawless empirical democracies',
      'Ricoeur rejects all imagination in politics in favor of strict algorithmic economics',
      'Both words denote identical forms of ancient Greek architectural decoration',
    ],
    correctIndex: 0,
    correctExplanation:
      'Uniting Mannheim, Marx, Weber, and Geertz inside phenomenology of imagination, Ricoeur refuses simple "science vs. bad ideology" opposition: we need *ideology’s* integrating memory AND *utopia’s* subversive critique to keep societies alive without succumbing to either dogma or madness.',
    teachingTakeaway:
      '*Ideology* stabilizes social identity (risk: rigid domination); *utopia* shatters the status quo toward possibility (risk: untethered fantasy).',
    distractorAnalysis: {
      1: {
        trapName: 'Manichean Dichotomy Trap',
        whyTempting: 'Everyday politics praises utopia/condemns ideology (or vice versa).',
        refutation: 'Ricoeur rigorously documents *both* constructive and pathological faces on *each* side.',
      },
      2: {
        trapName: 'Technocratic Substitution',
        whyTempting: 'None.',
        refutation: 'Ricoeur places productive social imagination at the very heart of political action.',
      },
      3: {
        trapName: 'Architectural Literalism',
        whyTempting: 'None.',
        refutation: 'Core socio-political hermeneutic concepts.',
      },
    },
  },
  {
    id: 'phen-q235',
    number: 235,
    tier: 'Advanced',
    subfield: SF.neurophenomenologyMind,
    topic: 'Gallagher & Zahavi: Phenomenological Critique of Libet’s Free Will Experiments',
    sourceAnchor: 'Shaun Gallagher & Dan Zahavi, The Phenomenological Mind (2008), Ch. 8; Gallagher (2006)',
    stem: 'Why do Shaun Gallagher and Dan Zahavi argue that Benjamin Libet’s famous experiments (showing brain readiness potentials ~350ms before subjects report a conscious "urge" to flex a wrist) fail to prove conscious human free will is an illusion?',
    options: [
      'Because Libet reduces rich temporally extended, situationally situated intentional action down to an isolated artificial millisecond "urge" inside a passive instruction-following lab task—confusing subpersonal motor preparation with existential deliberative agency already anchored in the subject’s prior commitment to cooperate',
      'Because Libet forgot to plug in his EEG electrodes during the 1983 experiments',
      'Because phenomenology insists conscious intentions operate magically outside physical brain time altogether',
      'Because Libet proved human beings possess zero subpersonal motor preparation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Applying Husserl’s time-consciousness and Merleau-Ponty’s situated action, Gallagher shows the subject *already chose* freely to participate and move "randomly soon"—so the pre-reflective 350ms motor ramp reflects embodied readiness executing an overarching conscious intention, never proving agency illusory.',
    teachingTakeaway:
      'Free agency isn’t a 0-ms lightning bolt striking out of nowhere; subpersonal *readiness* rides inside a pre-committed, temporally spread conscious project.',
    distractorAnalysis: {
      1: {
        trapName: 'Technical Fabrication',
        whyTempting: 'None.',
        refutation: 'Libet’s EEG readiness potential (*Bereitschaftspotential*) timing data is empirically well-replicated—phenomenologists challenge its *conceptual interpretation*.',
      },
      2: {
        trapName: 'Cartesian Ghost Trap',
        whyTempting: 'Critiquing Libet often prompts Cartesian dualism.',
        refutation: 'Phenomenology locates embodied agency *within* temporal lived physiology, never magical timeless souls.',
      },
      3: {
        trapName: 'Empirical Inversion',
        whyTempting: 'None.',
        refutation: 'Gallagher explicitly welcomes subpersonal readiness potentials as illuminating *passive synthesis* and motor schema preparation.',
      },
    },
  },
  {
    id: 'phen-q236',
    number: 236,
    tier: 'Advanced',
    subfield: SF.neurophenomenologyMind,
    topic: 'Sensorimotor Enactivism (O’Regan & Noë) vs. Autopoietic Enactivism (Thompson)',
    sourceAnchor: 'Kevin O’Regan & Alva Noë (2001); Alva Noë (2004); Evan Thompson, Mind in Life (2007), Ch. 9',
    stem: 'While both draw inspiration from Merleau-Ponty’s embodied perception, what key phenomenological lack does Evan Thompson point out in Kevin O’Regan and Alva Noë’s *sensorimotor contingency* theory?',
    options: [
      'Purely functional *sensorimotor contingencies* describe mastery of movement-to-sensory-input rules (which even a lifeless robot car could implement), omitting living biological *autopoiesis*, affective *value/valence*, and pre-reflective *for-me-ness* ("being a living self for whom the world matters")',
      'O’Regan and Noë deny perception involves bodily movement altogether',
      'Thompson argues visual perception requires zero motor exploration or eye movement',
      'Thompson insists purely symbolic silicon chess programs already have full conscious *for-me-ness*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Distinguishing variants inside contemporary 4E cognition, Thompson (*Mind in Life*, 2007) praises Noë’s *Action in Perception* for attacking internal snapshots yet stresses that without *living organismic self-maintenance and affective sense-making*, sensorimotor contingencies alone remain vulnerable to functionalist zombie objections.',
    teachingTakeaway:
      'Sensorimotor rules tell *how* motion alters input (even a Roomba does that); Thompson’s autopoietic enactivism adds *living vulnerability and affective caring*.',
    distractorAnalysis: {
      1: {
        trapName: 'Position Reversal',
        whyTempting: 'Noë vs. Thompson represent rival enactive camps.',
        refutation: 'Noë’s entire book thesis is literally that seeing *is* skillful bodily exploration (*sensorimotor knowledge*).',
      },
      2: {
        trapName: 'Passive-Eye Error',
        whyTempting: 'Thompson critiques Noë’s formulation.',
        refutation: 'Thompson fully embraces active embodied exploration, adding *living affectivity* onto sensorimotor skill rather than deleting motion.',
      },
      3: {
        trapName: 'Computational Functionalism Trap',
        whyTempting: 'None.',
        refutation: 'Thompson sharply opposes substrate-neutral silicon computationalism.',
      },
    },
  },
  {
    id: 'phen-q237',
    number: 237,
    tier: 'Expert',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Husserl: Noematic Nucleus, Thetic Quality & Expression (Ideas I §124)',
    sourceAnchor: 'Husserl, Ideas I (1913), §§91, 103, 124, 131',
    stem: 'In *Ideas I* §124, how does Husserl analyze the relationship between pre-linguistic perceptual sense (*noematic core*) and linguistic *expression* (*Ausdruck*)?',
    options: [
      'Expressive speech mirrors and elevates a pre-linguistic noematic sense (*noematischer Kern*) into conceptual generality (*Bedeutung*)—proving linguistic meaning derives its productive intentional form from pre-predicative lived experience rather than floating solely in arbitrary syntax',
      'Husserl argues linguistic expressions permanently invent objects that never appear in pre-verbal perception',
      'The noematic nucleus consists strictly of spoken English and German phonemes',
      '§124 claims *thetic characters* like doubting or wishing cannot ever be expressed verbally',
    ],
    correctIndex: 0,
    correctExplanation:
      'Calling expression an "unproductive" medium that stamps conceptual universality onto pre-predicative noematic sense without altering the perceptual object’s lived core, §124 establishes phenomenology’s classic bridge from perception to semantics—later interrogated deeply by Derrida.',
    teachingTakeaway:
      'In *Ideas I* §124, words reflect and conceptualize an already structured pre-linguistic *noematic core* rather than creating meaning ex nihilo.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Idealism Trap',
        whyTempting: 'Post-structuralism emphasizes language constructing reality.',
        refutation: 'Husserl asserts the exact reverse priority in §124: pre-predicative perceptual sense *precedes and guides* verbal expression.',
      },
      2: {
        trapName: 'Phonetic Reduction',
        whyTempting: 'Language uses sound.',
        refutation: 'Noematic core belongs to non-verbal perceptual/imaginative sense prior to phonetic words.',
      },
      3: {
        trapName: 'Expressive Limit Error',
        whyTempting: 'None.',
        refutation: 'Husserl explicitly tracks how modal *thetic* nuances ("possibly," "hopefully," "no!") translate into grammatical mood and particles.',
      },
    },
  },
  {
    id: 'phen-q238',
    number: 238,
    tier: 'Expert',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Bernet & Kern: Transition from Logical Investigations to Ideas I',
    sourceAnchor: 'Rudolf Bernet, Iso Kern & Eduard Marbach, An Introduction to Husserlian Phenomenology (1993)',
    stem: 'What structural shortcoming inside the 1901 *Logical Investigations* V–VI act-model forced Husserl (between 1907 and 1913) to invent the *noesis–noema* correlation of *Ideas I*?',
    options: [
      'In 1901, Husserl still modeled sense (*act-matter*) primarily as a *reell* immanent component inside the temporal mental episode alongside sensory sensations—whereas *Ideas I*’s transcendental epoché frees the *noema* as an *irreal* ideal/intentional unity cleanly separated from real psychological mental tokens',
      'In 1901, Husserl defended logical psychologism, only abandoning it in 1913',
      'Between 1907 and 1913, Husserl converted to empirical Watsonian behaviorism',
      'In 1913, Husserl eliminated intentionality completely in favor of pure blank meditation',
    ],
    correctIndex: 0,
    correctExplanation:
      'As Bernet, Kern, and Marbach document carefully, *Logical Investigations* left the *ideal* species of meaning awkwardly tethered to *reell* act-matter inside individual psychological episodes. *Ideas I* overcomes that ambiguity by placing the *noema* squarely on the *irreal* intended-correlate pole via the reduction.',
    teachingTakeaway:
      '1901 stuck act-matter inside *reell* temporal acts; 1913’s epoché elevated *noema* as an *irreal* correlational pole free of psychologistic residue.',
    distractorAnalysis: {
      1: {
        trapName: 'Prolegomena Erasure Error',
        whyTempting: 'Early Husserl shifted doctrines.',
        refutation: 'Vol. 1 of *Logical Investigations* (1900) was the *Prolegomena*—already Husserl’s monumental refutation of psychologism (only his 1891 *Philosophy of Arithmetic* leaned psychological).',
      },
      2: {
        trapName: 'Behaviorist Fabrication',
        whyTempting: 'None.',
        refutation: '*Ideas I* launches transcendental phenomenology cleanly against naturalistic psychology.',
      },
      3: {
        trapName: 'Intentionality Denial Error',
        whyTempting: 'None.',
        refutation: 'Noesis–noema correlation IS the mature systematic elaboration of intentionality.',
      },
    },
  },
  {
    id: 'phen-q239',
    number: 239,
    tier: 'Expert',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl & Luft: Phenomenology of Phenomenology (Hua XXXIV)',
    sourceAnchor: 'Husserl, Zur phänomenologischen Reduktion (1926–1935 / Hua XXXIV); Sebastian Luft (2002)',
    stem: 'In Husserl’s late manuscripts on the *phenomenology of phenomenology* (Hua XXXIV, closely connected to Eugen Fink), why must phenomenological reflection apply a *second-order critique* to the phenomenologizing subject itself?',
    options: [
      'To guard against *"transcendental naiveté"*—catching how the reflecting phenomenologist subtly tends to treat transcendental consciousness as one more pre-given static worldly thing or forgets how mundane linguistic habits infect pure description',
      'To abolish epoché entirely and revert permanently into uncritical natural attitude',
      'To prove empirical sociology explains logical mathematics completely',
      'To enforce absolute wordless silence forbidding any phenomenological books',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sebastian Luft highlights how late Husserl pushed self-critique all the way back onto phenomenological method itself: just as the natural attitude naively posits things, beginner phenomenologists fall into *"transcendental naiveté"* unless continuously scrutinizing the reflecting onlooker’s own temporal horizon and language.',
    teachingTakeaway:
      'Even after bracketing the world, you must critique your *own phenomenological gaze*—preventing "transcendental naiveté."',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Reduction Rejection',
        whyTempting: 'Critiquing phenomenology sounds skeptical.',
        refutation: 'Second-order critique *deepens* and purifies the transcendental reduction rather than abandoning it.',
      },
      2: {
        trapName: 'Sociologism Trap',
        whyTempting: 'Language habits enter critique.',
        refutation: 'Husserl never subordinates ideal logical validity to empirical sociology.',
      },
      3: {
        trapName: 'Silence Absurdity',
        whyTempting: 'Fink worries about mundane language.',
        refutation: 'Both Husserl and Fink develop careful "transcendental-indicative" philosophical prose rather than silence.',
      },
    },
  },
  {
    id: 'phen-q240',
    number: 240,
    tier: 'Expert',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl vs. Kant: Rejection of Unknowable Things-in-Themselves (Ideas I §§50–55)',
    sourceAnchor: 'Husserl, Ideas I (1913), §§43, 52, 55; Crisis §§28–32',
    stem: 'On what strict phenomenological grounds does Husserl reject Immanuel Kant’s metaphysical notion of an in-principle unknowable *thing-in-itself* (*Ding an sich*) standing behind perceptual appearances?',
    options: [
      'Because *Ideas I* §§43 & 52 prove perceptual profiles (*Abschattungen*) are NOT deceptive screens hiding an invisible second realm—rather, physical reality *itself* shows up through profiles, and positing an entity inherently inaccessible to *any* conceivable experience violates the very *sense* of real being (*Widersinn*)',
      'Because Husserl adopts naive materialism denying consciousness contributes anything to meaning',
      'Because Husserl claims human beings possess infinite divine eyesight seeing every atom directly',
      'Because Kant agreed *things-in-themselves* are directly visible through magnifying glasses',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike Kant’s dualism between *phenomena* (subjective appearances) and unknowable *noumena* (real things behind the curtain), Husserl restores direct world-access: the perceptual tree *is* the real tree itself appearing perspectivally—making an un-experienceable physical *Ding an sich* a conceptual *counter-sense* (*Widersinn*).',
    teachingTakeaway:
      'For Husserl, profiles don’t *veil* a hidden Kantian *Ding an sich*—profiles ARE the very real thing manifesting itself to consciousness.',
    distractorAnalysis: {
      1: {
        trapName: 'Materialist Inversion',
        whyTempting: 'Rejecting unknowable *noumena* sounds naive realist.',
        refutation: 'Husserl replaces Kant’s unknowable *Ding an sich* via *transcendental idealism* (correlational constitution), never naive naturalism.',
      },
      2: {
        trapName: 'Divine-Sight Fabrication',
        whyTempting: 'None.',
        refutation: 'Husserl stresses even infinite perception of spatial bodies unfolds via infinite profiles (§43).',
      },
      3: {
        trapName: 'Kant Distortion',
        whyTempting: 'None.',
        refutation: 'Kant defines *Ding an sich* specifically as inaccessible to *all* sensory intuition.',
      },
    },
  },
  {
    id: 'phen-q241',
    number: 241,
    tier: 'Expert',
    subfield: SF.timePassiveLifeworld,
    topic: 'Klaus Held & Dan Zahavi: The Standing-Streaming Ur-Ich Paradox',
    sourceAnchor: 'Klaus Held, Lebendige Gegenwart (1966); Dan Zahavi, Self-Awareness and Alterity (1999)',
    stem: 'Why does Klaus Held identify an irreducible philosophical tension inside late Husserl’s *C-Manuscripts* regarding how reflective memory grasps the pre-temporal *Ur-Ich* ("primal functioning I")?',
    options: [
      'Whenever reflection attempts to turn the functioning *Ur-Ich* into a dated object ("this ego-phase just occurred"), it captures only a constituted objectified *past shadow*—while the active functioning *living present* immediately steps behind the camera as the un-objectifiable standing-streaming *now*',
      'Because late Husserl proved reflection completely halts blood circulation in the brain',
      'Because Held claimed Husserl abandoned internal time-consciousness after 1913',
      'Because the *Ur-Ich* turns into a dead inanimate physical clock inside reflection',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dubbed "the anonymity of the functioning *Ur-Ich*," Held and Zahavi trace Husserl’s subtle insight: reflection always grasps the *constituted* ego-in-the-world while the living functioning source (*Ur-Ich*) remains pre-reflectively self-aware yet never wholly capturable as a static themed object.',
    teachingTakeaway:
      'You can photograph your shadow, never the active lens itself in the act of shooting—that elusive living edge is Husserl’s *Ur-Ich*.',
    distractorAnalysis: {
      1: {
        trapName: 'Somatic Absurdity',
        whyTempting: 'None.',
        refutation: 'Purely transcendental-temporal reflection paradox.',
      },
      2: {
        trapName: 'Chronological Error',
        whyTempting: 'None.',
        refutation: 'The C-Manuscripts (1929–1934) prove Husserl’s deepest investigations into time came at the *very end* of his life.',
      },
      3: {
        trapName: 'Reification Trap',
        whyTempting: 'Objectifying reflection turns flow into a thing.',
        refutation: 'Held stresses *only the reflected shadow* gets objectified—the functioning *Ur-Ich* resists dead clock-reification.',
      },
    },
  },
  {
    id: 'phen-q242',
    number: 242,
    tier: 'Expert',
    subfield: SF.intersubjectivitySocial,
    topic: 'Michael Theunissen: Transcendental Ego vs. Dialogical I–Thou',
    sourceAnchor: 'Michael Theunissen, The Other (Der Andere, 1965)',
    stem: 'In his classic comparative study *The Other* (*Der Andere*, 1965), what overarching contrast does Michael Theunissen draw between *transcendental phenomenology* (Husserl, Heidegger, Sartre) and *dialogical philosophy* (Martin Buber, Franz Rosenzweig)?',
    options: [
      'Transcendental phenomenology tends to construct the Other starting *from* an ego’s constitutive horizon (or as a threatening rival look in Sartre), whereas *dialogical philosophy* holds that the "Between" (*das Zwischen*) of genuine *I–Thou* encounter precedes and constitutes *I* and *Thou* equiprimordially',
      'Buber argues human beings can only ever speak to inanimate rocks via *I–It*',
      'Husserl and Sartre rejected first-person philosophy completely in favor of medieval scholastic dialogue',
      'Theunissen concludes both traditions share zero philosophical disagreement on alterity',
    ],
    correctIndex: 0,
    correctExplanation:
      'Theunissen’s monumental critique bridges transcendental phenomenology to Levinas and Buber: even Heidegger’s *Mitsein* leaves authentic *Being-toward-death* solitary, whereas dialogical *I–Thou* (and later Levinas’s *Saying*) places *encounter* itself prior to solitary constitution.',
    teachingTakeaway:
      'Transcendental phenomenology asks *how I constitute you*; dialogical *I–Thou* asks *how our "Between" brings both of us to life*.',
    distractorAnalysis: {
      1: {
        trapName: 'Buber Reversal',
        whyTempting: '*I–It* is Buber’s contrasted foil.',
        refutation: 'Buber elevates living *I–Thou* dialogue specifically *against* reducing people into manipulable *I–It* things.',
      },
      2: {
        trapName: 'Role Swap',
        whyTempting: 'None.',
        refutation: 'Husserl and Sartre precisely represent the *egological/transcendental* pole in Theunissen’s contrast.',
      },
      3: {
        trapName: 'Harmony Fabrication',
        whyTempting: 'Both reject solipsism.',
        refutation: 'Theunissen’s entire book dissects their deep structural tension between constitution and encounter.',
      },
    },
  },
  {
    id: 'phen-q243',
    number: 243,
    tier: 'Expert',
    subfield: SF.intersubjectivitySocial,
    topic: 'Dan Zahavi: Empathy vs. Emotional Sharing / We-Intentionality',
    sourceAnchor: 'Dan Zahavi, Self and Other (2014), Ch. 10 & 14 ("Empathy and Beyond")',
    stem: 'In *Self and Other* (2014), why does Dan Zahavi insist on keeping basic perceptual *empathy* (*Einfühlung*) structurally distinct from *emotional sharing* (*Miteinanderfühlen*) and *we-intentionality*?',
    options: [
      'Because *empathy* preserves asymmetric face-to-face differentiation ("I grasp *your* sadness as yours without necessarily sharing it or acting jointly"), whereas *emotional sharing* and *we-experience* involve reciprocal identification with a plural "we" subject—meaning empathy can occur even between bitter enemies without creating solidarity',
      'Because empathy occurs exclusively among inanimate tools while sharing occurs among birds',
      'Because Zahavi claims human beings are completely incapable of any collective "we" action',
      'Because emotional sharing requires erasing every trace of individual first-person consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Uniting Edith Stein, Max Scheler, and contemporary analytic collective-intentionality debates (Bratman, Gilbert, Searle), Zahavi clears up endless confusion: a torturer can *empathetically* read a victim’s terror accurately without *sympathizing* or *sharing* a communal "We"!",',
    teachingTakeaway:
      'Understanding *your* pain (*empathy*) doesn’t automatically create caring solidarity (*sympathy*) or a joint plural *"We"* (*sharing*).',
    distractorAnalysis: {
      1: {
        trapName: 'Category Absurdity',
        whyTempting: 'None.',
        refutation: 'Strictly interpersonal human phenomenology.',
      },
      2: {
        trapName: 'Individualist Overstatement',
        whyTempting: 'Zahavi defends minimal individual *for-me-ness*.',
        refutation: 'Zahavi explicitly builds an original account of *we-experience* grounded in mutually intertwined first-person perspectives.',
      },
      3: {
        trapName: 'Merger Fallacy',
        whyTempting: '"Plural subject" sounds like erasing "I."',
        refutation: 'Zahavi insists genuine *emotional sharing* requires plural distinct *I*s participating reciprocally—never mindless *contagion* melting individuals away.',
      },
    },
  },
  {
    id: 'phen-q244',
    number: 244,
    tier: 'Expert',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: World-Time (Datability, Spannedness, Publicness) vs. Clock-Time (§§78–81)',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §§78–81',
    stem: 'In Division II Ch. 6 (§§78–81) of *Being and Time*, how does Heidegger explain the gradual derivation from primordial ecstatic temporality down to the everyday *vulgar* concept of time as a bare sequence of uniform "now"-points?',
    options: [
      'Everyday practical *world-time* still bears four ecstatic traits—*datability* ("now-that I’m hammering"), *spannedness* ("while waiting until sunset"), *publicness*, and *significance* ("time *for* dinner")—which only get leveled down into empty abstract *clock-ticks* when Dasein stares detachably at a moving pointer-hand as *Vorhandenheit*',
      'Heidegger argues wristwatch physics came first chronologically and invented human Care later',
      'Datability means memorizing calendar birthdays without ever noticing practical tasks',
      'Heidegger claims ancient societies lacked any practical sense of morning or evening prior to Swiss watches',
    ],
    correctIndex: 0,
    correctExplanation:
      'Filling the crucial missing bridge between ecstatic Care (§65) and Aristotle/Hegel’s linear "now"-succession (§82), §§78–81 analyze how practical *now-when-to-do-X* (*world-time*) degrades into empty homogeneous ticking *nows* once stripped of worldly significance.',
    teachingTakeaway:
      'Ecstatic Care -> meaningful *world-time* ("time *for* dinner") -> stripped abstract *clock-time* (blank uniform *now* ticks).',
    distractorAnalysis: {
      1: {
        trapName: 'Priority Inversion',
        whyTempting: 'Scientific physics treats t-axis ticks as fundamental.',
        refutation: 'Heidegger systematically derives bare *now*-series as an impoverished abstraction from *world-time* and ecstatic temporality.',
      },
      2: {
        trapName: 'Calendar Literalism',
        whyTempting: '"Datability" evokes dates like "Nov 28."',
        refutation: 'Heideggerian *Datierbarkeit* means tying "now," "then," and "formerly" structurally to concrete *worldly happenings* ("now that the train arrives").',
      },
      3: {
        trapName: 'Technological Fabrication',
        whyTempting: 'Heidegger discusses sundials and clocks.',
        refutation: '§79 explicitly traces how natural astronomical sun-reckoning already articulated practical *world-time* millennia before mechanical watches.',
      },
    },
  },
  {
    id: 'phen-q245',
    number: 245,
    tier: 'Expert',
    subfield: SF.existentialEmbodied,
    topic: 'Late Merleau-Ponty: Language & Ideal Meaning as "Flesh of a Second Degree"',
    sourceAnchor: 'Maurice Merleau-Ponty, The Visible and the Invisible (1964), Ch. 4 & Working Notes',
    stem: 'In the final pages of *"The Intertwining—The Chiasm"* (*The Visible and the Invisible*), how does Merleau-Ponty account for abstract ideal concepts and language without retreating into Cartesian dualism or Platonism?',
    options: [
      'By calling language and ideal meaning a *"flesh of a second degree"* (*sublimation* of sensible Flesh): speech, voice, and conceptual silence fold over the visible sensible world recursively via diacritical differences—growing *out of* carnal reversibility rather than hovering in a disembodied heaven',
      'By declaring abstract concepts impossible illusions produced by faulty grammar',
      'By restoring Plato’s immutable transcendent Forms utterly divorced from bodily speech',
      'By reducing all poetic language strictly to unconscious gastric reflexes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Resolving how a philosophy of bodily perception handles pure mathematics, literature, and philosophy itself, late Merleau-Ponty unites Saussure’s diacritical signs with *la chair*: ideal meaning is the invisible *lining* and recursive *chiasm* inside spoken, gesturing flesh.',
    teachingTakeaway:
      'Ideas aren’t ethereal ghosts floating above Flesh—late Merleau-Ponty reveals language and thought as *sublimated Flesh of a second degree*.',
    distractorAnalysis: {
      1: {
        trapName: 'Nominalist Skepticism',
        whyTempting: 'Emphasizing carnal body sounds anti-abstract.',
        refutation: 'Merleau-Ponty honors Proust’s musical/literary "sensible ideas" and philosophical thought as authentic achievements.',
      },
      2: {
        trapName: 'Platonist Regression',
        whyTempting: 'He validates *ideal* meaning.',
        refutation: 'He explicitly refuses separating the "invisible" ideal realm from its carnal visible anchorage.',
      },
      3: {
        trapName: 'Crude Behaviorism',
        whyTempting: 'None.',
        refutation: 'Wholly foreign to *The Visible and the Invisible*.',
      },
    },
  },
  {
    id: 'phen-q246',
    number: 246,
    tier: 'Expert',
    subfield: SF.alterityHermeneutics,
    topic: 'Levinas: Illeity (Illéité) & The Immemorial Trace',
    sourceAnchor: 'Emmanuel Levinas, Otherwise than Being (1974), Ch. 1 & 5; "The Trace of the Other" (1963)',
    stem: 'In *Otherwise than Being*, what does Emmanuel Levinas signify by the difficult neologism *Illeity* (*illéité*—derived from the third-person pronoun *il*, "He/That") in relation to the Face of the Other?',
    options: [
      'That the Infinite never steps onto stage as a present visible *Thou* or familiar object of dialogue; rather, *Illeity* names the withdrawing "third-person" ethical trace of an *immemorial past* commanding my responsibility through the vulnerable Face without collapsing into symmetric partnership',
      'That only male pronouns can ever hold ethical status inside human communities',
      'That ethical duty evaporates whenever a third party enters a conversation',
      'That God appears directly as an ordinary physical rock observable under microscopes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Guarding Infinity against slipping into intimate Buberian *I–Thou* symmetry or direct phenomenal intuition, Levinas uses *Illeity* to mark an irreducible withdrawal ("passed before any present") leaving an ethical *trace* directly across the neighbor’s needy Face.',
    teachingTakeaway:
      '*Illeity* keeps the Infinite from turning into a chummy equal or visible idol—leaving a pure *immemorial ethical trace* in the stranger’s Face.',
    distractorAnalysis: {
      1: {
        trapName: 'Grammatical Gender Literalism',
        whyTempting: 'French *il* literally translates "he."',
        refutation: 'Levinas uses *il* grammatically as the *non-dialogue* third-person pronoun of transcendence (neither "I" nor present "You"), unrelated to restricting gender.',
      },
      2: {
        trapName: 'Third-Party Confusion',
        whyTempting: 'Close terminology (*le Tiers* vs. *illéité*).',
        refutation: 'While *le Tiers* forces political justice, neither *le Tiers* nor *Illeity* abolishes infinite responsibility.',
      },
      3: {
        trapName: 'Idolatrous Presence Trap',
        whyTempting: 'None.',
        refutation: 'Levinas insists *Illeity* resists phenomenal manifestation altogether (*otherwise than being*).',
      },
    },
  },
  {
    id: 'phen-q247',
    number: 247,
    tier: 'Expert',
    subfield: SF.alterityHermeneutics,
    topic: 'Jean-Luc Marion: Phenomenon of Revelation as Formal Possibility',
    sourceAnchor: 'Jean-Luc Marion, Being Given (1997), §24',
    stem: 'In §24 of *Being Given*, how does Jean-Luc Marion distinguish a *phenomenon of revelation* (saturated simultaneously across Event, Idol, Flesh, and Icon) from *dogmatic revealed theology*?',
    options: [
      'Phenomenology restricts itself strictly to establishing the *formal structural possibility* of a maximum-saturation phenomenon given without conceptual preconditions—leaving whether any actual historical Revelation empirically occurred wholly outside phenomenology’s remit to theology',
      'Phenomenology deductively proves specific historical miracles occurred through logic alone',
      'Marion forbids analyzing artworks, historical events, or human gazes inside phenomenology',
      'Phenomenology declares religious or revelatory experiences impossible a priori',
    ],
    correctIndex: 0,
    correctExplanation:
      'To preserve strict phenomenological discipline against Dominique Janicaud’s "theological turn" charge, Marion meticulously separates *possibility* (describing the pure structural ceiling of saturation across all four Kantian rubrics) from *facticity/faith* (which phenomenology neither asserts nor forbids).',
    teachingTakeaway:
      'Marion’s boundary line: phenomenology charts *the pure formal possibility* of fourth-power saturation, never asserting historical miracles as proof.',
    distractorAnalysis: {
      1: {
        trapName: 'Theological Overreach Trap',
        whyTempting: 'Marion discusses Christ’s transfiguration as an illustrative paradigm.',
        refutation: 'Marion explicitly insists he invokes religious texts purely as *hypothetical/phenomenological models of possibility*, never dogmatic proofs.',
      },
      2: {
        trapName: 'Scope Exclusion Error',
        whyTempting: 'None.',
        refutation: 'Artworks (*Idol*), revolutions (*Event*), agony (*Flesh*), and gazes (*Icon*) stand centrally inside Marion’s secular canon.',
      },
      3: {
        trapName: 'Secularist Prohibition Trap',
        whyTempting: 'Enlightenment rationalism barred miracles a priori.',
        refutation: 'Marion charges *a priori* bans on excessive givenness with violating Husserl’s Principle of All Principles ("accept whatever gives itself, strictly as it gives itself").',
      },
    },
  },
  {
    id: 'phen-q248',
    number: 248,
    tier: 'Expert',
    subfield: SF.neurophenomenologyMind,
    topic: 'Zahavi & Kriegel: Thin "For-Me-Ness" vs. Focal "Me-Ness"',
    sourceAnchor: 'Dan Zahavi & Uriah Kriegel, "For-Me-Ness: What It Is and What It Is Not" (2015)',
    stem: 'In their 2015 precision paper *"For-Me-Ness: What It Is and What It Is Not,"* why do Dan Zahavi and Uriah Kriegel reject critics who deny *for-me-ness* because they find no extra "Me-feeling" inside absorbed visual perception?',
    options: [
      'Because *for-me-ness* is NOT a rich thematic self-focus ("me-ness") or an extra perceptual object sitting beside blue sky—it is the *thin constitutive dative structure* ("how" blue sky is given *for me* rather than occurring un-experienced), remaining invariant whether I focus outward or introspect',
      'Because Zahavi and Kriegel claim only narcissists possess conscious experience',
      'Because they concede absorbed sports flow eliminates phenomenal consciousness altogether',
      'Because *for-me-ness* refers strictly to remembering one’s social security number',
    ],
    correctIndex: 0,
    correctExplanation:
      'Answering Prinz, Dreyfus, and Garfield cleanly, Zahavi and Kriegel distinguish *thick/focal self-awareness* (often absent during flow states) from *thin constitutive for-me-ness* (the baseline first-personal manifestation characterizing every conscious episode simply by being *lived*).',
    teachingTakeaway:
      'Don’t hunt for an extra "Me-blob" inside redness; *for-me-ness* is the *adverbial first-person how* in which redness appears.',
    distractorAnalysis: {
      1: {
        trapName: 'Egoistic Caricature',
        whyTempting: '"For-me-ness" sounds selfish or self-obsessed.',
        refutation: 'Even selfless compassion or deep absorption retains constitutive first-personal *for-me-ness*.',
      },
      2: {
        trapName: 'Flow-Zombie Trap',
        whyTempting: 'Flow feels wonderfully transparent.',
        refutation: 'Flow eliminates distracting *focal self-monitoring*, yet remains richly phenomenal *for the athlete or pianist*.',
      },
      3: {
        trapName: 'Semantic Autobiography Trap',
        whyTempting: 'None.',
        refutation: 'Zero conceptual or numerical identity facts required.',
      },
    },
  },
  {
    id: 'phen-q249',
    number: 249,
    tier: 'Expert',
    subfield: SF.neurophenomenologyMind,
    topic: 'Giovanna Colombetti: Primordial Affectivity & Affective Science',
    sourceAnchor: 'Giovanna Colombetti, The Feeling Body: Affective Science Meets the Enactive Mind (2014)',
    stem: 'In *The Feeling Body* (2014), how does Giovanna Colombetti synthesize enactivism, Husserlian *Affektion*, and Heideggerian *Befindlichkeit* to challenge mainstream affective neuroscience?',
    options: [
      'By establishing *primordial affectivity*: instead of relegating emotion to discrete evolutionary alarm-modules bolted onto cold rational cognition, *all* living sense-making is intrinsically affective—meaning bare cognitive perception already carries bodily value-valence and mood-attunement',
      'By proving emotions exist strictly inside abstract disembodied AI logic trees without bodies',
      'By arguing human beings possess precisely two discrete emotions completely unrelated to bodily posture',
      'By rejecting Merleau-Ponty’s body schema in favor of Watsonian stimulus-reflex behaviorism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing directly on *Being and Time* §29, Husserl’s *Passive Synthesis*, and Thompson’s *Mind in Life*, Colombetti critiques Ekman-style discrete modular "affect programs," proving affectivity is co-extensive with embodied *sense-making* itself.',
    teachingTakeaway:
      'Cognition isn’t cold logic plus occasional emotion spice—*primordial affectivity* makes all lived sense-making inherently value-tuned.',
    distractorAnalysis: {
      1: {
        trapName: 'Disembodied AI Inversion',
        whyTempting: 'None.',
        refutation: 'Colombetti places the *feeling lived body* at the irreducible center of affectivity.',
      },
      2: {
        trapName: 'Basic-Emotion Narrowing',
        whyTempting: 'Basic Emotion Theory posits fixed discrete modules.',
        refutation: 'Colombetti explicitly critiques rigid Basic Emotion atomism in favor of continuous dynamic *affective bodily styling*.',
      },
      3: {
        trapName: 'Behaviorist Collapse',
        whyTempting: 'None.',
        refutation: 'Colombetti champions first-person phenomenological precision alongside dynamic neuroscience.',
      },
    },
  },
  {
    id: 'phen-q250',
    number: 250,
    tier: 'Expert',
    subfield: SF.neurophenomenologyMind,
    topic: 'Phenomenology Grand Synthesis: Anti-Cartesian Arc Across Two Centuries',
    sourceAnchor: 'Brentano (1874), Husserl (1900–36), Heidegger (1927), Merleau-Ponty (1945–64), Levinas (1961–74), Zahavi & Varela (1996–2014)',
    stem: 'Tracing the unbroken arc from Brentano and Husserl through Heidegger, Beauvoir, Merleau-Ponty, Levinas, and contemporary neurophenomenology, what shared foundational breakthrough unites the entire phenomenological tradition despite its intense internal debates?',
    options: [
      'Replacing the modern Cartesian myth of a closed inner mental theater facing meaningless dead physical matter with rigorous structural investigation of *how* meaning, worldhood, embodiment, time, alterity, and selfhood manifest directly in lived experience—preserving anti-psychologistic rigor while engaging cognitive science reciprocally',
      'Proving conscious first-person experience is an illusory mistake to be replaced by empty syntax',
      'Establishing that every external physical object is fabricated privately inside one solitary skull',
      'Abandoning all dialogue with logic, psychopathology, social theory, and empirical science',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whether via Husserl’s intentional correlation and *Lebenswelt*, Heidegger’s *Being-in-the-world*, Merleau-Ponty’s *Flesh*, Levinas’s *Face*, or Varela and Zahavi’s *neurophenomenology*, phenomenology dismantles both inner-box Cartesianism and blind eliminative scientism by returning rigorously *to the things themselves* as lived.',
    teachingTakeaway:
      'Phenomenology’s unifying signature: *consciousness is world-involving, temporal, embodied, and intersubjective*—never a ghost inside a box.',
    distractorAnalysis: {
      1: {
        trapName: 'Illusionist Opposite',
        whyTempting: 'Neurophilosophy often flirts with eliminativism.',
        refutation: 'Every wing of phenomenology defends the irreducible primacy of lived experiential manifestation.',
      },
      2: {
        trapName: 'Solipsistic Idealism Trap',
        whyTempting: 'Critics confuse transcendental constitution with private dreaming.',
        refutation: 'From Husserl’s Hua XIII–XV and Stein/Scheler to Schutz, Heidegger, and Levinas, intersubjectivity grounds shared objectivity.',
      },
      3: {
        trapName: 'Armchair Isolationism Myth',
        whyTempting: 'Classical Husserl fiercely opposed naive naturalism.',
        refutation: 'Husserl founded formal mereology and logic, Stein and Schutz built social/political science, Merleau-Ponty mined neurology, and Varela/Parnas transform contemporary labs and hospitals.',
      },
    },
  },
];
