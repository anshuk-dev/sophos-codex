import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Semantic Layering Beyond Literalism',
    subfield: SF.RASA_GLOBAL,
    mechanics:
      'Poetic meaning operates across hierarchical semantic tiers where literal denotation (abhidhā) and secondary metaphor (lakṣaṇā) yield to non-paraphrasable resonance (vyañjanā / dhvani) or oblique turns (vakrokti).',
    canonicalExamples: [
      'Ānandavardhana, Dhvanyāloka ("village on the Ganges")',
      'Mammaṭa, Kāvyaprakāśa Ch. 2–5',
      'Kuntaka, Vakroktijīvita Ch. 1',
    ],
    recognitionCue:
      'Whenever an explanation shows literal sense remains intact yet illuminates an unstated mood, contrast, or subtle resonance.',
    teachingHook:
      'Ask why spelling out a poem’s moral or punchline destroys it: literal paraphrase destroys vyañjanā.',
    linkedConceptIds: ['dhvani-suggestion', 'kuntaka-vakrokti', 'mammata-kavya-guna-dosha'],
  },
  {
    name: 'Ego-Dissolution as Precondition of Joy',
    subfield: SF.RASA_GLOBAL,
    mechanics:
      'Removing personal stake ("mine" vs. "other’s") and practical desire clears psychological resistance (vighnas), allowing even painful themes (grief, terror) to be savored serenely.',
    canonicalExamples: [
      'Abhinavagupta’s seven vighnas & sādhāraṇīkaraṇa',
      'Bhaṭṭa Nāyaka’s bhāvakatva & bhojakatva',
      'Motoori Norinaga on mono no aware',
    ],
    recognitionCue:
      'Text contrasts possessive/anxious ordinary emotion (laukika) with contemplative obstacle-free savoring (alaukika).',
    teachingHook:
      'Compare sitting inside a hurricane shelter watching lightning versus standing outside worrying about your roof.',
    linkedConceptIds: ['rasa-sadharanikarana', 'abhinavagupta-vighnas-camatkara', 'japanese-wabi-yugen-aware'],
  },
  {
    name: 'Epistemic Inferiority vs. Universal Insight in Mimesis',
    subfield: SF.MIMESIS_TRAGEDY,
    mechanics:
      'Critics indict imitation as passive appearance-copying at removes from truth, whereas defenders elevate artistic construction as grasping intelligible Forms or universal causal necessity.',
    canonicalExamples: [
      'Plato, Republic X vs. Aristotle, Poetics 9',
      'Plato, Ion (enthousiasmos vs. technē)',
      'Plotinus, Enneads V.8 (Phidias beholding Nous)',
    ],
    recognitionCue:
      'Debates asking whether artists merely flatter sensory appearances or reveal structural/intelligible patterns.',
    teachingHook:
      'Put Plato’s third-remove bed alongside Aristotle’s "more philosophical than history" and Plotinus’s Zeus.',
    linkedConceptIds: ['mimesis-katharsis', 'plato-ion-divine-madness', 'plotinus-intellectual-beauty'],
  },
  {
    name: 'Negative Dialectics of the Sublime',
    subfield: SF.TASTE_SUBLIME,
    mechanics:
      'A two-stage affective rhythm: initial sensory overwhelm, terror, or imaginative defeat triggers a counter-movement of safety-bound delight or rational moral elevation.',
    canonicalExamples: [
      'Longinus, Peri Hypsous (thunderbolt ekstasis)',
      'Burke, Enquiry (terror-from-safety delight)',
      'Kant, KU §§25–28 (Mathematical & Dynamical Sublime)',
    ],
    recognitionCue:
      'Look for initial humiliation/humbling of imagination followed by exhilarated rational or survival rebound.',
    teachingHook:
      'Contrast smooth restful beauty (one positive curve) with the sublime’s double-beat (check -> rebound).',
    linkedConceptIds: ['longinus-hypsos-five-sources', 'burke-terror-sublime', 'kant-sublime-aesthetic-ideas'],
  },
  {
    name: 'Non-Conceptual Normativity (Rules Without Formulas)',
    subfield: SF.TASTE_SUBLIME,
    mechanics:
      'Defenders of taste reject mechanical deduction from checklists while refusing crude relativism—anchoring objectivity in ideal judges, sensus communis, or particularist perception.',
    canonicalExamples: [
      'Hume, Standard of Taste (five marks of true judge)',
      'Kant, KU §9 & §§20–22 (sensus communis)',
      'Mary Mothersill, Beauty Restored (First Thesis)',
    ],
    recognitionCue:
      'Arguments navigating between "pure private whim" and "algorithmic rules of taste."',
    teachingHook:
      'Show why aesthetics rejects both "anything goes" and "paint-by-numbers symmetry formulas."',
    linkedConceptIds: ['hume-five-marks-true-judge', 'kant-four-moments-priority', 'sibley-supervenience-zangwill'],
  },
  {
    name: 'Explanatory Inversion (Judgment Over Pleasure)',
    subfield: SF.TASTE_SUBLIME,
    mechanics:
      'Reversing naive causal direction so cognitive/reflective activity grounds affective response rather than mere sensation driving evaluative labels.',
    canonicalExamples: [
      'Kant, Critique of Judgment §9',
      'Schiller, Grace & Dignity (moral harmony animating movement)',
      'Collingwood, expression clarifying unformed feeling',
    ],
    recognitionCue:
      'Passages probing "which comes first" between passive tickling pleasure and active reflective discernment.',
    teachingHook:
      'Compare eating ice cream (yum first -> praise) with catching an intricate Bach counterpoint (comprehending play -> delight).',
    linkedConceptIds: ['kant-four-moments-priority', 'kantian-disinterestedness', 'collingwood-croce-expression'],
  },
  {
    name: 'Arousal-vs-Articulation Split in Expression',
    subfield: SF.FORM_EXPRESSION,
    mechanics:
      'Separating causal engineering of audience feelings (craft, propaganda, magic) from expressive articulation or objective structural resemblance in the medium itself.',
    canonicalExamples: [
      'Collingwood, Principles of Art (craft vs. art proper)',
      'Hanslick, Vom Musikalisch-Schönen (against Gefühlsästhetik)',
      'Kivy & Davies (musical contour vs. listener sadness)',
    ],
    recognitionCue:
      'Arguments showing an artwork can express grief powerfully even when its creator wasn’t weeping or its listener stays dry-eyed.',
    teachingHook:
      'Ask: does a sad song need to depress you to prove it is sad?',
    linkedConceptIds: ['collingwood-croce-expression', 'hanslick-musical-formalism', 'musical-expressiveness-persona'],
  },
  {
    name: 'Asymmetric Supervenience & Emergence',
    subfield: SF.FORM_EXPRESSION,
    mechanics:
      'Higher-level aesthetic qualities depend asymmetrically on lower-level physical/sensory properties (no change above without change below), yet cannot be predicted or reduced upward via bridge laws.',
    canonicalExamples: [
      'Frank Sibley, "Aesthetic Concepts" (1959)',
      'Nick Zangwill, Moderate Formalism (2001)',
      'Jerrold Levinson, aesthetic supervenience',
    ],
    recognitionCue:
      'Discussions stressing dependence ("one brush stroke alters grace") alongside irreducibility ("no sufficient non-aesthetic rules").',
    teachingHook:
      'Pair Sibley with philosophy-of-mind supervenience diagrams: same physical base -> same narrow aesthetic look, yet no top-down laws.',
    linkedConceptIds: ['sibley-supervenience-zangwill', 'bell-significant-form', 'walton-categories'],
  },
  {
    name: 'Historical & Categorial Framing of Perception',
    subfield: SF.ONTOLOGY_INST,
    mechanics:
      'What looks immediate to the naked eye (violent, serene, ironic, daring) is covertly structured by historical genres, standard/contra-standard norms, and background theory.',
    canonicalExamples: [
      'Kendall Walton, "Categories of Art" (Guernicas)',
      'Arthur Danto, "The Artworld" (Brillo Box)',
      'Allen Carlson, natural environmental cognitivism',
    ],
    recognitionCue:
      'Counterfactual pairs sharing identical sensory surfaces yet swapping aesthetic qualities under shifted categories.',
    teachingHook:
      'Draw Walton’s flat painting vs. 3D Guernicas side by side: same canvas, totally reversed expressive look.',
    linkedConceptIds: ['walton-categories', 'danto-indiscernibles', 'carlson-environmental-aesthetics'],
  },
  {
    name: 'Indiscernibility Tests Against Empiricism',
    subfield: SF.ONTOLOGY_INST,
    mechanics:
      'Using two visually or sonically identical tokens produced by different histories, intentions, or authors to refute purely perceptual/empiricist theories of art and value.',
    canonicalExamples: [
      'Danto, Warhol Brillo Box vs. supermarket carton',
      'Levinson, Twin-Composer identical musical scores',
      'Goodman & Dutton, masterwork vs. perfect forgery',
    ],
    recognitionCue:
      'Two indistinguishable artifacts, texts, or recordings paired to isolate invisible relational properties.',
    teachingHook:
      'Collect Danto’s Brillo Box, Borges’s Pierre Menard, and van Meegeren’s fake Vermeer as one unified methodological weapon.',
    linkedConceptIds: ['danto-indiscernibles', 'levinson-historical-definition', 'forgery-aesthetic-difference'],
  },
  {
    name: 'Notational Compliance vs. Historical Lineage',
    subfield: SF.ONTOLOGY_INST,
    mechanics:
      'Dividing artwork identity by whether a strict notation can preserve sameness across copies (allographic) or whether unbroken material/intentional lineage is constitutive (autographic).',
    canonicalExamples: [
      'Goodman, Languages of Art Ch. 3 (painting/etching vs. score/novel)',
      'Levinson, indicated types vs. Dodd’s sonic Platonism',
      'Benjamin, authentic hic et nunc aura vs. reproduction',
    ],
    recognitionCue:
      'Questions asking why copying a poem leaves the poem intact while copying a Rembrandt creates a counterfeit.',
    teachingHook:
      'Test students with a printed etching: multiple copies exist, yet notation doesn’t govern it—hence autographic!',
    linkedConceptIds: ['goodman-symbol-systems', 'forgery-aesthetic-difference', 'benjamin-adorno-critical-aesthetics'],
  },
  {
    name: 'Twofold Configuration vs. Causal Transparency',
    subfield: SF.ONTOLOGY_INST,
    mechanics:
      'Comparing artistic media that invite simultaneous awareness of worked surface and depicted world against mechanical/causal media that point directly to real objects.',
    canonicalExamples: [
      'Wollheim, twofoldness in seeing-in vs. Gombrich',
      'Scruton, ideal photography’s causal trace',
      'Walton, "Transparent Pictures"',
    ],
    recognitionCue:
      'Analyses contrasting brushstrokes and intentional rendering against lens, mirror, or telescope causality.',
    teachingHook:
      'Hold a photograph next to an oil portrait of the same grandmother: why do you say "I see her" with one and "Look at the paint" with the other?',
    linkedConceptIds: ['wollheim-seeing-in-twofoldness', 'photography-transparency-scruton', 'walton-categories'],
  },
  {
    name: 'Decoupling Affect from Existential Belief',
    subfield: SF.FICTION_EPISTEMOLOGY,
    mechanics:
      'Solving paradoxes of fictional emotion by breaking the link between sincere affective feeling and believing the represented danger or tragedy actually exists.',
    canonicalExamples: [
      'Walton, make-believe quasi-fear ("Fearing Fictions")',
      'Carroll, Thought Theory of emotional response',
      'Abhinavagupta, alaukika rasāsvāda free of practical action',
    ],
    recognitionCue:
      'Arguments explaining trembling, weeping, or suspense without hallucination, delusion, or irrationality.',
    teachingHook:
      'Show how Radford’s paradox collapses once entertaining vivid thoughts or playing make-believe suffices for real adrenaline.',
    linkedConceptIds: ['paradox-of-fiction', 'walton-categories', 'abhinavagupta-vighnas-camatkara'],
  },
  {
    name: 'Cognitive Offset for Aversive Themes',
    subfield: SF.FICTION_EPISTEMOLOGY,
    mechanics:
      'Explaining why audiences seek art involving grief, terror, or disgust by showing negative passions either get converted by eloquent form or paid as entry fees for cognitive curiosity and mastery.',
    canonicalExamples: [
      'Hume, "Of Tragedy" (affective conversion)',
      'Carroll, Philosophy of Horror (discovery plot fascination)',
      'Aristotle, Poetics 4 & 6 (learning and katharsis)',
    ],
    recognitionCue:
      'Theories tackling "why pay for painful art?" via structural transformation or curiosity reward.',
    teachingHook:
      'Contrast Hume’s internal passion conversion with Carroll’s "price of admission for narrative discovery."',
    linkedConceptIds: ['carroll-paradox-of-horror', 'katharsis-interpretations', 'paradox-of-fiction'],
  },
  {
    name: 'The Moral Barrier in Make-Believe (Imaginative Resistance)',
    subfield: SF.FICTION_EPISTEMOLOGY,
    mechanics:
      'A sharp asymmetry where empirical impossibilities enter fictional truth smoothly, while perverse moral claims trigger conceptual supervenience clash or refusal to export moral perspectives.',
    canonicalExamples: [
      'Hume, closing section of "Of the Standard of Taste"',
      'Walton (1994) & Weatherson (2004)',
      'Tamar Gendler (2000, "cantian" vs. "won’tian")',
    ],
    recognitionCue:
      'Contrasting easy acceptance of dragons/magic with sudden cognitive/moral refusal on normative claims.',
    teachingHook:
      'Write two absurd sentences on the board—one physical, one moral—and watch the class accept one and revolt at the other.',
    linkedConceptIds: ['truth-in-fiction-imaginative-resistance', 'hume-five-marks-true-judge', 'ethicism-autonomism-immoralism'],
  },
  {
    name: 'Actual vs. Postulated vs. Textual Intent',
    subfield: SF.FICTION_EPISTEMOLOGY,
    mechanics:
      'Triangulating interpretation between private authorial psychology, public linguistic/historical conventions, and an idealized implied author constructed from the best fit with the text.',
    canonicalExamples: [
      'Wimsatt & Beardsley, Intentional Fallacy',
      'E. D. Hirsch, Validity in Interpretation',
      'Jerrold Levinson, Hypothetical Intentionalism; Stecker Unified View',
    ],
    recognitionCue:
      'Disputes triggered when an author’s diary/interview contradicts or supplements what the published text itself sustains.',
    teachingHook:
      'Use an author tweeting "Actually my villain was the hero all along": does the tweet rewrite the book?',
    linkedConceptIds: ['intentionalism-anti-intentionalism', 'danto-indiscernibles', 'acquaintance-principle-testimony'],
  },
  {
    name: 'First-Hand Acquaintance Constraint',
    subfield: SF.FICTION_EPISTEMOLOGY,
    mechanics:
      'Unlike factual testimony ("Paris is in France"), aesthetic judgment resists pure second-hand transfer, creating deep tension between epistemic trust in critics and personal perceptual autonomy.',
    canonicalExamples: [
      'Kant, KU §33 ("check the building with my own eyes")',
      'Wollheim (1980) & Budd (2003), Acquaintance Principle',
      'Hopkins (pessimism) vs. Robson & Meskin (optimism)',
    ],
    recognitionCue:
      'Cases testing whether someone who has never seen/heard a work can legitimately claim "X is sublime/graceful."',
    teachingHook:
      'Ask: would you feel dishonest saying "Rembrandt’s late self-portrait is deeply tender" if you’d only read an essay describing it?',
    linkedConceptIds: ['acquaintance-principle-testimony', 'wollheim-seeing-in-twofoldness', 'kant-four-moments-priority'],
  },
  {
    name: 'Dismantling the Distal-Sense Museum Wall',
    subfield: SF.EVERYDAY_ETHICAL,
    mechanics:
      'Challenging the historical exclusion of proximal senses (taste, smell, touch), unframed daily maintenance, and natural ecosystems from legitimate aesthetic theory.',
    canonicalExamples: [
      'John Dewey, Art as Experience (against museum isolation)',
      'Carolyn Korsmeyer, Making Sense of Taste (food symbolism)',
      'Yuriko Saito, Everyday Aesthetics; Allen Carlson, Nature',
    ],
    recognitionCue:
      'Critiques exposing how vision/hearing privilege and gallery framing marginalize food, craft, repair, and ecological beauty.',
    teachingHook:
      'Contrast a framed still-life painting of apples (high art) with baking and sharing an apple pie (demoted bodily pleasure).',
    linkedConceptIds: ['dewey-art-as-experience', 'korsmeyer-gustatory-feminist', 'saito-everyday-aesthetics', 'carlson-environmental-aesthetics'],
  },
  {
    name: 'Pro Tanto Moral-Aesthetic Cross-Pollination',
    subfield: SF.EVERYDAY_ETHICAL,
    mechanics:
      'Evaluating how an artwork’s prescribed ethical attitudes enhance or mar its aesthetic merit *pro tanto* (in one respect) without denying technical craft or collapsing depiction into endorsement.',
    canonicalExamples: [
      'Berys Gaut, Ethicism (merited response argument)',
      'Noël Carroll, Moderate Moralism (uptake failure)',
      'Kieran & Eaton, Immoralism (rough heroes)',
    ],
    recognitionCue:
      'Careful distinctions separating "depicting vice," "pro tanto aesthetic defect," and "all-things-considered artistic value."',
    teachingHook:
      'Always ask: does the work *endorse* cruelty, and does that endorsement help or hinder the response it invites?',
    linkedConceptIds: ['ethicism-autonomism-immoralism', 'truth-in-fiction-imaginative-resistance', 'hume-five-marks-true-judge'],
  },
  {
    name: 'Technological Reproducibility & Dialectic of Mass Form',
    subfield: SF.EVERYDAY_ETHICAL,
    mechanics:
      'Analyzing how mechanical and industrial media transform perception—either emancipating art from elite cultic aura or standardizing pleasure to pacify critical resistance.',
    canonicalExamples: [
      'Walter Benjamin, "Work of Art" (aura vs. exhibition value)',
      'Adorno & Horkheimer, Culture Industry',
      'Adorno, Aesthetic Theory (dissonant truth-content)',
    ],
    recognitionCue:
      'Debates contrasting film/photography’s democratic potential against industrialized entertainment and autonomous dissonance.',
    teachingHook:
      'Pair Benjamin’s praise of Chaplin/cinema montage directly against Adorno’s critique of standardized Hollywood endings.',
    linkedConceptIds: ['benjamin-adorno-critical-aesthetics', 'photography-transparency-scruton', 'hanslick-musical-formalism'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics & Metaethics',
    bridgeConcept: 'Moral-Aesthetic Interaction & Merited Attitudes',
    structuralParallel:
      'Gaut’s Ethicism and Imaginative Resistance directly mirror ethical debates over fitting reactive attitudes, moral supervenience, and sentimentalism from Hume to contemporary metaethics.',
    keyContrast:
      'Ethics evaluates actions and characters unconditionally; Ethicism evaluates *prescribed artistic attitudes* pro tanto alongside formal, structural, and sensory virtues.',
    teachingBridge:
      'Use *Lolita* or *Antigone* to show how ethical reasons enter artistic success without reducing criticism to moralizing censorship.',
  },
  {
    targetSuiteId: 'phenomenology',
    targetSuiteTitle: 'Phenomenology',
    bridgeConcept: 'Aesthetic Epochē, Twofoldness & Embodied Perception',
    structuralParallel:
      'Kantian disinterestedness, Bullough’s psychical distance, Wollheim’s seeing-in, and Gadamer’s hermeneutic play parallel Husserlian bracketing of the natural attitude and Merleau-Ponty’s lived perception.',
    keyContrast:
      'Transcendental phenomenology suspends existence-positing globally to analyze consciousness, whereas aesthetics focuses concretely on artworks, medium awareness, and affective savoring.',
    teachingBridge:
      'Compare Merleau-Ponty’s *Eye and Mind* on Cézanne with Wollheim’s configurational awareness of painted surfaces.',
  },
  {
    targetSuiteId: 'philosophy-of-mind',
    targetSuiteTitle: 'Philosophy of Mind',
    bridgeConcept: 'Imagination, Quasi-Emotions & Expressive Attribution',
    structuralParallel:
      'Debates over the Paradox of Fiction (Walton vs. Carroll), Kivy/Davies/Levinson on musical expressiveness, and simulation theory directly intersect philosophy of emotion, belief, and imagination.',
    keyContrast:
      'Philosophy of mind models cognitive architecture generally; aesthetics explains why non-believed props and non-conscious sounds legitimately sustain intense emotion.',
    teachingBridge:
      'Run the Belief-Desire theory of emotion straight into Anna Karenina to see where standard mental models break or stretch.',
  },
  {
    targetSuiteId: 'consciousness-studies',
    targetSuiteTitle: 'Consciousness Studies',
    bridgeConcept: 'Luminous Savoring (Camatkāra), "An Experience" & Aesthetic Qualia',
    structuralParallel:
      'Abhinavagupta’s Kashmir Śaiva account of rasa as self-luminous unobstructed consciousness (camatkāra) and Dewey’s unified qualitative immediacy ("an experience") probe phenomenal character at peak integration.',
    keyContrast:
      'Consciousness studies asks how bare sensory qualia arise from physical brains; aesthetics asks how cultivated attention and meaning transform bare sensation into contemplative insight.',
    teachingBridge:
      'Pair Abhinavagupta’s obstacle-free svaprakāśa bliss with contemporary discussions of aesthetic absorption and meditative presence.',
  },
  {
    targetSuiteId: 'political-philosophy',
    targetSuiteTitle: 'Political Philosophy',
    bridgeConcept: 'Aesthetic Education, Civic Censorship & Media Ideology',
    structuralParallel:
      'From Plato’s Republic X banishment and Schiller’s *Aesthetic State* to Benjamin’s "aestheticizing politics vs. politicizing aesthetics" and Adorno’s Culture Industry, art is contested political terrain.',
    keyContrast:
      'Political philosophy evaluates institutional justice and legitimacy directly; critical aesthetics diagnoses how sensory form, spectacle, and mass media shape citizens’ capacity for autonomy.',
    teachingBridge:
      'Compare Plato’s civic suspicion of mimetic frenzy with Benjamin’s warning against fascist war-spectacle.',
  },
  {
    targetSuiteId: 'social-philosophy',
    targetSuiteTitle: 'Social Philosophy',
    bridgeConcept: 'Artworld Institutions, Gustatory Hierarchies & Cultural Taste',
    structuralParallel:
      'Dickie’s institutional roles, Bourdieu’s sociology of *Distinction*, and Korsmeyer’s feminist excavation of gendered sense-hierarchies treat taste as embedded in social practices and power.',
    keyContrast:
      'Social philosophy explains class reproduction and institutional status functions generally, whereas aesthetics debates whether normative beauty and artistic merit transcend sociological power.',
    teachingBridge:
      'Juxtapose Dickie’s institutional public with Hume’s true judge and Korsmeyer’s critique of proximal-sense exclusion.',
  },
  {
    targetSuiteId: 'philosophy-of-technology',
    targetSuiteTitle: 'Philosophy of Technology',
    bridgeConcept: 'Mechanical Reproduction, Causal Transparency & Digital Art',
    structuralParallel:
      'Benjamin’s decay of aura under photography/film, Scruton’s causal skepticism about ideal cameras, and Walton’s prosthetic transparency trace how imaging technologies alter human perception.',
    keyContrast:
      'Philosophy of technology tracks artifact mediation across tools generally; aesthetics isolates how mechanical mediation reshapes authorship, authenticity, and representational intent.',
    teachingBridge:
      'Walk students from oil painting -> etching -> photography -> digital cinema to see how each technical medium shifts Goodman’s and Scruton’s categories.',
  },
  {
    targetSuiteId: 'philosophy-of-ai',
    targetSuiteTitle: 'Philosophy of AI',
    bridgeConcept: 'Algorithmic Generation, Intentionality & Artistic Creativity',
    structuralParallel:
      'Generative AI image and music systems sharpen Danto’s indiscernibles test, Levinson’s intentional-historical regard, and Collingwood’s critique of means-end craft without genuine expressive clarification.',
    keyContrast:
      'Philosophy of AI asks whether neural networks possess understanding or agency; aesthetics asks whether outputs lacking human intentional history can constitute artworks or bear expressive achievement.',
    teachingBridge:
      'Test a stunning AI-generated "Vermeer" against Dutton’s achievement argument and Collingwood’s art-vs-craft distinction.',
  },
  {
    targetSuiteId: 'applied-philosophy',
    targetSuiteTitle: 'Applied Philosophy',
    bridgeConcept: 'Environmental Stewardship, Everyday Care & Heritage Forgery',
    structuralParallel:
      'Carlson’s ecological cognitivism, Saito’s care-driven everyday aesthetics, and museum debates over restoring weathered works or prosecuting art forgery link beauty directly to ecological and civic action.',
    keyContrast:
      'Applied ethics debates rights, carbon budgets, and legal liability; applied aesthetics reveals how perceptual design and taste habits covertly motivate or sabotage sustainable care.',
    teachingBridge:
      'Use Saito’s "green-lawn aesthetic vs. native meadow" example to show aesthetic preferences driving real environmental policy.',
  },
  {
    targetSuiteId: 'western-philosophy',
    targetSuiteTitle: 'Western Philosophy',
    bridgeConcept: 'Baumgartenian Gnoseology, Neoplatonic Nous & Hegelian Spirit',
    structuralParallel:
      'Aesthetics developed directly inside Western metaphysical systems—from Plato’s Forms and Plotinus’s One through Baumgarten’s Leibnizianism, Kant’s Third Critique bridge, and Hegel’s Absolute Spirit.',
    keyContrast:
      'General metaphysics/epistemology focuses on truth, substance, and knowledge, while aesthetics asks how sensible particulars embody or symbolize freedom and meaning without rigid concepts.',
    teachingBridge:
      'Show how Kant’s Critique of Judgment bridges the deterministic world of nature (First Critique) and the moral freedom of reason (Second Critique).',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-hamartia-moral-sin',
    trapName: 'Hamartia as Moral Depravity',
    subfield: SF.MIMESIS_TRAGEDY,
    severity: 'Classic',
    confusedPair: 'Aristotelian hamartia (tragic error/ignorance) vs. deliberate moral villainy (mochthēria)',
    whySmartLearnersFallForIt:
      'English translations often render hamartia as "tragic flaw," evoking moral arrogance or wickedness.',
    exactDistinction:
      'In Poetics 13 and Nicomachean Ethics V.8, hamartia denotes a catastrophic miscalculation or factual ignorance (like Oedipus failing to check identities), distinct from vicious character.',
    primarySourceDisproof: 'Aristotle, Poetics 13 (1453a7–17): the tragic hero falls "not through vice or depravity (kakia/mochthēria), but through some error (hamartia)."',
    quickDiagnosticTest: 'Ask: did Oedipus *intend* patricide out of malice, or act in tragic ignorance of parentage?',
    argueToExposeIt:
      'Point out Aristotle explicitly disqualifies pure villains from ideal tragedy because their downfall inspires moral satisfaction rather than pity and fear.',
  },
  {
    id: 'dist-plot-character-inversion',
    trapName: 'Character-Over-Plot Inversion',
    subfield: SF.MIMESIS_TRAGEDY,
    severity: 'Classic',
    confusedPair: 'Aristotelian primacy of plot (mythos) vs. modern psychological primacy of character (ēthos)',
    whySmartLearnersFallForIt:
      'Modern realist novels train readers to prize deep interior character portraits over plot structure.',
    exactDistinction:
      'Aristotle ranks mythos first ("the soul of tragedy") and ēthos second, explicitly noting a tragedy can exist without character development but never without structured action.',
    primarySourceDisproof: 'Aristotle, Poetics 6 (1450a23–39).',
    quickDiagnosticTest: 'Which can tragedy never survive without according to Poetics 6: character portraits or arranged action?',
    argueToExposeIt:
      'Quote Aristotle’s painting analogy in Poetics 6: random smeared bright colors (unstructured character traits) please less than a crisp chalk outline (well-formed plot).',
  },
  {
    id: 'dist-ion-craft-skill',
    trapName: 'Inspiration as Technical Mastery',
    subfield: SF.MIMESIS_TRAGEDY,
    severity: 'Subtle',
    confusedPair: 'Platonic divine enthusiasm (theia mania/moira) vs. rational craft-knowledge (technē)',
    whySmartLearnersFallForIt:
      'Plato calls poets "sacred" and "winged" in Ion, sounding like high praise of artistic expertise.',
    exactDistinction:
      'Socrates praises divine possession *precisely* to deny that rhapsodes or poets possess accountable, generalizable technē/epistēmē over the subjects they sing.',
    primarySourceDisproof: 'Plato, Ion 533d–536d: if Ion had technē, he could critique all poets equally, not go drowsy outside Homer.',
    quickDiagnosticTest: 'Can Ion judge Hesiod as skillfully as Homer, or command an army better than a general?',
    argueToExposeIt:
      'Show that Plato’s magnetic-ring metaphor turns inspiration into passive possession ("out of his mind"), stripping poets of rational epistemic authority.',
  },
  {
    id: 'dist-plotinus-symmetria',
    trapName: 'Neoplatonic Beauty as Symmetry',
    subfield: SF.MIMESIS_TRAGEDY,
    severity: 'Subtle',
    confusedPair: 'Plotinus’s intelligible Form-radiance vs. Stoic proportional symmetry (symmetria)',
    whySmartLearnersFallForIt:
      'Ancient Greek aesthetics is famously stereotyped around harmony, proportion, and the golden ratio.',
    exactDistinction:
      'Plotinus opens Enneads I.6 specifically by *refuting* the Stoic equation of beauty with part-to-part symmetry, citing simple unpartitioned sunlight, gold, and virtues.',
    primarySourceDisproof: 'Plotinus, Enneads I.6.1: "Almost everyone declares that symmetry of parts... constitutes visible beauty," which Plotinus systematically demolishes.',
    quickDiagnosticTest: 'Can a single pure color or flash of lightning be beautiful for Plotinus despite having no symmetrical parts?',
    argueToExposeIt:
      'Contrast the identical geometric proportions of a living face and a freshly deceased corpse—geometry stays fixed while living Form-beauty vanishes.',
  },
  {
    id: 'dist-hegel-end-extinction',
    trapName: 'End of Art as Art’s Extinction',
    subfield: SF.MIMESIS_TRAGEDY,
    severity: 'Classic',
    confusedPair: 'Hegel’s end of art’s *highest spiritual vocation* vs. literal cessation of artistic production',
    whySmartLearnersFallForIt:
      'The slogan "End of Art" sounds like predicting painters and poets will disappear.',
    exactDistinction:
      'Hegel explicitly expects art to keep progressing technically; his thesis is that Spirit’s ultimate vehicle of truth passes from sensuous art to religious inwardness and conceptual philosophy.',
    primarySourceDisproof: 'Hegel, Lectures on Aesthetics, Introduction ("art... remains for us a thing of the past" *in its highest vocation*).',
    quickDiagnosticTest: 'Did Hegel expect artists to stop painting after 1830, or only that modern truth outgrew marble gods?',
    argueToExposeIt:
      'Point out Hegel’s exact qualifier: "considered in its highest vocation" (höchste Bestimmung)—not empirical extinction.',
  },
  {
    id: 'dist-rasa-rasabhasa',
    trapName: 'Rasābhāsa as Mere Absence of Emotion',
    subfield: SF.RASA_GLOBAL,
    severity: 'Lethal',
    confusedPair: 'Rasābhāsa (improper/incongruous semblance of rasa) vs. emotional sterility or total failure',
    whySmartLearnersFallForIt:
      'The suffix -ābhāsa ("mere appearance/semblance") suggests empty or unfeeling bad writing.',
    exactDistinction:
      'Rasābhāsa occurs when an emotional portrayal violates propriety (aucitya)—e.g., one-sided lust, polyamorous insincerity, or subhuman love—producing lively comedic/ironic flavor rather than straight noble rasa.',
    primarySourceDisproof: 'Ānandavardhana, Dhvanyāloka 2.3 & Abhinavagupta’s Locana; Mammaṭa, Kāvyaprakāśa Ch. 4.',
    quickDiagnosticTest: 'When Rāvaṇa yearns lustfully for an unwilling Sītā, is emotion missing, or misplaced against propriety?',
    argueToExposeIt:
      'Explain that master Sanskrit poets deliberately deploy rasābhāsa for witty satire or pathos; it is misplaced/incongruous rasa, not dull emptiness.',
  },
  {
    id: 'dist-bhakti-sadharanikarana-sankuka',
    trapName: 'Conflating Four Rasa Commentators',
    subfield: SF.RASA_GLOBAL,
    severity: 'Lethal',
    confusedPair: 'Lollaṭa (production), Śaṅkuka (inference), Bhaṭṭa Nāyaka (enjoyment), Abhinavagupta (manifestation)',
    whySmartLearnersFallForIt:
      'All four comment on Bharata’s exact same Rasa Sūtra (Nāṭyaśāstra 6.31) using shared vibhāva/anubhāva terminology.',
    exactDistinction:
      'Lollaṭa locates generated rasa in the original hero (utpatti); Śaṅkuka treats uptake as citraturaganyāya inference (anumiti); Nāyaka adds bhāvakatva/bhojakatva universalization (bhukti); Abhinavagupta grounds universalized manifestation in vyañjanā (abhivyakti).',
    primarySourceDisproof: 'Abhinavagupta’s four-school doxography in Abhinavabhāratī on Nāṭyaśāstra 6.31.',
    quickDiagnosticTest: 'Who coined sādhāraṇīkaraṇa first (Bhaṭṭa Nāyaka), and who used the painted-horse analogy (Śaṅkuka)?',
    argueToExposeIt:
      'Pin each theorist to their philosophical darśana: Lollaṭa (Mīmāṃsā causality), Śaṅkuka (Nyāya inference), Nāyaka (Sāṃkhya sattva-bhoga), Abhinavagupta (Kashmir Śaiva/Dhvani manifestation).',
  },
  {
    id: 'dist-mahimabhatta-anandavardhana',
    trapName: 'Dhvani Collapsed into Inference',
    subfield: SF.RASA_GLOBAL,
    severity: 'Lethal',
    confusedPair: 'Ānandavardhana & Mammaṭa’s Vyañjanā (suggestion) vs. Mahimabhaṭṭa’s Kāvyānumiti (poetic inference)',
    whySmartLearnersFallForIt:
      'Understanding an unstated poetic hint often feels like "figuring out" what the speaker implies.',
    exactDistinction:
      'Logical anumāna demands exceptionless invariant concomitance (vyāpti), whereas poetic cues depend on shifting character/tone (a bold warrior draws the opposite message from a timid traveler).',
    primarySourceDisproof: 'Mammaṭa, Kāvyaprakāśa Ch. 5 critique of Vyaktiviveka.',
    quickDiagnosticTest: 'Does the sign in the Godāvarī-lion verse satisfy exceptionless Nyāya vyāpti?',
    argueToExposeIt:
      'Show that a failed logical syllogism (anaikāntika fallacy) works brilliantly as poetic suggestion, proving vyañjanā ≠ anumāna.',
  },
  {
    id: 'dist-kant-9-pleasure-first',
    trapName: 'Kant §9 Priority Reversal',
    subfield: SF.TASTE_SUBLIME,
    severity: 'Lethal',
    confusedPair: 'Judging (communicability of free play) preceding pleasure vs. pleasure preceding judging',
    whySmartLearnersFallForIt:
      'Psychologically we feel delight immediately upon seeing beauty, tempting us to place pleasure causally first.',
    exactDistinction:
      'Kant insists (§9) that if pleasure preceded judging, it would only be private sensory agreeableness; the universal communicability of free mental play in judging must logically precede and produce the aesthetic pleasure.',
    primarySourceDisproof: 'Kant, Critique of the Power of Judgment §9 ("Investigation of the question whether... the feeling of pleasure precedes the judging").',
    quickDiagnosticTest: 'If pleasure came first, why couldn’t it ever demand universal agreement according to §9?',
    argueToExposeIt:
      'Recall Kant’s exact argument: sensation-pleasure is strictly private; only cognitive state-communicability can justify the "ought" of taste.',
  },
  {
    id: 'dist-kant-free-adherent',
    trapName: 'Adherent Beauty as Impure Sensory Agreeableness',
    subfield: SF.TASTE_SUBLIME,
    severity: 'Subtle',
    confusedPair: 'Adherent beauty (pulchritudo adhaerens, concept-constrained) vs. the Agreeable (sensuous appetite)',
    whySmartLearnersFallForIt:
      'Kant calls adherent beauty "not a pure judgment of taste," inviting confusion with lower sensory liking.',
    exactDistinction:
      'Adherent beauty combines taste with a determinate concept of *perfection/purpose* (the Good—e.g., church dignity or equine speed), not bodily gratification (the Agreeable).',
    primarySourceDisproof: 'Kant, Critique of the Power of Judgment §16.',
    quickDiagnosticTest: 'Does judging a cathedral require palate desire (Agreeable) or a concept of sacred purpose (Adherent)?',
    argueToExposeIt:
      'Point out Kant’s §16 examples: a horse, human figure, and palace involve rational concepts of purpose/perfection, never mere sensory itch.',
  },
  {
    id: 'dist-hume-relativism-polling',
    trapName: 'Hume’s True Judges as Majority Vote',
    subfield: SF.TASTE_SUBLIME,
    severity: 'Classic',
    confusedPair: 'Hume’s standard in fivefold qualified true judges vs. statistical democratic consensus',
    whySmartLearnersFallForIt:
      'Empiricism and sentiment-based aesthetics sound populist and anti-elitist.',
    exactDistinction:
      'Hume states true judges are vanishingly rare across ages; casual mobs regularly praise mediocrities while true judges anchor enduring classics like Homer.',
    primarySourceDisproof: 'David Hume, "Of the Standard of Taste" (1757): "a true judge in the finer arts is observed, even during the most polished ages, to be so rare a character."',
    quickDiagnosticTest: 'Did Sancho’s laughing crowd win the wine dispute, or the two rare kinsmen?',
    argueToExposeIt:
      'Cite the Don Quixote cask episode: the majority mocked the kinsmen until the key at the bottom vindicated elite delicacy.',
  },
  {
    id: 'dist-burke-kant-sublime',
    trapName: 'Burke’s Physiological Terror vs. Kant’s Moral Reason in the Sublime',
    subfield: SF.TASTE_SUBLIME,
    severity: 'Subtle',
    confusedPair: 'Burke’s empiricist nerve-tension/terror-from-safety vs. Kant’s supersensible rational vocation',
    whySmartLearnersFallForIt:
      'Both treat storms, abysses, and vast Alps as paradigmatically sublime and separate them from smooth beauty.',
    exactDistinction:
      'Burke explains the sublime via empirical survival terror stretching bodily nerves; Kant critiques Burke’s physiology in §29 as incapable of universal necessity, locating the sublime in reason’s supersensible mastery over nature.',
    primarySourceDisproof: 'Burke, Enquiry IV.3–7 vs. Kant, KU §28 & General Remark after §29.',
    quickDiagnosticTest: 'Where does Kant say sublimity strictly resides—in the storm/nerves or in our rational ideas?',
    argueToExposeIt:
      'Highlight Kant’s "subreption" warning: calling the raging ocean itself sublime mistakes the mirror for our own moral reason.',
  },
  {
    id: 'dist-collingwood-tolstoy',
    trapName: 'Expression-Clarification vs. Emotional Infection',
    subfield: SF.FORM_EXPRESSION,
    severity: 'Subtle',
    confusedPair: 'Collingwood’s imaginative clarification of emotion vs. Tolstoy’s causal emotional infection',
    whySmartLearnersFallForIt:
      'Both Collingwood and Tolstoy fall under "Expression Theories" contrasting sharply with Bell’s formalism.',
    exactDistinction:
      'Tolstoy defines art as intentionally transmitting a pre-felt emotion to infect the audience; Collingwood rejects pre-planned emotional arousal as mere "craft" (amusement/magic), insisting the artist discovers the emotion only by expressing it.',
    primarySourceDisproof: 'Tolstoy, What Is Art? Ch. 5 vs. Collingwood, The Principles of Art Ch. VI.',
    quickDiagnosticTest: 'Does Collingwood’s artist know the exact emotion *before* painting, or clarify it *through* expression?',
    argueToExposeIt:
      'Show that Collingwood would actually classify Tolstoy’s calculated emotional contagion under utilitarian "magic" rather than art proper!',
  },
  {
    id: 'dist-sibley-rule-skepticism',
    trapName: 'Sibley as Radical Aesthetic Arbitrariness',
    subfield: SF.FORM_EXPRESSION,
    severity: 'Subtle',
    confusedPair: 'Denial of positive sufficient non-aesthetic rules vs. denial of all rational critical support',
    whySmartLearnersFallForIt:
      'Hearing "there are no rules linking lines to beauty" sounds like anything goes.',
    exactDistinction:
      'Sibley explicitly affirms *negative* condition-governing (pastels can’t be garish) and rational perceptual guidance ("look how that blue pulls the composition together").',
    primarySourceDisproof: 'Frank Sibley, "Aesthetic Concepts" (1959), Parts I & III.',
    quickDiagnosticTest: 'Can non-aesthetic facts *rule out* an aesthetic predicate or guide perception for Sibley?',
    argueToExposeIt:
      'Separate logical entailment (absent) from perceptual justification and critical pointing (robustly present).',
  },
  {
    id: 'dist-zangwill-extreme-formalism',
    trapName: 'Moderate Formalism Collapsed into Bell’s Extremism',
    subfield: SF.FORM_EXPRESSION,
    severity: 'Subtle',
    confusedPair: 'Zangwill’s Moderate Aesthetic Formalism vs. Clive Bell’s Extreme Formalism',
    whySmartLearnersFallForIt:
      'Both carry the label "formalism" and defend sensory pattern properties.',
    exactDistinction:
      'Bell denies *any* representational or historical content affects artistic value; Zangwill expressly allows non-formal aesthetic properties alongside purely formal ones.',
    primarySourceDisproof: 'Nick Zangwill, The Metaphysics of Beauty (2001), Ch. 4.',
    quickDiagnosticTest: 'Can a painting’s satirical depiction of politics affect its aesthetic value under Zangwill’s Moderate Formalism?',
    argueToExposeIt:
      'Cite Zangwill’s exact target: he argues against *anti-formalists* (Walton/Danto) who deny *any* purely formal aesthetic properties exist, not against all non-formal properties.',
  },
  {
    id: 'dist-danto-dickie-conflation',
    trapName: 'Danto’s Theory-Laden Meaning vs. Dickie’s Sociological Conferral',
    subfield: SF.ONTOLOGY_INST,
    severity: 'Lethal',
    confusedPair: 'Arthur Danto’s hermeneutic "Artworld" vs. George Dickie’s Institutional Theory',
    whySmartLearnersFallForIt:
      'Dickie explicitly acknowledged borrowing the phrase "Artworld" from Danto’s famous 1964 paper.',
    exactDistinction:
      'Danto insists artworks possess *aboutness* and embodied historical interpretation (which Dickie strips out); Dickie defines art purely via sociological presentation to an artworld public without needing interpretive meaning.',
    primarySourceDisproof: 'Arthur Danto, Transfiguration of the Commonplace (1981), Ch. 1–4 vs. Dickie, The Art Circle (1984).',
    quickDiagnosticTest: 'Why did Danto reject Dickie’s institutional conferral as missing what makes Duchamp’s Fountain *mean* something?',
    argueToExposeIt:
      'Ask: for Danto, can an artworld committee declare a random pebble art without an interpretive "aboutness"? No; for early Dickie, status-conferral lacked semantic content.',
  },
  {
    id: 'dist-wollheim-gombrich-seeing',
    trapName: 'Seeing-In Twofoldness vs. Duck-Rabbit Alternation',
    subfield: SF.ONTOLOGY_INST,
    severity: 'Lethal',
    confusedPair: 'Wollheim’s simultaneous twofoldness ("seeing-in") vs. Gombrich’s flipping "seeing-as"',
    whySmartLearnersFallForIt:
      'Both explain pictorial experience using perceptual psychology beyond naive mirror-copying.',
    exactDistinction:
      'Gombrich holds you oscillate back and forth between seeing canvas pigment and seeing depicted depth; Wollheim holds both awarenesses occur *simultaneously* inside a single twofold perceptual state.',
    primarySourceDisproof: 'Wollheim, Painting as an Art (1987), Ch. 2 vs. Gombrich, Art and Illusion (1960).',
    quickDiagnosticTest: 'In thick Van Gogh brushwork, do you blink between seeing paint and seeing sunflowers (Gombrich) or perceive sunflowers *in* the swirling paint at once (Wollheim)?',
    argueToExposeIt:
      'Cite Wollheim’s rejection of trompe-l’oeil: pure illusion collapses twofoldness, whereas genuine depiction preserves medium awareness alongside subject recognition.',
  },
  {
    id: 'dist-levinson-dodd-musical-platonism',
    trapName: 'Musical Indicated Types vs. Eternal Sonic Platonism',
    subfield: SF.ONTOLOGY_INST,
    severity: 'Subtle',
    confusedPair: 'Jerrold Levinson’s created indicated types vs. Julian Dodd’s eternal discovered sound types',
    whySmartLearnersFallForIt:
      'Both treat musical works as abstract *types* instantiated in token performances rather than physical scores.',
    exactDistinction:
      'Dodd treats types as eternal, uncreated, purely sonic structures; Levinson treats musical works as historicized, composer-created indicated types binding exact instrumentation.',
    primarySourceDisproof: 'Levinson (1980) vs. Dodd, Works of Music (2007).',
    quickDiagnosticTest: 'Did Beethoven *create* the Fifth Symphony in Vienna, or merely *discover* an eternal acoustic sequence already existing in 10,000 BCE?',
    argueToExposeIt:
      'Deploy Levinson’s Twin-Composer argument: identical score sequences in 1750 and 1990 bear contradictory aesthetic predicates (original vs. derivative).',
  },
  {
    id: 'dist-walton-pretense-fake',
    trapName: 'Quasi-Fear as Insincere Acting',
    subfield: SF.FICTION_EPISTEMOLOGY,
    severity: 'Classic',
    confusedPair: 'Waltonian involuntary physiological quasi-emotion vs. deliberate fake pretending',
    whySmartLearnersFallForIt:
      'The term "make-believe" suggests conscious play-acting to impress others.',
    exactDistinction:
      'Charles’s racing heart, sweat, and muscular tension at the Green Slime are wholly involuntary, genuine affective states ("quasi-fear") functioning as props inside make-believe.',
    primarySourceDisproof: 'Kendall Walton, "Fearing Fictions" (1978) & Mimesis as Make-Believe (1990), Ch. 7.',
    quickDiagnosticTest: 'Is Charles faking his pulse rate, or feeling real adrenaline without believing he is physically threatened?',
    argueToExposeIt:
      'Clarify "quasi" negates *literal fear’s belief condition*, not the visceral reality of the physical/affective surge.',
  },
  {
    id: 'dist-acquaintance-biographical',
    trapName: 'Acquaintance Principle as Art-History Skepticism',
    subfield: SF.FICTION_EPISTEMOLOGY,
    severity: 'Subtle',
    confusedPair: 'Direct perceptual requirement for *aesthetic* judgment vs. trusting factual art-historical testimony',
    whySmartLearnersFallForIt:
      'Pessimism about aesthetic testimony sounds like saying art critics are liars.',
    exactDistinction:
      'Acquaintance theorists readily trust testimony for historical dates, attribution, and medium—they deny only that someone else’s word can ground your *first-hand aesthetic verdict* of grace or beauty.',
    primarySourceDisproof: 'Wollheim, Art and Its Objects §60; Malcolm Budd (2003).',
    quickDiagnosticTest: 'Can a blindfold museum guide validly tell you a statue was sculpted in 440 BCE, even if she can’t transfer first-hand aesthetic appreciation of its grace without you experiencing it?',
    argueToExposeIt:
      'Separate *factual* historical testimony (unproblematic) from *aesthetic* value testimony (contested by the Acquaintance Principle).',
  },
  {
    id: 'dist-saito-leddy-extraordinary',
    trapName: 'Everyday Aesthetics as Merely Glamorizing the Mundane',
    subfield: SF.EVERYDAY_ETHICAL,
    severity: 'Subtle',
    confusedPair: 'Saito’s appreciating the ordinary *as ordinary* vs. Leddy’s "aura" making the ordinary feel extraordinary',
    whySmartLearnersFallForIt:
      'Turning chores into "art" often means putting a museum halo around coffee cups.',
    exactDistinction:
      'Thomas Leddy treats everyday aesthetics as uncovering "aura" (extraordinary shimmer) inside mundane objects; Yuriko Saito warns that aestheticizing chores into mini-galleries obscures their unframed functional, ecological, and care-driven ordinariness.',
    primarySourceDisproof: 'Yuriko Saito, Everyday Aesthetics (2007), Ch. 1 vs. Thomas Leddy, The Extraordinary in the Ordinary (2012).',
    quickDiagnosticTest: 'Does Saito want you to stare at folded laundry like a sculpture, or examine how everyday design and care shape sustainable living?',
    argueToExposeIt:
      'Contrast Saito’s quiet maintenance/repair focus against Leddy’s heightened "aura" epiphanies.',
  },
  {
    id: 'dist-ethicism-depiction-censorship',
    trapName: 'Ethicism as Censorship or Confusing Depiction with Endorsement',
    subfield: SF.EVERYDAY_ETHICAL,
    severity: 'Classic',
    confusedPair: 'Gaut’s pro tanto Ethicism vs. moralistic censorship or condemning works that depict evil',
    whySmartLearnersFallForIt:
      'Moral criticism in art is often equated with Plato’s banishment or Victorian prudery.',
    exactDistinction:
      'Ethicism examines only the attitude a work *endorses/prescribes* (not evil acts merely depicted), stays purely *pro tanto* (never denying formal brilliance), and argues about artistic quality rather than state censorship.',
    primarySourceDisproof: 'Berys Gaut, "The Ethical Criticism of Art" (1998): *Lolita* and *Macbeth* are ethically insightful precisely in portraying evil sharply.',
    quickDiagnosticTest: 'Does Macbeth’s murder of Duncan count as an ethical flaw in *Shakespeare’s play* under Gaut’s Ethicism?',
    argueToExposeIt:
      'Point out Macbeth *condemns* Duncan’s murder through tragic horror—so Shakespeare’s moral attitude is an ethical-aesthetic *merit*, not a flaw.',
  },
  {
    id: 'dist-adorno-zhdanov-propaganda',
    trapName: 'Adorno’s Critical Modernism as Engaged Propaganda Art',
    subfield: SF.EVERYDAY_ETHICAL,
    severity: 'Lethal',
    confusedPair: 'Adorno’s autonomous dissonant art (Wahrheitsgehalt) vs. committed political propaganda (Engagierte Kunst)',
    whySmartLearnersFallForIt:
      'Adorno is a radical neo-Marxist critic of capitalist Culture Industry entertainment.',
    exactDistinction:
      'Adorno sharply opposes didactic political slogans (even Sartre’s or Brecht’s committed art) alongside commercial pop; he argues austere formal autonomy (Schoenberg, Beckett) resists commodification best.',
    primarySourceDisproof: 'Theodor W. Adorno, "Commitment" (1962) & Aesthetic Theory (1970).',
    quickDiagnosticTest: 'Would Adorno prefer a catchy socialist protest anthem or an atonal Schoenberg quartet?',
    argueToExposeIt:
      'Show that for Adorno, catchy protest slogans borrow the very commercial manipulability of the Culture Industry they claim to fight.',
  },
];
