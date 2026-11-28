import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedQuestionsPart1: ExamQuestion[] = [
  // ============================================================================
  // SET II: Q51–Q100 (10 Basic, 13 Intermediate, 14 Advanced, 13 Expert)
  // ============================================================================
  {
    id: 'phen-q51',
    number: 51,
    tier: 'Basic',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Brentano: Intentional Inexistence',
    sourceAnchor: 'Franz Brentano, Psychology from an Empirical Standpoint (1874), Book II, Ch. 1',
    stem: 'What does Franz Brentano’s criterion of "intentional inexistence" (*intentionale Inexistenz*) signify as the defining mark of mental phenomena?',
    options: [
      'That every mental act (judging, loving, perceiving) bears an internal reference or directedness toward an object—whether or not that object exists physically',
      'That mental phenomena do not exist in reality and are illusions of folk psychology',
      'That physical stones secretly harbor unconscious thoughts inside their atoms',
      'That consciousness can only ever perceive objects actually touching the eyeballs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Brentano revived the Scholastic Latin root *in-esse* ("existing within"): every psychical act holds an object immanently as its target-reference, distinguishing mental phenomena from physical qualities like color or warmth.',
    teachingTakeaway:
      'Always read Latin *in-* in Brentano’s "inexistence" as "directed inward toward an intended target," never as "non-existence."',
    distractorAnalysis: {
      1: {
        trapName: 'Etymology Illusion Trap',
        whyTempting: 'Modern English "inexistence" sounds identical to "non-existence."',
        refutation: 'Brentano explicitly affirms mental phenomena are the most certain empirical realities; *in-esse* denotes object-containment inside intentional reference.',
      },
      2: {
        trapName: 'Panpsychist Projection',
        whyTempting: '"Inexistence" sounds like hidden inner life inside matter.',
        refutation: 'Brentano uses intentionality specifically to mark a sharp divide separating mental acts from inanimate physical phenomena.',
      },
      3: {
        trapName: 'Contact Empiricism Error',
        whyTempting: 'Physical sensation requires bodily contact.',
        refutation: 'Intentionality readily targets absent, future, mathematical, or fictional objects without physical contact.',
      },
    },
  },
  {
    id: 'phen-q52',
    number: 52,
    tier: 'Basic',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Brentano: Inner Perception vs. Inner Observation',
    sourceAnchor: 'Franz Brentano, Psychology from an Empirical Standpoint (1874), Book I, Ch. 2',
    stem: 'Why does Brentano insist that psychology relies on *inner perception* (*innere Wahrnehmung*) while rejecting *inner observation* (*innere Beobachtung*)?',
    options: [
      'Because inner observation requires an illegal medical license in Vienna',
      'Because attempting to turn explicit watchful scrutiny onto a live emotion like rage immediately alters or destroys the very rage being watched, whereas incidental inner perception accompanies every act without splitting attention',
      'Because humans have zero awareness of their own mental states while awake',
      'Because inner observation can only study childhood memories via dream journals',
    ],
    correctIndex: 1,
    correctExplanation:
      'Answering Auguste Comte’s objection that an eye cannot see itself seeing, Brentano distinguishes impossible split-attention *inner observation* from immediate, infallible incidental *inner perception* accompanying every mental act.',
    teachingTakeaway:
      'Self-awareness does not require staring at your own brain like a third-person lab specimen; experience illuminates itself incidentally while attending outward.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Fabrication',
        whyTempting: '19th-century Vienna saw fierce debates over experimental psychology.',
        refutation: 'Brentano’s objection is strictly methodological and phenomenological, not legal.',
      },
      2: {
        trapName: 'Eliminativist Inversion',
        whyTempting: 'Rejecting introspection sounds like denying first-person awareness.',
        refutation: 'Brentano makes immediate *inner perception* the rock-solid foundation of descriptive psychology.',
      },
      3: {
        trapName: 'Freudian Conflation',
        whyTempting: 'Dream analysis became famous shortly afterward in Vienna.',
        refutation: 'Brentano analyzes live waking conscious acts, never unconscious dream symbolism.',
      },
    },
  },
  {
    id: 'phen-q53',
    number: 53,
    tier: 'Basic',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Epoché vs. Pyrrhonian Skepticism',
    sourceAnchor: 'Edmund Husserl, Ideas I (1913), §§31–32',
    stem: 'What distinguishes Husserl’s phenomenological *epoché* from ancient Pyrrhonian skepticism even though both share the Greek term *epoché* ("suspension of judgment")?',
    options: [
      'Pyrrhonians suspend belief to attain tranquil indifference (*ataraxia*) amid equipollent arguments, whereas Husserl brackets the natural attitude’s naive existence-thesis specifically to disclose transcendental constitution as a rigorous science',
      'Pyrrhonians accepted Husserlian transcendental idealism unconditionally',
      'Husserl suspended belief only about mathematical triangles, never chairs or trees',
      'Ancient Skeptics invented eidetic imaginative variation in Alexandria',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Sextus Empiricus uses *epoché* to induce quietist suspension across conflicting appearances, Husserl neutralizes the general thesis of the natural attitude precisely as an opening method into positive constitutive science.',
    teachingTakeaway:
      'Same Greek word, opposite destination: Pyrrhonian *epoché* halts theoretical inquiry for peace of mind; Husserlian *epoché* unlocks rigorous phenomenological investigation.',
    distractorAnalysis: {
      1: {
        trapName: 'Anachronism Error',
        whyTempting: 'Both schools examine appearances (*phainomena*).',
        refutation: 'Transcendental phenomenology was formulated by Husserl nearly two millennia after Pyrrho and Sextus.',
      },
      2: {
        trapName: 'Scope Restriction Error',
        whyTempting: 'Husserl was trained in mathematics.',
        refutation: 'Universal phenomenological epoché brackets *all* natural-worldly positings, including both physical nature and unexamined formal dogmas.',
      },
      3: {
        trapName: 'Methodological Misattribution',
        whyTempting: 'Greek geometry flourished in Alexandria.',
        refutation: 'Free imaginative variation as a method for *Wesensschau* is distinctively Husserlian.',
      },
    },
  },
  {
    id: 'phen-q54',
    number: 54,
    tier: 'Basic',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Primal Impression & Protention',
    sourceAnchor: 'Husserl, Phenomenology of the Consciousness of Internal Time (1928), §§11, 24',
    stem: 'Within Husserl’s tripartite model of internal time-consciousness, what role does *protention* play when listening to a familiar rising musical scale?',
    options: [
      'It erases all memory of earlier notes so every sound seems brand new',
      'It creates an empty forward-directed horizon anticipating the imminent next tone—making melodic surprise possible if a wrong note strikes',
      'It calculates the acoustic frequency of sound waves in hertz consciously',
      'It freezes consciousness inside a single static timeless point',
    ],
    correctIndex: 1,
    correctExplanation:
      'Alongside *retention* (holding the sinking past edge) and *Urimpression* (actual now-phase), *protention* pre-sketches imminent temporal continuation passively—which is why a dissonant wrong note immediately jars our living expectation.',
    teachingTakeaway:
      'Without forward-leaning *protention*, you could never feel suspense, rhythm, or surprise at an interrupted sentence.',
    distractorAnalysis: {
      0: {
        trapName: 'Amnesia Distortion',
        whyTempting: 'Forward focus sounds detached from past notes.',
        refutation: 'Protention always operates in unbroken synthesis with retention of the just-elapsed notes.',
      },
      2: {
        trapName: 'Scientistic Substitution',
        whyTempting: 'Music involves acoustic frequencies.',
        refutation: 'Protention is pre-reflective lived temporal anticipation, requiring zero knowledge of physics.',
      },
      3: {
        trapName: 'Instantaneous Snapshot Trap',
        whyTempting: 'Primal impression represents the live edge.',
        refutation: 'Protention specifically prevents the living present from collapsing into a zero-width frozen point.',
      },
    },
  },
  {
    id: 'phen-q55',
    number: 55,
    tier: 'Basic',
    subfield: SF.intersubjectivitySocial,
    topic: 'Max Scheler: Emotional Contagion vs. Fellow-Feeling',
    sourceAnchor: 'Max Scheler, The Nature of Sympathy (1923), Part I, Ch. 2',
    stem: 'According to Max Scheler in *The Nature of Sympathy*, why does catching panic inside a screaming crowd (*Gefühlsansteckung*) fail to qualify as genuine fellow-feeling (*Mitgefühl*)?',
    options: [
      'Because panic spreads causally without intentional awareness or care directed toward another distinct person’s suffering—you simply suffer *your own* infected dread',
      'Because Scheler argued human beings can never experience any shared emotions whatsoever',
      'Because genuine fellow-feeling happens exclusively during physical solitude',
      'Because crowd panic is solely an optical hallucination',
    ],
    correctIndex: 0,
    correctExplanation:
      'Scheler sharpens phenomenological empathy by separating involuntary emotional contagion (which treats the other’s affect like an infectious spark rather than recognizing *their* perspective) from intentional *Mitgefühl* preserving self–other distinction.',
    teachingTakeaway:
      'Feeling swept up by room mood or online outrage is Schelerian *contagion*, not moral empathy.',
    distractorAnalysis: {
      1: {
        trapName: 'Solipsistic Misreading',
        whyTempting: 'Critiquing crowd emotion sounds skeptical of shared feelings.',
        refutation: 'Scheler celebrates genuine *Mitgefühl* and shared *Miteinanderfühlen* (e.g., grieving parents sharing one sorrow).',
      },
      2: {
        trapName: 'Isolation Paradox',
        whyTempting: 'Maintaining boundary sounds solitary.',
        refutation: 'Fellow-feeling is constitutively relational—it requires *two* distinct experiencing centers.',
      },
      3: {
        trapName: 'Perceptual Denial Error',
        whyTempting: 'None of the panic is logically justified.',
        refutation: 'Emotional contagion transmits real felt affect—it simply lacks intentional other-directedness.',
      },
    },
  },
  {
    id: 'phen-q56',
    number: 56,
    tier: 'Basic',
    subfield: SF.intersubjectivitySocial,
    topic: 'Alfred Schutz: Umwelt vs. Mitwelt',
    sourceAnchor: 'Alfred Schutz, The Phenomenology of the Social World (1932), Ch. 4',
    stem: 'In Alfred Schutz’s social phenomenology, how does the *Umwelt* (world of consociates) differ from the *Mitwelt* (world of contemporaries)?',
    options: [
      'In the *Umwelt* we share immediate face-to-face space and vivid mutual time ("We-relation"), whereas in the *Mitwelt* we relate to living contemporaries indirectly through anonymous social roles and *typifications*',
      'The *Umwelt* includes only inanimate trees and stones, whereas *Mitwelt* includes pets',
      'The *Mitwelt* exists solely in ancient recorded history before 1800',
      'Schutz rejects typifications completely inside modern institutions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Schutz maps social distance phenomenologically: laughing across a table with a friend inhabits a direct reciprocal *Umwelt* We-relation, while trusting an unnamed postal worker or voter relies on anonymous *Mitwelt* ideal types.',
    teachingTakeaway:
      'Consociates share your living present directly (*Umwelt*); contemporaries interact with you via social scripts (*Mitwelt*).',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Literalism',
        whyTempting: 'In biology, *Umwelt* means an animal’s surrounding ecological environment (Uexküll).',
        refutation: 'In Schutz’s sociology, *Umwelt* specifically denotes one’s immediate face-to-face human social circle.',
      },
      2: {
        trapName: 'Vorwelt Confusion',
        whyTempting: 'Schutz also classifies historical time domains.',
        refutation: 'Ancestors and historical figures belong to the *Vorwelt* (predecessors), whereas *Mitwelt* covers living contemporaries.',
      },
      3: {
        trapName: 'Anti-Typification Myth',
        whyTempting: 'Stereotypes can distort judgment.',
        refutation: 'Schutz proves typifications are the indispensable scaffolding of all social coordination.',
      },
    },
  },
  {
    id: 'phen-q57',
    number: 57,
    tier: 'Basic',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Being-in-the-World vs. Spatial Containment',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §12',
    stem: 'Why does Heidegger insist in §12 of *Being and Time* that Dasein’s "Being-in" (*In-Sein*) is radically different from water being *in* a glass or a coat hanging *in* a closet?',
    options: [
      'Because human bodies lack physical volume or spatial weight',
      'Because water-in-a-glass describes two physical things sitting side-by-side geometrically (*insideness*), whereas Dasein’s "Being-in" means existential *dwelling alongside* and caring about a meaningful world',
      'Because Heidegger denies physical containers exist inside nature',
      'Because Dasein exists outside the universe like a Platonic soul',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on the Old German etymology *innan* ("to reside, dwell, be familiar with"), Heidegger shows Dasein is "in" the world through engaged concern and familiarity, not as one geometric box tucked inside a larger spatial crate.',
    teachingTakeaway:
      'You are "in" Paris or "in" music by inhabiting its meaningful world—not like a marble resting inside a jar.',
    distractorAnalysis: {
      0: {
        trapName: 'Immaterialism Caricature',
        whyTempting: 'Distinguishing existentiality from geometry sounds anti-physical.',
        refutation: 'Heidegger acknowledges human bodies have physical *Vorhandenheit* dimensions when measured; that just isn’t Dasein’s primary Being.',
      },
      2: {
        trapName: 'Realism Denial Error',
        whyTempting: 'Critiquing containment metaphors sounds antirealist.',
        refutation: 'Heidegger uses the glass and closet precisely as legitimate examples of physical categorical insideness.',
      },
      3: {
        trapName: 'Dualist Regression',
        whyTempting: 'Cartesian souls sit non-spatially.',
        refutation: 'Dasein is inseparably *Being-in-the-world*—never an unworldly ghost.',
      },
    },
  },
  {
    id: 'phen-q58',
    number: 58,
    tier: 'Basic',
    subfield: SF.existentialEmbodied,
    topic: 'Sartre: Being-in-Itself vs. Being-for-Itself',
    sourceAnchor: 'Jean-Paul Sartre, Being and Nothingness (1943), Intro & Part I',
    stem: 'How does Jean-Paul Sartre distinguish *being-in-itself* (*l’être-en-soi*) from *being-for-itself* (*l’être-pour-soi*)?',
    options: [
      'Being-in-itself is solid, non-conscious, self-identical fullness ("it is what it is"), whereas being-for-itself is conscious human freedom defined by lack and self-questioning ("it is what it is not and is not what it is")',
      'Being-in-itself belongs exclusively to artists, whereas being-for-itself describes stones',
      'Both terms refer identically to the unconscious Freudian Id',
      'Being-for-itself is an eternal fixed essence stamped into DNA before birth',
    ],
    correctIndex: 0,
    correctExplanation:
      'A rock or inkwell (*en-soi*) simply coincides solidly with itself without gaps or projects; consciousness (*pour-soi*) introduces a hollow gap of negation (*nihilation*), perpetually projecting beyond its fixed past toward unchosen future possibilities.',
    teachingTakeaway:
      'Rocks simply *are* what they are (*en-soi*); conscious humans perpetually outrun what they’ve been (*pour-soi*).',
    distractorAnalysis: {
      1: {
        trapName: 'Ontology Reversal',
        whyTempting: 'Both terms use *être* (being).',
        refutation: 'Stones exemplify inert *en-soi*, whereas human consciousness is *pour-soi*.',
      },
      2: {
        trapName: 'Psychoanalytic Substitution',
        whyTempting: 'Sartre debates Freud in *Being and Nothingness*.',
        refutation: 'Sartre rejects Freud’s deterministic unconscious and defines *pour-soi* as translucent conscious freedom.',
      },
      3: {
        trapName: 'Essentialist Trap',
        whyTempting: 'Everyday language links "for itself" with stable identity.',
        refutation: 'Sartre defines *pour-soi* specifically by lacking any pre-given fixed essence.',
      },
    },
  },
  {
    id: 'phen-q59',
    number: 59,
    tier: 'Basic',
    subfield: SF.alterityHermeneutics,
    topic: 'Levinas: Ethics as First Philosophy',
    sourceAnchor: 'Emmanuel Levinas, Totality and Infinity (1961), Section I & III',
    stem: 'Why does Emmanuel Levinas declare "ethics is first philosophy" against Western ontology from Parmenides through Heidegger?',
    options: [
      'Because he argues moral rules are purely arbitrary social conventions',
      'Because traditional ontology reduces every stranger into a known category inside my concepts (*Totality*), whereas the ethical encounter with the Other’s vulnerable *Face* (*Infinity*) precedes and grounds theoretical knowledge itself',
      'Because he wanted to abolish logic and natural science completely',
      'Because ethics reduces directly to utilitarian pleasure-minus-pain arithmetic',
    ],
    correctIndex: 1,
    correctExplanation:
      'Levinas argues Western ontology privileges sovereign comprehension—absorbing the stranger into the "Same"—whereas my immediate, asymmetrical responsibility before the Other’s vulnerable Face disrupts egoism and makes genuine objectivity and language possible.',
    teachingTakeaway:
      'For Levinas, "Who owes what to the vulnerable stranger?" comes *before* "What is the essence of Being?"',
    distractorAnalysis: {
      0: {
        trapName: 'Conventionalist Misreading',
        whyTempting: 'Critiquing traditional metaphysics sometimes leads to relativism.',
        refutation: 'Levinas defends unconditional, pre-contractual ethical obligation commanding us prior to convention.',
      },
      2: {
        trapName: 'Anti-Rationalist Caricature',
        whyTempting: 'Levinas critiques ontological "comprehension."',
        refutation: 'Levinas argues justice and rational truth themselves depend on respecting alterity rather than erasing it.',
      },
      3: {
        trapName: 'Utilitarian Substitution',
        whyTempting: 'Both fall under "ethics."',
        refutation: 'Utilitarianism calculates aggregate symmetrical units—exactly the totalizing calculus Levinas subordinates to infinite asymmetrical responsibility.',
      },
    },
  },
  {
    id: 'phen-q60',
    number: 60,
    tier: 'Basic',
    subfield: SF.neurophenomenologyMind,
    topic: 'Gallagher: Ownership vs. Agency in Passive Movement',
    sourceAnchor: 'Shaun Gallagher, "Philosophical Conceptions of the Self" (2000)',
    stem: 'If someone unexpectedly grabs your wrist and lifts your arm without warning, how do *sense of ownership* and *sense of agency* behave in Shaun Gallagher’s phenomenological framework?',
    options: [
      'Both sense of ownership and sense of agency disappear completely',
      'Sense of agency remains intact while sense of ownership vanishes',
      'You retain a *sense of ownership* ("it is *my* arm moving") while lacking a *sense of agency* ("*I* am not initiating or causing the movement")',
      'You automatically believe the arm belongs biologically to the person who pushed you',
    ],
    correctIndex: 2,
    correctExplanation:
      'Gallagher’s minimal-self distinction separates undergoing a bodily experience as mine (ownership—intact during passive movement) from experiencing myself as author/initiator of an action (agency—absent when moved passively or disrupted in delusions of control).',
    teachingTakeaway:
      'Passive jostling gives *ownership* ("my body") cleanly separated from *agency* ("my doing").',
    distractorAnalysis: {
      0: {
        trapName: 'Total Loss Confusion',
        whyTempting: 'An unexpected shove interrupts voluntary action.',
        refutation: 'You still immediately experience the moving limb as *your own* body.',
      },
      1: {
        trapName: 'Terms Reversal Trap',
        whyTempting: 'Both terms begin in pre-reflective bodily self-awareness.',
        refutation: 'When pushed unexpectedly, you clearly *do not* initiate the push (no agency), yet feel it happening to *your* arm (ownership).',
      },
      3: {
        trapName: 'Somatoparaphrenia Error',
        whyTempting: 'Rare stroke lesions can cause limb disownership.',
        refutation: 'In neurotypical passive pushes, bodily ownership remains intact.',
      },
    },
  },
  {
    id: 'phen-q61',
    number: 61,
    tier: 'Intermediate',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Twardowski & Husserl: Act, Content, Object',
    sourceAnchor: 'Kasimir Twardowski (1894); Husserl, Logical Investigations V Appendix to §§11 & 20',
    stem: 'How does Husserl refine Kasimir Twardowski’s 1894 distinction between mental *act*, *content*, and *object* in the Fifth Logical Investigation?',
    options: [
      'Husserl accepts Twardowski’s split between an immanent mental picture and a real object outside, doubling every perceived tree into two separate trees',
      'Husserl credits Twardowski for separating real act, sense-content, and intended object, yet criticizes treating "immanent content" as a miniature inner object-copy standing between consciousness and Jupiter or a square circle',
      'Husserl collapses act, content, and object back into pure physical brain tissue',
      'Husserl denies that anyone can ever intentionally think about non-existent objects like Pegasus',
    ],
    correctIndex: 1,
    correctExplanation:
      'While applauding Twardowski’s escape from naive Brentanian immanentism, Husserl warns in the Appendix to LU V §§11 & 20 against reifying an "immanent intentional object": whether Jupiter exists or not, the *same* single intended object is aimed at via the act’s real/ideal sense-components.',
    teachingTakeaway:
      'Husserl takes Twardowski’s ladder out of inner pictures—then kicks away the notion that "content" is a second shadow-object.',
    distractorAnalysis: {
      0: {
        trapName: 'Bildertheorie Attribution Error',
        whyTempting: 'Twardowski’s famous painting analogy compared content to a painted landscape.',
        refutation: 'Husserl explicitly attacks the *Bildertheorie* (picture-object doubling) in LU V.',
      },
      2: {
        trapName: 'Naturalistic Reduction',
        whyTempting: 'None of the three terms sounds physical.',
        refutation: 'Husserl strictly opposes reducing ideal intentional sense to physical neural events.',
      },
      3: {
        trapName: 'Meinongian Confusion',
        whyTempting: 'Non-existent targets create semantic puzzles.',
        refutation: 'Husserl explicitly accounts for empty intentions toward Jupiter and round squares without positing ghostly mental doubles.',
      },
    },
  },
  {
    id: 'phen-q62',
    number: 62,
    tier: 'Intermediate',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Husserl: Act-Quality vs. Act-Matter',
    sourceAnchor: 'Husserl, Logical Investigations V (1901), §§20–21',
    stem: 'Consider the three conscious acts: (1) asserting "There are intelligent beings on Mars," (2) asking "Are there intelligent beings on Mars?," and (3) wishing "Oh, that there were intelligent beings on Mars!" In Husserl’s Fifth Investigation, how do *act-quality* and *act-matter* relate across these three?',
    options: [
      'They share identical *act-quality* while changing *act-matter*',
      'They share identical *act-matter* (what object and under which sense is intended) while differing in *act-quality* (judging vs. questioning vs. wishing)',
      'Both act-quality and act-matter vanish unless Mars inhabitants are seen physically',
      'Act-quality corresponds to Mars’s soil chemistry, while act-matter is verbal grammar',
    ],
    correctIndex: 1,
    correctExplanation:
      'In LU V §20, Husserl separates the *matter* (determining *which* object and *as what* it is intended) from the *quality* (the specific modal stance—asserting, doubting, questioning, wishing); varying either alters the overall "intentional essence."',
    teachingTakeaway:
      '*Matter* fixes *what* you mean; *quality* fixes *how* you posit, ask, or wish it.',
    distractorAnalysis: {
      0: {
        trapName: 'Quality–Matter Swap',
        whyTempting: 'Both terms sound abstractly technical.',
        refutation: 'Asserting, questioning, and wishing are clearly three distinct *act-qualities* sharing one propositional *matter*.',
      },
      2: {
        trapName: 'Extensionalist Fallacy',
        whyTempting: 'Empty claims lack perceptual fulfillment.',
        refutation: 'Signitive intentionality retains full quality and matter even when fulfillment fails.',
      },
      3: {
        trapName: 'Material Literalism',
        whyTempting: 'English "matter" evokes physical soil.',
        refutation: 'Husserlian *Materie* denotes intentional conceptual sense, never planetary rock.',
      },
    },
  },
  {
    id: 'phen-q63',
    number: 63,
    tier: 'Intermediate',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Inner vs. Outer Horizons & Determinable X',
    sourceAnchor: 'Husserl, Ideas I §131; Experience and Judgment (1939), §8',
    stem: 'When you look at a coffee mug sitting beside a notebook on an oak desk, how does Husserl distinguish the mug’s *inner horizon* from its *outer horizon*?',
    options: [
      'The inner horizon includes co-intended unseen features of the mug itself (its hollow interior, rear curve, ceramic weight), whereas the outer horizon situates the mug within the surrounding desk, room, and open world-context',
      'The inner horizon belongs solely to brain neurons inside your skull, while the outer horizon means outer space',
      'Inner horizons apply only to imaginary unicorns; outer horizons apply only to real geometry',
      'Husserl argues perceived objects have zero horizons unless illuminated by spotlights',
    ],
    correctIndex: 0,
    correctExplanation:
      'Every perception carries a dual horizon structure: an *inner horizon* inviting further exploration of the object’s own unseen determinations (*determinable X*) and an *outer horizon* co-intending its contextual surroundings.',
    teachingTakeaway:
      '*Inner horizon* explores the thing deeper; *outer horizon* situates the thing inside its broader world.',
    distractorAnalysis: {
      1: {
        trapName: 'Anatomical Inside/Outside Trap',
        whyTempting: '"Inner" and "outer" evoke skin boundaries.',
        refutation: 'Both inner and outer horizons belong strictly to the *intentional world-side* (noematic sense) of the perceived object.',
      },
      2: {
        trapName: 'Fiction/Fact Split',
        whyTempting: 'None beyond loose contrast.',
        refutation: 'Horizons structure ordinary spatial perception of real physical objects.',
      },
      3: {
        trapName: 'Atomistic Patch Error',
        whyTempting: 'Empiricism reduces sight to isolated lit pixels.',
        refutation: 'Husserl proves even in dim rooms, every perceived figure carries co-intended structural horizons.',
      },
    },
  },
  {
    id: 'phen-q64',
    number: 64,
    tier: 'Intermediate',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Adequate vs. Apodictic Evidence',
    sourceAnchor: 'Husserl, Cartesian Meditations (1931), §§4–6',
    stem: 'In §6 of *Cartesian Meditations*, why does Husserl argue that the transcendental ego’s "I am" can be *apodictic* without being *adequate*?',
    options: [
      'Because "I am" is totally indubitable in the living present (*apodictic*), yet lacks exhaustive, gapless intuition of my forgotten past, character habits, and open future (*inadequate*)',
      'Because Husserl proved human memory is 100% infallible across every childhood detail',
      'Because *apodictic* means "statistically probable," whereas *adequate* means "false"',
      'Because Husserl rejected self-evidence completely in favor of guessing',
    ],
    correctIndex: 0,
    correctExplanation:
      'Separating *apodicticity* (unthinkable non-being / indubitability) from *adequacy* (complete fulfillment with zero unfulfilled horizons) lets Husserl claim a solid phenomenological starting point without falsely claiming godlike omniscience over the ego’s horizons.',
    teachingTakeaway:
      'CM §6 breaks Cartesian infallibilism: indubitable *now* (*apodictic*) never implies complete omniscience (*adequate*).',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Omniscience Error',
        whyTempting: 'Husserl invokes Descartes’s *cogito*.',
        refutation: 'Husserl invokes §6 specifically to qualify *how narrow* Cartesian apodicticity truly is—leaving vast unfulfilled horizons.',
      },
      2: {
        trapName: 'Modal Reversal',
        whyTempting: 'Philosophical Latin terms look similar.',
        refutation: 'Apodictic means *necessary/indubitable*, far stronger than statistical probability.',
      },
      3: {
        trapName: 'Skeptical Surrender',
        whyTempting: 'Admitting inadequacy sounds skeptical.',
        refutation: 'Husserl defends rigorous *Evidenz* while embracing fallibilist openness to future correction.',
      },
    },
  },
  {
    id: 'phen-q65',
    number: 65,
    tier: 'Intermediate',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Origin of Geometry — Sedimentation & Reactivation',
    sourceAnchor: 'Husserl, "The Origin of Geometry" (1936, Crisis Appendix III)',
    stem: 'In "The Origin of Geometry," what dual role does written linguistic *sedimentation* play in the historical transmission of mathematics and science?',
    options: [
      'Writing makes ideal truths intersubjectively permanent across generations yet simultaneously tempts later practitioners to manipulate symbols mechanically without *reactivating* their originary intuitive evidence',
      'Writing destroys all mathematical truth instantly upon publication',
      'Husserl claims geometry exists purely in private vocal speech without ever needing diagrams or writing',
      'Sedimentation refers solely to geological rock strata studied by earth scientists',
    ],
    correctIndex: 0,
    correctExplanation:
      'Written signs solve the puzzle of how a solitary geometer’s insight acquires objective, enduring ideality across deaths—yet that very convenience creates *Technisierung*, unless scholars actively reactivate the underlying intuitive proof-steps.',
    teachingTakeaway:
      'Writing both *creates* enduring scientific objectivity and *threatens* it with blind automated jargon unless reactivated.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Literacy Distortion',
        whyTempting: 'Critiquing empty formalism sounds hostile to writing.',
        refutation: 'Husserl insists written inscription is *indispensable* for establishing ideal objective traditions beyond oral hearsay.',
      },
      2: {
        trapName: 'Phonocentric Overstatement',
        whyTempting: 'Derrida emphasizes Husserl’s privilege of voice in 1901.',
        refutation: 'By 1936 ("Origin of Geometry"), Husserl explicitly highlights writing (*Schriftlichkeit*) as essential for objective virtual permanence.',
      },
      3: {
        trapName: 'Geological Literalism',
        whyTempting: '"Sedimentation" comes from geology.',
        refutation: 'Husserl uses it metaphorically for layered habits and linguistic traditions.',
      },
    },
  },
  {
    id: 'phen-q66',
    number: 66,
    tier: 'Intermediate',
    subfield: SF.intersubjectivitySocial,
    topic: 'Edith Stein: Three Stages of Empathy',
    sourceAnchor: 'Edith Stein, On the Problem of Empathy (1917), Ch. 2',
    stem: 'In Edith Stein’s 1917 phenomenological analysis of empathy (*Einfühlung*), how does she explain the difference between *primordial* and *non-primordial* experience across empathy’s three stages?',
    options: [
      'My *act* of empathizing is primordial (occurring firsthand to me now), whereas the empathized *content* (your grief) remains non-primordially *yours* across emergence, fulfilling explication, and objectification',
      'I literally forget my own identity and suffer your biological toothache identically inside my nervous system',
      'Empathy is purely non-experiential deduction using population statistics',
      'Your grief is primordial to me, while my act of seeing your face is non-primordial',
    ],
    correctIndex: 0,
    correctExplanation:
      'Stein tracks empathy from (1) sudden emergence of the other’s emotion, through (2) imaginative fulfilling explication alongside their perspective, back to (3) comprehensive objectification of the experience *as theirs*—preserving self–other boundaries against Lippsian fusion.',
    teachingTakeaway:
      'Empathy walks into the other’s perspective during Stage 2 and returns to honor it *as theirs* in Stage 3.',
    distractorAnalysis: {
      1: {
        trapName: 'Lippsian Fusion Trap',
        whyTempting: 'Empathy feels intimate and vivid.',
        refutation: 'Stein explicitly refutes Lipps’s fusion model: collapsing self into other erases empathy by leaving only one suffering subject.',
      },
      2: {
        trapName: 'Cold Inference Trap',
        whyTempting: 'Stage 3 objectifies the experience.',
        refutation: 'Stein insists empathy is a direct *sui generis* experiential act, never dry statistical deduction.',
      },
      3: {
        trapName: 'Primordiality Reversal',
        whyTempting: 'Both adjectives appear in Stein’s exact formula.',
        refutation: 'My own act of empathizing is what is firsthand (*primordial*), whereas the other’s grief is given *non-primordially*.',
      },
    },
  },
  {
    id: 'phen-q67',
    number: 67,
    tier: 'Intermediate',
    subfield: SF.intersubjectivitySocial,
    topic: 'Alfred Schutz: In-Order-To vs. Because Motives',
    sourceAnchor: 'Alfred Schutz, The Phenomenology of the Social World (1932), §19',
    stem: 'When asked why he opened his umbrella, a pedestrian replies: "I opened it *because* it started pouring." Applying Alfred Schutz’s motivational distinction, what is the crucial structural difference between an *in-order-to* motive and a *because* motive?',
    options: [
      '*In-order-to* motives point toward a projected future goal guiding the action ("to stay dry"), whereas true *because* motives point backward in past time to prior biographical/causal experiences motivating the project ("having caught cold during a past storm")',
      '*In-order-to* motives apply strictly to inanimate rocks, whereas *because* motives apply only to novels',
      '*Because* motives always look forward to imaginary futures, while *in-order-to* motives look backward',
      'Schutz argues both terms denote identical unconscious reflexes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Schutz exposes how everyday English "because" disguises future goals ("because I want to stay dry" = disguised *in-order-to* motive). Genuine *Weil-Motive* are grasped only retrospectively in pluperfect reflection on past antecedents.',
    teachingTakeaway:
      'Check the timeline: *in-order-to* faces forward toward future plans; *because* faces backward to finished history.',
    distractorAnalysis: {
      1: {
        trapName: 'Ontic Category Error',
        whyTempting: 'Causal physics uses "because."',
        refutation: 'Both Schutzian motive types analyze conscious meaningful human social action.',
      },
      2: {
        trapName: 'Temporal Inversion',
        whyTempting: 'The two German terms look symmetrical (*Um-zu* vs. *Weil*).',
        refutation: 'Future orientation defines *in-order-to*; past orientation defines *because*.',
      },
      3: {
        trapName: 'Behaviorist Collapse',
        whyTempting: 'Social science often reduces motives to causes.',
        refutation: 'Schutz sharply separates subjective future projects (*Um-zu*) from retrospective conditioning (*Weil*).',
      },
    },
  },
  {
    id: 'phen-q68',
    number: 68,
    tier: 'Intermediate',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Three Modes of Equipmental Unreadiness',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §16',
    stem: 'In §16 of *Being and Time*, Heidegger differentiates three distinct breakdowns that jolt Dasein out of absorbed *Zuhandenheit* (*conspicuousness*, *obtrusiveness*, and *obstinacy*). Which pairing matches *obstinacy* (*Aufsässigkeit*) accurately?',
    options: [
      'A hammer missing altogether from the toolbox so you stare empty-handed at the workbench',
      'A broken hammer head cracking off mid-swing',
      'An unwanted obstacle or unfinished chore lying stubbornly in your path that blocks ongoing practical work—lighting up the whole referential context precisely by resisting it',
      'Smoothly hammering 100 nails without noticing the tool at all',
    ],
    correctIndex: 2,
    correctExplanation:
      'Heidegger specifies: *conspicuousness* (*Auffälligkeit*) occurs when a tool is damaged/unusable; *obtrusiveness* (*Aufdringlichkeit*) when a needed tool is missing; and *obstinacy* (*Aufsässigkeit*) when something stands in the way needing to be dealt with first.',
    teachingTakeaway:
      'Damaged = conspicuous; missing = obtrusive; blocking the path = obstinate—all three announce worldhood by interrupting flow.',
    distractorAnalysis: {
      0: {
        trapName: 'Obtrusiveness Swap',
        whyTempting: 'All three appear together in §16.',
        refutation: 'A missing tool exemplifies *obtrusiveness* (*Aufdringlichkeit*), making the empty gap painfully prominent.',
      },
      1: {
        trapName: 'Conspicuousness Swap',
        whyTempting: 'Broken hammers are the most famous §16 example.',
        refutation: 'A damaged/broken tool exemplifies *conspicuousness* (*Auffälligkeit*).',
      },
      3: {
        trapName: 'Smooth Coping Error',
        whyTempting: 'Describes classic *Zuhandenheit*.',
        refutation: 'Smooth hammering hides equipment transparently rather than enacting any §16 breakdown.',
      },
    },
  },
  {
    id: 'phen-q69',
    number: 69,
    tier: 'Intermediate',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Befindlichkeit & Moods (Stimmung)',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §29',
    stem: 'Why does Heidegger refuse to interpret moods (*Stimmungen*) like joy, boredom, or dread as purely private inner psychic feelings tinted inside the skull?',
    options: [
      'Because *Befindlichkeit* (affectedness/attunement) discloses *how we find ourselves* thrown in the midst of a shared world—tuning how entities themselves show up as threatening, dull, or inviting before any cognitive reflection',
      'Because Heidegger denies moods exist in animals or humans',
      'Because moods are transmitted solely by radio waves',
      'Because only propositional mathematics can disclose reality',
    ],
    correctIndex: 0,
    correctExplanation:
      'In §29, Heidegger says mood assails us neither simply "from outside" nor "from inside"—it rises out of Being-in-the-world itself, opening how things matter so threats or opportunities can even strike us.',
    teachingTakeaway:
      'Moods aren’t private colored paint brushed onto a neutral world; mood *is* the lighting letting things matter at all.',
    distractorAnalysis: {
      1: {
        trapName: 'Stoic Suppression Error',
        whyTempting: 'Heidegger critiques treating emotions as mere inner feelings.',
        refutation: 'Heidegger makes *Befindlichkeit* one of the three equiprimordial pillars of Dasein’s disclosedness.',
      },
      2: {
        trapName: 'Physical Absurdity',
        whyTempting: 'Moods spread atmospherically across rooms.',
        refutation: 'Atmosphere is existential-ontological attunement, not electromagnetic transmission.',
      },
      3: {
        trapName: 'Rationalist Inversion',
        whyTempting: 'Traditional philosophy prized detached reason over mood.',
        refutation: 'Heidegger stresses pure theoretical inspection itself presupposes a tranquilized mood of detached staying-alongside.',
      },
    },
  },
  {
    id: 'phen-q70',
    number: 70,
    tier: 'Intermediate',
    subfield: SF.existentialEmbodied,
    topic: 'Sartre: Bad Faith (Café Waiter & Facticity/Transcendence)',
    sourceAnchor: 'Jean-Paul Sartre, Being and Nothingness (1943), Part I, Ch. 2',
    stem: 'What philosophical error is Sartre’s famous overly choreographed café waiter committing when he performs his tray-carrying routine like a stiff automaton?',
    options: [
      'He is trying to flee his open-ended freedom (*transcendence*) by pretending he *is* "a waiter" in the fixed, solid way a coffee cup *is* a coffee cup (*being-in-itself*)',
      'He is pretending to exist purely outside time without possessing a body (*facticity*)',
      'He has forgotten the prices on the café menu',
      'He demonstrates Freudian unconscious repression completely bypassing conscious awareness',
    ],
    correctIndex: 0,
    correctExplanation:
      'The waiter plays at being a waiter to disguise the dizzying freedom that *even this job* depends continuously on his ongoing choice to show up tomorrow—reducing human *pour-soi* to a deterministic social thing (*en-soi*).',
    teachingTakeaway:
      'Bad faith’s classic move: pretending a chosen social role is a solid natural substance.',
    distractorAnalysis: {
      1: {
        trapName: 'Opposite-Pole Error',
        whyTempting: 'Bad faith *can* flee either facticity or transcendence (Sartre’s flirtatious woman flees into pure intellectual transcendence away from her hand).',
        refutation: 'Specifically in the *waiter* portrait, the flight suppresses *transcendence* by over-identifying with rigid role-facticity.',
      },
      2: {
        trapName: 'Trivial Literalism',
        whyTempting: 'None beyond café setting.',
        refutation: 'The waiter is described as hyper-competent at his choreographed performance.',
      },
      3: {
        trapName: 'Freudian Intrusion',
        whyTempting: 'Freud also analyzes self-deception.',
        refutation: 'Sartre specifically invents *bad faith* to *replace* Freud’s unconscious Censor.',
      },
    },
  },
  {
    id: 'phen-q71',
    number: 71,
    tier: 'Intermediate',
    subfield: SF.existentialEmbodied,
    topic: 'Simone de Beauvoir: Freedom vs. Power',
    sourceAnchor: 'Simone de Beauvoir, The Ethics of Ambiguity (1947), Part II',
    stem: 'How does Simone de Beauvoir correct early Sartrean existentialism’s claim that a captive slave or oppressed citizen is "always utterly free" in the same sense as a privileged actor?',
    options: [
      'By adopting strict biological determinism eliminating human responsibility',
      'By distinguishing universal ontological *freedom* (consciousness’s capacity to intend values) from concrete *power* (*puissance*—the real social and material possibilities open to one’s project), proving systemic oppression shrinks genuine concrete agency',
      'By arguing only wealthy intellectuals possess consciousness',
      'By endorsing Hegel’s claim that absolute monarchs embody human liberty',
    ],
    correctIndex: 1,
    correctExplanation:
      'While preserving ontological freedom, Beauvoir shows in *The Ethics of Ambiguity* that oppression locks people inside repetitive immanence, blocking open future projects—making concrete political liberation a moral precondition of flourishing freedom.',
    teachingTakeaway:
      'Beauvoir’s key upgrade over Sartre 1943: internal *freedom* never excuses external walls blocking concrete *power*.',
    distractorAnalysis: {
      0: {
        trapName: 'Determinist Overreaction',
        whyTempting: 'Emphasizing structural obstacles sounds determinist.',
        refutation: 'Beauvoir insists humans are never mere passive products; ambiguity means freedom always operates inside real situations.',
      },
      2: {
        trapName: 'Elitist Misreading',
        whyTempting: 'Privileged people hold more *power*.',
        refutation: 'Beauvoir explicitly champions the agency and revolt of oppressed subjects against mystification.',
      },
      3: {
        trapName: 'Monarchist Distortion',
        whyTempting: 'Beauvoir studied Hegel closely.',
        refutation: 'Beauvoir explicitly rejects authoritarian subordination in favor of mutual liberation.',
      },
    },
  },
  {
    id: 'phen-q72',
    number: 72,
    tier: 'Intermediate',
    subfield: SF.alterityHermeneutics,
    topic: 'Gadamer: Prejudice (Vorurteil) & Fusion of Horizons',
    sourceAnchor: 'Hans-Georg Gadamer, Truth and Method (1960), Part II.2',
    stem: 'What does Hans-Georg Gadamer mean by calling for a "rehabilitation of prejudice (*Vorurteil*)" and a "fusion of horizons" (*Horizontverschmelzung*) in *Truth and Method*?',
    options: [
      'That interpreters should cling stubbornly to racial and political biases without ever listening to texts',
      'That every finite interpreter starts from inherited historical pre-judgments (*Vorurteile*) supplying initial questions, which must be put at risk in dialogue until interpreter and historical text weave a widened shared horizon',
      'That historians must erase all memory of the 20th century through hypnosis to think purely like Plato',
      'That natural science physics experiments depend solely on religious faith',
    ],
    correctIndex: 1,
    correctExplanation:
      'Critiquing the Enlightenment’s "prejudice against prejudice," Gadamer restores *Vorurteil* to its hermeneutic meaning of enabling pre-understanding rooted in *effective history* (*Wirkungsgeschichte*), continually revised through dialogical fusion of horizons.',
    teachingTakeaway:
      'You can’t understand from nowhere: inherited pre-judgments are your starting spectacles, tested and broadened through genuine dialogue.',
    distractorAnalysis: {
      0: {
        trapName: 'Bigotry Conflation Trap',
        whyTempting: 'English "prejudice" almost always means harmful closed-minded bias.',
        refutation: 'Gadamer explicitly differentiates productive, revisable pre-judgments from blind authoritarian biases blocking truth.',
      },
      2: {
        trapName: 'Romantic Historicism Error',
        whyTempting: 'Schleiermacher and Dilthey sought empathetic self-projection into past authors.',
        refutation: 'Gadamer rejects erasing our own historical standpoint as both impossible and unproductive.',
      },
      3: {
        trapName: 'Theological Misreading',
        whyTempting: 'Gadamer discusses authority and tradition.',
        refutation: 'Hermeneutic authority in Gadamer rests on recognized insight rather than irrational dogma.',
      },
    },
  },
  {
    id: 'phen-q73',
    number: 73,
    tier: 'Intermediate',
    subfield: SF.neurophenomenologyMind,
    topic: 'Varela: Neurophenomenology & Reciprocal Constraints',
    sourceAnchor: 'Francisco Varela, "Neurophenomenology: A Methodological Remedy for the Hard Problem" (1996); Lutz et al. (2002)',
    stem: 'How does Francisco Varela’s *neurophenomenology* address David Chalmers’s "Hard Problem" of consciousness differently from both classical neuro-reductionism and property dualism?',
    options: [
      'By declaring brain science completely irrelevant to consciousness',
      'By training experimental participants in disciplined phenomenological reduction/attention so refined first-person invariants and dynamical third-person EEG/fMRI patterns *mutually constrain* and illuminate each other',
      'By asserting consciousness reduces without remainder to single resting-state sodium ions',
      'By abandoning first-person reports entirely as unreliable folklore',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his 1996 manifesto—empirically tested by Antoine Lutz et al. (2002)—Varela trained subjects to categorize subtle attentional states, successfully using those phenomenological clusters to uncover hidden gamma-band EEG phase-synchrony patterns.',
    teachingTakeaway:
      'Varela’s methodological cure: upgrade *both* first-person phenomenology (trained epoché) and third-person dynamical neuroscience via reciprocal constraints.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Science Caricature',
        whyTempting: 'Husserl critiqued naive naturalism.',
        refutation: 'Varela was himself a working neurobiologist running EEG laboratories.',
      },
      2: {
        trapName: 'Eliminative Reduction',
        whyTempting: 'Cognitive neuroscience studies physical brain signals.',
        refutation: 'Varela explicitly insists neither domain reduces eliminatively to the other; they stand in *reciprocal circulation*.',
      },
      3: {
        trapName: 'Behaviorist Dismissal',
        whyTempting: 'Untrained introspection is famously noisy.',
        refutation: 'Varela specifically fixes naive introspection through disciplined phenomenological training rather than discarding first-person rigor.',
      },
    },
  },
  {
    id: 'phen-q74',
    number: 74,
    tier: 'Advanced',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Husserl: Mereology — Pieces vs. Moments (LU III)',
    sourceAnchor: 'Husserl, Logical Investigations, Investigation III (1901), §§1–17',
    stem: 'In Husserl’s Third Logical Investigation (*On the Theory of Wholes and Parts*), how does a *dependent moment* differ from an *independent piece*?',
    options: [
      'A *piece* (like a severed branch or table leg) can in principle be presented and exist detached from its whole, whereas a *moment* (like a visual color or pitch) cannot exist apart from a founding correlate (extension or timbre) under essential laws of *Fundierung*',
      'A *piece* lasts only one millisecond, while a *moment* lasts an entire century',
      'Moments exist solely inside mathematical logic; pieces exist only in biology',
      'Husserl argues all parts are completely independent Lego bricks requiring zero founding relations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Husserl’s formal ontology distinguishes separable *pieces* (*Stücke*) from inseparable non-independent *moments* (*Momente*): you cannot strip visual redness completely free of spatial extension or musical loudness free of pitch.',
    teachingTakeaway:
      '*Pieces* detach cleanly; *moments* require a founding partner (*Fundierung*).',
    distractorAnalysis: {
      1: {
        trapName: 'Temporal Pun',
        whyTempting: 'English "moment" usually means a short slice of time.',
        refutation: 'In German philosophical usage (following Stumpf and Husserl), *Moment* means a non-independent abstract part.',
      },
      2: {
        trapName: 'Domain Separation Error',
        whyTempting: 'Logic studies formal relations.',
        refutation: 'Husserl’s Investigation III forms a universal *formal* mereology spanning spatial solids, tones, consciousness, and logic alike.',
      },
      3: {
        trapName: 'Humean Atomism Trap',
        whyTempting: 'Hume claimed anything distinguishable is separable.',
        refutation: 'Husserl specifically targets Hume’s separability principle by proving dependent moments cannot survive detachment.',
      },
    },
  },
  {
    id: 'phen-q75',
    number: 75,
    tier: 'Advanced',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Husserl: Pure Logical Grammar — Unsinn vs. Widersinn (LU IV)',
    sourceAnchor: 'Husserl, Logical Investigations, Investigation IV (1901), §§10–14',
    stem: 'Why does Husserl distinguish *Unsinn* (nonsense) from *Widersinn* (counter-sense / material or formal absurdity) in the Fourth Logical Investigation?',
    options: [
      'Because *Unsinn* ("Green is or") violates basic syntactic categories and forms zero unified meaning, whereas *Widersinn* ("A wooden iron" or "A round square") has coherent grammatical sense that turns out to be impossible of fulfillment on formal or material a priori grounds',
      'Because *Unsinn* means empirical falsehood ("Paris is in Japan"), whereas *Widersinn* means grammatical perfection',
      'Because *Widersinn* applies exclusively to poetic metaphors',
      'Husserl uses both terms identically to reject poetry',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Pure Logical Grammar, syntactic rules guard against *nonsense* (*Unsinn*—broken word heaps lacking unified meaning), leaving *formal* and *material* ontology to exclude *absurdities* (*Widersinn*—grammatically intelligible combinations that cannot possibly be true or intuited).',
    teachingTakeaway:
      '*Unsinn* breaks grammar ("Green is or"); *Widersinn* obeys grammar yet breaks ontology ("Round square").',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Contingency Error',
        whyTempting: '"Paris is in Japan" is obviously false.',
        refutation: 'Contingent empirical falsehoods are perfectly *sinnvoll* (meaningful and fulfillable in alternate worlds), neither *Unsinn* nor *Widersinn*.',
      },
      2: {
        trapName: 'Literary Reduction',
        whyTempting: 'Poets use oxymorons.',
        refutation: 'Husserl constructs Investigation IV as a foundational type-theoretic grammar for logic and science.',
      },
      3: {
        trapName: 'Synonym Collapse',
        whyTempting: 'Both translate colloquially as "nonsense."',
        refutation: 'Keeping *Unsinn* distinct from *Widersinn* is the entire point of Investigation IV §§10–14.',
      },
    },
  },
  {
    id: 'phen-q76',
    number: 76,
    tier: 'Advanced',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Psychological vs. Transcendental Reduction',
    sourceAnchor: 'Husserl, The Crisis of European Sciences (1936), §§40–43, 53–57',
    stem: 'In *The Crisis of European Sciences* (§§40–43, 57), why does Husserl warn that *phenomenological psychology* remains subtly distinct from full *transcendental phenomenology*?',
    options: [
      'Because phenomenological psychology only studies laboratory rats rather than humans',
      'Because descriptive phenomenological psychology still treats consciousness as an empirical mental realm belonging to human organisms *inside* an assumed objective world, whereas the *transcendental reduction* brackets even one’s mundane humanity to uncover how "world" and "human psyche" are constituted',
      'Because phenomenological psychology forbids using the first-person pronoun "I"',
      'Because transcendental phenomenology denies human beings possess psychological experiences',
    ],
    correctIndex: 1,
    correctExplanation:
      'Although a mundane psychological epoché yields identical descriptive content step-for-step ("parallelism"), failing to make the transcendental shift leaves consciousness interpreted inside the natural attitude—collapsing into *transcendental psychologism*.',
    teachingTakeaway:
      'Same descriptive texture, different ontological frame: psychological reduction inspects an animal’s mind *in* the world; transcendental reduction asks how *world* appears.',
    distractorAnalysis: {
      0: {
        trapName: 'Behaviorist Confusion',
        whyTempting: 'Mid-century empirical psychology used rat mazes.',
        refutation: 'Husserlian phenomenological psychology already practices eidetic first-person description of human meaning.',
      },
      2: {
        trapName: 'Linguistic Restriction Myth',
        whyTempting: 'None.',
        refutation: 'Both methods investigate first-person intentionality.',
      },
      3: {
        trapName: 'Dualist Erasure',
        whyTempting: 'Transcendental subjects are non-mundane.',
        refutation: 'Transcendental subjectivity self-objectifies precisely *as* an embodied empirical psyche in the world (Crisis §54).',
      },
    },
  },
  {
    id: 'phen-q77',
    number: 77,
    tier: 'Advanced',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Passive Synthesis, Affection & Kinesthesia',
    sourceAnchor: 'Husserl, Analyses Concerning Passive and Active Synthesis (1918–26 / Hua XI), Parts I–II',
    stem: 'In Husserl’s genetic lectures on *Passive Synthesis*, how does *affective allure* (*Affektion*) motivate the ego to turn toward and judge an object?',
    options: [
      'Only after the ego deductively verifies the object’s mathematical essence',
      'Sensory contrast and associative prominence inside the pre-reflective perceptual field exert an affective pull (*Reiz*) that awakens and attracts the ego’s attentive gaze—meaning passive synthesis pre-configures the world before active judgment fires',
      'Through unconscious chemical hormone surges completely devoid of intentionality',
      'Through explicit verbal commands spoken by another observer',
    ],
    correctIndex: 1,
    correctExplanation:
      'Against any stereotype of Husserl as a hyper-intellectual rationalist, *Passive Synthesis* reveals how perceptual contrast, figure-ground salience, and kinesthetic expectation continuously lure attention passively before egoic predication begins.',
    teachingTakeaway:
      'The world tugs your attention (*Affektion*) long before active reason decides to categorize it.',
    distractorAnalysis: {
      0: {
        trapName: 'Intellectualist Reversal',
        whyTempting: 'Active judgment dominates static logic.',
        refutation: 'Genetic phenomenology reverses this order, grounding active judgment in pre-egoic passive allure.',
      },
      2: {
        trapName: 'Physicalist Trap',
        whyTempting: 'German *Reiz* means "stimulus."',
        refutation: 'Husserlian *Affektion* is lived phenomenological attraction within intentional consciousness, not bare physiological nerve voltage.',
      },
      3: {
        trapName: 'Linguistic Reduction',
        whyTempting: 'Commands capture attention.',
        refutation: 'Non-linguistic flashes, odors, and sudden silences exert primordial passive allure pre-verbally.',
      },
    },
  },
  {
    id: 'phen-q78',
    number: 78,
    tier: 'Advanced',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Ideas II — Naturalistic vs. Personalistic Attitude',
    sourceAnchor: 'Husserl, Ideas II (1952), §§36–64',
    stem: 'In *Ideas II*, what priority relationship holds between the *naturalistic attitude* (viewing humans as causally closed physical bodies) and the *personalistic attitude* (encountering motivated lived persons)?',
    options: [
      'The naturalistic attitude is primary, while personalistic values are late poetic illusions',
      'The personalistic attitude is primary and foundational—concrete everyday life encounters motivated expressive persons (*Geist*) and localized lived bodies (*Leib*) first, while the naturalistic causal view arises by abstracting away lived meaning',
      'Both attitudes are strictly impossible for scientists',
      'Ideas II focuses exclusively on pure arithmetic, ignoring embodiment entirely',
    ],
    correctIndex: 1,
    correctExplanation:
      'Decades before *Phenomenology of Perception*, Husserl’s *Ideas II* argued the natural-scientific world is an abstract theoretical stratum carved out of our concrete personalistic life-world of motivated persons and *Empfindnisse* (localized lived sensations).',
    teachingTakeaway:
      '*Ideas II* flips scientism upside down: personalistic motivation is primary; blind causal nature is an artificial abstraction.',
    distractorAnalysis: {
      0: {
        trapName: 'Scientistic Inversion',
        whyTempting: 'Modern metaphysics often treats physics as baseline reality.',
        refutation: 'Husserl devotes §§49–64 specifically to proving the personalistic attitude *precedes and encompasses* the naturalistic abstraction.',
      },
      2: {
        trapName: 'Exclusivity Error',
        whyTempting: 'Husserl contrasts them starkly.',
        refutation: 'Scientists routinely shift fluidly from reading gauges naturalistically to chatting personally with lab colleagues.',
      },
      3: {
        trapName: 'Early-Husserl Stereotype',
        whyTempting: 'Husserl’s 1891 *Philosophy of Arithmetic* studied math.',
        refutation: 'Ideas II §§35–42 contains one of phenomenology’s most detailed analyses of *Leib*, touch, and double-sensation.',
      },
    },
  },
  {
    id: 'phen-q79',
    number: 79,
    tier: 'Advanced',
    subfield: SF.intersubjectivitySocial,
    topic: 'Max Scheler: Material Value-Ethics & Ordo Amoris',
    sourceAnchor: 'Max Scheler, Formalism in Ethics and Non-Formal Ethics of Values (1913–16)',
    stem: 'How does Max Scheler’s *material value-ethics* reject Kant’s assumption that any non-formal ethic grounded in feeling must collapse into empirical hedonism or moral relativism?',
    options: [
      'By denying human emotions exist during moral decision-making',
      'By arguing *value-feeling* (*Wertfühlen*) is an intentional, non-sensuous cognitive act directly apprehending an objective a priori hierarchy of value-modalities (sensory, vital, spiritual, holy) prior to calculative reason',
      'By adopting Bentham’s utilitarian calculus of bodily pleasure points',
      'By claiming values are arbitrarily invented by parliamentary majority vote',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kant equated all feeling with contingent sensory pleasure; Scheler applies Husserlian intentionality to emotion, proving intentional *Wertfühlen* and *preferring* (*Vorziehen*) track objective hierarchical values cleanly distinct from subjective pleasantness.',
    teachingTakeaway:
      'Scheler gives phenomenology an objective moral realism grounded in *value-feeling* ("logic of the heart"), bypassing Kantian dryness and Benthamite hedonism.',
    distractorAnalysis: {
      0: {
        trapName: 'Stoic Denial Error',
        whyTempting: 'Kant warns against pathological inclinations.',
        refutation: 'Scheler restores emotional *Wertfühlen* to the absolute heart of ethics.',
      },
      2: {
        trapName: 'Hedonist Collapse',
        whyTempting: '"Material" ethics sounds like bodily goods.',
        refutation: 'Scheler strictly ranks sensory pleasure at the *lowest* value-modality below vital nobility, spiritual truth/beauty, and the holy.',
      },
      3: {
        trapName: 'Conventionalist Misreading',
        whyTempting: 'Cultural norms shift historically.',
        refutation: 'Scheler defends an objective a priori *ordo amoris*, explaining historical variation as selective value-blindness rather than value-creation.',
      },
    },
  },
  {
    id: 'phen-q80',
    number: 80,
    tier: 'Advanced',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Solicitude (Fürsorge) — Leaping-In vs. Leaping-Ahead',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §26',
    stem: 'In §26 of *Being and Time*, how does Heidegger contrast the two extreme possibilities of *Fürsorge* (solicitude toward other Daseins)?',
    options: [
      '*Leaping-in* (*einspringend*) takes over the other person’s care and renders them dependent and dominated, whereas *leaping-ahead* (*vorausspringend*) anticipates their existential possibilities specifically to hand back their own authentic Care freely',
      '*Leaping-in* means empathetic kindness, whereas *leaping-ahead* means selfishly racing past strangers',
      '*Leaping-in* applies to hammers and nails, whereas *leaping-ahead* applies to abstract equations',
      'Heidegger rejects *Fürsorge* altogether as a sign of inauthenticity',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even benevolent-looking "helping" (*leaping-in*) often quietly strips the recipient of their own agency by stepping into their place; liberating *leaping-ahead* frees the other to become transparent to and responsible for their own Care.',
    teachingTakeaway:
      'Doing the work *for* someone steals their agency (*leaping-in*); clearing the path so they take up their own Care frees them (*leaping-ahead*).',
    distractorAnalysis: {
      1: {
        trapName: 'Colloquial Inversion Trap',
        whyTempting: '"Leaping in to help" sounds warm and generous, while "leaping ahead" sounds impatient.',
        refutation: 'Heidegger intentionally reverses superficial intuitions: stepping *into* someone’s shoes takes over their burden (*einspringen*), whereas stepping *ahead* opens their freedom (*vorausspringen*).',
      },
      2: {
        trapName: 'Besorgen Conflation',
        whyTempting: 'Both begin with *Sorge* roots.',
        refutation: 'Concern with tools is *Besorgen*; *Fürsorge* applies strictly to other Daseins.',
      },
      3: {
        trapName: 'Solipsist Misreading',
        whyTempting: 'Individualized death sounds solitary.',
        refutation: 'In §60, Heidegger expressly states resoluteness equips Dasein to let others be via authentic *leaping-ahead* solicitude.',
      },
    },
  },
  {
    id: 'phen-q81',
    number: 81,
    tier: 'Advanced',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Hermeneutic "As" vs. Apophantic "As"',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §33',
    stem: 'When a carpenter grabs a heavy hammer wordlessly and reaches instead for a lighter mallet because the nail is tiny, how does §33 of *Being and Time* characterize the two modes of the "as"-structure (*Als-Struktur*)?',
    options: [
      'Wordless practical taking-as ("too heavy *for* this trim nail") is the primordial *hermeneutic "as"* of circumspective interpretation, whereas explicitly stating "This hammer is heavy" levels it down into the derivative *apophantic "as"* of predicative assertion',
      'The wordless action has zero interpretation; interpretation begins only with spoken sentences',
      'Apophantic "as" applies exclusively to poetry, whereas hermeneutic "as" describes symbolic formal logic',
      'Both phrases mean identical grammatical metaphors in Aristotle’s *Rhetoric*',
    ],
    correctIndex: 0,
    correctExplanation:
      'In §33, Heidegger proves interpretation (*Auslegung*) already operates pre-linguistically whenever we handle something *as* useful for a task (*hermeneutic "as"*); explicit declarative sentences (*apophantic "as"*) dim down that workshop web to attach a predicate to a present-at-hand subject.',
    teachingTakeaway:
      'Meaningful interpretation (*as*) starts in silent skilled hands (*hermeneutic*), long before spoken predicates (*apophantic*).',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Intellectualism',
        whyTempting: '"Interpretation" usually suggests reading texts or speaking propositions.',
        refutation: 'Heidegger explicitly argues pre-verbal circumspective coping already exercises the foundational hermeneutic "as."',
      },
      2: {
        trapName: 'Label Swap Trap',
        whyTempting: '"Apophantic" is Greek logic terminology.',
        refutation: 'Formal predicative assertion is *apophantic*, making it precisely the derivative logical layer.',
      },
      3: {
        trapName: 'Rhetorical Reduction',
        whyTempting: 'Similes use the word "as."',
        refutation: 'Heidegger is analyzing ontological intelligibility (*logos apophantikos*), not literary simile.',
      },
    },
  },
  {
    id: 'phen-q82',
    number: 82,
    tier: 'Advanced',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Existential Spatiality (De-severance & Directionality)',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §§22–24',
    stem: 'In §23 of *Being and Time*, why does Heidegger famously remark that eyeglasses sitting on one’s nose are phenomenologically "further away" than the painting hanging on the far wall?',
    options: [
      'Because eyeglasses distort light mathematically according to Snell’s law',
      'Because existential spatiality is structured by *Ent-fernung* (de-severance: bringing what Dasein cares about into engaged nearness) rather than measured geometric inches—so absorbed glasses disappear while the painting across the room draws primary attention',
      'Because Heidegger had poor eyesight and forgot he wore spectacles',
      'Because physical rooms lack objective Euclidean dimensions altogether',
    ],
    correctIndex: 1,
    correctExplanation:
      'Existential *Ent-fernung* (literally "un-distancing" / bringing-close) and *Ausrichtung* (directionality) govern lived *places* (*Plätze*) inside regions of concern prior to abstract isotropic Cartesian grid-coordinates.',
    teachingTakeaway:
      'In lived space, "close" means *what commands your absorbed attention*—not centimeters on a ruler.',
    distractorAnalysis: {
      0: {
        trapName: 'Optical Reduction',
        whyTempting: 'Eyeglasses involve refraction.',
        refutation: 'Heidegger’s point concerns existential attention and practical transparency, equally illustrated by the sidewalk underfoot.',
      },
      2: {
        trapName: 'Biographical Joke Trap',
        whyTempting: 'Sounds like a funny anecdote.',
        refutation: 'Section 23 uses glasses alongside the pavement under your boots as a precise ontological counterexample to Cartesian *res extensa*.',
      },
      3: {
        trapName: 'Anti-Geometry Overstatement',
        whyTempting: 'Heidegger subordinates Cartesian space.',
        refutation: 'Heidegger recognizes geometric measurement as valid *ontically* once one abstracts from practical existential regions.',
      },
    },
  },
  {
    id: 'phen-q83',
    number: 83,
    tier: 'Advanced',
    subfield: SF.existentialEmbodied,
    topic: 'Sartre: The Look (Le Regard) & Shame',
    sourceAnchor: 'Jean-Paul Sartre, Being and Nothingness (1943), Part III, Ch. 1 §4',
    stem: 'In Sartre’s famous keyhole scenario in *Being and Nothingness*, what ontological transformation triggers immediately upon hearing footsteps in the hallway behind you?',
    options: [
      'You calmly run an inductive syllogism comparing the stranger’s shoes to your own shoes',
      'Your world suffers an internal "hemorrhage": from pure unreflective world-organizing subject, you are abruptly alienated into an observed object (*being-for-others*) judged inside the Other’s freedom—experiencing *shame* as direct proof of the Other’s subjectivity',
      'You cease being conscious completely like fainting',
      'You realize the footsteps are just an auditory figment inside your private transcendental ego',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sartre rejects epistemic guesswork ("argument from analogy"): in shame before *le regard*, I do not infer another mind—I live the terrifying shock of becoming a defenseless *object* inside someone else’s free world-ordering.',
    teachingTakeaway:
      'Sartre’s proof of other minds isn’t cool analogy—it’s the sting of shame freezing you into an object under *the Look*.',
    distractorAnalysis: {
      0: {
        trapName: 'Analogical Inference Trap',
        whyTempting: 'Analytic philosophy debates the problem of other minds via analogy.',
        refutation: 'Sartre rejects inferential theories explicitly because they yield mere probability, whereas shame gives immediate ontological certainty of the Other as subject.',
      },
      2: {
        trapName: 'Syncope Misreading',
        whyTempting: 'Shame feels paralyzing.',
        refutation: 'Shame is intense self-conscious lucidity ("I *am* that voyeur seen by the Other"), never unconsciousness.',
      },
      3: {
        trapName: 'Solipsist Fallback',
        whyTempting: 'Hearing footsteps when nobody is actually there can still provoke shame!',
        refutation: 'Sartre famously notes that even if the footsteps turn out to be a rustling branch, *the Look* reveals my permanent ontological vulnerability as *being-for-others* rather than proving solipsism.',
      },
    },
  },
  {
    id: 'phen-q84',
    number: 84,
    tier: 'Advanced',
    subfield: SF.existentialEmbodied,
    topic: 'Merleau-Ponty: Optimal Grip & Tilted Room Experiments',
    sourceAnchor: 'Merleau-Ponty, Phenomenology of Perception (1945), Part II, Ch. 2 ("Space")',
    stem: 'What phenomenological principle explains why subjects viewing a room angled inside a 45-degree tilted mirror initially experience disorientation—yet after moving inside it soon experience the tilted room as upright—in Merleau-Ponty’s *Phenomenology of Perception*?',
    options: [
      'That the optic nerve physically twists 45 degrees inside the skull',
      'That "up" and "down" are not absolute mathematical coordinates read off inverted retinal photos, but dynamic anchors geared to where the lived body achieves *optimal motor grip* (*maximum prise*) on actionable tasks',
      'That subjects memorize an explicit trigonometry conversion formula',
      'That mirrors invert color wavelengths into spatial gravity',
    ],
    correctIndex: 1,
    correctExplanation:
      'Analyzing Max Wertheimer’s tilted-mirror and George Stratton’s inverting-goggle studies, Merleau-Ponty proves spatial orientation lives in the body’s active motor-perceptual "gearing into" a workable world (*optimal grip*), re-anchoring "upright" wherever effective bodily action snaps into equilibrium.',
    teachingTakeaway:
      '"Upright" isn’t a retinal pixel label—it’s where your body gains *optimal grip* for skilled action.',
    distractorAnalysis: {
      0: {
        trapName: 'Anatomical Fabrication',
        whyTempting: 'Physical adaptation happens fast.',
        refutation: 'Visual cortex maps don’t rotate anatomically like cameras; sensorimotor coordination re-calibrates bodily equilibrium.',
      },
      2: {
        trapName: 'Intellectualist Trap',
        whyTempting: 'Geometry describes tilted axes.',
        refutation: 'Subjects report genuinely *seeing* the scene flip upright once moving practically, without doing mental trigonometry.',
      },
      3: {
        trapName: 'Physical Confusion',
        whyTempting: 'None.',
        refutation: 'Color spectra have nothing to do with spatial orientation.',
      },
    },
  },
  {
    id: 'phen-q85',
    number: 85,
    tier: 'Advanced',
    subfield: SF.alterityHermeneutics,
    topic: 'Paul Ricoeur: The Hermeneutic Arc & Distanciation',
    sourceAnchor: 'Paul Ricoeur, From Text to Action (1986) & Interpretation Theory (1976)',
    stem: 'How does Paul Ricoeur’s *hermeneutic arc* resolve the clash between Hans-Georg Gadamer’s defense of historical tradition ("truth") and Jürgen Habermas’s call for critical explanatory ideology critique ("method")?',
    options: [
      'By siding wholly with Gadamer and banning structural linguistics and sociology',
      'By arguing textual *distanciation* is productive rather than alienating: interpretation moves from a naive initial guess through rigorous objective structural *explanation* (*erklären*) toward enriched self-appropriating *understanding* (*verstehen*)',
      'By claiming texts possess zero objective structural constraints and mean whatever readers invent',
      'By reducing narrative meaning strictly to authorial childhood psychology',
    ],
    correctIndex: 1,
    correctExplanation:
      'Refusing Dilthey’s rigid split between explanation (science) and understanding (humanities), Ricoeur shows written works gain autonomy (*distanciation*) that invites structural, semiotic, and critical explanation—deepening rather than destroying lived existential appropriation.',
    teachingTakeaway:
      'Ricoeur’s motto: *"To explain more is to understand better"*—objective structural method mediates deeper self-understanding.',
    distractorAnalysis: {
      0: {
        trapName: 'Pure Gadamerian Trap',
        whyTempting: 'Ricoeur writes in the hermeneutic tradition.',
        refutation: 'Ricoeur explicitly critiques Gadamer for overly opposing *truth* against *method*.',
      },
      2: {
        trapName: 'Anything-Goes Relativism',
        whyTempting: 'Ricoeur emphasizes semantic autonomy from the author.',
        refutation: 'Ricoeur insists texts constrain valid interpretations structurally ("not all interpretations are equal").',
      },
      3: {
        trapName: 'Psychologist Romanticism',
        whyTempting: 'Schleiermacher sought authorial psychological reconstruction.',
        refutation: 'Ricoeur rejects author-mind-reading because written text projects a *world in front of the text* rather than behind it.',
      },
    },
  },
  {
    id: 'phen-q86',
    number: 86,
    tier: 'Advanced',
    subfield: SF.alterityHermeneutics,
    topic: 'Paul Ricoeur: Idem vs. Ipse Personal Identity',
    sourceAnchor: 'Paul Ricoeur, Oneself as Another (Soi-même comme un autre, 1990), Studies 5–6',
    stem: 'In *Oneself as Another*, how does Ricoeur use the Latin distinction between *idem* and *ipse* identity to solve puzzles of personal persistence across dramatic psychological or bodily change?',
    options: [
      '*Idem* denotes numerical/qualitative sameness over time (unchanged fingerprints or habitual character), whereas *ipse* denotes ethical selfhood grounded in keeping one’s word/promise to another ("Here I stand") *despite* shifting inclinations and character',
      '*Ipse* refers to inanimate furniture, whereas *idem* means pure disembodied soul',
      'Ricoeur argues neither *idem* nor *ipse* exists, endorsing Humean bundle elimination',
      '*Idem* identity requires keeping moral promises, whereas *ipse* means genetic DNA matching',
    ],
    correctIndex: 0,
    correctExplanation:
      'Where analytic puzzles like Derek Parfit’s fission cases focus purely on *idem*-sameness (psychological/physical continuity), Ricoeur shows ethical self-constancy (*ipse*—keeping a promise even when your tastes and mood shift) holds selfhood intact relationally.',
    teachingTakeaway:
      '*Idem* asks "Is it made of the same traits?"; *ipse* asks "Who keeps faith with the promise despite change?"',
    distractorAnalysis: {
      1: {
        trapName: 'Category Inversion',
        whyTempting: 'Both are obscure Latin pronouns.',
        refutation: 'Both apply within Ricoeur’s hermeneutics of the human self: *idem* (sameness/what) and *ipse* (selfhood/who).',
      },
      2: {
        trapName: 'Parfitian Collapse',
        whyTempting: 'Ricoeur discusses Parfit closely in Study 5.',
        refutation: 'Ricoeur critiques Parfit precisely for collapsing *ipse* selfhood into *idem* sameness—producing false skepticism about ethical selfhood.',
      },
      3: {
        trapName: 'Terms Reversal Trap',
        whyTempting: 'Unfamiliar Latin vocabulary.',
        refutation: 'DNA/trait sameness is *idem* ("same"); promise-keeping faithfulness is *ipse* ("self").',
      },
    },
  },
  {
    id: 'phen-q87',
    number: 87,
    tier: 'Advanced',
    subfield: SF.neurophenomenologyMind,
    topic: 'Gallagher & Zahavi: Interaction Theory vs. TT/ST',
    sourceAnchor: 'Gallagher & Zahavi, The Phenomenological Mind (2008), Ch. 9',
    stem: 'How does Shaun Gallagher and Dan Zahavi’s phenomenological *Interaction Theory* (IT) challenge both *Theory-Theory* (TT) and *Simulation-Theory* (ST) in contemporary social cognition?',
    options: [
      'Both TT and ST preserve a Cartesian third-person assumption that others’ minds are hidden behind behavior requiring silent inference or internal pretend-simulation—whereas IT demonstrates infants and adults grasp intentions *directly* inside dynamic embodied interaction',
      'IT claims infants master formal Bayesian belief-desire axioms by three months of age',
      'IT denies human beings ever speak or use explicit reflection when puzzled by eccentric behavior',
      'IT endorses pure computational behaviorism denying mental experience altogether',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on Scheler, Merleau-Ponty, and developmental findings (neonatal imitation, primary/secondary intersubjectivity), Gallagher & Zahavi prove direct embodied co-engagement—not hidden mindreading syllogisms or inner mirror-simulations—is our primary social mode.',
    teachingTakeaway:
      'Social understanding starts in shared face-to-face *interaction*, not hidden mental detective work.',
    distractorAnalysis: {
      1: {
        trapName: 'TT Misattribution',
        whyTempting: 'Some nativist TT models posit early innate modules.',
        refutation: 'Bayesian mindreading hypotheses represent *Theory-Theory*, the exact foil IT rejects.',
      },
      2: {
        trapName: 'Exclusivist Strawman',
        whyTempting: 'IT stresses pre-reflective perception.',
        refutation: 'Gallagher explicitly acknowledges explicit TT/ST strategies appear late as *secondary* tools when smooth interaction breaks down.',
      },
      3: {
        trapName: 'Behaviorist Caricature',
        whyTempting: 'Denying hidden behind-the-face guesses sounds behaviorist.',
        refutation: 'IT insists expressive gestures *present real lived intentionality*, never empty physical movements.',
      },
    },
  },
  {
    id: 'phen-q88',
    number: 88,
    tier: 'Expert',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Bolzano’s Sätze an sich & Husserl’s Prolegomena',
    sourceAnchor: 'Bernard Bolzano, Theory of Science (1837); Husserl, Logical Investigations Prolegomena §61',
    stem: 'Why did Husserl credit Bernard Bolzano’s *Wissenschaftslehre* (1837)—specifically *Vorstellungen an sich* and *Sätze an sich* (propositions in themselves)—in the Prolegomena alongside Gottlob Frege’s anti-psychologism?',
    options: [
      'Because Bolzano anticipated Husserl’s sharp separation between empirical mental acts of thinking/uttering in time and objective, non-temporal ideal propositions capable of truth or falsity whether anyone thinks them or not',
      'Because Bolzano proved logic reduces entirely to empirical sensory physiology',
      'Because Bolzano founded the Vienna Circle of Logical Positivism in 1924',
      'Because Bolzano argued propositions exist solely inside physical paper ink',
    ],
    correctIndex: 0,
    correctExplanation:
      'In the Appendix to the Prolegomena (§61), Husserl hails Bolzano as one of the greatest logicians of all time for formulating *Sätze an sich* (ideal objective logical contents), giving Husserl the exact ontological antidote to 19th-century psychologism—which Husserl then paired with an intentional epistemology explaining how conscious acts grasp idealities.',
    teachingTakeaway:
      'Bolzano supplied the ideal *Sätze an sich* (propositions-in-themselves); Husserl added the intentional phenomenology explaining how minds access them.',
    distractorAnalysis: {
      1: {
        trapName: 'Psychologistic Inversion',
        whyTempting: '19th-century German logic leaned heavily psychological.',
        refutation: 'Bolzano explicitly pioneered anti-psychologistic pure logic half a century before Frege and Husserl.',
      },
      2: {
        trapName: 'Chronological Trap',
        whyTempting: 'Both Vienna and Prague feature in Austrian philosophy.',
        refutation: 'Bolzano died in 1848, 76 years before Schlick’s Vienna Circle.',
      },
      3: {
        trapName: 'Nominalist Misreading',
        whyTempting: '"Sentences" sounds written.',
        refutation: 'Bolzano’s *Sätze an sich* exist independently of spoken or written words (*Aussagen*).',
      },
    },
  },
  {
    id: 'phen-q89',
    number: 89,
    tier: 'Expert',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Dreyfus’s GOFAI Critique of Husserl vs. East Coast Defense',
    sourceAnchor: 'Hubert Dreyfus (1982, Husserl, Intentionality and Cognitive Science) vs. John Drummond (1990) & Dan Zahavi (2003)',
    stem: 'How did Hubert Dreyfus’s alliance with the West Coast reading of *noema* lead him to depict Husserl as the grandfather of classic representationalist AI (GOFAI)—and how do East Coast scholars dismantle Dreyfus’s charge?',
    options: [
      'Dreyfus read noema as an internal rule-governed Fregean mental representation mediating action (creating a "frame problem"); East Coast scholars (Drummond, Zahavi) reply that noema IS the world-object strictly *as intended* and cite Husserl’s passive synthesis and kinesthetic horizons to show Husserl already rejected symbolic representationalism',
      'Dreyfus argued Husserl invented neural networks, while East Coast argues Husserl invented Turing machines',
      'East Coast concedes Husserl never wrote about practical bodily habits or passive synthesis',
      'Both West and East Coast agree Husserl endorsed Lockean mental images inside the brain',
    ],
    correctIndex: 0,
    correctExplanation:
      'Treating the noema as a formal semantic entity mediating consciousness and world allowed Føllesdal and Dreyfus to cast Husserl as an early cognitivist—yet East Coast interpreters prove Husserl’s texts (*Ideas I* §90, *Ideas II*, *Passive Synthesis*) describe direct world-disclosure rooted in kinesthetic horizons rather than computational symbol-lists.',
    teachingTakeaway:
      'Dreyfus’s famous attack on "Husserlian GOFAI" hits only the *West Coast* Fregean reconstruction—missing East Coast direct intentionality and genetic kinesthesia.',
    distractorAnalysis: {
      1: {
        trapName: 'AI Architecture Confusion',
        whyTempting: 'Dreyfus famously wrote *What Computers Can’t Do*.',
        refutation: 'Dreyfus tied Husserl to *symbolic GOFAI* (not neural nets), contrasting it with Heideggerian/Merleau-Pontian skillful coping.',
      },
      2: {
        trapName: 'Concession Myth',
        whyTempting: 'Popular summaries call Husserl intellectualist.',
        refutation: 'East Coast scholarship heavily marshals *Ideas II*, *Passive Synthesis*, and *Crisis* to prove Husserl anchored judgment in embodied kinesthesia.',
      },
      3: {
        trapName: 'Lockean Collapse',
        whyTempting: 'Representationalism echoes Locke.',
        refutation: 'Even West Coast scholars stress Fregean *Sinn* is an abstract intensional sense, *not* a Lockean sensory picture—while East Coast denies any mental intermediary altogether.',
      },
    },
  },
  {
    id: 'phen-q90',
    number: 90,
    tier: 'Expert',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: World-Annihilation Thought Experiment (Ideas I §49)',
    sourceAnchor: 'Husserl, Ideas I (1913), §49',
    stem: 'What precise transcendental thesis does Husserl intend to establish via his controversial §49 thought experiment imagining "the annihilation of the world" (*Weltvernichtung*)—and why do Sartre and Merleau-Ponty challenge it?',
    options: [
      'Husserl argues coherent physical things depend asymmetrically for their intelligible being on harmonious experiential synthesis, whereas pure immanent streaming (*nulla re indiget*) survives chaotic collapse; Sartre and Merleau-Ponty object that consciousness *essentially* is world-directed openness and cannot survive empty of transcendent worldly objects',
      'Husserl literally predicts nuclear war destroys matter while floating ghosts remain',
      'Husserl claims physical trees exist inside human brain synapses',
      'Sartre endorses §49 uncritically to argue pure consciousness exists without any world',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Ideas I* §49, Husserl adapts Descartes’s *nulla re indiget ad existendum* solely to mark transcendental priority (constitutional correlation), yet risks sounding hyper-Cartesian—provoking Sartre’s "Ontological Proof" and Merleau-Ponty’s *impossible complete reduction*.',
    teachingTakeaway:
      '§49 highlights constitutional priority of consciousness over chaotic matter—yet existential successors prove consciousness and world stand or fall together.',
    distractorAnalysis: {
      1: {
        trapName: 'Apocalyptic Literalism',
        whyTempting: '"Annihilation of the world" sounds dramatic.',
        refutation: '§49 is a strict eidetic thought experiment testing discordant sensory collapse, not physical prophecy.',
      },
      2: {
        trapName: 'Neural Subjectivism Trap',
        whyTempting: 'Idealism often implies mind-dependence.',
        refutation: 'Husserl explicitly places brains inside the *transcendent* physical world subject to the same collapse.',
      },
      3: {
        trapName: 'Sartrean Position Reversal',
        whyTempting: 'Sartre calls consciousness nothingness.',
        refutation: 'In *Being and Nothingness* Intro §V, Sartre proves consciousness *demands* a transcendent *en-soi* world to intend—explicitly rejecting Husserl’s §49 unilateral independence.',
      },
    },
  },
  {
    id: 'phen-q91',
    number: 91,
    tier: 'Expert',
    subfield: SF.transcendentalEidetic,
    topic: 'Eugen Fink: Sixth Cartesian Meditation & Meontic Onlooker',
    sourceAnchor: 'Eugen Fink, Sixth Cartesian Meditation (1932 / publ. 1988), §§1–7',
    stem: 'In Eugen Fink’s *Sixth Cartesian Meditation* (co-developed closely with the late Husserl), what self-referential paradox drives Fink’s project of a "transcendental doctrine of method"?',
    options: [
      'Asking how the *phenomenologizing onlooker* (*unbeteiligter Zuschauer*) performing the transcendental reduction can account for *its own* constituting activity and use mundane human words to express non-worldly transcendental origins',
      'Arguing epoché is completely futile and recommending empirical behaviorism instead',
      'Claiming Husserl’s Fifth Meditation proved solipsism is logically true',
      'Asserting phenomenology must rely exclusively on quantitative EEG brain waves',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fink exposes the "phenomenology of phenomenology" puzzle: if every worldly concept originates inside constitution, then investigating *constituting* life itself requires a "constructive" (*meontic*) phenomenology confronting the paradox of speaking mundane language about pre-worldly constitution.',
    teachingTakeaway:
      'Fink turns phenomenology’s spotlight onto the *phenomenologist*—asking how human words describe pre-worldly constitution.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Reduction Rejection',
        whyTempting: 'Fink problematizes the reduction’s limits.',
        refutation: 'Fink was Husserl’s closest late collaborator radicalizing transcendental reduction into a "doctrine of method."',
      },
      2: {
        trapName: 'Solipsistic Misattribution',
        whyTempting: 'Sixth Meditation responds to the first five.',
        refutation: 'Fink deepens intersubjective and cosmological constitution rather than retreating into solipsism.',
      },
      3: {
        trapName: 'Anachronistic Empiricism',
        whyTempting: 'None.',
        refutation: 'Written in 1932 well before modern EEG neurophenomenology.',
      },
    },
  },
  {
    id: 'phen-q92',
    number: 92,
    tier: 'Expert',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Double Intentionality of Retention (Längs- vs. Querintentionalität)',
    sourceAnchor: 'Husserl, Phenomenology of the Consciousness of Internal Time (1928), §39',
    stem: 'How does Husserl’s doctrine of "double intentionality" in §39 of *Internal Time-Consciousness* prevent an infinite regress in explaining the self-awareness of consciousness’s own temporal stream?',
    options: [
      'Through one single retentional flux performing two inseparable functions simultaneously: *transverse intentionality* (*Querintentionalität*) constitutes the enduring external tone-object, while *longitudinal intentionality* (*Längsintentionalität*) unifies the flowing phases of consciousness itself without needing a higher-order watchman',
      'By positing an infinite staircase of unconscious time-monitors watching each lower monitor',
      'By claiming time-consciousness stops completely whenever you think about yourself',
      'By borrowing Kant’s noumenal timeless ego lying outside temporal succession',
    ],
    correctIndex: 0,
    correctExplanation:
      'If unifying my past and present consciousness required a *second* meta-stream observing the first stream, we’d need a third ad infinitum. Husserl solves it via *Längsintentionalität*—built directly into retention’s horizontal continuity alongside object-constituting *Querintentionalität*.',
    teachingTakeaway:
      '*Quer* stitches the melody together; *Längs* stitches the stream itself together—one flux, zero infinite meta-regress.',
    distractorAnalysis: {
      1: {
        trapName: 'Regress Affirmation Error',
        whyTempting: 'Infinite regress is the classic danger here.',
        refutation: 'Husserl specifically invents double intentionality to *halt* that infinite regress.',
      },
      2: {
        trapName: 'Self-Blindness Error',
        whyTempting: 'Reflection shifts attention.',
        refutation: 'Pre-reflective longitudinal intentionality runs silently *all the time* without reflective interruption.',
      },
      3: {
        trapName: 'Kantian Noumenalism',
        whyTempting: 'Kant posits a unifying transcendental apperception.',
        refutation: 'Husserl explicitly explains subjective unity immanently within the living temporal flux rather than an unintuited noumenal "I think."',
      },
    },
  },
  {
    id: 'phen-q93',
    number: 93,
    tier: 'Expert',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl’s Refutation of Brentano on Time',
    sourceAnchor: 'Husserl, Phenomenology of the Consciousness of Internal Time (1928), §§3–6',
    stem: 'Why does Husserl refute Franz Brentano’s theory that we experience duration and melodies because *phantasy* continuously attaches imaginary echoes tagged "past" onto the current note?',
    options: [
      'Because any phantasy-image exists *in the present* right now—so bundling a present sound with present imaginary images produces a simultaneous chord in an instantaneous slice, completely failing to give us genuine *pastness* or direct perception of succession',
      'Because Brentano denied that human beings possess imagination',
      'Because Husserl proved melodies consist solely of one instantaneous 0-ms pitch',
      'Because memory requires writing notes down physically on paper',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even if a phantasy copy fades in intensity and wears a "past" tag, it still occurs *presently* inside the now-moment. Only Husserlian *retention*—direct, non-imaginative intentional awareness of the *just-past-as-sinking*—accounts for actually hearing motion and duration.',
    teachingTakeaway:
      'A faint present photograph of yesterday doesn’t explain *seeing motion*—only real temporal horizonality (*retention*) does.',
    distractorAnalysis: {
      1: {
        trapName: 'Inversion Error',
        whyTempting: 'Brentano gets critiqued here.',
        refutation: 'Brentano’s *exact* hypothesis relied heavily on productive phantasy (*ursprüngliche Assoziation*).',
      },
      2: {
        trapName: 'Instantaneous Point Fallacy',
        whyTempting: 'Now-points sound precise.',
        refutation: 'Husserl critiques Brentano specifically for leaving the perceiving act trapped inside an instantaneous present slice.',
      },
      3: {
        trapName: 'Externalist Absurdity',
        whyTempting: 'Written notation preserves songs.',
        refutation: 'Husserl analyzes pre-reflective auditory duration long before music notation.',
      },
    },
  },
  {
    id: 'phen-q94',
    number: 94,
    tier: 'Expert',
    subfield: SF.intersubjectivitySocial,
    topic: 'Husserl: Sphere of Ownness & Zero-Point (Here vs. There)',
    sourceAnchor: 'Husserl, Cartesian Meditations (1931), Meditation V §§44, 53–54',
    stem: 'Inside Husserl’s Fifth Meditation reduction to the "sphere of ownness" (*Eigenheitssphäre*), what foundational spatial asymmetry governs how my *Leib* ("Here") constitutes another person’s lived body ("There")?',
    options: [
      'My *Leib* sits at the un-relinquishable absolute *Here* (*Nullpunkt*) of orientation, while the Other’s body appears *There*—allowing my imagination to project "what things would look like *if I were There*," without ever collapsing *Here* and *There* into one numerical self',
      'I literally swap physical eyeballs with the stranger across the street',
      'Every body in the world appears identically at my *Here* zero-point simultaneously',
      'The sphere of ownness denies any spatial distance exists inside visual perception',
    ],
    correctIndex: 0,
    correctExplanation:
      'In §§53–54, Husserl analyzes how *Here* (where I am) and *There* (where the other’s body appears) enter apperceptive synthesis: I recognize the stranger’s body as another center of perspective (*as if I were standing There*), yet the absolute non-coincidence between my lived *Here* and theirs preserves irreducible alterity.',
    teachingTakeaway:
      'My *Nullpunkt* ("Here") can imagine standing "There," yet *my* perspective never merges with *theirs*.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Absurdity',
        whyTempting: 'Perspective-taking feels vivid.',
        refutation: 'Husserl’s "as if I were there" (*Als-ob*) is an apperceptive/imaginative pairing, preserving bodily separation.',
      },
      2: {
        trapName: 'Co-Location Paradox',
        whyTempting: 'Shared space feels unified.',
        refutation: 'Two bodies cannot occupy the identical spatial *Here* simultaneously—which is precisely why each ego anchors a distinct center.',
      },
      3: {
        trapName: 'Anti-Spatial Error',
        whyTempting: 'Epoché brackets naive physical space.',
        refutation: 'The sphere of ownness preserves concrete primordial spatiality (*Urnatur*) centered on my *Leib*.',
      },
    },
  },
  {
    id: 'phen-q95',
    number: 95,
    tier: 'Expert',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Call of Conscience & Ontological Schuldigsein',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §§54–60',
    stem: 'In §§57–58 of *Being and Time*, why does Heidegger define Dasein’s primordial existential guilt (*Schuldigsein*) as "being the null basis of a nullity" (*Grundsein einer Nichtigkeit*) rather than breaking a moral commandment?',
    options: [
      'Because existential guilt marks Dasein’s structural finitude: (1) we are *thrown* into an existence whose origin we never chose ("null basis"), and (2) choosing *any* concrete possibility necessarily forecloses all rival possibilities ("nullity")—prior to any moral fault or legal debt',
      'Because Heidegger thinks every human baby is born having committed literal criminal fraud',
      'Because Heidegger identifies conscience solely with internalized Freudian parental scolding',
      'Because only immoral criminals hear the silent call of conscience',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as *Sterben* precedes biological death, ontological *Schuldigsein* is the existential condition making moral responsibility or guilt possible at all: because you never authored your own starting conditions yet must still take over choices that exclude alternatives, you owe existence to finite accountability.',
    teachingTakeaway:
      'Heideggerian "guilt" isn’t breaking a rule—it’s owning up to choosing finitely from an unchosen thrown starting point.',
    distractorAnalysis: {
      1: {
        trapName: 'Legalistic / Theological Literalism',
        whyTempting: 'German *Schuld* means both moral guilt and financial debt.',
        refutation: 'Heidegger explicitly distinguishes ontological *Schuldigsein* (§58) from both financial debt and theological original sin.',
      },
      2: {
        trapName: 'Superego Substitution',
        whyTempting: 'Conscience sounds like an internal judge.',
        refutation: 'Heidegger rejects reductive sociological/Freudian "voice of parents" accounts because Dasein’s own uncanniness (*das Man*-less self) calls silently *out of itself to itself*.',
      },
      3: {
        trapName: 'Moral Exclusivity Trap',
        whyTempting: 'Conscience usually warns wrongdoers.',
        refutation: 'Even the most virtuous person is ontologically *schuldig* by existing finitely.',
      },
    },
  },
  {
    id: 'phen-q96',
    number: 96,
    tier: 'Expert',
    subfield: SF.existentialEmbodied,
    topic: 'Merleau-Ponty: Self-Critique of the Tacit Cogito',
    sourceAnchor: 'Merleau-Ponty, The Visible and the Invisible (1964), Working Notes (Jan–Feb 1959)',
    stem: 'In his posthumous working notes for *The Visible and the Invisible*, why did Merleau-Ponty criticize his own earlier notion of the "tacit cogito" (*cogito tacite*) from *Phenomenology of Perception*?',
    options: [
      'Because he judged that positing a silent pre-linguistic self-presence behind speech still kept intact a residual Cartesian "philosophy of consciousness" detached from language, history, and the elemental reversibility of *the Flesh*',
      'Because he converted to strict Carnapian logical positivism rejecting perception',
      'Because he decided only spoken French sentences create visual color',
      'Because he accepted Sartre’s early absolute *en-soi* / *pour-soi* dualism completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his famous February 1959 Working Notes ("Tacit Cogito and Speaking Subject"), Merleau-Ponty admits his 1945 chapter *The Cogito* stayed halfway inside Cartesian subject-object dualism—motivating his radical ontological turn toward *la chair* (Flesh) and linguistic-perceptual chiasm.',
    teachingTakeaway:
      'Late Merleau-Ponty diagnosed even his own 1945 "tacit cogito" as slightly too ego-centered—pushing all the way into worldly *Flesh*.',
    distractorAnalysis: {
      1: {
        trapName: 'Positivist Fabrication',
        whyTempting: 'Critiquing consciousness sounds analytic.',
        refutation: 'Merleau-Ponty moves toward *wild Being* and *Flesh* ontology, further than ever from logical positivism.',
      },
      2: {
        trapName: 'Linguistic Idealism Trap',
        whyTempting: 'He re-evaluates language’s role in the Working Notes.',
        refutation: 'Merleau-Ponty sees perception and expressive speech intertwined inside *Flesh*, never reducing color to French syntax.',
      },
      3: {
        trapName: 'Sartrean Surrender',
        whyTempting: 'Sartre and Merleau-Ponty debated constantly.',
        refutation: '*The Visible and the Invisible* Ch. 2–3 delivers Merleau-Ponty’s sharpest sustained refutation of Sartrean *pour-soi* negation.',
      },
    },
  },
  {
    id: 'phen-q97',
    number: 97,
    tier: 'Expert',
    subfield: SF.alterityHermeneutics,
    topic: 'Levinas: Saying (le Dire) vs. Said (le Dit)',
    sourceAnchor: 'Emmanuel Levinas, Otherwise than Being or Beyond Essence (1974), Ch. 1–2',
    stem: 'How does Emmanuel Levinas’s shift from *Totality and Infinity* (1961) to *Otherwise than Being* (1974)—specifically the contrast between *Saying* (*le Dire*) and *Said* (*le Dit*)—respond to Jacques Derrida’s 1964 critique in "Violence and Metaphysics"?',
    options: [
      'Conceding Derrida’s point that anti-ontological arguments still rely on Greek ontological nouns (*le Dit*), Levinas shifts focus to the performative ethical exposure of addressing the Other (*le Dire*), continually "unsaying" (*dédire*) ontological statements from within language',
      'Levinas agrees ontology completely masters the Other and abandons ethics altogether',
      'Levinas bans written books and teaches solely via silent pantomime after 1964',
      'Levinas translates Heidegger’s *Being and Time* word-for-word as pure ethical dogma',
    ],
    correctIndex: 0,
    correctExplanation:
      'Derrida showed Levinas couldn’t escape Greek ontological vocabulary simply by opposing it externally; in *Otherwise than Being*, Levinas accepts that *le Dit* (propositional ontology) betrays yet remains inevitable, performing an ongoing *unsaying* to testify to pre-thematic vulnerable *Saying* (*le Dire*).',
    teachingTakeaway:
      '*Saying* is vulnerable ethical address; *Said* freezes it into propositions—forcing philosophy into perpetual *unsaying*.',
    distractorAnalysis: {
      1: {
        trapName: 'Ethical Capitulation Error',
        whyTempting: 'He engages Derrida seriously.',
        refutation: 'Levinas radicalizes ethics further ("substitution," "hostage") rather than retreating into ontology.',
      },
      2: {
        trapName: 'Silence Absurdity',
        whyTempting: 'Criticizing *le Dit* sounds anti-verbal.',
        refutation: '*Otherwise than Being* is a dense philosophical treatise enacting *unsaying* inside rigorous conceptual prose.',
      },
      3: {
        trapName: 'Heideggerian Assimilation',
        whyTempting: 'Heidegger deeply shaped Levinas’s early training.',
        refutation: 'Levinas’s central lifelong project remains breaking free from Heideggerian ontology’s subordination of ethics.',
      },
    },
  },
  {
    id: 'phen-q98',
    number: 98,
    tier: 'Expert',
    subfield: SF.alterityHermeneutics,
    topic: 'Jean-Luc Marion: Four Types of Saturated Phenomena',
    sourceAnchor: 'Jean-Luc Marion, Being Given (1997), Book IV & In Excess (2001)',
    stem: 'In Jean-Luc Marion’s typology of *saturated phenomena* (where intuitive givenness overwhelms Kant’s four tables of categories), which four phenomenon-types invert Quantity, Quality, Relation, and Modality respectively?',
    options: [
      'Event (exceeding Quantity/anticipation), Idol (exceeding Quality/bearable intensity), Flesh (exceeding Relation/external distance), and Icon (exceeding Modality/converting the "I" into a witnessed receiver)',
      'Hammer, Nail, Saw, and Workbench',
      'Retention, Primal Impression, Protention, and Recollection',
      'Idem, Ipse, Mimesis, and Distanciation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Systematized across *Being Given* and *In Excess*, Marion maps Kant’s four categorial rubrics directly to excess intuition: unforeseeable historical *Event*, bedazzling *Idol* (painting), immediate auto-affective *Flesh*, and the Other’s gazing *Icon*—summoning *l’adonné* (the gifted).',
    teachingTakeaway:
      'Marion’s fourfold excess: *Event* (Quantity), *Idol* (Quality), *Flesh* (Relation), *Icon* (Modality)—plus Revelation uniting all four.',
    distractorAnalysis: {
      1: {
        trapName: 'Heideggerian Workshop Intrusion',
        whyTempting: 'Everyday tools are canonical phenomenology.',
        refutation: 'Tools exemplify Marion’s *common-law phenomena*, where intention neatly governs and contains givenness.',
      },
      2: {
        trapName: 'Husserlian Time Intrusion',
        whyTempting: 'Four famous terms from Husserl.',
        refutation: 'Time-consciousness structures ordinary intentional temporal synthesis rather than Marion’s Kantian saturation.',
      },
      3: {
        trapName: 'Ricoeurian Intrusion',
        whyTempting: 'Both work in late French phenomenology.',
        refutation: 'These four terms belong to Paul Ricoeur’s hermeneutic narrative and identity works.',
      },
    },
  },
  {
    id: 'phen-q99',
    number: 99,
    tier: 'Expert',
    subfield: SF.neurophenomenologyMind,
    topic: 'Evan Thompson: Autopoiesis & Life–Mind Continuity',
    sourceAnchor: 'Evan Thompson, Mind in Life: Biology, Phenomenology, and the Sciences of Mind (2007)',
    stem: 'In *Mind in Life*, how does Evan Thompson link Humberto Maturana and Francisco Varela’s concept of *autopoiesis* (self-producing cellular autonomy) to Husserlian and Merleau-Pontian phenomenology?',
    options: [
      'By arguing even minimal living cells enact *sense-making*—evaluating environmental molecules as nourishment or poison relative to self-maintenance—revealing a "deep continuity of life and mind" bridging biology and intentionality without dualism or Cartesian disembodied computation',
      'By proving single-celled bacteria reflect explicitly on Husserl’s *Logical Investigations*',
      'By denying human phenomenology has any relation whatsoever to living organisms',
      'By claiming AI software on silicon chips already exhibits full biological autopoiesis',
    ],
    correctIndex: 0,
    correctExplanation:
      'Thompson unites Hans Jonas, Merleau-Ponty, and autopoietic systems biology: *sense-making* (enactive normativity born from precarious self-maintenance) anchors primordial intentionality inside living metabolism rather than purely abstract computational syntax.',
    teachingTakeaway:
      'Life already cares about meaning (*sense-making*) through precarious self-maintenance—bridging biology and phenomenology.',
    distractorAnalysis: {
      1: {
        trapName: 'Hyper-Intellectualist Caricature',
        whyTempting: 'Attributing "sense-making" to bacteria sounds exaggerated.',
        refutation: 'Thompson sharply distinguishes minimal biological *sense-making* (metabolic-sensorimotor normativity) from reflective human conceptual thought.',
      },
      2: {
        trapName: 'Dualist Split',
        whyTempting: 'Anti-naturalist Husserl separated transcendental from biological.',
        refutation: 'Thompson’s entire book thesis explicitly defends the *deep continuity of life and mind*.',
      },
      3: {
        trapName: 'Silicon Functionalist Error',
        whyTempting: 'AI uses terms like "autonomy" and "agent."',
        refutation: 'Standard computers lack metabolic self-fabrication (*autopoiesis*) and existential vulnerability.',
      },
    },
  },
  {
    id: 'phen-q100',
    number: 100,
    tier: 'Expert',
    subfield: SF.neurophenomenologyMind,
    topic: 'Sass & Parnas: Ipseity-Hyperreflexivity & EASE',
    sourceAnchor: 'Louis A. Sass & Josef Parnas, "Schizophrenia, Consciousness, and the Self" (2003); Parnas et al., EASE (2005)',
    stem: 'How do the two complementary poles of Louis Sass and Josef Parnas’s *ipseity-disturbance* model explain early prodromal anomalies in schizophrenia spectrum disorders (measured clinically via the EASE scale)?',
    options: [
      'Diminished *self-affection* (weakening of silent baseline *for-me-ness*) pairs with *hyperreflexivity* (involuntary compulsive focusing on normally tacit inner speech or bodily gestures), turning unowned subjective processes into uncanny quasi-objects before explicit delusions arise',
      'Total loss of semantic vocabulary paired with euphoric mania',
      'Voluntary decision to read too many philosophy books creating temporary boredom',
      'Simple memory loss regarding childhood vacations without altering minimal *for-me-ness*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sass & Parnas prove that when basal tacit mineness fades (*diminished self-affection*) alongside involuntary focal objectification (*hyperreflexivity*), silent inner thoughts lose effortless first-person familiarity and appear alien ("thought insertion" / "made actions").',
    teachingTakeaway:
      'Fading silent *mineness* + involuntary *hyperreflexivity* = the minimal self unravels underneath before paranoid beliefs form.',
    distractorAnalysis: {
      1: {
        trapName: 'Misdiagnosis Confusion',
        whyTempting: 'Psychiatric categories overlap superficially.',
        refutation: 'Ipseity disturbance specifically distinguishes *schizophrenia spectrum* vulnerability from bipolar affective mania.',
      },
      2: {
        trapName: 'Voluntary Philosophy Trap',
        whyTempting: '"Hyperreflexivity" sounds like deep contemplation.',
        refutation: 'Sass & Parnas contrast *operative/involuntary* hyperreflexivity (automatic experiential popping-out) with voluntary philosophical reflection.',
      },
      3: {
        trapName: 'Narrative-Only Deficit Trap',
        whyTempting: 'Memory amnesia disrupts autobiographical identity.',
        refutation: 'EASE targets anomalies inside the *minimal pre-reflective self*, leaving explicit biographical memory initially intact.',
      },
    },
  },

  // ============================================================================
  // SET III: Q101–Q150 (9 Basic, 13 Intermediate, 15 Advanced, 13 Expert)
  // ============================================================================
  {
    id: 'phen-q101',
    number: 101,
    tier: 'Basic',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Brentano: Three Fundamental Classes of Mental Phenomena',
    sourceAnchor: 'Franz Brentano, Psychology from an Empirical Standpoint (1874), Book II, Ch. 6–8',
    stem: 'In *Psychology from an Empirical Standpoint*, what three fundamental classes of mental phenomena does Franz Brentano establish based on distinct modes of intentional relation to an object?',
    options: [
      'Presentations (*Vorstellungen*), Judgments (*Urteile*—affirming or denying), and Phenomena of Love and Hate (affective/evaluative acts)',
      'Visual pixels, auditory decibels, and olfactory molecules',
      'Id, Ego, and Superego',
      'Grammar, Rhetoric, and Dialectics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Replacing the traditional Kantian triad (cognition/feeling/will), Brentano insists every mental act is either a foundational *presentation* (simply having an object before the mind) or builds upon it as a *judgment* (truth-positing) or an act of *love/hate* (willing/feeling value).',
    teachingTakeaway:
      'Brentano’s three arrows: *Present* it, *Judge* it true/false, or *Love/Hate* it.',
    distractorAnalysis: {
      1: {
        trapName: 'Physical Stimulus Reduction',
        whyTempting: 'Sensory physiology lists sensory channels.',
        refutation: 'Brentano separates physical sensory qualities from mental intentional acts.',
      },
      2: {
        trapName: 'Freudian Substitution',
        whyTempting: 'Freud attended Brentano’s lectures in Vienna!',
        refutation: 'Id/Ego/Superego is Freud’s structural metapsychology (1923), completely foreign to Brentano’s conscious act-taxonomy.',
      },
      3: {
        trapName: 'Medieval Trivium Error',
        whyTempting: 'Brentano was deeply versed in Aristotle and Scholasticism.',
        refutation: 'The Trivium classifies liberal arts curricula, not intentional mental acts.',
      },
    },
  },
  {
    id: 'phen-q102',
    number: 102,
    tier: 'Basic',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Fact (Tatsache) vs. Essence (Eidos)',
    sourceAnchor: 'Husserl, Ideas I (1913), §§1–4',
    stem: 'In the opening chapters of *Ideas I*, why does Husserl insist that phenomenology is an *eidetic science* rather than a *science of facts* (*Tatsachenwissenschaft*)?',
    options: [
      'Because phenomenology investigates invariant universal essences (*Eide*) of possible experience—such as what belongs essentially to any perception, memory, or spatial thing—rather than cataloguing contingent empirical accidents',
      'Because Husserl believes factual trees and oceans do not exist',
      'Because empirical facts are forbidden inside all universities',
      'Because *eidos* means a private fleeting sensory afterimage',
    ],
    correctIndex: 0,
    correctExplanation:
      'Empirical sciences gather contingent spatiotemporal facts ("this swan on this pond is white today"); eidetic phenomenology uncovers necessary essential structures holding unconditionally across all conceivable instances ("every spatial object manifests through profiles").',
    teachingTakeaway:
      'Facts ask *what happens to be here*; essences ask *what cannot be missing for X to be X*.',
    distractorAnalysis: {
      1: {
        trapName: 'Fact-Denial Caricature',
        whyTempting: 'Focusing on essences sounds Platonic/otherworldly.',
        refutation: 'Husserl fully affirms empirical sciences of fact—insisting only that factual sciences tacitly presuppose regional eidetic ontologies.',
      },
      2: {
        trapName: 'Institutional Fabrication',
        whyTempting: 'None.',
        refutation: 'Husserl collaborated across physics, mathematics, and experimental psychology.',
      },
      3: {
        trapName: 'Sensualist Inversion',
        whyTempting: 'Greek *eidos* relates etymologically to "seeing/form."',
        refutation: 'Eidos denotes universal essential structure, directly contrasted with fleeting empirical sense-impressions.',
      },
    },
  },
  {
    id: 'phen-q103',
    number: 103,
    tier: 'Basic',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Egoic Habituality (Habitualität)',
    sourceAnchor: 'Husserl, Cartesian Meditations (1931), §32',
    stem: 'In *Cartesian Meditations* §32, how does Husserl’s concept of *habituality* (*Habitualität*) transform our picture of the transcendental Ego beyond a bare empty point?',
    options: [
      'Every time the Ego makes a conviction or decision, that act does not simply vanish—it sediments into an abiding personal trait ("I am one who holds this conviction unless revoked"), giving the Ego an evolving personal character and history',
      'Habituality means repeating mindless physical tics without any conscious judgment',
      'Husserl argues the transcendental Ego remains completely unchanged from birth to death like a diamond',
      'Habituality refers solely to clothing habits worn in medieval monasteries',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Meditation IV §32, Husserl shows the Ego is both an identical act-pole *and* a "substrate of habitualities": my past decisions and judgments settle into an ongoing personal style guiding future constitution until actively overturned.',
    teachingTakeaway:
      'You aren’t a blank point resetting at every millisecond; past judgments stick as enduring *habitualities* shaping your concrete Ego.',
    distractorAnalysis: {
      1: {
        trapName: 'Blind Automation Error',
        whyTempting: 'English "habit" sounds mechanical and mindless.',
        refutation: 'Husserlian *Habitualität* includes enduring rational convictions, aesthetic tastes, and moral commitments until explicitly revised.',
      },
      2: {
        trapName: 'Static-Pole Caricature',
        whyTempting: 'Early *Ideas I* §80 emphasized the pure Ego-pole.',
        refutation: 'CM §32 explicitly surpasses a bare unchanging Ego-pole by introducing genetic *habitualities*.',
      },
      3: {
        trapName: 'Wordplay Distractor',
        whyTempting: '"Habit" literally means monastic garment.',
        refutation: 'Phenomenological *Habitualität* translates enduring dispositional sedimentation.',
      },
    },
  },
  {
    id: 'phen-q104',
    number: 104,
    tier: 'Basic',
    subfield: SF.intersubjectivitySocial,
    topic: 'Alfred Schutz: Vorwelt & Folgewelt',
    sourceAnchor: 'Alfred Schutz, The Phenomenology of the Social World (1932), Ch. 4 §§40–42',
    stem: 'Beyond immediate consociates (*Umwelt*) and living contemporaries (*Mitwelt*), how do Alfred Schutz’s *Vorwelt* (predecessors) and *Folgewelt* (successors) differ asymmetrically in social interaction?',
    options: [
      'The *Vorwelt* (ancestors) acts upon us unidirectionally since we can interpret them without influencing them back, whereas the *Folgewelt* (unborn future generations) remains strictly open and un-individuated—precluding reciprocal face-to-face *We-relations*',
      'We hold live two-way telephone conversations with both predecessors and unborn successors',
      'Predecessors and successors are identical to living coworkers in our office',
      'Schutz argues predecessors cease to exert any cultural influence the moment they die',
    ],
    correctIndex: 0,
    correctExplanation:
      'Schutz maps temporal social asymmetry cleanly: past predecessors (*Vorwelt*) present fixed finished works we can observe yet never alter; unborn successors (*Folgewelt*) are wholly indeterminate targets of our legacies without reciprocal feedback.',
    teachingTakeaway:
      'History runs one-way: we read the *Vorwelt* without answering them back, and prepare institutions for an unknown *Folgewelt*.',
    distractorAnalysis: {
      1: {
        trapName: 'Reciprocity Collapse',
        whyTempting: 'We feel emotionally connected to ancestors and descendants.',
        refutation: 'Schutz stresses *strict lack of temporal overlap* prevents genuine mutual *We-relations* with *Vorwelt* and *Folgewelt*.',
      },
      2: {
        trapName: 'Mitwelt Conflation',
        whyTempting: 'Both involve indirect non-face-to-face orientation.',
        refutation: 'Living office colleagues you haven’t met today belong to *Mitwelt* (contemporaries with whom mutual interaction remains possible), never *Vorwelt/Folgewelt*.',
      },
      3: {
        trapName: 'Historical Amnesia Error',
        whyTempting: 'Dead individuals cannot act today physically.',
        refutation: 'Schutz emphasizes the *Vorwelt* heavily structures present stocks of knowledge and cultural typifications.',
      },
    },
  },
  {
    id: 'phen-q105',
    number: 105,
    tier: 'Basic',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Definition of Phenomenology (§7)',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §7',
    stem: 'In §7 of *Being and Time*, how does Heidegger unpack the Greek components *phainomenon* and *logos* to define phenomenology’s method?',
    options: [
      '"To let that which shows itself be seen from itself in the very way in which it shows itself from itself" (*apophainesthai ta phainomena*)—especially uncovering *Being*, which usually stays concealed behind everyday entities',
      '"Collecting statistical survey averages of subjective opinions across European cities"',
      '"Reducing mental words strictly to physical larynx vibrations"',
      '"Treating deceptive appearances (*Erscheinung*) as permanently hiding unknowable Kantian things-in-themselves"',
    ],
    correctIndex: 0,
    correctExplanation:
      'Breaking phenomenology into *phainomenon* (that which shows itself in itself, distinct from mere symptom or semblance) + *logos* (*apophansis*, letting-be-seen), Heidegger defines phenomenology as a pure methodological *how* unlocking fundamental ontology.',
    teachingTakeaway:
      'For Heidegger §7, phenomenology isn’t a specific subject list—it’s the method of *letting self-concealing Being show itself from itself*.',
    distractorAnalysis: {
      1: {
        trapName: 'Sociological Survey Error',
        whyTempting: '"Everydayness" involves shared practices.',
        refutation: 'Ontological phenomenology is never empirical opinion polling.',
      },
      2: {
        trapName: 'Physicalist Reduction',
        whyTempting: '*Logos* means speech/word.',
        refutation: 'Heidegger retrieves *logos* as *discoursing letting-be-seen* (*apophansis*), never acoustic physics.',
      },
      3: {
        trapName: 'Kantian Symptom Conflation',
        whyTempting: '§7 explicitly contrasts *Phänomen* with *Erscheinung* (appearance/symptom, like a rash announcing hidden measles).',
        refutation: 'Heidegger clarifies *phainomenon* is NOT a deceptive veil hiding a separate noumenal world—it is self-showing directly.',
      },
    },
  },
  {
    id: 'phen-q106',
    number: 106,
    tier: 'Basic',
    subfield: SF.existentialEmbodied,
    topic: 'Simone de Beauvoir: "Becoming Woman" & Situation',
    sourceAnchor: 'Simone de Beauvoir, The Second Sex (1949), Vol. II, Intro',
    stem: 'What does Simone de Beauvoir’s famous opening claim of *The Second Sex* Volume II—"One is not born, but rather becomes, woman"—assert philosophically?',
    options: [
      'That no biological, psychological, or economic destiny inherently determines the subordinate social figure "Woman" (the Inessential Other)—rather, civilization as a whole produces this lived *situation* through socialization and blocked transcendence',
      'That human beings possess no physical chromosomal or anatomical differences at birth',
      'That women exist solely as literary fictions invented in 1949 Paris',
      'That freedom requires imitating every traditional patriarchal expectation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Grounded in existential phenomenology, Beauvoir distinguishes biological sexual traits (*data of biology*) from the lived hierarchical destiny imposed by patriarchal civilization confining women to passive immanence instead of free transcendent projects.',
    teachingTakeaway:
      'Anatomy is raw factual data; "Woman" as *the Other* is a historically constructed lived *situation*.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Biology Misreading',
        whyTempting: 'Contrasting "born" vs. "becomes" sounds like denying biology.',
        refutation: 'Volume I Ch. 1 examines reproductive biology extensively—arguing facts never dictate existential hierarchy without social mediation.',
      },
      2: {
        trapName: 'Fictionalist Caricature',
        whyTempting: 'Beauvoir also analyzes literary myths.',
        refutation: 'Her focus is concrete embodied upbringing, marriage, motherhood, and labor across real lived history.',
      },
      3: {
        trapName: 'Conformist Inversion',
        whyTempting: 'None.',
        refutation: 'Beauvoir diagnoses traditional gender conditioning specifically to emancipate women into equal creative transcendence.',
      },
    },
  },
  {
    id: 'phen-q107',
    number: 107,
    tier: 'Basic',
    subfield: SF.existentialEmbodied,
    topic: 'Sartre: Emotion as Magical Transformation',
    sourceAnchor: 'Jean-Paul Sartre, Sketch for a Theory of the Emotions (1939)',
    stem: 'In Sartre’s 1939 *Sketch for a Theory of the Emotions*, why does fainting before an inescapable charging predator—or calling unreachable grapes "sour"—illustrate emotion’s essence?',
    options: [
      'Because emotion is an unreflective *magical transformation* of a world whose ordinary practical tools have failed: when real physical action breaks down, consciousness transforms its own lived body to symbolically abolish the unbearable threat or frustration',
      'Because emotions are wholly meaningless mechanical stomach contractions divorced from consciousness',
      'Because Sartre believed literal magic spells move physical mountains',
      'Because crying or fainting represents calm instrumental problem-solving',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rejecting both James-Lange physiological determinism and Freudian unconscious impulses, Sartre treats emotion as a *purposeful* intentional behavior: when practical routes jam, consciousness magically alters *how* the world appears via bodily upheaval.',
    teachingTakeaway:
      'Emotion is consciousness switching from *practical physics* to *bodily magic* when real paths lock.',
    distractorAnalysis: {
      1: {
        trapName: 'James-Lange Behaviorism',
        whyTempting: 'William James tied emotion closely to bodily viscera.',
        refutation: 'Sartre explicitly attacks peripheral theories in Ch. 1 for stripping emotion of intentional meaning.',
      },
      2: {
        trapName: 'Supernatural Literalism',
        whyTempting: 'Sartre literally calls emotion "magical."',
        refutation: '"Magical" means *symbolic/non-instrumental* modification of lived perception—e.g., denying a grape’s sweetness or shutting off sight by fainting.',
      },
      3: {
        trapName: 'Instrumental Error',
        whyTempting: 'Emotion is purposeful (*finalité*).',
        refutation: 'Sartre defines emotion specifically by *abandoning* deterministic instrumental means-ends coping.',
      },
    },
  },
  {
    id: 'phen-q108',
    number: 108,
    tier: 'Basic',
    subfield: SF.alterityHermeneutics,
    topic: 'Ricoeur: Hermeneutics of Suspicion vs. Restoration',
    sourceAnchor: 'Paul Ricoeur, Freud and Philosophy (1965), Book I, Ch. 2',
    stem: 'In *Freud and Philosophy*, whom does Paul Ricoeur famously group as the three great masters of the "hermeneutics of suspicion"—and how does he relate suspicion to a "hermeneutics of restoration/faith"?',
    options: [
      'Marx, Nietzsche, and Freud—unmasking hidden illusions behind conscious self-reports (economic class, will to power, repressed desire)—which Ricoeur treats as a necessary *purifying detour* preparing an authentic "second naivety" rather than nihilistic destruction',
      'Husserl, Heidegger, and Merleau-Ponty—arguing perception always lies',
      'Locke, Berkeley, and Hume—rejecting innate mathematical axioms',
      'Ricoeur condemns Marx, Nietzsche, and Freud as entirely worthless sophists',
    ],
    correctIndex: 0,
    correctExplanation:
      'Coining the landmark phrase "school of suspicion," Ricoeur pairs Marx, Nietzsche, and Freud’s demystification with restorative listening to symbols: suspicion strips away narcissistic idols so genuine symbolic meaning can speak anew.',
    teachingTakeaway:
      'Ricoeur unites critique and trust: *suspicion* clears fake idols so restorative *understanding* achieves mature second naivety.',
    distractorAnalysis: {
      1: {
        trapName: 'Phenomenology Misattribution',
        whyTempting: 'Phenomenologists critique the natural attitude.',
        refutation: 'Ricoeur famously names Marx, Nietzsche, and Freud specifically as the three masters of suspicion.',
      },
      2: {
        trapName: 'Empiricist Substitution',
        whyTempting: 'Hume exercised epistemological skepticism.',
        refutation: 'Empiricists focus on sensory ideas, not unmasking false consciousness via socioeconomic/genealogical/psychoanalytic interpretation.',
      },
      3: {
        trapName: 'Dogmatic Rejection Error',
        whyTempting: 'Ricoeur defends religious and poetic symbol.',
        refutation: 'Ricoeur honors suspicion as an *indispensable* modern critical stage, never dismissing it.',
      },
    },
  },
  {
    id: 'phen-q109',
    number: 109,
    tier: 'Basic',
    subfield: SF.neurophenomenologyMind,
    topic: 'Gallagher: Body Schema vs. Body Image (Ian Waterman)',
    sourceAnchor: 'Shaun Gallagher, How the Body Shapes the Mind (2005), Ch. 2',
    stem: 'How does the remarkable clinical case of Ian Waterman (who lost tactile and proprioceptive nerve feedback below the neck) cleanly verify Gallagher’s distinction between *body schema* and *body image*?',
    options: [
      'Having lost his automatic pre-reflective *body schema*, Waterman collapsed whenever unable to see his limbs—yet astonishingly learned to walk again by using conscious visual monitoring (*body image*) whenever lights were on',
      'Waterman lost conscious visual *body image* while his automatic posture worked flawlessly in pitch darkness',
      'Waterman proved human beings possess zero non-conscious motor skills',
      'Waterman recovered total peripheral nerve endings through verbal meditation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Normally our automatic sensorimotor *body schema* balances walking invisibly in the dark while visual *body image* monitors appearance. Deprived of proprioception, Waterman forced visual *body image* to do the exhausting job of lost *body schema*—collapsing instantly if lights cut out.',
    teachingTakeaway:
      'Waterman walks by *looking* (*body image* compensating for broken *body schema*)—and drops immediately in total darkness.',
    distractorAnalysis: {
      1: {
        trapName: 'Clinical Reversal Trap',
        whyTempting: 'Another neurological condition (unilateral neglect) impairs body image.',
        refutation: 'Waterman suffered peripheral deafferentation losing *proprioception/body schema*, relying maximally on visual *body image*.',
      },
      2: {
        trapName: 'Overgeneralization Error',
        whyTempting: 'Waterman relies on conscious vision.',
        refutation: 'The contrast proves neurotypical walkers rely heavily on non-conscious *body schema* precisely because ordinary walking requires zero exhausting visual concentration.',
      },
      3: {
        trapName: 'Medical Fabrication',
        whyTempting: 'Waterman improved dramatically.',
        refutation: 'His peripheral sensory neuropathy remained permanent; he compensated *cognitively and visually*, never regenerating sensory nerves.',
      },
    },
  },
  {
    id: 'phen-q110',
    number: 110,
    tier: 'Intermediate',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Husserl: Expression (Ausdruck) vs. Indication (Anzeichen)',
    sourceAnchor: 'Husserl, Logical Investigations, Investigation I (1901), §§1–8',
    stem: 'In Husserl’s First Logical Investigation, what distinguishes an *expression* (*Ausdruck*) from an *indication* (*Anzeichen*) during spoken conversation vs. silent solitary thought?',
    options: [
      'Indication motivates belief via empirical association (like fossil bones indicating prehistoric life or a speaker’s cough signaling annoyance), whereas expression conveys repeatable ideal meaning animated by a meaning-intention—which Husserl claims operates purely *without* indication only in solitary silent monologue',
      'Expression applies exclusively to emotional screams, while indication means formal mathematical theorems',
      'Husserl argues all written words and mathematical formulas are purely accidental indicators devoid of ideal meaning',
      'Indication can occur solely inside silent thought, never in external physical communication',
    ],
    correctIndex: 0,
    correctExplanation:
      'In external conversation, spoken words function doubly as ideal expressions *and* empirical indications revealing the speaker’s inner acts to a listener. Husserl isolates pure uncontaminated expression in "solitary mental life"—setting up Derrida’s 1967 deconstruction.',
    teachingTakeaway:
      'Public speech mixes *expression* (ideal meaning) and *indication* (signaling your mind to me); silent inner speech allegedly isolates pure expression.',
    distractorAnalysis: {
      1: {
        trapName: 'Inverse Assignment Error',
        whyTempting: 'Everyday "expressing yourself" sounds emotional.',
        refutation: 'Husserl actually classifies involuntary emotional cries and grimaces under *indication* when not meaning-intended conceptually.',
      },
      2: {
        trapName: 'Meaning Skepticism Trap',
        whyTempting: 'Physical ink strokes are sensory marks.',
        refutation: 'Logical proofs convey objective repeatable ideal meanings (*Ausdruck*), never mere associative signs.',
      },
      3: {
        trapName: 'Spatial Reversal',
        whyTempting: 'Unfamiliar German pairing.',
        refutation: 'Husserl makes the exact opposite claim: *indication* belongs to communicative external signaling and drops out (he claims) in silent monologue.',
      },
    },
  },
  {
    id: 'phen-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Husserl: Empty Signitive Intention vs. Intuitive Fulfillment',
    sourceAnchor: 'Husserl, Logical Investigations, Investigation VI (1901), §§8–21',
    stem: 'Suppose you read in a guidebook "A green octagonal fountain stands in the courtyard," understand the sentence clearly, and then step through the archway and see the fountain yourself. In Husserl’s Sixth Investigation, what transition occurred?',
    options: [
      'An *empty signitive intention* (merely thinking the words without seeing the fountain) found *intuitive fulfillment* (*Erfüllung*)—producing *Evidenz* as the intended sense coincides directly with perceptual givenness',
      'A purely meaningless acoustic noise turned magically into a logical contradiction',
      'An intuitive perception degenerated into an empty verbal sign',
      'No phenomenological difference occurred because words and visual sights are identical',
    ],
    correctIndex: 0,
    correctExplanation:
      'Husserl characterizes truth and knowledge dynamically as the *synthesis of fulfillment*: empty signitive intentions aim toward the absent object, and originary intuition satisfies that aim with concrete experiential fullness.',
    teachingTakeaway:
      'Knowing isn’t a binary stamp—it’s the *click of coincidence* when empty verbal expectations meet direct intuitive fulfillment.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurdity Misreading',
        whyTempting: 'None.',
        refutation: 'Understanding the guidebook beforehand already possessed coherent linguistic meaning.',
      },
      2: {
        trapName: 'Direction Reversal',
        whyTempting: 'Both signitive and intuitive acts appear in Inv. VI.',
        refutation: 'Stepping inside the courtyard moves *from* empty signitive intention *to* direct intuitive fulfillment.',
      },
      3: {
        trapName: 'Verbal-Perceptual Collapse',
        whyTempting: 'Both represent the same octagonal fountain.',
        refutation: 'The entire epistemology of Investigation VI rests on the vast experiential gulf between *merely talking* about X and *seeing* X.',
      },
    },
  },
  {
    id: 'phen-q112',
    number: 112,
    tier: 'Intermediate',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Doxic Characters & Neutrality Modification',
    sourceAnchor: 'Husserl, Ideas I (1913), §§103–111',
    stem: 'In *Ideas I* §§103–111, how does Husserl’s *neutrality modification* (exemplified by aesthetic contemplation of Dürer’s engraving *Knight, Death, and the Devil* or pure epoché) differ from simple *doubt* or *negation*?',
    options: [
      'Doubt and negation remain *positional* attitudes competing inside belief ("maybe false" / "not real"), whereas *neutrality modification* switches off belief-positing completely—entertaining the phenomenon purely "as-if" without affirming, doubting, or denying its existence',
      'Neutrality modification means violently hating an artwork while doubting its beauty',
      'Negation cancels reality physically, whereas neutrality modification cancels visual shapes',
      'Husserl uses "neutrality" strictly to mean political non-alignment in WWI',
    ],
    correctIndex: 0,
    correctExplanation:
      'All ordinary attitudes (certain belief *Urdoxa*, suspicion, doubt, negation) operate on one positional spectrum of existence-claims; neutrality modification suspends positing altogether—the pure counterpart of Husserlian *epoché*.',
    teachingTakeaway:
      'Believing, doubting, and denying all play on the "is-it-real?" scoreboard; *neutrality modification* steps off the scoreboard entirely.',
    distractorAnalysis: {
      1: {
        trapName: 'Affective Misreading',
        whyTempting: 'Dürer’s artwork involves aesthetic mood.',
        refutation: 'Neutrality means *non-positional* suspension of belief-claims, unrelated to hostility.',
      },
      2: {
        trapName: 'World-Destruction Error',
        whyTempting: 'Negation sounds sweeping.',
        refutation: 'Neither negation nor neutrality alters physical geometry; neutrality simply refrains from ontological positing.',
      },
      3: {
        trapName: 'Political Pun',
        whyTempting: 'Ideas I appeared in 1913 right before WWI.',
        refutation: 'Neutrality modification is strictly a noetic-noematic structural concept in transcendental philosophy.',
      },
    },
  },
  {
    id: 'phen-q113',
    number: 113,
    tier: 'Intermediate',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Pre-Predicative Modalization (Experience and Judgment)',
    sourceAnchor: 'Husserl, Experience and Judgment (1939), §§21–24',
    stem: 'In *Experience and Judgment*, how does Husserl trace the experiential origin of *negation* and *doubt* back to pre-predicative perception (such as picking up a realistic red ball only to feel it collapse like hollow rubber)?',
    options: [
      'Negation emerges first as formal logical symbol "~P" taught in school, only later applied to toys',
      'Pre-predicative perception carries tacit bodily expectations; when the empty horizon ("solid weighty sphere") clashes explosively with tactile hollowness, *disappointment* splits the noema—originating pre-linguistic "not so" before explicit negative judgments form',
      'Doubt requires Cartesian skepticism about evil demons before noticing texture',
      'Perceptual mistakes prove empirical touch has zero relation to visual expectation',
    ],
    correctIndex: 1,
    correctExplanation:
      'Refuting theories that treat negation as a purely linguistic or logical invention, Husserl proves *not* and *maybe* sprout organically inside lived perception whenever tacit anticipation collides with discordant sensory fulfillment (*Durchstreichung* / crossing-out).',
    teachingTakeaway:
      'Logic’s "NOT" grows out of lived perceptual shock: picking up a solid-looking ball that squishes hollowly.',
    distractorAnalysis: {
      0: {
        trapName: 'Formalist Inversion',
        whyTempting: 'Negation is a fundamental truth-functional operator in logic.',
        refutation: 'The entire aim of *Experience and Judgment* is tracing formal logical operations back to their pre-predicative experiential genealogy.',
      },
      2: {
        trapName: 'Hyperbolic Doubt Trap',
        whyTempting: 'Doubt evokes Descartes.',
        refutation: 'Husserlian modalization happens automatically inside everyday walking and grasping when expectations clash.',
      },
      3: {
        trapName: 'Sense-Separation Error',
        whyTempting: 'Sight and touch differ.',
        refutation: 'Disappointment happens *precisely because* visual sight pre-motivated specific tactile expectations.',
      },
    },
  },
  {
    id: 'phen-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: SF.intersubjectivitySocial,
    topic: 'Max Scheler: Ressentiment & Value-Delusion',
    sourceAnchor: 'Max Scheler, Ressentiment (1912/1915)',
    stem: 'Building on yet criticizing Nietzsche, how does Max Scheler define *ressentiment* as a phenomenological distortion of human value-experience?',
    options: [
      'A lasting spiritual self-poisoning born of suppressed envy and impotence that falsifies the objective value-order itself—convincing the powerless subject that unattainable noble goods are worthless or evil',
      'A justified political protest rooted in objective justice and moral clarity',
      'A temporary stomach ache cured by taking aspirin',
      'Healthy competitive ambition inspiring self-improvement toward higher goods',
    ],
    correctIndex: 0,
    correctExplanation:
      'Scheler characterizes *ressentiment* as "organic mendacity": rather than enduring frustration honestly while still honoring high values, *ressentiment* secretly re-writes reality’s value-scale ("sour grapes" raised into a worldview) to ease wounded pride.',
    teachingTakeaway:
      'Envy still respects what it lacks; *ressentiment* slanders the unreachable prize itself as trash.',
    distractorAnalysis: {
      1: {
        trapName: 'Moralistic Conflation',
        whyTempting: 'Political grievance often reacts against real injustice.',
        refutation: 'Scheler distinguishes clear-eyed moral indignation (which preserves true value perception) from *ressentiment* (which corrupts value-rankings out of impotent spite).',
      },
      2: {
        trapName: 'Somatic Reduction',
        whyTempting: 'None.',
        refutation: '*Ressentiment* is an enduring intentional distortion of the *ordo amoris*.',
      },
      3: {
        trapName: 'Motivational Inversion',
        whyTempting: 'Envy can spur action.',
        refutation: 'Competitive striving leaves the high value intact and pushes upward; *ressentiment* drags the value downward instead.',
      },
    },
  },
  {
    id: 'phen-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: SF.intersubjectivitySocial,
    topic: 'Edith Stein: Reiterated Empathy & Self-Knowledge',
    sourceAnchor: 'Edith Stein, On the Problem of Empathy (1917), Ch. 3',
    stem: 'What transformative role does "reiterated empathy" (empathizing with another person’s empathetic view of *me*) play in Edith Stein’s account of self-knowledge?',
    options: [
      'It enables me to grasp my own character and lived body as an objective psycho-physical individual seen from outside—correcting narcissistic blind spots that isolated inner self-reflection cannot detect alone',
      'It traps consciousness inside an endless sterile mirror hallucination erasing the external world',
      'It demonstrates other people possess zero insight into my personality traits',
      'It replaces bodily perception entirely with pure telepathy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Stein argues solitary inner self-observation misses how I show up intersubjectively: through reiterated empathy ("seeing myself as you experience me"), I achieve grounded self-objectification and recognize personal blind spots.',
    teachingTakeaway:
      'You only see the back of your own character through *reiterated empathy*—encountering yourself as given to another’s eyes.',
    distractorAnalysis: {
      1: {
        trapName: 'Infinite Regress Fear',
        whyTempting: '"Reiterated" sounds like infinite looping mirrors.',
        refutation: 'Reiterated empathy stops productively at concrete interpersonal correction ("seeing my impatience through her startled eyes").',
      },
      2: {
        trapName: 'Solipsistic Inversion',
        whyTempting: 'Introspection often feels privileged.',
        refutation: 'Stein explicitly argues others sometimes perceive our affective habits *more accurately* than private introspection does.',
      },
      3: {
        trapName: 'Telepathic Fabrication',
        whyTempting: 'Empathy crosses self–other lines.',
        refutation: 'Reiterated empathy remains anchored in perceiving the other’s expressive gestures and reactions.',
      },
    },
  },
  {
    id: 'phen-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Hermeneutic Fore-Structure (§32)',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §32',
    stem: 'In §32 of *Being and Time*, what three-part *fore-structure* inevitably shapes every act of explicit interpretation (*Auslegung*)?',
    options: [
      '*Fore-having* (*Vorhabe*—our prior holistic practical familiarity), *Fore-sight* (*Vorsicht*—the guiding angle/lens slicing into the phenomenon), and *Fore-conception* (*Vorgriff*—the conceptual vocabulary we already bring to bear)',
      'Id, Ego, and Superego',
      'Thesis, Antithesis, and Synthesis',
      'Primal Impression, Retention, and Protention',
    ],
    correctIndex: 0,
    correctExplanation:
      'Proving presuppositionless "blank-slate" reading is a myth, Heidegger shows every interpretation rests on background immersion (*Vorhabe*), a chosen perspective (*Vorsicht*), and tentative conceptual framing (*Vorgriff*).',
    teachingTakeaway:
      'Every interpretation carries three lenses: background familiarity (*Vorhabe*), guiding angle (*Vorsicht*), and initial concepts (*Vorgriff*).',
    distractorAnalysis: {
      1: {
        trapName: 'Freudian Substitution',
        whyTempting: 'A famous three-part psychic triad.',
        refutation: 'Belongs to psychoanalysis, not §32 hermeneutics.',
      },
      2: {
        trapName: 'Fichte/Hegel Formula Trap',
        whyTempting: 'Triadic German terminology.',
        refutation: 'Textbook dialectic cliché unrelated to Heidegger’s §32 fore-structure.',
      },
      3: {
        trapName: 'Husserl Time Intrusion',
        whyTempting: 'Heidegger edited Husserl’s time lectures.',
        refutation: 'Impression/retention/protention structures temporal flow rather than §32 textual/practical interpretation.',
      },
    },
  },
  {
    id: 'phen-q117',
    number: 117,
    tier: 'Intermediate',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Gerede, Neugier & Zweideutigkeit',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §§35–38',
    stem: 'How does Heidegger characterize *Neugier* (curiosity) as a mode of Dasein’s everyday falling (*Verfallen*) alongside idle talk (*Gerede*) in §36 of *Being and Time*?',
    options: [
      'As genuine patient scientific wonder lingering respectfully with phenomena to understand them deeply',
      'As restless distraction seeking novelty purely for the thrill of moving from spectacle to spectacle—never lingering long enough to dwell genuinely with what is encountered',
      'As total intellectual apathy refusing to notice anything new in the world',
      'As biological hunger for physical calories',
    ],
    correctIndex: 1,
    correctExplanation:
      'Contrary to Aristotelian philosophical *wonder* (*thaumazein*, which pauses in awe), everyday *Neugier* hops restlessly across constant novelty ("not to understand, just to have seen"), fueling *Zweideutigkeit* (ambiguity where superficial chatter mimics deep insight).',
    teachingTakeaway:
      'Heideggerian *curiosity* isn’t deep inquiry—it’s compulsive channel-surfing that never pauses to truly understand.',
    distractorAnalysis: {
      0: {
        trapName: 'Aristotelian Wonder Trap',
        whyTempting: 'Normally "curiosity" is praised as the spark of science.',
        refutation: 'Heidegger specifically contrasts distracted *Neugier* with genuine patient *staying-alongside* (*Verweilen*) and Aristotelian *thaumazein*.',
      },
      2: {
        trapName: 'Apathy Reversal',
        whyTempting: 'Falling sounds lazy.',
        refutation: '*Neugier* is hyper-active, frantic novelty-chasing ("everywhere and nowhere").',
      },
      3: {
        trapName: 'Biological Reduction',
        whyTempting: 'German *Gier* means greed/craving.',
        refutation: 'Heidegger analyzes existential perceptual distraction, not caloric appetite.',
      },
    },
  },
  {
    id: 'phen-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: SF.existentialEmbodied,
    topic: 'Sartre: Perception vs. Imagination (The Imaginary)',
    sourceAnchor: 'Jean-Paul Sartre, The Imaginary (L’Imaginaire, 1940), Part I',
    stem: 'In *The Imaginary* (1940), what sharp structural test does Sartre propose to prove that picturing the Pantheon in your mind is NOT looking at a blurry miniature photograph inside your head?',
    options: [
      'In perception, you can inspect an actual building endlessly to discover new unanticipated columns (*observation*), whereas an imagined Pantheon contains only what you already know or put into it—trying to count its pillars yields nothing surprising (*quasi-observation*)',
      'Perceived buildings vanish when you blink, whereas imagined buildings gain sharper color resolution',
      'Imagining relies strictly on tactile nerve endings rather than intentionality',
      'Perception uses physical analogons inside oil paintings, while imagination uses zero analogons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sartre’s "essential poverty" of the image proves imagination isn’t weak inner perception: an external object overflows observation infinitely, whereas an image is an intentional *act* targeting an absent object via an *analogon*—never holding hidden un-intended empirical details.',
    teachingTakeaway:
      'Count the columns of an imagined temple: you can’t *discover* surprises you didn’t put there (*quasi-observation*).',
    distractorAnalysis: {
      1: {
        trapName: 'Humean Faint-Copy Error',
        whyTempting: 'Hume defined ideas as faint copies of vivid impressions.',
        refutation: 'Sartre wrote *The Imaginary* precisely to destroy the Humean "blurry inner copy" illusion.',
      },
      2: {
        trapName: 'Modality Confusion',
        whyTempting: 'None.',
        refutation: 'Imagination spans visual, auditory, and kinesthetic *analoga* via pure intentional consciousness.',
      },
      3: {
        trapName: 'Analogon Reversal',
        whyTempting: '*Analogon* is Sartre’s technical term in *The Imaginary*.',
        refutation: 'Sartre explains *imagination* (including looking at a portrait of Pierre) requires a physical or psychic *analogon* standing in for the absent Pierre.',
      },
    },
  },
  {
    id: 'phen-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: SF.existentialEmbodied,
    topic: 'Merleau-Ponty: Critique of the Constancy Hypothesis',
    sourceAnchor: 'Maurice Merleau-Ponty, Phenomenology of Perception (1945), Intro, Ch. 1–3',
    stem: 'What psychological dogma does Merleau-Ponty attack in the Introduction to *Phenomenology of Perception* under the name "the constancy hypothesis"?',
    options: [
      'The assumption of a rigid one-to-one point-for-point correspondence between local physical stimulus energy hitting the retina and experienced sensory sensation—ignoring figure-ground context and gestalt meaning',
      'The physics law claiming the speed of light remains constant in a vacuum',
      'The existential thesis that human habits endure across years',
      'The claim that geometric triangles preserve constant angle sums of 180 degrees',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on Gestalt psychology (Köhler, Koffka), Merleau-Ponty dismantles atomistic empiricism’s constancy hypothesis using illusions like Müller-Lyer and color constancy: identical local pixels produce drastically different perceived lengths or hues depending on global bodily context.',
    teachingTakeaway:
      'No 1-to-1 pixel-to-sensation wire exists: identical retinal dots flip appearance based on holistic figure-ground context.',
    distractorAnalysis: {
      1: {
        trapName: 'Physics Wordplay Trap',
        whyTempting: 'Einstein’s constancy of *c* is famous.',
        refutation: 'Merleau-Ponty borrows "constancy hypothesis" (*Konstanzannahme*) directly from Gestalt psychology’s critique of Helmholtzian sensation-atomism.',
      },
      2: {
        trapName: 'Habitual Body Mix-Up',
        whyTempting: 'Habit involves bodily stability.',
        refutation: 'Merleau-Ponty *endorses* habitual motor stability while *refuting* stimulus-to-sensation constancy.',
      },
      3: {
        trapName: 'Geometric Confusion',
        whyTempting: 'None.',
        refutation: 'Unrelated to Euclidean geometry.',
      },
    },
  },
  {
    id: 'phen-q120',
    number: 120,
    tier: 'Intermediate',
    subfield: SF.alterityHermeneutics,
    topic: 'Levinas: Jouissance (Enjoyment) vs. Heideggerian Equipment',
    sourceAnchor: 'Emmanuel Levinas, Totality and Infinity (1961), Section II ("Interiority and Economy")',
    stem: 'Why does Levinas emphasize bodily *enjoyment* (*jouissance*—living from sunlight, bread, and air) in Section II of *Totality and Infinity* before introducing the Face of the Other?',
    options: [
      'To challenge Heidegger’s picture of everyday life as grim utilitarian tool-use (*Zuhandenheit*), showing we first live happily immersed in sensory nourishment—which establishes a genuinely separate ego capable of welcoming and feeding the Other rather than an empty sacrifice',
      'To endorse cynical Epicurean selfishness that refuses ever helping strangers',
      'To prove food and air are illusions inside a disembodied Cartesian mind',
      'To show animals lack sensory nourishment completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike Heidegger’s workshop where things exist strictly "in-order-to," Levinas shows bread isn’t a mere fuel-tool—we *live from* (*vivre de*) taste and warmth with joyful egoic separation, making giving bread out of one’s own mouth genuinely sacrificial and ethical.',
    teachingTakeaway:
      'You don’t eat an apple merely "in order to refuel a hammer"—*jouissance* reveals joyous bodily egoity that makes generosity real.',
    distractorAnalysis: {
      1: {
        trapName: 'Hedonistic Stopping-Point Error',
        whyTempting: '"Enjoyment" sounds self-centered.',
        refutation: 'Levinas insists happy egoic *jouissance* is precisely the precondition for ethical responsibility—you can’t tear bread from your mouth unless bread genuinely delights you.',
      },
      2: {
        trapName: 'Idealistic Denial',
        whyTempting: 'None.',
        refutation: 'Levinas insists thoroughly on bodily vulnerability, hunger, and physical shelter.',
      },
      3: {
        trapName: 'Zoological Fabrication',
        whyTempting: 'None.',
        refutation: 'Levinas focuses on human interiority and economic dwelling without denying animal sensibility.',
      },
    },
  },
  {
    id: 'phen-q121',
    number: 121,
    tier: 'Intermediate',
    subfield: SF.alterityHermeneutics,
    topic: 'Paul Ricoeur: Threefold Mimesis (Time and Narrative)',
    sourceAnchor: 'Paul Ricoeur, Time and Narrative Vol. 1 (1983), Ch. 3',
    stem: 'In *Time and Narrative*, how do Ricoeur’s three stages of *Mimesis* (I, II, and III) transform raw human temporality into meaningful narrative understanding?',
    options: [
      'Mimesis I (prefiguration in everyday practical action/symbol), Mimesis II (configuration/emplotment weaving events into a whole story), and Mimesis III (refiguration when the reader appropriates the story back into lived ethical life)',
      'Mimesis I (biological sleep), Mimesis II (dreams), and Mimesis III (forgetting upon waking)',
      'Mimesis means purely passive photographic copying requiring zero creative configuration',
      'Mimesis I–III exist only inside ancient Greek tragedy and vanish in modern history writing',
    ],
    correctIndex: 0,
    correctExplanation:
      'Synthesizing Aristotle’s *Poetics* with Augustine’s *Confessions* Book XI, Ricoeur shows narrative resolves time’s paradoxes by circulating from lived pre-understanding (I) through creative emplotment (II) back to transformed living action (III).',
    teachingTakeaway:
      'Stories aren’t escapist mirrors: lived life prefigures plots (I), authors configure them (II), and readers refigure life (III).',
    distractorAnalysis: {
      1: {
        trapName: 'Oneiric Fabrication',
        whyTempting: 'Three sequential stages.',
        refutation: 'Ricoeur analyzes historical and fictional narrative construction across conscious cultural life.',
      },
      2: {
        trapName: 'Platonic Copy-Trap',
        whyTempting: 'Plato sometimes reduces *mimesis* to passive imitation.',
        refutation: 'Following Aristotle, Ricoeur emphasizes *mimesis* as active creative *emplotment* (*muthos*) synthesizing discordant events.',
      },
      3: {
        trapName: 'Genre Restriction Error',
        whyTempting: 'Aristotle analyzes Greek tragedy.',
        refutation: 'Ricoeur devotes Volumes I–III specifically to proving both *historiography* and *modern fiction* operate via threefold mimesis.',
      },
    },
  },
  {
    id: 'phen-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: SF.neurophenomenologyMind,
    topic: 'Claire Petitmengin: Micro-Phenomenological Elicitation',
    sourceAnchor: 'Claire Petitmengin, "Describing one’s subjective experience in the second person" (2006)',
    stem: 'During a micro-phenomenological interview, what are "satellite judgments" that Claire Petitmengin’s elicitation technique gently guides the interviewee *away* from?',
    options: [
      'Abstract generalizations, causal theories, or retrospective beliefs *about* how experience ought to work ("I always solve puzzles analytically"), redirecting attention back to the concrete sensory-temporal micro-dynamics of a specific singular moment',
      'Descriptions of subtle inner visual imagery, kinesthetic tensions, or micro-shifts in attention',
      'Second-person non-inductive questions like "When you noticed that tension, what happened next?"',
      'Concrete memories of specific past sensory sensations during an epileptic prodrome',
    ],
    correctIndex: 0,
    correctExplanation:
      'Untrained subjects instinctively answer "how did you decide?" with folk theories ("satellite representations"). Petitmengin stabilizes *evocation* of one concrete past instant, using content-free "how" prompts to uncover fine-grained pre-reflective micro-gestures.',
    teachingTakeaway:
      'Micro-phenomenology skips what you *theorize* you usually do to uncover the live micro-texture of *one* concrete instant.',
    distractorAnalysis: {
      1: {
        trapName: 'Target Inversion',
        whyTempting: 'Visual/kinesthetic shifts sound subjective.',
        refutation: 'Fine-grained visual, auditory, and kinesthetic micro-shifts are the *core primary data* micro-phenomenology seeks to capture.',
      },
      2: {
        trapName: 'Method Confusion',
        whyTempting: 'Non-inductive prompts appear in the protocol.',
        refutation: 'Content-free *how* questions are Petitmengin’s primary *tools* for steering away from satellite beliefs.',
      },
      3: {
        trapName: 'Empirical Case Error',
        whyTempting: 'Clinical prodromes involve strange feelings.',
        refutation: 'Petitmengin famously used micro-phenomenological interviews to help epileptic patients identify subtle seizure prodromes early.',
      },
    },
  },
  {
    id: 'phen-q123',
    number: 123,
    tier: 'Advanced',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Husserl: Formal and Transcendental Logic — Fallibilism of Evidenz',
    sourceAnchor: 'Husserl, Formal and Transcendental Logic (1929), §§58–60',
    stem: 'In §58 of *Formal and Transcendental Logic*, what striking admission does Husserl make regarding *Evidenz* (self-evidence) that directly refutes caricatures of phenomenology as dogmatic foundationalism?',
    options: [
      'That even a genuine experience of self-evidence (*Evidenz*) does not immunize a judgment against subsequent revision—evidence itself can be *deceived* and corrected only by higher, richer future evidence',
      'That formal logic depends solely on arbitrary cultural majority voting',
      'That Husserl repudiated intentionality completely by 1929',
      'That geometric axioms are strictly infallible even without intuitive verification',
    ],
    correctIndex: 0,
    correctExplanation:
      'Far from demanding unchallengeable Cartesian infallibility, Husserl stresses "the possibility of deception is inherent in the evidence of experience"—making phenomenological method inherently *critical, self-correcting, and fallibilistic*.',
    teachingTakeaway:
      'Even genuine *Evidenz* isn’t infallible magic; only *better subsequent evidence* corrects earlier partial evidence.',
    distractorAnalysis: {
      1: {
        trapName: 'Relativist Overcorrection',
        whyTempting: 'Admitting fallibility sounds relativist.',
        refutation: 'Husserl couples fallibilism with strict ideal normativity: error is revealed *by* truth-oriented corrective evidence, never mere arbitrary opinion.',
      },
      2: {
        trapName: 'Historical Error',
        whyTempting: 'Late Husserl shifts emphasis.',
        refutation: 'Transcendental logic remains thoroughly grounded in intentional correlation throughout the 1929 text.',
      },
      3: {
        trapName: 'Dogmatic Rationalism Trap',
        whyTempting: 'Husserl defends a priori logic.',
        refutation: 'Even formal logicians can fall into hidden equivocations or unreactivated sedimentations requiring critical phenomenological verification.',
      },
    },
  },
  {
    id: 'phen-q124',
    number: 124,
    tier: 'Advanced',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: The Determinable X (Ideas I §131)',
    sourceAnchor: 'Husserl, Ideas I (1913), §131',
    stem: 'Within the noematic structure analyzed in *Ideas I* §131, what function does the "determinable X" (*das bestimmbare X*) serve across shifting perceptual experiences?',
    options: [
      'It serves as the pure intentional point of identity ("this very same object") uniting changing predicates ("red," then "shadowed," or "solid," then "hollow wax") into experiences *of one identical thing*—even when initial predicates get crossed out as illusory',
      'It names an unknowable Kantian thing-in-itself permanently severed from consciousness',
      'It represents an algebraic variable that cannot appear in ordinary non-mathematical sight',
      'It designates the biological retina’s blind spot',
    ],
    correctIndex: 0,
    correctExplanation:
      'Without the central *determinable X* inside the noematic core, seeing a tree first as "lush green" in noon sun and then "silvery gray" at dusk would split into two unrelated objects rather than two appearances of *the same* tree.',
    teachingTakeaway:
      'Predicates shift and even flip ("real apple" -> "wax prop"), yet the *determinable X* pins them to one identical target.',
    distractorAnalysis: {
      1: {
        trapName: 'Kantian Noumenon Trap',
        whyTempting: '"Determinable X" echoes Kant’s *transcendental object = X*.',
        refutation: 'Unlike Kant’s unknowable thing-in-itself, Husserl’s X is an immanent structural pole *within* the accessible noematic sense.',
      },
      2: {
        trapName: 'Algebraic Literalism',
        whyTempting: 'X looks like algebra.',
        refutation: 'Husserl uses X as a universal phenomenological placeholder for any intended object of perception.',
      },
      3: {
        trapName: 'Ocular Anatomy Error',
        whyTempting: 'None.',
        refutation: 'Determinable X accounts for semantic-perceptual identity across time, not retinal physiology.',
      },
    },
  },
  {
    id: 'phen-q125',
    number: 125,
    tier: 'Advanced',
    subfield: SF.transcendentalEidetic,
    topic: 'Husserl: Critique of Naturalistic Empiricism & Mysticism',
    sourceAnchor: 'Husserl, Ideas I (1913), §§18–23; Philosophy as Rigorous Science (1911)',
    stem: 'In §§18–23 of *Ideas I*, why does Husserl reject classical empiricism’s claim to be the only genuine champion of "unprejudiced experience"?',
    options: [
      'Because empiricism dogmatically narrows "originary intuition" exclusively to physical sensory impressions, blinding itself to the direct givenness of eidetic essences, logical categories, and ideal numbers',
      'Because Husserl believes sensory observation should be outlawed from chemistry and astronomy',
      'Because empiricists relied too heavily on Plato’s *Timaeus*',
      'Because Husserl denies anyone can ever see colors with human eyes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Husserl brands himself the *true* radical positivist/empiricist in §20: classical empiricism substitutes an arbitrary metaphysical prejudice ("only sense-data count as experience") for the Principle of All Principles, which honors *every* originary givenness—sensory AND eidetic.',
    teachingTakeaway:
      'Husserl out-empiricizes empiricism: why restrict "direct evidence" arbitrarily to retinal dots while ignoring evident mathematical or essential invariants?',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Science Caricature',
        whyTempting: 'Attacking empiricism sounds anti-scientific.',
        refutation: 'Husserl explicitly upholds sensory experience as the legitimate originary court of appeal *for physical nature*.',
      },
      2: {
        trapName: 'Historical Inversion',
        whyTempting: 'Husserl respects Plato’s anti-relativism.',
        refutation: 'Classical empiricism (Locke, Hume, Mill) directly opposed Platonism.',
      },
      3: {
        trapName: 'Visual Denial Error',
        whyTempting: 'None.',
        refutation: 'Husserl continually builds eidetic analyses upon vivid perceptual examples like red patches and blooming trees.',
      },
    },
  },
  {
    id: 'phen-q126',
    number: 126,
    tier: 'Advanced',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Associative Contrast & Homogeneity',
    sourceAnchor: 'Husserl, Analyses Concerning Passive and Active Synthesis (Hua XI), §§26–32',
    stem: 'In Husserl’s genetic analyses of *passive synthesis*, what twin associative principles organize a coherent perceptual field *prior* to conscious conceptual classification?',
    options: [
      '*Homogeneity* (fusion by likeness uniting similar sounds or shapes into a continuous whole) and *heterogeneity/contrast* (ruptures like a red dot on white paper that create perceptual salience and pull egoic attention)',
      'Deductive *modus ponens* and mathematical induction',
      'Symbolic cultural language dictionaries and written statutes',
      'Cartesian pineal interaction and Newtonian gravitational attraction',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before any linguistic concept arrives, passive association groups similar tones/textures by *homogeneity* while sharp *contrast* creates figure-ground prominence—generating the alluring sensory relief out of which explicit attention arises.',
    teachingTakeaway:
      'Similarity blends (*homogeneity*); difference pops (*contrast*)—building perception’s figure-ground stage before words exist.',
    distractorAnalysis: {
      1: {
        trapName: 'Active Logic Trap',
        whyTempting: 'Logic governs truth.',
        refutation: 'Syllogistic reasoning exemplifies high-level *active synthesis*, presupposing passive perceptual figures first.',
      },
      2: {
        trapName: 'Linguistic Constructionism',
        whyTempting: 'Categories get learned linguistically.',
        refutation: 'Husserl proves passive perceptual prominence precedes language acquisition in infants and animals.',
      },
      3: {
        trapName: 'Physicalist Mixture',
        whyTempting: '"Attraction" evokes physics.',
        refutation: 'Husserlian association is strictly intentional experiential affinity, not physical gravity.',
      },
    },
  },
  {
    id: 'phen-q127',
    number: 127,
    tier: 'Advanced',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Technisierung in The Crisis',
    sourceAnchor: 'Husserl, The Crisis of European Sciences (1936), §9g & Appendix III',
    stem: 'What cultural and epistemic pathology does Husserl diagnose in *The Crisis* under the term *Technisierung* ("technization" / empty formalization of science)?',
    options: [
      'A purely mechanical manipulation of algebraic and symbolic rules ("playing a formal chess game with numbers") that achieves dazzling technological prediction while severing practitioners from genuine intuitive insight into what those symbols mean in the lifeworld',
      'Building physical bridges out of steel instead of stone',
      'Refusing to use printing presses inside European universities',
      'Eliminating all algebraic notation from mathematics departments',
    ],
    correctIndex: 0,
    correctExplanation:
      'Husserl admires formalization’s efficiency yet warns that *Technisierung* turns scientific reason into blind button-pushing—generating existential crisis when humanity treats instrumental success as a substitute for rational grounding.',
    teachingTakeaway:
      '*Technisierung* occurs when flawless formula-crunching forgets *what lived realities the symbols actually stand for*.',
    distractorAnalysis: {
      1: {
        trapName: 'Engineering Literalism',
        whyTempting: '"Technization" sounds like steel machinery.',
        refutation: 'Husserl’s target is *methodological/epistemic* emptying of symbolic meaning inside mathematics and physics.',
      },
      2: {
        trapName: 'Luddite Fabrication',
        whyTempting: 'Crisis attacks modern science’s crisis.',
        refutation: 'Husserl never opposes printing, tools, or formal notation—he demands *reactivating* their grounding meaning.',
      },
      3: {
        trapName: 'Anti-Formalist Error',
        whyTempting: 'He critiques blind symbol manipulation.',
        refutation: 'In *Formal and Transcendental Logic*, Husserl praises formalization (*mathesis universalis*) as indispensable once grounded philosophically.',
      },
    },
  },
  {
    id: 'phen-q128',
    number: 128,
    tier: 'Advanced',
    subfield: SF.intersubjectivitySocial,
    topic: 'Scheler: Critique of Analogical Inference & Lipps’s Mimicry',
    sourceAnchor: 'Max Scheler, The Nature of Sympathy (1923), Part III ("Of Other Minds")',
    stem: 'What decisive counterexample does Max Scheler press against classical "argument from analogy" theories claiming we understand others’ emotions only by comparing their facial muscles to our own past behavior?',
    options: [
      'Even pre-verbal infants and animals recognize warmth, anger, or threat directly in facial expressions and cries long before possessing self-mirrors, anatomical knowledge, or analogical reasoning—and we don’t first notice neutral "muscle twitches" and infer anger afterward',
      'Human faces lack muscular symmetry across left and right cheeks',
      'Analogies are logically valid exclusively in Euclidean geometry',
      'Scheler argues we have zero access to other people’s emotions unless they hand us written diaries',
    ],
    correctIndex: 0,
    correctExplanation:
      'Against both Millian analogical inference and Lippsian motor mimicry ("I involuntarily imitate your frown, feel sad, and project sadness onto you"), Scheler shows expressive phenomena manifest unified expressive wholes directly in perception.',
    teachingTakeaway:
      'Infants smile back at faces long before owning mirrors or running analogical syllogisms—proving direct expressive perception.',
    distractorAnalysis: {
      1: {
        trapName: 'Anatomical Irrelevance',
        whyTempting: 'None.',
        refutation: 'Unrelated to philosophical inference critiques.',
      },
      2: {
        trapName: 'Logical Restriction Error',
        whyTempting: 'None.',
        refutation: 'Scheler attacks the *phenomenological plausibility* of analogical inference, not geometric analogy.',
      },
      3: {
        trapName: 'Skeptical Inversion',
        whyTempting: 'Critiquing analogy sounds skeptical.',
        refutation: 'Scheler rejects analogical inference specifically because our perceptual access to others is *far more direct*, not weaker.',
      },
    },
  },
  {
    id: 'phen-q129',
    number: 129,
    tier: 'Advanced',
    subfield: SF.intersubjectivitySocial,
    topic: 'Alfred Schutz: Multiple Realities & Shock',
    sourceAnchor: 'Alfred Schutz, "On Multiple Realities" (1945), Collected Papers I',
    stem: 'Adapting William James’s "sub-universes," how does Alfred Schutz structure *multiple realities* ("finite provinces of meaning") such as dreaming, theatrical immersion, theoretical science, and the everyday working world?',
    options: [
      'Each province possesses its own distinct cognitive style and *epoché*, while the pragmatic everyday working world forms the *paramount reality*—and shifting between provinces (like waking from sleep or leaving a gripping theater play) requires an experiential *shock*',
      'Dreaming and scientific physics operate identically with zero transition shock',
      'Schutz argues each finite province occupies an actual separate spatial planet',
      'Theoretical science replaces the everyday working world permanently as paramount reality',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike Husserl’s single epoché suspending the natural attitude, Schutz describes everyday practical life as enacting its *own* "epoché of the natural attitude" (suspending doubt that things could be otherwise)—requiring a jolt of *shock* to leap into play, fiction, or pure theory.',
    teachingTakeaway:
      'Every world (dreams, theater, science) has its own rules, anchored by everyday working life as *paramount reality*.',
    distractorAnalysis: {
      1: {
        trapName: 'Homogeneity Error',
        whyTempting: 'All occur inside one conscious life.',
        refutation: 'Schutz argues jumping from one province’s tension-of-consciousness to another always demands a noticeable *leap/shock*.',
      },
      2: {
        trapName: 'Cosmological Literalism',
        whyTempting: '"Multiple realities" evokes multiverse physics.',
        refutation: 'Schutzian realities are phenomenological provinces of *meaning-attentiveness*, not physical parallel universes.',
      },
      3: {
        trapName: 'Scientistic Hierarchy Error',
        whyTempting: 'Science is prestigious.',
        refutation: 'Schutz strictly designates the shared pragmatic working world (*Wirkwelt*) as *paramount reality*, grounding theoretical contemplation.',
      },
    },
  },
  {
    id: 'phen-q130',
    number: 130,
    tier: 'Advanced',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Rede (Discourse), Listening & Keeping Silent',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §34',
    stem: 'In §34 of *Being and Time*, why does Heidegger argue that *keeping silent* (*Schweigen*) can communicate far more primordially than endless talking?',
    options: [
      'Because *Rede* (discourse) is the existential articulation of intelligibility underlying spoken words—so someone who actually grasps what is at issue can disclose genuine understanding through lucid silence, whereas chatter (*Gerede*) hides nothingness behind noise',
      'Because Heidegger denies spoken language has any communicative function',
      'Because silence proves human beings cannot understand each other',
      'Because §34 enforces strict monastic vows of permanent muteness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Distinguishing *Rede* (existential articulation of significance) from outward vocalized *Sprache* (language), Heidegger notes only someone who already has something genuine to say can *keep silent* authentically—while noisy chatter talks past the phenomenon.',
    teachingTakeaway:
      'Only someone grounded in meaning can truly *keep silent* (§34); empty babble never achieves silence.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Language Caricature',
        whyTempting: 'Critiquing *Gerede* and praising silence.',
        refutation: 'Heidegger celebrates language famously ("the house of Being" later) and analyzes spoken assertion seriously in §§33–34.',
      },
      2: {
        trapName: 'Solipsistic Misreading',
        whyTempting: 'Silence looks solitary.',
        refutation: 'Heidegger treats shared attentive silence inside *Mitsein* as an intense communicative disclosedness.',
      },
      3: {
        trapName: 'Ascetic Literalism',
        whyTempting: 'None.',
        refutation: 'Heidegger analyzes existential modes of speaking, hearing, and silence inside everyday shared life.',
      },
    },
  },
  {
    id: 'phen-q131',
    number: 131,
    tier: 'Advanced',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: "What Is Metaphysics?" & Carnap’s Logical Critique',
    sourceAnchor: 'Martin Heidegger, "What Is Metaphysics?" (1929); Rudolf Carnap (1932)',
    stem: 'In his 1929 lecture *"What Is Metaphysics?"*, what phenomenon does Heidegger claim reveals "the Nothing" (*das Nichts*) prior to formal logical negation—triggering Rudolf Carnap’s famous 1932 attack on "The Nothing nothings"?',
    options: [
      'Profound existential *Angst* and deep boredom, where entities as a whole slip away into indifference—exposing the ontological clearing of *no-thing* (not an entity) against which beings stand out as beings rather than nothing at all',
      'Empty vacuum chambers constructed by physicists in Berlin',
      'Reifying the grammatical negative particle "not" into an invisible physical monster',
      'Mathematical division by zero inside calculus textbooks',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Carnap ridiculed *"Das Nichts selbst nichtet"* as broken pseudo-syntax turning the quantifier "nothing" into a noun, Heidegger was naming the *nihilating* withdrawal of everyday beings in Angst—disclosing the ontological horizon enabling *not* and beings alike.',
    teachingTakeaway:
      'Heidegger’s "Nothing" isn’t a spooky zero-noun (*Carnap’s misreading*)—it’s the uncanny absence of all *things* exposing Being’s clearing.',
    distractorAnalysis: {
      1: {
        trapName: 'Physical Vacuum Trap',
        whyTempting: '"Nothing" suggests empty space.',
        refutation: 'Heidegger explicitly clarifies physical empty space still belongs among ontic arrangements inside the world.',
      },
      2: {
        trapName: 'Carnap’s Strawman',
        whyTempting: 'Carnap’s 1932 paper *Elimination of Metaphysics* made that exact charge famous!',
        refutation: 'Heidegger explicitly denied turning "nothing" into a weird shadowy object—insisting *das Nichts* reveals itself precisely by *slipping away* from all entities.',
      },
      3: {
        trapName: 'Arithmetic Distractor',
        whyTempting: 'None.',
        refutation: 'Heidegger explicitly contrasts mathematical/logical negation with ontological *das Nichts*.',
      },
    },
  },
  {
    id: 'phen-q132',
    number: 132,
    tier: 'Advanced',
    subfield: SF.existentialEmbodied,
    topic: 'Sartre: The Champion of Sincerity Paradox',
    sourceAnchor: 'Jean-Paul Sartre, Being and Nothingness (1943), Part I, Ch. 2',
    stem: 'Why does Sartre argue in *Being and Nothingness* that his "Champion of Sincerity" (who pressures a friend into confessing "Yes, I *am* a coward/homosexual by nature") ironically demands *bad faith*?',
    options: [
      'Because demanding a free human consciousness confess "I *am* X" permanently—as if a person were a solid *en-soi* table—forces them to treat a fluid past pattern as an unchangeable deterministic essence, erasing their transcendence',
      'Because Sartre believes lying blatantly to friends is always morally superior to honesty',
      'Because human beings lack any past behavioral habits whatsoever',
      'Because the Champion of Sincerity refuses to speak aloud',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sartre exposes sincerity’s hidden paradox: the sincere demand *"Be what you are!"* paradoxically demands treating *pour-soi* (which *is* what it is not and *is not* what it is) like an inert *en-soi* stone—using truth-telling itself as a trick of bad faith.',
    teachingTakeaway:
      'Saying "I *am* a coward" like a rock freezes *pour-soi* into *en-soi*; honest agency admits past acts while projecting freely beyond them.',
    distractorAnalysis: {
      1: {
        trapName: 'Cynical Inversion',
        whyTempting: 'Critiquing sincerity looks like defending deceit.',
        refutation: 'Sartre champions *authenticity* (taking full lucid responsibility for both past actions and future freedom), never glib dishonesty.',
      },
      2: {
        trapName: 'Amnesia Error',
        whyTempting: 'Transcendence outruns the past.',
        refutation: 'Sartre insists the friend *must* own up truthfully to every past deed (*facticity*) without reifying it into immutable destiny.',
      },
      3: {
        trapName: 'Mute Confusion',
        whyTempting: 'None.',
        refutation: 'The Champion of Sincerity relentlessly interrogates the friend verbally.',
      },
    },
  },
  {
    id: 'phen-q133',
    number: 133,
    tier: 'Advanced',
    subfield: SF.existentialEmbodied,
    topic: 'Simone de Beauvoir: Serious Man & Sub-Man',
    sourceAnchor: 'Simone de Beauvoir, The Ethics of Ambiguity (1947), Part II',
    stem: 'Within Simone de Beauvoir’s typology of existential failures in *The Ethics of Ambiguity*, how does the "serious man" (*l’homme sérieux*) flee human ambiguity differently from the nihilist?',
    options: [
      'The serious man subordinates his own freedom to allegedly absolute, ready-made external idols (Money, State, Dogma) pretending values exist pre-packaged without human choice, whereas the nihilist rejects all value altogether when those external idols shatter',
      'The serious man celebrates joyful artistic play, while the nihilist worships state laws',
      'Both phrases mean identical stoic indifference toward death',
      'The serious man practices genuine moral liberation by obeying dictators uncritically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Beauvoir charts an existential ladder of flight: the *sub-man* shrinks from choosing at all; the *serious man* (most common and dangerous!) hides behind rigid unquestionable Causes; the *nihilist* reacts to disillusionment by turning into pure destructive negation.',
    teachingTakeaway:
      'Beauvoir’s *serious man* hides freedom inside pre-made idols ("I’m just serving the Cause"); the *nihilist* turns disappointment into blank negation.',
    distractorAnalysis: {
      1: {
        trapName: 'Role Swap',
        whyTempting: 'Unfamiliar French typology.',
        refutation: 'The serious man worships rigid idols with zero ironic playfulness; the nihilist despises all existing idols.',
      },
      2: {
        trapName: 'Synonym Collapse',
        whyTempting: 'Both are flawed stages in Part II.',
        refutation: 'Beauvoir traces *distinct* sequential psychological transformations from sub-man -> serious man -> nihilist -> adventurer -> passionate man.',
      },
      3: {
        trapName: 'Authoritarian Error',
        whyTempting: 'The serious man looks disciplined and loyal.',
        refutation: 'Beauvoir specifically condemns the serious man’s blind idol-worship as the fertile soil of tyranny and fanaticism.',
      },
    },
  },
  {
    id: 'phen-q134',
    number: 134,
    tier: 'Advanced',
    subfield: SF.existentialEmbodied,
    topic: 'Merleau-Ponty: The Structure of Behavior — Three Orders',
    sourceAnchor: 'Maurice Merleau-Ponty, The Structure of Behavior (1942), Ch. 3',
    stem: 'In his first major work *The Structure of Behavior* (1942), how does Merleau-Ponty refute Pavlovian reflex-arc behaviorism via the *physical*, *vital*, and *human* orders of structure?',
    options: [
      'By demonstrating that even basic animal reflexes operate within meaningful gestalt *vital* norms rather than isolated mechanical wires—and that each higher dialectical order (vital over physical, human symbolic over vital) reorganizes lower bodily processes without adding a ghostly Cartesian soul',
      'By arguing biological animals act strictly as blind clockwork springs with zero perception',
      'By reviving Descartes’s immaterial pineal gland to direct bodily habits',
      'By agreeing with Watson and Pavlov that consciousness is merely subvocal larynx twitches',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before *Phenomenology of Perception*, Merleau-Ponty undermined mechanistic behaviorism from *inside* neurobiology (Goldstein, Pavlov, Köhler): organic behavior responds to holistic *meaning-configurations* (*Gestalten*), culminating in human symbolic freedom.',
    teachingTakeaway:
      'Even an animal’s reflex obeys living holistic *vital meaning*—not blind Pavlovian push-buttons.',
    distractorAnalysis: {
      1: {
        trapName: 'Mechanistic Inversion',
        whyTempting: 'He critiques behaviorism using physiology.',
        refutation: 'Merleau-Ponty shows even dung beetles and monkeys dynamically reorganize limbs after injury, refuting blind reflex-arcs.',
      },
      2: {
        trapName: 'Cartesian Regression',
        whyTempting: 'Rejecting mechanism often tempts dualism.',
        refutation: 'Merleau-Ponty rejects both *materialist mechanism* and *mentalist vitalism* in favor of dialectical *form/structure* (*Gestalt*).',
      },
      3: {
        trapName: 'Behaviorist Capitulation',
        whyTempting: 'Book title contains *Behavior*.',
        refutation: 'Merleau-Ponty reclaims *comportement* (behavior) precisely as lived meaningful openness rather than Watsonian muscle-twitches.',
      },
    },
  },
  {
    id: 'phen-q135',
    number: 135,
    tier: 'Advanced',
    subfield: SF.alterityHermeneutics,
    topic: 'Levinas: The Il y a (There Is) vs. Heidegger’s Es Gibt',
    sourceAnchor: 'Emmanuel Levinas, Existence and Existents (1947) & Time and the Other (1947)',
    stem: 'How does Emmanuel Levinas’s nocturnal concept of the *il y a* ("there is") sharply invert Martin Heidegger’s benign *es gibt* ("it gives" Being)?',
    options: [
      'Where Heidegger celebrates *es gibt* as generous luminous clearing, Levinas describes the *il y a* as the terrifying, oppressive insomnia of anonymous impersonal being—sheer rustling existence stripped of light, world, or personal ego',
      'Both thinkers use the phrases synonymously to celebrate joyful summer sunshine',
      'Levinas’s *il y a* refers exclusively to mathematical set-theory existence quantifiers',
      'Levinas claims the *il y a* is pure absolute nothingness lacking any felt presence',
    ],
    correctIndex: 0,
    correctExplanation:
      'Like a child lying awake in a dark room hearing suffocating silence roar ("even if nothing exists, *there is* this inescapable weight of impersonal being"), the *il y a* exposes why escaping solitary anonymity requires hypostasis and ultimately the Other’s ethical interruption.',
    teachingTakeaway:
      'Heidegger’s *es gibt* smiles with luminous gift; Levinas’s *il y a* oppresses like sleepless anonymous darkness.',
    distractorAnalysis: {
      1: {
        trapName: 'False Equivalence',
        whyTempting: 'French *il y a* literally translates German *es gibt* ("there is").',
        refutation: 'Levinas deliberately twists Heidegger’s generous phrase into nocturnal horror to oppose Heidegger’s rosy ontology of Being.',
      },
      2: {
        trapName: 'Logic Quantifier Trap',
        whyTempting: '"There is" names the existential quantifier ∃x.',
        refutation: 'Levinas analyzes felt insomnia and horror before conceptual quantifiers.',
      },
      3: {
        trapName: 'Void Confusion',
        whyTempting: 'Dark emptiness feels like nothingness.',
        refutation: 'Levinas emphasizes the *il y a* is terrifyingly *full* of inescapable anonymous presence—you can’t even find the relief of pure zero.',
      },
    },
  },
  {
    id: 'phen-q136',
    number: 136,
    tier: 'Advanced',
    subfield: SF.neurophenomenologyMind,
    topic: 'Havi Carel: Bodily Doubt & Epistemic Injustice in Illness',
    sourceAnchor: 'Havi Carel, Phenomenology of Illness (2016), Ch. 4 & 8',
    stem: 'In Havi Carel’s *Phenomenology of Illness*, what transforms a chronic respiratory or neurological diagnosis into an existential rupture she calls *bodily doubt*?',
    options: [
      'The sudden breakdown of our normally silent, taken-for-granted *bodily certainty*—exposing fragility, unreliability, and loss of *I can* across everyday spaces while physicians’ purely *Körper*-focused gaze often inflicts *epistemic injustice* on patients’ lived testimony',
      'Patients hallucinating they have turned physically invisible',
      'Healthy athletes forgetting how to run marathons due to laziness',
      'Refusing all modern medicine in favor of purely philosophical lectures',
    ],
    correctIndex: 0,
    correctExplanation:
      'Uniting Heidegger’s tool-breakdown, Merleau-Ponty’s *I can*, and Miranda Fricker’s *epistemic injustice*, Carel shows illness acts like a philosophical epoché forced upon the flesh—revealing both bodily contingency and how clinical reductionism silences patient phenomenology.',
    teachingTakeaway:
      'Severe illness performs an involuntary epoché inside the body—turning effortless *bodily certainty* into uncanny *bodily doubt*.',
    distractorAnalysis: {
      1: {
        trapName: 'Hallucination Fabrication',
        whyTempting: 'Doubt sounds perceptual.',
        refutation: 'Bodily doubt is hyper-realistic awareness of real physical breathlessness, fatigue, and lost affordances.',
      },
      2: {
        trapName: 'Moralizing Reduction',
        whyTempting: 'None.',
        refutation: 'Carel focuses specifically on involuntary severe somatic illness.',
      },
      3: {
        trapName: 'Anti-Medical Strawman',
        whyTempting: 'Critiquing *Körper*-only medicine.',
        refutation: 'Carel works closely with medical clinicians to *humanize* and improve clinical practice using phenomenological toolkits.',
      },
    },
  },
  {
    id: 'phen-q137',
    number: 137,
    tier: 'Advanced',
    subfield: SF.neurophenomenologyMind,
    topic: 'Thomas Fuchs: Depression as Corporealization & Desynchronization',
    sourceAnchor: 'Thomas Fuchs, "Corporealized and Disembodied Minds" (2005) & Ecology of the Brain (2018)',
    stem: 'How does psychiatrist-phenomenologist Thomas Fuchs characterize the lived body and temporality in severe melancholic depression compared to healthy intercorporeal resonance?',
    options: [
      'As *corporealization* (the normally transparent *Leib* turns into a heavy, leaden obstacle like a dead *Körper*) paired with *interpersonal desynchronization*—falling behind shared social rhythm into frozen guilt over an unchangeable past',
      'As hyper-accelerated weightless euphoria accelerating faster than social time',
      'As pure loss of long-term factual arithmetic memory without bodily heaviness',
      'As effortless transparent mastery of workshop tools',
    ],
    correctIndex: 0,
    correctExplanation:
      'Applying Merleau-Ponty and Husserlian time-consciousness clinically, Fuchs shows depression isn’t merely "sad chemical mood inside a brain": the lived body loses fluid openness (*corporealization*), severing emotional bodily resonance and locking lived time behind shared communal tempo.',
    teachingTakeaway:
      'Depression locks the fluid lived body (*Leib*) into heavy stone (*Körper*) while knocking personal time out of sync with the world.',
    distractorAnalysis: {
      1: {
        trapName: 'Manic Reversal',
        whyTempting: 'Psychiatric mood disorders include bipolar mania.',
        refutation: 'Accelerated weightless euphoria characterizes *mania*, whereas *melancholic depression* exhibits leaden heaviness and deceleration.',
      },
      2: {
        trapName: 'Cognitive-Only Reduction',
        whyTempting: 'Depression affects memory.',
        refutation: 'Fuchs’s entire breakthrough highlights the *bodily* and *temporal-intercorporeal* core missed by purely cognitive models.',
      },
      3: {
        trapName: 'Healthy Coping Trap',
        whyTempting: 'Describes Heideggerian *Zuhandenheit*.',
        refutation: 'Severe depression explicitly disrupts transparent tool-engagement.',
      },
    },
  },
  {
    id: 'phen-q138',
    number: 138,
    tier: 'Expert',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Husserl: Ideal Species vs. Psychological Nominalism (LU II)',
    sourceAnchor: 'Husserl, Logical Investigations, Investigation II (1901)',
    stem: 'In the Second Logical Investigation, how does Husserl refute John Stuart Mill’s and George Berkeley’s "attention theories of abstraction" regarding general terms like *Red* or *Triangle*?',
    options: [
      'By proving that selectively focusing attention solely on one individual red patch’s color still yields only *this concrete individual red moment*—whereas grasping the universal *Redness* requires a distinct new kind of intentional act ("ideation") targeting an identical ideal species',
      'By conceding Berkeley is right that universal species are impossible grammatical fictions',
      'By claiming universal concepts exist physically in brain ventricles',
      'By identifying *Redness* with the statistical average of all paintings in London',
    ],
    correctIndex: 0,
    correctExplanation:
      'Locke and Berkeley argued we get "triangle in general" either by an impossible "all-and-none" composite image or by attending selectively to three sides while ignoring length. Husserl shows attending selectively to *this* concrete triangle’s three-sidedness still gives an *individual instance*, never the universal *Eidos* without a shift in intentional act.',
    teachingTakeaway:
      'Zooming in on *this* red dot’s hue still gives a particular trait—grasping *Redness itself* needs a distinct act of *ideation*.',
    distractorAnalysis: {
      1: {
        trapName: 'Nominalist Surrender',
        whyTempting: 'Berkeley’s critique of Locke is famous.',
        refutation: 'Husserl attacks both Locke’s contradictory general image *and* Berkeley/Hume’s nominalist substitute.',
      },
      2: {
        trapName: 'Materialist Fabrication',
        whyTempting: 'None.',
        refutation: 'Ideal species are non-spatial, non-temporal intentional unities.',
      },
      3: {
        trapName: 'Statistical Inductive Error',
        whyTempting: 'Empirical generalization sums samples.',
        refutation: 'Husserl proves you can intuit the universal species *Redness* straight out of *one* single imagined patch.',
      },
    },
  },
  {
    id: 'phen-q139',
    number: 139,
    tier: 'Expert',
    subfield: SF.brentanoEarlyHusserl,
    topic: 'Husserlian Mereology & Contemporary Ontological Dependence',
    sourceAnchor: 'Husserl, LU III (1901); Barry Smith & Peter Simons, "Parts and Moments" (1982)',
    stem: 'Why do contemporary analytic metaphysicians like Barry Smith, Peter Simons, and Kit Fine recognize Husserl’s Third Logical Investigation as a foundational precursor to modern *formal mereology* and *ontological dependence*?',
    options: [
      'Because Husserl formalized non-extensional *foundation* (*Fundierung*) relations defining rigid and generic existential dependence among non-independent moments—anticipating modal/fine-grained dependence beyond flat classical set-membership or atomistic sums',
      'Because Husserl denied the existence of wholes altogether in favor of extreme mereological nihilism',
      'Because Husserl copied Zermelo–Fraenkel set theory verbatim in 1901',
      'Because Investigation III rejected all formal logical definitions as nonsensical',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before Leśniewski and Goodman formalized classical extensional mereology, Husserl’s LU III §§14–21 distinguished one-sided vs. reciprocal *Fundierung* and direct vs. mediate dependence—creating exact structural tools later revived in analytic grounding and dependence metaphysics.',
    teachingTakeaway:
      'Husserl’s 1901 *Fundierung* axioms pioneered formal ontological dependence decades before contemporary analytic grounding debates.',
    distractorAnalysis: {
      1: {
        trapName: 'Nihilist Inversion',
        whyTempting: 'Mereological nihilism debates wholes.',
        refutation: 'Husserl explicitly treats structured *pregnant wholes* unified by foundation laws as fundamental realities.',
      },
      2: {
        trapName: 'Chronological Fabrication',
        whyTempting: 'Husserl knew Cantor and Zermelo closely in Halle/Göttingen.',
        refutation: 'Zermelo’s axiomatic set theory appeared in 1908, *after* LU III (1901), and set theory treats sets extensionally unlike Husserl’s intensional dependence.',
      },
      3: {
        trapName: 'Anti-Formalist Myth',
        whyTempting: 'Phenomenology opposes empty formalism.',
        refutation: 'Investigation III is explicitly *formal* ontology setting forth rigorous axioms and theorems of part-whole necessity.',
      },
    },
  },
  {
    id: 'phen-q140',
    number: 140,
    tier: 'Expert',
    subfield: SF.transcendentalEidetic,
    topic: 'Sartre’s Ontological Proof vs. Husserl’s Ideas I §49',
    sourceAnchor: 'Jean-Paul Sartre, Being and Nothingness (1943), Intro §V',
    stem: 'How does Sartre’s "Ontological Proof" in the Introduction (§V) to *Being and Nothingness* deploy Husserlian intentionality specifically to *overthrow* Husserlian transcendental idealism?',
    options: [
      'Arguing that since consciousness *is* nothing other than revealing directedness toward something it is *not*, consciousness requires a transphenomenal, non-conscious *being-in-itself* (*en-soi*) existing independently—so consciousness cannot swallow worldly being into subjective constitution',
      'Adapting Anselm’s medieval proof of an omnipotent Creator God inside consciousness',
      'Declaring consciousness exists completely self-enclosed without needing external objects',
      'Arguing intentionality proves all tables and rocks are secretly alive and conscious',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sartre turns Husserl’s own core principle ("all consciousness is consciousness of something") against *Ideas I* §49: if consciousness has zero inner contents (*hyle* rejected!) and exists purely by revealing transcendent *being*, then transcendent *being-in-itself* must outstrip consciousness constitutively.',
    teachingTakeaway:
      'Sartre’s "Ontological Proof": pure outward-aiming consciousness with zero inner furniture *proves* an independent real world outside it.',
    distractorAnalysis: {
      1: {
        trapName: 'Anselmian Pun Trap',
        whyTempting: '"Ontological Proof" famously names Anselm’s and Descartes’s God proofs.',
        refutation: 'Sartre explicitly borrows the label *ironically* to prove atheistic *being-in-itself* from intentionality’s very structure.',
      },
      2: {
        trapName: 'Idealistic Opposite',
        whyTempting: 'Ideas I §49 explored world-independent consciousness.',
        refutation: 'Sartre’s proof proves the exact *impossibility* of objectless consciousness.',
      },
      3: {
        trapName: 'Panpsychist Error',
        whyTempting: 'None.',
        refutation: 'Sartre stresses *en-soi* is strictly brute, non-conscious fullness.',
      },
    },
  },
  {
    id: 'phen-q141',
    number: 141,
    tier: 'Expert',
    subfield: SF.timePassiveLifeworld,
    topic: 'Anthony Steinbock: Generative Heimwelt vs. Fremdwelt',
    sourceAnchor: 'Anthony Steinbock, Home and Beyond: Generative Phenomenology after Husserl (1995)',
    stem: 'In Anthony Steinbock’s reconstruction of Husserl’s *generative phenomenology* (Hua XV), how do *Heimwelt* (homeworld) and *Fremdwelt* (alienworld) stand in constitutive relation?',
    options: [
      'Neither exists prior to the other—a familiar *homeworld*’s shared cultural normalities only become co-constituted *as* "ours" through liminal encounter, appropriation, and transgression with an *alienworld* across generations',
      'The *Heimwelt* constitutes itself completely in timeless isolation before encountering any *Fremdwelt*',
      'Husserl argues *Fremdwelt* cultures lack all rational structures and must be erased',
      'Both terms denote geometric coordinates inside solar-system astronomy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike static or genetic analysis anchored in one ego, *generative phenomenology* examines how birth, death, tradition, and border-encounters co-constitute *home* and *alien* asymmetrically yet reciprocally—preventing phenomenology from assuming one culture’s norms are timeless universals.',
    teachingTakeaway:
      'Home (*Heimwelt*) doesn’t exist first in a vacuum; encountering the alien (*Fremdwelt*) is what reveals "our home" as a historical horizon.',
    distractorAnalysis: {
      1: {
        trapName: 'One-Way Egology Trap',
        whyTempting: '5th Meditation began from a solitary "sphere of ownness."',
        refutation: 'Steinbock specifically highlights how Husserl’s *generative* Hua XV manuscripts move *beyond* Cartesian ownness-first primacy.',
      },
      2: {
        trapName: 'Eurocentric Caricature',
        whyTempting: 'Husserl’s *Crisis* famously focuses on "European humanity."',
        refutation: 'Generative analysis stresses *liminal co-constitution*—homeworld needs alienworld encounters precisely to uncover its own limits.',
      },
      3: {
        trapName: 'Astronomical Literalism',
        whyTempting: 'German *Welt* means world.',
        refutation: 'Both are cultural-generational lifeworld concepts.',
      },
    },
  },
  {
    id: 'phen-q142',
    number: 142,
    tier: 'Expert',
    subfield: SF.timePassiveLifeworld,
    topic: 'Husserl: Bernau Manuscripts on Time-Consciousness',
    sourceAnchor: 'Husserl, Die Bernauer Manuskripte über das Zeitbewusstsein (1917–18 / Hua XXXIII)',
    stem: 'How did Husserl’s 1917–1918 *Bernau Manuscripts* significantly revise his earlier 1905–1910 account of internal time-consciousness (published by Heidegger in 1928)?',
    options: [
      'By moving away from treating the primal impression as an isolated raw source-point and showing the living present arises dynamically from the *intertwining of retentional and protentional horizons* themselves, alongside deeper genetic analysis of *Urprozess* (primal streaming)',
      'By abandoning retention and protention entirely in favor of Brentano’s phantasy theory',
      'By arguing time-consciousness exists solely in inanimate clocks',
      'By declaring *Logical Investigations* V completely false regarding intentionality',
    ],
    correctIndex: 0,
    correctExplanation:
      'Where the 1905 lectures prioritized the *Urimpression* feeding a one-way sinking tail of retention, the Bernau manuscripts elevate *protention* to equal foundational standing—conceiving the living present as an interwoven bidirectional process (*Urprozess*).',
    teachingTakeaway:
      'Bernau 1917–18 upgrades time-consciousness from a passive one-way sinking comet-tail into a symmetric *retentional-protentional weave*.',
    distractorAnalysis: {
      1: {
        trapName: 'Brentanian Regression',
        whyTempting: 'Husserl continuously revisited Brentano.',
        refutation: 'Husserl never reverted to Brentano’s phantasy-modification theory.',
      },
      2: {
        trapName: 'Mechanical Clock Error',
        whyTempting: 'None.',
        refutation: 'Objective clock-time remains constituted *inside* inner temporal streaming.',
      },
      3: {
        trapName: 'Doctrinal Erasure',
        whyTempting: 'Early and middle Husserl evolved significantly.',
        refutation: 'Bernau deepens temporal intentionality rather than discarding intentionality.',
      },
    },
  },
  {
    id: 'phen-q143',
    number: 143,
    tier: 'Expert',
    subfield: SF.intersubjectivitySocial,
    topic: 'Zahavi’s Defense of Husserlian Intersubjectivity',
    sourceAnchor: 'Dan Zahavi, Husserl and Transcendental Intersubjectivity (2001) & Husserl’s Phenomenology (2003)',
    stem: 'Drawing on Husserl’s massive *Intersubjectivity* volumes (Hua XIII–XV), how does Dan Zahavi refute the textbook charge (pressed by Heidegger, Sartre, and Habermas) that Husserl remained trapped inside Cartesian solipsism?',
    options: [
      'By proving *Cartesian Meditations* V’s "sphere of ownness" is strictly a localized thought-experimental abstraction—whereas across Hua XIII–XV Husserl explicitly argues "transcendental subjectivity IS transcendental intersubjectivity," noting even perceiving the unseen rear side of a coffee cup already presupposes *open intersubjectivity*',
      'By conceding Husserl never addressed empathy or sociality until 1954',
      'By claiming Husserl secretly wrote *Being and Time* under Heidegger’s name',
      'By arguing solipsism is completely true and desirable in phenomenology',
    ],
    correctIndex: 0,
    correctExplanation:
      'Zahavi reveals a major blind spot of 20th-century critiques based solely on the published *Cartesian Meditations*: Husserl argues that the very horizons making any spatial thing "simultaneously visible from another angle right now" co-intend *other possible perceivers* (*open intersubjectivity*) constitutively.',
    teachingTakeaway:
      'Seeing the hidden back of a cube *right now* presupposes another possible viewer standing over there—intersubjectivity lies inside ordinary perception itself.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Error',
        whyTempting: 'Hua XIII–XV remained largely unpublished until 1973.',
        refutation: 'Husserl began systematic lectures on empathy and intersubjectivity as early as 1905–1910.',
      },
      2: {
        trapName: 'Authorship Fabrication',
        whyTempting: 'Heidegger dedicated *Being and Time* to Husserl.',
        refutation: 'Completely false.',
      },
      3: {
        trapName: 'Solipsistic Endorsement',
        whyTempting: 'None.',
        refutation: 'Zahavi champions transcendental intersubjectivity specifically against solipsism.',
      },
    },
  },
  {
    id: 'phen-q144',
    number: 144,
    tier: 'Expert',
    subfield: SF.heideggerOntology,
    topic: 'Heidegger: Historicity, Heritage, Fate & Destiny (§§72–77)',
    sourceAnchor: 'Martin Heidegger, Being and Time (1927), §§72–77',
    stem: 'In Division II Ch. 5 of *Being and Time* (§74), how do *heritage* (*Erbe*), *fate* (*Schicksal*), and *destiny* (*Geschick*) unify individual authenticity with collective historicality (*Geschichtlichkeit*)?',
    options: [
      'Resoluteness never invents possibilities out of thin air; it retrieves shared historical possibilities from its inherited *heritage* (*Erbe*)—which constitutes an individual’s resolutely chosen *fate* (*Schicksal*) within a community’s shared historical *destiny* (*Geschick*)',
      'Heidegger defines *destiny* as blind fatalistic astrophysics governed by astrology charts',
      'Authenticity demands erasing all memory of past history and inventing private nonsense languages',
      'Historicity applies solely to ancient dead kings and never to living Dasein',
    ],
    correctIndex: 0,
    correctExplanation:
      'Against caricatures of Division II as ahistorical individualism, §74 anchors anticipatory resoluteness directly inside *thrown heritage*: authentic *Wiederholung* (retrieval/repetition) hands over inherited possibilities critically toward the future inside *Mitsein*.',
    teachingTakeaway:
      'Authenticity doesn’t escape history—it creatively *retrieves* inherited possibilities (*Erbe*) into living *fate* and communal *destiny*.',
    distractorAnalysis: {
      1: {
        trapName: 'Fatalist Misreading',
        whyTempting: 'English "fate" and "destiny" imply passive predestination.',
        refutation: 'Heidegger explicitly defines *Schicksal* as active *resolute self-handing-down* of finite chosen possibilities, the opposite of passive fatalism.',
      },
      2: {
        trapName: 'Ahistorical Voluntarism',
        whyTempting: 'Individualized *Angst* strips away *das Man* chatter.',
        refutation: 'Dasein can *only* draw concrete existential possibilities from its historical heritage (§74).',
      },
      3: {
        trapName: 'Antiquarian Error',
        whyTempting: '"History" sounds past-oriented.',
        refutation: 'Heidegger proves historicality is grounded fundamentally in Dasein’s future-driven temporality.',
      },
    },
  },
  {
    id: 'phen-q145',
    number: 145,
    tier: 'Expert',
    subfield: SF.heideggerOntology,
    topic: 'Later Heidegger: Gestell, Bestand & Gelassenheit',
    sourceAnchor: 'Martin Heidegger, The Question Concerning Technology (1954) & Memorial Address (1959)',
    stem: 'In Heidegger’s later turn (*Kehre*) analyzing modern technology, how do *Gestell* (Enframing), *Bestand* (standing-reserve), and *Gelassenheit* (releasement) interlock?',
    options: [
      '*Gestell* is the technological mode of revealing that challenges everything—rivers, forests, and humans—to show up solely as quantifiable *standing-reserve* (*Bestand*) awaiting optimization; *Gelassenheit* cultivates meditative openness ("saying yes and no" to devices) free from total calculative mastery',
      '*Gestell* means physical wooden scaffolding on houses, while *Gelassenheit* means destroying all electricity',
      'Heidegger argues technology is merely a neutral screwdriver whose ethical essence depends strictly on human goodwill',
      'Both *Gestell* and *Bestand* celebrate reducing human beings to interchangeable data-resources',
    ],
    correctIndex: 0,
    correctExplanation:
      'Heidegger explicitly declares "the essence of technology is nothing technological": *Gestell* is a way of *aletheia* (revealing) that crowds out poetic *poiesis*. *Gelassenheit* releases us from treating technology either with blind worship or futile Luddite hatred.',
    teachingTakeaway:
      '*Gestell* turns nature and humans into on-call resources (*Bestand*); *Gelassenheit* lets us use tools without bowing to calculative obsession.',
    distractorAnalysis: {
      1: {
        trapName: 'Luddite Literalism',
        whyTempting: 'Critiquing *Gestell* sounds anti-device.',
        refutation: 'In *Memorial Address* (1959), Heidegger explicitly instructs: *"We can affirm the unavoidable use of technical devices, and also deny them the right to dominate us."* ',
      },
      2: {
        trapName: 'Instrumentalist Trap',
        whyTempting: 'Common sense treats tech as neutral tools.',
        refutation: 'Heidegger opens *Question Concerning Technology* specifically by refuting the "instrumental and anthropological definition" as superficial.',
      },
      3: {
        trapName: 'Approval Inversion',
        whyTempting: 'Heidegger acknowledges *Gestell*’s power.',
        refutation: 'Heidegger diagnoses *Gestell* as the supreme existential *danger* (*die Gefahr*) hiding deeper modes of truth.',
      },
    },
  },
  {
    id: 'phen-q146',
    number: 146,
    tier: 'Expert',
    subfield: SF.existentialEmbodied,
    topic: 'Merleau-Ponty: Écart (Divergence) in Touch-Touched Reversibility',
    sourceAnchor: 'Merleau-Ponty, The Visible and the Invisible (1964), Ch. 4 ("The Intertwining—The Chiasm")',
    stem: 'In *The Visible and the Invisible*, why is *écart* (slight divergence / dehiscence / non-coincidence) structurally indispensable inside Merleau-Ponty’s ontology of the *Flesh* (*la chair*) when my right hand touches my left hand?',
    options: [
      'Because reversibility between touching and being-touched is always *imminent and never completely realized*: the moment my left hand tries to feel itself actively touching, it loses its feel *as touched object*—and that productive gap (*écart*) opens perceptual depth rather than collapsing subject and object into dead homogeneous identity',
      'Because *écart* proves human left hands and right hands occupy totally unrelated Cartesian universes',
      'Because *écart* means perceptual illusions happen strictly in geometric mirrors',
      'Because Merleau-Ponty decided total telepathic fusion between touching and touched is achieved effortlessly',
    ],
    correctIndex: 0,
    correctExplanation:
      'Had touching and touched coincided totally without *écart*, conscious perception would disappear into undifferentiated flat identity. That tiny slippage—reversibility "always imminent and never realized in fact"—is the very hinge generating sensibility, world-depth, and difference.',
    teachingTakeaway:
      '*Écart* is the tiny hinge-gap keeping touching and touched reversible without melting them into zero-difference.',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Regression',
        whyTempting: 'Stressing non-coincidence sounds divisive.',
        refutation: '*Écart* occurs *within one common Flesh* (*la chair*), uniting hands inside one shared sensible fabric rather than Cartesian dual substances.',
      },
      2: {
        trapName: 'Optical Restriction Error',
        whyTempting: 'None.',
        refutation: 'Merleau-Ponty introduces *écart* centrally via bodily double-touch and intersensory chiasm.',
      },
      3: {
        trapName: 'Total-Coincidence Fallacy',
        whyTempting: 'Chiasm means intertwining.',
        refutation: 'Merleau-Ponty explicitly emphasizes reversibility *always miscarries at the last moment*—preventing total coincidence.',
      },
    },
  },
  {
    id: 'phen-q147',
    number: 147,
    tier: 'Expert',
    subfield: SF.alterityHermeneutics,
    topic: 'Levinas: The Third (le Tiers) & Birth of Justice',
    sourceAnchor: 'Emmanuel Levinas, Otherwise than Being (1974), Ch. 5 §3; Totality and Infinity (1961), p. 213',
    stem: 'In Levinas’s ethics of infinite asymmetrical responsibility toward the Other, what critical structural crisis forces the arrival of *the Third* (*le Tiers*)—justifying comparison, courts, and ontological philosophy (*le Dit*)?',
    options: [
      'As soon as a *third person* enters alongside me and my neighbor, I face *two* vulnerable Others whose competing needs force comparison, weighing, laws, and distributive justice—saving Levinas’s ethics from pure irrational anarchy without erasing the Face’s infinite origin',
      'The Third represents an evil dictator forcing everyone to abandon compassion',
      'The Third refers exclusively to the Christian doctrine of the Trinity',
      'Levinas argues when a third person arrives, ethical responsibility evaporates altogether',
    ],
    correctIndex: 0,
    correctExplanation:
      'If there were only two beings in the universe, asymmetrical infinite self-sacrifice wouldn’t raise distributive conflict. The structural presence of *the Third* ("looking out from the eyes of the Other") makes political justice, equivalence, and philosophical *le Dit* ethically urgent.',
    teachingTakeaway:
      '*Infinite responsibility* handles two people; *the Third* forces law, courts, and calculation so justice reaches everyone.',
    distractorAnalysis: {
      1: {
        trapName: 'Hostile-Stranger Trap',
        whyTempting: 'Levinas critiques totalizing state institutions.',
        refutation: 'Levinas insists justice, institutions, and the state *are born ethically* out of the Third—though always accountable back to the Face.',
      },
      2: {
        trapName: 'Theological Equivocation',
        whyTempting: 'Levinas draws heavily on Talmudic and religious traditions.',
        refutation: 'In *Otherwise than Being*, *le Tiers* specifically names the third human neighbor triggering social justice.',
      },
      3: {
        trapName: 'Ethical Collapse Error',
        whyTempting: 'Comparison compromises pure asymmetry.',
        refutation: 'Justice is a *necessary ethical modification* of infinite responsibility, never its cancellation.',
      },
    },
  },
  {
    id: 'phen-q148',
    number: 148,
    tier: 'Expert',
    subfield: SF.alterityHermeneutics,
    topic: 'Michel Henry: Material Phenomenology & Non-Intentional Life',
    sourceAnchor: 'Michel Henry, The Essence of Manifestation (1963) & Material Phenomenology (1990)',
    stem: 'What radical counter-thesis does Michel Henry press against Husserl’s intentionality and Heidegger’s world-horizon in *The Essence of Manifestation* and *Material Phenomenology*?',
    options: [
      'That traditional phenomenology commits "ontological monism" by forcing all appearing into outward ecstatic distance (*intentional objectifying exteriority*)—missing invisible, non-intentional *immanent auto-affection of Life* (such as immediate felt joy or agony given wholly to itself without spatial horizon)',
      'That consciousness lacks any affective feeling whatsoever unless verified on a television screen',
      'That *Material Phenomenology* reduces consciousness to physical carbon atoms and mechanical pulleys',
      'That Husserl’s intentionality is *too* inward and needs more outward geometric diagrams',
    ],
    correctIndex: 0,
    correctExplanation:
      'Michel Henry challenges the premise that *to appear* means *to stand at a distance before a horizon* (ecstasy/intentionality). Pure affective *pathos* (suffering, joy, effort) manifests directly inside living *auto-affection* without any subject–object gap—a major influence on Jean-Luc Marion’s *Flesh*.',
    teachingTakeaway:
      'Henry flips intentionality inside out: before looking outward at any horizon, *Life* feels itself invisibly from within (*auto-affection*).',
    distractorAnalysis: {
      1: {
        trapName: 'Exteriority Caricature',
        whyTempting: 'He critiques "visibility."',
        refutation: 'Henry argues true pathos needs *zero* exterior visual display—living self-affection IS its own immediate invisible revelation.',
      },
      2: {
        trapName: 'Physical Materialism Pun',
        whyTempting: 'Title is *Material Phenomenology*.',
        refutation: 'Henry means phenomenological *impression/hyletic affectivity* (contra empty formal intentionality), explicitly *anti*-physicalist.',
      },
      3: {
        trapName: 'Vector Reversal',
        whyTempting: 'Classical critiques accuse Husserl of inner subjectivity.',
        refutation: 'Henry makes the *exact opposite* critique: Husserl’s intentionality is *too exteriorizing*, projecting everything outward onto an object-horizon.',
      },
    },
  },
  {
    id: 'phen-q149',
    number: 149,
    tier: 'Expert',
    subfield: SF.alterityHermeneutics,
    topic: 'Janicaud vs. Marion: The Theological Turn Debate',
    sourceAnchor: 'Dominique Janicaud, The Theological Turn of French Phenomenology (1991); Jean-Luc Marion, Being Given (1997)',
    stem: 'What methodological indictment did Dominique Janicaud issue in *The Theological Turn of French Phenomenology* (1991) against Levinas, Michel Henry, and Jean-Luc Marion—and how does Marion answer it?',
    options: [
      'Janicaud charged them with smuggled theological dogmatism abandoning Husserl’s strict immanent epoché for an invisible "beyond"; Marion answers that his phenomenology of *givenness* describes only the *structural possibility* of saturated excess (events, art, trauma, gazes) strictly *as given* without asserting empirical-theological miracles',
      'Janicaud praised Marion for proving theological revelations mathematically inside logic',
      'Marion conceded phenomenology is strictly impossible without papal decrees',
      'Janicaud argued Merleau-Ponty secretly founded medieval scholasticism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Janicaud’s 1991 polemic ignited the most celebrated methodological debate in late French phenomenology: whether welcoming invisible alterity/saturation expands Husserl’s Principle of All Principles faithfully (Marion, Chrétien) or violates *epoché*’s commitment to phenomenal immanence (Janicaud).',
    teachingTakeaway:
      'Janicaud cries "crypto-theology breaking epoché!"; Marion replies "unconditional givenness covers *any* overwhelming phenomenon—from concerts to gazes—strictly as possible."',
    distractorAnalysis: {
      1: {
        trapName: 'Sentiment Reversal',
        whyTempting: 'Janicaud writes about French phenomenology.',
        refutation: 'Janicaud’s tract is a sharp *critique* defending secular phenomenological rigor against what he viewed as theological hijacking.',
      },
      2: {
        trapName: 'Dogmatic Capitulation',
        whyTempting: 'Marion writes theology elsewhere (e.g., *God Without Being*).',
        refutation: 'In *Being Given* and *In Excess*, Marion meticulously separates *phenomenology’s structural possibility* of Revelation from dogmatic faith-claims.',
      },
      3: {
        trapName: 'Historical Error',
        whyTempting: 'Janicaud praised Merleau-Ponty’s sobriety.',
        refutation: 'Janicaud explicitly defended Merleau-Ponty’s *Phenomenology of Perception* as faithful secular phenomenology.',
      },
    },
  },
  {
    id: 'phen-q150',
    number: 150,
    tier: 'Expert',
    subfield: SF.neurophenomenologyMind,
    topic: 'Zahavi vs. Metzinger: Phenomenal Self-Models vs. Minimal Self',
    sourceAnchor: 'Thomas Metzinger, Being No One (2003); Dan Zahavi, Subjectivity and Selfhood (2005) & Self and Other (2014)',
    stem: 'When Thomas Metzinger claims in *Being No One* that "nobody ever was or had a self" (since only transparent brain-generated *Phenomenal Self-Models* exist), how does Dan Zahavi dismantle Metzinger’s no-self conclusion from inside phenomenology?',
    options: [
      'Zahavi points out Metzinger presupposes an inflated metaphysical standard ("a Cartesian ghostly homunculus-substance")—so proving no separate homunculus hides inside neurons fails to refute the *minimal experiential self*, which IS simply the irreducible first-personal *for-me-ness* without which no "user illusion" or self-model could even *appear to* anyone',
      'Zahavi responds by defending a literal immaterial Cartesian pineal soul',
      'Zahavi agrees nobody has conscious first-person experience whatsoever',
      'Zahavi claims *Phenomenal Self-Models* appear identically inside non-living rocks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even calling the self a "useful user-illusion" requires asking *to whom* that illusion manifests first-personally! By shifting "self" from a substantial homunculus to constitutive dative *for-me-ness*, Zahavi proves illusionism and eliminative no-self models secretly presuppose minimal selfhood.',
    teachingTakeaway:
      'An "illusion of self" still has to appear *to* an experiencing subject—that dative *for-me-ness* IS the minimal self.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Strawman',
        whyTempting: 'Metzinger fights Cartesian dualism.',
        refutation: 'Zahavi explicitly rejects Cartesian substance-egos alongside Metzinger, defending non-substantial *experiential* selfhood.',
      },
      2: {
        trapName: 'Illusionist Capitulation',
        whyTempting: 'Zahavi also denies an inner homunculus.',
        refutation: 'Zahavi insists rejecting a little homunculus never eliminates intrinsic conscious *for-me-ness*.',
      },
      3: {
        trapName: 'Panpsychist Fabrication',
        whyTempting: 'None.',
        refutation: 'Both Zahavi and Metzinger analyze sentient biological consciousness.',
      },
    },
  },
];
