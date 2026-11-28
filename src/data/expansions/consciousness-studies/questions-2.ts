import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: "cons-q151",
    number: 151,
    tier: "Basic",
    subfield: SF.hardProblemModal,
    topic: "Nagel: Objective vs. Subjective Points of View",
    sourceAnchor: "Thomas Nagel, \"What Is It Like to Be a Bat?\" (1974)",
    stem: "According to Thomas Nagel, why does standard physical science move in the OPPOSITE direction from understanding subjective consciousness?",
    options: [
      "Because mathematics forbids writing equations about mammalian nervous systems",
      "Because physical science aims at increasing *objectivity*—stepping back from any particular sensory perspective toward a \"view from nowhere\"—whereas consciousness essentially *is* a subjective first-person point of view",
      "Because physics refuses to study any organism smaller than a whale",
      "Because physical scientists are banned from feeling emotions inside laboratories",
    ],
    correctIndex: 1,
    correctExplanation:
      "Nagel points out a structural tension in scientific reduction: physics reduces lightning or heat by stripping away how they look or feel to a specific observer. Trying to apply that same method to *the subjective point of view itself* leaves out the very phenomenon to be explained.",
    teachingTakeaway:
      "Physical reduction strips away perspective; consciousness *is* perspective—that is why standard objectivity leaves experience behind.",
    distractorAnalysis: {
      0: {
        trapName: "Computational Myth",
        whyTempting: "None.",
        refutation: "Computational neuroscience writes sophisticated differential equations for mammalian neurons daily.",
      },
      2: {
        trapName: "Scale Strawman",
        whyTempting: "None.",
        refutation: "Physics routinely models subatomic particles, far smaller than bats or whales.",
      },
      3: {
        trapName: "Psychological Caricature",
        whyTempting: "Confuses epistemic objectivity with personal coldness.",
        refutation: "Nagel’s point is conceptual/methodological about *perspectival vs. non-perspectival descriptions*, not scientists’ personal feelings.",
      },
    },
  },
  {
    id: "cons-q152",
    number: 152,
    tier: "Basic",
    subfield: SF.hardProblemModal,
    topic: "Philosophical vs. Hollywood/Clinical Zombies",
    sourceAnchor: "David Chalmers, The Conscious Mind (1996), Ch. 3",
    stem: "How does a \"philosophical zombie\" differ from a Hollywood movie zombie or a clinical sleepwalker?",
    options: [
      "A philosophical zombie has two separate biological hearts",
      "A philosophical zombie exists only in the southern hemisphere",
      "A philosophical zombie moves clumsily and groans, whereas a movie zombie is eloquent",
      "A philosophical zombie is molecule-for-molecule and behaviorally indistinguishable from a normal awake human—passing every neurological and conversational test—yet lacks all subjective inner feel (\"all dark inside\")",
    ],
    correctIndex: 3,
    correctExplanation:
      "Philosophical zombies are *not* shambling brain-eaters or unconscious sleepwalkers showing behavioral deficits. By stipulation, they are complete physical and functional duplicates of normal humans—conversing intelligently about art and insisting they feel pain—while completely lacking conscious experience.",
    teachingTakeaway:
      "If a creature behaves clumsily or fails tests, it isn’t a philosophical zombie—philosophical zombies must be *physically and behaviorally identical* to conscious humans.",
    distractorAnalysis: {
      0: {
        trapName: "Anatomy Distractor",
        whyTempting: "None.",
        refutation: "By definition, a philosophical zombie is microphysically identical to a human.",
      },
      1: {
        trapName: "Geographic Nonsense",
        whyTempting: "None.",
        refutation: "Zombies are *modal* thought experiments about alternative possible worlds, not geographic curiosities.",
      },
      2: {
        trapName: "Pop-Culture Reversal",
        whyTempting: "Movie zombies groan and stumble.",
        refutation: "The philosophical thought experiment strips away *all* behavioral clues so only subjective consciousness differs.",
      },
    },
  },
  {
    id: "cons-q153",
    number: 153,
    tier: "Basic",
    subfield: SF.hardProblemModal,
    topic: "Physical Causal Closure",
    sourceAnchor: "Jaegwon Kim, Mind in a Physical World (1998); David Papineau (2001)",
    stem: "What does the Principle of the \"Causal Closure of the Physical\" assert in philosophy of mind?",
    options: [
      "Every physical event that has a sufficient cause at time `t` has a *sufficient purely physical cause* at time `t`—leaving no room for non-physical souls to inject extra physical force",
      "Only quantum physicists are allowed to debate consciousness",
      "Physical brains stop growing after age five",
      "Physical bodies cannot move once enclosed inside dark rooms",
    ],
    correctIndex: 0,
    correctExplanation:
      "Physical causal closure is the empirical-metaphysical principle (backed by conservation laws and modern neurophysiology) that tracing the causes of any muscle twitch or neuron spike never requires leaving the domain of physical forces and particles. This places Cartesian interactionist dualists in a bind: either deny causal closure or make non-physical mind causally redundant/epiphenomenal.",
    teachingTakeaway:
      "Causal Closure: physical effects have sufficient physical causes—forcing dualists to choose between *overdetermination*, *violating physics*, or *epiphenomenalism*.",
    distractorAnalysis: {
      1: {
        trapName: "Disciplinary Gatekeeping Trap",
        whyTempting: "None.",
        refutation: "Philosophers, biologists, and cognitive scientists all debate causal closure.",
      },
      2: {
        trapName: "Developmental Biology Myth",
        whyTempting: "None.",
        refutation: "Brain plasticity and synaptic remodeling continue throughout life.",
      },
      3: {
        trapName: "Literal Enclosure Pun",
        whyTempting: "Uses \"closure\" and \"rooms.\"",
        refutation: "In metaphysics, \"closure\" means causal *self-sufficiency* of the physical domain.",
      },
    },
  },
  {
    id: "cons-q154",
    number: 154,
    tier: "Basic",
    subfield: SF.maryPhysicalism,
    topic: "Jackson: Fred and the Extra Color",
    sourceAnchor: "Frank Jackson, \"Epiphenomenal Qualia\" (1982)",
    stem: "Alongside Mary’s Room, Frank Jackson introduced \"Fred,\" a man with unusual retinal cones who effortlessly sorts what look to us like identical red tomatoes into two strikingly distinct color categories (Red-1 and Red-2). What is Fred meant to show?",
    options: [
      "That Fred cannot distinguish apples from bicycles",
      "That physical science can already reconstruct alien color qualia purely from retinal wavelengths",
      "Even if physiologists completely map Fred’s extra cone types and optic nerve wiring, we *still* do not know what his extra color *looks/feels like* to Fred—revealing a gap beyond complete physical knowledge",
      "That tomatoes are actually genetically purple",
    ],
    correctIndex: 2,
    correctExplanation:
      "Jackson actually opens \"Epiphenomenal Qualia\" (1982) with Fred before turning to Mary! Even after neuroscientists inspect every photon, cone pigment, and brain synapse in Fred, we ordinary trichromats still have no idea *what it is like* to see Fred’s extra primary color—underscoring the same non-deducibility point later sharpened by Mary’s Room.",
    teachingTakeaway:
      "Fred (the super-color perceiver) is Jackson’s companion thought experiment to Mary: knowing *all* of Fred’s neurology still leaves out what his extra color feels like.",
    distractorAnalysis: {
      0: {
        trapName: "Agnosia Distractor",
        whyTempting: "None.",
        refutation: "Fred has *superior* visual discrimination (hyper-color vision), not agnosia.",
      },
      1: {
        trapName: "Physicalist Reversal",
        whyTempting: "That is the physicalist thesis Jackson attacks.",
        refutation: "Jackson argues specifically that optical and neural facts leave out the subjective quality of Fred’s experience.",
      },
      3: {
        trapName: "Botanical Nonsense",
        whyTempting: "None.",
        refutation: "Fred sorts tomatoes reliably by fine spectral differences invisible to standard trichromats.",
      },
    },
  },
  {
    id: "cons-q155",
    number: 155,
    tier: "Basic",
    subfield: SF.maryPhysicalism,
    topic: "Representationalism’s Reply to Mary (1998–2003)",
    sourceAnchor: "Frank Jackson, \"Mind and Illusion\" (2003); Michael Tye (1995)",
    stem: "When Frank Jackson later abandoned dualism and adopted *Representationalism*, why did he conclude Mary does NOT learn a new non-physical fact after all?",
    options: [
      "Because Jackson decided red light carries supernatural spiritual energy",
      "Because Jackson accepted Cartesian substance dualism instead",
      "Because sensory experience does not contain intrinsic non-physical mental paint (\"qualia\"); seeing red is simply *representing* an ordinary physical property of external tomatoes in a distinct sensory format",
      "Because Mary turns out to have been unconscious during her entire life",
    ],
    correctIndex: 2,
    correctExplanation:
      "In his famous reversal (\"Postscript on Qualia\" / \"Mind and Illusion\"), Jackson concluded that sensory experience is *transparently representational*: it presents worldly physical properties (surface color) in a non-verbal, causally rich sensory mode. There is no special inner non-physical \"redness quale\" left over outside physical representation.",
    teachingTakeaway:
      "Representationalism persuaded the later Jackson that Mary’s new state is a *new sensory way of representing ordinary physical properties*, not a new non-physical property.",
    distractorAnalysis: {
      0: {
        trapName: "Vitalist Distractor",
        whyTempting: "None.",
        refutation: "Later Jackson became a strict *physicalist*.",
      },
      1: {
        trapName: "Opposite Direction Error",
        whyTempting: "Epiphenomenalism and substance dualism are both dualist.",
        refutation: "Jackson moved *away* from dualism toward physicalism, not deeper into substance dualism.",
      },
      3: {
        trapName: "Zombie Shift Trap",
        whyTempting: "None.",
        refutation: "Jackson never claimed Mary was unconscious; he changed his account of *what consciousness consists in*.",
      },
    },
  },
  {
    id: "cons-q156",
    number: 156,
    tier: "Basic",
    subfield: SF.accessOverflow,
    topic: "Block: P-Consciousness vs. Self-Consciousness vs. Monitoring",
    sourceAnchor: "Ned Block, \"On a Confusion About a Function of Consciousness\" (1995)",
    stem: "In his landmark 1995 paper, Ned Block distinguishes Phenomenal (P) and Access (A) consciousness from TWO further notions often tangled up with them. What are they?",
    options: [
      "*Monitoring-consciousness* (higher-order awareness of one’s own internal states) and *Self-consciousness* (possessing a concept of oneself as an enduring \"I\")",
      "Linguistic grammar consciousness and arithmetic consciousness",
      "Sympathetic nervous consciousness and digestive consciousness",
      "Cellular consciousness and cosmic consciousness",
    ],
    correctIndex: 0,
    correctExplanation:
      "Block warns that \"consciousness\" is a mongrel concept conflating four distinct notions: P-consciousness (experience/what-it’s-like), A-consciousness (availability for reasoning/report), Monitoring-consciousness (reflecting on internal states), and Self-consciousness (self-concept). Confusing these causes researchers to mistakenly credit A- or monitoring-functions to raw P-consciousness.",
    teachingTakeaway:
      "Block’s fourfold mongrel warning: P-consciousness ≠ A-consciousness ≠ Monitoring-consciousness ≠ Self-consciousness.",
    distractorAnalysis: {
      1: {
        trapName: "Academic Skill Trap",
        whyTempting: "None.",
        refutation: "Grammar and arithmetic are domain skills, not Block’s conceptual taxonomy.",
      },
      2: {
        trapName: "Autonomic Physiology Trap",
        whyTempting: "None.",
        refutation: "Digestive/autonomic reflexes are typically unconscious physiological processes.",
      },
      3: {
        trapName: "Panpsychist Speculation",
        whyTempting: "None.",
        refutation: "Block analyzes standard cognitive-science distinctions, not cellular/cosmic panpsychism.",
      },
    },
  },
  {
    id: "cons-q157",
    number: 157,
    tier: "Basic",
    subfield: SF.accessOverflow,
    topic: "Iconic Memory vs. Visual Working Memory Capacity",
    sourceAnchor: "George Sperling (1960); Nelson Cowan (2001)",
    stem: "Why is the numerical gap between *iconic sensory persistence* (~9–12+ items decaying within ~300 ms) and *visual working memory* (~3–4 items) central to the Access vs. Phenomenal Overflow debate?",
    options: [
      "Because working memory holds 1,000 letters effortlessly",
      "Because iconic memory lasts for forty years without decay",
      "Because humans have 12 separate eyeballs",
      "Because if the entire 12-item iconic store is phenomenally experienced before ~8 items vanish outside the 4-item working-memory bottleneck, then Phenomenal experience has greater capacity than Access",
    ],
    correctIndex: 3,
    correctExplanation:
      "Cowan and Luck/Vogel established a tight ~3–4-item capacity bottleneck for visual working memory (A-consciousness). Because Sperling’s post-cue rescues any row from a 12-item iconic trace (~300 ms), Block argues P-consciousness spans the rich iconic array while A-consciousness can only hold ~4 items.",
    teachingTakeaway:
      "12-item iconic capacity vs. 4-item working-memory bottleneck = the quantitative engine behind Block’s Overflow hypothesis.",
    distractorAnalysis: {
      0: {
        trapName: "Inflated Capacity Error",
        whyTempting: "None.",
        refutation: "Visual working memory is famously limited to ~3–4 bound objects.",
      },
      1: {
        trapName: "Long-Term Memory Confusion",
        whyTempting: "Autobiographical memory lasts decades.",
        refutation: "Iconic sensory memory fades within roughly 250–500 milliseconds unless attended.",
      },
      2: {
        trapName: "Anatomical Nonsense",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
    },
  },
  {
    id: "cons-q158",
    number: 158,
    tier: "Basic",
    subfield: SF.accessOverflow,
    topic: "Aphantasia: Dissociating Voluntary Imagery & Visual Perception",
    sourceAnchor: "Adam Zeman et al., \"Lives Without Imagery: Congenital Aphantasia\" (2015)",
    stem: "What cognitive variation is termed \"aphantasia,\" and what does it reveal about conscious architecture?",
    options: [
      "Complete retinal blindness from birth combined with vivid visual hallucinations",
      "The inability to voluntarily conjure conscious visual mental imagery (\"the mind’s eye is dark\") despite completely intact daytime visual perception, reading, and conceptual reasoning",
      "An inability to recognize spoken nouns",
      "Loss of equilibrium caused by inner-ear fluid damage",
    ],
    correctIndex: 1,
    correctExplanation:
      "Coined by neurologist Adam Zeman (2015), aphantasia describes healthy individuals who see the world normally with eyes open yet experience zero voluntary pictorial imagery when asked to \"picture a red apple\" with eyes closed—showing that voluntary top-down visual *imagery* can dissociate cleanly from bottom-up visual *perception* and semantic memory.",
    teachingTakeaway:
      "Aphantasia proves you can have full daytime visual consciousness and intact factual knowledge of apples while having zero voluntary \"mind’s-eye\" pictures.",
    distractorAnalysis: {
      0: {
        trapName: "Blindness Confound",
        whyTempting: "Visual imagery lacks pictures.",
        refutation: "Aphantasics have normal eyesight and full conscious visual perception when looking at real objects.",
      },
      2: {
        trapName: "Aphasia Confusion",
        whyTempting: "\"Aphantasia\" sounds almost identical to \"aphasia\" (language loss).",
        refutation: "Aphasia is language impairment; a*phantasia* comes from Greek *phantasia* (mental image/imagination).",
      },
      3: {
        trapName: "Vestibular Distractor",
        whyTempting: "None.",
        refutation: "Inner-ear balance has nothing to do with mental imagery.",
      },
    },
  },
  {
    id: "cons-q159",
    number: 159,
    tier: "Basic",
    subfield: SF.representationalHot,
    topic: "Phenomenal Externalism vs. Internalism",
    sourceAnchor: "Fred Dretske (1995); Michael Tye (2000); Ned Block (1990)",
    stem: "What is the core disagreement between \"Phenomenal Internalism\" and \"Phenomenal Externalism\" regarding what determines what an experience feels like?",
    options: [
      "Internalism denies consciousness exists inside skulls, while Externalism locates it on external trees literally",
      "Internalism covers only auditory experiences while Externalism covers only taste",
      "Externalism requires subjects to live outdoors without roofs",
      "Internalism says phenomenal character supervenes solely on what happens *inside the subject’s brain/body* (head/intrinsic states); Externalism says phenomenal character depends constitutively on *environmental relations* (what external properties the brain state evolved or is causally hooked up to represent)",
    ],
    correctIndex: 3,
    correctExplanation:
      "Following Putnam’s slogan \"meanings just ain’t in the head,\" Strong Representationalists like Dretske and Tye became *Phenomenal Externalists*: if qualia *are* intentional contents, and contents depend on external causal/evolutionary tracking, then *\"qualia ain’t in the head either.\"* Internalists (Block, Chalmers, Kriegel) insist an atom-for-atom brain-in-a-vat duplicate must share identical phenomenology.",
    teachingTakeaway:
      "Phenomenal Internalism = atom-for-atom brain twins MUST feel the same; Phenomenal Externalism = what your brain tracks in the world helps fix what it feels like.",
    distractorAnalysis: {
      0: {
        trapName: "Literal Spatial Location Trap",
        whyTempting: "Externalists say qualia aren’t wholly determined inside the head.",
        refutation: "Externalism is a claim about *constitutive supervenience relations* (brain + world tracking), not claiming pains sit inside wooden tree trunks.",
      },
      1: {
        trapName: "Modality Split Trap",
        whyTempting: "None.",
        refutation: "Both apply across all sensory modalities (vision, pain, sound, smell).",
      },
      2: {
        trapName: "Literal Lifestyle Nonsense",
        whyTempting: "None.",
        refutation: "\"External\" means outside the boundary of the brain/skin philosophically.",
      },
    },
  },
  {
    id: "cons-q160",
    number: 160,
    tier: "Basic",
    subfield: SF.representationalHot,
    topic: "Armstrong’s Long-Distance Truck Driver",
    sourceAnchor: "David Armstrong, A Materialist Theory of the Mind (1968) / \"The Nature of Mind\" (1980)",
    stem: "Why did David Armstrong introduce the famous example of a \"long-distance truck driver\" who suddenly \"comes to\" after driving twenty miles safely without remembering seeing the road?",
    options: [
      "To argue that steering wheels possess panpsychic awareness",
      "To show that human vision stops working at highway speeds",
      "To illustrate the difference between *first-order sensory perception* (the driver clearly saw lanes, curves, and brake lights well enough to steer safely!) and *higher-order introspective awareness / Inner Sense* (which temporarily lapsed, leaving those driving perceptions *unconscious* in the higher-order sense)",
      "To prove truck drivers have no brains",
    ],
    correctIndex: 2,
    correctExplanation:
      "Armstrong’s driver navigated traffic safely for 20 minutes—so he wasn’t blind! Yet he has no awareness *of* seeing the road because his mind wandered and his \"inner scanner\" (higher-order perception) wasn’t monitoring his visual states. Armstrong used this intuitive everyday phenomenon (\"highway hypnosis\") to motivate Higher-Order Perception (HOP) theory.",
    teachingTakeaway:
      "Armstrong’s Truck Driver = steering safely proves *first-order perception* occurred; spacing out proves *higher-order monitoring* was offline.",
    distractorAnalysis: {
      0: {
        trapName: "Panpsychism Caricature",
        whyTempting: "None.",
        refutation: "Armstrong was a pioneering Australian *materialist* functionalist.",
      },
      1: {
        trapName: "Sensory Failure Inversion",
        whyTempting: "None.",
        refutation: "Safe steering proves visual perception worked accurately throughout the 20 miles.",
      },
      3: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
    },
  },
  {
    id: "cons-q161",
    number: 161,
    tier: "Basic",
    subfield: SF.neuroScientific,
    topic: "Content-Specific NCC vs. Enabling Background Conditions",
    sourceAnchor: "Christof Koch, The Quest for Consciousness (2004); Chalmers (2000)",
    stem: "In neuroscientific searches for the Neural Correlates of Consciousness (NCC), why is an *adequate oxygen supply* or *heart pumping* excluded as an NCC, even though cutting off oxygen causes immediate unconsciousness?",
    options: [
      "Because neuroscientists refuse to measure blood flow",
      "Because oxygen supply and brainstem arousal are non-specific *background enabling conditions* required to keep the whole machine running—just like plugging a TV into the wall—whereas an NCC must specifically track *particular conscious contents* (like seeing a face vs. a house)",
      "Because heartbeats occur only while people are fast asleep",
      "Because human brains do not consume oxygen at all",
    ],
    correctIndex: 1,
    correctExplanation:
      "Following Koch and Chalmers, researchers separate *full NCC* (brain mechanisms supporting overall conscious states) and *content-specific NCC* (minimal mechanisms sufficient for *seeing red* rather than *seeing green*) from mere *background enabling conditions* (blood pressure, glucose, brainstem reticular arousal). A wall socket lets a TV turn on, yet doesn’t encode what show is playing.",
    teachingTakeaway:
      "Enabling condition = wall outlet (keeps the TV alive); Content-specific NCC = circuits whose firing determines *which movie* appears in consciousness.",
    distractorAnalysis: {
      0: {
        trapName: "fMRI Denial Trap",
        whyTempting: "None.",
        refutation: "fMRI literally relies on blood-oxygenation signals as an indirect readout of neural firing.",
      },
      2: {
        trapName: "Physiological Falsehood",
        whyTempting: "None.",
        refutation: "The heart pumps continuously during waking and sleep.",
      },
      3: {
        trapName: "Metabolic Falsehood",
        whyTempting: "None.",
        refutation: "The human brain consumes ~20% of resting oxygen despite weighing ~2% of body mass.",
      },
    },
  },
  {
    id: "cons-q162",
    number: 162,
    tier: "Basic",
    subfield: SF.neuroScientific,
    topic: "Clinical Disorders: Vegetative State vs. MCS vs. Locked-In",
    sourceAnchor: "Giacino et al. (2002); Laureys & Schiff (2012)",
    stem: "Which clinical condition involves *completely intact wakeful consciousness and normal intellect* trapped inside a nearly totally paralyzed body (often caused by a ventral pontine stroke)?",
    options: [
      "Locked-In Syndrome",
      "General Propofol Anesthesia",
      "Brain Death",
      "Vegetative State (Unresponsive Wakefulness Syndrome)",
    ],
    correctIndex: 0,
    correctExplanation:
      "In classical Locked-In Syndrome, a brainstem lesion spares cortical consciousness and vertical eye movements/blinking while severing descending motor pathways—leaving the patient fully conscious yet unable to move or speak except via eye blinks (famously documented by Jean-Dominique Bauby). By contrast, Vegetative State shows sleep–wake eye opening *without* behavioral signs of awareness, and Minimally Conscious State (MCS) shows inconsistent reproducible behavioral awareness.",
    teachingTakeaway:
      "Locked-In = full consciousness + motor paralysis; Vegetative (UWS) = wakeful eye-opening without apparent awareness; MCS = fluctuating minimal signs of awareness.",
    distractorAnalysis: {
      1: {
        trapName: "Pharmacological Confusion",
        whyTempting: "Surgery uses paralytics + anesthetics.",
        refutation: "Propofol general anesthesia suppresses cortical integration and consciousness pharmacologically (unless rare anesthesia awareness occurs).",
      },
      2: {
        trapName: "Brain Death Confusion",
        whyTempting: "All are severe neurological conditions.",
        refutation: "Brain death is irreversible cessation of all whole-brain and brainstem function—zero consciousness.",
      },
      3: {
        trapName: "Vegetative Confusion",
        whyTempting: "Vegetative patients also lack voluntary speech/limb movement.",
        refutation: "Vegetative patients lack behavioral responsiveness and typically lack intact cognitive capacity, unlike fully lucid Locked-In patients.",
      },
    },
  },
  {
    id: "cons-q163",
    number: 163,
    tier: "Basic",
    subfield: SF.neuroScientific,
    topic: "REM Dreaming as Endogenous Consciousness",
    sourceAnchor: "Allan Hobson (2002); Tononi & Koch (2015); Siclari et al. (2017)",
    stem: "Why is REM sleep dreaming an indispensable natural test case for evaluating neural theories of consciousness?",
    options: [
      "Because during REM dreams, a subject experiences vivid visual, auditory, and emotional consciousness *even while external sensory inputs are gated out and skeletal muscles are paralyzed (REM atonia)*—proving sensory inputs and motor outputs are NOT required for consciousness",
      "Because EEG activity becomes completely flat during REM sleep",
      "Because people only dream in monochrome black-and-white lines",
      "Because nobody can ever recall a dream upon waking up",
    ],
    correctIndex: 0,
    correctExplanation:
      "Dreams isolate the brain’s *internal consciousness generator* from external perception and motor execution: you consciously run through forests and converse while lying paralyzed in a dark silent room. High PCI during REM dreaming (>0.31) alongside Siclari et al.’s posterior cortical \"hot zone\" dream signatures strongly favors intrinsic brain-network theories (like IIT/posterior recurrence) over sensory-behaviorist models.",
    teachingTakeaway:
      "Dreaming proves consciousness can run vividly offline—high internal cortical complexity suffices even with sensory inputs gated and muscles paralyzed.",
    distractorAnalysis: {
      1: {
        trapName: "Deep NREM / Isoelectric Confusion",
        whyTempting: "Deep sleep has slow waves.",
        refutation: "REM (\"paradoxical sleep\") displays rapid, desynchronized low-voltage EEG nearly identical to waking consciousness!",
      },
      2: {
        trapName: "Old TV Folklore Trap",
        whyTempting: "Mid-century studies once asked people in the black-and-white TV era.",
        refutation: "Modern dream-awakening studies confirm vivid full-color sensory dreaming.",
      },
      3: {
        trapName: "Total Amnesia Myth",
        whyTempting: "Many dreams are forgotten later.",
        refutation: "Serial awakenings from REM sleep yield ~80–90% vivid immediate dream reports.",
      },
    },
  },
  {
    id: "cons-q164",
    number: 164,
    tier: "Basic",
    subfield: SF.panpsychismMonism,
    topic: "Neutral Monism vs. Panpsychism",
    sourceAnchor: "William James, \"Does Consciousness Exist?\" (1904); Bertrand Russell, The Analysis of Mind (1921)",
    stem: "How does classical \"Neutral Monism\" (associated with William James and early Bertrand Russell) differ from standard Panpsychism?",
    options: [
      "Panpsychism denies that electrons or quarks exist at all",
      "Panpsychism holds that fundamental reality is already *mental/experiential*; Neutral Monism holds that fundamental reality is *neither mental nor physical*—both \"mind\" and \"matter\" are distinct arrangements of a deeper *neutral* stuff",
      "Neutral Monism claims only Switzerland possesses consciousness",
      "Neutral Monism is a form of Cartesian two-substance dualism",
    ],
    correctIndex: 1,
    correctExplanation:
      "Both fall under the broad Russellian Monist umbrella (rejecting dualism and standard physicalism). However, *panpsychism* makes the fundamental intrinsic stuff genuinely *experiential* (\"proto-phenomenal\" or \"micro-conscious\"), whereas *neutral monism* (James’s \"pure experience\" or Russell’s \"neutral events\") denies the fundamental layer is inherently mental or physical—those dual aspects emerge only from how neutral elements are organized into external causal vs. memory/associative patterns.",
    teachingTakeaway:
      "Panpsychism puts *proto-mind* at the basement; Neutral Monism puts a *neither-mind-nor-matter* X at the basement from which both mind and matter organize.",
    distractorAnalysis: {
      0: {
        trapName: "Anti-Physics Caricature",
        whyTempting: "None.",
        refutation: "Panpsychism embraces fundamental physics while adding intrinsic experiential/proto-experiential properties to its entities.",
      },
      2: {
        trapName: "Geopolitical Pun",
        whyTempting: "None.",
        refutation: "\"Neutral\" means ontologically neutral between mind and matter.",
      },
      3: {
        trapName: "Pluralism/Dualism Error",
        whyTempting: "Mentions both mind and matter.",
        refutation: "*Monism* insists there is only ONE fundamental kind of reality.",
      },
    },
  },
  {
    id: "cons-q165",
    number: 165,
    tier: "Basic",
    subfield: SF.panpsychismMonism,
    topic: "Constitutive vs. Emergent Panpsychism",
    sourceAnchor: "David Chalmers, \"Panpsychism and Panprotopsychism\" (2015)",
    stem: "What distinguishes *constitutive* panpsychism from *emergent* panpsychism?",
    options: [
      "Constitutive panpsychism rejects micro-experiences altogether",
      "Emergent panpsychism agrees with Type-A illusionism that qualia are fake",
      "In *constitutive* panpsychism, human macro-consciousness is *grounded in / made up of* micro-experiences (preserving physical causal closure without brute emergence); in *emergent* panpsychism, micro-experiences exist at the base, yet macro-consciousness arises as a *brand-new causal property* over and above them via fundamental emergence laws",
      "Emergent panpsychism applies only to ocean waves, whereas constitutive panpsychism applies only to constitutions",
    ],
    correctIndex: 2,
    correctExplanation:
      "Chalmers highlights that *constitutive* panpsychism (Type-F) inherits physical causal closure smoothly because macro-experience just IS constituted by micro-intrinsic properties of physics—yet struggles with the Combination Problem. *Emergent* panpsychism dodges combination by positing new macro-emergent mental laws, yet re-introduces dualism’s mental-causation headaches.",
    teachingTakeaway:
      "Constitutive panpsychism = macro-mind *composed of* micro-minds (faces Combination); Emergent panpsychism = macro-mind *newly caused by* micro-minds (faces Causal Closure).",
    distractorAnalysis: {
      0: {
        trapName: "Contradictory Label",
        whyTempting: "None.",
        refutation: "By definition, all panpsychisms hold micro-experiences/proto-experiences are fundamental.",
      },
      1: {
        trapName: "Illusionist Flip",
        whyTempting: "None.",
        refutation: "Emergent panpsychism is doubly realist (real micro-qualia AND real newly emergent macro-qualia).",
      },
      3: {
        trapName: "Legal Wordplay Trap",
        whyTempting: "None.",
        refutation: "Philosophical sense of *constitution* (part-to-whole grounding).",
      },
    },
  },
  {
    id: "cons-q166",
    number: 166,
    tier: "Basic",
    subfield: SF.illusionismTime,
    topic: "Dennett: \"Cartesian Materialism\"",
    sourceAnchor: "Daniel Dennett, Consciousness Explained (1991), Ch. 5",
    stem: "What mistake does Daniel Dennett call \"Cartesian Materialism\"?",
    options: [
      "Reading Descartes’s books while sitting inside a concrete building",
      "Holding that physical matter cannot exist without divine intervention",
      "Translating French philosophy into English materialist terminology",
      "Officially rejecting Descartes’s immaterial soul while unconsciously keeping the *Cartesian Theater*—imagining there must be one privileged physical finish-line or HQ inside the brain where all sensory inputs finally \"arrive\" to become conscious",
    ],
    correctIndex: 3,
    correctExplanation:
      "Almost no neuroscientist believes in an immaterial pineal ghost anymore—yet many still ask \"at *which exact millisecond* or *in which single brain spot* does the unconscious become conscious?\" Dennett diagnoses this as *Cartesian Materialism*: replacing the pineal soul with a tiny physical theater stage inside the brain, ignoring parallel, distributed *Multiple Drafts*.",
    teachingTakeaway:
      "Cartesian Materialism = throwing out the ghostly soul while keeping a physical \"central finish-line stage\" in the brain.",
    distractorAnalysis: {
      0: {
        trapName: "Literal Wordplay",
        whyTempting: "None.",
        refutation: "Coined as a technical philosophical diagnosis.",
      },
      1: {
        trapName: "Occasionalist Drift",
        whyTempting: "Malebranche invoked God for mind–body causation.",
        refutation: "Dennett specifically targets *physicalist* neuroscientists who retain a central finish-line stage.",
      },
      2: {
        trapName: "Linguistic Nonsense",
        whyTempting: "None.",
        refutation: "Purely philosophical critique of brain-theater models.",
      },
    },
  },
  {
    id: "cons-q167",
    number: 167,
    tier: "Basic",
    subfield: SF.illusionismTime,
    topic: "The Cutaneous Rabbit Illusion",
    sourceAnchor: "Frank Geldard & Carl Sherrick, \"The Cutaneous ‘Rabbit’: A Perceptual Illusion\" (Science, 1972)",
    stem: "In the \"Cutaneous Rabbit\" tactile illusion, rapid taps delivered to the wrist (5×), elbow (3×), and upper arm (2×) feel like a little rabbit hopping *evenly all along the intermediate forearm skin* (where no physical taps ever landed). Why does this puzzle linear models of conscious time?",
    options: [
      "Because people cannot feel touch on their elbows at all",
      "Because the brain could only know to place the 2nd, 3rd, and 4th taps moving *upward* toward the elbow *after* the later elbow taps had already arrived—demonstrating postdictive temporal revision before conscious reporting",
      "Because tiny invisible rabbits live inside human arm hair",
      "Because tactile nerves transmit signals instantaneously without delay",
    ],
    correctIndex: 1,
    correctExplanation:
      "If each tap entered consciousness immediately in real time, taps 1–5 at the wrist would just feel like 5 stationary wrist taps—the brain doesn’t have ESP to foresee that tap 6 will strike the elbow! Only because the brain waits ~150–200 ms to integrate subsequent spatial evidence (*postdiction*) can it retroactively distribute the felt taps smoothly along the arm.",
    teachingTakeaway:
      "The Cutaneous Rabbit proves our experienced \"now\" is actually a slightly delayed *postdictive* synthesis shaped by events that arrived fractions of a second *later*.",
    distractorAnalysis: {
      0: {
        trapName: "Sensory Deficit Trap",
        whyTempting: "None.",
        refutation: "Elbows feel pressure distinctly; the illusion integrates wrist-to-elbow taps spatially.",
      },
      2: {
        trapName: "Absurd Literalism",
        whyTempting: "None.",
        refutation: "Clearly metaphorical name for the hopping sensation.",
      },
      3: {
        trapName: "Physiological Falsehood",
        whyTempting: "None.",
        refutation: "Tactile A-beta fibers conduct over tens of milliseconds.",
      },
    },
  },
  {
    id: "cons-q168",
    number: 168,
    tier: "Basic",
    subfield: SF.indianTraditions,
    topic: "Mandukya Upanishad: The Four States (*Avasthas*)",
    sourceAnchor: "Mandukya Upanishad (vv. 1–7); Gaudapada, Mandukya Karika",
    stem: "In the *Mandukya Upanishad*’s famous four-state phenomenology of consciousness, what is *Turiya* (\"the Fourth\")?",
    options: [
      "An emotional burst of anger triggered during waking arguments",
      "A fifth sensory organ located in the ear",
      "A purely unconscious coma induced by heavy exercise",
      "Not a temporary fourth psychological state alongside waking (*jagrat*), dreaming (*svapna*), and deep sleep (*sushupti*), but the invariant, non-dual witnessing awareness underlying and permeating all three states",
    ],
    correctIndex: 3,
    correctExplanation:
      "Unlike *jagrat* (outward-directed waking), *svapna* (inwardly projected dreaming), and *sushupti* (undifferentiated dreamless sleep), *Turiya* is strictly speaking the non-objectifiable ground of awareness itself—unchanged across states, neither outward-cognitive nor inward-cognitive nor blank insentience.",
    teachingTakeaway:
      "Waking, dreaming, and deep sleep are three passing states (*avasthas*); *Turiya* is the invariant witness-ground present across all three.",
    distractorAnalysis: {
      0: {
        trapName: "Emotional *Vritti* Error",
        whyTempting: "None.",
        refutation: "*Turiya* transcends passing emotions (*kleshas*/*vrittis*).",
      },
      1: {
        trapName: "Sense-Organ Error",
        whyTempting: "None.",
        refutation: "Senses (*indriyas*) operate in waking life, whereas *Turiya* transcends all sensory dualities.",
      },
      2: {
        trapName: "Deep Sleep / Coma Conflation",
        whyTempting: "Meditative stillness looks superficially like deep sleep.",
        refutation: "*Mandukya* explicitly distinguishes *sushupti* (blank latent deep sleep) from luminous *Turiya*.",
      },
    },
  },
  {
    id: "cons-q169",
    number: 169,
    tier: "Basic",
    subfield: SF.indianTraditions,
    topic: "Carvaka (Lokayata): Emergent Physicalism",
    sourceAnchor: "Carvaka / Lokayata fragments (in Madhava’s Sarvadarsanasangraha, Ch. 1)",
    stem: "What famous empirical analogy did classical Indian Carvaka (Lokayata) materialists use to argue that consciousness emerges purely from non-conscious physical elements (*bhutacaitanyavada*)?",
    options: [
      "Just as combining non-intoxicating rice, molasses, and yeast produces an *intoxicating power* in fermented liquor, combining the four non-conscious physical elements (earth, water, fire, air) in a living body generates *consciousness*—which vanishes upon bodily death",
      "Just as a diamond shines eternally under ocean water",
      "Just as a golden chariot flies independently of its wooden horses",
      "Just as a single candle lights ten thousand unlit wicks without losing flame",
    ],
    correctIndex: 0,
    correctExplanation:
      "Prefiguring modern physicalist emergentism by two millennia, Carvakas rejected *Atman*, rebirth, and *Purusha*. They argued we never observe consciousness apart from a healthy physical body; just as intoxicating potency (*mada-shakti*) arises strictly from specific physical combinations and disappears when separated, consciousness is a natural emergent function of organized matter.",
    teachingTakeaway:
      "Carvaka’s Fermentation Analogy = classical Indian emergent physicalism (and the exact foil against which Nyaya, Samkhya, Buddhism, and Vedanta honed their anti-materialist arguments).",
    distractorAnalysis: {
      1: {
        trapName: "Eternalist Metaphor",
        whyTempting: "None.",
        refutation: "Carvaka strictly *denies* any eternal surviving consciousness.",
      },
      2: {
        trapName: "Dualist Analogy",
        whyTempting: "The Upanishads use the *Katha* chariot metaphor for soul/body.",
        refutation: "Carvakas ridiculed dualist chariot analogies as speculative fiction.",
      },
      3: {
        trapName: "Buddhist/Vedantic Flame Analogy",
        whyTempting: "Candle-to-candle transmission often illustrates karma/rebirth in Buddhism.",
        refutation: "Carvakas rejected karma and rebirth entirely.",
      },
    },
  },
  {
    id: "cons-q170",
    number: 170,
    tier: "Intermediate",
    subfield: SF.hardProblemModal,
    topic: "Chalmers’s Extension of Kripke to Functionalism",
    sourceAnchor: "David Chalmers, The Conscious Mind (1996), Ch. 4",
    stem: "How does David Chalmers generalize Saul Kripke’s modal argument against mind–brain *type-identity* so that it ALSO refutes *functionalism* and *supervenience physicalism*?",
    options: [
      "By claiming Kripke rejected all modal logic in 1995",
      "By equating functionalism with Cartesian dualism",
      "By noting that if you can coherently conceive not just C-fibers without pain, but the *entire microphysical and functional state of the universe* (`P`) without *any* consciousness (`~Q`), then consciousness cannot even metaphysically *supervene* on physical/functional structure—closing the functionalist escape hatch left open by Kripke’s token/type focus",
      "By proving that functionalism applies exclusively to bridges and steam engines",
    ],
    correctIndex: 2,
    correctExplanation:
      "Kripke targeted specific psychophysical identities like \"pain = C-fiber firing,\" leaving functionalists room to say \"perhaps pain isn’t C-fibers specifically (multiple realizability), it’s a *functional role*!\" Chalmers closed that escape via the Zombie Argument: we can conceive a system realizing *every* physical and functional role identically while remaining wholly unconscious.",
    teachingTakeaway:
      "Kripke refuted narrow brain-state identity (\"pain = C-fibers\"); Chalmers scaled the modal weapon to total microphysical + functional supervenience (`P & ~Q`).",
    distractorAnalysis: {
      0: {
        trapName: "Historical Falsehood",
        whyTempting: "None.",
        refutation: "Kripke’s modal semantics remains canonical.",
      },
      1: {
        trapName: "Category Collapse",
        whyTempting: "None.",
        refutation: "Functionalism was developed specifically as a *physicalist alternative* to Cartesian dualism.",
      },
      3: {
        trapName: "Mechanical Engineering Literalism",
        whyTempting: "Functionalists use machine analogies.",
        refutation: "Causal-role functionalism is a sophisticated cognitive philosophy of mind.",
      },
    },
  },
  {
    id: "cons-q171",
    number: 171,
    tier: "Intermediate",
    subfield: SF.hardProblemModal,
    topic: "Property Dualism vs. Substance Dualism",
    sourceAnchor: "David Chalmers, \"Facing Up to the Problem of Consciousness\" (1995); E.J. Lowe (2006)",
    stem: "Why do most contemporary anti-physicalists (such as David Chalmers and early Frank Jackson) defend *Property Dualism* rather than classical Cartesian *Substance Dualism*?",
    options: [
      "Because Property Dualism denies that consciousness has any subjective feel",
      "Because Substance Dualism agrees with Type-A Illusionism",
      "Because Property Dualism allows there to be just ONE kind of fundamental substance or physical universe (brains/particles), while insisting that certain organized physical systems possess *irreducibly non-physical phenomenal properties* (\"qualia\") governed by fundamental psychophysical bridge laws—avoiding ghostly ectoplasmic souls",
      "Because Property Dualism owns real estate rather than physical matter",
    ],
    correctIndex: 2,
    correctExplanation:
      "Descartes posited two wholly independent *substances* (*res cogitans* and *res extensa*), raising severe puzzles about how disembodied souls attach to particular brains and survive biological injury. Property dualists accept one physical biological brain substrate while holding that its *phenomenal properties* are ontologically fundamental features over and above physical properties.",
    teachingTakeaway:
      "Substance Dualism = two independent *things* (body + soul); Property Dualism = *one* physical brain carrying *two* irreducible kinds of properties (physical + phenomenal).",
    distractorAnalysis: {
      0: {
        trapName: "Illusionist Reversal",
        whyTempting: "None.",
        refutation: "Property dualists are intense *qualia realists*.",
      },
      1: {
        trapName: "Taxonomy Nonsense",
        whyTempting: "None.",
        refutation: "Substance dualism and Type-A illusionism sit at opposite extremes of consciousness ontology.",
      },
      3: {
        trapName: "Legal Property Pun",
        whyTempting: "None.",
        refutation: "\"Property\" in metaphysics means attribute/quality.",
      },
    },
  },
  {
    id: "cons-q172",
    number: 172,
    tier: "Intermediate",
    subfield: SF.hardProblemModal,
    topic: "Chalmers: Fading Qualia Thought Experiment",
    sourceAnchor: "David Chalmers, \"Absent Qualia, Fading Qualia, Dancing Qualia\" (1995)",
    stem: "In David Chalmers’s \"Fading Qualia\" argument, your biological neurons are replaced one by one with functionally isomorphic silicon chips—while you keep speaking and acting identically. What absurd consequence does Chalmers argue follows if *absent qualia* were nomologically possible?",
    options: [
      "Midway through replacement, your phenomenal red would fade to dim pink/grey *while your verbal/cognitive beliefs remain totally unchanged*—meaning a fully rational, awake system would be massively and helplessly *deluded* about its own glaring current experience (\"I see blazing bright red!\" while experiencing faded grey)",
      "Silicon chips would immediately catch fire at room temperature",
      "Your body would shrink proportionally to the size of a silicon microchip",
      "Fading qualia proves that consciousness depends exclusively on carbon atomic weight",
    ],
    correctIndex: 0,
    correctExplanation:
      "If biological brains have qualia and pure-silicon functional isomorphs lack them (\"absent qualia\"), then gradual neuron-by-neuron replacement must either jump abruptly from full color to zero (implausibly brittle discontinuity) OR *fade gradually* (fading qualia). Since every chip replicates functional signals perfectly, a partially replaced you would vehemently insist \"This red looks blazingly vivid!\" while actually having near-blank faded qualia—violating epistemic rationality across normal functional systems.",
    teachingTakeaway:
      "Chalmers’s Fading Qualia reductio defends *Organizational Invariance* (not physicalism!): in *this* universe’s laws, duplicating fine-grained functional organization duplicates qualia.",
    distractorAnalysis: {
      1: {
        trapName: "Engineering Distractor",
        whyTempting: "Silicon chips generate heat.",
        refutation: "This is a nomological thought experiment stipulating clean functional isomorphism.",
      },
      2: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Clearly unrelated.",
      },
      3: {
        trapName: "Carbon Chauvinism Trap",
        whyTempting: "Fading qualia targets carbon chauvinists like Searle!",
        refutation: "Chalmers deploys Fading Qualia specifically to *refute* biological/carbon chauvinism.",
      },
    },
  },
  {
    id: "cons-q173",
    number: 173,
    tier: "Intermediate",
    subfield: SF.hardProblemModal,
    topic: "Chalmers: Dancing Qualia Argument",
    sourceAnchor: "David Chalmers, \"Absent Qualia, Fading Qualia, Dancing Qualia\" (1995)",
    stem: "How does Chalmers’s \"Dancing Qualia\" switch (toggling back and forth between a biological visual circuit and a silicon functional backup circuit) extend Fading Qualia to refute *inverted* qualia in functional isomorphs?",
    options: [
      "The subject spontaneously begins dancing ballet whenever neurons fire",
      "Silicon circuits inherently see only black-and-white stripes",
      "The biological brain refuses to interact with external switches",
      "When the switch flips, the subject’s phenomenal red and blue would *flash back and forth wildly* every second without the subject *noticing any change whatsoever* in reports, attention, or memory—which Chalmers argues is wildly implausible given how directly noticeable rapid visual shifts are",
    ],
    correctIndex: 3,
    correctExplanation:
      "Suppose a biological brain experiences red and a functionally isomorphic silicon twin experiences *blue*. Wire the silicon module in parallel with a fast toggle switch. Whenever you flip the switch, physical voltages and downstream beliefs stay identical, yet qualia flip wildly between red and blue (\"dancing qualia\") completely *undetected* by the person! Chalmers concludes fine-grained functional organization fixes qualia nomologically.",
    teachingTakeaway:
      "Dancing Qualia = rapid invisible color-flipping without noticing a flicker; Chalmers’s nomological argument that *functional organization fixes qualia in our world* (even though zombies remain metaphysically conceivable!).",
    distractorAnalysis: {
      0: {
        trapName: "Literal Wordplay",
        whyTempting: "None.",
        refutation: "\"Dancing\" refers to qualia flipping back and forth uncontrollably.",
      },
      1: {
        trapName: "Arbitrary Restriction",
        whyTempting: "None.",
        refutation: "Merely sets up the inverted-qualia hypothesis (red vs. blue, etc.).",
      },
      2: {
        trapName: "Hardware Rejection Trap",
        whyTempting: "None.",
        refutation: "The thought experiment assumes an ideal functionally isomorphic neural-prosthetic interface.",
      },
    },
  },
  {
    id: "cons-q174",
    number: 174,
    tier: "Intermediate",
    subfield: SF.maryPhysicalism,
    topic: "Stoljar: Two Conceptions of the Physical (`t-` vs. `o-`)",
    sourceAnchor: "Daniel Stoljar, \"Two Conceptions of the Physical\" (2001) / Ignorance and Imagination (2006)",
    stem: "In Daniel Stoljar’s \"Two Conceptions of the Physical,\" how does splitting *theory-based* physical (`t-physical`) from *object-based* physical (`o-physical`) undermine the Zombie and Mary Arguments?",
    options: [
      "Stoljar agrees with Chalmers that there are non-physical Cartesian souls",
      "Mary only knows all `t-physical` truths (what current/ideal physics theories tell us about relational structure), NOT all `o-physical` truths (intrinsic properties needed to fully constitute macroscopic physical paradigms like rocks and brains)—so her ignorance upon exiting reflects missing *physical* knowledge rather than non-physical dualism",
      "Stoljar argues `t-physical` stands for \"telepathic physical\"",
      "Stoljar claims Mary actually knows zero physics equations",
    ],
    correctIndex: 1,
    correctExplanation:
      "Stoljar diagnoses an ambiguity in \"physicalism\": `t-physical` properties are whatever physics’ dynamical equations describe (dispositional/relational); `o-physical` properties are the full intrinsic nature of paradigmatic physical objects like stones and brains. Even if `t-physical` truths fail to entail consciousness (`P_t & ~Q` is conceivable), consciousness may still be fully `o-physical`, turning Jackson/Chalmers into arguments about our *ignorance of intrinsic physics* rather than anti-physicalism.",
    teachingTakeaway:
      "Stoljar’s Ignorance Hypothesis: Physics equations (`t-physical`) leave out intrinsic features (`o-physical`) of matter—so Mary’s surprise proves our physics is incomplete, not that dualism is true.",
    distractorAnalysis: {
      0: {
        trapName: "Dualist Conflation",
        whyTempting: "Both reject standard reductive Type-A.",
        refutation: "Stoljar defends a modified *physicalism* (or non-standard physicalist ignorancism), resisting dualism.",
      },
      2: {
        trapName: "Abbreviation Error",
        whyTempting: "None.",
        refutation: "`t` stands for *theory-based*, `o` for *object-based*.",
      },
      3: {
        trapName: "Premise Violation Trap",
        whyTempting: "None.",
        refutation: "Mary knows *every* `t-physical` fact inside the room.",
      },
    },
  },
  {
    id: "cons-q175",
    number: 175,
    tier: "Intermediate",
    subfield: SF.maryPhysicalism,
    topic: "Dennett: The Blue Banana Trick on Mary",
    sourceAnchor: "Daniel Dennett, Consciousness Explained (1991), Ch. 12",
    stem: "In Daniel Dennett’s \"Blue Banana\" variation of Mary’s Room, researchers play a prank by handing newly released Mary a *bright blue painted banana*. What does Dennett argue Mary’s *scientific omniscience* would let her do immediately?",
    options: [
      "Mary would peel and eat the banana without noticing it had any color at all",
      "Mary would conclude bananas naturally grow blue in tropical climates",
      "Mary would suffer instant total color blindness",
      "Mary would immediately shout \"Hey, you tried to trick me—I know bananas are yellow and this is blue!\" because if she *truly* knew ALL physical facts about human cone-opponent wiring and her own cortical memory associations, she could already compute which visual-cortical state corresponds to \"yellow\" vs. \"blue\" before leaving!",
    ],
    correctIndex: 3,
    correctExplanation:
      "Dennett challenges us not to cheat on the thought experiment’s premise (\"knows *all* physical facts\"): knowing *every* physical fact includes knowing the exact neural pathways linking blue light -> S-cone opponency -> emotional/memory associations -> verbal \"blue\" dispositions! Thus Mary could already tell \"this neural burst is the blue-pathway response, not the yellow-pathway response\"—exposing our intuition of surprise as failure to imagine *complete* physical omniscience.",
    teachingTakeaway:
      "Dennett’s Blue Banana: If Mary truly knows *all* neurocomputational facts—including how her own brain codes color vs. object expectations—no prank could fool her.",
    distractorAnalysis: {
      0: {
        trapName: "Blindsight Distractor",
        whyTempting: "None.",
        refutation: "Dennett explicitly assumes Mary has full color vision upon exit.",
      },
      1: {
        trapName: "Factual Ignorance Trap",
        whyTempting: "None.",
        refutation: "Mary knows all botany and chemistry facts inside her monochrome room.",
      },
      2: {
        trapName: "Pathology Trap",
        whyTempting: "None.",
        refutation: "Dennett’s point is conceptual about physical omniscience.",
      },
    },
  },
  {
    id: "cons-q176",
    number: 176,
    tier: "Intermediate",
    subfield: SF.maryPhysicalism,
    topic: "Churchland: Knowledge by Description vs. Sensory Calibration",
    sourceAnchor: "Paul Churchland, \"Reduction, Qualia, and the Direct Introspection of Brain States\" (1985)",
    stem: "How does Paul Churchland diagnose Jackson’s Knowledge Argument as an equivocation on the word \"knows\"?",
    options: [
      "Because Churchland believes only folk-psychology words like \"qualia\" are scientifically real",
      "Because Mary forgets all language upon seeing a red apple",
      "Knowing *all physical propositions* (\"knowledge by description\" in linguistic/discursive neural circuits) does NOT automatically calibrate *direct sensory vector-coding pathways* (V4/color-opponent activation)—so Mary acquires a *new non-linguistic representation of the very same physical brain/color properties*, NOT a non-physical fact",
      "Because Churchland denies human beings possess physical brains",
    ],
    correctIndex: 2,
    correctExplanation:
      "Churchland argues Jackson’s argument runs like this: \"Mary knows everything about physical facts (discursive textbook knowledge); Mary doesn’t know what red feels like (sensory/vector-space representation); therefore red-feel isn’t physical.\" That commits an intensional fallacy—equating two *cognitive representations/channels* with two *ontological objects*.",
    teachingTakeaway:
      "Churchland: Just as reading a map of Paris differs from *walking through Paris* without Paris becoming non-physical, neural textbook-reading differs from live V4 firing.",
    distractorAnalysis: {
      0: {
        trapName: "Qualia Realism Flip",
        whyTempting: "None.",
        refutation: "Churchland argues traditional dualist \"qualia\" belong to defective folk psychology that mature neuroscience will revise/replace.",
      },
      1: {
        trapName: "Amnesia Caricature",
        whyTempting: "None.",
        refutation: "Mary keeps her textbook physics and adds direct sensory activation.",
      },
      3: {
        trapName: "Idealism Inversion",
        whyTempting: "None.",
        refutation: "Churchland is one of the most famous *eliminative neuro-materialists* in contemporary philosophy.",
      },
    },
  },
  {
    id: "cons-q177",
    number: 177,
    tier: "Intermediate",
    subfield: SF.maryPhysicalism,
    topic: "Horgan & Tienson: Phenomenal Intentionality",
    sourceAnchor: "Terence Horgan & John Tienson, \"The Intentionality of Phenomenology and the Phenomenology of Intentionality\" (2002)",
    stem: "What central thesis do Terence Horgan and John Tienson advance under the banner \"Phenomenal Intentionality\" against purely externalist-reductive replies to Mary’s Room?",
    options: [
      "Only computers made of aluminum possess intentionality",
      "There is a fundamental *internal, narrow kind of intentionality (\"aboutness\") grounded directly in phenomenology itself*—meaning even a brain-in-a-vat shares genuine experiential intentional content with its embodied twin, resisting reductions of conscious thought to external causal tracking alone",
      "Intentionality occurs only when someone intentionally throws a physical ball",
      "Phenomenal states never represent anything whatsoever",
    ],
    correctIndex: 1,
    correctExplanation:
      "Rather than either treating qualia as meaningless mental paint OR reducing phenomenology to external causal-tracking arrows (`tracking red reflectances`), the Phenomenal Intentionality Research Program (Horgan, Tienson, Kriegel, Pitt) reverses the explanatory arrow: *basic intentionality arises from phenomenal consciousness itself*, narrowing content back inside the experiencing mind.",
    teachingTakeaway:
      "Externalist representationalism explains phenomenology via *external tracking*; Phenomenal Intentionality explains genuine *aboutness* via *lived phenomenology*.",
    distractorAnalysis: {
      0: {
        trapName: "Substrate Absurdity",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
      2: {
        trapName: "Voluntary Action Pun",
        whyTempting: "Everyday \"intentional\" means deliberate.",
        refutation: "In philosophy of mind, \"intentionality\" means Brentano’s *aboutness / directedness* of mental states.",
      },
      3: {
        trapName: "Anti-Intentionalist Confusion",
        whyTempting: "Block’s mental paint stresses non-intentional qualia.",
        refutation: "Horgan & Tienson emphasize that phenomenology *is inherently intentional*.",
      },
    },
  },
  {
    id: "cons-q178",
    number: 178,
    tier: "Intermediate",
    subfield: SF.accessOverflow,
    topic: "Attentional Blink: Dehaene vs. Overflow Readings",
    sourceAnchor: "Raymond, Shapiro & Arnell (1992); Sergent, Baillet & Dehaene (2005)",
    stem: "In the \"Attentional Blink\" paradigm, when two target numbers (T1 and T2) flash rapidly ~200–500 ms apart in a stream of letters, subjects frequently miss T2. How do GNW theorists (Dehaene/Sergent) interpret this?",
    options: [
      "While T1 occupies the limited fronto-parietal *Global Workspace* (~300 ms ignition), T2 enters early visual cortex normally yet is *blocked from global ignition*—demonstrating an all-or-none conscious bottleneck rather than overflowing unaccessed phenomenology",
      "T2 triggers extra muscle spasms in the legs",
      "Because subjects physically blink their eyelids for 500 ms after T1",
      "T2 never reaches the retina during the blink window",
    ],
    correctIndex: 0,
    correctExplanation:
      "Contrary to its name, the \"Attentional Blink\" is *not* physical eyelid blinking! Sergent, Baillet, and Dehaene showed with ERP/EEG that missed T2 targets evoke early visual N1/P1 sensory potentials identically to seen T2 targets—yet fail to trigger the ~300 ms fronto-parietal P3b workspace ignition because T1 is still monopolizing the global broadcast bottleneck.",
    teachingTakeaway:
      "Attentional Blink is a *central workspace bottleneck*, not an eyelid blink: early visual cortex sees T2, while the frontal workspace is busy broadcasting T1.",
    distractorAnalysis: {
      1: {
        trapName: "Irrelevant Motor Distractor",
        whyTempting: "None.",
        refutation: "Unrelated to leg reflexes.",
      },
      2: {
        trapName: "Literal Eyelid Trap",
        whyTempting: "The word \"blink\" misleads novices!",
        refutation: "Eye-tracking confirms subjects’ eyes remain wide open on the fixation point; the \"blink\" is purely *attentional/cognitive*.",
      },
      3: {
        trapName: "Retinal Blocking Trap",
        whyTempting: "None.",
        refutation: "Early visual ERP components prove T2 cleanly reaches visual cortex.",
      },
    },
  },
  {
    id: "cons-q179",
    number: 179,
    tier: "Intermediate",
    subfield: SF.accessOverflow,
    topic: "Wolfe: Inattentional Blindness vs. Inattentional Amnesia",
    sourceAnchor: "Jeremy Wolfe, \"Inattentional Amnesia\" (1999); Mack & Rock (1998)",
    stem: "When someone fails to report the unexpected gorilla in Simons & Chabris’s video, what alternative interpretation does Jeremy Wolfe’s \"Inattentional Amnesia\" propose against Mack & Rock’s \"Inattentional Blindness\"?",
    options: [
      "Subjects MAY briefly consciously *experience* the unexpected object in pre-attentive phenomenology while looking near it, yet immediately *forget* it moments later because attention is required to encode items into durable memory—mirroring the Overflow vs. No-Overflow dilemma",
      "Subjects lose all autobiographical memory of their childhood names during basketball videos",
      "Gorillas are physically invisible to green retinal cones",
      "Because nobody actually watches basketball videos in psychology labs",
    ],
    correctIndex: 0,
    correctExplanation:
      "Wolfe coined *inattentional amnesia* to challenge *inattentional blindness*: if we wait until the trial ends to ask \"Did you see anything unusual?\", a failure to answer \"yes\" could mean (a) you *never experienced* the gorilla (blindness, favored by GNW/Mack & Rock), OR (b) you *briefly consciously saw* it yet failed to consolidate it into working memory (amnesia, akin to Block’s P > A overflow).",
    teachingTakeaway:
      "Inattentional Blindness = never experienced at all; Inattentional Amnesia = fleetingly experienced, immediately forgotten—an empirical twin of the P vs. A puzzle.",
    distractorAnalysis: {
      1: {
        trapName: "Global Amnesia Confusion",
        whyTempting: "None.",
        refutation: "Inattentional amnesia applies specifically to *unattended fleeting sensory displays*, not biographical memory.",
      },
      2: {
        trapName: "Optical Nonsense",
        whyTempting: "None.",
        refutation: "Black-suited gorillas contrast sharply against white players.",
      },
      3: {
        trapName: "Experimental Denial Trap",
        whyTempting: "None.",
        refutation: "Simons & Chabris (1999) is one of the most replicated experiments in cognitive psychology.",
      },
    },
  },
  {
    id: "cons-q180",
    number: 180,
    tier: "Intermediate",
    subfield: SF.accessOverflow,
    topic: "Bayne: The Phenomenal Unity Thesis",
    sourceAnchor: "Tim Bayne, The Unity of Consciousness (2010)",
    stem: "What does Tim Bayne’s \"Unity Thesis\" claim about every normal human conscious subject at any single moment `t`?",
    options: [
      "Consciousness ceases whenever visual and auditory inputs occur together",
      "Necessarily, all conscious states enjoyed by a subject at time `t` are *phenomenally unified*—they are co-conscious components of a single total phenomenal field rather than isolated parallel bubbles",
      "Every human being thinks about only one single word per day",
      "Two different people share one unified consciousness whenever they shake hands",
    ],
    correctIndex: 1,
    correctExplanation:
      "Bayne defends the Unity Thesis: for any subject `S` at moment `t`, all of `S`’s phenomenal experiences (hearing traffic + feeling coffee cup warmth + thinking of Paris) coalesce into one unified *total conscious state*—challenging extreme modular/fragmentation accounts even in split-brain cases.",
    teachingTakeaway:
      "Bayne’s Unity Thesis: At any moment `t`, a single subject doesn’t harbor unmerged islands of experience—all concurrent experiences belong to one co-conscious whole.",
    distractorAnalysis: {
      0: {
        trapName: "Opposite Prediction Error",
        whyTempting: "None.",
        refutation: "Multimodal integration is the primary *evidence* of phenomenal unity.",
      },
      2: {
        trapName: "Content Simplicity Error",
        whyTempting: "\"Unity\" sounds like \"only one simple item.\"",
        refutation: "Unity allows *vast complexity* (many colors, sounds, thoughts) bound together inside one integrated field.",
      },
      3: {
        trapName: "Interpersonal Telepathy Error",
        whyTempting: "None.",
        refutation: "The Unity Thesis holds *within* a single subject (`intra-subjective`), not across distinct people.",
      },
    },
  },
  {
    id: "cons-q181",
    number: 181,
    tier: "Intermediate",
    subfield: SF.accessOverflow,
    topic: "Gazzaniga: The Left-Hemisphere \"Interpreter\"",
    sourceAnchor: "Michael Gazzaniga, Who’s in Charge? (2011) / Split-Brain Studies",
    stem: "In split-brain experiments, when an instruction like \"Walk!\" is flashed ONLY to the mute right hemisphere and the patient stands up to walk out of the room, what does the speaking left hemisphere say when asked why?",
    options: [
      "It loses all ability to pronounce vowels",
      "It accuses the experimenter of hypnosis every time",
      "It immediately fabricates a plausible *post-hoc narrative* (\"I’m going to get a Coke\") via what Michael Gazzaniga calls the **Left-Hemisphere Interpreter**—unaware that the right hemisphere actually initiated the walk",
      "It truthfully reports \"My right hemisphere secretly saw the word Walk!\"",
    ],
    correctIndex: 2,
    correctExplanation:
      "Because language typically resides in the left hemisphere while the instruction \"Walk\" entered the right hemisphere (which understood and executed it!), the speaking left hemisphere lacks direct access to why the body stood up—so Gazzaniga’s *Interpreter module* seamlessly invents a coherent rational story (\"I felt thirsty for a soda\") rather than admitting ignorance.",
    teachingTakeaway:
      "Gazzaniga’s Left-Hemisphere Interpreter shows how deeply the conscious narrating self confabulates unified reasons for unconscious or dissociated actions.",
    distractorAnalysis: {
      0: {
        trapName: "Aphasia Distractor",
        whyTempting: "None.",
        refutation: "The left hemisphere speaks fluently.",
      },
      1: {
        trapName: "Paranoia Distractor",
        whyTempting: "None.",
        refutation: "Patients deliver calm, earnest everyday rationalizations (\"I needed a drink\").",
      },
      3: {
        trapName: "Direct Access Error",
        whyTempting: "In normal intact brains, the corpus callosum shares the command.",
        refutation: "Because the callosum is severed, the left hemisphere genuinely has *no access* to the card shown to the right hemisphere.",
      },
    },
  },
  {
    id: "cons-q182",
    number: 182,
    tier: "Intermediate",
    subfield: SF.representationalHot,
    topic: "Lycan’s Inner Sense (HOP) vs. Rosenthal’s HOT",
    sourceAnchor: "William Lycan, Consciousness and Experience (1996); David Rosenthal (2005)",
    stem: "Why does William Lycan prefer Higher-Order Perception (*HOP / Inner Sense*) over David Rosenthal’s purely conceptual Higher-Order Thought (*HOT*)?",
    options: [
      "Because Lycan thinks human minds monitor themselves via physical X-rays",
      "Because Rosenthal denies that first-order states exist at all",
      "Because HOP requires conscious awareness of Greek philosophy",
      "Because inner monitoring feels *quasi-perceptual, attentive, and sub-linguistic* (closer to an internal scanner like Locke’s \"inner sense\")—allowing infants and non-linguistic mammals to be conscious without needing sophisticated conceptual thoughts like \"I am having a sensation\"",
    ],
    correctIndex: 3,
    correctExplanation:
      "A prominent objection to Rosenthal’s conceptual HOT is that dogs, cats, and human newborns seem consciously aware of pain without possessing conceptual thoughts about mental states. Lycan’s Inner Sense (HOP) replaces linguistic/conceptual higher-order *thoughts* with attention-like internal *monitors/scanners* tuned directly to sensory buffers.",
    teachingTakeaway:
      "HOT uses *conceptual thoughts* (risking over-intellectualizing animals/infants); HOP uses *quasi-perceptual inner attention scanners* (more accessible across mammals).",
    distractorAnalysis: {
      0: {
        trapName: "Physics Nonsense",
        whyTempting: "None.",
        refutation: "Internal scanners are neural attention/monitoring mechanisms, not X-ray radiation.",
      },
      1: {
        trapName: "Misreading Rosenthal",
        whyTempting: "Targetless HOTs complicate things.",
        refutation: "Standard HOT explicitly posits *first-order* states targeted by higher-order thoughts.",
      },
      2: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
    },
  },
  {
    id: "cons-q183",
    number: 183,
    tier: "Intermediate",
    subfield: SF.representationalHot,
    topic: "Lau & Rosenthal: Prefrontal Metacognition & HOT Evidence",
    sourceAnchor: "Hakwan Lau & David Rosenthal, \"Empirical Support for Higher-Order Theories of Conscious Awareness\" (Nature Reviews Neuroscience, 2011)",
    stem: "What empirical neuroscientific evidence do Hakwan Lau and David Rosenthal (2011) cite to argue that conscious awareness depends on *prefrontal higher-order monitoring* rather than sensory cortex alone?",
    options: [
      "Prefrontal cortex is completely silent whenever healthy humans wake up",
      "Patients with selective *dorsolateral prefrontal cortex (DLPFC)* lesions or TMS disruption can maintain near-normal visual discrimination (`d-prime` sensitivity) while exhibiting severely reduced *subjective visibility ratings and metacognitive confidence*—mirroring blindsight-like dissociation without damaging V1",
      "Cutting out the entire visual cortex improves subjective color vividness",
      "Stimulating the toe produces explicit philosophical arguments about consciousness",
    ],
    correctIndex: 1,
    correctExplanation:
      "Lau & Passingham (2006) matched objective discrimination accuracy across two visual masking conditions where subjective visibility differed, finding selective *DLPFC* activation tracking subjective awareness; similarly, Rounis et al. (2010) disrupted DLPFC with TMS and lowered subjective visibility ratings despite preserved discrimination—supporting HOT’s prefrontal meta-representation claim.",
    teachingTakeaway:
      "DLPFC TMS/lesions can leave objective visual guessing (`d-prime`) intact while shrinking *subjective confidence/visibility*—Lau & Rosenthal’s empirical showcase for HOT.",
    distractorAnalysis: {
      0: {
        trapName: "Reversed Neuro-Data Trap",
        whyTempting: "None.",
        refutation: "Prefrontal cortex is metabolically and electrophysiologically active throughout waking consciousness.",
      },
      2: {
        trapName: "Anatomical Inversion",
        whyTempting: "None.",
        refutation: "Removing V1 causes cortical blindness / blindsight.",
      },
      3: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
    },
  },
  {
    id: "cons-q184",
    number: 184,
    tier: "Intermediate",
    subfield: SF.representationalHot,
    topic: "Tye’s Transparency Reply to Blurry Vision",
    sourceAnchor: "Michael Tye, \"Visual Qualia and Visual Content Revisited\" (2002)",
    stem: "When you take off your glasses and look at a sharp printed page, how does First-Order Representationalist Michael Tye explain \"blurry vision\" WITHOUT admitting Ned Block’s intrinsic \"mental paint\"?",
    options: [
      "Because eyeglasses secretly turn external walls into soft sponge rubber",
      "Because Tye concedes blurry vision proves Cartesian dualism",
      "Because humans never experience blurry vision without glasses",
      "Blurry vision is *indeterminacy in representational content*—your visual system represents \"the letter has edges somewhere in roughly this fuzzy region\" without committing precisely—just as a vague newspaper sentence fails to specify an exact number without printing fuzzy ink letters",
    ],
    correctIndex: 3,
    correctExplanation:
      "Critics argue that when you know the external page is sharp yet see it *blurrily*, you are noticing a feature of your *experience* (\"blurry mental paint\"). Tye counters by distinguishing *representing something AS blurry* (falsely attributing fuzzy edges to the wall) from *blurry / imprecise representation* (leaving precise spatial edge boundaries *unspecified* in content, without asserting the wall is soft)—saving transparency.",
    teachingTakeaway:
      "Tye on blurriness: Not \"seeing mental fuzzy paint,\" nor \"thinking the wall turned soft,\" but *spatially indeterminate world-representation* (\"edges are roughly hereabouts\").",
    distractorAnalysis: {
      0: {
        trapName: "External Object Illusion Trap",
        whyTempting: "Naive transparency might suggest myopic people think walls melt.",
        refutation: "Tye explicitly rejects claiming myopic subjects believe the physical wall turned blurry.",
      },
      1: {
        trapName: "Dualist Surrender Trap",
        whyTempting: "None.",
        refutation: "Tye defends strict physicalist representationalism.",
      },
      2: {
        trapName: "Empirical Denial Trap",
        whyTempting: "None.",
        refutation: "Myopia is universal across millions of people.",
      },
    },
  },
  {
    id: "cons-q185",
    number: 185,
    tier: "Intermediate",
    subfield: SF.representationalHot,
    topic: "Strong vs. Weak Representationalism (Byrne)",
    sourceAnchor: "Alex Byrne, \"Intentionalism Defended\" (2001); Michael Tye (2000)",
    stem: "What separates *Weak* Representationalism (Intentionalism) from *Strong* Representationalism?",
    options: [
      "Weak Representationalism claims phenomenal character *merely supervenes on* intentional content (no phenomenal difference without a representational difference); Strong Representationalism makes the reductive claim that phenomenal character IS *identical to* (constituted by) a specific kind of intentional content",
      "Weak Representationalism applies only during naps; Strong applies only during marathons",
      "Strong Representationalism rejects intentionality altogether",
      "Weak Representationalism endorses substance dualism",
    ],
    correctIndex: 0,
    correctExplanation:
      "As Byrne (2001) clarifies, Weak Intentionalism (\"no change in qualia without a change in representational content\") is surprisingly ecumenical—even dualists or phenomenal-intentionality internalists can endorse it! *Strong* Representationalism (Dretske, Tye, Harman) goes much further, attempting a *naturalistic reduction* of consciousness by identifying qualia with externalized, poised representational content.",
    teachingTakeaway:
      "Weak Representationalism = phenomenal character *tracks/supervenes on* content; Strong Representationalism = phenomenal character *reduces to / is* poised content.",
    distractorAnalysis: {
      1: {
        trapName: "Activity Confusion",
        whyTempting: "None.",
        refutation: "Weak/strong refers to logical strength of metaphysical reduction (*supervenience* vs. *identity*).",
      },
      2: {
        trapName: "Self-Contradictory Label",
        whyTempting: "None.",
        refutation: "Representationalism *identifies* phenomenology with intentional content.",
      },
      3: {
        trapName: "Taxonomy Error",
        whyTempting: "None.",
        refutation: "Weak intentionalism is neutral across physicalism and some property dualisms, not an endorsement of substance dualism.",
      },
    },
  },
  {
    id: "cons-q186",
    number: 186,
    tier: "Intermediate",
    subfield: SF.neuroScientific,
    topic: "Crick & Koch: From 40 Hz Gamma to Posterior Hot Zone",
    sourceAnchor: "Francis Crick & Christof Koch (1990) vs. Koch, Massimini, Boly & Tononi (2016)",
    stem: "Why did Christof Koch and colleagues revise their famous 1990 Crick–Koch hypothesis that *40 Hz cortical gamma oscillations* solve the binding problem and act as the core NCC?",
    options: [
      "Because 40 Hz gamma waves only occur in insects",
      "Because Francis Crick converted to Cartesian dualism in 1994",
      "Because empirical recordings showed 40 Hz gamma oscillations also appear robustly during *unconscious anesthesia, deep sleep, and isolated retinal/subcortical reflexes*—leading Koch toward Tononi’s IIT and the *posterior cortical hot zone*",
      "Because neuroscientists discovered human neurons never oscillate faster than 1 Hz",
    ],
    correctIndex: 2,
    correctExplanation:
      "In 1990, Crick and Koch famously inaugurated modern NCC science by proposing 40 Hz synchronized gamma oscillations as the binding signature of visual consciousness. Subsequent human intracranial and animal studies revealed strong gamma bursts under deep propofol anesthesia and during unconscious stimulus presentation—prompting Koch to pivot away from 40 Hz gamma alone toward integrated information in the posterior hot zone.",
    teachingTakeaway:
      "Scientific self-correction in NCC history: 40 Hz gamma turned out to be neither sufficient nor specific for consciousness (persisting under anesthesia), nudging Koch toward IIT.",
    distractorAnalysis: {
      0: {
        trapName: "Species Restriction Error",
        whyTempting: "None.",
        refutation: "40 Hz gamma was measured extensively in cats, macaques, and humans.",
      },
      1: {
        trapName: "Biographical Fabrication",
        whyTempting: "None.",
        refutation: "Crick remained an uncompromising neuro-reductionist (\"You are nothing but a pack of neurons\") throughout *The Astonishing Hypothesis* (1994).",
      },
      3: {
        trapName: "Electrophysiological Falsehood",
        whyTempting: "None.",
        refutation: "Cortical circuits routinely generate beta (15–30 Hz), gamma (30–80 Hz), and high-gamma (>80 Hz) rhythms.",
      },
    },
  },
  {
    id: "cons-q187",
    number: 187,
    tier: "Intermediate",
    subfield: SF.neuroScientific,
    topic: "Dehaene vs. Tononi on Subcortical & Cerebellar Exclusion",
    sourceAnchor: "Stanislas Dehaene (2014); Giulio Tononi & Christof Koch (2015)",
    stem: "Although GNW and IIT clash sharply on prefrontal vs. posterior cortex, why do *both* theories agree that the cerebellum does NOT generate consciousness?",
    options: [
      "Because both theories treat the spinal cord as the true seat of conscious vision",
      "Because the cerebellum is physically disconnected from the bloodstream",
      "Both point to its lack of the requisite global/integrated cortical architecture: GNW notes the cerebellum lacks long-range reciprocal *prefrontal workspace projection loops*, while IIT notes its modular feedforward architecture lacks high *Φ integration*",
      "Because both theories claim the cerebellum controls only blinking and has zero neurons",
    ],
    correctIndex: 2,
    correctExplanation:
      "Every serious cortical theory must pass the \"Cerebellum Test\" (69B neurons, yet lesions preserve full consciousness!). GNW passes because cerebellar loops run largely orthogonally for smooth motor coordination without joining the cortical global workspace; IIT passes because modular parallel microzones collapse to near-zero Φ when partitioned.",
    teachingTakeaway:
      "Both GNW and IIT pass the \"Cerebellum Test\" for complementary structural reasons: no global frontal broadcast (GNW) and no holistic feedback integration (IIT).",
    distractorAnalysis: {
      0: {
        trapName: "Anatomical Nonsense",
        whyTempting: "None.",
        refutation: "Neither GNW nor IIT locates conscious vision in the spinal cord.",
      },
      1: {
        trapName: "Vascular Falsehood",
        whyTempting: "None.",
        refutation: "The cerebellum receives rich arterial blood supply via cerebellar arteries.",
      },
      3: {
        trapName: "Neuron Count Error",
        whyTempting: "None.",
        refutation: "The cerebellum holds ~80% of all neurons in the entire human brain (~69 billion).",
      },
    },
  },
  {
    id: "cons-q188",
    number: 188,
    tier: "Intermediate",
    subfield: SF.neuroScientific,
    topic: "Slow-Wave Bistability & Loss of Consciousness in NREM Sleep",
    sourceAnchor: "Marcello Massimini et al., \"Breakdown of Cortical Effective Connectivity During Sleep\" (Science, 2005)",
    stem: "According to Marcello Massimini and Giulio Tononi’s TMS–EEG studies, *why* does deep slow-wave NREM sleep extinguish consciousness even though cortical neurons continue firing vigorously?",
    options: [
      "Because cortical neurons fall into rhythmic *bistable \"UP/DOWN\" states*—so a local TMS pulse triggers a stereotyped global slow-wave *OFF-period* that silences long-range causal dialogue, collapsing both cortical differentiation and integration (low PCI)",
      "Because every neuron in the brain completely stops depolarizing during sleep",
      "Because cerebral arteries freeze solid overnight",
      "Because consciousness escapes out through the ears during REM sleep only",
    ],
    correctIndex: 0,
    correctExplanation:
      "Massimini (2005) solved a puzzling paradox: overall cortical metabolic and firing rates remain quite high during deep NREM sleep, so why do we go dark? TMS reveals that neuromodulatory drops lock cortical neurons into hyperpolarized silent \"DOWN states\" immediately following any excitation—fragmenting rich differentiated cortical communication into brief local or globally uniform slow waves.",
    teachingTakeaway:
      "Sleep isn’t total brain shutdown; it is *cortical bistability* (\"DOWN-states\") shattering the brain’s ability to sustain rich, differentiated dialogue.",
    distractorAnalysis: {
      1: {
        trapName: "Flatline Myth",
        whyTempting: "Laypeople assume sleeping brains turn \"off.\"",
        refutation: "During slow-wave \"UP\" phases, cortical firing rates match waking levels!",
      },
      2: {
        trapName: "Physical Absurdity",
        whyTempting: "None.",
        refutation: "Brain temperature drops slightly during sleep, never freezing.",
      },
      3: {
        trapName: "Folklore Distractor",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
    },
  },
  {
    id: "cons-q189",
    number: 189,
    tier: "Intermediate",
    subfield: SF.neuroScientific,
    topic: "Merker: Subcortical / Midbrain Consciousness Hypothesis",
    sourceAnchor: "Bjorn Merker, \"Consciousness Without a Cerebral Cortex: A Challenge for Neuroscience and Medicine\" (BBS, 2007)",
    stem: "What provocative evidence did Bjorn Merker (2007) present to argue against the consensus that the *cerebral cortex* is strictly necessary for basic sentient consciousness?",
    options: [
      "Proof that plants possess prefrontal workspaces",
      "Discovery of fully conscious human hearts transplanted into robots",
      "Evidence that cortical lesions leave verbal vocabulary completely unaffected",
      "Clinical observations of children born with *hydranencephaly* (near-total absence of cerebral cortex) who nevertheless track caregivers, smile selectively at favorite music, cry when distressed, and show purposeful emotional responsiveness—suggesting brainstem/midbrain structures support primary affective consciousness",
    ],
    correctIndex: 3,
    correctExplanation:
      "Most theories (GNW, IIT, RPT, HOT) assume *some* region of cerebral cortex is essential for consciousness. Merker marshaled comparative neuroanatomy and clinical reports of hydranencephalic children (whose upper midbrain/superior colliculus/periaqueductal gray are intact despite missing cortex) displaying rich waking affective orientation—challenging strict *corticocentrism*.",
    teachingTakeaway:
      "Merker’s anti-corticocentric challenge: If decorticate mammals and hydranencephalic infants orient emotionally and smile selectively, *subcortical midbrain systems* may suffice for primary sentience.",
    distractorAnalysis: {
      0: {
        trapName: "Botanical Nonsense",
        whyTempting: "None.",
        refutation: "Plants have no nervous system or brainstem.",
      },
      1: {
        trapName: "Science Fiction Trap",
        whyTempting: "None.",
        refutation: "Hearts do not harbor conscious minds.",
      },
      2: {
        trapName: "Clinical Falsehood",
        whyTempting: "None.",
        refutation: "Left perisylvian cortical lesions severely impair language (aphasia).",
      },
    },
  },
  {
    id: "cons-q190",
    number: 190,
    tier: "Intermediate",
    subfield: SF.panpsychismMonism,
    topic: "Strawson: Weak vs. Radical (\"Brute\") Emergence",
    sourceAnchor: "Galen Strawson, \"Realistic Monism: Why Physicalism Entails Panpsychism\" (2006)",
    stem: "Why does Galen Strawson insist that *liquidity* emerging from H2O molecules is completely unproblematic, whereas *consciousness* emerging from wholly non-conscious matter would be an impossible miracle?",
    options: [
      "Because liquidity violates physics whereas consciousness obeys thermodynamics",
      "Liquidity is *weak, intelligible emergence*—spatial configuration and hydrogen-bonding forces among molecules *a priori/mechanistically* yield flowing fluid behavior—whereas wholly non-experiential spatio-temporal physics has *zero conceptual bridge* to subjective feel, making \"radical emergence\" *ex nihilo magic*",
      "Because Strawson believes individual water molecules are literally wet and conscious",
      "Because Strawson denies that H2O contains oxygen",
    ],
    correctIndex: 1,
    correctExplanation:
      "Physicalists often deflect panpsychism by saying: \"Individual H2O molecules aren’t wet, yet a bucket of them is wet—so why can’t non-conscious neurons make a conscious brain?\" Strawson replies that wetness/liquidity is *wholly spatial-relational* (how molecules slide past one another), transparently derivable from molecular physics! Subjective experience is *qualitative*, bearing zero comparable mechanistic derivation from pure spatial geometry.",
    teachingTakeaway:
      "The \"Liquid H2O\" analogy fails because wetness is just *molecular sliding* (transparent emergence); consciousness isn’t just *spatial sliding* (radical emergence).",
    distractorAnalysis: {
      0: {
        trapName: "Reversed Premise Trap",
        whyTempting: "None.",
        refutation: "Liquidity follows directly from intermolecular physics.",
      },
      2: {
        trapName: "Micro-Wetness Caricature",
        whyTempting: "None.",
        refutation: "Strawson explicitly agrees single H2O molecules are not wet—using that very fact to *contrast* spatial vs. experiential emergence.",
      },
      3: {
        trapName: "Chemistry Error",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
    },
  },
  {
    id: "cons-q191",
    number: 191,
    tier: "Intermediate",
    subfield: SF.panpsychismMonism,
    topic: "Goff: \"Galileo’s Error\" & Quantitative Exclusion",
    sourceAnchor: "Philip Goff, Galileo’s Error: Foundations for a New Science of Consciousness (2019)",
    stem: "What historical philosophical move does Philip Goff call \"Galileo’s Error,\" and how does it frame the modern Hard Problem?",
    options: [
      "Galileo wrongly believed the Sun orbits the Earth",
      "Galileo refused to look through optical telescopes at Jupiter’s moons",
      "Galileo argued that mathematical geometry cannot describe falling bodies",
      "To build mathematical physics, Galileo deliberately stripped sensory qualities (colors, tastes, feels) out of the physical world and banished them into the conscious \"soul\"—meaning modern physical science was *engineered from day one* to exclude consciousness, so trying to reduce consciousness back to purely quantitative physics is a category error",
    ],
    correctIndex: 3,
    correctExplanation:
      "In *The Assayer* (1623), Galileo split reality into *primary mathematical quantities* (shape, number, motion = physics’ domain) and *secondary sensory qualities* (heat, color, taste = placed inside the perceiving soul). Goff argues physicalists forgot this foundational bargain: physics succeeded brilliantly *precisely by excluding qualitative subjectivity*, so we should embrace Russellian Panpsychism rather than expecting purely quantitative math to swallow qualia.",
    teachingTakeaway:
      "Galileo made physics purely quantitative by *outsourcing* sensory qualities to the mind—explaining why purely mathematical physics cannot easily recapture quality.",
    distractorAnalysis: {
      0: {
        trapName: "Astronomical Inversion",
        whyTempting: "Galileo is famous for astronomy.",
        refutation: "Galileo championed *heliocentrism* (Earth orbiting the Sun), not geocentrism.",
      },
      1: {
        trapName: "Historical Falsehood",
        whyTempting: "None.",
        refutation: "Galileo famously observed the Galilean moons of Jupiter in 1610.",
      },
      2: {
        trapName: "Anti-Math Falsehood",
        whyTempting: "None.",
        refutation: "Galileo proclaimed that the book of nature is written in the language of mathematics.",
      },
    },
  },
  {
    id: "cons-q192",
    number: 192,
    tier: "Intermediate",
    subfield: SF.illusionismTime,
    topic: "Blackmore: The \"Grand Illusion\" of Rich Visual Detail",
    sourceAnchor: "Susan Blackmore, \"There Is No Stream of Consciousness\" (2002) / Consciousness: An Introduction",
    stem: "What empirical findings support Susan Blackmore’s \"Grand Illusion\" view of visual consciousness?",
    options: [
      "People can read fine newspaper text from 40 degrees in their peripheral vision",
      "Visual cortex updates only once every ten minutes",
      "Change blindness, inattentional blindness, and foveal anatomy (sharp color vision exists only in a tiny ~2° central fovea!) show that our intuition of viewing a continuously crisp, panoramic internal movie screen is an illusion—we simply treat the *external world as an outside memory* accessible whenever our eyes saccade",
      "Human eyes have identical sharp cone density across the entire 180-degree retina",
    ],
    correctIndex: 2,
    correctExplanation:
      "Echoing Kevin O’Regan and Alva Noë’s sensorimotor work alongside Dennett, Blackmore argues there is no lush painted canvas in our heads waiting to be admired: outside the tiny fovea, visual acuity and color resolution plunge dramatically, yet because eye saccades dart instantaneously to whatever catches interest, we suffer the *Grand Illusion* that the whole wide scene is concurrently detailed in awareness.",
    teachingTakeaway:
      "Outside a 2° foveal spotlight, vision is coarse—saccadic availability tricks us into imagining a panoramic high-res movie screen inside our skull.",
    distractorAnalysis: {
      0: {
        trapName: "Psychophysics Falsehood",
        whyTempting: "None.",
        refutation: "Peripheral reading at 40° eccentricity is physiologically impossible due to cortical magnification and low cone density.",
      },
      1: {
        trapName: "Time-Scale Absurdity",
        whyTempting: "None.",
        refutation: "Humans make ~3–4 saccadic eye movements *every second*.",
      },
      3: {
        trapName: "Retinal Anatomy Error",
        whyTempting: "It *feels* crisp everywhere.",
        refutation: "Cones pack densely in the central fovea and drop precipitously across the periphery.",
      },
    },
  },
  {
    id: "cons-q193",
    number: 193,
    tier: "Intermediate",
    subfield: SF.illusionismTime,
    topic: "Eagleman & Sejnowski: The Flash-Lag Effect",
    sourceAnchor: "David Eagleman & Terrence Sejnowski, \"Motion Integration and Postdiction in Visual Awareness\" (Science, 2000)",
    stem: "In Eagleman and Sejnowski’s \"Flash-Lag\" experiment, a brief flash aligns physically with a continuously moving ring, yet observers reliably perceive the moving ring *ahead* of the flash. How did their crucial reversal condition settle whether this is *predictive* or *postdictive*?",
    options: [
      "Because motion illusions occur exclusively inside dreams",
      "When the ring *reverses direction or vanishes* immediately *at the instant of the flash*, observers’ perception of where the ring was at the flash depends strictly on **how the ring moves in the ~80 ms AFTER the flash**—proving the visual system uses *postdictive* temporal integration before settling on a conscious percept",
      "Because the moving ring travels faster than light",
      "Because flashes permanently blind the observer’s left eye",
    ],
    correctIndex: 1,
    correctExplanation:
      "Earlier accounts assumed the brain simply *predicts* the ring’s forward motion to compensate for neural transmission delays. Eagleman and Sejnowski flipped the test: if the ring unexpectedly stops or reverses *after* the flash, a purely forward-predictive model couldn’t foresee the sudden reversal—yet conscious perception follows what happens *after* the flash over ~80 ms! Consciousness thus integrates incoming data over a sliding postdictive window.",
    teachingTakeaway:
      "Flash-Lag reversal proves conscious perception of \"when/where X happened\" waits ~80 ms to see what happens *next*—postdiction, not clairvoyant prediction.",
    distractorAnalysis: {
      0: {
        trapName: "State Confound",
        whyTempting: "None.",
        refutation: "Tested in fully awake human observers fixating screens.",
      },
      2: {
        trapName: "Physics Absurdity",
        whyTempting: "None.",
        refutation: "Standard visual speeds are gentle degrees per second on a monitor.",
      },
      3: {
        trapName: "Clinical Injury Trap",
        whyTempting: "None.",
        refutation: "Harmless psychophysics flash stimuli.",
      },
    },
  },
  {
    id: "cons-q194",
    number: 194,
    tier: "Intermediate",
    subfield: SF.indianTraditions,
    topic: "Yogacara: *Alaya-vijnana* (Storehouse Consciousness)",
    sourceAnchor: "Vasubandhu, Trimsika (Thirty Verses); Asanga, Mahayanasamgraha",
    stem: "In Yogacara Buddhism’s eight-consciousness model, why did Asanga and Vasubandhu introduce *Alaya-vijnana* (\"storehouse consciousness\") beneath the six sensory consciousnesses and ego-mind (*klista-manas*)?",
    options: [
      "To explain psychological continuity, latent karmic predispositions (*bijas* / seeds), and how conscious experience resumes after breaks like deep dreamless sleep (*nirodha-samapatti* / coma)—without reintroducing an eternal unchanging substance (*Atman*)",
      "Because Yogacara accepted the eternal *Purusha* of Samkhya philosophy",
      "Because *Alaya-vijnana* is a physical library building in ancient Nalanda",
      "Because Yogacara denied that humans possess visual or auditory experiences",
    ],
    correctIndex: 0,
    correctExplanation:
      "Earlier Buddhist schools struggled to explain how karmic memory and identity persist smoothly across dreamless sleep or meditative cessation if only 6 fleeting sensory consciousnesses exist. Vasubandhu introduced *Alaya-vijnana* as a *constantly changing subliminal stream* (\"flowing like a torrent\") carrying karmic seeds (*vasanas*/*bijas*), satisfying continuity without static Cartesian/Vedantic *Atman*.",
    teachingTakeaway:
      "*Alaya-vijnana* solves Buddhism’s \"continuity across unconscious gaps\" problem via a dynamic subliminal stream—preserving *anatman* (no static soul).",
    distractorAnalysis: {
      1: {
        trapName: "Orthodox Hindu Conflation",
        whyTempting: "Superficially *Alaya* resembles an underlying substratum.",
        refutation: "Yogacara emphasizes *Alaya* is a changing, momentary *stream* (*srotas*), explicitly distinguishing it from eternal unchanging *Atman*/*Purusha*.",
      },
      2: {
        trapName: "Architectural Literalism",
        whyTempting: "\"Storehouse\" metaphor.",
        refutation: "*Alaya* is a subliminal mental stream, not a brick building.",
      },
      3: {
        trapName: "Sensory Denial Trap",
        whyTempting: "None.",
        refutation: "The six sensory consciousnesses (*pravrtti-vijnana*) form levels 1–6 of the eightfold Yogacara system.",
      },
    },
  },
  {
    id: "cons-q195",
    number: 195,
    tier: "Intermediate",
    subfield: SF.indianTraditions,
    topic: "Patanjali’s Yoga Sutras: *Drashta* vs. *Citta-vritti*",
    sourceAnchor: "Patanjali, Yoga Sutras I.2–4",
    stem: "In the opening aphorisms of Patanjali’s *Yoga Sutras* (\"*Yogash citta-vritti-nirodhah*\"), what happens once the fluctuating mental waves (*vrittis*) are stilled?",
    options: [
      "The pure Witness-Seer (*Drashta* / *Purusha*) abides in its own luminous essence (*svarupa*), freeing itself from its habitual false identification (*vritti-sarupyam*) with passing thoughts and emotions",
      "Consciousness disappears permanently into blank lifeless rock",
      "The practitioner instantly forgets how to breathe",
      "The Seer turns into physical clay",
    ],
    correctIndex: 0,
    correctExplanation:
      "Sutras I.3–4 give Patanjali’s core phenomenology of confusion and clarity: ordinarily (`I.4`), the pure Seer appears to *take on the shape* of mental modifications (*vritti-sarupyam itaratra*—e.g., \"I am anxious!\"). When meditative practice quiets those mental ripples (`I.2–3`), consciousness doesn’t vanish into unconsciousness; the Seer abides unobscured in its own pure nature (*svarupe ’vasthanam*).",
    teachingTakeaway:
      "Yoga Sutras I.2–4: Confusing consciousness with fluctuating thoughts is an overlay (*vritti-sarupyam*); quieting the mental lake reveals the clear Seer.",
    distractorAnalysis: {
      1: {
        trapName: "Nihilistic Extinction Trap",
        whyTempting: "*Nirodha* (\"cessation\") sounds like total blackout.",
        refutation: "What ceases are *citta-vrittis* (mental fluctuations), *not* the Witness (*Drashta*), which shines clearly once ripples stop.",
      },
      2: {
        trapName: "Physiological Nonsense",
        whyTempting: "None.",
        refutation: "Pranayama slows and refines breath rather than halting autonomic life.",
      },
      3: {
        trapName: "Materialist Transformation Trap",
        whyTempting: "None.",
        refutation: "Yoga philosophy aligns with Samkhya’s distinction between pure Seer (*Purusha*) and subtle matter (*Prakriti*).",
      },
    },
  },
  {
    id: "cons-q196",
    number: 196,
    tier: "Advanced",
    subfield: SF.indianTraditions,
    topic: "Advaita Three Levels of Reality & Snake-Rope Misattribution",
    sourceAnchor: "Shankara, Adhyasa Bhashya (Introduction to Brahma Sutra Bhashya)",
    stem: "In Advaita Vedanta’s *Satta-traya* (Three Orders of Reality: *Paramarthika*, *Vyavaharika*, *Pratibhasika*), how does the classic \"rope mistaken for a snake in twilight\" analogy illuminate consciousness–world misattribution (*adhyasa*)?",
    options: [
      "Because Shankara denied that mistaken illusions ever cause fear",
      "A non-existent dream/illusion (*Pratibhasika*, the mistaken snake) appears vividly real and triggers genuine physiological fear until clear light reveals its sole substrate is the *rope* (*Vyavaharika*), mirroring how ordinary finite ego-world duality persists pragmatically until non-dual *Paramarthika* realization reveals pure consciousness (*Brahman*) as the sole invariant ground",
      "Because Advaita insists snakes literally evolve from hemp ropes in nature",
      "Because *Paramarthika* refers strictly to empirical physics while *Vyavaharika* refers to pure consciousness",
    ],
    correctIndex: 1,
    correctExplanation:
      "Shankara’s opening *Adhyasa Bhashya* uses *rajju-sarpa* (rope-snake) not to declare the empirical world an arbitrary void, nor to ignore pragmatic reality, but to show *asymmetrical dependence*: the illusory snake cannot appear without a real rope underneath it, yet the rope is wholly unaffected by the superimposed snake! Likewise, finite subject–object experience (*Vyavaharika*) depends upon pure consciousness (*Paramarthika*), though consciousness itself remains untainted.",
    teachingTakeaway:
      "Advaita *Adhyasa* = ontological superimposition: the apparent snake needs the real rope beneath it, while the rope never turns into a snake.",
    distractorAnalysis: {
      0: {
        trapName: "Phenomenological Denial Trap",
        whyTempting: "None.",
        refutation: "Advaita explicitly cites genuine trembling and sweating caused by the illusory snake to show how *epistemic error produces real pragmatic effects*.",
      },
      2: {
        trapName: "Biological Transformation Trap",
        whyTempting: "None.",
        refutation: "The snake is strictly a perceptual *superimposition* (*adhyasa*), not biological transmutation.",
      },
      3: {
        trapName: "Inverted Hierarchy Trap",
        whyTempting: "Three Sanskrit levels can get scrambled.",
        refutation: "*Paramarthika* = ultimate non-dual reality (*Brahman*); *Vyavaharika* = conventional empirical world; *Pratibhasika* = fleeting perceptual/dream illusions.",
      },
    },
  },
  {
    id: "cons-q197",
    number: 197,
    tier: "Advanced",
    subfield: SF.indianTraditions,
    topic: "Nyaya’s Reply to the Infinite Regress in *Anuvyavasaya*",
    sourceAnchor: "Gangesa, Tattvacintamani; Jayanta Bhatta, Nyayamanjari",
    stem: "How do Nyaya defenders of *paraprakashatva* (\"a cognition is made conscious only by a distinct second-order cognition, *anuvyavasaya*\") prevent Dignaga’s dreaded infinite regress of third-, fourth-, and millionth-order cognitions?",
    options: [
      "By quietly adopting Advaita Vedanta’s self-luminous *Sakshi*",
      "By denying that second-order *anuvyavasaya* ever occurs",
      "By dropping the premise that *every* mental state must itself be consciously apprehended: just as an eye can see a pot without seeing itself, a primary cognition (`C1`) becomes conscious via a second-order cognition (`C2`), while `C2` *normally remains unapprehended* unless curiosity prompts a deliberate third-order reflection (`C3`)—exactly matching Rosenthal’s modern HOT defense!",
      "By asserting that human brains contain an infinite physical tower of tiny eyes",
    ],
    correctIndex: 2,
    correctExplanation:
      "Nyaya anticipates David Rosenthal’s reply almost word for word! Dignaga assumes: \"If `C2` illuminates `C1`, what illuminates `C2`?\" Nyaya answers: *nothing needs to illuminate `C2` for `C2` to make `C1` conscious!* `C2` exists as a real cognitive state without itself having to be the object of a `C3`—you only climb to `C3` if you pause to introspect your own introspection, so the regress halts cleanly at step 2.",
    teachingTakeaway:
      "Nyaya stops the regress the exact way Rosenthal stops it: *the higher-order state makes the lower-order state conscious without itself needing to be conscious!*",
    distractorAnalysis: {
      0: {
        trapName: "Sectarian Capitulation Trap",
        whyTempting: "None.",
        refutation: "Nyaya fiercely rejects Advaita and Buddhist *svaprakasha* throughout centuries of debate.",
      },
      1: {
        trapName: "Self-Refutation Trap",
        whyTempting: "None.",
        refutation: "*Anuvyavasaya* is Nyaya’s signature technical mechanism for introspective self-knowledge.",
      },
      3: {
        trapName: "Homunculus Absurdity",
        whyTempting: "Infinite regresses feel homuncular.",
        refutation: "Nyaya *avoids* an infinite stack precisely by stopping at an unapprehended `C2`.",
      },
    },
  },
  {
    id: "cons-q198",
    number: 198,
    tier: "Advanced",
    subfield: SF.hardProblemModal,
    topic: "Organizational Invariance vs. Metaphysical Supervenience",
    sourceAnchor: "David Chalmers, The Conscious Mind (1996), Ch. 7",
    stem: "Why is there NO contradiction between David Chalmers championing *Organizational Invariance* (Fading/Dancing Qualia) AND championing the *Zombie Argument* against physicalism?",
    options: [
      "Because Chalmers forgot in Chapter 7 what he wrote in Chapter 3",
      "Because silicon circuits count as non-physical ectoplasm in Chalmers’s book",
      "Because Organizational Invariance claims zombies actually walk around Earth today",
      "Because Organizational Invariance is a claim about *nomological* (natural-law) invariance *in our actual universe* (psychophysical laws tie fine-grained functional patterns to qualia regardless of carbon vs. silicon), whereas the Zombie Argument concerns *metaphysical* supervenience (showing those psychophysical bridge laws are contingent, not logically forced by physics alone)",
    ],
    correctIndex: 3,
    correctExplanation:
      "Many students get tripped up here! Chalmers holds *both* anti-physicalism (qualia don’t reduce *metaphysically* to physics/function—zombies are possible in another universe with different psychophysical laws) *and* substrate-independent functional invariance *under our actual universe’s fundamental psychophysical laws* (so silicon AI replicating our neural functional organization would genuinely be conscious here on Earth).",
    teachingTakeaway:
      "Chalmers’s dual thesis: *Nomologically* (our universe’s laws), functional organization fixes qualia (so silicon AI can be conscious); *Metaphysically* (all possible worlds), zombies are coherent (so physicalism is false).",
    distractorAnalysis: {
      0: {
        trapName: "Inconsistency Misreading",
        whyTempting: "Looks contradictory until modal strength (*nomological* vs. *metaphysical*) is separated.",
        refutation: "Separating natural laws of our world from logical/metaphysical necessity reconciles both seamlessly.",
      },
      1: {
        trapName: "Substrate Misclassification",
        whyTempting: "None.",
        refutation: "Silicon is standard physical semiconductor matter.",
      },
      2: {
        trapName: "Actuality Confound",
        whyTempting: "None.",
        refutation: "Chalmers holds zombies do NOT exist in our actual universe.",
      },
    },
  },
  {
    id: "cons-q199",
    number: 199,
    tier: "Advanced",
    subfield: SF.hardProblemModal,
    topic: "Shoemaker: Asymmetric Color Spaces & Absent vs. Inverted Qualia",
    sourceAnchor: "Sydney Shoemaker, \"The Inverted Spectrum\" (1982); C.L. Hardin (1988)",
    stem: "Why have color scientists (like C.L. Hardin) and functionalists (like Sydney Shoemaker) argued that *asymmetries* in human color quality space (e.g., more distinguishable shades of red/yellow than dark blue, or unique hues vs. binary hues) complicate naive Red-Green Spectrum Inversion?",
    options: [
      "Because Shoemaker rejected all forms of mental state functionalism",
      "Because swapping *red* and *green* or *yellow* and *blue* changes which colors feel \"warm vs. cool,\" how many intermediate steps exist between unique hues, and lightness/saturation contours—making a behaviorally *undetectable* spectrum inversion structurally impossible if functional roles track full color-space geometry",
      "Because human beings see only three fixed colors with zero brightness gradations",
      "Because red and green have identical electromagnetic wavelengths",
    ],
    correctIndex: 1,
    correctExplanation:
      "In real Munsell/CIELAB human color space, \"purple-to-red\" and \"yellow-to-blue\" are *not* symmetrical spheres! Yellow is intrinsically bright while dark blue cannot look light-yellowish; red–green and yellow–blue axes have different step-counts and warmth associations. Thus a simple spectrum flip would leak out into altered psychophysical similarity judgments—pushing Shoemaker to distinguish *behavioral detectability* from narrow qualitative shifts.",
    teachingTakeaway:
      "Real human color-space geometry is lopsided, not a symmetrical wheel—so naive spectrum swaps would fail psychophysical similarity tests.",
    distractorAnalysis: {
      0: {
        trapName: "Historical Error",
        whyTempting: "None.",
        refutation: "Shoemaker is a classic *functionalist* trying to refine functionalism to handle qualia thoughtfully.",
      },
      2: {
        trapName: "Perceptual Falsehood",
        whyTempting: "None.",
        refutation: "Normal trichromats discriminate millions of color combinations across hue, saturation, and brightness.",
      },
      3: {
        trapName: "Physics Falsehood",
        whyTempting: "None.",
        refutation: "Green peaks near ~530 nm while red extends past ~620 nm.",
      },
    },
  },
  {
    id: "cons-q200",
    number: 200,
    tier: "Advanced",
    subfield: SF.maryPhysicalism,
    topic: "Lewis’s \"Phenomenal Information\" Paradox Against Dualism",
    sourceAnchor: "David Lewis, \"What Experience Teaches\" (1988)",
    stem: "In defending the Ability Hypothesis, why did David Lewis turn the tables on Jackson by proposing the \"Phenomenal Information\" paradox against non-physical qualia?",
    options: [
      "Lewis proved that information theory forbids black-and-white televisions",
      "Lewis claimed dualists must deny the existence of books",
      "Lewis argued Mary could gain red-recognition ability solely by reading more physics",
      "Lewis argued that *even if dualism were true* and non-physical qualia existed, merely learning a brand-new *non-physical propositional fact* wouldn’t explain how Mary suddenly acquires practical imaginative and recognitional *abilities*—showing that *know-how*, not extra non-physical facts, does the real explanatory work either way!",
    ],
    correctIndex: 3,
    correctExplanation:
      "Lewis’s clever counter-judo: suppose we magically beamed a non-physical *fact* (\"Aha, *that’s* non-physical qualia-X!\") into Mary’s mind *without* altering her neural visual-imagery circuits. Could she suddenly *imagine* red or *recognize* tomatoes on sight? No—propositional facts (even ghostly ones!) don’t automatically confer motor/sensory *skills*! Conversely, once you grant she gets those *abilities*, you don’t need non-physical facts at all.",
    teachingTakeaway:
      "Lewis’s counter-move: Even non-physical facts wouldn’t give Mary her *imaginative/recognitional skills*—and once she has the skills, extra non-physical facts look redundant.",
    distractorAnalysis: {
      0: {
        trapName: "Technology Nonsense",
        whyTempting: "None.",
        refutation: "Black-and-white monitors merely frame Mary’s room.",
      },
      1: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
      2: {
        trapName: "Type-A Confusion",
        whyTempting: "Dennett says complete physical knowledge suffices.",
        refutation: "Unlike Dennett’s RoboMary, Lewis *grants* Mary could NOT acquire the imaginative ability inside the black-and-white room—he denies that the gain is *propositional knowledge-that*.",
      },
    },
  },
  {
    id: "cons-q201",
    number: 201,
    tier: "Advanced",
    subfield: SF.maryPhysicalism,
    topic: "Alter: Phenomenal Concepts & Essential Mode of Presentation",
    sourceAnchor: "Torin Alter, \"On the Conditional Analysis of Phenomenal Concepts\" (2009); Nida-Rümelin (2007)",
    stem: "Why does Torin Alter argue that the Phenomenal Concept Strategy (PCS) still fails against Mary’s Room if phenomenal concepts reveal the *essential qualitative nature* of their referent directly?",
    options: [
      "Because unlike accidental descriptions (\"morning star\"), an *acquaintance-based phenomenal concept* presents its referent *directly via its intrinsic phenomenal essence*—so if Mary truly knew *every* essential property of color vision inside her room, there could not be a brand-new intrinsic nature left over for her new concept to reveal!",
      "Because Alter believes Mary never learns any science inside her room",
      "Because Alter rejects the existence of concepts altogether",
      "Because PCS compares \"pain = C-fiber firing\" to \"Hesperus = Phosphorus,\" where both names have superficial accidental descriptions",
    ],
    correctIndex: 0,
    correctExplanation:
      "In standard Fregean cases (Clark Kent vs. Superman), neither mode of presentation exhausts the essence of the person—each relies on contingent outward traits. Yet phenomenal concepts don’t pick out pain via contingent external markers; they reveal *what pain essentially IS* (its felt hurtfulness). Thus Alter (and Chalmers/Nida-Rümelin) argues that if Mary learns a genuinely *new essential property* upon exit, it cannot be one of the purely structural physical properties she already mastered completely.",
    teachingTakeaway:
      "Fregean tricks (\"Clark Kent = Superman\") rely on *superficial contingent guises*; phenomenal concepts directly expose *essential qualitative feel*, blocking easy Fregean reduction.",
    distractorAnalysis: {
      1: {
        trapName: "Premise Violation Trap",
        whyTempting: "None.",
        refutation: "Alter upholds Jackson’s full physical-omniscience setup.",
      },
      2: {
        trapName: "Eliminativist Misreading",
        whyTempting: "None.",
        refutation: "Alter engages conceptual semantics closely without rejecting concepts.",
      },
      3: {
        trapName: "Pro-PCS Setup Trap",
        whyTempting: "PCS *does* use Hesperus = Phosphorus analogies.",
        refutation: "That states the PCS move itself, not Alter’s critique explaining *why* that analogy breaks down for phenomenal concepts.",
      },
    },
  },
  {
    id: "cons-q202",
    number: 202,
    tier: "Advanced",
    subfield: SF.maryPhysicalism,
    topic: "Levine vs. Loar: Conceptual Opacity & Non-Descriptive Reference",
    sourceAnchor: "Joseph Levine, Purple Haze: The Puzzle of Consciousness (2001), Ch. 3",
    stem: "Why does Joseph Levine remain skeptical even of Brian Loar’s Type-B \"recognitional phenomenal concept\" defense, calling our ignorance of mind–brain identity uniquely *opaque*?",
    options: [
      "Because Loar endorsed Cartesian substance dualism",
      "Because physicalists already proved brain states equal water molecules",
      "Because for ordinary chemical reductions (water = H2O), once you know *how* H2O fills the \"watery-stuff\" role, the identity becomes *transparently intelligible*; whereas for Loar’s recognitional concepts, the identity \"pain = C-fibers\" offers *zero substantive mode of presentation* linking the feel to the firing—leaving the identity *gappy and brute*",
      "Because Levine denies that water is composed of hydrogen and oxygen",
    ],
    correctIndex: 2,
    correctExplanation:
      "In *Purple Haze* (2001), Levine dissects Loar’s claim that phenomenal concepts refer *directly* without a substantive descriptive sense (\"thin\" demonstrative pointers). Levine objects that if your phenomenal concept has *no* descriptive content beyond pointing blindly (\"that feel\"), it still doesn’t *explain* why THAT feel attaches to *those* neurons rather than anything else—so the Explanatory Gap remains untouched.",
    teachingTakeaway:
      "Saying \"my phenomenal concept points blindly at C-fibers\" doesn’t *close* the explanatory gap—it just baptizes the gap as a semantic quirk.",
    distractorAnalysis: {
      0: {
        trapName: "Position Reversal",
        whyTempting: "None.",
        refutation: "Brian Loar was one of the foremost architects of *Type-B physicalism*.",
      },
      1: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
      3: {
        trapName: "Science Denial Trap",
        whyTempting: "None.",
        refutation: "Levine uses Water = H2O as his canonical example of *successful* reductive explanation.",
      },
    },
  },
  {
    id: "cons-q203",
    number: 203,
    tier: "Advanced",
    subfield: SF.accessOverflow,
    topic: "Sligte et al.: Fragile Visual Short-Term Memory (VSTM)",
    sourceAnchor: "Ilja Sligte, Scholte & Lamme, \"Are There Multiple Visual Short-Term Memory Stores?\" (PLoS ONE, 2008)",
    stem: "What intermediate memory store did Ilja Sligte, Steven Scholte, and Victor Lamme discover between fleeting *iconic memory* and capacity-limited *visual working memory (VWM)*?",
    options: [
      "Procedural bicycle-riding muscle memory",
      "Infinite-capacity decades-long episodic autobiographical memory",
      "A high-capacity (~16+ item), object-based **\"fragile VSTM\"** lasting up to ~4 seconds after display offset—surviving light-masking yet instantly *overwritten* by new visual patterns—which Lamme and Block link to unaccessed phenomenal experience",
      "Unconscious cerebellar motor timing lasting 2 milliseconds",
    ],
    correctIndex: 2,
    correctExplanation:
      "Using retro-cues delivered *up to 1–4 seconds after stimulus offset* (long after retinal/iconic persistence decays!), Sligte et al. showed subjects retain high-capacity object representations (~3× larger than standard ~4-item VWM) that survive simple flashes yet are wiped out by structured pattern masks. Block and Lamme treat fragile VSTM as strong behavioral evidence for high-capacity visual consciousness overflowing prefrontal working-memory access.",
    teachingTakeaway:
      "Fragile VSTM (Sligte/Lamme): high-capacity, lasts seconds past iconic decay, erased by new competing shapes—a key neural/behavioral pillar for Overflow.",
    distractorAnalysis: {
      0: {
        trapName: "Non-Declarative Motor Distractor",
        whyTempting: "None.",
        refutation: "Procedural memory is non-visual basal-ganglia/cerebellar motor skill.",
      },
      1: {
        trapName: "Long-Term Episodic Confound",
        whyTempting: "None.",
        refutation: "Fragile VSTM decays within ~4 seconds and is overwritten immediately by new patterned displays.",
      },
      3: {
        trapName: "Scale Error",
        whyTempting: "None.",
        refutation: "Fragile VSTM is cortical visual memory persisting up to ~4 seconds.",
      },
    },
  },
  {
    id: "cons-q204",
    number: 204,
    tier: "Advanced",
    subfield: SF.accessOverflow,
    topic: "Overgaard & Timmermans: Perceptual Awareness Scale (PAS)",
    sourceAnchor: "Morten Overgaard et al. (2006); Ramsøy & Overgaard (2004)",
    stem: "Why was the 4-point *Perceptual Awareness Scale* (PAS: 1 = no experience, 2 = brief glimpse, 3 = almost clear, 4 = clear experience) developed as a methodological alternative to binary \"Seen vs. Unseen\" reports?",
    options: [
      "To prove that binary seen/unseen cutoffs mask genuine *graded* partial experiences (\"brief glimpses\"), often making consciousness look falsely all-or-none (like GNW ignition) when subjective phenomenology actually varies continuously",
      "To measure patients’ eyesight prescription for reading glasses",
      "Because subjects cannot count higher than four",
      "To eliminate all subjective reports from psychology altogether",
    ],
    correctIndex: 0,
    correctExplanation:
      "When forced into binary `Seen / Unseen` responses, cautious subjects press `Unseen` for vague \"brief glimpses,\" inflating spurious claims of *unconscious* perception (blindsight-like effects) and creating an artificial illusion of a sharp step-function ignition! With PAS, Overgaard found that trials rated `2` (\"weak glimpse\") carry above-chance discrimination while genuine `1` (\"no experience at all\") often drops to chance—supporting graded sensory models.",
    teachingTakeaway:
      "Binary \"seen/unseen\" forces subjects to lump faint glimpses into \"unseen\"—PAS uncovers *graded* phenomenology and exposes false claims of \"completely unconscious perception.\"",
    distractorAnalysis: {
      1: {
        trapName: "Optometry Distractor",
        whyTempting: "None.",
        refutation: "PAS measures *metacognitive/phenomenal clarity*, not optical refraction.",
      },
      2: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Four points capture clean behavioral calibration from none -> glimpse -> almost clear -> clear.",
      },
      3: {
        trapName: "Heterophenomenology Extremism",
        whyTempting: "None.",
        refutation: "PAS explicitly *refines* first-person introspective reporting rather than abandoning it.",
      },
    },
  },
  {
    id: "cons-q205",
    number: 205,
    tier: "Advanced",
    subfield: SF.accessOverflow,
    topic: "Dehaene: Masked Subliminal Priming vs. Conscious Report",
    sourceAnchor: "Stanislas Dehaene et al., \"Imaging Unconscious Semantic Priming\" (Nature, 1998)",
    stem: "What did Stanislas Dehaene’s classic masked-number priming experiments (e.g., flashing an invisible masked `4` for 43 ms before a visible target `3` asking \"greater or less than 5?\") establish about unconscious processing?",
    options: [
      "Unconscious digits are consciously remembered for 24 hours",
      "Only conscious stimuli can ever speed up human reaction times",
      "Subliminal stimuli cannot activate visual cortex at all",
      "Unconscious masked stimuli can travel all the way through *semantic categorization and motor preparation* (priming faster/slower finger button-presses and triggering lateralized motor EEG potentials) WITHOUT reaching conscious awareness or global fronto-parietal ignition",
    ],
    correctIndex: 3,
    correctExplanation:
      "Dehaene et al. (1998) shattered the old assumption that unconscious processing stops at raw edges/pixels: an unseen masked digit `4` (or word `FOUR`) covertly triggered *numerical semantic comparison* (\"less than 5\") and measurable motor-cortex preparation (`LRP` + fMRI)! Yet unlike conscious numbers, masked activation stayed transient and failed to ignite the long-range fronto-parietal global workspace.",
    teachingTakeaway:
      "Dehaene’s subliminal priming proves semantic categorization and motor priming can run *unconsciously*—the signature of consciousness is *global broadcast*, not complex feature extraction.",
    distractorAnalysis: {
      0: {
        trapName: "Episodic Persistence Error",
        whyTempting: "None.",
        refutation: "Subliminal priming decays within hundreds of milliseconds and cannot sustain durable explicit memory.",
      },
      1: {
        trapName: "Pre-1990s Dogma Trap",
        whyTempting: "None.",
        refutation: "Masked priming robustly alters reaction times by 20–50 ms.",
      },
      2: {
        trapName: "Early Cutoff Myth",
        whyTempting: "Older models thought unconscious processing stopped in retina/V1.",
        refutation: "Dehaene showed subliminal activation propagates through ventral semantic pathways and motor cortex.",
      },
    },
  },
  {
    id: "cons-q206",
    number: 206,
    tier: "Advanced",
    subfield: SF.accessOverflow,
    topic: "IIT on Split-Brain & Exclusion of Weak Bridges",
    sourceAnchor: "Giulio Tononi, \"Consciousness as Integrated Information: A Provisional Manifesto\" (2008)",
    stem: "How does Integrated Information Theory’s *Exclusion Postulate* predict an *abrupt all-or-none bifurcation* from ONE unified consciousness into TWO separate consciousnesses during progressive corpus callosum sectioning?",
    options: [
      "Because IIT denies that white-matter tracts play any role in integration",
      "Because as callosal fibers are progressively cut, the whole bi-hemispheric Φ drops; the moment whole-brain Φ dips BELOW the local Φ of each isolated hemisphere separately, Exclusion dictates that the overarching single mind vanishes and *two maximal local complexes* (`Φ_max` left and `Φ_max` right) take over!",
      "Because IIT predicts cutting the corpus callosum makes both hemispheres go permanently unconscious",
      "Because IIT predicts cutting the corpus callosum creates ten million micro-minds",
    ],
    correctIndex: 1,
    correctExplanation:
      "Under IIT’s Exclusion Postulate, overlapping nested systems cannot all be separately conscious at once—only the local maximum of Φ wins! While the corpus callosum is intact, the unified bi-hemispheric cortex achieves higher Φ than either hemisphere alone (`Φ_whole > Φ_L, Φ_R`). Once callosotomy cuts enough interhemispheric bandwidth that `Φ_whole < Φ_L` and `Φ_R`, the single overarching subject abruptly splits into two independent maximal complexes—offering a quantitative answer to Nagel’s split-brain counting puzzle.",
    teachingTakeaway:
      "IIT turns Nagel’s split-brain paradox into a clean phase transition: when `Φ_whole` drops below `Φ_left` and `Φ_right`, one `Φ_max` bifurcates cleanly into two.",
    distractorAnalysis: {
      0: {
        trapName: "Anti-Connectivity Error",
        whyTempting: "None.",
        refutation: "Effective causal connectivity via white-matter tracts directly governs Φ.",
      },
      2: {
        trapName: "Total Unconsciousness Error",
        whyTempting: "None.",
        refutation: "Split-brain patients remain fully awake and articulate after surgery.",
      },
      3: {
        trapName: "Fragmentation Extremism",
        whyTempting: "None.",
        refutation: "Each intact hemisphere retains dense intra-hemispheric thalamocortical integration (`Φ_L`, `Φ_R`), preventing infinite shattering.",
      },
    },
  },
  {
    id: "cons-q207",
    number: 207,
    tier: "Advanced",
    subfield: SF.representationalHot,
    topic: "Dretske: Systemic vs. Acquired Representation",
    sourceAnchor: "Fred Dretske, Naturalizing the Mind (1995), Ch. 1–2",
    stem: "In Fred Dretske’s *Naturalizing the Mind*, why does he distinguish **systemic** (phylogenetically fixed) representation from **acquired** (learned cognitive) representation when explaining sensory qualia?",
    options: [
      "Because acquired representations are non-physical whereas systemic ones are physical",
      "Because systemic representations apply only to legal systems",
      "Because humans have zero learned beliefs",
      "Because *phenomenal qualia* correspond to *systemic* (evolutionarily hardwired, analog) representational functions that stay constant even when your *acquired* cognitive beliefs change—explaining why the Müller-Lyer arrows *still look unequal* even after you learn with a ruler that they are equal!",
    ],
    correctIndex: 3,
    correctExplanation:
      "A classic puzzle for Representationalism: if seeing equals believing/representing, why doesn’t knowing the Müller-Lyer lines are equal make them *look* equal? Dretske answers via two layers of representation: your *sensory transducer* carries **systemic** evolutionary indicator functions (representing line-length non-conceptually as unequal—producing the illusion!), while your **acquired** conceptual belief system simultaneously represents them as equal (\"cognitive impenetrability\").",
    teachingTakeaway:
      "Dretske’s Systemic vs. Acquired split solves perceptual persistence: sensory illusions obey hardwired *systemic* evolutionary indicators, immune to *acquired* ruler-beliefs.",
    distractorAnalysis: {
      0: {
        trapName: "Dualist Split Trap",
        whyTempting: "None.",
        refutation: "Both systemic and acquired representations are wholly naturalistic teleofunctional states in Dretske’s book.",
      },
      1: {
        trapName: "Legal Literalism",
        whyTempting: "None.",
        refutation: "\"Systemic\" means belonging to the biological sensory *system’s* evolutionary design.",
      },
      2: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Acquired conceptual learning is central to Dretske’s cognitive half of the mind.",
      },
    },
  },
  {
    id: "cons-q208",
    number: 208,
    tier: "Advanced",
    subfield: SF.representationalHot,
    topic: "Carruthers & Carrasco: Attention’s Effect on Phenomenal Appearance",
    sourceAnchor: "Marisa Carrasco et al., \"Attention Alters Appearance\" (Nature Neuroscience, 2004); Ned Block (2010)",
    stem: "In Marisa Carrasco’s famous psychophysical experiment, covertly cueing attention to one of two identical low-contrast Gabor patches makes the attended patch *look higher in contrast* than the unattended one. Why does this create a subtle puzzle for pure Transparency Representationalism?",
    options: [
      "Because subjects close one eye whenever cued",
      "Because Gabor patches contain zero contrast differences across experiments",
      "Because attentional contrast gain *alters the subjective visual appearance* even though the external physical contrast on the screen never changed—forcing pure externalist representationalists to explain whether attention *falsely misrepresents* the world’s contrast or reveals non-transparent internal phenomenal gain (\"mental paint\")",
      "Because attending to a screen physically increases monitor wattage",
    ],
    correctIndex: 2,
    correctExplanation:
      "Carrasco et al. (2004) showed endogenous/exogenous spatial attention boosts apparent contrast! Externalist transparency theorists like Tye must treat attended vision as *systematically misrepresenting* external contrast as ~6% higher than reality; internalists like Block argue it shows internal sensory gain (*mental paint / modulation of representation vehicle*) directly shapes phenomenal appearance.",
    teachingTakeaway:
      "Carrasco’s Attention-Alters-Appearance test: If attention boosts felt contrast without changing the physical patch, does experience *misrepresent* external contrast or expose *internal mental paint*?",
    distractorAnalysis: {
      0: {
        trapName: "Eye-Movement Confound",
        whyTempting: "Good psychophysics controls fixation.",
        refutation: "Carrasco used fast pre-cues (<120 ms) with strict fixation monitoring so *covert* attention shifted without saccades or winking.",
      },
      1: {
        trapName: "Methodological Error",
        whyTempting: "None.",
        refutation: "Carrasco systematically titrated test vs. standard patch contrasts to measure the exact Point of Subjective Equality shift.",
      },
      3: {
        trapName: "Psychokinesis Distractor",
        whyTempting: "None.",
        refutation: "Screen luminance and physical Michelson contrast remain strictly invariant.",
      },
    },
  },
  {
    id: "cons-q209",
    number: 209,
    tier: "Advanced",
    subfield: SF.representationalHot,
    topic: "Pain Affect & Imperativism vs. Descriptive Representationalism",
    sourceAnchor: "Colin Klein, What the Body Commands (2015); Michael Tye (1995); Murat Aydede (2009)",
    stem: "Why do ordinary *pain* and *orgasm* challenge classic \"indicative/descriptive\" First-Order Representationalism (\"pain merely represents tissue damage at the toe\"), motivating Colin Klein’s *Imperativist* theory?",
    options: [
      "Because Klein argues language teachers invent all bodily pains",
      "Because descriptive tracking of tissue damage leaves out why pain *hurts/demands urgent action* (and ignores pain asymbolia patients who recognize \"damaged tissue\" without feeling suffering)—so Imperativists analyze pain’s awful phenomenology not as describing damage, but as an urgent bodily **command** (\"Protect the toe / stop doing that!\")",
      "Because pain actually occurs in outer space rather than in feet",
      "Because pain asymbolia patients have zero working neurons in their cortex",
    ],
    correctIndex: 1,
    correctExplanation:
      "If pain simply *described* tissue damage like a thermometer, why doesn’t reading \"broken ankle\" on an X-ray hurt? And why do *pain asymbolia* patients (insular cortex damage) accurately identify pinprick intensity and bodily injury (\"Yes, that hurts sharply\") while feeling *zero* distress or urge to pull away? Tye adds \"representing damage *as bad*\"; Colin Klein and Manolo Martínez pivot to **Imperativism**: pain’s phenomenal urgency is *imperative* content—commanding protective inaction/withdrawal.",
    teachingTakeaway:
      "Pain Asymbolia exposes flat descriptive representationalism: knowing \"toe damaged\" ≠ *suffering*! Imperativism models pain’s sting as an urgent neural *command*, not a dry map.",
    distractorAnalysis: {
      0: {
        trapName: "Social Constructivist Caricature",
        whyTempting: "None.",
        refutation: "Imperativism treats bodily pain commands as deeply biological evolutionary signals.",
      },
      2: {
        trapName: "Spatial Nonsense",
        whyTempting: "None.",
        refutation: "Pain is somatotopically localized within bodily space.",
      },
      3: {
        trapName: "Total Lesion Trap",
        whyTempting: "None.",
        refutation: "Pain asymbolia typically stems from focal insular/limbic disconnection while primary somatosensory discrimination stays intact.",
      },
    },
  },
  {
    id: "cons-q210",
    number: 210,
    tier: "Advanced",
    subfield: SF.representationalHot,
    topic: "Zahavi: Minimal Self (*For-Me-Ness*) vs. Narrative Self",
    sourceAnchor: "Dan Zahavi, Self and Other (2014); Shaun Gallagher (2000)",
    stem: "In phenomenological philosophy of mind, how does Dan Zahavi distinguish the **Minimal / Core Self** (*for-me-ness*) from the **Narrative Self**?",
    options: [
      "The Narrative Self is an autobiographically constructed life-story built through memory, language, and social norms; the Minimal Self is the *intrinsic first-personal givenness (\"for-me-ness\") built into every phenomenal experience itself*—present even in infants and non-verbal perceptual flashes before any life story exists",
      "The Minimal Self is a fictional book written by a therapist; the Narrative Self is an unconscious spinal reflex",
      "Zahavi denies that any experience has first-personal subjectivity",
      "Both terms are synonyms for third-person fMRI blood-flow signals",
    ],
    correctIndex: 0,
    correctExplanation:
      "Following Shaun Gallagher’s 2000 distinction, Zahavi argues that even if Dennett’s \"center of narrative gravity\" explains our *autobiographical* identity, it presupposes a deeper *experiential* selfhood: every taste of coffee or sharp toothache is already given *to me / as mine* pre-reflectively, prior to storytelling or reflective introspection.",
    teachingTakeaway:
      "Narrative Self = biographical story (\"Who am I in life?\"); Minimal Self = structural *for-me-ness* (\"To whom is this toothache happening right now?\").",
    distractorAnalysis: {
      1: {
        trapName: "Swapped Definitions Trap",
        whyTempting: "Mixes up minimal vs. narrative.",
        refutation: "The *Narrative* self is the constructed biographical story; the *Minimal* self is basic pre-reflective experiential *mineness*.",
      },
      2: {
        trapName: "No-Self Caricature",
        whyTempting: "Zahavi debates Buddhist *anatman* scholars carefully.",
        refutation: "Zahavi famously champions *for-me-ness* as an essential structural invariant of every conscious experience.",
      },
      3: {
        trapName: "Neuro-Reductionist Trap",
        whyTempting: "None.",
        refutation: "Both are phenomenological structures of subjectivity, not raw vascular signals.",
      },
    },
  },
  {
    id: "cons-q211",
    number: 211,
    tier: "Advanced",
    subfield: SF.neuroScientific,
    topic: "Boly et al. vs. Odegaard, Knight & Lau: Prefrontal Lesion Debate",
    sourceAnchor: "Boly et al. (2017) vs. Odegaard, Knight & Lau (2017), Journal of Neuroscience",
    stem: "In the high-profile *Journal of Neuroscience* exchange (\"Are the Neural Correlates of Consciousness in the Front or in the Back of the Cerebral Cortex?\"), what clinical evidence did Boly, Massimini, and Tononi marshal against prefrontal-centric theories like GNW and HOT?",
    options: [
      "Massive bilateral *prefrontal lobe resections* (from tumors, trauma, or psychosurgery) often leave basic waking visual, auditory, and painful *phenomenal consciousness* remarkably intact (impairing planning/executive control instead), whereas focal posterior lesions wipe out specific phenomenal modalities (e.g., cortical color blindness, face/motion blindness)",
      "Removing the prefrontal cortex gives patients 360-degree vision out of the back of their heads",
      "Prefrontal lesions instantly eliminate all deep-sleep slow waves permanently",
      "Posterior cortical lesions improve visual contrast sensitivity",
    ],
    correctIndex: 0,
    correctExplanation:
      "Boly et al. (2017) argued that if prefrontal cortex were strictly necessary for conscious experience (as GNW/HOT suggest), extensive bilateral frontal lobectomies should plunge patients into vegetative darkness—yet patients remain vividly awake and sentient (suffering dysexecutive deficits, not blindness or analgesia!). Odegaard, Knight & Lau countered that *complete* total bilateral prefrontal ablation *does* cause akinetic mutism/unresponsiveness, and partial frontal resections spare intact adjacent frontal/insular networks.",
    teachingTakeaway:
      "Front vs. Back NCC showdown: Posterior lesions wipe out *specific qualia* (achromatopsia, akinetopsia); broad frontal lesions shatter *executive planning* while often sparing raw experience.",
    distractorAnalysis: {
      1: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
      2: {
        trapName: "Sleep Architecture Error",
        whyTempting: "None.",
        refutation: "Unrelated to slow-wave disappearance.",
      },
      3: {
        trapName: "Inverted Lesion Effect",
        whyTempting: "None.",
        refutation: "Posterior cortical lesions *destroy* visual/sensory modalities (e.g., V4 lesions cause cerebral achromatopsia).",
      },
    },
  },
  {
    id: "cons-q212",
    number: 212,
    tier: "Advanced",
    subfield: SF.neuroScientific,
    topic: "Mashour & Hudetz: Anesthesia & Top-Down Feedback Disruption",
    sourceAnchor: "George Mashour & Anthony Hudetz, \"Neural Correlates of Unconsciousness in Large-Scale Brain Networks\" (TINS, 2018)",
    stem: "Across chemically diverse general anesthetics (propofol, sevoflurane, ketamine), what shared network-level neural breakdown consistently tracks loss of conscious connectedness?",
    options: [
      "Total cessation of all bottom-up auditory nerve impulses to the thalamus",
      "Disruption of long-range **fronto-parietal and thalamocortical top-down feedback connectivity**—especially high-frequency cortical communication and posterior-anterior effective integration—even while primary sensory cortex (`V1/A1`) still responds briskly to local stimuli!",
      "Complete halting of heartbeats during every surgery",
      "Selective destruction of peripheral touch receptors in the fingertips",
    ],
    correctIndex: 1,
    correctExplanation:
      "George Mashour’s team demonstrated a crucial functional asymmetry under propofol, sevoflurane, and ketamine: *feedforward* sensory arrival in primary auditory/visual cortex (`A1/V1`) stays largely preserved, whereas *top-down feedback* connectivity from frontal/parietal hubs back to sensory regions collapses—explaining why the brain receives sensory inputs yet fails to integrate them into conscious experience (converging with both GNW and RPT!).",
    teachingTakeaway:
      "Anesthesia doesn’t unplug the retina or ear from primary cortex; it selectively severs *recurrent feedback* across higher cortical networks.",
    distractorAnalysis: {
      0: {
        trapName: "Subcortical Block Myth",
        whyTempting: "Early theories thought the thalamus closed a literal gate.",
        refutation: "Evoked potentials confirm sensory signals still penetrate primary sensory cortex under deep anesthesia; *cortico-cortical feedback* is what breaks.",
      },
      2: {
        trapName: "Physiological Nonsense",
        whyTempting: "None.",
        refutation: "Cardiac output continues safely under anesthesia.",
      },
      3: {
        trapName: "Peripheral Nerve Block Confusion",
        whyTempting: "Local anesthetics like lidocaine block peripheral nerves.",
        refutation: "*General* anesthetics act centrally on cortical/thalamic GABA/NMDA networks.",
      },
    },
  },
  {
    id: "cons-q213",
    number: 213,
    tier: "Advanced",
    subfield: SF.neuroScientific,
    topic: "Northoff: Temporo-Spatial Theory of Consciousness (TTC)",
    sourceAnchor: "Georg Northoff & Zirui Huang, \"How Do the Brain’s Time and Space Mediate Consciousness?\" (Neuroscience & Biobehavioral Reviews, 2017)",
    stem: "How does Georg Northoff’s *Temporo-Spatial Theory of Consciousness (TTC)* shift emphasis compared to stimulus-triggered theories like GNW or RPT?",
    options: [
      "Northoff denies that resting-state fMRI or EEG fluctuations exist",
      "Northoff locates all conscious timing strictly in the pancreas",
      "Northoff focuses on how the brain’s *spontaneous resting-state spatiotemporal architecture* (intrinsic neural timescales, infraslow wave phases, and scale-free dynamics *prior* to stimulus onset) actively *predisposes and aligns* incoming stimuli into conscious awareness (\"temporo-spatial nestedness\")",
      "Northoff claims consciousness is purely an illusion caused by wristwatches",
    ],
    correctIndex: 2,
    correctExplanation:
      "Most experimental paradigms reset time to `t = 0` at stimulus flash and ignore what the brain was already doing! Northoff’s TTC highlights four temporo-spatial mechanisms (*nestedness, alignment, expansion, globalization*) showing that *pre-stimulus spontaneous infraslow oscillation phases and intrinsic timescales* predict whether an identical threshold stimulus reaches consciousness—treating consciousness as grounded in ongoing brain–world temporo-spatial dynamics.",
    teachingTakeaway:
      "TTC looks *before* the stimulus (`t < 0`): consciousness depends on how stimulus timing locks onto the brain’s ongoing spontaneous *temporo-spatial rhythms*.",
    distractorAnalysis: {
      0: {
        trapName: "Empirical Inversion",
        whyTempting: "None.",
        refutation: "Spontaneous resting-state activity is the entire backbone of Northoff’s framework.",
      },
      1: {
        trapName: "Anatomical Nonsense",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
      3: {
        trapName: "Timepiece Literalism",
        whyTempting: "None.",
        refutation: "Temporo-spatial refers to neural intrinsic timescales and global functional topology.",
      },
    },
  },
  {
    id: "cons-q214",
    number: 214,
    tier: "Advanced",
    subfield: SF.neuroScientific,
    topic: "Cleeremans: The Radical Plasticity Thesis",
    sourceAnchor: "Axel Cleeremans, \"Consciousness: The Radical Plasticity Thesis\" (2011)",
    stem: "What provocative developmental thesis does Axel Cleeremans propose in his \"Radical Plasticity Thesis\"?",
    options: [
      "Human skulls literally turn into soft synthetic plastic during sleep",
      "Newborn babies cannot feel pain or warmth until age eighteen",
      "Learning prevents the brain from ever forming mental representations",
      "Consciousness is NOT an innate fixed light switched on automatically by anatomy; rather, the brain *continuously learns to be conscious* over development by building higher-order neural networks that predict and *re-describe* its own first-order states as a result of lifelong experience",
    ],
    correctIndex: 3,
    correctExplanation:
      "Bridging Higher-Order Thought with connectionist learning, Cleeremans argues consciousness is something the brain *does and learns through experience* (\"the brain’s theory about itself\"): as first-order pathways become stable and predictable through repeated interaction, meta-cognitive layers learn to re-represent their quality, stability, and strength—yielding subjective awareness dynamically rather than via static innate hardware.",
    teachingTakeaway:
      "Radical Plasticity Thesis = consciousness isn’t a pre-installed bulb; the brain *learns to become aware* by training meta-representations on its own activity.",
    distractorAnalysis: {
      0: {
        trapName: "Polymer Literalism",
        whyTempting: "None.",
        refutation: "\"Plasticity\" in neuroscience means *synaptic/functional adaptability through learning*.",
      },
      1: {
        trapName: "Developmental Extremism",
        whyTempting: "Radical plasticity emphasizes learning over time.",
        refutation: "Cleeremans views self-modeling learning as starting *in utero* and rapid early infancy, not waiting until adulthood.",
      },
      2: {
        trapName: "Opposite Claim Trap",
        whyTempting: "None.",
        refutation: "Learning *builds* the higher-order re-descriptions in Cleeremans’s model.",
      },
    },
  },
  {
    id: "cons-q215",
    number: 215,
    tier: "Advanced",
    subfield: SF.panpsychismMonism,
    topic: "Roelofs vs. Goff: Sharing Parts vs. Phenomenal Bonding",
    sourceAnchor: "Luke Roelofs, Combining Minds (2019); Philip Goff (2017)",
    stem: "How does Luke Roelofs’s \"Composition / Sharing\" defense of panpsychism differ from standard rejections of Subject-Summing?",
    options: [
      "Roelofs claims two separate strangers share identical private pains through wireless Wi-Fi",
      "Critics assume conscious subjects must be completely *mutually exclusive, sealed privacy-bubbles* (\"subjects cannot overlap or be parts of larger subjects\"); Roelofs argues token experiences CAN literally be *shared* as parts across micro- and macro-subjects once we drop absolute Cartesian privacy boundaries",
      "Roelofs argues micro-experiences annihilate one another inside brains leaving zero consciousness",
      "Roelofs endorses Type-A behaviorism and rejects panpsychism",
    ],
    correctIndex: 1,
    correctExplanation:
      "Why does \"combining subjects\" seem impossible? Because we unconsciously enforce *Subject Exclusivity* (\"no experience can belong simultaneously to a part-subject and a whole-subject\"). Roelofs argues there is no formal contradiction in *phenomenal sharing*: a micro-subject’s experience can be a real proper component of a macro-subject’s richer unified experience—yet *experiencing confusion* blurs our macro-introspection from teasing apart each microscopic grain cleanly.",
    teachingTakeaway:
      "Roelofs’s anti-Subject-Summing key: Drop the Cartesian dogma that one token feeling can only belong to *one* subject—macro-experience *includes and blurs* shared micro-parts.",
    distractorAnalysis: {
      0: {
        trapName: "Interpersonal Telepathy Distractor",
        whyTempting: "None.",
        refutation: "Roelofs analyzes mereological *part–whole sharing within a single brain*, not Wi-Fi telepathy between strangers.",
      },
      2: {
        trapName: "Infusion/Elimination Trap",
        whyTempting: "Seager’s \"combinatorial infusion\" replaces parts with a fused whole.",
        refutation: "Roelofs specifically defends *constitutive preservation/sharing* of micro-experiences inside macro-experiences.",
      },
      3: {
        trapName: "Behaviorist Inversion",
        whyTempting: "None.",
        refutation: "Roelofs wrote *Combining Minds* explicitly to defend *constitutive panpsychism*.",
      },
    },
  },
  {
    id: "cons-q216",
    number: 216,
    tier: "Advanced",
    subfield: SF.panpsychismMonism,
    topic: "Seager: Combinatorial Infusion",
    sourceAnchor: "William Seager, \"Panpsychist Infusion\" (2010/2017)",
    stem: "In William Seager’s \"Combinatorial Infusion\" solution to the Combination Problem, what happens to micro-experiences when they fuse into a macro-brain’s unified consciousness?",
    options: [
      "Micro-experiences sit side-by-side inside the brain like rigid wooden marbles in a jar",
      "Micro-experiences escape through the nostrils during sleep",
      "Seager argues only chemical water molecules infuse in human brains",
      "Like quantum entangled states or black-hole fusion—where component properties cease to exist independently as distinct little items and are *absorbed/transformed into one indivisible holistic macro-state*—micro-subjects lose separate individuality and *infuse* into a single macro-subject without leaving leftover dualistic ghosts",
    ],
    correctIndex: 3,
    correctExplanation:
      "Compare *aggregation* (marbles in a bag—each marble keeps its separate boundary) with *combinatorial infusion* (like entangled quantum systems or chemical fusion where parts merge into an indivisible non-separable whole). Seager proposes that fundamental physics + panpsychism allows *combinatorial infusion* of micro-experiences into one overarching macro-experience, avoiding a chorus of millions of distinct little homunculi screaming inside your head.",
    teachingTakeaway:
      "Aggregation = marbles in a bag (millions of independent micro-minds); Combinatorial Infusion = holistic merger where separate micro-bounds dissolve into one unified macro-state.",
    distractorAnalysis: {
      0: {
        trapName: "Naive Aggregation Foil",
        whyTempting: "That is the exact problem Seager tries to escape!",
        refutation: "Seager explicitly contrasts *infusion* against marble-jar *aggregation*.",
      },
      1: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
      2: {
        trapName: "Chemistry Literalism",
        whyTempting: "None.",
        refutation: "Seager’s analogy draws heavily on *quantum entanglement* holism, not drinking water.",
      },
    },
  },
  {
    id: "cons-q217",
    number: 217,
    tier: "Advanced",
    subfield: SF.panpsychismMonism,
    topic: "Russellian Monism & Fundamental Physics Compatibility",
    sourceAnchor: "Galen Strawson (2006); Hedda Hassel Mørch (2018); Philip Goff (2017)",
    stem: "When critics object that \"electrons don’t swerve off-course because of conscious whims, so panpsychism violates the Standard Model of particle physics,\" how does a Russellian Monist respond?",
    options: [
      "The Standard Model specifies *mathematical relational/dispositional interactions* (mass, charge, spin); Russellian Monism leaves every physical equation **100% intact**, proposing that intrinsic experiential/proto-experiential quiddities ARE the *categorical inner being* of the very particles obeying those equations!",
      "Panpsychism assumes electrons write poetry using extra supernatural forces",
      "Russellian Monism denies that electrons carry electric charge",
      "Russellian Monism predicts electrons NEVER obey Schrödinger’s equation inside living neurons",
    ],
    correctIndex: 0,
    correctExplanation:
      "Notice why Russellian Monism is called *Type-F* rather than *Type-D* dualism: it never adds extra \"mental forces\" interfering with particle trajectories! Every particle follows the Standard Model completely because the mathematical equations describe *how* intrinsic experiential quiddities relate causally—just as a map’s geometric relations match distances without violating the reality of the terrain.",
    teachingTakeaway:
      "Russellian Monism doesn’t rewrite physics equations—it proposes that intrinsic consciousness is *what* is doing the interacting described by those equations.",
    distractorAnalysis: {
      1: {
        trapName: "Anthropomorphic Strawman",
        whyTempting: "Classic caricature.",
        refutation: "Electron quiddities would be unimaginably minimal, pre-cognitive raw proto-feels—never poetry or human concepts.",
      },
      2: {
        trapName: "Physics Denial Trap",
        whyTempting: "None.",
        refutation: "Charge is a core relational property grounded by intrinsic quiddity in Russellian Monism.",
      },
      3: {
        trapName: "Type-D Quantum Collapse Confusion",
        whyTempting: "Some dualists posit deviations from Schrödinger evolution.",
        refutation: "Standard Russellian Monism preserves physical causal closure and Standard Model dynamics untouched.",
      },
    },
  },
  {
    id: "cons-q218",
    number: 218,
    tier: "Advanced",
    subfield: SF.illusionismTime,
    topic: "Frankish vs. Chalmers: Acquaintance vs. Quasi-Phenomenal Access",
    sourceAnchor: "Keith Frankish, \"Illusionism as a Theory of Consciousness\" (2016) & JCS Special Issue (2016)",
    stem: "Why does Keith Frankish claim that realism’s appeal to \"direct infallible acquaintance\" with qualia begs the question against Illusionism?",
    options: [
      "Because Chalmers invented acquaintance solely for robots",
      "Because illusionists hold that reading books makes pain disappear immediately",
      "Because *what it feels like* for an introspecting subject when deceived by an illusion (`seems-phenomenal`) IS functionally/introspectively identical to what realists describe as \"acquaintance\"—meaning strong illusionism predicts you will swear you are directly acquainted with intrinsic redness even if your introspective faculty is actually tracking *quasi-phenomenal physical properties*!",
      "Because Frankish denies that humans have any perceptual systems at all",
    ],
    correctIndex: 2,
    correctExplanation:
      "Realists often respond to Dennett/Frankish with Moorean outrage: \"You can’t call my excruciating toothache an illusion—*seeming* to be in pain IS being in pain!\" Frankish distinguishes *epistemic seeming* (introspectively judging/believing/representing a state as having simple intrinsic redness-feel) from *phenomenal realism* (positing real non-functional qualia). Even an illusory representation produces strong epistemic *seeming-feel*, so simply shouting \"it really seems felt!\" cannot settle realism vs. strong illusionism by itself.",
    teachingTakeaway:
      "Realist Moorean \"I’m directly acquainted with pain!\" meets Illusionist \"An introspective illusion *makes* it seem like direct acquaintance!\"—turning the standoff toward Chalmers’s Meta-Problem.",
    distractorAnalysis: {
      0: {
        trapName: "Historical Error",
        whyTempting: "None.",
        refutation: "Russellian acquaintance applies to conscious subjects generally, long predating robotics.",
      },
      1: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Illusionists expect toothaches to hurt functionally and feel inescapable—that’s why Kammerer explores *illusion resistance*!",
      },
      3: {
        trapName: "Total Eliminativism Strawman",
        whyTempting: "None.",
        refutation: "Frankish explicitly preserves rich sensory perception, bodily damage signals, and *quasi-phenomenal* physical states.",
      },
    },
  },
  {
    id: "cons-q219",
    number: 219,
    tier: "Advanced",
    subfield: SF.illusionismTime,
    topic: "Libet’s \"Backwards Referral in Time\" vs. Multiple Drafts",
    sourceAnchor: "Benjamin Libet et al. (1979); Daniel Dennett & Marcel Kinsbourne (1992)",
    stem: "In Libet’s 1979 cortical stimulation experiments, applying a 500 ms train of pulses to somatosensory cortex took ~500 ms to reach conscious \"neuronal adequacy,\" yet when paired with a single skin tap at `t = 0`, subjects judged the skin tap *consciously simultaneous with* the start of the cortical sensation. Why did Libet invoke \"antedating / backwards referral\" while Dennett rejected it?",
    options: [
      "Because Dennett denied that cortical stimulation ever produces tingling sensations",
      "Because Libet measured events across fifty-year delays",
      "Libet concluded consciousness literally *backdates* its subjective timestamp to the primary cortical evoked potential (~20 ms) after neuronal adequacy completes at ~500 ms; Dennett replied that Libet needlessly clings to a *Cartesian Theater* (\"when did it cross the mental screen?\"), whereas Multiple Drafts treats temporal judgments as flexible content representations needing no mysterious physical time-reversal stamps",
      "Because Libet believed human skin operates outside physical time",
    ],
    correctIndex: 2,
    correctExplanation:
      "Libet’s 1979 *antedating* hypothesis posited an extraordinary cortical trick: consciousness waits ~500 ms for *neuronal adequacy*, then retroactively sticks a `t = 20 ms` time-stamp onto the experience! Dennett & Kinsbourne dismantled this as peak *Cartesian Materialism*: confusing *time represented* (content: \"the tap happened at t=0\") with *time of representing* (when the neural draft completes), as if an internal homunculus reads date-stamps in a private theater.",
    teachingTakeaway:
      "Dennett’s critique of Libet’s antedating: Don’t confuse *representing time t* with *experiencing at time t*—your brain doesn’t have to backdate theater tickets!",
    distractorAnalysis: {
      0: {
        trapName: "Data Denial Trap",
        whyTempting: "None.",
        refutation: "Dennett accepts Libet’s empirical psychophysical timing judgments while rejecting his *Cartesian Theater* interpretation.",
      },
      1: {
        trapName: "Scale Nonsense",
        whyTempting: "None.",
        refutation: "Libet’s delays are roughly ~500 milliseconds (half a second).",
      },
      3: {
        trapName: "Metaphysical Extremism",
        whyTempting: "None.",
        refutation: "Libet was a careful experimental neurophysiologist analyzing millisecond evoked potentials.",
      },
    },
  },
  {
    id: "cons-q220",
    number: 220,
    tier: "Advanced",
    subfield: SF.illusionismTime,
    topic: "Schurger et al.: Stochastic Accumulator Reinterpretation of Libet’s RP",
    sourceAnchor: "Aaron Schurger, Jacobo Sitt & Stanislas Dehaene, \"An Accumulator Model for Spontaneous Neural Activity Prior to Self-Initiated Movement\" (PNAS, 2012)",
    stem: "How did Aaron Schurger, Jacobo Sitt, and Stanislas Dehaene’s 2012 *stochastic accumulator* model dismantle the classic anti-free-will interpretation of Libet’s Readiness Potential (RP)?",
    options: [
      "They demonstrated that the slow ~550 ms negative RP ramp before movement is NOT an unconscious deterministic \"decision to move\" formed half a second early—it is an *artifact of back-averaging random ongoing slow neural noise* whenever spontaneous fluctuations happen to cross a motor threshold right before `W`!",
      "They proved Benjamin Libet plugged his EEG electrodes into the wrong wall outlet",
      "They showed humans have zero spontaneous cortical oscillations between trials",
      "They proved consciousness originates in the human wrist muscles",
    ],
    correctIndex: 0,
    correctExplanation:
      "Libet assumed that because EEG averaged backward from movement (`0 ms`) showed an upward ramp starting at `-550 ms`, the brain *decided* to move at `-550 ms`! Schurger et al. showed with a simple leaky stochastic accumulator model (and confirmed via an unpredictable auditory cue interrupt test!) that random ongoing neural noise *drifts near threshold*—so selecting only threshold-crossing moments and averaging backward mathematically *creates* a fake ramp even when the actual trigger occurs only ~150–200 ms before movement (matching conscious `W`)!",
    teachingTakeaway:
      "Schurger’s breakthrough: Back-averaging noisy fluctuations *upon crossing a finish line* creates an illusory early ramp—so Libet’s RP doesn’t prove unconscious pre-emption after all!",
    distractorAnalysis: {
      1: {
        trapName: "Technical Blunder Myth",
        whyTempting: "None.",
        refutation: "Libet’s EEG measurements were real and reproducible; the fallacy lay in interpreting *back-averaged threshold crossings* as deterministic early decisions.",
      },
      2: {
        trapName: "Neurobiology Falsehood",
        whyTempting: "None.",
        refutation: "Spontaneous slow stochastic neural fluctuations are ubiquitous throughout cortex.",
      },
      3: {
        trapName: "Peripheral Nonsense",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
    },
  },
  {
    id: "cons-q221",
    number: 221,
    tier: "Advanced",
    subfield: SF.indianTraditions,
    topic: "Ramanuja’s Critique of Advaita’s Contentless *Sakshi*",
    sourceAnchor: "Ramanuja, Sri Bhashya (Mahasiddhanta vs. Mahapurvapaksha on I.1.1)",
    stem: "In *Sri Bhashya*, how does Vishishtadvaita thinker Ramanuja attack Advaita Vedanta’s thesis that ultimate consciousness (*Brahman/Sakshi*) is wholly *nirvisesa* (contentless, attributeless, and devoid of any subject–object structure)?",
    options: [
      "Ramanuja argues that physical rocks are identical to supreme consciousness",
      "Ramanuja agrees with Carvaka materialists that consciousness perishes at death",
      "Ramanuja rejects the authority of the Upanishads altogether",
      "Ramanuja argues that consciousness is essentially *relational and qualifying* (*dharmabhuta-jnana*—illuminating some object *for* a conscious knower): even in deep sleep or liberation, \"I\" persists as the conscious subject (*pratyak*), and the very notion of wholly *unqualified, contentless* bare existence is incoherent and unprovable by any *pramana*",
    ],
    correctIndex: 3,
    correctExplanation:
      "In his famed *Sapta-vidha Anupapatti* (Sevenfold Critique of Advaita), Ramanuja argues against pure contentless consciousness: every linguistic statement, perception, or inference reveals *qualified* structure (`sabda`, `pratyaksa`, `anumana` all require distinctions!). Furthermore, *svaprakashatva* does not mean \"objectless void\": awareness shines *for an individual self* (\"I know this\"), just as a lamp illuminates objects *for a viewer*—even in deep sleep, waking up yields \"I slept happily,\" proving an enduring qualified \"I.\"",
    teachingTakeaway:
      "Ramanuja’s Vishishtadvaita challenge to Advaita *Sakshi*: Every valid cognition reveals qualified awareness *belonging to an \"I\"*; wholly blank contentless consciousness is a grammatical fiction.",
    distractorAnalysis: {
      0: {
        trapName: "Panpsychism Confusion",
        whyTempting: "None.",
        refutation: "Ramanuja strictly separates insentient matter (*acit*) from conscious souls (*cit*) and God (*Isvara*).",
      },
      1: {
        trapName: "Materialist Misattribution",
        whyTempting: "None.",
        refutation: "Ramanuja defends eternal individual conscious selves (*jivatman*) after liberation (*moksha*).",
      },
      2: {
        trapName: "Heterodox Misclassification",
        whyTempting: "None.",
        refutation: "Ramanuja is a flagship orthodox Vedantin interpreting the Upanishads, Bhagavad Gita, and Brahma Sutras.",
      },
    },
  },
  {
    id: "cons-q222",
    number: 222,
    tier: "Advanced",
    subfield: SF.indianTraditions,
    topic: "Abhidharma *Bhavanga* vs. Yogacara *Alaya-vijnana*",
    sourceAnchor: "Buddhaghosa, Visuddhimagga XIV; Vasubandhu, Karmasiddhiprakarana",
    stem: "How does Theravada Abhidharma’s *Bhavanga* (\"life-continuum\" passive subconscious stream) compare functionally with Yogacara Buddhism’s *Alaya-vijnana*?",
    options: [
      "Theravada Abhidharma denies that deep sleep exists",
      "Both serve as a *subliminal background consciousness stream* spanning deep dreamless sleep and gaps between active perceptual episodes without positing an eternal *Atman*—yet *Bhavanga* ceases briefly whenever active perceptual cognition (*citta-vithi*) arises (alternating in sequence), whereas Yogacara’s *Alaya-vijnana* runs **simultaneously beneath** active sensory cognitions as a parallel substratum carrying karmic seeds",
      "Theravada *Bhavanga* refers to eternal unchanging Cartesian soul-substance, while *Alaya* refers to physical soil",
      "Both schools hold that conscious memory survives exclusively in physical finger bones",
    ],
    correctIndex: 1,
    correctExplanation:
      "Theravada Abhidharma allows only *one* moment of consciousness (*citta*) at a time! Thus *bhavanga* flows quietly during dreamless sleep and *pauses* whenever a sensory stimulus triggers the 17-moment cognitive process (*citta-vithi*), resuming immediately afterward. Yogacara broke this single-track rule: *Alaya-vijnana* operates *concurrently* alongside the six active sense-consciousnesses and *klista-manas*, preserving latent karmic habits continuously.",
    teachingTakeaway:
      "*Bhavanga* = alternating subconscious stream (pauses when you wake/perceive); *Alaya-vijnana* = parallel concurrent subliminal base running continuously beneath active perception.",
    distractorAnalysis: {
      0: {
        trapName: "Phenomenological Denial",
        whyTempting: "None.",
        refutation: "*Bhavanga* was systematized *precisely* to explain dreamless sleep continuity!",
      },
      2: {
        trapName: "Atman Confusion",
        whyTempting: "None.",
        refutation: "Both Theravada and Yogacara strictly uphold *anatman* (no eternal unchanging self).",
      },
      3: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
    },
  },
  {
    id: "cons-q223",
    number: 223,
    tier: "Advanced",
    subfield: SF.indianTraditions,
    topic: "Nagarjuna & Madhyamaka: Dependent Origination of Mind & Object",
    sourceAnchor: "Nagarjuna, Mulamadhyamakakarika (MMK Ch. III & XXIV); Candrakirti",
    stem: "How does Nagarjuna’s Madhyamaka philosophy of *Pratityasamutpada* (Dependent Origination / Emptiness, *Sunyata*) undermine BOTH extreme reductive materialism (Carvaka) AND pure intrinsic mental-substance idealism (Yogacara *vijnaptimatra*)?",
    options: [
      "Because Nagarjuna claims nothing exists conventionally and speech is physically impossible",
      "Because Madhyamaka champions eternal unchanging *Purusha* over *Prakriti*",
      "Because Nagarjuna taught that physical neurons are made of pure consciousness",
      "Because consciousness (\"seer\"), sense-organ, and external object (\"seen\") arise only in *mutual conceptual and causal interdependence*—so neither inert material atoms nor self-luminous ultimate awareness possesses independent intrinsic essence (*svabhava*), dissolving dualist/idealist/materialist absolutes alike at the ultimate level while honoring everyday conventional experience",
    ],
    correctIndex: 3,
    correctExplanation:
      "In *MMK* Chapter III (\"Examination of the Sense Faculties\"), Nagarjuna applies his *emptiness* razor: a \"seer\" cannot exist intrinsically before seeing an object, nor an \"object seen\" exist wholly apart from a cognizing relation! This undercuts *svabhava* (self-existent essence) equally whether placed in physical atoms (Carvaka/Vaibhasika) OR in self-illuminating reflexive consciousness (Dignaga/Yogacara/Advaita)—leaving a non-foundational *middle way* (*madhyama pratipad*) between naive realism and foundational idealism.",
    teachingTakeaway:
      "Madhyamaka’s Middle Way: Consciousness and world co-arise interdependently (*pratityasamutpada*)—neither reductive physicalism nor foundational mind-only idealism holds ultimate *svabhava*.",
    distractorAnalysis: {
      0: {
        trapName: "Nihilism Misreading",
        whyTempting: "Critics often accuse *Sunyata* (\"emptiness\") of nihilism.",
        refutation: "Nagarjuna explicitly distinguishes *Two Truths* (*samvrti* conventional vs. *paramartha* ultimate), defending conventional experience and ethics.",
      },
      1: {
        trapName: "Samkhya Conflation",
        whyTempting: "None.",
        refutation: "Madhyamaka radically rejects Samkhya’s eternal *Purusha*.",
      },
      2: {
        trapName: "Yogacara Idealism Conflation",
        whyTempting: "Both are Mahayana Buddhism.",
        refutation: "Candrakirti and Santideva explicitly *refute* Yogacara’s ultimate mind-only *cittamatra* / *svasamvedana* thesis.",
      },
    },
  },
  {
    id: "cons-q224",
    number: 224,
    tier: "Expert",
    subfield: SF.hardProblemModal,
    topic: "Yablo: Modal Error Theory & Begging the Question",
    sourceAnchor: "Stephen Yablo, \"Coulda, Woulda, Shoulda\" / \"Concepts and Consciousness\" (1999)",
    stem: "How does Stephen Yablo argue that BOTH Chalmers’s Zombie Argument AND physicalists’ modal rejections risk subtle *epistemic circularity*—introducing \"modal error theory\" to explain why zombies feel possible even if impossible?",
    options: [
      "Yablo claims water is actually methane in all possible worlds",
      "Yablo argues human beings cannot conceive of triangles",
      "Yablo shows our modal intuition that `P & ~Q` is possible only needs *an unacknowledged false belief that consciousness isn’t wholly physical* (\"no obvious link seen\"); conversely, to *verify* ideal conceivability without circularity, Chalmers would have to prove *nothing physical entails Q*—meaning modal intuition diagnoses our *epistemic ignorance* rather than proving metaphysical zombies!",
      "Yablo proves formal modal logic S5 is mathematically inconsistent",
    ],
    correctIndex: 2,
    correctExplanation:
      "Yablo (\"Coulda, Woulda, Shoulda\" / 1999) dissects the intuition of zombie conceivability: we feel `P & ~Q` is possible *provided* nothing in our concepts rules out `P & ~Q`—which could simply happen because we lack a deep physicalist conceptual bridge (`ignorance`)! Moreover, \"textbook\" `P` being compatible with `~Q` only supports a genuine modal intuition if physicalism’s falsehood isn’t smuggled in to evaluate *ideal* conceivability (\"Coulda\" illusion: confusing `it could turn out that ~Q` with `it is metaphysically possible that ~Q`).",
    teachingTakeaway:
      "Yablo’s Modal Error diagnosis: Confusing \"for all I know, `P` might lack `Q`\" with \"there truly IS a world with `P & ~Q`\" lets ignorance masquerade as metaphysical possibility.",
    distractorAnalysis: {
      0: {
        trapName: "Chemistry Nonsense",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
      1: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
      3: {
        trapName: "Formal Logic Error",
        whyTempting: "None.",
        refutation: "Yablo is a leading modal metaphysician working squarely inside standard modal logic.",
      },
    },
  },
  {
    id: "cons-q225",
    number: 225,
    tier: "Expert",
    subfield: SF.hardProblemModal,
    topic: "Panprotopsychism’s Modal Profile in 2D Semantics",
    sourceAnchor: "David Chalmers, \"Panpsychism and Panprotopsychism\" (2015)",
    stem: "In Chalmers’s 2D modal taxonomy, how does *Panprotopsychism* (positing fundamental *proto-phenomenal*—not yet full conscious—intrinsic properties `R`) preserve `P_struct & ~Q` conceivability while still blocking zombies metaphysically?",
    options: [
      "Because proto-phenomenal properties are defined as identical to Type-A illusionism",
      "Because `R` is stipulated to be *a priori* sufficient (once organized into brains) to constitute macro-consciousness `Q` (`R → Q` is a priori), even though pure structural physics `P_struct` omits `R`—so `P_struct & ~Q` stays 1-conceivable, yet duplicating our universe’s *actual* `R`-grounded physics (`P_real`) entails `Q` necessarily without brute Type-B strong necessities!",
      "Because panprotopsychism rejects 2D semantics entirely",
      "Because panprotopsychism insists protons are depressed human teenagers",
    ],
    correctIndex: 1,
    correctExplanation:
      "Why distinguish *panprotopsychism* from standard Type-B physicalism? Both deny zombies are metaphysically possible! The crucial modal contrast: Type-B admits a brute gap even from complete fundamental ontology (`P_full → Q` is NOT a priori, forcing mysterious *strong necessities*); Panprotopsychism posits unknown intrinsic *protophenomenal* properties `R` (currently absent from physics equations) such that if we grasped `R` completely, `R → Q` *would* be a priori intelligible—saving Modal Rationalism!",
    teachingTakeaway:
      "Type-B keeps physics as-is and swallows *brute* non-a-priori necessities; Panprotopsychism adds hidden intrinsic `R` so `R → Q` becomes *a priori intelligible* once `R` is known.",
    distractorAnalysis: {
      0: {
        trapName: "Opposite Extreme",
        whyTempting: "None.",
        refutation: "Panprotopsychism is realist about macro-qualia grounded in intrinsic micro-natures, whereas Type-A illusionism denies qualia.",
      },
      2: {
        trapName: "Methodology Error",
        whyTempting: "None.",
        refutation: "Chalmers explicitly formulates panprotopsychism inside his 2D Modal Rationalist architecture.",
      },
      3: {
        trapName: "Anthropomorphic Parody",
        whyTempting: "None.",
        refutation: "*Proto*-phenomenal specifically means *not yet* macro-phenomenal subjectivity.",
      },
    },
  },
  {
    id: "cons-q226",
    number: 226,
    tier: "Expert",
    subfield: SF.hardProblemModal,
    topic: "Papineau: The Causal Rise of Physicalism via Conservation Laws",
    sourceAnchor: "David Papineau, \"The Rise of Physicalism\" (2001)",
    stem: "According to David Papineau’s historical argument in \"The Rise of Physicalism,\" why wasn’t physical causal closure taken seriously by 18th-century thinkers, and what empirical 19th/20th-century discoveries locked physicalism in?",
    options: [
      "Early mechanics allowed special \"nervous/vital forces\" alongside gravity; only the 19th-century **Conservation of Energy** (Helmholtz, Mayer, Joule) followed by 20th-century **molecular physiology and neurobiology** showed that *zero* unexplained non-physical energy or vital-mind force enters living animal metabolism or synaptic transmission—empirically establishing causal completeness of physics!",
      "Because Newton personally proved souls weigh exactly 21 grams",
      "Because quantum mechanics banned brain imaging in 1925",
      "Because philosophers voted in 1850 to outlaw the word \"mind\"",
    ],
    correctIndex: 0,
    correctExplanation:
      "Papineau asks a great historical question: if dualism felt natural to Descartes and Kant, why did 20th-century analytic philosophy turn sharply physicalist? Not mere fashion! Nineteenth-century thermodynamics proved *conservation of energy* holds everywhere inside living tissue (Helmholtz measured frog muscle heat/work!), and 20th-century physiology mapped action potentials and neurotransmitters completely without extra \"vital\" or \"mental\" forces—giving *empirical* teeth to the Causal Closure premise.",
    teachingTakeaway:
      "Causal Closure isn’t arbitrary dogma—Papineau traces it to empirical Conservation of Energy + neurophysiology closing out special \"vital/mental forces.\"",
    distractorAnalysis: {
      1: {
        trapName: "Pop-Myth Distractor",
        whyTempting: "Duncan MacDougall’s 1907 \"21 grams\" urban myth.",
        refutation: "Rejected pseudoscience unrelated to Newton or Helmholtz.",
      },
      2: {
        trapName: "Anachronism",
        whyTempting: "None.",
        refutation: "Neuroimaging emerged decades later (CT/PET/fMRI in the 1970s–1990s).",
      },
      3: {
        trapName: "Institutional Parody",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
    },
  },
  {
    id: "cons-q227",
    number: 227,
    tier: "Expert",
    subfield: SF.hardProblemModal,
    topic: "Jaegwon Kim: The Causal Exclusion Argument Against Non-Reductive Physicalism",
    sourceAnchor: "Jaegwon Kim, Mind in a Physical World (1998) / Physicalism, or Something Near Enough (2005)",
    stem: "How does Jaegwon Kim’s **Causal Exclusion Argument** squeeze mainstream \"Non-Reductive Physicalism\" (which holds that mental properties supervene on physical states without reducing to them) into an unstable dilemma?",
    options: [
      "Suppose mental state `M` causes physical movement `P*` (e.g., pain makes me pull my hand back); by supervenience, `M` has a sufficient physical neural base `P`, and by Physical Causal Closure, `P` ALREADY sufficiently causes `P*`. To avoid bizarre systematic *causal overdetermination*, EITHER `M` reduces functionally to `P` (Reductive Physicalism) OR `M` loses causal efficacy (Epiphenomenalism)!",
      "Kim proves that mental states travel backward in time before neural spikes",
      "Kim argues that only pure Cartesian souls can move human muscles",
      "Kim denies that physical neural states have any physical effects",
    ],
    correctIndex: 0,
    correctExplanation:
      "Kim’s Exclusion Argument is a modern classic targeting \"have-your-cake-and-eat-it-too\" non-reductive physicalists: you cannot claim `M` is *distinct/irreducible* from neural state `P` while also claiming `M` *genuinely causes* arm movement `P*`—because `P` already does 100% of the causal work by physical closure! In *Physicalism, or Something Near Enough* (2005), Kim concluded intentional/functional states reduce functionally, leaving *qualia* as a stubborn epiphenomenal residue.",
    teachingTakeaway:
      "Kim’s Exclusion Razor: If neural base `P` already guarantees physical effect `P*`, irreducible `M` is either *identical to `P`* (reduction) or *causally unemployed* (epiphenomenalism).",
    distractorAnalysis: {
      1: {
        trapName: "Time-Reversal Error",
        whyTempting: "None.",
        refutation: "Kim’s argument turns on *synchronic supervenience* and causal overdetermination, not retrocausality.",
      },
      2: {
        trapName: "Cartesian Flip",
        whyTempting: "Kim critiques non-reductive physicalism fiercely.",
        refutation: "Kim rejects Cartesian substance dualism even more strongly—precisely because of Causal Closure and the Pairing Problem!",
      },
      3: {
        trapName: "Reversed Closure Trap",
        whyTempting: "None.",
        refutation: "Kim’s whole proof *relies* on physical neural states having full physical causal power.",
      },
    },
  },
  {
    id: "cons-q228",
    number: 228,
    tier: "Expert",
    subfield: SF.maryPhysicalism,
    topic: "Nida-Rümelin: Grasping Phenomenal Essence vs. Demonstrative PCS",
    sourceAnchor: "Martine Nida-Rümelin, \"Grasping Phenomenal Properties\" (2007)",
    stem: "In Martine Nida-Rümelin’s \"Grasping Phenomenal Properties,\" why does she say a subject who sees blue understands \"what experiencing blue is\" in a *de re essential* way unavailable to purely theoretical neuroscience?",
    options: [
      "Because demonstrative concepts require pointing with one’s physical index finger",
      "When you experience blue, your *phenomenal concept* doesn’t merely point blindly like a demonstrative indexical (\"that brain event over there\"); it grasps the *essential qualitative nature* of the property itself—meaning if blue-experience WERE a purely physical neural structure, someone knowing all physical structural essences inside Mary’s room would already grasp its full essence without surprise",
      "Because theoretical neuroscientists are barred from reading papers on vision",
      "Because Nida-Rümelin holds that blue wavelengths exist only inside language textbooks",
    ],
    correctIndex: 1,
    correctExplanation:
      "Compare \"Water = H2O\": knowing \"clear thirst-quenching liquid\" only gives a *non-essential* surface pointer, so learning its real chemical essence (`H2O`) is genuinely informative a posteriori. By contrast, Nida-Rümelin argues phenomenal grasping exposes *what the experiential property fundamentally IS*. If physicalism were true, complete neuro-physical science would already reveal what the brain state fundamentally IS—leaving zero room for a sudden brand-new essential revelation upon seeing blue.",
    teachingTakeaway:
      "Kripke/Nida-Rümelin’s essentialist trap for Type-B: If *both* physics and introspection reveal *essential natures*, and neither reveals the other, how can they reveal the same single essence?",
    distractorAnalysis: {
      0: {
        trapName: "Body-Gesture Literalism",
        whyTempting: "Uses \"demonstrative.\"",
        refutation: "In philosophy of language/mind, demonstrative concepts are indexical mental representations (`this state`), not physical finger-pointing.",
      },
      2: {
        trapName: "Sociological Nonsense",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
      3: {
        trapName: "Anti-Realism Error",
        whyTempting: "None.",
        refutation: "Nida-Rümelin treats physical optics as completely real.",
      },
    },
  },
  {
    id: "cons-q229",
    number: 229,
    tier: "Expert",
    subfield: SF.maryPhysicalism,
    topic: "Levine: \"Thick\" vs. \"Thin\" Modes of Presentation in PCS",
    sourceAnchor: "Joseph Levine, \"Phenomenal Concepts and the Materialist Constraint\" (2007)",
    stem: "How does Joseph Levine’s distinction between **\"thin\"** and **\"thick\"** modes of presentation expose a dilemma for Balog/Loar-style physicalist Phenomenal Concept Strategies?",
    options: [
      "Because Levine uses thin vs. thick solely to describe cortical grey matter depth",
      "Because Balog denies that physicalists care about concepts",
      "If a phenomenal concept’s mode of presentation is *thin* (bare demonstrative pointer without qualitative feel), it fails to capture the rich subjective quality; if it is *thick* (containing genuine qualitative feel inside the concept itself), then explaining how *physical neurons* constitute that thick qualitative mode of presentation just *reintroduces the Explanatory Gap one level up*!",
      "Because \"thick\" concepts weigh more on laboratory scales than \"thin\" concepts",
    ],
    correctIndex: 2,
    correctExplanation:
      "Levine (2007) runs a devastating dilemma parallel to Chalmers’s Master Argument: a Fregean mode of presentation works only when it explains *how* a referent is presented cognitively. If PCS makes the mode of presentation **thin** (purely causal-functional pointing), it misses the glaring phenomenal vividness of seeing red! If PCS makes it **thick** (saying the concept presents its referent *phenomenally* via embedded experience), then explaining what makes that neural embedding \"phenomenal\" remains completely mysterious.",
    teachingTakeaway:
      "Levine’s Thin/Thick Trap for PCS: Thin modes miss *what it’s like*; Thick modes smuggle *what it’s like* inside the concept unexplained.",
    distractorAnalysis: {
      0: {
        trapName: "Neuroanatomy Pun",
        whyTempting: "Cortical thickness is a real MRI metric.",
        refutation: "Levine’s distinction is purely semantic-philosophical.",
      },
      1: {
        trapName: "Historical Error",
        whyTempting: "None.",
        refutation: "Katalin Balog’s entire career centers on phenomenal concepts.",
      },
      3: {
        trapName: "Physical Weight Literalism",
        whyTempting: "None.",
        refutation: "Thin vs. thick refers to *semantic/cognitive richness*, not physical mass.",
      },
    },
  },
  {
    id: "cons-q230",
    number: 230,
    tier: "Expert",
    subfield: SF.maryPhysicalism,
    topic: "Tye’s Critique of Loar’s \"Conceptual Dualism\"",
    sourceAnchor: "Michael Tye, Consciousness, Color, and Content (2000) & Consciousness Revisited (2009)",
    stem: "Why did physicalist Michael Tye critique Brian Loar’s recognitional Phenomenal Concept Strategy (and Papineau’s internalist version) from within physicalism?",
    options: [
      "Because Tye proved Loar was actually a Cartesian substance dualist",
      "Because Tye denied that external physical objects have any colors or shapes",
      "Because Tye believed Mary stayed inside her room forever",
      "Tye objected that internalist PCS turns phenomenal concepts into unanalyzable \"brute private labels\" pointing internally at hidden neural states—whereas under Tye’s *externalist representationalism*, phenomenal experience is transparent to *external colors/shapes*, so Mary gains direct non-propositional *acquaintance* with external physical properties rather than private inward brain-demonstratives",
    ],
    correctIndex: 3,
    correctExplanation:
      "Wait—notice the intramural physicalist clash! Internalist PCS (Loar, Papineau, Balog) treats phenomenal concepts as *inward-pointing* concepts referring to internal neural properties. Tye objects that *introspection finds no brain neurons or internal mental paint*—seeing red looks *outward* at the ripe tomato! Thus Tye rejects private inward recognitional concepts of brain states in favor of outward experiential *acquaintance* with physical surface properties.",
    teachingTakeaway:
      "Intramural Physicalist Civil War: Loar/Balog aim phenomenal concepts *inward* at neural tokens; Tye aims experiential acquaintance *outward* at external physical properties.",
    distractorAnalysis: {
      0: {
        trapName: "Biographical Falsehood",
        whyTempting: "None.",
        refutation: "Loar was an avowed physicalist.",
      },
      1: {
        trapName: "Subjective Idealism Flip",
        whyTempting: "None.",
        refutation: "Tye is a color *physicalist/objectivist* identifying colors with external surface spectral reflectances.",
      },
      2: {
        trapName: "Premise Violation",
        whyTempting: "None.",
        refutation: "The puzzle always hinges on Mary stepping outside.",
      },
    },
  },
  {
    id: "cons-q231",
    number: 231,
    tier: "Expert",
    subfield: SF.accessOverflow,
    topic: "Block’s \"Empirical Mesh\" Argument (2007 BBS Target Article)",
    sourceAnchor: "Ned Block, \"Consciousness, Accessibility, and the Mesh Between Psychology and Neuroscience\" (BBS, 2007)",
    stem: "In his famous 2007 *Behavioral and Brain Sciences* target article, what does Ned Block mean by \"the mesh between psychology and neuroscience\" in arguing that Phenomenal consciousness (`P`) overflows Access (`A`)?",
    options: [
      "Block proved `P` and `A` are identical in all experiments",
      "Two *independent lines of empirical evidence* converge (\"mesh\") onto the same split: **cognitive psychology** (Sperling/Landman) reveals a fragile ~12-item sensory buffer overflowing ~4-item working memory, while **neuroscience** reveals local visual-cortical recurrence (posterior sensory `P`) dissociable from late fronto-parietal global ignition (`A`)—rendering `P > A` the best abductive explanation!",
      "Neurosurgeons literally weave physical wire mesh over human prefrontal cortex",
      "Psychology and neuroscience contradict each other completely, proving consciousness is nonexistent",
    ],
    correctIndex: 1,
    correctExplanation:
      "Block’s 2007 BBS article acknowledges Phillips/Dennett’s epistemological worry: how can we tell if unaccessed items in Sperling are conscious (`P > A`) or merely unconscious (`P = A`)? Block’s answer is **abductive empirical mesh**: when *behavioral psychophysics* (Sperling/Landman capacity gap) and *neural architecture* (Lamme’s posterior recurrence vs. Dehaene’s fronto-parietal workspace) converge cleanly on a ~4-item workspace bottleneck reading out from a richer posterior sensory representation, positing `P > A` best unifies both datasets.",
    teachingTakeaway:
      "Block’s Empirical Mesh = Behavioral capacity bottleneck (12 vs. 4) + Neuroanatomical split (Posterior recurrence vs. Frontal workspace) -> abductive case for Overflow (`P > A`).",
    distractorAnalysis: {
      0: {
        trapName: "Opposite Conclusion Trap",
        whyTempting: "GNW says `P = A`.",
        refutation: "Block’s entire BBS paper defends `P > A` (overflow).",
      },
      2: {
        trapName: "Surgical Literalism",
        whyTempting: "None.",
        refutation: "\"Mesh\" means *explanatory convergence/fit* between two scientific disciplines.",
      },
      3: {
        trapName: "Eliminativist Inversion",
        whyTempting: "None.",
        refutation: "Block argues psychology and neuroscience *reinforce* each other in supporting phenomenal realism and overflow.",
      },
    },
  },
  {
    id: "cons-q232",
    number: 232,
    tier: "Expert",
    subfield: SF.accessOverflow,
    topic: "Kouider & de Gardelle: Peripheral Detail Inflation & Crowding",
    sourceAnchor: "Sid Kouider, Vincent de Gardelle, Jérôme Sackur & Emmanuel Dupoux (2010)",
    stem: "How do experiments on *visual crowding* and *peripheral letter-substitution illusions* (de Gardelle, Sackur & Kouider, 2009) bolster the anti-Overflow critique of Sperling?",
    options: [
      "Subjects refuse to look at screens containing flipped glyphs",
      "Peripheral letters appear brighter than central foveal letters in every test",
      "Visual crowding proves that foveal vision has zero spatial resolution",
      "When pseudo-letters or flipped glyphs are placed in surrounding positions of a briefly flashed Sperling-like array alongside real letters, subjects confidently claim they *consciously saw a grid full of crisp normal letters*—showing subjects *confabulate / inflate* generic expectations onto blurry crowded periphery rather than actually experiencing detailed identity of all 12 items!",
    ],
    correctIndex: 3,
    correctExplanation:
      "De Gardelle et al. (2009) slipped rotated/pseudo-letters into uncued rows of a brief Sperling display: subjects failed to notice the bizarre non-letters and insisted they saw normal crisp letters everywhere! For Kouider and Dennett, this proves our impression of \"seeing all 12 sharp letters before forgetting 8\" is a *retrospective cognitive inflation* driven by partial fragments + high-level prior expectation, refuting literal rich overflow.",
    teachingTakeaway:
      "If you slip fake upside-down glyphs into a Sperling array and subjects swear they saw crisp real letters everywhere, \"rich P-overflow\" looks suspiciously like *gist-driven confabulation*.",
    distractorAnalysis: {
      0: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Subjects happily perform the forced-choice and confidence tasks.",
      },
      1: {
        trapName: "Retinal Inversion",
        whyTempting: "None.",
        refutation: "Peripheral acuity is far lower and suffers severe crowding compared to the central fovea.",
      },
      2: {
        trapName: "Foveal Reversal Trap",
        whyTempting: "None.",
        refutation: "Crowding selectively degrades *peripheral*, not central foveal, letter identification.",
      },
    },
  },
  {
    id: "cons-q233",
    number: 233,
    tier: "Expert",
    subfield: SF.accessOverflow,
    topic: "Irvine: Consciousness as a Non-Natural Kind",
    sourceAnchor: "Elizabeth Irvine, Consciousness as a Scientific Concept (2012)",
    stem: "Why does philosopher of science Elizabeth Irvine (2012) draw a sobering *methodological eliminativist* lesson from the fierce Block vs. Dennett / P vs. A deadlock?",
    options: [
      "Because \"consciousness\" bundles together incompatible folk criteria (phenomenal feel, verbal report, attention, subliminal sensitivity, self-monitoring) that split apart empirically under different paradigms (PAS vs. objective d-prime vs. no-report)—meaning mature cognitive science may replace the umbrella term \"consciousness\" with finer-grained mechanisms (`working-memory broadcast`, `sensory gain`, `metacognition`) rather than finding one unified phenomenon",
      "Because Irvine proved human brains contain zero working-memory circuits",
      "Because Irvine defends Cartesian immaterial souls against neuroscience",
      "Because she claims no laboratory has ever run an experiment on perception",
    ],
    correctIndex: 0,
    correctExplanation:
      "Echoing Kathleen Wilkes and Paul Churchland at a rigorous philosophy-of-science level, Irvine shows that measures designed to track \"consciousness\" (subjective visibility, confidence, forced-choice d-prime, P3b, VAN) routinely *dissociate*—and researchers pick whichever measure favors their preferred theory (`P > A` vs. `P = A`). Thus \"consciousness\" may resemble pre-scientific umbrella concepts like \"heat/cold\" or \"life,\" splintering into distinct scientific sub-constructs.",
    teachingTakeaway:
      "Scientific Eliminativism (Irvine/Wilkes): If subjective reports, d-prime, VAN, and P3b keep splitting apart, maybe \"consciousness\" isn’t a single unified natural kind for science.",
    distractorAnalysis: {
      1: {
        trapName: "Empirical Denial Trap",
        whyTempting: "None.",
        refutation: "Irvine deeply affirms specific mechanisms like working memory and metacognition.",
      },
      2: {
        trapName: "Dualist Inversion",
        whyTempting: "None.",
        refutation: "Scientific eliminativism is ultra-naturalistic and thoroughly anti-Cartesian.",
      },
      3: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Irvine’s entire monograph reviews decades of empirical blindsight, masking, and rivalry labs.",
      },
    },
  },
  {
    id: "cons-q234",
    number: 234,
    tier: "Expert",
    subfield: SF.representationalHot,
    topic: "Dretske & Tye’s Slow-Switch Reply to Inverted Earth",
    sourceAnchor: "Michael Tye, Ten Problems of Consciousness (1995); Fred Dretske (1995)",
    stem: "How do externalist representationalists (Tye and Dretske) try to neutralize Ned Block’s \"Inverted Earth\" counterexample?",
    options: [
      "By agreeing immediately that qualia are non-representational mental paint",
      "By claiming Inverted Earth violates Einstein’s theory of relativity",
      "By arguing either that *evolutionarily fixed systemic functions* (\"designed in the ancestral African savanna to track Earth-green\") **never switch** to Inverted-Earth-red even if you live there for decades, OR that if teleological calibration *did* fully switch after generations, your phenomenal experience *would gradually shift without you noticing memory drift*!",
      "By denying that optical lenses can invert wavelengths",
    ],
    correctIndex: 2,
    correctExplanation:
      "Block assumed that living on Inverted Earth for years flips your causal/teleological content from Earth-green to Inverted-Earth-red while leaving inner experience fixed. Teleosemanticists split into two defense lines: (1) *Phylogenetic conservatism* (Dretske): hardwired systemic color-tracking was fixed by Darwinian ancestry on Earth, so traveling to Inverted Earth leaves your systemic content Earth-green (meaning *content didn’t switch*, matching invariant phenomenology!); (2) *Adaptation*: if functional tracking truly re-wired, memory/qualia would quietly recalibrate too.",
    teachingTakeaway:
      "Tye/Dretske’s Inverted Earth escape: Your systemic color channels were calibrated by *ancestral evolution*, not a brief vacation on Inverted Earth—so content stays anchored to Earth-green!",
    distractorAnalysis: {
      0: {
        trapName: "Surrender Trap",
        whyTempting: "None.",
        refutation: "Tye and Dretske fiercely resist Block’s \"mental paint.\"",
      },
      1: {
        trapName: "Physics Nonsense",
        whyTempting: "None.",
        refutation: "Relativity has zero bearing on Inverted Earth.",
      },
      3: {
        trapName: "Optics Distractor",
        whyTempting: "None.",
        refutation: "Optical spectral filters are physically routine.",
      },
    },
  },
  {
    id: "cons-q235",
    number: 235,
    tier: "Expert",
    subfield: SF.representationalHot,
    topic: "Kriegel vs. Rosenthal: Qualitative Character vs. Subjective Character",
    sourceAnchor: "Uriah Kriegel, Subjective Consciousness (2009), Ch. 1–2; David Rosenthal (2005)",
    stem: "In separating **Qualitative Character** (\"blueness / painfulness\") from **Subjective Character** (\"being experienced *for me*\"), what astonishing bullet does David Rosenthal bite that Uriah Kriegel finds completely unintelligible?",
    options: [
      "Kriegel insists human beings have zero qualitative experiences of color",
      "Both agree that unconscious states have vivid first-person phenomenal suffering",
      "Rosenthal insists *non-conscious* first-order mental states already possess *fully determinate sensory qualitative character* (unconscious mental quality of red or pain!) even when *no* HOT makes them conscious (\"what it’s like\"); Kriegel rejects \"unconscious redness quality\" as a contradiction, arguing *for-me-ness* is constitutive of qualitative consciousness itself",
      "Rosenthal argues subjective character belongs solely to tables and chairs",
    ],
    correctIndex: 2,
    correctExplanation:
      "Rosenthal draws a sharp wedge between *mental qualities* (defined relationally by sensory quality-space discrimination, which can occur *wholly unconsciously* in blindsight or subliminal priming!) and *subjective consciousness* (added extrinsically when a HOT represents you as having that state). Kriegel counters that \"what it is like for me\" (*subjective character*) isn’t an add-on pasted onto dead unconscious qualia—phenomenal blueness *is* a self-intimating modification of subjectivity.",
    teachingTakeaway:
      "Rosenthal’s radical claim: *Mental qualities* (redness, pain) exist *unconsciously* in quality-spaces before a HOT switches on *consciousness*; Kriegel says unconscious qualia make no sense.",
    distractorAnalysis: {
      0: {
        trapName: "Illusionist Flip",
        whyTempting: "None.",
        refutation: "Kriegel is an ardent realist about vivid sensory qualitative character.",
      },
      1: {
        trapName: "Self-Contradictory Trap",
        whyTempting: "None.",
        refutation: "\"Unconscious *vivid first-person suffering*\" is a contradiction in terms; Rosenthal carefully separates *unconscious mental pain-quality* from *consciously felt suffering*.",
      },
      3: {
        trapName: "Panpsychism Parody",
        whyTempting: "None.",
        refutation: "Rosenthal restricts consciousness strictly to creatures capable of HOTs.",
      },
    },
  },
  {
    id: "cons-q236",
    number: 236,
    tier: "Expert",
    subfield: SF.representationalHot,
    topic: "Chalmers on Representationalism & The Hard Problem",
    sourceAnchor: "David Chalmers, \"The Representational Character of Experience\" (2004)",
    stem: "Even if a First-Order Representationalist succeeds in pairing every color or shape quale cleanly with an intentional content (`redness` <-> `representing reflectance R`), why does Chalmers argue Strong Representationalism STILL fails to solve the Hard Problem?",
    options: [
      "Because Strong Representationalism must add the magic ingredient **\"poised\"** (or **\"consciously entertained\"**) intentional content (`PANIC`)—and explaining *why* poised nonconceptual tracking feels like vivid subjective experience from the inside, rather than occurring completely in the dark inside a zombie thermostat, leaves the Hard Problem untouched!",
      "Because Chalmers denies that visual experiences ever represent external trees",
      "Because Chalmers claims intentionality exists only in non-physical rocks",
      "Because representationalism uses too many acronyms",
    ],
    correctIndex: 0,
    correctExplanation:
      "Chalmers (2004) praises *pure* or *weak* representationalism as an elegant structural framework (`impure representationalism` links phenomenology to manner of representation), yet exposes the reductive sleight-of-hand in *Strong* Representationalism: ordinary cameras, thermostats, and subliminal blindsight states carry nonconceptual intentional content *without* consciousness! When Tye adds *\"poised for belief/desire,\"* that functional poise explains *cognitive access*, NOT *why poised tracking lights up phenomenally*.",
    teachingTakeaway:
      "Representationalism maps *which* content correlates with *which* quale—yet explaining why *poised* intentional representation glows from within still runs straight into the Hard Problem.",
    distractorAnalysis: {
      1: {
        trapName: "Anti-Intentionalist Caricature",
        whyTempting: "None.",
        refutation: "Chalmers explicitly endorses the tight link between perceptual phenomenology and intentional content (*Edenic* content).",
      },
      2: {
        trapName: "Panpsychism Confusion",
        whyTempting: "None.",
        refutation: "Clearly unrelated.",
      },
      3: {
        trapName: "Trivial Distractor",
        whyTempting: "None.",
        refutation: "Chalmers critiques the *explanatory gap*, not acronym length.",
      },
    },
  },
  {
    id: "cons-q237",
    number: 237,
    tier: "Expert",
    subfield: SF.neuroScientific,
    topic: "IIT 4.0: From Scalar Φ to Structural Φ-Structures",
    sourceAnchor: "Larissa Albantakis, Giulio Tononi et al., \"Integrated Information Theory (IIT) 4.0\" (PLoS Computational Biology, 2023)",
    stem: "In the evolution from IIT 3.0 to **IIT 4.0** (Albantakis, Tononi et al., 2023), why does the theory emphasize the full **Φ-structure** (causal distinctions and overlapping causal relations) rather than merely reporting a single scalar number `Φ`?",
    options: [
      "Because IIT 4.0 abolished the concept of integrated information altogether",
      "Because scalar `Φ` turned out to equal zero for every human brain",
      "Because IIT 4.0 restricts consciousness exclusively to mathematical calculators",
      "Because a single scalar `Φ` can only approximate *how much* integrated consciousness a system has (level), whereas the entire multidimensional **Φ-structure** of integrated distinctions and relations accounts for **what specific way** the experience feels (e.g., why visual space feels *extended* rather than like an auditory melody or pain!)",
    ],
    correctIndex: 3,
    correctExplanation:
      "One major flaw in naive pop-summaries of IIT is treating `Φ` as an all-purpose magic number. Actually, IIT 4.0 separates **System Integrated Information (`φ_s`)**—determining whether a substrate exists as a unified conscious complex—from its **Cause-Effect Structure (`Φ-structure`)**: the intricate web of causal *distinctions* (spots, edges, concepts) and *relations* (how spots bind/overlap spatially), which Haun & Tononi (2019) used to derive the very *feeling of 2D/3D spatial extension* directly from grid-like cortical topology!",
    teachingTakeaway:
      "Scalar `φ_s` = how unified a complex is; full `Φ-structure` (distinctions + relations) = the geometric *phenomenal shape* of what that complex experiences (e.g., spatial extension).",
    distractorAnalysis: {
      0: {
        trapName: "Reversed Revision Trap",
        whyTempting: "None.",
        refutation: "IIT 4.0 mathematically refines *intrinsic information* (`ii`) and `φ_s`—deepening integrated information rather than discarding it.",
      },
      1: {
        trapName: "Zero-Phi Misreading",
        whyTempting: "None.",
        refutation: "Exact `Φ` is computationally intractable on 16B neurons (so proxies like PCI are used), not equal to zero.",
      },
      2: {
        trapName: "Calculator Absurdity",
        whyTempting: "None.",
        refutation: "Digital calculators typically have modular low-Φ architectures.",
      },
    },
  },
  {
    id: "cons-q238",
    number: 238,
    tier: "Expert",
    subfield: SF.neuroScientific,
    topic: "Williford, Rudrauf & Merker: Projective Consciousness Model (PCM)",
    sourceAnchor: "David Rudrauf, Kenneth Williford, Karl Friston & Bjorn Merker (2017/2018)",
    stem: "What unique geometric element does the **Projective Consciousness Model (PCM)** (Rudrauf, Williford, Friston, Merker) add to Bayesian predictive processing to explain first-person spatial perspectivalness and Out-of-Body Experiences (OBEs)?",
    options: [
      "Denying that conscious experience ever feels spatially situated",
      "A **3D projective geometry internal frame** governed by real-time free-energy minimization—explicitly structuring experience from an unlocated *point of origin / vantage point* in projective space, so altering multisensory/vestibular priors naturally shifts the virtual vantage point outside the body (explaining OBEs geometrically)",
      "Claiming human retinas shoot physical laser beams outward to scan objects",
      "Replacing all Bayesian probability equations with medieval astrology",
    ],
    correctIndex: 1,
    correctExplanation:
      "Standard predictive processing models *what* probabilities the brain updates, yet struggles to explain *why* consciousness takes the vivid invariant form of a *first-person perspectival world-view centered on an elusive origin-point*! PCM marries active inference with **3D projective geometry** (`PGL(4)` transformations), modeling how an organism switches seamlessly between perspectives for imagination, social Theory of Mind, and embodied navigation—cleanly generating natural accounts of OBEs and Sartre/Husserl’s elusiveness of the \"prereflective point of view.\"",
    teachingTakeaway:
      "PCM = Active Inference + 3D Projective Geometry: explains why consciousness presents a *perspectival field radiating from an unseeable origin point* (and how that origin detaches in OBEs).",
    distractorAnalysis: {
      0: {
        trapName: "Aspatial Confound",
        whyTempting: "None.",
        refutation: "PCM’s signature contribution is modeling the *ubiquitous lived spatiality* of conscious perception.",
      },
      2: {
        trapName: "Extramission Myth",
        whyTempting: "Ancient Greek optics posited rays shooting from eyes.",
        refutation: "PCM uses *internal computational projective geometry* inside brain generative models, never ocular light emission.",
      },
      3: {
        trapName: "Pseudoscience Distractor",
        whyTempting: "None.",
        refutation: "PCM relies strictly on formal projective linear algebra and Karl Friston’s free-energy principle.",
      },
    },
  },
  {
    id: "cons-q239",
    number: 239,
    tier: "Expert",
    subfield: SF.neuroScientific,
    topic: "Pockett / Mele vs. Libet on *Timing of Conscious Decision* (`W`)",
    sourceAnchor: "Alfred Mele, Effective Intentions (2009); Susan Pockett (2002); Schurger et al. (2012)",
    stem: "Even before Schurger’s 2012 stochastic accumulator paper, how did philosopher Alfred Mele and neuroscientist Susan Pockett critique Libet’s claim that the `-550 ms` Readiness Potential (RP) represents an unconscious *decision* overriding conscious free will?",
    options: [
      "By proving subjects in Libet’s lab were hypnotized unconsciously",
      "By claiming muscle contraction precedes brain activity by three seconds",
      "By denying that motor cortex exhibits electrical potentials",
      "By noting that Libet conflated an *urge/pre-motor preparation bias* (like leaning forward before deciding *precisely now* to jump) with an irrevocable **decision** (`Type II RP`), whereas actual commitment to act (`decision`) may align much closer to `-200 ms` (`W`)—and cross-modal clock judgments inherently carry ~50–100 ms perceptual latency errors anyway",
    ],
    correctIndex: 3,
    correctExplanation:
      "Mele carefully separates *urges/preparatory readiness* from *executive decisions* (`distal vs. proximal intentions`): in Libet’s task, participants already agreed beforehand to flex \"whenever they feel the urge,\" so low-level motor preparation fluctuates naturally before a crisp proximal choice triggers! Combined with cross-modal attention shifts between watching a revolving spot (`W`) and feeling internal motor urges (Pockett), `-550 ms` RP fails to establish epiphenomenal \"no free will.\"",
    teachingTakeaway:
      "Mele’s conceptual razor on Libet: Preparatory neural ramping (`urge`) ≠ finalized *decision*—and monitoring a spinning clock mixes cross-modal attention lag.",
    distractorAnalysis: {
      0: {
        trapName: "Experimental Fantasy",
        whyTempting: "None.",
        refutation: "Normal awake volunteers.",
      },
      1: {
        trapName: "Reversed Order Error",
        whyTempting: "None.",
        refutation: "Cortical motor commands always precede peripheral EMG muscle bursts.",
      },
      2: {
        trapName: "Empirical Denial",
        whyTempting: "None.",
        refutation: "Kornhuber & Deecke discovered the *Bereitschaftspotential* (RP) robustly in 1965.",
      },
    },
  },
  {
    id: "cons-q240",
    number: 240,
    tier: "Expert",
    subfield: SF.neuroScientific,
    topic: "Solms & Friston: The \"Conscious Id\" & Brainstem Affective Primacy",
    sourceAnchor: "Mark Solms, The Hidden Spring (2021); Mark Solms & Karl Friston (2018)",
    stem: "How does Mark Solms’s \"Conscious Id\" model (developed with Karl Friston and building on Jaak Panksepp) invert both Freudian and corticocentric theories of consciousness?",
    options: [
      "Solms rejects Panksepp’s affective neuroscience in favor of pure linguistic behaviorism",
      "Solms agrees with Dennett that emotional feelings are fictional illusions",
      "Solms argues that *primary consciousness* originates NOT in cognitive neocortex (which handles largely unconscious perceptual-motor mapping!) but in **brainstem/midbrain homeostatic affect circuits** (like the periaqueductal gray and reticular activating nuclei), where *felt pleasant/unpleasant valence* acts as the urgent precision-weighting alarm of biological active inference!",
      "Solms claims the neocortex handles *all* affective feelings while the brainstem is purely unconscious",
    ],
    correctIndex: 2,
    correctExplanation:
      "Freud famously assumed the Id was unconscious while the Ego/Cortex was the seat of consciousness. Drawing on Panksepp (decorticate mammals, hydranencephalic children) and clinical neurology (how tiny 2 mm brainstem lesions in parabrachial/PAG nuclei obliterate consciousness while massive cortical lesions do not), Solms & Friston turn Freud upside down: **the Id is intrinsically conscious** as raw felt homeostatic *affect*, whereas neocortical predictive memory models largely stabilize and automate cognition unconsciously unless re-activated by affective precision!",
    teachingTakeaway:
      "Solms flips Freud and corticocentrism: Raw consciousness is *subcortical affective feeling* (Brainstem/PAG/Id), whereas neocortex runs vast unconscious predictive automatisms.",
    distractorAnalysis: {
      0: {
        trapName: "Behavorism Mix-up",
        whyTempting: "None.",
        refutation: "Solms explicitly builds *on* Jaak Panksepp’s Affective Neuroscience.",
      },
      1: {
        trapName: "Illusionist Reversal",
        whyTempting: "None.",
        refutation: "Solms treats felt affect as evolution’s foundational biological reality.",
      },
      3: {
        trapName: "Classical Corticocentric Inversion",
        whyTempting: "Matches standard GNW/IIT assumptions.",
        refutation: "Solms’s signature thesis is *brainstem affective primacy* over neocortex.",
      },
    },
  },
  {
    id: "cons-q241",
    number: 241,
    tier: "Expert",
    subfield: SF.panpsychismMonism,
    topic: "Roelofs: Structural Confusion & Phenomenal Blending",
    sourceAnchor: "Luke Roelofs, Combining Minds (2019), Ch. 6–7",
    stem: "In defending constitutive panpsychism against Sellars’s *Grain / Structural Mismatch Problem* (\"why doesn’t human redness look like billions of separate jittery micro-experiences?\"), what two mechanisms does Luke Roelofs invoke?",
    options: [
      "Panpsychists deny that human visual fields look smooth or continuous",
      "**Phenomenal blending** (distinct micro-qualities combine into smooth emergent gestalt qualities just as distinct spectral wavelengths blend into seamless white or intermediate orange) and **introspective structural confusion** (coarse human attention cannot resolve microscopic experiential parts any more than naked eyes resolve individual paint droplets in a smooth photograph)",
      "Micro-experiences physically evaporate out of the skull before introspection occurs",
      "Human brains contain only one single gigantic fundamental quark",
    ],
    correctIndex: 1,
    correctExplanation:
      "Roelofs confronts Sellars’s Grain Problem directly: why doesn’t seeing a pink ice cube reveal a mosaic of millions of neuronal micro-feels? First, phenomenal components *blend* structurally when integrated (as binocular rivalry/color mixing yields smooth unified tints); second, *inability to introspectively distinguish micro-parts* (\"confusion\" in Leibniz’s sense of hearing the roar of the sea without isolating each individual wave-splash!) shows macro-experience can contain genuine fine-grained micro-experiences without our coarse attention isolating them.",
    teachingTakeaway:
      "Leibniz’s Ocean Roar Analogy (updated by Roelofs): Hearing one smooth ocean roar doesn’t mean the individual wavelets aren’t really there—macro-attention blends and blurs fine micro-experiences.",
    distractorAnalysis: {
      0: {
        trapName: "Phenomenological Denial",
        whyTempting: "None.",
        refutation: "Roelofs accepts the smooth macro-phenomenology and explains *why* composed micro-parts appear smooth from the inside.",
      },
      2: {
        trapName: "Elimination Trap",
        whyTempting: "None.",
        refutation: "Constitutive panpsychism insists micro-experiences *remain real* constituents inside the macro-state.",
      },
      3: {
        trapName: "Physics Nonsense",
        whyTempting: "None.",
        refutation: "Brains contain roughly 10^27 atoms/quarks.",
      },
    },
  },
  {
    id: "cons-q242",
    number: 242,
    tier: "Expert",
    subfield: SF.panpsychismMonism,
    topic: "Shani & Kastrup: Dissociation & Layered Hiddenness in Cosmopsychism",
    sourceAnchor: "Itay Shani, \"Cosmopsychism: A Holistic Approach to the Metaphysics of Experience\" (2015); Bernardo Kastrup (2018)",
    stem: "How do cosmopsychists like Itay Shani and Bernardo Kastrup model the *Decombination Problem*—explaining why individual human minds feel mutually private and ignorant of the wider cosmic consciousness?",
    options: [
      "By modeling finite subjects as **partially dissociated / epistemically bounded sub-perspectives (\"alters\")** within one universal conscious field—analogous to clinical Dissociative Identity Disorder (DID) or dreaming characters within one mind, where lateral inhibitory boundaries block direct introspective access across alters without breaking overall cosmic unity",
      "By claiming individual human beings do not exist even conventionally",
      "By asserting that the cosmos forgets everything every five milliseconds",
      "By equating cosmopsychism with Type-A eliminative materialism",
    ],
    correctIndex: 0,
    correctExplanation:
      "If cosmic consciousness is one unified field, why can’t I read your mind right now? Shani distinguishes the cosmos’s **universal ocean-ground** (*revealed to itself as a whole*) from **localized vortex/lateral boundaries** (*partially concealed* from other vortices), while Kastrup cites *clinical dissociation* (and dreaming) as empirical existence-proofs that a *single underlying mind* can partition itself into mutually opaque, seemingly private experiential perspectives!",
    teachingTakeaway:
      "Cosmopsychism’s empirical metaphor for Decombination: *Dissociation*—just as one dreaming or dissociated mind sustains mutually blind perspectives, one cosmic consciousness hosts private finite alters.",
    distractorAnalysis: {
      1: {
        trapName: "Illusionism Confusion",
        whyTempting: "None.",
        refutation: "Both Shani and Kastrup treat finite subjects’ experiences as fully real localized perspectives.",
      },
      2: {
        trapName: "Cosmic Amnesia Absurdity",
        whyTempting: "None.",
        refutation: "Unrelated to physical/cosmic temporal continuity.",
      },
      3: {
        trapName: "Metaphysical Flip",
        whyTempting: "None.",
        refutation: "Cosmopsychism/Analytic Idealism is maximally realist about fundamental consciousness.",
      },
    },
  },
  {
    id: "cons-q243",
    number: 243,
    tier: "Expert",
    subfield: SF.panpsychismMonism,
    topic: "Montero’s \"Via Negativa\" Critique of Russellian Panpsychism",
    sourceAnchor: "Barbara Gail Montero, \"Post-Physicalism\" (2001) / \"Russellian Physicalism\" (2010)",
    stem: "What sharp skeptical objection does Barbara Gail Montero press against Russellian Panpsychists who claim \"the intrinsic nature of quarks must be *phenomenal/experiential* because experience is the only intrinsic nature we know\"?",
    options: [
      "Even if physics only reveals structural relations and leaves matter’s intrinsic *quiddity* hidden, inferring that those hidden intrinsic natures at the micro-level must be *experiential*—rather than wholly **non-mental, non-experiential inscrutables** (\"panprotopsychism without experience\" or Russellian *physicalism*)—is an unwarranted anthropomorphic leap!",
      "Montero proved that quarks possess mathematical formulas printed directly inside them",
      "Montero agrees with Chalmers that electrons definitely feel joyful",
      "Montero denies that physics studies matter at all",
    ],
    correctIndex: 0,
    correctExplanation:
      "Montero grants the Russell–Eddington premise: physics is structural and silent about intrinsic categorical grounds (`quiddities`). Yet why fill that blank space with *consciousness*?! Just because *our brains* happen to reveal one intrinsic phenomenon (human consciousness) doesn’t justify projecting micro-consciousness onto every quark and neutrino—perhaps non-experiential intrinsic properties ground physics and yield consciousness when organized in brains (*Russellian physicalism*).",
    teachingTakeaway:
      "Montero’s Gap in Russellian Panpsychism: Physics’ silence about intrinsic natures proves *ignorance*, not that those hidden micro-natures are *conscious* (\"Russellian physicalism\" remains open).",
    distractorAnalysis: {
      1: {
        trapName: "Literalism Error",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
      2: {
        trapName: "Opposite View Trap",
        whyTempting: "None.",
        refutation: "Montero is *critiquing* panpsychism’s inference to micro-experience.",
      },
      3: {
        trapName: "Anti-Physics Absurdity",
        whyTempting: "None.",
        refutation: "Montero engages modern physics and \"via negativa\" definitions of the physical carefully.",
      },
    },
  },
  {
    id: "cons-q244",
    number: 244,
    tier: "Expert",
    subfield: SF.illusionismTime,
    topic: "Chalmers vs. Frankish: Does \"Seeming\" Smuggle Realism Back Into Illusionism?",
    sourceAnchor: "David Chalmers, \"The Meta-Problem of Consciousness\" (2018); Keith Frankish (2016/2018)",
    stem: "How does Keith Frankish defend Illusionism against Galen Strawson and David Chalmers’s sharpest objection—\"Calling pain an *illusion* fails because an illusion is *itself* a phenomenal *seeming*, and if it *feels* like pain, then pain-consciousness is real!\"?",
    options: [
      "Frankish argues pain patients actually feel immense pleasure instead of discomfort",
      "Frankish distinguishes **phenomenal seeming** (having real intrinsic qualia) from **epistemic/introspective seeming** (a physical system’s disposition to form urgent, non-inferential judgments and misrepresent internal *quasi-phenomenal* states as simple/intrinsic/ineffable)—showing that an *introspective misrepresentation* requires no real qualia any more than a mirror illusion requires real ghosts!",
      "Frankish concedes that non-physical Cartesian qualia really exist after all",
      "Frankish denies that humans can experience any optical illusions",
    ],
    correctIndex: 1,
    correctExplanation:
      "Strawson famously called Illusionism \"the silliest claim ever made\" because \"the illusion of consciousness *is* consciousness.\" Frankish replies that Strawson equivocates on *seeming*: in cognitive science, a thermostat or neural model can *represent* (or *epistemically seem to itself* via functional dispositions) that something has property `X` without instantiating `X`! Introspection misrepresents messy physical neural tracking (`quasi-phenomenal` dispositional states) as simple magical qualia—no real qualia required to sustain the *belief/representation* of qualia.",
    teachingTakeaway:
      "Illusionists break Strawson’s trap by splitting *phenomenal seeming* (having qualia) from *introspective representation* (systematically judging/reacting *as if* one has qualia).",
    distractorAnalysis: {
      0: {
        trapName: "Hedonic Inversion Trap",
        whyTempting: "None.",
        refutation: "Pain’s functional aversion, distress, and bodily alarm (`quasi-phenomenal` pain) remain completely real in illusionism.",
      },
      2: {
        trapName: "Surrender Trap",
        whyTempting: "None.",
        refutation: "Frankish remains an unwavering strong illusionist.",
      },
      3: {
        trapName: "Literal Optical Denial",
        whyTempting: "None.",
        refutation: "Frankish constantly appeals to *real perceptual illusions* as his central explanatory analogy.",
      },
    },
  },
  {
    id: "cons-q245",
    number: 245,
    tier: "Expert",
    subfield: SF.illusionismTime,
    topic: "Schwitzgebel: Radical Introspective Unreliability",
    sourceAnchor: "Eric Schwitzgebel, Perplexities of Consciousness (2011)",
    stem: "Which surprising empirical findings does Eric Schwitzgebel marshal in *Perplexities of Consciousness* to challenge Cartesian confidence in infallible introspection of our own present experience?",
    options: [
      "Human beings never forget what they dreamed ten years ago",
      "Introspection gives humans exact decimal measurements of blood glucose",
      "Ordinary people wildly misjudge the crispness/color of their peripheral visual field (\"refrigerator-light / Grand Illusion\"), radically reverse claims across decades on whether dreams are colored vs. black-and-white, and struggle to report whether emotional phenomenology involves bodily arousal or pure cognitive thoughts—exposing everyday introspection as surprisingly error-prone and theory-laden!",
      "People accurately report every single neuron firing in their V1 cortex",
    ],
    correctIndex: 2,
    correctExplanation:
      "Long before grand metaphysics, Schwitzgebel tests *plain everyday introspection*: ask normal adults \"Do you feel crisp full-color detail 30 degrees out in your peripheral vision right now?\", \"Do you experience inner speech with pitch/timbre?\", or \"Did people really dream in black-and-white in the 1950s?\" Their confident answers routinely collapse under empirical testing—supporting Dennett and Frankish’s claim that introspection is a noisy, theory-contaminated construct rather than an infallible inner mirror.",
    teachingTakeaway:
      "Schwitzgebel’s empirical skepticism: If we can’t even introspect reliably whether our peripheral vision is colorful or whether our dreams have color, why trust introspection’s \"irreducible qualia\" metaphysics?",
    distractorAnalysis: {
      0: {
        trapName: "Memory Perfection Myth",
        whyTempting: "None.",
        refutation: "Dream recall fades rapidly within minutes of waking.",
      },
      1: {
        trapName: "Physiological Nonsense",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
      3: {
        trapName: "Hyper-Introspection Myth",
        whyTempting: "None.",
        refutation: "Humans have zero direct introspective access to individual V1 action potentials.",
      },
    },
  },
  {
    id: "cons-q246",
    number: 246,
    tier: "Expert",
    subfield: SF.illusionismTime,
    topic: "Dainton’s Extensional Overlap vs. Lee’s Atomistic Retentionalism",
    sourceAnchor: "Barry Dainton, Stream of Consciousness (2000); Geoffrey Lee (2014)",
    stem: "In contemporary analytic philosophy of temporal consciousness, how does Barry Dainton’s **Overlap Extensionalism** avoid the \"repeated-notes paradox\" that plagues naive cinematic models of the specious present?",
    options: [
      "Dainton claims human hearing skips every second musical note automatically",
      "Dainton denies that melodies ever take physical time to play",
      "Lee and Dainton both agree that consciousness freezes permanently for 10 minutes between notes",
      "If successive ~1-second specious presents `Do-Re` and `Re-Mi` were totally separate containers, you would hear `Re` *twice* in succession; Dainton solves this by holding that neighboring specious presents **literally share the same numerical token experience of `Re` as an overlapping part** (`Extensional Overlap`) rather than duplicating `Re` into two separate snapshots!",
    ],
    correctIndex: 3,
    correctExplanation:
      "To explain continuous temporal flow (`Do -> Re -> Mi`), suppose window 1 contains `[Do-Re]` and window 2 contains `[Re-Mi]`. If those two windows were isolated discrete atoms (as Geoffrey Lee’s *atomistic retentionalism* must carefully prevent via non-experiential transitions), you’d experience `Re` *twice* (`Do-Re-Re-Mi`)! Dainton’s *Extensional Overlap* treats the stream of consciousness like overlapping roof tiles: the very same token event `Re` is co-conscious with `Do` in Window 1 AND co-conscious with `Mi` in Window 2.",
    teachingTakeaway:
      "Why doesn’t `Do-Re` + `Re-Mi` sound like `Do-Re-Re-Mi`? Dainton says neighboring specious presents *literally share the same overlapping token of `Re`*.",
    distractorAnalysis: {
      0: {
        trapName: "Sensory Deficit Trap",
        whyTempting: "None.",
        refutation: "Melodic flow depends on hearing consecutive notes smoothly.",
      },
      1: {
        trapName: "Physical Time Denial",
        whyTempting: "None.",
        refutation: "Extensionalism specifically matches experiential temporal extension to real objective brain-process intervals.",
      },
      2: {
        trapName: "Time-Scale Absurdity",
        whyTempting: "None.",
        refutation: "Specious presents span ~0.5 to 3 seconds.",
      },
    },
  },
  {
    id: "cons-q247",
    number: 247,
    tier: "Expert",
    subfield: SF.indianTraditions,
    topic: "Advaita: *Srsti-Drsti-Vada* vs. *Drsti-Srsti-Vada*",
    sourceAnchor: "Prakasananda, Vedantasiddhantamuktavali; Madhusudana Sarasvati, Siddhantabindu",
    stem: "Inside later Advaita Vedanta sub-schools, what radical epistemic-ontological move defines Prakasananda’s **Drsti-Srsti-Vada** (\"perception IS creation\") in contrast to standard Vivarana *Srsti-Drsti-Vada* (\"creation precedes perception\")?",
    options: [
      "*Drsti-Srsti-Vada* claims human eyeballs physically build brick houses out of light beams",
      "Rejecting even a persistent unperceived *Vyavaharika* physical world outside cognition, *Drsti-Srsti-Vada* insists empirical objects (like dream-tigers) exist **only in and for the moment of conscious perception (`esse est percipi`)**—so there is no lingering external world left behind to explain once non-dual *Sakshi* is realized!",
      "Prakasananda endorses Carvaka atomistic materialism over consciousness",
      "Both Advaita sub-schools deny the existence of pure consciousness (*Brahman*)",
    ],
    correctIndex: 1,
    correctExplanation:
      "Mainstream Advaita (*Srsti-Drsti-Vada*) grants empirical objects conventional persistence even when nobody is looking (*Vyavaharika* realism—Shankara famously refutes Yogacara dream-equivalence in *BSB* II.2.28!). By contrast, Prakasananda’s radical *Drsti-Srsti-Vada* (\"seeing is creating\") collapses *Vyavaharika* persistence into fleeting *Pratibhasika* dream-like immediacy (`drsti` = `srsti`), prefiguring George Berkeley’s subjective idealism from within Advaita non-dualism.",
    teachingTakeaway:
      "Mainstream Advaita (*Srsti-Drsti*): World persists conventionally when unperceived; Radical Advaita (*Drsti-Srsti*, Prakasananda): Perceived world exists *only while perceived*—closer to Berkeley.",
    distractorAnalysis: {
      0: {
        trapName: "Extramission Literalism",
        whyTempting: "None.",
        refutation: "*Drsti* means *conscious awareness/cognition*, not optical eyeball rays.",
      },
      2: {
        trapName: "Carvaka Flip",
        whyTempting: "None.",
        refutation: "Prakasananda is the most radical consciousness-only *idealist* inside the Advaita lineage.",
      },
      3: {
        trapName: "Nihilism Error",
        whyTempting: "None.",
        refutation: "Both sub-schools uphold non-dual *Brahman* (*Sat-Cit-Ananda*) as the sole absolute truth.",
      },
    },
  },
  {
    id: "cons-q248",
    number: 248,
    tier: "Expert",
    subfield: SF.indianTraditions,
    topic: "Dharmakirti: *Sahopalambhaniyama* (Invariant Co-Apprehension)",
    sourceAnchor: "Dharmakirti, Pramanaviniscaya I.54cd–55",
    stem: "What is Dharmakirti’s famous **Sahopalambhaniyama** (\"Rule of Invariant Co-Apprehension\") argument linking reflexive consciousness (*svasamvedana*) to Yogacara Buddhist Idealism (*Vijnaptimatrata*)?",
    options: [
      "Dharmakirti proved that physical objects can be seen easily even when zero consciousness exists",
      "Because *sahopalambhaniyama* is a dietary rule for monastic fasting",
      "Because Dharmakirti defends Nyaya’s dualism between external substance-pots and unconscious cognitions",
      "Blue (`nila`) and the awareness-of-blue (`nilabuddhi`) are **invariably apprehended together**—never once in experience has anyone apprehended blue *apart from* awareness, nor bare awareness apart from a content; just like seeing a double moon due to double vision, this invariant inseparability proves blue and awareness are **non-distinct** (*abheda*) aspects of one mental event!",
    ],
    correctIndex: 3,
    correctExplanation:
      "Dharmakirti’s celebrated inference (`Sahopalambhaniyama`): Whenever `X` and `Y` are *never* observed separately (`abheda`), just as two moons seen with pressed eyeballs are not two distinct objects, perceived blue (`X`) and conscious awareness of blue (`Y`) are *not two ontologically distinct things*! Combined with *svasamvedana* (awareness knows itself), this gives Dharmakirti’s signature bridge from *phenomenological epistemology* to *Yogacara mind-only idealism*—directly challenged later by Nyaya realists (\"of course you only see objects *when* seeing them—that’s a tautology about perception, not proof objects don’t exist outside!\").",
    teachingTakeaway:
      "Dharmakirti’s *Sahopalambhaniyama* = \"Never blue without awareness-of-blue -> therefore blue = awareness-mode!\" (India’s sharper predecessor to Berkeley’s Master Argument).",
    distractorAnalysis: {
      0: {
        trapName: "Naive Realism Reversal",
        whyTempting: "None.",
        refutation: "That is the exact externalist position Dharmakirti attacks.",
      },
      1: {
        trapName: "Monastic Distractor",
        whyTempting: "None.",
        refutation: "*Saha-upalambha-niyama* literally means \"rule (*niyama*) of simultaneous/co-apprehension (*saha-upalambha*).\"",
      },
      2: {
        trapName: "Sectarian Inversion",
        whyTempting: "None.",
        refutation: "Nyaya is Dharmakirti’s chief external-realist philosophical opponent.",
      },
    },
  },
  {
    id: "cons-q249",
    number: 249,
    tier: "Expert",
    subfield: SF.indianTraditions,
    topic: "Nyaya–Vaisesika *Atman*: Consciousness as an Adventitious Quality",
    sourceAnchor: "Gautama, Nyaya Sutra I.1.10; Prasastapada; Udayana, Atmatattvaviveka",
    stem: "How does the **Nyaya–Vaisesika** view of consciousness and the Self (*Atman*) contrast *dramatically* with BOTH Advaita Vedanta AND Samkhya?",
    options: [
      "Unlike Advaita and Samkhya (where consciousness IS the immutable eternal essence of *Atman*/*Purusha*), Nyaya treats consciousness (*buddhi/jnana*) as a merely **contingent, adventitious quality (*agantuka-guna*)** arising in an intrinsically non-conscious substantial *Atman* only when hooked up to *manas*, senses, and a physical body—meaning in deep sleep and final liberation (*apavarga*), the *Atman* has **zero consciousness**!",
      "Nyaya holds that the Self (*Atman*) consists strictly of five physical bones",
      "Nyaya agrees with Buddhism that there is no enduring Self (*anatman*) whatsoever",
      "Nyaya insists that even liberated souls feel continuous intense bodily pain",
    ],
    correctIndex: 0,
    correctExplanation:
      "A remarkable, often-overlooked surprise in comparative philosophy! Nyaya defends an eternal enduring Self (*Atman*) vigorously against Buddhists and Carvakas (using memory synthesis and cross-modal unity—knowing \"the object I *see* is the same one I *touch*\"!). Yet unlike Descartes or Advaita, Nyaya refuses to equate *Atman* with consciousness itself: *Atman* is a substratum (*dravya*) that *acquires* temporary conscious states (*jnanas*) only via physical contact with *manas* and body. Therefore, ultimate liberation (*apavarga*) is total absence of suffering *and* absence of consciousness—mocked by Advaitins as \"becoming like a stone\" (*pashana-kalpa*)!",
    teachingTakeaway:
      "Nyaya’s twist: There IS an eternal immaterial Self (*Atman*), yet consciousness is only an *occasional property* it picks up in a body—lost completely in deep sleep and liberation!",
    distractorAnalysis: {
      1: {
        trapName: "Materialist Caricature",
        whyTempting: "None.",
        refutation: "Nyaya argues strenuously *against* Carvakas that *Atman* is an immaterial all-pervading substance distinct from the body.",
      },
      2: {
        trapName: "Buddhist Conflation",
        whyTempting: "None.",
        refutation: "Udayana wrote the entire *Atmatattvaviveka* specifically to refute Buddhist *anatman*.",
      },
      3: {
        trapName: "Reversed Liberation Goal",
        whyTempting: "None.",
        refutation: "Nyaya defines liberation (*apavarga*) as absolute permanent cessation of all pain (*duhkha-atyanta-nivrtti*).",
      },
    },
  },
  {
    id: "cons-q250",
    number: 250,
    tier: "Expert",
    subfield: SF.indianTraditions,
    topic: "Cross-Cultural Architectural Synthesis: Same-Order, HOT, and MPE",
    sourceAnchor: "Synthesis: Dignaga/Prabhakara, Nyaya, Abhinavagupta, Rosenthal, Kriegel, Metzinger (2024)",
    stem: "Putting classical Indian consciousness debates alongside 21st-century analytic philosophy of mind and neuroscience reveals which structural convergence across traditions?",
    options: [
      "Contemporary Western neuroscience proved that ancient Sanskrit debates only applied to plants",
      "Both traditions concluded that consciousness is identical to digestive acid",
      "Indian philosophy independently mapped the exact core architectural trilemma dominating modern debates: extrinsic higher-order apperception (Nyaya *anuvyavasaya* <-> Rosenthal’s **HOT**), intrinsic reflexive self-awareness (Dignaga *svasamvedana* / Prabhakara *triputi* <-> Kriegel/Zahavi’s **Same-Order Self-Representationalism**), and bare non-dual epistemic openness (Advaita *Sakshi* / Abhinavagupta *Prakasha–Vimarsha* <-> Metzinger/Friston’s **Minimal Phenomenal Experience**)",
      "Classical Indian thinkers lacked any vocabulary for epistemology, regress, or self-awareness",
    ],
    correctIndex: 2,
    correctExplanation:
      "Closing our 250-question arc: far from \"exotic mysticism,\" classical Indian traditions ran the earliest multi-century technical symposium on consciousness—discovering the Transitivity regress, formulating Higher-Order apperception (*anuvyavasaya*) vs. Same-Order reflexivity (*svasamvedana* / *triputi*) vs. passive vs. agentive pure awareness (*Sakshi* vs. *Prakasha–Vimarsha*), and furnishing empirical contemplative reports now directly powering computational models of Minimal Phenomenal Experience (MPE).",
    teachingTakeaway:
      "Two millennia of Sanskrit *pramana* debates + 21st-century cognitive neuroscience converge on one shared conceptual map of awareness—from extrinsic monitoring to intrinsic reflexivity to pure witness presence.",
    distractorAnalysis: {
      0: {
        trapName: "Absurdity Distractor",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
      1: {
        trapName: "Biological Parody",
        whyTempting: "None.",
        refutation: "Clearly false.",
      },
      3: {
        trapName: "Eurocentric Blindness Trap",
        whyTempting: "Many Western curricula still omit Indian epistemology.",
        refutation: "Sanskrit epistemology developed hyper-rigorous logic (*nyaya/pramana*) on regress, intentionality, and self-luminosity over a millennium before Descartes.",
      },
    },
  },
];
