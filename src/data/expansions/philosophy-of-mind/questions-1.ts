import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedQuestionsPart1: ExamQuestion[] = [
  // SET II: Q51–Q100 (10 Basic, 13 Intermediate, 14 Advanced, 13 Expert)
  // BASIC (Q51–Q60)
  {
    id: 'mind-q51',
    number: 51,
    tier: 'Basic',
    subfield: SF.DUALISM,
    topic: 'Property Dualism vs. Substance Dualism',
    sourceAnchor: 'David Chalmers, The Conscious Mind (1996), Ch. 4; C.D. Broad (1925)',
    stem: 'What distinguishes Property Dualism from Cartesian Substance Dualism?',
    options: [
      'Property dualism holds there is only one kind of physical substance (e.g., brains) that bears irreducible non-physical mental properties',
      'Property dualism denies that physical matter exists outside human perception',
      'Property dualism equates every mental property with neural chemistry via type identity',
      'Property dualism claims minds are unextended immaterial substances capable of surviving bodily destruction',
    ],
    correctIndex: 0,
    correctExplanation:
      'Property dualists reject disembodied immaterial substances (res cogitans) and accept a single physical substance ontology, yet deny that conscious/phenomenal properties reduce to physical properties.',
    teachingTakeaway:
      'One physical substance, two irreducible property kinds = Property Dualism; two independent substances = Substance Dualism.',
    distractorAnalysis: {
      1: {
        trapName: 'Subjective Idealism Confusion',
        whyTempting: 'Both reject purely mechanistic physicalist reduction.',
        refutation: 'Denying mind-independent physical matter describes Berkeleyan idealism, not property dualism.',
      },
      2: {
        trapName: 'Type-Identity Collapse',
        whyTempting: 'Property dualism affirms physical substances.',
        refutation: 'Equating mental properties with neural types defines physicalist Type Identity, the exact rival of property dualism.',
      },
      3: {
        trapName: 'Cartesian Substance Attribution',
        whyTempting: 'Both positions are forms of dualism.',
        refutation: 'Positing an unextended immaterial substance defines Cartesian Substance Dualism.',
      },
    },
  },
  {
    id: 'mind-q52',
    number: 52,
    tier: 'Basic',
    subfield: SF.DUALISM,
    topic: 'Malebranche’s Occasionalism',
    sourceAnchor: 'Nicolas Malebranche, The Search After Truth (1674–75), VI.2.3',
    stem: 'How does Nicolas Malebranche’s Occasionalism explain apparent causal interaction between mind and body?',
    options: [
      'Physical neurons directly strike an immaterial soul at the pineal gland',
      'Bodily events serve only as occasions upon which God directly causes the corresponding sensations or bodily movements',
      'Mental events are powerless byproducts that exert no effects while physical brain activity acts autonomously',
      'Both mind and body reduce to purely physical dispositions of observable behavior',
    ],
    correctIndex: 1,
    correctExplanation:
      'Malebranche argues created finite minds and bodies possess no genuine causal power over each other; God acts directly on every occasion to correlate volitions and bodily motions.',
    teachingTakeaway:
      'In Occasionalism, finite events are mere triggers ("occasions"); God is the sole true cause linking mind and body.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Pineal Mechanism',
        whyTempting: 'Malebranche was a Cartesian responder to Descartes.',
        refutation: 'Descartes proposed pineal interaction; Malebranche specifically rejected finite mind-body causal contact.',
      },
      2: {
        trapName: 'Epiphenomenalist Misreading',
        whyTempting: 'Both deny mind-to-body causal influence by the finite mind itself.',
        refutation: 'Epiphenomenalism treats physical brain events as genuinely causing mental states without God; Malebranche denies finite secondary causation altogether.',
      },
      3: {
        trapName: 'Behaviorist Anachronism',
        whyTempting: 'Eliminates Cartesian interaction puzzles.',
        refutation: 'Malebranche retains immaterial souls and material bodies as distinct substances.',
      },
    },
  },
  {
    id: 'mind-q53',
    number: 53,
    tier: 'Basic',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Logical vs. Methodological Behaviorism',
    sourceAnchor: 'Gilbert Ryle (1949); B.F. Skinner, Science and Human Behavior (1953)',
    stem: 'What separates philosophical Logical Behaviorism (Ryle, Hempel) from psychological Methodological Behaviorism (Watson, early behavioral labs)?',
    options: [
      'Logical behaviorism treats mental talk as analytical shorthand for behavioral dispositions, whereas methodological behaviorism prescribes studying observable stimulus-response behavior in science',
      'Logical behaviorism affirms Cartesian souls, whereas methodological behaviorism studies brain neurons',
      'Methodological behaviorism relies solely on introspective reports, whereas logical behaviorism rejects all language',
      'Logical behaviorism insists pain is C-fiber firing, whereas methodological behaviorism insists pain is immaterial',
    ],
    correctIndex: 0,
    correctExplanation:
      'Logical behaviorism advances a semantic/conceptual thesis about what mental terms mean (dispositions to act), while methodological behaviorism sets a scientific rule restricting psychological inquiry to observable inputs and outputs.',
    teachingTakeaway:
      'Logical behaviorism = thesis about *meaning* of mind-talk; Methodological behaviorism = *experimental method* excluding inner variables.',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Inversion',
        whyTempting: 'Ryle discusses Descartes’s ghost extensively.',
        refutation: 'Ryle attacks Cartesian soul-substance as a category mistake rather than affirming it.',
      },
      2: {
        trapName: 'Introspectionist Reversal',
        whyTempting: 'Early psychology used introspection.',
        refutation: 'Watson and Skinner founded methodological/radical behaviorism explicitly *against* introspectionism.',
      },
      3: {
        trapName: 'Identity Theory Mix-Up',
        whyTempting: 'Both are anti-dualist mid-century views.',
        refutation: 'Equating pain with C-fibers belongs to Place/Smart Type Identity Theory, not logical behaviorism.',
      },
    },
  },
  {
    id: 'mind-q54',
    number: 54,
    tier: 'Basic',
    subfield: SF.FUNCTIONALISM,
    topic: 'Turing-Machine Functionalism',
    sourceAnchor: 'Hilary Putnam, "Minds and Machines" (1960) & "The Nature of Mental States" (1967)',
    stem: 'In Hilary Putnam’s early Machine Functionalism, what defines a specific mental state type such as pain?',
    options: [
      'Exclusively mammalian C-fiber excitation in the central nervous system',
      'An immaterial sensation residing in a non-spatial thinking substance',
      'A state occupying a specific row-and-column role in a probabilistic automaton table linking sensory inputs, internal states, and motor outputs',
      'Merely uttering the English word "ouch" in social settings',
    ],
    correctIndex: 2,
    correctExplanation:
      'Putnam modeled minds as probabilistic finite-state Turing machines whose mental states are individuated by their functional transition relations among inputs, internal states, and outputs.',
    teachingTakeaway:
      'Machine functionalism equates mind with software transition architecture—independent of whether hardware is neurons or silicon.',
    distractorAnalysis: {
      0: {
        trapName: 'Hardware Type-Identity Trap',
        whyTempting: 'Pain correlates with C-fibers in humans.',
        refutation: 'Putnam introduced Turing functionalism explicitly to refute neurochemical type-identity chauvinism.',
      },
      1: {
        trapName: 'Cartesian Dualism Trap',
        whyTempting: 'Functional states are non-identical to brain chemistry.',
        refutation: 'Functionalism is substrate-neutral rather than committed to non-physical Cartesian substances.',
      },
      3: {
        trapName: 'Crude Behaviorism Trap',
        whyTempting: 'Both examine inputs and outputs.',
        refutation: 'Automaton functionalism critically incorporates *internal states* transitioning into other internal states, not bare verbal reflexes.',
      },
    },
  },
  {
    id: 'mind-q55',
    number: 55,
    tier: 'Basic',
    subfield: SF.FUNCTIONALISM,
    topic: 'Extended Mind Parity Principle',
    sourceAnchor: 'Andy Clark & David Chalmers, "The Extended Mind" (1998)',
    stem: 'What does Andy Clark and David Chalmers’s "Parity Principle" assert in their Extended Mind thesis?',
    options: [
      'Any tool anyone ever touches temporarily becomes part of their personal consciousness',
      'If an external process plays a functional role that we would unhesitatingly count as cognitive were it done inside the head, that part of the world counts as part of the cognitive process',
      'Every human brain possesses equal computational speed across all biological ages',
      'Semantic meanings depend strictly on hidden microphysical chemistry like H2O and XYZ',
    ],
    correctIndex: 1,
    correctExplanation:
      'Clark and Chalmers’s Parity Principle challenges bio-chauvinism: if Otto’s reliably consulted notebook guides his walk to MoMA in the exact same functional way as Inga’s neural memory, the notebook forms part of his extended belief substrate.',
    teachingTakeaway:
      'Parity Principle: treat external props equally with neurons whenever they play the same coupled cognitive role ("glue and trust").',
    distractorAnalysis: {
      0: {
        trapName: 'Unrestricted Bloat Caricature',
        whyTempting: 'Extended Mind expands cognition past the skull.',
        refutation: 'Clark and Chalmers require strict coupling criteria (constant availability, automatic endorsement, easy retrieval)—not any random touched tool.',
      },
      2: {
        trapName: 'Literal Equality Misreading',
        whyTempting: 'The word "parity" suggests numerical equality.',
        refutation: '"Parity" means symmetric epistemic/ontological treatment between inner neurons and outer functional vehicles, not equal brain speed.',
      },
      3: {
        trapName: 'Passive Semantic Externalism Swap',
        whyTempting: 'Both views are varieties of externalism.',
        refutation: 'Distant H2O fixes *semantic content* passively (Putnam); Extended Mind concerns *active causal vehicles* driving immediate cognition.',
      },
    },
  },
  {
    id: 'mind-q56',
    number: 56,
    tier: 'Basic',
    subfield: SF.INTENTIONALITY,
    topic: 'Anscombe’s Direction of Fit',
    sourceAnchor: 'G.E.M. Anscombe, Intention (1957), §32',
    stem: 'In G.E.M. Anscombe’s famous supermarket example illustrating "direction of fit," how do a detective’s list and a shopper’s list differ when a cart item mismatches the written item?',
    options: [
      'The detective alters the cart to match his list, whereas the shopper alters his list to match the cart',
      'Both the detective and the shopper discard their lists because lists lack intentionality',
      'The detective corrects his list to match the cart (mind-to-world), whereas the shopper corrects the cart to match his list (world-to-mind)',
      'Neither discrepancy involves any error because written ink has only derived intentionality',
    ],
    correctIndex: 2,
    correctExplanation:
      'Beliefs have mind-to-world direction of fit (the detective’s list tracks reality and must change if wrong); desires/intentions have world-to-mind direction of fit (the shopper’s list directs action to make reality conform to the list).',
    teachingTakeaway:
      'Belief = Detective (change mind if world differs); Desire/Intention = Shopper (change world/cart if it differs from plan).',
    distractorAnalysis: {
      0: {
        trapName: 'Direction Inversion',
        whyTempting: 'Both involve comparing the exact same list and cart.',
        refutation: 'Changing the cart is the shopper’s job (desire/intention); changing the list is the detective’s job (belief/report).',
      },
      1: {
        trapName: 'Anti-Intentionalist Dismissal',
        whyTempting: 'Lists are external artifacts.',
        refutation: 'Anscombe uses the two lists precisely to model the normative direction of intentional belief vs. intentional action.',
      },
      3: {
        trapName: 'Searlean Jargon Intrusion',
        whyTempting: 'Searle later analyzed derived intentionality and direction of fit.',
        refutation: 'Anscombe’s point concerns the asymmetric normative standard of correction, regardless of paper ink.',
      },
    },
  },
  {
    id: 'mind-q57',
    number: 57,
    tier: 'Basic',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Causal Overdetermination',
    sourceAnchor: 'Jaegwon Kim, Mind in a Physical World (1998), Ch. 2',
    stem: 'In debates over mental causation, what does "causal overdetermination" mean?',
    options: [
      'A mental event occurs purely as an accidental side-effect with no causes',
      'Two distinct, independently sufficient causes simultaneously bring about the exact same physical effect (like two separate bullets shattering a window at once)',
      'Every physical event fails to obey deterministic physical laws',
      'An effect precedes its own physical cause backward in time',
    ],
    correctIndex: 1,
    correctExplanation:
      'Causal overdetermination occurs when a single effect has two distinct, individually sufficient causes—the outcome Kim’s Exclusion Argument deems implausible as a systematic rule for everyday mental action.',
    teachingTakeaway:
      'Overdetermination = two independent sufficient causes (like twin snipers) hitting the same effect at once.',
    distractorAnalysis: {
      0: {
        trapName: 'Uncaused Randomness Mix-Up',
        whyTempting: '"Over-" can sound like excess irregularity.',
        refutation: 'Overdetermination means *too many* sufficient causes, not zero causes.',
      },
      2: {
        trapName: 'Anomalism Confusion',
        whyTempting: 'Both terms arise in Davidson-Kim mental causation debates.',
        refutation: 'Overdetermination assumes physical causes ARE sufficient and asks why a second mental cause wouldn’t be redundant.',
      },
      3: {
        trapName: 'Retrocausation Trap',
        whyTempting: 'Prefix confusion.',
        refutation: 'Overdetermination concerns simultaneous or joint sufficiency, not backward time-travel causation.',
      },
    },
  },
  {
    id: 'mind-q58',
    number: 58,
    tier: 'Basic',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Locke’s Distinction: Man vs. Person',
    sourceAnchor: 'John Locke, An Essay Concerning Human Understanding (1694), II.xxvii.6–15',
    stem: 'Why does John Locke distinguish "man" (biological human animal) from "person" in his account of personal identity?',
    options: [
      'Because "man" depends on continuity of an organized living biological body, whereas "person" is a forensic moral term unified by conscious memory',
      'Because "man" possesses an immortal Cartesian soul, whereas "person" refers only to legal corporations',
      'Because Locke believes animals are conscious machines lacking biological organization',
      'Because memory belongs strictly to bodily muscles rather than reflective awareness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Locke separates animal identity (participation in the same continued life of organized matter) from personal identity (continuity of self-reflexive consciousness), illustrated when a prince’s consciousness wakes in a cobbler’s body.',
    teachingTakeaway:
      'For Locke, biological life defines the *human animal* ("man"); appropriated conscious memory defines the moral *person*.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Soul Misattribution',
        whyTempting: 'Locke discusses immaterial substances in Essay II.27.',
        refutation: 'Locke explicitly denies that identity of *substance* (even immaterial soul) constitutes personal identity—two people could share one soul if memories vanished.',
      },
      2: {
        trapName: 'Cartesian Bête-Machine Swap',
        whyTempting: 'Descartes called non-human animals machines.',
        refutation: 'Locke defines biological animals by unified living organization, not Cartesian mechanism.',
      },
      3: {
        trapName: 'Bodily-Memory Inversion',
        whyTempting: 'Muscle habits persist over time.',
        refutation: 'Locke anchors personhood strictly in *reflective consciousness*, not muscle reflexes.',
      },
    },
  },
  {
    id: 'mind-q59',
    number: 59,
    tier: 'Basic',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Frankfurt: Wantons vs. Persons',
    sourceAnchor: 'Harry G. Frankfurt, "Freedom of the Will and the Concept of a Person" (1971)',
    stem: 'According to Harry Frankfurt, what distinguishes a "wanton" from a genuine "person" in the structure of agency?',
    options: [
      'A wanton lacks any first-order desires for food, shelter, or pleasure',
      'A wanton is someone whose actions are constantly controlled by an external neuroscientist’s brain chip',
      'A wanton may possess first-order desires and reason instrumentally, yet has no second-order volitions caring which desire moves them to act',
      'A wanton always acts rationally on moral duties without emotional temptation',
    ],
    correctIndex: 2,
    correctExplanation:
      'Frankfurt defines a wanton as a creature indifferent to the enterprise of evaluating its own will—lacking second-order volitions about which first-order desire should become effective.',
    teachingTakeaway:
      'Persons care which first-order urge wins (2nd-order volitions); Wantons simply drift with whichever urge happens to be strongest.',
    distractorAnalysis: {
      0: {
        trapName: 'Zero-Desire Trap',
        whyTempting: '"Wanton" sounds empty or passive.',
        refutation: 'Wantons can have fierce first-order urges (e.g., Frankfurt’s wanton addict) and sharp strategic intelligence.',
      },
      1: {
        trapName: '1969/1971 Paper Blend',
        whyTempting: 'Frankfurt is famous for both the Black/Jones chip (1969) and wantons (1971).',
        refutation: 'Black’s chip tests the Principle of Alternate Possibilities (1969), not the definition of a wanton (1971).',
      },
      3: {
        trapName: 'Kantian Moralist Inversion',
        whyTempting: 'Self-control sounds disciplined.',
        refutation: 'Frankfurt’s wanton acts purely on immediate unendorsed impulse without reflective self-governance.',
      },
    },
  },
  {
    id: 'mind-q60',
    number: 60,
    tier: 'Basic',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Simulation Theory vs. Theory-Theory',
    sourceAnchor: 'Alvin Goldman (2006); Alison Gopnik & Henry Wellman (1992)',
    stem: 'How do "Theory-Theory" and "Simulation Theory" disagree over how humans attribute beliefs and emotions to other minds?',
    options: [
      'Theory-Theory holds we deduce others’ minds from an internal folk-psychological law-theory, whereas Simulation Theory holds we run our own decision/emotion system offline in their shoes',
      'Theory-Theory claims other minds do not exist, whereas Simulation Theory claims only AI systems have minds',
      'Simulation Theory denies that humans possess mirror mechanisms or empathy, whereas Theory-Theory affirms telepathy',
      'Theory-Theory treats every person as a zombie, whereas Simulation Theory endorses substance dualism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Theory-Theorists argue mindreading works like deploying a tacit causal scientific theory of beliefs/desires, while Simulationists argue we feed pretend inputs into our own mental machinery offline to project what another person thinks or feels.',
    teachingTakeaway:
      'Theory-Theory = "consulting a folk-psychology textbook"; Simulation Theory = "test-driving your own mind in the other person’s seat."',
    distractorAnalysis: {
      1: {
        trapName: 'Skeptical Fabrication',
        whyTempting: 'Both address the Problem of Other Minds.',
        refutation: 'Both are empirically grounded cognitive accounts of *how* ordinary people successfully read other minds.',
      },
      2: {
        trapName: 'Mirror-System Reversal',
        whyTempting: 'Goldman cites mirror neurons and emotional resonance.',
        refutation: 'Simulationists emphasize empathy and mirror mechanisms; neither invokes telepathy.',
      },
      3: {
        trapName: 'Metaphysical Projection Trap',
        whyTempting: 'Consciousness debates often discuss zombies and dualism.',
        refutation: 'Both cognitive theories operate firmly within naturalistic cognitive psychology.',
      },
    },
  },

  // INTERMEDIATE (Q61–Q73)
  {
    id: 'mind-q61',
    number: 61,
    tier: 'Intermediate',
    subfield: SF.DUALISM,
    topic: 'Leibniz’s Pre-Established Harmony vs. Occasionalism',
    sourceAnchor: 'G.W. Leibniz, "New System" (1695) & Monadology §§78–81',
    stem: 'Why did G.W. Leibniz criticize Malebranche’s Occasionalism and propose Pre-Established Harmony instead?',
    options: [
      'Leibniz believed immaterial souls physically collide with extended pineal fibers',
      'Leibniz thought Malebranche reduced nature to a perpetual miracle requiring continuous divine intervention, whereas God pre-synchronized mind and body once at creation like two matched clocks',
      'Leibniz advocated reductive physicalism identifying monads with brain neurons',
      'Leibniz claimed occasionalism allowed human free will to override divine laws',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his "New System" (1695), Leibniz objects that occasionalism invokes a *deus ex machina* on every pinprick and volition; instead, God designed mind and body from creation to unfold autonomously in exact harmony without physical influx.',
    teachingTakeaway:
      'Malebranche = perpetual divine intervention on every cue; Leibniz = two windowless clocks wound identically at creation.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Return Trap',
        whyTempting: 'Both are 17th-century rationalists.',
        refutation: 'Leibniz explicitly rejected Descartes’s direct soul-body influx (calling monads "windowless").',
      },
      2: {
        trapName: 'Materialist Anachronism',
        whyTempting: 'Leibniz critiques mechanical interaction.',
        refutation: 'Leibnizian monads are immaterial simple perceivers—the opposite of reductive physicalism.',
      },
      3: {
        trapName: 'Libertarian Inversion',
        whyTempting: 'Freedom vs. divine providence is an early modern theme.',
        refutation: 'Malebranche actually attributed *less* efficacy to finite human creatures, making God the sole real mover.',
      },
    },
  },
  {
    id: 'mind-q62',
    number: 62,
    tier: 'Intermediate',
    subfield: SF.DUALISM,
    topic: 'Descartes’s Indivisibility Argument',
    sourceAnchor: 'René Descartes, Meditations VI (AT VII 85–86)',
    stem: 'How does Descartes argue from "indivisibility" in Meditation VI to reinforce mind-body substance dualism?',
    options: [
      'Physical bodies are always divisible into spatial parts, whereas the thinking mind is experienced as wholly unitary and indivisible—so by Leibniz’s Law they cannot be identical',
      'Mental thoughts can be sliced geometrically with a scalpel just like cortical lobes',
      'Only physical atoms are truly indivisible, proving the mind is composed of tiny physical atoms',
      'Because memory is indivisible, no human ever forgets childhood experiences',
    ],
    correctIndex: 0,
    correctExplanation:
      'Descartes notes that losing an arm or lobe divides extended body without splitting the thinking "I" into half-minds—inferring from differing modal/mereological properties that mind and body are distinct substances.',
    teachingTakeaway:
      'Body = spatially divisible; Mind = unified indivisible subject -> distinct substances (later challenged by split-brain cases!).',
    distractorAnalysis: {
      1: {
        trapName: 'Predicate Inversion',
        whyTempting: 'The argument mentions cutting/dividing.',
        refutation: 'Descartes assigns divisibility exclusively to extended body, never to thinking mind.',
      },
      2: {
        trapName: 'Democritean Atomism Mix-Up',
        whyTempting: 'Indivisibility recalls "atom" (uncuttable).',
        refutation: 'Descartes explicitly rejects ultimate physical atoms in *Principles* II.20—extended matter is indefinitely divisible.',
      },
      3: {
        trapName: 'Empirical Memory Overclaim',
        whyTempting: 'Locke links memory and unity later.',
        refutation: 'Descartes’s point concerns the synchronic unity of willing, understanding, and sensing—not total memory retention.',
      },
    },
  },
  {
    id: 'mind-q63',
    number: 63,
    tier: 'Intermediate',
    subfield: SF.DUALISM,
    topic: 'Descartes’s "Three Primitive Notions" Reply',
    sourceAnchor: 'Descartes to Princess Elisabeth, 21 May 1643 (AT III 665)',
    stem: 'How did Descartes reply on 21 May 1643 to Princess Elisabeth’s objection about how an unextended mind moves an extended body?',
    options: [
      'He abandoned substance dualism and adopted Hobbesian materialism',
      'He conceded mind-body causation is an illusion orchestrated by Malebranche’s God',
      'He appealed to a third "primitive notion" of mind-body union (experienced in sensation and analogous to scholastic heaviness) distinct from pure thought or pure extension',
      'He retracted his claim that the human mind lacks spatial extension',
    ],
    correctIndex: 2,
    correctExplanation:
      'Descartes argued our confusion stems from applying the primitive notion of *extension-impact* to the third primitive notion of *mind-body union*, which must be grasped through ordinary embodied sensory life rather than geometric intellect.',
    teachingTakeaway:
      'Descartes posited 3 primitive notions—Soul alone, Body alone, and Union—yet Elisabeth rightly replied that citing "union" names the mystery rather than explaining it.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Recantation Myth',
        whyTempting: 'Elisabeth’s critique is widely viewed as devastating.',
        refutation: 'Descartes never surrendered substance dualism to Hobbesian materialism.',
      },
      1: {
        trapName: 'Chronological Reversal',
        whyTempting: 'Malebranche responded to Cartesian puzzles.',
        refutation: 'Malebranche wrote decades after Descartes’s 1650 death.',
      },
      3: {
        trapName: 'Later-Lowe Projection',
        whyTempting: 'Some later dualists accept spatial extension for minds.',
        refutation: 'Descartes steadfastly maintained the mind is non-extended.',
      },
    },
  },
  {
    id: 'mind-q64',
    number: 64,
    tier: 'Intermediate',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Putnam’s Super-Spartans & Perfect Actors',
    sourceAnchor: 'Hilary Putnam, "Brains and Behavior" (1963)',
    stem: 'Why did Hilary Putnam pair the thought experiments of "Super-Spartans" and "Perfect Actors" against logical behaviorism?',
    options: [
      'To prove pain can occur without any disposition to pain-behavior (Super-Spartans) and full pain-behavior can occur without pain (Perfect Actors)',
      'To defend Ryle’s claim that inner feelings are category mistakes',
      'To demonstrate that octopuses cannot feel pain due to lacking C-fibers',
      'To show that behavioral conditioning turns actors into philosophical zombies',
    ],
    correctIndex: 0,
    correctExplanation:
      'Super-Spartans show behavioral dispositions are *not necessary* for pain; Perfect Actors show pain-behavior dispositions are *not sufficient* for pain—refuting analytic behaviorism from both directions.',
    teachingTakeaway:
      'Super-Spartans break necessity (pain without flinching); Perfect Actors break sufficiency (flinching without pain).',
    distractorAnalysis: {
      1: {
        trapName: 'Rylean Endorsement Trap',
        whyTempting: 'Putnam engages directly with Ryle and Malcolm.',
        refutation: 'Putnam’s 1963 essay is one of the decisive refutations of Rylean logical behaviorism.',
      },
      2: {
        trapName: '1967 Argument Confusion',
        whyTempting: 'Putnam famously invoked octopuses in 1967.',
        refutation: 'Octopuses target *Type Identity* (1967); Super-Spartans target *Logical Behaviorism* (1963).',
      },
      3: {
        trapName: 'Zombie Anachronism',
        whyTempting: 'Actors lack pain while behaving as if in pain.',
        refutation: 'Perfect Actors voluntarily pretend—they are not physical-microduplicate Chalmersian zombies.',
      },
    },
  },
  {
    id: 'mind-q65',
    number: 65,
    tier: 'Intermediate',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Place’s "Phenomenological Fallacy"',
    sourceAnchor: 'U.T. Place, "Is Consciousness a Brain Process?" (1956)',
    stem: 'What does U.T. Place diagnose as the "Phenomenological Fallacy" when dualists resist identifying visual afterimages with brain processes?',
    options: [
      'Confusing properties of the *experienced object* (e.g., greenness of an imagined/afterimaged leaf) with literal properties of the *inner brain state* itself',
      'Failing to distinguish Brentano’s intentionality from Husserlian epoché',
      'Believing brains are composed of gray matter rather than neurons',
      'Assuming lightning and atmospheric electrical discharge are different events',
    ],
    correctIndex: 0,
    correctExplanation:
      'Place argues we falsely suppose a "green afterimage" requires a literal green picture inside our head; instead, having a green afterimage is a brain process triggered when our visual system operates as if looking at something green.',
    teachingTakeaway:
      'Experiencing a green square doesn’t require green paint inside your skull—no more than dreaming of a giant elephant puts an elephant inside your cortex.',
    distractorAnalysis: {
      1: {
        trapName: 'Continental Borrowed Term',
        whyTempting: 'Contains the word "phenomenological."',
        refutation: 'Place’s 1956 paper addresses analytic introspection errors, not Husserl’s transcendental method.',
      },
      2: {
        trapName: 'Neuroanatomical Literalism',
        whyTempting: 'Color vs. gray cortex appears in the objection.',
        refutation: 'Place fully accepts brains are gray; his target is thinking the *experience* itself must be green.',
      },
      3: {
        trapName: 'Place’s Positive Analogy Misread',
        whyTempting: 'Place uses the cloud/lightning example prominently.',
        refutation: 'Lightning = electrical discharge is Place’s *positive* model of contingent composition identity, not the fallacy.',
      },
    },
  },
  {
    id: 'mind-q66',
    number: 66,
    tier: 'Intermediate',
    subfield: SF.FUNCTIONALISM,
    topic: 'Block & Fodor Against Turing-Machine Functionalism',
    sourceAnchor: 'Ned Block & Jerry Fodor, "What Psychological States Are Not" (1972)',
    stem: 'Which structural defect did Ned Block and Jerry Fodor expose in Putnam’s early finite-state Turing-machine functionalism?',
    options: [
      'A probabilistic finite automaton can only occupy ONE total machine state at a time and lacks combinatorial structure for simultaneous beliefs, desires, and learning',
      'Turing machines cannot run on physical silicon chips without Cartesian souls',
      'Turing-machine functionalism reduces mental states directly to mammalian C-fibers',
      'Automaton transition tables require Putnam’s Twin Earth H2O environment to compute math',
    ],
    correctIndex: 0,
    correctExplanation:
      'Block and Fodor (1972) showed humans concurrently hold thousands of independent beliefs, pains, and desires that recombine productively and update through learning—impossible inside a single flat finite-state machine table.',
    teachingTakeaway:
      'Machine functionalism has only ONE monolithic current state—motivating Fodor’s shift to structured Language of Thought (1975).',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'Fodor critiques early functionalism.',
        refutation: 'Both Block and Fodor are physicalists/functionalists refining computationalism, not advocating Cartesian dualism.',
      },
      2: {
        trapName: 'Type-Identity Inversion',
        whyTempting: 'C-fibers appear throughout Putnam debates.',
        refutation: 'Putnam’s machine table was explicitly substrate-independent, the opposite of C-fiber identity.',
      },
      3: {
        trapName: '1975 Externalism Blend',
        whyTempting: 'Putnam authored both machine functionalism and Twin Earth.',
        refutation: 'Block & Fodor’s 1972 critique targets internal architectural expressiveness, prior to Putnam’s 1975 Twin Earth.',
      },
    },
  },
  {
    id: 'mind-q67',
    number: 67,
    tier: 'Intermediate',
    subfield: SF.FUNCTIONALISM,
    topic: 'Adams & Aizawa vs. Extended Mind',
    sourceAnchor: 'Fred Adams & Kenneth Aizawa, "The Bounds of Cognition" (2001)',
    stem: 'What is the "Coupling–Constitution Fallacy" that Fred Adams and Kenneth Aizawa press against Clark and Chalmers’s Extended Mind?',
    options: [
      'Mistaking an external artifact’s causal *coupling* with a thinking brain (like a notebook or pencil) for that artifact’s being a *constitutive part* of cognition itself',
      'Confusing semantic internalism with Cartesian substance dualism',
      'Supposing Otto’s biological brain lacks neurons altogether',
      'Assuming functional roles must always be implemented identically across humans and octopuses',
    ],
    correctIndex: 0,
    correctExplanation:
      'Adams and Aizawa grant Otto’s brain causally interacts tightly with his notebook, yet argue causal coupling (like a thermostat or power cord) does not turn an artifact lacking intrinsic non-derived representations into a constitutive part of mind.',
    teachingTakeaway:
      'Just because X is deeply causally coupled to Y (engine + fuel tank) doesn’t mean X is literally *part of* Y’s internal cognitive process.',
    distractorAnalysis: {
      1: {
        trapName: 'Irrelevant Dualism Charge',
        whyTempting: 'Both involve mind-world boundaries.',
        refutation: 'Both Clark/Chalmers and Adams/Aizawa work within naturalistic cognitive philosophy.',
      },
      2: {
        trapName: 'Biographical Distortion',
        whyTempting: 'Otto has Alzheimer’s in the thought experiment.',
        refutation: 'Otto has memory impairment, not zero neurons; his brain reads and trusts the notebook.',
      },
      3: {
        trapName: 'Multiple Realizability Swap',
        whyTempting: 'Clark and Chalmers use functional parity.',
        refutation: 'Adams and Aizawa reject external *artifacts* lacking cognitive processes/intrinsic content, not multiple biological realizers.',
      },
    },
  },
  {
    id: 'mind-q68',
    number: 68,
    tier: 'Intermediate',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Davidson: Primary Reasons as Causes',
    sourceAnchor: 'Donald Davidson, "Actions, Reasons, and Causes" (1963)',
    stem: 'In "Actions, Reasons, and Causes," what decisive argument does Donald Davidson give against Rylean anti-causalists who say reasons merely *justify* actions without *causing* them?',
    options: [
      'An agent can hold two different reasons that both rationalize an action (e.g., flipping a switch both to illuminate the room and to warn a prowler), yet only the reason that *actually caused* the flip explains *why* she acted',
      'Mental reasons obey strict deterministic psychophysical laws linking beliefs to muscles',
      'Only unconscious reflex knee-jerks have physical causes, whereas rational actions occur outside causality',
      'Beliefs and desires are non-physical Cartesian volitions operating through the pineal gland',
    ],
    correctIndex: 0,
    correctExplanation:
      'Davidson shows rationalizing alone cannot distinguish a reason an agent merely *possessed* from the reason *because of which* she acted—making "because" irreducibly causal ("primary reason" = pro-attitude + belief).',
    teachingTakeaway:
      'If you have two good reasons to flip a switch, only the causal arrow picks out *which* reason actually moved your hand!',
    distractorAnalysis: {
      1: {
        trapName: 'Anomalism Contradiction',
        whyTempting: 'Davidson affirms causation involves strict laws.',
        refutation: 'Davidson explicitly *denies* strict *psychophysical* laws in "Mental Events"—causation works under physical descriptions.',
      },
      2: {
        trapName: 'Anti-Causalist Reversal',
        whyTempting: 'That was the exact view of Melden and Peters.',
        refutation: 'Davidson wrote his 1963 paper precisely to *defeat* the anti-causalist "reasons aren’t causes" consensus.',
      },
      3: {
        trapName: 'Cartesian Misreading',
        whyTempting: 'Davidson defends mental causation.',
        refutation: 'Davidson is a monist physicalist (token identity), not a Cartesian substance dualist.',
      },
    },
  },
  {
    id: 'mind-q69',
    number: 69,
    tier: 'Intermediate',
    subfield: SF.INTENTIONALITY,
    topic: 'Searle: Conditions of Satisfaction & Causal Self-Referentiality',
    sourceAnchor: 'John R. Searle, Intentionality (1983), Ch. 1–3',
    stem: 'Why does John Searle describe visual perception and intention-in-action as "causally self-referential"?',
    options: [
      'Because seeing a yellow car requires not only an internal visual experience matching a yellow car, but also that *the yellow car itself causes* that visual experience',
      'Because mental states refer exclusively to themselves rather than to external physical objects',
      'Because formal computer syntax generates semantic truth purely by running self-referencing loops',
      'Because every human belief is immune to empirical error or perceptual hallucination',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Searle’s *Intentionality* (1983), if you hallucinate an identical yellow car while a real yellow car sits silently behind a screen, you don’t *see* the car—because the intentional state’s condition of satisfaction requires the object itself to cause the experience.',
    teachingTakeaway:
      'Veridical seeing/acting requires that the represented world-state *itself* cause (or be caused by) the very experience/intention representing it.',
    distractorAnalysis: {
      1: {
        trapName: 'Solipsistic Misreading',
        whyTempting: '"Self-referential" sounds inward-looking.',
        refutation: 'Searle means the *condition of satisfaction* refers back to the causal origin/efficacy of *that very state* in the external world.',
      },
      2: {
        trapName: 'Chinese Room Contradiction',
        whyTempting: 'Searle is famous for the Chinese Room.',
        refutation: 'Searle explicitly denies that syntactic symbol loops yield intrinsic semantics.',
      },
      3: {
        trapName: 'Infallibility Overreach',
        whyTempting: 'Veridical perception succeeds.',
        refutation: 'Causal self-referentiality explains *precisely* why hallucinations fail to satisfy perceptual conditions even when matching visually!',
      },
    },
  },
  {
    id: 'mind-q70',
    number: 70,
    tier: 'Intermediate',
    subfield: SF.EXTERNALISM,
    topic: 'Putnam’s Division of Linguistic Labor',
    sourceAnchor: 'Hilary Putnam, "The Meaning of \'Meaning\'" (1975)',
    stem: 'What phenomenon does Hilary Putnam highlight under "the division of linguistic labor" in his externalist argument?',
    options: [
      'Individual speakers can meaningfully think and refer to kinds like "elms," "beeches," or "gold" even when unable to distinguish them personally, by relying on community experts who fix the reference',
      'Every speaker must pass a chemistry exam before possessing genuine intentional beliefs about water',
      'Different social classes speak mutually incomprehensible private languages',
      'Only professional philosophers possess narrow psychological concepts inside their heads',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam observes that even though he personally cannot tell an elm tree from a beech tree, his extension for "elm" differs from "beech" because the linguistic community relies on botanists/experts to verify the kind.',
    teachingTakeaway:
      'You don’t need a chemist’s microscope inside your head to refer to gold or elms—linguistic reference is a cooperative social division of labor.',
    distractorAnalysis: {
      1: {
        trapName: 'Epistemic Elitism Reversal',
        whyTempting: 'Scientific expertise is mentioned.',
        refutation: 'Putnam argues the exact opposite: laypeople *successfully* refer precisely without passing chemistry tests!',
      },
      2: {
        trapName: 'Incommensurability Distortion',
        whyTempting: 'Different groups know different criteria.',
        refutation: 'Putnam’s point is that shared communal deference binds laypeople and experts into *one* public language.',
      },
      3: {
        trapName: 'Internalist Misreading',
        whyTempting: '"Narrow" appears in Putnam’s paper.',
        refutation: 'Division of labor proves *anti*-individualism, showing reference isn’t fixed inside individual skulls.',
      },
    },
  },
  {
    id: 'mind-q71',
    number: 71,
    tier: 'Intermediate',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Butler’s Circularity Objection & Q-Memory',
    sourceAnchor: 'Joseph Butler (1736); Sydney Shoemaker, "Persons and Their Pasts" (1970)',
    stem: 'How did Sydney Shoemaker and Neo-Lockeans repair Locke’s memory criterion against Bishop Joseph Butler’s famous circularity objection?',
    options: [
      'By replacing Lockean memory with Cartesian immaterial soul persistence',
      'By defining "quasi-memory" (q-memory): an apparent memory causally dependent in the right way on someone’s past experience, without presupposing that someone was *you*',
      'By asserting that false delusions count equally with genuine memories for moral accountability',
      'By identifying persons with biological embryos from conception',
    ],
    correctIndex: 1,
    correctExplanation:
      'Butler objected that genuine memory *presupposes* personal identity ("I only truly remember what *I* experienced"). Shoemaker’s *quasi-memory* captures the causal-informational connection without presupposing same-person identity.',
    teachingTakeaway:
      'Butler: "Memory assumes identity!" -> Shoemaker: "Use *q-memory* (right causal trace from a past experience, whoever had it) to build identity non-circularly."',
    distractorAnalysis: {
      0: {
        trapName: 'Butlerian Conclusion Trap',
        whyTempting: 'Butler himself favored non-Lockean substance simplicity.',
        refutation: 'Shoemaker and Parfit defended Neo-Lockeanism *against* Butler rather than adopting immaterial souls.',
      },
      2: {
        trapName: 'Delusion Equivalence Trap',
        whyTempting: 'Q-memories don’t presuppose same-personhood.',
        refutation: 'Q-memory strictly requires the *right reliable causal link* to an actual past experience—delusions fail.',
      },
      3: {
        trapName: 'Animalist Swap',
        whyTempting: 'Animalism avoids Butler’s memory circularity.',
        refutation: 'Animalism (Olson) rejects Lockean psychological continuity altogether rather than patching it with q-memory.',
      },
    },
  },
  {
    id: 'mind-q72',
    number: 72,
    tier: 'Intermediate',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Parfit: Connectedness vs. Continuity',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 10',
    stem: 'In Derek Parfit’s terminology, how does "psychological connectedness" differ from "psychological continuity"?',
    options: [
      'Connectedness holds only across biological twins, whereas continuity requires soul transfer',
      'Connectedness consists in direct psychological links (which hold to degrees and are non-transitive), whereas continuity consists in overlapping chains of strong connectedness',
      'Continuity disappears during dreamless sleep, whereas connectedness spans birth to death untouched',
      'Connectedness applies strictly to physical DNA, whereas continuity tracks legal names',
    ],
    correctIndex: 1,
    correctExplanation:
      'Direct links (remembering yesterday, keeping an intention) weaken over decades and fail transitivity (connectedness comes in degrees), whereas overlapping step-by-step chains of strong connectedness yield transitive psychological continuity.',
    teachingTakeaway:
      'Connectedness = direct rope fibers (fades over decades); Continuity = overlapping rope links staying strong across a lifetime.',
    distractorAnalysis: {
      0: {
        trapName: 'Twin/Soul Intrusion',
        whyTempting: 'Parfit discusses branching fission.',
        refutation: 'Neither term presupposes souls or biological twinning.',
      },
      2: {
        trapName: 'Dreamless-Sleep Reversal',
        whyTempting: 'Descartes worried about interrupted thought.',
        refutation: 'Psychological dispositions, memories, and character links persist cleanly across sleep.',
      },
      3: {
        trapName: 'Biological/Legal Swap',
        whyTempting: 'DNA provides physical continuity.',
        refutation: 'Parfit explicitly defines *psychological* connectedness and continuity via memories, intentions, and beliefs.',
      },
    },
  },
  {
    id: 'mind-q73',
    number: 73,
    tier: 'Intermediate',
    subfield: SF.INTENTIONALITY,
    topic: 'Dennett’s Three Stances',
    sourceAnchor: 'Daniel C. Dennett, The Intentional Stance (1987), Ch. 2',
    stem: 'According to Daniel Dennett, when we predict a thermostat, an alarm clock, or a chess computer, how do the Physical, Design, and Intentional stances differ?',
    options: [
      'Physical tracks microphysics/chemistry; Design tracks engineered/evolved functional parts; Intentional treats the system as a rational agent with beliefs and desires',
      'Physical applies solely to rocks; Design applies solely to paintings; Intentional applies solely to Cartesian souls',
      'Intentional stance rejects behavioral prediction in favor of private introspection',
      'Design stance explains beliefs better than intentional stance for human poker players',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dennett argues we choose whichever predictive stance yields tractable, compressing "real patterns": laws of physics (Physical), blueprint/biological function (Design), or rational belief-desire optimization (Intentional).',
    teachingTakeaway:
      'Three lenses on the same system: Atoms (Physical), Blueprint/Purpose (Design), Rational Belief-Desire Agent (Intentional).',
    distractorAnalysis: {
      1: {
        trapName: 'Domain Segregation Trap',
        whyTempting: 'Rocks, paintings, and minds look disparate.',
        refutation: 'Dennett stresses *all three* stances can target the *exact same* system (e.g., a chess machine or human brain)!',
      },
      2: {
        trapName: 'Introspectionist Inversion',
        whyTempting: '"Intentional" sounds inner.',
        refutation: 'Dennett’s intentional stance is rigorously third-person and behaviorally predictive.',
      },
      3: {
        trapName: 'Predictive Efficiency Reversal',
        whyTempting: 'Design stance works well for simple clocks.',
        refutation: 'For complex strategic players (poker/chess), calculating wiring via Design stance is hopeless compared to the Intentional stance.',
      },
    },
  },

  // ADVANCED (Q74–Q87)
  {
    id: 'mind-q74',
    number: 74,
    tier: 'Advanced',
    subfield: SF.DUALISM,
    topic: 'Leibniz’s Mill Argument',
    sourceAnchor: 'G.W. Leibniz, Monadology (1714), §17',
    stem: 'What philosophical point does G.W. Leibniz aim to prove with his famous "Mill" thought experiment in §17 of the Monadology?',
    options: [
      'If we blew up a brain/machine to the size of a windmill and walked inside, we would see only parts pushing one another—never anything explaining perception or consciousness',
      'Grains of wheat are conscious monads capable of intentional reflection',
      'Mechanical physics suffices to deduce sensory qualia once microscope resolution improves',
      'Pre-established harmony requires physical windmills inside the pineal gland',
    ],
    correctIndex: 0,
    correctExplanation:
      'Leibniz anticipates modern anti-reductionist "explanatory gap" arguments: purely spatial configurations and mechanical pushes among material parts never intelligibly account for simple internal perception.',
    teachingTakeaway:
      'Leibniz’s Mill (1714) is the great-grandfather of Nagel and Chalmers: inspecting gears pushing gears reveals motion, never subjective perception.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Panpsychist Grain Misreading',
        whyTempting: 'Leibniz believes simple substances (monads) possess perception.',
        refutation: 'Wheat grains are aggregates in the analogy; the mill symbolizes a *mechanical brain* failing to explain perception.',
      },
      2: {
        trapName: 'Microscope Optimism Inversion',
        whyTempting: 'Scale enlargement suggests magnification.',
        refutation: 'Leibniz enlarges the brain *specifically* to show magnification reveals only more pushing parts, never feelings.',
      },
      3: {
        trapName: 'Pineal Conflation',
        whyTempting: 'Descartes used mechanical spirits at the pineal gland.',
        refutation: 'Leibniz specifically rejects mechanical Cartesian mind-body contact.',
      },
    },
  },
  {
    id: 'mind-q75',
    number: 75,
    tier: 'Advanced',
    subfield: SF.DUALISM,
    topic: 'British Emergentism vs. Weak Emergence',
    sourceAnchor: 'C.D. Broad, The Mind and Its Place in Nature (1925), Ch. 2',
    stem: 'How does C.D. Broad’s classical "Emergentism" differ from ordinary physicalist emergence (such as liquidity emerging from H2O molecules)?',
    options: [
      'Broad’s strong emergentism posits irreducible "trans-ordinal laws" linking complex neural wholes to novel properties that cannot be deduced even in principle from complete knowledge of isolated micro-parts',
      'Broad denies that physical brains exist outside perceptual illusions',
      'Broad claims every individual subatomic electron feels full human emotions',
      'Weak emergence violates energy conservation, whereas Broad’s emergentism equates consciousness with Newtonian force',
    ],
    correctIndex: 0,
    correctExplanation:
      'Broad contrasts *mechanistic* properties (like liquidity or clock behavior, deducible in principle from component laws) with *emergent* properties governed by brute, non-deducible trans-ordinal laws appearing only at specific organizational complexity.',
    teachingTakeaway:
      'Weak emergence = surprising yet deducible from micro-parts (liquidity); Broad’s Strong Emergence = brute non-deducible trans-ordinal laws.',
    distractorAnalysis: {
      1: {
        trapName: 'Idealism Swap',
        whyTempting: 'Anti-mechanists sometimes turn idealist.',
        refutation: 'Broad is a naturalist emergent materialist accepting full physical bodies.',
      },
      2: {
        trapName: 'Panpsychism Mix-Up',
        whyTempting: 'Both reject reductive mechanism.',
        refutation: 'Panpsychism puts experience at the *bottom* to *avoid* emergence; Broad argues experience emerges only at *complex* wholes.',
      },
      3: {
        trapName: 'Conservation Reversal',
        whyTempting: 'Emergence raises downward-causation questions.',
        refutation: 'Weak physicalist emergence respects physical conservation; Broad specifically contrasts emergentism with Newtonian reduction.',
      },
    },
  },
  {
    id: 'mind-q76',
    number: 76,
    tier: 'Advanced',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Wittgenstein: Beetle & §304 Anti-Behaviorism',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §§293, 304–308',
    stem: 'Why does Wittgenstein insist in §304 of Philosophical Investigations that rejecting the "Beetle in the Box" model of private inner naming does NOT make him a logical behaviorist?',
    options: [
      'He rejects the grammatical picture of naming a wholly private inner object independent of public criteria, while affirming pain is real ("not a something, but not a nothing either!")',
      'He secretly accepts Descartes’s immaterial res cogitans as the owner of the beetle',
      'He claims pain is strictly identical to C-fiber firing in the neocortex',
      'He argues words never have public rules and every speaker invents an isolated dictionary',
    ],
    correctIndex: 0,
    correctExplanation:
      'Wittgenstein diagnoses the false dichotomy ("either pain is a private inner object OR pain is nothing but groaning behavior"): rejecting the *private-object-and-name* model leaves the reality of pain intact within shared expressive practices.',
    teachingTakeaway:
      'Wittgenstein (§304): attacking the Cartesian "private inner object" grammar ≠ claiming pain is nothing but outward wincing.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Assimilation',
        whyTempting: 'Anti-behaviorists are often dualists.',
        refutation: 'Wittgenstein systematically dismantles the Cartesian inner theater throughout §§243–315.',
      },
      2: {
        trapName: 'Place/Smart Projection',
        whyTempting: 'Both avoid Cartesian souls.',
        refutation: 'Wittgenstein does not defend empirical neuro-reduction (which came in Place/Smart 1956/1959).',
      },
      3: {
        trapName: 'Private Language Reversal',
        whyTempting: 'Passage is called the Private Language Argument.',
        refutation: 'Wittgenstein argues a strictly *private* rule-standard is *impossible*, not universal.',
      },
    },
  },
  {
    id: 'mind-q77',
    number: 77,
    tier: 'Advanced',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Armstrong vs. Putnam: Filler vs. Role Functionalism',
    sourceAnchor: 'D.M. Armstrong (1968); David Lewis (1972); Hilary Putnam (1967)',
    stem: 'How does D.M. Armstrong and David Lewis’s "Filler (Realizer) Functionalism" differ ontologically from Hilary Putnam’s "Role Functionalism"?',
    options: [
      'Armstrong/Lewis identify pain with the *first-order physical brain state* occupying the pain-role in humans, whereas Putnam identifies pain with the *second-order abstract functional role* itself',
      'Armstrong/Lewis reject causal definitions of mind, whereas Putnam insists pain equals behavior',
      'Putnam restricts pain strictly to human C-fibers, whereas Armstrong grants pain to rocks',
      'Armstrong/Lewis embrace Cartesian substance dualism via Ramsey sentences',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both camps define the *concept* "pain" via its causal role, yet Armstrong and Lewis identify pain with the physical *occupant/filler* of that role (yielding species-specific Type Identity), whereas Putnam identifies pain with the multiply realizable *role* itself.',
    teachingTakeaway:
      'Role Functionalism = pain is the *office/job description* (Putnam); Filler Functionalism = pain is the *physical occupant sitting in the office* (Armstrong/Lewis).',
    distractorAnalysis: {
      1: {
        trapName: 'Definition Reversal',
        whyTempting: 'Both define mental terms causally.',
        refutation: 'Armstrong and Lewis pioneered causal-role Ramsey definitions; Putnam rejected behaviorism.',
      },
      2: {
        trapName: 'Chauvinism Flip',
        whyTempting: 'Putnam and Lewis argue about alien pain.',
        refutation: 'Putnam’s multiple realizability opposes human C-fiber chauvinism; Lewis accounts for Martian pain via species-relative realization.',
      },
      3: {
        trapName: 'Dualist Ramsey Error',
        whyTempting: 'Ramsey sentences use existential variables.',
        refutation: 'Lewis explicitly crafted Ramsey sentences to establish *materialist* theoretical identifications.',
      },
    },
  },
  {
    id: 'mind-q78',
    number: 78,
    tier: 'Advanced',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Lewis’s "Mad Pain and Martian Pain"',
    sourceAnchor: 'David Lewis, "Mad Pain and Martian Pain" (1980)',
    stem: 'What twin problem does David Lewis solve in "Mad Pain and Martian Pain" using his species-relative causal-role identification?',
    options: [
      'How a creature can feel pain with atypical behavioral causes/effects in our species (Madman: C-fibers cause snapping fingers instead of groaning) AND how an alien with non-neural hydraulics can feel pain playing the standard human role (Martian)',
      'How Twin Earth XYZ proves Martians lack narrow content',
      'Why Madmen prove Cartesian immaterial souls enter Martian robots',
      'Why eliminative materialism rejects both human and Martian pain',
    ],
    correctIndex: 0,
    correctExplanation:
      'Lewis defines pain as *the state that typically plays the pain-role in a given population*: the Madman shares human C-fibers (the typical human pain realizer, even with bizarre individual wiring), while the Martian’s hydraulics occupy the typical Martian pain-role.',
    teachingTakeaway:
      'Population-relative realizer functionalism catches BOTH Mad Pain (same species-realizer, weird individual role) and Martian Pain (weird hardware, normal role).',
    distractorAnalysis: {
      1: {
        trapName: 'Putnam Twin-Earth Swap',
        whyTempting: 'Both feature exotic planets.',
        refutation: 'Putnam’s Twin Earth targets semantic externalism, not pain’s functional realizer.',
      },
      2: {
        trapName: 'Dualist Distortion',
        whyTempting: 'Madman disconnects pain from groaning.',
        refutation: 'Lewis specifically keeps *both* cases strictly physicalist.',
      },
      3: {
        trapName: 'Eliminativist Misreading',
        whyTempting: 'Folk roles sometimes fail cleanly.',
        refutation: 'Lewis preserves folk pain realism across Madman and Martian alike.',
      },
    },
  },
  {
    id: 'mind-q79',
    number: 79,
    tier: 'Advanced',
    subfield: SF.FUNCTIONALISM,
    topic: 'Blockhead vs. Searle’s Chinese Room',
    sourceAnchor: 'Ned Block, "Psychologism and Behaviorism" (1981); John Searle (1980)',
    stem: 'How does the target of Ned Block’s "Blockhead" lookup-tree thought experiment differ from the target of Searle’s Chinese Room?',
    options: [
      'Blockhead refutes *pure behavioral Turing tests* to defend internal cognitive computation, whereas Searle’s Chinese Room attacks *computational symbol manipulation itself* as insufficient for intrinsic semantic understanding',
      'Blockhead targets phenomenal qualia via Chinese radio operators, whereas Searle defends Strong AI',
      'Blockhead endorses Rylean behaviorism, whereas Searle endorses Eliminative Materialism',
      'Both Blockhead and the Chinese Room argue that lookup tables possess genuine subjective consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Block’s lookup-tree machine passes any finite behavioral conversation test without thinking—defending cognitivist "psychologism" (internal computational architecture matters!). Searle goes further, claiming even genuine syntactic rules fail to produce semantics.',
    teachingTakeaway:
      'Blockhead attacks *Black-Box Behaviorism* (saving computationalism); Chinese Room attacks *Computationalism itself* (syntax ≠ semantics).',
    distractorAnalysis: {
      1: {
        trapName: 'China Brain Mix-Up',
        whyTempting: 'Ned Block authored both China Brain (1978) and Blockhead (1981).',
        refutation: 'Radio operators describe Block’s *China Brain* (1978), and Searle explicitly *attacks* Strong AI.',
      },
      2: {
        trapName: 'Position Inversion',
        whyTempting: 'Behaviorism and eliminativism are prominent rivals.',
        refutation: 'Blockhead is literally an *anti-behaviorist* refutation, and Searle defends biological realism rather than eliminativism.',
      },
      3: {
        trapName: 'Conclusion Reversal',
        whyTempting: 'Both feature fluent output machines.',
        refutation: 'Both thought experiments argue the machines *lack* genuine mentality/understanding.',
      },
    },
  },
  {
    id: 'mind-q80',
    number: 80,
    tier: 'Advanced',
    subfield: SF.FUNCTIONALISM,
    topic: 'Fodor’s Modularity & Central Cognition',
    sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983)',
    stem: 'In Jerry Fodor’s *The Modularity of Mind*, what sharply distinguishes peripheral input modules (like vision and syntax parsing) from central belief-fixation cognition?',
    options: [
      'Peripheral modules are domain-specific, mandatory, and *informationally encapsulated* (resistant to conscious belief, as in the Müller-Lyer illusion), whereas central cognition is isotropic and Quinean (any belief can bear on any other)',
      'Central cognition runs on biological neurons, whereas input modules operate via Cartesian dualism',
      'Peripheral modules freely revise based on everything you know, whereas central cognition ignores evidence',
      'Fodor claims central reasoning is far easier to model computationally than visual edge detection',
    ],
    correctIndex: 0,
    correctExplanation:
      'Knowing intellectually that the two Müller-Lyer arrows are equal does not stop your encapsulated visual module from seeing one as longer—whereas holistic central reasoning ("Fodor’s First Law") resists simple modular modeling.',
    teachingTakeaway:
      'Modules = fast, domain-locked, encapsulated (Müller-Lyer still looks unequal); Central cognition = holistic, global, Quinean.',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Intrusion',
        whyTempting: 'Central cognition is mysterious.',
        refutation: 'Fodor remains a computational Representationalist, simply pessimistic about modeling isotropic holistic thought.',
      },
      2: {
        trapName: 'Encapsulation Reversal',
        whyTempting: 'Conflates input speed with flexibility.',
        refutation: 'It is *modules* that are encapsulated/fixed, while *central cognition* integrates global background knowledge.',
      },
      3: {
        trapName: 'Difficulty Reversal',
        whyTempting: 'Vision looks effortlessly automatic.',
        refutation: 'Fodor’s First Law of the Nonexistence of Cognitive Science explicitly declares central holistic cognition vastly *harder* to capture computationally than modular perception.',
      },
    },
  },
  {
    id: 'mind-q81',
    number: 81,
    tier: 'Advanced',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Kim’s Functional Reduction Model',
    sourceAnchor: 'Jaegwon Kim, Mind in a Physical World (1998), Ch. 4 & Physicalism (2005)',
    stem: 'After pressing his Causal Exclusion Argument against non-reductive physicalism, how does Jaegwon Kim propose to save intentional/cognitive states via "Functional Reduction"?',
    options: [
      'Define cognitive property M functionally by its causal role, empirically locate the local physical realizer P filling that role, and identify token/species-specific M with P—while conceding phenomenal qualia resist functional reduction',
      'Invoke Malebranche’s occasionalism so mental properties cause effects through divine decrees',
      'Claim that global supervenience automatically eliminates physical causal closure',
      'Prove that every cognitive state is an irreducible non-physical property floating alongside brain neurons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kim argues intentional/cognitive states (beliefs, desires) CAN be "functionalized" and thus reduced to their local physical causal realizers—saving their causal power—whereas intrinsic phenomenal qualia resist functionalization and remain stranded.',
    teachingTakeaway:
      'Kim’s "Physicalism, or Something Near Enough": functionalize & reduce intentional cognition, leaving qualia as the stubborn non-physical remainder.',
    distractorAnalysis: {
      1: {
        trapName: 'Occasionalist Swap',
        whyTempting: 'Both worry about mental causation.',
        refutation: 'Kim is a physicalist reductionist, not a Cartesian occasionalist.',
      },
      2: {
        trapName: 'Closure Rejection Trap',
        whyTempting: 'Kim analyzes supervenience and closure together.',
        refutation: 'Physical causal closure is Kim’s bedrock non-negotiable premise.',
      },
      3: {
        trapName: 'Non-Reductive Misattribution',
        whyTempting: 'Kim discusses non-reductive physicalism extensively.',
        refutation: 'Kim *attacks* non-reductive physicalism in order to defend reductive physicalism for cognitive mind.',
      },
    },
  },
  {
    id: 'mind-q82',
    number: 82,
    tier: 'Advanced',
    subfield: SF.INTENTIONALITY,
    topic: 'Millikan’s Consumer-Focused Biosemantics',
    sourceAnchor: 'Ruth Garrett Millikan, "Biosemantics" (Journal of Philosophy, 1989)',
    stem: 'In Ruth Millikan’s Teleosemantics, why does the semantic content of a biological signal (like a beaver’s tail-slap or honeybee dance) depend primarily on its *consumers* rather than its *producers*?',
    options: [
      'Because evolutionary selection favored the signal’s *interpreting systems* (other beavers diving from danger), so the signal’s truth-condition is whatever world-state is required for the consumer’s response to fulfill its Proper Function',
      'Because producers lack physical neurons whereas consumers possess Cartesian souls',
      'Because consumers only use signals that are 100% statistically free of false alarms',
      'Because Millikan adopts Fodor’s synchronic asymmetric dependence law',
    ],
    correctIndex: 0,
    correctExplanation:
      'Producer mechanisms fire on many noisy correlations, so Millikan grounds determinate content in the *consumer* system: a bee waggle dance means *nectar is at location L* because foragers evolved to find nectar there whenever dancing causes them to fly in direction L.',
    teachingTakeaway:
      'In Millikan’s biosemantics, *consumers fix meaning*: what condition does the downstream user-system need to hold for its evolved response to succeed?',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Injection',
        whyTempting: 'Interpreters sound mind-like.',
        refutation: 'Millikan’s consumers are wholly evolved biological motor/organ systems, not immaterial souls.',
      },
      2: {
        trapName: 'Statistical-Frequency Trap',
        whyTempting: 'Selection sounds like high statistical accuracy.',
        refutation: 'Millikan famously stresses Proper Functions can hold even when statistically rare (most protective warnings or sperm fail in practice!).',
      },
      3: {
        trapName: 'Fodor-Millikan Blend',
        whyTempting: 'Both solve the Disjunction Problem.',
        refutation: 'Millikan explicitly rejects Fodor’s ahistorical synchronic counterfactuals in favor of historical evolutionary selection.',
      },
    },
  },
  {
    id: 'mind-q83',
    number: 83,
    tier: 'Advanced',
    subfield: SF.INTENTIONALITY,
    topic: 'Dretske: Structuring vs. Triggering Causes',
    sourceAnchor: 'Fred Dretske, Explaining Behavior (1988), Ch. 2–4',
    stem: 'How does Fred Dretske deploy the distinction between "triggering causes" and "structuring causes" to defend explanatory causal power for mental content?',
    options: [
      'Even if physical neurons are the immediate *triggering* cause of muscle movement, a state’s having semantic content F explains why learning *recruited* that neural indicator to drive the behavior (*structuring* cause)',
      'Triggering causes belong strictly to immaterial minds, whereas structuring causes belong to evolutionary genes',
      'Structuring causes occur only in computers lacking natural selection or associative learning',
      'Dretske concedes semantic content is wholly epiphenomenal and never explains any physical behavior',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as an electrician’s wiring is the structuring cause explaining why flipping a switch lights a bulb rather than ringing a bell, historical learning recruits indicator C *because* C carried information about F—making content causally explanatory.',
    teachingTakeaway:
      'Content doesn’t push the neuron right now (triggering); content wired the circuit during learning so that neuron triggers *this* muscle (structuring)!',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Split Trap',
        whyTempting: 'Contrasts semantic and physical roles.',
        refutation: 'Dretske is a staunch naturalist; both triggering and structuring causes are thoroughly natural/physical.',
      },
      2: {
        trapName: 'Learning Reversal',
        whyTempting: 'Both computers and brains get wired.',
        refutation: 'Dretske specifically anchors natural structuring causes in *associative/instrumental learning* and biological evolution.',
      },
      3: {
        trapName: 'Epiphenomenalist Surrender',
        whyTempting: 'Kim warns external content risks causal irrelevance.',
        refutation: 'Dretske wrote *Explaining Behavior* expressly to defeat semantic epiphenomenalism.',
      },
    },
  },
  {
    id: 'mind-q84',
    number: 84,
    tier: 'Advanced',
    subfield: SF.EXTERNALISM,
    topic: 'Fodor’s 1994 Reversal on Narrow Content',
    sourceAnchor: 'Jerry Fodor, Psychosemantics (1987) vs. The Elm and the Expert (1994)',
    stem: 'Why did Jerry Fodor famously abandon his earlier commitment to "narrow content" in *The Elm and the Expert* (1994)?',
    options: [
      'He concluded that because Twin-Earth counterfactuals almost never arise in actual ecology, wide externalist laws predict behavior reliably enough on their own without needing a separate narrow-content mapping function',
      'He converted to Rylean logical behaviorism and denied inner mental representations altogether',
      'He adopted Burge’s view that thinking about water requires first checking a community dictionary',
      'He accepted Searle’s Chinese Room conclusion that Mentalese syntax has no semantics',
    ],
    correctIndex: 0,
    correctExplanation:
      'After defining narrow content in 1987 (`context -> wide content`), Fodor (1994) argued psychological generalizations work cleanly on wide contents directly (since H2O/XYZ twins don’t cross paths locally, while Frege cases depend on distinct Mentalese syntactic modes).',
    teachingTakeaway:
      '1980/87 Fodor championed narrow content; 1994 Fodor (*Elm and Expert*) dropped narrow content because ecology prevents Twin-Earth splits locally.',
    distractorAnalysis: {
      1: {
        trapName: 'Behaviorist Conversion Myth',
        whyTempting: 'Fodor changed a major doctrine.',
        refutation: 'Fodor defended Language of Thought / RTM until the end of his career.',
      },
      2: {
        trapName: 'Social Externalism Blend',
        whyTempting: 'Title mentions *The Elm* (recalling Putnam’s elms).',
        refutation: 'Fodor rejects linguistic deference as fixing *psychological* concepts, distinguishing semantic information from linguistic division.',
      },
      3: {
        trapName: 'Searlean Surrender Myth',
        whyTempting: 'Mentalese syntax is central to Fodor.',
        refutation: 'Fodor steadfastly maintained Mentalese carries genuine naturalized informational semantics.',
      },
    },
  },
  {
    id: 'mind-q85',
    number: 85,
    tier: 'Advanced',
    subfield: SF.EXTERNALISM,
    topic: 'Burge: Perceptual Anti-Individualism',
    sourceAnchor: 'Tyler Burge, Origins of Objectivity (2010)',
    stem: 'How does Tyler Burge’s later work *Origins of Objectivity* (2010) extend Anti-Individualism beyond linguistic terms like "arthritis"?',
    options: [
      'Even pre-linguistic visual perception (in animals and infants) is constitutively individuated by objective distal environmental kinds tracked through perceptual constancies, before any social language exists',
      'Perceptual states are raw internal sense-data wholly disconnected from physical surfaces',
      'Visual representation requires memorizing expert medical dictionaries before seeing shapes',
      'Burge retracts his 1979 "arthritis" argument and adopts Cartesian internalism for beliefs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Burge shows empirical vision science explains perceptual constancies (size, shape, color stability across changing retinal angles) as representational achievements anchored in external physical kinds—extending externalism deep into non-linguistic perception.',
    teachingTakeaway:
      '1979 Burge = *social* externalism ("arthritis"); 2010 Burge = *perceptual* externalism (even non-verbal animals’ vision individuates distal external kinds).',
    distractorAnalysis: {
      1: {
        trapName: 'Sense-Datum Return',
        whyTempting: 'Perception involves retinal inputs.',
        refutation: 'Burge forcefully attacks "individualistic" proximal sense-datum views of perception.',
      },
      2: {
        trapName: 'Social-Only Overgeneralization',
        whyTempting: 'Burge is famous for social arthritis cases.',
        refutation: 'His 2010 book explicitly separates *perceptual* objectivity (non-social) from *linguistic* social deference.',
      },
      3: {
        trapName: 'Internalist Recantation Myth',
        whyTempting: 'Critics attacked his 1979 paper.',
        refutation: 'Burge deepened and generalized anti-individualism in 2010 rather than retracting it.',
      },
    },
  },
  {
    id: 'mind-q86',
    number: 86,
    tier: 'Advanced',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Olson’s Thinking-Animal (Too-Many-Thinkers) Argument',
    sourceAnchor: 'Eric T. Olson, The Human Animal (1997) & What Are We? (2007)',
    stem: 'What paradox does Eric Olson’s "Thinking-Animal" (Too-Many-Thinkers) argument press against Neo-Lockean psychological-continuity theories of personal identity?',
    options: [
      'A healthy biological human animal sits in your chair right now; if that animal thinks using your brain while "you" are a non-animal psychological person, there are *two* thinking beings sharing your thoughts—so you must BE the animal',
      'Animals possess no brains and therefore cannot sustain psychological continuity',
      'If human animals are conscious, then Descartes’s immaterial soul must survive bodily cremation',
      'Every human brain contains two separate persons inside the left and right cerebral hemispheres naturally',
    ],
    correctIndex: 0,
    correctExplanation:
      'If a living human animal thinks with its functioning brain, and Neo-Lockeans say "I" am a distinct psychological entity (with fetus/PVS persistence diverging from the animal), then two thinkers simultaneously think every thought in your chair.',
    teachingTakeaway:
      'Olson’s Dilemma for Neo-Lockeans: either deny a healthy human animal can think, or multiply thinkers in your chair—or admit you ARE the human animal.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Animal Denial',
        whyTempting: 'Descartes doubted animals had thought.',
        refutation: 'Olson treats human animals as obviously endowed with functioning brains capable of thought.',
      },
      2: {
        trapName: 'Soul Inference Trap',
        whyTempting: 'Distinguishing person from body sounds dualist.',
        refutation: 'Olson’s Animalism is wholly materialist and rejects Cartesian souls.',
      },
      3: {
        trapName: 'Split-Brain Conflation',
        whyTempting: 'Split-brain cases also raise thinker-count questions.',
        refutation: 'Olson’s puzzle arises in every ordinary undivided person’s chair right now—no surgery required.',
      },
    },
  },
  {
    id: 'mind-q87',
    number: 87,
    tier: 'Advanced',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Bernard Williams: Body-Swap Asymmetry',
    sourceAnchor: 'Bernard Williams, "The Self and the Future" (Philosophical Review, 1970)',
    stem: 'What startling lesson does Bernard Williams draw in "The Self and the Future" from comparing two differently framed versions of a brain-state transfer before torture?',
    options: [
      'Intuitions favor psychological continuity when framed as a "mind-swap" between two bodies, yet flip toward bodily continuity when the exact same physical procedure is framed as "erasing *your* memories and torturing *your* body"',
      'Both versions prove unequivocally that memories relocate into whichever body pays $100,000',
      'Williams demonstrates that physical bodies lack any persistence identity whatsoever over time',
      'Williams concludes that only immaterial Cartesian souls survive memory erasure',
    ],
    correctIndex: 0,
    correctExplanation:
      'Williams reveals how subtly narrative framing drives personal-identity intuitions: if someone tells you *you* will be tortured after your memories are wiped and replaced, you still dread the torture happening to *your* body—challenging Neo-Lockean consensus.',
    teachingTakeaway:
      'Same brain-wipe operation, two opposite narrative frames: "Mind Swap" (fear follows memories) vs. "Memory Erasure Before Torture" (fear stays with body!).',
    distractorAnalysis: {
      1: {
        trapName: 'One-Sided Neo-Lockean Reading',
        whyTempting: 'The first half of Williams’s paper looks Neo-Lockean.',
        refutation: 'Williams specifically constructs the *second* framing to unsettle the Neo-Lockean verdict of the first.',
      },
      2: {
        trapName: 'Anti-Body Extremism',
        whyTempting: 'Williams undermines pure intuition certainty.',
        refutation: 'If anything, the second story strengthens *bodily* continuity worries rather than erasing bodily identity.',
      },
      3: {
        trapName: 'Cartesian Injection',
        whyTempting: 'Memory erasure separates soul from memories.',
        refutation: 'Williams discusses physical brain-state scanning and bodily continuity, not Cartesian souls.',
      },
    },
  },

  // EXPERT (Q88–Q100)
  {
    id: 'mind-q88',
    number: 88,
    tier: 'Expert',
    subfield: SF.DUALISM,
    topic: 'Lowe’s Non-Cartesian Substance Dualism',
    sourceAnchor: 'E.J. Lowe, Subjects of Experience (1996), Ch. 1–2; Personal Agency (2008)',
    stem: 'On what grounds does E.J. Lowe maintain that his "Non-Cartesian Substance Dualism" escapes standard objections to Descartes while still defending substance dualism?',
    options: [
      'He rejects disembodied non-spatial souls, arguing the person is a distinct, spatially located psychological substance (differing in persistence and unity conditions from its physical body) that acts via intentional fact-causation rather than injecting energy',
      'He accepts that persons are identical to biological human animals while invoking Malebranche’s occasionalism',
      'He identifies persons with second-order software tables capable of surviving inside rocks via Putnam’s triviality theorem',
      'He denies physical conservation of energy holds inside human motor cortex synapses',
    ],
    correctIndex: 0,
    correctExplanation:
      'Lowe models the person-body relation somewhat like a statue-lump distinction: the person is a distinct substance (unified subject of experience) possessing physical attributes derivatively, not a Cartesian ghost, and exercises agency without violating local physical energy conservation.',
    teachingTakeaway:
      'Lowe = embodied substance dualist: Subject ≠ Biological Body (different unity/persistence conditions), yet Subject ≠ Unextended Ghost.',
    distractorAnalysis: {
      1: {
        trapName: 'Animalism Blend',
        whyTempting: 'Lowe emphasizes embodiment.',
        refutation: 'Lowe explicitly argues *against* Olson’s Animalism—holding person ≠ biological animal.',
      },
      2: {
        trapName: 'Software Functionalism Misreading',
        whyTempting: 'Substrate independence differs from body identity.',
        refutation: 'Lowe treats the self as an indivisible psychological *substance*, rejecting functionalist reduction.',
      },
      3: {
        trapName: 'Conservation-Breaking Dualist Trap',
        whyTempting: 'Interactionist dualists often question conservation.',
        refutation: 'Lowe painstakingly argues his intentional causation model *respects* physical conservation laws.',
      },
    },
  },
  {
    id: 'mind-q89',
    number: 89,
    tier: 'Expert',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Kripke: Token Identity & Reference Fixing',
    sourceAnchor: 'Saul A. Kripke, Naming and Necessity (1980), Lecture III, pp. 144–155',
    stem: 'Why does Saul Kripke argue that even **token** identity ("this individual pain = this individual C-fiber firing") falls to the exact same modal objection as type identity?',
    options: [
      'Because "this pain" and "this C-fiber token" are still rigid designators of particulars whose identity, if true, must be necessary—and unlike heat, this particular pain’s essence is identical to how it feels, leaving no contingent appearance to explain apparent separability',
      'Because Kripke holds that individual brain events have zero spatio-temporal location',
      'Because token identity admits multiple realizability across alien octopuses',
      'Because Kripke denies that *any* scientific identity statement ("Hesperus = Phosphorus") can be necessary',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even for an individual token pain event `p` and neural token `b`, rigid designation implies `p = b -> □(p = b)`: yet `b` could seemingly occur without *that* felt painfulness (since `b` isn’t essentially painful, whereas `p` is), blocking the "heat/molecular motion" contingency excuse.',
    teachingTakeaway:
      'Kripke attacks *both* type AND token identity: rigid particulars must be necessarily identical too, yet pain’s feel ≠ neural token’s contingent appearance.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Extension Error',
        whyTempting: 'Both Descartes and Kripke defend dualism.',
        refutation: 'Kripke’s modal argument does not rely on brain events lacking spatial location.',
      },
      2: {
        trapName: 'Putnam Multiple-Realizability Swap',
        whyTempting: 'Multiple realizability targets type identity while sparing token identity.',
        refutation: 'Unlike Putnam (who spared token identity), Kripke’s modal argument explicitly attacks *both* type and token identity.',
      },
      3: {
        trapName: 'Kripkean Inversion',
        whyTempting: 'Kripke challenges pain = C-fibers.',
        refutation: 'Kripke *famously proved* "Hesperus = Phosphorus" and "Water = H2O" ARE metaphysically necessary!',
      },
    },
  },
  {
    id: 'mind-q90',
    number: 90,
    tier: 'Expert',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Stanley & Williamson vs. Ryle on Know-How',
    sourceAnchor: 'Gilbert Ryle (1949), Ch. 2; Jason Stanley & Timothy Williamson, "Knowing How" (2001)',
    stem: 'How do Jason Stanley and Timothy Williamson directly challenge Gilbert Ryle’s famous anti-intellectualist distinction between "knowing how" and "knowing that"?',
    options: [
      'By arguing linguistic syntax shows knowing how to ride a bike IS a species of propositional "knowing that" (knowing of a way *w* that *w* is a way to ride, grasped under a practical mode of presentation), eliminating Ryle’s regress',
      'By agreeing with Ryle that knowing how is a purely mechanical non-cognitive muscle reflex',
      'By showing Ryle’s regress actually proves Cartesian dualism is true',
      'By arguing semantic externalism prevents cyclists from knowing how they balance without physics degrees',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ryle argued reducing know-how to propositional contemplation triggers an infinite regress of deciding how to apply propositions; Stanley & Williamson answer that propositional knowledge *under a practical mode of presentation* requires no prior contemplative act, dissolving the regress.',
    teachingTakeaway:
      'Ryle: "Knowing how ≠ knowing propositions (or else infinite rule-applying regress!)" -> Stanley/Williamson: "Knowing how IS knowing a proposition *under a practical mode*!"',
    distractorAnalysis: {
      1: {
        trapName: 'Habit-Reflex Distortion',
        whyTempting: 'Ryle distinguishes habits from intelligent capacities.',
        refutation: 'Neither Ryle nor Stanley/Williamson reduces intelligent skill to blind mechanical reflex.',
      },
      2: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'Ryle targets Cartesianism.',
        refutation: 'Stanley and Williamson are analytic epistemologists defending intellectualism within physicalist-friendly semantics, not Cartesian dualists.',
      },
      3: {
        trapName: 'Externalist Intrusion',
        whyTempting: 'Practical modes involve physical engagement.',
        refutation: 'Stanley and Williamson emphasize practical indexical grasp without demanding theoretical physics degrees.',
      },
    },
  },
  {
    id: 'mind-q91',
    number: 91,
    tier: 'Expert',
    subfield: SF.FUNCTIONALISM,
    topic: 'Chalmers’s CSA Reply to Putnam’s Triviality Theorem',
    sourceAnchor: 'Hilary Putnam (1988); David Chalmers, "Does a Rock Implement Every Finite-State Automaton?" (1996)',
    stem: 'How does David Chalmers prevent Putnam’s 1988 Triviality Theorem from letting an ordinary rock implement every finite-state automaton?',
    options: [
      'By requiring physical implementation to preserve *reliable counterfactual state-transitions* across *natural, non-gerrymandered combinatorial internal sub-states* (Combinatorial-State Automata), rather than arbitrary time-sliced disjunctions over one run',
      'By redefining consciousness as an epiphenomenal Cartesian substance outside physical space',
      'By conceding that rocks really do execute chess programs and possess full intentional beliefs',
      'By insisting only carbon-based neurons can implement Turing machine instructions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam’s trick relied on carving one temporal run into bizarre gerrymandered disjunctions lacking counterfactual stability; Chalmers shows genuine implementation requires counterfactual responsiveness across structured sub-components, which rocks fail.',
    teachingTakeaway:
      'Putnam used one accidental trajectory + crazy state carvings; Chalmers restores computational realism with *counterfactuals + combinatorial sub-states*.',
    distractorAnalysis: {
      1: {
        trapName: 'Substance Dualist Misreading',
        whyTempting: 'Chalmers is known for property dualism on qualia.',
        refutation: 'On *computational implementation* and organizational invariance, Chalmers explicitly defends functionalism against Putnam’s triviality attack.',
      },
      2: {
        trapName: 'Panpsychist-Chess Conflation',
        whyTempting: 'Chalmers takes Russellian panpsychism seriously.',
        refutation: 'Even panpsychists deny ordinary macroscopic rocks compute chess algorithms.',
      },
      3: {
        trapName: 'Bio-Chauvinist Error',
        whyTempting: 'Rocks are inorganic.',
        refutation: 'Chalmers explicitly defends substrate independence (silicon AI *can* implement minds; rocks fail because they lack counterfactual organization, not carbon).',
      },
    },
  },
  {
    id: 'mind-q92',
    number: 92,
    tier: 'Expert',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Kim’s Weak vs. Strong Supervenience Failure Modes',
    sourceAnchor: 'Jaegwon Kim, "Concepts of Supervenience" (1984) & Supervenience and Mind (1993)',
    stem: 'Why does Jaegwon Kim conclude that **Weak Supervenience** is completely inadequate for physicalism, whereas **Strong Local Supervenience** fails Putnam/Burge semantic externalism?',
    options: [
      'Weak supervenience constrains covariance only *within each isolated world* (allowing a physically identical zombie world), while Strong Local Supervenience bans Twin-Earth duplicates from differing in mental content',
      'Weak supervenience requires strict psychophysical bridge laws, while Strong supervenience allows mind-body dualism',
      'Weak supervenience applies only to whole worlds globally, while Strong supervenience applies only to quarks',
      'Strong supervenience denies that mental properties correlate with brain properties in our actual world',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because Weak supervenience says only `□(∀x,y in w: Pxy -> Mxy)`, World 1 can be wholly conscious and physically identical World 2 wholly zombie without violating it; Strong Local binds individuals *across* worlds, clashing with Twin Earth.',
    teachingTakeaway:
      'Weak = intra-world only (permits zombie twin-worlds); Strong Local = cross-world individual (forbids Twin Earth); Global = whole-world cross-world fix.',
    distractorAnalysis: {
      1: {
        trapName: 'Bridge-Law Inversion',
        whyTempting: 'Kim links strong supervenience to reduction debates.',
        refutation: 'Weak supervenience does *not* require strict bridge laws, and Strong supervenience aims to capture physicalist dependence.',
      },
      2: {
        trapName: 'Global-vs-Weak Swap',
        whyTempting: 'Both involve world-level quantification.',
        refutation: 'Comparing *whole worlds* is *Global* supervenience, not Weak supervenience.',
      },
      3: {
        trapName: 'Modal Contradiction',
        whyTempting: 'Misreads "cross-world."',
        refutation: 'Necessity across all worlds automatically entails actual-world correlation too.',
      },
    },
  },
  {
    id: 'mind-q93',
    number: 93,
    tier: 'Expert',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Shoemaker’s Subset View vs. Kim’s Micro-Power Reply',
    sourceAnchor: 'Sydney Shoemaker, Physical Realization (2007); Jaegwon Kim (2005)',
    stem: 'How does Sydney Shoemaker’s "Subset View" attempt to disarm Kim’s Exclusion Argument, and what counter-objection does Kim press against it?',
    options: [
      'Shoemaker argues realized property M’s causal powers are a *proper subset* of realizer P’s powers (like determinable red inside scarlet, avoiding rivalry); Kim counters that P’s *microphysical* powers already do all causal work unless M adds genuinely novel downward force',
      'Shoemaker argues M’s powers are completely *disjoint* from P’s powers; Kim replies disjoint powers violate Twin Earth',
      'Shoemaker abandons physical causal closure altogether; Kim replies causal closure only holds for mental acts',
      'Shoemaker proves mental properties reduce analytically to biological neurons via Ramsey sentences; Kim disagrees',
    ],
    correctIndex: 0,
    correctExplanation:
      'Shoemaker treats realization as causal-power containment (`powers(M) ⊂ powers(P)`), eliminating billiard-ball overdetermination; Kim counters that if M’s powers are merely micro-powers under a coarser description, physical micro-causes still exhaust genuine causal production.',
    teachingTakeaway:
      'Shoemaker: "Subset powers don’t compete!" -> Kim: "Wait—if every member of M’s subset is just a microphysical power of P, microphysics still does 100% of the pushing."',
    distractorAnalysis: {
      1: {
        trapName: 'Disjoint-Power Inversion',
        whyTempting: 'Distinct properties normally seem disjoint.',
        refutation: 'Disjoint powers *would* trigger overdetermination—Shoemaker specifically makes them *overlapping proper subsets*!',
      },
      2: {
        trapName: 'Closure Inversion',
        whyTempting: 'Some dualists drop closure.',
        refutation: 'Shoemaker is a dedicated non-reductive physicalist defending closure, not dropping it.',
      },
      3: {
        trapName: 'Analytic-Reduction Error',
        whyTempting: 'Shoemaker discusses functionalism.',
        refutation: 'Shoemaker uses subset realization specifically to preserve *non-reductive* physicalism against Kim’s reduction.',
      },
    },
  },
  {
    id: 'mind-q94',
    number: 94,
    tier: 'Expert',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'List & Menzies: Interventionism & Failure of Downward Exclusion',
    sourceAnchor: 'Christian List & Peter Menzies, "Nonreductive Physicalism and the Limits of the Exclusion Principle" (2009)',
    stem: 'Within James Woodward’s interventionist framework, when does Christian List and Peter Menzies’s proportionality principle show that a mental property M actually *excludes its own physical realizer P* rather than vice versa?',
    options: [
      'When M is "realization-insensitive"—meaning P’s effect E would still follow even if M had been realized by an alternative neural state P2, whereas intervening to turn off M removes E (making M, not hyper-specific P, the proportionate cause)',
      'Whenever M violates physical causal closure by acting outside spacetime',
      'Whenever P fails to supervene globally on fundamental physics',
      'Only when M is identical to P by Kripkean necessary a posteriori identity',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on Yablo’s proportionality, List & Menzies prove that if `M -> E` holds robustly across nearby realizers (`P1` or `P2`), then `M` satisfies interventionist sufficiency and necessity better than hyper-specific `P1` (whose absence wouldn’t stop `E` if `P2` replaced it).',
    teachingTakeaway:
      'Upside-down Exclusion: when a response cares only that a belief/redness holds (not which micro-realizer implements it), the *macro-mental* state beats the *micro-neural* detail on proportionality!',
    distractorAnalysis: {
      1: {
        trapName: 'Spooky Dualism Misreading',
        whyTempting: 'Mental winning over physical sounds dualistic.',
        refutation: 'Interventionist proportionality works strictly within naturalistic difference-making causation, respecting physicalism.',
      },
      2: {
        trapName: 'Supervenience Failure Error',
        whyTempting: 'Mentioning alternative realizers sounds non-supervenient.',
        refutation: 'List & Menzies explicitly assume supervenience and multiple realizability.',
      },
      3: {
        trapName: 'Identity Collapse',
        whyTempting: 'Identity stops competition too.',
        refutation: 'Proportionality distinguishes M from P precisely so *non-reductive* M wins causal-difference status.',
      },
    },
  },
  {
    id: 'mind-q95',
    number: 95,
    tier: 'Expert',
    subfield: SF.INTENTIONALITY,
    topic: 'Fodor’s "Frog’s Eye" Objection to Biosemantics',
    sourceAnchor: 'Jerry Fodor, A Theory of Content (1990), Ch. 3; Karen Neander (2017)',
    stem: 'What co-extension dilemma does Jerry Fodor press against Ruth Millikan’s Darwinian teleosemantics using the frog’s bug-detector ("The Frog’s Eye")?',
    options: [
      'Evolutionary fitness cares equally about catching *flies* and catching *small black moving ambient dots* (when both co-occur locally), so Darwinian selection underdetermines whether the frog represents *fly* or *little black ambient dot*',
      'Frogs lack retinas capable of detecting dark moving spots in swamp environments',
      'Darwinian evolution proves frogs possess Cartesian immaterial intentionality',
      'Asymmetric dependence cannot handle co-extensive predicates even in human mathematics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor objects that natural selection selects purely on *fitness payoff*, which cannot pry apart locally co-extensive properties (`fly` vs. `black dot` vs. `frog-food`)—whereas Fodor claims his nomic counterfactuals cut finer (though critics reply his view faces the exact same dilemma!).',
    teachingTakeaway:
      'Darwin rewards survival, not fine-grained semantic distinctions: if all local black flying dots are nutritious flies, does the frog’s neuron mean *fly* or *moving black dot*?',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Denial Error',
        whyTempting: 'Mentions frog vision.',
        refutation: 'Lettvin et al.’s famous 1959 frog-vision data is the empirical starting point shared by both Fodor and Millikan.',
      },
      2: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'Intentional indeterminacy recalls Brentano.',
        refutation: 'Both Fodor and Millikan are naturalists debating which physicalist mechanism fixes content.',
      },
      3: {
        trapName: 'Fodorian Self-Defeat Swap',
        whyTempting: 'Critics *do* press co-extension back onto Fodor.',
        refutation: 'Fodor wields the Frog’s Eye specifically *against Millikan*, claiming his own nomic laws handle co-extension via counterfactuals.',
      },
    },
  },
  {
    id: 'mind-q96',
    number: 96,
    tier: 'Expert',
    subfield: SF.INTENTIONALITY,
    topic: 'Crane on Non-Existent Objects & Intentional Relations',
    sourceAnchor: 'Tim Crane, The Objects of Thought (2013)',
    stem: 'Why does Tim Crane reject modeling intentionality as an ordinary dyadic relation between a thinker and an existing object?',
    options: [
      'Because a genuine relation `R(x, y)` entails the existence of both relata `x` and `y`, yet one can genuinely think of Pegasus, Vulcan, or the fountain of youth—none of which exist',
      'Because ordinary physical objects like tables cannot be thought about at all',
      'Because every mental state is purely non-intentional sensory qualia without objects',
      'Because Meinongian non-existent objects physically exist in another spatial galaxy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Crane defends Brentano’s insight against both physicalist relationalism and Meinongian inflation: "thinking of Pegasus" isn’t a relation to a shadowy subsisting non-existent entity; intentionality is an intrinsic directed *mode* whose non-relational accuracy doesn’t entail object existence.',
    teachingTakeaway:
      'You can’t *kick* a non-existent horse (kicking is a relation requiring two real things), yet you can *fear* or *imagine* Pegasus—so intentionality isn’t an ordinary existence-entailing relation.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Extremism',
        whyTempting: 'Rejecting relationalism sounds like cutting off real objects.',
        refutation: 'Crane agrees we think about real tables; he denies intentionality’s *fundamental nature* is a real-object relation.',
      },
      2: {
        trapName: 'Anti-Brentano Inversion',
        whyTempting: 'Some qualia theorists distinguish sensation from intentionality.',
        refutation: 'Crane is one of the strongest modern defenders of Brentano’s intentionalism.',
      },
      3: {
        trapName: 'Meinongian Confusion',
        whyTempting: 'Non-existent objects immediately evoke Meinong.',
        refutation: 'Crane explicitly *rejects* positing a realm of subsisting Meinongian non-existent entities to act as relata.',
      },
    },
  },
  {
    id: 'mind-q97',
    number: 97,
    tier: 'Expert',
    subfield: SF.EXTERNALISM,
    topic: 'McKinsey’s Recipe & Failure of Warrant Transmission',
    sourceAnchor: 'Michael McKinsey (1991); Martin Davies (1998); Crispin Wright (2000)',
    stem: 'How do Martin Davies and Crispin Wright block Michael McKinsey’s externalist paradox without sacrificing either armchair self-knowledge or semantic externalism?',
    options: [
      'By diagnosing **failure of warrant transmission**: even if `P` ("I think water is wet") and `P -> Q` ("if I think water, H2O/environment exists") are true, my armchair warrant for `P` presupposes external grounding and cannot transmit new non-circular justification to `Q`',
      'By concluding semantic externalism applies solely to spoken public ink rather than inner thoughts',
      'By accepting that armchair philosophers really can prove chemical H2O exists a priori without science',
      'By embracing skepticism about whether humans ever know what they are currently thinking',
    ],
    correctIndex: 0,
    correctExplanation:
      'Davies and Wright distinguish *truth closure* from *epistemic warrant transmission* (analogous to Moore’s hands-vs-BIV deduction): you cannot leverage an external-world-presupposing self-knowledge premise to earn fresh armchair proof that the external world exists.',
    teachingTakeaway:
      'Just as "I have hands -> I’m not a BIV" fails to transmit warrant against skepticism, "I think water -> H2O exists" fails warrant transmission under McKinsey.',
    distractorAnalysis: {
      1: {
        trapName: 'Internalist Retreat',
        whyTempting: 'Internalists reject McKinsey’s Premise 2.',
        refutation: 'Davies and Wright explicitly rescue *externalist* self-knowledge rather than retreating to narrow internalism.',
      },
      2: {
        trapName: 'Biting the Bullet Error',
        whyTempting: 'Some rare philosophers flirt with transcendental proofs.',
        refutation: 'Davies and Wright regard armchair deduction of H2O as absurd—that is precisely why they invoke transmission failure!',
      },
      3: {
        trapName: 'Self-Knowledge Skepticism',
        whyTempting: 'Boghossian worries externalism threatens self-knowledge.',
        refutation: 'Davies and Wright defend privileged access against McKinsey rather than sacrificing self-knowledge.',
      },
    },
  },
  {
    id: 'mind-q98',
    number: 98,
    tier: 'Expert',
    subfield: SF.EXTERNALISM,
    topic: 'Boghossian’s Slow Switching vs. Burge',
    sourceAnchor: 'Paul Boghossian (1989); Tyler Burge, "Individualism and Self-Knowledge" (1988)',
    stem: 'How does Tyler Burge respond to Paul Boghossian’s "Slow Switching" objection (where Oscar is covertly teleported between Earth and Twin Earth until his concepts shift)?',
    options: [
      'Privileged self-knowledge only requires that a current second-order thought ("I am thinking that water is wet") embeds and shares the exact same environmental content as its first-order thought—NOT that Oscar can introspectively discriminate past historical switches',
      'Burge claims Oscar instantly feels a sensory tingling sensation the moment his concepts switch from H2O to XYZ',
      'Burge rejects self-knowledge completely for natural-kind thoughts while keeping it only for logic',
      'Burge replies that teleportation immediately destroys all biological memory traces',
    ],
    correctIndex: 0,
    correctExplanation:
      'Boghossian objects that slow-switched Oscar cannot tell *from inside* whether he thinks *water* or *twater* now vs. years ago. Burge replies that direct self-knowledge is non-comparative and self-verifying: whenever Oscar thinks "I judge *twater* is wet," both levels track *twater* identically.',
    teachingTakeaway:
      'Burge’s defense against Slow Switching: self-verifying cogito authority checks *synchronic inheritance* (`I judge [p]`), not cross-decade historical memory discrimination.',
    distractorAnalysis: {
      1: {
        trapName: 'Inner-Sense Phenomenology Trap',
        whyTempting: 'Cartesian inner eyes expect felt cues.',
        refutation: 'Burge rejects observational inner-sense cues entirely—that’s why slow switching doesn’t feel like anything!',
      },
      2: {
        trapName: 'Excessive Concession Error',
        whyTempting: 'Natural kinds depend deeply on chemistry.',
        refutation: 'Burge specifically chose *water* and *arthritis* to prove we retain first-person authority even over externalist empirical concepts.',
      },
      3: {
        trapName: 'Memory Destruction Fiction',
        whyTempting: 'Memory gets raised in switching cases.',
        refutation: 'Slow switching *preserves* Oscar’s physical memories locally; the puzzle concerns shifting semantic reference across environments.',
      },
    },
  },
  {
    id: 'mind-q99',
    number: 99,
    tier: 'Expert',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Lewis’s 4D Perdurantist Reply to Fission',
    sourceAnchor: 'David Lewis, "Survival and Identity" (1976); Derek Parfit (1984)',
    stem: 'How does David Lewis attempt in "Survival and Identity" to preserve strict numerical identity (`=`) inside Parfit’s brain-hemisphere fission case without abandoning the psychological criterion?',
    options: [
      'By adopting 4D Perdurantism: two distinct four-dimensional spacetime persons (Lefty-worm and Righty-worm) overlapped and shared identical early life-stages before branching apart at fission',
      'By declaring that Lefty survives while Righty is a soulless zombie duplicate',
      'By claiming numerical identity itself is non-transitive across time',
      'By adopting Eric Olson’s biological Animalism and denying psychology matters',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under Lewis’s four-dimensional "worm" theory, persons are sums of person-stages unified by the I-relation (Relation R). Before fission, two distinct 4D continuants coincide completely in shared pre-fission stages—preserving transitivity of identity.',
    teachingTakeaway:
      'Lewis rescues `=` in fission via "two overlapping highways sharing the exact same pre-fork mile markers"—though Parfit counters this means *two people* were thinking your pre-fission thoughts!',
    distractorAnalysis: {
      1: {
        trapName: 'Arbitrary Asymmetry Trap',
        whyTempting: 'Breaking the tie between Lefty and Righty looks simple.',
        refutation: 'Left and right hemispheres are symmetric in the thought experiment; Lewis rejects arbitrary asymmetry.',
      },
      2: {
        trapName: 'Logical Abandonment Trap',
        whyTempting: 'Fission pressures transitivity.',
        refutation: 'Identity (`=`) is strictly transitive by logic; Lewis uses 4D overlap *specifically* to keep `=` transitive!',
      },
      3: {
        trapName: 'Animalism Swap',
        whyTempting: 'Animalism also avoids branching-identity puzzles.',
        refutation: 'Lewis explicitly defends psychological continuity + 4D perdurantism, opposing Olson’s Animalism.',
      },
    },
  },
  {
    id: 'mind-q100',
    number: 100,
    tier: 'Expert',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Widerker/Ginet Dilemma vs. Frankfurt Cases',
    sourceAnchor: 'David Widerker (1995); Carl Ginet (1996); Harry Frankfurt (1969)',
    stem: 'What is the libertarian "Dilemma Defense" (Widerker, Ginet, Kane) against Frankfurt’s Black-and-Jones counterexamples to the Principle of Alternate Possibilities?',
    options: [
      'Either Black’s monitoring device spots a prior sign that *causally determines* Jones’s choice (begging the question against libertarians!) OR the sign is indeterministic, leaving Jones a genuine "flicker of freedom" to choose otherwise before Black reacts',
      'Black’s chip forces Jones to vote against his will in every scenario, making Jones innocent',
      'Frankfurt confuses second-order desires with first-order impulsive instincts',
      'Moral responsibility requires branching fission into two separate psychological continuants',
    ],
    correctIndex: 0,
    correctExplanation:
      'Widerker and Ginet split Frankfurt’s setup: if the prior neural indicator infallibly guarantees Jones votes for A, libertarians already reject responsibility under determinism; if it doesn’t guarantee it, Jones retains a libertarian alternative right before the chip triggers.',
    teachingTakeaway:
      'Libertarian Dilemma against Frankfurt: if Black’s cue *determines* Jones -> question-begging! If Black’s cue is *non-determining* -> Jones still had an alternative flicker!',
    distractorAnalysis: {
      1: {
        trapName: 'Dormant-Chip Misreading',
        whyTempting: 'Chips sound coercive.',
        refutation: 'In Frankfurt’s actual sequence, Black’s chip stays strictly dormant; Widerker’s objection attacks the *modal coherence* of Black’s counterfactual trigger.',
      },
      2: {
        trapName: '1971 Paper Confusion',
        whyTempting: 'Both papers are by Frankfurt.',
        refutation: 'Second-order volitions come from Frankfurt (1971), not Widerker’s 1995 Dilemma Defense against Frankfurt (1969).',
      },
      3: {
        trapName: 'Parfitian Crossover Error',
        whyTempting: 'Identity and responsibility interact.',
        refutation: 'Fission belongs to Parfit’s personal identity metaphysics, unrelated to Widerker’s free-will Dilemma Defense.',
      },
    },
  },
  // SET III: Q101–Q150 (10 Basic, 13 Intermediate, 14 Advanced, 13 Expert)
  // BASIC (Q101–Q110)
  {
    id: 'mind-q101',
    number: 101,
    tier: 'Basic',
    subfield: SF.DUALISM,
    topic: 'Neutral Monism Core Thesis',
    sourceAnchor: 'William James, "Does Consciousness Exist?" (1904); Bertrand Russell, Analysis of Mind (1921)',
    stem: 'What defines "Neutral Monism" as defended by William James and Bertrand Russell?',
    options: [
      'Mental phenomena reduce directly to biological brain synapses without remainder',
      'Both physical objects and mental experiences are distinct relational groupings of a single underlying reality that is intrinsically neither purely mental nor purely physical',
      'Two wholly independent substances (res cogitans and res extensa) meet inside the pineal gland',
      'Consciousness is an illusion fabricated by language with no neutral reality beneath it',
    ],
    correctIndex: 1,
    correctExplanation:
      'James ("pure experience") and Russell ("neutral percepts") argue mind and matter are not separate ultimate substances nor is one reduced to the other; both arise from different relational orderings of one neutral primal stuff.',
    teachingTakeaway:
      'Neither mind-only idealism nor matter-only materialism: Neutral Monism derives BOTH mind and physics from one neutral third base.',
    distractorAnalysis: {
      0: {
        trapName: 'Physicalist Reduction Trap',
        whyTempting: 'Russell embraces scientific physics.',
        refutation: 'Reductive materialism makes physical matter fundamental, whereas Neutral Monism makes the base *neutral* between mind and matter.',
      },
      2: {
        trapName: 'Cartesian Dualism Swap',
        whyTempting: 'Explains mind-body correlation.',
        refutation: 'Neutral Monism is explicitly a *monism*, rejecting two independent substances.',
      },
      3: {
        trapName: 'Illusionism Confusion',
        whyTempting: 'James asks provocatively "Does Consciousness Exist?"',
        refutation: 'James only denied consciousness is a *distinct ghostly entity*, affirming "pure experience" as fundamentally real.',
      },
    },
  },
  {
    id: 'mind-q102',
    number: 102,
    tier: 'Basic',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Ryle: Knowing How vs. Knowing That',
    sourceAnchor: 'Gilbert Ryle, The Concept of Mind (1949), Ch. 2',
    stem: 'Why does Gilbert Ryle insist in *The Concept of Mind* that "knowing how" (like riding a bicycle or arguing logically) cannot reduce to "knowing that" (contemplating propositional rules)?',
    options: [
      'Because intelligent action precedes explicit theoretical reflection: requiring an internal recital of propositional rules before acting triggers an infinite regress of deciding how to apply each rule',
      'Because physical bodies operate strictly via Cartesian divine occasionalism',
      'Because humans have zero propositional beliefs about bicycles or logic',
      'Because riding a bicycle relies solely on unconscious C-fiber reflexes devoid of intelligence',
    ],
    correctIndex: 0,
    correctExplanation:
      'Against the "intellectualist legend," Ryle observes that applying a theoretical proposition *intelligently* is itself an exercise of knowing-how—so claiming all intelligent skill requires first consulting an inner proposition creates an infinite regress.',
    teachingTakeaway:
      'Knowing how to play chess or ride a bike cannot always wait for an inner rulebook—otherwise you’d need a rulebook on how to apply the rulebook!',
    distractorAnalysis: {
      1: {
        trapName: 'Occasionalist Intrusion',
        whyTempting: 'Ryle targets Cartesianism.',
        refutation: 'Ryle rejects all Cartesianisms (including Malebranche) in favor of practical capacities.',
      },
      2: {
        trapName: 'Anti-Propositional Extremism',
        whyTempting: 'Separating two kinds of knowledge.',
        refutation: 'Ryle readily affirms humans possess plenty of propositional "knowing that"—he merely refuses to absorb *knowing how* into it.',
      },
      3: {
        trapName: 'Blind-Habit Confusion',
        whyTempting: 'Skills often run smoothly without deliberation.',
        refutation: 'Ryle sharply distinguishes intelligent skill (*heedful*, self-correcting know-how) from blind repetitive *habit* or reflex.',
      },
    },
  },
  {
    id: 'mind-q103',
    number: 103,
    tier: 'Basic',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Smart’s Topic-Neutral Strategy',
    sourceAnchor: 'J.J.C. Smart, "Sensations and Brain Processes" (1959)',
    stem: 'What was J.J.C. Smart’s philosophical goal in translating "I have a yellowish-orange afterimage" into "There is something going on in me like what goes on when I see an orange"?',
    options: [
      'To prove human brains literally turn bright orange during visual perception',
      'To prove mental reports mean behavioral wincing dispositions',
      'To render sensation language "topic-neutral" (leaving open whether the inner event is physical or non-physical) so science can empirically identify that inner event with a brain process',
      'To defend Cartesian immaterialism against materialist reduction',
    ],
    correctIndex: 2,
    correctExplanation:
      'Smart prevents dualists from blocking identity theory on semantic grounds ("gray neurons can’t be yellow afterimages!") by showing ordinary reports leave the intrinsic nature of the inner process open—allowing empirical brain science to identify it.',
    teachingTakeaway:
      'Topic-neutrality doesn’t prove materialism by logic alone; it clears away semantic blocks so neuroscience can identify the "something going on in me."',
    distractorAnalysis: {
      0: {
        trapName: 'Phenomenological Fallacy Trap',
        whyTempting: 'Afterimages appear colored.',
        refutation: 'Smart’s topic-neutrality is specifically designed to *avoid* attributing orange color to gray cortical tissue.',
      },
      1: {
        trapName: 'Behaviorist Collapse',
        whyTempting: 'Both avoid ghostly inner pictures.',
        refutation: 'Smart explicitly affirms an *inner process going on in me* (unlike behaviorists who reduce it to outward dispositions).',
      },
      3: {
        trapName: 'Dualist Reversal',
        whyTempting: 'Topic-neutrality avoids begging the question physically.',
        refutation: 'Smart is one of the founding champions of *Mind-Brain Identity Theory* (materialism).',
      },
    },
  },
  {
    id: 'mind-q104',
    number: 104,
    tier: 'Basic',
    subfield: SF.FUNCTIONALISM,
    topic: 'Fodor: Productivity & Systematicity',
    sourceAnchor: 'Jerry Fodor, The Language of Thought (1975); Fodor & Pylyshyn (1988)',
    stem: 'Which two structural features of human thought lead Jerry Fodor to argue cognition requires a compositional "Language of Thought" (Mentalese)?',
    options: [
      'Epistemic infallibility and Cartesian spatial non-extension',
      'Genetic evolution and evolutionary Proper Functions',
      'Social linguistic deference and community medical definitions',
      'Productivity (generating unboundedly many novel thoughts from finite primitives) and Systematicity (the intrinsic link between thinking "a R b" and "b R a")',
    ],
    correctIndex: 3,
    correctExplanation:
      'Because anyone capable of thinking "Mary loves John" automatically has the capacity to think "John loves Mary" (systematicity), and can understand indefinitely many new propositions (productivity), Fodor argues thought uses combinatorial symbolic syntax.',
    teachingTakeaway:
      'Combinatorial Mentalese symbols explain why thought is productive (infinite combos) and systematic ("A loves B" implies ability to grasp "B loves A").',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Injection',
        whyTempting: 'Both view thought as structured.',
        refutation: 'Fodor is a computational physicalist rejecting Cartesian non-extension and infallibility.',
      },
      1: {
        trapName: 'Millikan Swap',
        whyTempting: 'Both study naturalizing intentionality.',
        refutation: 'Evolutionary Proper Functions explain *content normativity* (Millikan), not Fodor’s *combinatorial syntax*.',
      },
      2: {
        trapName: 'Burge Externalism Mix-Up',
        whyTempting: 'Both involve language and thought.',
        refutation: 'Burge’s social externalism explains public semantic individuation, not internal syntactic recombination.',
      },
    },
  },
  {
    id: 'mind-q105',
    number: 105,
    tier: 'Basic',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Physical Causal Closure Defined',
    sourceAnchor: 'Jaegwon Kim (1998); David Papineau (2002)',
    stem: 'What does the principle of the "Causal Closure of the Physical" assert?',
    options: [
      'Every physical event that has a cause at time t has a complete, sufficient physical cause at time t',
      'No physical event can ever cause a conscious mental sensation',
      'All mental properties are strictly synonymous with dictionary definitions in quantum mechanics',
      'Human beings are wholly incapable of voluntary deliberate action',
    ],
    correctIndex: 0,
    correctExplanation:
      'Causal closure states that physics is causally self-contained: to find a sufficient cause of any physical event (including muscle contractions or neuron spikes), you never have to step outside the physical domain.',
    teachingTakeaway:
      'Closure says: every physical effect already has a sufficient physical cause—creating Kim’s puzzle for distinct non-physical causes.',
    distractorAnalysis: {
      1: {
        trapName: 'Reverse Epiphenomenalism Error',
        whyTempting: 'Closure cuts off non-physical intervention.',
        refutation: 'Even epiphenomenalism allows physical brain states to cause mental sensations! Closure restricts physical *effects* to physical causes.',
      },
      2: {
        trapName: 'Analytic-Reduction Error',
        whyTempting: 'Closure supports physicalism.',
        refutation: 'Closure is a *causal* principle, not a linguistic synonymy thesis.',
      },
      3: {
        trapName: 'Hard-Fatalism Trap',
        whyTempting: 'Physical determinism worries freedom.',
        refutation: 'Closure is compatible with physicalist/compatibilist voluntary agency (e.g., Frankfurt, Davidson, Functionalism).',
      },
    },
  },
  {
    id: 'mind-q106',
    number: 106,
    tier: 'Basic',
    subfield: SF.INTENTIONALITY,
    topic: 'Chisholm: Referential Opacity',
    sourceAnchor: 'Roderick Chisholm, Perceiving (1957), Ch. 11',
    stem: 'Which sentence illustrates Chisholm’s "referential opacity" criterion for intentional mental idioms?',
    options: [
      '"Mary weighs 60 kilograms" remains true even if you replace "Mary" with "the tallest chemist in Rome"',
      '"Oedipus wanted to marry Jocasta" is true, yet substituting co-referential "his mother" yields the falsehood "Oedipus wanted to marry his mother"',
      '"Water boils at 100°C" entails "H2O boils at 100°C" under standard pressure',
      '"Every triangle has three interior angles" holds regardless of who draws it',
    ],
    correctIndex: 1,
    correctExplanation:
      'Inside intentional attitude verbs ("wants," "believes," "fears"), truth depends on *how* the thinker conceives the object, so swapping co-referential names (`Jocasta` -> `his mother`) can flip truth-value.',
    teachingTakeaway:
      'Ordinary physical verbs tolerate synonym-swaps (transparent); intentional attitude verbs block synonym-swaps (opaque)!',
    distractorAnalysis: {
      0: {
        trapName: 'Extensional Transparency Trap',
        whyTempting: 'It mentions substitution.',
        refutation: 'Because truth *stays preserved* under substitution, "weighs 60 kg" illustrates *extensional transparency*, the exact opposite of opacity.',
      },
      2: {
        trapName: 'Scientific Co-Reference Trap',
        whyTempting: 'Uses Water/H2O.',
        refutation: 'Physical boiling is extensional and preserves truth upon swapping co-referentials.',
      },
      3: {
        trapName: 'Geometric Necessity Error',
        whyTempting: 'Mentions logical necessity.',
        refutation: 'Stating an ordinary geometric fact does not demonstrate referential opacity in attitude attribution.',
      },
    },
  },
  {
    id: 'mind-q107',
    number: 107,
    tier: 'Basic',
    subfield: SF.INTENTIONALITY,
    topic: 'Fodor’s Disjunction Problem Basics',
    sourceAnchor: 'Jerry Fodor, Psychosemantics (1987), Ch. 4',
    stem: 'Why does Jerry Fodor call the problem facing simple causal-covariation theories of mental meaning the "Disjunction Problem"?',
    options: [
      'Because any physical brain symbol triggered by both horses and dark-night cows threatens to mean the disjunction `(HORSE ∨ DARK-NIGHT-COW)`, making false cow-identifications impossible',
      'Because mental representations can never contain logical "or" operators in Mentalese',
      'Because physicalism splits into Cartesian dualism and behaviorism',
      'Because Twin Earth water splits into H2O or XYZ inside the speaker’s brain',
    ],
    correctIndex: 0,
    correctExplanation:
      'If meaning = whatever nomically causes a symbol, then since both horses AND misty cows cause my `HORSE` symbol, `HORSE` would accurately signify `(horse ∨ misty-cow)`—destroying the distinction between true application and error.',
    teachingTakeaway:
      'Crude causal covariation collapses mistakes into disjunctive meanings: if misty cows trigger "HORSE," then "HORSE" can never be *wrong* about a misty cow!',
    distractorAnalysis: {
      1: {
        trapName: 'Logical-Syntax Misread',
        whyTempting: 'In logic, disjunction literally means "or."',
        refutation: 'Mentalese freely uses logical "or"; the *Disjunction Problem* is specifically about *inadvertently disjunctive semantic content* eliminating error.',
      },
      2: {
        trapName: 'Metaphysical Drift',
        whyTempting: 'Mind-body theories divide into camps.',
        refutation: 'Fodor’s Disjunction Problem is strictly a problem in *naturalized psychosemantics*.',
      },
      3: {
        trapName: 'Twin-Earth Mix-Up',
        whyTempting: 'H2O and XYZ can form disjunctions in Twin debates.',
        refutation: 'Putnam’s Twin Earth separates external environments across worlds, whereas Fodor’s Disjunction Problem concerns *error/misrepresentation* locally.',
      },
    },
  },
  {
    id: 'mind-q108',
    number: 108,
    tier: 'Basic',
    subfield: SF.EXTERNALISM,
    topic: 'Burge: Social Externalism ("Arthritis")',
    sourceAnchor: 'Tyler Burge, "Individualism and the Mental" (1979)',
    stem: 'What varies between the actual world and the counterfactual world in Tyler Burge’s famous "arthritis" thought experiment?',
    options: [
      'The chemical composition of human joint fluid changes from H2O to XYZ',
      'The patient’s individual biological brain neurons are swapped with silicon chips',
      'The surrounding medical and linguistic community’s conventional definition of "arthritis" changes (expanding to include thigh inflammation), while the patient’s internal physical history stays identical',
      'The patient never uses public language and invents a private diary symbol',
    ],
    correctIndex: 2,
    correctExplanation:
      'Holding the patient’s internal physical and phenomenological life completely constant, altering only community expert usage changes the patient’s belief from a false belief about *arthritis* to a true belief about *tharthritis*.',
    teachingTakeaway:
      'Putnam alters natural chemistry (H2O/XYZ); Burge keeps chemistry identical and alters *social linguistic usage*!',
    distractorAnalysis: {
      0: {
        trapName: 'Putnam Twin-Earth Swap',
        whyTempting: 'Both are classic externalism thought experiments.',
        refutation: 'Changing liquid chemistry is *Putnam’s* 1975 Twin Earth, not Burge’s 1979 arthritis case.',
      },
      1: {
        trapName: 'Hardware Replacement Error',
        whyTempting: 'Silicon swaps appear in functionalism.',
        refutation: 'Burge keeps the patient’s internal biology and brain *strictly molecule-for-molecule identical*.',
      },
      3: {
        trapName: 'Wittgenstein Private-Diary Swap',
        whyTempting: 'Language rules govern both.',
        refutation: 'Burge’s patient explicitly relies on and defers to *public medical community* terms.',
      },
    },
  },
  {
    id: 'mind-q109',
    number: 109,
    tier: 'Basic',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Parfit’s Relation R vs. Numerical Identity',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 12',
    stem: 'What famous conclusion does Derek Parfit draw from hypothetical double-hemisphere brain fission?',
    options: [
      'Only the left hemisphere preserves personal identity while the right hemisphere dies',
      'Personal identity must consist in an indivisible immaterial Cartesian soul',
      'Biological Animalism proves neither transplant recipient has memories',
      'Strict one-to-one numerical identity breaks down in branching survival even though everything that truly matters prudentially ("Relation R") is preserved twice over',
    ],
    correctIndex: 3,
    correctExplanation:
      'Because you cannot be numerically identical to *two* distinct non-identical people (`Lefty ≠ Righty`), fission proves survival-value (Relation R: psychological connectedness and continuity) comes apart from strict numerical identity.',
    teachingTakeaway:
      'Double survival ≠ death! Fission preserves *Relation R* (what matters) even where strict `=` identity breaks.',
    distractorAnalysis: {
      0: {
        trapName: 'Left-Hemisphere Bias',
        whyTempting: 'Language sits primarily in the left hemisphere naturally.',
        refutation: 'Parfit stipulates equipotent hemispheres so there is zero non-arbitrary reason to pick left over right.',
      },
      1: {
        trapName: 'Cartesian Non-Reductionism',
        whyTempting: 'Cartesian souls cannot divide.',
        refutation: 'Parfit is the foremost *Reductionist* opposing Cartesian soul-egos.',
      },
      2: {
        trapName: 'Animalist Denial Distortion',
        whyTempting: 'Animalists interpret fission differently.',
        refutation: 'Olson’s Animalism doesn’t deny recipients *have memories*—it denies the animal moved with a cerebrum.',
      },
    },
  },
  {
    id: 'mind-q110',
    number: 110,
    tier: 'Basic',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Mill’s Analogical Argument for Other Minds',
    sourceAnchor: 'J.S. Mill, An Examination of Sir William Hamilton’s Philosophy (1865)',
    stem: 'Why do critics commonly charge John Stuart Mill’s classic "Argument from Analogy" for other minds with extreme inductive weakness?',
    options: [
      'Because each person observes the inner mind-to-body link directly in only a single sample (`N = 1`, oneself) and cannot independently verify the mental half of the correlation in anyone else',
      'Because Mill denies that one’s own body exhibits behavioral reactions to pain',
      'Because Mill assumes every person is an unconscious philosophical zombie',
      'Because analogical reasoning applies exclusively to deductive mathematical proofs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mill argues: "My body exhibits pain-behavior and I feel pain; your body resembles mine and exhibits pain-behavior; therefore you probably feel pain." Critics note generalizing to billions from an unchecked single-case sample (`N=1`) is weak induction.',
    teachingTakeaway:
      'Mill’s Other-Minds Analogy relies on a sample size of *one* (`N = 1`), prompting rivals like Inference to Best Explanation and Wittgensteinian criteria.',
    distractorAnalysis: {
      1: {
        trapName: 'Self-Denial Misreading',
        whyTempting: 'Skepticism doubts mind-body links.',
        refutation: 'Mill relies directly on knowing one’s *own* correlation of pain and behavior.',
      },
      2: {
        trapName: 'Zombie Anachronism',
        whyTempting: 'Zombies raise the exact same problem behaviorally.',
        refutation: 'Mill aims to *refute* skepticism about other minds, not assert everyone is a zombie.',
      },
      3: {
        trapName: 'Deductive Misclassification',
        whyTempting: 'Arguments can be deductive or inductive.',
        refutation: 'Mill explicitly treats other-minds inference as *inductive/probabilistic*, not deductive.',
      },
    },
  },

  // INTERMEDIATE (Q111–Q123)
  {
    id: 'mind-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: SF.DUALISM,
    topic: 'Descartes: "Not Merely Present Like a Sailor in a Ship"',
    sourceAnchor: 'René Descartes, Meditations VI (AT VII 81)',
    stem: 'Why does Descartes state in Meditation VI that he is NOT lodged in his body "merely as a pilot in a ship"?',
    options: [
      'Because a pilot observes hull damage purely intellectually from outside, whereas human minds are intimately intermingled with body so bodily damage feels directly as *pain* rather than cool observation',
      'Because Descartes abandoned substance dualism at the end of Meditation VI in favor of materialism',
      'Because sailors lack immaterial rational souls capable of geometry',
      'Because ships lack spatial extension under Cartesian physics',
    ],
    correctIndex: 0,
    correctExplanation:
      'If you were merely a disembodied observer inside a body-vehicle, breaking an ankle would register like seeing a broken hull beam—a purely cognitive notice. Instead, pain, hunger, and thirst reveal genuine experiential *union* between mind and body.',
    teachingTakeaway:
      'Pilot-in-ship = cool detached observation of damage; Cartesian union = feeling bodily injury immediately *as hurt*!',
    distractorAnalysis: {
      1: {
        trapName: 'Dualism-Surrender Myth',
        whyTempting: 'Emphasis on union sounds monistic.',
        refutation: 'Descartes reiterates *real distinction* of substances right alongside *substantial union* in Meditation VI.',
      },
      2: {
        trapName: 'Literal Sailor Misread',
        whyTempting: 'Focuses on sailors literally.',
        refutation: '"Pilot in a ship" is Aristotle/Plato’s classic metaphor for soul-body separation, not a sociological claim about sailors.',
      },
      3: {
        trapName: 'Extension Error',
        whyTempting: 'Descartes contrasts thinking vs. extended.',
        refutation: 'Physical ships are paradigms of *res extensa* (spatially extended matter).',
      },
    },
  },
  {
    id: 'mind-q112',
    number: 112,
    tier: 'Intermediate',
    subfield: SF.DUALISM,
    topic: 'James’s "Pure Experience" Neutral Monism',
    sourceAnchor: 'William James, "Does Consciousness Exist?" (1904)',
    stem: 'How does William James’s "pure experience" neutral monism avoid dividing reality into inner mental paint and outer physical matter?',
    options: [
      'One and the same undivided experience-bit (like paint in a shop vs. paint on a canvas, or an intersection point on two crossed lines) counts as "physical" in its causal physical context and "mental" in its personal biography context',
      'James claims physical rooms exist only when a Cartesian God perceives them from Heaven',
      'James accepts Type Identity equating pure experience directly with C-fiber voltage',
      'James insists conscious awareness never relates to external physical rooms at all',
    ],
    correctIndex: 0,
    correctExplanation:
      'Using the metaphor of an intersection point on two perpendicular lines, James argues the *experienced room* isn’t doubled into a physical room plus an inner mental duplicate; one neutral item enters both architectural history (physical) and my stream of perception (mental).',
    teachingTakeaway:
      'One intersection point belongs to BOTH the North-South street (mental biography) and East-West street (physical history)—no spooky inner clone needed!',
    distractorAnalysis: {
      1: {
        trapName: 'Berkeleyan Idealism Swap',
        whyTempting: '"Pure experience" sounds mentalistic.',
        refutation: 'Berkeley reduces matter strictly to ideas in God/minds; James insists the neutral base is *neither* exclusively mental *nor* material.',
      },
      2: {
        trapName: 'Australian Materialism Projection',
        whyTempting: 'Both reject Cartesian double-entities.',
        refutation: 'Type Identity reduces mind to physical brain states, whereas James makes *neutral experience* symmetric.',
      },
      3: {
        trapName: 'Solipsistic Misread',
        whyTempting: 'Phenomenal language looks inward.',
        refutation: 'Jamesian radical empiricism places consciousness squarely in relational engagement with the experienced world.',
      },
    },
  },
  {
    id: 'mind-q113',
    number: 113,
    tier: 'Intermediate',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Circularity Objection to Logical Behaviorism',
    sourceAnchor: 'Roderick Chisholm (1957); Hilary Putnam (1963)',
    stem: 'Why does analyzing "S believes it is raining" purely as "S is disposed to carry an umbrella if going outside" run into fatal circularity for Logical Behaviorism?',
    options: [
      'Because S will carry an umbrella ONLY if S *desires* to stay dry and *believes* umbrellas block rain—smuggling mental beliefs and desires straight back into the behavioral definition',
      'Because umbrellas were not invented when Gilbert Ryle published *The Concept of Mind*',
      'Because carrying an umbrella violates physical causal closure',
      'Because behaviorists refuse to observe outdoor weather conditions scientifically',
    ],
    correctIndex: 0,
    correctExplanation:
      'No single belief maps cleanly onto behavior in isolation (belief-desire holism): whether believing it rains leads you to carry an umbrella, wear a raincoat, or dance outside depends on all your *other* beliefs and desires!',
    teachingTakeaway:
      'You cannot cash out a belief purely in behavior without assuming *other desires and beliefs* in the fine print—blocking non-circular behaviorist reduction.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Absurdity',
        whyTempting: 'None.',
        refutation: 'Ryle wrote in 1949; umbrellas existed for millennia.',
      },
      2: {
        trapName: 'Physics Intrusion',
        whyTempting: 'Physical behavior happens in space.',
        refutation: 'Holding an umbrella obviously satisfies physical causal closure.',
      },
      3: {
        trapName: 'Observation Reversal',
        whyTempting: 'Criticizing behaviorism sounds anti-empirical.',
        refutation: 'Behaviorists *love* public weather/behavior observation—their problem is the *holistic interdependence* of beliefs and desires.',
      },
    },
  },
  {
    id: 'mind-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Smart’s Reply to Max Black’s Property Objection',
    sourceAnchor: 'J.J.C. Smart, "Sensations and Brain Processes" (1959), Objection 3',
    stem: 'How did J.J.C. Smart respond to Max Black’s objection that even if a sensation and brain process co-occur, they have distinct properties (e.g., neural firing has velocity/voltage, whereas an experience has intensity/hue)?',
    options: [
      'By using topic-neutral paraphrases plus Leibniz’s Law carefully: just as the Morning Star and Evening Star are one planet Venus under two descriptions whose *intensional* descriptions ("discovered first in evening") shouldn’t confuse *extensional* properties, sensory reports avoid attributing irreducibly non-physical properties',
      'By conceding sensations possess non-physical immaterial qualia hovering beside physical brain firing',
      'By adopting Cartesian occasionalism so properties never overlap',
      'By asserting brain states lack physical properties like spatial voltage',
    ],
    correctIndex: 0,
    correctExplanation:
      'Smart saw Black’s Objection 3 ("distinct properties -> non-identity by Leibniz’s Law") as the toughest hurdle: he replied that topic-neutral sensation descriptions ("like what occurs when...") pick out the very same physical event without introducing irreducible phenomenal properties—though later critics argued qualia resist topic-neutral erasure.',
    teachingTakeaway:
      'Black pressed Leibniz’s Law on *properties*; Smart countered with topic-neutrality + Morning/Evening Star co-reference—setting the stage for Kripke’s counter-strike.',
    distractorAnalysis: {
      1: {
        trapName: 'Property-Dualism Surrender',
        whyTempting: 'Actually *Smart* himself worried late in the paper—and Feigl/Kim kept property dualism in mind.',
        refutation: 'In 1959, Smart specifically resisted irreducible non-physical properties via topic-neutral translations.',
      },
      2: {
        trapName: 'Occasionalist Intrusion',
        whyTempting: 'Both address mind-body co-occurrence.',
        refutation: 'Smart is an Australian materialist, utterly opposed to occasionalism.',
      },
      3: {
        trapName: 'Neural Denial Trap',
        whyTempting: 'Properties are swapped in objections.',
        refutation: 'Smart fully agrees brain processes possess spatial location, chemistry, and voltage.',
      },
    },
  },
  {
    id: 'mind-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: SF.FUNCTIONALISM,
    topic: 'Inverted Spectrum vs. Pure Functionalism',
    sourceAnchor: 'Ned Block, "Troubles with Functionalism" (1978); Sydney Shoemaker (1982)',
    stem: 'What threat does the "Inverted Spectrum" thought experiment pose against functionalist accounts of sensory experience?',
    options: [
      'Two humans could occupy the exact same behavioral and functional role (both call ripe tomatoes "red" and stop at red lights) while one subjectively experiences *green* where the other experiences *red*—implying functional role underdetermines qualitative feel',
      'Human eyes contain inverted lenses turning visual images upside down physically',
      'Color words like "red" depend exclusively on Putnam’s Twin Earth water chemistry',
      'Computers cannot process RGB pixel color codes mathematically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even if we reject Absent Qualia, *Inverted* Qualia maintains symmetric functional relations (stop on "red," go on "green") while swapping subjective hues—threatening purely functionalist definitions of color qualia.',
    teachingTakeaway:
      'Same inputs, same functional discrimination, same spoken color names—yet swapped inner hues = Inverted Spectrum challenge to functionalism.',
    distractorAnalysis: {
      1: {
        trapName: 'Optical-Anatomy Distractor',
        whyTempting: 'Retinal inversion is a real optical fact.',
        refutation: 'Philosophical Spectrum Inversion swaps *phenomenal color qualia*, not upside-down retinal optics.',
      },
      2: {
        trapName: 'Twin-Earth Blend',
        whyTempting: 'Block later invented *Inverted Earth* combining inversion with externalism.',
        refutation: 'Standard Inverted Spectrum targets *functionalism’s adequacy for qualia*, independent of H2O/XYZ.',
      },
      3: {
        trapName: 'Computational Literalism',
        whyTempting: 'Functionalists love computers.',
        refutation: 'Computers handle RGB numbers effortlessly; the puzzle is whether functional coding fixes *phenomenal feel*.',
      },
    },
  },
  {
    id: 'mind-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: SF.FUNCTIONALISM,
    topic: 'Fodor & Pylyshyn vs. Classical Connectionism',
    sourceAnchor: 'Jerry Fodor & Zenon Pylyshyn, "Connectionism and Cognitive Architecture" (1988)',
    stem: 'What verdict did Jerry Fodor and Zenon Pylyshyn issue regarding purely associative Connectionist (neural-network) architectures in 1988?',
    options: [
      'Either neural networks fail to explain systematicity/productivity of thought (if merely associative), OR if they *merely implement* a classical compositional Language of Thought at a lower level, they offer no novel cognitive architecture',
      'Neural networks refute Mentalese completely by proving systematicity is an illusion',
      'Connectionist weights possess intrinsic Cartesian qualia absent from Turing machines',
      'Neural networks violate physical causal closure unless backed by Twin Earth water',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor & Pylyshyn posed a stark dilemma for Connectionism: as an *alternative* cognitive architecture without constituent syntactic structure, it cannot capture systematicity ("John loves Mary" <-> "Mary loves John"); if it adds constituent structure, it merely *implements* classical LOT!',
    teachingTakeaway:
      'Fodor & Pylyshyn’s 1988 fork for Connectionism: either inadequate (can’t guarantee systematicity) or merely *hardware implementation* of Mentalese.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Systematicity Inversion',
        whyTempting: 'Connectionists challenge classical symbolic rules.',
        refutation: 'Fodor & Pylyshyn insist systematicity is an undeniable empirical fact about human thought that Connectionism fails to explain.',
      },
      2: {
        trapName: 'Qualia Fabrication',
        whyTempting: 'Neural nets resemble brains.',
        refutation: 'The 1988 debate targets *syntactic compositionality*, not phenomenal qualia.',
      },
      3: {
        trapName: 'Externalism/Physics Mix-Up',
        whyTempting: 'Draws in unrelated mind concepts.',
        refutation: 'Connectionist nets are strictly physical; neither causal closure nor Twin Earth drives Fodor & Pylyshyn’s critique.',
      },
    },
  },
  {
    id: 'mind-q117',
    number: 117,
    tier: 'Intermediate',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Global vs. Local Supervenience',
    sourceAnchor: 'Jaegwon Kim (1984); Hilary Putnam (1975); Tyler Burge (1979)',
    stem: 'Why must physicalists who accept Putnam’s and Burge’s semantic externalism adopt **Global Supervenience** rather than **Strong Local Supervenience** for intentional content?',
    options: [
      'Because Strong Local Supervenience forces skull-internal duplicates to share identical mental states—violating Twin Earth and arthritis cases—whereas Global Supervenience allows identical brains in distinct environments/communities to differ in wide content while preserving whole-world physical determination',
      'Because Global Supervenience allows two physically identical universes to have completely different mental thoughts',
      'Because Strong Local Supervenience rejects all physical laws inside human skulls',
      'Because Global Supervenience proves Descartes’s immaterial soul exists apart from physical universes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Earth-Oscar and Twin-Oscar match physically inside their skulls yet have distinct `water`/`twater` thoughts (refuting *local* brain supervenience), whereas copying the *entire physical universe* copies H2O/communities too—preserving *global* physicalism.',
    teachingTakeaway:
      'Copy just the *head* (local) -> wide content can differ (Twin Earth)! Copy the *entire physical universe* (global) -> wide content stays locked!',
    distractorAnalysis: {
      1: {
        trapName: 'Definition Reversal',
        whyTempting: 'Weak local supervenience *does* allow physically identical worlds to differ mentally.',
        refutation: '*Global* supervenience specifically forbids two whole physically indiscernible worlds from differing mentally!',
      },
      2: {
        trapName: 'Physics Denial Error',
        whyTempting: 'Strong local sounds narrow.',
        refutation: 'Strong local embraces physical brain laws—it simply omits *extrinsic* environment/social properties.',
      },
      3: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'Whole-world scope sounds grand.',
        refutation: 'Global supervenience is a *physicalist* dependence thesis rejecting immaterial Cartesian souls.',
      },
    },
  },
  {
    id: 'mind-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: SF.INTENTIONALITY,
    topic: 'Searle’s Reply to "The Systems Reply"',
    sourceAnchor: 'John Searle, "Minds, Brains, and Programs" (Behavioral and Brain Sciences, 1980)',
    stem: 'In the Chinese Room debate, what is the "Systems Reply," and how does John Searle famously counter it?',
    options: [
      'The Systems Reply says the *whole room* (person + rulebook + scratchpad) understands Chinese even if the man alone doesn’t; Searle counters by letting the man *memorize the entire rulebook and work outdoors*, yet he still understands zero Chinese',
      'The Systems Reply says the Chinese Room works only with silicon chips; Searle replies silicon is immune to intentionality',
      'The Systems Reply invokes Blockhead’s lookup tree; Searle concedes lookup trees are conscious',
      'The Systems Reply claims Searle inside the room already understands Chinese implicitly via Mentalese',
    ],
    correctIndex: 0,
    correctExplanation:
      'Searle’s "internalization" move absorbs the entire system inside one person’s skull (memorizing every rulebook table and running calculations mentally in an open field): now the whole system *is* the man, and he still understands zero Chinese.',
    teachingTakeaway:
      'Systems Reply: "The *whole room* understands!" -> Searle: "Let me memorize the rulebook and become the *entire room*—I still don’t know what any Chinese symbol means!"',
    distractorAnalysis: {
      1: {
        trapName: 'Robot/Brain-Simulator Mix-Up',
        whyTempting: 'Searle answers 6 standard replies in the 1980 paper.',
        refutation: 'Silicon hardware vs. neurons appears in the *Brain Simulator* / *Other Minds* replies; Systems Reply concerns *component vs. whole system*.',
      },
      2: {
        trapName: 'Blockhead Confusion',
        whyTempting: 'Both involve giant rulebooks/tables.',
        refutation: 'Searle *never* concedes lookup tables or symbol-shuffling understand meaning.',
      },
      3: {
        trapName: 'Mentalese Assumption Error',
        whyTempting: 'Mentalese is an inner symbol language.',
        refutation: 'Both Searle and Systems Reply agree the individual man inside does *not* understand Chinese.',
      },
    },
  },
  {
    id: 'mind-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: SF.INTENTIONALITY,
    topic: 'Millikan: Normal vs. Statistical Conditions',
    sourceAnchor: 'Ruth Garrett Millikan, Language, Thought, and Other Biological Categories (1984)',
    stem: 'How does Ruth Millikan define a "Normal" explanation in teleosemantics so it can account for misrepresentation even when malfunctioning occurs frequently?',
    options: [
      'Capital-"N" *Normal* conditions are the specific historical ecological conditions under which ancestral traits actually succeeded in performing their Proper Function—not what happens most often statistically today',
      'Normal conditions require 100% laboratory accuracy controlled by human engineers',
      'Normal conditions occur whenever an agent speaks English rather than Mentalese',
      'Normal conditions mean any causal relation holding purely synchronically in Swampman',
    ],
    correctIndex: 0,
    correctExplanation:
      'Millikan capitalizes *Normal* to mark historical-normative evolutionary conditions (how the mechanism *worked when it earned survival*), explaining why an impaired eye or misfiring predator detector in a modern lab still has its Proper Function.',
    teachingTakeaway:
      'Lowercase "normal" = statistical average; Millikan’s capital-"N" *Normal* = ancestral condition explaining *how* past success kept the trait selected.',
    distractorAnalysis: {
      1: {
        trapName: 'Artifact Design Trap',
        whyTempting: 'Engineers set specifications.',
        refutation: 'Millikan’s natural teleosemantics focuses on *unplanned Darwinian selection*, not human lab design.',
      },
      2: {
        trapName: 'Linguistic Narrowing Error',
        whyTempting: 'Millikan’s book covers language too.',
        refutation: 'Proper Functions and Normal explanations begin in pre-linguistic evolutionary biology.',
      },
      3: {
        trapName: 'Swampman Contradiction',
        whyTempting: 'Swampman tests teleosemantics.',
        refutation: 'Swampman *fails* Millikan’s historical Normal-condition requirement because he has zero evolutionary ancestors!',
      },
    },
  },
  {
    id: 'mind-q120',
    number: 120,
    tier: 'Intermediate',
    subfield: SF.EXTERNALISM,
    topic: 'Burge: "Sofa" & Non-Natural-Kind Externalism',
    sourceAnchor: 'Tyler Burge, "Individualism and the Mental" (1979) & "Intellectual Norms and Foundations of Mind" (1986)',
    stem: 'Why did Tyler Burge follow up his "arthritis" case with artifact and everyday examples like "sofa" or "brisket"?',
    options: [
      'To prove social externalism holds not just for exotic natural kinds (`H2O`) or technical medical diagnoses, but even for ordinary artifacts and everyday words where a speaker misunderstands or doubts standard communal norms',
      'To concede that Putnam’s natural-kind externalism fails completely for water and gold',
      'To argue furniture makers hold Cartesian incorrigible authority over physical matter',
      'To show animals lack non-linguistic perceptual constancies',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even someone holding eccentric doubts ("Are sofas really meant for sitting, or could sofas actually be religious statues?") still refers to *sofas* through social deference unless their communal norms shift—generalizing externalism across almost all shared concepts.',
    teachingTakeaway:
      'Burge’s "sofa" case proves externalism isn’t confined to chemistry (H2O) or medicine (arthritis)—even everyday social concepts are community-anchored.',
    distractorAnalysis: {
      1: {
        trapName: 'Putnam Rejection Myth',
        whyTempting: 'Burge modifies Putnam’s mechanism.',
        refutation: 'Burge *expands* externalism alongside Putnam’s natural-kind cases rather than rejecting H2O/XYZ.',
      },
      2: {
        trapName: 'Infallibility Inversion',
        whyTempting: 'Experts set communal norms.',
        refutation: 'Burge emphasizes experts can be fallible too—norms work socially without Cartesian infallibility.',
      },
      3: {
        trapName: 'Perceptual Denial Error',
        whyTempting: 'Contrasts social vs. perceptual.',
        refutation: 'Burge explicitly defends animal perceptual constancies in *Origins of Objectivity* (2010).',
      },
    },
  },
  {
    id: 'mind-q121',
    number: 121,
    tier: 'Intermediate',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Yablo’s "Sophie the Pigeon" Analogy',
    sourceAnchor: 'Stephen Yablo, "Mental Causation" (Philosophical Review, 1992)',
    stem: 'In Stephen Yablo’s "Sophie the Pigeon" example, why is the determinable property *red*—rather than the hyper-specific determinate *scarlet*—the proportionate cause of Sophie’s pecking?',
    options: [
      'Because Sophie was trained to peck at ANY red triangle: had the triangle been burgundy instead of scarlet, Sophie still would have pecked ("scarlet" adds excessive detail irrelevant to the effect, whereas "red" is enough and required)',
      'Because pigeons are physically incapable of seeing scarlet wavelengths',
      'Because scarlet properties violate physical causal closure by floating outside space',
      'Because determinate properties never exist in physical reality',
    ],
    correctIndex: 0,
    correctExplanation:
      'Yablo requires a cause to be *proportionate*: both sufficient and roughly required without superfluous detail. Since changing scarlet to crimson leaves pecking intact, *red* matches the exact grain of Sophie’s pecking disposition—modeling why mental properties beat hyper-specific neural microstates.',
    teachingTakeaway:
      'Proportionality = Goldilocks causal grain: not too broad (colored), not too narrow (exact scarlet)—*red* (or *pain*) matches what actually makes the difference!',
    distractorAnalysis: {
      1: {
        trapName: 'Vision Fabrication',
        whyTempting: 'Bird color vision differs from humans.',
        refutation: 'Yablo’s thought experiment stipulates Sophie sees scarlet cleanly—the argument is purely about *causal grain*.',
      },
      2: {
        trapName: 'Dualist Distortion',
        whyTempting: 'Exclusion debates touch dualism.',
        refutation: 'Scarlet is a wholly physical color shade, not a non-physical dualist entity.',
      },
      3: {
        trapName: 'Determinate Denial Error',
        whyTempting: 'Elevating determinables looks suspicious.',
        refutation: 'Yablo affirms scarlet triangles exist; his thesis concerns *causal proportionality* relative to a given effect.',
      },
    },
  },
  {
    id: 'mind-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Frankfurt: Willing vs. Unwilling Addict',
    sourceAnchor: 'Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (1971)',
    stem: 'Why does Harry Frankfurt judge that the "Willing Addict" acts freely (and has the will he wants), whereas the "Unwilling Addict" lacks freedom of the will even if both take the exact same drug identically?',
    options: [
      'Both are propelled irresistibly by a first-order craving, yet the Willing Addict reflectively *endorses* that craving via a second-order volition ("I want this desire to move me"), whereas the Unwilling Addict is alienated from his craving and fights against it',
      'The Willing Addict lacks any brain addiction physically, whereas the Unwilling Addict is forced by Black’s chip',
      'The Unwilling Addict is a mindless wanton with zero second-order volitions',
      'The Willing Addict possesses libertarian ability to abstain at any moment despite addiction',
    ],
    correctIndex: 0,
    correctExplanation:
      'Frankfurt decouples freedom of the will from counterfactual ability to resist: even if neither addict could physically overcome the chemical craving, the Willing Addict *identifies wholeheartedly* with his effective desire, whereas the Unwilling Addict’s second-order volition is defeated.',
    teachingTakeaway:
      'Unwilling Addict = defeated 2nd-order volition (unfree); Wanton = zero 2nd-order volitions; Willing Addict = endorsed 2nd-order volition aligned with craving!',
    distractorAnalysis: {
      1: {
        trapName: 'Symmetry Violation',
        whyTempting: 'Differences in behavior look obvious.',
        refutation: 'Frankfurt explicitly gives *both* addicts the exact same irresistible chemical craving to isolate *reflective endorsement*!',
      },
      2: {
        trapName: 'Wanton Confusion',
        whyTempting: 'Frankfurt contrasts three addicts in the paper.',
        refutation: 'The *Unwilling* Addict emphatically HAS a second-order volition (he wants *not* to be moved by craving!); the *Wanton* addict is the third case lacking one.',
      },
      3: {
        trapName: 'Libertarian Assumption Trap',
        whyTempting: 'Freedom usually sounds like ability to abstain.',
        refutation: 'Frankfurt is a compatibilist showing the Willing Addict is responsible/free *even though* his addiction is irresistible.',
      },
    },
  },
  {
    id: 'mind-q123',
    number: 123,
    tier: 'Intermediate',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Wittgensteinian Criteria vs. Inference to Best Explanation for Other Minds',
    sourceAnchor: 'Ludwig Wittgenstein, PI §§243–315; Bertrand Russell (1948); Alec Hyslop',
    stem: 'How does Wittgenstein’s criterial approach to other minds diverge sharply from Inference to the Best Explanation (IBE) defenses of other minds?',
    options: [
      'IBE treats other minds as *hidden unobservable theoretical entities* inferred as the best causal hypothesis explaining outward bodily data, whereas Wittgenstein argues expressive behaviors (groaning, wincing) are *grammatical public criteria* constitutively tied to our concept of pain—not neutral external symptoms',
      'IBE asserts nobody else has a mind, whereas Wittgenstein adopts Mill’s N=1 inductive analogy',
      'Wittgenstein reduces pain strictly to outward wincing behaviors without feeling, whereas IBE defends Cartesian dualism',
      'IBE rejects all empirical observation of human behavior, whereas Wittgenstein relies on fMRI brain scans',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both Mill’s analogy and Russell’s IBE accept the Cartesian framing of "outer neutral bodies vs. hidden inner minds inferred like invisible quarks"; Wittgenstein dismantles that framing by showing pain-expressions are internal *criteria* of pain-grammar, not mere empirical symptoms.',
    teachingTakeaway:
      'IBE says: "Minds are the best scientific hypothesis behind behavior." -> Wittgenstein says: "Grief in a face isn’t a hidden hypothesis behind neutral muscles—behavior is part of our public criterion!"',
    distractorAnalysis: {
      1: {
        trapName: 'Skepticism/Mill Inversion',
        whyTempting: 'Both answer skepticism.',
        refutation: 'IBE *affirms* other minds as the best hypothesis, and Wittgenstein emphatically *rejects* Mill’s N=1 analogy.',
      },
      2: {
        trapName: 'Behaviorism Misread',
        whyTempting: 'Criteria sound behaviorist.',
        refutation: 'A Wittgensteinian criterion is *defeasible* (actors can fake groans!) and rejects reducing felt pain to behavior.',
      },
      3: {
        trapName: 'Anachronistic Tech Error',
        whyTempting: 'Modern neuroscience uses fMRI.',
        refutation: 'Wittgenstein died in 1951 long before fMRI, and IBE relies heavily on observing complex verbal and physical behavior.',
      },
    },
  },

  // ADVANCED (Q124–Q137)
  {
    id: 'mind-q124',
    number: 124,
    tier: 'Advanced',
    subfield: SF.DUALISM,
    topic: 'Elisabeth’s 10 June 1643 Rejoinder on Scholastic "Heaviness"',
    sourceAnchor: 'Princess Elisabeth to Descartes, 10 June 1643 (AT III 684–685)',
    stem: 'Why did Princess Elisabeth reject Descartes’s comparison between mind-body union and the scholastic notion of "heaviness" (weight pulling stones downward without contact) in her letter of 10 June 1643?',
    options: [
      'She pointed out that Descartes himself had *refuted* occult scholastic "heavy qualities" in his own physics as an illegitimate projection of soul-like powers onto matter—so appealing back to a confused scholastic analogy could not make unextended-extended interaction intelligible',
      'She argued heavy rocks actually possess immaterial Cartesian souls pulling them toward Earth’s center',
      'She accepted occasionalism and urged Descartes to read Malebranche’s treatises',
      'She insisted Newtonian general relativity already explained pineal gland transmission',
    ],
    correctIndex: 0,
    correctExplanation:
      'Elisabeth caught Descartes using a philosophical double standard: Descartes spent his physics dismantling scholastic "real qualities" (like heaviness acting mysteriously), yet suddenly borrowed that very defective scholastic analogy to explain how a non-extended soul moves bodily spirits!',
    teachingTakeaway:
      'Elisabeth caught Descartes red-handed: "You yourself ridiculed ‘heaviness’ as occult physics—you can’t reuse a discredited ghost-analogy to explain mind-body causation!"',
    distractorAnalysis: {
      1: {
        trapName: 'Projection Misattribution',
        whyTempting: 'Descartes mentioned rocks and heaviness.',
        refutation: 'Elisabeth *criticized* treating rocks as animated, noting Descartes himself argued heaviness wasn’t a real soul-like quality.',
      },
      2: {
        trapName: 'Chronological Trap',
        whyTempting: 'Malebranche followed Descartes.',
        refutation: 'Malebranche was five years old in 1643!',
      },
      3: {
        trapName: 'Anachronistic Physics Error',
        whyTempting: 'Gravity connects to heaviness.',
        refutation: 'Neither Newton (1687) nor Einstein (1915) existed in 1643.',
      },
    },
  },
  {
    id: 'mind-q125',
    number: 125,
    tier: 'Advanced',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Wittgenstein §258: The Private Diary "S" Argument',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §258',
    stem: 'In §258 of *Philosophical Investigations*, why does Wittgenstein argue that writing "S" in a private diary whenever a wholly private sensation recurs fails to establish a genuine linguistic rule?',
    options: [
      'Because without an independent public check on memory and application, "whatever is going to seem right to me is right"—and that only means we cannot talk about "right" or rule-following at all',
      'Because paper diaries use physical ink rather than immaterial mental representations',
      'Because humans never remember sensations accurately across more than five seconds',
      'Because Wittgenstein accepts Fodor’s innate Mentalese symbols instead of spoken diaries',
    ],
    correctIndex: 0,
    correctExplanation:
      'Establishing a word’s meaning requires a criterion distinguishing *following the rule correctly* from *merely thinking one follows it*. In a purely private ostensive ritual devoid of public criteria, memory cannot verify itself non-circularly ("checking a newspaper copy against itself").',
    teachingTakeaway:
      '§258 core: A genuine word/rule needs a gap between "seems right to me" and "IS right"—and private sensation-pointing collapses that gap!',
    distractorAnalysis: {
      1: {
        trapName: 'Material Medium Confusion',
        whyTempting: 'Mentions diary.',
        refutation: 'Even a purely mental "sign S" without paper faces the exact same criterion-less memory-check collapse.',
      },
      2: {
        trapName: 'Empirical-Psychology Misread',
        whyTempting: 'Memory fallibility is mentioned.',
        refutation: 'Wittgenstein’s point is *conceptual/logical* (no *criterion* of correctness exists even if memory *happened* to agree), not mere bad memory statistics.',
      },
      3: {
        trapName: 'Fodorian Anachronism',
        whyTempting: 'Mentalese is an inner language.',
        refutation: 'Wittgenstein’s §258 argument is famously mobilized *against* inner-private representation theories like Fodor’s.',
      },
    },
  },
  {
    id: 'mind-q126',
    number: 126,
    tier: 'Advanced',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Kim’s Species-Specific Reduction Reply to Multiple Realizability',
    sourceAnchor: 'Jaegwon Kim, "Multiple Realization and the Metaphysics of Reduction" (1992)',
    stem: 'How does Jaegwon Kim turn Hilary Putnam’s Multiple Realizability argument back in favor of **local/species-specific** type reduction?',
    options: [
      'If human C-fibers (`P_h`) and octopus neural states (`P_o`) share ZERO unified physical causal profile, then general "pain" isn’t a genuine causal natural kind either—it is merely a disjunctive label (`P_h ∨ P_o`), while real causal science belongs to local species-specific identities (`Pain-in-humans = P_h`)',
      'By claiming octopuses actually possess mammalian C-fibers hidden inside their arms',
      'By arguing multiple realizability proves Cartesian substance dualism holds across all species',
      'By accepting Fodor’s claim that heterogeneous physical disjunctions form unified physical laws',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kim runs a sharp disjunctive-kind dilemma: by the Causal Inheritance Principle, any instance of pain gets its causal powers strictly from its local physical realizer (`P_h` or `P_o`). If `P_h` and `P_o` are causally heterogeneous, then "pain" splinters into locally reducible species-kinds.',
    teachingTakeaway:
      'Kim’s 1992 reversal: "Multiply realizable = causally heterogeneous -> NOT one unified scientific kind -> split into local reductions (`Human-Pain = P_h`)!"',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Denial Error',
        whyTempting: 'Challenges Putnam’s premise.',
        refutation: 'Kim grants empirically that human and octopod nervous systems differ completely.',
      },
      2: {
        trapName: 'Dualist Misattribution',
        whyTempting: 'Anti-reductionism sometimes helps dualists.',
        refutation: 'Kim argues precisely for *reductive physicalism* (local type identities), opposing dualism and non-reductive functionalism alike.',
      },
      3: {
        trapName: 'Fodorian Inversion',
        whyTempting: 'Fodor and Kim debate the exact same point.',
        refutation: 'Fodor *defends* special-science autonomy despite physical disjunctions; Kim argues physical heterogeneity *eliminates* general macro-kinds.',
      },
    },
  },
  {
    id: 'mind-q127',
    number: 127,
    tier: 'Advanced',
    subfield: SF.FUNCTIONALISM,
    topic: 'Putnam’s Critique of Machine Functionalism via Semantic Externalism',
    sourceAnchor: 'Hilary Putnam, Representation and Reality (1988), Ch. 1–3',
    stem: 'Besides his 1988 Triviality Theorem, how did Hilary Putnam’s own Twin-Earth externalism lead him to renounce his earlier computational functionalism in *Representation and Reality*?',
    options: [
      'Because computational functionalism defines propositional attitudes purely by *internal skull-bound causal/syntactic transitions*, whereas Twin Earth and interpretation holism prove intentional states ("believing water is wet") cannot be individuated solely by internal brain-computer roles',
      'Because Putnam became a Cartesian substance dualist rejecting all physical realization',
      'Because Putnam decided that physical computers cannot calculate arithmetic functions',
      'Because Putnam concluded Rylean logical behaviorism already solved intentionality',
    ],
    correctIndex: 0,
    correctExplanation:
      'Earth-Oscar and Twin-Oscar run identical internal software/computational tables inside their brains, yet believe completely different propositions (`H2O` vs. `XYZ`)—meaning no purely skull-internal computational functional state suffices to individuate beliefs!',
    teachingTakeaway:
      '1967 Putnam invented computational functionalism; 1975 Twin-Earth Putnam realized internal functionalism can’t capture externalist belief content; 1988 Putnam formally broke with computationalism!',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'Repudiating computationalism looks radical.',
        refutation: 'Putnam adopted *natural/pragmatic realism* (anti-reductionist naturalism), never Cartesian immaterial souls.',
      },
      2: {
        trapName: 'Arithmetic Absurdity',
        whyTempting: 'Putnam critiques computationalism.',
        refutation: 'Putnam was a world-class mathematical logician; he questioned modeling *semantic human thought* as pure internal computation, not arithmetic.',
      },
      3: {
        trapName: 'Behaviorist Return Myth',
        whyTempting: 'Putnam started his career critiquing Ryle.',
        refutation: 'Putnam never returned to logical behaviorism after his 1963 Super-Spartan refutation.',
      },
    },
  },
  {
    id: 'mind-q128',
    number: 128,
    tier: 'Advanced',
    subfield: SF.FUNCTIONALISM,
    topic: 'Epistemic vs. Pragmatic Action (Kirsh & Maglio in Extended Mind)',
    sourceAnchor: 'David Kirsh & Paul Maglio (1994); Clark & Chalmers (1998)',
    stem: 'Why do Andy Clark and David Chalmers cite David Kirsh and Paul Maglio’s *Tetris* rotation findings in opening "The Extended Mind"?',
    options: [
      'To show human problem-solvers physically rotate falling shapes on-screen—*epistemic actions* modifying the external environment directly to save internal neural calculation—showing cognition fluidly loops across brain, hand, and display',
      'To prove video games degrade biological memory traces inside the hippocampus',
      'To demonstrate that computers experience phenomenal redness while running *Tetris*',
      'To defend Adams & Aizawa’s strict skull-boundary Mark of the Cognitive',
    ],
    correctIndex: 0,
    correctExplanation:
      'Instead of rotating a *Tetris* block solely inside "mental imagery," expert players tap buttons to spin the block physically on screen roughly twice as fast as mental rotation—exhibiting *epistemic action* that scaffolds real-time cognitive computation through external displays.',
    teachingTakeaway:
      'Pragmatic action moves things to satisfy goals; *Epistemic action* (spinning *Tetris* tiles on screen or rearranging Scrabble letters) alters the world *to make thinking faster*!',
    distractorAnalysis: {
      1: {
        trapName: 'Pop-Science Myth',
        whyTempting: 'Games vs. memory is a media cliché.',
        refutation: 'Kirsh & Maglio highlight how *expert cognitive efficiency* uses physical rotation to outperform skull-only calculation.',
      },
      2: {
        trapName: 'Qualia Conflation',
        whyTempting: 'Both involve minds and screens.',
        refutation: 'Extended Mind addresses *cognitive computation/belief*, not whether *Tetris* software feels qualia.',
      },
      3: {
        trapName: 'Opponent Attribution Error',
        whyTempting: 'Adams & Aizawa respond to Clark/Chalmers.',
        refutation: 'Clark & Chalmers use *Tetris* specifically to *motivate* breaking skull boundaries against internalists like Adams & Aizawa.',
      },
    },
  },
  {
    id: 'mind-q129',
    number: 129,
    tier: 'Advanced',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Causal Drainage & Fundamental Physics Worries',
    sourceAnchor: 'Ned Block, "Do Causal Powers Drain Away?" (2003); Jaegwon Kim (2005)',
    stem: 'What hidden physical assumption must Jaegwon Kim rely on to block Ned Block’s "Causal Drainage" objection from wiping out *all* macro-causation across chemistry and biology?',
    options: [
      'That physics actually *bottoms out* at a fundamental microphysical particle/field level (preventing infinite descent into nothingness), AND that biological/chemical kinds—unlike qualia—can be saved via functional reduction to micro-bases',
      'That biological organs exert supernatural downward forces violating energy conservation',
      'That weak intra-world supervenience completely solves causal competition',
      'That chemistry and biology are wholly illusory folk-science myths slated for elimination',
    ],
    correctIndex: 0,
    correctExplanation:
      'If nature descends infinitely into smaller sub-sub-quarks without a rock-bottom layer, Kim’s Exclusion Principle drains *all* causation out of existence! Kim relies on physics terminating in fundamental entities and salvages special sciences via *functional reduction* (while leaving irreducible qualia excluded).',
    teachingTakeaway:
      'Block’s Drainage test forces Kim to assume (1) physics has a bottom floor AND (2) chemical/biological/cognitive properties reduce functionally to physical realizers.',
    distractorAnalysis: {
      1: {
        trapName: 'Emergentist Contradiction',
        whyTempting: 'Macro-powers fight exclusion.',
        refutation: 'Kim staunchly upholds physical causal closure and opposes irreducible downward powers.',
      },
      2: {
        trapName: 'Supervenience Error',
        whyTempting: 'Supervenience is Kim’s specialty.',
        refutation: 'Weak supervenience neither rescues physicalism nor halts causal drainage.',
      },
      3: {
        trapName: 'Eliminativist Misread',
        whyTempting: 'Exclusion sounds eliminative.',
        refutation: 'Kim defends *functional reduction* of chemistry/biology/cognition precisely to *avoid* eliminating them.',
      },
    },
  },
  {
    id: 'mind-q130',
    number: 130,
    tier: 'Advanced',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Davidson’s Supervenience Claim in "Mental Events"',
    sourceAnchor: 'Donald Davidson, "Mental Events" (1970)',
    stem: 'Why does Donald Davidson say in "Mental Events" that Anomalous Monism is *consistent with* supervenience even though it denies strict psychophysical laws?',
    options: [
      'Because denying *strict exceptionless laws* connecting holistic mental predicates to physical laws does not prevent mental predicates from covarying asymmetrically with physical events (two identical physical worlds must match mentally)',
      'Because Davidson defines supervenience as analytic synonymy between mental and physical terms',
      'Because supervenience only requires mental states to cause physical motion without physical causes',
      'Because Davidson actually asserts strict bridge laws link every mental event type to a physical type',
    ],
    correctIndex: 0,
    correctExplanation:
      'Davidson famously introduced the term "supervenience" into contemporary philosophy of mind in 1970: global/asymmetrical *dependence* (no mental difference without a physical difference) requires no finite, lawlike *reducibility* of holistic rationality predicates to physics.',
    teachingTakeaway:
      'Dependence (supervenience) ≠ Lawlike Reducibility! Davidson showed mental descriptions can depend wholly on physics while resisting strict finite bridge laws.',
    distractorAnalysis: {
      1: {
        trapName: 'Synonymy Confusion',
        whyTempting: 'Supervenience binds M to P.',
        refutation: 'Davidson strictly rejects conceptual or nomic reduction of mental predicates.',
      },
      2: {
        trapName: 'Supervenience Inversion',
        whyTempting: 'Covariation sounds symmetric.',
        refutation: 'Supervenience runs upward (`physical fixes mental`): mental difference requires physical difference, while multiple physical layouts can yield one mental type.',
      },
      3: {
        trapName: 'Anomalism Contradiction',
        whyTempting: 'Forgets the paper’s title.',
        refutation: 'Davidson’s Principle 3 (*Anomalism of the Mental*) flatly denies strict psychophysical bridge laws.',
      },
    },
  },
  {
    id: 'mind-q131',
    number: 131,
    tier: 'Advanced',
    subfield: SF.INTENTIONALITY,
    topic: 'Asymmetric Dependence vs. Synchronic Swampman',
    sourceAnchor: 'Jerry Fodor, A Theory of Content (1990), Ch. 4',
    stem: 'Unlike Millikan’s historical teleosemantics, why can Jerry Fodor’s Asymmetric Dependence theory allow lightning-created Swampman to hold determinate thoughts immediately?',
    options: [
      'Because Asymmetric Dependence depends strictly on *synchronic counterfactual nomic laws* holding right now between objects and Swampman’s brain tokens, requiring zero Darwinian ancestral history',
      'Because Fodor insists Swampman inherits Davidson’s childhood diary memories',
      'Because Fodor relies on evolutionary Proper Functions acquired before lightning struck',
      'Because Asymmetric Dependence asserts Swampman possesses an immaterial Cartesian soul',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because nomic counterfactual laws ("if horses were around right now, they’d trigger `HORSE`; cows trigger `HORSE` only asymmetrically dependent on the horse law") evaluate present counterfactual dispositions rather than ancestral history, Fodor’s semantics stays synchronic.',
    teachingTakeaway:
      'Teleosemantics (Millikan/Dretske) = *Historical* (Swampman fails at t=0); Asymmetric Dependence (Fodor) = *Synchronic Counterfactual* (Swampman can mean right away!).',
    distractorAnalysis: {
      1: {
        trapName: 'Memory Fabrication',
        whyTempting: 'Swampman copies Davidson’s brain.',
        refutation: 'Fodor argues Swampman has *thoughts about horses/water* via present counterfactuals, not genuine autobiographical memories of Davidson’s friends.',
      },
      2: {
        trapName: 'Teleosemantic Conflation',
        whyTempting: 'Both Fodor and Millikan solve error.',
        refutation: 'Fodor explicitly *rejects* evolutionary Proper Functions in *A Theory of Content*.',
      },
      3: {
        trapName: 'Dualist Non-Sequitur',
        whyTempting: 'Lightning creation sounds supernatural.',
        refutation: 'Fodor is a pure physicalist computationalist.',
      },
    },
  },
  {
    id: 'mind-q132',
    number: 132,
    tier: 'Advanced',
    subfield: SF.INTENTIONALITY,
    topic: 'PIP: Narrow Intentionality of Envatted Brains',
    sourceAnchor: 'Terence Horgan & John Tienson (2002); Uriah Kriegel (2013)',
    stem: 'What decisive thought experiment do Phenomenal Intentionality theorists (Horgan & Tienson, Kriegel) use against purely externalist tracking theories of intentionality?',
    options: [
      'An envatted Brain-in-a-Vat (BIV) or victim of a Cartesian Evil Demon shares our exact *phenomenal experience* and therefore seems intuitively to think genuine determinate thoughts ("there is a red apple before me")—even without external causal tracking history',
      'An envatted Brain-in-a-Vat feels zero sensory experiences because external objects are absent',
      'Only disembodied souls devoid of phenomenology possess genuine intentionality',
      'Envatted brains prove Putnam’s division of linguistic labor requires community botanists',
    ],
    correctIndex: 0,
    correctExplanation:
      'If an envatted brain wired symmetrically from inception experiences vivid red-cube phenomenology, PIP insists it clearly thinks about apples/cubes (albeit falsely!) thanks to its *phenomenal intentionality*—whereas pure externalist tracking accounts struggle to credit it with our ordinary contents.',
    teachingTakeaway:
      'BIV Intuition for PIP: Even if you were envatted from birth, your vivid conscious experiences would still be *about* apparent cubes and colors!',
    distractorAnalysis: {
      1: {
        trapName: 'Experiential Reversal',
        whyTempting: 'Externalists limit content.',
        refutation: 'By hypothesis, a Cartesian Demon / BIV replicates identical phenomenal experiences inside consciousness.',
      },
      2: {
        trapName: 'Anti-PIP Inversion',
        whyTempting: 'Separates qualia from intentionality.',
        refutation: 'PIP’s signature thesis is the exact opposite: *phenomenal consciousness* is the ground of original intentionality!',
      },
      3: {
        trapName: 'Social Externalism Confusion',
        whyTempting: 'Both discuss twin environments.',
        refutation: 'Putnam’s division of labor requires real public experts—which an isolated envatted vat lacks.',
      },
    },
  },
  {
    id: 'mind-q133',
    number: 133,
    tier: 'Advanced',
    subfield: SF.EXTERNALISM,
    topic: 'Putnam: Natural-Kind Indexicality',
    sourceAnchor: 'Hilary Putnam, "The Meaning of \'Meaning\'" (1975)',
    stem: 'Why does Hilary Putnam say natural-kind terms like "water" function somewhat like *indexicals* ("here," "now," "this")?',
    options: [
      'Because "water" contains an implicit indexical component ("whatever bears the same-liquid relation to *this local stuff around here*")—so its extension locks rigidly onto the actual world’s local chemical essence (`H2O` on Earth, `XYZ` on Twin Earth)',
      'Because natural-kind terms change their physical atomic number every time a new speaker says "here"',
      'Because indexicals like "I" and "water" cannot be understood without consulting community dictionaries',
      'Because Putnam believes water is merely a mental subjective experience rather than an external molecule',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam explains how "water" fixes its reference rigidly even before chemistry existed: Earth speakers ostended local samples ("same-liquid-as-*this*"), making "water" pick out `H2O` in every counterfactual world once anchored to Earth’s environment.',
    teachingTakeaway:
      'Implicit indexicality in "water": "whatever has the same hidden microstructure as *this* stuff in *our* lakes!" -> locks Earth to H2O and Twin Earth to XYZ.',
    distractorAnalysis: {
      1: {
        trapName: 'Relativistic Distortion',
        whyTempting: '"Indexical" shifts referent across speakers ("I" shifts).',
        refutation: 'Once anchored to a world/environment’s local samples, *water* becomes a **rigid designator** for `H2O` across counterfactual worlds, not shifting per speaker.',
      },
      2: {
        trapName: 'Burge Swap',
        whyTempting: 'Putnam also discusses linguistic division of labor.',
        refutation: 'Indexical reference-anchoring relies on physical *actual-world samples*, distinct from social dictionary norms.',
      },
      3: {
        trapName: 'Phenomenalism Error',
        whyTempting: 'Speakers initially know water by watery feel/look.',
        refutation: 'Putnam distinguishes superficial stereotype (clear, thirst-quenching) from true extension (`H2O`).',
      },
    },
  },
  {
    id: 'mind-q134',
    number: 134,
    tier: 'Advanced',
    subfield: SF.EXTERNALISM,
    topic: 'Davidson: First-Person Authority via Interpretation',
    sourceAnchor: 'Donald Davidson, "First Person Authority" (Dialectica, 1984)',
    stem: 'How does Donald Davidson explain why speakers have First-Person Authority over what they believe and mean *without* invoking a Cartesian "inner eye" or inner mental objects?',
    options: [
      'A third-person radical interpreter must assume the speaker knows what her own uttered sentences mean and hold true—because while an interpreter might misread a speaker’s words, the speaker cannot systematically misinterpret *herself* without destroying interpretability altogether',
      'Because speakers directly inspect Mentalese syntax trees with infallible inner perception',
      'Because speakers possess zero beliefs about the external physical world',
      'Because Twin Earth teleportation immediately alters self-knowledge whenever someone crosses oceans',
    ],
    correctIndex: 0,
    correctExplanation:
      'Davidson grounds the first-person/third-person epistemic asymmetry in radical interpretation rather than Cartesian theater: knowing you hold sentence S true *is* knowing your belief once S’s meaning is shared—you cannot ask "What do *my* own current words mean?" in a neutral non-presupposing way.',
    teachingTakeaway:
      'Davidson’s anti-Cartesian First-Person Authority: you don’t need an inner scanner to read your mind—an interpreter’s doubt can target *which* public concept your word expresses, whereas you hold S true directly.',
    distractorAnalysis: {
      1: {
        trapName: 'Fodorian Inner-Syntax Error',
        whyTempting: 'Explains self-knowledge internally.',
        refutation: 'Davidson explicitly rejects *both* Cartesian inner objects and Fodorian inner Mentalese boxes.',
      },
      2: {
        trapName: 'Internalist Solipsism Trap',
        whyTempting: 'Self-knowledge looks private.',
        refutation: 'Davidson holds external world triangulation and Charity are constitutive of having beliefs at all.',
      },
      3: {
        trapName: 'Boghossian Mix-Up',
        whyTempting: 'Teleportation hits slow-switching.',
        refutation: 'Ocean travel on Earth keeps H2O constant and doesn’t refute Davidsonian self-authority.',
      },
    },
  },
  {
    id: 'mind-q135',
    number: 135,
    tier: 'Advanced',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Locke: Day-Man vs. Night-Man (Two Persons in One Body)',
    sourceAnchor: 'John Locke, Essay Concerning Human Understanding (1694), II.xxvii.23',
    stem: 'What provocative conclusion does John Locke draw in his thought experiment of "Socrates Waking and Socrates Sleeping" (if two wholly disconnected streams of consciousness alternated in one biological body by day and night)?',
    options: [
      'One biological *man* (human animal) would house *two distinct persons*, so punishing the Day-Person for crimes committed purely by the disconnected Night-Person would be as unjust as punishing twins for each other’s deeds',
      'Because the physical body stays identical, Night-Socrates and Day-Socrates form one moral person automatically',
      'Neither consciousness counts as a person because biological animals cannot sleep',
      'Locke abandons forensic moral responsibility in favor of Eric Olson’s Animalism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Locke embraces the full forensic consequence of his consciousness criterion: just as the Prince’s soul/consciousness in the Cobbler’s body moves the *person* across bodies, two wholly non-communicating consciousnesses inside one body constitute *two distinct forensic persons*.',
    teachingTakeaway:
      'One body + two wholly isolated memory-streams (Day-person & Night-person) = ONE *man*, TWO forensic *persons* for Locke!',
    distractorAnalysis: {
      1: {
        trapName: 'Bodily-Criterion Projection',
        whyTempting: 'Legal practice generally uses one body = one person.',
        refutation: 'Locke notes human courts *must* punish the waking body due to lack of brain-reading, yet insists *divine/true* forensic justice tracks conscious memory!',
      },
      2: {
        trapName: 'Absurdity Distractor',
        whyTempting: 'Memory breaks during sleep.',
        refutation: 'Ordinary dreamless sleep is bridged by waking recall; Locke’s puzzle is *permanent mutual amnesia* between day and night streams.',
      },
      3: {
        trapName: 'Olson Anachronism',
        whyTempting: 'Animalism focuses on one organism.',
        refutation: 'Locke explicitly separates *person* from biological *man*, directly inspiring modern Neo-Lockeanism against Animalism.',
      },
    },
  },
  {
    id: 'mind-q136',
    number: 136,
    tier: 'Advanced',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Frankfurt Cases: Buffer & Blockage Replies',
    sourceAnchor: 'Alfred Mele & David Robb (1998); John Martin Fischer (2002)',
    stem: 'How do compatibilists like Alfred Mele and David Robb design "Blockage" or "Buffer" Frankfurt cases to defeat Widerker and Ginet’s libertarian Dilemma Defense?',
    options: [
      'By removing any deterministic prior sign: an internal automatic block/process guarantees Jones would choose A at t2 *if* his own autonomous indeterministic process hadn’t already preempted it—yielding no prior determinism AND no morally significant alternative',
      'By making Black’s chip shock Jones into choosing A against his conscious desires',
      'By conceding that moral responsibility requires libertarian indeterminism plus alternate possibilities',
      'By replacing Jones’s first-order desires with a wanton’s random impulses',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Mele & Robb’s Bob-and-process `x` case, a deterministic backup mechanism `x` runs parallel to Bob’s autonomous indeterministic deliberation and hits the target at t2 *unless* Bob’s own indeterministic choice reaches t2 first (which it does!). Thus determinism isn’t assumed, yet Bob couldn’t choose otherwise.',
    teachingTakeaway:
      'Mele & Robb’s preemptive parallel-track fix: eliminate Black’s "prior sign" completely so determinism isn’t begged, while still blocking alternatives!',
    distractorAnalysis: {
      1: {
        trapName: 'Coercion Misreading',
        whyTempting: 'Backup brain processes look controlling.',
        refutation: 'If the backup mechanism overrode Bob’s autonomous choice, Bob wouldn’t be responsible—the autonomous track must preempt the backup.',
      },
      2: {
        trapName: 'Libertarian Surrender Trap',
        whyTempting: 'Mentions indeterminism inside the case.',
        refutation: 'Compatibilists include indeterministic deliberation purely *dialectically* to show even under libertarian rules PAP fails!',
      },
      3: {
        trapName: 'Wanton Confusion',
        whyTempting: 'Both involve Harry Frankfurt.',
        refutation: 'Wantons address second-order volitions (1971), not preemption in PAP counterexamples (1969/1998).',
      },
    },
  },
  {
    id: 'mind-q137',
    number: 137,
    tier: 'Advanced',
    subfield: SF.INTENTIONALITY,
    topic: 'Brentano’s Later "Reism" Correction',
    sourceAnchor: 'Franz Brentano, Psychology from an Empirical Standpoint (1911 Appendix) & Sensory and Noetic Consciousness',
    stem: 'Why did the later Franz Brentano revise his famous 1874 phrase "intentional inexistence" under his doctrine of "Reism"?',
    options: [
      'To warn against misinterpreting "intentional inexistence" as a literal shadowy *inner mental object* residing inside the mind (like a ghostly unicorn inside a mental box), insisting only real concrete *thinkers* exist thinking in non-relational ways',
      'To abandon intentionality completely in favor of Rylean behavioral dispositions',
      'To endorse Meinong’s lush ontology of subsisting non-existent golden mountains',
      'To identify every intentional act with C-fiber firing via Smart’s topic-neutrality',
    ],
    correctIndex: 0,
    correctExplanation:
      'Students often misread "in-existence" as "non-existence" or as "tiny mental object living inside mind." Later Brentano embraced *reism* (only concrete real things exist): thinking of Pegasus involves a concrete thinker in an object-directed mode, *not* a shadowy internal Pegasus-entity!',
    teachingTakeaway:
      'Latin *in-existentia* meant "dwelling within" (scholastic *esse objectivum*), NOT "failing to exist"—and late Brentano dropped even inner objects for concrete thinkers (*reism*).',
    distractorAnalysis: {
      1: {
        trapName: 'Rylean Anachronism',
        whyTempting: 'Both reject ghostly inner objects.',
        refutation: 'Brentano remained a descriptive psychologist of real *mental acts*, opposing physicalist behaviorism.',
      },
      2: {
        trapName: 'Meinongian Reversal',
        whyTempting: 'Alexius Meinong was Brentano’s own student!',
        refutation: 'Brentano fiercely *rejected* Meinong’s "objects beyond Being and Non-Being," developing *reism* specifically against Meinongian inflation!',
      },
      3: {
        trapName: 'Identity Theory Anachronism',
        whyTempting: 'Reism affirms physical/concrete things.',
        refutation: 'Brentano wrote decades before Place/Smart and never reduced mental acts to C-fibers.',
      },
    },
  },

  // EXPERT (Q138–Q150)
  {
    id: 'mind-q138',
    number: 138,
    tier: 'Expert',
    subfield: SF.DUALISM,
    topic: 'Descartes’s Reply to Arnauld on "Complete Knowledge"',
    sourceAnchor: 'René Descartes, Fourth Replies (AT VII 220–229)',
    stem: 'When Antoine Arnauld pressed his right-triangle analogy (you can clearly conceive a right triangle without realizing the Pythagorean relation holds necessarily, so maybe you conceive your mind without realizing body belongs to its essence), how did Descartes answer in the *Fourth Replies*?',
    options: [
      'He distinguished an *incomplete abstraction* (merely ignoring an attribute like ignoring the hypotenuse property) from a *complete notion of a substance*—arguing he grasps mind positively as a complete *res cogitans* whose essence actively excludes extension, and vice versa',
      'He conceded mind and body are identical in essence, retreating to property dualism',
      'He argued triangles lack necessary geometrical properties altogether',
      'He appealed to Kripke’s rigid designation to prove water equals H2O a posteriori',
    ],
    correctIndex: 0,
    correctExplanation:
      'Descartes replied that one cannot clearly conceive a right triangle *denying* `a²+b²=c²` (one merely fails to attend to it—inadequate abstraction), whereas in Meditation VI one possesses complete positive notions of both substances capable of existing independently without one another.',
    teachingTakeaway:
      'Arnauld: "What if thinking excludes body only through *ignorance*?" -> Descartes: "No, I have *complete* positive notions of both res cogitans and res extensa—not mere partial ignorance!"',
    distractorAnalysis: {
      1: {
        trapName: 'Dualism Surrender',
        whyTempting: 'Arnauld’s objection is notoriously powerful.',
        refutation: 'Descartes vigorously defended substance dualism throughout the Replies.',
      },
      2: {
        trapName: 'Geometric Absurdity',
        whyTempting: 'Mentions triangles.',
        refutation: 'Descartes treats geometric truths as paradigmatic eternal necessary truths.',
      },
      3: {
        trapName: 'Kripke Anachronism',
        whyTempting: 'Modern modal semantics echoes Arnauld vs. Descartes.',
        refutation: 'Kripke wrote over 300 years after the 1641 Fourth Replies.',
      },
    },
  },
  {
    id: 'mind-q139',
    number: 139,
    tier: 'Expert',
    subfield: SF.BEHAVIORISM_IDENTITY,
    topic: 'Putnam’s X-Worlders Against Counterfactual Behaviorism',
    sourceAnchor: 'Hilary Putnam, "Brains and Behavior" (1963)',
    stem: 'Why did Hilary Putnam go beyond ordinary "Super-Spartans" to invent "X-worlders" (creatures anatomically lacking nerve pathways to motor wincing muscles altogether)?',
    options: [
      'Because a clever behaviorist could defend Super-Spartans via *unmanifested counterfactual dispositions* ("they *would* groan if unconditioned!"), whereas X-worlders lack any physiological route to pain-behavior even under truth-serum or torture—refuting counterfactual dispositionalism too',
      'Because X-worlders feel pain exclusively in Twin Earth XYZ lakes',
      'Because X-worlders lack any central sensory cortex whatsoever',
      'Because Putnam wanted to prove Cartesian pineal dualism holds on Planet X',
    ],
    correctIndex: 0,
    correctExplanation:
      'To block the behaviorist’s "unconditioned counterfactual disposition" dodge on Super-Spartans, Putnam removes even the counterfactual behavioral disposition by altering motor efferent wiring in X-worlders while preserving central pain-reception circuits.',
    teachingTakeaway:
      'Super-Spartans suppress wincing behaviorally (might still have *counterfactual* dispositions); X-worlders sever motor wiring completely—breaking even counterfactual behaviorism!',
    distractorAnalysis: {
      1: {
        trapName: 'Twin-Earth Blend',
        whyTempting: 'Both use fictional "X" worlds.',
        refutation: 'XYZ is Putnam (1975) semantics; X-worlders are Putnam (1963) anti-behaviorism.',
      },
      2: {
        trapName: 'Sensory-Elimination Error',
        whyTempting: 'Wiring is severed.',
        refutation: 'X-worlders keep full *sensory pain centers* intact—only the *efferent motor link* to behavioral groaning is altered!',
      },
      3: {
        trapName: 'Dualist Misread',
        whyTempting: 'Separates inner pain from outer body.',
        refutation: 'Putnam uses X-worlders to defend *physical/functional internal states*, not Cartesian souls.',
      },
    },
  },
  {
    id: 'mind-q140',
    number: 140,
    tier: 'Expert',
    subfield: SF.FUNCTIONALISM,
    topic: 'Block’s "Inverted Earth" vs. Externalist Representationalism',
    sourceAnchor: 'Ned Block, "Inverted Earth" (Philosophical Perspectives, 1990)',
    stem: 'What does Ned Block’s "Inverted Earth" thought experiment aim to prove against Pure Externalist Representationalism (such as Michael Tye or Fred Dretske)?',
    options: [
      'A traveler fitted with color-inverting contact lenses on Inverted Earth (where sky is yellow, ripe bananas are blue, and color words are swapped) preserves identical *internal neural qualia* while his *external representational content* eventually adapts to Inverted Earth—splitting phenomenal character from wide representational content',
      'That external semantic content never changes when humans travel across worlds',
      'That inverted lenses reverse gravitational acceleration on Inverted Earth',
      'That Twin Earth XYZ water turns blue under inverted lenses',
    ],
    correctIndex: 0,
    correctExplanation:
      'On Inverted Earth, wearing inverting goggles makes yellow skies look phenomenally blue to the traveler (matching his old sky-qualia!) while after years his functional/teleosemantic concepts track actual yellow Inverted-Earth skies: *same qualia, inverted wide representational content*—refuting pure externalist representationalism!',
    teachingTakeaway:
      'Inverted Spectrum: same functional/representational role, DIFFERENT qualia. Inverted Earth (Block 1990): DIFFERENT external representational content, SAME qualia!',
    distractorAnalysis: {
      1: {
        trapName: 'Externalism Inversion',
        whyTempting: 'Internalism holds fixed content.',
        refutation: 'Block *concedes* externalist content shifts over time on Inverted Earth—that shift is what separates it from unchanged qualia!',
      },
      2: {
        trapName: 'Physics Nonsense',
        whyTempting: 'None.',
        refutation: 'Inverted Earth swaps physical colors and color-vocabulary conventions, not gravity.',
      },
      3: {
        trapName: 'Putnam Twin-Earth Swap',
        whyTempting: 'Both feature mirror planets.',
        refutation: 'Putnam’s Twin Earth targets natural-kind *water* meaning; Block’s Inverted Earth targets *visual color qualia vs. representationalism*.',
      },
    },
  },
  {
    id: 'mind-q141',
    number: 141,
    tier: 'Expert',
    subfield: SF.FUNCTIONALISM,
    topic: 'Godfrey-Smith & Godfrey-Chalmers Computational Implementation',
    sourceAnchor: 'David Chalmers (1996); Gualtiero Piccinini (2015); Hilary Putnam (1988)',
    stem: 'Beyond David Chalmers’s Combinatorial-State Automata (CSA) counterfactual condition, what further constraint do mechanistic theorists (like Gualtiero Piccinini) argue computational physicalism needs to block trivial pancomputationalism?',
    options: [
      'Requiring physical systems to manipulate *medium-independent vehicles* according to *teleological/mechanistic computing functions* inside organized biological or engineered sub-mechanisms—so rainstorms or planetary orbits aren’t literally running computations',
      'Asserting every stone in nature literally runs Windows and Python simultaneously',
      'Replacing counterfactual conditionals with Malebranche’s occasionalism',
      'Restricting physical computation strictly to conscious human introspection',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Chalmers uses counterfactual CSA state-mappings (allowing any system with rich counterfactual causal structure—including weather—to count weakly as computing), Piccinini’s *mechanistic account* adds functional teleology and medium-independent vehicle manipulation to prevent planets and storms from counting as computers.',
    teachingTakeaway:
      'Counterfactual CSA blocks simple *walls* (Chalmers), while mechanistic vehicle-function constraints additionally block *hurricanes and planets* from computing (Piccinini)!',
    distractorAnalysis: {
      1: {
        trapName: 'Unlimited Pancomputationalism',
        whyTempting: 'Some physicists flirt with "universe is a computer."',
        refutation: 'Piccinini explicitly *rejects* unlimited pancomputationalism.',
      },
      2: {
        trapName: 'Theological Swap',
        whyTempting: 'Teleology sounds divine.',
        refutation: 'Piccinini’s mechanistic teleology is strictly Darwinian/engineering functionalism, not occasionalism.',
      },
      3: {
        trapName: 'Anti-AI Restriction',
        whyTempting: 'Resists trivial systems.',
        refutation: 'Mechanistic computation enthusiastically includes silicon laptops and digital AI without requiring consciousness.',
      },
    },
  },
  {
    id: 'mind-q142',
    number: 142,
    tier: 'Expert',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Kim’s Causal Inheritance Principle',
    sourceAnchor: 'Jaegwon Kim, Mind in a Physical World (1998), p. 54',
    stem: 'What does Jaegwon Kim’s "Causal Inheritance Principle" state regarding a higher-level realized property M and its physical realizer P?',
    options: [
      'If a higher-level functional property M is instantiated on an occasion by being realized by physical state P, the causal powers of this instance of M are *identical* with (or no greater than) the causal powers of its realizer P',
      'Higher-level property M always adds wholly new emergent downward causal forces absent from P',
      'Mental properties inherit causal powers strictly from divine pre-established harmony',
      'Biological evolution passes mental properties genetically from parents without physical neurons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kim argues an instance of "being painful" realized on this occasion by human C-fiber excitation cannot wield magical causal powers beyond C-fiber excitation’s own powers—which directly drives both his local-reduction argument (1992) and Causal Exclusion Argument (1998).',
    teachingTakeaway:
      'Causal Inheritance: an instance of realized property M gets 100% of its causal oomph from its realizer P—never adding extra independent powers!',
    distractorAnalysis: {
      1: {
        trapName: 'Strong Emergentism Inversion',
        whyTempting: 'Broad’s emergentism grants novel powers.',
        refutation: 'Kim’s Causal Inheritance Principle specifically *rules out* novel downward causal powers beyond the realizer P.',
      },
      2: {
        trapName: 'Leibnizian Intrusion',
        whyTempting: 'Mentions inheritance/harmony.',
        refutation: 'Kim’s principle is strictly physicalist metaphysics of realization.',
      },
      3: {
        trapName: 'Genetic Literalism Trap',
        whyTempting: 'The word "Inheritance" sounds biological.',
        refutation: 'Causal Inheritance means *synchronic micro-to-macro power derivation*, not DNA heredity.',
      },
    },
  },
  {
    id: 'mind-q143',
    number: 143,
    tier: 'Expert',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Melnyk’s Realization Physicalism vs. Hempel’s Dilemma',
    sourceAnchor: 'Andrew Melnyk, A Physicalist Manifesto (2003)',
    stem: 'How does Andrew Melnyk define "Physicalism" via *Realization Physicalism* to avoid Hempel’s Dilemma without relying purely on the *via negativa*?',
    options: [
      'By anchoring "physical" positively to *current physics plus future theories continuous with current non-mental physics*, asserting every contingent entity/token is either identical to or functionally realized by physical tokens—a bold, risky empirical hypothesis rather than an a priori certainty',
      'By declaring current physics 100% finished and immune to empirical falsification',
      'By conceding any future physics—even one positing immortal Cartesian souls—counts as physicalism',
      'By rejecting causal closure in favor of property dualism',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *A Physicalist Manifesto*, Melnyk accepts the "Current Physics" horn modestly: physicalism *is* a bold empirical bet tied to the kinds studied in today’s physical sciences (not guaranteed immune to future revision—and genuinely falsifiable if future physics discovers non-physically-realized minds!).',
    teachingTakeaway:
      'Montero = *via negativa* ("fundamentally non-mental"); Melnyk = brave empirical realization bet anchored to *current* physics’ core ontology (meaning real falsifiability!).',
    distractorAnalysis: {
      1: {
        trapName: 'Infallibilist Distortion',
        whyTempting: 'Anchors to current physics.',
        refutation: 'Melnyk explicitly frames physicalism as an *empirically revisable hypothesis*, not an infallible finished dogma.',
      },
      2: {
        trapName: 'Future-Physics Vacuity Error',
        whyTempting: 'That is Horn 2 of Hempel’s Dilemma.',
        refutation: 'Melnyk rejects Horn 2 precisely to prevent soul-physics from stealing the name "physicalism."',
      },
      3: {
        trapName: 'Dualist Flip',
        whyTempting: 'Hempel’s Dilemma worries physicalists.',
        refutation: 'Melnyk’s manifesto is one of the sharpest contemporary defenses of reductive/realization *physicalism*.',
      },
    },
  },
  {
    id: 'mind-q144',
    number: 144,
    tier: 'Expert',
    subfield: SF.INTENTIONALITY,
    topic: 'Fodor vs. Boghossian on Robustness of Asymmetric Dependence',
    sourceAnchor: 'Paul Boghossian (1991); Robert Cummins (1989); Jerry Fodor (1990)',
    stem: 'What fatal flaw do critics (Boghossian, Cummins, Baker) allege in Fodor’s counterfactual test for Asymmetric Dependence (`cow -> HORSE` depends on `horse -> HORSE`)?',
    options: [
      'In nearest counterfactual worlds where real horses never existed (or were wiped out), a cow on a dark night visually resembling the same physical horse-silhouette would *still* physically match the visual detector’s input geometry—meaning the cow-law does NOT cleanly vanish when the horse-law breaks',
      'Cows cannot be seen in dim twilight conditions due to physical optics',
      'Fodor’s theory requires evolutionary Darwinian selection over millions of years',
      'Fodor denies mental symbols possess any causal power inside the brain',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor replies to the horse-elimination counterfactual by insisting *in this actual learning history*, eliminating horses means no one formed the `HORSE` concept—yet critics point out appealing to past *learning history* sneaks diachronic history back into a supposedly purely *synchronic* nomic theory!',
    teachingTakeaway:
      'Boghossian’s sting on Fodor: "If a cow looks geometrically identical to a horse in fog, erasing real horses doesn’t erase that photon trigger—unless you sneak in past *learning history*!"',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Quibble',
        whyTempting: 'Mentions twilight.',
        refutation: 'Critics grant perceptual confusion occurs; they challenge whether Fodor’s *counterfactual conditional* handles it cleanly.',
      },
      2: {
        trapName: 'Millikan Swap',
        whyTempting: 'Critics push Fodor toward history.',
        refutation: 'Fodor explicitly *rejects* evolutionary history; the objection is that his synchronic fix secretly fails without learning history.',
      },
      3: {
        trapName: 'Epiphenomenalist Misread',
        whyTempting: 'Causal links are scrutinized.',
        refutation: 'Fodor is a staunch defender of causal Mentalese tokens inside computational psychology.',
      },
    },
  },
  {
    id: 'mind-q145',
    number: 145,
    tier: 'Expert',
    subfield: SF.INTENTIONALITY,
    topic: 'Kriegel on "Adverbial" & Intrinsic Phenomenal Intentionality',
    sourceAnchor: 'Uriah Kriegel, The Sources of Intentionality (2011) & Phenomenal Intentionality (2013)',
    stem: 'How does Uriah Kriegel unify Brentano’s non-relational intentionality with the Phenomenal Intentionality Program regarding thoughts about non-existent objects (like unicorns)?',
    options: [
      'By treating phenomenal intentionality as an *adverbial/monadic modification* of conscious experience ("experiencing unicorn-wise") whose fundamental directedness is wholly internal and phenomenal, even when no external unicorn exists to stand in an external tracking relation',
      'By reviving Alexius Meinong’s realm of subsisting non-existent physical unicorns',
      'By identifying thinking-about-unicorns strictly with Fodor’s causal covariation with dark-night horses',
      'By denying anyone can consciously entertain thoughts about fictional creatures',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kriegel combines Brentano, adverbialism, and PIP: fundamental phenomenal intentionality is non-relational ("thinking Pegasus-wise"), so non-existence poses zero relational puzzle, while *derivative* external tracking relations attach when real worldly objects exist.',
    teachingTakeaway:
      'Kriegel’s synthesis: Fundamental intentionality = intrinsic phenomenal mode ("experiencing unicorn-wise"), avoiding *both* Meinongian ghosts and pure external tracking failures!',
    distractorAnalysis: {
      1: {
        trapName: 'Meinongian Error',
        whyTempting: 'Unicorns raise non-existent object ontology.',
        refutation: 'Kriegel explicitly rejects Meinongian subsisting objects precisely via adverbialism.',
      },
      2: {
        trapName: 'Causal-Tracking Collapse',
        whyTempting: 'How do unicorn thoughts arise empirically?',
        refutation: 'Pure causal covariation *cannot* directly track causally inert unicorns—which is why PIP rejects pure causal reduction.',
      },
      3: {
        trapName: 'Absurd Elimination',
        whyTempting: 'Fictional objects are tricky.',
        refutation: 'Explaining fictional thought is literally one of PIP’s signature strengths.',
      },
    },
  },
  {
    id: 'mind-q146',
    number: 146,
    tier: 'Expert',
    subfield: SF.EXTERNALISM,
    topic: 'McKinsey vs. Burge: Natural-Kind vs. Social Externalism Vulnerability',
    sourceAnchor: 'Michael McKinsey (1991); Tyler Burge (1988); Jessica Brown (2004)',
    stem: 'Why do commentators like Jessica Brown and Sarah Sawyer point out that Burge’s *social* anti-individualism resists McKinsey’s "armchair proof of H2O" even more subtly than naive natural-kind externalism?',
    options: [
      'Because under Burge’s social externalism, an individual can possess the concept *water* through linguistic deference to community members *without personally having encountered H2O*, and at most requires an external world containing *either* H2O *or* deferential speakers (or even conceptually possible natural environments), weakening McKinsey’s crisp `I think water -> H2O exists` bridge',
      'Because Burge completely rejects semantic externalism for natural-kind terms like water',
      'Because social externalism relies strictly on Cartesian innate ideas planted by God',
      'Because community experts always verify water’s chemistry purely from the armchair',
    ],
    correctIndex: 0,
    correctExplanation:
      'McKinsey assumes armchair philosophy gives `Thinking water -> H2O actually exists nearby`. Yet if someone never touched H2O and picked up "water" only from mistaken myths or community experts (or if externalism only gives a disjunctive/sociolinguistic dependency), the tight armchair deduction of `H2O exists` blurs even before invoking Davies/Wright warrant-transmission limits.',
    teachingTakeaway:
      'Even before invoking transmission failure, McKinsey’s Premise 2 oversimplifies externalism: you can inherit "water" socially or think *phlogiston*-style empty kind concepts without personally touching H2O!',
    distractorAnalysis: {
      1: {
        trapName: 'Externalist Denial Trap',
        whyTempting: 'Burge differs from Putnam.',
        refutation: 'Burge enthusiastically endorses *both* physical-environment and social anti-individualism.',
      },
      2: {
        trapName: 'Cartesian Innatism Error',
        whyTempting: 'Armchair reflection recalls rationalism.',
        refutation: 'Burge grounds concept-individuation in public *social/physical environments*, the antithesis of Cartesian divine innatism.',
      },
      3: {
        trapName: 'Armchair-Chemistry Absurdity',
        whyTempting: 'Conflates conceptual deference with empirical science.',
        refutation: 'Experts discover `H2O` empirically via electrolysis and chemistry—never from the armchair.',
      },
    },
  },
  {
    id: 'mind-q147',
    number: 147,
    tier: 'Expert',
    subfield: SF.EXTERNALISM,
    topic: 'Davidson’s Triangulation vs. Kripke’s Rule-Following',
    sourceAnchor: 'Donald Davidson, "The Second Person" (1992); Saul Kripke (1982)',
    stem: 'How does Donald Davidson’s "Triangulation" parallel Saul Kripke’s analysis of Wittgenstein’s rule-following paradox regarding the concept of *error*?',
    options: [
      'Both argue an isolated solitary creature has only regular causal dispositions (which can never distinguish "following a rule/getting it right" from "making an error"), whereas introducing a *second interacting subject* triangulating on shared stimuli supplies the normative contrast between subjective response and objective truth',
      'Both defend Fodor’s innate solitary Mentalese syntax as immune to community triangulation',
      'Both conclude human beings never make mistakes about natural kinds like water',
      'Both reduce linguistic truth to Skinnerian private stimulus reinforcement',
    ],
    correctIndex: 0,
    correctExplanation:
      'Davidson explicitly cites Wittgenstein/Kripke in "The Second Person": without a second speaker checking shared responses to a shared object, a lone creature just reacts mechanically ("whatever feels right is right"); shared triangulation anchors the *objective standard* distinguishing true vs. false.',
    teachingTakeaway:
      'Lone brain = mere disposition (no objective error standard); Two brains triangulating on a shared stimulus = objective normative space of truth and error!',
    distractorAnalysis: {
      1: {
        trapName: 'Fodorian Inversion',
        whyTempting: 'Fodor attacks Kripke’s Wittgenstein.',
        refutation: 'Both Davidson and Kripkenstein *oppose* wholly solitary intrinsic rule-following.',
      },
      2: {
        trapName: 'Infallibility Misreading',
        whyTempting: 'Charity optimizes truth.',
        refutation: 'Triangulation makes *intelligible error* possible—not infallibility!',
      },
      3: {
        trapName: 'Skinnerian Reduction Trap',
        whyTempting: 'Triangulation uses stimulus reactions.',
        refutation: 'Neither Davidson nor Kripke reduces normative meaning to Skinnerian conditioning.',
      },
    },
  },
  {
    id: 'mind-q148',
    number: 148,
    tier: 'Expert',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Olson’s "Remnant Person" Problem for Animalism',
    sourceAnchor: 'Eric T. Olson, What Are We? (2007); Mark Johnston (2007)',
    stem: 'What sharp challenge does Mark Johnston’s "Remnant Person" objection press against Eric Olson’s biological Animalism?',
    options: [
      'If surgeons remove your living cerebrum and keep it conscious in a life-support vat (leaving a brainless vegetative body on the operating table), the conscious cerebrum in the vat appears to be a thinking *person* even though the *biological human animal* stayed behind on the table—creating a thinking non-animal!',
      'Human animals lack functioning livers after surgical brain transplants',
      'Parfit’s teletransporter destroys physical carbon atoms rather than transferring souls',
      'Every biological embryo immediately thinks adult propositional thoughts',
    ],
    correctIndex: 0,
    correctExplanation:
      'If Olson claims *we* are the biological organism (not the cerebrum), what is that conscious cerebrum thinking in the vat?! Either Olson denies a disembodied cerebrum is a full biological animal (making *a thinking thing that isn’t an animal!*—the exact "Too Many Thinkers" issue reversed!), or argues the vat-cerebrum *is* a radically pared-down mutilated organism.',
    teachingTakeaway:
      'Johnston’s Remnant-Person counter-punch to Olson: put a living cerebrum in a vat—if it thinks and isn’t the leftover body-animal, then *a thinking person ≠ the human animal*!',
    distractorAnalysis: {
      1: {
        trapName: 'Irrelevant Medical Detail',
        whyTempting: 'Organism biology matters in Animalism.',
        refutation: 'The philosophical puzzle hinges on *whether the conscious vat-cerebrum is a thinking person distinct from the animal*, not liver anatomy.',
      },
      2: {
        trapName: 'Teletransporter Swap',
        whyTempting: 'Both challenge Animalism.',
        refutation: 'Teletransporters destroy and rebuild; *Remnant Person* keeps the *actual living cerebrum* conscious in a vat.',
      },
      3: {
        trapName: 'Fetus Reversal',
        whyTempting: 'Olson uses the fetus argument *for* Animalism.',
        refutation: 'Johnston’s Remnant Person runs *against* Animalism using an adult conscious cerebrum.',
      },
    },
  },
  {
    id: 'mind-q149',
    number: 149,
    tier: 'Expert',
    subfield: SF.PERSONAL_IDENTITY,
    topic: 'Frankfurt’s Reply to Watson: "Satisfaction" & Wholeheartedness',
    sourceAnchor: 'Harry Frankfurt, "Identification and Wholeheartedness" (1987) & "The Faintest Passion" (1992)',
    stem: 'How did Harry Frankfurt later address Gary Watson’s infinite-regress challenge ("what gives a 2nd-order volition authority if you might be alienated from it too?") without collapsing into Watson’s Platonic valuational realism?',
    options: [
      'By replacing endless higher orders (3rd, 4th...) with *wholeheartedness* and *decisive satisfaction*—a structural state where an agent stops experiencing internal ambivalence and feels zero inclination to revise her endorsement',
      'By conceding that free agency requires an infinite chain of 3rd-, 4th-, and nth-order desires',
      'By replacing second-order volitions with Black’s neurosurgical control chip',
      'By identifying wholeheartedness with mindless first-order wanton impulses',
    ],
    correctIndex: 0,
    correctExplanation:
      'Frankfurt answered Watson’s regress not by stacking infinite desire levels nor by requiring objective moral values (a person can be wholehearted in non-moral loves or projects), but through *wholehearted decisive commitment* and absence of inner division (*satisfaction*).',
    teachingTakeaway:
      'How do you stop a desire-hierarchy regress (2nd -> 3rd -> 4th)? Frankfurt (1992): *Satisfaction / Wholeheartedness* (equilibrium without conflict—no higher police needed)!',
    distractorAnalysis: {
      1: {
        trapName: 'Regress Acceptance Error',
        whyTempting: 'Sounds like a consistent infinite-hierarchy position.',
        refutation: 'Finite human minds cannot entertain infinitely many explicit higher-order desires; Frankfurt explicitly stopped the regress via *satisfaction*.',
      },
      2: {
        trapName: '1969 Paper Mix-Up',
        whyTempting: 'Both are famous Frankfurt topics.',
        refutation: 'Black’s chip tests PAP (1969), not the regress of higher-order identification.',
      },
      3: {
        trapName: 'Wanton Collapse',
        whyTempting: 'Wantons also have zero internal conflict!',
        refutation: 'A wanton lacks higher-order care entirely; Frankfurt’s *satisfaction* occurs *within* reflective volitional care without division.',
      },
    },
  },
  {
    id: 'mind-q150',
    number: 150,
    tier: 'Expert',
    subfield: SF.MENTAL_CAUSATION,
    topic: 'Interventionism vs. Causal Production (Kim’s Reply to List-Menzies)',
    sourceAnchor: 'Jaegwon Kim (2009/2010); Christian List & Peter Menzies (2009); Ned Hall (2004)',
    stem: 'What underlying clash over the metaphysics of causation separates Jaegwon Kim’s Exclusion Argument from Christian List & Peter Menzies’s Interventionist defense of mental causation?',
    options: [
      'Kim relies on *productive / generative* causation ("biff" energy-momentum transfer at microphysical scales, where macro-proportionality looks merely explanatory), whereas List & Menzies treat *counterfactual difference-making* (Woodwardian interventionism) as genuine causation itself',
      'Kim rejects interventionism because physical causes violate conservation of energy',
      'List & Menzies endorse Cartesian immaterial souls injecting energy into synapses',
      'Kim accepts that macro-properties regularly outcompete micro-bases in causal production',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on Ned Hall’s "Two Concepts of Causation" (Production vs. Dependence), Kim maintains genuine causal *oomph* happens microphysically (reducing macro-proportionality to helpful epistemic *explanation*), whereas interventionists insist counterfactual difference-making IS causation.',
    teachingTakeaway:
      'Kim = *Production/Oomph* Causation (micro-physics pushes everything); List & Menzies = *Difference-Making/Interventionist* Causation (macro-mental beliefs win proportionality)!',
    distractorAnalysis: {
      1: {
        trapName: 'Closure Inversion',
        whyTempting: 'Conservation drives Kim.',
        refutation: 'Kim defends microphysical conservation rigorously—he rejects interventionism as capturing *metaphysical production*, not because physicalism breaks conservation.',
      },
      2: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'Both defend mental causation.',
        refutation: 'List & Menzies defend strictly *non-reductive physicalist* mental causation.',
      },
      3: {
        trapName: 'Kim Position Reversal',
        whyTempting: 'Yablo argues determinables win.',
        refutation: 'Kim explicitly *resists* Yablo and List-Menzies’s proportionality victory, sticking to microphysical reduction/exclusion.',
      },
    },
  },
];
